interface Env {
  INDEXNOW_SECRET?: string;
}

const INDEXNOW_KEY = '582cfba9a2c34255959929007f3bc6cf';
const HOST = 'joyville-homes.com';
const SITE_URL = `https://${HOST}`;
const KEY_LOCATION = `${SITE_URL}/${INDEXNOW_KEY}.txt`;
const GOOGLE_WEBSUB_HUB = 'https://pubsubhubbub.appspot.com/';

const INDEXNOW_ENGINES = [
  'https://api.indexnow.org/indexnow',
  'https://www.bing.com/indexnow',
  'https://yandex.com/indexnow',
  'https://search.seznam.cz/indexnow',
];

function constantTimeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let mismatch = 0;
  for (let i = 0; i < a.length; i++) {
    mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return mismatch === 0;
}

async function discoverCanonicalUrlsFromSitemap(): Promise<string[]> {
  const res = await fetch(`${SITE_URL}/sitemap.xml`, {
    headers: { 'User-Agent': 'Joyville-Edge-IndexNow/2.0' },
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch sitemap.xml: HTTP ${res.status}`);
  }
  const xml = await res.text();
  const urls = [...xml.matchAll(/<loc>(https:\/\/joyville-homes\.com[^<]+)<\/loc>/g)].map((m) => m[1].trim());
  return Array.from(new Set(urls));
}

export const onRequestGet = async () => {
  return new Response(
    JSON.stringify({
      service: 'Joyville Homes Edge Web Indexing API',
      status: 'operational',
      host: HOST,
      keyLocation: KEY_LOCATION,
      engines: INDEXNOW_ENGINES,
      websubHub: GOOGLE_WEBSUB_HUB,
    }),
    {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
        'X-Robots-Tag': 'noindex, nofollow',
      },
    }
  );
};

export const onRequestPost = async (context: { request: Request; env: Env }) => {
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Robots-Tag': 'noindex, nofollow',
  };

  try {
    const secret = context.env.INDEXNOW_SECRET;
    if (!secret) {
      return new Response(JSON.stringify({ error: 'Indexing API secret not configured' }), {
        status: 503,
        headers,
      });
    }

    const authHeader = context.request.headers.get('authorization') || '';
    const expected = `Bearer ${secret}`;
    if (!constantTimeEqual(authHeader, expected)) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401, headers });
    }

    let customUrls: string[] = [];
    const contentType = context.request.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      try {
        const body = (await context.request.json()) as { urls?: unknown };
        if (Array.isArray(body?.urls)) {
          customUrls = body.urls
            .filter((u): u is string => typeof u === 'string' && u.startsWith(SITE_URL))
            .slice(0, 1000);
        }
      } catch {
        return new Response(JSON.stringify({ error: 'Invalid JSON body' }), { status: 400, headers });
      }
    }

    const urlList = customUrls.length > 0 ? Array.from(new Set(customUrls)) : await discoverCanonicalUrlsFromSitemap();
    if (urlList.length === 0) {
      return new Response(JSON.stringify({ error: 'No valid canonical URLs found' }), { status: 400, headers });
    }

    const payload = JSON.stringify({
      host: HOST,
      key: INDEXNOW_KEY,
      keyLocation: KEY_LOCATION,
      urlList,
    });

    const engineResults = await Promise.allSettled(
      INDEXNOW_ENGINES.map(async (endpoint) => {
        const r = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json; charset=utf-8' },
          body: payload,
        });
        return { endpoint, status: r.status, ok: r.ok };
      })
    );

    const websubResults = await Promise.allSettled(
      [`${SITE_URL}/feed.xml`, `${SITE_URL}/aggregator-feed.xml`].map(async (feedUrl) => {
        const r = await fetch(GOOGLE_WEBSUB_HUB, {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams({ 'hub.mode': 'publish', 'hub.url': feedUrl }),
        });
        return { feedUrl, status: r.status, ok: r.ok || r.status === 204 };
      })
    );

    return new Response(
      JSON.stringify({
        success: true,
        urlsSubmitted: urlList.length,
        engines: engineResults.map((r) => (r.status === 'fulfilled' ? r.value : { error: String(r.reason) })),
        websub: websubResults.map((r) => (r.status === 'fulfilled' ? r.value : { error: String(r.reason) })),
      }),
      { status: 200, headers }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ error: 'Internal Server Error', detail: (err as Error).message }),
      { status: 500, headers }
    );
  }
};

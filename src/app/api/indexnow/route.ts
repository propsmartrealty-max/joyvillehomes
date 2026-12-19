import { NextResponse } from 'next/server';
import { SEO_ROUTES } from '@/data/seo-routes';
import { projects } from '@/data/projects';
import { localities } from '@/data/localities';

const INDEXNOW_KEY = '582cfba9a2c34255959929007f3bc6cf';
const HOST = 'joyville-homes.com';
const SITE_URL = `https://${HOST}`;
const GOOGLE_WEBSUB_HUB = 'https://pubsubhubbub.appspot.com/';

const REDIRECTED_SLUGS = new Set([
    'residential-projects-near-hinjewadi-phase-1',
    '2-bhk-flats-in-hinjewadi-pune',
    'property-near-sp-infocity-phursungi',
    'joyville-vyomora-hinjewadi',
    'shapoorji-pallonji-joyville-home-pune',
    'joyville-vs-competitors',
    '3-bhk-duplex-apartments-hinjewadi-pune',
    'joyville-vyomora-hinjewadi-price-configurations',
]);

function constantTimeEqual(a: string, b: string): boolean {
    if (a.length !== b.length) return false;
    let mismatch = 0;
    for (let i = 0; i < a.length; i++) {
        mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i);
    }
    return mismatch === 0;
}

/**
 * Hardened IndexNow + WebSub Web Indexing API
 * Endpoint: /api/indexnow
 */
export async function POST(req: Request) {
    try {
        const secret = process.env.INDEXNOW_SECRET;
        if (!secret) {
            return NextResponse.json({ error: 'Indexing API secret not configured' }, { status: 503 });
        }

        const authHeader = req.headers.get('authorization') || '';
        if (!constantTimeEqual(authHeader, `Bearer ${secret}`)) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        let customUrls: string[] = [];
        try {
            const body = (await req.json()) as { urls?: unknown };
            if (Array.isArray(body?.urls)) {
                customUrls = body.urls
                    .filter((u): u is string => typeof u === 'string' && u.startsWith(SITE_URL))
                    .slice(0, 1000);
            }
        } catch {
            // Empty or non-JSON body defaults to full canonical discovery
        }

        const urlList = customUrls.length > 0
            ? Array.from(new Set(customUrls))
            : Array.from(new Set([
                `${SITE_URL}/`,
                `${SITE_URL}/projects`,
                `${SITE_URL}/flats-in-pune`,
                `${SITE_URL}/pune-real-estate-market`,
                `${SITE_URL}/pune-real-estate-guide`,
                `${SITE_URL}/insights`,
                ...projects.map(p => `${SITE_URL}/projects/${p.slug}`),
                ...projects.map(p => `${SITE_URL}/projects/${p.slug}/insider`),
                ...localities.map(l => `${SITE_URL}/locality/${l.slug}`),
                ...SEO_ROUTES
                    .filter(r => !REDIRECTED_SLUGS.has(r.slug) && !r.slug.endsWith('-price-list'))
                    .map(r => `${SITE_URL}/properties/${r.slug}`),
            ]));

        const payload = JSON.stringify({
            host: HOST,
            key: INDEXNOW_KEY,
            keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
            urlList,
        });

        const endpoints = [
            'https://api.indexnow.org/indexnow',
            'https://www.bing.com/indexnow',
            'https://yandex.com/indexnow',
            'https://search.seznam.cz/indexnow',
        ];

        const [indexNowResults, websubRes] = await Promise.all([
            Promise.allSettled(
                endpoints.map(async (endpoint) => {
                    const r = await fetch(endpoint, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json; charset=utf-8' },
                        body: payload,
                    });
                    return { endpoint, status: r.status, ok: r.ok };
                })
            ),
            fetch(GOOGLE_WEBSUB_HUB, {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: new URLSearchParams({ 'hub.mode': 'publish', 'hub.url': `${SITE_URL}/feed.xml` }),
            }).then((r) => ({ status: r.status, ok: r.ok || r.status === 204 })).catch((e) => ({ error: String(e) })),
        ]);

        return NextResponse.json({
            success: true,
            urlsSubmitted: urlList.length,
            engines: indexNowResults.map((r) => (r.status === 'fulfilled' ? r.value : { error: String(r.reason) })),
            websub: websubRes,
        });
    } catch (error) {
        console.error('IndexNow submission failed:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

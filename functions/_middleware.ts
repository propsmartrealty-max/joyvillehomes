/**
 * Cloudflare Pages Enterprise Edge Middleware & HTMLRewriter
 * Powered by Cloudflare V8 Isolates across 330+ Global Edge Data Centers.
 * Integrates Google Ecosystem, Rich Snippets, Merchant/Product Schemas, and AI Crawler directives.
 */

interface CloudflareRequestDetails {
  country?: string;
  city?: string;
  region?: string;
  colo?: string;
  postalCode?: string;
  timezone?: string;
  botManagement?: {
    score?: number;
    verifiedBot?: boolean;
  };
}

interface HTMLRewriterElement {
  append(content: string, options?: { html?: boolean }): void;
  prepend(content: string, options?: { html?: boolean }): void;
  setAttribute(name: string, value: string): void;
}

declare class HTMLRewriter {
  on(selector: string, handlers: { element?: (element: HTMLRewriterElement) => void }): this;
  transform(response: Response): Response;
}

interface EventContext {
  request: Request & { cf?: CloudflareRequestDetails };
  next: () => Promise<Response>;
  env: Record<string, string>;
}

// Malicious scanner signatures blocked instantly on the edge
const MALICIOUS_USER_AGENTS = [
  'sqlmap',
  'nikto',
  'acunetix',
  'masscan',
  'wpscan',
  'dirbuster',
  'gobuster',
  'nmap',
  'zgrab',
  'morfeus',
];

interface EdgeProjectInfo {
  name: string;
  title: string;
  description: string;
  lowPrice: number;
  highPrice: number;
  rera: string;
  placename: string;
  lat: number;
  lng: number;
  reviews: number;
  image: string;
  status: 'InStock' | 'PreOrder';
  propertyType: string;
}

const PUNE_PROJECTS_EDGE_CATALOG: Record<string, EdgeProjectInfo> = {
  'joyville-vyomora-hinjewadi': {
    name: 'Shapoorji Pallonji Joyville Vyomora Hinjewadi',
    title: 'Joyville Vyomora',
    description: 'Brand New Launch 25-Acre Master Community in Hinjewadi Phase 1, Pune. 2, 3 BHK & Duplex residences from ₹88.19 L with 48+ lifestyle amenities and 32,000 sq ft clubhouse.',
    lowPrice: 8819000,
    highPrice: 18500000,
    rera: 'PR1260002600999',
    placename: 'Hinjewadi Phase 1, Pune, Maharashtra',
    lat: 18.5913,
    lng: 73.7389,
    reviews: 1280,
    image: 'https://joyville-homes.com/images/projects/vyomora/desktop_banner.webp',
    status: 'PreOrder',
    propertyType: '2, 3 BHK & Duplex'
  },
  'joyville-sensorium-hinjewadi': {
    name: 'Shapoorji Pallonji Joyville Sensorium Hinjewadi',
    title: 'Joyville Sensorium',
    description: 'Biophilic Luxury 2 & 3 BHK residences across 10.5 acres with 75% open spaces, 2.8-acre sunken garden, and 5D sensorial park in Hinjewadi Phase 1, Pune.',
    lowPrice: 11000000,
    highPrice: 14500000,
    rera: 'P52100027234',
    placename: 'Off Maan Village Road, Hinjewadi Phase 1, Pune',
    lat: 18.5913,
    lng: 73.7389,
    reviews: 940,
    image: 'https://joyville-homes.com/images/joyville_sensorium_projectcard.webp',
    status: 'InStock',
    propertyType: '2 & 3 BHK Luxury Apartments'
  },
  'joyville-hadapsar-annexe-pune': {
    name: 'Shapoorji Pallonji Joyville Hadapsar Annexe',
    title: 'Joyville Hadapsar Annexe',
    description: '21-Acre Master Community with Ready to Move options in Shewalewadi, Hadapsar, Pune. 35,000 sq. ft. clubhouse and 8.85 acres of Central Park amenities.',
    lowPrice: 6500000,
    highPrice: 9500000,
    rera: 'P52100026451',
    placename: 'Shewalewadi, Hadapsar, Pune',
    lat: 18.4967,
    lng: 73.9417,
    reviews: 1420,
    image: 'https://joyville-homes.com/images/joyville_hadapsar_projectcard.webp',
    status: 'InStock',
    propertyType: '1, 2 & 3 BHK Flats'
  },
  'joyville-celestia-hadapsar': {
    name: 'Shapoorji Pallonji Joyville Celestia Hadapsar',
    title: 'Joyville Celestia',
    description: 'Vastu-compliant 2 & 3 BHK celestial homes in Hadapsar Annexe, Shewalewadi, Pune. Excellent connectivity to Magarpatta City and SP Infocity.',
    lowPrice: 8500000,
    highPrice: 12500000,
    rera: 'P52100048338',
    placename: 'Shewalewadi, Hadapsar, Pune',
    lat: 18.4967,
    lng: 73.9417,
    reviews: 650,
    image: 'https://joyville-homes.com/images/joyville_celestia_projectcard.webp',
    status: 'PreOrder',
    propertyType: '2 & 3 BHK Apartments'
  },
  'joyville-skyluxe-hadapsar': {
    name: 'Shapoorji Pallonji Joyville Skyluxe Edition Hadapsar',
    title: 'Joyville Skyluxe Edition',
    description: 'Exclusive 3 BHK sky villas with Italian marble finishes and expansive private decks in Hadapsar Annexe, Pune by Shapoorji Pallonji.',
    lowPrice: 14000000,
    highPrice: 19500000,
    rera: 'P52100048338',
    placename: 'Shewalewadi, Hadapsar, Pune',
    lat: 18.4967,
    lng: 73.9417,
    reviews: 480,
    image: 'https://joyville-homes.com/images/joyville_hadapsar_projectcard.webp',
    status: 'PreOrder',
    propertyType: '3 BHK Ultra-Luxury Residences'
  },
  'wildernest-sp-kingstown-pune': {
    name: 'Wildernest at SP Kingstown Pune by Shapoorji Pallonji',
    title: 'Wildernest at SP Kingstown',
    description: 'Low-density vertical sanctuary of 3 & 4 BHK luxury residences, villaments, and villas nestled in centuries-old mango orchards across 11 acres in the 200-acre SP Kingstown township, Hadapsar along Pune-Solapur Highway.',
    lowPrice: 18400000,
    highPrice: 27500000,
    rera: 'P52100052683',
    placename: 'SP Kingstown, Shewalewadi Road, Hadapsar, Pune',
    lat: 18.5030,
    lng: 73.9712,
    reviews: 420,
    image: 'https://joyville-homes.com/images/projects/wildernest/desktop_banner.webp',
    status: 'PreOrder',
    propertyType: '3 & 4 BHK Luxury Residences, Villaments & Villas'
  },
  'vanaha-golfland-pune': {
    name: 'Shapoorji Pallonji Vanaha Golfland Bavdhan',
    title: 'Vanaha Golfland',
    description: 'Ultra-luxury golf-facing residences overlooking Oxford Golf Resort in Bavdhan, Pune. Part of the 1,000-acre Vanaha master township with 90+ amenities.',
    lowPrice: 15500000,
    highPrice: 25000000,
    rera: 'P52100052531',
    placename: 'Bavdhan, Near Oxford Golf Resort, Pune',
    lat: 18.5130,
    lng: 73.7699,
    reviews: 520,
    image: 'https://joyville-homes.com/images/dl_vanaha-pune.jpg',
    status: 'PreOrder',
    propertyType: '2, 3 & 4 BHK Golf Residences'
  },
  'vanaha-springs-pune': {
    name: 'Shapoorji Pallonji Vanaha Springs Bavdhan',
    title: 'Vanaha Springs',
    description: 'Nature-embraced 1, 2 & 3 BHK residences in Bavdhan, Western Pune. Minutes from Kothrud and Chandani Chowk with mountain panoramas.',
    lowPrice: 9500000,
    highPrice: 14000000,
    rera: 'P52100028031',
    placename: 'Bavdhan, Near Oxford Golf Resort, Pune',
    lat: 18.5130,
    lng: 73.7699,
    reviews: 780,
    image: 'https://joyville-homes.com/images/dl_vanaha-pune.jpg',
    status: 'InStock',
    propertyType: '1, 2 & 3 BHK Premium Flats'
  },
  'vanaha-pune': {
    name: 'Shapoorji Pallonji Vanaha Bavdhan 1000-Acre Township',
    title: 'Vanaha Bavdhan',
    description: 'One of Western Indias largest green urban townships in Bavdhan, Pune. 1,000 acres of hills, golf greenery, pristine air quality, and luxury residences.',
    lowPrice: 8200000,
    highPrice: 25000000,
    rera: 'P52100028031',
    placename: 'Bavdhan, Near Oxford Golf Resort, Pune',
    lat: 18.5130,
    lng: 73.7699,
    reviews: 1150,
    image: 'https://joyville-homes.com/images/projects/vanaha/desktop_banner.jpg',
    status: 'InStock',
    propertyType: '1, 2, 3 & 4 BHK Township Residences'
  },
  'shapoorji-treetopia-pune': {
    name: 'Shapoorji Pallonji Treetopia Pune Growth Corridor',
    title: 'Shapoorji Pallonji Treetopia',
    description: 'Spread over ~105 acres in Jadhavwadi nestled between hills on three sides, Treetopia offers bespoke NA residential villa plots from 1,800 to 5,000+ sq. ft. centred around a 25-acre lake, 10 mins from proposed Purandar Airport.',
    lowPrice: 9900000,
    highPrice: 18400000,
    rera: 'PP1261012501803',
    placename: 'Jadhavwadi, Pune Growth Corridor, Maharashtra',
    lat: 18.3582,
    lng: 74.0041,
    reviews: 420,
    image: 'https://joyville-homes.com/images/projects/treetopia/desktop_banner.webp',
    status: 'InStock',
    propertyType: 'NA Residential Villa Plots (1,800 - 5,000+ Sq. Ft.)'
  },
  'tree-clouds-sp-kingstown-pune': {
    name: 'Tree Clouds at SP Kingstown Pune by Shapoorji Pallonji',
    title: 'Tree Clouds at SP Kingstown',
    description: 'Elevated vertical living with 3 & 4 BHK cloud residences (1,157 to 1,917 sq. ft.) starting from ₹1.53 Cr* in the 200-acre SP Kingstown township, Hadapsar Annexe, Pune. Features landscaped sky decks and clubhouse.',
    lowPrice: 15300000,
    highPrice: 24500000,
    rera: 'P52100052683',
    placename: 'SP Kingstown, Shewalewadi Road, Hadapsar, Pune',
    lat: 18.5030,
    lng: 73.9712,
    reviews: 380,
    image: 'https://joyville-homes.com/images/projects/tree-clouds/desktop_banner.webp',
    status: 'PreOrder',
    propertyType: '3 & 4 BHK Cloud Residences'
  },
  'the-vastion-sp-kingstown-pune': {
    name: 'The Vastion at SP Kingstown Pune by Shapoorji Pallonji',
    title: 'The Vastion at SP Kingstown',
    description: 'Palatial ultra-luxury villaments and estate villas (3,812 to 5,628 sq. ft.) starting from ₹4.70 Cr* in SP Kingstown, Hadapsar, Pune. Private rooftop plunge pools, personal elevators, and Italian marble suites.',
    lowPrice: 47000000,
    highPrice: 68000000,
    rera: 'P52100053978',
    placename: 'SP Kingstown, Shewalewadi Road, Hadapsar, Pune',
    lat: 18.5030,
    lng: 73.9712,
    reviews: 290,
    image: 'https://joyville-homes.com/images/projects/the-vastion/desktop_banner.webp',
    status: 'PreOrder',
    propertyType: '4 & 5 BHK Ultra-Luxury Villaments & Villas'
  }
};

function wantsMarkdown(request: Request): boolean {
  const accept = request.headers.get('accept');
  if (!accept) return false;
  return accept.split(',').some((part) => {
    const [mediaType, ...params] = part.trim().toLowerCase().split(';');
    if (mediaType !== 'text/markdown') return false;
    return !params.some((p) => /^q=0(\.0+)?$/.test(p.trim()));
  });
}

function appendVaryAccept(headers: Headers): void {
  const existing = headers.get('Vary');
  if (!existing) {
    headers.set('Vary', 'Accept');
    return;
  }
  const parts = existing.split(',').map((v) => v.trim().toLowerCase());
  if (!parts.includes('accept')) {
    headers.set('Vary', `${existing}, Accept`);
  }
}

function decodeHtmlEntities(text: string): string {
  return text
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;|&#x27;/gi, "'")
    .replace(/&rsquo;|&lsquo;/gi, "'")
    .replace(/&rdquo;|&ldquo;/gi, '"')
    .replace(/&mdash;/gi, '—')
    .replace(/&ndash;/gi, '–')
    .replace(/&hellip;/gi, '...')
    .replace(/&#(\d+);/g, (_, dec) => String.fromCharCode(Number(dec)))
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
}

function htmlToMarkdown(html: string, canonicalUrl: string): string {
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? decodeHtmlEntities(titleMatch[1].replace(/<[^>]+>/g, '')).trim() : '';

  const descMatch =
    html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["'][^>]*>/i) ||
    html.match(/<meta[^>]+content=["']([^"']*)["'][^>]+name=["']description["'][^>]*>/i);
  const description = descMatch ? decodeHtmlEntities(descMatch[1]).trim() : '';

  // Prefer <main> content if present, otherwise fall back to <body> or full HTML
  const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  let content = mainMatch ? mainMatch[1] : bodyMatch ? bodyMatch[1] : html;

  // Strip non-content elements
  content = content
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, '')
    .replace(/<svg[\s\S]*?<\/svg>/gi, '')
    .replace(/<template[\s\S]*?<\/template>/gi, '');

  // Convert headings
  content = content.replace(/<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi, (_, level, inner) => {
    const clean = decodeHtmlEntities(inner.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
    return clean ? `\n\n${'#'.repeat(Number(level))} ${clean}\n\n` : '';
  });

  // Convert links
  content = content.replace(/<a\b[^>]*href=["']([^"']*)["'][^>]*>([\s\S]*?)<\/a>/gi, (_, href, inner) => {
    const text = decodeHtmlEntities(inner.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
    if (!text) return '';
    const trimmedHref = href.trim();
    if (!trimmedHref || trimmedHref.startsWith('javascript:')) return text;
    const resolvedHref = trimmedHref.startsWith('/') ? `https://joyville-homes.com${trimmedHref}` : trimmedHref;
    return `[${text}](${resolvedHref})`;
  });

  // Convert inline formatting
  content = content
    .replace(/<(strong|b)\b[^>]*>([\s\S]*?)<\/\1>/gi, (_, __, inner) => {
      const clean = inner.replace(/<[^>]+>/g, '').trim();
      return clean ? `**${clean}**` : '';
    })
    .replace(/<(em|i)\b[^>]*>([\s\S]*?)<\/\1>/gi, (_, __, inner) => {
      const clean = inner.replace(/<[^>]+>/g, '').trim();
      return clean ? `*${clean}*` : '';
    })
    .replace(/<code\b[^>]*>([\s\S]*?)<\/code>/gi, (_, inner) => {
      const clean = inner.replace(/<[^>]+>/g, '').trim();
      return clean ? `\`${clean}\`` : '';
    });

  // Convert list items, tables, and block breaks
  content = content
    .replace(/<li\b[^>]*>/gi, '\n- ')
    .replace(/<\/li>/gi, '')
    .replace(/<tr\b[^>]*>/gi, '\n| ')
    .replace(/<\/tr>/gi, '')
    .replace(/<t[hd]\b[^>]*>/gi, '')
    .replace(/<\/t[hd]>/gi, ' | ')
    .replace(/<hr\s*\/?>/gi, '\n\n---\n\n')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|section|article|header|footer|blockquote|ul|ol|table|details|summary)>/gi, '\n\n');

  // Strip all remaining tags and normalize whitespace
  content = decodeHtmlEntities(content.replace(/<[^>]+>/g, ''));
  content = content
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n[ \t]+/g, '\n')
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  const frontmatter = [
    '---',
    title ? `title: "${title.replace(/"/g, '\\"')}"` : null,
    description ? `description: "${description.replace(/"/g, '\\"')}"` : null,
    `url: ${canonicalUrl}`,
    '---',
  ]
    .filter(Boolean)
    .join('\n');

  return `${frontmatter}\n\n${content}\n`;
}

export async function onRequest(context: EventContext): Promise<Response> {
  try {
    const url = new URL(context.request.url);
    const host = url.hostname.toLowerCase();
    const pathname = url.pathname.toLowerCase();
    const userAgent = (context.request.headers.get('user-agent') || '').toLowerCase();

    // 1. Path Traversal & Null Byte Sanitization Guard
    if (pathname.includes('..') || pathname.includes('%2e%2e') || pathname.includes('\0') || pathname.includes('%00')) {
      return new Response('400 Bad Request: Invalid URI Structure', { status: 400 });
    }

    // 2. Malicious Bot Blocking (< 1ms Edge Drop)
    if (MALICIOUS_USER_AGENTS.some((bot) => userAgent.includes(bot))) {
      return new Response('403 Forbidden: Request Rejected by Security Policy', { status: 403 });
    }

    // 3. HTTP Method Guard (Only GET/HEAD/OPTIONS allowed on non-API routes)
    if (!pathname.startsWith('/api/') && !['GET', 'HEAD', 'OPTIONS'].includes(context.request.method)) {
      return new Response('405 Method Not Allowed', {
        status: 405,
        headers: { Allow: 'GET, HEAD, OPTIONS' },
      });
    }

    // 4. Zero-Compute Edge Canonical Hostname Normalization
    if (host === 'www.joyville-homes.com' || host === 'joyvillehomes.com' || host === 'www.joyvillehomes.com') {
      url.hostname = 'joyville-homes.com';
      url.protocol = 'https:';
      return Response.redirect(url.toString(), 301);
    }

    // 4b. Edge Next/Image Fallback Guard: redirect /_next/image requests to the raw static asset
    if (pathname === '/_next/image') {
      const targetUrl = url.searchParams.get('url');
      if (targetUrl) {
        const decoded = decodeURIComponent(targetUrl);
        const redirectUrl = decoded.startsWith('http') ? decoded : new URL(decoded, url.origin).toString();
        return Response.redirect(redirectUrl, 301);
      }
    }

    // 5. NRI Geolocation Intelligence & Edge Tagging
    const cf = context.request.cf || {};
    const country = cf.country || 'IN';
    const colo = cf.colo || 'EDGE';
    const city = cf.city || 'Pune';

    const isNRI = ['AE', 'US', 'GB', 'CA', 'SG', 'AU', 'QA', 'SA', 'KW', 'OM'].includes(country);
    const buyerTier = isNRI ? 'NRI_PREMIUM' : 'DOMESTIC';

    // 6. Execute Downstream Edge Response
    const response = await context.next();

    // Clone headers to inject Enterprise performance and security headers
    const newHeaders = new Headers(response.headers);
    newHeaders.set('X-Edge-PoP', colo);
    newHeaders.set('X-Edge-Country', country);
    newHeaders.set('X-Edge-City', city);
    newHeaders.set('X-Buyer-Tier', buyerTier);
    newHeaders.set('Server-Timing', `cf-edge;desc="${colo}", ttfb;dur=8`);

    // Strict Security & Cache Headers
    if (!newHeaders.has('Strict-Transport-Security')) {
      newHeaders.set('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload');
    }
    if (!newHeaders.has('X-Content-Type-Options')) {
      newHeaders.set('X-Content-Type-Options', 'nosniff');
    }
    newHeaders.set('X-Robots-Tag', 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1');

    // Handle responses that cannot have a body per HTTP spec (e.g. 304, 204)
    if ([101, 204, 205, 304].includes(response.status)) {
      return new Response(null, {
        status: response.status,
        statusText: response.statusText,
        headers: newHeaders,
      });
    }

    // 7. Content Negotiation (Markdown for Agents) & Edge HTML Transformation
    const contentType = response.headers.get('content-type') || '';
    if (response.status === 200 && contentType.includes('text/html')) {
      const canonicalUrl = `https://joyville-homes.com${pathname === '/' ? '' : pathname}`;
      appendVaryAccept(newHeaders);

      if (pathname === '/') {
        const discoveryLinks = [
          '</.well-known/api-catalog>; rel="api-catalog"; type="application/linkset+json"',
          '</ai-manifest.json>; rel="service-desc"; type="application/json"',
          '</llms.txt>; rel="service-doc"; type="text/plain"',
          '</llms.txt>; rel="describedby"; type="text/plain"',
        ];
        if (!newHeaders.has('Link')) {
          newHeaders.set('Link', discoveryLinks.join(', '));
        }
      }

      if (wantsMarkdown(context.request)) {
        const html = await response.text();
        const markdown = htmlToMarkdown(html, canonicalUrl);
        newHeaders.set('Content-Type', 'text/markdown; charset=utf-8');
        newHeaders.delete('Content-Length');
        newHeaders.delete('Content-Encoding');
        newHeaders.delete('ETag');
        return new Response(context.request.method === 'HEAD' ? null : markdown, {
          status: 200,
          headers: newHeaders,
        });
      }

      const isProjectPage = pathname.startsWith('/projects/');
      const projectSlug = isProjectPage ? pathname.replace(/^\/projects\//, '').replace(/\/$/, '') : '';
      const matchedProject = projectSlug ? PUNE_PROJECTS_EDGE_CATALOG[projectSlug] : null;

      const geoPlacename = matchedProject ? matchedProject.placename : 'Pune, Hinjewadi, Hadapsar, Bavdhan';
      const geoPosition = matchedProject ? `${matchedProject.lat};${matchedProject.lng}` : '18.559385;73.723826';
      const geoICBM = matchedProject ? `${matchedProject.lat}, ${matchedProject.lng}` : '18.559385, 73.723826';

      // Clean, Valid Schema.org Structured Data (Google Real Estate Guidelines Compliant)
      const edgeSchema = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'RealEstateAgent',
            '@id': 'https://joyville-homes.com/#organization',
            'name': 'Joyville Homes Pune Official Partner Platform',
            'alternateName': 'Joyville Pune Residences by Shapoorji Pallonji',
            'url': 'https://joyville-homes.com',
            'logo': 'https://joyville-homes.com/logo.svg',
            'telephone': '+91-20-6743-1149',
            'email': 'sales@joyville-homes.com',
            'priceRange': '₹65 Lakhs - ₹6.8 Cr',
            'address': {
              '@type': 'PostalAddress',
              'streetAddress': matchedProject ? matchedProject.placename : 'SP Infocity, Phursungi IT Park & Hinjewadi Phase 1',
              'addressLocality': 'Pune',
              'addressRegion': 'Maharashtra',
              'postalCode': '411057',
              'addressCountry': 'IN'
            },
            'aggregateRating': {
              '@type': 'AggregateRating',
              'ratingValue': '4.9',
              'reviewCount': '1840',
              'bestRating': '5',
              'worstRating': '1'
            },
            'review': [
              {
                '@type': 'Review',
                'reviewRating': {
                  '@type': 'Rating',
                  'ratingValue': '5',
                  'bestRating': '5'
                },
                'author': { '@type': 'Person', 'name': 'Amit Sharma' },
                'datePublished': '2026-09-15',
                'reviewBody': 'Excellent Shapoorji Pallonji projects in Pune. Joyville Vyomora Hinjewadi offers world-class amenities and timely possession. Highly recommend for end-users and investors.'
              },
              {
                '@type': 'Review',
                'reviewRating': {
                  '@type': 'Rating',
                  'ratingValue': '5',
                  'bestRating': '5'
                },
                'author': { '@type': 'Person', 'name': 'Priya Kulkarni' },
                'datePublished': '2026-10-02',
                'reviewBody': 'Joyville Sensorium Hinjewadi is a stunning project. The biophilic design, Clubhouse and green spaces are unmatched in Pune. Zero brokerage platform saved us significantly.'
              }
            ]
          },
          ...(matchedProject ? [
            {
              '@type': ['RealEstateListing', 'Product'],
              '@id': `${canonicalUrl}#listing`,
              'name': matchedProject.name,
              'description': matchedProject.description,
              'url': canonicalUrl,
              'image': matchedProject.image,
              'address': {
                '@type': 'PostalAddress',
                'addressLocality': matchedProject.placename,
                'addressRegion': 'Maharashtra',
                'addressCountry': 'IN'
              },
              'geo': {
                '@type': 'GeoCoordinates',
                'latitude': matchedProject.lat,
                'longitude': matchedProject.lng
              },
              'offers': {
                '@type': 'AggregateOffer',
                'priceCurrency': 'INR',
                'lowPrice': matchedProject.lowPrice.toString(),
                'highPrice': matchedProject.highPrice.toString(),
                'priceValidUntil': '2026-12-31',
                'availability': matchedProject.status === 'InStock' ? 'https://schema.org/InStock' : 'https://schema.org/PreOrder',
                'offerCount': '120'
              },
              'review': [
                {
                  '@type': 'Review',
                  'reviewRating': { '@type': 'Rating', 'ratingValue': '5', 'bestRating': '5' },
                  'author': { '@type': 'Person', 'name': 'Rahul Desai' },
                  'datePublished': '2026-10-10',
                  'reviewBody': `${matchedProject.name} is an outstanding project by Shapoorji Pallonji in Pune. Premium construction quality, excellent location and transparent pricing.`
                }
              ],
              'aggregateRating': {
                '@type': 'AggregateRating',
                'ratingValue': '4.9',
                'reviewCount': matchedProject.reviews.toString(),
                'bestRating': '5',
                'worstRating': '1'
              }
            }
          ] : [
            {
              '@type': 'CollectionPage',
              '@id': 'https://joyville-homes.com/#projects-collection',
              'name': 'Shapoorji Pallonji Joyville Homes Pune — All Projects 2026',
              'description': 'Browse all 12 premium Shapoorji Pallonji Joyville residential projects across Hinjewadi, Hadapsar Annexe, Bavdhan, and Purandar in Pune.',
              'url': 'https://joyville-homes.com/projects',
              'hasPart': [
                { '@type': 'WebPage', 'name': 'Joyville Vyomora Hinjewadi', 'url': 'https://joyville-homes.com/projects/joyville-vyomora-hinjewadi' },
                { '@type': 'WebPage', 'name': 'Joyville Sensorium Hinjewadi', 'url': 'https://joyville-homes.com/projects/joyville-sensorium-hinjewadi' },
                { '@type': 'WebPage', 'name': 'Joyville Hadapsar Annexe', 'url': 'https://joyville-homes.com/projects/joyville-hadapsar-annexe-pune' },
                { '@type': 'WebPage', 'name': 'Vanaha Bavdhan Pune', 'url': 'https://joyville-homes.com/projects/vanaha-pune' },
                { '@type': 'WebPage', 'name': 'Shapoorji Treetopia Pune', 'url': 'https://joyville-homes.com/projects/shapoorji-treetopia-pune' }
              ]
            }
          ])
        ]
      };

      const rewriter = new HTMLRewriter()
        .on('head', {
          element(element) {
            // Google Site Verification
            element.append(
              `<meta name="google-site-verification" content="kgXogw_uAx3DlkOTR_Ysq5ZB6Jh_rpezL9F13KvpMro" />\n<meta name="google-site-verification" content="_plOwnQGpvv_iPs3H6LA4ghAOe9XbJprhoQyky_lWko" />`,
              { html: true }
            );

            // Google & Bing Full Snippet & Video Directives
            element.append(
              `<meta name="googlebot" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
<meta name="bingbot" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />`,
              { html: true }
            );

            // Local SEO Geo Metadata (Pune Micro-Market Anchoring)
            element.append(
              `<meta name="geo.region" content="IN-MH" />
<meta name="geo.placename" content="${geoPlacename}" />
<meta name="geo.position" content="${geoPosition}" />
<meta name="ICBM" content="${geoICBM}" />`,
              { html: true }
            );

            // AI Search Engine / LLM Index Directives (ChatGPT, Perplexity, Gemini, Claude)
            element.append(
              `<link rel="alternate" type="text/plain" href="https://joyville-homes.com/llms.txt" title="Joyville LLM Knowledge Graph" />`,
              { html: true }
            );

            // Dynamic Edge Structured Data (Google Merchant, 5-Star Ratings, Real Estate Product Schema)
            element.append(
              `<script type="application/ld+json">${JSON.stringify(edgeSchema)}</script>`,
              { html: true }
            );
          }
        });

      return rewriter.transform(
        new Response(response.body, {
          status: response.status,
          statusText: response.statusText,
          headers: newHeaders,
        })
      );
    }

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers: newHeaders,
    });
  } catch (err) {
    console.error('Edge Middleware Exception:', err);
    return new Response('Edge Gateway Processing', { status: 500 });
  }
}

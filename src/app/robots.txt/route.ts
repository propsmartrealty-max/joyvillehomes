export const dynamic = 'force-static';

export async function GET() {
    const siteUrl = 'https://joyville-homes.com';

    const commonDisallow = [
        '/api/',
        '/admin/',
        '/cgi-bin/',
        '/*?*utm_*',
        '/*?*fbclid=*',
        '/*?*gclid=*',
        '/*?*sort=*',
        '/*?*filter=*',
        '/*?*ref=*',
        '/*?*action=*',
        '/*?*session=*',
        '/*?*search=*',
    ];

    const formatDisallow = (paths: string[]) => paths.map((p) => `Disallow: ${p}`).join('\n');

    const body = [
        // Standard Global Rules + Content Signals (https://contentsignals.org/)
        'User-Agent: *',
        'Content-Signal: ai-train=yes, search=yes, ai-input=yes',
        'Allow: /',
        'Allow: /_next/static/',
        'Allow: /_next/image',
        formatDisallow(commonDisallow),
        '',
        // Primary Search Engines (Google/Bing)
        ...[
            'Googlebot',
            'Googlebot-Image',
            'Googlebot-Video',
            'Googlebot-News',
            'bingbot',
            'YandexBot',
            'Slurp',
        ].map((ua) => `User-Agent: ${ua}`),
        'Content-Signal: ai-train=yes, search=yes, ai-input=yes',
        'Allow: /',
        'Allow: /_next/static/',
        'Allow: /_next/image',
        formatDisallow(commonDisallow),
        '',
        // Google Advanced Inspection & AI Overviews
        'User-Agent: Google-InspectionTool',
        'User-Agent: Google-Extended',
        'Content-Signal: ai-train=yes, search=yes, ai-input=yes',
        'Allow: /',
        'Allow: /_next/static/',
        'Allow: /_next/image',
        formatDisallow(['/api/', '/admin/']),
        '',
        // AI Agents & LLM Scrapers (Throttled but allowed for knowledge graph & AI answers)
        ...[
            'GPTBot',
            'ChatGPT-User',
            'anthropic-ai',
            'ClaudeBot',
            'OAI-SearchBot',
            'PerplexityBot',
            'YouBot',
        ].map((ua) => `User-Agent: ${ua}`),
        'Content-Signal: ai-train=yes, search=yes, ai-input=yes',
        'Allow: /',
        'Allow: /ai-manifest.json',
        'Allow: /_next/static/',
        formatDisallow(commonDisallow),
        'Crawl-delay: 2',
        '',
        // Block invasive/low-value scrapers
        ...['CCBot', 'Omigili', 'GPTBot-Mobile', 'PetalBot', 'ImagesiftBot'].map(
            (ua) => `User-Agent: ${ua}`
        ),
        'Content-Signal: ai-train=no, search=no, ai-input=no',
        'Disallow: /',
        '',
        `Host: ${siteUrl}`,
        `Sitemap: ${siteUrl}/sitemap.xml`,
        `Sitemap: ${siteUrl}/image-sitemap.xml`,
        `Sitemap: ${siteUrl}/aggregator-feed.xml`,
        `Sitemap: ${siteUrl}/feed.xml`,
    ].join('\n');

    return new Response(body, {
        status: 200,
        headers: {
            'Content-Type': 'text/plain; charset=utf-8',
            'Cache-Control': 'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400',
        },
    });
}

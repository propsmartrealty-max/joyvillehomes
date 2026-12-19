import { ARD_CATALOG } from '../ai-catalog.json/route';

export const dynamic = 'force-static';

export async function GET() {
    return new Response(JSON.stringify(ARD_CATALOG, null, 2), {
        status: 200,
        headers: {
            'Content-Type': 'application/json; charset=utf-8',
            'Access-Control-Allow-Origin': '*',
            'Cache-Control': 'public, max-age=3600, s-maxage=3600',
        },
    });
}

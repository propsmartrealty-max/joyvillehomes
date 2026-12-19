export const dynamic = 'force-static';

export async function GET() {
    const poppyManifest = {
        protocol_version: '1.0',
        organization: {
            name: 'Joyville Homes Pune (Shapoorji Pallonji Real Estate)',
            domain: 'joyville-homes.com',
        },
        agent: {
            protocols: [
                {
                    type: 'a2a',
                    endpoint: 'https://joyville-homes.com/.well-known/agent-card.json',
                    description:
                        'Agent-to-agent discovery for Joyville Pune property search, verified pricing, floor plans, MahaRERA checks, and ROI estimation.',
                },
                {
                    type: 'mcp',
                    endpoint: 'https://joyville-homes.com/api/mcp',
                    description:
                        'Model Context Protocol Streamable HTTP server exposing search_projects, get_project_details, and calculate_roi_estimate tools.',
                },
            ],
        },
        apis: [
            {
                type: 'rest',
                url: 'https://joyville-homes.com/api/concierge',
                description: 'AI Concierge API for Joyville Pune residential inquiries and property guidance.',
            },
        ],
        web: {},
    };

    return new Response(JSON.stringify(poppyManifest, null, 2), {
        status: 200,
        headers: {
            'Content-Type': 'application/json; charset=utf-8',
            'Access-Control-Allow-Origin': '*',
            'Cache-Control': 'public, max-age=3600, s-maxage=3600',
        },
    });
}

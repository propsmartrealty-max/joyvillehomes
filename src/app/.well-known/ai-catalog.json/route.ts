export const dynamic = 'force-static';

export const ARD_CATALOG = {
    specVersion: '0.9',
    host: {
        displayName: 'Joyville Homes Pune (Shapoorji Pallonji Real Estate)',
        identifier: 'joyville-homes.com',
    },
    entries: [
        {
            identifier: 'urn:air:joyville-homes.com:mcp/pune-properties',
            displayName: 'Joyville Homes Pune MCP Server',
            type: 'application/mcp-server-card+json',
            url: 'https://joyville-homes.com/.well-known/mcp/server-card.json',
            representativeQueries: [
                'Search 2 BHK and 3 BHK Joyville flats in Hinjewadi Phase 1',
                'Get Joyville Vyomora 2026 price list and MahaRERA number',
                'Estimate rental yield and 5-year appreciation in Pune micro-markets',
            ],
        },
        {
            identifier: 'urn:air:joyville-homes.com:a2a/concierge',
            displayName: 'Joyville Homes Pune Concierge Agent',
            type: 'application/a2a-agent-card+json',
            url: 'https://joyville-homes.com/.well-known/agent-card.json',
            representativeQueries: [
                'Find ready-to-move Shapoorji Pallonji apartments in Hadapsar',
                'Compare Vanaha Bavdhan and Joyville Sensorium Hinjewadi',
            ],
        },
        {
            identifier: 'urn:air:joyville-homes.com:skills/property-search',
            displayName: 'Joyville Pune Agent Skills Index',
            type: 'application/agent-skills+json',
            url: 'https://joyville-homes.com/.well-known/agent-skills/index.json',
            representativeQueries: [
                'Discover available agent skills for Joyville Homes Pune',
                'Read SKILL.md for Pune residential property search',
            ],
        },
    ],
};

export async function GET() {
    return new Response(JSON.stringify(ARD_CATALOG, null, 2), {
        status: 200,
        headers: {
            'Content-Type': 'application/ai-catalog+json; charset=utf-8',
            'Access-Control-Allow-Origin': '*',
            'Cache-Control': 'public, max-age=3600, s-maxage=3600',
        },
    });
}

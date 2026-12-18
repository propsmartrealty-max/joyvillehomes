export const dynamic = 'force-static';

export async function GET() {
    const agentCard = {
        name: 'Joyville Homes Pune Concierge Agent',
        description:
            'Official Shapoorji Pallonji & Joyville Homes Pune AI agent for residential property discovery, verified 2026 pricing, floor plans, MahaRERA verification, and ROI intelligence across Hinjewadi, Hadapsar, Bavdhan, and Purandar.',
        version: '1.0.0',
        protocolVersion: '0.3.0',
        url: 'https://joyville-homes.com/api/concierge',
        documentationUrl: 'https://joyville-homes.com/llms.txt',
        provider: {
            organization: 'Shapoorji Pallonji Real Estate (Joyville Homes Pune Partner)',
            url: 'https://joyville-homes.com',
        },
        supportedInterfaces: [
            {
                url: 'https://joyville-homes.com/api/concierge',
                protocolBinding: 'HTTP+JSON',
                protocolVersion: '0.3.0',
            },
            {
                url: 'https://joyville-homes.com/api/mcp',
                protocolBinding: 'JSONRPC',
                protocolVersion: '0.3.0',
            },
        ],
        capabilities: {
            streaming: false,
            pushNotifications: false,
            stateTransitionHistory: false,
        },
        defaultInputModes: ['text/plain', 'application/json'],
        defaultOutputModes: ['application/json', 'text/markdown'],
        skills: [
            {
                id: 'search-pune-projects',
                name: 'Search Joyville Pune Projects',
                description:
                    'Search all 12 Shapoorji Pallonji & Joyville Pune developments by micro-market (Hinjewadi, Hadapsar, Bavdhan, Purandar), budget, and BHK configuration.',
                tags: ['real-estate', 'pune', 'search', 'maharera'],
                examples: [
                    'Find 2 BHK flats in Hinjewadi Phase 1 under 1 Crore',
                    'List ready-to-move projects in Hadapsar',
                ],
            },
            {
                id: 'get-project-cost-sheet',
                name: 'Get Verified Pricing & Floor Plans',
                description:
                    'Retrieve verified 2026 cost sheets, carpet areas, MahaRERA registration numbers, and possession timelines for any Joyville Pune project.',
                tags: ['pricing', 'floor-plans', 'maharera'],
                examples: [
                    'Get Joyville Vyomora Hinjewadi price list and MahaRERA number',
                    'Show floor plans for Joyville Sensorium',
                ],
            },
            {
                id: 'estimate-investment-roi',
                name: 'Pune Real Estate ROI & Rental Yield Estimator',
                description:
                    'Calculate projected rental yields, monthly rental income, and 5-year capital appreciation across Pune IT and township corridors.',
                tags: ['roi', 'investment', 'nri', 'analytics'],
                examples: ['Estimate 5-year ROI for a 95 Lakh 2 BHK in Hinjewadi Phase 1'],
            },
        ],
    };

    return new Response(JSON.stringify(agentCard, null, 2), {
        status: 200,
        headers: {
            'Content-Type': 'application/json; charset=utf-8',
            'Access-Control-Allow-Origin': '*',
            'Cache-Control': 'public, max-age=3600, s-maxage=3600',
        },
    });
}

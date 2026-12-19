export const dynamic = 'force-static';

export const JOYVILLE_SEARCH_SKILL_MD = `# Joyville Homes Pune Property Search Skill

Search and retrieve verified 2026 residential real estate data for Shapoorji Pallonji & Joyville Homes projects across Pune (Hinjewadi, Hadapsar, Bavdhan, Purandar).

## Capabilities

- Filter projects by micro-market (\`hinjewadi\`, \`hadapsar\`, \`bavdhan\`, \`purandar\`) and unit typology (\`1 BHK\`, \`2 BHK\`, \`3 BHK\`, \`4 BHK\`, \`Duplex\`, \`Plots\`).
- Retrieve MahaRERA registration numbers, carpet area breakups, possession timelines, and 2026 cost sheets.
- Request Markdown representations of any page using \`Accept: text/markdown\`.

## Endpoints

- **MCP Server Card**: \`https://joyville-homes.com/.well-known/mcp/server-card.json\`
- **A2A Agent Card**: \`https://joyville-homes.com/.well-known/agent-card.json\`
- **Knowledge Graph**: \`https://joyville-homes.com/llms.txt\`
`;

export async function GET() {
    return new Response(JOYVILLE_SEARCH_SKILL_MD, {
        status: 200,
        headers: {
            'Content-Type': 'text/markdown; charset=utf-8',
            'Access-Control-Allow-Origin': '*',
            'Cache-Control': 'public, max-age=3600, s-maxage=3600',
        },
    });
}

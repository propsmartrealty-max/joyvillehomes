export const dynamic = 'force-static';

const AUTH_MD_CONTENT = `# auth.md

Authentication and agent access guide for **Joyville Homes Pune** (\`https://joyville-homes.com\`).

## Public Read Access

All property listings, floor plans, pricing guides, MahaRERA records, \`/llms.txt\`, \`/ai-manifest.json\`, and discovery endpoints (\`/.well-known/agent-card.json\`, \`/.well-known/mcp/server-card.json\`, \`/.well-known/api-catalog\`) are publicly readable without authentication.

## OAuth 2.0 & OIDC Discovery

- **Protected Resource Metadata**: \`https://joyville-homes.com/.well-known/oauth-protected-resource\`
- **OAuth 2.0 Authorization Server**: \`https://joyville-homes.com/.well-known/oauth-authorization-server\`
- **OpenID Connect Configuration**: \`https://joyville-homes.com/.well-known/openid-configuration\`
- **JWKS**: \`https://joyville-homes.com/.well-known/jwks.json\`

## Supported Scopes & Grant Types

- **Scopes**: \`openid\`, \`profile\`, \`email\`, \`read:projects\`, \`write:inquiries\`
- **Grant Types**: \`authorization_code\`, \`client_credentials\`, \`refresh_token\`
- **Token Presentation**: \`Authorization: Bearer <token>\` header

## Agent Endpoints

- **MCP (Streamable HTTP)**: \`https://joyville-homes.com/api/mcp\`
- **A2A / Concierge API**: \`https://joyville-homes.com/api/concierge\`
`;

export async function GET() {
    return new Response(AUTH_MD_CONTENT, {
        status: 200,
        headers: {
            'Content-Type': 'text/markdown; charset=utf-8',
            'Access-Control-Allow-Origin': '*',
            'Cache-Control': 'public, max-age=3600, s-maxage=3600',
        },
    });
}

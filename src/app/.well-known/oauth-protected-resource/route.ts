export const dynamic = 'force-static';

export async function GET() {
    const metadata = {
        resource: 'https://joyville-homes.com',
        authorization_servers: ['https://joyville-homes.com'],
        scopes_supported: [
            'openid',
            'profile',
            'email',
            'read:projects',
            'write:inquiries',
        ],
        bearer_methods_supported: ['header'],
        resource_name: 'Joyville Homes Pune Official Portal',
        resource_documentation: 'https://joyville-homes.com/llms.txt',
    };

    return new Response(JSON.stringify(metadata, null, 2), {
        status: 200,
        headers: {
            'Content-Type': 'application/json; charset=utf-8',
            'Access-Control-Allow-Origin': '*',
            'Cache-Control': 'public, max-age=3600, s-maxage=3600',
        },
    });
}

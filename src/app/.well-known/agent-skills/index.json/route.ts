import crypto from 'crypto';
import { JOYVILLE_SEARCH_SKILL_MD } from '../joyville-pune-search/SKILL.md/route';

export const dynamic = 'force-static';

export async function GET() {
    const digest = `sha256:${crypto
        .createHash('sha256')
        .update(JOYVILLE_SEARCH_SKILL_MD, 'utf8')
        .digest('hex')}`;

    const index = {
        $schema: 'https://schemas.agentskills.io/discovery/0.2.0/schema.json',
        skills: [
            {
                name: 'joyville-pune-search',
                type: 'skill-md',
                description:
                    'Search Shapoorji Pallonji & Joyville Homes Pune projects by micro-market, BHK configuration, 2026 pricing, and MahaRERA registration.',
                url: '/.well-known/agent-skills/joyville-pune-search/SKILL.md',
                digest,
            },
        ],
    };

    return new Response(JSON.stringify(index, null, 2), {
        status: 200,
        headers: {
            'Content-Type': 'application/json; charset=utf-8',
            'Access-Control-Allow-Origin': '*',
            'Cache-Control': 'public, max-age=3600, s-maxage=3600',
        },
    });
}

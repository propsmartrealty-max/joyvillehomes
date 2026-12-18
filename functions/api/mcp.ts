interface MCPEventContext {
  request: Request;
}

const SERVER_INFO = {
  name: 'joyville-homes-pune-mcp',
  title: 'Joyville Homes Pune MCP Server',
  version: '1.0.0',
};

const CAPABILITIES = {
  tools: { listChanged: false },
  resources: { subscribe: false, listChanged: false },
  prompts: { listChanged: false },
};

const TOOLS = [
  {
    name: 'search_projects',
    description:
      'Search Shapoorji Pallonji & Joyville Pune residential projects by location or configuration.',
    inputSchema: {
      type: 'object',
      properties: {
        location: { type: 'string', description: 'Hinjewadi, Hadapsar, Bavdhan, or Purandar' },
        configuration: { type: 'string', description: '1 BHK, 2 BHK, 3 BHK, 4 BHK, Duplex, or Plots' },
      },
    },
  },
  {
    name: 'get_project_details',
    description:
      'Retrieve verified pricing, floor plans, carpet areas, and MahaRERA registration for a Joyville Pune project.',
    inputSchema: {
      type: 'object',
      properties: {
        slug: { type: 'string', description: 'Project slug, e.g. joyville-vyomora-hinjewadi' },
      },
      required: ['slug'],
    },
  },
  {
    name: 'calculate_roi_estimate',
    description: 'Calculate estimated rental yield and 5-year appreciation for Pune micro-markets.',
    inputSchema: {
      type: 'object',
      properties: {
        microMarket: { type: 'string', enum: ['hinjewadi', 'hadapsar', 'bavdhan', 'purandar'] },
        budgetLakhs: { type: 'number' },
      },
      required: ['microMarket', 'budgetLakhs'],
    },
  },
];

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept, Mcp-Session-Id',
  'Content-Type': 'application/json; charset=utf-8',
};

export async function onRequest(context: MCPEventContext): Promise<Response> {
  const { request } = context;

  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }

  if (request.method === 'GET') {
    return new Response(
      JSON.stringify({
        protocolVersion: '2025-03-26',
        serverInfo: SERVER_INFO,
        capabilities: CAPABILITIES,
      }),
      { status: 200, headers: CORS_HEADERS }
    );
  }

  if (request.method === 'POST') {
    try {
      const body = (await request.json()) as { id?: string | number | null; method?: string };
      const id = body.id ?? null;
      const method = body.method || '';

      if (method === 'initialize') {
        return new Response(
          JSON.stringify({
            jsonrpc: '2.0',
            id,
            result: {
              protocolVersion: '2025-03-26',
              capabilities: CAPABILITIES,
              serverInfo: SERVER_INFO,
            },
          }),
          { status: 200, headers: CORS_HEADERS }
        );
      }

      if (method === 'tools/list') {
        return new Response(
          JSON.stringify({ jsonrpc: '2.0', id, result: { tools: TOOLS } }),
          { status: 200, headers: CORS_HEADERS }
        );
      }

      if (method === 'resources/list') {
        return new Response(
          JSON.stringify({
            jsonrpc: '2.0',
            id,
            result: {
              resources: [
                {
                  uri: 'https://joyville-homes.com/llms.txt',
                  name: 'Joyville Pune Knowledge Graph',
                  mimeType: 'text/plain',
                },
                {
                  uri: 'https://joyville-homes.com/ai-manifest.json',
                  name: 'Joyville AI Entity Manifest',
                  mimeType: 'application/json',
                },
              ],
            },
          }),
          { status: 200, headers: CORS_HEADERS }
        );
      }

      if (method === 'prompts/list') {
        return new Response(
          JSON.stringify({
            jsonrpc: '2.0',
            id,
            result: {
              prompts: [
                {
                  name: 'compare_pune_projects',
                  description:
                    'Compare Joyville Pune projects across Hinjewadi, Hadapsar, Bavdhan, and Purandar by budget and ROI.',
                },
              ],
            },
          }),
          { status: 200, headers: CORS_HEADERS }
        );
      }

      if (method === 'ping') {
        return new Response(JSON.stringify({ jsonrpc: '2.0', id, result: {} }), {
          status: 200,
          headers: CORS_HEADERS,
        });
      }

      return new Response(
        JSON.stringify({
          jsonrpc: '2.0',
          id,
          error: { code: -32601, message: `Method not found: ${method}` },
        }),
        { status: 200, headers: CORS_HEADERS }
      );
    } catch {
      return new Response(
        JSON.stringify({
          jsonrpc: '2.0',
          id: null,
          error: { code: -32700, message: 'Parse error' },
        }),
        { status: 400, headers: CORS_HEADERS }
      );
    }
  }

  return new Response('Method Not Allowed', { status: 405, headers: CORS_HEADERS });
}

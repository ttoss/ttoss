import { App, bodyParser } from '@ttoss/http-server';
import { apiCall, createMcpRouter, McpServer } from 'src/index';
import request from 'supertest';

const MCP_ACCEPT = 'application/json, text/event-stream';

const rpc = (app: App, body: object) => {
  return request(app.callback())
    .post('/mcp')
    .send({ jsonrpc: '2.0', ...body })
    .set('Content-Type', 'application/json')
    .set('Accept', MCP_ACCEPT);
};

describe('createMcpRouter with fetch', () => {
  test('apiCall runs its request on the injected fetch', async () => {
    const fetch = jest.fn(async (_input: string | URL | Request) => {
      return Response.json({ id: 'created' });
    });
    let result: unknown;
    const mcpServer = new McpServer({ name: 'test', version: '1.0.0' });
    mcpServer.registerTool(
      'create-item',
      { description: 'Create an item', inputSchema: {} },
      async () => {
        result = await apiCall('POST', 'https://tenant.example/items', {
          body: { name: 'widget' },
          headers: { 'X-Trace': 'kept' },
        });
        return { content: [{ type: 'text', text: 'done' }] };
      }
    );
    const app = new App();
    app.use(bodyParser());
    app.use(createMcpRouter(mcpServer, { fetch }).routes());

    await rpc(app, {
      method: 'initialize',
      params: {
        protocolVersion: '2024-11-05',
        capabilities: {},
        clientInfo: { name: 'test-client', version: '1.0.0' },
      },
      id: 1,
    });
    const toolRes = await rpc(app, {
      method: 'tools/call',
      params: { name: 'create-item', arguments: {} },
      id: 2,
    });

    expect(toolRes.status).toBe(200);
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(fetch).toHaveBeenCalledWith('https://tenant.example/items', {
      method: 'POST',
      headers: { 'X-Trace': 'kept', 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'widget' }),
    });
    expect(result).toEqual({ id: 'created' });
  });
});

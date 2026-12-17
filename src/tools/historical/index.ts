import {ApiClient} from '../../http/client.js';
import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {historiesInputSchema} from './schema.js';
import {historiesHandler} from './handler.js';
import {readOnlyToolAnnotations} from '../../config/tool-annotations.js';

export function registerHistoriesTool(server: McpServer, client: ApiClient): void {
	server.registerTool('get_histories', { title: 'Historical prices', description: 'Returns daily to yearly OHLC prices, adj_close and volume for one stock, ETF, mutual fund or index across ~60 markets. Records can include dividends, splits and fund capital gains where available. Indices have prices only. History goes back to 1970 and updates daily for the prior trading day. No matches yield empty items and null asset metadata.', inputSchema: historiesInputSchema, annotations: readOnlyToolAnnotations }, (input) => historiesHandler(input, client));
}

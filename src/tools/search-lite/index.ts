import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {searchLiteInputSchema} from './schema.js';
import {searchLiteHandler} from './handler.js';
import {ApiClient} from '../../http/client.js';
import {readOnlyToolAnnotations} from '../../config/tool-annotations.js';

export function registerSearchLiteTool(server: McpServer, client: ApiClient): void {
	server.registerTool('get_search_lite', { title: 'Lightweight asset search', description: 'Searches stocks, ETFs and mutual funds by name, ticker, symbol list or filters. Matches include symbol and logo plus identity, price and performance fields such as current_price and one_year_return, selectable via select_identifiers. Prices update hourly.', inputSchema: searchLiteInputSchema, annotations: readOnlyToolAnnotations }, (input) => searchLiteHandler(input, client));
}

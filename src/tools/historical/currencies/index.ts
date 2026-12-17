import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {historiesCurrenciesInputSchema} from './schema.js';
import {historiesCurrenciesHandler} from './handler.js';
import {ApiClient} from '../../../http/client.js';
import {readOnlyToolAnnotations} from '../../../config/tool-annotations.js';

export function registerHistoriesCurrenciesTool(server: McpServer, client: ApiClient): void {
	server.registerTool('get_histories_currencies', { title: 'Historical forex rates', description: 'Returns daily to yearly open, high, low, close and adj_close rates in units of currency_to per unit of currency_from. Covers ~150 currencies with history from 1996 depending on the pair. Updates daily for the prior trading day. Pages include search_after_token. No data yields empty items and null metadata.', inputSchema: historiesCurrenciesInputSchema, annotations: readOnlyToolAnnotations }, (input) => historiesCurrenciesHandler(input, client));
}

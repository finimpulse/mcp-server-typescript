import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {holdingsHistoryInputSchema} from './schema.js';
import {holdingsHistoryHandler} from './handler.js';
import {ApiClient} from '../../../http/client.js';
import {readOnlyToolAnnotations} from '../../../config/tool-annotations.js';

export function registerHoldingsHistoryTool(server: McpServer, client: ApiClient): void {
	server.registerTool('get_holdings_history', { title: 'Historical ETF holdings', description: 'Returns the full portfolio of one ETF on one reporting date, with asset, name, shares, weight_pct and market_value per position. Supports filtering, sorting and pagination. Missing coverage for the symbol and date yields empty items.', inputSchema: holdingsHistoryInputSchema, annotations: readOnlyToolAnnotations }, (input) => holdingsHistoryHandler(input, client));
}

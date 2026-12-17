import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {holdingsGeneralInputSchema} from './schema.js';
import {holdingsGeneralHandler} from './handler.js';
import {ApiClient} from '../../../http/client.js';
import {readOnlyToolAnnotations} from '../../../config/tool-annotations.js';

export function registerHoldingsGeneralTool(server: McpServer, client: ApiClient): void {
	server.registerTool('get_holdings_general', { title: 'Holdings overview', description: 'Returns asset allocation, sector exposure and aggregate valuation metrics for the holdings of one ETF or mutual fund. All fields are null for stocks.', inputSchema: holdingsGeneralInputSchema, annotations: readOnlyToolAnnotations }, (input) => holdingsGeneralHandler(input, client));
}

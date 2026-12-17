import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {holdingsHistoryDatesInputSchema} from './schema.js';
import {holdingsHistoryDatesHandler} from './handler.js';
import {ApiClient} from '../../../http/client.js';
import {readOnlyToolAnnotations} from '../../../config/tool-annotations.js';

export function registerHoldingsHistoryDatesTool(server: McpServer, client: ApiClient): void {
	server.registerTool('get_holdings_history_dates', { title: 'Historical holdings reporting dates', description: 'Lists available reporting dates for one ETF as history_date (YYYY-MM-DD) in each item. Most ETFs start on 2026-01-01, with ~500 going back to 2023–2025. Updates range from several times a week to monthly. No coverage yields empty items.', inputSchema: holdingsHistoryDatesInputSchema, annotations: readOnlyToolAnnotations }, (input) => holdingsHistoryDatesHandler(input, client));
}

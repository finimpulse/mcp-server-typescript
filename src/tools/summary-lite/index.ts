import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {summaryLiteInputSchema} from './schema.js';
import {summaryLiteHandler} from './handler.js';
import {ApiClient} from '../../http/client.js';
import {readOnlyToolAnnotations} from '../../config/tool-annotations.js';

export function registerSummaryLiteTool(server: McpServer, client: ApiClient): void {
	server.registerTool('get_summary_lite', { title: 'Lightweight asset summary', description: 'Returns a compact snapshot for one stock, ETF or mutual fund with symbol, logo and fields selectable via select_identifiers including current_price and the 52-week range. Stock fields include dividend_yield, market_cap, beta and valuation ratios. Prices and market_cap update hourly.', inputSchema: summaryLiteInputSchema, annotations: readOnlyToolAnnotations }, (input) => summaryLiteHandler(input, client));
}

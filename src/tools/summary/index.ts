import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {summaryInputSchema} from './schema.js';
import {summaryHandler} from './handler.js';
import {ApiClient} from '../../http/client.js';
import {readOnlyToolAnnotations} from '../../config/tool-annotations.js';

export function registerSummaryTool(server: McpServer, client: ApiClient): void {
	server.registerTool('get_summary', { title: 'Asset summary', description: 'Returns a full snapshot for one stock, ETF or mutual fund, including symbol, profile, market data, fundamentals, statistics and risk. Coverage includes ownership and analyst data for stocks and performance metrics for funds. Prices update hourly.', inputSchema: summaryInputSchema, annotations: readOnlyToolAnnotations }, (input) => summaryHandler(input, client));
}

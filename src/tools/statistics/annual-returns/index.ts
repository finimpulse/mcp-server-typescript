import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {statisticsAnnualReturnsInputSchema} from './schema.js';
import {statisticsAnnualReturnsHandler} from './handler.js';
import {ApiClient} from '../../../http/client.js';
import {readOnlyToolAnnotations} from '../../../config/tool-annotations.js';

export function registerStatisticsAnnualReturnsTool(server: McpServer, client: ApiClient): void {
	server.registerTool('get_statistics_annual_returns', { title: 'Annual returns for ETFs & mutual funds', description: 'Returns calendar-year total returns for ETFs and mutual funds with quarterly breakdowns and category comparisons where available. Stocks return no records.', inputSchema: statisticsAnnualReturnsInputSchema, annotations: readOnlyToolAnnotations }, (input) => statisticsAnnualReturnsHandler(input, client));
}

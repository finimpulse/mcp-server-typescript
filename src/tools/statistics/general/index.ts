import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {statisticsGeneralInputSchema} from './schema.js';
import {statisticsGeneralHandler} from './handler.js';
import {ApiClient} from '../../../http/client.js';
import {readOnlyToolAnnotations} from '../../../config/tool-annotations.js';

export function registerStatisticsGeneralTool(server: McpServer, client: ApiClient): void {
	server.registerTool('get_statistics_general', { title: 'Statistics for companies, ETFs & mutual funds', description: 'Returns price, valuation, dividend, risk and performance statistics for one symbol. Stocks include ownership, financial ratios and analyst data. ETFs and mutual funds include trailing returns, category comparisons and rankings.', inputSchema: statisticsGeneralInputSchema, annotations: readOnlyToolAnnotations }, (input) => statisticsGeneralHandler(input, client));
}

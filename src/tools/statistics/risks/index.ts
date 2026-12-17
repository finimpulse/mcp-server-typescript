import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {statisticsRisksInputSchema} from './schema.js';
import {statisticsRisksHandler} from './handler.js';
import {ApiClient} from '../../../http/client.js';
import {readOnlyToolAnnotations} from '../../../config/tool-annotations.js';

export function registerStatisticsRisksTool(server: McpServer, client: ApiClient): void {
	server.registerTool('get_statistics_risks', { title: 'Risk & risk-adjusted performance metrics', description: 'Returns alpha, beta, Sharpe and Treynor ratios, R-squared, standard deviation and mean annual return over 3, 5 and 10 years. Mutual funds have full coverage. Stocks and ETFs may have no records.', inputSchema: statisticsRisksInputSchema, annotations: readOnlyToolAnnotations }, (input) => statisticsRisksHandler(input, client));
}

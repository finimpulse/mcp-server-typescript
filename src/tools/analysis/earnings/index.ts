import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {analysisEarningsInputSchema} from './schema.js';
import {analysisEarningsHandler} from './handler.js';
import {ApiClient} from '../../../http/client.js';
import {readOnlyToolAnnotations} from '../../../config/tool-annotations.js';

export function registerAnalysisEarningsTool(server: McpServer, client: ApiClient): void {
	server.registerTool(
		'get_analysis_earnings',
		{
			title: 'Earnings & analyst estimates',
			description: 'Returns reported EPS, earnings and revenue estimates, trends, revisions and growth comparisons by ticker. Supports GAAP and normalized values. Primarily covers stocks. ETFs and mutual funds may have no records.',
			inputSchema: analysisEarningsInputSchema,
			annotations: readOnlyToolAnnotations,
		},
		(input) => analysisEarningsHandler(input, client),
	);
}

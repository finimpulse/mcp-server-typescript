import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {analysisRecommendationsInputSchema} from './schema.js';
import {analysisRecommendationsHandler} from './handler.js';
import {ApiClient} from '../../../http/client.js';
import {readOnlyToolAnnotations} from '../../../config/tool-annotations.js';

export function registerAnalysisRecommendationsTool(server: McpServer, client: ApiClient): void {
	server.registerTool(
		'get_analysis_recommendations',
		{
			title: 'Analyst recommendations',
			description: 'Returns periodic counts of Strong Buy, Buy, Hold, Sell and Strong Sell recommendations for one ticker. Primarily covers stocks. ETFs and mutual funds may have no records.',
			inputSchema: analysisRecommendationsInputSchema,
			annotations: readOnlyToolAnnotations,
		},
		(input) => analysisRecommendationsHandler(input, client),
	);
}

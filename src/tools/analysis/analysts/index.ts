import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {analysisAnalystsInputSchema} from './schema.js';
import {analysisAnalystsHandler} from './handler.js';
import {ApiClient} from '../../../http/client.js';
import {readOnlyToolAnnotations} from '../../../config/tool-annotations.js';

export function registerAnalysisAnalystsTool(server: McpServer, client: ApiClient): void {
	server.registerTool(
		'get_analysis_analysts',
		{
			title: 'Analyst coverage, ratings & price targets',
			description: 'Returns analyst coverage by ticker with scores, current ratings, sentiment, price targets and the latest announcement_date per analyst. Primarily covers stocks. ETFs and mutual funds may have no records.',
			inputSchema: analysisAnalystsInputSchema,
			annotations: readOnlyToolAnnotations,
		},
		(input) => analysisAnalystsHandler(input, client),
	);
}

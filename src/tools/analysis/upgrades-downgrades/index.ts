import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {analysisUpgradesDowngradesInputSchema} from './schema.js';
import {analysisUpgradesDowngradesHandler} from './handler.js';
import {ApiClient} from '../../../http/client.js';
import {readOnlyToolAnnotations} from '../../../config/tool-annotations.js';

export function registerAnalysisUpgradesDowngradesTool(server: McpServer, client: ApiClient): void {
	server.registerTool(
		'get_analysis_upgrades_downgrades',
		{
			title: 'Analyst upgrades, downgrades & price target changes',
			description: 'Returns analyst upgrades, downgrades, reiterations and price target changes by ticker, with firm, grade_date, action, prior and current grades and targets. Coverage is rare for ETFs and mutual funds.',
			inputSchema: analysisUpgradesDowngradesInputSchema,
			annotations: readOnlyToolAnnotations,
		},
		(input) => analysisUpgradesDowngradesHandler(input, client),
	);
}

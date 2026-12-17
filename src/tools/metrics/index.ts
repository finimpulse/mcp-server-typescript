import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {metricsInputSchema} from './schema.js';
import {metricsHandler} from './handler.js';
import {ApiClient} from '../../http/client.js';
import {readOnlyToolAnnotations} from '../../config/tool-annotations.js';

export function registerMetricsTool(server: McpServer, client: ApiClient): void {
	server.registerTool('get_metrics', { title: 'Financial metrics & dividends', description: 'Returns dividends, historical returns, profitability, growth, leverage and business quality metrics for one symbol. Primarily covers stocks and updates daily.', inputSchema: metricsInputSchema, annotations: readOnlyToolAnnotations }, (input) => metricsHandler(input, client));
}

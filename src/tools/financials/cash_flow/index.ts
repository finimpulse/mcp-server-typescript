import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {financialsCashFlowInputSchema} from './schema.js';
import {financialsCashFlowHandler} from './handler.js';
import {ApiClient} from '../../../http/client.js';
import {readOnlyToolAnnotations} from '../../../config/tool-annotations.js';

export function registerFinancialsCashFlowTool(server: McpServer, client: ApiClient): void {
	server.registerTool('get_financials_cash_flow', { title: 'Cash flow statements', description: 'Returns operating, investing and financing cash flows by annual, quarterly or trailing period. Coverage starts on 2021-09-30 and varies by company.', inputSchema: financialsCashFlowInputSchema, annotations: readOnlyToolAnnotations }, (input) => financialsCashFlowHandler(input, client));
}

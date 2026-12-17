import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {financialsBalanceSheetInputSchema} from './schema.js';
import {financialsBalanceSheetHandler} from './handler.js';
import {ApiClient} from '../../../http/client.js';
import {readOnlyToolAnnotations} from '../../../config/tool-annotations.js';

export function registerFinancialsBalanceSheetTool(server: McpServer, client: ApiClient): void {
	server.registerTool('get_financials_balance_sheet', { title: 'Balance sheets', description: 'Returns assets, liabilities and equity by annual, quarterly or trailing period. Covers stocks and some funds from 2021-09-30, subject to availability.', inputSchema: financialsBalanceSheetInputSchema, annotations: readOnlyToolAnnotations }, (input) => financialsBalanceSheetHandler(input, client));
}

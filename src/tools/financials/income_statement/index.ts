import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {financialsIncomeStatementInputSchema} from './schema.js';
import {financialsIncomeStatementHandler} from './handler.js';
import {ApiClient} from '../../../http/client.js';
import {readOnlyToolAnnotations} from '../../../config/tool-annotations.js';

export function registerFinancialsIncomeStatementTool(server: McpServer, client: ApiClient): void {
	server.registerTool('get_financials_income_statement', { title: 'Income statements', description: 'Returns company-wide revenue, expenses and net income by annual, quarterly or trailing period. Covers stocks and some funds from 2021-09-30, subject to availability.', inputSchema: financialsIncomeStatementInputSchema, annotations: readOnlyToolAnnotations }, (input) => financialsIncomeStatementHandler(input, client));
}

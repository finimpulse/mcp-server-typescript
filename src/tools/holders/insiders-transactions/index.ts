import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {holdersInsidersTransactionsInputSchema} from './schema.js';
import {holdersInsidersTransactionsHandler} from './handler.js';
import {ApiClient} from '../../../http/client.js';
import {readOnlyToolAnnotations} from '../../../config/tool-annotations.js';

export function registerHoldersInsidersTransactionsTool(server: McpServer, client: ApiClient): void {
	server.registerTool('get_holders_insiders_transactions', { title: 'Insider transactions', description: 'Returns individual insider transactions across filings for one stock. Records include start_date, filer_name, filer_relation, transaction_text, shares, value and ownership. ETF and mutual fund symbols return no records.', inputSchema: holdersInsidersTransactionsInputSchema, annotations: readOnlyToolAnnotations }, (input) => holdersInsidersTransactionsHandler(input, client));
}

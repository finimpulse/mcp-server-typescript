import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {secFilingsInsiderTransactionsInputSchema} from './schema.js';
import {secFilingsInsiderTransactionsHandler} from './handler.js';
import {ApiClient} from '../../../http/client.js';
import {readOnlyToolAnnotations} from '../../../config/tool-annotations.js';

export function registerSecFilingsInsiderTransactionsTool(server: McpServer, client: ApiClient): void {
	server.registerTool('get_sec_filings_insider_transactions', { title: 'SEC Form 4 insider transactions', description: 'Returns derivative and non-derivative transactions and holdings from one SEC Form 4 or 4/A, including transaction codes, shares after each trade, direct or indirect ownership, footnotes and filing_url. Covers US-listed stocks from 2015, earlier for some issuers. Updates daily with a one-day delay.', inputSchema: secFilingsInsiderTransactionsInputSchema, annotations: readOnlyToolAnnotations }, (input) => secFilingsInsiderTransactionsHandler(input, client));
}

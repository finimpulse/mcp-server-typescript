import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {secFilingsEventsInputSchema} from './schema.js';
import {secFilingsEventsHandler} from './handler.js';
import {ApiClient} from '../../../http/client.js';
import {readOnlyToolAnnotations} from '../../../config/tool-annotations.js';

export function registerSecFilingsEventsTool(server: McpServer, client: ApiClient): void {
	server.registerTool('get_sec_filings_events', { title: 'SEC filing events', description: 'Lists SEC filing events by symbol or cik with accession_number, form, cik, symbol, filing_date, report_date, primary_document and file_url per filing. Covers 8,000+ stock, ETF and mutual fund tickers since 1994. Updates daily with a one-day delay.', inputSchema: secFilingsEventsInputSchema, annotations: readOnlyToolAnnotations }, (input) => secFilingsEventsHandler(input, client));
}

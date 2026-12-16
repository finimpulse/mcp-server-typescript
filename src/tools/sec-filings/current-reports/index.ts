import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {secFilingsCurrentReportsInputSchema} from './schema.js';
import {secFilingsCurrentReportsHandler} from './handler.js';
import {ApiClient} from '../../../http/client.js';
import {readOnlyToolAnnotations} from '../../../config/tool-annotations.js';

export function registerSecFilingsCurrentReportsTool(server: McpServer, client: ApiClient): void {
	server.registerTool('get_sec_filings_current_reports', {
		title: 'SEC Form 8-K current reports',
		description: 'Returns the item titles and text, exhibit numbers and descriptions, and EDGAR link for one 8-K or 8-K/A filing. Call get_sec_filings_events first and filter by form (8-K, 8-K/A) to get the required accession_number and either symbol or cik. Use the events tool to find filings and this tool to read their report text.',
		inputSchema: secFilingsCurrentReportsInputSchema,
		annotations: readOnlyToolAnnotations,
	}, (input) => secFilingsCurrentReportsHandler(input, client));
}

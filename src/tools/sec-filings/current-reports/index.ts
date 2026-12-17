import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {secFilingsCurrentReportsInputSchema} from './schema.js';
import {secFilingsCurrentReportsHandler} from './handler.js';
import {ApiClient} from '../../../http/client.js';
import {readOnlyToolAnnotations} from '../../../config/tool-annotations.js';

export function registerSecFilingsCurrentReportsTool(server: McpServer, client: ApiClient): void {
	server.registerTool('get_sec_filings_current_reports', {
		title: 'SEC Form 8-K current reports',
		description: 'Returns item_sections with titles and text, exhibits with numbers and descriptions, and filing_url for one SEC Form 8-K or 8-K/A. Excludes exhibit contents. Covers US-listed stocks from 2015 and updates daily with a one-day delay.',
		inputSchema: secFilingsCurrentReportsInputSchema,
		annotations: readOnlyToolAnnotations,
	}, (input) => secFilingsCurrentReportsHandler(input, client));
}

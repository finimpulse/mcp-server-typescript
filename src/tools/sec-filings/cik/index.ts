import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {secFilingsCikInputSchema} from './schema.js';
import {secFilingsCikHandler} from './handler.js';
import {ApiClient} from '../../../http/client.js';
import {readOnlyToolAnnotations} from '../../../config/tool-annotations.js';

export function registerSecFilingsCikTool(server: McpServer, client: ApiClient): void {
	server.registerTool('get_sec_filings_cik', {
		title: 'SEC CIK lookup',
		description: 'Finds SEC filers including companies and investment managers by name, ticker or CIK. Each match includes cik, name, symbols and the EDGAR link sec_filings_url. Updates daily.',
		inputSchema: secFilingsCikInputSchema,
		annotations: readOnlyToolAnnotations,
	}, (input) => secFilingsCikHandler(input, client));
}

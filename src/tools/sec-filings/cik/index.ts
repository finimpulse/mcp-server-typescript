import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {secFilingsCikInputSchema} from './schema.js';
import {secFilingsCikHandler} from './handler.js';
import {ApiClient} from '../../../http/client.js';
import {readOnlyToolAnnotations} from '../../../config/tool-annotations.js';

export function registerSecFilingsCikTool(server: McpServer, client: ApiClient): void {
	server.registerTool('get_sec_filings_cik', {
		title: 'SEC CIK lookup',
		description: 'Finds a company or fund manager by name, ticker, or CIK number and returns its CIK, official name, tickers, and SEC EDGAR link. Use it to find a CIK for get_sec_filings_events or a filer_cik for get_sec_filings_institutional_holdings.',
		inputSchema: secFilingsCikInputSchema,
		annotations: readOnlyToolAnnotations,
	}, (input) => secFilingsCikHandler(input, client));
}

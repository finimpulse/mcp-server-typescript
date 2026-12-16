import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {secFilingsInstitutionalHoldingsInputSchema} from './schema.js';
import {secFilingsInstitutionalHoldingsHandler} from './handler.js';
import {ApiClient} from '../../../http/client.js';
import {readOnlyToolAnnotations} from '../../../config/tool-annotations.js';

export function registerSecFilingsInstitutionalHoldingsTool(server: McpServer, client: ApiClient): void {
	server.registerTool('get_sec_filings_institutional_holdings', {
		title: 'SEC Form 13F institutional holdings',
		description: 'Returns the portfolio positions and original filing rows reported by one investment manager in a single 13F filing. Find the required filer_cik with get_sec_filings_cik if needed, then pass it as cik to get_sec_filings_events and filter by form (13F-HR, 13F-HR/A) to get the required accession_number. For an aggregated list of institutional holders of a particular stock, use get_holders_institutional.',
		inputSchema: secFilingsInstitutionalHoldingsInputSchema,
		annotations: readOnlyToolAnnotations,
	}, (input) => secFilingsInstitutionalHoldingsHandler(input, client));
}

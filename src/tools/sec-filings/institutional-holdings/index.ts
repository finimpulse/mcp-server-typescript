import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {secFilingsInstitutionalHoldingsInputSchema} from './schema.js';
import {secFilingsInstitutionalHoldingsHandler} from './handler.js';
import {ApiClient} from '../../../http/client.js';
import {readOnlyToolAnnotations} from '../../../config/tool-annotations.js';

export function registerSecFilingsInstitutionalHoldingsTool(server: McpServer, client: ApiClient): void {
	server.registerTool('get_sec_filings_institutional_holdings', {
		title: 'SEC Form 13F institutional holdings',
		description: 'Returns quarter-end positions from one manager in a single SEC Form 13F-HR or 13F-HR/A, including cusip, shares, value_usd and original rows in subsidiaries. Coverage starts in 2015 and updates daily with a one-day delay.',
		inputSchema: secFilingsInstitutionalHoldingsInputSchema,
		annotations: readOnlyToolAnnotations,
	}, (input) => secFilingsInstitutionalHoldingsHandler(input, client));
}

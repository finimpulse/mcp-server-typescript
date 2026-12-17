import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {secFilingsBeneficialOwnershipInputSchema} from './schema.js';
import {secFilingsBeneficialOwnershipHandler} from './handler.js';
import {ApiClient} from '../../../http/client.js';
import {readOnlyToolAnnotations} from '../../../config/tool-annotations.js';

export function registerSecFilingsBeneficialOwnershipTool(server: McpServer, client: ApiClient): void {
	server.registerTool('get_sec_filings_beneficial_ownership', {
		title: 'SEC Schedule 13D / 13G beneficial ownership',
		description: 'Returns beneficial ownership and voting and dispositive power per reporting person in one SEC Schedule 13D or 13G filing or amendment. Covers US-listed stocks. Earlier SC 13D and SC 13G filings are excluded. Updates daily with a one-day delay.',
		inputSchema: secFilingsBeneficialOwnershipInputSchema,
		annotations: readOnlyToolAnnotations,
	}, (input) => secFilingsBeneficialOwnershipHandler(input, client));
}

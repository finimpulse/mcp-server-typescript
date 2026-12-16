import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {secFilingsBeneficialOwnershipInputSchema} from './schema.js';
import {secFilingsBeneficialOwnershipHandler} from './handler.js';
import {ApiClient} from '../../../http/client.js';
import {readOnlyToolAnnotations} from '../../../config/tool-annotations.js';

export function registerSecFilingsBeneficialOwnershipTool(server: McpServer, client: ApiClient): void {
	server.registerTool('get_sec_filings_beneficial_ownership', {
		title: 'SEC Schedule 13D / 13G beneficial ownership',
		description: 'Returns the reporting persons, beneficial ownership, and voting and dispositive power disclosed in one Schedule 13D or 13G filing. Call get_sec_filings_events for the issuer and filter by form (SCHEDULE 13D, SCHEDULE 13D/A, SCHEDULE 13G, SCHEDULE 13G/A) to get the required accession_number and either symbol or cik. Use get_holders_general for aggregate ownership and get_holders_insiders for insider holdings.',
		inputSchema: secFilingsBeneficialOwnershipInputSchema,
		annotations: readOnlyToolAnnotations,
	}, (input) => secFilingsBeneficialOwnershipHandler(input, client));
}

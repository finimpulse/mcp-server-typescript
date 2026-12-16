import {CallToolResult} from '@modelcontextprotocol/sdk/types.js';
import {ApiClient} from '../../../http/client.js';
import {SecFilingsBeneficialOwnershipResponse} from './types.js';
import {SecFilingsBeneficialOwnershipInput} from './schema.js';

export async function secFilingsBeneficialOwnershipHandler(input: SecFilingsBeneficialOwnershipInput, client: ApiClient): Promise<CallToolResult> {
	return client.request<SecFilingsBeneficialOwnershipResponse>('/v1/sec-filings/beneficial-ownership', 'POST', input);
}

import {CallToolResult} from '@modelcontextprotocol/sdk/types.js';
import {ApiClient} from '../../../http/client.js';
import {SecFilingsInstitutionalHoldingsResponse} from './types.js';
import {SecFilingsInstitutionalHoldingsInput} from './schema.js';

export async function secFilingsInstitutionalHoldingsHandler(input: SecFilingsInstitutionalHoldingsInput, client: ApiClient): Promise<CallToolResult> {
	return client.request<SecFilingsInstitutionalHoldingsResponse>('/v1/sec-filings/institutional-holdings', 'POST', input);
}

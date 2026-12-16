import {CallToolResult} from '@modelcontextprotocol/sdk/types.js';
import {ApiClient} from '../../../http/client.js';
import {SecFilingsCikResponse} from './types.js';
import {SecFilingsCikInput} from './schema.js';

export async function secFilingsCikHandler(input: SecFilingsCikInput, client: ApiClient): Promise<CallToolResult> {
	return client.request<SecFilingsCikResponse>('/v1/sec-filings/cik', 'POST', input);
}

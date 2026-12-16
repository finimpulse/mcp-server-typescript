import {CallToolResult} from '@modelcontextprotocol/sdk/types.js';
import {ApiClient} from '../../../http/client.js';
import {SecFilingsCurrentReportsResponse} from './types.js';
import {SecFilingsCurrentReportsInput} from './schema.js';

export async function secFilingsCurrentReportsHandler(input: SecFilingsCurrentReportsInput, client: ApiClient): Promise<CallToolResult> {
	return client.request<SecFilingsCurrentReportsResponse>('/v1/sec-filings/current-reports', 'POST', input);
}

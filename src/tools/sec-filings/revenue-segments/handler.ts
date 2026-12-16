import {CallToolResult} from '@modelcontextprotocol/sdk/types.js';
import {ApiClient} from '../../../http/client.js';
import {SecFilingsRevenueSegmentsResponse} from './types.js';
import {SecFilingsRevenueSegmentsInput} from './schema.js';

export async function secFilingsRevenueSegmentsHandler(input: SecFilingsRevenueSegmentsInput, client: ApiClient): Promise<CallToolResult> {
	return client.request<SecFilingsRevenueSegmentsResponse>('/v1/sec-filings/revenue-segments', 'POST', input);
}

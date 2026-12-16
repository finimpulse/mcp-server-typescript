import {CallToolResult} from '@modelcontextprotocol/sdk/types.js';
import {ApiClient} from '../../../http/client.js';
import {UsStocksQuotesResponse} from './types.js';
import {UsStocksQuotesInput} from './schema.js';

export async function usStocksQuotesHandler(input: UsStocksQuotesInput, client: ApiClient): Promise<CallToolResult> {
	return client.request<UsStocksQuotesResponse>('/v1/us-stocks/quotes', 'POST', input);
}

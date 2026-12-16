import {CallToolResult} from '@modelcontextprotocol/sdk/types.js';
import {ApiClient} from '../../../http/client.js';
import {UsStocksTradesResponse} from './types.js';
import {UsStocksTradesInput} from './schema.js';

export async function usStocksTradesHandler(input: UsStocksTradesInput, client: ApiClient): Promise<CallToolResult> {
	return client.request<UsStocksTradesResponse>('/v1/us-stocks/trades', 'POST', input);
}

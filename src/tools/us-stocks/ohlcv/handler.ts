import {CallToolResult} from '@modelcontextprotocol/sdk/types.js';
import {ApiClient} from '../../../http/client.js';
import {UsStocksOhlcvResponse} from './types.js';
import {UsStocksOhlcvInput} from './schema.js';

export async function usStocksOhlcvHandler(input: UsStocksOhlcvInput, client: ApiClient): Promise<CallToolResult> {
	return client.request<UsStocksOhlcvResponse>('/v1/us-stocks/ohlcv', 'POST', input);
}

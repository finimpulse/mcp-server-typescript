import {CallToolResult} from '@modelcontextprotocol/sdk/types.js';
import {ApiClient} from '../../../http/client.js';
import {UsStocksOhlcvHistoryResponse} from './types.js';
import {UsStocksOhlcvHistoryInput} from './schema.js';

export async function usStocksOhlcvHistoryHandler(input: UsStocksOhlcvHistoryInput, client: ApiClient): Promise<CallToolResult> {
	return client.request<UsStocksOhlcvHistoryResponse>('/v1/us-stocks/ohlcv/history', 'POST', input);
}

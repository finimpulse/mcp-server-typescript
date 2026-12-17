import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {usStocksOhlcvHistoryInputSchema} from './schema.js';
import {usStocksOhlcvHistoryHandler} from './handler.js';
import {ApiClient} from '../../../http/client.js';
import {readOnlyToolAnnotations} from '../../../config/tool-annotations.js';

export function registerUsStocksOhlcvHistoryTool(server: McpServer, client: ApiClient): void {
	server.registerTool(
		'get_us_stocks_ohlcv_history',
		{
			title: 'US historical intraday OHLCV',
			description: 'Returns 1-second, 1-minute, 1-hour or daily candles for US stocks and ETFs from 2023-03-28 with a one-day delay. Each candle includes symbol, timestamp, open, high, low, close and volume. Pages include search_after_token and replay_completed.',
			inputSchema: usStocksOhlcvHistoryInputSchema,
			annotations: readOnlyToolAnnotations,
		},
		(input) => usStocksOhlcvHistoryHandler(input, client),
	);
}

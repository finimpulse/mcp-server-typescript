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
			description: 'Returns 1-second, 1-minute, 1-hour, and daily candles with open, high, low, close, and volume for US stocks and ETFs only, with history from 2023-03-28 and a one-day update delay. Use it for historical intraday charts or backtests, and pass search_after_token to fetch the next page. Use get_us_stocks_ohlcv for real-time candles over the last 24 hours, get_market_price for a single current price snapshot, or get_histories for daily or weekly history across all markets.',
			inputSchema: usStocksOhlcvHistoryInputSchema,
			annotations: readOnlyToolAnnotations,
		},
		(input) => usStocksOhlcvHistoryHandler(input, client),
	);
}

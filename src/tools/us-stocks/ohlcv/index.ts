import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {usStocksOhlcvInputSchema} from './schema.js';
import {usStocksOhlcvHandler} from './handler.js';
import {ApiClient} from '../../../http/client.js';
import {readOnlyToolAnnotations} from '../../../config/tool-annotations.js';

export function registerUsStocksOhlcvTool(server: McpServer, client: ApiClient): void {
	server.registerTool(
		'get_us_stocks_ohlcv',
		{
			title: 'US real-time OHLCV candles',
			description: 'Returns 1-second, 1-minute, and 1-hour candles with open, high, low, close, and volume for US stocks and ETFs only over the last 24 hours. Use it for recent intraday charts, and pass search_after_token to fetch the next page. Use get_market_price for a single current price snapshot, get_us_stocks_ohlcv_history for candles for older periods from 2023-03-28, or get_histories for daily or weekly history across all markets.',
			inputSchema: usStocksOhlcvInputSchema,
			annotations: readOnlyToolAnnotations,
		},
		(input) => usStocksOhlcvHandler(input, client),
	);
}

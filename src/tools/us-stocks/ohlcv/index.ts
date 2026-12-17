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
			description: 'Returns real-time 1-second, 1-minute or 1-hour candles for US stocks and ETFs over the last 24 hours. Each candle includes symbol, timestamp, open, high, low, close and volume. Pages include search_after_token and replay_completed.',
			inputSchema: usStocksOhlcvInputSchema,
			annotations: readOnlyToolAnnotations,
		},
		(input) => usStocksOhlcvHandler(input, client),
	);
}

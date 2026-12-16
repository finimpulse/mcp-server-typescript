import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {usStocksTradesInputSchema} from './schema.js';
import {usStocksTradesHandler} from './handler.js';
import {ApiClient} from '../../../http/client.js';
import {readOnlyToolAnnotations} from '../../../config/tool-annotations.js';

export function registerUsStocksTradesTool(server: McpServer, client: ApiClient): void {
	server.registerTool(
		'get_us_stocks_trades',
		{
			title: 'US real-time trades',
			description: 'Returns individual trades with price, size, and initiating side when available for US stocks and ETFs only over the last 24 hours. Use it to inspect executions, and pass search_after_token to fetch the next page. Use get_market_price for a single current price snapshot, get_us_stocks_ohlcv_history for candles for older periods from 2023-03-28, or get_histories for daily or weekly history across all markets.',
			inputSchema: usStocksTradesInputSchema,
			annotations: readOnlyToolAnnotations,
		},
		(input) => usStocksTradesHandler(input, client),
	);
}

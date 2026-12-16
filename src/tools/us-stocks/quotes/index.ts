import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {usStocksQuotesInputSchema} from './schema.js';
import {usStocksQuotesHandler} from './handler.js';
import {ApiClient} from '../../../http/client.js';
import {readOnlyToolAnnotations} from '../../../config/tool-annotations.js';

export function registerUsStocksQuotesTool(server: McpServer, client: ApiClient): void {
	server.registerTool(
		'get_us_stocks_quotes',
		{
			title: 'US real-time quotes',
			description: 'Returns top-of-book bid and ask prices and sizes for US stocks and ETFs only over the last 24 hours. Use it to track quotes or spreads over time, and pass search_after_token to fetch the next page. Use get_market_price for a single current price snapshot, get_us_stocks_ohlcv_history for candles for older periods from 2023-03-28, or get_histories for daily or weekly history across all markets.',
			inputSchema: usStocksQuotesInputSchema,
			annotations: readOnlyToolAnnotations,
		},
		(input) => usStocksQuotesHandler(input, client),
	);
}

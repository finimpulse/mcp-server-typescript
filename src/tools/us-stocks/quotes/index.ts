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
			description: 'Returns real-time top-of-book quotes for US stocks and ETFs over the last 24 hours. Each quote includes symbol, timestamp, bid_price, bid_size, ask_price and ask_size. Pages include search_after_token and replay_completed.',
			inputSchema: usStocksQuotesInputSchema,
			annotations: readOnlyToolAnnotations,
		},
		(input) => usStocksQuotesHandler(input, client),
	);
}

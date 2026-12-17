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
			description: 'Returns individual real-time trades for US stocks and ETFs over the last 24 hours. Each trade includes symbol, timestamp, price, size and the initiating side when available. Pages include search_after_token and replay_completed.',
			inputSchema: usStocksTradesInputSchema,
			annotations: readOnlyToolAnnotations,
		},
		(input) => usStocksTradesHandler(input, client),
	);
}

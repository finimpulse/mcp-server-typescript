import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {marketPriceInputSchema} from './schema.js';
import {marketPriceHandler} from './handler.js';
import {ApiClient} from '../../http/client.js';
import {readOnlyToolAnnotations} from '../../config/tool-annotations.js';

export function registerMarketPriceTool(server: McpServer, client: ApiClient): void {
	server.registerTool('get_market_price', { title: 'Market prices', description: 'Returns the latest price snapshot for one stock, ETF or mutual fund across global markets. Stocks and ETFs include current_price, current_price_update_time and regular_market_price. Only US stocks and ETFs include pre_market_price and post_market_price. Mutual funds have regular session data only. Most exchanges update hourly.', inputSchema: marketPriceInputSchema, annotations: readOnlyToolAnnotations }, (input) => marketPriceHandler(input, client));
}

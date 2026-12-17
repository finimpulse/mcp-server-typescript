import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {searchInputSchema} from './schema.js';
import {searchHandler} from './handler.js';
import {ApiClient} from '../../http/client.js';
import {readOnlyToolAnnotations} from '../../config/tool-annotations.js';

export function registerSearchTool(server: McpServer, client: ApiClient): void {
	server.registerTool('get_search', { title: 'Asset search', description: 'Searches stocks, ETFs and mutual funds by name, ticker or screening criteria. Each match includes symbol, display_name, quote_type, exchange, sector, industry, prices, liquidity, moving averages and multi-year returns. Prices update hourly.', inputSchema: searchInputSchema, annotations: readOnlyToolAnnotations }, (input) => searchHandler(input, client));
}

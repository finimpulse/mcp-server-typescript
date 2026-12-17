import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {marketIndexInputSchema} from './schema.js';
import {marketIndexHandler} from './handler.js';
import {ApiClient} from '../../../http/client.js';
import {readOnlyToolAnnotations} from '../../../config/tool-annotations.js';

export function registerMarketIndexTool(server: McpServer, client: ApiClient): void {
	server.registerTool('get_market_index', { title: 'Global market index search', description: 'Searches ~39,000 global indices by name, symbol or filters. Returns symbol, logo and fields selectable via select_identifiers including the latest close (regular_market_price), daily change, 52-week range and one_year_return. Updates every 24 hours with no intraday prices.', inputSchema: marketIndexInputSchema, annotations: readOnlyToolAnnotations }, (input) => marketIndexHandler(input, client));
}

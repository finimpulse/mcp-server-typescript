import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {newsInputSchema} from './schema.js';
import {newsHandler} from './handler.js';
import {ApiClient} from '../../http/client.js';
import {readOnlyToolAnnotations} from '../../config/tool-annotations.js';

export function registerNewsTool(server: McpServer, client: ApiClient): void {
	server.registerTool('get_news', { title: 'Financial news', description: 'Returns news and press releases for one stock, ETF, mutual fund or index, including title, description, pub_date, related_tickers, provider_display_name and canonical_url. Coverage starts in 2025 with delays of up to 3 days. An empty search returns a "No news found" message.', inputSchema: newsInputSchema, annotations: readOnlyToolAnnotations }, (input) => newsHandler(input, client));
}

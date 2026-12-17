import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {holdersGeneralInputSchema} from './schema.js';
import {holdersGeneralHandler} from './handler.js';
import {ApiClient} from '../../../http/client.js';
import {readOnlyToolAnnotations} from '../../../config/tool-annotations.js';

export function registerHoldersGeneralTool(server: McpServer, client: ApiClient): void {
	server.registerTool('get_holders_general', { title: 'Institutional & insider ownership', description: 'Returns aggregate insider and institutional ownership percentages, institution counts and insider transaction flows for one stock. Most fields are null for ETFs and mutual funds.', inputSchema: holdersGeneralInputSchema, annotations: readOnlyToolAnnotations }, (input) => holdersGeneralHandler(input, client));
}

import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {holdersInsidersInputSchema} from './schema.js';
import {holdersInsidersHandler} from './handler.js';
import {ApiClient} from '../../../http/client.js';
import {readOnlyToolAnnotations} from '../../../config/tool-annotations.js';

export function registerHoldersInsidersTool(server: McpServer, client: ApiClient): void {
	server.registerTool('get_holders_insiders', { title: 'Company insider roster & activity', description: 'Lists insiders of one stock with their roles, latest actions and reported positions. Records include name, relation, transaction_description, latest_trans_date, position_direct and position_report_date. ETF and mutual fund symbols return no records.', inputSchema: holdersInsidersInputSchema, annotations: readOnlyToolAnnotations }, (input) => holdersInsidersHandler(input, client));
}

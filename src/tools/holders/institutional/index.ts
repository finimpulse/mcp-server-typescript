import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {holdersInstitutionalInputSchema} from './schema.js';
import {holdersInstitutionalHandler} from './handler.js';
import {ApiClient} from '../../../http/client.js';
import {readOnlyToolAnnotations} from '../../../config/tool-annotations.js';

export function registerHoldersInstitutionalTool(server: McpServer, client: ApiClient): void {
	server.registerTool('get_holders_institutional', { title: 'Institutional holders', description: 'Lists institutional holders of one stock with name, position_direct, position_report_date, pct_held and estimated value. ETF and mutual fund symbols typically return no records.', inputSchema: holdersInstitutionalInputSchema, annotations: readOnlyToolAnnotations }, (input) => holdersInstitutionalHandler(input, client));
}

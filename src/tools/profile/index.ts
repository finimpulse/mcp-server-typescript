import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {profileInputSchema} from './schema.js';
import {profileHandler} from './handler.js';
import {ApiClient} from '../../http/client.js';
import {readOnlyToolAnnotations} from '../../config/tool-annotations.js';

export function registerProfileTool(server: McpServer, client: ApiClient): void {
	server.registerTool('get_profile', { title: 'Profiles for companies, ETFs & mutual funds', description: 'Returns identity, classification and governance data for one stock, ETF or mutual fund. Fields include company officers and business descriptions for stocks, and investment style and net assets for funds where available.', inputSchema: profileInputSchema, annotations: readOnlyToolAnnotations }, (input) => profileHandler(input, client));
}

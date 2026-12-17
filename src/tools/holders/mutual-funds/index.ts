import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {holdersMutualFundsInputSchema} from './schema.js';
import {holdersMutualFundsHandler} from './handler.js';
import {ApiClient} from '../../../http/client.js';
import {readOnlyToolAnnotations} from '../../../config/tool-annotations.js';

export function registerHoldersMutualFundsTool(server: McpServer, client: ApiClient): void {
	server.registerTool('get_holders_mutual_funds', { title: 'Mutual fund & ETF holders', description: 'Lists mutual funds and ETFs holding one stock with name, position_direct, position_report_date, pct_held and estimated value. ETF and mutual fund symbols return no records.', inputSchema: holdersMutualFundsInputSchema, annotations: readOnlyToolAnnotations }, (input) => holdersMutualFundsHandler(input, client));
}

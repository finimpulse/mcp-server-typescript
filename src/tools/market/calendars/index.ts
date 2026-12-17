import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {marketCalendarsInputSchema} from './schema.js';
import {marketCalendarsHandler} from './handler.js';
import {ApiClient} from '../../../http/client.js';
import {readOnlyToolAnnotations} from '../../../config/tool-annotations.js';

export function registerMarketCalendarsTool(server: McpServer, client: ApiClient): void {
	server.registerTool('get_market_calendars', { title: 'Macroeconomic release calendar', description: 'Returns economic releases for 71 countries and the euro area with country_code_iso3, economic_release, start_date_time, period, prior and originally reported values. Covers recent releases and ~30 days ahead. Updates weekly. The field after_release_actual is null until publication.', inputSchema: marketCalendarsInputSchema, annotations: readOnlyToolAnnotations }, (input) => marketCalendarsHandler(input, client));
}

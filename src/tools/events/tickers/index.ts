import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {eventsTickersInputSchema} from './schema.js';
import {eventsTickersHandler} from './handler.js';
import {ApiClient} from '../../../http/client.js';
import {readOnlyToolAnnotations} from '../../../config/tool-annotations.js';

export function registerEventsTickersTool(server: McpServer, client: ApiClient): void {
	server.registerTool('get_events_tickers', { title: 'Corporate earnings & IPO calendar', description: 'Returns past and upcoming earnings and IPO events with symbol and start_date_time. The calendar extends ~14 months ahead for earnings and ~2–3 weeks for IPOs. Details include EPS estimates, actuals and surprises or IPO deal status and exchange. Updates weekly.', inputSchema: eventsTickersInputSchema, annotations: readOnlyToolAnnotations }, (input) => eventsTickersHandler(input, client));
}

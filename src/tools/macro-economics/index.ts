import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {macroEconomicsInputSchema} from './schema.js';
import {macroEconomicsHandler} from './handler.js';
import {ApiClient} from '../../http/client.js';
import {readOnlyToolAnnotations} from '../../config/tool-annotations.js';

export function registerMacroEconomicsTool(server: McpServer, client: ApiClient): void {
	server.registerTool('get_macro_economics', { title: 'Macroeconomic indicators', description: 'Returns 38 annual indicators per country_iso3 and year, covering GDP, inflation, unemployment, rates, trade, public finances and consumption. Covers 50+ countries with history back to 1970, current-year forecasts and quarterly updates. OECD Data Explorer terms apply, including attribution for use and redistribution.', inputSchema: macroEconomicsInputSchema, annotations: readOnlyToolAnnotations }, (input) => macroEconomicsHandler(input, client));
}

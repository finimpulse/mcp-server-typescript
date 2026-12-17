import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {financialsValuationMeasuresInputSchema} from './schema.js';
import {financialsValuationMeasuresHandler} from './handler.js';
import {ApiClient} from '../../../http/client.js';
import {readOnlyToolAnnotations} from '../../../config/tool-annotations.js';

export function registerFinancialsValuationMeasuresTool(server: McpServer, client: ApiClient): void {
	server.registerTool('get_financials_valuation_measures', { title: 'Historical valuation metrics', description: 'Returns historical valuation multiples including P/E, EV/EBITDA and P/B on annual, quarterly and trailing financial reporting dates. Covers stocks and some funds from 2021-09-30, subject to availability.', inputSchema: financialsValuationMeasuresInputSchema, annotations: readOnlyToolAnnotations }, (input) => financialsValuationMeasuresHandler(input, client));
}

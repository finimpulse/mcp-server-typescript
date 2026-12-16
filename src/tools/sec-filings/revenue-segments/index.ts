import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {secFilingsRevenueSegmentsInputSchema} from './schema.js';
import {secFilingsRevenueSegmentsHandler} from './handler.js';
import {ApiClient} from '../../../http/client.js';
import {readOnlyToolAnnotations} from '../../../config/tool-annotations.js';

export function registerSecFilingsRevenueSegmentsTool(server: McpServer, client: ApiClient): void {
	server.registerTool('get_sec_filings_revenue_segments', {
		title: 'SEC revenue segments (10-K / 10-Q)',
		description: 'Returns revenue and operating income breakdowns by product, operating segment, and region from one filing. Call get_sec_filings_events first and filter by form (10-K, 10-Q, 10-K/A, 10-Q/A) to get the required accession_number and either symbol or cik. Use get_financials_income_statement for company-wide totals.',
		inputSchema: secFilingsRevenueSegmentsInputSchema,
		annotations: readOnlyToolAnnotations,
	}, (input) => secFilingsRevenueSegmentsHandler(input, client));
}

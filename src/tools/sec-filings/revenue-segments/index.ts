import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {secFilingsRevenueSegmentsInputSchema} from './schema.js';
import {secFilingsRevenueSegmentsHandler} from './handler.js';
import {ApiClient} from '../../../http/client.js';
import {readOnlyToolAnnotations} from '../../../config/tool-annotations.js';

export function registerSecFilingsRevenueSegmentsTool(server: McpServer, client: ApiClient): void {
	server.registerTool('get_sec_filings_revenue_segments', {
		title: 'SEC revenue segments (10-K / 10-Q)',
		description: 'Returns revenue and operating income by product, operating segment and region from one SEC Form 10-K, 10-Q, 10-K/A or 10-Q/A. Covers US-listed stocks from 2015 and updates daily with a one-day delay.',
		inputSchema: secFilingsRevenueSegmentsInputSchema,
		annotations: readOnlyToolAnnotations,
	}, (input) => secFilingsRevenueSegmentsHandler(input, client));
}

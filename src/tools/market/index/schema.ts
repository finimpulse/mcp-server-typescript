import {z} from 'zod';
import {getFilterDescription, getFilterExpression, getSortBySchema} from '../../../utils/filters.js';

export const marketIndexInputSchema = z.object({
	search_text: z.string().optional().describe('Free-text query (e.g., "GSPC.INDX", "S&P 500", partial symbol, partial name).'),
	select_identifiers: z.array(z.string()).optional().describe(
		'Response fields to include. Defaults to all fields. Each result always includes symbol and logo.'
	),
	symbols: z.array(z.string()).optional().describe(
		'Index symbols (e.g., GSPC.INDX, DJI.INDX, 000001.SS). Unknown symbols are omitted. No matches yield an empty result.'
	),
	show_tickers_without_company_name: z.boolean().optional().describe('True includes unnamed indices, false excludes them.'),
	hide_tickers_with_company_name: z.boolean().optional().describe('True excludes named indices, false includes them.'),
	filters: getFilterExpression().optional().describe(
		getFilterDescription('["regular_market_price_change_percent", ">", 1]')
	),
	sort_by: getSortBySchema('regular_market_price_change_percent'),
	limit: z.number().int().min(1).max(1000).optional().describe('Page size, default 100, maximum 1000.'),
	offset: z.number().int().min(0).optional().describe('Pagination offset (0-based).'),
	tag: z.string().max(255).optional().describe('Request ID echoed in the response (max 255 characters). No effect on processing.'),
});

export type MarketIndexInput = z.infer<typeof marketIndexInputSchema>;

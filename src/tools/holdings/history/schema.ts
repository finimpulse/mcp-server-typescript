import {z} from 'zod';
import {getFilterDescription, getFilterExpression, getSortBySchema} from '../../../utils/filters.js';

export const holdingsHistoryInputSchema = z.object({
	symbol: z.string().min(1).describe('ETF ticker, available as symbol in asset search results.'),
	date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).describe(
		'ETF reporting date (YYYY-MM-DD). Available as history_date in holdings reporting date records for the same symbol.'
	),
	limit: z.number().int().min(1).max(1000).optional().describe('Page size, default 100, maximum 1000.'),
	offset: z.number().int().min(0).optional().describe('Pagination offset (0-based).'),
	filters: getFilterExpression().optional().describe(
		getFilterDescription('["weight_pct", ">", 1]')
	),
	sort_by: getSortBySchema('weight_pct'),
	tag: z.string().max(255).optional().describe('Request ID echoed in the response (max 255 characters). No effect on processing.'),
});

export type HoldingsHistoryInput = z.infer<typeof holdingsHistoryInputSchema>;

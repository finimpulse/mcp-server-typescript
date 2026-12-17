import {z} from 'zod';
import {getFilterDescription, getFilterExpression, getSortBySchema} from '../../../utils/filters.js';

export const holdersInsidersTransactionsInputSchema = z.object({
	symbol: z.string().describe('Stock ticker, available as symbol in asset search results.'),
	limit: z.number().int().min(1).max(1000).default(10).optional().describe('Page size, default 10, maximum 1000.'),
	offset: z.number().min(0).optional().describe('Pagination offset (0-based).'),
	filters: getFilterExpression().optional().describe(
		getFilterDescription('["shares", ">", 10000]')
	),
	sort_by: getSortBySchema('shares'),
});

export type HoldersInsidersTransactionsInput = z.infer<typeof holdersInsidersTransactionsInputSchema>;

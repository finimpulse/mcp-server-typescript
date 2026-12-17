import {z} from 'zod';
import {getFilterDescription, getFilterExpression, getSortBySchema} from '../../utils/filters.js';

export const newsInputSchema = z.object({
	symbol: z.string().describe('Stock, ETF, mutual fund or index ticker. Available as symbol in asset and index search results.'),
	types: z.array(z.enum(['news', 'press_release'])).optional().describe(
		'Content types to include. Defaults to both news and press releases.'
	),
	start_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().describe(
		'Start date (YYYY-MM-DD). Defaults to the earliest available date.'
	),
	end_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().describe(
		'End date (YYYY-MM-DD). Defaults to the latest available date.'
	),
	filters: getFilterExpression().optional().describe(
		getFilterDescription('["title", "contains", "Buyback"]')
	),
	sort_by: getSortBySchema('pub_date'),
	limit: z.number().int().min(1).max(1000).optional().describe(
		'Page size, default 100, maximum 1000.'
	),
	offset: z.number().int().min(0).optional().describe('Pagination offset (0-based).'),
});

export type NewsInput = z.infer<typeof newsInputSchema>;

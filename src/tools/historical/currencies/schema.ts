import {z} from 'zod';
import {dateSortBySchema, getFilterDescription, getFilterExpression} from '../../../utils/filters.js';

export const historiesCurrenciesInputSchema = z.object({
	currency_from: z.string().regex(/^[A-Z]{3}$/).optional().describe(
		'Base currency code (uppercase 3-letter code, e.g., GBP). Required unless search_after_token is provided.'
	),
	currency_to: z.string().regex(/^[A-Z]{3}$/).optional().describe(
		'Quote currency code (uppercase 3-letter code, e.g., EUR). Required unless search_after_token is provided.'
	),
	interval: z.enum(['1d', '1wk', '1mo', '3mo', '6mo', '1y']).optional().describe(
		'Price interval from daily (1d, default) to yearly (1y).'
	),
	start_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().describe(
		'Start date (YYYY-MM-DD). Defaults to the earliest available date.'
	),
	end_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().describe(
		'End date (YYYY-MM-DD). Defaults to the latest available date.'
	),
	filters: getFilterExpression().optional().describe(
		getFilterDescription('["close", ">", 1.1]') + ' Filterable fields are date (YYYY-MM-DD), open, high, low, close and adj_close.'
	),
	sort_by: dateSortBySchema,
	limit: z.number().int().min(1).max(1000).optional().describe('Page size, default 100, maximum 1000.'),
	offset: z.number().int().min(0).optional().describe('Pagination offset (0-based).'),
	search_after_token: z.string().optional().describe(
		'Next-page cursor from search_after_token in the previous response. Only limit is needed alongside it.'
	),
	tag: z.string().max(255).optional().describe('Request ID echoed in the response (max 255 characters). No effect on processing.'),
});

export type HistoriesCurrenciesInput = z.infer<typeof historiesCurrenciesInputSchema>;

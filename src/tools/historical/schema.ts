import {z} from 'zod';
import {dateSortBySchema} from '../../utils/filters.js';

export const historiesInputSchema = z.object({
	symbol: z.string().min(1).describe('Stock, ETF, mutual fund or index ticker. Available as symbol in asset and index search results.'),
	types: z.array(z.enum(['historical_price','dividends','splits','capital_gains'])).optional().describe('Record types to include. Defaults to all available types.'),
	interval: z.enum(['1d', '1wk', '1mo', '3mo', '6mo', '1y']).optional().describe(
		'Price interval from daily (1d, default) to yearly (1y).'
	),
	start_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().describe(
		'Start date (YYYY-MM-DD). Defaults to the earliest available date.'
	),
	end_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().describe(
		'End date (YYYY-MM-DD). Defaults to the latest available date.'
	),
	sort_by: dateSortBySchema,
	limit: z.number().min(1).max(1000).default(10).optional().describe("Maximum number of matched items returned."),
	offset: z.number().min(0).optional().describe(
		`Pagination offset (0-based).`
	),
})

export type HistoriesInput = z.infer<typeof historiesInputSchema>;

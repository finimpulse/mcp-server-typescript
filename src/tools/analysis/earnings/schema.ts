import {z} from 'zod';
import {getFilterDescription, getFilterExpression, getSortBySchema} from '../../../utils/filters.js';

export const analysisEarningsInputSchema = z.object({
	symbol: z.string().min(1).describe('Ticker, available as symbol in asset search results.'),
	types: z.array(z.enum([
		'eps_actual',
		'earnings_revenue',
		'earnings',
		'revenue',
		'eps_trend',
		'eps_revisions',
		'growth',
	])).optional().describe(
		'Analysis record types to include. Defaults to all types.'
	),
	methodologies: z.array(z.enum(['gaap', 'normalized'])).optional()
		.describe('Accounting methodologies to filter earnings data. Values: "gaap", "normalized".'),
	comparison_symbols: z.array(z.string()).optional()
		.describe('Stock or index symbols for growth comparisons, available as symbol in search results. Each benchmark has a growth record. The S&P 500 is included by default.'),
	start_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional()
		.describe('Start date filter (YYYY-MM-DD).'),
	end_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional()
		.describe('End date filter (YYYY-MM-DD).'),
	limit: z.number().int().min(1).max(1000).default(10).optional()
		.describe('Page size, default 10, maximum 1000.'),
	offset: z.number().min(0).optional()
		.describe('Pagination offset (0-based).'),
	filters: getFilterExpression().optional().describe(
		getFilterDescription('[["actual", "=", 1.57], "and", ["surprise_pct", "<>", 4.52]]')
			+ ' Filters apply across requested types and exclude records with missing or null filter values. The fields type, date_type and methodology are not filterable. The types and methodologies parameters limit those results.'
			+ ' Filter names for avg, low, high, growth and analysts are earnings_avg, earnings_low, earnings_high, earnings_growth, earnings_number_of_analysts for earnings, and revenue_avg, revenue_low, revenue_high, revenue_growth, revenue_number_of_analysts for revenue.'
	),
	sort_by: getSortBySchema('date', 'Only date is supported, descending by default.'),
	tag: z.string().max(255).optional()
		.describe('Request ID echoed in the response (max 255 characters).'),
});

export type AnalysisEarningsInput = z.infer<typeof analysisEarningsInputSchema>;

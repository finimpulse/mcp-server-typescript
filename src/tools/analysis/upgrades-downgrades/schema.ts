import {z} from 'zod';
import {getFilterDescription, getFilterExpression, getSortBySchema} from '../../../utils/filters.js';

export const analysisUpgradesDowngradesInputSchema = z.object({
	symbol: z.string().min(1).describe('Ticker, available as symbol in asset search results.'),
	start_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional()
		.describe('Start date filter (YYYY-MM-DD).'),
	end_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional()
		.describe('End date filter (YYYY-MM-DD).'),
	limit: z.number().int().min(1).max(1000).default(10).optional()
		.describe('Page size, default 10, maximum 1000.'),
	offset: z.number().min(0).optional()
		.describe('Pagination offset (0-based).'),
	filters: getFilterExpression().optional().describe(
		getFilterDescription('[["prior_price_target", "=", 330], "and", ["firm", "<>", "Wedbush"]]')
	),
	sort_by: getSortBySchema('grade_date'),
	tag: z.string().max(255).optional()
		.describe('Request ID echoed in the response (max 255 characters).'),
});

export type AnalysisUpgradesDowngradesInput = z.infer<typeof analysisUpgradesDowngradesInputSchema>;

import {z} from 'zod';
import {getFilterDescription, getFilterExpression, getSortBySchema} from '../../../utils/filters.js';

export const analysisAnalystsInputSchema = z.object({
	symbol: z.string().min(1).describe('Ticker, available as symbol in asset search results.'),
	limit: z.number().int().min(1).max(1000).default(10).optional()
		.describe('Page size, default 10, maximum 1000.'),
	offset: z.number().min(0).optional()
		.describe('Pagination offset (0-based).'),
	filters: getFilterExpression().optional().describe(
		getFilterDescription('[["rating_sentiment", "=", 1], "and", ["analyst", "<>", "Wedbush"]]')
	),
	sort_by: getSortBySchema('announcement_date'),
	tag: z.string().max(255).optional()
		.describe('Request ID echoed in the response (max 255 characters).'),
});

export type AnalysisAnalystsInput = z.infer<typeof analysisAnalystsInputSchema>;

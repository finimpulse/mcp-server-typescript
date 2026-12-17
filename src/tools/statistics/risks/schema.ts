import {z} from 'zod';
import {getFilterDescription, getFilterExpression, getSortBySchema} from '../../../utils/filters.js';

export const statisticsRisksInputSchema = z.object({
	symbol: z.string().describe('Ticker, available as symbol in asset search results.'),
	limit: z.number().int().min(1).max(1000).default(10).optional().describe('Page size, default 10, maximum 1000.'),
	offset: z.number().min(0).optional().describe('Offset for paginated results.'),
	filters: getFilterExpression().optional().describe(
		getFilterDescription('[["alpha", ">", -0.09], "and", ["type", "<>", 0]]')
	),
	sort_by: getSortBySchema('alpha'),
});

export type StatisticsRisksInput = z.infer<typeof statisticsRisksInputSchema>;

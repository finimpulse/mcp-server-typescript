import {z} from 'zod';
import {getFilterDescription, getFilterExpression, getSortBySchema} from '../../../utils/filters.js';

export const holdingsTopHoldingsInputSchema = z.object({
	symbol: z.string().describe('Ticker, available as symbol in asset search results.'),
	filters: getFilterExpression().optional().describe(
		getFilterDescription('["holding_name", "like", "Amazon%"]')
	),
	sort_by: getSortBySchema('holding_percent'),
});

export type HoldingsTopHoldingsInput = z.infer<typeof holdingsTopHoldingsInputSchema>;

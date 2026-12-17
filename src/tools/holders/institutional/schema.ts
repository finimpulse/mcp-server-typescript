import {z} from 'zod';
import {getFilterDescription, getFilterExpression, getSortBySchema} from '../../../utils/filters.js';

export const holdersInstitutionalInputSchema = z.object({
	symbol: z.string().describe('Ticker, available as symbol in asset search results.'),
	limit: z.number().int().min(1).max(1000).default(10).optional().describe('Page size, default 10, maximum 1000.'),
	offset: z.number().min(0).optional().describe('Pagination offset (0-based).'),
	filters: getFilterExpression().optional().describe(
		getFilterDescription('["pct_held", ">", 0.0407]')
	),
	sort_by: getSortBySchema('value'),
});

export type HoldersInstitutionalInput = z.infer<typeof holdersInstitutionalInputSchema>;

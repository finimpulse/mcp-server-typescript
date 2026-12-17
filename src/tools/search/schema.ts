import {getFilterDescription, getFilterExpression, getSortBySchema} from '../../utils/filters.js';
import {z} from 'zod';

export const searchInputSchema = z.object({
	search_text: z.string().optional().describe('Free-text query (e.g., “NVDA”, “NVIDIA”, partial ticker, partial name).'),
	quote_types: z.array(z.enum(['mutualfund','etf','stock'])).optional().describe(`Asset types to include.`),
	limit: z.number().min(1).max(1000).default(10).optional().describe("Maximum number of matched items returned."),
	offset: z.number().min(0).optional().describe(
		`Pagination offset (0-based).`
	),
	filters: getFilterExpression().optional().describe(
		getFilterDescription('["short_name", "contains", "Market"]')
	),
	sort_by: getSortBySchema('amount_usd'),
	has_public_financial_reports: z.boolean().optional().describe('Indicates whether the company provides public financial statements.'),
})

export type SearchInput = z.infer<typeof searchInputSchema>;

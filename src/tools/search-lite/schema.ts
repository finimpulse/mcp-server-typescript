import {getFilterDescription, getFilterExpression, getSortBySchema} from '../../utils/filters.js';
import {z} from 'zod';

export const searchLiteInputSchema = z.object({
	search_text: z.string().optional().describe('Free-text query (e.g., “NVDA”, “NVIDIA”, partial ticker, partial name).'),
	select_identifiers: z.array(z.string()).optional().describe(
		'Response fields to include. Defaults to all fields. Each result always includes symbol and logo.'
	),
	quote_types: z.array(z.enum(['mutualfund', 'etf', 'stock'])).optional().describe('Asset types to include. Defaults to all types.'),
	symbols: z.array(z.string()).optional().describe(
		'Ticker symbols to include. Unknown symbols are omitted.'
	),
	limit: z.number().min(1).max(1000).default(10).optional().describe('Maximum number of matched items returned.'),
	offset: z.number().min(0).optional().describe('Pagination offset (0-based).'),
	filters: getFilterExpression().optional().describe(
		getFilterDescription('["short_name", "contains", "Market"]')
	),
	sort_by: getSortBySchema('amount_usd'),
	has_public_financial_reports: z.boolean().optional().describe('Indicates whether the company provides public financial statements.'),
	show_tickers_without_company_name: z.boolean().optional().describe('True includes unnamed tickers, false excludes them.'),
	hide_tickers_with_company_name: z.boolean().optional().describe('True excludes named tickers, false includes them.'),
	tag: z.string().max(255).optional().describe('User-defined request identifier.'),
})

export type SearchLiteInput = z.infer<typeof searchLiteInputSchema>;

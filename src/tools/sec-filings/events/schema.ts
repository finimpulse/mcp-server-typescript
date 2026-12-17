import {z} from 'zod';
import {getFilterDescription, getFilterExpression, getSortBySchema} from '../../../utils/filters.js';

export const secFilingsEventsInputSchema = z.object({
	symbol: z.string().min(1).optional().describe('Ticker symbol (e.g. AAPL), also listed in symbols of SEC CIK search results. Required unless cik is provided.'),
	cik: z.string().optional().describe('Central Index Key from cik in SEC CIK search results. Up to 10 digits, zero-padded on the left. Required unless symbol is provided.'),
	start_filing_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().describe(
		'Start of the filing date range filter (YYYY-MM-DD). Minimum supported date is 1990-01-01.'
	),
	end_filing_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().describe(
		'End of the filing date range filter (YYYY-MM-DD). Minimum supported date is 1990-01-01.'
	),
	limit: z.number().int().min(1).max(1000).optional().describe('Page size, default 100, maximum 1000.'),
	offset: z.number().int().min(0).optional().describe('Pagination offset (0-based).'),
	filters: getFilterExpression().optional().describe(
		getFilterDescription('["form", "=", "8-K"]') + ' Supported on all fields except file_url.'
	),
	sort_by: getSortBySchema('cik', 'Results are sorted by filing_date in descending order by default.'),
	tag: z.string().max(255).optional().describe('Request ID echoed in the response (max 255 characters). No effect on processing.'),
});

export type SecFilingsEventsInput = z.infer<typeof secFilingsEventsInputSchema>;

import {z} from 'zod';
import {getFilterDescription, getFilterExpression, getSortBySchema} from '../../../utils/filters.js';

export const secFilingsRevenueSegmentsInputSchema = z.object({
	symbol: z.string().min(1).optional().describe(
		'Issuer ticker from symbol in the SEC filing event. Required unless cik is provided. Takes precedence over cik.'
	),
	cik: z.string().optional().describe('Issuer Central Index Key from cik in the SEC filing event. Up to 10 digits, zero-padded on the left. Required unless symbol is provided.'),
	accession_number: z.string().min(1).describe(
		'SEC accession number of the filing. Available as accession_number in SEC filing event records with form 10-K, 10-Q, 10-K/A or 10-Q/A.'
	),
	start_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().describe('Start of the date range filter on the reporting period end date (YYYY-MM-DD).'),
	end_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().describe('End of the date range filter on the reporting period end date (YYYY-MM-DD).'),
	fiscal_year: z.number().int().optional().describe('Fiscal year of the records to return.'),
	filters: getFilterExpression().optional().describe(
		getFilterDescription('["category", "=", "product"]') + ' Supported on fields in items.'
	),
	sort_by: getSortBySchema('end_date', 'Results are sorted by end_date in descending order, then by measure and category in ascending order, then by value in descending order by default.'),
	limit: z.number().int().min(1).max(1000).optional().describe('Page size, default 100, maximum 1000.'),
	offset: z.number().int().min(0).optional().describe('Pagination offset (0-based).'),
	tag: z.string().max(255).optional().describe('Request ID echoed in the response (max 255 characters). No effect on processing.'),
});

export type SecFilingsRevenueSegmentsInput = z.infer<typeof secFilingsRevenueSegmentsInputSchema>;

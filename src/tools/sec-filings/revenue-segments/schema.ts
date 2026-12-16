import {z} from 'zod';
import {getFilterDescription, getFilterExpression, getSortBySchema} from '../../../utils/filters.js';

export const secFilingsRevenueSegmentsInputSchema = z.object({
	symbol: z.string().min(1).optional().describe(
		'Asset identifier (ticker symbol). Required if cik is not provided. Takes priority when both are specified.'
	),
	cik: z.string().optional().describe('Central Index Key (CIK) of the company. Up to 10 digits, with shorter values padded with leading zeros. Required if symbol is not provided.'),
	accession_number: z.string().min(1).describe(
		'Unique SEC accession number of the 10-K, 10-Q, 10-K/A, or 10-Q/A filing. Get it from get_sec_filings_events filtered by form.'
	),
	start_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().describe('Start of the date range filter on the reporting period end date (YYYY-MM-DD).'),
	end_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().describe('End of the date range filter on the reporting period end date (YYYY-MM-DD).'),
	fiscal_year: z.number().int().optional().describe('Fiscal year of the records to return.'),
	filters: getFilterExpression().optional().describe(
		getFilterDescription('"filters": ["category", "=", "product"]') + '\nSupported on fields in items.'
	),
	sort_by: getSortBySchema('end_date', 'Results are sorted by end_date in descending order, then by measure and category in ascending order, then by value in descending order by default.'),
	limit: z.number().int().min(1).max(1000).optional().describe('Maximum number of matched items returned. Default: 100, maximum: 1000.'),
	offset: z.number().int().min(0).optional().describe('Pagination offset (0-based).'),
	tag: z.string().max(255).optional().describe('User-defined request identifier (max 255 characters). Returned in the response without affecting processing.'),
});

export type SecFilingsRevenueSegmentsInput = z.infer<typeof secFilingsRevenueSegmentsInputSchema>;

import {z} from 'zod';
import {getFilterDescription, getFilterExpression, getSortBySchema} from '../../../utils/filters.js';

export const secFilingsInstitutionalHoldingsInputSchema = z.object({
	filer_cik: z.string().min(1).describe('Central Index Key (CIK) of the filing manager. Up to 10 digits, with shorter values padded with leading zeros. Find it with get_sec_filings_cik.'),
	accession_number: z.string().min(1).describe(
		'Unique SEC accession number of the 13F-HR or 13F-HR/A filing. Get it from get_sec_filings_events filtered by form.'
	),
	filters: getFilterExpression().optional().describe(
		getFilterDescription('"filters": ["value_usd", ">=", 10000000000]') + '\nSupported on fields in items.'
	),
	sort_by: getSortBySchema('value_usd', 'Results are sorted by value_usd in descending order, then by cusip and title_of_class in ascending order by default.'),
	limit: z.number().int().min(1).max(1000).optional().describe('Maximum number of matched items returned. Default: 100, maximum: 1000.'),
	offset: z.number().int().min(0).optional().describe('Pagination offset (0-based).'),
	tag: z.string().max(255).optional().describe('User-defined request identifier (max 255 characters). Returned in the response without affecting processing.'),
});

export type SecFilingsInstitutionalHoldingsInput = z.infer<typeof secFilingsInstitutionalHoldingsInputSchema>;

import {z} from 'zod';
import {getFilterDescription, getFilterExpression, getSortBySchema} from '../../../utils/filters.js';

export const secFilingsBeneficialOwnershipInputSchema = z.object({
	symbol: z.string().min(1).optional().describe(
		'Asset identifier (ticker symbol) of the issuer. Required if cik is not provided. Takes priority when both are specified.'
	),
	cik: z.string().optional().describe('Central Index Key (CIK) of the issuer. Up to 10 digits, with shorter values padded with leading zeros. Required if symbol is not provided.'),
	accession_number: z.string().min(1).describe(
		'Unique SEC accession number of the SCHEDULE 13D, SCHEDULE 13D/A, SCHEDULE 13G, or SCHEDULE 13G/A filing. Get it from get_sec_filings_events filtered by form.'
	),
	filters: getFilterExpression().optional().describe(
		getFilterDescription('"filters": ["percent_of_class", ">=", 5.0]') + '\nSupported on fields in items. Pass numeric filter values as numbers.'
	),
	sort_by: getSortBySchema('percent_of_class', 'Results are sorted by filing_date, accession_number, and percent_of_class in descending order by default.'),
	limit: z.number().int().min(1).max(1000).optional().describe('Maximum number of matched items returned. Default: 100, maximum: 1000.'),
	offset: z.number().int().min(0).optional().describe('Pagination offset (0-based).'),
	tag: z.string().max(255).optional().describe('User-defined request identifier (max 255 characters). Returned in the response without affecting processing.'),
});

export type SecFilingsBeneficialOwnershipInput = z.infer<typeof secFilingsBeneficialOwnershipInputSchema>;

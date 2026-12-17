import {z} from 'zod';
import {getFilterDescription, getFilterExpression, getSortBySchema} from '../../../utils/filters.js';

export const secFilingsBeneficialOwnershipInputSchema = z.object({
	symbol: z.string().min(1).optional().describe(
		'Issuer ticker from symbol in the SEC filing event. Required unless cik is provided. Takes precedence over cik.'
	),
	cik: z.string().optional().describe('Issuer Central Index Key from cik in the SEC filing event. Up to 10 digits, zero-padded on the left. Required unless symbol is provided.'),
	accession_number: z.string().min(1).describe(
		'SEC accession number of the filing. Available as accession_number in SEC filing event records with form SCHEDULE 13D, SCHEDULE 13D/A, SCHEDULE 13G or SCHEDULE 13G/A.'
	),
	filters: getFilterExpression().optional().describe(
		getFilterDescription('["percent_of_class", ">=", 5.0]') + ' Supported on fields in items. Numeric values must be numbers.'
	),
	sort_by: getSortBySchema('percent_of_class', 'Results are sorted by filing_date, accession_number, and percent_of_class in descending order by default.'),
	limit: z.number().int().min(1).max(1000).optional().describe('Page size, default 100, maximum 1000.'),
	offset: z.number().int().min(0).optional().describe('Pagination offset (0-based).'),
	tag: z.string().max(255).optional().describe('Request ID echoed in the response (max 255 characters). No effect on processing.'),
});

export type SecFilingsBeneficialOwnershipInput = z.infer<typeof secFilingsBeneficialOwnershipInputSchema>;

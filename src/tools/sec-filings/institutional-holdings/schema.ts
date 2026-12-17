import {z} from 'zod';
import {getFilterDescription, getFilterExpression, getSortBySchema} from '../../../utils/filters.js';

export const secFilingsInstitutionalHoldingsInputSchema = z.object({
	filer_cik: z.string().min(1).describe('Central Index Key of the filing manager, returned as cik in SEC CIK search results and 13F filing events. Up to 10 digits, zero-padded on the left.'),
	accession_number: z.string().min(1).describe(
		'SEC accession number of the filing. Available as accession_number in SEC filing event records with form 13F-HR or 13F-HR/A.'
	),
	filters: getFilterExpression().optional().describe(
		getFilterDescription('["value_usd", ">=", 10000000000]') + ' Supported on fields in items.'
	),
	sort_by: getSortBySchema('value_usd', 'Results are sorted by value_usd in descending order, then by cusip and title_of_class in ascending order by default.'),
	limit: z.number().int().min(1).max(1000).optional().describe('Page size, default 100, maximum 1000.'),
	offset: z.number().int().min(0).optional().describe('Pagination offset (0-based).'),
	tag: z.string().max(255).optional().describe('Request ID echoed in the response (max 255 characters). No effect on processing.'),
});

export type SecFilingsInstitutionalHoldingsInput = z.infer<typeof secFilingsInstitutionalHoldingsInputSchema>;

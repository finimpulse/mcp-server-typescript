import {z} from 'zod';
import {getFilterDescription, getFilterExpression, getSortBySchema} from '../../../utils/filters.js';

export const secFilingsInsiderTransactionsInputSchema = z.object({
	symbol: z.string().min(1).optional().describe(
		'Issuer ticker from symbol in the SEC filing event. Required unless cik is provided. Takes precedence over cik.'
	),
	cik: z.string().optional().describe('Issuer Central Index Key from cik in the SEC filing event. Up to 10 digits, zero-padded on the left. Required unless symbol is provided.'),
	accession_number: z.string().min(1).describe(
		'SEC accession number of the filing. Available as accession_number in SEC filing event records with form 4 or 4/A.'
	),
	transaction_types: z.array(
		z.enum(['non_derivative_transaction', 'derivative_transaction', 'non_derivative_holding', 'derivative_holding', 'unknown'])
	).optional().describe(
		'Transaction and holding record types to include. Defaults to all types.'
	),
	filters: getFilterExpression().optional().describe(
		getFilterDescription('["transaction_code", "=", "S"]') + ' Supported on all fields in items except owner_relationship and transaction_type. The transaction_types parameter selects record types.'
	),
	sort_by: getSortBySchema('transaction_date', 'Results are sorted by transaction_type, then owner_cik, then entry_index, in ascending order by default.'),
	limit: z.number().int().min(1).max(1000).optional().describe('Page size, default 100, maximum 1000.'),
	offset: z.number().int().min(0).optional().describe('Pagination offset (0-based).'),
	tag: z.string().max(255).optional().describe('Request ID echoed in the response (max 255 characters). No effect on processing.'),
});

export type SecFilingsInsiderTransactionsInput = z.infer<typeof secFilingsInsiderTransactionsInputSchema>;

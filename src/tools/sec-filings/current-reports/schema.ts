import {z} from 'zod';

export const secFilingsCurrentReportsInputSchema = z.object({
	symbol: z.string().min(1).optional().describe(
		'Asset identifier (ticker symbol). Required if cik is not provided. Takes priority when both are specified.'
	),
	cik: z.string().optional().describe('Central Index Key (CIK) of the company. Up to 10 digits, with shorter values padded with leading zeros. Required if symbol is not provided.'),
	accession_number: z.string().min(1).describe(
		'Unique SEC accession number of the 8-K or 8-K/A filing. Get it from get_sec_filings_events filtered by form.'
	),
	tag: z.string().max(255).optional().describe('User-defined request identifier (max 255 characters). Returned in the response without affecting processing.'),
});

export type SecFilingsCurrentReportsInput = z.infer<typeof secFilingsCurrentReportsInputSchema>;

import {z} from 'zod';

export const secFilingsCurrentReportsInputSchema = z.object({
	symbol: z.string().min(1).optional().describe(
		'Issuer ticker from symbol in the SEC filing event. Required unless cik is provided. Takes precedence over cik.'
	),
	cik: z.string().optional().describe('Issuer Central Index Key from cik in the SEC filing event. Up to 10 digits, zero-padded on the left. Required unless symbol is provided.'),
	accession_number: z.string().min(1).describe(
		'SEC accession number of the filing. Available as accession_number in SEC filing event records with form 8-K or 8-K/A.'
	),
	tag: z.string().max(255).optional().describe('Request ID echoed in the response (max 255 characters). No effect on processing.'),
});

export type SecFilingsCurrentReportsInput = z.infer<typeof secFilingsCurrentReportsInputSchema>;

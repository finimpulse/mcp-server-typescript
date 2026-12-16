import {z} from 'zod';

export const secFilingsCikInputSchema = z.object({
	search_text: z.string().optional().describe('Ticker, filer name (full or partial), or CIK. If omitted, all CIK records are returned.'),
	limit: z.number().int().min(1).max(1000).optional().describe('Maximum number of matched items returned. Default: 20, maximum: 1000.'),
	offset: z.number().int().min(0).optional().describe('Pagination offset (0-based).'),
	tag: z.string().max(255).optional().describe('User-defined request identifier (max 255 characters). Returned in the response without affecting processing.'),
});

export type SecFilingsCikInput = z.infer<typeof secFilingsCikInputSchema>;

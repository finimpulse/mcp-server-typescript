import {z} from 'zod';

export const secFilingsCikInputSchema = z.object({
	search_text: z.string().optional().describe('Ticker, filer name (full or partial), or CIK. If omitted, all CIK records are returned.'),
	limit: z.number().int().min(1).max(1000).optional().describe('Page size, default 20, maximum 1000.'),
	offset: z.number().int().min(0).optional().describe('Pagination offset (0-based).'),
	tag: z.string().max(255).optional().describe('Request ID echoed in the response (max 255 characters). No effect on processing.'),
});

export type SecFilingsCikInput = z.infer<typeof secFilingsCikInputSchema>;

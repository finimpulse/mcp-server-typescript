import {z} from 'zod';

export const summaryLiteInputSchema = z.object({
	symbol: z.string().describe('Ticker, available as symbol in asset search results.'),
	select_identifiers: z.array(z.string()).optional().describe(
		'Response fields to include. Defaults to all fields. Each result always includes symbol and logo.'
	),
	tag: z.string().max(255).optional().describe('User-defined request identifier.'),
});

export type SummaryLiteInput = z.infer<typeof summaryLiteInputSchema>;

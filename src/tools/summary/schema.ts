import {z} from 'zod';

export const summaryInputSchema = z.object({
	symbol: z.string().describe('Ticker, available as symbol in asset search results.'),
});

export type SummaryInput = z.infer<typeof summaryInputSchema>

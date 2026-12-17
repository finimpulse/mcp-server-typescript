import {z} from 'zod';

export const holdingsGeneralInputSchema = z.object({
	symbol: z.string().describe('Ticker, available as symbol in asset search results.'),
});

export type HoldingsGeneralInput = z.infer<typeof holdingsGeneralInputSchema>;

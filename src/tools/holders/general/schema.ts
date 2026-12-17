import {z} from 'zod';

export const holdersGeneralInputSchema = z.object({
	symbol: z.string().describe('Ticker, available as symbol in asset search results.'),
});

export type HoldersGeneralInput = z.infer<typeof holdersGeneralInputSchema>;

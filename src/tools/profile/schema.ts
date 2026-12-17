import {z} from 'zod';

export const profileInputSchema = z.object({
	symbol: z.string().describe('Ticker, available as symbol in asset search results.'),
});

export type ProfileInput = z.infer<typeof profileInputSchema>;

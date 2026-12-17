import {z} from 'zod';

export const marketPriceInputSchema = z.object({
	symbol: z.string().min(1).describe('Ticker, available as symbol in asset search results.'),
});

export type MarketPriceInput = z.infer<typeof marketPriceInputSchema>;

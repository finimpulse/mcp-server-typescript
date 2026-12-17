import {z} from 'zod';

export const statisticsAnnualReturnsInputSchema = z.object({
	symbol: z.string().describe('Ticker, available as symbol in asset search results.'),
});

export type StatisticsAnnualReturnsInput = z.infer<typeof statisticsAnnualReturnsInputSchema>;

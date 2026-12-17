import {z} from 'zod';

export const statisticsGeneralInputSchema = z.object({
	symbol: z.string().describe('Ticker, available as symbol in asset search results.'),
});

export type StatisticsGeneralInput = z.infer<typeof statisticsGeneralInputSchema>;

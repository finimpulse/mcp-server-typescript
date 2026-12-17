import {z} from 'zod';

export const financialsValuationMeasuresInputSchema = z.object({
	symbol: z.string().describe('Ticker, available as symbol in asset search results.'),
	intervals: z.array(z.enum(['annual', 'quarterly', 'trailing'])).optional().describe(
		'Reporting intervals. Defaults to annual, quarterly and trailing.'
	),
	start_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().describe('Date range filter (YYYY-MM-DD).'),
	end_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().describe('Date range filter (YYYY-MM-DD).'),
});

export type FinancialsValuationMeasuresInput = z.infer<typeof financialsValuationMeasuresInputSchema>;

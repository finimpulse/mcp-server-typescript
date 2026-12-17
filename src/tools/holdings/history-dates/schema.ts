import {z} from 'zod';

export const holdingsHistoryDatesInputSchema = z.object({
	symbol: z.string().min(1).describe('ETF ticker, available as symbol in asset search results.'),
	start_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().describe(
		'Earliest reporting date to include (YYYY-MM-DD, inclusive).'
	),
	limit: z.number().int().min(1).max(1000).optional().describe('Page size, default 100, maximum 1000.'),
	offset: z.number().int().min(0).optional().describe('Pagination offset (0-based).'),
	tag: z.string().max(255).optional().describe('Request ID echoed in the response (max 255 characters). No effect on processing.'),
});

export type HoldingsHistoryDatesInput = z.infer<typeof holdingsHistoryDatesInputSchema>;

import {z} from 'zod';

export const usStocksOhlcvInputSchema = z.object({
	symbols: z.array(z.string().min(1)).min(1).max(10).describe('US stock or ETF ticker symbols (e.g., ["AAPL", "MSFT"]). Maximum: 10.'),
	interval: z.enum(['1s', '1m', '1h']).describe('Candle interval (1 second, 1 minute, or 1 hour).'),
	start: z.string().optional()
		.describe('Start of the time range as an ISO 8601 date-time (e.g., 2026-12-16T13:00:00Z). Must be within the last 24 hours and not in the future. Required unless search_after_token is passed.'),
	end: z.string().optional()
		.describe('Exclusive end of the time range as an ISO 8601 date-time (e.g., 2026-12-16T14:00:00Z). Must be later than start. Defaults to the current time when omitted.'),
	limit: z.number().int().min(1).max(1000).optional()
		.describe('Maximum number of candles to return. Default: 100, maximum: 1000.'),
	search_after_token: z.string().optional()
		.describe('Pass the token from the previous response instead of start to fetch the next page. Keep the same symbols, interval, and end. replay_completed: true means all matching records have been returned. It can still be false on the last page when end is specified. A null search_after_token means there are no more pages.'),
	tag: z.string().max(255).optional()
		.describe('User-defined request identifier returned in the response (max 255 characters).'),
});

export type UsStocksOhlcvInput = z.infer<typeof usStocksOhlcvInputSchema>;

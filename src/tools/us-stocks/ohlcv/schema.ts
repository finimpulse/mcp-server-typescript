import {z} from 'zod';

export const usStocksOhlcvInputSchema = z.object({
	symbols: z.array(z.string().min(1)).min(1).max(10).describe('Up to 10 US stock or ETF tickers, available as symbol in asset search results (e.g., ["AAPL", "MSFT"]).'),
	interval: z.enum(['1s', '1m', '1h']).describe('Candle interval (1 second, 1 minute, or 1 hour).'),
	start: z.string().optional()
		.describe('ISO 8601 start within the past 24 hours (e.g., 2026-12-16T13:00:00Z). Required without search_after_token.'),
	end: z.string().optional()
		.describe('Exclusive ISO 8601 end after start (e.g., 2026-12-16T14:00:00Z). Defaults to now.'),
	limit: z.number().int().min(1).max(1000).optional()
		.describe('Page size, default 100, maximum 1000.'),
	search_after_token: z.string().optional()
		.describe('Next-page cursor from search_after_token in the previous response. Replaces start with unchanged symbols, interval and end. A null cursor ends pagination. replay_completed=true indicates all matches were returned. With an explicit end, replay_completed can still be false on the last page.'),
	tag: z.string().max(255).optional()
		.describe('Request ID echoed in the response (max 255 characters).'),
});

export type UsStocksOhlcvInput = z.infer<typeof usStocksOhlcvInputSchema>;

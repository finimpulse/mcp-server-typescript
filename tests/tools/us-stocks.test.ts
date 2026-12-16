import { describe, it, expect, beforeAll } from 'vitest';
import { ApiClient } from '../../src/http/client.js';
import { usStocksQuotesHandler } from '../../src/tools/us-stocks/quotes/handler.js';
import { usStocksTradesHandler } from '../../src/tools/us-stocks/trades/handler.js';
import { usStocksOhlcvHandler } from '../../src/tools/us-stocks/ohlcv/handler.js';
import { usStocksOhlcvHistoryHandler } from '../../src/tools/us-stocks/ohlcv-history/handler.js';

const TOKEN = process.env.SANDBOX_API_TOKEN ?? process.env.API_TOKEN;

function assertSuccess(text: string) {
	expect(text).not.toMatch(/^Error:/);
	const parsed = JSON.parse(text);
	expect(parsed.status_code).toBe(20000);
	expect(parsed.data).toBeDefined();
}

function recentTimeRange() {
	const now = Date.now();
	const minute = 60_000;
	return {
		start: new Date(now - 120 * minute).toISOString().replace(/\.\d{3}Z$/, 'Z'),
		end: new Date(now - 115 * minute).toISOString().replace(/\.\d{3}Z$/, 'Z'),
	};
}

describe('US stocks tools', () => {
	let client: ApiClient;
	beforeAll(() => {
		if (!TOKEN) throw new Error('SANDBOX_API_TOKEN or API_TOKEN env var is required');
		client = new ApiClient(TOKEN);
	});

	it('get_us_stocks_quotes returns recent quotes for AAPL', async () => {
		const result = await usStocksQuotesHandler({ symbols: ['AAPL'], ...recentTimeRange(), limit: 3 }, client);
		assertSuccess((result.content[0] as { text: string }).text);
	});

	it('get_us_stocks_trades returns recent trades for AAPL', async () => {
		const result = await usStocksTradesHandler({ symbols: ['AAPL'], ...recentTimeRange(), limit: 3 }, client);
		assertSuccess((result.content[0] as { text: string }).text);
	});

	it('get_us_stocks_ohlcv returns recent 1-minute candles for AAPL', async () => {
		const result = await usStocksOhlcvHandler({ symbols: ['AAPL'], interval: '1m', ...recentTimeRange(), limit: 3 }, client);
		assertSuccess((result.content[0] as { text: string }).text);
	});

	it('get_us_stocks_ohlcv_history returns historical 1-minute candles for AAPL', async () => {
		const result = await usStocksOhlcvHistoryHandler({
			symbols: ['AAPL'],
			interval: '1m',
			start: '2026-11-03T14:30:00Z',
			end: '2026-11-03T15:30:00Z',
			limit: 3,
		}, client);
		assertSuccess((result.content[0] as { text: string }).text);
	});
});

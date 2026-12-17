import { describe, it, expect, vi, afterEach } from 'vitest';
import { ApiClient } from '../../src/http/client.js';
import { newsHandler } from '../../src/tools/news/handler.js';
import { metricsHandler } from '../../src/tools/metrics/handler.js';

describe('empty news results', () => {
	const client = new ApiClient('test-token');

	afterEach(() => vi.restoreAllMocks());

	function mockError(status: number, status_code: number) {
		vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(JSON.stringify({ status_code }), { status }));
	}

	it('returns a non-error message for HTTP 404 with code 40400', async () => {
		mockError(404, 40400);
		const result = await newsHandler({ symbol: 'AAPL' }, client);
		expect(result.isError).toBeFalsy();
		expect(result.content).toEqual([{ type: 'text', text: 'No news found for AAPL with the given filters.' }]);
	});

	it.each([[404, 40401], [500, 40400]])('preserves news errors for HTTP %i with code %i', async (status, code) => {
		mockError(status, code);
		const result = await newsHandler({ symbol: 'AAPL' }, client);
		expect(result.isError).toBe(true);
	});

	it('preserves HTTP 404 with code 40400 for other tools', async () => {
		mockError(404, 40400);
		const result = await metricsHandler({ symbol: 'AAPL' }, client);
		expect(result.isError).toBe(true);
	});
});

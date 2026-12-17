import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { ApiClient } from '../../src/http/client.js';
import { docsPathFromApiPath, normalizeDocsPath, renderDocsPage, requestNote, unitsNote } from '../../src/http/docs.js';
import { TOOL_DOCS_PAGES } from '../../src/http/docs-pages.js';
import { registerAllTools } from '../../src/tools/index.js';
import { apiDocsHandler } from '../../src/tools/docs/handler.js';
import { metricsHandler } from '../../src/tools/metrics/handler.js';
import { marketPriceHandler } from '../../src/tools/market-price/handler.js';

function textOf(result: { content: unknown[] }, index = 0): string {
	return (result.content[index] as { text: string }).text;
}

describe('docs paths', () => {
	it('normalizes API paths, docs URLs and markdown URLs', () => {
		expect(normalizeDocsPath('v1/metrics')).toBe('v1/metrics');
		expect(normalizeDocsPath('/v1/metrics/')).toBe('v1/metrics');
		expect(normalizeDocsPath('https://developers.finimpulse.com/v1/financials/balance_sheet/')).toBe('v1/financials/balance_sheet');
		expect(normalizeDocsPath('https://developers.finimpulse.com/v1/metrics.md/#units-and-formats')).toBe('v1/metrics');
	});

	it('rejects other hosts and unsafe paths', () => {
		expect(normalizeDocsPath('https://example.com/v1/metrics')).toBeNull();
		expect(normalizeDocsPath('v1/../wp-admin')).toBeNull();
		expect(normalizeDocsPath('')).toBeNull();
	});

	it('builds the notes from the API path', () => {
		expect(docsPathFromApiPath('/v1/financials/balance_sheet')).toBe('v1/financials/balance_sheet');
		expect(unitsNote('v1/metrics')).toContain('Unit definitions: get_api_docs {"endpoint": "v1/metrics", "section": "units"}');
		expect(unitsNote('v1/metrics')).toContain('https://developers.finimpulse.com/v1/metrics/#units-and-formats');
		expect(requestNote('v1/news')).toBe('Valid parameters and values: get_api_docs {"endpoint": "v1/news", "section": "request"} or https://developers.finimpulse.com/v1/news/');
	});

	it('adds the units note only for pages with a units section', () => {
		expect(unitsNote('v1/news')).toBeNull();
		expect(unitsNote('v1/sec-filings/cik')).toBeNull();
	});

	it('lists every registered data tool exactly once', () => {
		const registered: string[] = [];
		registerAllTools({ registerTool: (name: string) => registered.push(name) } as never, new ApiClient('test-token'));
		const mapped = TOOL_DOCS_PAGES.map(page => page.tool);
		expect(new Set(mapped).size).toBe(mapped.length);
		expect([...mapped].sort()).toEqual(registered.filter(name => name !== 'get_api_docs').sort());
	});
});

describe('renderDocsPage', () => {
	const page = [
		'# Metrics API',
		'## Request Parameters',
		'- **symbol** `string`',
		'### Example Request',
		'```bash',
		'curl https://api.finimpulse.com/v1/metrics',
		'```',
		'## Response',
		'- **dividend_yield** `number` — Forward dividend yield.',
		'## Units and Formats',
		'- Dividend yields are percentages (2.25 = 2.25%).',
		'## Related APIs',
		'- [Summary](https://developers.finimpulse.com/v1/summary/)',
	].join('\n');

	it('returns one section', () => {
		expect(renderDocsPage(page, 'units')).toBe('## Units and Formats\n- Dividend yields are percentages (2.25 = 2.25%).');
	});

	it('drops code examples and navigation from the full page', () => {
		const full = renderDocsPage(page, 'full');
		expect(full).not.toContain('curl');
		expect(full).not.toContain('Example Request');
		expect(full).not.toContain('Related APIs');
		expect(full).toContain('## Units and Formats');
	});

	it('reads the "Request" heading of path-parameter pages', () => {
		const pathParamPage = page.replace('## Request Parameters', '## Request ');
		expect(renderDocsPage(pathParamPage, 'request')).toMatch(/^## Request \n- \*\*symbol\*\*/);
	});

	it('falls back to the full page when the request section is missing', () => {
		const request = renderDocsPage(page.replace('## Request Parameters', '## Parameters'), 'request');
		expect(request).toContain('no "Request Parameters" section. Full page');
	});

	it('falls back to the response section when units are not documented', () => {
		const withoutUnits = page.replace(/## Units and Formats\n.*\n/, '');
		const units = renderDocsPage(withoutUnits, 'units');
		expect(units).toContain('no "Units and Formats" section');
		expect(units).toContain('dividend_yield');
	});
});

describe('get_api_docs (live docs site)', () => {
	it('lists documented pages with their MCP tools', async () => {
		const result = await apiDocsHandler({ section: 'full' });
		expect(result.isError).toBeUndefined();
		const [withTool, withoutTool] = textOf(result).split('Pages without an MCP tool');
		expect(withTool).toContain('- get_metrics → v1/metrics * — ');
		expect(withTool).toContain('- get_news → v1/news — ');
		expect(withoutTool).toContain('- intro — ');
		expect(withoutTool).not.toContain('v1/metrics');
	});

	it('returns the units section of the Metrics page with its tool', async () => {
		const result = await apiDocsHandler({ endpoint: 'v1/metrics', section: 'units' });
		expect(result.isError).toBeUndefined();
		expect(textOf(result)).toMatch(/^Source: https:\/\/developers\.finimpulse\.com\/v1\/metrics\/\nMCP tool: get_metrics\n\n## Units and Formats/);
	});

	it('resolves a path with a path parameter to its page', async () => {
		const result = await apiDocsHandler({ endpoint: 'v1/market-price/AAPL', section: 'request' });
		expect(textOf(result)).toContain('Source: https://developers.finimpulse.com/v1/market-price/\nMCP tool: get_market_price\n\n## Request');
	});

	it('marks documented endpoints that have no MCP tool', async () => {
		const result = await apiDocsHandler({ endpoint: 'v1/appendix/user_data', section: 'request' });
		expect(textOf(result)).toContain('MCP tool: none');
	});

	it('returns an error for an unknown page', async () => {
		const result = await apiDocsHandler({ endpoint: 'v1/no-such-endpoint', section: 'full' });
		expect(result.isError).toBe(true);
	});

	it('caches 404 pages, so a repeated unknown path does not reach the site', async () => {
		const fetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(async () => new Response('Not found', { status: 404 }));
		try {
			const first = await apiDocsHandler({ endpoint: 'v1/cache-check/unknown', section: 'full' });
			const fetchesForFirstCall = fetchSpy.mock.calls.length;
			const second = await apiDocsHandler({ endpoint: 'v1/cache-check/unknown', section: 'full' });
			expect(first.isError).toBe(true);
			expect(second.isError).toBe(true);
			expect(fetchesForFirstCall).toBe(2);
			expect(fetchSpy.mock.calls.length).toBe(fetchesForFirstCall);
		} finally {
			fetchSpy.mockRestore();
		}
	});
});

describe('docs notes in data tool responses', () => {
	const apiResponse = { task_id: 'test', status_code: 20000, status_message: 'Ok.', cost: 0, data: {}, result: [] };
	let fetchSpy: ReturnType<typeof vi.spyOn>;

	beforeEach(() => {
		fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(JSON.stringify(apiResponse), { status: 200 }));
	});
	afterEach(() => fetchSpy.mockRestore());

	it('adds the units note after the JSON payload', async () => {
		const result = await metricsHandler({ symbol: 'AAPL' }, new ApiClient('test-token'));
		expect(JSON.parse(textOf(result)).status_code).toBe(20000);
		expect(textOf(result, 1)).toBe(unitsNote('v1/metrics'));
	});

	it('adds no note for pages without a units section', async () => {
		const result = await marketPriceHandler({ symbol: 'AAPL' }, new ApiClient('test-token'));
		expect(fetchSpy).toHaveBeenCalledWith('https://api.finimpulse.com/v1/market-price/AAPL', expect.anything());
		expect(result.content).toHaveLength(1);
	});

	it('points validation errors to the request section', async () => {
		fetchSpy.mockResolvedValue(new Response(JSON.stringify({ status_code: 40000, status_message: 'Validation failed' }), { status: 422 }));
		const result = await marketPriceHandler({ symbol: 'AAPL' }, new ApiClient('test-token'));
		expect(result.isError).toBe(true);
		expect(textOf(result, 1)).toBe(requestNote('v1/market-price'));
	});

	it('points validation errors inside a 200 response to the request section', async () => {
		fetchSpy.mockResolvedValue(new Response(JSON.stringify({ status_code: 40001, status_message: 'Invalid JSON body' }), { status: 200 }));
		const result = await metricsHandler({ symbol: 'AAPL' }, new ApiClient('test-token'));
		expect(result.isError).toBe(true);
		expect(textOf(result, 1)).toBe(requestNote('v1/metrics'));
	});

	it('adds no note to other errors', async () => {
		fetchSpy.mockResolvedValue(new Response(JSON.stringify({ status_code: 50000, status_message: 'Internal error' }), { status: 500 }));
		const result = await metricsHandler({ symbol: 'AAPL' }, new ApiClient('test-token'));
		expect(result.isError).toBe(true);
		expect(result.content).toHaveLength(1);
	});
});

describe('tool annotations', () => {
	it('copies every tool title into annotations.title', () => {
		const configs: { title?: string; annotations?: { title?: string } }[] = [];
		const server = { registerTool: (_name: string, config: (typeof configs)[number]) => configs.push(config) };
		registerAllTools(server as never, new ApiClient('test-token'));
		expect(configs.length).toBeGreaterThan(0);
		for (const config of configs) {
			expect(config.title).toBeTruthy();
			expect(config.annotations?.title).toBe(config.title);
		}
	});
});

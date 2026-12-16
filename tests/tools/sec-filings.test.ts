import { describe, it, expect, beforeAll } from 'vitest';
import { ApiClient } from '../../src/http/client.js';
import { secFilingsEventsHandler } from '../../src/tools/sec-filings/events/handler.js';
import { secFilingsInsiderTransactionsHandler } from '../../src/tools/sec-filings/insider-transactions/handler.js';
import { secFilingsCikHandler } from '../../src/tools/sec-filings/cik/handler.js';
import { secFilingsCurrentReportsHandler } from '../../src/tools/sec-filings/current-reports/handler.js';
import { secFilingsInstitutionalHoldingsHandler } from '../../src/tools/sec-filings/institutional-holdings/handler.js';
import { secFilingsRevenueSegmentsHandler } from '../../src/tools/sec-filings/revenue-segments/handler.js';
import { secFilingsBeneficialOwnershipHandler } from '../../src/tools/sec-filings/beneficial-ownership/handler.js';

const TOKEN = process.env.SANDBOX_API_TOKEN ?? process.env.API_TOKEN;

function assertSuccess(text: string) {
	expect(text).not.toMatch(/^Error:/);
	const parsed = JSON.parse(text);
	expect(parsed.status_code).toBe(20000);
	expect(parsed.data).toBeDefined();
	return parsed;
}

describe('get_sec_filings_events', () => {
	let client: ApiClient;
	beforeAll(() => {
		if (!TOKEN) throw new Error('SANDBOX_API_TOKEN or API_TOKEN env var is required');
		client = new ApiClient(TOKEN);
	});

	it('returns filing events for AAPL', async () => {
		const result = await secFilingsEventsHandler({ symbol: 'AAPL', limit: 3 }, client);
		assertSuccess(result.content[0].text as string);
	});
});

describe('get_sec_filings_insider_transactions', () => {
	let client: ApiClient;
	beforeAll(() => {
		if (!TOKEN) throw new Error('SANDBOX_API_TOKEN or API_TOKEN env var is required');
		client = new ApiClient(TOKEN);
	});

	it('returns Form 4 records for a filing of AAPL', async () => {
		const events = await secFilingsEventsHandler({ symbol: 'AAPL', filters: ['form', '=', '4'], limit: 1 }, client);
		const parsed = assertSuccess(events.content[0].text as string);
		const filing = parsed.result.items[0];
		expect(filing?.accession_number).toBeDefined();

		const result = await secFilingsInsiderTransactionsHandler(
			{ symbol: filing.symbol, cik: filing.cik, accession_number: filing.accession_number, limit: 3 },
			client,
		);
		assertSuccess(result.content[0].text as string);
	});

	it('returns the API validation message when both symbol and cik are missing', async () => {
		const result = await secFilingsInsiderTransactionsHandler({ accession_number: '0001185185-26-005515' }, client);
		expect(result.isError).toBe(true);
		expect(result.content[0].text).toMatch(/^Error: FinImpulse API returned HTTP 422 \(Code: 40000\): .*symbol field is required when cik is not present/);
	});
});

describe('get_sec_filings_cik', () => {
	let client: ApiClient;
	beforeAll(() => {
		if (!TOKEN) throw new Error('SANDBOX_API_TOKEN or API_TOKEN env var is required');
		client = new ApiClient(TOKEN);
	});

	it('returns CIK records matching Apple', async () => {
		const result = await secFilingsCikHandler({ search_text: 'Apple', limit: 3 }, client);
		assertSuccess(result.content[0].text as string);
	});
});

describe('get_sec_filings_current_reports', () => {
	let client: ApiClient;
	beforeAll(() => {
		if (!TOKEN) throw new Error('SANDBOX_API_TOKEN or API_TOKEN env var is required');
		client = new ApiClient(TOKEN);
	});

	it('returns an 8-K current report for AAPL', async () => {
		const events = await secFilingsEventsHandler({ symbol: 'AAPL', filters: ['form', '=', '8-K'], limit: 1 }, client);
		const parsed = assertSuccess(events.content[0].text as string);
		const filing = parsed.result.items[0];
		expect(filing?.accession_number).toBeTruthy();

		const result = await secFilingsCurrentReportsHandler(
			{ symbol: filing.symbol, cik: filing.cik, accession_number: filing.accession_number },
			client,
		);
		assertSuccess(result.content[0].text as string);
	});
});

describe('get_sec_filings_institutional_holdings', () => {
	let client: ApiClient;
	beforeAll(() => {
		if (!TOKEN) throw new Error('SANDBOX_API_TOKEN or API_TOKEN env var is required');
		client = new ApiClient(TOKEN);
	});

	it('returns 13F holdings for Berkshire Hathaway', async () => {
		const filerCik = '0001067983';
		const events = await secFilingsEventsHandler({ cik: filerCik, filters: ['form', '=', '13F-HR'], limit: 1 }, client);
		const parsed = assertSuccess(events.content[0].text as string);
		const filing = parsed.result.items[0];
		expect(filing?.accession_number).toBeTruthy();

		const result = await secFilingsInstitutionalHoldingsHandler(
			{ filer_cik: filerCik, accession_number: filing.accession_number, limit: 3 },
			client,
		);
		assertSuccess(result.content[0].text as string);
	});
});

describe('get_sec_filings_revenue_segments', () => {
	let client: ApiClient;
	beforeAll(() => {
		if (!TOKEN) throw new Error('SANDBOX_API_TOKEN or API_TOKEN env var is required');
		client = new ApiClient(TOKEN);
	});

	it('returns revenue segments from an AAPL 10-K', async () => {
		const events = await secFilingsEventsHandler({ symbol: 'AAPL', filters: ['form', '=', '10-K'], limit: 1 }, client);
		const parsed = assertSuccess(events.content[0].text as string);
		const filing = parsed.result.items[0];
		expect(filing?.accession_number).toBeTruthy();

		const result = await secFilingsRevenueSegmentsHandler(
			{ symbol: filing.symbol, cik: filing.cik, accession_number: filing.accession_number, limit: 3 },
			client,
		);
		assertSuccess(result.content[0].text as string);
	});
});

describe('get_sec_filings_beneficial_ownership', () => {
	let client: ApiClient;
	beforeAll(() => {
		if (!TOKEN) throw new Error('SANDBOX_API_TOKEN or API_TOKEN env var is required');
		client = new ApiClient(TOKEN);
	});

	it('returns beneficial ownership from an AFL Schedule 13G amendment', async () => {
		const events = await secFilingsEventsHandler({ symbol: 'AFL', filters: ['form', '=', 'SCHEDULE 13G/A'], limit: 1 }, client);
		const parsed = assertSuccess(events.content[0].text as string);
		const filing = parsed.result.items[0];
		expect(filing?.accession_number).toBeTruthy();

		const result = await secFilingsBeneficialOwnershipHandler(
			{ symbol: filing.symbol, cik: filing.cik, accession_number: filing.accession_number, limit: 3 },
			client,
		);
		assertSuccess(result.content[0].text as string);
	});
});

/**
 * MCP tool ↔ docs page. get_api_docs shows the tool next to its page, so the agent knows how to call what it reads.
 * `units: true` marks pages with a "Units and Formats" section: only these responses carry the units note.
 * The sync-finimpulse-api-docs script sets and drops `units` from the docs; it reports tools missing from this list.
 */

export interface ToolDocsPage {
	tool: string;
	path: string;
	units?: true;
}

export const TOOL_DOCS_PAGES: readonly ToolDocsPage[] = [
	{tool: 'get_search', path: 'v1/search', units: true},
	{tool: 'get_search_lite', path: 'v1/search-lite', units: true},
	{tool: 'get_histories', path: 'v1/histories', units: true},
	{tool: 'get_histories_currencies', path: 'v1/histories/currencies'},
	{tool: 'get_summary', path: 'v1/summary', units: true},
	{tool: 'get_summary_lite', path: 'v1/summary-lite', units: true},
	{tool: 'get_profile', path: 'v1/profile', units: true},
	{tool: 'get_news', path: 'v1/news'},
	{tool: 'get_market_price', path: 'v1/market-price'},
	{tool: 'get_us_stocks_quotes', path: 'v1/us-stocks/quotes', units: true},
	{tool: 'get_us_stocks_trades', path: 'v1/us-stocks/trades', units: true},
	{tool: 'get_us_stocks_ohlcv', path: 'v1/us-stocks/ohlcv', units: true},
	{tool: 'get_us_stocks_ohlcv_history', path: 'v1/us-stocks/ohlcv/history', units: true},
	{tool: 'get_metrics', path: 'v1/metrics', units: true},
	{tool: 'get_analysis_analysts', path: 'v1/analysis/analysts'},
	{tool: 'get_analysis_earnings', path: 'v1/analysis/earnings'},
	{tool: 'get_analysis_recommendations', path: 'v1/analysis/recommendations'},
	{tool: 'get_analysis_upgrades_downgrades', path: 'v1/analysis/upgrades-downgrades'},
	{tool: 'get_holders_general', path: 'v1/holders/general'},
	{tool: 'get_holders_institutional', path: 'v1/holders/institutional'},
	{tool: 'get_holders_mutual_funds', path: 'v1/holders/mutual-funds'},
	{tool: 'get_holders_insiders', path: 'v1/holders/insiders'},
	{tool: 'get_holders_insiders_transactions', path: 'v1/holders/insiders-transactions'},
	{tool: 'get_financials_income_statement', path: 'v1/financials/income_statement'},
	{tool: 'get_financials_balance_sheet', path: 'v1/financials/balance_sheet'},
	{tool: 'get_financials_cash_flow', path: 'v1/financials/cash_flow'},
	{tool: 'get_financials_valuation_measures', path: 'v1/financials/valuation_measures'},
	{tool: 'get_statistics_general', path: 'v1/statistics/general', units: true},
	{tool: 'get_statistics_risks', path: 'v1/statistics/risks'},
	{tool: 'get_statistics_annual_returns', path: 'v1/statistics/annual-returns'},
	{tool: 'get_holdings_general', path: 'v1/holdings/general'},
	{tool: 'get_holdings_top_holdings', path: 'v1/holdings/top-holdings'},
	{tool: 'get_holdings_history_dates', path: 'v1/holdings/history/dates'},
	{tool: 'get_holdings_history', path: 'v1/holdings/history'},
	{tool: 'get_events_tickers', path: 'v1/events/tickers'},
	{tool: 'get_macro_economics', path: 'v1/macro-economics'},
	{tool: 'get_market_calendars', path: 'v1/market/calendars'},
	{tool: 'get_market_index', path: 'v1/market/index'},
	{tool: 'get_sec_filings_events', path: 'v1/sec-filings/events'},
	{tool: 'get_sec_filings_insider_transactions', path: 'v1/sec-filings/insider-transactions', units: true},
	{tool: 'get_sec_filings_cik', path: 'v1/sec-filings/cik'},
	{tool: 'get_sec_filings_current_reports', path: 'v1/sec-filings/current-reports'},
	{tool: 'get_sec_filings_institutional_holdings', path: 'v1/sec-filings/institutional-holdings', units: true},
	{tool: 'get_sec_filings_revenue_segments', path: 'v1/sec-filings/revenue-segments', units: true},
	{tool: 'get_sec_filings_beneficial_ownership', path: 'v1/sec-filings/beneficial-ownership'},
];

export function toolDocsPage(docsPath: string): ToolDocsPage | undefined {
	return TOOL_DOCS_PAGES.find(page => page.path === docsPath);
}

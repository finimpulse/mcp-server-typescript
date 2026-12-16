# Integration Tests

Tests call tool handlers directly via `ApiClient` — no MCP protocol, no subprocess.

## Requirements

A valid token from [finimpulse.com](https://finimpulse.com). Tests prefer `SANDBOX_API_TOKEN` and fall back to `API_TOKEN` when it is unset.

Using the Sandbox token is recommended for tests: it returns dummy data with the same response structure and fields as production, but incurs no charges. See the [Sandbox docs](https://developers.finimpulse.com/sandbox/). The Sandbox token is available in the FinImpulse dashboard under API settings (API mode) and uses the same base URL — only the token differs.

## Run

Tokens are auto-loaded from `.env`, so `npm test` works once `SANDBOX_API_TOKEN` (or `API_TOKEN`) is set there. The examples below pass it inline instead.

**All tests:**
```bash
SANDBOX_API_TOKEN=your-token npm test
```

**Single group:**
```bash
SANDBOX_API_TOKEN=your-token npx vitest run tests/tools/analysis.test.ts
```

**Verbose output:**
```bash
SANDBOX_API_TOKEN=your-token npx vitest run --reporter=verbose
```

**Watch mode (reruns on file save):**
```bash
SANDBOX_API_TOKEN=your-token npm run test:watch
```

## Test files

| File | Tools covered |
|------|--------------|
| `search-summary-profile-news.test.ts` | `get_search`, `get_summary`, `get_profile`, `get_news` |
| `general-lite.test.ts` | `get_search_lite`, `get_summary_lite`, `get_market_price`, `get_metrics` |
| `historical.test.ts` | `get_histories`, `get_histories_currencies` |
| `us-stocks.test.ts` | `get_us_stocks_quotes`, `get_us_stocks_trades`, `get_us_stocks_ohlcv`, `get_us_stocks_ohlcv_history` |
| `analysis.test.ts` | `get_analysis_analysts`, `get_analysis_earnings`, `get_analysis_recommendations`, `get_analysis_upgrades_downgrades` |
| `holders.test.ts` | `get_holders_general`, `get_holders_institutional`, `get_holders_mutual_funds`, `get_holders_insiders`, `get_holders_insiders_transactions` |
| `financials.test.ts` | `get_financials_income_statement`, `get_financials_balance_sheet`, `get_financials_cash_flow`, `get_financials_valuation_measures` |
| `statistics.test.ts` | `get_statistics_general`, `get_statistics_risks`, `get_statistics_annual_returns` |
| `holdings.test.ts` | `get_holdings_general`, `get_holdings_top_holdings`, `get_holdings_history_dates`, `get_holdings_history` |
| `events.test.ts` | `get_events_tickers` |
| `market.test.ts` | `get_market_index`, `get_market_calendars`, `get_macro_economics` |
| `sec-filings.test.ts` | `get_sec_filings_events`, `get_sec_filings_insider_transactions`, `get_sec_filings_cik`, `get_sec_filings_current_reports`, `get_sec_filings_institutional_holdings`, `get_sec_filings_revenue_segments`, `get_sec_filings_beneficial_ownership` |
| `docs.test.ts` | `get_api_docs` (live docs site), the tool ↔ docs page list, and the docs notes in data tool responses and errors (mocked API); no token needed |

> `get_holdings_*` (including the history tools) use ticker `SPY` (ETF) — holdings data is only available for ETFs and mutual funds.

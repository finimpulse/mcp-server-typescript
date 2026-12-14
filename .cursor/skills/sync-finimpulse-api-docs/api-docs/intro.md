---
title: FinImpulse API Introduction
created: 2025-12-15
updated: 2026-12-14
---

# FinImpulse API Introduction

Overview of the FinImpulse API: data coverage, architecture, data format, rate limits, and code examples. 

FinImpulse is a **financial data platform for AI agents and developers**. The FinImpulse API provides normalized market and fundamental data for stocks, ETFs, mutual funds, indices, and currency pairs across global markets.

The data is available in two ways:

- [**REST API**](https://developers.finimpulse.com/intro/#rest-technology): JSON endpoints that you call over HTTP.
- [**MCP server**](https://developers.finimpulse.com/model-context-protocol/): a Model Context Protocol server that gives AI clients direct access to the same data without writing code.

Use FinImpulse to build financial applications, AI assistants, screeners, and research and analytics pipelines.

## Available Data 

The FinImpulse API covers 730,000+ listings across 100+ exchanges, with historical prices dating back to 1970 and financial statements for 85,000+ tickers in 90+ countries.

**Data category******What it includes****[**Search &amp; Discovery**](https://developers.finimpulse.com/v1/search/)Search for stocks, ETFs, mutual funds, and indices by name or ticker, with filters and sorting for screeners and ranked lists[**Prices &amp; Exchange Rates**](https://developers.finimpulse.com/v1/market-price/)Current prices, historical OHLCV with dividends and splits, historical forex rates for currency pairs[**Asset Summaries &amp; Profiles**](https://developers.finimpulse.com/v1/summary/)Company and fund profiles, a snapshot of key metrics for stocks, ETFs, and mutual funds[**News, Events &amp; Calendars**](https://developers.finimpulse.com/v1/news/)Financial news, SEC filing events, the earnings and IPO calendar, the macroeconomic release calendar[**Analyst &amp; Earnings Data**](https://developers.finimpulse.com/v1/analysis/earnings/)Earnings history, EPS and revenue estimates, analyst recommendations, upgrades and downgrades, price targets[**Ownership &amp; Insider Data**](https://developers.finimpulse.com/v1/holders/general/)Institutional and fund holders, insider rosters, insider transactions, SEC Form 4 filings[**Financial Statements &amp; Valuation**](https://developers.finimpulse.com/financial-statements/)Income statements, balance sheets, and cash flow statements in a standardized template (annual, quarterly, TTM), valuation history, financial metrics, dividends[**Statistics, Performance &amp; Risk**](https://developers.finimpulse.com/v1/statistics/general/)Key statistics, risk and risk-adjusted performance metrics, annual returns for ETFs and mutual funds[**ETF &amp; Fund Holdings**](https://developers.finimpulse.com/v1/holdings/general/)Asset allocation, sector weights, top 10 holdings, historical ETF holdings by reporting date[**Macroeconomic Data**](https://developers.finimpulse.com/v1/macro-economics/)Macroeconomic indicators by countryCoverage figures are approximate and may change over time.

## REST Technology

The FinImpulse API follows [**REST**](https://en.wikipedia.org/wiki/Representational_state_transfer) principles, making it straightforward to integrate and work with. This means:

- Each endpoint represents a specific resource and is accessed using standard **HTTP** methods.
- All requests are stateless: the server does not store any client context between requests, so each request must contain all the information required to process it.
- REST-based APIs are easy to scale and simplify debugging and future integration extensions.

## Data Format

The API can be used from any programming language or platform that supports HTTP requests. All responses are returned in [**JSON**](https://en.wikipedia.org/wiki/JSON) format, providing a consistent and widely supported data structure.

## Rate Limits

Each FinImpulse API plan has a rate limit, the maximum number of requests allowed per minute. The limit for each plan is listed in the [plan comparison table](https://finimpulse.com/api/pricing/#compare-plans).

The current limit and remaining requests are returned in the following HTTP response headers:

- X-Ratelimit-Limit — the maximum number of requests allowed per minute;
- X-Ratelimit-Remaining — the number of requests remaining in the current rate limit window.

**For higher rate limits, please contact the FinImpulse support team.**

.download-cards { display:grid;grid-template-columns:repeat(3, 1fr);gap:1rem;margin-top:1.5rem;margin-bottom:1.5rem;} @media (max-width:48rem) { .download-cards { grid-template-columns:repeat(2, 1fr);} } @media (max-width:40rem) { .download-cards { grid-template-columns:1fr;} } .download-card { display:flex;flex-direction:column;gap:0.25rem;padding:1.25rem 1.5rem;background:var(--bg-secondary);border-radius:var(--radius-xl);text-decoration:none;color:var(--text-primary);transition:box-shadow 0.2s ease, background-color 0.2s ease;} .download-card:hover { background:var(--bg-tertiary);box-shadow:var(--shadow-sm);} .download-card-header { display:flex;align-items:center;gap:0.625rem;} .download-card-icon { width:1.5rem;height:1.5rem;flex-shrink:0;margin:0;} .download-card-title { font-weight:600;font-size:var(--font-size-base);color:var(--text-primary);} .download-card-desc { font-size:var(--font-size-sm);color:var(--text-tertiary);padding-left:2.125rem;}## C#, PHP, Python, JavaScript and JSON examples

Choose your preferred programming language or data format.

 [    C# Examples


 C# code examples](https://developers.finimpulse.com/examples/finimpulse-api-examples-csharp.zip)  
 [    PHP Examples


 PHP code examples](https://developers.finimpulse.com/examples/finimpulse-api-examples-php.zip)  
 [   
 Python Examples 

 Python code examples](https://developers.finimpulse.com/examples/finimpulse-api-examples-python.zip)  
 [   
 JavaScript Examples 

 JavaScript code examples](https://developers.finimpulse.com/examples/finimpulse-api-examples-javascript.zip)  
 [   
 JSON Examples 

 JSON data examples](https://developers.finimpulse.com/examples/finpulse.postman_collection.json.zip)

## Related Resources

- [API Authentication](https://developers.finimpulse.com/authentication/)
- [API Dashboard](https://developers.finimpulse.com/api-dashboard/)
- [Financial Data MCP Server](https://developers.finimpulse.com/model-context-protocol/)
- [API Pricing](https://finimpulse.com/api/pricing/)

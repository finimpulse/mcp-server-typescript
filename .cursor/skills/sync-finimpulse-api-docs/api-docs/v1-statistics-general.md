---
title: Statistics API for Stocks, ETFs &amp; Mutual Funds
created: 2026-01-28
updated: 2026-12-15
endpoint: POST v1/statistics/general
auth: Bearer Token
---

# Statistics API for Stocks, ETFs &amp; Mutual Funds

Returns a consolidated set of key statistics and performance indicators for an asset.

**Available via:** [REST API](https://developers.finimpulse.com/) · [MCP](https://developers.finimpulse.com/model-context-protocol/) · [n8n](https://n8n.io/integrations/finimpulse/) · [Make](https://www.make.com/en/integrations/finimpulse)

This endpoint acts as a **unified statistics snapshot**, combining price data, valuation metrics, dividends, risk indicators, and trailing performance where applicable.

Access this endpoint directly via the REST API using an API key, or through the [MCP server](https://finimpulse.com/mcp-server/?utm_source=chatgpt.com) in Claude, ChatGPT, Cursor, and other compatible AI applications. Paid [plans](https://finimpulse.com/api/pricing/) start at $20/month with annual billing.

## Other Statistics, Performance &amp; Risk APIs

For historical fund performance and calendar-year return comparisons, see this related endpoint:

- [**Annual Returns API for ETFs &amp; Mutual Funds**](https://developers.finimpulse.com/v1/statistics/annual-returns/) — Retrieve historical annual and quarterly returns for ETFs and mutual funds, including category averages where available.

## Asset Type Compatibility
The set of returned statistics varies by asset class:

- **Stocks:** Returns a complete set of company-level statistics, including price data, valuation metrics, dividends, financial ratios, ownership data, and analyst information.
- **ETFs:** Returns fund-level statistics, including price data, category classification, trailing performance, and distribution metrics. Company-level financial statements and analyst forecasts are not applicable.
- **Mutual funds:** Returns fund-level statistics and performance indicators, including trailing returns, category-relative metrics, rankings, and load-adjusted returns. Company-specific financial data is not applicable.

## When to Use This Endpoint
- Retrieve a single, normalized statistics snapshot for an asset.
- Populate asset **Summary** and **Statistics** views.
- Compare trailing performance against category benchmarks.
- Access valuation, dividend, and risk-related indicators in one request

## Request Parameters
**POST** `v1/statistics/general` 

- **symbol**   
     `string` *(required)* — Asset identifier (ticker symbol).
- **tag**   
     `string` *(optional)* — User-defined identifier for the task (max 255 characters). It is returned in the response data object, allowing you to match results with the corresponding request. It does not affect API processing or filtering logic.


### Example Request


```bash
curl --location "https://api.finimpulse.com/v1/statistics/general" \
  --header "Content-Type: application/json" \
  --header "Authorization: Bearer <API_TOKEN>" \
  -d '{
      "symbol": "NVDA",
      "tag": "just tag"
  }'
```


```clike
using System.Net.Http;
using System.Net.Http.Headers;
using System.Text;

var client = new HttpClient();
var url = "https://api.finimpulse.com/v1/statistics/general";

client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", "<API_TOKEN>");
client.DefaultRequestHeaders.Accept.Add(new MediaTypeWithQualityHeaderValue("application/json"));

var json = @"{
    ""symbol"": ""NVDA"",
    ""tag"": ""just tag""
}";
var content = new StringContent(json, Encoding.UTF8, "application/json");

var response = await client.PostAsync(url, content);
var result = await response.Content.ReadAsStringAsync();
Console.WriteLine(result);
```


```php
<?php
$curl = curl_init();

curl_setopt_array($curl, [
  CURLOPT_URL => "https://api.finimpulse.com/v1/statistics/general",
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_CUSTOMREQUEST => "POST",
  CURLOPT_HTTPHEADER => [
    "Content-Type: application/json",
    "Authorization: Bearer <API_TOKEN>"
  ],
  CURLOPT_POSTFIELDS => json_encode(
[
      "symbol" => "NVDA",
      "tag" => "just tag"
    ]
  )
]);

$response = curl_exec($curl);
curl_close($curl);

echo $response;
```


```python
import urllib.request
import json

url = "https://api.finimpulse.com/v1/statistics/general"
headers = {
    "Content-Type": "application/json",
    "Authorization": "Bearer <API_TOKEN>"
}
data = {
    "symbol": "NVDA",
    "tag": "just tag"
}

req = urllib.request.Request(url,
    data=json.dumps(data).encode("utf-8"),
    headers=headers,
    method="POST")

with urllib.request.urlopen(req) as response:
    result = json.loads(response.read().decode("utf-8"))
    print(result)
```


```javascript
const https = require('https');

const data = JSON.stringify({
    "symbol": "NVDA",
    "tag": "just tag"
});

const options = {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer <API_TOKEN>',
    'Content-Length': Buffer.byteLength(data)
  }
};

const req = https.request('https://api.finimpulse.com/v1/statistics/general', options, (res) => {
  let body = '';
  res.on('data', chunk => body += chunk);
  res.on('end', () => console.log(JSON.stringify(JSON.parse(body), null, 2)));
});

req.on('error', (e) => console.error(e));
req.write(data);
req.end();
```


## Response
The response is an array containing a single statistics object for the requested asset.

### General Information


- **symbol**   
     `string` — Asset identifier (ticker symbol).
- **quote_type**   
     `string` — Asset class identifier (stock, etf, mutualfund).
- **currency**   
     `string` — Trading currency.
- **update_time**   
     `string` — Timestamp of the most recent data update (ISO 8601).
- **price_hint**   
     `integer` — Price precision hint (decimal places).


### Price and Market Data


- **current_price**   
     `number` — Most recent traded price.
- **previous_close**   
     `number` — Previous close price.
- **open**   
     `number` — Opening price.
- **day_low**   
     `number` — Intraday low price.
- **day_high**   
     `number` — Intraday high price.
- **regular_market_previous_close**   
     `number` — Closing price of the most recent completed regular session.
- **regular_market_open**   
     `number` — Price of the first trade of the current regular session.
- **regular_market_day_low**   
     `number` — Regular market intraday low.
- **regular_market_day_high**   
     `number` — Regular market intraday high.
- **fifty_two_week_low**   
     `number` — Lowest price in the last 52 weeks.
- **fifty_two_week_high**   
     `number` — Highest price in the last 52 weeks.
- **fifty_two_week_change**   
     `number` — Change in price over the last 52 weeks.
- **sand_p_fifty_two_week_change**   
     `number` — S&amp;P 500 52-week price change.
- **all_time_low**   
     `number` — All-time low price.
- **all_time_high**   
     `number` — All-time high price.
- **fifty_day_average**   
     `number` — 50-day moving average.
- **two_hundred_day_average**   
     `number` — 200-day moving average.


### Trading Volume and Liquidity


- **volume**   
     `integer` — Trading volume.
- **regular_market_volume**   
     `integer` — Trading volume for the regular market session.
- **average_volume**   
     `integer` — Average trading volume.
- **average_volume_10days**   
     `integer` — Average volume over the last 10 trading days.
- **average_daily_volume_10_day**   
     `integer` — Average volume over the last 10 trading days (duplicate of `average_volume_10days`).
- **bid**   
     `number` — Bid price.
- **ask**   
     `number` — Ask price.
- **bid_size**   
     `integer` — Bid size (shares/units).
- **ask_size**   
     `integer` — Ask size (shares/units).


### Dividends


- **dividend_rate**   
     `number` — Forward dividend rate.
- **dividend_yield**   
     `number` — Forward dividend yield.
- **ex_dividend_date**   
     `string` — Ex-dividend date.
- **payout_ratio**   
     `number` — Dividend payout ratio.
- **trailing_annual_dividend_rate**   
     `number` — Trailing 12-month dividend rate.
- **trailing_annual_dividend_yield**   
     `number` — Trailing 12-month dividend yield.
- **five_year_avg_dividend_yield**   
     `number` — Five-year average dividend yield.
- **last_dividend_value**   
     `number` — Last dividend amount.
- **last_dividend_date**   
     `string` — Ex-dividend date of the last dividend.


### Valuation and Ratios


- **market_cap**   
     `integer` — Market capitalization.
- **enterprise_value**   
     `integer` — Enterprise value (EV).
- **trailing_pe**   
     `number` — Trailing Price-to-Earnings (P/E) ratio.
- **forward_pe**   
     `number` — Forward Price-to-Earnings (P/E) ratio.
- **price_to_book**   
     `number` — Price-to-book (P/B) ratio.
- **price_to_sales_trailing_12_months**   
     `number` — Price-to-sales (P/S) ratio (TTM).
- **enterprise_to_revenue**   
     `number` — Enterprise value-to-revenue (EV/Revenue) ratio.
- **enterprise_to_ebitda**   
     `number` — Enterprise value-to-EBITDA (EV/EBITDA) ratio.
- **beta**   
     `number` — Beta.
- **book_value**   
     `number` — Book value per share.
- **profit_margins**   
     `number` — Profit margin.
- **forward_eps**   
     `number` — Forward earnings per share (EPS) estimate.
- **trailing_eps**   
     `number` — Trailing earnings per share (EPS).


### Ownership and Trading Metrics

Equity-specific ownership and short-interest indicators.


- **shares_outstanding**   
     `integer` — Shares outstanding.
- **float_shares**   
     `integer` — Float shares.
- **shares_short**   
     `integer` — Shares sold short.
- **shares_short_prior_month**   
     `integer` — Shares sold short as of the prior month.
- **shares_short_previous_month_date**   
     `string` — Reference date for the prior month's short interest figure.
- **shares_percent_shares_out**   
     `number` — Short interest as a percentage of shares outstanding
- **short_ratio**   
     `number` — Short interest ratio.
- **short_percent_of_float**   
     `number` — Short interest as a percentage of float shares.
- **held_percent_insiders**   
     `number` — Percentage of shares held by insiders.
- **held_percent_institutions**   
     `number` — Percentage of shares held by institutions.
- **date_short_interest**   
     `string` — Reference date for the current short interest figure.
- **implied_shares_outstanding**   
     `integer` — Implied shares outstanding.


### Financial Performance

Fundamental company performance and profitability metrics.


- **total_revenue**   
     `integer` — Total revenue for the period.
- **revenue_per_share**   
     `number` — Revenue per share.
- **revenue_growth**   
     `number` — Revenue growth.
- **net_income_to_common**   
     `integer` — Net income available to common shareholders.
- **earnings_growth**   
     `number` — Earnings growth.
- **earnings_quarterly_growth**   
     `number` — Quarterly earnings growth (YoY).
- **gross_profits**   
     `integer` — Gross profit.
- **gross_margins**   
     `number` — Gross margin.
- **operating_margins**   
     `number` — Operating margin.
- **ebitda_margins**   
     `number` — EBITDA margin.
- **ebitda**   
     `integer` — Earnings before interest, taxes, depreciation, and amortization (EBITDA).
- **free_cashflow**   
     `integer` — Free cash flow (FCF).
- **operating_cashflow**   
     `integer` — Operating cash flow (OCF).
- **return_on_assets**   
     `number` — Return on assets (ROA).
- **return_on_equity**   
     `number` — Return on equity (ROE).
- **last_fiscal_year_end**   
     `string` — End date of the last fiscal year.
- **next_fiscal_year_end**   
     `string` — End date of the next fiscal year.
- **most_recent_quarter**   
     `string` — End date of the most recent quarter (MRQ).


### Balance Sheet and Liquidity


- **total_cash**   
     `integer` — Total cash and cash equivalents.
- **total_cash_per_share**   
     `number` — Cash and cash equivalents per share.
- **total_debt**   
     `integer` — Total debt.
- **debt_to_equity**   
     `number` — Debt-to-equity (D/E).
- **current_ratio**   
     `number` — Current ratio.
- **quick_ratio**   
     `number` — Quick ratio.


### Trailing Performance


- **trailing_ytd**   
     `number` — Trailing year-to-date (YTD) return.
- **trailing_one_month**   
     `number` — Trailing 1-month return.
- **trailing_three_month**   
     `number` — Trailing 3-month return.
- **trailing_one_year**   
     `number` — Trailing 1-year return.
- **trailing_three_year**   
     `number` — Trailing 3-year return.
- **trailing_five_year**   
     `number` — Trailing 5-year return.
- **trailing_ten_year**   
     `number` — Trailing 10-year return.
- **trailing_last_bull_mkt**   
     `number` — Trailing return during the last bull market period.
- **trailing_last_bear_mkt**   
     `number` — Trailing return during the last bear market period.


### Category-Relative Performance


- **trailing_category_ytd**   
     `number` — Category trailing year-to-date (YTD) return.
- **trailing_category_one_month**   
     `number` — Category trailing 1-month return.
- **trailing_category_three_month**   
     `number` — Category trailing 3-month return.
- **trailing_category_one_year**   
     `number` — Category trailing 1-year return.
- **trailing_category_three_year**   
     `number` — Category trailing 3-year return.
- **trailing_category_five_year**   
     `number` — Category trailing 5-year return.
- **trailing_category_ten_year**   
     `number` — Category trailing 10-year return.
- **trailing_category_last_bull_mkt**   
     `number` — Category trailing return during the last bull market.
- **trailing_category_last_bear_mkt**   
     `number` — Category trailing return during the last bear market.


### Load-Adjusted Returns and Rankings

Mutual fund–specific performance adjustments and rankings.


- **load_adjusted_one_year**   
     `number` — Load-adjusted 1-year return.
- **load_adjusted_three_year**   
     `number` — Load-adjusted 3-year return.
- **load_adjusted_five_year**   
     `number` — Load-adjusted 5-year return.
- **load_adjusted_ten_year**   
     `number` — Load-adjusted 10-year return.
- **rank_ytd**   
     `integer` — Category rank, year-to-date (YTD).
- **rank_one_month**   
     `integer` — Category rank, 1-month.
- **rank_three_month**   
     `integer` — Category rank, 3-month.
- **rank_one_year**   
     `integer` — Category rank, 1-year.
- **rank_three_year**   
     `integer` — Category rank, 3-year.
- **rank_five_year**   
     `integer` — Category rank, 5-year.
- **num_years_up**   
     `integer` — Number of years with a positive return.
- **num_years_down**   
     `integer` — Number of years with a negative return.
- **best_one_yr_total_return**   
     `number` — Best 1-year total return.


### Risk Indicators


- **audit_risk**   
     `integer` — Audit risk score.
- **board_risk**   
     `integer` — Board risk score.
- **compensation_risk**   
     `integer` — Compensation risk score.
- **share_holder_rights_risk**   
     `integer` — Shareholder rights risk score.
- **overall_risk**   
     `integer` — Overall risk score.


### Asset Classification


- **category**   
     `string` — Fund category classification.
- **fund_family**   
     `string` — Fund family.
- **legal_type**   
     `string` — Legal structure/type.


### Analyst Data and Corporate Actions


- **last_split_factor**   
     `string` — Ratio of the last stock split (e.g. "4:1").
- **last_split_date**   
     `string` — Date of the last stock split.
- **target_high_price**   
     `number` — Analyst target high price.
- **target_low_price**   
     `number` — Analyst target low price.
- **target_mean_price**   
     `number` — Analyst target mean price.
- **target_median_price**   
     `number` — Analyst target median price.
- **recommendation_mean**   
     `number` — Average analyst recommendation score.
- **recommendation_key**   
     `string` — Recommendation label (e.g., strong_buy).
- **number_of_analyst_opinions**   
     `integer` — Number of analyst opinions.


### Example Response


```json
{
    "result": [
        {
            "symbol": "NVDA",
            "quote_type": "stock",
            "currency": "USD",
            "audit_risk": 10,
            "board_risk": 5,
            "compensation_risk": 4,
            "share_holder_rights_risk": 6,
            "overall_risk": 7,
            "previous_close": 125.57,
            "open": 125.33,
            "day_low": 125.08,
            "day_high": 132.8896,
            "regular_market_previous_close": 132.82,
            "regular_market_open": 130.77,
            "regular_market_day_low": 125.08,
            "regular_market_day_high": 132.8896,
            "dividend_rate": 1,
            "dividend_yield": 0.8,
            "ex_dividend_date": "2026-12-02T00:00:00Z",
            "payout_ratio": 0.0354,
            "five_year_avg_dividend_yield": 0.03,
            "trailing_pe": 14.056927,
            "volume": 74690098,
            "regular_market_volume": 74690098,
            "average_volume": 199751898,
            "average_volume_10days": 338373380,
            "average_daily_volume_10_day": 338373380,
            "bid": 124.17,
            "ask": 127,
            "bid_size": 1,
            "ask_size": 1,
            "market_cap": 2994239963136,
            "fifty_two_week_low": 124.5,
            "fifty_two_week_high": 243.37,
            "all_time_high": 243.37,
            "all_time_low": 0.033333,
            "price_to_sales_trailing_12_months": 8.73424,
            "fifty_day_average": 192.8276,
            "two_hundred_day_average": 201.48015,
            "trailing_annual_dividend_rate": 0.52,
            "trailing_annual_dividend_yield": 0.00374612,
            "price_hint": 2,
            "enterprise_value": 3095169335296,
            "forward_pe": 7.881228,
            "profit_margins": 0.62535,
            "float_shares": 23188284580,
            "shares_outstanding": 24147000000,
            "shares_short": 305326286,
            "shares_short_prior_month": 301622687,
            "shares_short_previous_month_date": "2026-10-15T00:00:00Z",
            "date_short_interest": "2026-11-13T00:00:00Z",
            "shares_percent_shares_out": 0.0126,
            "held_percent_insiders": 0.04035999,
            "held_percent_institutions": 0.71612,
            "short_ratio": 1.58,
            "short_percent_of_float": 0.0132,
            "beta": 2.318,
            "implied_shares_outstanding": 24147000000,
            "category": null,
            "book_value": 11.062,
            "price_to_book": 11.83059,
            "fund_family": null,
            "legal_type": null,
            "last_fiscal_year_end": "2026-01-25T00:00:00Z",
            "next_fiscal_year_end": "2027-01-25T00:00:00Z",
            "most_recent_quarter": "2026-10-25T00:00:00Z",
            "earnings_quarterly_growth": 1.046,
            "net_income_to_common": 226256994304,
            "trailing_eps": 9.31,
            "forward_eps": 16.60528,
            "last_split_factor": "10:1",
            "last_split_date": "2024-06-10T00:00:00Z",
            "enterprise_to_revenue": 8.555,
            "enterprise_to_ebitda": 12.723,
            "fifty_two_week_change": -0.29247987,
            "sand_p_fifty_two_week_change": 0.05584812,
            "last_dividend_value": 0.25,
            "last_dividend_date": "2026-12-02T00:00:00Z",
            "current_price": 124.76,
            "target_high_price": 369,
            "target_low_price": 130,
            "target_mean_price": 236.59035,
            "target_median_price": 230,
            "recommendation_mean": 1.67188,
            "recommendation_key": "buy",
            "number_of_analyst_opinions": 58,
            "total_cash": 97731002368,
            "total_cash_per_share": 4.054,
            "ebitda": 243280003072,
            "total_debt": 38148001792,
            "quick_ratio": 3.288,
            "current_ratio": 4.084,
            "total_revenue": 361808003072,
            "debt_to_equity": 0.07018748,
            "revenue_per_share": 14.938,
            "return_on_assets": 0.56036,
            "return_on_equity": 0.76333339,
            "gross_profits": 271069003776,
            "free_cashflow": 99241377792,
            "operating_cashflow": 158862999552,
            "earnings_growth": 1.077,
            "revenue_growth": 1.032,
            "gross_margins": 0.74921,
            "ebitda_margins": 0.6724,
            "operating_margins": 0.66082,
            "update_time": "2026-12-08T14:27:50Z",
            "trailing_ytd": null,
            "trailing_one_month": null,
            "trailing_three_month": null,
            "trailing_one_year": null,
            "trailing_three_year": null,
            "trailing_five_year": null,
            "trailing_ten_year": null,
            "trailing_last_bull_mkt": null,
            "trailing_last_bear_mkt": null,
            "trailing_category_ytd": null,
            "trailing_category_one_month": null,
            "trailing_category_three_month": null,
            "trailing_category_one_year": null,
            "trailing_category_three_year": null,
            "trailing_category_five_year": null,
            "trailing_category_ten_year": null,
            "trailing_category_last_bull_mkt": null,
            "trailing_category_last_bear_mkt": null,
            "load_adjusted_one_year": null,
            "load_adjusted_three_year": null,
            "load_adjusted_five_year": null,
            "load_adjusted_ten_year": null,
            "rank_ytd": null,
            "rank_one_month": null,
            "rank_three_month": null,
            "rank_one_year": null,
            "rank_three_year": null,
            "rank_five_year": null,
            "num_years_up": null,
            "num_years_down": null,
            "best_one_yr_total_return": null
        }
    ]
}
```


## Units and Formats

- **dividend_yield** and **five_year_avg_dividend_yield** are expressed in percentage points (e.g., 0.32 represents 0.32%). Other percent-like fields, including **trailing_annual_dividend_yield**, are returned as decimal values (e.g., 0.0614 represents 6.14%).
- **debt_to_equity** is expressed as a ratio (e.g., 0.71 means debt equals 0.71 times equity).
- For ETFs and mutual funds, **price_to_book** is returned as an inverse value (e.g., 0.25 corresponds to a P/B of 4).
- For listings quoted in minor currency units (e.g., GBp), **market_cap** and **dividend_rate** are expressed in the major unit (e.g., GBP).

## Notes
- Fields that are not relevant for a given asset type are returned as **null**.
- Complete definitions, formulas, and calculation methodology for all fields are available in the **[Glossary](https://finimpulse.com/glossary/)**.

## Related Resources

- [API Sandbox](https://developers.finimpulse.com/sandbox/)
- [MCP Server](https://developers.finimpulse.com/model-context-protocol/)
- [Glossary](https://finimpulse.com/glossary/)
- [API Pricing](https://finimpulse.com/api/pricing/)

---
title: US Historical Intraday OHLCV API for Stocks &amp; ETFs
created: 2026-12-15
updated: 2026-12-16
endpoint: POST v1/us-stocks/ohlcv/history
auth: Bearer Token
---

# US Historical Intraday OHLCV API for Stocks &amp; ETFs

Returns 1-second, 1-minute, 1-hour, and daily OHLCV candles for US stocks and ETFs for past periods, from March 28, 2023.

**COMING SOON: THIS ENDPOINT IS IN DEVELOPMENT AND WILL BE AVAILABLE ON DECEMBER 18, 2026.**

This endpoint provides historical OHLCV candles for US stocks and ETFs built from trades on 15 US exchanges and Blue Ocean ATS. Each candle contains the open, high, low, and close prices and the volume of trades within one interval.

Data source: Third-party data providers and aggregated market sources including Databento.

## Other Price &amp; Exchange Rate APIs

For real-time candles, trades, quotes, current prices, and price history for the same stocks and ETFs, see these related endpoints:

- [**US Real-Time OHLCV API for Stocks &amp; ETFs**](https://developers.finimpulse.com/v1/us-stocks/ohlcv/) — Retrieve 1-second, 1-minute, and 1-hour candles built from trades over the last 24 hours.
- [**US Real-Time Trades API for Stocks &amp; ETFs**](https://developers.finimpulse.com/v1/us-stocks/trades/) — Retrieve individual trades with price, size, and initiating side over the last 24 hours.
- [**US Real-Time Quotes API for Stocks &amp; ETFs**](https://developers.finimpulse.com/v1/us-stocks/quotes/) — Retrieve best bid and ask prices and sizes over the last 24 hours.
- [**Global Market Prices API for Stocks, ETFs &amp; Mutual Funds**](https://developers.finimpulse.com/v1/market-price/) — Retrieve a current price snapshot, including pre-market, regular, and post-market session prices.
- [**Historical Prices API for Stocks, ETFs, Mutual Funds &amp; Indices**](https://developers.finimpulse.com/v1/histories/) — Retrieve daily to yearly price history from 1970, with dividends and splits.

## Coverage

Asset TypesStocks, ETFsVenues15 US exchanges and Blue Ocean ATS (download the [list of venues](https://developers.finimpulse.com/wp-content/uploads/2026/12/US-Stocks-API-venues.csv))Geographic CoverageU.S.-listed stocks and ETFsIntervals1 second, 1 minute, 1 hour, 1 dayHistorical DepthMarch 28, 2023 to present## Data Freshness

Historical candle data is updated daily with a one-day delay.

## Data Availability &amp; Limitations

- A candle is returned only for an interval with at least one trade. Intervals without trades, weekends, and market holidays are skipped.
- Daily candles have a **timestamp** of 00:00 UTC on the date of the candle.
- Trades from other off-exchange venues are not included, so volume may be lower than the consolidated volume.
- Records for all requested symbols are returned in one list, ordered by time.
- If any of the requested symbols cannot be found, the API returns an error.
- If no candles match the request, **items** returns an empty array.
- Some fields may be **null** if a specific value is not available for a given record. This does not indicate an error.

## When to Use This Endpoint

- Display historical intraday or daily price charts for a stock or ETF.
- Backtest strategies on 1-second, 1-minute, or 1-hour candles.
- Calculate historical indicators based on candle data.
- Load candle history for up to 10 symbols in one request.
- Provide AI assistants with historical intraday price data for US stocks and ETFs.

## Request Parameters

**POST** `v1/us-stocks/ohlcv/history` 

- **symbols**   
     `array` *(required)* — List of ticker symbols (e.g., \["AAPL", "MSFT"\]). Maximum: 10.
- **interval**   
     `string` *(required)* — Candle interval. **Possible values:**
    - `1s` - 1 second
    - `1m` - 1 minute
    - `1h` - 1 hour
    - `1d` - 1 day
- **start**   
     `string` *(conditionally required)* — Start of the time range (ISO 8601). Must not be earlier than March 28, 2023.
- **end**   
     `string` *(required)* — End of the time range (ISO 8601). Must be later than `start` and not in the future. Records with a timestamp equal to `end` are not included.
- **limit**   
     `integer` *(optional)* — Maximum number of records returned. 
    - Default: 100
    - Maximum: 1000
- **search_after_token**   
     `string` *(optional)* — Token for pagination. Pass the value returned in the previous response instead of `start` to fetch the next page. Pass the same `symbols`, `interval`, and `end` as in the previous request.
- **tag**   
     `string` *(optional)* — User-defined identifier for the task (max 255 characters). It is returned in the response data object, allowing you to match results with the corresponding request. It does not affect API processing or filtering logic.


### Example Request


```bash
curl --location "https://api.finimpulse.com/v1/us-stocks/ohlcv/history" \
  --header "Content-Type: application/json" \
  --header "Authorization: Bearer <API_TOKEN>" \
  -d '{
      "symbols": [
          "AAPL",
          "MSFT"
      ],
      "interval": "1d",
      "start": "2026-11-01T00:00:00Z",
      "end": "2026-12-01T00:00:00Z",
      "limit": 30,
      "tag": "just_tag"
  }'
```


```clike
using System.Net.Http;
using System.Net.Http.Headers;
using System.Text;

var client = new HttpClient();
var url = "https://api.finimpulse.com/v1/us-stocks/ohlcv/history";

client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", "<API_TOKEN>");
client.DefaultRequestHeaders.Accept.Add(new MediaTypeWithQualityHeaderValue("application/json"));

var json = @"{
    ""symbols"": [
        ""AAPL"",
        ""MSFT""
    ],
    ""interval"": ""1d"",
    ""start"": ""2026-11-01T00:00:00Z"",
    ""end"": ""2026-12-01T00:00:00Z"",
    ""limit"": 30,
    ""tag"": ""just_tag""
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
  CURLOPT_URL => "https://api.finimpulse.com/v1/us-stocks/ohlcv/history",
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_CUSTOMREQUEST => "POST",
  CURLOPT_HTTPHEADER => [
    "Content-Type: application/json",
    "Authorization: Bearer <API_TOKEN>"
  ],
  CURLOPT_POSTFIELDS => json_encode(
[
      "symbols" => [
        "AAPL",
        "MSFT"
      ],
      "interval" => "1d",
      "start" => "2026-11-01T00:00:00Z",
      "end" => "2026-12-01T00:00:00Z",
      "limit" => 30,
      "tag" => "just_tag"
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

url = "https://api.finimpulse.com/v1/us-stocks/ohlcv/history"
headers = {
    "Content-Type": "application/json",
    "Authorization": "Bearer <API_TOKEN>"
}
data = {
    "symbols": [
        "AAPL",
        "MSFT"
    ],
    "interval": "1d",
    "start": "2026-11-01T00:00:00Z",
    "end": "2026-12-01T00:00:00Z",
    "limit": 30,
    "tag": "just_tag"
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
    "symbols": [
        "AAPL",
        "MSFT"
    ],
    "interval": "1d",
    "start": "2026-11-01T00:00:00Z",
    "end": "2026-12-01T00:00:00Z",
    "limit": 30,
    "tag": "just_tag"
});

const options = {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer <API_TOKEN>',
    'Content-Length': Buffer.byteLength(data)
  }
};

const req = https.request('https://api.finimpulse.com/v1/us-stocks/ohlcv/history', options, (res) => {
  let body = '';
  res.on('data', chunk => body += chunk);
  res.on('end', () => console.log(JSON.stringify(JSON.parse(body), null, 2)));
});

req.on('error', (e) => console.error(e));
req.write(data);
req.end();
```


## Response

The response contains pagination fields and a list of candles.

### Pagination Fields


- **items_count**   
     `integer` — Number of records returned.
- **replay_completed**   
     `boolean` — Indicates whether all matching records have been returned. To check whether more records are available, use `search_after_token`.
- **search_after_token**   
     `string` — Token for pagination. Pass it as the `search_after_token` request parameter to fetch the next page. Returns *null* if there are no more pages.
- **items**   
     `array` — Array of candles.


### Candle Fields


- **symbol**   
     `string` — Asset identifier (ticker symbol).
- **timestamp**   
     `string` — Start time of the candle interval (ISO 8601).
- **open**   
     `number` — Open price for the interval.
- **high**   
     `number` — Highest price for the interval.
- **low**   
     `number` — Lowest price for the interval.
- **close**   
     `number` — Close price for the interval.
- **volume**   
     `integer` — Trading volume for the interval.


### Example Response


```json
{
    "result": {
        "items_count": 30,
        "replay_completed": false,
        "search_after_token": "313739353133323830303030303030303030302e32",
        "items": [
            {
                "symbol": "AAPL",
                "timestamp": "2026-11-02T00:00:00.000000000Z",
                "open": 343.3,
                "high": 345.24,
                "low": 323.1,
                "close": 329.41,
                "volume": 2087177
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-11-02T00:00:00.000000000Z",
                "open": 524,
                "high": 529.63,
                "low": 505,
                "close": 508.94,
                "volume": 1140268
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-11-03T00:00:00.000000000Z",
                "open": 322.89,
                "high": 334.48,
                "low": 321.85,
                "close": 330.88,
                "volume": 1939047
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-11-03T00:00:00.000000000Z",
                "open": 505.96,
                "high": 523.46,
                "low": 503.33,
                "close": 518.25,
                "volume": 826013
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-11-04T00:00:00.000000000Z",
                "open": 331.72,
                "high": 354.47,
                "low": 331.72,
                "close": 349.99,
                "volume": 2607551
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-11-04T00:00:00.000000000Z",
                "open": 524,
                "high": 559.14,
                "low": 524,
                "close": 555,
                "volume": 2093028
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-11-05T00:00:00.000000000Z",
                "open": 351.18,
                "high": 355.38,
                "low": 341.88,
                "close": 344,
                "volume": 3542384
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-11-05T00:00:00.000000000Z",
                "open": 555.7,
                "high": 559.84,
                "low": 530,
                "close": 530,
                "volume": 1789705
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-11-06T00:00:00.000000000Z",
                "open": 340.6,
                "high": 345.765,
                "low": 338.08,
                "close": 342.32,
                "volume": 1373143
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-11-06T00:00:00.000000000Z",
                "open": 531.97,
                "high": 538.24,
                "low": 522.46,
                "close": 531.14,
                "volume": 889541
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-11-09T00:00:00.000000000Z",
                "open": 535,
                "high": 548.27,
                "low": 535,
                "close": 545,
                "volume": 925415
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-11-09T00:00:00.000000000Z",
                "open": 344.8,
                "high": 352.28,
                "low": 343,
                "close": 350.87,
                "volume": 1504276
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-11-10T00:00:00.000000000Z",
                "open": 542,
                "high": 545,
                "low": 526.5,
                "close": 534.74,
                "volume": 1101532
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-11-10T00:00:00.000000000Z",
                "open": 350.5,
                "high": 353.785,
                "low": 346.47,
                "close": 348.97,
                "volume": 1299721
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-11-11T00:00:00.000000000Z",
                "open": 533.5,
                "high": 537.14,
                "low": 518.52,
                "close": 521.73,
                "volume": 1224014
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-11-11T00:00:00.000000000Z",
                "open": 347,
                "high": 357,
                "low": 345.9,
                "close": 355.83,
                "volume": 1182690
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-11-12T00:00:00.000000000Z",
                "open": 520.49,
                "high": 529.55,
                "low": 517.74,
                "close": 522.02,
                "volume": 729776
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-11-12T00:00:00.000000000Z",
                "open": 356.12,
                "high": 359.33,
                "low": 354.425,
                "close": 355.3,
                "volume": 1232375
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-11-13T00:00:00.000000000Z",
                "open": 511.81,
                "high": 526.36,
                "low": 507.64,
                "close": 521.67,
                "volume": 780035
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-11-13T00:00:00.000000000Z",
                "open": 356.82,
                "high": 360.815,
                "low": 355,
                "close": 355.19,
                "volume": 1276982
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-11-16T00:00:00.000000000Z",
                "open": 528.21,
                "high": 528.21,
                "low": 516.83,
                "close": 517.5,
                "volume": 824778
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-11-16T00:00:00.000000000Z",
                "open": 357.99,
                "high": 358.06,
                "low": 351.335,
                "close": 353.45,
                "volume": 1008575
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-11-17T00:00:00.000000000Z",
                "open": 516.7,
                "high": 516.7,
                "low": 496.56,
                "close": 509.19,
                "volume": 1302737
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-11-17T00:00:00.000000000Z",
                "open": 351.9,
                "high": 355.36,
                "low": 349.77,
                "close": 351,
                "volume": 1232980
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-11-18T00:00:00.000000000Z",
                "open": 350.52,
                "high": 356.32,
                "low": 350.45,
                "close": 352,
                "volume": 1025491
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-11-18T00:00:00.000000000Z",
                "open": 507,
                "high": 510.39,
                "low": 501.1,
                "close": 510,
                "volume": 1224346
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-11-19T00:00:00.000000000Z",
                "open": 515.4,
                "high": 526.49,
                "low": 496.2,
                "close": 496.2,
                "volume": 1446871
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-11-19T00:00:00.000000000Z",
                "open": 353.9,
                "high": 355.27,
                "low": 346.49,
                "close": 350.6,
                "volume": 2062227
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-11-20T00:00:00.000000000Z",
                "open": 350.85,
                "high": 354.29,
                "low": 340.57,
                "close": 344.28,
                "volume": 2334252
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-11-20T00:00:00.000000000Z",
                "open": 490.1,
                "high": 503.75,
                "low": 481.11,
                "close": 487.68,
                "volume": 2059221
            }
        ]
    }
}
```


## Units and Formats

- Prices are returned in U.S. dollars.
- **volume** is returned in shares.
- **timestamp** is returned in UTC.

## Pagination &amp; Limits

You can control how many records a response returns and page through large result sets using the **limit** and **search_after_token** parameters.

- Use **limit** to set the number of records per request, from 1 to 1000. If **limit** is not specified, up to 100 records are returned.
- A time range may contain more candles than **limit**. For example, one symbol can have up to 390 one-minute candles and up to 23,400 one-second candles during the regular session (9:30–16:00 ET).
- To fetch the next page, pass **search_after_token** from the previous response instead of **start**, together with the same **symbols**, **interval**, and **end**. **limit** can be changed between pages.
- To retrieve all matching records, continue until **search_after_token** returns **null**.

## Related APIs

- [Asset Search API for Stocks, ETFs, Mutual Funds &amp; Indices](https://developers.finimpulse.com/v1/search/)
- [Statistics API for Stocks, ETFs &amp; Mutual Funds](https://developers.finimpulse.com/v1/statistics/general/)
- [News API for Stocks, ETFs, Mutual Funds &amp; Indices](https://developers.finimpulse.com/v1/news/)
- [Corporate Earnings &amp; IPO Calendar API](https://developers.finimpulse.com/v1/events/tickers/)

## Related Resources

- [API Sandbox](https://developers.finimpulse.com/sandbox/)
- [MCP Server](https://developers.finimpulse.com/model-context-protocol/)
- [Glossary](https://finimpulse.com/glossary/)
- [API Pricing](https://finimpulse.com/api/pricing/)

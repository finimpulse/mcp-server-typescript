---
title: US Real-Time OHLCV API for Stocks &amp; ETFs
created: 2026-12-15
updated: 2026-12-16
endpoint: POST v1/us-stocks/ohlcv
auth: Bearer Token
---

# US Real-Time OHLCV API for Stocks &amp; ETFs

Returns 1-second, 1-minute, and 1-hour OHLCV candles for US stocks and ETFs over the last 24 hours.

**COMING SOON: THIS ENDPOINT IS IN DEVELOPMENT AND WILL BE AVAILABLE ON DECEMBER 18, 2026.**

This endpoint provides OHLCV candles for US stocks and ETFs built from trades on 15 US exchanges and Blue Ocean ATS. Each candle contains the open, high, low, and close prices and the volume of trades within one interval.

Access this endpoint directly via the [REST API](https://developers.finimpulse.com/intro/) using an API key, or through the [MCP server](https://finimpulse.com/mcp-server/) in Claude, ChatGPT, Cursor, and other compatible AI applications. All accounts include 500 free API requests per month. Paid [plans](https://finimpulse.com/api/pricing/) start at $20/month with annual billing.

Data source: Third-party data providers and aggregated market sources including Databento.

## Other Price &amp; Exchange Rate APIs

For historical candles, trades, quotes, current prices, and price history for the same stocks and ETFs, see these related endpoints:

- **[US Historical Intraday OHLCV API for Stocks &amp; ETFs](https://developers.finimpulse.com/v1/us-stocks/ohlcv/history/)** — Retrieve 1-second, 1-minute, 1-hour, and daily candles for past periods.
- [**US Real-Time Trades API for Stocks &amp; ETFs**](https://developers.finimpulse.com/v1/us-stocks/trades/) — Retrieve individual trades with price, size, and initiating side over the last 24 hours.
- [**US Real-Time Quotes API for Stocks &amp; ETFs**](https://developers.finimpulse.com/v1/us-stocks/quotes/) — Retrieve best bid and ask prices and sizes over the last 24 hours.
- [**Global Market Prices API for Stocks, ETFs &amp; Mutual Funds**](https://developers.finimpulse.com/v1/market-price/) — Retrieve a current price snapshot, including pre-market, regular, and post-market session prices.
- [**Historical Prices API for Stocks, ETFs, Mutual Funds &amp; Indices**](https://developers.finimpulse.com/v1/histories/) — Retrieve daily to yearly price history, with dividends and splits.

## Coverage

Asset TypesStocks, ETFsVenues15 US exchanges and Blue Ocean ATS (download the [list of venues](https://developers.finimpulse.com/wp-content/uploads/2026/12/US-Stocks-API-venues.csv))Geographic CoverageU.S.-listed stocks and ETFsIntervals1 second, 1 minute, 1 hourHistorical DepthLast 24 hours## Data Freshness

Candle data is updated in real time.

The time it takes for data to reach your application may include a minor technical delay, depending on network conditions and your implementation.

## Data Availability &amp; Limitations

- A candle is returned only for an interval with at least one trade. Intervals without trades are skipped.
- Trades from other off-exchange venues are not included, so volume may be lower than the consolidated volume.
- Records for all requested symbols are returned in one list, ordered by time.
- If any of the requested symbols cannot be found, the API returns an error.
- If no candles match the request, **items** returns an empty array.
- Some fields may be **null** if a specific value is not available for a given record. This does not indicate an error.

## When to Use This Endpoint

- Display intraday price charts for a stock or ETF.
- Track price ranges and volume for each minute or hour of the day.
- Calculate intraday indicators based on candle data.
- Request recent candles for up to 10 symbols in one request.
- Provide AI assistants with recent intraday price data for US stocks and ETFs.

## Request Parameters

**POST** `v1/us-stocks/ohlcv` 

- **symbols**   
     `array` *(required)* — List of ticker symbols (e.g., \["AAPL", "MSFT"\]). Maximum: 10.
- **interval**   
     `string` *(required)* — Candle interval. **Possible values:**
    - `1s` - 1 second
    - `1m` - 1 minute
    - `1h` - 1 hour
- **start**   
     `string` *(conditionally required)* — Start of the time range (ISO 8601). Must be within the last 24 hours and not in the future.
- **end**   
     `string` *(optional)* — End of the time range (ISO 8601). Must be later than `start`. Records with a timestamp equal to `end` are not included. If not provided, records up to the current time are returned.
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
curl --location "https://api.finimpulse.com/v1/us-stocks/ohlcv" \
  --header "Content-Type: application/json" \
  --header "Authorization: Bearer <API_TOKEN>" \
  -d '{
      "symbols": [
          "TSLA",
          "NVDA"
      ],
      "interval": "1m",
      "start": "2026-12-14T17:00:00Z",
      "end": "2026-12-14T23:00:00Z",
      "limit": 120,
      "tag": "just tag"
  }'
```


```clike
using System.Net.Http;
using System.Net.Http.Headers;
using System.Text;

var client = new HttpClient();
var url = "https://api.finimpulse.com/v1/us-stocks/ohlcv";

client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", "<API_TOKEN>");
client.DefaultRequestHeaders.Accept.Add(new MediaTypeWithQualityHeaderValue("application/json"));

var json = @"{
    ""symbols"": [
        ""TSLA"",
        ""NVDA""
    ],
    ""interval"": ""1m"",
    ""start"": ""2026-12-14T17:00:00Z"",
    ""end"": ""2026-12-14T23:00:00Z"",
    ""limit"": 120,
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
  CURLOPT_URL => "https://api.finimpulse.com/v1/us-stocks/ohlcv",
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_CUSTOMREQUEST => "POST",
  CURLOPT_HTTPHEADER => [
    "Content-Type: application/json",
    "Authorization: Bearer <API_TOKEN>"
  ],
  CURLOPT_POSTFIELDS => json_encode(
[
      "symbols" => [
        "TSLA",
        "NVDA"
      ],
      "interval" => "1m",
      "start" => "2026-12-14T17:00:00Z",
      "end" => "2026-12-14T23:00:00Z",
      "limit" => 120,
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

url = "https://api.finimpulse.com/v1/us-stocks/ohlcv"
headers = {
    "Content-Type": "application/json",
    "Authorization": "Bearer <API_TOKEN>"
}
data = {
    "symbols": [
        "TSLA",
        "NVDA"
    ],
    "interval": "1m",
    "start": "2026-12-14T17:00:00Z",
    "end": "2026-12-14T23:00:00Z",
    "limit": 120,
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
    "symbols": [
        "TSLA",
        "NVDA"
    ],
    "interval": "1m",
    "start": "2026-12-14T17:00:00Z",
    "end": "2026-12-14T23:00:00Z",
    "limit": 120,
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

const req = https.request('https://api.finimpulse.com/v1/us-stocks/ohlcv', options, (res) => {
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
     `boolean` — Indicates whether all matching records have been returned. May return *false* on the last page when `end` is specified. To check whether more records are available, use `search_after_token`.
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
        "items_count": 120,
        "replay_completed": false,
        "search_after_token": "313739373237313134303030303030303030302e32",
        "items": [
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:00:00.000000000Z",
                "open": 362.765,
                "high": 363.35,
                "low": 362.765,
                "close": 363.295,
                "volume": 2095
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.000000000Z",
                "open": 126.07,
                "high": 126.34,
                "low": 125.995,
                "close": 126.33,
                "volume": 17912
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:01:00.000000000Z",
                "open": 363.28,
                "high": 363.68,
                "low": 363.19,
                "close": 363.62,
                "volume": 1590
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:01:00.000000000Z",
                "open": 126.325,
                "high": 126.38,
                "low": 126.265,
                "close": 126.33,
                "volume": 9931
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:02:00.000000000Z",
                "open": 363.645,
                "high": 363.93,
                "low": 363.345,
                "close": 363.905,
                "volume": 2125
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:02:00.000000000Z",
                "open": 126.36,
                "high": 126.38,
                "low": 126.25,
                "close": 126.3,
                "volume": 7369
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:03:00.000000000Z",
                "open": 364.02,
                "high": 364.13,
                "low": 363.77,
                "close": 363.83,
                "volume": 3409
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:03:00.000000000Z",
                "open": 126.33,
                "high": 126.38,
                "low": 126.265,
                "close": 126.33,
                "volume": 6461
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:04:00.000000000Z",
                "open": 363.78,
                "high": 364.06,
                "low": 363.755,
                "close": 363.78,
                "volume": 2508
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:04:00.000000000Z",
                "open": 126.32,
                "high": 126.34,
                "low": 126.25,
                "close": 126.28,
                "volume": 7913
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:05:00.000000000Z",
                "open": 363.78,
                "high": 363.78,
                "low": 363.04,
                "close": 363.405,
                "volume": 2294
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:05:00.000000000Z",
                "open": 126.29,
                "high": 126.29,
                "low": 126.08,
                "close": 126.13,
                "volume": 7611
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:06:00.000000000Z",
                "open": 363.49,
                "high": 364,
                "low": 363.485,
                "close": 363.85,
                "volume": 2755
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:06:00.000000000Z",
                "open": 126.11,
                "high": 126.21,
                "low": 126.085,
                "close": 126.085,
                "volume": 7058
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:07:00.000000000Z",
                "open": 363.89,
                "high": 364.05,
                "low": 363.76,
                "close": 364.05,
                "volume": 1656
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:07:00.000000000Z",
                "open": 126.09,
                "high": 126.2,
                "low": 126,
                "close": 126.18,
                "volume": 11852
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:08:00.000000000Z",
                "open": 364.1,
                "high": 364.1,
                "low": 363.86,
                "close": 363.88,
                "volume": 4078
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:08:00.000000000Z",
                "open": 126.18,
                "high": 126.18,
                "low": 125.995,
                "close": 125.995,
                "volume": 10634
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:09:00.000000000Z",
                "open": 363.91,
                "high": 363.93,
                "low": 363.43,
                "close": 363.555,
                "volume": 4108
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:09:00.000000000Z",
                "open": 126.035,
                "high": 126.06,
                "low": 125.895,
                "close": 125.92,
                "volume": 11813
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:10:00.000000000Z",
                "open": 363.575,
                "high": 363.575,
                "low": 362.36,
                "close": 362.36,
                "volume": 17414
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:10:00.000000000Z",
                "open": 125.95,
                "high": 125.97,
                "low": 125.74,
                "close": 125.76,
                "volume": 17092
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:11:00.000000000Z",
                "open": 362.4,
                "high": 362.67,
                "low": 362.31,
                "close": 362.44,
                "volume": 7894
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:11:00.000000000Z",
                "open": 125.76,
                "high": 125.91,
                "low": 125.74,
                "close": 125.845,
                "volume": 18762
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:12:00.000000000Z",
                "open": 362.48,
                "high": 363.01,
                "low": 362.41,
                "close": 362.81,
                "volume": 2262
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:12:00.000000000Z",
                "open": 125.85,
                "high": 125.9,
                "low": 125.765,
                "close": 125.795,
                "volume": 8627
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:13:00.000000000Z",
                "open": 362.93,
                "high": 362.93,
                "low": 362.52,
                "close": 362.66,
                "volume": 929
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:13:00.000000000Z",
                "open": 125.775,
                "high": 125.89,
                "low": 125.73,
                "close": 125.855,
                "volume": 19724
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:14:00.000000000Z",
                "open": 362.69,
                "high": 362.945,
                "low": 362.51,
                "close": 362.76,
                "volume": 2378
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:14:00.000000000Z",
                "open": 125.855,
                "high": 125.855,
                "low": 125.72,
                "close": 125.72,
                "volume": 8711
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:15:00.000000000Z",
                "open": 362.705,
                "high": 362.92,
                "low": 362.1,
                "close": 362.1,
                "volume": 1059
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:15:00.000000000Z",
                "open": 125.775,
                "high": 125.87,
                "low": 125.62,
                "close": 125.63,
                "volume": 16942
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:16:00.000000000Z",
                "open": 362.1,
                "high": 362.28,
                "low": 361.77,
                "close": 361.86,
                "volume": 1470
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:16:00.000000000Z",
                "open": 125.615,
                "high": 125.65,
                "low": 125.36,
                "close": 125.385,
                "volume": 34555
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:17:00.000000000Z",
                "open": 361.76,
                "high": 361.77,
                "low": 361.425,
                "close": 361.425,
                "volume": 6051
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:17:00.000000000Z",
                "open": 125.375,
                "high": 125.375,
                "low": 125.07,
                "close": 125.08,
                "volume": 48596
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:18:00.000000000Z",
                "open": 361.5,
                "high": 361.64,
                "low": 361.18,
                "close": 361.54,
                "volume": 2728
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:18:00.000000000Z",
                "open": 125.075,
                "high": 125.15,
                "low": 124.96,
                "close": 125.03,
                "volume": 47216
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:19:00.000000000Z",
                "open": 361.52,
                "high": 362.53,
                "low": 361.45,
                "close": 362.53,
                "volume": 6468
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:19:00.000000000Z",
                "open": 125.04,
                "high": 125.34,
                "low": 125.04,
                "close": 125.34,
                "volume": 19692
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:20:00.000000000Z",
                "open": 362.67,
                "high": 363,
                "low": 362.56,
                "close": 362.68,
                "volume": 2266
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:20:00.000000000Z",
                "open": 125.29,
                "high": 125.39,
                "low": 125.26,
                "close": 125.315,
                "volume": 30198
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:21:00.000000000Z",
                "open": 362.525,
                "high": 362.935,
                "low": 362.485,
                "close": 362.86,
                "volume": 4798
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:21:00.000000000Z",
                "open": 125.28,
                "high": 125.33,
                "low": 125.2,
                "close": 125.33,
                "volume": 22604
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:22:00.000000000Z",
                "open": 362.96,
                "high": 363.25,
                "low": 362.68,
                "close": 363.25,
                "volume": 2923
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:22:00.000000000Z",
                "open": 125.305,
                "high": 125.305,
                "low": 125.165,
                "close": 125.28,
                "volume": 9892
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:23:00.000000000Z",
                "open": 363.59,
                "high": 363.85,
                "low": 363.465,
                "close": 363.83,
                "volume": 1819
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:23:00.000000000Z",
                "open": 125.3,
                "high": 125.32,
                "low": 125.16,
                "close": 125.305,
                "volume": 15759
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:24:00.000000000Z",
                "open": 364,
                "high": 364.11,
                "low": 363.46,
                "close": 363.72,
                "volume": 2175
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:24:00.000000000Z",
                "open": 125.33,
                "high": 125.35,
                "low": 125.235,
                "close": 125.29,
                "volume": 9473
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:25:00.000000000Z",
                "open": 363.795,
                "high": 363.795,
                "low": 363.17,
                "close": 363.265,
                "volume": 1865
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:25:00.000000000Z",
                "open": 125.3,
                "high": 125.315,
                "low": 125.16,
                "close": 125.25,
                "volume": 12940
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:26:00.000000000Z",
                "open": 363.31,
                "high": 363.31,
                "low": 362.25,
                "close": 362.315,
                "volume": 3361
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:26:00.000000000Z",
                "open": 125.24,
                "high": 125.25,
                "low": 125.13,
                "close": 125.16,
                "volume": 10197
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:27:00.000000000Z",
                "open": 362.18,
                "high": 362.29,
                "low": 361.525,
                "close": 361.85,
                "volume": 3047
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:27:00.000000000Z",
                "open": 125.16,
                "high": 125.16,
                "low": 124.73,
                "close": 124.9,
                "volume": 46110
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:28:00.000000000Z",
                "open": 361.99,
                "high": 362.165,
                "low": 361.715,
                "close": 361.99,
                "volume": 1987
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:28:00.000000000Z",
                "open": 124.89,
                "high": 125.01,
                "low": 124.87,
                "close": 124.93,
                "volume": 14731
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:29:00.000000000Z",
                "open": 362.025,
                "high": 362.61,
                "low": 361.81,
                "close": 362.16,
                "volume": 2871
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:29:00.000000000Z",
                "open": 124.96,
                "high": 125.085,
                "low": 124.9,
                "close": 125.02,
                "volume": 10510
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:30:00.000000000Z",
                "open": 361.79,
                "high": 361.99,
                "low": 361.41,
                "close": 361.48,
                "volume": 1737
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:30:00.000000000Z",
                "open": 124.99,
                "high": 124.995,
                "low": 124.675,
                "close": 124.705,
                "volume": 20882
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:31:00.000000000Z",
                "open": 361.67,
                "high": 362.4,
                "low": 361.67,
                "close": 362.3,
                "volume": 685
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:31:00.000000000Z",
                "open": 124.7,
                "high": 125.08,
                "low": 124.7,
                "close": 125.06,
                "volume": 13955
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:32:00.000000000Z",
                "open": 362.31,
                "high": 362.77,
                "low": 362.25,
                "close": 362.77,
                "volume": 3022
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:32:00.000000000Z",
                "open": 125.065,
                "high": 125.28,
                "low": 125.065,
                "close": 125.28,
                "volume": 14021
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:33:00.000000000Z",
                "open": 362.79,
                "high": 362.82,
                "low": 362.54,
                "close": 362.78,
                "volume": 2137
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:33:00.000000000Z",
                "open": 125.29,
                "high": 125.4,
                "low": 125.22,
                "close": 125.4,
                "volume": 10442
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:34:00.000000000Z",
                "open": 362.81,
                "high": 363.25,
                "low": 362.81,
                "close": 363.25,
                "volume": 1854
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:34:00.000000000Z",
                "open": 125.41,
                "high": 125.5,
                "low": 125.38,
                "close": 125.5,
                "volume": 9500
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:35:00.000000000Z",
                "open": 363.255,
                "high": 363.255,
                "low": 362.275,
                "close": 362.275,
                "volume": 2473
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:35:00.000000000Z",
                "open": 125.5,
                "high": 125.5,
                "low": 125.14,
                "close": 125.15,
                "volume": 18608
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:36:00.000000000Z",
                "open": 362.255,
                "high": 362.44,
                "low": 362.01,
                "close": 362.17,
                "volume": 1633
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:36:00.000000000Z",
                "open": 125.16,
                "high": 125.21,
                "low": 125.08,
                "close": 125.16,
                "volume": 8411
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:37:00.000000000Z",
                "open": 362.23,
                "high": 362.79,
                "low": 362.23,
                "close": 362.355,
                "volume": 894
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:37:00.000000000Z",
                "open": 125.17,
                "high": 125.41,
                "low": 125.17,
                "close": 125.355,
                "volume": 11087
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:38:00.000000000Z",
                "open": 362.4,
                "high": 362.7,
                "low": 362.4,
                "close": 362.7,
                "volume": 459
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:38:00.000000000Z",
                "open": 125.355,
                "high": 125.55,
                "low": 125.355,
                "close": 125.47,
                "volume": 11463
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:39:00.000000000Z",
                "open": 362.77,
                "high": 363.105,
                "low": 362.77,
                "close": 362.84,
                "volume": 738
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:39:00.000000000Z",
                "open": 125.51,
                "high": 125.585,
                "low": 125.48,
                "close": 125.48,
                "volume": 12389
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:40:00.000000000Z",
                "open": 362.86,
                "high": 363.06,
                "low": 362.5,
                "close": 362.56,
                "volume": 957
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:40:00.000000000Z",
                "open": 125.5,
                "high": 125.515,
                "low": 125.24,
                "close": 125.26,
                "volume": 19696
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:41:00.000000000Z",
                "open": 362.4,
                "high": 362.73,
                "low": 362.29,
                "close": 362.37,
                "volume": 1338
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:41:00.000000000Z",
                "open": 125.265,
                "high": 125.35,
                "low": 125.2,
                "close": 125.34,
                "volume": 24535
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:42:00.000000000Z",
                "open": 362.525,
                "high": 362.64,
                "low": 362.47,
                "close": 362.57,
                "volume": 902
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:42:00.000000000Z",
                "open": 125.31,
                "high": 125.365,
                "low": 125.285,
                "close": 125.36,
                "volume": 12870
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:43:00.000000000Z",
                "open": 362.545,
                "high": 362.66,
                "low": 362.42,
                "close": 362.63,
                "volume": 443
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:43:00.000000000Z",
                "open": 125.345,
                "high": 125.48,
                "low": 125.315,
                "close": 125.34,
                "volume": 12861
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:44:00.000000000Z",
                "open": 362.5,
                "high": 362.78,
                "low": 362.335,
                "close": 362.74,
                "volume": 793
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:44:00.000000000Z",
                "open": 125.35,
                "high": 125.36,
                "low": 125.25,
                "close": 125.29,
                "volume": 13477
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:45:00.000000000Z",
                "open": 362.615,
                "high": 362.82,
                "low": 362.4,
                "close": 362.8,
                "volume": 930
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:45:00.000000000Z",
                "open": 125.26,
                "high": 125.26,
                "low": 125.085,
                "close": 125.185,
                "volume": 10717
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:46:00.000000000Z",
                "open": 362.73,
                "high": 362.935,
                "low": 362.61,
                "close": 362.65,
                "volume": 712
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:46:00.000000000Z",
                "open": 125.19,
                "high": 125.27,
                "low": 125.135,
                "close": 125.255,
                "volume": 6105
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:47:00.000000000Z",
                "open": 362.69,
                "high": 362.72,
                "low": 362.49,
                "close": 362.69,
                "volume": 796
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:47:00.000000000Z",
                "open": 125.28,
                "high": 125.35,
                "low": 125.22,
                "close": 125.33,
                "volume": 5683
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:48:00.000000000Z",
                "open": 362.7,
                "high": 362.75,
                "low": 362.205,
                "close": 362.255,
                "volume": 2354
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:48:00.000000000Z",
                "open": 125.31,
                "high": 125.38,
                "low": 125.23,
                "close": 125.23,
                "volume": 25071
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:49:00.000000000Z",
                "open": 362.25,
                "high": 362.74,
                "low": 362.235,
                "close": 362.74,
                "volume": 1385
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:49:00.000000000Z",
                "open": 125.23,
                "high": 125.39,
                "low": 125.18,
                "close": 125.39,
                "volume": 12603
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:50:00.000000000Z",
                "open": 362.72,
                "high": 362.72,
                "low": 362.45,
                "close": 362.51,
                "volume": 568
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:50:00.000000000Z",
                "open": 125.345,
                "high": 125.345,
                "low": 125.165,
                "close": 125.17,
                "volume": 8725
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:51:00.000000000Z",
                "open": 362.57,
                "high": 362.58,
                "low": 362.39,
                "close": 362.46,
                "volume": 603
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:51:00.000000000Z",
                "open": 125.165,
                "high": 125.23,
                "low": 125.13,
                "close": 125.18,
                "volume": 6480
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:52:00.000000000Z",
                "open": 362.42,
                "high": 362.62,
                "low": 362.42,
                "close": 362.6,
                "volume": 1046
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:52:00.000000000Z",
                "open": 125.215,
                "high": 125.25,
                "low": 125.11,
                "close": 125.13,
                "volume": 8220
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:53:00.000000000Z",
                "open": 362.47,
                "high": 362.63,
                "low": 362.445,
                "close": 362.53,
                "volume": 570
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:53:00.000000000Z",
                "open": 125.11,
                "high": 125.235,
                "low": 125.11,
                "close": 125.18,
                "volume": 7118
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:54:00.000000000Z",
                "open": 362.46,
                "high": 362.59,
                "low": 362.37,
                "close": 362.37,
                "volume": 2223
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:54:00.000000000Z",
                "open": 125.195,
                "high": 125.225,
                "low": 125.08,
                "close": 125.08,
                "volume": 9065
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:55:00.000000000Z",
                "open": 362.215,
                "high": 362.25,
                "low": 362.11,
                "close": 362.17,
                "volume": 403
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:55:00.000000000Z",
                "open": 125.08,
                "high": 125.115,
                "low": 125.01,
                "close": 125.04,
                "volume": 3417
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:56:00.000000000Z",
                "open": 362.12,
                "high": 362.26,
                "low": 362.08,
                "close": 362.11,
                "volume": 1529
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:56:00.000000000Z",
                "open": 125.03,
                "high": 125.07,
                "low": 124.98,
                "close": 125.005,
                "volume": 7813
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:57:00.000000000Z",
                "open": 362.06,
                "high": 362.375,
                "low": 362.05,
                "close": 362.255,
                "volume": 1387
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:57:00.000000000Z",
                "open": 125,
                "high": 125.08,
                "low": 124.995,
                "close": 125.04,
                "volume": 15640
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:58:00.000000000Z",
                "open": 362.3,
                "high": 362.3,
                "low": 361.99,
                "close": 362.07,
                "volume": 1042
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:58:00.000000000Z",
                "open": 125.05,
                "high": 125.05,
                "low": 124.89,
                "close": 124.905,
                "volume": 11980
            },
            {
                "symbol": "TSLA",
                "timestamp": "2026-12-14T17:59:00.000000000Z",
                "open": 362.03,
                "high": 362.29,
                "low": 362.03,
                "close": 362.29,
                "volume": 1365
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:59:00.000000000Z",
                "open": 124.9,
                "high": 124.93,
                "low": 124.84,
                "close": 124.93,
                "volume": 9757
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

Note that **search_after_token** may expire.

## Related APIs

- [Asset Search API for Stocks, ETFs, Mutual Funds &amp; Indices](https://developers.finimpulse.com/v1/search/)
- [Summary Data API for Stocks, ETFs &amp; Mutual Funds](https://developers.finimpulse.com/v1/summary/)
- [News API for Stocks, ETFs, Mutual Funds &amp; Indices](https://developers.finimpulse.com/v1/news/)
- [Corporate Earnings &amp; IPO Calendar API](https://developers.finimpulse.com/v1/events/tickers/)

## Related Resources

- [API Sandbox](https://developers.finimpulse.com/sandbox/)
- [MCP Server](https://developers.finimpulse.com/model-context-protocol/)
- [Glossary](https://finimpulse.com/glossary/)
- [API Pricing](https://finimpulse.com/api/pricing/)

---
title: US Real-Time Trades API for Stocks &amp; ETFs
created: 2026-12-15
updated: 2026-12-16
endpoint: POST v1/us-stocks/trades
auth: Bearer Token
---

# US Real-Time Trades API for Stocks &amp; ETFs

Returns individual trades for US stocks and ETFs over the last 24 hours, including price, size, and initiating side.

**COMING SOON: THIS ENDPOINT IS IN DEVELOPMENT AND WILL BE AVAILABLE ON DECEMBER 18, 2026.**

This endpoint provides trade-level data for US stocks and ETFs from 15 US exchanges and Blue Ocean ATS. Each record represents one trade with its time, price, number of shares, and the side that initiated it.

Access this endpoint directly via the [REST API](https://developers.finimpulse.com/intro/) using an API key, or through the [MCP server](https://finimpulse.com/mcp-server/) in Claude, ChatGPT, Cursor, and other compatible AI applications. All accounts include 500 free API requests per month. Paid [plans](https://finimpulse.com/api/pricing/) start at $20/month with annual billing. ​

Data source: Third-party data providers and aggregated market sources including Databento.

## Other Price &amp; Exchange Rate APIs

For quotes, candles, current prices, and price history for the same stocks and ETFs, see these related endpoints:

- [**US Real-Time Quotes API for Stocks &amp; ETFs**](https://developers.finimpulse.com/v1/us-stocks/quotes/) — Retrieve best bid and ask prices and sizes over the last 24 hours.
- [**US Real-Time OHLCV API for Stocks &amp; ETFs**](https://developers.finimpulse.com/v1/us-stocks/ohlcv/) — Retrieve 1-second, 1-minute, and 1-hour candles built from trades over the last 24 hours.
- [**US Historical Intraday OHLCV API for Stocks &amp; ETFs**](https://developers.finimpulse.com/v1/us-stocks/ohlcv/history/) — Retrieve 1-second, 1-minute, 1-hour, and daily candles for past periods.
- [**Global Market Prices API for Stocks, ETFs &amp; Mutual Funds**](https://developers.finimpulse.com/v1/market-price/) — Retrieve a current price snapshot, including pre-market, regular, and post-market session prices.
- [**Historical Prices API for Stocks, ETFs, Mutual Funds &amp; Indices**](https://developers.finimpulse.com/v1/histories/) — Retrieve daily to yearly price history, with dividends and splits.

## Coverage

Asset TypesStocks, ETFsVenues15 US exchanges and Blue Ocean ATS (download the [list of venues](https://developers.finimpulse.com/wp-content/uploads/2026/12/US-Stocks-API-venues.csv))Geographic CoverageU.S.-listed stocks and ETFsHistorical DepthLast 24 hours## Data Freshness

Trade data is updated in real time.

The time it takes for data to reach your application may include a minor technical delay, depending on network conditions and your implementation.

## Data Availability &amp; Limitations

- Trades from other off-exchange venues are not included, so the total size of returned trades may be lower than the consolidated volume.
- For most trades, **side** returns **null** because the side is not specified by the venue.
- Records for all requested symbols are returned in one list, ordered by the time they were received. As a result, a record may occasionally have a slightly earlier timestamp than the previous record.
- Several records may have the same timestamp.
- If any of the requested symbols cannot be found, the API returns an error.
- If no trades match the request, **items** returns an empty array.
- Some fields may be **null** if a specific value is not available for a given record. This does not indicate an error.

## When to Use This Endpoint

- Display a feed of recent trades for a stock or ETF.
- Analyze trade sizes and price changes within a day.
- Build custom candles or aggregates from individual trades.
- Request recent trades for up to 10 symbols in one request.
- Provide AI assistants with recent trade-level data for US stocks and ETFs.

## Request Parameters

**POST** `v1/us-stocks/trades` 

- **symbols**   
     `array` *(required)* — List of ticker symbols (e.g., \["AAPL", "MSFT"\]). Maximum: 10.
- **start**   
     `string` *(conditionally required)* — Start of the time range (ISO 8601). Must be within the last 24 hours and not in the future.
- **end**   
     `string` *(optional)* — End of the time range (ISO 8601). Must be later than `start`. Records with a timestamp equal to `end` are not included. If not provided, records up to the current time are returned.
- **limit**   
     `integer` *(optional)* — Maximum number of records returned. 
    - Default: 100
    - Maximum: 1000
- **search_after_token**   
     `string` *(optional)* — Token for pagination. Pass the value returned in the previous response instead of `start` to fetch the next page. Pass the same `symbols` and `end` as in the previous request.
- **tag**   
     `string` *(optional)* — User-defined identifier for the task (max 255 characters). It is returned in the response data object, allowing you to match results with the corresponding request. It does not affect API processing or filtering logic.


### Example Request


```bash
curl --location "https://api.finimpulse.com/v1/us-stocks/trades" \
  --header "Content-Type: application/json" \
  --header "Authorization: Bearer <API_TOKEN>" \
  -d '{
      "symbols": [
          "AAPL",
          "MSFT"
      ],
      "start": "2026-12-14T16:00:00Z",
      "end": "2026-12-14T16:01:00Z",
      "limit": 70,
      "tag": "just tag"
  }'
```


```clike
using System.Net.Http;
using System.Net.Http.Headers;
using System.Text;

var client = new HttpClient();
var url = "https://api.finimpulse.com/v1/us-stocks/trades";

client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", "<API_TOKEN>");
client.DefaultRequestHeaders.Accept.Add(new MediaTypeWithQualityHeaderValue("application/json"));

var json = @"{
    ""symbols"": [
        ""AAPL"",
        ""MSFT""
    ],
    ""start"": ""2026-12-14T16:00:00Z"",
    ""end"": ""2026-12-14T16:01:00Z"",
    ""limit"": 70,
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
  CURLOPT_URL => "https://api.finimpulse.com/v1/us-stocks/trades",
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
      "start" => "2026-12-14T16:00:00Z",
      "end" => "2026-12-14T16:01:00Z",
      "limit" => 70,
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

url = "https://api.finimpulse.com/v1/us-stocks/trades"
headers = {
    "Content-Type": "application/json",
    "Authorization": "Bearer <API_TOKEN>"
}
data = {
    "symbols": [
        "AAPL",
        "MSFT"
    ],
    "start": "2026-12-14T16:00:00Z",
    "end": "2026-12-14T16:01:00Z",
    "limit": 70,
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
        "AAPL",
        "MSFT"
    ],
    "start": "2026-12-14T16:00:00Z",
    "end": "2026-12-14T16:01:00Z",
    "limit": 70,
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

const req = https.request('https://api.finimpulse.com/v1/us-stocks/trades', options, (res) => {
  let body = '';
  res.on('data', chunk => body += chunk);
  res.on('end', () => console.log(JSON.stringify(JSON.parse(body), null, 2)));
});

req.on('error', (e) => console.error(e));
req.write(data);
req.end();
```


## Response

The response contains pagination fields and a list of trades.

### Pagination Fields


- **items_count**   
     `integer` — Number of records returned.
- **replay_completed**   
     `boolean` — Indicates whether all matching records have been returned. May return *false* on the last page when `end` is specified. To check whether more records are available, use `search_after_token`.
- **search_after_token**   
     `string` — Token for pagination. Pass it as the `search_after_token` request parameter to fetch the next page. Returns *null* if there are no more pages.
- **items**   
     `array` — Array of trades.


### Trade Fields


- **symbol**   
     `string` — Asset identifier (ticker symbol).
- **timestamp**   
     `string` — Time of the trade (ISO 8601).
- **price**   
     `number` — Trade price per share.
- **size**   
     `integer` — Number of shares in the trade.
- **side**   
     `string` — Side that initiated the trade. **Possible values:**
    - `buy` - The buyer initiated the trade.
    - `sell` - The seller initiated the trade.
     
     Returns *null* if the side is not specified by the venue.


### Example Response


```json
{
    "result": {
        "items_count": 70,
        "replay_completed": false,
        "search_after_token": "313739373236343034343237323033313639322e31",
        "items": [
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T16:00:00.119302700Z",
                "price": 337.09,
                "size": 40,
                "side": null
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-12-14T16:00:00.305182172Z",
                "price": 437.12,
                "size": 5,
                "side": null
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T16:00:01.965976691Z",
                "price": 337.11,
                "size": 40,
                "side": null
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T16:00:01.965976691Z",
                "price": 337.11,
                "size": 40,
                "side": null
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T16:00:01.965976691Z",
                "price": 337.11,
                "size": 7,
                "side": null
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T16:00:01.971824452Z",
                "price": 337.11,
                "size": 40,
                "side": null
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-12-14T16:00:02.003405613Z",
                "price": 437.22,
                "size": 190,
                "side": null
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T16:00:02.004993375Z",
                "price": 337.125,
                "size": 40,
                "side": null
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T16:00:02.004993375Z",
                "price": 337.125,
                "size": 40,
                "side": null
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T16:00:02.007589878Z",
                "price": 337.125,
                "size": 40,
                "side": null
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T16:00:02.012257833Z",
                "price": 337.125,
                "size": 40,
                "side": null
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-12-14T16:00:02.705622745Z",
                "price": 437.26,
                "size": 20,
                "side": null
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-12-14T16:00:02.706211596Z",
                "price": 437.26,
                "size": 20,
                "side": null
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-12-14T16:00:02.706564452Z",
                "price": 437.26,
                "size": 20,
                "side": null
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-12-14T16:00:02.769718915Z",
                "price": 437.26,
                "size": 20,
                "side": null
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T16:00:02.794638845Z",
                "price": 337.13,
                "size": 40,
                "side": null
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-12-14T16:00:04.512059187Z",
                "price": 437.25,
                "size": 5,
                "side": null
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-12-14T16:00:04.603071187Z",
                "price": 437.22,
                "size": 36,
                "side": null
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-12-14T16:00:04.607189263Z",
                "price": 437.22,
                "size": 64,
                "side": null
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T16:00:06.765637354Z",
                "price": 337.105,
                "size": 40,
                "side": null
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-12-14T16:00:09.080924166Z",
                "price": 437.25,
                "size": 40,
                "side": null
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T16:00:10.303745745Z",
                "price": 337.08,
                "size": 120,
                "side": null
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T16:00:12.072000191Z",
                "price": 337.025,
                "size": 40,
                "side": null
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T16:00:12.118171275Z",
                "price": 337,
                "size": 40,
                "side": null
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T16:00:12.118171275Z",
                "price": 337,
                "size": 40,
                "side": null
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T16:00:12.213816421Z",
                "price": 336.97,
                "size": 40,
                "side": null
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T16:00:14.253930169Z",
                "price": 336.92,
                "size": 160,
                "side": null
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-12-14T16:00:19.048099688Z",
                "price": 437.1,
                "size": 74,
                "side": null
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T16:00:23.285521084Z",
                "price": 336.88,
                "size": 20,
                "side": null
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-12-14T16:00:23.991885241Z",
                "price": 437.06,
                "size": 33,
                "side": null
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-12-14T16:00:23.992198715Z",
                "price": 437.06,
                "size": 24,
                "side": null
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-12-14T16:00:23.992199891Z",
                "price": 437.06,
                "size": 7,
                "side": null
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-12-14T16:00:23.992199891Z",
                "price": 437.05,
                "size": 17,
                "side": null
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-12-14T16:00:23.992214598Z",
                "price": 437.05,
                "size": 7,
                "side": null
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-12-14T16:00:23.992779653Z",
                "price": 437.025,
                "size": 100,
                "side": null
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-12-14T16:00:24.166477761Z",
                "price": 436.995,
                "size": 26,
                "side": null
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-12-14T16:00:24.169652224Z",
                "price": 436.995,
                "size": 94,
                "side": null
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-12-14T16:00:24.576737262Z",
                "price": 436.98,
                "size": 56,
                "side": null
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-12-14T16:00:24.579566606Z",
                "price": 436.92,
                "size": 40,
                "side": null
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-12-14T16:00:24.580897808Z",
                "price": 436.92,
                "size": 79,
                "side": null
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T16:00:25.659179616Z",
                "price": 336.88,
                "size": 40,
                "side": null
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T16:00:26.638445021Z",
                "price": 336.9,
                "size": 40,
                "side": null
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-12-14T16:00:28.699293578Z",
                "price": 437.01,
                "size": 40,
                "side": null
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T16:00:31.084780328Z",
                "price": 336.88,
                "size": 320,
                "side": null
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-12-14T16:00:31.882994774Z",
                "price": 436.95,
                "size": 5,
                "side": null
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-12-14T16:00:32.219091235Z",
                "price": 436.95,
                "size": 44,
                "side": null
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-12-14T16:00:32.519086756Z",
                "price": 436.95,
                "size": 40,
                "side": null
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-12-14T16:00:32.922946185Z",
                "price": 436.9,
                "size": 1,
                "side": null
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-12-14T16:00:34.005850413Z",
                "price": 436.93,
                "size": 40,
                "side": "buy"
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-12-14T16:00:34.005863335Z",
                "price": 436.93,
                "size": 2,
                "side": "buy"
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-12-14T16:00:34.005867867Z",
                "price": 436.93,
                "size": 34,
                "side": "buy"
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T16:00:34.678039825Z",
                "price": 336.87,
                "size": 100,
                "side": null
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T16:00:34.683305463Z",
                "price": 336.87,
                "size": 100,
                "side": null
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T16:00:34.691256343Z",
                "price": 336.87,
                "size": 41,
                "side": null
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T16:00:35.648332452Z",
                "price": 336.875,
                "size": 40,
                "side": null
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-12-14T16:00:35.716295911Z",
                "price": 436.97,
                "size": 11,
                "side": null
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-12-14T16:00:35.766257981Z",
                "price": 436.99,
                "size": 3,
                "side": null
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-12-14T16:00:35.766257981Z",
                "price": 436.99,
                "size": 40,
                "side": null
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T16:00:37.953008531Z",
                "price": 336.885,
                "size": 100,
                "side": null
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-12-14T16:00:38.303538776Z",
                "price": 437.06,
                "size": 20,
                "side": null
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T16:00:39.648173406Z",
                "price": 336.86,
                "size": 40,
                "side": null
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T16:00:39.762374154Z",
                "price": 336.86,
                "size": 80,
                "side": null
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T16:00:40.296356117Z",
                "price": 336.85,
                "size": 1,
                "side": null
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T16:00:40.296356117Z",
                "price": 336.85,
                "size": 79,
                "side": null
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-12-14T16:00:41.142719269Z",
                "price": 436.91,
                "size": 8,
                "side": null
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T16:00:41.876878607Z",
                "price": 336.815,
                "size": 189,
                "side": null
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T16:00:42.325325991Z",
                "price": 336.805,
                "size": 40,
                "side": null
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T16:00:42.709285723Z",
                "price": 336.83,
                "size": 22,
                "side": null
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T16:00:43.365497570Z",
                "price": 336.83,
                "size": 4,
                "side": null
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-12-14T16:00:44.272031692Z",
                "price": 436.95,
                "size": 40,
                "side": null
            }
        ]
    }
}
```


## Units and Formats

- Prices are returned in U.S. dollars.
- **timestamp** is returned in UTC with nanosecond precision.

## Pagination &amp; Limits

You can control how many records a response returns and page through large result sets using the **limit** and **search_after_token** parameters.

- Use **limit** to set the number of records per request, from 1 to 1000. If **limit** is not specified, up to 100 records are returned.
- A time range may contain more records than **limit**. To fetch the next page, pass **search_after_token** from the previous response instead of **start**, together with the same **symbols** and **end**. **limit** can be changed between pages.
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

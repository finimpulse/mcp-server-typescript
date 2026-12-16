---
title: US Real-Time Quotes API for Stocks &amp; ETFs
created: 2026-12-15
updated: 2026-12-16
endpoint: POST v1/us-stocks/quotes
auth: Bearer Token
---

# US Real-Time Quotes API for Stocks &amp; ETFs

Returns the best bid and ask prices and sizes for US stocks and ETFs over the last 24 hours.


**COMING SOON: THIS ENDPOINT IS IN DEVELOPMENT AND WILL BE AVAILABLE ON DECEMBER 18, 2026.**

This endpoint provides top-of-book quotes for US stocks and ETFs from 15 US exchanges and Blue Ocean ATS. Each record contains the highest price at which buyers are willing to buy (bid), the lowest price at which sellers are willing to sell (ask), and the number of shares at each price.

Access this endpoint directly via the [REST API](https://developers.finimpulse.com/intro/) using an API key, or through the [MCP server](https://finimpulse.com/mcp-server/) in Claude, ChatGPT, Cursor, and other compatible AI applications. All accounts include 500 free API requests per month. Paid [plans](https://finimpulse.com/api/pricing/) start at $20/month with annual billing.

Data source: Third-party data providers and aggregated market sources including Databento.

## Other Price &amp; Exchange Rate APIs

For trades, candles, current prices, and price history for the same stocks and ETFs, see these related endpoints:

- [**US Real-Time Trades API for Stocks &amp; ETFs**](https://developers.finimpulse.com/v1/us-stocks/trades/) — Retrieve individual trades with price, size, and initiating side over the last 24 hours.
- [**US Real-Time OHLCV API for Stocks &amp; ETFs**](https://developers.finimpulse.com/v1/us-stocks/ohlcv/) — Retrieve 1-second, 1-minute, and 1-hour candles built from trades over the last 24 hours.
- [**US Historical Intraday OHLCV API for Stocks &amp; ETFs**](https://developers.finimpulse.com/v1/us-stocks/ohlcv/history/) — Retrieve 1-second, 1-minute, 1-hour, and daily candles for past periods.
- [**Global Market Prices API for Stocks, ETFs &amp; Mutual Funds**](https://developers.finimpulse.com/v1/market-price/) — Retrieve a current price snapshot, including pre-market, regular, and post-market session prices.
- [**Historical Prices API for Stocks, ETFs, Mutual Funds &amp; Indices**](https://developers.finimpulse.com/v1/histories/) — Retrieve daily to yearly price history, with dividends and splits.

## Coverage

Asset TypesStocks, ETFsVenues15 US exchanges and Blue Ocean ATS (download the [list of venues](https://developers.finimpulse.com/wp-content/uploads/2026/12/US-Stocks-API-venues.csv))Geographic CoverageU.S.-listed stocks and ETFsHistorical DepthLast 24 hours## Data Freshness

Quote data is updated in real time.

The time it takes for data to reach your application may include a minor technical delay, depending on network conditions and your implementation.

## Data Availability &amp; Limitations

- Records for all requested symbols are returned in one list, ordered by the time they were received. As a result, a record may occasionally have a slightly earlier timestamp than the previous record.
- If any of the requested symbols cannot be found, the API returns an error.
- If no quotes match the request, **items** returns an empty array.
- Some fields may be **null** if a specific value is not available for a given record. This does not indicate an error.

## When to Use This Endpoint

- Display the current best bid and ask for a stock or ETF.
- Calculate the spread between bid and ask prices over time.
- Compare trade prices with the quotes at the time of each trade.
- Request recent quotes for up to 10 symbols in one request.
- Provide AI assistants with recent quote data for US stocks and ETFs.

## Request Parameters

**POST** `v1/us-stocks/quotes` 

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
curl --location "https://api.finimpulse.com/v1/us-stocks/quotes" \
  --header "Content-Type: application/json" \
  --header "Authorization: Bearer <API_TOKEN>" \
  -d '{
      "symbols": [
          "AAPL",
          "MSFT",
          "NVDA"
      ],
      "start": "2026-12-14T17:00:00Z",
      "end": "2026-12-14T17:05:00Z",
      "limit": 200,
      "tag": "just tag"
  }'
```


```clike
using System.Net.Http;
using System.Net.Http.Headers;
using System.Text;

var client = new HttpClient();
var url = "https://api.finimpulse.com/v1/us-stocks/quotes";

client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", "<API_TOKEN>");
client.DefaultRequestHeaders.Accept.Add(new MediaTypeWithQualityHeaderValue("application/json"));

var json = @"{
    ""symbols"": [
        ""AAPL"",
        ""MSFT"",
        ""NVDA""
    ],
    ""start"": ""2026-12-14T17:00:00Z"",
    ""end"": ""2026-12-14T17:05:00Z"",
    ""limit"": 200,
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
  CURLOPT_URL => "https://api.finimpulse.com/v1/us-stocks/quotes",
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
        "MSFT",
        "NVDA"
      ],
      "start" => "2026-12-14T17:00:00Z",
      "end" => "2026-12-14T17:05:00Z",
      "limit" => 200,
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

url = "https://api.finimpulse.com/v1/us-stocks/quotes"
headers = {
    "Content-Type": "application/json",
    "Authorization": "Bearer <API_TOKEN>"
}
data = {
    "symbols": [
        "AAPL",
        "MSFT",
        "NVDA"
    ],
    "start": "2026-12-14T17:00:00Z",
    "end": "2026-12-14T17:05:00Z",
    "limit": 200,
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
        "MSFT",
        "NVDA"
    ],
    "start": "2026-12-14T17:00:00Z",
    "end": "2026-12-14T17:05:00Z",
    "limit": 200,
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

const req = https.request('https://api.finimpulse.com/v1/us-stocks/quotes', options, (res) => {
  let body = '';
  res.on('data', chunk => body += chunk);
  res.on('end', () => console.log(JSON.stringify(JSON.parse(body), null, 2)));
});

req.on('error', (e) => console.error(e));
req.write(data);
req.end();
```


## Response

The response contains pagination fields and a list of quotes.

### Pagination Fields


- **items_count**   
     `integer` — Number of records returned.
- **replay_completed**   
     `boolean` — Indicates whether all matching records have been returned. May return *false* on the last page when `end` is specified. To check whether more records are available, use `search_after_token`.
- **search_after_token**   
     `string` — Token for pagination. Pass it as the `search_after_token` request parameter to fetch the next page. Returns *null* if there are no more pages.
- **items**   
     `array` — Array of quotes.


### Quote Fields


- **symbol**   
     `string` — Asset identifier (ticker symbol).
- **timestamp**   
     `string` — Time of the quote update (ISO 8601).
- **bid_price**   
     `number` — Highest price at which buyers are willing to buy.
- **bid_size**   
     `integer` — Number of shares available at the bid price.
- **ask_price**   
     `number` — Lowest price at which sellers are willing to sell.
- **ask_size**   
     `integer` — Number of shares available at the ask price.


### Example Response


```json
{
    "result": {
        "items_count": 200,
        "replay_completed": false,
        "search_after_token": "313739373236373630303630313333303035362e31",
        "items": [
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.002799427Z",
                "bid_price": 126.04,
                "bid_size": 100,
                "ask_price": 126.06,
                "ask_size": 252
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.018980515Z",
                "bid_price": 126.04,
                "bid_size": 100,
                "ask_price": 126.05,
                "ask_size": 100
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.021409766Z",
                "bid_price": 126.04,
                "bid_size": 100,
                "ask_price": 126.06,
                "ask_size": 252
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.026060604Z",
                "bid_price": 126.04,
                "bid_size": 100,
                "ask_price": 126.05,
                "ask_size": 100
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T17:00:00.028227712Z",
                "bid_price": 334.16,
                "bid_size": 200,
                "ask_price": 334.33,
                "ask_size": 40
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.032755871Z",
                "bid_price": 126.04,
                "bid_size": 100,
                "ask_price": 126.05,
                "ask_size": 128
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T17:00:00.047158200Z",
                "bid_price": 334.12,
                "bid_size": 40,
                "ask_price": 334.33,
                "ask_size": 40
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.049167495Z",
                "bid_price": 126.04,
                "bid_size": 100,
                "ask_price": 126.05,
                "ask_size": 100
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.053516612Z",
                "bid_price": 126.03,
                "bid_size": 400,
                "ask_price": 126.05,
                "ask_size": 100
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.054402143Z",
                "bid_price": 126.03,
                "bid_size": 300,
                "ask_price": 126.05,
                "ask_size": 100
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.054629086Z",
                "bid_price": 126.03,
                "bid_size": 100,
                "ask_price": 126.05,
                "ask_size": 100
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.054849039Z",
                "bid_price": 126.03,
                "bid_size": 100,
                "ask_price": 126.05,
                "ask_size": 128
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.055839210Z",
                "bid_price": 126.03,
                "bid_size": 200,
                "ask_price": 126.05,
                "ask_size": 128
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.056308753Z",
                "bid_price": 126.03,
                "bid_size": 200,
                "ask_price": 126.04,
                "ask_size": 100
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.058999488Z",
                "bid_price": 126.03,
                "bid_size": 200,
                "ask_price": 126.05,
                "ask_size": 228
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.059083814Z",
                "bid_price": 126.03,
                "bid_size": 200,
                "ask_price": 126.05,
                "ask_size": 128
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.064627229Z",
                "bid_price": 126.03,
                "bid_size": 300,
                "ask_price": 126.05,
                "ask_size": 128
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.065062810Z",
                "bid_price": 126.03,
                "bid_size": 200,
                "ask_price": 126.05,
                "ask_size": 128
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.072135327Z",
                "bid_price": 126.03,
                "bid_size": 200,
                "ask_price": 126.04,
                "ask_size": 100
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.076873133Z",
                "bid_price": 126.03,
                "bid_size": 200,
                "ask_price": 126.05,
                "ask_size": 128
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.086426262Z",
                "bid_price": 126.03,
                "bid_size": 100,
                "ask_price": 126.05,
                "ask_size": 128
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.086787777Z",
                "bid_price": 126.03,
                "bid_size": 100,
                "ask_price": 126.04,
                "ask_size": 100
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.087744514Z",
                "bid_price": 126.03,
                "bid_size": 100,
                "ask_price": 126.05,
                "ask_size": 128
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.096426325Z",
                "bid_price": 126.03,
                "bid_size": 200,
                "ask_price": 126.05,
                "ask_size": 128
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T17:00:00.099413235Z",
                "bid_price": 334.16,
                "bid_size": 120,
                "ask_price": 334.33,
                "ask_size": 40
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.101299608Z",
                "bid_price": 126.03,
                "bid_size": 300,
                "ask_price": 126.05,
                "ask_size": 128
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.129502256Z",
                "bid_price": 126.03,
                "bid_size": 300,
                "ask_price": 126.05,
                "ask_size": 100
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T17:00:00.140243734Z",
                "bid_price": 334.12,
                "bid_size": 40,
                "ask_price": 334.33,
                "ask_size": 40
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.140340273Z",
                "bid_price": 126.03,
                "bid_size": 200,
                "ask_price": 126.05,
                "ask_size": 100
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T17:00:00.140608377Z",
                "bid_price": 334.14,
                "bid_size": 160,
                "ask_price": 334.33,
                "ask_size": 40
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.140874846Z",
                "bid_price": 126.03,
                "bid_size": 200,
                "ask_price": 126.05,
                "ask_size": 134
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.149284990Z",
                "bid_price": 126.03,
                "bid_size": 100,
                "ask_price": 126.05,
                "ask_size": 134
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.159284423Z",
                "bid_price": 126.03,
                "bid_size": 200,
                "ask_price": 126.05,
                "ask_size": 134
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.163683136Z",
                "bid_price": 126.03,
                "bid_size": 300,
                "ask_price": 126.05,
                "ask_size": 134
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-12-14T17:00:00.165975896Z",
                "bid_price": 436.04,
                "bid_size": 45,
                "ask_price": 436.17,
                "ask_size": 8
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-12-14T17:00:00.166007063Z",
                "bid_price": 436.04,
                "bid_size": 45,
                "ask_price": 436.48,
                "ask_size": 2
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.166132899Z",
                "bid_price": 126.03,
                "bid_size": 300,
                "ask_price": 126.05,
                "ask_size": 100
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.188156088Z",
                "bid_price": 126.03,
                "bid_size": 100,
                "ask_price": 126.05,
                "ask_size": 100
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.188617265Z",
                "bid_price": 126.03,
                "bid_size": 100,
                "ask_price": 126.05,
                "ask_size": 134
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.193177729Z",
                "bid_price": 126.03,
                "bid_size": 200,
                "ask_price": 126.05,
                "ask_size": 134
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.197334107Z",
                "bid_price": 126.03,
                "bid_size": 100,
                "ask_price": 126.05,
                "ask_size": 134
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.203127013Z",
                "bid_price": 126.03,
                "bid_size": 200,
                "ask_price": 126.05,
                "ask_size": 134
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.207996221Z",
                "bid_price": 126.03,
                "bid_size": 300,
                "ask_price": 126.05,
                "ask_size": 134
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.208355162Z",
                "bid_price": 126.03,
                "bid_size": 300,
                "ask_price": 126.05,
                "ask_size": 100
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.232315974Z",
                "bid_price": 126.04,
                "bid_size": 120,
                "ask_price": 126.05,
                "ask_size": 100
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.232428085Z",
                "bid_price": 126.03,
                "bid_size": 420,
                "ask_price": 126.05,
                "ask_size": 100
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.232686667Z",
                "bid_price": 126.03,
                "bid_size": 300,
                "ask_price": 126.05,
                "ask_size": 100
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.232768398Z",
                "bid_price": 126.03,
                "bid_size": 334,
                "ask_price": 126.05,
                "ask_size": 100
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.232802541Z",
                "bid_price": 126.04,
                "bid_size": 100,
                "ask_price": 126.05,
                "ask_size": 100
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.232855445Z",
                "bid_price": 126.04,
                "bid_size": 100,
                "ask_price": 126.06,
                "ask_size": 252
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.240557022Z",
                "bid_price": 126.03,
                "bid_size": 434,
                "ask_price": 126.06,
                "ask_size": 252
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.240776860Z",
                "bid_price": 126.03,
                "bid_size": 434,
                "ask_price": 126.05,
                "ask_size": 100
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.240880185Z",
                "bid_price": 126.03,
                "bid_size": 334,
                "ask_price": 126.05,
                "ask_size": 100
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.241356320Z",
                "bid_price": 126.03,
                "bid_size": 334,
                "ask_price": 126.06,
                "ask_size": 252
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.257273765Z",
                "bid_price": 126.04,
                "bid_size": 10,
                "ask_price": 126.06,
                "ask_size": 252
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.257395699Z",
                "bid_price": 126.04,
                "bid_size": 110,
                "ask_price": 126.06,
                "ask_size": 252
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.257981933Z",
                "bid_price": 126.05,
                "bid_size": 100,
                "ask_price": 126.06,
                "ask_size": 252
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.258009001Z",
                "bid_price": 126.04,
                "bid_size": 210,
                "ask_price": 126.06,
                "ask_size": 252
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.258042746Z",
                "bid_price": 126.04,
                "bid_size": 210,
                "ask_price": 126.06,
                "ask_size": 222
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.258349643Z",
                "bid_price": 126.04,
                "bid_size": 240,
                "ask_price": 126.06,
                "ask_size": 222
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.258385919Z",
                "bid_price": 126.05,
                "bid_size": 100,
                "ask_price": 126.06,
                "ask_size": 222
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.261958241Z",
                "bid_price": 126.04,
                "bid_size": 240,
                "ask_price": 126.06,
                "ask_size": 222
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.262317838Z",
                "bid_price": 126.04,
                "bid_size": 140,
                "ask_price": 126.06,
                "ask_size": 222
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.262830859Z",
                "bid_price": 126.04,
                "bid_size": 130,
                "ask_price": 126.06,
                "ask_size": 222
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T17:00:00.270419015Z",
                "bid_price": 334.12,
                "bid_size": 40,
                "ask_price": 334.33,
                "ask_size": 40
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.284485349Z",
                "bid_price": 126.05,
                "bid_size": 793,
                "ask_price": 126.06,
                "ask_size": 222
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.284458407Z",
                "bid_price": 126.05,
                "bid_size": 793,
                "ask_price": 126.07,
                "ask_size": 610
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.284693936Z",
                "bid_price": 126.04,
                "bid_size": 130,
                "ask_price": 126.07,
                "ask_size": 610
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.284785787Z",
                "bid_price": 126.04,
                "bid_size": 130,
                "ask_price": 126.07,
                "ask_size": 510
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.284835718Z",
                "bid_price": 126.05,
                "bid_size": 100,
                "ask_price": 126.07,
                "ask_size": 510
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.284859900Z",
                "bid_price": 126.05,
                "bid_size": 216,
                "ask_price": 126.07,
                "ask_size": 510
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.284860324Z",
                "bid_price": 126.05,
                "bid_size": 216,
                "ask_price": 126.07,
                "ask_size": 480
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.284983141Z",
                "bid_price": 126.05,
                "bid_size": 216,
                "ask_price": 126.07,
                "ask_size": 358
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.285035706Z",
                "bid_price": 126.05,
                "bid_size": 216,
                "ask_price": 126.07,
                "ask_size": 258
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.285854212Z",
                "bid_price": 126.05,
                "bid_size": 216,
                "ask_price": 126.07,
                "ask_size": 258
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.285854212Z",
                "bid_price": 126.05,
                "bid_size": 216,
                "ask_price": 126.07,
                "ask_size": 258
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.285854212Z",
                "bid_price": 126.05,
                "bid_size": 216,
                "ask_price": 126.07,
                "ask_size": 238
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.293010406Z",
                "bid_price": 126.06,
                "bid_size": 100,
                "ask_price": 126.07,
                "ask_size": 238
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.298386288Z",
                "bid_price": 126.05,
                "bid_size": 216,
                "ask_price": 126.07,
                "ask_size": 238
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.300276120Z",
                "bid_price": 126.05,
                "bid_size": 216,
                "ask_price": 126.07,
                "ask_size": 338
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.300509515Z",
                "bid_price": 126.05,
                "bid_size": 100,
                "ask_price": 126.07,
                "ask_size": 338
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.304054542Z",
                "bid_price": 126.05,
                "bid_size": 100,
                "ask_price": 126.07,
                "ask_size": 374
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.319448134Z",
                "bid_price": 126.05,
                "bid_size": 100,
                "ask_price": 126.07,
                "ask_size": 374
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.367218086Z",
                "bid_price": 126.05,
                "bid_size": 100,
                "ask_price": 126.06,
                "ask_size": 100
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.367239063Z",
                "bid_price": 126.04,
                "bid_size": 134,
                "ask_price": 126.06,
                "ask_size": 100
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.368041035Z",
                "bid_price": 126.04,
                "bid_size": 134,
                "ask_price": 126.06,
                "ask_size": 180
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.368510420Z",
                "bid_price": 126.04,
                "bid_size": 104,
                "ask_price": 126.06,
                "ask_size": 180
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T17:00:00.371329624Z",
                "bid_price": 334.14,
                "bid_size": 160,
                "ask_price": 334.33,
                "ask_size": 40
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T17:00:00.371380120Z",
                "bid_price": 334.12,
                "bid_size": 40,
                "ask_price": 334.33,
                "ask_size": 40
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T17:00:00.371617693Z",
                "bid_price": 334.13,
                "bid_size": 120,
                "ask_price": 334.33,
                "ask_size": 40
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.378392418Z",
                "bid_price": 126.04,
                "bid_size": 104,
                "ask_price": 126.07,
                "ask_size": 554
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.378842356Z",
                "bid_price": 126.05,
                "bid_size": 100,
                "ask_price": 126.07,
                "ask_size": 554
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.378874073Z",
                "bid_price": 126.05,
                "bid_size": 100,
                "ask_price": 126.07,
                "ask_size": 474
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.378917509Z",
                "bid_price": 126.05,
                "bid_size": 100,
                "ask_price": 126.06,
                "ask_size": 100
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.378989945Z",
                "bid_price": 126.05,
                "bid_size": 100,
                "ask_price": 126.07,
                "ask_size": 474
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.378994793Z",
                "bid_price": 126.05,
                "bid_size": 100,
                "ask_price": 126.07,
                "ask_size": 374
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.379741378Z",
                "bid_price": 126.05,
                "bid_size": 100,
                "ask_price": 126.07,
                "ask_size": 454
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.379750493Z",
                "bid_price": 126.04,
                "bid_size": 134,
                "ask_price": 126.07,
                "ask_size": 454
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.379762109Z",
                "bid_price": 126.04,
                "bid_size": 134,
                "ask_price": 126.07,
                "ask_size": 374
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.381468027Z",
                "bid_price": 126.04,
                "bid_size": 134,
                "ask_price": 126.06,
                "ask_size": 100
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.381526803Z",
                "bid_price": 126.04,
                "bid_size": 104,
                "ask_price": 126.06,
                "ask_size": 100
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.381535155Z",
                "bid_price": 126.04,
                "bid_size": 104,
                "ask_price": 126.06,
                "ask_size": 136
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.403937886Z",
                "bid_price": 126.04,
                "bid_size": 104,
                "ask_price": 126.06,
                "ask_size": 100
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.403984740Z",
                "bid_price": 126.04,
                "bid_size": 134,
                "ask_price": 126.06,
                "ask_size": 100
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.404082347Z",
                "bid_price": 126.04,
                "bid_size": 134,
                "ask_price": 126.07,
                "ask_size": 474
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.404627456Z",
                "bid_price": 126.04,
                "bid_size": 134,
                "ask_price": 126.06,
                "ask_size": 100
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.404971910Z",
                "bid_price": 126.04,
                "bid_size": 134,
                "ask_price": 126.07,
                "ask_size": 474
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.404974994Z",
                "bid_price": 126.04,
                "bid_size": 134,
                "ask_price": 126.07,
                "ask_size": 374
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.405643299Z",
                "bid_price": 126.05,
                "bid_size": 100,
                "ask_price": 126.07,
                "ask_size": 374
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T17:00:00.424023706Z",
                "bid_price": 334.12,
                "bid_size": 40,
                "ask_price": 334.33,
                "ask_size": 40
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.434361329Z",
                "bid_price": 126.05,
                "bid_size": 100,
                "ask_price": 126.07,
                "ask_size": 338
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.435650780Z",
                "bid_price": 126.05,
                "bid_size": 134,
                "ask_price": 126.07,
                "ask_size": 338
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.436060014Z",
                "bid_price": 126.05,
                "bid_size": 134,
                "ask_price": 126.07,
                "ask_size": 238
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.438899052Z",
                "bid_price": 126.05,
                "bid_size": 134,
                "ask_price": 126.07,
                "ask_size": 338
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.439108997Z",
                "bid_price": 126.05,
                "bid_size": 100,
                "ask_price": 126.07,
                "ask_size": 338
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T17:00:00.481698539Z",
                "bid_price": 334.13,
                "bid_size": 160,
                "ask_price": 334.33,
                "ask_size": 40
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.485371399Z",
                "bid_price": 126.05,
                "bid_size": 100,
                "ask_price": 126.07,
                "ask_size": 374
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.486208317Z",
                "bid_price": 126.05,
                "bid_size": 100,
                "ask_price": 126.06,
                "ask_size": 100
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.486415291Z",
                "bid_price": 126.04,
                "bid_size": 134,
                "ask_price": 126.06,
                "ask_size": 100
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.490942557Z",
                "bid_price": 126.04,
                "bid_size": 134,
                "ask_price": 126.06,
                "ask_size": 180
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.497977421Z",
                "bid_price": 126.04,
                "bid_size": 104,
                "ask_price": 126.06,
                "ask_size": 180
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T17:00:00.498637155Z",
                "bid_price": 334.13,
                "bid_size": 160,
                "ask_price": 334.2,
                "ask_size": 120
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T17:00:00.499250924Z",
                "bid_price": 334.13,
                "bid_size": 160,
                "ask_price": 334.33,
                "ask_size": 40
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.499249183Z",
                "bid_price": 126.04,
                "bid_size": 104,
                "ask_price": 126.07,
                "ask_size": 554
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T17:00:00.499404671Z",
                "bid_price": 334.13,
                "bid_size": 160,
                "ask_price": 334.2,
                "ask_size": 40
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T17:00:00.499406197Z",
                "bid_price": 334.12,
                "bid_size": 40,
                "ask_price": 334.2,
                "ask_size": 40
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T17:00:00.499444685Z",
                "bid_price": 334.12,
                "bid_size": 40,
                "ask_price": 334.2,
                "ask_size": 200
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T17:00:00.499482464Z",
                "bid_price": 334.12,
                "bid_size": 240,
                "ask_price": 334.2,
                "ask_size": 200
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.499727327Z",
                "bid_price": 126.04,
                "bid_size": 104,
                "ask_price": 126.07,
                "ask_size": 474
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.499771414Z",
                "bid_price": 126.04,
                "bid_size": 104,
                "ask_price": 126.06,
                "ask_size": 100
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.500267768Z",
                "bid_price": 126.04,
                "bid_size": 134,
                "ask_price": 126.07,
                "ask_size": 474
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.500750463Z",
                "bid_price": 126.04,
                "bid_size": 134,
                "ask_price": 126.06,
                "ask_size": 100
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.501236134Z",
                "bid_price": 126.05,
                "bid_size": 100,
                "ask_price": 126.06,
                "ask_size": 100
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.502005128Z",
                "bid_price": 126.05,
                "bid_size": 100,
                "ask_price": 126.07,
                "ask_size": 474
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.502337492Z",
                "bid_price": 126.04,
                "bid_size": 134,
                "ask_price": 126.07,
                "ask_size": 474
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.502503191Z",
                "bid_price": 126.04,
                "bid_size": 134,
                "ask_price": 126.06,
                "ask_size": 100
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.507387139Z",
                "bid_price": 126.04,
                "bid_size": 134,
                "ask_price": 126.06,
                "ask_size": 180
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.510825722Z",
                "bid_price": 126.04,
                "bid_size": 134,
                "ask_price": 126.07,
                "ask_size": 554
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.511301206Z",
                "bid_price": 126.04,
                "bid_size": 134,
                "ask_price": 126.07,
                "ask_size": 474
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.511337996Z",
                "bid_price": 126.04,
                "bid_size": 134,
                "ask_price": 126.06,
                "ask_size": 100
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.512023905Z",
                "bid_price": 126.04,
                "bid_size": 134,
                "ask_price": 126.06,
                "ask_size": 180
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T17:00:00.513419006Z",
                "bid_price": 334.12,
                "bid_size": 240,
                "ask_price": 334.2,
                "ask_size": 160
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T17:00:00.524802448Z",
                "bid_price": 334.12,
                "bid_size": 240,
                "ask_price": 334.19,
                "ask_size": 160
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.524963096Z",
                "bid_price": 126.04,
                "bid_size": 104,
                "ask_price": 126.06,
                "ask_size": 180
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T17:00:00.525281889Z",
                "bid_price": 334.12,
                "bid_size": 240,
                "ask_price": 334.19,
                "ask_size": 200
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.536487379Z",
                "bid_price": 126.04,
                "bid_size": 104,
                "ask_price": 126.07,
                "ask_size": 554
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T17:00:00.536696313Z",
                "bid_price": 334.12,
                "bid_size": 240,
                "ask_price": 334.19,
                "ask_size": 40
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.536973017Z",
                "bid_price": 126.04,
                "bid_size": 104,
                "ask_price": 126.07,
                "ask_size": 474
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.537015640Z",
                "bid_price": 126.04,
                "bid_size": 104,
                "ask_price": 126.06,
                "ask_size": 100
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.537286253Z",
                "bid_price": 126.04,
                "bid_size": 104,
                "ask_price": 126.07,
                "ask_size": 474
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.537288061Z",
                "bid_price": 126.04,
                "bid_size": 104,
                "ask_price": 126.07,
                "ask_size": 374
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.537412241Z",
                "bid_price": 126.04,
                "bid_size": 134,
                "ask_price": 126.07,
                "ask_size": 374
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.538306288Z",
                "bid_price": 126.04,
                "bid_size": 134,
                "ask_price": 126.06,
                "ask_size": 100
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.538642971Z",
                "bid_price": 126.04,
                "bid_size": 134,
                "ask_price": 126.06,
                "ask_size": 136
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.538665858Z",
                "bid_price": 126.04,
                "bid_size": 104,
                "ask_price": 126.06,
                "ask_size": 136
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.539410660Z",
                "bid_price": 126.04,
                "bid_size": 104,
                "ask_price": 126.06,
                "ask_size": 236
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.539459268Z",
                "bid_price": 126.04,
                "bid_size": 104,
                "ask_price": 126.05,
                "ask_size": 100
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.539480083Z",
                "bid_price": 126.04,
                "bid_size": 104,
                "ask_price": 126.05,
                "ask_size": 226
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.539598725Z",
                "bid_price": 126.04,
                "bid_size": 104,
                "ask_price": 126.06,
                "ask_size": 362
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T17:00:00.539657584Z",
                "bid_price": 334.12,
                "bid_size": 240,
                "ask_price": 334.19,
                "ask_size": 160
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T17:00:00.539723598Z",
                "bid_price": 334.12,
                "bid_size": 40,
                "ask_price": 334.19,
                "ask_size": 160
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.539998529Z",
                "bid_price": 126.04,
                "bid_size": 100,
                "ask_price": 126.06,
                "ask_size": 362
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-12-14T17:00:00.539987346Z",
                "bid_price": 436.04,
                "bid_size": 45,
                "ask_price": 436.48,
                "ask_size": 2
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-12-14T17:00:00.539987346Z",
                "bid_price": 436.04,
                "bid_size": 40,
                "ask_price": 436.48,
                "ask_size": 2
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.540173248Z",
                "bid_price": 126.04,
                "bid_size": 100,
                "ask_price": 126.06,
                "ask_size": 442
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.540250185Z",
                "bid_price": 126.03,
                "bid_size": 400,
                "ask_price": 126.06,
                "ask_size": 442
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.540453851Z",
                "bid_price": 126.03,
                "bid_size": 400,
                "ask_price": 126.06,
                "ask_size": 362
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.540659812Z",
                "bid_price": 126.03,
                "bid_size": 400,
                "ask_price": 126.06,
                "ask_size": 236
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.540931051Z",
                "bid_price": 126.03,
                "bid_size": 400,
                "ask_price": 126.05,
                "ask_size": 100
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.541308888Z",
                "bid_price": 126.03,
                "bid_size": 300,
                "ask_price": 126.05,
                "ask_size": 100
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T17:00:00.541378571Z",
                "bid_price": 334.12,
                "bid_size": 40,
                "ask_price": 334.19,
                "ask_size": 40
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.542694784Z",
                "bid_price": 126.03,
                "bid_size": 300,
                "ask_price": 126.05,
                "ask_size": 134
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T17:00:00.543539474Z",
                "bid_price": 334.12,
                "bid_size": 160,
                "ask_price": 334.19,
                "ask_size": 40
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.545008190Z",
                "bid_price": 126.03,
                "bid_size": 300,
                "ask_price": 126.05,
                "ask_size": 214
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T17:00:00.545209966Z",
                "bid_price": 334.12,
                "bid_size": 40,
                "ask_price": 334.19,
                "ask_size": 40
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T17:00:00.545288138Z",
                "bid_price": 334.12,
                "bid_size": 40,
                "ask_price": 334.19,
                "ask_size": 200
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.546186572Z",
                "bid_price": 126.03,
                "bid_size": 300,
                "ask_price": 126.05,
                "ask_size": 180
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T17:00:00.548683507Z",
                "bid_price": 334.12,
                "bid_size": 200,
                "ask_price": 334.19,
                "ask_size": 200
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-12-14T17:00:00.556728861Z",
                "bid_price": 436.04,
                "bid_size": 40,
                "ask_price": 436.13,
                "ask_size": 8
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.557518709Z",
                "bid_price": 126.04,
                "bid_size": 100,
                "ask_price": 126.05,
                "ask_size": 180
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.558342248Z",
                "bid_price": 126.03,
                "bid_size": 200,
                "ask_price": 126.05,
                "ask_size": 180
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.558927504Z",
                "bid_price": 126.04,
                "bid_size": 100,
                "ask_price": 126.05,
                "ask_size": 180
            },
            {
                "symbol": "MSFT",
                "timestamp": "2026-12-14T17:00:00.560735055Z",
                "bid_price": 436.04,
                "bid_size": 40,
                "ask_price": 436.48,
                "ask_size": 2
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.560892699Z",
                "bid_price": 126.03,
                "bid_size": 300,
                "ask_price": 126.05,
                "ask_size": 180
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.561207207Z",
                "bid_price": 126.03,
                "bid_size": 300,
                "ask_price": 126.05,
                "ask_size": 214
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.561446478Z",
                "bid_price": 126.04,
                "bid_size": 100,
                "ask_price": 126.05,
                "ask_size": 214
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.562014107Z",
                "bid_price": 126.04,
                "bid_size": 100,
                "ask_price": 126.05,
                "ask_size": 314
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.571254395Z",
                "bid_price": 126.04,
                "bid_size": 100,
                "ask_price": 126.05,
                "ask_size": 214
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.572031718Z",
                "bid_price": 126.03,
                "bid_size": 200,
                "ask_price": 126.05,
                "ask_size": 214
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.580800772Z",
                "bid_price": 126.03,
                "bid_size": 200,
                "ask_price": 126.05,
                "ask_size": 180
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.582737982Z",
                "bid_price": 126.03,
                "bid_size": 200,
                "ask_price": 126.05,
                "ask_size": 100
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.588330583Z",
                "bid_price": 126.03,
                "bid_size": 200,
                "ask_price": 126.06,
                "ask_size": 236
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.588877561Z",
                "bid_price": 126.03,
                "bid_size": 200,
                "ask_price": 126.05,
                "ask_size": 100
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.588883203Z",
                "bid_price": 126.03,
                "bid_size": 200,
                "ask_price": 126.06,
                "ask_size": 336
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.589337479Z",
                "bid_price": 126.03,
                "bid_size": 200,
                "ask_price": 126.06,
                "ask_size": 236
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.589343806Z",
                "bid_price": 126.03,
                "bid_size": 200,
                "ask_price": 126.06,
                "ask_size": 270
            },
            {
                "symbol": "NVDA",
                "timestamp": "2026-12-14T17:00:00.589400369Z",
                "bid_price": 126.03,
                "bid_size": 200,
                "ask_price": 126.05,
                "ask_size": 134
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T17:00:00.593201946Z",
                "bid_price": 334.12,
                "bid_size": 200,
                "ask_price": 334.19,
                "ask_size": 200
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T17:00:00.593530024Z",
                "bid_price": 334.12,
                "bid_size": 40,
                "ask_price": 334.19,
                "ask_size": 200
            },
            {
                "symbol": "AAPL",
                "timestamp": "2026-12-14T17:00:00.601330056Z",
                "bid_price": 334.12,
                "bid_size": 40,
                "ask_price": 334.19,
                "ask_size": 320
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

---
title: SEC CIK Search API
created: 2026-12-09
updated: 2026-12-16
endpoint: POST v1/sec-filings/cik
auth: Bearer Token
---

# SEC CIK Search API

Returns SEC Central Index Key (CIK) records that match a ticker, a company or filer name, or a CIK, with the filer's official name and associated tickers.

**COMING SOON: THIS ENDPOINT IS IN DEVELOPMENT AND WILL BE AVAILABLE ON DECEMBER 18, 2026.**

This endpoint provides a directory of SEC filers identified by CIK. Each record contains the CIK, the filer's official name, its associated tickers, and a link to its filing list on SEC EDGAR. The directory includes companies, institutional investment managers, funds, and other SEC filers.

Use the returned CIK to request filings from other SEC EDGAR endpoints.

Access this endpoint directly via the REST API using an API key, or through the [MCP server](https://finimpulse.com/mcp-server/?utm_source=chatgpt.com) in Claude, ChatGPT, Cursor, and other compatible AI applications. Paid [plans](https://finimpulse.com/api/pricing/) start at $20/month with annual billing.

Data source: SEC EDGAR, ingested directly.

## Other SEC EDGAR APIs

To request filings with the returned CIK, see these related endpoints:

- [**[**SEC Filings &amp; Events API**](https://developers.finimpulse.com/v1/events/)**](https://developers.finimpulse.com/v1/events/) — Find a filer's SEC filings by CIK and retrieve the **accession_number** required by other SEC EDGAR endpoints.
- **[](https://developers.finimpulse.com/v1/sec-filings/institutional-holdings/)[**Institutional Holdings API - Form 13F**](https://developers.finimpulse.com/v1/sec-filings/institutional-holdings/)** — Retrieve the portfolio positions reported by an institutional investment manager in Form 13F.

## Coverage

FilersCompanies, institutional investment managers, funds, and other SEC filersCIKs7,000+Coverage figures are approximate and may change over time.

## Data Freshness

CIK data is updated once a day.

## Data Availability &amp; Limitations

- Results are ordered by relevance. An exact match on a CIK or ticker is returned first, followed by partial matches on the name.
- Name search is case-insensitive and matches any part of the name. For example, "Apple" also returns "Pineapple, Inc."
- If **search_text** is not provided, the endpoint returns all CIK records.
- If no records match the request, **items** returns an empty array.

## When to Use This Endpoint

- Find a company's CIK by ticker or name before requesting its SEC filings.
- Look up the official name and tickers of a filer by its CIK.
- Build a search field with suggestions for SEC filers.
- Load the full CIK directory to map tickers and names to CIKs in your application.

## Request Parameters

**POST** `v1/sec-filings/cik` 

- **search_text**   
     `string` *(optional)* — Free-text query (e.g., "AAPL", "Apple", "0000320193", "320193", partial name). If not provided, all CIK records are returned.
- **limit**   
     `integer` *(optional)* — Maximum number of records returned. 
    - Default: 20
    - Maximum: 1000
- **offset**   
     `integer` *(optional)* — Pagination offset (0-based).
- **tag**   
     `string` *(optional)* — User-defined identifier for the task (max 255 characters). It is returned in the response data object, allowing you to match results with the corresponding request. It does not affect API processing or filtering logic.


### Example Request


```bash
curl --location "https://api.finimpulse.com/v1/sec-filings/cik" \
  --header "Content-Type: application/json" \
  --header "Authorization: Bearer <API_TOKEN>" \
  -d '{
      "search_text": "Apple",
      "limit": 5,
      "offset": 0,
      "tag": "just tag"
  }'
```


```clike
using System.Net.Http;
using System.Net.Http.Headers;
using System.Text;

var client = new HttpClient();
var url = "https://api.finimpulse.com/v1/sec-filings/cik";

client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", "<API_TOKEN>");
client.DefaultRequestHeaders.Accept.Add(new MediaTypeWithQualityHeaderValue("application/json"));

var json = @"{
    ""search_text"": ""Apple"",
    ""limit"": 5,
    ""offset"": 0,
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
  CURLOPT_URL => "https://api.finimpulse.com/v1/sec-filings/cik",
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_CUSTOMREQUEST => "POST",
  CURLOPT_HTTPHEADER => [
    "Content-Type: application/json",
    "Authorization: Bearer <API_TOKEN>"
  ],
  CURLOPT_POSTFIELDS => json_encode(
[
      "search_text" => "Apple",
      "limit" => 5,
      "offset" => 0,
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

url = "https://api.finimpulse.com/v1/sec-filings/cik"
headers = {
    "Content-Type": "application/json",
    "Authorization": "Bearer <API_TOKEN>"
}
data = {
    "search_text": "Apple",
    "limit": 5,
    "offset": 0,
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
    "search_text": "Apple",
    "limit": 5,
    "offset": 0,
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

const req = https.request('https://api.finimpulse.com/v1/sec-filings/cik', options, (res) => {
  let body = '';
  res.on('data', chunk => body += chunk);
  res.on('end', () => console.log(JSON.stringify(JSON.parse(body), null, 2)));
});

req.on('error', (e) => console.error(e));
req.write(data);
req.end();
```


## Response

The response contains pagination fields and a list of CIK records.

### Pagination Fields


- **total_count**   
     `integer` — Total number of matching records.
- **items_count**   
     `integer` — Number of records returned.
- **items**   
     `array` — Array of CIK records.


### Record Fields


- **cik**   
     `string` — Central Index Key (CIK) of the filer.
- **name**   
     `string` — Official name of the filer, as registered with the SEC.
- **symbols**   
     `array` — Primary ticker of the filer.
- **sec_filings_url**   
     `string` — Link to the filer's page in the SEC EDGAR archive.


### Example Response


```json
{
    "result": {
        "total_count": 6,
        "items_count": 5,
        "items": [
            {
                "cik": "0000320193",
                "name": "Apple Inc.",
                "symbols": [
                    "AAPL"
                ],
                "sec_filings_url": "https://www.sec.gov/edgar/browse/?CIK=320193"
            },
            {
                "cik": "0001418121",
                "name": "Apple Hospitality REIT, Inc.",
                "symbols": [
                    "APLE"
                ],
                "sec_filings_url": "https://www.sec.gov/edgar/browse/?CIK=1418121"
            },
            {
                "cik": "0001938109",
                "name": "Pineapple Financial Inc.",
                "symbols": [
                    "PTIV"
                ],
                "sec_filings_url": "https://www.sec.gov/edgar/browse/?CIK=1938109"
            },
            {
                "cik": "0001654672",
                "name": "Pineapple, Inc.",
                "symbols": [
                    "PNPL"
                ],
                "sec_filings_url": "https://www.sec.gov/edgar/browse/?CIK=1654672"
            },
            {
                "cik": "0001710495",
                "name": "Pineapple Express Cannabis Company",
                "symbols": [
                    "PNXP"
                ],
                "sec_filings_url": "https://www.sec.gov/edgar/browse/?CIK=1710495"
            }
        ]
    }
}
```


## Pagination &amp; Limits

You can control how many records a response returns and page through large result sets using the **limit** and **offset** parameters.

- Use **limit** to set the number of records per request, from 1 to 1000. If **limit** is not specified, up to 20 records are returned.
- Use **offset** to skip records (0-based). For example, **limit**: 100 and **offset**: 100 return records 101–200.
- To retrieve all matching records, increase **offset** by the **limit** value until **offset** + **items_count** reaches **total_count**.

## Related APIs

- [Asset Search API for Stocks, ETFs, Mutual Funds &amp; Indices](https://developers.finimpulse.com/v1/search/)
- [Lightweight Asset Search API for Stocks, ETFs, Mutual Funds &amp; Indices](https://developers.finimpulse.com/v1/search-lite/)
- [Profiles API for Companies, ETFs &amp; Mutual Funds](https://developers.finimpulse.com/v1/profile/)

## Related Resources

- [API Sandbox](https://developers.finimpulse.com/sandbox/)
- [MCP Server](https://developers.finimpulse.com/model-context-protocol/)
- [Glossary](https://finimpulse.com/glossary/)
- [API Pricing](https://finimpulse.com/api/pricing/)

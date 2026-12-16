---
title: SEC Filings &amp; Events API for Stocks, ETFs &amp; Mutual Funds
created: 2026-08-04
updated: 2026-12-15
endpoint: POST v1/sec-filings/events
auth: Bearer Token
---

# SEC Filings &amp; Events API for Stocks, ETFs &amp; Mutual Funds

Returns filing events for an asset, including filing dates, form types, document metadata, and source URLs. 

**Available via:** [REST API](https://developers.finimpulse.com/) · [MCP](https://developers.finimpulse.com/model-context-protocol/)

This endpoint provides SEC filing event data for stocks, ETFs, and mutual funds. The response contains pagination fields and a list of filing event records, including accession numbers, form types, and document metadata for each filing.

Access this endpoint directly via the REST API using an API key, or through the [MCP server](https://finimpulse.com/mcp-server/?utm_source=chatgpt.com) in Claude, ChatGPT, Cursor, and other compatible AI applications. Paid [plans](https://finimpulse.com/api/pricing/) start at $20/month with annual billing.

Data source: SEC EDGAR, ingested directly.

## Other SEC EDGAR APIs

To find a filer's CIK and retrieve the contents of individual filings, see these related endpoints:

- **[SEC CIK Search API](https://developers.finimpulse.com/v1/sec-filings/cik/)** — Find the CIK of a company or another SEC filer by ticker or name.
- [**[**Insider Transactions API - Form 4**](https://developers.finimpulse.com/v1/sec-filings/insider-transactions/)**](https://developers.finimpulse.com/v1/sec-filings/insider-transactions/) — Retrieve transaction and holding records from Form 4 and Form 4/A filings.
- [**Revenue Segments API - Forms 10-K &amp; 10-Q**](https://developers.finimpulse.com/v1/sec-filings/revenue-segments/) — Retrieve revenue and operating income by product, segment, and region from 10-K and 10-Q filings.
- **[](https://developers.finimpulse.com/v1/sec-filings/current-reports/)[**Current Reports API - Form 8-K**](https://developers.finimpulse.com/v1/sec-filings/current-reports/)** — Retrieve the item text and exhibit list of Form 8-K and Form 8-K/A filings.
- [**Institutional Holdings API - Form 13F**](https://developers.finimpulse.com/v1/sec-filings/institutional-holdings/) — Retrieve the portfolio positions reported in Form 13F-HR and Form 13F-HR/A filings.
- **[](https://developers.finimpulse.com/v1/sec-filings/beneficial-ownership/)[**Beneficial Ownership API - Schedules 13D &amp; 13G**](https://developers.finimpulse.com/v1/sec-filings/beneficial-ownership/)** — Retrieve ownership records of holders of more than 5% of a company's shares.

## Endpoint Workflow

This endpoint is the starting point for requesting the contents of individual SEC filings. Other SEC EDGAR endpoints require an **accession_number**, which is returned only by this endpoint.

1. If you don't know the company's or filer's CIK, find it with the [SEC CIK Search API](https://developers.finimpulse.com/v1/sec-filings/cik/).
2. Send a request to this endpoint with a **symbol** or **cik** and filter the results by the **form** field to select the filing type you need.
3. Pass the **accession_number** of the filing, together with the **symbol** or **cik**, to the endpoint for that filing type.

## Coverage

Asset TypesStocks, ETFs, mutual fundsAssets8,000+ (download the [list of covered symbols](https://developers.finimpulse.com/wp-content/uploads/2026/08/tickers_with_events.csv))Filings4.5 million+Filing Types487 SEC form types, including 10-K, 10-Q, 8-K, Form 4, 13F-HR, and Schedule 13D/13G (download the [list of form types with filing counts](https://developers.finimpulse.com/wp-content/uploads/2026/12/sec_forms.txt))Geographic CoverageCompanies from 60+ countriesHistorical Depth1994 to presentCoverage figures are approximate and may change over time.

## Data Freshness

Filing event data is updated daily with a one-day delay.

## When to Use This Endpoint 

- Feed a company's filing history section on an asset profile page.
- Monitor for new material event filings (e.g., 8-K) to trigger alerts.
- Track filing frequency or form-type patterns as an input to a company monitoring model.
- Cross-check reported financial statement dates against corresponding filing dates for data validation.
- Build a compliance calendar showing recent regulatory filings for a portfolio of companies.
- Archive or index source filing documents for a document search or research tool.

## Request Parameters

**POST** `v1/sec-filings/events` 

- **symbol**   
     `string` *(optional)* — Asset identifier (ticker symbol).
- **cik**   
     `string` *(optional)* — Central Index Key (CIK). Up to 10 digits; shorter values are padded with leading zeros.
- **start_filing_date**   
     `string` *(optional)* — Start of the filing date range filter (YYYY-MM-DD). Minimum supported date is 1990-01-01.
- **end_filing_date**   
     `string` *(optional)* — End of the filing date range filter (YYYY-MM-DD). Minimum supported date is 1990-01-01.
- **filters**   
     `array` *(optional)* — Optional filter expressions. Supported on all fields except `file_url`. Each filter condition is defined as `[field, operator, value]`. Conditions can be combined using the logical operators `and`, `or`, and `not`. **Supported operators:** *Any field type (numbers, strings, booleans, dates):*
    - `=` - equals
    - `<>` - not equal
     
     *Numbers and dates:*
    - `>` - greater than
    - `>=` - greater than or equal
    - `<` - less than
    - `<=` - less than or equal
     
     *List of values:*
    - `in` - matches any value in the list (e.g., \["field", "in", \["value_1", "value_2"\]\])
     
     *Strings:*
    - `like` - pattern match (requires % as a wildcard)
    - `not_like` - pattern does not match (requires % as a wildcard)
    - `contains` - value exists in string
    - `not_contains` - value does not exist in string
    - `startswith` - string starts with value
    - `endswith` - string ends with value
     
     *`%` usage examples:*
    - `%abc%` - matches any string containing “abc”
    - `abc%` - matches any string starting with “abc”
    - `%abc` - matches any string ending with “abc”
     
     String operators are case-sensitive. Dates are compared as text, so pass date values in the same format as the field returns them. Fields that contain arrays cannot be filtered.
- **sort_by**   
     `array` *(optional)* — Optional sorting configuration for result items. By default, records are sorted by `filing_date` in descending order. Each sorting setup is defined as an object {selector, desc}: 
    - `selector` - Field used for sorting (e.g., cik).
    - `desc` - Sorting direction (*true* for descending, *false* for ascending).
     
     Multiple sorting setups can be combined in the array.
- **limit**   
     `integer` *(optional)* — Maximum number of matched items returned (user-defined). 
    - Default: 100
    - Maximum: 1000
- **offset**   
     `integer` *(optional)* — Pagination offset (0-based).
- **tag**   
     `string` *(optional)* — User-defined identifier for the task (max 255 characters). It is returned in the response data object, allowing you to match results with the corresponding request. It does not affect API processing or filtering logic.


### Example Request


```bash
curl --location "https://api.finimpulse.com/v1/sec-filings/events" \
  --header "Content-Type: application/json" \
  --header "Authorization: Bearer <API_TOKEN>" \
  -d '{
      "symbol": "MASK",
      "cik": "0001993097",
      "start_filing_date": "2026-01-17",
      "end_filing_date": "2026-07-17",
      "filters": [
          [
              "report_date",
              "<>",
              null
          ]
      ],
      "sort_by": [
          {
              "selector": "cik",
              "desc": true
          }
      ],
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
var url = "https://api.finimpulse.com/v1/sec-filings/events";

client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", "<API_TOKEN>");
client.DefaultRequestHeaders.Accept.Add(new MediaTypeWithQualityHeaderValue("application/json"));

var json = @"{
    ""symbol"": ""MASK"",
    ""cik"": ""0001993097"",
    ""start_filing_date"": ""2026-01-17"",
    ""end_filing_date"": ""2026-07-17"",
    ""filters"": [
        [
            ""report_date"",
            ""<>"",
            null
        ]
    ],
    ""sort_by"": [
        {
            ""selector"": ""cik"",
            ""desc"": true
        }
    ],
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
  CURLOPT_URL => "https://api.finimpulse.com/v1/sec-filings/events",
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_CUSTOMREQUEST => "POST",
  CURLOPT_HTTPHEADER => [
    "Content-Type: application/json",
    "Authorization: Bearer <API_TOKEN>"
  ],
  CURLOPT_POSTFIELDS => json_encode(
[
      "symbol" => "MASK",
      "cik" => "0001993097",
      "start_filing_date" => "2026-01-17",
      "end_filing_date" => "2026-07-17",
      "filters" => [
        [
          "report_date",
          "<>",
          null
        ]
      ],
      "sort_by" => [
        [
          "selector" => "cik",
          "desc" => true
        ]
      ],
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

url = "https://api.finimpulse.com/v1/sec-filings/events"
headers = {
    "Content-Type": "application/json",
    "Authorization": "Bearer <API_TOKEN>"
}
data = {
    "symbol": "MASK",
    "cik": "0001993097",
    "start_filing_date": "2026-01-17",
    "end_filing_date": "2026-07-17",
    "filters": [
        [
            "report_date",
            "<>",
            None
        ]
    ],
    "sort_by": [
        {
            "selector": "cik",
            "desc": True
        }
    ],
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
    "symbol": "MASK",
    "cik": "0001993097",
    "start_filing_date": "2026-01-17",
    "end_filing_date": "2026-07-17",
    "filters": [
        [
            "report_date",
            "<>",
            null
        ]
    ],
    "sort_by": [
        {
            "selector": "cik",
            "desc": true
        }
    ],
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

const req = https.request('https://api.finimpulse.com/v1/sec-filings/events', options, (res) => {
  let body = '';
  res.on('data', chunk => body += chunk);
  res.on('end', () => console.log(JSON.stringify(JSON.parse(body), null, 2)));
});

req.on('error', (e) => console.error(e));
req.write(data);
req.end();
```


## Response

The response contains pagination fields and a list of filing event records. Each item represents one SEC filing event for an asset. If data for a field is not available, it returns **null**.

### Pagination Fields


- **total_count**   
     `integer` — Total number of matching records.
- **items_count**   
     `integer` — Number of records returned.
- **items**   
     `array` — Array of filing event records.


### Filing Event Fields


- **quote_type**   
     `string` — Asset class identifier (stock, etf, mutualfund).
- **cik**   
     `string` — Central Index Key (CIK).
- **symbol**   
     `string` — Asset identifier (ticker symbol).
- **accession_number**   
     `string` — Unique SEC accession number.
- **filing_date**   
     `string` — Date the filing was submitted to the SEC (YYYY-MM-DD).
- **report_date**   
     `string` — End date of the reporting period covered by the filing (YYYY-MM-DD).
- **acceptance_date_time**   
     `string` — Timestamp when the filing was accepted by the SEC (ISO 8601).
- **act**   
     `string` — Securities act under which the filing was made (e.g., "33", "34").
- **form**   
     `string` — SEC form type (e.g., "10-K", "8-K", "F-1").
- **file_number**   
     `string` — SEC file number associated with the filing.
- **film_number**   
     `string` — SEC film number associated with the filing.
- **items**   
     `number` — Item codes disclosed in the filing.
- **core_type**   
     `string` — Core filing type classification.
- **size**   
     `integer` — Size of the filing, in bytes.
- **primary_document**   
     `string` — Primary document file name.
- **primary_doc_description**   
     `string` — Description of the primary document.
- **file_url**   
     `string` — Direct link to the filing document.


### Example Response


```json
{
    "result": {
        "total_count": 15,
        "items_count": 5,
        "items": [
            {
                "quote_type": "stock",
                "cik": "0001993097",
                "symbol": "MASK",
                "accession_number": "0001185185-26-002090",
                "filing_date": "2026-05-22",
                "report_date": "2026-05-22",
                "acceptance_date_time": "2026-05-22T19:45:21Z",
                "act": "34",
                "form": "6-K",
                "file_number": "001-42466",
                "film_number": "261013430",
                "items": null,
                "core_type": "6-K",
                "size": 15260,
                "primary_document": "mask6k052226.htm",
                "primary_doc_description": "FORM 6-K",
                "file_url": "https://www.sec.gov/Archives/edgar/data/1993097/000118518526002090/mask6k052226.htm"
            },
            {
                "quote_type": "stock",
                "cik": "0001993097",
                "symbol": "MASK",
                "accession_number": "0001185185-26-002136",
                "filing_date": "2026-05-27",
                "report_date": "2025-12-31",
                "acceptance_date_time": "2026-05-27T20:21:12Z",
                "act": "34",
                "form": "6-K",
                "file_number": "001-42466",
                "film_number": "261026468",
                "items": null,
                "core_type": "XBRL",
                "size": 7735482,
                "primary_document": "mask6k052626.htm",
                "primary_doc_description": "FORM 6-K",
                "file_url": "https://www.sec.gov/Archives/edgar/data/1993097/000118518526002136/mask6k052626.htm"
            },
            {
                "quote_type": "stock",
                "cik": "0001993097",
                "symbol": "MASK",
                "accession_number": "0001185185-26-002620",
                "filing_date": "2026-06-23",
                "report_date": "2026-06-23",
                "acceptance_date_time": "2026-06-23T20:20:21Z",
                "act": "34",
                "form": "6-K",
                "file_number": "001-42466",
                "film_number": "261111277",
                "items": null,
                "core_type": "6-K",
                "size": 817434,
                "primary_document": "mask6k062326.htm",
                "primary_doc_description": "FORM 6-K",
                "file_url": "https://www.sec.gov/Archives/edgar/data/1993097/000118518526002620/mask6k062326.htm"
            },
            {
                "quote_type": "stock",
                "cik": "0001993097",
                "symbol": "MASK",
                "accession_number": "0002118245-26-000001",
                "filing_date": "2026-03-17",
                "report_date": "2026-03-17",
                "acceptance_date_time": "2026-03-17T13:06:16Z",
                "act": null,
                "form": "3",
                "file_number": null,
                "film_number": null,
                "items": null,
                "core_type": "3",
                "size": 3135,
                "primary_document": "xslF345X02/primary_doc.xml",
                "primary_doc_description": "PRIMARY DOCUMENT",
                "file_url": "https://www.sec.gov/Archives/edgar/data/1993097/000211824526000001/xslF345X02/primary_doc.xml"
            },
            {
                "quote_type": "stock",
                "cik": "0001993097",
                "symbol": "MASK",
                "accession_number": "0001992881-26-000001",
                "filing_date": "2026-03-17",
                "report_date": "2026-03-17",
                "acceptance_date_time": "2026-03-17T12:45:31Z",
                "act": null,
                "form": "3",
                "file_number": null,
                "film_number": null,
                "items": null,
                "core_type": "3",
                "size": 3749,
                "primary_document": "xslF345X02/primary_doc.xml",
                "primary_doc_description": "PRIMARY DOCUMENT",
                "file_url": "https://www.sec.gov/Archives/edgar/data/1993097/000199288126000001/xslF345X02/primary_doc.xml"
            }
        ]
    }
}
```


## Related APIs

- [Financial News API for Stocks, ETFs, Mutual Funds &amp; Indices](https://developers.finimpulse.com/v1/news/)
- [Corporate Earnings &amp; IPO Calendar API](https://developers.finimpulse.com/v1/events/tickers/)
- [Profiles API for Companies, ETFs &amp; Mutual Funds](https://developers.finimpulse.com/v1/profile/)

## Related Resources

- [API Sandbox](https://developers.finimpulse.com/sandbox/)
- [MCP Server](https://developers.finimpulse.com/model-context-protocol/)
- [Glossary](https://finimpulse.com/glossary/)
- [API Pricing](https://finimpulse.com/api/pricing/)

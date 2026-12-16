---
title: SEC Forms 10-K &amp; 10-Q Revenue Segments API
created: 2026-12-09
updated: 2026-12-16
endpoint: POST v1/sec-filings/revenue-segments
auth: Bearer Token
---

# SEC Forms 10-K &amp; 10-Q Revenue Segments API

Returns revenue by product, operating segment, and geographic region, and operating income by operating segment, from SEC Form 10-K and Form 10-Q filings. 

**COMING SOON: THIS ENDPOINT IS IN DEVELOPMENT AND WILL BE AVAILABLE ON DECEMBER 18, 2026.**

This endpoint provides segment-level financial data from SEC 10-K and 10-Q filings and their amendments for stocks. The data includes revenue by product line, operating segment, and geographic region, and operating income by operating segment, as reported by the company for each period covered in the filing. Each request returns the records of a single filing, identified by its accession number.

Data source: SEC EDGAR, ingested directly.

## Other SEC EDGAR &amp; Financial Statements APIs

For SEC filing discovery, standardized financial statements, and event-driven company disclosures, see these related endpoints:

- [**[**SEC Filings &amp; Events API**](https://developers.finimpulse.com/v1/events/)**](https://developers.finimpulse.com/v1/sec-filings/events/) — Find 10-K and 10-Q filings and retrieve the **accession_number**, **symbol**, or **cik** required to request segment records.
- [**Income Statements API**](https://developers.finimpulse.com/v1/financials/income_statement/) — Retrieve standardized income statement data, including total revenue and operating income, across annual, quarterly, and trailing intervals.
- **[](https://developers.finimpulse.com/v1/sec-filings/current-reports/)[**Current Reports API – Form 8-K**](https://developers.finimpulse.com/v1/sec-filings/current-reports/)** — Retrieve the item text of 8-K filings, including Item 2.02 announcements of results of operations.

## Endpoint Workflow

A request to this endpoint requires an **accession_number** and either a **symbol** or a **cik**. To get these values, first send a request to the [](https://developers.finimpulse.com/v1/events/)[SEC Filings &amp; Events API](https://developers.finimpulse.com/v1/events/) and filter the results by the **form** field to select 10-K, 10-Q, 10-K/A, and 10-Q/A filings. Each returned record contains the **accession_number**, **symbol**, and **cik** of the filing, which you then pass to this endpoint.

To retrieve records from multiple filings, send a separate request for each accession number.

## Coverage

Asset TypesStocksFiling TypesForm 10-K, Form 10-Q, Form 10-K/A, Form 10-Q/AGeographic CoverageU.S.-listed stocksHistorical Depth2015 to presentCoverage figures are approximate and may change over time.

## Data Freshness

Revenue segment data is updated daily with a one-day delay.

## Data Availability &amp; Limitations

- Breakdown items are defined by each company, and their names and composition may change between filings. The **member** value identifies the item as tagged in the filing's XBRL data.
- The **category** value reflects how the company reports the breakdown. For example, operating segments defined by region may be returned with the **segment** category.
- Fiscal years vary by company. As a result, period start and end dates may differ across companies for the same **fiscal_year**.
- The same period can be returned in several filings, because 10-K and 10-Q filings also report figures for prior periods for comparison.
- Breakdown items within a category may overlap. For example, a total such as Products may be returned alongside its components, so values within a category do not always add up to total revenue.
- Some fields may be **null** if a specific value is not available for a given record. This does not indicate an error.
- If no records match the request, the filing metadata fields contain only the values passed in the request, and other metadata fields return **null**. **is_amendment** returns **false**.

## When to Use This Endpoint

- Show how a company's revenue splits across products, operating segments, and geographic regions.
- Compare revenue and operating income by segment across the periods reported in a filing.
- Build a segment history for a company by combining records from multiple 10-K and 10-Q filings.
- Provide AI assistants with segment-level figures linked to a specific SEC filing.
- Link segment figures to the original SEC filing for verification and audit trails.

## Request Parameters

**POST** `v1/sec-filings/revenue-segments` 

- **symbol**   
     `string` *(conditionally required)* — Asset identifier (ticker symbol). Takes priority when both `symbol` and `cik` are specified.
- **cik**   
     `string` *(conditionally required)* — Central Index Key (CIK) of the company. Up to 10 digits; shorter values are padded with leading zeros.
- **accession_number**   
     `string` *(required)* — Unique SEC accession number of the 10-K, 10-Q, 10-K/A, or 10-Q/A filing.
- **start_date**   
     `string` *(optional)* — Start of the date range filter, applied to `end_date` (YYYY-MM-DD).
- **end_date**   
     `string` *(optional)* — End of the date range filter, applied to `end_date` (YYYY-MM-DD).
- **fiscal_year**   
     `integer` *(optional)* — Fiscal year of the records to return.
- **filters**   
     `array` *(optional)* — Optional filter expressions. Supported on all fields in `items`. Each filter condition is defined as `[field, operator, value]`. Conditions can be combined using the logical operators `and`, `or`, and `not`. **Supported operators:** *Any field type (numbers, strings, booleans, dates):*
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
     `array` *(optional)* — Optional sorting configuration for result items. By default, records are sorted by `end_date` in descending order, then by `measure` and `category` in ascending order, then by `value` in descending order. Each sorting setup is defined as an object `{selector, desc}`: 
    - `selector` - Field used for sorting (e.g., end_date).
    - `desc` - Sorting direction (*true* for descending, *false* for ascending).
     
     Multiple sorting setups can be combined in the array.
- **limit**   
     `integer` *(optional)* — Maximum number of records returned. 
    - Default: 100
    - Maximum: 1000
- **offset**   
     `integer` *(optional)* — Pagination offset (0-based).
- **tag**   
     `string` *(optional)* — User-defined identifier for the task (max 255 characters). It is returned in the response data object, allowing you to match results with the corresponding request. It does not affect API processing or filtering logic.


### Example Request


```bash
curl --location "https://api.finimpulse.com/v1/sec-filings/revenue-segments" \
  --header "Content-Type: application/json" \
  --header "Authorization: Bearer <API_TOKEN>" \
  -d '{
      "symbol": "AAPL",
      "cik": "0000320193",
      "accession_number": "0000320193-26-000026",
      "start_date": "2024-01-01",
      "end_date": "2026-09-30",
      "fiscal_year": 2026,
      "filters": [
          [
              "measure",
              "=",
              "revenue"
          ],
          "and",
          [
              "category",
              "in",
              [
                  "product",
                  "geography"
              ]
          ]
      ],
      "sort_by": [
          {
              "selector": "value",
              "desc": true
          }
      ],
      "limit": 10,
      "offset": 0,
      "tag": "just tag"
  }'
```


```clike
using System.Net.Http;
using System.Net.Http.Headers;
using System.Text;

var client = new HttpClient();
var url = "https://api.finimpulse.com/v1/sec-filings/revenue-segments";

client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", "<API_TOKEN>");
client.DefaultRequestHeaders.Accept.Add(new MediaTypeWithQualityHeaderValue("application/json"));

var json = @"{
    ""symbol"": ""AAPL"",
    ""cik"": ""0000320193"",
    ""accession_number"": ""0000320193-26-000026"",
    ""start_date"": ""2024-01-01"",
    ""end_date"": ""2026-09-30"",
    ""fiscal_year"": 2026,
    ""filters"": [
        [
            ""measure"",
            ""="",
            ""revenue""
        ],
        ""and"",
        [
            ""category"",
            ""in"",
            [
                ""product"",
                ""geography""
            ]
        ]
    ],
    ""sort_by"": [
        {
            ""selector"": ""value"",
            ""desc"": true
        }
    ],
    ""limit"": 10,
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
  CURLOPT_URL => "https://api.finimpulse.com/v1/sec-filings/revenue-segments",
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_CUSTOMREQUEST => "POST",
  CURLOPT_HTTPHEADER => [
    "Content-Type: application/json",
    "Authorization: Bearer <API_TOKEN>"
  ],
  CURLOPT_POSTFIELDS => json_encode(
[
      "symbol" => "AAPL",
      "cik" => "0000320193",
      "accession_number" => "0000320193-26-000026",
      "start_date" => "2024-01-01",
      "end_date" => "2026-09-30",
      "fiscal_year" => 2026,
      "filters" => [
        [
          "measure",
          "=",
          "revenue"
        ],
        "and",
        [
          "category",
          "in",
          [
            "product",
            "geography"
          ]
        ]
      ],
      "sort_by" => [
        [
          "selector" => "value",
          "desc" => true
        ]
      ],
      "limit" => 10,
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

url = "https://api.finimpulse.com/v1/sec-filings/revenue-segments"
headers = {
    "Content-Type": "application/json",
    "Authorization": "Bearer <API_TOKEN>"
}
data = {
    "symbol": "AAPL",
    "cik": "0000320193",
    "accession_number": "0000320193-26-000026",
    "start_date": "2024-01-01",
    "end_date": "2026-09-30",
    "fiscal_year": 2026,
    "filters": [
        [
            "measure",
            "=",
            "revenue"
        ],
        "and",
        [
            "category",
            "in",
            [
                "product",
                "geography"
            ]
        ]
    ],
    "sort_by": [
        {
            "selector": "value",
            "desc": True
        }
    ],
    "limit": 10,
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
    "symbol": "AAPL",
    "cik": "0000320193",
    "accession_number": "0000320193-26-000026",
    "start_date": "2024-01-01",
    "end_date": "2026-09-30",
    "fiscal_year": 2026,
    "filters": [
        [
            "measure",
            "=",
            "revenue"
        ],
        "and",
        [
            "category",
            "in",
            [
                "product",
                "geography"
            ]
        ]
    ],
    "sort_by": [
        {
            "selector": "value",
            "desc": true
        }
    ],
    "limit": 10,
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

const req = https.request('https://api.finimpulse.com/v1/sec-filings/revenue-segments', options, (res) => {
  let body = '';
  res.on('data', chunk => body += chunk);
  res.on('end', () => console.log(JSON.stringify(JSON.parse(body), null, 2)));
});

req.on('error', (e) => console.error(e));
req.write(data);
req.end();
```


## Response

The response contains filing metadata, pagination fields, and a list of revenue and operating income records by segment.

### Filing Metadata


- **symbol**   
     `string` — Asset identifier (ticker symbol).
- **cik**   
     `string` — Central Index Key (CIK) of the company.
- **accession_number**   
     `string` — Unique SEC accession number.
- **form**   
     `string` — SEC form type (10-K, 10-K/A, 10-Q, or 10-Q/A).
- **is_amendment**   
     `boolean` — Indicates whether the filing is an amendment (10-K/A or 10-Q/A).
- **filing_date**   
     `string` — Date the filing was submitted to the SEC (YYYY-MM-DD).
- **report_period**   
     `string` — End date of the reporting period covered by the filing (YYYY-MM-DD).
- **filing_url**   
     `string` — Link to the filing index page in the SEC EDGAR archive, which lists the filing document and its exhibits.


### Pagination Fields


- **total_count**   
     `integer` — Total number of matching records.
- **items_count**   
     `integer` — Number of records returned.
- **items**   
     `array` — Array of segment records.


### Record Fields


- **start_date**   
     `string` — Start date of the period (YYYY-MM-DD).
- **end_date**   
     `string` — End date of the period (YYYY-MM-DD).
- **fiscal_year**   
     `integer` — Fiscal year.
- **fiscal_period**   
     `string` — Fiscal period. **Possible values:**
    - `FY`
    - `Q1`
    - `Q2`
    - `Q3`
    - `Q4`
     
     Returns *null* for year-to-date records.
- **period**   
     `string` — Period length. **Possible values:**
    - `annual`
    - `quarterly`
    - `ytd` - Year-to-date, from the start of the fiscal year.
- **currency**   
     `string` — Currency of the value (e.g., USD).
- **measure**   
     `string` — Financial measure. **Possible values:**
    - `revenue`
    - `operating_income`
- **category**   
     `string` — Breakdown category. **Possible values:**
    - `product` - Products and services.
    - `segment` - Operating segments.
    - `geography` - Geographic regions.
- **member**   
     `string` — XBRL element name of the breakdown item (e.g., aapl:IPhoneMember).
- **label**   
     `string` — Display name of the breakdown item (e.g., iPhone).
- **value**   
     `number` — Value of the measure for the period.


### Example Response


```json
{
    "result": {
        "symbol": "AAPL",
        "cik": "0000320193",
        "accession_number": "0000320193-26-000026",
        "form": "10-K",
        "is_amendment": false,
        "filing_date": "2026-11-03",
        "report_period": "2026-09-26",
        "filing_url": "https://www.sec.gov/Archives/edgar/data/320193/000032019326000026/0000320193-26-000026-index.htm",
        "total_count": 9,
        "items_count": 9,
        "items": [
            {
                "start_date": "2025-09-28",
                "end_date": "2026-09-26",
                "fiscal_year": 2026,
                "fiscal_period": "FY",
                "period": "annual",
                "currency": "USD",
                "measure": "revenue",
                "category": "product",
                "member": "us-gaap:ProductMember",
                "label": "Products",
                "value": 355533000000
            },
            {
                "start_date": "2025-09-28",
                "end_date": "2026-09-26",
                "fiscal_year": 2026,
                "fiscal_period": "FY",
                "period": "annual",
                "currency": "USD",
                "measure": "revenue",
                "category": "product",
                "member": "aapl:IPhoneMember",
                "label": "iPhone",
                "value": 254098000000
            },
            {
                "start_date": "2025-09-28",
                "end_date": "2026-09-26",
                "fiscal_year": 2026,
                "fiscal_period": "FY",
                "period": "annual",
                "currency": "USD",
                "measure": "revenue",
                "category": "geography",
                "member": "aapl:OtherCountriesMember",
                "label": "Other countries",
                "value": 228710000000
            },
            {
                "start_date": "2025-09-28",
                "end_date": "2026-09-26",
                "fiscal_year": 2026,
                "fiscal_period": "FY",
                "period": "annual",
                "currency": "USD",
                "measure": "revenue",
                "category": "geography",
                "member": "country:US",
                "label": "U.S.",
                "value": 167746000000
            },
            {
                "start_date": "2025-09-28",
                "end_date": "2026-09-26",
                "fiscal_year": 2026,
                "fiscal_period": "FY",
                "period": "annual",
                "currency": "USD",
                "measure": "revenue",
                "category": "product",
                "member": "us-gaap:ServiceMember",
                "label": "Services",
                "value": 123301000000
            },
            {
                "start_date": "2025-09-28",
                "end_date": "2026-09-26",
                "fiscal_year": 2026,
                "fiscal_period": "FY",
                "period": "annual",
                "currency": "USD",
                "measure": "revenue",
                "category": "geography",
                "member": "country:CN",
                "label": "China",
                "value": 82378000000
            },
            {
                "start_date": "2025-09-28",
                "end_date": "2026-09-26",
                "fiscal_year": 2026,
                "fiscal_period": "FY",
                "period": "annual",
                "currency": "USD",
                "measure": "revenue",
                "category": "product",
                "member": "aapl:MacMember",
                "label": "Mac",
                "value": 37929000000
            },
            {
                "start_date": "2025-09-28",
                "end_date": "2026-09-26",
                "fiscal_year": 2026,
                "fiscal_period": "FY",
                "period": "annual",
                "currency": "USD",
                "measure": "revenue",
                "category": "product",
                "member": "aapl:WearablesHomeandAccessoriesMember",
                "label": "Wearables, Home and Accessories",
                "value": 35577000000
            },
            {
                "start_date": "2025-09-28",
                "end_date": "2026-09-26",
                "fiscal_year": 2026,
                "fiscal_period": "FY",
                "period": "annual",
                "currency": "USD",
                "measure": "revenue",
                "category": "product",
                "member": "aapl:IPadMember",
                "label": "iPad",
                "value": 27929000000
            }
        ]
    }
}
```


## Units and Formats

- Values are returned in full currency units, in the currency specified in **currency**.
- Operating income values may be negative.

## Pagination &amp; Limits

You can control how many records a response returns and page through large result sets using the **limit** and **offset** parameters.

- Use **limit** to set the number of records per request, from 1 to 1000. If **limit** is not specified, up to 100 records are returned.
- Use **offset** to skip records (0-based). For example, **limit**: 100 and **offset**: 100 return records 101–200.
- To retrieve all matching records, increase **offset** by the **limit** value until **offset** + **items_count** reaches **total_count**.
- To keep the order consistent across pages, pass **sort_by**, for example, by **end_date**, **measure**, **category**, and **member**.

## Related APIs

- [Stock Financial Statements &amp; Valuation APIs](https://developers.finimpulse.com/financial-statements/)
- [Earnings &amp; Analyst Estimates API](https://developers.finimpulse.com/v1/analysis/earnings/)
- [Corporate Earnings &amp; IPO Calendar API](https://developers.finimpulse.com/v1/events/tickers/)

## Related Resources

- [API Sandbox](https://developers.finimpulse.com/sandbox/)
- [MCP Server](https://developers.finimpulse.com/model-context-protocol/)
- [Glossary](https://finimpulse.com/glossary/)
- [API Pricing](https://finimpulse.com/api/pricing/)

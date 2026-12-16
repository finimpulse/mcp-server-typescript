---
title: SEC Form 13F Institutional Holdings API
created: 2026-12-09
updated: 2026-12-16
endpoint: POST v1/sec-filings/institutional-holdings
auth: Bearer Token
---

# SEC Form 13F Institutional Holdings API

Returns the portfolio positions of institutional investment managers from SEC Form 13F-HR and Form 13F-HR/A filings, including market values, share counts, and voting authority.

**COMING SOON: THIS ENDPOINT IS IN DEVELOPMENT AND WILL BE AVAILABLE ON DECEMBER 18, 2026.**

This endpoint provides the holdings reported by institutional investment managers in SEC Form 13F-HR and Form 13F-HR/A filings. Each record represents one portfolio position as of the end of the reporting quarter, with the issuer, CUSIP, share count, market value, option type, and the filing rows that make up the position. Each request returns the records of a single filing, identified by its accession number.

Data source: SEC EDGAR, ingested directly.

## Other SEC EDGAR &amp; Ownership APIs

For SEC filer lookup, filing discovery, and ownership data for individual stocks, see these related endpoints:

- **[SEC CIK Search API](https://developers.finimpulse.com/v1/sec-filings/cik/)** — Find the CIK of an institutional investment manager by ticker, company name, or filer name.
- [**[SEC Filings &amp; Events API](https://developers.finimpulse.com/v1/sec-filings/events/)**](https://developers.finimpulse.com/v1/sec-filings/events/) — Find a manager's Form 13F-HR and Form 13F-HR/A filings and retrieve the **accession_number** required to request a filing.
- [**Institutional Holders API for Stocks**](https://developers.finimpulse.com/v1/holders/institutional/) — Retrieve the institutional holders of a specific stock, including reported positions and ownership percentages.
- **[](https://developers.finimpulse.com/v1/sec-filings/beneficial-ownership/)[**Beneficial Ownership API – Schedules 13D &amp; 13G**](https://developers.finimpulse.com/v1/sec-filings/beneficial-ownership/)** — Retrieve ownership records of holders of more than 5% of a company's shares.

## Endpoint Workflow

A request to this endpoint requires a **filer_cik** and an **accession_number**.

1. To find the manager's CIK, send a request to the [SEC CIK Search API](https://developers.finimpulse.com/v1/sec-filings/cik/) with a ticker, company name, or filer name.
2. Send a request to the [](https://developers.finimpulse.com/v1/sec-filings/events/)[SEC Filings &amp; Events API](https://developers.finimpulse.com/v1/sec-filings/events/) with this CIK and filter the results by the **form** field to select Form 13F-HR and Form 13F-HR/A filings. Each returned record contains the **accession_number** of the filing.
3. Pass the CIK as **filer_cik** and the **accession_number** to this endpoint.

To retrieve records from multiple filings, send a separate request for each accession number.

## Coverage

FilersInstitutional investment managersFiling TypesForm 13F-HR, Form 13F-HR/AHistorical Depth2015 to presentCoverage figures are approximate and may change over time.

## Data Freshness

Institutional holdings data is updated daily with a one-day delay.

## Data Availability &amp; Limitations

- Holdings are reported as of the end of the calendar quarter (**report_period**). Filings are submitted up to 45 days after the quarter ends, so the data does not reflect the manager's current portfolio.
- Form 13F covers only securities on the SEC's list of Section 13(f) securities and does not report short positions. Some positions may be omitted from a filing under confidential treatment.
- Each record represents one portfolio position, which can combine several rows of the filing's information table. The original rows are returned in **subsidiaries**.
- Some fields may be **null** if a specific value is not available for a given record. This does not indicate an error.
- Some 13F filings returned by the [SEC Filings &amp; Events API](https://developers.finimpulse.com/v1/events/) are not yet available in this endpoint. For these filings, **items** returns an empty array. This does not indicate an error.
- If no records match the request, all filing metadata fields return **null**, except **filer_cik**.

## When to Use This Endpoint

- Display the holdings of an institutional investment manager for a reporting quarter.
- Rank a manager's positions by market value and show portfolio concentration.
- Track quarter-over-quarter changes in a manager's positions by comparing records from consecutive 13F filings.
- Separate stock positions from put and call options using the **put_call** field.
- Show investment discretion and voting authority for each position.
- Link holdings data to the original SEC filing for verification and audit trails.

## Request Parameters

**POST** `v1/sec-filings/institutional-holdings` 

- **filer_cik**   
     `string` *(required)* — Central Index Key (CIK) of the institutional investment manager that submitted the filing. Up to 10 digits; shorter values are padded with leading zeros.
- **accession_number**   
     `string` *(required)* — Unique SEC accession number of the Form 13F-HR or Form 13F-HR/A filing.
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
     `array` *(optional)* — Optional sorting configuration for result items. By default, records are sorted by `value_usd` in descending order, then by `cusip` and `title_of_class` in ascending order. Each sorting setup is defined as an object `{selector, desc}`: 
    - `selector` - Field used for sorting (e.g., value_usd).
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
curl --location "https://api.finimpulse.com/v1/sec-filings/institutional-holdings" \
  --header "Content-Type: application/json" \
  --header "Authorization: Bearer <API_TOKEN>" \
  -d '{
      "filer_cik": "0001018724",
      "accession_number": "0001104659-26-122014",
      "filters": [
          [
              "value_usd",
              ">=",
              1000000
          ],
          "and",
          [
              "put_call",
              "=",
              null
          ]
      ],
      "sort_by": [
          {
              "selector": "value_usd",
              "desc": true
          },
          {
              "selector": "cusip",
              "desc": false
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
var url = "https://api.finimpulse.com/v1/sec-filings/institutional-holdings";

client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", "<API_TOKEN>");
client.DefaultRequestHeaders.Accept.Add(new MediaTypeWithQualityHeaderValue("application/json"));

var json = @"{
    ""filer_cik"": ""0001018724"",
    ""accession_number"": ""0001104659-26-122014"",
    ""filters"": [
        [
            ""value_usd"",
            "">="",
            1000000
        ],
        ""and"",
        [
            ""put_call"",
            ""="",
            null
        ]
    ],
    ""sort_by"": [
        {
            ""selector"": ""value_usd"",
            ""desc"": true
        },
        {
            ""selector"": ""cusip"",
            ""desc"": false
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
  CURLOPT_URL => "https://api.finimpulse.com/v1/sec-filings/institutional-holdings",
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_CUSTOMREQUEST => "POST",
  CURLOPT_HTTPHEADER => [
    "Content-Type: application/json",
    "Authorization: Bearer <API_TOKEN>"
  ],
  CURLOPT_POSTFIELDS => json_encode(
[
      "filer_cik" => "0001018724",
      "accession_number" => "0001104659-26-122014",
      "filters" => [
        [
          "value_usd",
          ">=",
          1000000
        ],
        "and",
        [
          "put_call",
          "=",
          null
        ]
      ],
      "sort_by" => [
        [
          "selector" => "value_usd",
          "desc" => true
        ],
        [
          "selector" => "cusip",
          "desc" => false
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

url = "https://api.finimpulse.com/v1/sec-filings/institutional-holdings"
headers = {
    "Content-Type": "application/json",
    "Authorization": "Bearer <API_TOKEN>"
}
data = {
    "filer_cik": "0001018724",
    "accession_number": "0001104659-26-122014",
    "filters": [
        [
            "value_usd",
            ">=",
            1000000
        ],
        "and",
        [
            "put_call",
            "=",
            None
        ]
    ],
    "sort_by": [
        {
            "selector": "value_usd",
            "desc": True
        },
        {
            "selector": "cusip",
            "desc": False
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
    "filer_cik": "0001018724",
    "accession_number": "0001104659-26-122014",
    "filters": [
        [
            "value_usd",
            ">=",
            1000000
        ],
        "and",
        [
            "put_call",
            "=",
            null
        ]
    ],
    "sort_by": [
        {
            "selector": "value_usd",
            "desc": true
        },
        {
            "selector": "cusip",
            "desc": false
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

const req = https.request('https://api.finimpulse.com/v1/sec-filings/institutional-holdings', options, (res) => {
  let body = '';
  res.on('data', chunk => body += chunk);
  res.on('end', () => console.log(JSON.stringify(JSON.parse(body), null, 2)));
});

req.on('error', (e) => console.error(e));
req.write(data);
req.end();
```


## Response

The response contains filing metadata, pagination fields, and a list of portfolio positions.

### Filing Metadata


- **filer_cik**   
     `string` — Central Index Key (CIK) of the institutional investment manager.
- **filer_name**   
     `string` — Name of the institutional investment manager.
- **symbol**   
     `string` — Ticker symbol of the filer, if available.
- **accession_number**   
     `string` — Unique SEC accession number.
- **form**   
     `string` — SEC form type (13F-HR or 13F-HR/A).
- **report_period**   
     `string` — End date of the reporting quarter covered by the filing (YYYY-MM-DD).
- **filing_url**   
     `string` — Link to the filing index page in the SEC EDGAR archive.


### Pagination Fields


- **total_count**   
     `integer` — Total number of matching records.
- **items_count**   
     `integer` — Number of records returned.
- **items**   
     `array` — Array of portfolio positions.


### Record Fields


- **name_of_issuer**   
     `string` — Name of the security issuer.
- **cusip**   
     `string` — CUSIP identifier of the security.
- **title_of_class**   
     `string` — Class of the security (e.g., COM).
- **shares**   
     `number` — Total number of shares, or principal amount for debt securities.
- **value_usd**   
     `number` — Total market value of the position in U.S. dollars.
- **put_call**   
     `string` — Option type. **Possible values:**
    - `PUT`
    - `CALL`
     
     Returns *null* if the position is not an option.
- **reported_price**   
     `number` — Price per share (calculated as value_usd / shares). For options, the price of the underlying security. Returns *null* for debt securities.
- **filing_date**   
     `string` — Date the filing was submitted to the SEC (YYYY-MM-DD).
- **subsidiaries**   
     `array` — Array of filing rows combined into the position.


### Subsidiary Fields


- **row_num**   
     `integer` — Row number in the filing's information table.
- **shares**   
     `number` — Number of shares or principal amount.
- **value_usd**   
     `number` — Market value in U.S. dollars.
- **shares_principal_amount_type**   
     `string` — Type of the amount in `shares`. **Possible values:**
    - `SH` - Shares.
    - `PRN` - Principal amount of debt securities.
- **investment_discretion**   
     `string` — Investment discretion over the position. **Possible values:**
    - `SOLE` - Sole.
    - `DFND` - Shared-defined.
    - `OTR` - Shared-other.
- **voting_authority_sole**   
     `number` — Number of shares with sole voting authority.
- **voting_authority_shared**   
     `number` — Number of shares with shared voting authority.
- **voting_authority_none**   
     `number` — Number of shares with no voting authority.
- **other_managers**   
     `array` — Other managers included in reporting the position. Contains the manager's name if identified, otherwise the manager's sequence number in the filing.


### Example Response


```json
{
    "result": {
        "filer_cik": "0001018724",
        "filer_name": "AMAZON COM INC",
        "symbol": "AMZN",
        "accession_number": "0001104659-26-122014",
        "form": "13F-HR",
        "report_period": "2026-09-30",
        "filing_url": "https://www.sec.gov/Archives/edgar/data/1018724/000110465926122014/0001104659-26-122014-index.htm",
        "total_count": 6,
        "items_count": 5,
        "items": [
            {
                "name_of_issuer": "RIVIAN AUTOMOTIVE INC",
                "cusip": "76954A103",
                "title_of_class": "COM CL A",
                "shares": 158363834,
                "value_usd": 2365955680,
                "put_call": null,
                "reported_price": 14.94,
                "filing_date": "2026-11-03",
                "subsidiaries": [
                    {
                        "row_num": 5,
                        "shares": 158363834,
                        "value_usd": 2365955680,
                        "shares_principal_amount_type": "SH",
                        "investment_discretion": "SOLE",
                        "voting_authority_sole": 158363834,
                        "voting_authority_shared": 0,
                        "voting_authority_none": 0,
                        "other_managers": []
                    }
                ]
            },
            {
                "name_of_issuer": "X-ENERGY INC",
                "cusip": "98386P102",
                "title_of_class": "COM CL A",
                "shares": 65836948,
                "value_usd": 933567923,
                "put_call": null,
                "reported_price": 14.18,
                "filing_date": "2026-11-03",
                "subsidiaries": [
                    {
                        "row_num": 6,
                        "shares": 65836948,
                        "value_usd": 933567923,
                        "shares_principal_amount_type": "SH",
                        "investment_discretion": "SOLE",
                        "voting_authority_sole": 65836948,
                        "voting_authority_shared": 0,
                        "voting_authority_none": 0,
                        "other_managers": []
                    }
                ]
            },
            {
                "name_of_issuer": "BETA TECHNOLOGIES INC",
                "cusip": "086921103",
                "title_of_class": "COM SHS CL A",
                "shares": 11753896,
                "value_usd": 259761102,
                "put_call": null,
                "reported_price": 22.1,
                "filing_date": "2026-11-03",
                "subsidiaries": [
                    {
                        "row_num": 3,
                        "shares": 11753896,
                        "value_usd": 259761102,
                        "shares_principal_amount_type": "SH",
                        "investment_discretion": "SOLE",
                        "voting_authority_sole": 11753896,
                        "voting_authority_shared": 0,
                        "voting_authority_none": 0,
                        "other_managers": []
                    }
                ]
            },
            {
                "name_of_issuer": "MARVELL TECHNOLOGY INC",
                "cusip": "573874104",
                "title_of_class": "COM",
                "shares": 396352,
                "value_usd": 104720162,
                "put_call": null,
                "reported_price": 264.21,
                "filing_date": "2026-11-03",
                "subsidiaries": [
                    {
                        "row_num": 4,
                        "shares": 396352,
                        "value_usd": 104720162,
                        "shares_principal_amount_type": "SH",
                        "investment_discretion": "SOLE",
                        "voting_authority_sole": 396352,
                        "voting_authority_shared": 0,
                        "voting_authority_none": 0,
                        "other_managers": []
                    }
                ]
            },
            {
                "name_of_issuer": "ASTERA LABS INC",
                "cusip": "04626A103",
                "title_of_class": "COM",
                "shares": 277777,
                "value_usd": 98880279,
                "put_call": null,
                "reported_price": 355.97,
                "filing_date": "2026-11-03",
                "subsidiaries": [
                    {
                        "row_num": 2,
                        "shares": 277777,
                        "value_usd": 98880279,
                        "shares_principal_amount_type": "SH",
                        "investment_discretion": "SOLE",
                        "voting_authority_sole": 277777,
                        "voting_authority_shared": 0,
                        "voting_authority_none": 0,
                        "other_managers": []
                    }
                ]
            }
        ]
    }
}
```


## Units and Formats

- **value_usd** is returned in U.S. dollars. For filings submitted before January 3, 2023, values are converted from thousands of U.S. dollars, as reported in the filing.

## Pagination &amp; Limits

You can control how many records a response returns and page through large result sets using the **limit** and **offset** parameters.

- Use **limit** to set the number of records per request, from 1 to 1000. If **limit** is not specified, up to 100 records are returned.
- Use **offset** to skip records (0-based). For example, **limit**: 100 and **offset**: 100 return records 101–200.
- To retrieve all matching records, increase **offset** by the **limit** value until **offset** + **items_count** reaches **total_count**.
- To keep the order consistent across pages, pass **sort_by**, for example, by **value_usd**, **cusip**, and **title_of_class**.

## Related APIs

- [Institutional &amp; Insider Ownership API for Stocks](https://developers.finimpulse.com/v1/holders/general/)
- [Mutual Fund &amp; ETF Holders API for Stocks](https://developers.finimpulse.com/v1/holders/mutual-funds/)
- [Holdings Overview API for ETFs &amp; Mutual Funds](https://developers.finimpulse.com/v1/holdings/general/)

## Related Resources

- [API Sandbox](https://developers.finimpulse.com/sandbox/)
- [MCP Server](https://developers.finimpulse.com/model-context-protocol/)
- [Glossary](https://finimpulse.com/glossary/)
- [API Pricing](https://finimpulse.com/api/pricing/)

---
title: SEC Schedules 13D &amp; 13G Beneficial Ownership API
created: 2026-12-09
updated: 2026-12-16
endpoint: POST v1/sec-filings/beneficial-ownership
auth: Bearer Token
---

# SEC Schedules 13D &amp; 13G Beneficial Ownership API

Returns ownership records of holders of more than 5% of a company's shares from SEC Schedule 13D and Schedule 13G filings, including ownership percentages, share counts, and voting and dispositive power.

**COMING SOON: THIS ENDPOINT IS IN DEVELOPMENT AND WILL BE AVAILABLE ON DECEMBER 18, 2026.**

This endpoint provides beneficial ownership data from SEC Schedule 13D and Schedule 13G filings and their amendments for stocks. Each record represents one reporting person named in the filing, with the number of shares beneficially owned, the percentage of the class, voting and dispositive power, and amendment details. Each request returns the records of a single filing, identified by its accession number.

Data source: SEC EDGAR, ingested directly.

## Other SEC EDGAR &amp; Ownership APIs

For SEC filing discovery, other filings that disclose ownership, and the major holders of individual stocks, see these related endpoints:

- [**[**SEC Filings &amp; Events API**](https://developers.finimpulse.com/v1/sec-filings/events/)**](https://developers.finimpulse.com/v1/sec-filings/events/) — Find Schedule 13D and Schedule 13G filings and retrieve the **accession_number**, **symbol**, or **cik** required to request a filing.
- [**Institutional &amp; Insider Ownership API for Stocks**](https://developers.finimpulse.com/v1/holders/general/) — Retrieve the major institutional and insider holders of a specific stock.
- [**Institutional Holdings API – Form 13F**](https://developers.finimpulse.com/v1/sec-filings/institutional-holdings/) — Retrieve the quarterly portfolio positions of institutional investment managers.
- [**Insider Transactions API – Form 4**](https://developers.finimpulse.com/v1/sec-filings/insider-transactions/) — Retrieve insider transactions, including those of holders of more than 10% of a company's shares.

## Endpoint Workflow

A request to this endpoint requires an **accession_number** and either a **symbol** or a **cik** of the issuer. To get these values, first send a request to the [](https://developers.finimpulse.com/v1/sec-filings/events/)[SEC Filings &amp; Events API](https://developers.finimpulse.com/v1/sec-filings/events/) and filter the results by the **form** field to select Schedule 13D and Schedule 13G filings and their amendments. Each returned record contains the **accession_number**, **symbol**, and **cik** of the filing, which you then pass to this endpoint.

To retrieve records from multiple filings, send a separate request for each accession number.

## Coverage

Asset TypesStocksFiling TypesSCHEDULE 13D, SCHEDULE 13D/A, SCHEDULE 13G, SCHEDULE 13G/AGeographic CoverageU.S.-listed stocksCoverage figures are approximate and may change over time.

## Data Freshness

Beneficial ownership data is updated daily with a one-day delay.

## Data Availability &amp; Limitations

- Each record represents one reporting person. A filing may name several reporting persons.
- Reporting persons in the same filing may report the same shares, so share counts and percentages should not be added up across records.
- **purpose_of_transaction** is returned for Schedule 13D filings only. **rule_filed_under** is returned for Schedule 13G filings only.
- Data is currently available only for filings submitted as SCHEDULE 13D, SCHEDULE 13D/A, SCHEDULE 13G, and SCHEDULE 13G/A. Filings submitted in the earlier format as SC 13D, SC 13D/A, SC 13G, and SC 13G/A are not yet available.
- Some fields may be **null** if a specific value is not available for a given record. This does not indicate an error.
- If no records match the request, all filing metadata fields return **null**, except **symbol** or **cik**, whichever is provided in the request.

## When to Use This Endpoint

- Display the major shareholders named in a Schedule 13D or 13G filing, with ownership percentages and share counts.
- Show the voting and dispositive power held by each reporting person.
- Track changes in a holder's stake by linking an amendment to the earlier filing.
- Review the purpose of an acquisition stated in a Schedule 13D filing.
- Link ownership data to the original SEC filing for verification and audit trails.

## Request Parameters

**POST** `v1/sec-filings/beneficial-ownership` 

- **symbol**   
     `string` *(conditionally required)* — Asset identifier (ticker symbol) of the issuer. Takes priority when both `symbol` and `cik` are specified.
- **cik**   
     `string` *(conditionally required)* — Central Index Key (CIK) of the issuer. Up to 10 digits; shorter values are padded with leading zeros.
- **accession_number**   
     `string` *(required)* — Unique SEC accession number of the Schedule 13D or Schedule 13G filing or its amendment.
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
     `array` *(optional)* — Optional sorting configuration for result items. By default, records are sorted by `filing_date`, `accession_number`, and `percent_of_class`, all in descending order. Each sorting setup is defined as an object `{selector, desc}`: 
    - `selector` - Field used for sorting (e.g., percent_of_class).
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
curl --location "https://api.finimpulse.com/v1/sec-filings/beneficial-ownership" \
  --header "Content-Type: application/json" \
  --header "Authorization: Bearer <API_TOKEN>" \
  -d '{
      "symbol": "AFL",
      "cik": "0000004977",
      "accession_number": "0001104659-26-125904",
      "filters": [
          [
              "percent_of_class",
              ">=",
              "5.0"
          ],
          "and",
          [
              "is_amendment",
              "=",
              true
          ]
      ],
      "sort_by": [
          {
              "selector": "percent_of_class",
              "desc": true
          },
          {
              "selector": "reporting_person_name",
              "desc": false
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
var url = "https://api.finimpulse.com/v1/sec-filings/beneficial-ownership";

client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", "<API_TOKEN>");
client.DefaultRequestHeaders.Accept.Add(new MediaTypeWithQualityHeaderValue("application/json"));

var json = @"{
    ""symbol"": ""AFL"",
    ""cik"": ""0000004977"",
    ""accession_number"": ""0001104659-26-125904"",
    ""filters"": [
        [
            ""percent_of_class"",
            "">="",
            ""5.0""
        ],
        ""and"",
        [
            ""is_amendment"",
            ""="",
            true
        ]
    ],
    ""sort_by"": [
        {
            ""selector"": ""percent_of_class"",
            ""desc"": true
        },
        {
            ""selector"": ""reporting_person_name"",
            ""desc"": false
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
  CURLOPT_URL => "https://api.finimpulse.com/v1/sec-filings/beneficial-ownership",
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_CUSTOMREQUEST => "POST",
  CURLOPT_HTTPHEADER => [
    "Content-Type: application/json",
    "Authorization: Bearer <API_TOKEN>"
  ],
  CURLOPT_POSTFIELDS => json_encode(
[
      "symbol" => "AFL",
      "cik" => "0000004977",
      "accession_number" => "0001104659-26-125904",
      "filters" => [
        [
          "percent_of_class",
          ">=",
          "5.0"
        ],
        "and",
        [
          "is_amendment",
          "=",
          true
        ]
      ],
      "sort_by" => [
        [
          "selector" => "percent_of_class",
          "desc" => true
        ],
        [
          "selector" => "reporting_person_name",
          "desc" => false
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

url = "https://api.finimpulse.com/v1/sec-filings/beneficial-ownership"
headers = {
    "Content-Type": "application/json",
    "Authorization": "Bearer <API_TOKEN>"
}
data = {
    "symbol": "AFL",
    "cik": "0000004977",
    "accession_number": "0001104659-26-125904",
    "filters": [
        [
            "percent_of_class",
            ">=",
            "5.0"
        ],
        "and",
        [
            "is_amendment",
            "=",
            True
        ]
    ],
    "sort_by": [
        {
            "selector": "percent_of_class",
            "desc": True
        },
        {
            "selector": "reporting_person_name",
            "desc": False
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
    "symbol": "AFL",
    "cik": "0000004977",
    "accession_number": "0001104659-26-125904",
    "filters": [
        [
            "percent_of_class",
            ">=",
            "5.0"
        ],
        "and",
        [
            "is_amendment",
            "=",
            true
        ]
    ],
    "sort_by": [
        {
            "selector": "percent_of_class",
            "desc": true
        },
        {
            "selector": "reporting_person_name",
            "desc": false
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

const req = https.request('https://api.finimpulse.com/v1/sec-filings/beneficial-ownership', options, (res) => {
  let body = '';
  res.on('data', chunk => body += chunk);
  res.on('end', () => console.log(JSON.stringify(JSON.parse(body), null, 2)));
});

req.on('error', (e) => console.error(e));
req.write(data);
req.end();
```


## Response

The response contains filing metadata, pagination fields, and a list of reporting persons.

### Filing Metadata


- **symbol**   
     `string` — Asset identifier (ticker symbol) of the issuer.
- **cik**   
     `string` — Central Index Key (CIK) of the issuer.
- **accession_number**   
     `string` — Unique SEC accession number.
- **form**   
     `string` — SEC form type (SCHEDULE 13D, SCHEDULE 13D/A, SCHEDULE 13G, or SCHEDULE 13G/A).
- **filing_date**   
     `string` — Date the filing was submitted to the SEC (YYYY-MM-DD).
- **issuer_name**   
     `string` — Name of the issuer.
- **issuer_cusip**   
     `string` — CUSIP identifier of the issuer's securities.
- **security_class_title**   
     `string` — Class of the securities (e.g., Common Stock).
- **filer_cik**   
     `string` — Central Index Key (CIK) of the person that submitted the filing.
- **filing_url**   
     `string` — Link to the filing index page in the SEC EDGAR archive.


### Pagination Fields


- **total_count**   
     `integer` — Total number of matching records.
- **items_count**   
     `integer` — Number of records returned.
- **items**   
     `array` — Array of reporting persons.


### Record Fields


- **reporting_person_name**   
     `string` — Name of the reporting person.
- **reporting_person_cik**   
     `string` — Central Index Key (CIK) of the reporting person.
- **type_of_reporting_person**   
     `string` — Type of reporting person, as classified by the SEC (e.g., IA, IN, CO, PN, HC). Multiple values are separated by commas.
- **citizenship_or_place_of_organization**   
     `string` — Citizenship or place of organization of the reporting person.
- **is_amendment**   
     `boolean` — Indicates whether the filing is an amendment (SCHEDULE 13D/A or SCHEDULE 13G/A).
- **amendment_number**   
     `integer` — Amendment number.
- **previous_accession_number**   
     `string` — Accession number of the earlier filing that the amendment updates.
- **event_date**   
     `string` — Date of the event that required the filing (YYYY-MM-DD).
- **sole_voting_power**   
     `number` — Number of shares over which the reporting person has sole voting power.
- **shared_voting_power**   
     `number` — Number of shares over which the reporting person has shared voting power.
- **sole_dispositive_power**   
     `number` — Number of shares over which the reporting person has sole dispositive power.
- **shared_dispositive_power**   
     `number` — Number of shares over which the reporting person has shared dispositive power.
- **aggregate_amount_beneficially_owned**   
     `number` — Total number of shares beneficially owned by the reporting person.
- **percent_of_class**   
     `number` — Percentage of the class of securities beneficially owned by the reporting person, as reported in the filing (e.g., 10.13 means 10.13%).
- **purpose_of_transaction**   
     `string` — Purpose of the acquisition, as stated in the filing. Returned for Schedule 13D filings only.
- **rule_filed_under**   
     `string` — SEC rule under which the filing was submitted (e.g., Rule 13d-1(b)). Returned for Schedule 13G filings only.


### Example Response


```json
{
    "result": {
        "symbol": "AFL",
        "cik": "0000004977",
        "accession_number": "0001104659-26-125904",
        "form": "SCHEDULE 13G/A",
        "filing_date": "2026-11-12",
        "issuer_name": "Aflac Inc.",
        "issuer_cusip": "001055102",
        "security_class_title": "Common Stock",
        "filer_cik": "0001783464",
        "filing_url": "https://www.sec.gov/Archives/edgar/data/4977/000110465926125904/0001104659-26-125904-index.htm",
        "total_count": 5,
        "items_count": 5,
        "items": [
            {
                "reporting_person_name": "General Incorporated Association J&A Alliance",
                "reporting_person_cik": null,
                "type_of_reporting_person": "FI",
                "citizenship_or_place_of_organization": "M0",
                "is_amendment": true,
                "amendment_number": 6,
                "previous_accession_number": "0001104659-19-053183",
                "event_date": "2026-11-10",
                "sole_voting_power": 0,
                "shared_voting_power": 50121329,
                "sole_dispositive_power": 0,
                "shared_dispositive_power": 0,
                "aggregate_amount_beneficially_owned": 50121329,
                "percent_of_class": 10.13,
                "purpose_of_transaction": null,
                "rule_filed_under": "Rule 13d-1(c)"
            },
            {
                "reporting_person_name": "J&A Alliance Holdings Corporation",
                "reporting_person_cik": null,
                "type_of_reporting_person": "CO",
                "citizenship_or_place_of_organization": "DE",
                "is_amendment": true,
                "amendment_number": 6,
                "previous_accession_number": "0001104659-19-053183",
                "event_date": "2026-11-10",
                "sole_voting_power": 0,
                "shared_voting_power": 50121329,
                "sole_dispositive_power": 0,
                "shared_dispositive_power": 50121329,
                "aggregate_amount_beneficially_owned": 50121329,
                "percent_of_class": 10.13,
                "purpose_of_transaction": null,
                "rule_filed_under": "Rule 13d-1(c)"
            },
            {
                "reporting_person_name": "Japan Post Holdings Co., Ltd.",
                "reporting_person_cik": null,
                "type_of_reporting_person": "FI",
                "citizenship_or_place_of_organization": "M0",
                "is_amendment": true,
                "amendment_number": 6,
                "previous_accession_number": "0001104659-19-053183",
                "event_date": "2026-11-10",
                "sole_voting_power": 0,
                "shared_voting_power": 0,
                "sole_dispositive_power": 0,
                "shared_dispositive_power": 50121329,
                "aggregate_amount_beneficially_owned": 50121329,
                "percent_of_class": 10.13,
                "purpose_of_transaction": null,
                "rule_filed_under": "Rule 13d-1(c)"
            },
            {
                "reporting_person_name": "Kenji Sano",
                "reporting_person_cik": null,
                "type_of_reporting_person": "IN",
                "citizenship_or_place_of_organization": "M0",
                "is_amendment": true,
                "amendment_number": 6,
                "previous_accession_number": "0001104659-19-053183",
                "event_date": "2026-11-10",
                "sole_voting_power": 0,
                "shared_voting_power": 50121329,
                "sole_dispositive_power": 0,
                "shared_dispositive_power": 0,
                "aggregate_amount_beneficially_owned": 50121329,
                "percent_of_class": 10.13,
                "purpose_of_transaction": null,
                "rule_filed_under": "Rule 13d-1(c)"
            },
            {
                "reporting_person_name": "Tetsuya Numaguchi",
                "reporting_person_cik": null,
                "type_of_reporting_person": "IN",
                "citizenship_or_place_of_organization": "M0",
                "is_amendment": true,
                "amendment_number": 6,
                "previous_accession_number": "0001104659-19-053183",
                "event_date": "2026-11-10",
                "sole_voting_power": 0,
                "shared_voting_power": 50121329,
                "sole_dispositive_power": 0,
                "shared_dispositive_power": 0,
                "aggregate_amount_beneficially_owned": 50121329,
                "percent_of_class": 10.13,
                "purpose_of_transaction": null,
                "rule_filed_under": "Rule 13d-1(c)"
            }
        ]
    }
}
```


## Pagination &amp; Limits

You can control how many records a response returns and page through large result sets using the **limit** and **offset** parameters.

- Use **limit** to set the number of records per request, from 1 to 1000. If **limit** is not specified, up to 100 records are returned.
- Use **offset** to skip records (0-based). For example, **limit**: 100 and **offset**: 100 return records 101–200.
- To retrieve all matching records, increase **offset** by the **limit** value until **offset** + **items_count** reaches **total_count**.
- To keep the order consistent across pages, pass **sort_by**, for example, by **percent_of_class** and **reporting_person_name**.

## Related APIs

- [Institutional Holders API for Stocks](https://developers.finimpulse.com/v1/holders/institutional/)
- [Mutual Fund &amp; ETF Holders API for Stocks](https://developers.finimpulse.com/v1/holders/mutual-funds/)

## Related Resources

- [API Sandbox](https://developers.finimpulse.com/sandbox/)
- [MCP Server](https://developers.finimpulse.com/model-context-protocol/)
- [Glossary](https://finimpulse.com/glossary/)
- [API Pricing](https://finimpulse.com/api/pricing/)

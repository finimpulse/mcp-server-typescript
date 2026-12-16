---
title: SEC Form 8-K Current Reports API
created: 2026-12-09
updated: 2026-12-16
endpoint: POST v1/sec-filings/current-reports
auth: Bearer Token
---

# SEC Form 8-K Current Reports API

Returns the item text and exhibit list of SEC Form 8-K and Form 8-K/A filings, which report material corporate events. 

**COMING SOON: THIS ENDPOINT IS IN DEVELOPMENT AND WILL BE AVAILABLE ON DECEMBER 18, 2026.**

This endpoint provides the contents of SEC Form 8-K and Form 8-K/A current reports for stocks. The data includes the item numbers reported in the filing, the title and text of each item, and the list of exhibits with their descriptions. Each request returns a single filing, identified by its accession number.

Data source: SEC EDGAR, ingested directly.

## Other SEC EDGAR APIs

For SEC filing discovery and financial results from periodic reports, see these related endpoints:

- [**SEC Filings &amp; Events API**](https://developers.finimpulse.com/v1/events/) — Find 8-K and 8-K/A filings and retrieve the **accession_number**, **symbol**, or **cik** required to request a filing.
- **[](https://developers.finimpulse.com/v1/sec-filings/revenue-segments/)[**Revenue Segments API – Forms 10-K &amp; 10-Q**](https://developers.finimpulse.com/v1/sec-filings/revenue-segments/)** — Retrieve revenue and operating income by product, segment, and region from 10-K and 10-Q filings.

## Endpoint Workflow

A request to this endpoint requires an **accession_number** and either a **symbol** or a **cik**. To get these values, first send a request to the [](https://developers.finimpulse.com/v1/sec-filings/events/)[SEC Filings &amp; Events API](https://developers.finimpulse.com/v1/events/) and filter the results by the **form** field to select 8-K and 8-K/A filings. Each returned record contains the **accession_number**, **symbol**, and **cik** of the filing, which you then pass to this endpoint.

To retrieve multiple filings, send a separate request for each accession number.

## Coverage

Asset TypesStocksFiling TypesForm 8-K, Form 8-K/AGeographic CoverageU.S.-listed stocksHistorical Depth2015 to presentCoverage figures are approximate and may change over time.

## Data Freshness

Current report data is updated daily with a one-day delay.

## Data Availability &amp; Limitations

- Each request returns one filing. If the filing is not found, the API returns status code 40400 (Not Found). This does not indicate an error.
- Exhibits are returned as a list of numbers and descriptions. The content of exhibits, such as press releases filed as Exhibit 99.1, is not returned.
- **exhibits** returns an empty array if the filing lists no exhibits.
- Item text is extracted from the filing document and may retain formatting elements from the original, such as line breaks and page numbers.
- Some fields may be **null** if a specific value is not available for a given filing. This does not indicate an error.
- Some 8-K filings returned by the [SEC Filings &amp; Events API](https://developers.finimpulse.com/v1/events/) are not yet available in this endpoint. For these filings, the API returns status code 40400. This does not indicate an error.

## When to Use This Endpoint

- Display the text of an 8-K filing by item, with item titles and the exhibit list.
- Identify the type of event reported in a filing by item number, such as 2.02 for results of operations or 5.02 for changes in directors and officers.
- Provide AI assistants with 8-K item text for event classification and summaries linked to the source filing.
- Build a corporate event feed for a set of companies by combining this endpoint with the [](https://developers.finimpulse.com/v1/events/)[SEC Filings &amp; Events API](https://developers.finimpulse.com/v1/events/).
- Link event data to the original SEC filing for verification and audit trails.

## Request Parameters

**POST** `v1/sec-filings/current-reports` 

- **symbol**   
     `string` *(conditionally required)* — Asset identifier (ticker symbol). Takes priority when both `symbol` and `cik` are specified.
- **cik**   
     `string` *(conditionally required)* — Central Index Key (CIK) of the company. Up to 10 digits; shorter values are padded with leading zeros.
- **accession_number**   
     `string` *(required)* — Unique SEC accession number of the 8-K or 8-K/A filing.
- **tag**   
     `string` *(optional)* — User-defined identifier for the task (max 255 characters). It is returned in the response data object, allowing you to match results with the corresponding request. It does not affect API processing or filtering logic.


### Example Request


```bash
curl --location "https://api.finimpulse.com/v1/sec-filings/current-reports" \
  --header "Content-Type: application/json" \
  --header "Authorization: Bearer <API_TOKEN>" \
  -d '{
      "symbol": "AAPL",
      "cik": "0000320193",
      "accession_number": "0001140361-26-042798",
      "tag": "just tag"
  }'
```


```clike
using System.Net.Http;
using System.Net.Http.Headers;
using System.Text;

var client = new HttpClient();
var url = "https://api.finimpulse.com/v1/sec-filings/current-reports";

client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", "<API_TOKEN>");
client.DefaultRequestHeaders.Accept.Add(new MediaTypeWithQualityHeaderValue("application/json"));

var json = @"{
    ""symbol"": ""AAPL"",
    ""cik"": ""0000320193"",
    ""accession_number"": ""0001140361-26-042798"",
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
  CURLOPT_URL => "https://api.finimpulse.com/v1/sec-filings/current-reports",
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
      "accession_number" => "0001140361-26-042798",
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

url = "https://api.finimpulse.com/v1/sec-filings/current-reports"
headers = {
    "Content-Type": "application/json",
    "Authorization": "Bearer <API_TOKEN>"
}
data = {
    "symbol": "AAPL",
    "cik": "0000320193",
    "accession_number": "0001140361-26-042798",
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
    "accession_number": "0001140361-26-042798",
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

const req = https.request('https://api.finimpulse.com/v1/sec-filings/current-reports', options, (res) => {
  let body = '';
  res.on('data', chunk => body += chunk);
  res.on('end', () => console.log(JSON.stringify(JSON.parse(body), null, 2)));
});

req.on('error', (e) => console.error(e));
req.write(data);
req.end();
```


## Response

The response is a single object containing filing metadata, the text of each reported item, and the list of exhibits.

### Filing Metadata


- **symbol**   
     `string` — Asset identifier (ticker symbol).
- **cik**   
     `string` — Central Index Key (CIK) of the company.
- **accession_number**   
     `string` — Unique SEC accession number.
- **form**   
     `string` — SEC form type (8-K or 8-K/A).
- **filing_date**   
     `string` — Date the filing was submitted to the SEC (YYYY-MM-DD).
- **report_date**   
     `string` — Date of the event reported in the filing (YYYY-MM-DD).
- **primary_document**   
     `string` — Primary document file name.
- **primary_doc_description**   
     `string` — Description of the primary document.
- **filing_url**   
     `string` — Link to the filing index page in the SEC EDGAR archive, which lists the filing document and its exhibits.


### Report Fields


- **items**   
     `array` — Item numbers reported in the filing (e.g., \["2.02", "9.01"\]).
- **item_sections**   
     `array` — Array of reported items with their titles and text.
- **exhibits**   
     `array` — Array of exhibits listed in the filing.


### Item Section Fields


- **item**   
     `string` — Item number (e.g., 2.02).
- **title**   
     `string` — Item title, as written in the filing (e.g., Other Events.).
- **text**   
     `string` — Item text.


### Exhibit Fields


- **number**   
     `string` — Exhibit number (e.g., 99.1).
- **description**   
     `string` — Exhibit description.


### Example Response


```json
{
    "result": {
        "cik": "0000320193",
        "symbol": "AAPL",
        "accession_number": "0001140361-26-042798",
        "form": "8-K",
        "filing_date": "2026-11-09",
        "report_date": "2026-11-05",
        "primary_document": "ef20085077_8k.htm",
        "primary_doc_description": null,
        "filing_url": "https://www.sec.gov/Archives/edgar/data/320193/000114036126042798/0001140361-26-042798-index.htm",
        "items": [
            "8.01",
            "9.01"
        ],
        "item_sections": [
            {
                "item": "8.01",
                "title": "Other Events.",
                "text": "On November 9, 2026, Apple Inc. (“Apple”) consummated the issuance and sale of $500,000,000 aggregate principal amount of its Floating Rate Notes due 2028 (the “2028 Floating Rate Notes”), $750,000,000 aggregate principal amount of its Floating Rate Notes due 2029 (the “2029 Floating Rate Notes”), $1,000,000,000 aggregate principal amount of its 4.650% Notes due 2028 (the “2028 Fixed Rate Notes”), $1,000,000,000 aggregate principal amount of its 4.750% Notes due 2029 (the “2029 Fixed Rate Notes”), $1,000,000,000 aggregate principal amount of its 4.900% Notes due 2031 (the “2031 Fixed Rate Notes”), $1,250,000,000 aggregate principal amount of its 5.100% Notes due 2033 (the “2033 Fixed Rate Notes”) and $2,000,000,000 aggregate principal amount of its 5.350% Notes due 2036 (the “2036 Fixed Rate Notes” and, together with the 2028 Floating Rate Notes, the 2029 Floating Rate Notes, the 2028 Fixed Rate Notes, the 2029 Fixed Rate Notes, the 2031 Fixed Rate Notes and the 2033 Fixed Rate Notes, the “Notes”), pursuant to an underwriting agreement (the “Underwriting Agreement”) dated November 5, 2026 among Apple and Goldman Sachs & Co. LLC, BofA Securities, Inc., Deutsche Bank Securities Inc. and J.P. Morgan Securities LLC, as representatives of the several underwriters named therein.nnThe Notes are being issued pursuant to an indenture, dated as of November 1, 2024 (the “Indenture”), between Apple and The Bank of New York Mellon Trust Company, N.A., as trustee, together with the officer’s certificate, dated November 9, 2026 (the “Officer’s Certificate”), issued pursuant to the Indenture establishing the terms of each series of Notes.nnThe Notes are being issued pursuant to Apple’s Registration Statement on Form S-3 filed with the Securities and Exchange Commission and dated November 1, 2024 (Reg. No. 333-282937) (the “Registration Statement”).nnInterest on the 2028 Floating Rate Notes and the 2029 Floating Rate Notes will be paid quarterly in arrears on February 9, May 9, August 9 and November 9 of each year, beginning on February 9, 2027. Interest on the 2028 Fixed Rate Notes, the 2029 Fixed Rate Notes, the 2031 Fixed Rate Notes, the 2033 Fixed Rate Notes, and the 2036 Fixed Rate Notes will be paid semi-annually in arrears on May 9 and November 9 of each year, beginning on May 9, 2027.nnThe 2028 Floating Rate Notes will mature on November 9, 2028. The 2029 Floating Rate Notes will mature on November 9, 2029. The 2028 Fixed Rate Notes will mature on November 9, 2028. The 2029 Fixed Rate Notes will mature on November 9, 2029. The 2031 Fixed Rate Notes will mature on November 9, 2031. The 2033 Fixed Rate Notes will mature on November 9, 2033. The 2036 Fixed Rate Notes will mature on November 9, 2036.nnThe Notes will be Apple’s senior unsecured obligations and will rank equally with Apple’s other unsecured and unsubordinated debt from time to time outstanding.nnThe foregoing description of the Notes and related agreements is qualified in its entirety by the terms of the Underwriting Agreement, the Indenture and the Officer’s Certificate (including the forms of the Notes). Apple is furnishing the Underwriting Agreement and the Officer’s Certificate (including the forms of the Notes) attached hereto as Exhibits 1.1 and 4.1 through 4.8, respectively, and they are incorporated herein by reference. The Indenture is filed as Exhibit 4.1 to the Registration Statement. An opinion regarding the legality of the Notes is filed as Exhibit 5.1, and is incorporated by reference into the Registration Statement; and a consent relating to the incorporation of such opinion is incorporated by reference into the Registration Statement and is filed as Exhibit 23.1 by reference to its inclusion within Exhibit 5.1."
            },
            {
                "item": "9.01",
                "title": "Financial Statements and Exhibits.",
                "text": "(d)nnExhibits.nn2nnExhibitnnNumbernnExhibit Descriptionnn1.1nnUnderwriting Agreement, dated November 5, 2026, among Apple Inc. and Goldman Sachs & Co. LLC, BofA Securities, Inc., Deutsche Bank Securities Inc. and J.P. Morgan Securities LLC, as representatives of the several underwriters named thereinnn4.1nnOfficer’s Certificate of Apple Inc., dated November 9, 2026nn4.2nnForm of Global Note representing the 2028 Floating Rate Notes (included in Exhibit 4.1)nn4.3nnForm of Global Note representing the 2029 Floating Rate Notes (included in Exhibit 4.1)nn4.4nnForm of Global Note representing the 2028 Fixed Rate Notes (included in Exhibit 4.1)nn4.5nnForm of Global Note representing the 2029 Fixed Rate Notes (included in Exhibit 4.1)nn4.6nnForm of Global Note representing the 2031 Fixed Rate Notes (included in Exhibit 4.1)nn4.7nnForm of Global Note representing the 2033 Fixed Rate Notes (included in Exhibit 4.1)nn4.8nnForm of Global Note representing the 2036 Fixed Rate Notes (included in Exhibit 4.1)nn5.1nnOpinion of Latham & Watkins LLPnn23.1nnConsent of Latham & Watkins LLP (included in the opinion filed as Exhibit 5.1)nn104nnInline XBRL for the cover page of this Current Report on Form 8-Knn3"
            }
        ],
        "exhibits": [
            {
                "number": "1.1",
                "description": "Underwriting Agreement, dated November 5, 2026, among Apple Inc. and Goldman Sachs & Co. LLC, BofA Securities, Inc., Deutsche Bank Securities Inc. and J.P. Morgan Securities LLC, as representatives of the several underwriters named therein"
            },
            {
                "number": "4.1",
                "description": "Officer’s Certificate of Apple Inc., dated November 9, 2026"
            },
            {
                "number": "4.2",
                "description": "Form of Global Note representing the 2028 Floating Rate Notes (included in Exhibit 4.1)"
            },
            {
                "number": "4.3",
                "description": "Form of Global Note representing the 2029 Floating Rate Notes (included in Exhibit 4.1)"
            },
            {
                "number": "4.4",
                "description": "Form of Global Note representing the 2028 Fixed Rate Notes (included in Exhibit 4.1)"
            },
            {
                "number": "4.5",
                "description": "Form of Global Note representing the 2029 Fixed Rate Notes (included in Exhibit 4.1)"
            },
            {
                "number": "4.6",
                "description": "Form of Global Note representing the 2031 Fixed Rate Notes (included in Exhibit 4.1)"
            },
            {
                "number": "4.7",
                "description": "Form of Global Note representing the 2033 Fixed Rate Notes (included in Exhibit 4.1)"
            },
            {
                "number": "4.8",
                "description": "Form of Global Note representing the 2036 Fixed Rate Notes (included in Exhibit 4.1)"
            },
            {
                "number": "5.1",
                "description": "Opinion of Latham & Watkins LLP"
            },
            {
                "number": "23.1",
                "description": "Consent of Latham & Watkins LLP (included in the opinion filed as Exhibit 5.1)"
            },
            {
                "number": "104",
                "description": "Inline XBRL for the cover page of this Current Report on Form 8-K"
            }
        ]
    }
}
```


## Related APIs

- [Financial News API for Stocks, ETFs, Mutual Funds &amp; Indices](https://developers.finimpulse.com/v1/news/)
- [Corporate Earnings &amp; IPO Calendar API](https://developers.finimpulse.com/v1/events/tickers/)
- [Profiles API for Companies, ETFs &amp; Mutual Funds](https://developers.finimpulse.com/v1/profile/)
- [Historical Prices API for Stocks, ETFs, Mutual Funds &amp; Indices](https://developers.finimpulse.com/v1/histories/)

## Related Resources

- [API Sandbox](https://developers.finimpulse.com/sandbox/)
- [MCP Server](https://developers.finimpulse.com/model-context-protocol/)
- [Glossary](https://finimpulse.com/glossary/)
- [API Pricing](https://finimpulse.com/api/pricing/)

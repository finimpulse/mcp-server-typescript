---
title: Institutional &amp; Insider Ownership API for Stocks
created: 2026-01-13
updated: 2026-12-15
endpoint: POST v1/holders/general
auth: Bearer Token
---

# Institutional &amp; Insider Ownership API for Stocks

Returns a high-level ownership snapshot for an asset, focused on institutional and insider holdings where available.

**Available via:** [REST API](https://developers.finimpulse.com/) · [MCP](https://developers.finimpulse.com/model-context-protocol/)

This endpoint is primarily relevant for **stocks** and returns insider and institutional ownership percentages, the number of institutions, and aggregated insider transaction flow metrics.

For **ETFs** and **mutual funds**, most ownership fields are not applicable and are returned as *null*.

Access this endpoint directly via the REST API using an API key, or through the [MCP server](https://finimpulse.com/mcp-server/?utm_source=chatgpt.com) in Claude, ChatGPT, Cursor, and other compatible AI applications. Paid [plans](https://finimpulse.com/api/pricing/) start at $20/month with annual billing.

## Other Ownership &amp; Insider Data APIs

For detailed institutional holdings, fund ownership, and insider activity, see these related endpoints:

- [**Institutional Holders API**](https://developers.finimpulse.com/v1/holders/institutional/) — Retrieve institutional holders of a stock, including reported positions, ownership percentages, and estimated values.
- [**Mutual Fund &amp; ETF Holders API**](https://developers.finimpulse.com/v1/holders/mutual-funds/) — Identify mutual funds and ETFs holding a particular stock, including position sizes and ownership percentages.
- [**Insider Roster &amp; Activity API**](https://developers.finimpulse.com/v1/holders/insiders/) — Access recent insider activity, reported positions, and insider roles.
- [**Insider Transactions API**](https://developers.finimpulse.com/v1/holders/insiders-transactions/) — Retrieve detailed insider transaction histories, including share counts, transaction values, and ownership details.

## When to Use This Endpoint
- Display a quick ownership snapshot on an equity profile page.
- Support ownership-focused screening or filters (e.g., “high institutional ownership”).
- Provide context for liquidity/positioning signals in analytics (institutional share, insider flow).
- Power **Holders** modules (as a top-level summary), alongside the more detailed holders endpoints.

## Request Parameters
**POST** `v1/holders/general` 

- **symbol**   
     `string` *(required)* — Asset identifier (ticker symbol).
- **tag**   
     `string` *(optional)* — User-defined identifier for the task (max 255 characters). It is returned in the response data object, allowing you to match results with the corresponding request. It does not affect API processing or filtering logic.


### Example Request


```bash
curl --location "https://api.finimpulse.com/v1/holders/general" \
  --header "Content-Type: application/json" \
  --header "Authorization: Bearer <API_TOKEN>" \
  -d '{
      "symbol": "NVDA",
      "tag": "just tag"
  }'
```


```clike
using System.Net.Http;
using System.Net.Http.Headers;
using System.Text;

var client = new HttpClient();
var url = "https://api.finimpulse.com/v1/holders/general";

client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", "<API_TOKEN>");
client.DefaultRequestHeaders.Accept.Add(new MediaTypeWithQualityHeaderValue("application/json"));

var json = @"{
    ""symbol"": ""NVDA"",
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
  CURLOPT_URL => "https://api.finimpulse.com/v1/holders/general",
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_CUSTOMREQUEST => "POST",
  CURLOPT_HTTPHEADER => [
    "Content-Type: application/json",
    "Authorization: Bearer <API_TOKEN>"
  ],
  CURLOPT_POSTFIELDS => json_encode(
[
      "symbol" => "NVDA",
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

url = "https://api.finimpulse.com/v1/holders/general"
headers = {
    "Content-Type": "application/json",
    "Authorization": "Bearer <API_TOKEN>"
}
data = {
    "symbol": "NVDA",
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
    "symbol": "NVDA",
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

const req = https.request('https://api.finimpulse.com/v1/holders/general', options, (res) => {
  let body = '';
  res.on('data', chunk => body += chunk);
  res.on('end', () => console.log(JSON.stringify(JSON.parse(body), null, 2)));
});

req.on('error', (e) => console.error(e));
req.write(data);
req.end();
```


## Response
Returns a single object with the ownership summary fields.

- **symbol**   
     `string` — Asset identifier (ticker symbol).
- **insiders_percent_held**   
     `number` — Percentage of shares held by insiders.
- **institutions_percent_held**   
     `number` — Percentage of shares held by institutions.
- **institutions_float_percent_held**   
     `number` — Percentage of float shares held by institutions.
- **institutions_count**   
     `integer` — Number of institutional holders.
- **buy_info_shares**   
     `integer` — Total shares bought by insiders.
- **sell_info_shares**   
     `integer` — Total shares sold by insiders.
- **net_info_shares**   
     `integer` — Net insider shares (buys - sells).
- **net_percent_insider_shares**   
     `number` — Net insider shares, as a fraction of total insider shares.
- **total_insider_shares**   
     `integer` — Total insider shares held.


### Example Response


```json
{
    "result": {
        "symbol": "NVDA",
        "insiders_percent_held": 0.03983999,
        "institutions_percent_held": 0.70805,
        "institutions_float_percent_held": 0.73743,
        "institutions_count": 7503,
        "buy_info_shares": 61772597,
        "sell_info_shares": 3148137,
        "net_info_shares": 58624460,
        "net_percent_insider_shares": 0.065,
        "total_insider_shares": 964127936
    }
}
```


## Notes
- Percent values are returned as fractions (e.g., 0.69359 = 69.359%).
- Full definitions are maintained in the [**Glossary**](https://finimpulse.com/glossary/).

## Related Resources

- [API Sandbox](https://developers.finimpulse.com/sandbox/)
- [MCP Server](https://developers.finimpulse.com/model-context-protocol/)
- [Glossary](https://finimpulse.com/glossary/)
- [API Pricing](https://finimpulse.com/api/pricing/)

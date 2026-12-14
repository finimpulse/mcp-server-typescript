---
title: User Account &amp; Plan Data
created: 2026-04-16
updated: 2026-11-20
endpoint: GET v1/appendix/user_data
auth: Bearer Token
---

# User Account &amp; Plan Data

Returns account details for the authenticated user, including the current plan, monthly request quota, rate limit, and extra usage status. 

The user data endpoint returns information about the account that owns the API token used in the request. Requests to this endpoint are free and do not count toward your monthly allowance.

Use this endpoint to check the remaining requests for the current billing period, monitor extra usage, or verify which token is being used. To view your API activity in the web app, see the [Usage History page guide](https://finimpulse.com/help/api-usage/).

## Request

**GET** `v1/appendix/user_data` 


### Example Request


```bash
curl --location "https://api.finimpulse.com/v1/appendix/user_data" \
  --header "Content-Type: application/json" \
  --header "Authorization: Bearer <API_TOKEN>"
```


```clike
using System.Net.Http;
using System.Net.Http.Headers;
using System.Text;

var client = new HttpClient();
var url = "https://api.finimpulse.com/v1/appendix/user_data";

client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", "<API_TOKEN>");
client.DefaultRequestHeaders.Accept.Add(new MediaTypeWithQualityHeaderValue("application/json"));

var response = await client.GetAsync(url);
var result = await response.Content.ReadAsStringAsync();
Console.WriteLine(result);
```


```php
<?php
$curl = curl_init();

curl_setopt_array($curl, [
  CURLOPT_URL => "https://api.finimpulse.com/v1/appendix/user_data",
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_HTTPHEADER => [
    "Content-Type: application/json",
    "Authorization: Bearer <API_TOKEN>"
  ]
]);

$response = curl_exec($curl);
curl_close($curl);

echo $response;
```


```python
import urllib.request
import json

url = "https://api.finimpulse.com/v1/appendix/user_data"
headers = {
    "Content-Type": "application/json",
    "Authorization": "Bearer <API_TOKEN>"
}

req = urllib.request.Request(url, headers=headers, method="GET")

with urllib.request.urlopen(req) as response:
    result = json.loads(response.read().decode("utf-8"))
    print(result)
```


```javascript
const https = require('https');

const options = {
  method: 'GET',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer <API_TOKEN>'
  }
};

const req = https.request('https://api.finimpulse.com/v1/appendix/user_data', options, (res) => {
  let body = '';
  res.on('data', chunk => body += chunk);
  res.on('end', () => console.log(JSON.stringify(JSON.parse(body), null, 2)));
});

req.on('error', (e) => console.error(e));
req.end();
```


## Response

### Account


- **account**   
     `string` — Email address associated with the user account.
- **token**   
     `string` — Name of the API token used in the request. Returns `default` when the default token is used.
- **balance**   
     `number` — Current account balance in USD.
- **billing_mode**   
     `string` — Billing model of the account (e.g., subscription).


### Plan


- **plan_data**   
     `object` — Current plan details.
- **name**   
     `string` — Plan name.
- **slug**   
     `string` — Plan identifier.
- **rate_limit_per_minute**   
     `integer` — Maximum number of requests allowed per minute on the plan.


### Monthly Quota


- **quota**   
     `object` — Monthly request allowance for the current billing period.
- **limit**   
     `integer` — Number of requests included in the monthly allowance.
- **used**   
     `integer` — Number of requests used in the current billing period.
- **remaining**   
     `integer` — Number of requests remaining in the current billing period.
- **window_start**   
     `string` — Start of the current billing period (ISO 8601).
- **reset_at**   
     `string` — Date and time when the allowance renews (ISO 8601).


### Extra Usage


- **extra_usage**   
     `object` — Extra usage settings and usage for the current billing period.
- **supported**   
     `boolean` — Whether extra usage is available on the current plan.
- **enabled**   
     `boolean` — Whether extra usage is enabled.
- **blocked_reason**   
     `string or null` — Reason why extra requests are blocked. `null` if they are not blocked.
- **price_per_1000**   
     `number` — Price per 1,000 extra requests, in USD.
- **used_requests**   
     `integer` — Number of extra requests used in the current billing period.
- **estimated_cost_usd**   
     `number` — Estimated cost of extra usage for the current billing period, in USD.


### Example Response


```json
{
        {
            "account": "example@mail.com",
            "token": "<default>",
            "balance": 0,
            "billing_mode": "subscription",
            "plan_data": {
                "name": "Professional Annual",
                "slug": "api-professional-annual",
                "rate_limit_per_minute": 1000
            },
            "quota": {
                "limit": 1000000,
                "used": 96,
                "remaining": 999904,
                "window_start": "2026-11-12T14:48:37Z",
                "reset_at": "2026-12-12T14:48:37Z"
            },
            "extra_usage": {
                "supported": true,
                "enabled": true,
                "blocked_reason": null,
                "price_per_1000": 0.99,
                "used_requests": 0,
                "estimated_cost_usd": 0
            }
        }
    ]
}
```


## Related Resources

- [FinImpulse API Introduction](https://developers.finimpulse.com/intro/)
- [API Authentication](https://developers.finimpulse.com/authentication/)
- [API Dashboard](https://developers.finimpulse.com/api-dashboard/)
- [API Errors &amp; Status Codes](https://developers.finimpulse.com/errors/)
- [API Pricing](https://finimpulse.com/api/pricing/)

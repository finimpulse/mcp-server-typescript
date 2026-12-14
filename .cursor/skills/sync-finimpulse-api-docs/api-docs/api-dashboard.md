---
title: API Dashboard
created: 2026-11-20
updated: 2026-11-20
---

# API Dashboard

Guide to the FinImpulse API Dashboard: API tokens, IP whitelisting, Playground, MCP setup, and extra usage. 

The FinImpulse API Dashboard allows you to create and manage API tokens, send API requests in the Playground, connect AI clients, monitor usage and errors, and manage billing. It is available at [app.finimpulse.com](https://app.finimpulse.com/).

## API Keys &amp; Access

The FinImpulse API uses [Bearer authentication](https://developers.finimpulse.com/authentication/), so each request must include an API token. You can find and manage your tokens on the [API Keys](https://app.finimpulse.com/developer/settings) page.

The following token types are available:

**Token****Description**Default TokenThe main production token, created automatically with your account. Can be regenerated, in which case the old token stops working immediately. Supports IP whitelisting.Additional TokensCustom production tokens. Each token is displayed only once, when you create it, and cannot be regenerated. Supports an optional expiration date and IP whitelisting. 

If you lose an additional token, revoke it and create a new one.

Sandbox TokenA fixed token for testing your integration in the [Sandbox](https://developers.finimpulse.com/sandbox/). The token is always visible, cannot be regenerated, and does not support IP whitelisting.

For step-by-step instructions, see the [API Tokens Management &amp; Security guide](https://finimpulse.com/help/api-tokens/).

### IP Whitelist

By default, tokens can be used from any IP address, but you can set up an IP whitelist for any token except the Sandbox one. Requests from other addresses are then rejected with HTTP 403 and internal status code 40300 (Access forbidden), even if the token is valid.

To set up the whitelist, press the IP Whitelist button next to a token, then enter an IP address or press My IP to add the address of your current device. You can add up to 50 addresses per token.

![API Keys page showing the Default Token, Sandbox API Token, and API Tokens sections, with arrows pointing to the IP Whitelist button and the IP Whitelist column.](https://developers.finimpulse.com/wp-content/uploads/2026/11/api-tokens-ip-whitelist-1024x750.webp)

Use IP whitelisting only with static IP addresses, such as those of your production servers. If an address changes, requests from the new address are rejected until you update the whitelist.

## API Playground

The [API Playground](https://app.finimpulse.com/developer/playground) lets you build and send requests to any FinImpulse API endpoint from the browser and inspect the live response. You can set parameters in a form or edit the JSON request body directly, then copy the request as code for your integration.

![API Playground page showing a Search (lite) request with the default API key, the request body preview, and the JSON response with API status 20000 OK.](https://developers.finimpulse.com/wp-content/uploads/2026/11/api-playground-1024x752.webp)

To send a request:

1. **Select an endpoint in the Endpoint list**. The request method and URL are displayed below it.
2. **Check the API key**. The default token is selected automatically. To use another token, select it in the API key list. Note that Playground requests are sent from FinImpulse servers, so a token with an IP whitelist can be rejected.
3. **Fill in the parameters**. Filters, sorting, pagination, and other settings are available under Optional parameters.
4. **Press Send request**. The JSON response appears in the Response panel.

The Request body preview section shows the request body built from the parameters. To change the request body directly, press Edit JSON.

To get the request as code, press Code example, select a language, optionally insert your API key, and press Copy code. The key is used only in the generated code and is not saved or sent anywhere.

Playground requests are sent to the production API. Each request counts toward your monthly allowance and is billed like any other API request, including extra usage. The Sandbox token is not available in the Playground.

## MCP Server Setup 

The [MCP Setup](https://app.finimpulse.com/developer/mcp) page provides step-by-step instructions for connecting the FinImpulse MCP server to AI clients, such as Claude, ChatGPT, Cursor, and VS Code. For each client, the page shows the setup steps and a configuration you can copy.

For details, see [Financial Data MCP Server Overview](https://developers.finimpulse.com/model-context-protocol/) and [Supported MCP Clients &amp; Setup](https://developers.finimpulse.com/mcp-clients/).

## Extra Usage &amp; Spending Limits

Each plan has its own monthly allowance and rate for additional requests (see [API Pricing](https://finimpulse.com/api/pricing/)). Extra usage lets you keep sending API requests even after your plan’s allowance is exhausted. It is available on all paid plans and can be managed on the [Billing &amp; Payments](https://app.finimpulse.com/developer/billing) page.

![Billing &amp; Payments page showing the current subscription, the Extra usage section with extra usage enabled and Unlimited extra usage selected, and the payment history table.](https://developers.finimpulse.com/wp-content/uploads/2026/11/api-billing-extra-usage-1024x747.webp)

You can choose one of three settings:

- **Disabled**: once you use up your allowance, further requests are rejected with HTTP 429 and internal status code 42902 (Monthly quota exceeded) until the allowance renews.
- **Enabled with a monthly spending limit**: your card is charged for every full 1,000 requests above the allowance until the limit is reached. After that, requests are rejected with status code 42902.
- **Enabled without a limit (default)**: your card is charged for every full 1,000 requests above the allowance, with no cap.

## Related Resources

- [FinImpulse API Introduction](https://developers.finimpulse.com/intro/)
- [API Authentication](https://developers.finimpulse.com/authentication/)
- [API Sandbox](https://developers.finimpulse.com/sandbox/)
- [API Errors &amp; Status Codes](https://developers.finimpulse.com/errors/)
- [Financial Data MCP Server](https://developers.finimpulse.com/model-context-protocol/)
- [API Pricing](https://finimpulse.com/api/pricing/)
- [FinImpulse Dashboard Guides](https://finimpulse.com/help/)

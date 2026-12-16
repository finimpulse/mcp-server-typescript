# FinImpulse MCP Server

[![M8ven Verified](https://m8ven.ai/badge/mcp/finimpulse-mcp-server-typescript-y3wojw?variant=verified&v=5e5fb67c56144db9d02973a3c1fb7fa4)](https://m8ven.ai/mcp/finimpulse-mcp-server-typescript-y3wojw?s=readme)

A [Model Context Protocol (MCP)](https://modelcontextprotocol.io/) server that provides structured financial market data to AI systems and development tools through the [FinImpulse API](https://finimpulse.com/api/).

It allows AI systems to access FinImpulse data — including stocks, ETFs, mutual funds, fundamentals, and market indicators — using a standardized MCP interface. The server acts as a bridge between the FinImpulse API and any MCP-compatible client, enabling LLMs and automation tools to retrieve financial data in a consistent format without building custom integrations.

> **Hosted server available.** You can connect any Streamable HTTP MCP client directly to `https://mcp.finimpulse.com/mcp` and authenticate via OAuth — no API token setup required. See [Quick Start](#quick-start) below.

## How It Works

```
AI Client (Claude / ChatGPT / Cursor / ...)
        ↓
   MCP Server
        ↓
  FinImpulse API
        ↓
  Financial Data
```

The MCP server translates tool calls from AI clients into FinImpulse API requests and returns structured responses that AI models can interpret. This architecture allows AI tools to access financial datasets without implementing direct API integrations.

## Key Features

- Structured financial market data via MCP
- Global coverage of stocks, ETFs, and mutual funds
- Standardized tools for AI agents and developer environments
- Compatible with major MCP clients and AI platforms

## Use Cases

- AI investment assistants
- Automated financial research workflows
- AI-assisted financial dashboards
- Trading assistants
- Portfolio analysis tools
- Developer environments retrieving market data

**Example prompt** — once connected, an AI system can retrieve financial data using natural language:

> Compare Microsoft and Google in terms of revenue growth and profitability.

## Requirements

You can use FinImpulse MCP in two ways:

- **Hosted (recommended):** no requirements other than a [FinImpulse account](https://app.finimpulse.com). Authentication is handled via OAuth in the browser — no manual API token management.
- **Local (stdio):** [Node.js](https://nodejs.org/) 18+ and a FinImpulse API token (obtain it in the [FinImpulse Dashboard](https://app.finimpulse.com/developer/settings)).

## Quick Start

There are two ways to connect: use the hosted server at `https://mcp.finimpulse.com/mcp` (Streamable HTTP + OAuth), or run the server locally via `npx`.

---

### Option 1 — Hosted server (OAuth)

The FinImpulse-hosted MCP endpoint is available at:

```
https://mcp.finimpulse.com/mcp
```

It uses the [Streamable HTTP](https://modelcontextprotocol.io/specification/2025-03-26/basic/transports#streamable-http) transport and OAuth 2.0 — when you first connect, your MCP client will open a browser window to authorize access against your FinImpulse account. The client then stores the access token and forwards it automatically on every request. No API token needs to be configured by hand.

#### Cursor

Open `~/.cursor/mcp.json` (global) or `.cursor/mcp.json` (project-level) and add:

```json
{
  "mcpServers": {
    "finimpulse": {
      "url": "https://mcp.finimpulse.com/mcp"
    }
  }
}
```

#### VS Code (Copilot)

Open the `mcp.json` configuration file: run **MCP: Open User Configuration** from the **Command Palette** to make the server available in all workspaces, or create `.vscode/mcp.json` in the workspace folder to use it only in the current project. Add the following configuration to the file:

```json
{
  "servers": {
    "finimpulse": {
      "type": "http",
      "url": "https://mcp.finimpulse.com/mcp"
    }
  }
}
```

#### Claude Desktop

Claude Desktop does not yet speak Streamable HTTP natively. Bridge through `mcp-remote`, which handles the OAuth flow in your browser and forwards requests over stdio:

```json
{
  "mcpServers": {
    "finimpulse": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "https://mcp.finimpulse.com/mcp"]
    }
  }
}
```

#### ChatGPT

In the ChatGPT web app go to **Plugins → Add → Add custom MCP server** and enter the following:

- Name: `FinImpulse`
- Connection: Server URL, `https://mcp.finimpulse.com/mcp`
- Authentication: OAuth

#### Devin Desktop (Windsurf) / Cline / other Streamable-HTTP clients

Any MCP client that supports the Streamable HTTP transport can use the URL directly:

```
https://mcp.finimpulse.com/mcp
```

For clients that only support stdio, use the `mcp-remote` bridge shown in the Claude Desktop example.

---

### Option 2 — Local (stdio via npx)

If you prefer to run the server in-process on your machine, use the npm package. You'll need a FinImpulse API token from the [FinImpulse Dashboard](https://app.finimpulse.com/developer/settings).

#### Claude Desktop

Open `claude_desktop_config.json`:

- macOS: `~/Library/Application Support/Claude/claude_desktop_config.json`
- Windows: `%APPDATA%\Claude\claude_desktop_config.json`
- Linux: `~/.config/Claude/claude_desktop_config.json`

Add the server configuration:

```json
{
  "mcpServers": {
    "finimpulse": {
      "command": "npx",
      "args": ["-y", "finimpulse-mcp-server"],
      "env": {
        "API_TOKEN": "your-api-token"
      }
    }
  }
}
```

#### Claude Code

```bash
claude mcp add finimpulse -e API_TOKEN=your-api-token -- npx -y finimpulse-mcp-server
```

To verify the connection, run:

```bash
claude mcp list
```

#### Cursor

Open `~/.cursor/mcp.json` (global) or `.cursor/mcp.json` (project-level) and add:

```json
{
  "mcpServers": {
    "finimpulse": {
      "command": "npx",
      "args": ["-y", "finimpulse-mcp-server"],
      "env": {
        "API_TOKEN": "your-api-token"
      }
    }
  }
}
```

#### Devin Desktop (Windsurf)

Open `mcp_config.json`:

- macOS: `~/.config/devin/mcp_config.json`
- Windows: `%APPDATA%\devin\mcp_config.json`
- Linux: `~/.config/devin/mcp_config.json`

Add the server configuration:

```json
{
  "mcpServers": {
    "finimpulse": {
      "command": "npx",
      "args": ["-y", "finimpulse-mcp-server"],
      "env": {
        "API_TOKEN": "your-api-token"
      }
    }
  }
}
```

#### VS Code (Copilot)

Open the `mcp.json` configuration file: run **MCP: Open User Configuration** from the **Command Palette** to make the server available in all workspaces, or create `.vscode/mcp.json` in the workspace folder to use it only in the current project. Add the following configuration to the file:

```json
{
  "servers": {
    "finimpulse": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "finimpulse-mcp-server"],
      "env": {
        "API_TOKEN": "your-api-token"
      }
    }
  }
}
```

#### Antigravity CLI

```bash
agy mcp add -e API_TOKEN=your-api-token finimpulse -- npx -y finimpulse-mcp-server
```

#### Cline

Open the Cline panel, click the **MCP Servers** icon, go to the **Configure** tab, and select **Configure MCP Servers** to open the configuration file. Add the following configuration:

```json
{
  "mcpServers": {
    "finimpulse": {
      "command": "npx",
      "args": ["-y", "finimpulse-mcp-server"],
      "env": {
        "API_TOKEN": "your-api-token"
      }
    }
  }
}
```

#### Any MCP-Compatible Client (stdio)

For clients that support stdio only, configure the client to launch the server with the following parameters, replacing `your-api-token` with your FinImpulse API token:

- Command: `npx`
- Arguments: `-y finimpulse-mcp-server`
- Environment variable: `API_TOKEN=your-api-token`

## Available Tools

The server exposes 46 tools (45 data tools plus `get_api_docs`) across 11 functional groups.

### Search & Discovery

| Tool | Description |
|------|-------------|
| `get_search` | Cross-asset search for stocks, ETFs, and mutual funds. Powers ticker autocomplete and discovery flows. |
| `get_search_lite` | Lightweight cross-asset search with a focused field set: core identification, current pricing, and key performance metrics. |
| `get_market_index` | Search ~39,000 global market indices with latest close, daily change, 52-week range, and one-year return. |
| `get_sec_filings_cik` | Look up the SEC CIK, official name, tickers, and EDGAR link for a filer by name, ticker, or CIK. |

### Price Data & Exchange Rates

| Tool | Description |
|------|-------------|
| `get_market_price` | Current market price snapshot: pre-market, regular, and post-market session prices for US-listed assets, plus the latest traded price. |
| `get_us_stocks_quotes` | Best bid and ask prices and sizes for US stocks and ETFs over the last 24 hours. |
| `get_us_stocks_trades` | Individual trades with price, size, and initiating side when available for US stocks and ETFs over the last 24 hours. |
| `get_us_stocks_ohlcv` | 1-second, 1-minute, and 1-hour OHLCV candles for US stocks and ETFs over the last 24 hours. |
| `get_us_stocks_ohlcv_history` | Historical 1-second, 1-minute, 1-hour, and daily OHLCV candles for US stocks and ETFs from 2023-03-28. |
| `get_histories` | Historical time-series: prices, dividends, splits, and capital gains with configurable date range and interval. |
| `get_histories_currencies` | Historical forex exchange rates (OHLC) for currency pairs with configurable date range and interval. |

### Asset Summary & Profile

| Tool | Description |
|------|-------------|
| `get_summary` | Comprehensive single-call snapshot: identity, market data, fundamentals, ownership, analyst coverage, and fund metrics. |
| `get_summary_lite` | Focused snapshot of key identification, market, and fundamental data with a configurable field selection. |
| `get_profile` | Asset profile and descriptive metadata: identity, classification, governance, and fund-specific attributes. |

### News, Events & Calendars

| Tool | Description |
|------|-------------|
| `get_news` | Latest news and press releases with headlines, descriptions, related tickers, and provider info. |
| `get_sec_filings_events` | SEC filing events: filing dates, form types (10-K, 8-K, ...), document metadata, and source URLs. |
| `get_sec_filings_current_reports` | Item text and exhibit descriptions from one SEC Form 8-K or 8-K/A filing. |
| `get_events_tickers` | Past and upcoming corporate events: earnings (EPS estimate/actual/surprise) and IPOs. |
| `get_market_calendars` | Macroeconomic release calendar: indicator releases by country with actual, prior, and originally reported values. |

### Analyst & Earnings Data

| Tool | Description |
|------|-------------|
| `get_analysis_analysts` | Analyst coverage records per analyst: scores, ratings, sentiment, price targets, and announcement dates. |
| `get_analysis_earnings` | Earnings and estimate data: EPS actuals, earnings vs. revenue, EPS trends, revisions, and growth metrics. |
| `get_analysis_recommendations` | Analyst recommendation breakdown over time: Strong Buy, Buy, Hold, Sell, and Strong Sell counts per period. |
| `get_analysis_upgrades_downgrades` | Analyst rating action feed: upgrades, downgrades, reiterations, and price target changes with from/to grades. |

### Ownership & Insider Data

| Tool | Description |
|------|-------------|
| `get_holders_general` | High-level ownership snapshot: institutional and insider holdings percentages. |
| `get_holders_institutional` | Paginated list of institutional holders with position size, percent held, and value. |
| `get_holders_mutual_funds` | Mutual funds and ETFs that hold a given stock. |
| `get_holders_insiders` | Insider transaction records: actions, roles, and reported positions. |
| `get_holders_insiders_transactions` | Detailed insider transactions with share counts, values, and filer identity. |
| `get_sec_filings_insider_transactions` | Record-level SEC Form 4 / 4/A data for one filing: insider transactions and holdings, transaction codes, ownership after the transaction, footnotes. |
| `get_sec_filings_institutional_holdings` | Portfolio positions and underlying filing rows from one investment manager's SEC Form 13F filing. |
| `get_sec_filings_beneficial_ownership` | Reporting persons, beneficial ownership, and voting and dispositive power from one SEC Schedule 13D or 13G filing. |

### Financial Statements & Valuation

| Tool | Description |
|------|-------------|
| `get_financials_income_statement` | Detailed Income Statement: revenue, expenses, net income (annual/quarterly/trailing). |
| `get_sec_filings_revenue_segments` | Revenue and operating income by product, operating segment, and region from one SEC Form 10-K or 10-Q filing. |
| `get_financials_balance_sheet` | Balance Sheet: financial position and capital structure snapshot. |
| `get_financials_cash_flow` | Cash Flow Statement: operating, investing, and financing cash flows. |
| `get_financials_valuation_measures` | Valuation Measures: P/E, EV/EBITDA, P/B, and related metrics. |
| `get_metrics` | Dividend data, returns, profitability, growth, leverage, and business quality metrics. Primarily applicable to stocks. |

### Statistics, Performance & Risk

| Tool | Description |
|------|-------------|
| `get_statistics_general` | Key statistics and performance indicators: valuation, dividends, risk, trailing returns. |
| `get_statistics_risks` | Risk-adjusted performance metrics (Alpha, Beta, Sharpe, Treynor, R-squared) across 3y/5y/10y horizons. |
| `get_statistics_annual_returns` | Historical annual total returns by calendar year with quarterly breakdowns. |

### ETF & Fund Holdings

| Tool | Description |
|------|-------------|
| `get_holdings_general` | Portfolio composition and holdings-level aggregates: asset allocation, sector exposure. |
| `get_holdings_top_holdings` | Top holdings list with ticker, name, and weight as % of total net assets. |
| `get_holdings_history_dates` | Available historical holdings reporting dates for an ETF. Use before `get_holdings_history`. |
| `get_holdings_history` | Full ETF holdings composition (shares, weight, market value) on a historical reporting date. |

### Macroeconomic Data

| Tool | Description |
|------|-------------|
| `get_macro_economics` | Annual country-level macroeconomic indicators (GDP, inflation, rates, trade, government finances). Source: OECD. |

### API Documentation

| Tool | Description |
|------|-------------|
| `get_api_docs` | FinImpulse API documentation from [developers.finimpulse.com](https://developers.finimpulse.com) as markdown: units (fraction vs percent), field meanings, request parameters. Lists all documented pages with the tool that calls each one when called without an endpoint. Does not use API quota or a token. |

Units differ between endpoints (for example, `dividend_yield` is a fraction in `get_summary` and a percent in `get_metrics`). Responses of endpoints whose docs page has a "Units and Formats" section (`get_summary`, `get_summary_lite`, `get_metrics`, `get_search`, `get_search_lite`, `get_profile`, `get_histories`, `get_sec_filings_insider_transactions`, `get_sec_filings_institutional_holdings`, `get_sec_filings_revenue_segments`, `get_us_stocks_quotes`, `get_us_stocks_trades`, `get_us_stocks_ohlcv`, `get_us_stocks_ohlcv_history`) therefore end with a short note that names the docs page and asks the model to check units with `get_api_docs` before stating percentages or ratios. Validation errors point to the request parameters section of the docs page in the same way.

## Configuration

When using the **hosted** server (`https://mcp.finimpulse.com/mcp`) no environment variables are required — your MCP client handles OAuth automatically.

The variables below apply only when running the server **locally** (stdio via `npx` or your own deployment):

| Environment Variable | Required | Description |
|---------------------|----------|-------------|
| `API_TOKEN` | Yes (local stdio) | Your FinImpulse API token |

## Development

```bash
git clone https://github.com/finimpulse/mcp-server-typescript.git
cd mcp-server-typescript
npm install
npm run build
```

Run locally:

```bash
API_TOKEN=your-api-token npm run cli
```

## Security

Keep your API token secure. Never expose API credentials in public repositories. Always store them using environment variables.

## Disclaimer

The AI-powered features and examples provided through FinImpulse MCP are intended for informational and research purposes only. Any insights, summaries, or suggestions generated by AI systems using FinImpulse data should be considered analytical tools, not financial, investment, or trading advice.

FinImpulse does not provide investment recommendations and does not guarantee the accuracy, completeness, or suitability of AI-generated outputs. Users are solely responsible for evaluating any information produced by AI agents or applications built on top of FinImpulse MCP. Financial decisions should always be made based on independent analysis or consultation with qualified financial professionals.

## Learn More

- [FinImpulse API Documentation](https://developers.finimpulse.com)
- [Model Context Protocol](https://modelcontextprotocol.io)

## License

ISC, see [LICENSE](LICENSE).

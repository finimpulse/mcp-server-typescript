---
title: MCP Server for Financial Data
created: 2026-04-21
updated: 2026-12-07
---

# MCP Server for Financial Data

Overview of the FinImpulse MCP Server — how it works, available tools, requirements, and setup references for MCP-compatible AI clients. 

The [FinImpulse](https://finimpulse.com/) MCP Server is an implementation of the [Model Context Protocol](https://modelcontextprotocol.io/) that connects AI clients to the FinImpulse API, available as a hosted endpoint or as a local open-source server.

It translates MCP tool calls into FinImpulse API requests and returns structured financial data in a format that AI models can interpret directly — without custom client-side integrations.

The MCP server is intended for developers and teams building AI-powered applications that require access to structured financial market data. It is compatible with any MCP-supported AI client, including:

- [Claude Desktop](https://developers.finimpulse.com/mcp-clients/#claude-desktop)
- [Claude Code](https://developers.finimpulse.com/mcp-clients/#claude-code)
- [ChatGPT](https://developers.finimpulse.com/mcp-clients/#chatgpt)
- [TypingMind](https://developers.finimpulse.com/mcp-clients/#typingmind)
- [Cursor](https://developers.finimpulse.com/mcp-clients/#cursor)
- [Devin Desktop (Windsurf)](https://developers.finimpulse.com/mcp-clients/#devin-desktop-windsurf)
- [VS Code (Copilot)](https://developers.finimpulse.com/mcp-clients/#vs-code-copilot)
- [Antigravity CLI](https://developers.finimpulse.com/mcp-clients/#antigravity-cli)
- [Cline](https://developers.finimpulse.com/mcp-clients/#cline)

For per-client setup instructions, refer to the [Supported MCP Clients](https://developers.finimpulse.com/mcp-clients/).

The source code is available on [GitHub](http://github.com/finimpulse/mcp-server-typescript).

## How It Works

The server sits between an AI client and the FinImpulse API:

**AI Client → MCP Server → FinImpulse API → Financial Data**

![Diagram illustrating the FinImpulse MCP flow: an AI tool sends a natural language request to the FinImpulse MCP Server, which maps it to API endpoints and forwards a structured API call to the FinImpulse API. The API returns financial data, which is passed back to the AI tool as a structured response.](https://developers.finimpulse.com/wp-content/uploads/2026/04/mcp-flow-1024x523.webp)When an AI client issues a tool call, the MCP server processes the request, queries the appropriate FinImpulse API endpoint, and returns a structured response.

This allows AI agents and development environments to retrieve market prices, financial statements, analyst coverage, ownership and fund holdings data, options, news, corporate events, and macroeconomic indicators through a standardized interface.

## Requirements

FinImpulse MCP supports two connection methods:

- **Hosted:** requires a [FinImpulse account](https://app.finimpulse.com/) only. Authentication is handled via OAuth — no API token setup required.
- **Local (stdio):** requires [Node.js](https://nodejs.org/) 18 or higher and a valid FinImpulse API token (available in the [FinImpulse Dashboard](https://app.finimpulse.com/developer/settings)).

> **Note:** Support for custom MCP servers is defined by each client. Depending on the client, adding a custom MCP server may require a specific subscription plan, account type, or permissions granted by a workspace administrator.

## Available Tools

The server exposes 39 tools across 11 functional groups.

**Tool group****Description**Search &amp; DiscoveryAsset search across stocks, ETFs, mutual funds, and indicesPrice Data &amp; Exchange RatesCurrent market prices, historical prices with dividends, splits, and capital gains, historical currency exchange rates Asset Summary &amp; ProfileConsolidated asset snapshots, company and fund profilesNews, Events &amp; CalendarsFinancial news, SEC filings, earnings and IPO calendars, macroeconomic release calendarAnalyst &amp; Earnings DataEarnings and estimates, recommendation breakdowns, rating changes and price targets, analyst coverageOwnership &amp; Insider DataOwnership snapshots, institutional holders, fund holders, insider rosters and transactions, SEC Form 4 filing data Financial Statements &amp; ValuationIncome statement, balance sheet, cash flow, valuation measures, financial metrics and dividendsStatistics, Performance &amp; RiskKey statistics, risk-adjusted metrics, annual returnsOptions DataExpiration dates, full option chains, single contract snapshots with GreeksETF &amp; Fund HoldingsPortfolio composition, top holdings, historical ETF holdings and reporting datesMacroeconomic DataAnnual country-level macroeconomic indicators## Disclaimer

FinImpulse MCP Server provides access to financial data and analytics via a standardized interface. It does not generate investment recommendations and does not provide financial, investment, or trading advice.

Any outputs produced by AI systems built on top of this server are for informational and research purposes only. Users are solely responsible for evaluating any information generated by AI agents or applications built on top of FinImpulse MCP. Financial decisions should be based on independent analysis or consultation with a qualified financial professional.

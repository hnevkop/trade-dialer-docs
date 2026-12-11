---
title: Use Trade Dialer in AI Assistants (MCP)
description: Connect Claude, ChatGPT, Cursor or VS Code to Trade Dialer's free MCP server to ask whether a stock market is open, its trading hours and its holidays.
---

# Use Trade Dialer in AI Assistants (MCP)

Trade Dialer has a free [Model Context Protocol](https://modelcontextprotocol.io) (MCP) server. Connect it to your AI assistant and ask questions such as:

- "Is the Tokyo Stock Exchange open right now?"
- "When does the DAX open tomorrow, in my time zone?"
- "Can I trade US stocks overnight tonight?"
- "Which markets are closed next Monday for a holiday?"

The assistant answers from the same calendars as the Trade Dialer website, for all 25 exchanges, and links to the matching page, such as [DAX trading hours](https://trade-dialer.com/dax-trading-hours).

## Server URL

```text
https://mcp.trade-dialer.com/mcp
```

| | |
|---|---|
| **Transport** | Streamable HTTP |
| **Authentication** | None: no account, sign-in or API key |
| **Cost** | Free |
| **Rate limit** | About 60 requests per minute per client |
| **MCP Registry** | [`com.trade-dialer/market-hours`](https://registry.modelcontextprotocol.io/v0.1/servers?search=com.trade-dialer/market-hours) |
| **Glama** | [glama.ai/mcp/connectors/com.trade-dialer.mcp/trade-dialer](https://glama.ai/mcp/connectors/com.trade-dialer.mcp/trade-dialer) |

## Setup

Any app that supports remote MCP servers works. Give it the server URL above.

### Claude (web, desktop and mobile)

1. Open **Customize > Connectors** and click **Add custom connector**.
2. Name it *Trade Dialer* and paste the server URL. No sign-in or OAuth settings are needed.
3. Click **Add**. In a chat, turn the connector on from the **+** menu under **Connectors**.

On Team and Enterprise plans, an Owner adds the connector for the organization first. See [Claude's guide](https://claude.com/docs/connectors/custom/add-unlisted).

### Claude Code

```bash
claude mcp add --transport http trade-dialer https://mcp.trade-dialer.com/mcp
```

See [MCP in Claude Code](https://code.claude.com/docs/en/mcp).

### ChatGPT

1. On chatgpt.com, open **Plugins**, click **+** and choose **Add custom MCP server**.
2. Name it *Trade Dialer*, paste the server URL and set authentication to **No authentication**.
3. Confirm, create it as a plugin and install it.

<video controls muted playsinline preload="none" width="100%" poster="/media/chatgpt-demo-poster.jpg" src="/media/chatgpt-demo.mp4">
  Demo: adding Trade Dialer to ChatGPT and asking about NYSE, DAX, Asian markets and Tokyo holidays.
</video>

*Demo (3 min, no sound): adding the server, then asking about the NYSE, the DAX, Asian markets and Tokyo holidays.*

Availability depends on your plan and workspace settings. See [OpenAI's guide](https://developers.openai.com/api/docs/guides/custom-mcp-server).

### Cursor

Add the server to `~/.cursor/mcp.json`, or `.cursor/mcp.json` in a project:

```json
{
  "mcpServers": {
    "trade-dialer": {
      "url": "https://mcp.trade-dialer.com/mcp"
    }
  }
}
```

### VS Code (GitHub Copilot)

Add the server to `.vscode/mcp.json` in your workspace, or run **MCP: Add Server** from the command palette:

```json
{
  "servers": {
    "trade-dialer": {
      "type": "http",
      "url": "https://mcp.trade-dialer.com/mcp"
    }
  }
}
```

## Tools

| Tool | What it answers |
|------|-----------------|
| `get_market_status` | Whether a market is open now, its current session, and the next open or close |
| `get_trading_hours` | Trading hours on a date, with lunch breaks, early closes and US pre-market, after-hours and overnight sessions |
| `get_holidays` | Upcoming holidays and early closes for a market |
| `list_markets` | The 25 exchanges covered, with their indices, time zones and page links |

Markets can be named by exchange (NYSE, XETRA), index (DAX, Nasdaq-100) or city (Tokyo).

## Good to know

- **Times** are in the exchange's local time with their UTC offset, so the assistant can convert them to yours. See [Global Timezones](/timezones).
- **US extended hours** are included: pre-market, after-hours and the [23/5 overnight session](https://trade-dialer.com/overnight-stock-trading).
- **Holidays and early closes** come from the same calendars as the website. See [Market Holidays](/holidays) and [Early Close Days](/early-closes).
- **No prices.** The server answers questions about market hours and status. Index values stay on [trade-dialer.com](https://trade-dialer.com).

The setup steps are also on the website at [trade-dialer.com/mcp-server](https://trade-dialer.com/mcp-server).

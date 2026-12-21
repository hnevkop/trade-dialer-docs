# Trade Dialer: market hours MCP server and docs

[![mcptry](https://mcptry.com/badge/com.trade-dialer/market-hours)](https://mcptry.com/servers/com.trade-dialer/market-hours)

**Is the stock market open?** Trade Dialer's free, remote [Model Context Protocol](https://modelcontextprotocol.io) (MCP) server gives AI assistants live open/closed status, trading hours and holidays for 25 stock exchanges, including US pre-market, after-hours and 23/5 overnight sessions. No account and no API key.

This repository holds the server's public documentation. The server itself runs as a hosted service, so there is nothing to install. It is also the documentation site for [trade-dialer.com](https://trade-dialer.com), a free global stock market tracker.

## MCP server

```text
https://mcp.trade-dialer.com/mcp
```

| | |
|---|---|
| **Transport** | Streamable HTTP (remote) |
| **Authentication** | None: no account, sign-in or API key |
| **Cost** | Free |
| **Access** | Read-only |
| **Rate limit** | About 60 requests per minute per client |
| **MCP Registry** | `com.trade-dialer/market-hours` |

### Tools

| Tool | What it answers |
|------|-----------------|
| `get_market_status` | Whether a market is open now, its current session, and the next open or close |
| `get_trading_hours` | Trading hours on a date, with lunch breaks, early closes and US pre-market, after-hours and overnight sessions |
| `get_holidays` | Holidays and early closes for a market in a date range, with a link to its holiday page and subscribable `.ics` calendar |
| `list_markets` | The 25 exchanges covered, with their indices, time zones and page links |

Markets can be named by exchange (NYSE, XETRA), index (S&P 500, DAX, Nasdaq-100, Sensex) or city (Tokyo). Times come in the exchange's local time with the UTC offset, so the assistant can convert them to yours. Every answer links the matching trade-dialer.com page to cite.

### Configure it

**VS Code (GitHub Copilot):** add this to `.vscode/mcp.json` in your workspace, or run **MCP: Add Server** from the command palette and paste the URL:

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

**Cursor:** add it to `~/.cursor/mcp.json`, or to `.cursor/mcp.json` in a project:

```json
{
  "mcpServers": {
    "trade-dialer": {
      "url": "https://mcp.trade-dialer.com/mcp"
    }
  }
}
```

**Claude Code:**

```bash
claude mcp add --transport http trade-dialer https://mcp.trade-dialer.com/mcp
```

**Claude and ChatGPT:** add a custom connector (in ChatGPT, a custom MCP server) with the URL above and no authentication. Step-by-step instructions: [docs/mcp-server.md](docs/mcp-server.md).

### Use it

Ask in plain language, for example:

- "Is the Tokyo Stock Exchange open right now?"
- "When does the DAX open tomorrow, in my time zone?"
- "Can I trade US stocks overnight tonight?"
- "Which markets are closed next Monday for a holiday?"
- "Is there an early close on the NYSE on Christmas Eve?"

The server answers questions about market hours and status. It doesn't return prices.

## The website

[trade-dialer.com](https://trade-dialer.com) shows the same data for people:

- **Live market status:** which markets are open, closing soon or closed
- **Countdowns:** exactly when a market opens or closes
- **Index values:** major indices such as the S&P 500, DAX and Nikkei 225
- **Holiday calendars:** every exchange's holidays and early closes, also as [calendar subscriptions](https://trade-dialer.com/stock-market-holidays)

| Region | Markets |
|--------|---------|
| **Americas** | NYSE, Nasdaq, Toronto (TSX), Mexico (BMV), Brazil (B3) |
| **Europe** | London (LSE), Frankfurt (Xetra), Paris and Amsterdam (Euronext), Madrid, Milan, Zurich (SIX), Istanbul |
| **Asia-Pacific** | Tokyo (TSE), Shanghai (SSE), Shenzhen (SZSE), Hong Kong (HKEX), Seoul (KRX), Taiwan (TWSE), Mumbai (NSE/BSE), Singapore (SGX) |
| **Middle East, Africa, Oceania** | Riyadh (Tadawul), Johannesburg (JSE), Sydney (ASX) |

## Documentation

**Live site:** [hnevkop.github.io/trade-dialer-docs](https://hnevkop.github.io/trade-dialer-docs)

- [AI Assistants (MCP)](docs/mcp-server.md): set up the MCP server in Claude, ChatGPT, Cursor or VS Code
- [How It Works](docs/how-it-works.md): understanding the application
- [Data Sources & Fallback](docs/data-sources.md): where the market data comes from
- [Markets Directory](docs/markets-directory.md): full list of supported exchanges
- [Global Timezones](docs/timezones.md): trading time zones explained
- [Market Holidays](docs/holidays.md): holiday calendars for all exchanges
- [Trading Hours & Overlaps](docs/market-hours.md): when markets are open at the same time

## Development

This documentation is built with [VitePress](https://vitepress.dev/).

### Prerequisites

- Node.js 18+
- npm

### Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run docs:dev
```

The site will be available at `http://localhost:5173/trade-dialer-docs/`

### Build

```bash
# Build for production
npm run docs:build

# Preview production build
npm run docs:preview
```

## License

MIT
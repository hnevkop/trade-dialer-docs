# How Trade Dialer Works

Trade Dialer is your window into global stock markets. This guide explains how to read the dashboard and make the most of the tool.

## The Dashboard

When you open Trade Dialer, the top of the page answers the main question: how many of the 25 markets are open right now. A 24-hour dial shows the day of the biggest markets, with the next open and close marked, and three counters show what is closing soon, what opens next and when US overnight trading starts.

![Trade Dialer dashboard](/images/dashboard-main.png)

Below sits **Your market**: the market you starred first or, until you star one, a guess from your time zone (DAX in Prague, the S&P 500 in New York). Then comes the list of every market.

![Dashboard overview](/images/dashboard-overview.png)

### Views

Switch the list between three views. The dashboard remembers your choice.

| View | What it does |
|------|--------------|
| **By region** | Americas, Europe & Africa, Asia-Pacific. Click a region's heading to fold it away. |
| **By time** | Markets in the order they open or close next |
| **Favourites** | Only the markets you starred |

## Market Rows

Each market is one row. Tap or click a row to open it.

![An opened market row](/images/exchange-card.png)

| Element | What It Shows |
|---------|---------------|
| **Country & Name** | Country code and exchange (e.g., "USA - NYSE"); the name links to the market's page |
| **Status** | Open, Closing soon, Opening soon, Lunch or Closed |
| **Day bar** | The market's sessions today on a 24-hour bar, with a line for now |
| **Change** | Today's change of the main index |
| **Countdown** | Time until the market closes or opens |
| **Star** | Adds the market to your favourites |

An opened row lists each index with its value and change (index names link to their own pages where there is one), the regular hours, extended hours, the next holiday, a **Focus** button and a link to the market's page.

### Focus Mode

**Focus** shows one market full-screen: the answer, the countdown and its day on the market's clock and yours. Use the arrow keys to step to the next or previous market, and Esc to close it.

## Market Status Colors

The same colours mean the same thing everywhere: on the rows, the dials and the market pages.

| Color | Status | Meaning |
|-------|--------|---------|
| **Green** | Open | Market is trading its regular session |
| **Amber** | Closing Soon / Lunch | Less than 1 hour until close, or the midday break |
| **Blue** | Opening Soon | Less than 1 hour until open |
| **Red** | Closed | Weekend, holiday, or outside hours |
| **Violet** | Overnight | US stocks trading overnight (21:00–04:00 ET) |

## Countdown Timers

Every market shows a live countdown that updates in real-time:

**When market is closed:**
```
Opens in 2h 34m
Opens Monday 09:30
Opens in 3 days (holiday)
```

**When market is open:**
```
Closes in 4h 15m
Closes in 45m
```

The countdown automatically accounts for:
- Weekends (shows "Opens Monday")
- Holidays (skips to next trading day)
- Your local time (displays relative to you)

## Index Values

Open a row, or go to a market's page, for its indices:

![Latest prices on a market page](/images/index-display.png)

- **Value** — Current index level or ETF price
- **Percent** — Percentage change for the day, green up and red down
- **Link** — ETF proxies link to their quote on Yahoo Finance

### Data Freshness

Index data updates every 10 seconds for open markets (including those closing soon) and markets opening soon. Closed markets refresh every 5 minutes. When a market is closed, values shown are the last regular session closing price — extended hours data is not included.

### Live Index Fallback

When US markets are closed but foreign markets are open, Trade Dialer automatically switches to live index data from Yahoo Finance. The price card then says where the value comes from, e.g. "Index · ^N225 via Yahoo Finance".

Learn more: [Data Sources & Fallback](data-sources.md)

## Data Transparency

Trade Dialer is transparent about where our data comes from. An opened row shows each index's proxy tier in brackets, e.g. `S&P 500 ETF [A]`, and the About page lists every index with its source:

![Complete symbol reference](/images/proxy-badges.png)

| Tier | Meaning |
|------|---------|
| **A** | Excellent data source (direct ETF tracker) |
| **B** | Good proxy (country-level ETF) |
| **C** | Approximate proxy (regional ETF) |

## Mobile Experience

Trade Dialer is built for phones first:

![Trade Dialer on a phone](/images/mobile-responsive.png)

- **Phone:** the dial and counters on top, compact rows below; the header can hide while you scroll (Auto-hide)
- **Tablet and desktop:** wider rows with each market's day bar and today's change
- **Install it:** add Trade Dialer to your home screen and it opens like an app, with the number of open markets on its icon badge (where the system supports it)

## Tips for Using Trade Dialer

### 1. Check Before Trading

Open Trade Dialer before placing any order to confirm the market is actually open. This is especially useful for international markets.

### 2. Plan Around Holidays

Markets close for local holidays that may not be on your calendar. Trade Dialer shows holiday names so you know why a market is closed.

### 3. Watch for Overlaps

The most active trading happens when multiple major markets are open simultaneously. See our [Trading Hours Guide](market-hours.md) for overlap times.

### 4. Bookmark It

Keep Trade Dialer open in a browser tab or bookmark it for quick access throughout your trading day.

## Frequently Asked Questions

**Q: Why does my countdown show a different time than the exchange website?**
A: Countdowns run from your own time, and market pages show times both in the market's time and yours ("opens 09:30 New York (15:30 your time)").

**Q: Why is a market showing "Closed" during normal hours?**
A: It's likely a holiday. The market's row and page show the holiday's name.

**Q: How often does the data update?**
A: Countdown timers update every second. Open markets (active and closes-soon) and markets opening soon refresh every 10 seconds. Closed markets refresh every 5 minutes.

**Q: Is this data real-time?**
A: Index data is near-real-time with a 10-second refresh for open markets. Countdown timers are real-time.

**Q: What values are shown when a market is closed?**
A: Values shown are the last regular session closing price. Extended hours data (pre-market and after-hours trading) is not included. Minor post-close corrections may occasionally update during the 5-minute refresh cycle.

---

Next: [Markets Directory](markets-directory.md)

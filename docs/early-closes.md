# Early Close Days

Some stock exchanges close earlier than usual on certain days, typically before major holidays. Trade Dialer tracks these early close days and displays them alongside regular trading hours.

## What are Early Closes?

On early close days, markets open at their regular time but close several hours earlier. For example, the NYSE normally closes at 4:00 PM ET, but on Christmas Eve it closes at 1:00 PM ET.

## Supported Exchanges

| Exchange | Early Close Days | Close Time |
|----------|-----------------|------------|
| **NYSE / NASDAQ** | Day before Independence Day (Jul 3), Day after Thanksgiving, Christmas Eve | 1:00 PM ET |
| **TSX (Toronto)** | Christmas Eve | 1:00 PM ET |
| **LSE (London)** | Christmas Eve, New Year's Eve | 12:30 PM |
| **Euronext (Paris/Amsterdam)** | Christmas Eve, New Year's Eve | 2:05 PM CET |
| **HKEX (Hong Kong)** | Lunar New Year Eve, Christmas Eve, New Year's Eve | 12:00 PM (morning session only) |
| **JSE (Johannesburg)** | Christmas Eve, New Year's Eve | 12:00 PM SAST |
| **ASX (Australia)** | Christmas Eve, New Year's Eve | 2:10 PM AEDT |

## How It's Displayed

### On the Dashboard

- **Market row**: the day bar ends at the early close, and the countdown counts down to it
- **Market page**: the hours, holidays and early closes are one tap away from the row

### On "Is X Open?" Pages

- **The status line** says so: "Early close, Christmas Eve · closes 13:00 New York"
- **This week** marks the shortened day with its close time
- **Upcoming early closes** lists future early close days with dates and times

## Visual Indicators

Early closes use the **amber** of "closing", the same colours as everywhere on Trade Dialer:

| Color | Status |
|-------|--------|
| **Green** | Market open |
| **Amber** | Closing within the hour, early close, or lunch break |
| **Blue** | Opening within the hour |
| **Red** | Closed or holiday |

## Data Sources

Early close schedules are based on official exchange calendars:

- [NYSE Holiday Calendar](https://www.nyse.com/markets/hours-calendars)
- [LSE Business Days](https://www.londonstockexchange.com/equities-trading/business-days)
- [Euronext Trading Hours](https://www.euronext.com/en/trading/trading-hours-holidays)
- [HKEX Trading Calendar](https://www.hkex.com.hk/Services/Trading/Securities/Overview/Trading-Mechanism?sc_lang=en)
- [JSE Trading Calendar](https://clientportal.jse.co.za/reports/trading-calendars)
- [ASX Trading Calendar](https://www.asx.com.au/markets/market-resources/trading-hours-calendar)

---

*Note: Early close dates are updated annually. The current data covers 2026.*

---

Previous: [Market Holidays](holidays.md) | Next: [Trading Hours & Overlaps](market-hours.md)

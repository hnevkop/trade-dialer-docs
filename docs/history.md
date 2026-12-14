# Project History

Trade Dialer started as a small side project with one question: is the market open right now? Here is how it got from there to today.

## June 2025: the early version

The first version went online in June 2025. It showed a handful of markets with a countdown each, and it came with an almost infinite number of bugs. It was rough, but it proved the idea was worth building properly.

## March 2026: the first serious launch

In March 2026 Trade Dialer launched as a first serious version, with holiday calendars, early closes and live index values for exchanges around the world. Real users found real problems, and many fixes shipped on the fly.

The biggest lesson of that period: **time is not always what it seems to be.** Daylight saving time changes on different dates in Europe and the US, some markets break for lunch, some close early before a holiday, and a trading day can start the evening before. Most of what Trade Dialer does today came out of getting time right, one edge case at a time.

## December 2026: the redesign

In December 2026 Trade Dialer was redesigned together with [Claude Code](https://claude.com/claude-code), Anthropic's AI coding agent, and from there it improved in nearly every way:

- **A new look**: a calm, dark "terminal" design with a 24-hour dial, compact market rows and a light theme for those who want one
- **US overnight trading**: the 23/5 overnight session sits next to pre-market and after-hours
- **AI assistants**: a free [MCP server](/mcp-server) lets Claude, ChatGPT and Cursor answer "is the market open?" straight from Trade Dialer
- **Calendars ahead**: 2027 trading calendars for the exchanges, plus calendar export
- **Under the hood**: a code review, cleaner code, updated dependencies and these refreshed docs

## Thank you, Claude

A big thank you to Claude. The December redesign, the MCP server, the overnight session work and many of the fixes along the way were planned, written and reviewed together with Claude Code. Working with it made a one-person project move at the speed of a team.

And thank you to everyone who uses Trade Dialer and reports what is broken. Keep it coming.

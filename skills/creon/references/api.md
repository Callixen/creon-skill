# CREON Relay API Reference

Base URL: `http://localhost:18900` (or your configured relay URL)

## Status

```
GET /api/status
```
Returns relay health, uptime, connected clients, agent configuration status, and data freshness timestamps.

```json
{
  "status": "ok",
  "uptime": 3600,
  "clients": 2,
  "agent": { "configured": true, "agentId": "main" },
  "data": {
    "bls": { "lastUpdated": "2026-03-16T10:00:00Z", "series": 8 },
    "markets": { "lastUpdated": "2026-03-16T22:00:00Z", "symbols": 12 },
    "news": { "lastUpdated": "2026-03-16T22:55:00Z", "articles": 10 }
  }
}
```

---

## BLS Data

### Highlights
```
GET /api/bls/highlights
```
Returns top-level employment stats, sector breakdowns, highest/lowest exposure occupations.

### Occupation lookup
```
GET /api/bls/occupation/:socCode
```
Returns employment count, median wage, AI exposure score, sector, and trend for a specific SOC code.

SOC code examples:
- `15-1252` — Software Developers
- `13-2011` — Accountants and Auditors
- `43-9022` — Word Processors and Typists
- `29-1141` — Registered Nurses
- `41-2011` — Cashiers

### Series data
```
GET /api/bls/series/:seriesId
```
Raw BLS time series (unemployment rate, CPI, etc.)

---

## Markets

### Summary
```
GET /api/markets/summary
```
Live prices for: NVDA, MSFT, GOOGL, META, AMZN, TSLA, BTC-USD, ETH-USD, SOL-USD, SPY, QQQ, ARKK

```json
{
  "NVDA": { "price": 875.23, "change": 2.1, "changePercent": 0.24 }
}
```

### Sentiment
```
GET /api/markets/sentiment
```
AI sector sentiment score (0–100) derived from price momentum + volatility across AI stocks.

---

## News / Research
```
GET /api/news
```
Latest research headlines from newsdata.io filtered for labor market + AI topics.

---

## Agent Chat
```
POST /api/chat
Content-Type: application/json

{ "message": "string", "clientId": "string" }
```
Proxies to the configured OpenClaw agent. Returns `{ "reply": "string" }`.

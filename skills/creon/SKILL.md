# CREON Skill — Labor Market Intelligence

Query live US labor market data, AI exposure scores, and economic signals directly from your agent.

## When to use this skill

Use when the user asks about:
- AI displacement risk for a specific job or sector
- Wage data, employment counts, or BLS figures
- Which occupations are growing or declining
- WEF 2025 forecasts (170M new roles / 92M displaced by 2030)
- Live market signals related to AI (NVDA, MSFT, AI ETFs)
- General labor market trends or fear index

## Setup

The skill talks to a running CREON relay. Start it first:

```bash
git clone https://github.com/Callixen/CREON && cd CREON/relay
cp .env.example .env   # add your OpenClaw gateway URL + token
npm install && npm run dev
```

Relay runs on `http://localhost:18900` by default.

## How to use

1. Call the data endpoints (see `references/api.md`)
2. Pull the relevant data
3. Answer the user's question with the actual numbers — don't hallucinate figures

## Key data available

- `/api/bls/highlights` — top-level employment + wage stats
- `/api/bls/occupation/:socCode` — specific occupation data
- `/api/markets/summary` — live prices (NVDA, MSFT, BTC, ETH, SOL, SPY)
- `/api/markets/sentiment` — AI sector sentiment score
- `/api/status` — relay health + data freshness

## Responding

- Always cite the source (BLS OES 2024, WEF FoJ 2025, etc.)
- Give specific numbers, not vague ranges
- If asked about a specific job title, find the closest SOC code match
- Don't speculate beyond what the data shows

## Example queries this handles

- "What's the AI exposure score for software engineers?"
- "Which sector has the highest displacement risk right now?"
- "What does BLS say about accountant employment trends?"
- "How is NVDA doing today relative to the AI fear index?"
- "Give me the WEF forecast breakdown"

# creon-skill

An [OpenClaw](https://openclaw.ai) skill that gives any agent live access to US labor market intelligence — AI exposure scores, BLS wage data, WEF 2025 forecasts, and market signals.

Pairs with [CREON](https://github.com/Callixen/CREON) — run the relay locally, install this skill, and your agent can answer labor market questions with real data behind every response.

---

## Install

```bash
# In your OpenClaw workspace
git clone https://github.com/Callixen/creon-skill skills/creon
```

OpenClaw will pick up the skill automatically on next load.

---

## Requires

A running CREON relay:

```bash
git clone https://github.com/Callixen/CREON && cd CREON/relay
cp .env.example .env
npm install && npm run dev
# relay starts on localhost:18900
```

---

## What your agent can answer

- *"What's the AI displacement risk for financial analysts?"*
- *"Which sector has the most workers in high-exposure roles?"*
- *"How are AI stocks performing today?"*
- *"Give me the WEF 2030 breakdown — which jobs are growing vs declining?"*
- *"What does the BLS say about accountant employment trends?"*

Every answer is grounded in live data. No hallucinated figures.

---

## CLI tool

Query the relay directly from your terminal:

```bash
node scripts/query.js status
node scripts/query.js highlights
node scripts/query.js occupation 15-1252   # Software Developers
node scripts/query.js markets
node scripts/query.js sentiment
node scripts/query.js news
```

---

## Data sources

- **BLS OES 2024** — 341 US occupations, employment counts, median wages
- **AI Exposure** — composite of Felten et al. (2023), Eloundou et al. / OpenAI (2023), Goldman Sachs
- **WEF Future of Jobs 2025** — 170M new roles / 92M displaced by 2030
- **Markets** — live prices via Yahoo Finance (NVDA, MSFT, GOOGL, BTC, ETH, SOL, SPY, QQQ, ARKK)
- **Research feed** — newsdata.io filtered for labor + AI topics

---

*Built by [Callixen](https://x.com/Callixen)*

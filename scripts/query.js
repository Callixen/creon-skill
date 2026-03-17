#!/usr/bin/env node
/**
 * CREON CLI — query labor market data from your terminal
 * Usage: node query.js [command] [args]
 *
 * Examples:
 *   node query.js status
 *   node query.js highlights
 *   node query.js occupation 15-1252
 *   node query.js markets
 *   node query.js sentiment
 *   node query.js news
 */

const RELAY = process.env.CREON_RELAY || 'http://localhost:18900';

async function get(path) {
  const res = await fetch(`${RELAY}${path}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

function fmt(n) {
  if (n >= 1e6) return (n / 1e6).toFixed(1) + 'M';
  if (n >= 1e3) return (n / 1e3).toFixed(1) + 'k';
  return n?.toString() ?? '—';
}

function bar(score, max = 10, width = 20) {
  const filled = Math.round((score / max) * width);
  return '█'.repeat(filled) + '░'.repeat(width - filled);
}

const commands = {
  async status() {
    const d = await get('/api/status');
    console.log('\n⚖  CREON Relay\n');
    console.log(`  status    ${d.status}`);
    console.log(`  uptime    ${Math.round(d.uptime / 60)}m`);
    console.log(`  clients   ${d.clients}`);
    console.log(`  agent     ${d.agent?.configured ? '✓ configured' : '✗ not configured'} (${d.agent?.agentId})`);
    console.log(`\n  data freshness:`);
    for (const [k, v] of Object.entries(d.data || {})) {
      const ago = v.lastUpdated ? Math.round((Date.now() - new Date(v.lastUpdated)) / 60000) + 'm ago' : 'never';
      console.log(`    ${k.padEnd(10)} ${ago}`);
    }
  },

  async highlights() {
    const d = await get('/api/bls/highlights');
    console.log('\n⚖  Labor Market Highlights\n');
    console.log(`  Total workers tracked   ${fmt(d.totalWorkers)}`);
    console.log(`  High exposure (7+/10)   ${fmt(d.highExposure)} (${d.highExposurePct?.toFixed(1)}%)`);
    console.log(`  Weighted avg exposure   ${d.weightedAvg?.toFixed(2)}/10`);
    console.log(`  Wages at risk           $${fmt(d.wagesAtRisk)}/yr\n`);
    if (d.topExposed?.length) {
      console.log('  Most exposed roles:');
      d.topExposed.slice(0, 5).forEach(o => {
        console.log(`    ${bar(o.score)} ${o.score}/10  ${o.title}`);
      });
    }
  },

  async occupation(soc) {
    if (!soc) { console.error('Usage: query.js occupation <SOC-CODE>'); process.exit(1); }
    const d = await get(`/api/bls/occupation/${soc}`);
    console.log(`\n⚖  ${d.title || soc}\n`);
    console.log(`  SOC code       ${d.socCode}`);
    console.log(`  Sector         ${d.sector}`);
    console.log(`  Employment     ${fmt(d.employment)}`);
    console.log(`  Median wage    $${fmt(d.medianWage)}/yr`);
    console.log(`  AI exposure    ${bar(d.exposureScore)} ${d.exposureScore}/10`);
    console.log(`  Risk level     ${d.exposureLabel || '—'}`);
    if (d.trend) console.log(`  Trend          ${d.trend}`);
  },

  async markets() {
    const d = await get('/api/markets/summary');
    console.log('\n⚖  Live Markets\n');
    for (const [sym, v] of Object.entries(d)) {
      const change = v.changePercent >= 0 ? `+${v.changePercent?.toFixed(2)}%` : `${v.changePercent?.toFixed(2)}%`;
      const arrow = v.changePercent >= 0 ? '▲' : '▼';
      console.log(`  ${sym.padEnd(10)} $${v.price?.toFixed(2).padStart(9)}  ${arrow} ${change}`);
    }
  },

  async sentiment() {
    const d = await get('/api/markets/sentiment');
    const score = d.score ?? 0;
    console.log('\n⚖  AI Sector Sentiment\n');
    console.log(`  Score    ${bar(score, 100, 30)} ${score}/100`);
    console.log(`  Label    ${d.label || '—'}`);
    console.log(`  Signal   ${d.signal || '—'}`);
  },

  async news() {
    const d = await get('/api/news');
    const articles = d.articles || d;
    console.log('\n⚖  Research Feed\n');
    (Array.isArray(articles) ? articles : []).slice(0, 8).forEach((a, i) => {
      console.log(`  ${i + 1}. ${a.title}`);
      if (a.source) console.log(`     ${a.source}${a.pubDate ? ' · ' + a.pubDate : ''}`);
      console.log('');
    });
  },
};

const [,, cmd, ...args] = process.argv;
if (!cmd || !commands[cmd]) {
  console.log('\nUsage: node query.js <command>\n');
  console.log('Commands:', Object.keys(commands).join(', '));
  process.exit(0);
}
commands[cmd](...args).catch(e => { console.error('Error:', e.message); process.exit(1); });

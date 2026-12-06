import { spawn } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderMap } from './world-map.mjs';
import { sceneSvg } from './scenes.mjs';

const here = dirname(fileURLToPath(import.meta.url));
export const facts = JSON.parse(readFileSync(join(here, 'facts.json'), 'utf8'));

export const TIER_COLORS = {
  CONFIRMED: '#15803D',
  OFFICIAL: '#1E3A8A',
  REPORTED: '#B45309',
  CLAIM: '#B91C1C',
  FORECAST: '#0F766E',
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const NAVY_PILLS = new Set([6, 7, 10, 11]);

function heroCard(s) {
  return `<article class="hero-card" data-id="${s.id}">
    <div class="hero-illus">${sceneSvg(s.sceneKey, 328, 102)}
      <span class="num-badge hero-badge">${s.id}</span>
      <span class="stat-pill hero-pill">${esc(s.statPill)}</span></div>
    <div class="hero-body">
      <div class="kicker hero-kicker">${esc(s.country)} · ${esc(s.beat)}</div>
      <h2 class="headline hero-headline">${esc(s.headline)}</h2>
      <p class="deck hero-deck">${esc(s.deck)}</p>
      <p class="why-matters"><b>WHY IT MATTERS:</b> ${esc(s.whyItMatters)}</p>
    </div>
    <footer class="card-footer hero-footer"><span class="outlets">${esc(s.outlets)}</span>
      <span class="how-sure" style="background:${TIER_COLORS[s.howSure]}">${s.howSure}</span></footer>
  </article>`;
}

function medCard(s) {
  const pillBg = NAVY_PILLS.has(s.id) ? '#10233F' : '#991B1B';
  return `<article class="med-card" data-id="${s.id}">
    <div class="med-illus">${sceneSvg(s.sceneKey, 194, 54)}
      <span class="num-badge med-badge">${s.id}</span>
      <span class="stat-pill med-pill" style="background:${pillBg}">${esc(s.statPill)}</span></div>
    <div class="med-body">
      <div class="kicker med-kicker">${esc(s.country)} · ${esc(s.beat)}</div>
      <h3 class="headline med-headline">${esc(s.headline)}</h3>
      <p class="deck med-deck">${esc(s.deck)}</p>
    </div>
    <footer class="card-footer med-footer"><span class="outlets med-outlets">${esc(s.outlets)}</span>
      <span class="how-sure med-sure" style="background:${TIER_COLORS[s.howSure]}">${s.howSure}</span></footer>
  </article>`;
}

function briefItem(s) {
  return `<div class="brief-item" data-id="${s.id}"><span class="sq" style="color:${TIER_COLORS[s.howSure]}">■</span><span class="bnum">${s.id}</span> <b class="bplace">${esc(s.place)}</b> ${esc(s.deck)} <span class="bsrc">${esc(s.outlets)}</span></div>`;
}

export function buildHtml() {
  const stories = facts.stories;
  const heroes = stories.filter((s) => s.tier === 'hero');
  const mediums = stories.filter((s) => s.tier === 'medium');
  const briefs = stories.filter((s) => s.tier === 'brief');
  const drawn = stories.filter((s) => s.id <= 13);
  const regions = new Set(stories.map((s) => s.region)).size;
  const kpis = facts.kpis.map((k) => `<div class="kpi-item" data-card="${k.cardId}">
      <div class="kpi-top"><span class="kpi-figure">${esc(k.figure)}</span><span class="kpi-pin">${k.cardId}</span></div>
      <div class="kpi-label">${esc(k.label)}</div></div>`).join('');
  const pinKey = drawn.map((s) => `<div class="pin-key-item"><b>${s.id}</b> ${esc(s.place)}</div>`).join('');
  const utc = facts.utcTimeline.map((u) => `<div class="utc-item"><b>${u.time}</b> ${esc(u.label)}</div>`).join('');
  const excluded = facts.dateCheck.excluded.map((e) => esc(e.text)).join(' · ');
  const legend = Object.keys(TIER_COLORS).map((t) =>
    `<span class="legend-item"><span style="color:${TIER_COLORS[t]}">■</span> ${t}${t === 'CONFIRMED' ? ' (2+ outlets)' : t === 'REPORTED' ? ' (1 outlet)' : ''}</span>`).join(' · ');

  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
  *{margin:0;padding:0;box-sizing:border-box}
  html,body{width:1024px;height:1024px;overflow:hidden;background:#F7F6F2;
    font-family:Arial,Helvetica,"DejaVu Sans",sans-serif;color:#0F172A}
  #band-masthead{height:76px;width:1024px}
  .mast-navy{height:56px;background:#10233F;padding:4px 12px 2px}
  .mast-top{height:15px;display:flex;justify-content:space-between;align-items:center}
  .mast-left{font-size:10px;font-weight:bold;color:#F4C430;letter-spacing:0.08em}
  .mast-right{font-size:9.5px;font-weight:bold;color:#E2E8F0;letter-spacing:0.04em}
  .mast-title{height:35px;text-align:center;font-family:Georgia,"Times New Roman",serif;
    font-size:34px;font-weight:bold;color:#FFFFFF;line-height:1.05;letter-spacing:-0.01em}
  .subdeck{height:20px;background:#E9E4D8;border-bottom:1px solid #CBD5E1;display:flex;
    align-items:center;justify-content:center;padding:0 12px;font-size:11px;font-weight:bold;
    white-space:nowrap;overflow:hidden}
  #band-kpi{height:56px;width:1024px;background:#162E52;border-bottom:2px solid #B91C1C;
    display:grid;grid-template-columns:88px repeat(6,1fr)}
  .kpi-head{border-right:1px solid rgba(255,255,255,0.22);display:flex;flex-direction:column;
    align-items:center;justify-content:center}
  .kpi-head .l1{font-size:10px;font-weight:bold;color:#F4C430;letter-spacing:0.06em}
  .kpi-head .l2{font-size:9.5px;font-weight:bold;color:#FFFFFF;letter-spacing:0.04em}
  .kpi-item{padding:4px 8px;border-right:1px solid rgba(255,255,255,0.16);
    display:flex;flex-direction:column;justify-content:center;overflow:hidden}
  .kpi-item:last-child{border-right:none}
  .kpi-top{display:flex;align-items:center;gap:5px}
  .kpi-figure{font-size:23px;font-weight:800;color:#FFFFFF;line-height:1;letter-spacing:-0.02em;white-space:nowrap}
  .kpi-pin{width:14px;height:14px;border-radius:50%;background:#F4C430;color:#10233F;
    font-size:9px;font-weight:800;display:flex;align-items:center;justify-content:center;flex:none}
  .kpi-label{font-size:9.2px;color:#E2E8F0;line-height:1.15;margin-top:2px;overflow:hidden}
  #band-heroes{height:254px;width:1004px;margin:6px 10px 0;display:grid;
    grid-template-columns:repeat(3,1fr);gap:8px}
  .hero-card{background:#FFFFFF;border:1px solid #94A3B8;border-top:3px solid #10233F;
    display:flex;flex-direction:column;overflow:hidden}
  .hero-illus{height:102px;position:relative;border-bottom:1px solid #CBD5E1;flex:none}
  .hero-illus svg,.med-illus svg{display:block}
  .num-badge{position:absolute;border-radius:50%;background:#10233F;color:#FFFFFF;
    font-weight:bold;display:flex;align-items:center;justify-content:center}
  .hero-badge{width:20px;height:20px;top:5px;left:6px;border:1.5px solid #FFFFFF;font-size:11px}
  .stat-pill{position:absolute;color:#FFFFFF;font-weight:bold;text-transform:uppercase;
    border-radius:2px;white-space:nowrap}
  .hero-pill{top:5px;right:6px;background:#B91C1C;font-size:10.5px;padding:2px 7px}
  .hero-body{padding:5px 8px 3px;flex:1;display:flex;flex-direction:column;overflow:hidden}
  .kicker{font-weight:bold;text-transform:uppercase;color:#991B1B;line-height:1.15;white-space:nowrap;overflow:hidden}
  .hero-kicker{font-size:9.5px}
  .headline{font-family:Georgia,"Times New Roman",serif;font-weight:bold;color:#0F172A;overflow:hidden}
  .hero-headline{font-size:17.5px;line-height:1.12;margin:2px 0 3px}
  .deck{color:#1E293B;overflow:hidden}
  .hero-deck{font-size:11px;line-height:1.22}
  .why-matters{margin-top:auto;padding-top:4px;border-top:1px solid #E2E8F0;
    font-size:9.8px;line-height:1.2;color:#0F172A;overflow:hidden}
  .why-matters b{color:#10233F}
  .card-footer{display:flex;justify-content:space-between;align-items:center;flex:none}
  .hero-footer{height:19px;padding:0 8px 3px}
  .outlets{font-size:9px;font-weight:bold;color:#475569;white-space:nowrap}
  .how-sure{padding:1.5px 6px;font-size:8.8px;font-weight:bold;text-transform:uppercase;
    color:#FFFFFF;border-radius:2px;white-space:nowrap}
  #band-medium{height:282px;width:1004px;margin:6px 10px 0;display:grid;
    grid-template-columns:repeat(5,1fr);grid-template-rows:138px 138px;gap:6px}
  .med-card{background:#FFFFFF;border:1px solid #94A3B8;display:flex;flex-direction:column;overflow:hidden}
  .med-illus{height:54px;position:relative;border-bottom:1px solid #CBD5E1;flex:none}
  .med-badge{width:17px;height:17px;top:4px;left:4px;border:1px solid #FFFFFF;font-size:9.5px}
  .med-pill{top:4px;right:4px;font-size:9.2px;padding:1.5px 5px}
  .med-body{padding:4px 6px 2px;flex:1;display:flex;flex-direction:column;overflow:hidden}
  .med-kicker{font-size:8.5px}
  .med-headline{font-size:12.2px;line-height:1.1;margin:1.5px 0 2px}
  .med-deck{font-size:9.7px;line-height:1.16}
  .med-footer{height:15px;padding:0 6px 2px}
  .med-outlets{font-size:8.2px}
  .med-sure{padding:1px 4.5px;font-size:7.8px}
  #band-bottom{height:240px;width:1004px;margin:6px 10px 0;display:grid;
    grid-template-columns:296px 1fr;gap:10px}
  #map-box{background:#FFFFFF;border:1px solid #94A3B8;padding:6px 8px;
    display:flex;flex-direction:column;overflow:hidden}
  .map-head{height:15px;display:flex;justify-content:space-between;align-items:center;margin-bottom:2px}
  .map-title{font-size:10.2px;font-weight:bold;color:#10233F}
  .map-sub{font-size:8.2px;font-weight:bold;color:#64748B}
  .pin-key{margin-top:4px;display:grid;grid-template-columns:1fr 1fr;column-gap:6px;row-gap:0}
  .pin-key-item{font-size:8.4px;line-height:1.12;color:#1E293B;white-space:nowrap;overflow:hidden}
  .pin-key-item b{color:#991B1B}
  #briefs-box{background:#FFFFFF;border:1px solid #94A3B8;padding:6px 8px;
    display:flex;flex-direction:column;overflow:hidden}
  .briefs-head{height:17px;border-bottom:1.5px solid #10233F;margin-bottom:4px;
    display:flex;justify-content:space-between;align-items:baseline}
  .briefs-title{font-size:11.2px;font-weight:bold;color:#10233F}
  .briefs-sub{font-size:8.8px;font-weight:bold;color:#64748B}
  .brief-cols{display:grid;grid-template-columns:1fr 1fr;gap:12px;flex:1}
  .brief-item{height:18.2px;display:flex;align-items:baseline;white-space:nowrap;overflow:hidden;
    font-size:11.5px;font-weight:500;word-spacing:0.35px;color:#111827}
  .brief-item .sq{font-size:8px;margin-right:3px}
  .bnum{font-weight:bold;color:#991B1B;margin-right:4px}
  .bplace{font-weight:bold;color:#0F172A;margin-right:5px}
  .bsrc{font-size:9.5px;color:#475569;margin-left:5px}
  #band-utc{height:26px;width:1004px;margin:4px 10px 0;background:#FFFFFF;
    border:1px solid #94A3B8;display:flex;overflow:hidden}
  .utc-pill{width:104px;height:100%;background:#10233F;color:#F4C430;font-size:9.5px;
    font-weight:bold;display:flex;align-items:center;justify-content:center;flex:none}
  .utc-items{flex:1;display:grid;grid-template-columns:repeat(5,1fr);padding:0 8px;
    gap:6px;align-items:center}
  .utc-item{font-size:9.8px;font-weight:500;color:#0F172A;white-space:nowrap;overflow:hidden;
    border-left:1px solid #E2E8F0;padding-left:6px}
  .utc-item:first-child{border-left:none;padding-left:0}
  .utc-item b{color:#B91C1C;font-size:10px}
  #band-footer{height:58px;width:1004px;margin:4px 10px 0}
  #date-check{height:38px;background:#FEF2F2;border:1.5px solid #B91C1C;padding:3px 8px;
    display:flex;flex-direction:column;justify-content:center;gap:1px;overflow:hidden}
  .dc-row{font-size:9.8px;color:#111827;line-height:1.25;white-space:nowrap;overflow:hidden}
  #legend-bar{height:18px;margin-top:2px;background:#10233F;padding:0 8px;display:flex;
    align-items:center;justify-content:space-between;font-size:8.8px;color:#F8FAFC;
    white-space:nowrap;overflow:hidden}
  </style></head><body>
  <header id="band-masthead">
    <div class="mast-navy">
      <div class="mast-top"><span class="mast-left">THE WORLD IN ONE DAY</span>
      <span class="mast-right" id="mast-count">${stories.length} DATED STORIES · ${regions} REGIONS · 13 DRAWN SCENES · EVERY STORY SOURCED</span></div>
      <div class="mast-title">${esc(facts.date.fullDate)}</div>
    </div>
    <div class="subdeck">${esc(facts.subdeck)}</div>
  </header>
  <section id="band-kpi">
    <div class="kpi-head"><span class="l1">SATURDAY</span><span class="l2">IN NUMBERS</span></div>
    ${kpis}
  </section>
  <section id="band-heroes">${heroes.map(heroCard).join('')}</section>
  <section id="band-medium">${mediums.map(medCard).join('')}</section>
  <section id="band-bottom">
    <div id="map-box">
      <div class="map-head"><span class="map-title">THE DAY ON THE MAP</span>
      <span class="map-sub">PINS = DRAWN STORIES 1-13</span></div>
      ${renderMap(drawn)}
      <div class="pin-key">${pinKey}</div>
    </div>
    <div id="briefs-box">
      <div class="briefs-head"><span class="briefs-title">ALSO ON SATURDAY 5 DECEMBER</span>
      <span class="briefs-sub">22 MORE DATED STORIES · PLACE · OUTLET · STATUS</span></div>
      <div class="brief-cols">
        <div class="brief-col">${briefs.slice(0, 11).map(briefItem).join('')}</div>
        <div class="brief-col">${briefs.slice(11).map(briefItem).join('')}</div>
      </div>
    </div>
  </section>
  <section id="band-utc"><div class="utc-pill">THE DAY IN UTC</div>
    <div class="utc-items">${utc}</div></section>
  <footer id="band-footer">
    <div id="date-check">
      <div class="dc-row"><b style="color:#991B1B">DATE CHECK — EXCLUDED (NOT 5 DEC):</b> ${excluded}</div>
      <div class="dc-row"><b style="color:#1E3A8A">Carried over (5 Dec updates):</b> ${esc(facts.dateCheck.carriedOver)}</div>
    </div>
    <div id="legend-bar"><span>Every story above happened or was first reported on Saturday 5 December 2026 (any time zone). Drawn scenes, not photographs.</span>
    <span>${legend}</span></div>
  </footer>
  </body></html>`;
}

function chromeBinary() {
  const candidates = [
    process.env.CHROME_BIN,
    join(process.env.HOME, '.cache/ms-playwright/chromium_headless_shell-1148/chrome-linux/headless_shell'),
    join(process.env.HOME, '.cache/ms-playwright/chromium-1148/chrome-linux/chrome'),
  ].filter(Boolean);
  const found = candidates.find((c) => existsSync(c));
  if (!found) throw new Error('no chrome binary found');
  return found;
}

export async function openPage(html) {
  const port = 9300 + Math.floor(Math.random() * 400);
  const proc = spawn(chromeBinary(), [
    '--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars',
    `--remote-debugging-port=${port}`, '--window-size=1024,1024', 'about:blank',
  ], { stdio: 'ignore' });
  let wsUrl = null;
  for (let i = 0; i < 60 && !wsUrl; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      const tabs = await res.json();
      wsUrl = tabs.find((t) => t.type === 'page')?.webSocketDebuggerUrl;
    } catch { /* chrome not up yet */ }
    if (!wsUrl) await new Promise((r) => setTimeout(r, 200));
  }
  if (!wsUrl) { proc.kill(); throw new Error('chrome debugging port never came up'); }
  const ws = new WebSocket(wsUrl);
  await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
  let seq = 0;
  const pending = new Map();
  ws.onmessage = (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(JSON.stringify(msg.error)));
      else resolve(msg.result);
    }
  };
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const id = ++seq;
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });
  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', {
    width: 1024, height: 1024, deviceScaleFactor: 1, mobile: false,
  });
  const pagePath = join(here, 'page.html');
  writeFileSync(pagePath, html);
  await send('Page.navigate', { url: `file://${pagePath}` });
  await new Promise((r) => setTimeout(r, 900));
  return {
    async evaluate(expression) {
      const res = await send('Runtime.evaluate', {
        expression, returnByValue: true, awaitPromise: true,
      });
      if (res.exceptionDetails) throw new Error(JSON.stringify(res.exceptionDetails));
      return res.result.value;
    },
    async screenshot() {
      const res = await send('Page.captureScreenshot', {
        format: 'png', captureBeyondViewport: false,
        clip: { x: 0, y: 0, width: 1024, height: 1024, scale: 1 },
      });
      return Buffer.from(res.data, 'base64');
    },
    close() { try { ws.close(); } catch { /* already closed */ } proc.kill(); },
  };
}

async function main() {
  const page = await openPage(buildHtml());
  try {
    const png = await page.screenshot();
    const out = join(here, '..', 'entry.png');
    writeFileSync(out, png);
    console.log(`entry.png ${png.length} bytes`);
  } finally {
    page.close();
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main().catch((err) => { console.error(err); process.exit(1); });
}

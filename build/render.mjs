import { spawn } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderMap } from './world-map.mjs';
import { sceneSvg } from './scenes.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
export const facts = JSON.parse(readFileSync(join(here, 'facts.json'), 'utf8'));

export const TIER_COLORS = {
  CONFIRMED: '#15803D',
  OFFICIAL: '#1D4ED8',
  REPORTED: '#B45309',
  CLAIM: '#7E22CE',
  FORECAST: '#0F766E',
};

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const byId = (id) => facts.stories.find((s) => s.id === id);
const heroes = facts.stories.filter((s) => s.tier === 'hero');
const mediums = facts.stories.filter((s) => s.tier === 'medium');
const briefs = facts.stories.filter((s) => s.tier === 'brief');
const pictured = facts.stories.filter((s) => s.tier !== 'brief');
const regions = new Set(facts.stories.map((s) => s.region)).size;

function badge(s) {
  return `<div class="loc-badge"><span class="loc-num">${s.id}</span><span>${esc(s.badge)}</span></div>`;
}
function ribbon(s, cls) {
  return `<div class="${cls}"><span class="sure-pill" style="background:${TIER_COLORS[s.howSure]}">${s.howSure}</span><span class="ribbon-stat">${esc(s.statPill)}</span></div>`;
}

function heroCard(s) {
  return `<article class="hero-card" data-id="${s.id}">
    <div class="hero-art">${sceneSvg(s.sceneKey, 329, 90)}${badge(s)}</div>
    ${ribbon(s, 'hero-ribbon')}
    <div class="hero-body">
      <div class="kicker">${esc(s.country)} · ${esc(s.beat)}</div>
      <h2 class="hero-headline">${esc(s.headline)}</h2>
      <p class="hero-deck">${esc(s.deck)}</p>
      <p class="why"><span class="why-label">WHY IT MATTERS:</span> ${esc(s.whyItMatters)}</p>
    </div>
    <div class="card-foot hero-foot">Sat 5 Dec · ${esc(s.outlets)}</div>
  </article>`;
}

function mediumCard(s) {
  return `<article class="med-card" data-id="${s.id}">
    <div class="med-art">${sceneSvg(s.sceneKey, 194, 42)}${badge(s)}</div>
    ${ribbon(s, 'med-ribbon')}
    <div class="med-body">
      <div class="kicker med-kicker">${esc(s.country)} · ${esc(s.beat)}</div>
      <h3 class="med-headline">${esc(s.headline)}</h3>
      <p class="med-deck">${esc(s.deck)}</p>
    </div>
    <div class="card-foot med-foot">Sat 5 Dec · ${esc(s.outlets)}</div>
  </article>`;
}

function briefItem(s) {
  return `<div class="brief" data-id="${s.id}"><span class="sq" style="background:${TIER_COLORS[s.howSure]}"></span><span class="brief-num">${s.id}</span><span class="brief-place">${esc(s.place)}</span><span class="brief-text">${esc(s.deck)} <span class="brief-src">(${esc(s.outlets)})</span></span></div>`;
}

export function buildHtml() {
  const kpiCells = facts.kpis
    .map(
      (k) => `<div class="kpi-cell" data-card="${k.cardId}">
        <div class="kpi-top"><span class="kpi-figure">${esc(k.figure)}</span><span class="kpi-pin">${k.cardId}</span></div>
        <div class="kpi-label">${esc(k.label)}</div></div>`,
    )
    .join('');
  const utcItems = facts.utcTimeline
    .map(
      (t) =>
        `<span class="utc-item"><b>${t.time}</b> ${esc(t.label)}</span>`,
    )
    .join('');
  const excluded = facts.dateCheck.excluded.map((e) => esc(e.text)).join(' · ');
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<title>${esc(facts.date.fullDate)} — The World in One Day</title>
<style>
  * { margin:0; padding:0; box-sizing:border-box; }
  body { width:1024px; height:1024px; overflow:hidden; background:#F3EFE6;
    font-family:"Liberation Sans","Noto Sans",Arial,Helvetica,sans-serif; color:#0F172A; }
  .serif { font-family:"Liberation Serif","Noto Serif",Georgia,"Times New Roman",serif; }
  #band-masthead { height:76px; background:#10233F; color:#FFFFFF; }
  .mast-main { height:59px; display:flex; justify-content:space-between; align-items:center; padding:3px 14px 0; }
  .mast-kicker { font-size:9px; font-weight:800; letter-spacing:0.14em; color:#F4C430; }
  .mast-title { font-family:"Liberation Serif","Noto Serif",Georgia,"Times New Roman",serif;
    font-size:42px; font-weight:bold; line-height:0.96; letter-spacing:-0.02em; color:#FFFFFF; white-space:nowrap; }
  .mast-right { text-align:right; }
  .mast-stories { font-size:18px; font-weight:800; color:#FFFFFF; line-height:1.1; }
  .mast-meta { font-size:8.5px; font-weight:bold; color:#CBD5E1; letter-spacing:0.04em; white-space:nowrap; }
  .subdeck { height:17px; border-top:1px solid rgba(255,255,255,0.16); display:flex; align-items:center;
    padding:0 14px; font-size:10.5px; font-weight:bold; color:#F8FAFC; white-space:nowrap; overflow:hidden; }
  #band-kpi { height:54px; margin:4px 10px 0; width:1004px; background:#FAF7F0;
    border:1px solid #C8C2B4; border-top:2.5px solid #B91C1C; border-radius:3px;
    display:grid; grid-template-columns:82px repeat(6, 1fr); }
  .kpi-title { background:#B91C1C; color:#FFFFFF; display:flex; flex-direction:column;
    align-items:center; justify-content:center; font-size:10px; font-weight:800;
    line-height:1.2; text-transform:uppercase; letter-spacing:0.05em; }
  .kpi-cell { border-left:1px solid #DDD6C7; padding:4px 7px; }
  .kpi-top { display:flex; justify-content:space-between; align-items:flex-start; }
  .kpi-figure { font-size:25px; font-weight:800; color:#0F172A; line-height:1; letter-spacing:-0.03em; }
  .kpi-pin { width:15px; height:15px; border-radius:50%; background:#10233F; color:#FFFFFF;
    font-size:9px; font-weight:800; display:flex; align-items:center; justify-content:center; }
  .kpi-label { font-size:9.2px; color:#334155; line-height:1.15; margin-top:3px; }
  #band-heroes { margin:5px 10px 0; width:1004px; height:242px; display:grid;
    grid-template-columns:repeat(3, 1fr); gap:8px; }
  .hero-card, .med-card { background:#FBF9F4; border:1px solid #C8C2B4; border-radius:3px;
    overflow:hidden; display:flex; flex-direction:column; }
  .hero-art, .med-art { position:relative; }
  .hero-art { height:90px; min-height:90px; max-height:90px; overflow:hidden; flex:none; }
  .med-art { height:42px; min-height:42px; max-height:42px; overflow:hidden; flex:none; }
  .hero-art svg, .med-art svg { width:100%; height:100%; display:block; }
  .loc-badge { position:absolute; top:5px; left:5px; background:rgba(16,35,63,0.92); color:#FFFFFF;
    border-radius:2px; padding:2px 6px 2px 3px; display:inline-flex; align-items:center; gap:4px;
    font-size:9px; font-weight:800; letter-spacing:0.05em; }
  .loc-num { width:14px; height:14px; border-radius:50%; background:#FFFFFF; color:#10233F;
    font-size:9px; font-weight:800; display:flex; align-items:center; justify-content:center; }
  .hero-ribbon, .med-ribbon { background:#10233F; padding:0 6px; display:flex;
    justify-content:space-between; align-items:center; }
  .hero-ribbon { height:21px; flex:none; } .med-ribbon { height:16px; flex:none; }
  .sure-pill { color:#FFFFFF; font-weight:800; border-radius:2px; padding:1px 5px; letter-spacing:0.04em; }
  .hero-ribbon .sure-pill { font-size:8.5px; } .med-ribbon .sure-pill { font-size:7.5px; }
  .ribbon-stat { color:#F4C430; font-weight:800; text-transform:uppercase; white-space:nowrap; }
  .hero-ribbon .ribbon-stat { font-size:11px; } .med-ribbon .ribbon-stat { font-size:9.2px; }
  .hero-body { padding:4px 9px 0; flex:1; overflow:hidden; }
  .kicker { font-size:9px; font-weight:800; letter-spacing:0.09em; color:#B91C1C; }
  .hero-headline { font-family:"Liberation Serif","Noto Serif",Georgia,"Times New Roman",serif;
    font-size:21px; font-weight:bold; line-height:1.08; color:#0F172A; margin-top:2px; }
  .hero-deck { font-size:11px; line-height:1.22; color:#1E293B; margin-top:3px; }
  .why { font-size:10px; line-height:1.18; color:#1E293B; margin-top:4px;
    border-top:1px solid #DDD6C7; padding-top:3px; }
  .why-label { font-weight:800; color:#B91C1C; }
  .card-foot { color:#475569; border-top:1px solid #E7E1D2; }
  .hero-foot { font-size:8.5px; padding:3px 9px 4px; }
  #band-medium { margin:5px 10px 0; width:1004px; height:286px; display:grid;
    grid-template-columns:repeat(5, 1fr); grid-template-rows:140px 140px; gap:6px 8px; }
  .med-body { padding:4px 7px 0; flex:1; }
  .med-kicker { font-size:7.8px; }
  .med-headline { font-family:"Liberation Serif","Noto Serif",Georgia,"Times New Roman",serif;
    font-size:12.8px; font-weight:bold; line-height:1.07; color:#0F172A; margin-top:1px; }
  .med-deck { font-size:9.4px; line-height:1.15; color:#1E293B; margin-top:2px; }
  .med-foot { font-size:7.8px; padding:2px 7px 3px; }
  #band-bottom { margin:5px 10px 0; width:1004px; height:234px; display:grid;
    grid-template-columns:296px 700px; gap:8px; }
  #map-box, #briefs-box { background:#FBF9F4; border:1px solid #C8C2B4; border-radius:3px; }
  #map-box { padding:5px 8px; }
  .map-head { font-size:10px; font-weight:800; letter-spacing:0.08em; color:#10233F;
    display:flex; justify-content:space-between; margin-bottom:1px; }
  .map-head .map-note { color:#B91C1C; }
  #briefs-box { padding:6px 10px; }
  .briefs-head { font-size:10px; font-weight:800; letter-spacing:0.08em; color:#10233F;
    display:flex; justify-content:space-between; margin-bottom:4px; }
  .briefs-head .briefs-note { color:#B91C1C; }
  .briefs-cols { display:grid; grid-template-columns:1fr 1fr; gap:0 14px; }
  .brief { display:flex; align-items:center; height:18.2px; white-space:nowrap; overflow:hidden;
    font-size:11.3px; font-weight:400; color:#111827; }
  .sq { display:inline-block; width:7px; height:7px; border-radius:1px; margin-right:4px; flex:none; }
  .brief-num { font-weight:800; color:#B91C1C; margin-right:5px; }
  .brief-place { font-weight:800; color:#0F172A; margin-right:5px; }
  .brief-src { color:#64748B; }
  #band-utc { height:24px; margin:4px 10px 0; width:1004px; background:#FBF9F4;
    border:1px solid #C8C2B4; border-left:3px solid #10233F; border-radius:3px;
    display:flex; align-items:center; padding:0 10px; gap:14px; white-space:nowrap; overflow:hidden; }
  .utc-title { background:#10233F; color:#FFFFFF; font-size:9px; font-weight:800;
    letter-spacing:0.06em; padding:2px 7px; border-radius:2px; }
  .utc-item { font-size:10px; color:#1E293B; }
  .utc-item b { color:#B91C1C; }
  #band-datecheck { height:54px; margin:4px 10px 0; width:1004px; background:#FFFDF9;
    border:1.5px solid #B91C1C; border-radius:3px; padding:5px 10px; }
  .dc-row { display:flex; align-items:baseline; gap:8px; white-space:nowrap; overflow:hidden;
    font-size:10px; line-height:1.45; color:#1E293B; }
  .dc-badge { background:#B91C1C; color:#FFFFFF; font-size:9px; font-weight:800;
    letter-spacing:0.06em; padding:1px 6px; border-radius:2px; }
  .dc-row b { color:#991B1B; }
  #band-howsure { height:22px; margin:3px 10px 2px; width:1004px; background:#FBF9F4;
    border:1px solid #C8C2B4; border-radius:3px; display:flex; align-items:center;
    padding:0 10px; gap:10px; white-space:nowrap; overflow:hidden; font-size:9.5px; color:#334155; }
  .hs-title { font-weight:800; letter-spacing:0.06em; color:#10233F; }
  .hs-pill { color:#FFFFFF; font-weight:800; font-size:8px; border-radius:2px; padding:1px 5px; }
  .hs-right { margin-left:auto; font-style:italic; }
</style></head><body>
<header id="band-masthead">
  <div class="mast-main">
    <div><div class="mast-kicker">THE WORLD IN ONE DAY · EVERY STORY DATED AND SOURCED</div>
    <div class="mast-title">${esc(facts.date.fullDate)}</div></div>
    <div class="mast-right">
      <div class="mast-stories">${facts.stories.length} stories</div>
      <div class="mast-meta">${regions} REGIONS · ${pictured.length} PICTURED · ALL DATED 5 DEC · TIMES UTC</div>
    </div>
  </div>
  <div class="subdeck">${esc(facts.subdeck)}</div>
</header>
<section id="band-kpi">
  <div class="kpi-title"><span>Saturday</span><span>in numbers</span></div>
  ${kpiCells}
</section>
<section id="band-heroes">${heroes.map(heroCard).join('')}</section>
<section id="band-medium">${mediums.map(mediumCard).join('')}</section>
<section id="band-bottom">
  <div id="map-box">
    <div class="map-head"><span>WHERE IT HAPPENED</span><span class="map-note">1-3 TOP STORIES</span></div>
    ${renderMap(pictured)}
  </div>
  <div id="briefs-box">
    <div class="briefs-head"><span>MORE OF SATURDAY</span><span class="briefs-note">SQUARE = HOW SURE</span></div>
    <div class="briefs-cols">
      <div class="brief-col">${briefs.slice(0, 11).map(briefItem).join('')}</div>
      <div class="brief-col">${briefs.slice(11).map(briefItem).join('')}</div>
    </div>
  </div>
</section>
<section id="band-utc"><span class="utc-title">THE DAY IN UTC</span>${utcItems}</section>
<section id="band-datecheck">
  <div class="dc-row"><span class="dc-badge">DATE CHECK</span><span>All ${facts.stories.length} stories happened or were first reported on ${esc(facts.date.fullDate)} (UTC); each names its source.</span></div>
  <div class="dc-row"><span><b>Excluded (not 5 Dec):</b> ${excluded}</span></div>
  <div class="dc-row"><span><b>Carried over (5 Dec updates):</b> ${esc(facts.dateCheck.carriedOver)}</span></div>
</section>
<footer id="band-howsure">
  <span class="hs-title">HOW SURE</span>
  <span><span class="hs-pill" style="background:${TIER_COLORS.OFFICIAL}">OFFICIAL</span> an authority's own word</span>
  <span><span class="hs-pill" style="background:${TIER_COLORS.CONFIRMED}">CONFIRMED</span> two or more outlets</span>
  <span><span class="hs-pill" style="background:${TIER_COLORS.REPORTED}">REPORTED</span> one outlet</span>
  <span><span class="hs-pill" style="background:${TIER_COLORS.CLAIM}">CLAIM</span> one side, unverified</span>
  <span class="hs-right">Pictures are drawn scenes, not photos.</span>
</footer>
</body></html>`;
}

const CHROME_CANDIDATES = [
  process.env.CHROME_BIN,
  `${process.env.HOME}/.cache/ms-playwright/chromium_headless_shell-1148/chrome-linux/headless_shell`,
  `${process.env.HOME}/.cache/ms-playwright/chromium-1148/chrome-linux/chrome`,
].filter(Boolean);

export async function openPage() {
  const chrome = CHROME_CANDIDATES.find((p) => existsSync(p));
  if (!chrome) throw new Error('no Chromium binary found');
  const pagePath = join(here, 'page.html');
  writeFileSync(pagePath, buildHtml());
  const proc = spawn(
    chrome,
    [
      '--headless',
      '--disable-gpu',
      '--no-sandbox',
      '--hide-scrollbars',
      '--force-device-scale-factor=1',
      '--window-size=1024,1024',
      '--remote-debugging-port=0',
      `--user-data-dir=/tmp/news-chrome-${process.pid}`,
      `file://${pagePath}`,
    ],
    { stdio: ['ignore', 'pipe', 'pipe'] },
  );
  const wsUrl = await new Promise((resolve, reject) => {
    let buf = '';
    const timer = setTimeout(() => reject(new Error('chrome start timeout')), 20000);
    proc.stderr.on('data', (d) => {
      buf += d;
      const m = buf.match(/DevTools listening on (ws:\/\/\S+)/);
      if (m) {
        clearTimeout(timer);
        resolve(m[1]);
      }
    });
    proc.on('exit', () => reject(new Error(`chrome exited: ${buf.slice(-400)}`)));
  });
  const ws = new WebSocket(wsUrl);
  await new Promise((resolve, reject) => {
    ws.onopen = resolve;
    ws.onerror = reject;
  });
  let nextId = 1;
  const pending = new Map();
  ws.onmessage = (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      pending.get(msg.id)(msg);
      pending.delete(msg.id);
    }
  };
  const send = (method, params = {}, sessionId) =>
    new Promise((resolve) => {
      const id = nextId++;
      pending.set(id, resolve);
      ws.send(JSON.stringify({ id, method, params, sessionId }));
    });
  const targets = await send('Target.getTargets');
  const page = targets.result.targetInfos.find((t) => t.type === 'page');
  const attached = await send('Target.attachToTarget', {
    targetId: page.targetId,
    flatten: true,
  });
  const sessionId = attached.result.sessionId;
  await send('Page.enable', {}, sessionId);
  await send(
    'Emulation.setDeviceMetricsOverride',
    { width: 1024, height: 1024, deviceScaleFactor: 1, mobile: false },
    sessionId,
  );
  await new Promise((r) => setTimeout(r, 600));
  return {
    async evaluate(expression) {
      const res = await send(
        'Runtime.evaluate',
        { expression, returnByValue: true },
        sessionId,
      );
      if (res.result?.exceptionDetails) {
        throw new Error(JSON.stringify(res.result.exceptionDetails).slice(0, 500));
      }
      return res.result.result.value;
    },
    async screenshot() {
      const res = await send(
        'Page.captureScreenshot',
        { format: 'png', clip: { x: 0, y: 0, width: 1024, height: 1024, scale: 1 } },
        sessionId,
      );
      return Buffer.from(res.result.data, 'base64');
    },
    close() {
      ws.close();
      proc.kill();
    },
  };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const page = await openPage();
  const png = await page.screenshot();
  writeFileSync(join(root, 'entry.png'), png);
  page.close();
  console.log(`entry.png written: ${png.length} bytes`);
}

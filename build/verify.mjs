import { existsSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildHtml, facts, openPage } from './render.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const results = [];
const check = (name, ok, detail) => results.push({ name, ok, detail });

const stories = facts.stories;
const pictured = stories.filter((s) => s.tier !== 'brief');
const briefs = stories.filter((s) => s.tier === 'brief');
const regions = new Set(stories.map((s) => s.region));
const beats = new Set(stories.map((s) => s.beat));

// 1. exact story count + regions
check(
  '1. exact story count + regions',
  stories.length === 35 && regions.size >= 8 && beats.size >= 8 &&
    pictured.length === 13 && briefs.length === 22,
  `${stories.length} stories, ${regions.size} regions, ${beats.size} beats`,
);

// 3. zero-orphan KPI verbatim
const kpiProblems = [];
for (const k of facts.kpis) {
  const card = stories.find((s) => s.id === k.cardId);
  const text = `${card.headline} ${card.deck} ${card.statPill}`;
  if (!text.includes(k.figure)) kpiProblems.push(`${k.figure}->#${k.cardId}`);
}
check(
  '3. zero-orphan KPI verbatim',
  kpiProblems.length === 0,
  kpiProblems.length
    ? `missing: ${kpiProblems.join(' ')}`
    : facts.kpis.map((k) => `${k.figure}->#${k.cardId}`).join(' '),
);

// 7. chronological UTC strip
const times = facts.utcTimeline.map((t) => t.time);
const chrono = times.every((t, i) => i === 0 || times[i - 1] < t);
check(
  '7. chronological UTC strip',
  facts.utcTimeline.length === 5 && chrono,
  times.join(' '),
);

// 9. cross-exclusion contradiction
const storyText = stories
  .map((s) => `${s.place} ${s.headline} ${s.deck}`)
  .join(' | ')
  .toLowerCase();
const bannedHits = facts.dateCheck.excluded.flatMap((e) =>
  e.banKeywords.filter((kw) => storyText.includes(kw.toLowerCase())),
);
check(
  '9. cross-exclusion contradiction',
  bannedHits.length === 0,
  bannedHits.length ? `banned in stories: ${bannedHits.join(', ')}` : 'no banned keywords in story bands',
);

// 10. composite arithmetic: no split totals shown
const splitTotals = stories.filter(
  (s) => s.parts && s.total && s.parts.reduce((a, b) => a + b, 0) !== s.total,
);
check(
  '10. composite arithmetic',
  splitTotals.length === 0,
  splitTotals.length ? `bad totals: ${splitTotals.map((s) => s.id).join(',')}` : 'no split totals shown',
);

// 13. unit-qualified stat pills (ribbon stats)
const pillProblems = pictured.filter(
  (s) => !/[A-Za-z%]/.test(s.statPill.replace(/^[0-9,.\-+ ]+/, '')),
);
check(
  '13. unit-qualified stat pills',
  pillProblems.length === 0,
  pictured.map((s) => s.statPill).join(' | '),
);

// 14. output file
const pngPath = join(root, 'entry.png');
let pngOk = false;
let pngDetail = 'entry.png missing';
if (existsSync(pngPath)) {
  const buf = readFileSync(pngPath);
  const w = buf.readUInt32BE(16);
  const h = buf.readUInt32BE(20);
  const size = statSync(pngPath).size;
  pngOk = w === 1024 && h === 1024 && size <= 1048576 && size >= 250000;
  pngDetail = `${w}x${h}, ${size} bytes`;
}
check('14. output file', pngOk, pngDetail);

// DOM geometry gates (2,4,5,6,8,11,12)
const page = await openPage();
const dom = await page.evaluate(`(() => {
  const r = (sel) => { const el = document.querySelector(sel); if (!el) return null;
    const b = el.getBoundingClientRect();
    return { x: b.x, y: b.y, w: b.width, h: b.height, bottom: b.bottom }; };
  const all = (sel) => [...document.querySelectorAll(sel)].map((el) => {
    const b = el.getBoundingClientRect();
    return { x: b.x, y: b.y, w: b.width, h: b.height, bottom: b.bottom,
      text: el.textContent.trim() };
  });
  const overflow = [];
  const sels = ['.mast-title','.mast-meta','.subdeck','.kpi-figure','.kpi-label',
    '.hero-headline','.hero-deck','.why','.med-headline','.med-deck','.brief',
    '.ribbon-stat','.loc-badge','.dc-row','#band-utc','#band-howsure','.card-foot'];
  for (const sel of sels) for (const el of document.querySelectorAll(sel)) {
    if (el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 14)
      overflow.push(sel + ':' + el.textContent.trim().slice(0, 40));
  }
  const pins = [...document.querySelectorAll('.map-pin')].map((el) => ({
    id: el.dataset.id, x: parseFloat(el.dataset.x), y: parseFloat(el.dataset.y) }));
  return {
    masthead: r('#band-masthead'), kpi: r('#band-kpi'),
    heroes: all('.hero-card'), why: all('.why'),
    mediums: all('.med-card'), map: r('#map-box'), mapSvg: r('#world-map-svg'),
    briefs: r('#briefs-box'), briefCols: all('.brief-col'),
    briefItems: document.querySelectorAll('.brief').length,
    utc: r('#band-utc'), datecheck: r('#band-datecheck'), howsure: r('#band-howsure'),
    scrollH: document.documentElement.scrollHeight,
    briefFont: parseFloat(getComputedStyle(document.querySelector('.brief')).fontSize),
    pins, overflow,
    heroRibbons: all('.hero-ribbon'),
    medIllus: all('.med-art'),
    cardClips: [...document.querySelectorAll('.hero-card,.med-card')].map((card) => {
      const foot = card.querySelector('.card-foot');
      const body = card.querySelector('.hero-body,.med-body');
      return { id: card.dataset.id,
        footBottom: foot.getBoundingClientRect().bottom,
        cardBottom: card.getBoundingClientRect().bottom,
        bodyScroll: body.scrollHeight, bodyClient: body.clientHeight };
    }),
    bodyText: document.body.innerText,
  };
})()`);
page.close();

check(
  '2. masthead + KPI band geometry',
  dom.masthead && dom.masthead.bottom <= 78 && dom.kpi &&
    dom.kpi.y >= 76 && dom.kpi.bottom <= 138,
  `masthead bottom ${dom.masthead?.bottom}, kpi y ${dom.kpi?.y} bottom ${dom.kpi?.bottom}`,
);
const heroWidths = dom.heroes.map((h) => Math.round(h.w));
check(
  '4. 3 equal heroes with WHY IT MATTERS',
  dom.heroes.length === 3 &&
    Math.max(...heroWidths) - Math.min(...heroWidths) <= 2 &&
    dom.why.length === 3 &&
    dom.why.every((w) => w.text.startsWith('WHY IT MATTERS:')),
  `widths ${heroWidths.join('/')}`,
);
const medRows = [...new Set(dom.mediums.map((m) => Math.round(m.y)))].sort((a, b) => a - b);
check(
  '5. 10 medium cards 2 rows x 5 cols',
  dom.mediums.length === 10 && medRows.length === 2 &&
    medRows.every((y) => dom.mediums.filter((m) => Math.round(m.y) === y).length === 5),
  `rows at y ${medRows.join('/')}`,
);
check(
  '6. bottom-left map + bottom-right 2-col briefs',
  dom.map && dom.map.x <= 18 && dom.map.y >= 668 && dom.map.w >= 275 && dom.map.w <= 310 &&
    dom.mapSvg && dom.mapSvg.h >= 190 &&
    dom.briefs && dom.briefs.x >= 300 &&
    dom.briefCols.length === 2 && dom.briefItems === 22,
  `map x${dom.map?.x} y${dom.map?.y} w${dom.map?.w} svgH${dom.mapSvg?.h}, briefs x${dom.briefs?.x} items ${dom.briefItems}`,
);
check(
  '8. footer + canvas boundary',
  dom.utc && dom.utc.y >= 918 && dom.utc.bottom <= 952 &&
    dom.datecheck && dom.datecheck.y >= 946 &&
    dom.howsure && dom.howsure.bottom <= 1024 && dom.scrollH <= 1024,
  `utc y${dom.utc?.y}, datecheck y${dom.datecheck?.y}, howsure bottom ${dom.howsure?.bottom}, scrollH ${dom.scrollH}`,
);
let minDist = Infinity;
for (let i = 0; i < dom.pins.length; i++)
  for (let j = i + 1; j < dom.pins.length; j++)
    minDist = Math.min(minDist, Math.hypot(dom.pins[i].x - dom.pins[j].x, dom.pins[i].y - dom.pins[j].y));
check(
  '11. map pin geometry',
  dom.pins.length === 13 && minDist >= 14.4,
  `${dom.pins.length} pins, min center distance ${minDist.toFixed(1)}px`,
);
const glyphHazards = /…|≥|≤|½|¼|¾/.test(dom.bodyText);
check(
  '12. zero overflow / ellipsis / glyph hazards',
  dom.overflow.length === 0 && !glyphHazards && dom.briefFont >= 11.2,
  dom.overflow.length
    ? `overflow: ${dom.overflow.slice(0, 4).join(' ; ')}`
    : `brief font ${dom.briefFont}px, no glyph hazards`,
);

const clipBad = dom.cardClips.filter(
  (c) => c.footBottom > c.cardBottom - 1 || c.bodyScroll > c.bodyClient + 1,
);
const ribbonYs = dom.heroRibbons.map((r) => r.y);
const ribbonSpread = Math.max(...ribbonYs) - Math.min(...ribbonYs);
const tierBad = stories.filter(
  (s) => !['OFFICIAL', 'CONFIRMED', 'REPORTED', 'CLAIM'].includes(s.howSure),
);
check(
  '15. zero-clipping + ribbon alignment + 4-tier howSure',
  clipBad.length === 0 && ribbonSpread <= 1 && tierBad.length === 0 &&
    dom.medIllus.length === 10 && dom.medIllus.every((m) => m.h >= 54),
  clipBad.length
    ? `clipped: ${clipBad.map((c) => c.id).join(',')}`
    : `13 cards unclipped, hero ribbon y spread ${ribbonSpread.toFixed(1)}px, tiers ${tierBad.length ? 'bad' : 'all 4-tier'}`,
);

results.sort((a, b) => parseInt(a.name) - parseInt(b.name));
let failed = 0;
for (const r of results) {
  if (!r.ok) failed++;
  console.log(`${r.ok ? 'PASS' : 'FAIL'} ${r.name} — ${r.detail}`);
}
console.log(failed ? `VERIFY FAILED ${failed}/${results.length}` : `VERIFY PASSED ${results.length}/${results.length}`);
process.exit(failed ? 1 : 0);

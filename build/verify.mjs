import { existsSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildHtml, facts, openPage } from './render.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const results = [];
function gate(n, name, ok, detail = '') {
  results.push({ n, name, ok, detail });
  console.log(`${ok ? 'PASS' : 'FAIL'} ${n}. ${name}${detail ? ` — ${detail}` : ''}`);
}

const DOM_PROBE = `(() => {
  const rect = (el) => { const r = el.getBoundingClientRect();
    return { x: r.x, y: r.y, width: r.width, height: r.height, bottom: r.bottom, right: r.right }; };
  const all = (sel) => [...document.querySelectorAll(sel)];
  const overflow = [];
  const checkEls = all('.kpi-item,.kpi-figure,.kpi-label,.headline,.deck,.why-matters,.stat-pill,.brief-item,.utc-item,.dc-row,.subdeck,.mast-right');
  for (const el of checkEls) {
    if (el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1) {
      overflow.push(el.className + ':' + el.textContent.trim().slice(0, 42) +
        ' sw' + el.scrollWidth + '/' + el.clientWidth + ' sh' + el.scrollHeight + '/' + el.clientHeight);
    }
  }
  return {
    masthead: rect(document.querySelector('#band-masthead')),
    mastCount: document.querySelector('#mast-count').textContent,
    kpiBand: rect(document.querySelector('#band-kpi')),
    kpis: all('.kpi-item').map((el) => ({
      card: Number(el.dataset.card),
      figure: el.querySelector('.kpi-figure').textContent,
      pin: el.querySelector('.kpi-pin').textContent,
    })),
    heroes: all('.hero-card').map((el) => ({
      ...rect(el),
      why: el.querySelector('.why-matters')?.textContent.trim() || '',
      text: el.textContent,
    })),
    mediums: all('.med-card').map((el) => ({
      ...rect(el),
      svgH: el.querySelector('svg')?.getBoundingClientRect().height || 0,
      text: el.textContent,
    })),
    mapBox: rect(document.querySelector('#map-box')),
    briefsBox: rect(document.querySelector('#briefs-box')),
    briefCols: all('.brief-col').map((c) => c.querySelectorAll('.brief-item').length),
    briefFont: Math.min(...all('.brief-item').map((el) =>
      parseFloat(getComputedStyle(el).fontSize))),
    utcBand: rect(document.querySelector('#band-utc')),
    utcItems: all('.utc-item').map((el) => el.querySelector('b').textContent),
    dateCheck: rect(document.querySelector('#date-check')),
    legend: rect(document.querySelector('#legend-bar')),
    scrollHeight: document.documentElement.scrollHeight,
    pins: all('.map-pin').map((el) => ({
      id: Number(el.dataset.id), x: Number(el.dataset.x), y: Number(el.dataset.y),
    })),
    pills: all('.stat-pill').map((el) => el.textContent.trim()),
    overflow,
    bodyText: document.body.innerText,
    bandText: ['#band-kpi', '#band-heroes', '#band-medium', '#briefs-box', '#band-utc']
      .map((s) => document.querySelector(s).textContent).join(' '),
  };
})()`;

async function main() {
  const stories = facts.stories;
  const page = await openPage(buildHtml());
  let dom;
  try {
    dom = await page.evaluate(DOM_PROBE);
  } finally {
    page.close();
  }

  const heroes = stories.filter((s) => s.tier === 'hero');
  const mediums = stories.filter((s) => s.tier === 'medium');
  const briefs = stories.filter((s) => s.tier === 'brief');
  const regions = new Set(stories.map((s) => s.region));
  gate(1, 'exact story count + regions',
    stories.length === 35 && heroes.length === 3 && mediums.length === 10 &&
    briefs.length === 22 && regions.size >= 10 &&
    dom.mastCount.includes(`${stories.length} DATED STORIES`) &&
    dom.mastCount.includes(`${regions.size} REGIONS`),
    `${stories.length} stories, ${regions.size} regions`);

  gate(2, 'masthead + KPI band geometry',
    dom.masthead.bottom <= 80 && dom.kpis.length === 6 &&
    dom.kpiBand.y >= 74 && dom.kpiBand.bottom <= 138,
    `masthead bottom ${dom.masthead.bottom}, kpi y ${dom.kpiBand.y} bottom ${dom.kpiBand.bottom}`);

  const cardText = (id) => {
    const s = stories.find((x) => x.id === id);
    const domCard = [...dom.heroes, ...dom.mediums][id - 1];
    return { factsText: JSON.stringify(s), domText: domCard ? domCard.text : '' };
  };
  const kpiOk = facts.kpis.length === 6 && facts.kpis.every((k, i) => {
    const d = dom.kpis[i];
    const { factsText, domText } = cardText(k.cardId);
    return k.cardId >= 1 && k.cardId <= 13 && d && d.card === k.cardId &&
      d.pin === String(k.cardId) && d.figure === k.figure &&
      factsText.includes(k.figure) && domText.includes(k.figure);
  });
  gate(3, 'zero-orphan KPI verbatim', kpiOk,
    facts.kpis.map((k) => `${k.figure}->#${k.cardId}`).join(' '));

  const h = dom.heroes;
  gate(4, '3 equal heroes with WHY IT MATTERS',
    h.length === 3 && h.every((c) => Math.abs(c.y - h[0].y) <= 2) &&
    h.every((c) => Math.abs(c.width - h[0].width) <= 3) &&
    h.every((c) => c.why.startsWith('WHY IT MATTERS:')),
    `widths ${h.map((c) => Math.round(c.width)).join('/')}`);

  const m = dom.mediums;
  const rowYs = [...new Set(m.map((c) => Math.round(c.y)))];
  gate(5, '10 medium cards 2 rows x 5 cols',
    m.length === 10 && rowYs.length === 2 &&
    rowYs.every((y) => m.filter((c) => Math.round(c.y) === y).length === 5) &&
    m.every((c) => c.svgH >= 52),
    `rows at y ${rowYs.join('/')}`);

  gate(6, 'bottom-left map + bottom-right 2-col briefs',
    dom.mapBox.x <= 18 && dom.mapBox.y >= 680 &&
    dom.mapBox.width >= 275 && dom.mapBox.width <= 310 &&
    dom.briefsBox.x >= 305 && dom.briefsBox.y >= 680 &&
    dom.briefCols.length === 2 && dom.briefCols.every((n) => n === 11),
    `map x${Math.round(dom.mapBox.x)} y${Math.round(dom.mapBox.y)} w${Math.round(dom.mapBox.width)}, briefs x${Math.round(dom.briefsBox.x)} cols ${dom.briefCols.join('+')}`);

  const toMin = (t) => { const [hh, mm] = t.split(':').map(Number); return hh * 60 + mm; };
  gate(7, 'chronological UTC strip',
    dom.utcBand.y >= 924 && dom.utcBand.bottom <= 962 && dom.utcItems.length === 5 &&
    dom.utcItems.every((t, i) => i === 0 || toMin(t) > toMin(dom.utcItems[i - 1])),
    dom.utcItems.join(' '));

  gate(8, 'footer + canvas boundary',
    dom.dateCheck.y >= 954 && dom.legend.bottom <= 1022 && dom.scrollHeight <= 1024,
    `date-check y${Math.round(dom.dateCheck.y)}, legend bottom ${Math.round(dom.legend.bottom)}, scrollH ${dom.scrollHeight}`);

  const bandLower = dom.bandText.toLowerCase();
  const banned = facts.dateCheck.excluded.flatMap((e) => e.banKeywords)
    .filter((k) => bandLower.includes(k.toLowerCase()));
  gate(9, 'cross-exclusion contradiction', banned.length === 0,
    banned.length ? `found: ${banned.join(', ')}` : 'no banned keywords in story bands');

  const partsOk = stories.every((s) => {
    if (!s.parts) return true;
    const sum = s.parts.reduce((a, p) => a + p.value, 0);
    return sum === s.total && s.parts.every((p) => dom.bodyText.includes(String(p.value)));
  });
  gate(10, 'composite arithmetic', partsOk, 'no split totals shown' );

  let minDist = Infinity;
  for (let i = 0; i < dom.pins.length; i++) {
    for (let j = i + 1; j < dom.pins.length; j++) {
      minDist = Math.min(minDist, Math.hypot(
        dom.pins[i].x - dom.pins[j].x, dom.pins[i].y - dom.pins[j].y));
    }
  }
  gate(11, 'map pin geometry',
    dom.pins.length === 13 &&
    dom.pins.every((p) => p.x >= 0 && p.x <= 280 && p.y >= 0 && p.y <= 140) &&
    minDist >= 13.5,
    `13 pins, min center distance ${minDist.toFixed(1)}px`);

  const glyphBad = ['...', '…', '½', '¼', '¾', '≥', '≤']
    .filter((g) => dom.bodyText.includes(g));
  const dup = dom.bodyText.match(/\b([A-Za-z]{3,})\s+\1\b/i);
  gate(12, 'zero overflow / ellipsis / glyph hazards',
    dom.overflow.length === 0 && glyphBad.length === 0 && !dup && dom.briefFont >= 11.4,
    dom.overflow.length ? dom.overflow.slice(0, 4).join(' | ')
      : `brief font ${dom.briefFont}px, no glyph hazards${dup ? `, dup: ${dup[0]}` : ''}`);

  gate(13, 'unit-qualified stat pills',
    dom.pills.length === 13 && dom.pills.every((p) => /[A-Za-z%]/.test(p)),
    dom.pills.join(' | '));

  const pngPath = join(here, '..', 'entry.png');
  let pngOk = false;
  let pngDetail = 'entry.png missing';
  if (existsSync(pngPath)) {
    const buf = readFileSync(pngPath);
    const sig = buf.subarray(0, 8).toString('hex') === '89504e470d0a1a0a';
    const w = buf.readUInt32BE(16);
    const hgt = buf.readUInt32BE(20);
    const size = statSync(pngPath).size;
    pngOk = sig && w === 1024 && hgt === 1024 && size <= 1048576;
    pngDetail = `${w}x${hgt}, ${size} bytes`;
  }
  gate(14, 'output file', pngOk, pngDetail);

  const passed = results.filter((r) => r.ok).length;
  if (passed === 14) {
    console.log('VERIFY PASSED 14/14');
  } else {
    console.log(`VERIFY FAILED ${passed}/14`);
    process.exit(1);
  }
}

main().catch((err) => { console.error(err); process.exit(1); });

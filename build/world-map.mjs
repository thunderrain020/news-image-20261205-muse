import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const topo = JSON.parse(readFileSync(join(here, 'land-110m.json'), 'utf8'));

function decodeArcs() {
  const { scale, translate } = topo.transform;
  return topo.arcs.map((arc) => {
    let x = 0;
    let y = 0;
    return arc.map(([dx, dy]) => {
      x += dx;
      y += dy;
      return [x * scale[0] + translate[0], y * scale[1] + translate[1]];
    });
  });
}

const arcs = decodeArcs();

function ringPoints(ring) {
  const pts = [];
  for (const idx of ring) {
    const arc = idx >= 0 ? arcs[idx] : [...arcs[~idx]].reverse();
    for (let i = pts.length ? 1 : 0; i < arc.length; i++) pts.push(arc[i]);
  }
  return pts;
}

export function project(lon, lat) {
  return [((lon + 180) / 360) * 280, ((90 - lat) / 180) * 140];
}

function landPath() {
  const parts = [];
  for (const geom of topo.objects.land.geometries) {
    const polys = geom.type === 'Polygon' ? [geom.arcs] : geom.arcs;
    for (const poly of polys) {
      for (const ring of poly) {
        const pts = ringPoints(ring);
        if (pts.every(([, lat]) => lat < -60)) continue;
        const d = pts
          .map(([lon, lat], i) => {
            const [x, y] = project(lon, Math.max(-60, Math.min(85, lat)));
            return `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`;
          })
          .join('');
        parts.push(d + 'Z');
      }
    }
  }
  return parts.join('');
}

export function placePins(stories) {
  const pins = stories.map((s) => {
    const [x0, y0] = project(s.lon, s.lat);
    return { id: s.id, x0, y0, x: x0, y: y0 };
  });
  for (let iter = 0; iter < 300; iter++) {
    let moved = false;
    for (let i = 0; i < pins.length; i++) {
      for (let j = i + 1; j < pins.length; j++) {
        const a = pins[i];
        const b = pins[j];
        let dx = b.x - a.x;
        let dy = b.y - a.y;
        let dist = Math.hypot(dx, dy);
        if (dist < 13.5) {
          if (dist < 0.01) { dx = 1; dy = 0.3; dist = Math.hypot(dx, dy); }
          const push = ((13.5 - dist) / 2 + 0.05) / dist;
          a.x -= dx * push;
          a.y -= dy * push;
          b.x += dx * push;
          b.y += dy * push;
          moved = true;
        }
      }
    }
    for (const p of pins) {
      const nx = p.x - p.x0;
      const ny = p.y - p.y0;
      const n = Math.hypot(nx, ny);
      if (n > 10) {
        p.x = p.x0 + (nx / n) * 10;
        p.y = p.y0 + (ny / n) * 10;
      }
      p.x = Math.max(7, Math.min(273, p.x));
      p.y = Math.max(7, Math.min(133, p.y));
    }
    if (!moved) break;
  }
  return pins;
}

export function renderMap(stories) {
  const pins = placePins(stories);
  const pinSvg = pins.map((p) => {
    const moved = Math.hypot(p.x - p.x0, p.y - p.y0);
    const tick = moved > 3
      ? `<line x1="${p.x0.toFixed(1)}" y1="${p.y0.toFixed(1)}" x2="${p.x.toFixed(1)}" y2="${p.y.toFixed(1)}" stroke="#475569" stroke-width="0.7"/><circle cx="${p.x0.toFixed(1)}" cy="${p.y0.toFixed(1)}" r="1.4" fill="#475569"/>`
      : '';
    return `${tick}<g class="map-pin" data-id="${p.id}" data-x="${p.x.toFixed(2)}" data-y="${p.y.toFixed(2)}"><circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="6.2" fill="#B91C1C" stroke="#FFFFFF" stroke-width="1"/><text x="${p.x.toFixed(1)}" y="${(p.y + 3).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="8.5" font-weight="bold" fill="#FFFFFF">${p.id}</text></g>`;
  }).join('');
  return `<svg id="world-map-svg" viewBox="0 0 280 140" width="280" height="140"><rect width="280" height="140" fill="#DCEAF2"/><path d="${landPath()}" fill="#C8D5C3" stroke="#64748B" stroke-width="0.6"/>${pinSvg}</svg>`;
}

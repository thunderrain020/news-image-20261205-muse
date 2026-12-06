import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));

// Natural Earth 110m land, equirectangular into 280x192, lat -56..+80.
export const MAP_W = 280;
export const MAP_H = 192;
const LAT_TOP = 80;
const LAT_BOT = -56;

export function project(lon, lat) {
  return [
    ((lon + 180) / 360) * MAP_W,
    ((LAT_TOP - lat) / (LAT_TOP - LAT_BOT)) * MAP_H,
  ];
}

function loadLandPolygons() {
  const topo = JSON.parse(readFileSync(join(here, 'land-110m.json'), 'utf8'));
  const { scale, translate } = topo.transform;
  const arcs = topo.arcs.map((arc) => {
    let x = 0;
    let y = 0;
    return arc.map(([dx, dy]) => {
      x += dx;
      y += dy;
      return [x * scale[0] + translate[0], y * scale[1] + translate[1]];
    });
  });
  const arcPoints = (index) =>
    index >= 0 ? arcs[index] : [...arcs[~index]].reverse();
  const ringPoints = (ring) => ring.flatMap((i) => arcPoints(i).slice(1));
  const polygons = [];
  for (const geom of topo.objects.land.geometries) {
    const polys = geom.type === 'Polygon' ? [geom.arcs] : geom.arcs;
    for (const poly of polys) {
      const rings = poly.map(ringPoints);
      const lats = rings.flatMap((r) => r.map((p) => p[1]));
      if (Math.max(...lats) < -60) continue; // drop Antarctica
      polygons.push(rings);
    }
  }
  return polygons;
}

function landPath() {
  return loadLandPolygons()
    .map((rings) =>
      rings
        .filter(
          (ring) =>
            ring.length >= 30 ||
            !ring.some(
              (p, i) =>
                Math.abs(p[0] - ring[(i + 1) % ring.length][0]) > 180,
            ),
        )
        .map((ring) => {
          const jumps = ring.some(
            (p, i) =>
              Math.abs(p[0] - ring[(i + 1) % ring.length][0]) > 180,
          );
          return (
            ring
              .map(([lon, lat], i) => {
                const useLon = jumps && lon < -150 ? 179.9 : lon;
                const [x, y] = project(
                  useLon,
                  Math.max(LAT_BOT, Math.min(LAT_TOP, lat)),
                );
                return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
              })
              .join('') + 'Z'
          );
        })
        .join(''),
    )
    .join('');
}

// Deterministic repulsion so pins never overlap (min center distance 14.5px).
export function placePins(stories) {
  const pins = stories.map((s) => {
    const [x, y] = project(s.lon, s.lat);
    return { id: s.id, ox: x, oy: y, x, y };
  });
  const MIN = 14.5;
  for (let iter = 0; iter < 300; iter++) {
    let moved = false;
    for (let i = 0; i < pins.length; i++) {
      for (let j = i + 1; j < pins.length; j++) {
        const a = pins[i];
        const b = pins[j];
        let dx = b.x - a.x;
        let dy = b.y - a.y;
        let d = Math.hypot(dx, dy);
        if (d >= MIN) continue;
        if (d < 0.01) {
          dx = 0.7;
          dy = 0.7;
          d = 1;
        }
        const push = ((MIN - d) / 2) * 1.02;
        const ux = dx / d;
        const uy = dy / d;
        a.x -= ux * push;
        a.y -= uy * push;
        b.x += ux * push;
        b.y += uy * push;
        moved = true;
      }
    }
    for (const p of pins) {
      p.x = Math.max(8, Math.min(MAP_W - 8, p.x));
      p.y = Math.max(8, Math.min(MAP_H - 8, p.y));
    }
    if (!moved) break;
  }
  return pins;
}

export function renderMap(stories) {
  const pins = placePins(stories);
  const pinSvg = pins
    .map((p) => {
      const moved = Math.hypot(p.x - p.ox, p.y - p.oy);
      const tick =
        moved > 3
          ? `<line x1="${p.ox.toFixed(1)}" y1="${p.oy.toFixed(1)}" x2="${p.x.toFixed(1)}" y2="${p.y.toFixed(1)}" stroke="#10233F" stroke-width="0.7"/><circle cx="${p.ox.toFixed(1)}" cy="${p.oy.toFixed(1)}" r="1.6" fill="#10233F"/>`
          : '';
      const fill = p.id <= 3 ? '#B91C1C' : '#10233F';
      return `${tick}<g class="map-pin" data-id="${p.id}" data-x="${p.x.toFixed(1)}" data-y="${p.y.toFixed(1)}"><circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="6.8" fill="${fill}" stroke="#FFFFFF" stroke-width="1.2"/><text x="${p.x.toFixed(1)}" y="${(p.y + 3).toFixed(1)}" text-anchor="middle" font-family="Liberation Sans, Arial, sans-serif" font-size="8.5" font-weight="800" fill="#FFFFFF">${p.id}</text></g>`;
    })
    .join('');
  return `<svg id="world-map-svg" viewBox="0 0 ${MAP_W} ${MAP_H}" width="${MAP_W}" height="${MAP_H}" role="img" aria-label="World map with numbered story pins"><rect width="${MAP_W}" height="${MAP_H}" fill="#D6E9F5"/><path d="${landPath()}" fill="#C3D8B0" stroke="#6F8763" stroke-width="0.75" fill-rule="evenodd"/>${pinSvg}</svg>`;
}

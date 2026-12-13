// Pure layout for the "Hvor vi arbejder" map: projection, smoothed coastline paths and
// collision-free label placement. Works for ANY list of towns — the map bounds are computed
// from the towns' geo (with padding, extra room on the sea side), never hard-coded per town.
// Deterministic (same output on server and client), so it runs once at module load.
import type { Area } from '@/lib/areas';
import * as G from './areasMapGeo';

type Pt = [number, number];
export type Box = { x0: number; y0: number; x1: number; y1: number };
export type Anchor = 'start' | 'middle' | 'end';
export interface Label { x: number; y: number; anchor: Anchor; box: Box }
export interface MapPin {
  slug: string;
  name: string;
  postal: string;
  text: string; // label text (may be shorter than the name, e.g. "Lyngby")
  x: number;
  y: number;
  tier: 0 | 1 | 2; // 1 = curated label, 2 = secondary label (only if there is room), 0 = hover only
  label: Label | null; // permanent label (null = hover/focus only)
  hover: Label; // where the label goes when the town is hovered/focused
}
export interface Deco { text: string; x: number; y: number; kind: 'sea' | 'island' | 'country' | 'lake' }
export interface MapLayout {
  W: number;
  H: number;
  land: string; // Zealand fill
  coast: string; // Zealand coastline stroke
  islands: string[]; // Amager, Saltholm, Ven (closed paths, filled + stroked)
  sweden: string;
  swedenCoast: string;
  lakes: string[];
  decos: Deco[];
  city: { x: number; y: number; r: number; label: Label | null } | null; // København (when inside the map)
  cityHint: { x: number; y: number } | null; // "↓ København" when the city is south of the map
  compass: { x: number; y: number; km: number; len: number };
  pins: MapPin[];
}

// --- typography (SVG user units; the map is 400 units wide and drawn at ~340–420 px) ---
export const FONT = { town: 11, hover: 11.5, city: 14, sea: 15, island: 10.5, country: 8.5, lake: 8.5 };
const PILL = { x: 5, y: 3.5 };

// Curated permanent labels (by slug or folded name; whichever towns exist). Tier 1 is always
// tried first; tier 2 only appears where there is generous free space. Everything else is
// hover/focus only, so the dense city + Gentofte area stays readable.
const TIER1 = [
  'frederiksberg', 'hellerup', 'kongens-lyngby', 'holte', 'hoersholm', 'dragoer', 'humlebaek',
  'hornbaek', 'helsingoer', 'farum', 'vaerloese', 'gentofte', 'klampenborg',
];
const TIER2 = [
  'charlottenlund', 'vedbaek', 'rungsted', 'birkeroed', 'alleroed', 'nivaa', 'espergaerde', 'fredensborg',
  'virum', 'naerum', 'skodsborg', 'oesterbro', 'lynge',
];
const SHORT: Record<string, string> = { 'kongens-lyngby': 'Lyngby' };

export const fold = (s: string) =>
  s.toLowerCase().replace(/æ/g, 'ae').replace(/ø/g, 'oe').replace(/å/g, 'aa')
    .normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Rough text widths (no DOM measuring during SSR). Inter ≈ 0.52em lowercase / 0.68em caps.
function textW(s: string, f: number, serif = false, track = 0) {
  let w = 0;
  for (const ch of s) w += ch === ' ' ? 0.28 : /[A-ZÆØÅ]/.test(ch) ? 0.68 : /[iljt.,']/.test(ch) ? 0.3 : /[mw]/.test(ch) ? 0.8 : 0.54;
  return w * f * (serif ? 0.95 : 1.04) + track * Math.max(0, s.length - 1);
}

const r1 = (n: number) => Math.round(n * 10) / 10;
const fmt = (p: Pt) => `${r1(p[0])} ${r1(p[1])}`;
const hit = (a: Box, b: Box, m = 0) => a.x0 - m < b.x1 && a.x1 + m > b.x0 && a.y0 - m < b.y1 && a.y1 + m > b.y0;

// Catmull-Rom spline through the points, as cubic Béziers.
function smooth(pts: Pt[], closed: boolean) {
  const n = pts.length;
  if (n < 2) return '';
  const p = (i: number) => (closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${fmt(pts[0])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [p0, p1, p2, p3] = [p(i - 1), p(i), p(i + 1), p(i + 2)];
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${fmt(c1)} ${fmt(c2)} ${fmt(p2)}`;
  }
  return closed ? `${d}Z` : d;
}

function inside([x, y]: Pt, poly: Pt[]) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}

const validGeo = (a: Area) =>
  Array.isArray(a.geo) && a.geo[0] > 54.5 && a.geo[0] < 57.5 && a.geo[1] > 10.5 && a.geo[1] < 13.5;

export function layoutMap(areas: Area[], W = 400): MapLayout {
  const towns = areas.filter(validGeo);
  const lats = towns.length ? towns.map((a) => a.geo[0]) : [55.73, 55.885];
  const lons = towns.length ? towns.map((a) => a.geo[1]) : [12.36, 12.6];
  const KM = 111.2;
  const kx = Math.cos(((Math.min(...lats) + Math.max(...lats)) / 2) * (Math.PI / 180));
  const X = (lon: number) => lon * kx * KM;
  const Y = (lat: number) => lat * KM;

  // Bounds in km (y up) + padding; the east (Øresund) side gets extra room for coastal labels.
  let x0 = X(Math.min(...lons));
  let x1 = X(Math.max(...lons));
  let y0 = Y(Math.min(...lats));
  let y1 = Y(Math.max(...lats));
  const sx = Math.max(x1 - x0, 6);
  const sy = Math.max(y1 - y0, 6);
  const cx = (x0 + x1) / 2;
  const cy = (y0 + y1) / 2;
  x0 = cx - sx / 2 - Math.max(2.5, 0.07 * sx);
  x1 = cx + sx / 2 + Math.max(6, 0.3 * sx);
  y0 = cy - sy / 2 - Math.max(2.5, 0.06 * sy);
  y1 = cy + sy / 2 + Math.max(2.5, 0.06 * sy);
  // Keep the frame between 0.7:1 (tall) and 1.3:1 (wide): widen towards the sea / grow evenly.
  if ((x1 - x0) / (y1 - y0) < 0.7) {
    const e = 0.7 * (y1 - y0) - (x1 - x0);
    x0 -= e * 0.3;
    x1 += e * 0.7;
  } else if ((x1 - x0) / (y1 - y0) > 1.3) {
    const e = (x1 - x0) / 1.3 - (y1 - y0);
    y0 -= e / 2;
    y1 += e / 2;
  }
  const scale = W / (x1 - x0); // units per km
  const H = Math.round((y1 - y0) * scale);
  const P = ([lat, lon]: G.LatLon): Pt => [(X(lon) - x0) * scale, (y1 - Y(lat)) * scale];
  const Ps = (l: G.LatLon[]) => l.map(P);

  // --- geography ---
  const coastPts = Ps(G.ZEALAND_COAST);
  const zealandPoly = [...coastPts, ...Ps(G.ZEALAND_CLOSE)];
  const amager = Ps(G.AMAGER);
  const saltholm = Ps(G.SALTHOLM);
  const ven = Ps(G.VEN);
  const swedenCoastPts = Ps(G.SWEDEN_COAST);
  const swedenPoly = [...swedenCoastPts, ...Ps(G.SWEDEN_CLOSE)];
  const landPolys = [zealandPoly, amager, saltholm, ven, swedenPoly];
  const isWater = (p: Pt) => !landPolys.some((poly) => inside(p, poly));
  const close = (pts: Pt[]) => pts.map((p) => ` L${fmt(p)}`).join('') + 'Z';
  const coast = smooth(coastPts, false);
  const swedenCoast = smooth(swedenCoastPts, false);

  // --- label placement ---
  const inView = (b: Box, m = 3) => b.x0 >= m && b.y0 >= m && b.x1 <= W - m && b.y1 <= H - m;
  const samples = (b: Box): Pt[] => {
    const out: Pt[] = [];
    for (let i = 0; i <= 4; i++) for (let j = 0; j <= 2; j++) out.push([b.x0 + ((b.x1 - b.x0) * i) / 4, b.y0 + ((b.y1 - b.y0) * j) / 2]);
    return out;
  };
  const taken: Box[] = []; // placed labels + reserved decorations

  const pinsRaw = towns.map((a) => {
    const [x, y] = P(a.geo);
    const keys = [a.slug, fold(a.name)];
    const t1 = TIER1.findIndex((k) => keys.includes(k));
    const t2 = TIER2.findIndex((k) => keys.includes(k));
    return { a, x, y, tier: (t1 >= 0 ? 1 : t2 >= 0 ? 2 : 0) as 0 | 1 | 2, rank: t1 >= 0 ? t1 : t2 >= 0 ? 100 + t2 : 999 };
  });
  const pinBoxes = pinsRaw.map((p) => ({ x0: p.x - 3.5, y0: p.y - 3.5, x1: p.x + 3.5, y1: p.y + 3.5 }));
  const pinHit = (b: Box, self: number, m: number) => pinBoxes.some((pb, i) => i !== self && hit(b, pb, m));

  const mkLabel = (ax: number, base: number, anchor: Anchor, w: number, f: number): Label => {
    const bx0 = anchor === 'start' ? ax : anchor === 'end' ? ax - w : ax - w / 2;
    return { x: r1(ax), y: r1(base), anchor, box: { x0: bx0, x1: bx0 + w, y0: base - 0.76 * f, y1: base + 0.22 * f } };
  };
  // Candidate positions around a point, in order of preference (sea side first for coastal towns).
  const around = (x: number, y: number, w: number, f: number, d: number, seaward: boolean) => {
    const c = {
      E: mkLabel(x + d, y + 0.3 * f, 'start', w, f),
      W: mkLabel(x - d, y + 0.3 * f, 'end', w, f),
      N: mkLabel(x, y - d - 0.22 * f, 'middle', w, f),
      S: mkLabel(x, y + d + 0.76 * f, 'middle', w, f),
      NE: mkLabel(x + 0.6 * d, y - 0.6 * d - 0.22 * f, 'start', w, f),
      SE: mkLabel(x + 0.6 * d, y + 0.6 * d + 0.76 * f, 'start', w, f),
      NW: mkLabel(x - 0.6 * d, y - 0.6 * d - 0.22 * f, 'end', w, f),
      SW: mkLabel(x - 0.6 * d, y + 0.6 * d + 0.76 * f, 'end', w, f),
    };
    return seaward ? [c.E, c.NE, c.SE, c.W, c.N, c.S, c.NW, c.SW] : [c.W, c.E, c.NW, c.SW, c.NE, c.SE, c.N, c.S];
  };
  const seaward = (x: number, y: number) => isWater([x + 2.2 * scale, y]);

  // 1) Compass + scale bar: the first map corner that is open water.
  const km = [1, 2, 5, 10, 20].reduce((b, k) => (Math.abs(k * scale - 55) < Math.abs(b * scale - 55) ? k : b), 5);
  const cw = Math.max(km * scale, 30) + 8;
  const corners: Pt[] = [[W - 12 - cw, H - 58], [W - 12 - cw, 12], [12, H - 58], [12, 12]];
  const corner = corners.find(([x, y]) => {
    const b = { x0: x, y0: y, x1: x + cw, y1: y + 46 };
    return samples(b).every(isWater) && !pinHit(b, -1, 6);
  }) ?? corners[0];
  taken.push({ x0: corner[0], y0: corner[1], x1: corner[0] + cw, y1: corner[1] + 46 });
  const compass = { x: r1(corner[0] + cw), y: r1(corner[1]), km, len: r1(km * scale) };

  // 2) København: soft glow + serif label when the centre is on the map, else a "↓" hint.
  let city: MapLayout['city'] = null;
  let cityHint: MapLayout['cityHint'] = null;
  const [cpx, cpy] = P(G.CPH_CENTRE);
  if (cpx > 10 && cpx < W - 10 && cpy > 10 && cpy < H - 10) {
    const w = textW('København', FONT.city, true);
    const cands = around(cpx, cpy, w, FONT.city, 9, false);
    const order = [cands[3], cands[7], cands[5], cands[0], cands[1], cands[2], cands[4], cands[6]]; // S, SW, SE, W …
    const label = order.find((l) => inView(l.box, 4) && !pinHit(l.box, -1, 3) && !taken.some((t) => hit(l.box, t, 3))) ?? null;
    if (label) taken.push(label.box);
    city = { x: r1(cpx), y: r1(cpy), r: r1(3.2 * scale), label };
  } else if (cpy >= H - 10) {
    cityHint = { x: r1(Math.min(Math.max(cpx, 60), W - 60)), y: H - 8 };
    taken.push({ x0: cityHint.x - 40, y0: H - 20, x1: cityHint.x + 40, y1: H });
  }

  // 3) Town labels: tier 1, then the sea/island/country names, then tier 2 where there is room.
  const labels = new Map<number, Label>();
  const placeTowns = (tier: 1 | 2) => {
    const idx = pinsRaw.map((p, i) => i).filter((i) => pinsRaw[i].tier === tier).sort((i, j) => pinsRaw[i].rank - pinsRaw[j].rank);
    const [mLab, mPin] = tier === 1 ? [3, 1.5] : [7, 5];
    for (const i of idx) {
      const p = pinsRaw[i];
      const text = SHORT[p.a.slug] ?? p.a.name;
      const w = textW(text, FONT.town);
      const label = around(p.x, p.y, w, FONT.town, 6.5, seaward(p.x, p.y)).find(
        (l) => inView(l.box) && !pinHit(l.box, i, mPin) && !taken.some((t) => hit(l.box, t, mLab)),
      );
      if (label) {
        labels.set(i, label);
        taken.push(label.box);
      }
    }
  };
  placeTowns(1);

  const decos: Deco[] = [];
  // Find a free spot for a decorative name inside a region, closest to a target point.
  const placeDeco = (text: string, kind: Deco['kind'], f: number, track: number, target: Pt, ok: (p: Pt) => boolean, serif = true) => {
    const w = textW(text, f, serif, track);
    const grid: [number, number, number][] = [];
    for (let y = 10; y < H - 6; y += 6) {
      for (let x = 6 + w / 2; x < W - 6 - w / 2; x += 6) grid.push([x, y, (x - target[0]) ** 2 + (y - target[1]) ** 2]);
    }
    grid.sort((a, b) => a[2] - b[2]);
    for (const [x, y] of grid) {
      if (!ok([x, y - 0.27 * f])) continue; // cheap test first (box centre)
      const l = mkLabel(x, y, 'middle', w, f);
      const b = { x0: l.box.x0 - 3, y0: l.box.y0 - 3, x1: l.box.x1 + 3, y1: l.box.y1 + 3 };
      if (!inView(b, 2) || pinHit(b, -1, 3) || taken.some((t) => hit(b, t, 3)) || !samples(b).every(ok)) continue;
      taken.push(l.box);
      decos.push({ text, kind, x: l.x, y: l.y });
      return;
    }
  };
  placeDeco('Øresund', 'sea', FONT.sea, 1.5, [W * 0.78, H * 0.42], isWater);
  const inAmager = (p: Pt) => inside(p, amager);
  const amc = P([55.622, 12.598]);
  if (amc[0] > 20 && amc[0] < W - 20 && amc[1] > 20 && amc[1] < H - 20) placeDeco('Amager', 'island', FONT.island, 0.5, amc, inAmager);
  const inSweden = (p: Pt) => inside(p, swedenPoly);
  placeDeco('SVERIGE', 'country', FONT.country, 3, [W * 0.92, H * 0.08], inSweden, false);
  for (const [lake, name] of [[G.FURESOE, 'Furesø'], [G.ESRUM_SOE, 'Esrum Sø']] as const) {
    const poly = Ps(lake);
    const c: Pt = [poly.reduce((s, p) => s + p[0], 0) / poly.length, poly.reduce((s, p) => s + p[1], 0) / poly.length];
    const w = textW(name, FONT.lake, true);
    const l = mkLabel(c[0], c[1] + 0.3 * FONT.lake, 'middle', w, FONT.lake);
    const fits = samples({ x0: l.box.x0 - 1, y0: l.box.y0, x1: l.box.x1 + 1, y1: l.box.y1 }).every((p) => inside(p, poly));
    if (fits && inView(l.box, 6) && !pinHit(l.box, -1, 2) && !taken.some((t) => hit(l.box, t, 2))) {
      taken.push(l.box);
      decos.push({ text: name, kind: 'lake', x: l.x, y: l.y });
    }
  }

  placeTowns(2);

  // Hover/focus label for every town (drawn on a pill in the top layer, so overlaps are fine).
  const pins: MapPin[] = pinsRaw.map((p, i) => {
    const text = SHORT[p.a.slug] ?? p.a.name;
    const w = textW(text, FONT.hover) + 1;
    const cands = around(p.x, p.y, w, FONT.hover, 8 + PILL.x * 0.5, seaward(p.x, p.y));
    const padded = (l: Label) => ({ x0: l.box.x0 - PILL.x, y0: l.box.y0 - PILL.y, x1: l.box.x1 + PILL.x, y1: l.box.y1 + PILL.y });
    const hover =
      labels.get(i) && inView(padded(labels.get(i)!), 1) ? labels.get(i)! :
      cands.find((l) => inView(padded(l), 2) && !pinHit(padded(l), i, 0)) ?? cands.find((l) => inView(padded(l), 2)) ?? cands[0];
    return {
      slug: p.a.slug,
      name: p.a.name,
      postal: p.a.postal,
      text,
      x: r1(p.x),
      y: r1(p.y),
      tier: p.tier,
      label: labels.get(i) ?? null,
      hover: { ...hover, box: padded(hover) },
    };
  });

  return {
    W,
    H,
    land: coast + close(Ps(G.ZEALAND_CLOSE)),
    coast,
    islands: [smooth(amager, true), smooth(saltholm, true), smooth(ven, true)],
    sweden: swedenCoast + close(Ps(G.SWEDEN_CLOSE)),
    swedenCoast,
    lakes: [smooth(Ps(G.FURESOE), true), smooth(Ps(G.ESRUM_SOE), true)],
    decos,
    city,
    cityHint,
    compass,
    pins,
  };
}

export { hit };

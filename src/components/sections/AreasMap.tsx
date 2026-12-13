'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { areas, type Area } from '@/lib/areas';
import { layoutMap, fold, hit, FONT } from './areasMapLayout';

// "Where we work": an illustrative (not survey-accurate) map of Copenhagen and the suburbs
// around it — Zealand's Øresund coast from Køge Bugt to Hornbæk, Amager with Dragør — next to
// the town list, grouped by municipality. Bounds, pins and labels are computed from the towns'
// geo in src/lib/areas.ts (see areasMapLayout.ts), so new towns appear automatically. Every town
// links to its /omraader page; hovering or focusing a town in the list lights up its pin (and
// vice versa). Only a curated set of labels is shown permanently; the rest appear on hover/focus.

const MAP = layoutMap(areas);
const LAND = '#22334F';
const ABROAD = '#1F2F4D'; // Sweden, Saltholm, Ven: land, but quieter than the served area
const SEA = '#1B2B4A';
const ACCENT = '#6BA8CE';

// List groups (municipalities) in a fixed reading order — the city first, then outwards and
// north. Municipalities not in this list are appended from south to north.
const MUN_ORDER = [
  'koebenhavn', 'frederiksberg', 'dragoer', 'taarnby', 'gentofte', 'gladsaxe', 'lyngby-taarbaek',
  'furesoe', 'rudersdal', 'alleroed', 'hoersholm', 'fredensborg', 'helsingoer',
];
const munRank = (m: string) => {
  const k = fold(m).replace(/-kommune$/, '');
  const i = MUN_ORDER.findIndex((o) => k === o || k === `${o}s`);
  return i >= 0 ? i : 100;
};
const GROUPS = (() => {
  const by = new Map<string, Area[]>();
  for (const a of areas) by.set(a.municipality, [...(by.get(a.municipality) ?? []), a]);
  const meanLat = (l: Area[]) => l.reduce((s, a) => s + (a.geo?.[0] ?? 0), 0) / l.length;
  return [...by.entries()]
    .map(([name, towns]) => ({ name, towns }))
    .sort((a, b) => munRank(a.name) - munRank(b.name) || meanLat(a.towns) - meanLat(b.towns));
})();

const halo = { stroke: SEA, strokeWidth: 3, strokeLinejoin: 'round' as const, paintOrder: 'stroke' as const };

export default function AreasMap() {
  const { t, locale } = useLanguage();
  const c = t.areasMap;
  const [active, setActive] = useState<string | null>(null);
  const on = (slug: string) => () => setActive(slug);
  const off = () => setActive(null);
  const act = active ? MAP.pins.find((p) => p.slug === active) : undefined;
  const { W, H } = MAP;

  const townLink = (a: Area) => (
    <Link
      href={`/omraader/${a.slug}/`}
      onMouseEnter={on(a.slug)}
      onMouseLeave={off}
      onFocus={on(a.slug)}
      onBlur={off}
      className={`flex items-baseline gap-1.5 py-[3px] text-[13px] sm:text-sm transition-colors ${active === a.slug ? 'text-accent' : 'text-white/85 hover:text-accent'}`}
    >
      <span className="whitespace-nowrap">{a.name}</span>
      <span aria-hidden="true" className="flex-1 min-w-[8px] border-b border-dotted border-white/20 translate-y-[-3px]" />
      <span className="text-white/60 text-[11px] sm:text-xs tabular-nums">{a.postal}</span>
    </Link>
  );

  return (
    <section id="areas" className="scroll-mt-20 py-14 md:py-20 bg-primary text-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 grid lg:grid-cols-12 gap-x-14 gap-y-8 items-center">
        <div className="lg:col-span-6 min-w-0 lg:self-end">
          <p className="text-accent text-xs tracking-widest uppercase font-semibold mb-3">{c.badge}</p>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold">{c.heading}</h2>
          <p className="text-white/70 mt-3 max-w-xl leading-relaxed">{c.lede}</p>
        </div>

        <figure className="lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:row-span-2">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label={c.mapLabel}
            className="block w-full h-auto max-w-[420px] lg:max-w-[500px] mx-auto select-none"
          >
            <defs>
              <pattern id="am-water" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
                <line x1="0" y1="0" x2="0" y2="7" stroke="rgba(107,168,206,0.2)" strokeWidth="1" />
              </pattern>
              <radialGradient id="am-fade" cx="0.5" cy="0.5" r="0.62">
                <stop offset="68%" stopColor="#fff" />
                <stop offset="100%" stopColor="#000" />
              </radialGradient>
              <mask id="am-mask">
                <rect width={W} height={H} fill="url(#am-fade)" />
              </mask>
              <radialGradient id="am-glow">
                <stop offset="0%" stopColor="#9CC6E2" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#9CC6E2" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="am-city">
                <stop offset="0%" stopColor={ACCENT} stopOpacity="0.3" />
                <stop offset="100%" stopColor={ACCENT} stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Geography: sea hatching, shallow-water halo, land, lakes, coastline. */}
            <g mask="url(#am-mask)">
              <rect width={W} height={H} fill="url(#am-water)" />
              <g fill="none" stroke={ACCENT} strokeLinejoin="round">
                {[MAP.land, MAP.sweden, ...MAP.islands].map((d, i) => (
                  <g key={i}>
                    <path d={d} strokeWidth="16" strokeOpacity="0.05" />
                    <path d={d} strokeWidth="7" strokeOpacity="0.07" />
                  </g>
                ))}
              </g>
              <path d={MAP.sweden} fill={ABROAD} />
              <path d={MAP.land} fill={LAND} />
              {MAP.islands.map((d, i) => (
                // Amager (Danish, served) gets the full coastline; Saltholm + Ven stay quiet.
                <path key={i} d={d} fill={i ? ABROAD : LAND} stroke={ACCENT} strokeOpacity={i ? 0.45 : 1} strokeWidth={i ? 0.9 : 1.2} strokeLinejoin="round" />
              ))}
              {MAP.lakes.map((d, i) => (
                <g key={i}>
                  <path d={d} fill={SEA} />
                  <path d={d} fill="url(#am-water)" stroke={ACCENT} strokeOpacity="0.55" strokeWidth="0.8" />
                </g>
              ))}
              <path d={MAP.swedenCoast} fill="none" stroke={ACCENT} strokeOpacity="0.45" strokeWidth="0.9" />
              <path d={MAP.coast} fill="none" stroke={ACCENT} strokeWidth="1.3" strokeLinejoin="round" />
            </g>

            {MAP.city && <circle cx={MAP.city.x} cy={MAP.city.y} r={MAP.city.r} fill="url(#am-city)" />}

            {MAP.decos.map((d) => (
              <text
                key={d.text}
                x={d.x}
                y={d.y}
                textAnchor="middle"
                fontSize={FONT[d.kind]}
                letterSpacing={d.kind === 'sea' ? 1.5 : d.kind === 'country' ? 3 : 0.5}
                className={d.kind === 'country' ? 'fill-white/40' : d.kind === 'island' ? 'fill-white/45 font-serif italic' : 'fill-accent/80 font-serif italic'}
              >
                {d.kind === 'country' ? (locale === 'da' ? 'SVERIGE' : 'SWEDEN') : d.text}
              </text>
            ))}

            {MAP.city?.label && (
              <text x={MAP.city.label.x} y={MAP.city.label.y} textAnchor={MAP.city.label.anchor} fontSize={FONT.city} className="fill-white/90 font-serif italic" {...halo}>
                {c.south}
              </text>
            )}
            {MAP.cityHint && (
              <text x={MAP.cityHint.x} y={MAP.cityHint.y} textAnchor="middle" fontSize="10" letterSpacing="1" className="fill-white/55">
                ↓ {c.south}
              </text>
            )}

            {/* Compass + scale bar (in open water). */}
            <g aria-hidden="true" className="fill-white/55" fontSize="8.5">
              <text x={MAP.compass.x - 6} y={MAP.compass.y + 8} textAnchor="middle" fontWeight="600" letterSpacing="0.5">N</text>
              <path d={`M${MAP.compass.x - 6} ${MAP.compass.y + 11} l3.4 9.5 -3.4 -2.4 -3.4 2.4 Z`} fill={ACCENT} />
              <path d={`M${MAP.compass.x - 6} ${MAP.compass.y + 18} v8`} stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
              <text x={MAP.compass.x - MAP.compass.len / 2} y={MAP.compass.y + 38} textAnchor="middle">{MAP.compass.km} km</text>
              <path d={`M${MAP.compass.x - MAP.compass.len} ${MAP.compass.y + 40} v3.5 h${MAP.compass.len} v-3.5`} fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="1" />
            </g>

            {/* Pins (links). */}
            {MAP.pins.map((p) => {
              const isActive = active === p.slug;
              return (
                <a key={p.slug} href={`/omraader/${p.slug}/`} tabIndex={-1} onMouseEnter={on(p.slug)} onMouseLeave={off} className="cursor-pointer">
                  <title>{`${p.name} ${p.postal}`}</title>
                  <circle cx={p.x} cy={p.y} r="7" fill="transparent" />
                  <circle cx={p.x} cy={p.y} r={isActive ? 15 : p.label ? 9 : 7} fill="url(#am-glow)" opacity={isActive ? 1 : p.label ? 0.55 : 0.35} className="transition-all duration-300" />
                  <circle cx={p.x} cy={p.y} r={p.label ? 2.9 : 2.3} fill="#EAF1F8" fillOpacity={p.label ? 1 : 0.8} />
                </a>
              );
            })}

            {/* Permanent labels (also links); dimmed where the hovered town's label covers them. */}
            {MAP.pins.map((p) => {
              if (!p.label || p.slug === active) return null;
              const dim = act && hit(p.label.box, act.hover.box);
              return (
                <a key={p.slug} href={`/omraader/${p.slug}/`} tabIndex={-1} onMouseEnter={on(p.slug)} onMouseLeave={off} className="cursor-pointer">
                  <text
                    x={p.label.x}
                    y={p.label.y}
                    textAnchor={p.label.anchor}
                    fontSize={FONT.town}
                    fontWeight={p.tier === 1 ? 500 : 400}
                    opacity={dim ? 0.12 : 1}
                    className={`transition-opacity duration-200 ${p.tier === 1 ? 'fill-white/90' : 'fill-white/70'}`}
                    {...halo}
                  >
                    {p.text}
                  </text>
                </a>
              );
            })}

            {/* Hovered / focused town: pin + name on a pill, above everything else. */}
            {act && (
              <g pointerEvents="none">
                <circle cx={act.x} cy={act.y} r="4.4" fill={ACCENT} stroke="#fff" strokeWidth="1.3" />
                <rect
                  x={act.hover.box.x0}
                  y={act.hover.box.y0}
                  width={act.hover.box.x1 - act.hover.box.x0}
                  height={act.hover.box.y1 - act.hover.box.y0}
                  rx="4"
                  fill="#0b1526"
                  fillOpacity="0.92"
                  stroke={ACCENT}
                  strokeOpacity="0.6"
                  strokeWidth="0.8"
                />
                <text x={act.hover.x} y={act.hover.y} textAnchor={act.hover.anchor} fontSize={FONT.hover} fontWeight="600" fill="#fff">
                  {act.text}
                </text>
              </g>
            )}
          </svg>
          <figcaption className="text-center text-[11px] tracking-widest uppercase text-white/60 mt-2">{c.note}</figcaption>
        </figure>

        <div className="lg:col-span-6 min-w-0 lg:self-start">
          {/* Phones: one collapsible group per municipality, so ~45 towns don't become a huge list. */}
          <div className="grid grid-cols-2 gap-2 items-start sm:hidden">
            {GROUPS.map((g) => (
              <details key={g.name} className="group rounded-lg border border-white/10 bg-white/[0.03] open:bg-white/[0.06] open:border-white/20">
                <summary className="flex items-center gap-2 min-h-[44px] px-3 cursor-pointer list-none [&::-webkit-details-marker]:hidden rounded-lg">
                  <span className="text-[11px] tracking-wide uppercase text-accent font-semibold leading-tight">{g.name}</span>
                  <span className="ml-auto text-[11px] text-white/60 tabular-nums">{g.towns.length}</span>
                  <svg aria-hidden="true" viewBox="0 0 12 12" className="w-3 h-3 shrink-0 text-white/60 transition-transform group-open:rotate-180">
                    <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </summary>
                <ul className="px-3 pb-2">
                  {g.towns.map((a) => (
                    <li key={a.slug}>{townLink(a)}</li>
                  ))}
                </ul>
              </details>
            ))}
          </div>

          {/* Tablet/desktop: compact balanced columns, grouped by municipality. */}
          <div className="hidden sm:block columns-3 md:columns-4 lg:columns-3 gap-x-8">
            {GROUPS.map((g) => (
              <div key={g.name} className="break-inside-avoid mb-4">
                <p className="text-[11px] tracking-widest uppercase text-accent font-semibold mb-1">{g.name}</p>
                <ul>
                  {g.towns.map((a) => (
                    <li key={a.slug}>{townLink(a)}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

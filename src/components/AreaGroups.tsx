import Link from 'next/link';
import { areas } from '@/lib/areas';

// Towns grouped by municipality (Dec 2026: 45 towns across Greater Copenhagen). Used on landing pages,
// the business page and the /omraader/ index so long town lists stay readable.
export const MUNICIPALITY_ORDER = [
  'København', 'Frederiksberg', 'Gentofte', 'Lyngby-Taarbæk', 'Gladsaxe', 'Rudersdal', 'Furesø',
  'Hørsholm', 'Allerød', 'Fredensborg', 'Helsingør', 'Dragør',
];

export function groupedAreas() {
  const groups = new Map<string, typeof areas>();
  for (const a of areas) {
    if (!groups.has(a.municipality)) groups.set(a.municipality, []);
    groups.get(a.municipality)!.push(a);
  }
  const order = (m: string) => {
    const i = MUNICIPALITY_ORDER.indexOf(m);
    return i === -1 ? 99 : i;
  };
  return Array.from(groups.entries()).sort((x, y) => order(x[0]) - order(y[0]));
}

export default function AreaGroups({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const dark = tone === 'dark';
  return (
    <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3 text-left">
      {groupedAreas().map(([m, list]) => (
        <div key={m}>
          <h3 className={`text-[11px] uppercase tracking-[0.22em] font-semibold mb-2.5 ${dark ? 'text-accent' : 'text-accent-dark'}`}>{m}</h3>
          <ul className="flex flex-wrap gap-2">
            {list.map((a) => (
              <li key={a.slug}>
                <Link
                  href={`/omraader/${a.slug}/`}
                  className={
                    dark
                      ? 'inline-block px-3 py-1.5 rounded-full border border-white/15 text-white/85 hover:border-accent hover:text-white text-sm transition-colors'
                      : 'inline-block px-3 py-1.5 rounded-full bg-white border border-primary/10 text-primary hover:border-accent hover:text-accent-dark text-sm transition-colors'
                  }
                >
                  {a.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

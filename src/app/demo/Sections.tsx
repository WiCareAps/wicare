'use client';
// Lower half of the /demo/ homepage: editorial sections that continue the dark, candle-lit 3D story instead of
// dropping back to white template blocks. Copy follows CLAUDE.md "Claims policy" (owner-confirmed facts only: no
// prices/packages, no response times, no opening hours, no reviews). All motion is CSS: an IntersectionObserver
// only adds classes (reveal once on enter, never scroll-scrubbed); prefers-reduced-motion gets static layouts.
// id="book" lives on FinalCall (every on-site "Book" link points to /#book); id="booking" stays on the story hero.
import './sections.css';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Phone, Mail, ArrowRight, Handshake, Leaf, Wine, ShieldCheck, Pause, Play } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { waEnquiry } from '@/lib/whatsapp';

const TEL = 'tel:+4552721102';
const TEL_LABEL = '+45 52 72 11 02';

/** Reveal `.sx-rv` children once they enter the viewport. Elements already on screen at mount are shown at once
 *  (no flash); without IntersectionObserver or with reduced motion nothing is ever hidden. */
function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const els = Array.from(root.querySelectorAll<HTMLElement>('.sx-rv'));
    const vh = window.innerHeight;
    els.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < vh && r.bottom > 0) el.classList.add('is-in');
    });
    root.classList.add('sx-armed');
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        }),
      { rootMargin: '0px 0px -10% 0px' },
    );
    els.forEach((el) => !el.classList.contains('is-in') && io.observe(el));
    return () => io.disconnect();
  }, []);
  return ref;
}

/* ------------------------------------------------------------------------------------------------ 1. proof band */

const PROOF = [
  { Icon: Handshake, t: 'Prisen aftales først', d: 'Ingen faste pakker – menu, omfang og pris aftaler vi med jer.' },
  { Icon: Leaf, t: 'Danske kvalitetsråvarer', d: 'Vi handler hos danske leverandører og følger sæsonen.' },
  { Icon: Wine, t: 'Vin til maden', d: 'Vinmenu og servering efter aftale.' },
  { Icon: ShieldCheck, t: 'Baggrundstjekket team', d: 'Diskretion i jeres hjem er en selvfølge.' },
];

export function ProofBand() {
  const ref = useReveal<HTMLElement>();
  return (
    <section ref={ref} className="sx sx-grain sx-proof" aria-labelledby="sx-proof-h">
      <div className="sx-wrap">
        <h2 id="sx-proof-h" className="sx-eyebrow sx-center sx-rv">
          <span className="sx-dash" aria-hidden="true" />
          Det kan I regne med
          <span className="sx-dash" aria-hidden="true" />
        </h2>
        <ul className="sx-proof-list">
          {PROOF.map(({ Icon, t, d }, i) => (
            <li key={t} className={`sx-proof-item sx-rv d${i + 1}`}>
              <Icon className="sx-proof-icon" size={30} strokeWidth={1.1} aria-hidden="true" />
              <h3 className="sx-proof-t">{t}</h3>
              <p className="sx-proof-d">{d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------------------------------ 2. dining editorial */

const DINING = [
  {
    n: '01',
    href: '/privat-kok/',
    kicker: 'Hjemme hos jer',
    title: 'Private middage',
    text: 'Fra den intime middag for to til aftenen med vennerne – med vin og servering efter aftale.',
    more: 'om private middage',
    img: { src: '/services/dining-event.webp', w: 1000, h: 1463, pos: '50% 55%', alt: 'Langt festbord dækket med levende lys, blomster og vin ved et privat arrangement' },
  },
  {
    n: '02',
    href: '/selskaber/',
    kicker: 'Til de store dage',
    title: 'Fester & selskaber',
    text: 'Fødselsdag, konfirmation, bryllup eller havefest. Vi laver maden – I fejrer dagen.',
    more: 'om fester og selskaber',
    img: { src: '/services/dining-seafood.webp', w: 1000, h: 1460, pos: '50% 50%', alt: 'Nærbillede af rejer anrettet med citron, dild og purløg' },
  },
  {
    n: '03',
    href: '/firmacatering/',
    kicker: 'I virksomheden',
    title: 'Firmacatering',
    text: 'Møder, frokoster, receptioner og kundearrangementer – anrettet og serveret hos jer.',
    more: 'om firmacatering',
    img: { src: '/services/dining-spread.webp', w: 1200, h: 747, pos: '72% 50%', alt: 'Kokke anretter mad på lange træborde på en terrasse' },
  },
];

export function DiningEditorial() {
  const ref = useReveal<HTMLElement>();
  return (
    <section ref={ref} id="services" className="sx sx-grain sx-dining" aria-labelledby="sx-dining-h">
      <div className="sx-wrap">
        <header className="sx-head">
          <div>
            <p className="sx-eyebrow sx-rv">
              <span className="sx-dash" aria-hidden="true" />
              Vores køkken
            </p>
            <h2 id="sx-dining-h" className="sx-h2 sx-rv d1">
              Tre måder at <em>samle bordet</em>
            </h2>
          </div>
          <p className="sx-lede sx-rv d2">
            Vores kok, Wiktoria R., laver maden hjemme hos jer eller i jeres virksomhed – fra middagen for to til det
            store selskab. Menuen sammensætter vi sammen med jer.
          </p>
        </header>

        <ul className="sx-cards">
          {DINING.map((c, i) => (
            <li key={c.n} className={`sx-card sx-rv d${i + 1}`}>
              <div className="sx-card-media sx-unveil">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={c.img.src}
                  alt={c.img.alt}
                  width={c.img.w}
                  height={c.img.h}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: c.img.pos }}
                />
                <span className="sx-card-shade" aria-hidden="true" />
                <span className="sx-card-sheen" aria-hidden="true" />
                <span className="sx-card-frame" aria-hidden="true" />
                <span className="sx-card-num" aria-hidden="true">{c.n}</span>
              </div>
              <div className="sx-card-body">
                <p className="sx-card-kicker">{c.kicker}</p>
                <h3 className="sx-card-title">{c.title}</h3>
                <p className="sx-card-text">{c.text}</p>
                <Link href={c.href} className="sx-more sx-stretch">
                  <span className="sx-more-label">
                    Læs mere<span className="sx-sr"> {c.more}</span>
                  </span>
                  <ArrowRight size={16} strokeWidth={1.6} aria-hidden="true" />
                </Link>
              </div>
            </li>
          ))}
        </ul>

        <div className="sx-dining-foot sx-rv">
          <p>Usikker på, hvad der passer til jeres anledning? Ring, så finder vi ud af det sammen.</p>
          <a href={TEL} className="sx-textlink" data-loc="services">
            <Phone size={16} strokeWidth={1.6} aria-hidden="true" />
            <span>{TEL_LABEL}</span>
          </a>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------------------------- 3. chef editorial */

const STATS = [
  { big: '13+ år', small: 'i professionelle køkkener' },
  { big: 'Souschef', small: 'i Folketinget' },
  { big: 'Michelin', small: 'erfaring fra stjernekøkkener' },
];

export function ChefEditorial() {
  const ref = useReveal<HTMLElement>();
  return (
    <section ref={ref} className="sx sx-grain sx-chef" aria-labelledby="sx-chef-h">
      <div className="sx-wrap sx-chef-grid">
        <figure className="sx-chef-fig sx-rv">
          <div className="sx-chef-pic">
            <span className="sx-chef-frame" aria-hidden="true" />
            <div className="sx-chef-media sx-unveil">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/services/dining-team.webp"
                alt="Kokke i forklæder gør maden klar på en terrasse ved et af WiCares arrangementer"
                width={1000}
                height={1465}
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
          <figcaption className="sx-caption">
            <span className="sx-dash" aria-hidden="true" />
            Fra et af vores arrangementer
          </figcaption>
        </figure>

        <div className="sx-chef-text">
          <p className="sx-eyebrow sx-rv">
            <span className="sx-dash" aria-hidden="true" />
            Mød kokken
          </p>
          <h2 id="sx-chef-h" className="sx-chef-name sx-rv d1">
            Wiktoria R.
          </h2>
          <p className="sx-chef-role sx-rv d2">Privat kok hos WiCare</p>
          <p className="sx-lede sx-rv d3">
            Vores kok har mere end 13 års erfaring fra professionelle køkkener – bl.a. som souschef i Folketinget og i
            Michelin-restauranter. Hos WiCare tager hun fine dining med hjem til jer og sammensætter hver menu ud fra
            jeres smag, anledningen og eventuelle kostbehov.
          </p>
          <dl className="sx-stats sx-rv d4">
            {STATS.map((s) => (
              <div key={s.big} className="sx-stat">
                <dt className="sx-stat-big">{s.big}</dt>
                <dd className="sx-stat-small">{s.small}</dd>
              </div>
            ))}
          </dl>
          <Link href="/privat-kok/" className="sx-textlink sx-rv d5">
            <span>Sådan foregår en aften med privat kok</span>
            <ArrowRight size={16} strokeWidth={1.6} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------------------------- 4. moments strip */

const MOMENTS = [
  { src: '/services/dining-event.webp', w: 1000, h: 1463, v: 'a', cap: 'Bordet er dækket', alt: 'Langt festbord med levende lys, blomster og vinglas' },
  { src: '/services/dining-spread.webp', w: 1200, h: 747, v: 'b', cap: 'Anretning på terrassen', alt: 'Kokke anretter mad på lange træborde udendørs' },
  { src: '/services/dining-seafood.webp', w: 1000, h: 1460, v: 'c', cap: 'Rejer, citron og dild', alt: 'Rejer med citronbåde, dild og purløg' },
  { src: '/services/dining-team.webp', w: 1000, h: 1465, v: 'd', cap: 'Kokkene i arbejde', alt: 'Kokke i forklæder forbereder maden ved et arrangement' },
];
// Two identical halves (each = the four photos twice, so one half is wider than any screen) → seamless -50% loop.
const LOOP = [...MOMENTS, ...MOMENTS, ...MOMENTS, ...MOMENTS];

export function MomentsStrip() {
  const ref = useReveal<HTMLElement>();
  const track = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  // Stop the drift while the strip is off screen (no needless compositing).
  useEffect(() => {
    const el = track.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((e) => {
      if (e[e.length - 1].isIntersecting) el.removeAttribute('data-off');
      else el.setAttribute('data-off', '');
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} className="sx sx-grain sx-moments" aria-labelledby="sx-moments-h">
      <div className="sx-wrap sx-moments-head">
        <div>
          <p className="sx-eyebrow sx-rv">
            <span className="sx-dash" aria-hidden="true" />
            Galleri
          </p>
          <h2 id="sx-moments-h" className="sx-h2 sx-rv d1">
            Fra vores <em>aftener</em>
          </h2>
        </div>
        <div className="sx-moments-aside sx-rv d2">
          <p>Billeder fra vores egne arrangementer.</p>
          <button
            type="button"
            className="sx-pause"
            aria-pressed={paused}
            onClick={() => setPaused((p) => !p)}
          >
            {paused ? <Play size={14} strokeWidth={1.6} aria-hidden="true" /> : <Pause size={14} strokeWidth={1.6} aria-hidden="true" />}
            <span>{paused ? 'Afspil' : 'Pause'}</span>
            <span className="sx-sr"> billedstriben</span>
          </button>
        </div>
      </div>

      <div className={`sx-marquee sx-rv d2 ${paused ? 'is-paused' : ''}`}>
        <div className="sx-track" ref={track}>
          {LOOP.map((m, i) => {
            const dup = i >= MOMENTS.length;
            return (
              <figure key={i} className={`sx-moment v-${m.v} ${dup ? 'sx-dup' : ''}`} aria-hidden={dup || undefined}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={m.src} alt={dup ? '' : m.alt} width={m.w} height={m.h} loading="lazy" decoding="async" />
                <figcaption>
                  <span className="sx-moment-n">{String((i % MOMENTS.length) + 1).padStart(2, '0')}</span>
                  {m.cap}
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------------------------------------ 5. final call */

const STEPS = [
  { t: 'Ring til os', d: 'Fortæl om anledningen, datoen og antallet af gæster.' },
  { t: 'Vi sammensætter menuen', d: 'Menu, omfang og pris aftales med jer. Ingen faste pakker.' },
  { t: 'Vi klarer resten', d: 'Vi laver maden hos jer, serverer efter aftale og rydder op bagefter.' },
];

export function FinalCall() {
  const ref = useReveal<HTMLElement>();
  const wa = waEnquiry('da');
  return (
    <section ref={ref} id="book" className="sx sx-grain sx-final" aria-labelledby="sx-final-h">
      <span className="sx-final-glow" aria-hidden="true" />
      <span className="sx-final-word" aria-hidden="true">
        aftenen
      </span>
      {/* id="contact" keeps old /#contact links working */}
      <div id="contact" className="sx-wrap sx-final-inner">
        <p className="sx-eyebrow sx-center sx-rv">
          <span className="sx-dash" aria-hidden="true" />
          Book en privat kok
          <span className="sx-dash" aria-hidden="true" />
        </p>
        <h2 id="sx-final-h" className="sx-final-h sx-rv d1">
          Ring og fortæl os <em>om aftenen</em>
        </h2>
        <p className="sx-final-sub sx-rv d2">
          Så sammensætter vi menuen sammen med jer. Eller send dato og antal gæster på WhatsApp.
        </p>
        <div className="sx-final-ctas sx-rv d3">
          <a href={TEL} className="sx-btn sx-btn-solid">
            <Phone size={19} strokeWidth={1.8} aria-hidden="true" />
            Ring {TEL_LABEL}
          </a>
          <a href={wa} target="_blank" rel="noopener noreferrer" className="sx-btn sx-btn-glass">
            <WhatsAppIcon size={19} />
            Skriv på WhatsApp
          </a>
        </div>
        <p className="sx-final-meta sx-rv d4">
          <a href="mailto:hello@wicare.vip" className="sx-mail">
            <Mail size={15} strokeWidth={1.6} aria-hidden="true" />
            hello@wicare.vip
          </a>
          <span className="sx-final-dot" aria-hidden="true" />
          <span>Også aftener og weekender – efter aftale.</span>
        </p>

        <div className="sx-steps-wrap sx-rv d5">
          <h3 className="sx-steps-h">Sådan foregår det</h3>
          <ol className="sx-steps">
            {STEPS.map((s, i) => (
              <li key={s.t} className="sx-step">
                <span className="sx-step-n" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="sx-step-t">{s.t}</span>
                <span className="sx-step-d">{s.d}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------------------- 6. other services line */

/** One discreet line for the additional services. tone="navy" (#1B2B4A) blends between AreasMap/FinalCall and the
 *  Footer; tone="deep" (#0b1526) if it sits between the darker editorial sections. */
export function OtherServicesLine({ tone = 'navy' }: { tone?: 'navy' | 'deep' }) {
  return (
    <section className={`sx sx-other ${tone === 'deep' ? 'is-deep' : ''}`} aria-label="Øvrige services">
      <p className="sx-wrap">
        Vi tilbyder også <Link href="/services/the-home/">rengøring til hjem &amp; erhverv</Link>,{' '}
        <Link href="/erhvervsrengoering/">erhvervsrengøring</Link> og{' '}
        <Link href="/services/the-estate/">have &amp; byggeri</Link>.
      </p>
    </section>
  );
}

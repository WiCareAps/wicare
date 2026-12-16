'use client';
// Lower half of the homepage (/ and /en/): editorial sections that continue the dark, candle-lit 3D story instead of
// dropping back to white template blocks. Bilingual via useLanguage(); copy in ./copy.ts (+ translations.ts for the
// additional services). Copy follows CLAUDE.md "Claims policy" (owner-confirmed facts only: no
// prices/packages, no response times, no opening hours, no reviews). All motion is CSS: an IntersectionObserver
// only adds classes (reveal once on enter, never scroll-scrubbed); prefers-reduced-motion gets static layouts.
// id="book" lives on FinalCall (every on-site "Book" link points to /#book); id="booking" stays on the story hero.
import './sections.css';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Phone, Mail, ArrowRight, Handshake, Leaf, Wine, ShieldCheck, Pause, Play, Sparkles, Wrench } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { waEnquiry } from '@/lib/whatsapp';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { pickCopy } from './copy';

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

const PROOF_ICONS = [Handshake, Leaf, Wine, ShieldCheck];

export function ProofBand() {
  const ref = useReveal<HTMLElement>();
  const { locale } = useLanguage();
  const c = pickCopy(locale).proof;
  return (
    <section ref={ref} className="sx sx-grain sx-proof" aria-labelledby="sx-proof-h">
      <div className="sx-wrap">
        <h2 id="sx-proof-h" className="sx-eyebrow sx-center sx-rv">
          <span className="sx-dash" aria-hidden="true" />
          {c.h}
          <span className="sx-dash" aria-hidden="true" />
        </h2>
        <ul className="sx-proof-list">
          {c.items.map(({ t, d }, i) => {
            const Icon = PROOF_ICONS[i];
            return (
            <li key={t} className={`sx-proof-item sx-rv d${i + 1}`}>
              <Icon className="sx-proof-icon" size={30} strokeWidth={1.1} aria-hidden="true" />
              <h3 className="sx-proof-t">{t}</h3>
              <p className="sx-proof-d">{d}</p>
            </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------------------------------ 2. dining editorial */

// Same three offers, order and destinations as the previous homepage (and the header services line).
const DINING = [
  { n: '01', href: '/privat-kok/', img: { src: '/services/dining-event.webp', w: 1000, h: 1463, pos: '50% 55%' } },
  { n: '02', href: '/firmacatering/', img: { src: '/services/dining-spread.webp', w: 1200, h: 747, pos: '72% 50%' } },
  { n: '03', href: '/selskaber/', img: { src: '/services/dining-seafood.webp', w: 1000, h: 1460, pos: '50% 50%' } },
];

export function DiningEditorial() {
  const ref = useReveal<HTMLElement>();
  const { locale, lh } = useLanguage();
  const c = pickCopy(locale).dining;
  const em = c.h.split('*');
  return (
    <section ref={ref} id="services" className="sx sx-grain sx-dining" aria-labelledby="sx-dining-h">
      <div className="sx-wrap">
        <header className="sx-head">
          <div>
            <p className="sx-eyebrow sx-rv">
              <span className="sx-dash" aria-hidden="true" />
              {c.eyebrow}
            </p>
            <h2 id="sx-dining-h" className="sx-h2 sx-rv d1">
              {em[0]}
              <em>{em[1]}</em>
              {em[2]}
            </h2>
          </div>
          <p className="sx-lede sx-rv d2">{c.lede}</p>
        </header>

        <ul className="sx-cards">
          {DINING.map((d, i) => {
            const k = c.cards[i];
            return (
            <li key={d.n} className={`sx-card sx-rv d${i + 1}`}>
              <div className="sx-card-media sx-unveil">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={d.img.src}
                  alt={c.alts[i]}
                  width={d.img.w}
                  height={d.img.h}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: d.img.pos }}
                />
                <span className="sx-card-shade" aria-hidden="true" />
                <span className="sx-card-sheen" aria-hidden="true" />
                <span className="sx-card-frame" aria-hidden="true" />
                <span className="sx-card-num" aria-hidden="true">{d.n}</span>
              </div>
              <div className="sx-card-body">
                <p className="sx-card-kicker">{k.kicker}</p>
                <h3 className="sx-card-title">{k.title}</h3>
                <p className="sx-card-text">{k.text}</p>
                <Link href={lh(d.href)} className="sx-more sx-stretch">
                  <span className="sx-more-label">
                    {c.more}<span className="sx-sr"> {k.sr}</span>
                  </span>
                  <ArrowRight size={16} strokeWidth={1.6} aria-hidden="true" />
                </Link>
              </div>
            </li>
            );
          })}
        </ul>

        <div className="sx-dining-foot sx-rv">
          <p>{c.foot}</p>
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

export function ChefEditorial() {
  const ref = useReveal<HTMLElement>();
  const { locale, lh } = useLanguage();
  const c = pickCopy(locale).chef;
  return (
    <section ref={ref} className="sx sx-grain sx-chef" aria-labelledby="sx-chef-h">
      <div className="sx-wrap sx-chef-grid">
        <figure className="sx-chef-fig sx-rv">
          <div className="sx-chef-pic">
            <span className="sx-chef-frame" aria-hidden="true" />
            <div className="sx-chef-media sx-unveil">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/services/dining-team-v2.webp"
                alt={c.alt}
                width={1000}
                height={1465}
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
          <figcaption className="sx-caption">
            <span className="sx-dash" aria-hidden="true" />
            {c.caption}
          </figcaption>
        </figure>

        <div className="sx-chef-text">
          <p className="sx-eyebrow sx-rv">
            <span className="sx-dash" aria-hidden="true" />
            {c.eyebrow}
          </p>
          <h2 id="sx-chef-h" className="sx-chef-name sx-rv d1">
            {c.name}
          </h2>
          <p className="sx-chef-role sx-rv d2">{c.role}</p>
          <p className="sx-lede sx-rv d3">{c.text}</p>
          <dl className="sx-stats sx-rv d4">
            {c.stats.map((s) => (
              <div key={s.big} className="sx-stat">
                <dt className="sx-stat-big">{s.big}</dt>
                <dd className="sx-stat-small">{s.small}</dd>
              </div>
            ))}
          </dl>
          <Link href={lh('/privat-kok/')} className="sx-textlink sx-rv d5">
            <span>{c.link}</span>
            <ArrowRight size={16} strokeWidth={1.6} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------------------------- 4. moments strip */

const MOMENTS = [
  { src: '/services/dining-event.webp', w: 1000, h: 1463, v: 'a' },
  { src: '/services/dining-spread.webp', w: 1200, h: 747, v: 'b' },
  { src: '/services/dining-seafood.webp', w: 1000, h: 1460, v: 'c' },
  { src: '/services/dining-team-v2.webp', w: 1000, h: 1465, v: 'd' },
];
// Two identical halves (each = the four photos twice, so one half is wider than any screen) → seamless -50% loop.
const LOOP = [...MOMENTS, ...MOMENTS, ...MOMENTS, ...MOMENTS];

export function MomentsStrip() {
  const ref = useReveal<HTMLElement>();
  const { locale } = useLanguage();
  const c = pickCopy(locale).moments;
  const em = c.h.split('*');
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
            {c.eyebrow}
          </p>
          <h2 id="sx-moments-h" className="sx-h2 sx-rv d1">
            {em[0]}
            <em>{em[1]}</em>
            {em[2]}
          </h2>
        </div>
        <div className="sx-moments-aside sx-rv d2">
          <p>{c.aside}</p>
          <button
            type="button"
            className="sx-pause"
            aria-pressed={paused}
            onClick={() => setPaused((p) => !p)}
          >
            {paused ? <Play size={14} strokeWidth={1.6} aria-hidden="true" /> : <Pause size={14} strokeWidth={1.6} aria-hidden="true" />}
            <span>{paused ? c.play : c.pause}</span>
            <span className="sx-sr">{c.sr}</span>
          </button>
        </div>
      </div>

      <div className={`sx-marquee sx-rv d2 ${paused ? 'is-paused' : ''}`}>
        <div className="sx-track" ref={track}>
          {LOOP.map((m, i) => {
            const dup = i >= MOMENTS.length;
            const t = c.items[i % MOMENTS.length];
            return (
              <figure key={i} className={`sx-moment v-${m.v} ${dup ? 'sx-dup' : ''}`} aria-hidden={dup || undefined}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={m.src} alt={dup ? '' : t.alt} width={m.w} height={m.h} loading="lazy" decoding="async" />
                <figcaption>
                  <span className="sx-moment-n">{String((i % MOMENTS.length) + 1).padStart(2, '0')}</span>
                  {t.cap}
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

export function FinalCall() {
  const ref = useReveal<HTMLElement>();
  const { locale } = useLanguage();
  const c = pickCopy(locale).final;
  const wa = waEnquiry(locale);
  const em = c.h.split('*');
  return (
    <section ref={ref} id="book" className="sx sx-grain sx-final" aria-labelledby="sx-final-h">
      <span className="sx-final-glow" aria-hidden="true" />
      <span className="sx-final-word" aria-hidden="true">
        {c.word}
      </span>
      {/* id="contact" keeps old /#contact links working */}
      <div id="contact" className="sx-wrap sx-final-inner">
        <p className="sx-eyebrow sx-center sx-rv">
          <span className="sx-dash" aria-hidden="true" />
          {c.eyebrow}
          <span className="sx-dash" aria-hidden="true" />
        </p>
        <h2 id="sx-final-h" className="sx-final-h sx-rv d1">
          {em[0]}
          <em>{em[1]}</em>
          {em[2]}
        </h2>
        <p className="sx-final-sub sx-rv d2">{c.sub}</p>
        <div className="sx-final-ctas sx-rv d3">
          <a href={TEL} className="sx-btn sx-btn-solid">
            <Phone size={19} strokeWidth={1.8} aria-hidden="true" />
            {pickCopy(locale).hero.call}
          </a>
          <a href={wa} target="_blank" rel="noopener noreferrer" className="sx-btn sx-btn-glass">
            <WhatsAppIcon size={19} />
            {c.wa}
          </a>
        </div>
        <p className="sx-final-hint sx-rv d3">{c.waHint}</p>
        <p className="sx-final-meta sx-rv d4">
          <span>{c.or}:</span>
          <a href="mailto:hello@wicare.vip" className="sx-mail">
            <Mail size={15} strokeWidth={1.6} aria-hidden="true" />
            hello@wicare.vip
          </a>
          <span className="sx-final-dot" aria-hidden="true" />
          <span>{c.evenings}</span>
        </p>

        <div className="sx-steps-wrap sx-rv d5">
          <h3 className="sx-steps-h">{c.stepsTitle}</h3>
          <ol className="sx-steps">
            {c.steps.map((s, i) => (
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

/* ------------------------------------------------------------------------------------- 6. additional services */

/** "Øvrige services" (id="additional", target of the header link /#additional): cleaning for homes & businesses and
 *  garden & construction, plus the commercial-cleaning page — same offers, texts and links as the previous homepage
 *  (copy from translations.ts, so both languages stay in sync with the rest of the site). */
export function OtherServices() {
  const ref = useReveal<HTMLElement>();
  const { t } = useLanguage();
  const s = t.services;
  const items = [
    { href: '/services/the-home/', Icon: Sparkles, img: '/services/home.webp', ...s.cards[0] },
    { href: '/services/the-estate/', Icon: Wrench, img: '/services/garden.webp', ...s.cards[2] },
  ];
  return (
    <section ref={ref} id="additional" className="sx sx-grain sx-other" aria-labelledby="sx-other-h">
      <div className="sx-wrap">
        <header className="sx-other-head">
          <p className="sx-eyebrow sx-center sx-rv">
            <span className="sx-dash" aria-hidden="true" />
            {s.extraBadge}
            <span className="sx-dash" aria-hidden="true" />
          </p>
          <h2 id="sx-other-h" className="sx-other-h sx-rv d1">{s.extraHeading}</h2>
          <p className="sx-other-sub sx-rv d2">{s.extraSub}</p>
        </header>
        <ul className="sx-other-list">
          {items.map(({ href, Icon, img, subtitle, desc }, i) => (
            <li key={href} className={`sx-other-card sx-rv d${i + 2}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img} alt={subtitle} loading="lazy" decoding="async" width={224} height={224} />
              <div>
                <h3 className="sx-other-t">
                  <Icon size={17} strokeWidth={1.5} aria-hidden="true" />
                  {subtitle}
                </h3>
                <p className="sx-other-d">{desc}</p>
                <Link href={href} className="sx-more sx-stretch">
                  <span className="sx-more-label">
                    {s.learnMore}<span className="sx-sr"> {subtitle}</span>
                  </span>
                  <ArrowRight size={15} strokeWidth={1.6} aria-hidden="true" />
                </Link>
              </div>
            </li>
          ))}
        </ul>
        <p className="sx-other-biz sx-rv d4">
          <Link href="/erhvervsrengoering/">{s.bizLink} →</Link>
        </p>
      </div>
    </section>
  );
}

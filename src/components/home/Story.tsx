'use client';
// Homepage scrollytelling (Dec 2026): a candle-lit 3D place setting assembles itself while the visitor scrolls through
// the four steps of an evening with a private chef. All text is real HTML (SEO/AI crawlers, screen readers) and
// scrolls natively; only the 3D canvas behind it is scrubbed to the scroll position. id="booking" stays on this first
// screen because the printed business-card QR code points to https://wicare.vip/#booking.
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Phone, ArrowDown, ArrowRight } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { waEnquiry } from '@/lib/whatsapp';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { seasonalCopy, useInSeason } from '@/components/sections/SeasonalBanner';
import { pickCopy } from './copy';
import { probeGpu, remember3d, type Gpu3D } from './scene/gpu';

const Scene = dynamic(() => import('./scene/Scene'), { ssr: false });

function Accent({ text }: { text: string }) {
  return (
    <>
      {text.split('*').map((part, i) => (i % 2 ? <em key={i}>{part}</em> : <span key={i}>{part}</span>))}
    </>
  );
}

export default function Story() {
  const { locale, lh } = useLanguage();
  const s = pickCopy(locale);
  const season = seasonalCopy[locale === 'da' ? 'da' : 'en'];
  const inSeason = useInSeason();
  const ref = useRef<HTMLElement>(null);
  const fill = useRef<HTMLDivElement>(null);
  const [mount, setMount] = useState(false);
  const [ready, setReady] = useState(false);
  const [env, setEnv] = useState({ mobile: false, reduced: false });
  const [gpu, setGpu] = useState<Gpu3D>('full');
  const [active, setActive] = useState(0);
  const [inStory, setInStory] = useState(true);
  const wa = waEnquiry(locale);

  // Load the 3D only where a real GPU can run it (gpu.ts), after the text has painted. Desktop: when the browser is
  // idle (or on the first interaction). Phones: on the first interaction (scroll/touch), so the first screen stays
  // light and fast. Weak GPUs get the cheaper 'lite' rendering; software rendering keeps the still poster.
  useEffect(() => {
    const mobile = window.matchMedia('(max-width: 767px)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setEnv({ mobile, reduced });
    const g = probeGpu();
    if (g === 'off') return;
    setGpu(g);
    let done = false;
    const evs = ['scroll', 'wheel', 'touchstart', 'pointerdown', 'keydown'] as const;
    const go = () => {
      if (done) return;
      done = true;
      evs.forEach((e) => window.removeEventListener(e, go));
      setMount(true);
    };
    evs.forEach((e) => window.addEventListener(e, go, { passive: true, once: true }));
    // A visitor who arrives already scrolled (e.g. /#book) gets the scene at once.
    if (window.scrollY > 10) go();
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };
    let idle: number | undefined;
    let timer: number | undefined;
    if (!mobile) {
      if (w.requestIdleCallback) idle = w.requestIdleCallback(go, { timeout: 2000 });
      else timer = window.setTimeout(go, 800);
    }
    return () => {
      evs.forEach((e) => window.removeEventListener(e, go));
      if (idle !== undefined) w.cancelIdleCallback?.(idle);
      if (timer !== undefined) clearTimeout(timer);
    };
  }, []);

  // Active chapter (rail), one-time text reveals, and whether we're inside the story.
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const beats = Array.from(root.querySelectorAll<HTMLElement>('[data-beat]'));
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting);
        if (vis.length) setActive(Number(vis[vis.length - 1].target.getAttribute('data-beat')));
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    beats.forEach((b) => io.observe(b));
    const reveals = Array.from(root.querySelectorAll<HTMLElement>('.rv'));
    const io2 = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io2.unobserve(e.target);
          }
        }),
      { rootMargin: '0px 0px -12% 0px' },
    );
    reveals.forEach((r) => io2.observe(r));
    const io3 = new IntersectionObserver((e) => setInStory(e[e.length - 1].isIntersecting), { rootMargin: '-30% 0px -60% 0px' });
    io3.observe(root);
    return () => {
      io.disconnect();
      io2.disconnect();
      io3.disconnect();
    };
  }, []);

  // Progress line on the chapter rail.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el || !fill.current) return;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (r.height - window.innerHeight)));
      fill.current.style.transform = `scaleY(${p})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const jump = useCallback((beat: number) => {
    const el = ref.current?.querySelector<HTMLElement>(`[data-beat="${beat}"]`);
    if (!el) return;
    const lenis = (window as Window & { __lenis?: { scrollTo: (t: HTMLElement, o?: object) => void } }).__lenis;
    if (lenis) lenis.scrollTo(el, { offset: beat === 0 ? 0 : window.innerHeight * 0.1, duration: 1.8 });
    else el.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <section ref={ref} id="booking" className="story" aria-label={s.hero.storyLabel}>
      <div className="story-stage" aria-hidden="true">
        {/* Still of the 3D first frame (rendered from this scene): the page's largest paint, and what phones see until
            the 3D starts on the first scroll/touch. Regenerate with outputs/qa poster.mjs if the scene changes. */}
        <div className="stage-poster">
          <picture>
            <source media="(max-width: 767px)" srcSet="/home/hero-poster-m.webp" width={780} height={1688} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/home/hero-poster.webp" alt="" width={1600} height={1000} fetchPriority="high" decoding="async" />
          </picture>
        </div>
        {mount && (
          <div className={`stage-canvas ${ready ? 'on' : ''}`}>
            <Scene
              sectionRef={ref}
              mobile={env.mobile}
              reduced={env.reduced}
              lite={gpu === 'lite'}
              locale={locale}
              onReady={() => setReady(true)}
              onQuality={(level) => {
                if (level <= 1) remember3d('lite');
              }}
              onFail={() => {
                // Still too slow at the lowest quality: fade back to the still poster and stop the 3D for this visit.
                remember3d('off');
                setReady(false);
                window.setTimeout(() => setMount(false), 1700);
              }}
            />
          </div>
        )}
        <div className="stage-glow" />
        <div className="stage-frame">
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="stage-vignette" />
        <div className="stage-grain" />
      </div>

      <div className="story-flow">
        <header data-beat="0" className="story-beat story-hero" data-loc="hero">
          <div className="story-col">
            <div className="hero-text">
              <p className="story-eyebrow hero-in">{s.hero.eyebrow}</p>
              {/* One text block (not per-letter spans) and visible from the first frame: it is the page's largest paint
                  (LCP) — a letter-by-letter reveal hid it and let the cookie banner become the LCP (PageSpeed 78). */}
              <h1 className="story-h1">
                <span className="story-vip">{s.hero.vip}</span>
                {s.hero.h1a}
                <br />
                <em>{s.hero.h1b}</em>
              </h1>
              <p className="story-services hero-in">
                {s.hero.services.map((item, i) => (
                  <span key={item}>
                    {i > 0 && <span aria-hidden="true"> · </span>}
                    <span className="whitespace-nowrap">{item}</span>
                  </span>
                ))}
              </p>
              <p className="story-sub hero-in d2">{s.hero.sub}</p>
              <div className="story-ctas hero-in d3">
                <a href="tel:+4552721102" className="btn-solid">
                  <Phone size={18} aria-hidden="true" />
                  {s.hero.call}
                </a>
                <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-glass">
                  <WhatsAppIcon size={18} />
                  {s.hero.wa}
                </a>
              </div>
              {inSeason && (
                <Link href={lh('/julefrokost/')} className="story-season hero-in d4">
                  <strong>{season.lead}</strong>
                  <span className="story-season-text"> · {season.text}</span>
                  <span className="story-season-cta">
                    {season.cta} <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </Link>
              )}
              <p className="story-motto hero-in d4">{s.hero.motto}</p>
            </div>
          </div>
          <button type="button" className="scroll-cue hero-in d5" onClick={() => jump(1)}>
            {s.hero.cue}
            <ArrowDown size={16} aria-hidden="true" />
          </button>
        </header>

        {s.chapters.map((c, i) => (
          <article key={c.n} data-beat={i + 1} id={`trin-${c.n}`} className={`story-beat story-chapter ${c.side}`}>
            <div className="story-col">
              <div className="chapter-text">
                <span className="chapter-num" aria-hidden="true">{c.n}</span>
                <p className="story-eyebrow rv">
                  {c.n} <span className="dash" /> {c.label}
                </p>
                <h2 className="story-h2 rv d1">
                  <Accent text={c.h} />
                </h2>
                <p className="story-p rv d2">{c.p}</p>
                <p className="story-note rv d3">{c.note}</p>
              </div>
            </div>
          </article>
        ))}

        <div data-beat="5" className="story-beat story-finale left">
          <div className="story-col">
            <div className="chapter-text">
              <p className="story-eyebrow rv">{s.finale.label}</p>
              <h2 className="story-h2 big rv d1">
                <Accent text={s.finale.h} />
              </h2>
              <p className="story-p rv d2">{s.finale.p}</p>
              <div className="story-ctas rv d3">
                <a href="tel:+4552721102" className="btn-solid">
                  <Phone size={18} aria-hidden="true" />
                  {s.hero.call}
                </a>
                <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-glass">
                  <WhatsAppIcon size={18} />
                  {s.hero.wa}
                </a>
              </div>
              <ul className="story-chips rv d4">
                {s.finale.chips.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <p className="story-note rv d5">
                {s.finale.areas} ·{' '}
                <Link href={lh('/omraader/')} className="story-link">
                  {s.finale.allAreas} →
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>

      <nav className={`story-rail ${inStory && active < 5 ? 'on' : ''}`} aria-label={s.hero.railLabel}>
        <div className="rail-track">
          <div className="rail-fill" ref={fill} />
        </div>
        <ol>
          {s.chapters.map((c, i) => (
            <li key={c.n}>
              <button type="button" onClick={() => jump(i + 1)} aria-current={active === i + 1 ? 'step' : undefined}>
                <span className="rail-n">{c.n}</span>
                <span className="rail-l">{c.label}</span>
              </button>
            </li>
          ))}
        </ol>
      </nav>
    </section>
  );
}

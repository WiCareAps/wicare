'use client';
// Scrollytelling hero for the demo homepage. All text is real HTML (SEO/AI crawlers, screen readers) and scrolls
// natively; only the 3D canvas behind it is scrubbed to the scroll position. id="booking" stays on this first
// screen because the printed business-card QR code points to https://wicare.vip/#booking.
import dynamic from 'next/dynamic';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Phone, ArrowDown } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { waEnquiry } from '@/lib/whatsapp';
import { story } from './copy';

const Scene = dynamic(() => import('./scene/Scene'), { ssr: false });

// Headline letters rise one by one (CSS only, starts on first paint – no JS needed).
function Chars({ text, start = 0 }: { text: string; start?: number }) {
  return (
    <>
      {Array.from(text).map((c, i) => (
        <span key={i} className="ch" style={{ ['--i' as string]: start + i } as React.CSSProperties}>
          {c === ' ' ? '\u00A0' : c}
        </span>
      ))}
    </>
  );
}

function Accent({ text }: { text: string }) {
  return (
    <>
      {text.split('*').map((part, i) => (i % 2 ? <em key={i}>{part}</em> : <span key={i}>{part}</span>))}
    </>
  );
}

export default function Story() {
  const ref = useRef<HTMLElement>(null);
  const fill = useRef<HTMLDivElement>(null);
  const [mount, setMount] = useState(false);
  const [ready, setReady] = useState(false);
  const [env, setEnv] = useState({ mobile: false, reduced: false });
  const [active, setActive] = useState(0);
  const [inStory, setInStory] = useState(true);
  const wa = waEnquiry('da');

  // Load the 3D after the page is idle (text paints first), only where WebGL exists.
  useEffect(() => {
    const mobile = window.matchMedia('(max-width: 767px)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setEnv({ mobile, reduced });
    let webgl = false;
    try {
      const c = document.createElement('canvas');
      webgl = !!(c.getContext('webgl2') || c.getContext('webgl'));
    } catch {}
    if (!webgl) return;
    const go = () => setMount(true);
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(go, { timeout: 1500 });
      return () => w.cancelIdleCallback?.(id);
    }
    const id = window.setTimeout(go, 600);
    return () => clearTimeout(id);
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

  const s = story;
  return (
    <section ref={ref} id="booking" className="story" aria-label="Sådan foregår en aften med privat kok">
      <div className="story-stage" aria-hidden="true">
        <div className="stage-poster" />
        {mount && (
          <div className={`stage-canvas ${ready ? 'on' : ''}`}>
            <Scene sectionRef={ref} mobile={env.mobile} reduced={env.reduced} onReady={() => setReady(true)} />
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
            <h1 className="story-h1" aria-label={`${s.hero.h1a} ${s.hero.h1b}`}>
              <span className="mask" aria-hidden="true"><Chars text={s.hero.h1a} /></span>
              <span className="mask" aria-hidden="true"><em><Chars text={s.hero.h1b} start={s.hero.h1a.length} /></em></span>
            </h1>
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
            <p className="story-note rv d5">{s.finale.areas}</p>
            </div>
          </div>
        </div>
      </div>

      <nav className={`story-rail ${inStory && active < 5 ? 'on' : ''}`} aria-label="Aftenens fire trin">
        <div className="rail-track">
          <div className="rail-fill" ref={fill} />
        </div>
        <ol>
          {s.chapters.map((c, i) => (
            <li key={c.n}>
              <button type="button" onClick={() => jump(i + 1)} aria-current={active === i + 1 ? 'step' : undefined}>
                <span className="rail-n">{c.n}</span>
                <span className="rail-l">{c.rail}</span>
              </button>
            </li>
          ))}
        </ol>
      </nav>
    </section>
  );
}

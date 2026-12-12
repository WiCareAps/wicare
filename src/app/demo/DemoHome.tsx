'use client';
// Demo homepage: the scrollytelling story on top, then the existing (real) sections, trimmed per the conversion
// audit: proof strip with owner-confirmed facts, cleaning moved to a single line, a mobile call bar instead of the
// floating button stack, and a navbar that stays dark over the story.
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Phone, Menu, X, BadgeCheck, Leaf, Wine, ShieldCheck } from 'lucide-react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Footer from '@/components/Footer';
import Services from '@/components/sections/Services';
import ChefIntro from '@/components/ChefIntro';
import AreasMap from '@/components/sections/AreasMap';
import Booking from '@/components/sections/Booking';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { waEnquiry } from '@/lib/whatsapp';
import Story from './Story';
import { story } from './copy';
import './demo.css';

function useSmoothScroll() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true, anchors: true });
    (window as Window & { __lenis?: Lenis }).__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      delete (window as Window & { __lenis?: Lenis }).__lenis;
    };
  }, []);
}

function DemoNav() {
  const [scrolled, setScrolled] = useState(false);
  const [overStory, setOverStory] = useState(true);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => {
      setScrolled(window.scrollY > 40);
      const s = document.getElementById('booking');
      setOverStory(!!s && s.getBoundingClientRect().bottom > 72);
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  const dark = overStory;
  const links = [
    { label: 'Privat kok', href: '/privat-kok/' },
    { label: 'Firmacatering', href: '/firmacatering/' },
    { label: 'Fester & selskaber', href: '/selskaber/' },
    { label: 'Kontakt', href: '#book' },
  ];
  const bar = dark
    ? scrolled
      ? 'bg-[#0b1526]/70 backdrop-blur-md border-b border-white/10'
      : 'bg-transparent'
    : 'bg-white/95 backdrop-blur-md shadow-sm';
  const fg = dark ? 'text-white/90 hover:text-white' : 'text-primary hover:text-accent-dark';
  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-colors duration-500 ${bar}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-[72px] flex items-center justify-between">
        <Link href="/demo/" aria-label="WiCare – forside" className="font-sans text-2xl font-bold tracking-tight">
          <span className={dark ? 'text-white' : 'text-primary'}>Wi</span>
          <span className={dark ? 'text-[#8cc0e0]' : 'text-[#3E7CA6]'}>Care</span>
        </Link>
        <nav className="hidden lg:flex items-center gap-8" aria-label="Hovedmenu">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={`text-sm font-medium tracking-wide transition-colors ${fg}`}>
              {l.label}
            </Link>
          ))}
        </nav>
        <a href="tel:+4552721102" className={`hidden lg:inline-flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-full transition-colors ${dark ? 'bg-white/10 text-white border border-white/25 hover:bg-white/20' : 'bg-accent text-primary hover:bg-accent-deep'}`}>
          <Phone size={16} aria-hidden="true" />
          Ring til os
        </a>
        <button type="button" onClick={() => setOpen(!open)} aria-label={open ? 'Luk menu' : 'Åbn menu'} aria-expanded={open} className={`lg:hidden ${dark ? 'text-white' : 'text-primary'}`}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {open && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-xl px-6 py-5 space-y-3">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="block text-primary font-medium py-2 border-b border-gray-50">
              {l.label}
            </Link>
          ))}
          <a href="tel:+4552721102" className="flex items-center justify-center gap-2 w-full bg-accent text-primary font-semibold px-6 py-3 rounded-full mt-3">
            <Phone size={18} aria-hidden="true" /> Ring +45 52 72 11 02
          </a>
        </div>
      )}
    </header>
  );
}

function ProofStrip() {
  const icons = [BadgeCheck, Leaf, Wine, ShieldCheck];
  return (
    <section className="bg-white border-b border-primary/10" aria-label="Det kan I regne med">
      <ul className="max-w-7xl mx-auto px-6 lg:px-8 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {story.proof.map((p, i) => {
          const Icon = icons[i];
          return (
            <li key={p.t} className="flex items-start gap-3">
              <span className="w-10 h-10 rounded-full bg-light flex items-center justify-center flex-shrink-0">
                <Icon size={20} className="text-accent-dark" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-semibold text-primary">{p.t}</span>
                <span className="block text-sm text-gray-600 leading-relaxed">{p.d}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function OtherServicesLine() {
  return (
    <section className="bg-white py-8 border-t border-primary/10">
      <p className="max-w-7xl mx-auto px-6 lg:px-8 text-sm text-gray-600 text-center">
        Vi tilbyder også{' '}
        <Link href="/services/the-home/" className="text-accent-dark underline underline-offset-2">rengøring til hjem &amp; erhverv</Link>,{' '}
        <Link href="/erhvervsrengoering/" className="text-accent-dark underline underline-offset-2">erhvervsrengøring</Link> og{' '}
        <Link href="/services/the-estate/" className="text-accent-dark underline underline-offset-2">have &amp; byggeri</Link>.
      </p>
    </section>
  );
}

function StickyCallBar() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const f = () => setOn(window.scrollY > window.innerHeight * 0.75);
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);
  return (
    <div className={`demo-callbar ${on ? 'on' : ''} md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0b1526]/92 backdrop-blur-md border-t border-white/10`} style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
      <div className="grid grid-cols-2 gap-2 p-2.5">
        <a href="tel:+4552721102" data-loc="callbar" className="flex items-center justify-center gap-2 rounded-full bg-accent text-primary font-semibold py-3">
          <Phone size={18} aria-hidden="true" /> Ring
        </a>
        <a href={waEnquiry('da')} target="_blank" rel="noopener noreferrer" data-loc="callbar" className="flex items-center justify-center gap-2 rounded-full border border-white/25 text-white font-medium py-3">
          <WhatsAppIcon size={18} /> WhatsApp
        </a>
      </div>
    </div>
  );
}

export default function DemoHome() {
  useSmoothScroll();
  return (
    <>
      <DemoNav />
      <main>
        <Story />
        <ProofStrip />
        <Services />
        <ChefIntro />
        <AreasMap />
        <Booking />
        <OtherServicesLine />
      </main>
      <Footer />
      <StickyCallBar />
    </>
  );
}

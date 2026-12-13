'use client';
// The homepage (/ and /en/, Dec 2026): the candle-lit 3D story on top, then editorial sections that carry every
// offer, link and anchor of the previous homepage. Anchors: #booking (story hero – printed QR cards), #services
// (dining), #book + #contact (final call), #areas (map), #additional (cleaning / garden). Language: the shared
// LanguageProvider (English on /en/, in-place switch on /). Lenis smooth scroll only on this page.
import { useEffect, useState } from 'react';
import { Phone } from 'lucide-react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingActions from '@/components/FloatingActions';
import AreasMap from '@/components/sections/AreasMap';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { waEnquiry } from '@/lib/whatsapp';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { ProofBand, DiningEditorial, ChefEditorial, MomentsStrip, FinalCall, OtherServices } from './Sections';
import Story from './Story';
import { pickCopy } from './copy';
import './home.css';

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

/** Phones: a sticky Call | WhatsApp bar once the visitor leaves the first screen.
 *  Desktop: the site's usual floating Book / WhatsApp / Call buttons, shown once the 3D story is over. */
function QuickActions() {
  const { locale } = useLanguage();
  const c = pickCopy(locale).bar;
  const [bar, setBar] = useState(false);
  const [floating, setFloating] = useState(false);
  useEffect(() => {
    const f = () => {
      setBar(window.scrollY > window.innerHeight * 0.75);
      const story = document.getElementById('booking');
      setFloating(!!story && story.getBoundingClientRect().bottom < window.innerHeight * 0.6);
    };
    f();
    window.addEventListener('scroll', f, { passive: true });
    window.addEventListener('resize', f);
    return () => {
      window.removeEventListener('scroll', f);
      window.removeEventListener('resize', f);
    };
  }, []);
  return (
    <>
      <div className={`hidden md:block transition-opacity duration-500 ${floating ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} aria-hidden={!floating || undefined}>
        <FloatingActions />
      </div>
      <div className={`demo-callbar ${bar ? 'on' : ''} md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0e0a08]/92 backdrop-blur-md border-t border-white/10`} style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
        <div className="grid grid-cols-2 gap-2 p-2.5">
          <a href="tel:+4552721102" data-loc="callbar" className="flex items-center justify-center gap-2 rounded-full bg-[#e6c590] text-[#1a120b] font-semibold py-3">
            <Phone size={18} aria-hidden="true" /> {c.call}
          </a>
          <a href={waEnquiry(locale)} target="_blank" rel="noopener noreferrer" data-loc="callbar" className="flex items-center justify-center gap-2 rounded-full border border-white/25 text-white font-medium py-3">
            <WhatsAppIcon size={18} /> {c.wa}
          </a>
        </div>
      </div>
    </>
  );
}

export default function HomePage() {
  useSmoothScroll();
  return (
    <>
      <Navbar tone="dark" />
      <main>
        <Story />
        <ProofBand />
        <DiningEditorial />
        <ChefEditorial />
        <MomentsStrip />
        <FinalCall />
        <AreasMap />
        <OtherServices />
      </main>
      <Footer />
      <QuickActions />
    </>
  );
}

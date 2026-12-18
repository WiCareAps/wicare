'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Phone, Menu, X } from 'lucide-react';
import LanguageSwitcher from './LanguageSwitcher';
import { useLanguage } from '@/lib/i18n/LanguageContext';

// tone="dark": the 3D homepage — the header stays dark (transparent, then a near-opaque dark bar once scrolled; no blur, it would be redone every frame) over the
// candle-lit story and the navy sections below it. Every other page uses the light default.
export default function Navbar({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const dark = tone === 'dark';
  const { t, lh } = useLanguage();
  const navLinks = [
    // Private chef & catering is the main business (Nov 2026); other services sit under "Øvrige services".
    { label: t.nav.chef, href: '/privat-kok/' },
    { label: t.nav.catering, href: '/firmacatering/' },
    { label: t.nav.xmas, href: '/julefrokost/' }, // seasonal: remove in January
    { label: t.nav.other, href: '/#additional' },
    { label: t.nav.contact, href: '/#book' },
  ];
  const [scrolled, setScrolled] = useState(false);
  const lightBar = scrolled && !dark; // white bar with navy text
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? (dark ? 'bg-[#0e0a08]/90 border-b border-white/10' : 'bg-white/95 backdrop-blur-md shadow-sm') : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href={lh('/')} className="flex items-center" aria-label="WiCare ApS home">
            <span className={`font-sans text-2xl md:text-[1.7rem] font-bold tracking-tight transition-colors duration-300 ${lightBar ? 'text-primary' : 'text-white'}`}>
              Wi<span className={lightBar ? 'text-[#3E7CA6]' : 'text-[#6BA8CE]'}>Care</span>
            </span>
          </Link>
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <Link key={link.href} href={lh(link.href)} className={`whitespace-nowrap text-sm font-medium tracking-wide transition-colors duration-300 ${lightBar ? 'text-primary hover:text-accent' : 'text-white/90 hover:text-white'}`}>{link.label}</Link>
            ))}
          </nav>
          <div className="hidden lg:flex items-center gap-4">
            <LanguageSwitcher tone={dark ? 'dark' : 'light'} />
            <a href="tel:+4552721102" className={`flex items-center gap-2 whitespace-nowrap text-sm font-medium transition-colors duration-300 ${lightBar ? 'text-primary hover:text-accent' : 'text-white/90 hover:text-white'}`}>
              <Phone size={16} /><span>+45 52 72 11 02</span>
            </a>
            <Link href={lh('/#book')} className={`whitespace-nowrap text-sm font-medium px-6 py-2.5 rounded-full transition-colors duration-200 shadow-md ${dark ? 'bg-[#e6c590] text-[#1a120b] hover:bg-[#f1d7aa]' : 'bg-accent text-white hover:bg-accent-deep'}`}>{t.nav.bookNow}</Link>
          </div>
          <button onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} className={`lg:hidden transition-colors duration-300 ${lightBar ? 'text-primary' : 'text-white'}`}>
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-xl">
          <div className="px-6 py-6 space-y-4">
            {navLinks.map((link) => (
              <Link key={link.href} href={lh(link.href)} onClick={() => setMenuOpen(false)} className="block text-primary font-medium py-2 border-b border-gray-50">{link.label}</Link>
            ))}
            <div className="py-3">
              <LanguageSwitcher />
            </div>
            <a href="tel:+4552721102" onClick={() => setMenuOpen(false)} className="flex items-center justify-center gap-2 w-full bg-accent text-white font-medium px-6 py-3 rounded-full mt-4"><Phone size={18} />{t.nav.getStarted}</a>
          </div>
        </div>
      )}
    </header>
  );
}

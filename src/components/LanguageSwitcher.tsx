'use client';
import { usePathname, useRouter } from 'next/navigation';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { enAlternate, toDa } from '@/lib/i18n/routes';

// EN / DK switch. Pages that exist as crawlable English URLs (/en/...) switch by navigating
// between the two URLs; every other page switches its text in place.
export default function LanguageSwitcher({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const { locale, setLocale, enRoute } = useLanguage();
  const pathname = usePathname() || '/';
  const router = useRouter();

  const goEn = () => {
    setLocale('en');
    const alt = enRoute ? null : enAlternate(pathname);
    if (alt) router.push(alt);
  };
  const goDa = () => {
    setLocale('da');
    if (enRoute) router.push(toDa(pathname));
  };

  // dark = on the dark homepage header (inactive label must stay readable on near-black)
  const idle = tone === 'dark' ? 'text-white/75 hover:text-white' : 'text-gray-600 hover:text-gray-900';
  const on = tone === 'dark' ? 'bg-[#e6c590] text-[#1a120b]' : 'bg-accent text-primary';
  return (
    <div className="flex items-center gap-1 bg-white/10 rounded-lg p-1">
      <button
        onClick={goEn}
        aria-label="Switch to English"
        aria-pressed={locale === 'en'}
        className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200 flex items-center gap-1.5 ${
          locale === 'en' ? on : idle
        }`}
        title="English"
      >
        <span aria-hidden="true">🇬🇧</span>
        <span>EN</span>
      </button>
      <button
        onClick={goDa}
        aria-label="Skift til dansk"
        aria-pressed={locale === 'da'}
        className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200 flex items-center gap-1.5 ${
          locale === 'da' ? on : idle
        }`}
        title="Dansk"
      >
        <span aria-hidden="true">🇩🇰</span>
        <span>DK</span>
      </button>
    </div>
  );
}

'use client';
import Link from 'next/link';
import { Phone, CheckCircle2, Building2, Home, Wine, Presentation, GlassWater, Handshake, TreePine, Cake, Sparkles, Heart, Sun, UtensilsCrossed, Users, Leaf, Salad, CalendarDays } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { waEnquiry } from '@/lib/whatsapp';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingActions from '@/components/FloatingActions';
import ChefIntro from '@/components/ChefIntro';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { landings, type LandingKey } from '@/lib/landings';
import { areas } from '@/lib/areas';

// Shared layout for the catering landing pages (/julefrokost/, /firmacatering/, /selskaber/, /konfirmation/, /frokostordning/). Copy lives in src/lib/landings.ts.
const visuals: Record<LandingKey, { img: string; alt: { da: string; en: string }; icons: React.ElementType[] }> = {
  julefrokost: {
    img: '/services/dining-event.webp',
    alt: { da: 'Dækket bord med levende lys til et privat selskab', en: 'Candlelit table set for a private party' },
    icons: [Building2, Home, Wine],
  },
  firmacatering: {
    img: '/services/dining-spread.webp',
    alt: { da: 'Catering anrettet til et arrangement', en: 'Catering set up for an event' },
    icons: [Presentation, GlassWater, Handshake, TreePine],
  },
  selskaber: {
    img: '/services/dining-seafood.webp',
    alt: { da: 'Anrettede retter til en fest', en: 'Plated dishes for a celebration' },
    icons: [Cake, Sparkles, Heart, Sun],
  },
  konfirmation: {
    img: '/services/dining-team.webp',
    alt: { da: 'Kokke der anretter mad til en fest', en: 'Chefs plating food for a celebration' },
    icons: [UtensilsCrossed, Users, Wine, Sparkles],
  },
  frokostordning: {
    img: '/services/dining-spread.webp',
    alt: { da: 'Catering anrettet til frokost', en: 'Catering set up for lunch' },
    icons: [Leaf, Salad, CalendarDays, Presentation],
  },
};

// Prefilled "Anledning" in the WhatsApp enquiry for each page.
const occasion: Record<LandingKey, { da: string; en: string }> = {
  julefrokost: { da: 'Julefrokost', en: 'Christmas lunch' },
  firmacatering: { da: 'Firmaarrangement', en: 'Company event' },
  selskaber: { da: 'Fest / selskab', en: 'Party / celebration' },
  konfirmation: { da: 'Konfirmation', en: 'Confirmation' },
  frokostordning: { da: 'Frokostordning', en: 'Office lunch scheme' },
};

export default function LandingPage({ page }: { page: LandingKey }) {
  const { locale, lh, t } = useLanguage();
  const lang = locale === 'da' ? 'da' : 'en';
  const c = landings[page][lang];
  const v = visuals[page];
  const wa = waEnquiry(locale, { occasion: occasion[page][lang] });
  const waButton = (light: boolean) => (
    <a
      href={wa}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 font-medium px-7 py-4 rounded-2xl transition-all text-lg ${light ? 'bg-white/10 hover:bg-white/20 border border-white/30 text-white' : 'bg-white border border-primary/15 hover:border-accent text-primary'}`}
    >
      <WhatsAppIcon size={20} />
      {t.floating.waEnquiry}
    </a>
  );

  const phone = (
    <a
      href="tel:+4552721102"
      className="inline-flex items-center justify-center gap-3 bg-accent hover:bg-accent-deep text-primary font-semibold px-7 py-4 rounded-2xl transition-all text-lg"
    >
      <Phone size={22} />
      +45 52 72 11 02
    </a>
  );

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        {/* Hero */}
        <section data-loc="hero" className="bg-primary pb-24" style={{ paddingTop: '6.5rem' }}>
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <p className="text-accent text-xs tracking-widest uppercase font-semibold mb-4">{c.badge}</p>
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white font-semibold mb-5 leading-tight">{c.h1}</h1>
            <p className="text-white/80 text-lg md:text-xl leading-relaxed mb-8 max-w-3xl mx-auto">{c.intro}</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              {phone}
              {waButton(true)}
            </div>
            <p className="text-white/60 text-sm mt-4">{c.ctaSecondary}</p>
          </div>
        </section>

        <div className="max-w-5xl mx-auto px-6 lg:px-8 -mt-14 relative z-10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={v.img} alt={v.alt[lang]} className="w-full h-60 md:h-96 object-cover rounded-2xl shadow-2xl" width={1200} height={700} />
        </div>

        {/* Occasions */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="font-serif text-2xl md:text-3xl text-primary font-semibold text-center mb-10">{c.cardsHeading}</h2>
            <div className={`grid sm:grid-cols-2 gap-5 ${c.cards.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'}`}>
              {c.cards.map((card, i) => {
                const Icon = v.icons[i] ?? Building2;
                return (
                  <div key={card.title} className="bg-light rounded-2xl p-6">
                    <div className="w-12 h-12 rounded-xl bg-accent/15 flex items-center justify-center mb-4">
                      <Icon size={24} className="text-accent-dark" />
                    </div>
                    <h3 className="font-serif text-lg text-primary font-semibold mb-2">{card.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{card.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-16 bg-light">
          <div className="max-w-5xl mx-auto px-6 lg:px-8">
            <h2 className="font-serif text-2xl md:text-3xl text-primary font-semibold text-center mb-10">{c.howHeading}</h2>
            <ul className={`grid gap-x-10 gap-y-7 ${c.how.length === 3 ? 'md:grid-cols-3' : 'sm:grid-cols-2'}`}>
              {c.how.map((h) => (
                <li key={h.title} className="flex gap-3">
                  <CheckCircle2 size={22} className="text-accent-dark shrink-0 mt-1" />
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-primary">{h.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{h.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Sample menu (julefrokost) */}
        {c.menu && (
          <section className="py-16">
            <div className="max-w-2xl mx-auto px-6 lg:px-8">
              <div className="rounded-2xl border border-primary/10 shadow-xl px-8 py-10 md:px-12 text-center">
                <h2 className="font-serif text-2xl md:text-3xl text-primary font-semibold">{c.menu.heading}</h2>
                <div className="w-12 h-px bg-accent mx-auto my-6" />
                {c.menu.courses.map((course) => (
                  <div key={course.title} className="mb-7 last:mb-0">
                    <p className="text-accent-dark text-xs tracking-widest uppercase font-semibold mb-3">{course.title}</p>
                    <ul className="space-y-1.5">
                      {course.items.map((it) => (
                        <li key={it} className="font-serif text-lg text-primary">{it}</li>
                      ))}
                    </ul>
                  </div>
                ))}
                <p className="text-gray-500 text-sm italic mt-8">{c.menu.note}</p>
              </div>
            </div>
          </section>
        )}

        <ChefIntro tone={c.menu ? 'light' : 'white'} />

        {/* Cross-links */}
        <section className="py-16">
          <div className="max-w-5xl mx-auto px-6 lg:px-8">
            <h2 className="font-serif text-2xl md:text-3xl text-primary font-semibold text-center mb-10">{c.moreHeading}</h2>
            <div className={`grid gap-6 ${c.more.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
              {c.more.map((m) => (
                <Link key={m.href} href={lh(m.href)} className="group rounded-2xl border border-primary/10 p-7 hover:border-accent hover:shadow-lg transition-all">
                  <h3 className="font-serif text-xl text-primary font-semibold mb-2">{m.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{m.desc}</p>
                  <span className="inline-block mt-4 text-accent-dark font-medium text-sm group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Areas */}
        <section className="py-14 bg-light">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="font-serif text-2xl md:text-3xl text-primary font-semibold mb-8">{c.areasHeading}</h2>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {areas.map((a) => (
                <Link key={a.slug} href={`/omraader/${a.slug}/`} className="px-4 py-2 rounded-full bg-white border border-primary/10 text-primary hover:border-accent hover:text-accent-dark transition-colors text-sm">
                  {a.name}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16">
          <div className="max-w-3xl mx-auto px-6 lg:px-8">
            <h2 className="font-serif text-2xl md:text-3xl text-primary font-semibold text-center mb-8">{c.faqHeading}</h2>
            <div className="divide-y divide-primary/10 border-y border-primary/10">
              {c.faq.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-semibold text-primary">
                    {f.q}
                    <span className="text-accent-dark text-xl leading-none transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                  </summary>
                  <p className="text-gray-600 leading-relaxed mt-3">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section data-loc="cta" className="py-16 bg-primary">
          <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="font-serif text-2xl md:text-3xl text-white font-semibold mb-3">{c.ctaTitle}</h2>
            <p className="text-white/75 text-lg mb-8">{c.ctaDesc}</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              {phone}
              {waButton(true)}
            </div>
            <p className="text-white/60 text-sm mt-4">{t.floating.waHint}</p>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}

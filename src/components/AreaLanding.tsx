'use client';
import Link from 'next/link';
import { Sparkles, ChefHat, Wrench, Phone, MapPin, CheckCircle2, Building2, PartyPopper, Cake, TreePine, Salad, Gift } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingActions from '@/components/FloatingActions';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { getArea, areas, areaBusiness, areaDining, areaDepth } from '@/lib/areas';
import ChefIntro from '@/components/ChefIntro';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { waEnquiry } from '@/lib/whatsapp';

// Private chef & catering is the main business (Nov 2026); cleaning + garden are additional services.
// Dec 2026 (SEO step 1): the cards are named after what people search with the town name
// ("catering / mad ud af huset / frokostordning / julefrokost <town>"), split into private hosts and companies.
type Card = { href: string; Icon: typeof ChefHat; da: { t: string; d: string }; en: { t: string; d: string } };
const privateCards: Card[] = [
  { href: '/privat-kok/', Icon: ChefHat, da: { t: 'Privat kok & mad ud af huset', d: 'Middag i flere retter, lavet i jeres eget køkken.' }, en: { t: 'Private chef & dinner at home', d: 'A multi-course dinner cooked in your own kitchen.' } },
  { href: '/selskaber/', Icon: PartyPopper, da: { t: 'Catering til fester & selskaber', d: 'Fødselsdage, jubilæer, bryllupper og havefester.' }, en: { t: 'Catering for parties & celebrations', d: 'Birthdays, anniversaries, weddings and garden parties.' } },
  { href: '/konfirmation/', Icon: Cake, da: { t: 'Konfirmation', d: 'Konfirmationsfrokost eller\u00A0-middag derhjemme.' }, en: { t: 'Confirmation', d: 'A confirmation lunch or dinner at home.' } },
  { href: '/julefrokost/', Icon: TreePine, da: { t: 'Julefrokost', d: 'Familiens julefrokost derhjemme.' }, en: { t: 'Christmas lunch', d: 'The family Christmas lunch at home.' } },
];
const businessCards: Card[] = [
  { href: '/frokostordning/', Icon: Salad, da: { t: 'Frokostordning', d: 'Frokost til kontoret – ordningen aftales med jer.' }, en: { t: 'Office lunch scheme', d: 'Lunch for the office – the arrangement is agreed with you.' } },
  { href: '/firmacatering/', Icon: Building2, da: { t: 'Firmacatering', d: 'Møder, receptioner og kundearrangementer.' }, en: { t: 'Corporate catering', d: 'Meetings, receptions and client events.' } },
  { href: '/julefrokost/', Icon: Gift, da: { t: 'Firmajulefrokost', d: 'Julefrokost for hele virksomheden med privat kok.' }, en: { t: 'Company Christmas lunch', d: 'A Christmas lunch for the whole company with a private chef.' } },
];
const extraCards = [
  { href: '/services/the-home/', Icon: Sparkles, da: 'Rengøring – hjem & erhverv', en: 'Cleaning – Homes & Businesses' },
  { href: '/services/the-estate/', Icon: Wrench, da: 'Have & byggeri', en: 'Garden & Construction' },
];

export default function AreaLanding({ slug }: { slug: string }) {
  const { locale, t } = useLanguage();
  const area = getArea(slug);
  if (!area) return null;
  const c = area[locale === 'da' ? 'da' : 'en'];
  const da = locale === 'da';

  const wa = waEnquiry(locale, { town: area.name });
  const depth = areaDepth[area.slug]?.[locale === 'da' ? 'da' : 'en'];
  const nearby = area.nearby.map(getArea).filter(Boolean);
  const nearbyNames = nearby.map((n) => n!.name);
  const biz = areaBusiness[area.slug]?.[locale === 'da' ? 'da' : 'en'];
  const dining = areaDining[area.slug]?.[locale === 'da' ? 'da' : 'en'] ?? c.intro;

  const L = da
    ? {
        h1a: 'Privat kok & catering i',
        privBadge: 'Til private',
        servicesHeading: 'Mad ud af huset og catering i',
        servicesLead: 'Mad ud af huset hos WiCare betyder, at vores kok kommer til jer, laver maden i jeres køkken og rydder op bagefter – I skal bare være værter.',
        dinBizBadge: 'Til virksomheder',
        dinBizHeading: 'Frokostordning og firmacatering i',
        dinBizText: (town: string) => `Til virksomheder i ${town} laver vi frokostordning til kontoret, catering til møder, receptioner og kundearrangementer og firmajulefrokost for hele virksomheden. Omfang, form og pris aftaler vi med jer – ingen faste pakker.`,
        dinBizNearby: (list: string) => `Vi kommer også til virksomheder i ${list}.`,
        and: 'og',
        whyHeading: 'Øvrige services i',
        ctaTitle: 'Planlægger du en middag eller et arrangement i',
        ctaDesc: 'Ring til os, så sammensætter vi en menu til din anledning.',
        learnMore: 'Læs mere',
        nearbyHeading: 'Vi betjener også',
        allAreas: 'Alle områder',
        trust: ['Kok med 13+ års erfaring', 'Maden laves hos jer', 'Vi rydder op bagefter', 'Også aftener og weekender'],
        bizBadge: 'Erhverv',
        bizHeading: 'Erhvervsrengøring i',
        bizMore: 'Læs mere om erhvervsrengøring',
        bizItems: ['Kontorrengøring', 'Klinikker', 'Showroom & butik', 'Fællesarealer', 'Uden for åbningstid', 'Fast aftale'],
      }
    : {
        h1a: 'Private Chef & Catering in',
        privBadge: 'For private hosts',
        servicesHeading: 'Private chef and catering in',
        servicesLead: 'With WiCare, our chef comes to you, cooks in your kitchen and cleans up afterwards – all you have to do is host.',
        dinBizBadge: 'For companies',
        dinBizHeading: 'Office lunch and corporate catering in',
        dinBizText: (town: string) => `For companies in ${town} we provide office lunch schemes, catering for meetings, receptions and client events, and the company Christmas lunch. Scope, format and price are agreed with you – no fixed packages.`,
        dinBizNearby: (list: string) => `We also serve companies in ${list}.`,
        and: 'and',
        whyHeading: 'Additional services in',
        ctaTitle: 'Planning a dinner or an event in',
        ctaDesc: 'Call us and we will put together a menu for your occasion.',
        learnMore: 'Learn more',
        nearbyHeading: 'We also serve',
        allAreas: 'All areas',
        trust: ['Chef with 13+ years of experience', 'Cooked at your place', 'We clean up afterwards', 'Evenings and weekends too'],
        bizBadge: 'Business',
        bizHeading: 'Commercial cleaning in',
        bizMore: 'More about commercial cleaning',
        bizItems: ['Office cleaning', 'Clinics', 'Showroom & retail', 'Shared areas', 'Out-of-hours', 'Fixed agreement'],
      };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        {/* Hero */}
        <section data-loc="hero" className="bg-primary pt-20 pb-16" style={{ paddingTop: '6.5rem' }}>
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <p className="inline-flex items-center gap-2 text-accent text-xs tracking-widest uppercase font-semibold mb-4">
              <MapPin size={15} /> {area.name} · {area.postal}
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white font-semibold mb-5 leading-tight">
              {L.h1a} {area.name}
            </h1>
            <p className="text-white/80 text-lg md:text-xl leading-relaxed mb-8">{dining}</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="tel:+4552721102" className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-accent hover:bg-accent-deep text-primary font-semibold px-7 py-4 rounded-2xl transition-all text-lg">
                <Phone size={22} />+45 52 72 11 02
              </a>
              <a href={wa} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-medium px-7 py-4 rounded-2xl transition-all text-lg">
                <WhatsAppIcon size={20} />
                {t.floating.waEnquiry}
              </a>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mt-8 text-white/70 text-sm">
              {L.trust.map((x) => (
                <span key={x} className="inline-flex items-center gap-2"><CheckCircle2 size={16} className="text-accent" />{x}</span>
              ))}
            </div>
          </div>
        </section>

        {/* Private hosts: what people search with the town name (catering, mad ud af huset, konfirmation, julefrokost) */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <p className="text-accent-dark text-xs tracking-widest uppercase font-semibold mb-3 text-center">{L.privBadge}</p>
            <h2 className="font-serif text-2xl md:text-3xl text-primary font-semibold text-center mb-4">
              {L.servicesHeading} {area.name}
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed text-center max-w-3xl mx-auto mb-10">{L.servicesLead}</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {privateCards.map(({ href, Icon, da: cda, en: cen }) => {
                const x = da ? cda : cen;
                return (
                  <Link key={href} href={href} className="group flex gap-4 sm:block bg-light rounded-2xl p-5 sm:p-7 hover:shadow-lg transition-all">
                    <div className="w-11 h-11 sm:w-14 sm:h-14 shrink-0 rounded-xl sm:rounded-2xl bg-accent/15 flex items-center justify-center sm:mb-5">
                      <Icon size={24} className="text-accent-dark sm:w-7 sm:h-7" />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg sm:text-xl text-primary font-semibold mb-1 sm:mb-2">{x.t}</h3>
                      <p className="text-gray-600 leading-relaxed mb-2 sm:mb-3">{x.d}</p>
                      <span className="text-accent-dark font-medium text-sm inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                        {L.learnMore} →
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* Companies: frokostordning / firmacatering / firmajulefrokost <town> */}
        <section data-loc="business-dining" className="py-16 bg-light">
          <div className="max-w-5xl mx-auto px-6 lg:px-8">
            <p className="text-accent-dark text-xs tracking-widest uppercase font-semibold mb-3 text-center">{L.dinBizBadge}</p>
            <h2 className="font-serif text-2xl md:text-3xl text-primary font-semibold text-center mb-4">
              {L.dinBizHeading} {area.name}
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed text-center max-w-3xl mx-auto">{L.dinBizText(area.name)}</p>
            {nearbyNames.length > 0 && (
              <p className="text-gray-600 leading-relaxed text-center max-w-3xl mx-auto mt-3">
                {L.dinBizNearby(nearbyNames.length > 1 ? `${nearbyNames.slice(0, -1).join(', ')} ${L.and} ${nearbyNames.at(-1)}` : nearbyNames[0])}
              </p>
            )}
            <div className="grid md:grid-cols-3 gap-4 md:gap-6 mt-10">
              {businessCards.map(({ href, Icon, da: cda, en: cen }) => {
                const x = da ? cda : cen;
                return (
                  <Link key={href + x.t} href={href} className="group flex gap-4 md:block bg-white rounded-2xl p-5 md:p-7 hover:shadow-lg transition-all">
                    <div className="w-11 h-11 md:w-12 md:h-12 shrink-0 rounded-xl bg-accent/15 flex items-center justify-center md:mb-4">
                      <Icon size={22} className="text-accent-dark" />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg md:text-xl text-primary font-semibold mb-1 md:mb-2">{x.t}</h3>
                      <p className="text-gray-600 leading-relaxed mb-2 md:mb-3">{x.d}</p>
                      <span className="text-accent-dark font-medium text-sm inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                        {L.learnMore} →
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* Local depth: unique local text + FAQ (all 45 towns since Dec 2026) */}
        {depth && (
          <section className="py-16">
            <div className="max-w-3xl mx-auto px-6 lg:px-8">
              <h2 className="font-serif text-2xl md:text-3xl text-primary font-semibold text-center mb-6">{depth.heading}</h2>
              {depth.text.map((para) => (
                <p key={para.slice(0, 32)} className="text-gray-700 text-lg leading-relaxed mb-4">{para}</p>
              ))}
              <div className="mt-8 divide-y divide-primary/10 border-y border-primary/10">
                {depth.faq.map((f) => (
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
        )}

        <ChefIntro />

        {/* Additional services (cleaning, garden & construction) — unique local copy */}
        <section className="py-14">
          <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="font-serif text-2xl md:text-3xl text-primary font-semibold mb-5">
              {L.whyHeading} {area.name}
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed">{c.intro}</p>
            <p className="text-gray-700 text-lg leading-relaxed mt-4">{c.body}</p>
            <div className="grid sm:grid-cols-2 gap-4 mt-8 text-left">
              {extraCards.map(({ href, Icon, da: nda, en: nen }) => (
                <Link key={href} href={href} className="group flex items-center gap-3 rounded-xl border border-primary/10 px-5 py-4 hover:border-accent transition-colors">
                  <Icon size={20} className="text-accent-dark shrink-0" />
                  <span className="font-medium text-primary">{da ? nda : nen}</span>
                  <span className="ml-auto text-accent-dark group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Erhvervsrengøring — commercial / office cleaning */}
        {biz && (
          <section className="py-14 bg-light">
            <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
              <p className="text-accent-dark text-xs tracking-widest uppercase font-semibold mb-3">{L.bizBadge}</p>
              <h2 className="font-serif text-2xl md:text-3xl text-primary font-semibold mb-5">
                {L.bizHeading} {area.name}
              </h2>
              <p className="text-gray-700 text-lg leading-relaxed mb-8">{biz}</p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                {L.bizItems.map((i) => (
                  <span key={i} className="px-4 py-2 rounded-full bg-white text-primary text-sm font-medium">{i}</span>
                ))}
              </div>
              <Link href="/erhvervsrengoering/" className="inline-block mt-8 text-accent-dark font-semibold hover:text-primary transition-colors">
                {L.bizMore} →
              </Link>
            </div>
          </section>
        )}

        {/* Nearby areas */}
        {nearby.length > 0 && (
          <section className="py-12">
            <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
              <p className="text-primary/60 text-xs tracking-widest uppercase font-semibold mb-4">{L.nearbyHeading}</p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                {nearby.map((n) => (
                  <Link key={n!.slug} href={`/omraader/${n!.slug}/`} className="px-4 py-2 rounded-full border border-primary/15 text-primary hover:border-accent hover:text-accent-dark transition-colors text-sm">
                    {n!.name}
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA */}
        <section data-loc="cta" className="py-16 bg-primary">
          <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="font-serif text-2xl md:text-3xl text-white font-semibold mb-3">
              {L.ctaTitle} {area.name}?
            </h2>
            <p className="text-white/75 text-lg mb-8">{L.ctaDesc}</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="tel:+4552721102" className="inline-flex items-center justify-center gap-3 bg-accent hover:bg-accent-deep text-primary font-semibold px-8 py-4 rounded-2xl transition-all text-lg">
                <Phone size={22} />+45 52 72 11 02
              </a>
              <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2.5 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-medium px-7 py-4 rounded-2xl transition-all text-lg">
                <WhatsAppIcon size={20} />
                {t.floating.waEnquiry}
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}

export const allAreaSlugs = areas.map((a) => a.slug);

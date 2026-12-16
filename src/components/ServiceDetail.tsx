'use client';
import Link from 'next/link';
import { Sparkles, ChefHat, Wrench, Phone, CheckCircle2, ArrowLeft } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingActions from '@/components/FloatingActions';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import ChefIntro from '@/components/ChefIntro';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { waEnquiry } from '@/lib/whatsapp';
import { privatKok } from '@/lib/privatKok';

// Extra links shown on the private dining page (flagship) to the catering landing pages.
const diningLinks = {
  da: { heading: 'Også til fester, virksomheder og højtider', items: [
    { href: '/selskaber/', title: 'Fester & selskaber', desc: 'Fødselsdage, konfirmationer, bryllupper og havefester.' },
    { href: '/firmacatering/', title: 'Firmacatering', desc: 'Møder, frokoster, receptioner og kundearrangementer.' },
    { href: '/julefrokost/', title: 'Julefrokost', desc: 'Firmajulefrokost eller julefrokost derhjemme med privat kok.' },
  ] },
  en: { heading: 'Also for parties, businesses and the holidays', items: [
    { href: '/selskaber/', title: 'Parties & celebrations', desc: 'Birthdays, confirmations, weddings and garden parties.' },
    { href: '/firmacatering/', title: 'Corporate catering', desc: 'Meetings, lunches, receptions and client events.' },
    { href: '/julefrokost/', title: 'Christmas lunch', desc: 'A company or private Christmas lunch with a private chef.' },
  ] },
};

const iconMap: Record<string, React.ElementType> = {
  'the-home': Sparkles,
  'the-table': ChefHat,
  'the-estate': Wrench,
};

const imgMap: Record<string, string> = {
  'the-home': '/services/home.webp',
  'the-table': '/services/dining.webp',
  'the-estate': '/services/garden.webp',
};

const detailImgMap: Record<string, string[]> = {
  'the-home': ['/services/home-detail.webp', '/services/home-detail2.webp'],
  'the-table': ['/services/dining-event.webp', '/services/dining-spread.webp', '/services/dining-seafood.webp', '/services/dining-team-v2.webp'],
  'the-estate': ['/services/garden-detail-v2.webp'],
};

type Slug = 'the-home' | 'the-table' | 'the-estate';

export default function ServiceDetail({ slug }: { slug: Slug }) {
  const { t, locale, lh } = useLanguage();
  const service = t.serviceDetail[slug];
  const sp = t.servicePage;
  const Icon = iconMap[slug];
  const img = imgMap[slug];
  const detailImgs = detailImgMap[slug] || [];
  // Flagship page gets its own H1 + intro, steps and FAQ (Dec 2026).
  const pk = slug === 'the-table' ? privatKok[locale === 'da' ? 'da' : 'en'] : null;

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <section className="bg-primary pt-20 pb-24" style={{ paddingTop: '5.5rem' }}>
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
            {Icon && (
              <div className="w-16 h-16 rounded-2xl bg-accent/15 flex items-center justify-center mx-auto mb-6">
                <Icon size={34} className="text-accent" />
              </div>
            )}
            <div className="flex items-baseline justify-center gap-3 mb-4 flex-wrap">
              <h1 className="font-serif text-4xl md:text-5xl text-white font-semibold">{pk ? pk.h1 : service.name}</h1>
            </div>
            <p className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-light">
              {service.longDescription}
            </p>
          </div>
        </section>

        {img && (
          <div className="max-w-5xl mx-auto px-6 lg:px-8 -mt-14 relative z-10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img} alt={service.name} className="w-full h-64 md:h-96 object-cover rounded-2xl shadow-2xl" width={1200} height={700} />
          </div>
        )}

        {pk && (
          <section className="pt-20">
            <div className="max-w-3xl mx-auto px-6 lg:px-8">
              <h2 className="font-serif text-3xl text-primary font-semibold mb-6">{pk.introHeading}</h2>
              {pk.intro.map((p) => (
                <p key={p.slice(0, 24)} className="text-gray-700 text-lg leading-relaxed mb-5">{p}</p>
              ))}
            </div>
          </section>
        )}

        <section className="py-20">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="font-serif text-3xl text-primary font-semibold mb-10">{sp.included}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {service.features.map((f) => (
                <div key={f} className="flex items-start gap-3 p-4 bg-light rounded-xl hover:bg-gray-100 transition-colors">
                  <CheckCircle2 size={24} className="text-accent-dark mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700 text-base font-medium break-words hyphens-auto">{f}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {pk && (
          <section className="pb-20">
            <div className="max-w-5xl mx-auto px-6 lg:px-8">
              <h2 className="font-serif text-3xl text-primary font-semibold mb-10 text-center">{pk.stepsHeading}</h2>
              <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {pk.steps.map((st, i) => (
                  <li key={st.t} className="rounded-2xl border border-primary/10 p-6">
                    <span className="inline-flex w-9 h-9 rounded-full bg-primary text-white font-semibold items-center justify-center mb-4">{i + 1}</span>
                    <h3 className="font-serif text-xl text-primary font-semibold mb-2">{st.t}</h3>
                    <p className="text-gray-600 leading-relaxed">{st.d}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        {slug === 'the-table' && <ChefIntro />}

        {pk && (
          <section className="py-16">
            <div className="max-w-3xl mx-auto px-6 lg:px-8">
              <h2 className="font-serif text-3xl text-primary font-semibold mb-8">{pk.faqHeading}</h2>
              <div className="divide-y divide-primary/10 border-y border-primary/10">
                {pk.faq.map((f) => (
                  <details key={f.q} className="group py-5">
                    <summary className="cursor-pointer list-none flex justify-between gap-4 font-semibold text-primary text-lg">
                      {f.q}
                      <span className="text-accent-dark transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                    </summary>
                    <p className="mt-3 text-gray-700 leading-relaxed">{f.a}</p>
                  </details>
                ))}
              </div>
              <Link href={pk.guide.href} className="inline-block mt-6 text-accent-dark font-medium hover:underline">{pk.guide.label} →</Link>
            </div>
          </section>
        )}

        {detailImgs.length > 0 && (
          <section className="pb-8">
            <div className={`max-w-5xl mx-auto px-6 lg:px-8 grid gap-6 ${detailImgs.length > 1 ? 'md:grid-cols-2' : ''}`}>
              {detailImgs.map((src) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={src} src={src} alt={service.name} loading="lazy" decoding="async" className="w-full h-64 md:h-80 object-cover rounded-2xl shadow-xl" width={1200} height={650} />
              ))}
            </div>
          </section>
        )}

        {slug === 'the-table' && (
          <section className="py-14">
            <div className="max-w-5xl mx-auto px-6 lg:px-8">
              <h2 className="font-serif text-2xl md:text-3xl text-primary font-semibold text-center mb-8">{diningLinks[locale === 'da' ? 'da' : 'en'].heading}</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {diningLinks[locale === 'da' ? 'da' : 'en'].items.map((l) => (
                  <Link key={l.href} href={lh(l.href)} className="group rounded-2xl border border-primary/10 p-7 hover:border-accent hover:shadow-lg transition-all">
                    <h3 className="font-serif text-xl text-primary font-semibold mb-2">{l.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{l.desc}</p>
                    <span className="inline-block mt-4 text-accent-dark font-medium text-sm group-hover:translate-x-1 transition-transform">→</span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        <section data-loc="cta" className="bg-light py-20">
          <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="font-serif text-3xl text-primary font-semibold mb-6">{sp.readyToBook}</h2>
            <p className="text-gray-600 text-lg mb-8">
              {sp.callSchedulePre} {locale === 'da' ? service.name.charAt(0).toLowerCase() + service.name.slice(1) : service.name} {sp.callSchedulePost}
            </p>
            <a
              href="tel:+4552721102"
              className="inline-flex items-center gap-3 bg-accent hover:bg-accent-deep text-primary font-bold text-2xl px-10 py-5 rounded-full transition-all duration-300 shadow-xl hover:scale-105"
            >
              <Phone size={28} />+45 52 72 11 02
            </a>
            {slug === 'the-table' && (
              <div className="mt-5">
                <a
                  href={waEnquiry(locale, { occasion: locale === 'da' ? 'Privat middag' : 'Private dinner' })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 bg-white border border-primary/15 hover:border-accent text-primary font-semibold px-6 py-3.5 rounded-full shadow-sm transition-all duration-300"
                >
                  <WhatsAppIcon size={20} />
                  {t.floating.waEnquiry}
                </a>
                <p className="text-gray-500 text-sm mt-2">{t.floating.waHint}</p>
              </div>
            )}
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
            <Link href={lh('/#services')} className="inline-flex items-center gap-2 text-primary hover:text-accent font-medium transition-colors">
              <ArrowLeft size={16} />
              {sp.backToServices}
            </Link>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}

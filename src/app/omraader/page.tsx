import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingActions from '@/components/FloatingActions';
import AreaGroups from '@/components/AreaGroups';
import { areas } from '@/lib/areas';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://wicare.vip';
const title = 'Områder: privat kok & catering i København og omegn | WiCare';
const description = `Privat kok og catering i ${areas.length} byer og bydele i København og omegn – fra Østerbro og Frederiksberg til Hellerup, Holte, Hørsholm og Hornbæk.`;

export const metadata = {
  title,
  description,
  alternates: { canonical: '/omraader/' },
  openGraph: { title, description, url: '/omraader/', siteName: 'WiCare ApS', locale: 'da_DK', type: 'website', images: [{ url: '/og-chef.jpg', width: 1200, height: 630, alt: 'WiCare ApS' }] },
};

export default function AreasIndex() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Forside', item: `${siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'Områder', item: `${siteUrl}/omraader/` },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Navbar />
      <main>
        <section className="bg-primary pt-32 pb-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <p className="text-accent text-xs tracking-widest uppercase font-semibold mb-3">Områder</p>
            <h1 className="font-serif text-4xl md:text-5xl text-white font-semibold">Privat kok &amp; catering i København og omegn</h1>
            <p className="text-white/75 text-lg mt-5 leading-relaxed">
              Vores kok, Wiktoria R., kommer hjem til jer eller til jeres virksomhed i {areas.length} byer og bydele – fra Østerbro, Frederiksberg og Dragør til Gentofte, Rudersdal, Hørsholm og Nordkysten. Vælg jeres område.
            </p>
            <a href="tel:+4552721102" className="inline-flex mt-8 items-center gap-2 bg-accent hover:bg-accent-deep text-primary font-semibold px-7 py-3.5 rounded-full transition-colors">
              Ring +45 52 72 11 02
            </a>
          </div>
        </section>
        <section className="py-16 bg-light">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <AreaGroups />
          </div>
        </section>
        <section className="py-12 text-center">
          <p className="text-gray-600">
            Ikke på listen? Ring alligevel – eller læs om <Link href="/privat-kok/" className="text-accent-dark underline underline-offset-2">privat kok til middagen derhjemme</Link>.
          </p>
        </section>
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}

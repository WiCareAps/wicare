import { services } from '@/lib/services';
import { notFound } from 'next/navigation';
import ServiceDetail from '@/components/ServiceDetail';
import { areas } from '@/lib/areas';

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

const daMeta: Record<string, { title: string; description: string; keywords: string[] }> = {
  'the-home': {
    title: 'Rengøring til hjem & erhverv i København og omegn | WiCare',
    description: 'VIP-rengøring af hjem og virksomheder i København og omegn – fra Frederiksberg til Hellerup og Gentofte. Baggrundstjekket personale. Ring +45 52 72 11 02.',
    keywords: ['rengøring Hellerup', 'hjemmerengøring Gentofte', 'erhvervsrengøring København og omegn', 'rengøringsfirma København', 'vinduespudsning Klampenborg', 'rengøringshjælp Charlottenlund', 'VIP rengøring Strandvejen', 'WiCare ApS'],
  },
  'the-table': {
    // Kept distinct from the homepage title ("Privat kok & catering i København og omegn | WiCare") so the
    // two pages don't compete for the same query: this page = the private dinner at home.
    title: 'Privat kok til middagen derhjemme | Private middage | WiCare',
    description: 'Privat kok til middagen hjemme hos dig i Hellerup, Gentofte og omegn. Vores kok har 13+ års erfaring, bl.a. fra Michelin-restauranter og som souschef i Folketinget. Ring +45 52 72 11 02.',
    keywords: ['privat kok middag derhjemme', 'privat kok København', 'privat kok Hellerup', 'privat kok Gentofte', 'privat kok Rudersdal', 'kok til middag', 'middagsselskab kok Vedbæk', 'fine dining hjemme', 'WiCare ApS'],
  },
  'the-estate': {
    title: 'Have & byggeri i København og omegn | WiCare ApS',
    description: 'Havearbejde, anlæg og byggeprojekter i Rudersdal, Hørsholm, Hellerup og omegn. Omfang og pris aftales med dig. Ring +45 52 72 11 02.',
    keywords: ['havepleje Rudersdal', 'havearbejde Hørsholm', 'byggeri Hellerup', 'havearbejde Charlottenlund', 'anlægsgartner København og omegn', 'vedligeholdelse villa Rungsted', 'WiCare ApS'],
  },
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  // The private-dining page moved to /privat-kok/ (Nov 2026) — this URL only redirects there.
  if (slug === 'the-table') return { title: daMeta['the-table'].title, description: daMeta['the-table'].description, alternates: { canonical: '/privat-kok/' } };
  const m = daMeta[slug] ?? { title: `${service.name} | WiCare ApS`, description: service.description, keywords: [] };
  return {
    title: m.title,
    description: m.description,
    keywords: m.keywords,
    openGraph: {
      title: m.title,
      description: m.description,
      url: `/services/${service.slug}/`,
      siteName: 'WiCare ApS',
      locale: 'da_DK',
      type: 'website',
    },
    alternates: { canonical: `/services/${service.slug}/` },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();
  // Moved to /privat-kok/. Static hosting can't send a 301, so: instant meta refresh (Google treats a
  // 0-second refresh as a permanent redirect) + canonical (in generateMetadata) + a visible link.
  if (slug === 'the-table') {
    return (
      <main className="min-h-screen flex items-center justify-center px-6 text-center">
        <meta httpEquiv="refresh" content="0;url=/privat-kok/" />
        <p className="text-primary text-lg">
          Siden er flyttet: <a href="/privat-kok/" className="underline">Privat kok til middagen derhjemme →</a>
        </p>
      </main>
    );
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://wicare.vip';
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
              { '@type': 'ListItem', position: 2, name: 'Services', item: `${siteUrl}/#services` },
              { '@type': 'ListItem', position: 3, name: service.name, item: `${siteUrl}/services/${service.slug}/` },
            ],
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: service.name,
            description: service.description,
            provider: {
              '@type': 'Organization',
              name: 'WiCare ApS',
              address: { '@type': 'PostalAddress', addressLocality: 'Hellerup', addressRegion: 'Capital Region of Denmark', addressCountry: 'DK' },
            },
            areaServed: areas.map((a) => ({ '@type': 'City', name: a.name, postalCode: a.postal })),
          }),
        }}
      />
      <ServiceDetail slug={slug as 'the-home' | 'the-table' | 'the-estate'} />
    </>
  );
}

import { areas, getArea, areaDepth } from '@/lib/areas';
import { notFound } from 'next/navigation';
import AreaLanding from '@/components/AreaLanding';

export async function generateStaticParams() {
  return areas.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const area = getArea(slug);
  if (!area) return {};
  // Searchers type "catering <town>" far more than "privat kok <town>" (Search Console, Nov 2026) → lead with catering.
  // Dec 2026: exact-match "Catering <town>" first, plus "mad ud af huset" (also searched per town).
  const title = `Catering ${area.name} – privat kok & mad ud af huset | WiCare`;
  const description = `Catering og mad ud af huset i ${area.name} – privat kok til middage, fester, firmaevents og julefrokost. Kok med 13+ års erfaring. Ring +45 52 72 11 02.`;
  return {
    title,
    description,
    keywords: [
      `privat kok ${area.name}`,
      `catering ${area.name}`,
      `kok ud af huset ${area.name}`,
      `mad ud af huset ${area.name}`,
      `frokostordning ${area.name}`,
      `firmacatering ${area.name}`,
      `julefrokost ${area.name}`,
      `kok til fest ${area.name}`,
      `privat middag ${area.name}`,
      `rengøring ${area.name}`,
      `erhvervsrengøring ${area.name}`,
      `havepleje ${area.name}`,
      'København og omegn',
      'WiCare ApS',
    ],
    alternates: { canonical: `/omraader/${area.slug}/` },
    openGraph: {
      title,
      description,
      url: `/omraader/${area.slug}/`,
      siteName: 'WiCare ApS',
      locale: 'da_DK',
      type: 'website',
      images: [{ url: '/og-chef.jpg', width: 1200, height: 630, alt: 'WiCare ApS' }],
    },
  };
}

export default async function AreaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const area = getArea(slug);
  if (!area) notFound();

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://wicare.vip';
  const url = `${siteUrl}/omraader/${area.slug}/`;
  const depthFaq = areaDepth[area.slug]?.da.faq;
  const serviceNames = ['Privat kok', 'Mad ud af huset', 'Catering & firmacatering', 'Frokostordning', 'Fester & selskaber', 'Konfirmation', 'Julefrokost', 'Rengøring & erhvervsrengøring', 'Have & byggeri'];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'LocalBusiness',
            '@id': `${url}#business`,
            name: `WiCare ApS – ${area.name}`,
            url,
            telephone: '+4552721102',
            email: 'hello@wicare.vip',
            image: `${siteUrl}/og-chef.jpg`,
            priceRange: '$$$',
            areaServed: { '@type': 'City', name: area.name, postalCode: area.postal, addressCountry: 'DK' },
            address: { '@type': 'PostalAddress', addressLocality: area.name, postalCode: area.postal, addressRegion: 'Hovedstaden', addressCountry: 'DK' },
            makesOffer: serviceNames.map((n) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: `${n} i ${area.name}` } })),
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Forside', item: `${siteUrl}/` },
              { '@type': 'ListItem', position: 2, name: 'Områder', item: `${siteUrl}/omraader/` },
              { '@type': 'ListItem', position: 3, name: area.name, item: url },
            ],
          }),
        }}
      />
      {depthFaq && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              '@id': `${url}#faq`,
              mainEntity: depthFaq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
            }),
          }}
        />
      )}
      <AreaLanding slug={area.slug} />
    </>
  );
}

import LandingPage from '@/components/LandingPage';
import { hreflang } from '@/lib/i18n/routes';
import { landingSchemas } from '@/lib/landingMeta';

const title = 'Firmacatering i København og omegn – møder & events | WiCare';
const description =
  'Firmacatering til møder, receptioner og kundearrangementer i København og omegn. Kok med 13+ års erfaring, bl.a. fra Michelin-restauranter.';

export const metadata = {
  title,
  description,
  keywords: [
    'firmacatering',
    'firmacatering København og omegn',
    'catering til møder',
    'reception catering',
    'firmafrokost',
    'catering Hellerup',
    'catering Gentofte',
    'catering Kongens Lyngby',
    'privat kok firmaarrangement',
    'WiCare ApS',
  ],
  alternates: { canonical: '/firmacatering/', languages: hreflang('/firmacatering/') },
  openGraph: {
    title,
    description,
    url: '/firmacatering/',
    siteName: 'WiCare ApS',
    locale: 'da_DK',
    type: 'website',
    images: [{ url: '/og-chef.jpg', width: 1200, height: 630, alt: 'WiCare ApS' }],
  },
};

export default function Page() {
  const schemas = landingSchemas('firmacatering', 'Firmacatering', 'Catering', description);
  return (
    <>
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <LandingPage page="firmacatering" />
    </>
  );
}

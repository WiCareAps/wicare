import LandingPage from '@/components/LandingPage';
import { landingSchemas } from '@/lib/landingMeta';

const title = 'Frokostordning til virksomheder i Storkøbenhavn | WiCare';
const description =
  'Frokostordning til kontoret i København, på Frederiksberg og i omegnen – sæsonens råvarer fra vores kok. Vilkår aftales med jer. Ring +45 52 72 11 02.';

export const metadata = {
  title,
  description,
  keywords: [
    'frokostordning',
    'frokostordning virksomhed',
    'firmafrokost',
    'kantineordning',
    'frokostordning Gentofte',
    'frokostordning Lyngby',
    'frokostordning Holte',
    'frokostordning Hørsholm',
    'frokostordning Nærum',
    'frokostordning Virum',
    'frokostordning Klampenborg',
    'frokostordning Jægersborg',
    'firmafrokost Allerød',
    'WiCare ApS',
  ],
  alternates: { canonical: '/frokostordning/' },
  openGraph: {
    title,
    description,
    url: '/frokostordning/',
    siteName: 'WiCare ApS',
    locale: 'da_DK',
    type: 'website',
    images: [{ url: '/og-chef.jpg', width: 1200, height: 630, alt: 'WiCare ApS' }],
  },
};

export default function Page() {
  const schemas = landingSchemas('frokostordning', 'Frokostordning til virksomheder', 'Frokostordning', description);
  return (
    <>
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <LandingPage page="frokostordning" />
    </>
  );
}

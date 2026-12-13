import FaqPage from '@/components/FaqPage';
import { translations } from '@/lib/i18n/translations';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://wicare.vip';

export const metadata = {
  title: 'Ofte stillede spørgsmål | WiCare ApS i København og omegn',
  description: 'Svar om privat kok og catering i København og omegn: kokken, firmaarrangementer, julefrokost, allergier, områder og booking.',
  keywords: ['privat kok spørgsmål', 'privat kok Hellerup', 'catering København og omegn', 'julefrokost catering', 'WiCare ApS'],
  alternates: { canonical: '/faq/' },
  openGraph: {
    title: 'Ofte stillede spørgsmål | WiCare ApS',
    description: 'Spørgsmål og svar om WiCares private kok og catering i København og omegn.',
    url: '/faq/',
    siteName: 'WiCare ApS',
    locale: 'da_DK',
    type: 'website',
  },
};

export default function Page() {
  const faq = translations.da.faq; // match the Danish text the page renders by default
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            '@id': `${siteUrl}/faq/#faq`,
            mainEntity: faq.items.map((it) => ({
              '@type': 'Question',
              name: it.q,
              acceptedAnswer: { '@type': 'Answer', text: it.a },
            })),
          }),
        }}
      />
      <FaqPage />
    </>
  );
}

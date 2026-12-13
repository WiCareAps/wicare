import type { Metadata } from 'next';
import DemoHome from './DemoHome';

// Redesign demo for owner approval — not linked, not in the sitemap, noindex.
export const metadata: Metadata = {
  title: 'Demo: ny forside med 3D | WiCare',
  description: 'Demo af en ny forside for WiCare – privat kok & catering i København og omegn.',
  robots: { index: false, follow: false },
  alternates: { canonical: '/demo/' },
};

export default function Page() {
  return <DemoHome />;
}

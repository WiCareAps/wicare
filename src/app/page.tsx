import HomePage from '@/components/home/HomePage';
import { hreflang } from '@/lib/i18n/routes';

// Homepage (Dec 2026): the candle-lit 3D story + editorial sections (src/components/home/). The previous homepage
// (Hero, SeasonalBanner, Services, ChefIntro, ExtraServices, AreasMap, Booking) is in git history and on the branch
// backup/live-2026-12-13. Title/description come from layout.tsx; this adds the Danish/English hreflang pair.
export const metadata = { alternates: { canonical: '/', languages: hreflang('/') } };

export default function Home() {
  return <HomePage />;
}

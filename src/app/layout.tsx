import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Fonts are self-hosted (variable woff2, Latin subset, SIL Open Font License) so builds never
// depend on reaching Google Fonts — a Google outage/rate-limit used to fail the deploy.
const playfair = localFont({
  src: [
    { path: "./fonts/playfair-display-latin-wght-normal.woff2", weight: "400 900", style: "normal" },
    { path: "./fonts/playfair-display-latin-wght-italic.woff2", weight: "400 900", style: "italic" },
  ],
  display: "swap",
  variable: "--font-serif",
});
const inter = localFont({
  src: [{ path: "./fonts/inter-latin-wght-normal.woff2", weight: "100 900", style: "normal" }],
  display: "swap",
  variable: "--font-sans",
});

export const viewport: Viewport = {
  themeColor: "#1B2B4A",
  width: "device-width",
  initialScale: 1,
};
import { LanguageProvider } from "@/lib/i18n/LanguageContext";
import ConsentBanner from "@/components/ConsentBanner";
import { areas } from '@/lib/areas';
import ContactTracking from '@/components/ContactTracking';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://wicare.vip";

export const metadata: Metadata = {
  title: "Privat kok & catering i København og omegn | WiCare",
  description: "Privat kok og catering i København og omegn – middage, fester, firmaevents og julefrokost. Kok med 13+ års erfaring, bl.a. fra Michelin-restauranter.",
  keywords: ["privat kok", "privat kok København", "privat kok Hellerup", "privat kok Gentofte", "privat kok Rudersdal", "privat kok Frederiksberg", "catering København og omegn", "catering Østerbro", "catering Hellerup", "firmacatering", "julefrokost catering", "kok til fest", "catering til fest", "kok ud af huset", "privat middag", "fine dining hjemme", "WiCare"],
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  openGraph: {
    type: "website", locale: "da_DK", alternateLocale: "en_DK", siteName: "WiCare ApS",
    title: "Privat kok & catering i København og omegn | WiCare",
    description: "Privat kok og catering til middage, fester, firmaarrangementer og julefrokost i København og omegn – fra Frederiksberg og Dragør til Hellerup, Holte og Hornbæk. Kok med 13+ års erfaring, bl.a. fra Michelin-restauranter og Folketinget.",
    url: siteUrl,
    images: [{ url: "/og-chef.jpg", width: 1200, height: 630, alt: "WiCare ApS" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privat kok & catering i København og omegn | WiCare",
    description: "Privat kok og catering til middage, fester, firmaarrangementer og julefrokost i København og omegn.",
    images: ["/og-chef.jpg"],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: "/favicon.svg",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="da" suppressHydrationWarning className={`${playfair.variable} ${inter.variable}`}>
      <head>
        {/* Preload LCP hero image (responsive — mobile fetches the smaller variant) */}
        <link
          rel="preload"
          as="image"
          href="/hero-chef.webp"
          // @ts-expect-error responsive preload attributes
          imagesrcset="/hero-chef-sm.webp 768w, /hero-chef.webp 1280w"
          imagesizes="100vw"
          fetchPriority="high"
        />
        {/* English twins live under /en/ — mark the document language before anything renders */}
        <script dangerouslySetInnerHTML={{ __html: "if(location.pathname==='/en'||location.pathname.indexOf('/en/')===0){document.documentElement.lang='en'}" }} />
        {/* Consent Mode v2 — deny non-essential storage until the visitor opts in (GDPR) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
var __c=null;try{__c=localStorage.getItem('wicare-consent');}catch(e){}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'granted',security_storage:'granted',wait_for_update:500});
if(__c==='granted'){gtag('consent','update',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'});}`,
          }}
        />
        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-TXV53GK8');`,
          }}
        />
        {/* End Google Tag Manager */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "@id": `${siteUrl}/#business`,
              name: "WiCare ApS",
              legalName: "WiCare ApS",
              // People search the brand as "wicare", "wi care" and "wi-care"
              alternateName: ["WiCare", "Wi Care", "Wi-Care", "WiCare privat kok & catering"],
              url: siteUrl,
              logo: `${siteUrl}/logo.png`,
              image: `${siteUrl}/og-chef.jpg`,
              priceRange: "$$$",
              slogan: "Discretion. Precision. Trust.",
              description: "Privat kok og catering i København og omegn – fra Indre By, Østerbro og Frederiksberg til Gentofte, Rudersdal og Nordsjælland: private middage, fester og selskaber, firmacatering og julefrokost ved vores kok Wiktoria R., som har 13+ års erfaring, bl.a. fra Michelin-restauranter og som souschef i Folketinget. Derudover rengøring til hjem og erhverv samt have & byggeri. Pris aftales altid med kunden.",
              knowsLanguage: ["da", "en"],
              address: { "@type": "PostalAddress", addressLocality: "Hellerup", addressRegion: "Capital Region of Denmark", addressCountry: "DK" },
              geo: { "@type": "GeoCoordinates", latitude: 55.7320, longitude: 12.5640 },
              areaServed: [
                ...areas.map((a) => ({ "@type": "City", name: a.name, postalCode: a.postal, addressCountry: "DK" })),
                ...Array.from(new Set(areas.map((a) => a.municipality))).map((m) => ({ "@type": "AdministrativeArea", name: `${m} Kommune` })),
              ],
              telephone: "+4552721102",
              email: "hello@wicare.vip",
              foundingDate: "2026",
              taxID: "46213270",
              vatID: "DK46213270",
              identifier: { "@type": "PropertyValue", propertyID: "CVR", value: "46213270" },
              // Add Google Business Profile / public Instagram URLs here once they exist.
              sameAs: [],
              employee: {
                "@type": "Person",
                name: "Wiktoria R.",
                jobTitle: "Privat kok",
                description: "Kok med 13+ års erfaring, bl.a. fra Michelin-restauranter og som souschef i Folketinget.",
                worksFor: { "@id": `${siteUrl}/#business` },
              },
              knowsAbout: ["Privat kok", "Kok ud af huset", "Mad ud af huset", "Catering", "Firmacatering", "Frokostordning", "Julefrokost", "Fine dining", "Konfirmation", "Bryllup", "Vinmenu"],
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Privat kok & catering",
                itemListElement: [
                  { name: "Privat kok til middagen derhjemme", url: `${siteUrl}/privat-kok/` },
                  { name: "Firmacatering", url: `${siteUrl}/firmacatering/` },
                  { name: "Fester & selskaber", url: `${siteUrl}/selskaber/` },
                  { name: "Konfirmation", url: `${siteUrl}/konfirmation/` },
                  { name: "Frokostordning", url: `${siteUrl}/frokostordning/` },
                  { name: "Julefrokost", url: `${siteUrl}/julefrokost/` },
                  { name: "Rengøring – hjem & erhverv", url: `${siteUrl}/services/the-home/` },
                  { name: "Erhvervsrengøring", url: `${siteUrl}/erhvervsrengoering/` },
                  { name: "Have & byggeri", url: `${siteUrl}/services/the-estate/` },
                ].map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name, url: s.url, areaServed: "København og omegn / Nordsjælland" } })),
              },
            }),
          }}
        />
      </head>
      <body suppressHydrationWarning>
        <ContactTracking />
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-TXV53GK8"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <LanguageProvider>
          {children}
          <ConsentBanner />
        </LanguageProvider>
      </body>
    </html>
  );
}

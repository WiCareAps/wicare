// Extra content for the flagship private-chef page (/privat-kok/ + /en/private-chef/), Dec 2026.
// Rendered by ServiceDetail (slug 'the-table'); the FAQ is also emitted as FAQPage JSON-LD by both routes.
// Claims policy: no prices/packages, no response times, chef = "vores kok, Wiktoria R." (13+ years incl.
// Michelin-starred restaurants and sous-chef at Folketinget) — never "Michelin-kok".

type Copy = {
  h1: string;
  introHeading: string;
  intro: string[];
  stepsHeading: string;
  steps: { t: string; d: string }[];
  faqHeading: string;
  faq: { q: string; a: string }[];
  guide: { label: string; href: string };
};

export const privatKok: { da: Copy; en: Copy } = {
  da: {
    h1: 'Privat kok til middagen derhjemme i København og omegn',
    introHeading: 'Restaurantmiddag i dit eget hjem',
    intro: [
      'En privat kok kommer hjem til dig og laver hele middagen i dit eget køkken – så du kan være vært uden at stå ved komfuret. Det passer til alt fra en middag for to til et middagsselskab med familie, venner eller forretningsforbindelser.',
      'Hos WiCare er det vores kok, Wiktoria R., der står for maden. Hun har 13+ års erfaring fra professionelle køkkener, bl.a. fra Michelin-restauranter og som souschef i Folketinget. Vi kommer i hele København og omegn – fra Indre By, Østerbro og Frederiksberg til Gentofte, Rudersdal og Nordsjælland – og menu og pris aftales altid med dig, før vi går i gang.',
    ],
    stepsHeading: 'Sådan foregår det',
    steps: [
      { t: 'Ring eller skriv', d: 'Fortæl os dato, antal gæster, anledning og eventuelle allergier – på telefon eller WhatsApp.' },
      { t: 'Vi sammensætter menuen', d: 'Menuen bygges op omkring jeres ønsker og sæsonens råvarer. Pris og omfang aftales på forhånd – ingen faste pakker.' },
      { t: 'Kokken laver maden hos jer', d: 'Vores kok laver maden i jeres køkken og står for opdækning, servering og vinmenu efter aftale.' },
      { t: 'Vi rydder op', d: 'Når middagen er slut, rydder vi op i køkkenet – I kan blive siddende ved bordet.' },
    ],
    faqHeading: 'Spørgsmål om privat kok',
    faq: [
      { q: 'Hvad er inkluderet, når man lejer en privat kok?', a: 'Vi sammensætter menuen med jer, køber råvarer ind, laver maden i jeres køkken og står for opdækning, servering og oprydning efter aftale. Vinmenu kan tilføjes.' },
      { q: 'Hvad koster en privat kok?', a: 'Prisen afhænger af antal gæster, antal retter, råvarer og om I ønsker vin og servering. Vi har ingen faste pakker – I får altid prisen aftalt, før vi går i gang.' },
      { q: 'Hvor mange gæster kan I lave mad til?', a: 'Fra en middag for to til større selskaber. Vi tilpasser menu og bemanding til antallet af gæster og anledningen.' },
      { q: 'Kan I tage hensyn til allergier og kostbehov?', a: 'Ja. Menuen tilpasses allergier, vegetarer og andre kostbehov – fortæl os om det, når vi aftaler menuen.' },
      { q: 'Hvad skal vi have i køkkenet?', a: 'Som regel er et almindeligt hjemmekøkken nok. Vi gennemgår køkkenet og eventuelt behov for ekstra udstyr med jer, når vi aftaler menuen.' },
      { q: 'Hvilke områder kommer I i?', a: 'Hele København og omegn: København (bl.a. Østerbro, Nordhavn, Indre By og Christianshavn), Frederiksberg, Dragør, Gentofte, Lyngby-Taarbæk, Rudersdal, Hørsholm, Allerød, Furesø samt Fredensborg og Helsingør – fra Hellerup og Holte til Humlebæk, Espergærde og Hornbæk.' },
    ],
    guide: { label: 'Læs guiden: Hvad koster en privat kok?', href: '/blog/hvad-koster-en-privat-kok/' },
  },
  en: {
    h1: 'Private chef for dinner at home in Greater Copenhagen',
    introHeading: 'A restaurant dinner in your own home',
    intro: [
      'A private chef comes to your home and cooks the whole dinner in your own kitchen – so you can host without standing at the stove. It suits anything from a dinner for two to a dinner party with family, friends or business contacts.',
      'At WiCare the cooking is done by our chef, Wiktoria R. She has 13+ years of experience in professional kitchens, including Michelin-starred restaurants and as sous-chef at the Danish Parliament. We cover all of Greater Copenhagen – from Indre By, Østerbro and Frederiksberg to Gentofte, Rudersdal and North Zealand – and the menu and price are always agreed with you before we start.',
    ],
    stepsHeading: 'How it works',
    steps: [
      { t: 'Call or message us', d: 'Tell us the date, number of guests, the occasion and any allergies – by phone or WhatsApp.' },
      { t: 'We plan the menu', d: 'The menu is built around your wishes and seasonal produce. Price and scope are agreed in advance – no fixed packages.' },
      { t: 'The chef cooks at your place', d: 'Our chef cooks in your kitchen and takes care of table setting, service and wine pairing by arrangement.' },
      { t: 'We clean up', d: 'When dinner is over, we clean up the kitchen – you can stay at the table.' },
    ],
    faqHeading: 'Questions about hiring a private chef',
    faq: [
      { q: 'What is included when you hire a private chef?', a: 'We plan the menu with you, buy the ingredients, cook in your kitchen and take care of table setting, service and cleanup by arrangement. Wine pairing can be added.' },
      { q: 'What does a private chef cost?', a: 'The price depends on the number of guests and courses, the ingredients and whether you would like wine and service. We have no fixed packages – the price is always agreed before we start.' },
      { q: 'How many guests can you cook for?', a: 'From a dinner for two to larger parties. We adapt the menu and staffing to the number of guests and the occasion.' },
      { q: 'Can you cater for allergies and dietary needs?', a: 'Yes. The menu is adapted to allergies, vegetarians and other dietary needs – just tell us when we plan the menu.' },
      { q: 'What do we need in the kitchen?', a: 'An ordinary home kitchen is usually enough. We go through the kitchen and any need for extra equipment with you when we plan the menu.' },
      { q: 'Which areas do you cover?', a: 'All of Greater Copenhagen: Copenhagen (incl. Østerbro, Nordhavn, Indre By and Christianshavn), Frederiksberg, Dragør, Gentofte, Lyngby-Taarbæk, Rudersdal, Hørsholm, Allerød, Furesø, and Fredensborg and Helsingør – from Hellerup and Holte to Humlebæk, Espergærde and Hornbæk.' },
    ],
    guide: { label: 'Read the guide: What does a private chef cost? (Danish)', href: '/blog/hvad-koster-en-privat-kok/' },
  },
};

export function privatKokFaqSchema(locale: 'da' | 'en') {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: locale,
    mainEntity: privatKok[locale].faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

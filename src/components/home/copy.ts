// Copy for the 3D homepage (/ and /en/), Danish + English. Only facts that the site already states (CLAUDE.md
// "Claims policy"): chef Wiktoria R., 13+ years incl. Michelin-starred restaurants and sous-chef at Folketinget;
// menu, scope and price agreed with the client, no fixed packages; quality Danish suppliers and seasonal produce;
// table setting, service and wine pairing by arrangement; we clean up afterwards; background-checked team;
// evenings and weekends by arrangement; the gallery/chef photos are from WiCare's own events (owner-confirmed
// 13 Dec 2026). No prices, no response-time promises, no opening hours, no reviews.
// Danish addresses the guests as "jer" (the household / the company). *word* = italic accent.
// The additional services (cleaning, garden) and the areas map reuse src/lib/i18n/translations.ts + areas.ts.

export type Locale = 'da' | 'en';

const da = {
  hero: {
    eyebrow: 'København og omegn',
    vip: 'VIP',
    h1a: 'Privat kok',
    h1b: '& catering',
    services: ['Private middage', 'Firmacatering', 'Fester & selskaber'],
    sub: 'Fine dining hjemme hos jer eller i jeres virksomhed – ved vores kok med 13+ års erfaring, bl.a. fra Michelin-restauranter og Folketinget.',
    call: 'Ring +45 52 72 11 02',
    wa: 'Skriv på WhatsApp',
    motto: 'Diskretion. Præcision. Tillid.',
    cue: 'Rul ned og se aftenen tage form',
    storyLabel: 'Sådan foregår en aften med privat kok',
    railLabel: 'Aftenens fire trin',
  },
  chapters: [
    {
      n: '01',
      label: 'Menuen',
      h: 'Menuen bliver til *sammen med jer*',
      p: 'Vi tager udgangspunkt i anledningen, jeres smag og eventuelle allergier – og i sæsonens råvarer. Ud fra det sammensætter vores kok menuen til jeres aften. Ingen faste pakker.',
      note: 'Pris og omfang aftales, før vi går i gang.',
      side: 'left',
    },
    {
      n: '02',
      label: 'Forberedelsen',
      h: 'Råvarer, opdækning og *præcision*',
      p: 'Vi køber ind hos danske kvalitetsleverandører og står for opdækningen efter aftale. Hver detalje får sin plads – med den præcision, vores kok har med sig fra Michelin-restauranter og Folketingets køkken.',
      note: 'Køkkenet og eventuelt ekstra udstyr gennemgår vi med jer på forhånd.',
      side: 'right',
    },
    {
      n: '03',
      label: 'Aftenen',
      h: 'Maden laves *i jeres køkken*',
      p: 'Kokken kommer hjem til jer, laver maden i jeres køkken og serverer efter aftale – med vinmenu, hvis I ønsker det. I er værter. Vi står i køkkenet.',
      note: 'Fra en middag for to til større selskaber.',
      side: 'left',
    },
    {
      n: '04',
      label: 'Bagefter',
      h: 'I bliver siddende. *Vi rydder op.*',
      p: 'Når middagen er slut, rydder vi op i køkkenet, mens I bliver ved bordet. Tilbage er kun minderne om en god aften.',
      note: 'Når det passer jer – også i weekender, efter aftale.',
      side: 'right',
    },
  ],
  finale: {
    label: 'Jeres aften',
    h: 'Klar til *aftenen*?',
    p: 'Ring og fortæl os om anledningen – eller send dato og antal gæster på WhatsApp.',
    chips: ['13+ års erfaring', 'Souschef i Folketinget', 'Erfaring fra Michelin-restauranter'],
    areas: 'København · Frederiksberg · Gentofte · Lyngby-Taarbæk · Rudersdal · Hørsholm · Nordkysten',
    allAreas: 'Se alle områder',
  },
  proof: {
    h: 'Det kan I regne med',
    items: [
      { t: 'Prisen aftales først', d: 'Ingen faste pakker – menu, omfang og pris aftaler vi med jer.' },
      { t: 'Danske kvalitetsråvarer', d: 'Vi handler hos danske leverandører og følger sæsonen.' },
      { t: 'Vin til maden', d: 'Vinmenu og servering efter aftale.' },
      { t: 'Baggrundstjekket team', d: 'Diskretion i jeres hjem er en selvfølge.' },
    ],
  },
  dining: {
    eyebrow: 'Vores køkken',
    h: 'Privat kok & *catering*',
    lede: 'Vores kok, Wiktoria R., laver maden hjemme hos jer eller i jeres virksomhed. Menu, omfang og pris aftales altid med jer.',
    more: 'Læs mere',
    cards: [
      { kicker: 'Hjemme hos jer', title: 'Private middage', sr: 'om private middage', text: 'Fra den intime middag for to til middagen med vennerne – en privat kok i jeres eget hjem, med vin og servering efter aftale.' },
      { kicker: 'I virksomheden', title: 'Firmacatering', sr: 'om firmacatering', text: 'Møder, frokoster, receptioner og kundearrangementer – anrettet og serveret hos jer.' },
      { kicker: 'Til de store dage', title: 'Fester & selskaber', sr: 'om fester og selskaber', text: 'Fødselsdag, konfirmation, bryllup eller havefest – og julefrokosten i december. Vi laver maden, I fejrer dagen.' },
    ],
    alts: [
      'Langt festbord dækket med levende lys, blomster og vin ved et privat arrangement',
      'Kokke anretter mad på lange træborde på en terrasse',
      'Nærbillede af rejer anrettet med citron, dild og purløg',
    ],
    foot: 'I tvivl om, hvad der passer til jeres anledning? Ring, så finder vi ud af det sammen.',
  },
  chef: {
    eyebrow: 'Mød kokken',
    name: 'Wiktoria R.',
    role: 'Privat kok hos WiCare',
    text: 'Wiktoria har mere end 13 års erfaring fra professionelle køkkener – bl.a. som souschef i Folketinget og i Michelin-restauranter. Hos WiCare tager hun fine dining med hjem til jer og sammensætter hver menu ud fra jeres smag, anledningen og eventuelle kostbehov.',
    stats: [
      { big: '13+ år', small: 'i professionelle køkkener' },
      { big: 'Souschef', small: 'i Folketinget' },
      { big: 'Michelin', small: 'erfaring fra stjernekøkkener' },
    ],
    link: 'Sådan foregår en aften med privat kok',
    caption: 'Fra et af vores arrangementer',
    alt: 'Kokke i forklæder gør maden klar på en terrasse ved et af WiCares arrangementer',
  },
  moments: {
    eyebrow: 'Galleri',
    h: 'Fra vores *arrangementer*',
    aside: 'Billeder fra WiCares egne arrangementer.',
    pause: 'Pause',
    play: 'Afspil',
    sr: ' billedstriben',
    items: [
      { cap: 'Bordet er dækket', alt: 'Langt festbord med levende lys, blomster og vinglas' },
      { cap: 'Anretning på terrassen', alt: 'Kokke anretter mad på lange træborde udendørs' },
      { cap: 'Rejer, citron og dild', alt: 'Rejer med citronbåde, dild og purløg' },
      { cap: 'Køkkenholdet i aktion', alt: 'Kokke i forklæder forbereder maden ved et af WiCares arrangementer' },
    ],
  },
  final: {
    word: 'aftenen',
    eyebrow: 'Book en privat kok',
    h: 'Planlægger I en middag eller *et arrangement*?',
    sub: 'Ring til os, så sammensætter vi menuen til jeres anledning.',
    wa: 'Send en forespørgsel på WhatsApp',
    waHint: 'Åbner WhatsApp med en kort besked – skriv bare dato, antal gæster og by.',
    or: 'Eller skriv til os',
    evenings: 'Vi laver mad efter aftale – også aftener og weekender.',
    stepsTitle: 'Sådan foregår det',
    steps: [
      { t: 'Ring til os', d: 'Fortæl om anledningen, datoen og antallet af gæster.' },
      { t: 'Vi sammensætter menuen', d: 'Menu, omfang og pris aftales med jer. Ingen faste pakker.' },
      { t: 'Vi klarer resten', d: 'Vi laver maden hos jer, serverer efter aftale og rydder op bagefter.' },
    ],
  },
  bar: { call: 'Ring', wa: 'WhatsApp' },
};

const en: typeof da = {
  hero: {
    eyebrow: 'Greater Copenhagen',
    vip: 'VIP',
    h1a: 'Private Chef',
    h1b: '& Catering',
    services: ['Private dinners', 'Corporate catering', 'Parties & celebrations'],
    sub: 'Fine dining in your home or at your business, by our chef with 13+ years of experience including Michelin-starred restaurants and the Danish Parliament.',
    call: 'Call +45 52 72 11 02',
    wa: 'Message us on WhatsApp',
    motto: 'Discretion. Precision. Trust.',
    cue: 'Scroll down and watch the evening take shape',
    storyLabel: 'How an evening with a private chef works',
    railLabel: 'The four steps of the evening',
  },
  chapters: [
    {
      n: '01',
      label: 'The menu',
      h: 'The menu is created *together with you*',
      p: 'We start with the occasion, your taste and any allergies – and with what is in season. From there, our chef puts together the menu for your evening. No fixed packages.',
      note: 'Price and scope are agreed before we start.',
      side: 'left',
    },
    {
      n: '02',
      label: 'The preparation',
      h: 'Ingredients, table setting and *precision*',
      p: 'We buy from quality Danish suppliers and take care of the table setting by arrangement. Every detail has its place – with the precision our chef brings from Michelin-starred restaurants and the Danish Parliament’s kitchen.',
      note: 'We go through your kitchen and any extra equipment with you in advance.',
      side: 'right',
    },
    {
      n: '03',
      label: 'The evening',
      h: 'Dinner is cooked *in your kitchen*',
      p: 'Our chef comes to your home, cooks in your kitchen and serves by arrangement – with wine pairing if you would like it. You are the hosts. We take care of the kitchen.',
      note: 'From a dinner for two to larger parties.',
      side: 'left',
    },
    {
      n: '04',
      label: 'Afterwards',
      h: 'You stay seated. *We clean up.*',
      p: 'When dinner is over, we clean up the kitchen while you stay at the table. All that’s left is the memory of a good evening.',
      note: 'Whenever suits you – weekends included, by arrangement.',
      side: 'right',
    },
  ],
  finale: {
    label: 'Your evening',
    h: 'Ready for *the evening*?',
    p: 'Call and tell us about the occasion – or send us the date and number of guests on WhatsApp.',
    chips: ['13+ years of experience', 'Sous-chef at the Danish Parliament', 'Michelin-starred restaurant experience'],
    areas: 'Copenhagen · Frederiksberg · Gentofte · Lyngby-Taarbæk · Rudersdal · Hørsholm · North Zealand coast',
    allAreas: 'See all areas',
  },
  proof: {
    h: 'What you can count on',
    items: [
      { t: 'Price agreed first', d: 'No fixed packages – menu, scope and price are agreed with you.' },
      { t: 'Quality Danish produce', d: 'We buy from Danish suppliers and follow the seasons.' },
      { t: 'Wine with the meal', d: 'Wine pairing and service by arrangement.' },
      { t: 'Background-checked team', d: 'Discretion in your home goes without saying.' },
    ],
  },
  dining: {
    eyebrow: 'Our kitchen',
    h: 'Private chef & *catering*',
    lede: 'Our chef, Wiktoria R., cooks in your home or at your business. Menu, scope and price are always agreed with you.',
    more: 'Learn more',
    cards: [
      { kicker: 'At home', title: 'Private dinners', sr: 'about private dinners', text: 'From an intimate dinner for two to dinner with friends – a private chef in your own home, with wine and service by arrangement.' },
      { kicker: 'At your business', title: 'Corporate catering', sr: 'about corporate catering', text: 'Meetings, lunches, receptions and client events – prepared and served at your place.' },
      { kicker: 'For the big days', title: 'Parties & celebrations', sr: 'about parties and celebrations', text: 'Birthdays, confirmations, weddings or garden parties – and the Christmas lunch in December. We cook, you celebrate.' },
    ],
    alts: [
      'Long banquet table set with candles, flowers and wine at a private event',
      'Chefs plating food on long wooden tables on a terrace',
      'Close-up of prawns served with lemon, dill and chives',
    ],
    foot: 'Not sure what suits your occasion? Call us and we will work it out together.',
  },
  chef: {
    eyebrow: 'Meet the chef',
    name: 'Wiktoria R.',
    role: 'Private chef at WiCare',
    text: 'Wiktoria has more than 13 years of experience in professional kitchens – including as sous-chef at the Danish Parliament and in Michelin-starred restaurants. At WiCare she brings fine dining to your home, designing every menu around your taste, the occasion and any dietary needs.',
    stats: [
      { big: '13+ years', small: 'in professional kitchens' },
      { big: 'Sous-chef', small: 'at the Danish Parliament' },
      { big: 'Michelin', small: 'starred-kitchen experience' },
    ],
    link: 'How an evening with a private chef works',
    caption: 'From one of our events',
    alt: 'Chefs in aprons preparing food on a terrace at one of WiCare’s events',
  },
  moments: {
    eyebrow: 'Gallery',
    h: 'From our *events*',
    aside: 'Photos from WiCare’s own events.',
    pause: 'Pause',
    play: 'Play',
    sr: ' the photo strip',
    items: [
      { cap: 'The table is set', alt: 'Long banquet table with candles, flowers and wine glasses' },
      { cap: 'Plating on the terrace', alt: 'Chefs plating food on long wooden tables outdoors' },
      { cap: 'Prawns, lemon and dill', alt: 'Prawns with lemon wedges, dill and chives' },
      { cap: 'The kitchen team at work', alt: 'Chefs in aprons preparing food at one of WiCare’s events' },
    ],
  },
  final: {
    word: 'evening',
    eyebrow: 'Book a private chef',
    h: 'Planning a dinner or *an event*?',
    sub: 'Call us and we will put together a menu for your occasion.',
    wa: 'Send an enquiry on WhatsApp',
    waHint: 'Opens WhatsApp with a short message – just add the date, number of guests and town.',
    or: 'Or write to us',
    evenings: 'We cook by arrangement – evenings and weekends too.',
    stepsTitle: 'How it works',
    steps: [
      { t: 'Call us', d: 'Tell us about the occasion, the date and the number of guests.' },
      { t: 'We design the menu', d: 'Menu, scope and price are agreed with you. No fixed packages.' },
      { t: 'We take care of the rest', d: 'We cook at your place, serve by arrangement and clean up afterwards.' },
    ],
  },
  bar: { call: 'Call', wa: 'WhatsApp' },
};

export const homeCopy = { da, en };
export const pickCopy = (locale: string) => homeCopy[locale === 'da' ? 'da' : 'en'];

// Copy for the catering landing pages: /julefrokost/, /firmacatering/ (Sept 2026), /selskaber/ and /konfirmation/ (Nov 2026),
// /frokostordning/ (Dec 2026).
// Claims policy (see CLAUDE.md): chef Wiktoria R., 13+ years incl. Michelin-starred restaurants and the
// Danish Parliament; wine pairing, setup/service/cleanup and event planning are confirmed; NO fixed prices,
// NO capacity or lead-time promises — everything is agreed with the customer.

export interface LandingCopy {
  badge: string;
  h1: string;
  intro: string;
  ctaSecondary: string;
  cardsHeading: string;
  cards: { title: string; desc: string }[];
  howHeading: string;
  how: { title: string; desc: string }[];
  menu?: { heading: string; note: string; courses: { title: string; items: string[] }[] };
  moreHeading: string;
  more: { href: string; title: string; desc: string }[];
  areasHeading: string;
  faqHeading: string;
  faq: { q: string; a: string }[];
  ctaTitle: string;
  ctaDesc: string;
}

export type LandingKey = 'julefrokost' | 'firmacatering' | 'selskaber' | 'konfirmation' | 'frokostordning';

export const landings: Record<LandingKey, { da: LandingCopy; en: LandingCopy }> = {
  julefrokost: {
    da: {
      badge: 'Julefrokost 2026',
      h1: 'Julefrokost med privat kok',
      intro:
        'Firmajulefrokost eller julefrokost derhjemme i København og omegn. Vores kok laver maden hos jer, så I kan bruge dagen på hinanden. Menu, omfang og pris aftaler vi med jer.',
      ctaSecondary: 'December er travl – ring gerne i god tid',
      cardsHeading: 'Til virksomheder og private',
      cards: [
        { title: 'Firmajulefrokost', desc: 'På kontoret, i kantinen eller i et lejet lokale – fra frokost for teamet til aftenfest for hele virksomheden.' },
        { title: 'Julefrokost derhjemme', desc: 'Til familien eller vennerne i jeres eget hjem. I er værter, vi klarer køkkenet.' },
        { title: 'Vin og servering', desc: 'Vinmenu, servering og oprydning efter aftale, så alt spiller fra første sild til risalamanden.' },
      ],
      howHeading: 'Sådan foregår det',
      how: [
        { title: 'Ring til os', desc: 'Fortæl om datoen, antallet af gæster og jeres ønsker.' },
        { title: 'Vi sammensætter menuen', desc: 'Klassisk dansk eller med et moderne twist – tilpasset allergier og kostbehov.' },
        { title: 'Vi laver maden hos jer', desc: 'Vi står for anretning og servering efter aftale og rydder op bagefter.' },
      ],
      moreHeading: 'Mere fra vores køkken',
      more: [
        { href: '/firmacatering/', title: 'Firmacatering', desc: 'Møder, frokoster og arrangementer hele året.' },
        { href: '/selskaber/', title: 'Fester & selskaber', desc: 'Fødselsdage, konfirmationer, bryllupper og havefester.' },
        { href: '/privat-kok/', title: 'Privat middag', desc: 'En privat kok til middagen derhjemme.' },
      ],
      areasHeading: 'Julefrokost i dit område',
      faqHeading: 'Spørgsmål om julefrokost',
      faq: [
        { q: 'Hvornår skal vi booke julefrokosten?', a: 'Jo før, jo bedre. November og december er travle måneder, så ring gerne allerede nu, hvis I har en dato i tankerne.' },
        { q: 'Hvor mange gæster kan I lave mad til?', a: 'Vi tilpasser os jeres selskab – fra en mindre julefrokost derhjemme til firmaets fest. Fortæl os antallet af gæster, så finder vi en løsning.' },
        { q: 'Kan I tage hensyn til allergier og vegetarer?', a: 'Ja. Menuen tilpasses allergier, kostbehov og vegetarer.' },
        { q: 'Hvad koster en julefrokost?', a: 'Prisen afhænger af menu, antal gæster, og om I ønsker servering og vin. Vi aftaler altid prisen med jer, før vi går i gang.' },
        { q: 'Rydder I op bagefter?', a: 'Ja. Vi rydder op i køkkenet efter maden, så I kan nyde festen.' },
      ],
      ctaTitle: 'Book jeres julefrokost',
      ctaDesc: 'Ring til os, så finder vi en dato og en menu, der passer jer.',
    },
    en: {
      badge: 'Christmas 2026',
      h1: 'Danish Christmas lunch with a private chef',
      intro:
        'A company julefrokost or a Christmas lunch at home in Greater Copenhagen. Our chef cooks at your place, so you can spend the day with your guests. Menu, scope and price are agreed with you.',
      ctaSecondary: 'December gets busy – call early',
      cardsHeading: 'For companies and private hosts',
      cards: [
        { title: 'Company Christmas lunch', desc: 'At the office, in the canteen or at a rented venue – from a team lunch to an evening party for the whole company.' },
        { title: 'Christmas lunch at home', desc: 'For family or friends in your own home. You host, we run the kitchen.' },
        { title: 'Wine and service', desc: 'Wine pairing, service and cleanup by arrangement, from the first herring to the risalamande.' },
      ],
      howHeading: 'How it works',
      how: [
        { title: 'Call us', desc: 'Tell us the date, the number of guests and what you would like.' },
        { title: 'We design the menu', desc: 'Classic Danish or with a modern twist – adapted to allergies and dietary needs.' },
        { title: 'We cook at your place', desc: 'We plate and serve by arrangement, and clean up afterwards.' },
      ],
      moreHeading: 'More from our kitchen',
      more: [
        { href: '/firmacatering/', title: 'Corporate catering', desc: 'Meetings, lunches and events all year round.' },
        { href: '/selskaber/', title: 'Parties & celebrations', desc: 'Birthdays, confirmations, weddings and garden parties.' },
        { href: '/privat-kok/', title: 'Private dinner', desc: 'A private chef for dinner at home.' },
      ],
      areasHeading: 'Christmas lunch in your area',
      faqHeading: 'Christmas lunch questions',
      faq: [
        { q: 'When should we book?', a: 'The sooner the better. November and December are busy, so call now if you have a date in mind.' },
        { q: 'How many guests can you cook for?', a: 'We adapt to your party – from a small Christmas lunch at home to the company party. Tell us the number of guests and we will find a solution.' },
        { q: 'Can you cater for allergies and vegetarians?', a: 'Yes. The menu is adapted to allergies, dietary needs and vegetarians.' },
        { q: 'What does a Christmas lunch cost?', a: 'It depends on the menu, the number of guests and whether you would like service and wine. We always agree the price with you before we start.' },
        { q: 'Do you clean up afterwards?', a: 'Yes. We clean up the kitchen after the meal so you can enjoy the party.' },
      ],
      ctaTitle: 'Book your Christmas lunch',
      ctaDesc: 'Call us and we will find a date and a menu that suit you.',
    },
  },
  firmacatering: {
    da: {
      badge: 'Erhverv',
      h1: 'Firmacatering i København og omegn',
      intro:
        'Frokost til mødet, catering til receptionen eller middagen for jeres vigtigste kunder – lavet af vores kok, Wiktoria R., med 13+ års erfaring, bl.a. fra Michelin-restauranter og Folketinget.',
      ctaSecondary: 'Ring og fortæl om jeres arrangement',
      cardsHeading: 'Til enhver anledning',
      cards: [
        { title: 'Møder og frokoster', desc: 'Frokost til bestyrelsesmødet, workshoppen eller hele teamet – anrettet hos jer.' },
        { title: 'Receptioner og jubilæer', desc: 'Tapas, fingermad eller buffet til receptionen, jubilæet eller åbningen.' },
        { title: 'Kundearrangementer', desc: 'En privat middag for jeres kunder eller samarbejdspartnere, på kontoret eller et sted efter jeres valg.' },
        { title: 'Julefrokost og sæsonfester', desc: 'Firmajulefrokost, sommerfest og andre fester med privat kok.' },
      ],
      howHeading: 'Sådan arbejder vi',
      how: [
        { title: 'Én kontakt', desc: 'I taler direkte med os fra første opkald til sidste tallerken.' },
        { title: 'Menu efter jeres ønsker', desc: 'Tilpasset anledningen, antallet af gæster og alle kostbehov.' },
        { title: 'Vin, servering og oprydning', desc: 'Efter aftale – så I kan koncentrere jer om jeres gæster.' },
        { title: 'Pris aftalt med jer', desc: 'Ingen faste pakker. Omfang og pris aftales, før vi går i gang.' },
      ],
      moreHeading: 'Mere til jeres virksomhed',
      more: [
        { href: '/frokostordning/', title: 'Frokostordning', desc: 'Fast frokost til kontoret – ordningen aftales med jer.' },
        { href: '/julefrokost/', title: 'Julefrokost 2026', desc: 'Firmajulefrokost med privat kok – book i god tid.' },
        { href: '/erhvervsrengoering/', title: 'Erhvervsrengøring', desc: 'Hold kontoret skarpt med et fast team.' },
      ],
      areasHeading: 'Firmacatering i dit område',
      faqHeading: 'Spørgsmål om firmacatering',
      faq: [
        { q: 'Hvad koster firmacatering?', a: 'Det afhænger af menu, antal gæster, og om I ønsker servering og vin. Vi aftaler altid prisen med jer, før vi går i gang.' },
        { q: 'Hvor lang tid i forvejen skal vi bestille?', a: 'Jo før, jo bedre – især i december. Ring, så ser vi på jeres dato.' },
        { q: 'Kan I tage hensyn til allergier og kostbehov?', a: 'Ja. Menuen tilpasses allergier, vegetarer og andre kostbehov.' },
        { q: 'Står I også for servering og oprydning?', a: 'Ja, efter aftale. Vi kan stå for anretning, servering og oprydning.' },
        { q: 'Kan vi få en løbende aftale?', a: 'Tal med os om jeres behov, så finder vi en løsning, der passer jer.' },
      ],
      ctaTitle: 'Planlægger I et arrangement?',
      ctaDesc: 'Ring til os, så sammensætter vi en menu, der passer til jeres anledning.',
    },
    en: {
      badge: 'Business',
      h1: 'Corporate catering in Greater Copenhagen',
      intro:
        'Lunch for the meeting, catering for the reception or dinner for your most important clients – made by our chef, Wiktoria R., with 13+ years of experience including Michelin-starred restaurants and the Danish Parliament.',
      ctaSecondary: 'Call and tell us about your event',
      cardsHeading: 'For every occasion',
      cards: [
        { title: 'Meetings and lunches', desc: 'Lunch for the board meeting, the workshop or the whole team – served at your place.' },
        { title: 'Receptions and anniversaries', desc: 'Tapas, finger food or a buffet for the reception, anniversary or opening.' },
        { title: 'Client events', desc: 'A private dinner for your clients or partners, at the office or a venue of your choice.' },
        { title: 'Christmas and seasonal parties', desc: 'Company Christmas lunch, summer party and other celebrations with a private chef.' },
      ],
      howHeading: 'How we work',
      how: [
        { title: 'One contact', desc: 'You talk directly to us from the first call to the last plate.' },
        { title: 'Your menu', desc: 'Adapted to the occasion, the number of guests and every dietary need.' },
        { title: 'Wine, service and cleanup', desc: 'By arrangement – so you can focus on your guests.' },
        { title: 'Price agreed with you', desc: 'No fixed packages. Scope and price are agreed before we start.' },
      ],
      moreHeading: 'More for your business',
      more: [
        { href: '/frokostordning/', title: 'Office lunch scheme', desc: 'Regular lunch for the office – the arrangement is agreed with you.' },
        { href: '/julefrokost/', title: 'Christmas lunch 2026', desc: 'A company Christmas lunch with a private chef – book early.' },
        { href: '/erhvervsrengoering/', title: 'Commercial cleaning', desc: 'Keep the office immaculate with a dedicated team.' },
      ],
      areasHeading: 'Corporate catering in your area',
      faqHeading: 'Corporate catering questions',
      faq: [
        { q: 'What does corporate catering cost?', a: 'It depends on the menu, the number of guests and whether you would like service and wine. We always agree the price with you before we start.' },
        { q: 'How far in advance should we book?', a: 'The sooner the better – especially in December. Call us and we will look at your date.' },
        { q: 'Can you cater for allergies and dietary needs?', a: 'Yes. The menu is adapted to allergies, vegetarians and other dietary needs.' },
        { q: 'Do you also serve and clean up?', a: 'Yes, by arrangement. We can handle plating, service and cleanup.' },
        { q: 'Can we set up an ongoing arrangement?', a: 'Talk to us about your needs and we will find a solution that suits you.' },
      ],
      ctaTitle: 'Planning an event?',
      ctaDesc: 'Call us and we will put together a menu for your occasion.',
    },
  },
  // Owner-confirmed occasions (Nov 2026): birthdays & anniversaries, confirmations, weddings,
  // summer & garden parties (+ julefrokost, which keeps its own seasonal page).
  selskaber: {
    da: {
      badge: 'Fester & selskaber',
      h1: 'Privat kok til fester og selskaber',
      intro:
        'Fødselsdag, konfirmation, bryllup eller havefest i København og omegn. Vores kok, Wiktoria R., laver maden hjemme hos jer eller et sted efter jeres valg, så I kan være sammen med jeres gæster. Menu, omfang og pris aftaler vi med jer.',
      ctaSecondary: 'Ring og fortæl om jeres fest',
      cardsHeading: 'Til enhver anledning',
      cards: [
        { title: 'Fødselsdage og jubilæer', desc: 'Den runde fødselsdag, sølvbrylluppet eller jubilæet – en middag eller buffet, der passer til dagen.' },
        { title: 'Konfirmationer', desc: 'Konfirmationsfrokost eller -middag derhjemme, så familien kan fejre dagen uden at stå i køkkenet.' },
        { title: 'Bryllupper', desc: 'Maden til den store dag – planlagt sammen med jer, fra menuen til serveringen.' },
        { title: 'Sommer- og havefester', desc: 'Havefest, sommerfest eller grillaften med sæsonens bedste råvarer.' },
      ],
      howHeading: 'Sådan foregår det',
      how: [
        { title: 'Ring til os', desc: 'Fortæl om anledningen, datoen og antallet af gæster.' },
        { title: 'Vi sammensætter menuen', desc: 'Fra den elegante middag til buffet eller tapas – tilpasset allergier og kostbehov.' },
        { title: 'Vi laver maden hos jer', desc: 'Anretning, servering, vin og oprydning efter aftale, så I kan nyde festen.' },
      ],
      moreHeading: 'Mere fra vores køkken',
      more: [
        { href: '/privat-kok/', title: 'Privat middag', desc: 'En privat kok til middagen derhjemme.' },
        { href: '/firmacatering/', title: 'Firmacatering', desc: 'Møder, receptioner og kundearrangementer.' },
        { href: '/julefrokost/', title: 'Julefrokost 2026', desc: 'Julefrokost derhjemme eller i firmaet – book i god tid.' },
        { href: '/konfirmation/', title: 'Konfirmation 2027', desc: 'Konfirmationsfrokost eller -middag med privat kok.' },
      ],
      areasHeading: 'Fester & selskaber i dit område',
      faqHeading: 'Spørgsmål om fester og selskaber',
      faq: [
        { q: 'Hvor mange gæster kan I lave mad til?', a: 'Vi tilpasser os jeres selskab – fra en middag for få gæster til den store fest. Fortæl os antallet af gæster, så finder vi en løsning.' },
        { q: 'Kommer I hjem til os, eller kan I lave mad i et festlokale?', a: 'Begge dele. Vi laver maden hjemme hos jer eller et sted efter jeres valg.' },
        { q: 'Kan I tage hensyn til allergier og vegetarer?', a: 'Ja. Menuen tilpasses allergier, kostbehov og vegetarer.' },
        { q: 'Kan vi få vin til maden?', a: 'Ja. Vi kan sammensætte vin til menuen efter aftale.' },
        { q: 'Hvad koster det?', a: 'Prisen afhænger af menu, antal gæster, og om I ønsker servering og vin. Vi aftaler altid prisen med jer, før vi går i gang.' },
        { q: 'Hvornår skal vi booke?', a: 'Jo før, jo bedre – især til konfirmationer og bryllupper i foråret og sommeren. Ring, så ser vi på jeres dato.' },
      ],
      ctaTitle: 'Planlægger I en fest?',
      ctaDesc: 'Ring til os, så finder vi en dato og sammensætter en menu til jeres anledning.',
    },
    en: {
      badge: 'Parties & celebrations',
      h1: 'A private chef for parties and celebrations',
      intro:
        'A birthday, confirmation, wedding or garden party in Greater Copenhagen. Our chef, Wiktoria R., cooks at your home or a venue of your choice, so you can spend the day with your guests. Menu, scope and price are agreed with you.',
      ctaSecondary: 'Call and tell us about your party',
      cardsHeading: 'For every occasion',
      cards: [
        { title: 'Birthdays and anniversaries', desc: 'The milestone birthday, the silver wedding or the anniversary – a dinner or buffet made for the day.' },
        { title: 'Confirmations', desc: 'A confirmation lunch or dinner at home, so the family can celebrate without being stuck in the kitchen.' },
        { title: 'Weddings', desc: 'The food for the big day – planned with you, from the menu to the service.' },
        { title: 'Summer and garden parties', desc: 'A garden party, summer party or barbecue evening with the best seasonal produce.' },
      ],
      howHeading: 'How it works',
      how: [
        { title: 'Call us', desc: 'Tell us about the occasion, the date and the number of guests.' },
        { title: 'We design the menu', desc: 'From an elegant dinner to a buffet or tapas – adapted to allergies and dietary needs.' },
        { title: 'We cook at your place', desc: 'Plating, service, wine and cleanup by arrangement, so you can enjoy the party.' },
      ],
      moreHeading: 'More from our kitchen',
      more: [
        { href: '/privat-kok/', title: 'Private dinner', desc: 'A private chef for dinner at home.' },
        { href: '/firmacatering/', title: 'Corporate catering', desc: 'Meetings, receptions and client events.' },
        { href: '/julefrokost/', title: 'Christmas lunch 2026', desc: 'A Christmas lunch at home or at the company – book early.' },
        { href: '/konfirmation/', title: 'Confirmation 2027', desc: 'A confirmation lunch or dinner with a private chef.' },
      ],
      areasHeading: 'Parties & celebrations in your area',
      faqHeading: 'Questions about parties and celebrations',
      faq: [
        { q: 'How many guests can you cook for?', a: 'We adapt to your party – from a dinner for a few guests to the big celebration. Tell us the number of guests and we will find a solution.' },
        { q: 'Do you come to our home, or can you cook at a venue?', a: 'Both. We cook at your home or at a venue of your choice.' },
        { q: 'Can you cater for allergies and vegetarians?', a: 'Yes. The menu is adapted to allergies, dietary needs and vegetarians.' },
        { q: 'Can we have wine with the food?', a: 'Yes. We can pair wine with the menu by arrangement.' },
        { q: 'What does it cost?', a: 'It depends on the menu, the number of guests and whether you would like service and wine. We always agree the price with you before we start.' },
        { q: 'When should we book?', a: 'The sooner the better – especially for confirmations and weddings in spring and summer. Call us and we will look at your date.' },
      ],
      ctaTitle: 'Planning a party?',
      ctaDesc: 'Call us and we will find a date and put together a menu for your occasion.',
    },
  },
  // Konfirmation (Nov 2026): families book in Jan–Feb for the April–May season. Owner-confirmed occasion.
  konfirmation: {
    da: {
      badge: 'Konfirmation 2027',
      h1: 'Privat kok til konfirmationen',
      intro:
        'Konfirmation derhjemme eller i et lokale i København og omegn. Vores kok, Wiktoria R., laver frokosten eller middagen, så I kan være sammen med konfirmanden og gæsterne. Menu, omfang og pris aftaler vi med jer.',
      ctaSecondary: 'Konfirmationerne ligger i foråret – ring gerne i god tid',
      cardsHeading: 'Til konfirmationen',
      cards: [
        { title: 'Konfirmationsfrokost', desc: 'En festlig frokost efter kirken – som buffet eller serveret ved bordet.' },
        { title: 'Til hele familien', desc: 'En menu, der passer til både børn, unge og voksne – og til allergier og kostbehov.' },
        { title: 'Vin og servering', desc: 'Vin til maden, servering og oprydning efter aftale, så I kan være værter hele dagen.' },
        { title: 'Konfirmationsmiddag', desc: 'Middagen om aftenen derhjemme eller i et lokale efter jeres valg.' },
      ],
      howHeading: 'Sådan foregår det',
      how: [
        { title: 'Ring til os', desc: 'Fortæl om datoen, antallet af gæster og hvor festen skal holdes.' },
        { title: 'Vi sammensætter menuen', desc: 'Klassisk eller moderne, buffet eller serveret – tilpasset jeres gæster og kostbehov.' },
        { title: 'Vi laver maden hos jer', desc: 'Anretning, servering, vin og oprydning efter aftale, så I kan nyde dagen.' },
      ],
      moreHeading: 'Mere fra vores køkken',
      more: [
        { href: '/selskaber/', title: 'Fester & selskaber', desc: 'Fødselsdage, jubilæer, bryllupper og havefester.' },
        { href: '/privat-kok/', title: 'Privat middag', desc: 'En privat kok til middagen derhjemme.' },
      ],
      areasHeading: 'Konfirmation i dit område',
      faqHeading: 'Spørgsmål om konfirmation',
      faq: [
        { q: 'Hvornår skal vi booke kok til konfirmationen?', a: 'Jo før, jo bedre. Mange konfirmationer ligger de samme weekender i foråret, så ring gerne allerede nu, hvis I kender datoen.' },
        { q: 'Kan I lave maden hjemme hos os?', a: 'Ja. Vi laver maden hjemme hos jer eller i et lokale efter jeres valg.' },
        { q: 'Hvor mange gæster kan I lave mad til?', a: 'Vi tilpasser os jeres selskab – fra en mindre frokost for den nærmeste familie til den store fest. Fortæl os antallet af gæster, så finder vi en løsning.' },
        { q: 'Kan I tage hensyn til allergier, vegetarer og børn?', a: 'Ja. Menuen tilpasses allergier, vegetarer og andre kostbehov – og kan sammensættes, så den passer til både børn og voksne.' },
        { q: 'Hvad koster en kok til konfirmation?', a: 'Prisen afhænger af menu, antal gæster, og om I ønsker servering og vin. Vi har ingen faste pakker og aftaler altid prisen med jer, før vi går i gang.' },
      ],
      ctaTitle: 'Planlægger I konfirmation?',
      ctaDesc: 'Ring til os, så finder vi en løsning til jeres dag og sammensætter en menu til konfirmanden og gæsterne.',
    },
    en: {
      badge: 'Confirmation 2027',
      h1: 'A private chef for the confirmation',
      intro:
        'A confirmation celebration at home or at a venue in Greater Copenhagen. Our chef, Wiktoria R., cooks the lunch or dinner, so you can spend the day with the confirmand and your guests. Menu, scope and price are agreed with you.',
      ctaSecondary: 'Confirmations fall in spring – call early',
      cardsHeading: 'For the confirmation',
      cards: [
        { title: 'Confirmation lunch', desc: 'A festive lunch after church – as a buffet or served at the table.' },
        { title: 'For the whole family', desc: 'A menu that suits children, teenagers and adults – and allergies and dietary needs.' },
        { title: 'Wine and service', desc: 'Wine with the food, service and cleanup by arrangement, so you can host all day.' },
        { title: 'Confirmation dinner', desc: 'The evening dinner at home or at a venue of your choice.' },
      ],
      howHeading: 'How it works',
      how: [
        { title: 'Call us', desc: 'Tell us the date, the number of guests and where the party will be.' },
        { title: 'We design the menu', desc: 'Classic or modern, buffet or served – adapted to your guests and dietary needs.' },
        { title: 'We cook at your place', desc: 'Plating, service, wine and cleanup by arrangement, so you can enjoy the day.' },
      ],
      moreHeading: 'More from our kitchen',
      more: [
        { href: '/selskaber/', title: 'Parties & celebrations', desc: 'Birthdays, anniversaries, weddings and garden parties.' },
        { href: '/privat-kok/', title: 'Private dinner', desc: 'A private chef for dinner at home.' },
      ],
      areasHeading: 'Confirmations in your area',
      faqHeading: 'Questions about confirmations',
      faq: [
        { q: 'When should we book a chef for the confirmation?', a: 'The sooner the better. Many confirmations fall on the same spring weekends, so call now if you know the date.' },
        { q: 'Can you cook at our home?', a: 'Yes. We cook at your home or at a venue of your choice.' },
        { q: 'How many guests can you cook for?', a: 'We adapt to your party – from a small lunch for close family to the big celebration. Tell us the number of guests and we will find a solution.' },
        { q: 'Can you cater for allergies, vegetarians and children?', a: 'Yes. The menu is adapted to allergies, vegetarians and other dietary needs – and can be put together to suit both children and adults.' },
        { q: 'What does a chef for a confirmation cost?', a: 'It depends on the menu, the number of guests and whether you would like service and wine. We have no fixed packages and always agree the price with you before we start.' },
      ],
      ctaTitle: 'Planning a confirmation?',
      ctaDesc: 'Call us and we will find a solution for your day and put together a menu for the confirmand and your guests.',
    },
  },
  // Frokostordning (Dec 2026): office lunch scheme for companies, owner-confirmed. Terms (frequency, days,
  // number of people, format) are agreed per company. NO prices, NO delivery times, NO fixed days,
  // NO minimum orders, NO trial-lunch promise.
  frokostordning: {
    da: {
      badge: 'Frokostordning',
      h1: 'Frokostordning til virksomheder i København og omegn',
      intro:
        'Frokost til kontoret, lavet af vores køkkenhold under ledelse af vores kok, Wiktoria R., med 13+ års erfaring fra professionelle køkkener, bl.a. Michelin-restauranter og som souschef i Folketinget. Sæsonens danske råvarer og en menu, der varierer – på vilkår, vi aftaler med jeres virksomhed.',
      ctaSecondary: 'Ring og fortæl om jeres virksomhed',
      cardsHeading: 'Frokost til hverdagen på kontoret',
      cards: [
        { title: 'Sæsonens danske råvarer', desc: 'Frokost lavet på danske råvarer fra sæsonen – og en menu, der varierer.' },
        { title: 'Allergier og kostbehov', desc: 'Vi tager hensyn til allergier, vegetarer og andre kostbehov i jeres team.' },
        { title: 'En ordning efter jeres behov', desc: 'Hvor ofte, hvilke dage, hvor mange og i hvilken form – fx buffet eller serveret – aftaler vi med hver virksomhed.' },
        { title: 'Møder og arrangementer', desc: 'Kombinér firmafrokosten med catering til møder, receptioner og firmaarrangementer.' },
      ],
      howHeading: 'Sådan kommer I i gang',
      how: [
        { title: 'Ring eller skriv til os', desc: 'Fortæl om jeres virksomhed, hvor mange I er, og hvad I ønsker.' },
        { title: 'Vi aftaler ordningen', desc: 'Omfang, dage, form og vilkår aftaler vi med jer. Ingen faste pakker.' },
        { title: 'Frokosten serveres', desc: 'Vores køkkenhold laver frokosten med sæsonens råvarer, og den serveres som aftalt.' },
      ],
      moreHeading: 'Mere til jeres virksomhed',
      more: [
        { href: '/firmacatering/', title: 'Firmacatering', desc: 'Møder, receptioner og firmaarrangementer.' },
        { href: '/julefrokost/', title: 'Firmajulefrokost', desc: 'Julefrokost for hele virksomheden med privat kok.' },
        { href: '/privat-kok/', title: 'Privat middag', desc: 'En privat kok til middagen derhjemme.' },
      ],
      areasHeading: 'Frokostordning i dit område',
      faqHeading: 'Spørgsmål om frokostordning',
      faq: [
        { q: 'Hvor mange medarbejdere kan I lave frokost til?', a: 'Det aftaler vi med hver virksomhed. Fortæl os, hvor mange I er, så finder vi en løsning, der passer jer.' },
        { q: 'Hvilke dage og hvor ofte kan vi få frokost?', a: 'Dage og hyppighed aftaler vi med jer. Kontakt os, så taler vi om jeres ønsker.' },
        { q: 'Kan I tage hensyn til allergier og kostbehov?', a: 'Ja. Vi tager hensyn til allergier, vegetarer og andre kostbehov – fortæl os om dem, når vi aftaler ordningen.' },
        { q: 'Kan vi prøve jeres frokost først?', a: 'Kontakt os, så taler vi om jeres ønsker og aftaler, hvordan vi kommer i gang.' },
        { q: 'Hvad koster en frokostordning?', a: 'Prisen afhænger af antal personer, dage og menu. Vi har ingen faste pakker og aftaler altid prisen med jer på forhånd.' },
      ],
      ctaTitle: 'Skal jeres virksomhed have frokostordning?',
      ctaDesc:
        'Vi laver frokost til virksomheder i København og omegn – fra Østerbro, Nordhavn og Frederiksberg til Klampenborg, Lyngby, Holte, Hørsholm og Allerød. Ring eller skriv, så aftaler vi en ordning, der passer jer.',
    },
    en: {
      badge: 'Office lunch',
      h1: 'Office lunch scheme for companies in Greater Copenhagen',
      intro:
        'Lunch for the office, made by our kitchen team led by our chef, Wiktoria R., with 13+ years in professional kitchens, including Michelin-starred restaurants and as sous-chef at the Danish Parliament. Seasonal Danish produce and a menu that varies – on terms agreed with your company.',
      ctaSecondary: 'Call and tell us about your company',
      cardsHeading: 'Everyday lunch at the office',
      cards: [
        { title: 'Seasonal Danish produce', desc: 'Lunch made with seasonal Danish produce – and a menu that varies.' },
        { title: 'Allergies and dietary needs', desc: 'We take allergies, vegetarians and other dietary needs in your team into account.' },
        { title: 'A scheme that fits you', desc: 'How often, which days, how many people and in what format – e.g. buffet or served – is agreed with each company.' },
        { title: 'Meetings and events', desc: 'Combine the office lunch with catering for meetings, receptions and company events.' },
      ],
      howHeading: 'How to get started',
      how: [
        { title: 'Call or write to us', desc: 'Tell us about your company, how many you are and what you would like.' },
        { title: 'We agree the scheme', desc: 'Scope, days, format and terms are agreed with you. No fixed packages.' },
        { title: 'Lunch is served', desc: 'Our kitchen team cooks the lunch with seasonal produce, and it is served as agreed.' },
      ],
      moreHeading: 'More for your business',
      more: [
        { href: '/firmacatering/', title: 'Corporate catering', desc: 'Meetings, receptions and company events.' },
        { href: '/julefrokost/', title: 'Company Christmas lunch', desc: 'A Christmas lunch for the whole company with a private chef.' },
        { href: '/privat-kok/', title: 'Private dinner', desc: 'A private chef for dinner at home.' },
      ],
      areasHeading: 'Office lunch in your area',
      faqHeading: 'Office lunch questions',
      faq: [
        { q: 'How many employees can you cook lunch for?', a: 'We agree that with each company. Tell us how many you are and we will find a solution that suits you.' },
        { q: 'Which days and how often can we have lunch?', a: 'Days and frequency are agreed with you. Contact us and we will talk about what you would like.' },
        { q: 'Can you cater for allergies and dietary needs?', a: 'Yes. We take allergies, vegetarians and other dietary needs into account – tell us about them when we agree the scheme.' },
        { q: 'Can we try your lunch first?', a: 'Contact us, we will talk about what you would like and agree how to get started.' },
        { q: 'What does an office lunch scheme cost?', a: 'The price depends on the number of people, the days and the menu. We have no fixed packages and always agree the price with you in advance.' },
      ],
      ctaTitle: 'Does your company need an office lunch scheme?',
      ctaDesc:
        'We make lunch for companies across Greater Copenhagen – from Østerbro, Nordhavn and Frederiksberg to Klampenborg, Lyngby, Holte, Hørsholm and Allerød. Call or write and we will agree a scheme that suits you.',
    },
  },
};

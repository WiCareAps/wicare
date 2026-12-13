// Town pages added Dec 2026 (owner: "add all rich areas in all Copenhagen and the rich suburbs around Copenhagen").
// Merged into the lists in src/lib/areas.ts. Same shapes as the original 22 towns.
// Region: Copenhagen city (Østerbro, Nordhavn, Indre By, Christianshavn), Frederiksberg and Dragør.
// Landmarks were web-verified (Dec 2026). No prices, response times, opening hours or invented references.
import type { Area, DepthCopy } from '../areas';

export const towns: Area[] = [
  {
    slug: 'oesterbro',
    name: 'Østerbro',
    postal: '2100',
    municipality: 'København',
    geo: [55.705, 12.577],
    nearby: ['nordhavn', 'indre-by', 'hellerup'],
    da: {
      intro: 'På Østerbro tilbyder WiCare hjemmerengøring, privat kok samt have- og byggeopgaver – til herskabslejlighederne langs Østerbrogade og villaerne i Rosenvænget.',
      body: 'Mange østerbroere bor i store etagelejligheder med stuk, trægulve og plads til gæster, og det kræver en rengøring, der tager sig tid til detaljerne. Vi gør fast rent med det samme team, hjælper med gårdhaven eller villahaven og står for byggeprojekter og vedligeholdelse i samme aftale. Nordhavn og Hellerup ligger lige ved siden af.',
    },
    en: {
      intro: 'In Østerbro, WiCare offers home cleaning, a private chef and garden and construction work – for the period apartments along Østerbrogade and the villas of Rosenvænget.',
      body: 'Many people in Østerbro live in large apartments with ornate ceilings, wooden floors and room for guests, and that calls for cleaning that takes time over the details. We clean on a regular schedule with the same team, help with the courtyard or villa garden and handle construction and maintenance work in the same agreement. Nordhavn and Hellerup are right next door.',
    },
  },
  {
    slug: 'nordhavn',
    name: 'Nordhavn',
    postal: '2150',
    municipality: 'København',
    geo: [55.71, 12.598],
    nearby: ['oesterbro', 'hellerup', 'indre-by'],
    da: {
      intro: 'I Nordhavn hjælper WiCare med rengøring af de nye lejligheder og byhuse, med en privat kok til middagen og med anlæg af tagterrasser og gårdhaver.',
      body: 'Lyse gulve, store glaspartier og åbne køkken-alrum er dejlige at bo i – og de har brug for en grundig, regelmæssig rengøring. Vi kommer med det samme faste team, kan stå for havearbejde og beplantning på terrassen og løser byggeprojekter og vedligeholdelse, når der er brug for det. Østerbro og Hellerup betjenes også.',
    },
    en: {
      intro: 'In Nordhavn, WiCare helps with cleaning for the new apartments and townhouses, a private chef for your dinner and landscaping for roof terraces and courtyards.',
      body: 'Light floors, large glass walls and open-plan kitchens are lovely to live with – and they need thorough, regular cleaning. We come with the same dedicated team, can handle garden work and planting on your terrace and take on construction and maintenance projects when needed. Østerbro and Hellerup are served too.',
    },
  },
  {
    slug: 'indre-by',
    name: 'Indre By',
    postal: '1250',
    municipality: 'København',
    geo: [55.681, 12.584],
    nearby: ['christianshavn', 'oesterbro', 'frederiksberg'],
    da: {
      intro: 'WiCare tilbyder diskret rengøring, privat kok og hjælp til byggeri og vedligeholdelse i Indre By – fra lejlighederne i Frederiksstaden til husene omkring Nyhavn.',
      body: 'I de gamle ejendomme i København K er der ofte høje paneler, gamle plankegulve og trapper uden elevator, og det kræver både tid og omtanke at holde hjemmet pænt. Vi gør fast rent i private hjem, hjælper med vedligeholdelse og byggeprojekter og samler det hele i én aftale med én kontakt. Christianshavn og Østerbro ligger lige ved siden af.',
    },
    en: {
      intro: 'WiCare offers discreet cleaning, a private chef and help with construction and maintenance in Indre By – from the apartments of Frederiksstaden to the houses around Nyhavn.',
      body: 'The old buildings of central Copenhagen often have tall panelling, old plank floors and stairs without a lift, and keeping a home there in good order takes both time and thought. We clean private homes on a regular schedule, help with maintenance and construction projects and bring it all together in one agreement with one contact. Christianshavn and Østerbro are right next door.',
    },
  },
  {
    slug: 'christianshavn',
    name: 'Christianshavn',
    postal: '1401',
    municipality: 'København',
    geo: [55.672, 12.592],
    nearby: ['indre-by', 'frederiksberg', 'dragoer'],
    da: {
      intro: 'På Christianshavn tilbyder WiCare rengøring, privat kok samt byggeri og vedligeholdelse – til lejlighederne langs kanalen og de ombyggede pakhuse på Strandgade.',
      body: 'Mange hjem på Christianshavn ligger i gamle købmandsgårde og pakhuse med bjælker, brede plankegulve og smalle trapper, og de skal behandles derefter. Vi gør fast rent med det samme team, hjælper med vedligeholdelse og byggeprojekter og kan give gårdhaven et løft. Indre By og Frederiksberg betjenes også.',
    },
    en: {
      intro: 'In Christianshavn, WiCare offers cleaning, a private chef and construction and maintenance work – for the apartments along the canal and the converted warehouses on Strandgade.',
      body: 'Many homes in Christianshavn are in old merchants’ houses and warehouses with exposed beams, wide plank floors and narrow staircases, and they need to be treated accordingly. We clean on a regular schedule with the same team, help with maintenance and construction projects and can give the courtyard garden a lift. Indre By and Frederiksberg are served too.',
    },
  },
  {
    slug: 'frederiksberg',
    name: 'Frederiksberg',
    postal: '2000',
    municipality: 'Frederiksberg',
    geo: [55.679, 12.533],
    nearby: ['indre-by', 'oesterbro', 'christianshavn'],
    da: {
      intro: 'På Frederiksberg tilbyder WiCare hjemmerengøring, privat kok og have- og byggeopgaver – til villaerne og herskabslejlighederne omkring Frederiksberg Allé og Frederiksberg Have.',
      body: 'Frederiksbergs villaer har haver, der skal passes hele året, og herskabslejlighederne har store stuer og lange gange, der skal holdes pæne. Vi samler rengøring, havearbejde og byggeprojekter i én fast aftale med det samme team, så du kun har én kontakt. Vi kommer også i Indre By og på Christianshavn.',
    },
    en: {
      intro: 'In Frederiksberg, WiCare offers home cleaning, a private chef and garden and construction work – for the villas and period apartments around Frederiksberg Allé and Frederiksberg Gardens.',
      body: 'Frederiksberg’s villas have gardens that need looking after all year, and its period apartments have large living rooms and long hallways to keep in good order. We combine cleaning, gardening and construction projects in one standing agreement with the same team, so you have just one contact. We also cover Indre By and Christianshavn.',
    },
  },
  {
    slug: 'dragoer',
    name: 'Dragør',
    postal: '2791',
    municipality: 'Dragør',
    geo: [55.593, 12.672],
    nearby: ['christianshavn', 'indre-by'],
    da: {
      intro: 'I Dragør og Store Magleby tilbyder WiCare hjemmerengøring, privat kok og have- og byggeopgaver – til de gule huse i den gamle by og villaerne i de nyere kvarterer.',
      body: 'De gamle huse i Dragør Gamle By kræver nænsom behandling, og villahaverne skal passes gennem hele sæsonen. Vi samler rengøring, havearbejde og byggeprojekter i én aftale med et fast team, så du ikke skal koordinere flere firmaer. Christianshavn og Indre By betjenes også.',
    },
    en: {
      intro: 'In Dragør and Store Magleby, WiCare offers home cleaning, a private chef and garden and construction work – for the yellow houses of the old town and the villas in the newer neighbourhoods.',
      body: 'The old houses of Dragør Old Town need gentle handling, and villa gardens need looking after throughout the season. We combine cleaning, gardening and construction projects in one agreement with a dedicated team, so you don’t have to coordinate several companies. Christianshavn and Indre By are served too.',
    },
  },
];

export const dining: Record<string, { da: string; en: string }> = {
  oesterbro: {
    da: 'Privat kok på Østerbro: vores kok laver middagen i dit køkken – i herskabslejligheden tæt på Fælledparken eller i villaen i Rosenvænget. Menuen sammensættes efter jeres ønsker, og vi rydder op, før vi går.',
    en: 'Private chef in Østerbro: our chef cooks dinner in your kitchen – in a period apartment near Fælledparken or a villa in Rosenvænget. The menu is built around your wishes, and we clear up before we leave.',
  },
  nordhavn: {
    da: 'Privat kok i Nordhavn: middagen laves i dit eget køkken – i lejligheden ved Sandkaj eller højt oppe med udsigt over havnen. Vi sammensætter menuen med dig, laver maden frisk på stedet og rydder op bagefter.',
    en: 'Private chef in Nordhavn: dinner is cooked in your own kitchen – in an apartment by Sandkaj or high up with a view over the harbour. We put the menu together with you, cook everything fresh on site and clear up afterwards.',
  },
  'indre-by': {
    da: 'Privat kok i Indre By: vores kok laver middagen i din lejlighed i Frederiksstaden, ved Nyhavn eller i et lokale efter jeres valg. Menu, vin og servering aftales med dig, og køkkenet er ryddet, når aftenen slutter.',
    en: 'Private chef in Indre By: our chef cooks dinner in your apartment in Frederiksstaden, by Nyhavn or at a venue of your choice. Menu, wine and service are agreed with you, and the kitchen is tidy by the end of the evening.',
  },
  christianshavn: {
    da: 'Privat kok på Christianshavn: en middag i lejligheden ved Christianshavns Kanal eller i det gamle pakhus på Strandgade, lavet i dit eget køkken. Vi sammensætter menuen med dig og klarer både madlavning og oprydning.',
    en: 'Private chef in Christianshavn: dinner in an apartment on Christianshavn Canal or an old warehouse on Strandgade, cooked in your own kitchen. We design the menu with you and take care of both the cooking and the cleanup.',
  },
  frederiksberg: {
    da: 'Privat kok på Frederiksberg – fra middagen i herskabslejligheden på Frederiksberg Allé til havefesten i villahaven. Vores kok laver maden på stedet, serverer efter aftale og rydder op bagefter.',
    en: 'Private chef in Frederiksberg – from dinner in a period apartment on Frederiksberg Allé to a garden party at a villa. Our chef cooks on site, serves by arrangement and clears up afterwards.',
  },
  dragoer: {
    da: 'Privat kok i Dragør: middagen i det gule hus i den gamle by, sommerfesten i villahaven eller selskabet tæt på havnen. Vores kok laver maden i dit køkken og tilpasser menuen til anledningen.',
    en: 'Private chef in Dragør: dinner in a yellow house in the old town, a summer party in a villa garden or a gathering near the harbour. Our chef cooks in your kitchen and adapts the menu to the occasion.',
  },
};

export const business: Record<string, { da: string; en: string }> = {
  oesterbro: {
    da: 'Erhvervsrengøring på Østerbro dækker kontorer, klinikker og butikker langs Østerbrogade og i sidegaderne. Vi gør rent før eller efter jeres åbningstid, med det samme team hver gang, så kunder og patienter altid møder et velholdt lokale.',
    en: 'Commercial cleaning in Østerbro covers offices, clinics and shops along Østerbrogade and its side streets. We clean before or after your opening hours, with the same team each time, so customers and patients always walk into well-kept premises.',
  },
  nordhavn: {
    da: 'Erhvervsrengøring i Nordhavn omfatter kontorer, klinikker og showrooms i de nye bygninger omkring Århusgadekvarteret. Vi tilrettelægger rengøringen efter jeres arbejdsdag – tidligt, sent eller i weekenden – og sender det samme faste team hver gang.',
    en: 'Commercial cleaning in Nordhavn covers offices, clinics and showrooms in the new buildings around the Århusgade quarter. We plan the cleaning around your working day – early, late or at the weekend – and send the same dedicated team every time.',
  },
  'indre-by': {
    da: 'Erhvervsrengøring i Indre By omfatter kontorer, rådgivningsvirksomheder, klinikker og butikker i de gamle ejendomme i København K. Vi gør rent uden for jeres arbejdstid og planlægger efter trapper, gårde og adgangsforhold, så det hele foregår diskret.',
    en: 'Commercial cleaning in Indre By covers offices, consultancies, clinics and shops in the old buildings of central Copenhagen. We clean outside your working hours and plan around stairs, courtyards and access arrangements, so everything happens discreetly.',
  },
  christianshavn: {
    da: 'Erhvervsrengøring på Christianshavn dækker kontorer, tegnestuer, klinikker og restauranter i bydelen – mange i ældre bygninger, hvor gulve og trapper kræver ekstra hensyn. Fast team, faste tider og rengøring, når den forstyrrer mindst.',
    en: 'Commercial cleaning in Christianshavn covers offices, design studios, clinics and restaurants in the neighbourhood – many in older buildings where floors and stairs need extra care. A dedicated team, fixed times and cleaning when it disturbs you least.',
  },
  frederiksberg: {
    da: 'Erhvervsrengøring på Frederiksberg omfatter kontorer, klinikker, butikker og liberale erhverv i hele kommunen. Vi kører fast rengøring med samme team og lægger den på de tidspunkter, hvor den generer jeres kunder og medarbejdere mindst.',
    en: 'Commercial cleaning in Frederiksberg covers offices, clinics, shops and professional practices across the municipality. We run regular cleaning with the same team and schedule it at the times when it bothers your customers and staff least.',
  },
  dragoer: {
    da: 'Erhvervsrengøring i Dragør omfatter kontorer, klinikker, butikker og restauranter i byen og omkring havnen. Vi gør rent før eller efter jeres åbningstid med det samme faste team, så kvaliteten er ens fra gang til gang.',
    en: 'Commercial cleaning in Dragør covers offices, clinics, shops and restaurants in town and around the harbour. We clean before or after your opening hours with the same dedicated team, so the quality is the same on every visit.',
  },
};

export const depth: Record<string, { da: DepthCopy; en: DepthCopy }> = {
  oesterbro: {
    da: {
      heading: 'Privat kok på Østerbro – middagen i herskabslejligheden',
      text: [
        'Østerbro har Fælledparken som fælles baghave og Rosenvænget, der regnes for Danmarks første villakvarter, men de fleste bor i etagelejligheder med højt til loftet. Spisestuen i en østerbrolejlighed er ofte rammen om fødselsdagen, middagsselskabet eller aftenen med kollegerne – og mange vil hellere være værter ved bordet end stå i køkkenet.',
        'Vores kok, Wiktoria R., har 13+ års erfaring fra professionelle køkkener, bl.a. i Michelin-restauranter og som souschef i Folketinget. Hun planlægger menuen efter jeres køkken – også et smalt lejlighedskøkken – køber ind og laver maden på stedet. Mad ud af huset fra os betyder, at alt bliver lavet frisk hos jer, og søger I catering på Østerbro til et større selskab eller en reception, tilpasser vi omfanget og aftaler prisen med jer på forhånd.',
      ],
      faq: [
        { q: 'Kan I lave mad til mange gæster i en lejlighed på Østerbro?', a: 'Ja. Til et større selskab kan en buffet eller flere små retter være lettere end en serveret middag i flere retter. Vi finder formen sammen med jer ud fra pladsen og antallet af gæster.' },
        { q: 'Kan festen holdes i gården eller et lejet lokale?', a: 'Ja. Vi laver maden hjemme hos jer, i gårdhaven eller i et lokale efter jeres valg – fortæl os om køkkenforholdene på stedet, når vi planlægger.' },
        { q: 'Hvad koster en privat kok på Østerbro?', a: 'Det afhænger af menuen, antallet af gæster, og om I ønsker vin og servering. Vi har ingen faste pakker – prisen aftales altid med jer på forhånd.' },
      ],
    },
    en: {
      heading: 'Private chef in Østerbro – dinner in a period apartment',
      text: [
        'Østerbro has Fælledparken as a shared back garden and Rosenvænget, regarded as Denmark’s first villa quarter, but most people live in apartments with high ceilings. The dining room of an Østerbro apartment is often the setting for a birthday, a dinner party or an evening with colleagues – and many hosts would rather be at the table than in the kitchen.',
        'Our chef, Wiktoria R., has 13+ years of experience in professional kitchens, including Michelin-starred restaurants and as sous-chef at the Danish Parliament. She plans the menu around your kitchen – a narrow apartment galley included – does the shopping and cooks on site, so everything is made fresh at your place. If you are looking for catering in Østerbro for a larger party or a reception, we scale it to suit and agree the price with you in advance.',
      ],
      faq: [
        { q: 'Can you cook for a lot of guests in an Østerbro apartment?', a: 'Yes. For a larger party a buffet or a series of small dishes can work better than a served dinner of several courses. We choose the format with you based on the space and the number of guests.' },
        { q: 'Can the party be held in the courtyard or a hired venue?', a: 'Yes. We cook at your home, in the courtyard garden or at a venue of your choice – just tell us about the kitchen facilities there when we plan.' },
        { q: 'What does a private chef cost in Østerbro?', a: 'It depends on the menu, the number of guests and whether you would like wine and service. We have no fixed packages – the price is always agreed with you in advance.' },
      ],
    },
  },
  nordhavn: {
    da: {
      heading: 'Privat kok i Nordhavn – middage med udsigt over havnen',
      text: [
        'Nordhavn er en ny bydel ved vandet, hvor gamle havnebygninger som The Silo – en tidligere kornsilo, der i dag rummer boliger – står side om side med nye lejligheder og kontorer. Mange har åbne køkken-alrum med plads til at samle venner og familie, og en middag derhjemme med udsigt over havnebassinet ved Sandkaj er svær at slå.',
        'Med en privat kok fra WiCare står vores kok, Wiktoria R., for menu, indkøb og madlavning i jeres køkken. Hun har 13+ års erfaring fra professionelle køkkener, bl.a. i Michelin-restauranter og som souschef i Folketinget, og laver alt fra en middag for to til en buffet til fødselsdagen. Til private er det mad ud af huset, der bliver lavet på stedet; til virksomhederne i bydelen tilbyder vi catering i Nordhavn til møder, receptioner og firmaarrangementer.',
      ],
      faq: [
        { q: 'Kan kokken lave maden i et åbent køkken, mens gæsterne er der?', a: 'Ja. Mange værter kan lide, at gæsterne kan følge med i madlavningen. Kokken arbejder roligt og diskret og rydder op undervejs og bagefter.' },
        { q: 'Laver I catering til kontorer og virksomheder i Nordhavn?', a: 'Ja. Vi laver mad til møder, receptioner og firmafester – på kontoret eller et sted efter jeres valg. Omfang og pris aftales med jer.' },
        { q: 'Hvad koster en privat kok i Nordhavn?', a: 'Prisen afhænger af menu, antal gæster, og om I ønsker vin og servering. Der er ingen faste pakker – vi aftaler prisen med jer, før vi går i gang.' },
      ],
    },
    en: {
      heading: 'Private chef in Nordhavn – dinners with a harbour view',
      text: [
        'Nordhavn is a new waterfront district where old harbour buildings such as The Silo – a former grain silo that now holds homes – stand side by side with new apartments and offices. Many homes have open-plan kitchens with room to gather friends and family, and dinner at home overlooking the harbour basin at Sandkaj is hard to beat.',
        'With a private chef from WiCare, our chef, Wiktoria R., takes care of the menu, the shopping and the cooking in your kitchen. She has 13+ years of experience in professional kitchens, including Michelin-starred restaurants and as sous-chef at the Danish Parliament, and cooks everything from a dinner for two to a birthday buffet. For private hosts the food is cooked on site; for the companies in the district we offer catering in Nordhavn for meetings, receptions and corporate events.',
      ],
      faq: [
        { q: 'Can the chef cook in an open-plan kitchen while our guests are there?', a: 'Yes. Many hosts like their guests to be able to watch the cooking. The chef works calmly and discreetly and tidies up as she goes and afterwards.' },
        { q: 'Do you cater for offices and companies in Nordhavn?', a: 'Yes. We cook for meetings, receptions and company parties – at the office or a venue of your choice. Scope and price are agreed with you.' },
        { q: 'What does a private chef cost in Nordhavn?', a: 'It depends on the menu, the number of guests and whether you would like wine and service. There are no fixed packages – we agree the price with you before we start.' },
      ],
    },
  },
  'indre-by': {
    da: {
      heading: 'Privat kok i Indre By – middagen midt i København',
      text: [
        'Indre By rummer både Frederiksstaden med Amalienborg og Marmorkirken og de farverige huse langs Nyhavn. Bag facaderne ligger lejligheder, hvor man gerne inviterer til middag, og kontorer, hvor kunder og samarbejdspartnere skal have noget godt at spise.',
        'Vores kok, Wiktoria R., har arbejdet lige her i bykernen – som souschef i Folketinget på Christiansborg – og har 13+ års erfaring fra professionelle køkkener, herunder Michelin-restauranter. Hun laver maden i jeres køkken eller i et lokale efter jeres valg og kan stå for vin og servering efter aftale. Til virksomheder tilbyder vi catering i Indre By til kundemiddage, receptioner og møder; til private er det mad ud af huset, der bliver lavet frisk i jeres eget køkken.',
      ],
      faq: [
        { q: 'Kan I lave en kundemiddag eller reception for en virksomhed i Indre By?', a: 'Ja. Vi laver mad til kundemiddage, receptioner og møder – på kontoret, i mødelokalet eller et sted efter jeres valg. Menu, omfang og pris aftales med jer.' },
        { q: 'Kan kokken komme, selv om der ikke er elevator eller parkering ved døren?', a: 'Ja. Vi planlægger indkøb og transport efter adressen, så alt er på plads, inden gæsterne kommer. Fortæl os om adgangsforholdene, når I ringer.' },
        { q: 'Hvad koster en privat kok i Indre By?', a: 'Det afhænger af menuen, antallet af gæster, og om I ønsker vin og servering. Vi har ingen faste pakker, og prisen aftales altid med jer på forhånd.' },
      ],
    },
    en: {
      heading: 'Private chef in Indre By – dinner in the heart of Copenhagen',
      text: [
        'Indre By takes in both Frederiksstaden, with Amalienborg and the Marble Church, and the colourful houses along Nyhavn. Behind the façades are apartments where people love to invite friends to dinner, and offices where clients and partners deserve something good to eat.',
        'Our chef, Wiktoria R., has worked right here in the city centre – as sous-chef at the Danish Parliament in Christiansborg – and has 13+ years of experience in professional kitchens, including Michelin-starred restaurants. She cooks in your kitchen or at a venue of your choice and can handle wine and service by arrangement. For companies we offer catering in Indre By for client dinners, receptions and meetings; for private hosts the food is cooked fresh in your own kitchen.',
      ],
      faq: [
        { q: 'Can you cater a client dinner or reception for a company in Indre By?', a: 'Yes. We cook for client dinners, receptions and meetings – at the office, in the meeting room or at a venue of your choice. Menu, scope and price are agreed with you.' },
        { q: 'Can the chef come even if there is no lift or parking by the door?', a: 'Yes. We plan the shopping and transport around the address, so everything is in place before your guests arrive. Just tell us about access when you call.' },
        { q: 'What does a private chef cost in Indre By?', a: 'It depends on the menu, the number of guests and whether you would like wine and service. We have no fixed packages, and the price is always agreed with you in advance.' },
      ],
    },
  },
  christianshavn: {
    da: {
      heading: 'Privat kok på Christianshavn – middage ved kanalen',
      text: [
        'Christianshavn er bygget omkring Christianshavns Kanal, hvor husbådene ligger langs kajen, og Vor Frelsers Kirkes snoede spir rejser sig over tagene. Mange bor i lejligheder i de gamle købmandsgårde og pakhuse på Strandgade og i sidegaderne, og en middag derhjemme med kanalen uden for vinduet er noget helt særligt.',
        'Vores kok, Wiktoria R., har 13+ års erfaring fra professionelle køkkener, bl.a. i Michelin-restauranter og som souschef i Folketinget. Hun tilpasser menuen til jeres køkken – stort eller lille – køber ind og laver maden på stedet, så alt serveres frisk. Mad ud af huset fra WiCare kan være alt fra en middag for få gæster til en buffet, og til større selskaber og firmaarrangementer laver vi catering på Christianshavn; omfang og pris aftales med jer på forhånd.',
      ],
      faq: [
        { q: 'Kan I lave mad til en sommerfest i gården?', a: 'Ja. Hvis ejendommen har en gård eller fælles have, kan vi servere der – fra buffet og små retter til en siddende middag. Kokken laver maden i jeres køkken eller i et køkken på stedet.' },
        { q: 'Laver I catering til virksomheder på Christianshavn?', a: 'Ja – fx frokost til møder, receptioner og kundemiddage. Menu, omfang og pris aftales med jer.' },
        { q: 'Hvad koster en privat kok på Christianshavn?', a: 'Prisen afhænger af menu, antal gæster, og om I ønsker vin og servering. Der er ingen faste pakker – vi aftaler prisen med jer, før vi går i gang.' },
      ],
    },
    en: {
      heading: 'Private chef in Christianshavn – dinners by the canal',
      text: [
        'Christianshavn is built around Christianshavn Canal, where houseboats line the quay and the spiral spire of the Church of Our Saviour rises above the rooftops. Many people live in apartments in the old merchants’ houses and warehouses on Strandgade and its side streets, and dinner at home with the canal outside the window is something special.',
        'Our chef, Wiktoria R., has 13+ years of experience in professional kitchens, including Michelin-starred restaurants and as sous-chef at the Danish Parliament. She adapts the menu to your kitchen – large or small – does the shopping and cooks on site, so everything is served fresh. It can be anything from a dinner for a few guests to a buffet, and for larger parties and company events we offer catering in Christianshavn; scope and price are agreed with you in advance.',
      ],
      faq: [
        { q: 'Can you cater a summer party in our courtyard?', a: 'Yes. If the building has a courtyard or shared garden, we can serve there – from buffets and small dishes to a seated dinner. The chef cooks in your kitchen or in a kitchen on site.' },
        { q: 'Do you cater for companies in Christianshavn?', a: 'Yes – for example lunch for meetings, receptions and client dinners. Menu, scope and price are agreed with you.' },
        { q: 'What does a private chef cost in Christianshavn?', a: 'It depends on the menu, the number of guests and whether you would like wine and service. There are no fixed packages – we agree the price with you before we start.' },
      ],
    },
  },
  frederiksberg: {
    da: {
      heading: 'Privat kok på Frederiksberg – fra villahaven til herskabslejligheden',
      text: [
        'Frederiksberg er en by midt i byen, med Frederiksberg Have og Søndermarken på hver sin side af Frederiksberg Slot og Frederiksberg Allé, den gamle kongelige allé, der fører op til haven. Her ligger både villaer med egen have og store herskabslejligheder – og begge dele er gode rammer om et middagsselskab.',
        'Vores kok, Wiktoria R., har 13+ års erfaring fra professionelle køkkener, bl.a. som souschef i Folketinget og i Michelin-restauranter. Hun laver menuen sammen med jer, køber ind efter sæsonen og laver maden i jeres køkken – om sommeren gerne til en havefest i villahaven. Mad ud af huset fra os bliver lavet frisk på stedet, og har I brug for catering på Frederiksberg til en reception, et jubilæum eller firmaets sommerfest, tilpasser vi omfanget og aftaler prisen på forhånd.',
      ],
      faq: [
        { q: 'Kan maden serveres ude i haven, hvis vejret er til det?', a: 'Ja. Vi kan servere udendørs, og kokken planlægger menuen, så den også fungerer, hvis festen må flytte indenfor.' },
        { q: 'Kan I lave mad til et jubilæum eller en reception på arbejdspladsen?', a: 'Ja. Vi laver mad til receptioner, jubilæer og møder på Frederiksberg – menu, omfang og pris aftales med jer.' },
        { q: 'Hvad koster en privat kok på Frederiksberg?', a: 'Det afhænger af menuen, antallet af gæster, og om I ønsker vin og servering. Vi har ingen faste pakker – prisen aftales altid med jer på forhånd.' },
      ],
    },
    en: {
      heading: 'Private chef in Frederiksberg – from the villa garden to the period apartment',
      text: [
        'Frederiksberg is a city within the city, with Frederiksberg Gardens and Søndermarken on either side of Frederiksberg Palace, and Frederiksberg Allé, the old royal avenue, leading up to the gardens. It has both villas with their own gardens and large period apartments – and either makes a fine setting for a dinner party.',
        'Our chef, Wiktoria R., has 13+ years of experience in professional kitchens, including as sous-chef at the Danish Parliament and in Michelin-starred restaurants. She builds the menu with you, shops with the season and cooks in your kitchen – and in summer, happily for a garden party at the villa. Everything is cooked fresh on site, and if you need catering in Frederiksberg for a reception, an anniversary or the company summer party, we scale it to suit and agree the price in advance.',
      ],
      faq: [
        { q: 'Can the food be served out in the garden if the weather allows?', a: 'Yes. We can serve outdoors, and the chef plans the menu so it still works if the party has to move inside.' },
        { q: 'Can you cater an anniversary or a reception at work?', a: 'Yes. We cook for receptions, anniversaries and meetings in Frederiksberg – menu, scope and price are agreed with you.' },
        { q: 'What does a private chef cost in Frederiksberg?', a: 'It depends on the menu, the number of guests and whether you would like wine and service. We have no fixed packages – the price is always agreed with you in advance.' },
      ],
    },
  },
  dragoer: {
    da: {
      heading: 'Privat kok i Dragør – middage i den gamle by og ved havnen',
      text: [
        'Dragør Gamle By med de gule huse og smalle stræder er en af landets bedst bevarede gamle bydele, og ved havnen står Lodstårnet og fiskerbådene side om side med lystbådene. Om sommeren samles mange til fest i haven, og om vinteren er stuen i et af de gamle huse en hyggelig ramme om julefrokosten.',
        'Vores kok, Wiktoria R., kommer ud til jer i Dragør og Store Magleby og laver maden på stedet. Hun har 13+ års erfaring fra professionelle køkkener, bl.a. i Michelin-restauranter og som souschef i Folketinget, og sammensætter menuen efter sæsonen og jeres ønsker. Til private er det mad ud af huset, der bliver lavet frisk i jeres eget køkken; til foreninger og virksomheder laver vi catering i Dragør til receptioner, jubilæer og firmafester.',
      ],
      faq: [
        { q: 'Kommer jeres kok helt ud til Dragør og Store Magleby?', a: 'Ja. Dragør og Store Magleby hører til de områder, vi dækker. Kokken laver maden hjemme hos jer og rydder op bagefter.' },
        { q: 'Kan I lave julefrokost for familien eller firmaet i Dragør?', a: 'Ja. Vi laver julefrokost både derhjemme og på arbejdspladsen eller et sted efter jeres valg – book gerne i god tid, da december er travl.' },
        { q: 'Hvad koster en privat kok i Dragør?', a: 'Det afhænger af menuen, antallet af gæster, og om I ønsker vin og servering. Vi har ingen faste pakker – prisen aftales altid med jer, før vi går i gang.' },
      ],
    },
    en: {
      heading: 'Private chef in Dragør – dinners in the old town and by the harbour',
      text: [
        'Dragør Old Town, with its yellow houses and narrow lanes, is one of the best-preserved old towns in Denmark, and down at the harbour the old pilot tower and the fishing boats sit side by side with the leisure craft. In summer many people gather for parties in the garden, and in winter the living room of one of the old houses makes a cosy setting for a Christmas lunch.',
        'Our chef, Wiktoria R., comes out to you in Dragør and Store Magleby and cooks on site. She has 13+ years of experience in professional kitchens, including Michelin-starred restaurants and as sous-chef at the Danish Parliament, and builds the menu around the season and your wishes. For private hosts the food is cooked fresh in your own kitchen; for associations and companies we offer catering in Dragør for receptions, anniversaries and company parties.',
      ],
      faq: [
        { q: 'Will your chef come all the way out to Dragør and Store Magleby?', a: 'Yes. Dragør and Store Magleby are part of the area we cover. The chef cooks at your home and clears up afterwards.' },
        { q: 'Can you cook a Christmas lunch for the family or the company in Dragør?', a: 'Yes. We cook Christmas lunches both at home and at your workplace or a venue of your choice – do book early, as December gets busy.' },
        { q: 'What does a private chef cost in Dragør?', a: 'It depends on the menu, the number of guests and whether you would like wine and service. We have no fixed packages – the price is always agreed with you before we start.' },
      ],
    },
  },
};

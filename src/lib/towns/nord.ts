// Town pages added Dec 2026 (owner: "add all rich areas in all Copenhagen and the rich suburbs around Copenhagen").
// Merged into the lists in src/lib/areas.ts. Same shapes as the original 22 towns.
// Region "nord": affluent gaps in Lyngby-Taarbæk, Rudersdal, Allerød, Furesø and Gladsaxe.
// Landmarks were web-verified (Wikipedia/lex.dk/municipal plans) — no populations, dates, distances or prices.
// Considered but left out: Lundtofte (mostly apartment blocks → Hjortekær instead), Farum (large social-housing share),
// Bagsværd (mixed; Hareskov chosen instead).
import type { Area, DepthCopy } from '../areas';

export const towns: Area[] = [
  {
    slug: 'hjortekaer',
    name: 'Hjortekær',
    postal: '2800',
    municipality: 'Lyngby-Taarbæk',
    geo: [55.792, 12.538],
    nearby: ['kongens-lyngby', 'jaegersborg', 'naerum', 'taarbaek'],
    da: {
      intro: 'I Hjortekær hjælper WiCare med rengøring, havepleje og mindre byggeopgaver i villaerne på kanten af Jægersborg Dyrehave.',
      body: 'Mange af husene mellem Lundtofte og Dyrehaven ligger på store, skovnære grunde, hvor blade, hække og fugt kræver opmærksomhed året rundt. Vi tager os af den faste rengøring, vinduerne og haven – og koordinerer gerne et nyt terrassedæk eller en istandsættelse med samme team. Kongens Lyngby og Jægersborg dækkes også.',
    },
    en: {
      intro: 'In Hjortekær, WiCare helps with cleaning, garden care and smaller building jobs for the villas on the edge of the Jægersborg Dyrehave deer park.',
      body: 'Many of the houses between Lundtofte and the Dyrehaven sit on large, wooded plots where leaves, hedges and damp need attention all year round. We take care of regular cleaning, the windows and the garden – and are happy to coordinate a new deck or a renovation with the same team. Kongens Lyngby and Jægersborg are covered too.',
    },
  },
  {
    slug: 'troeroed',
    name: 'Trørød',
    postal: '2950',
    municipality: 'Rudersdal',
    geo: [55.836, 12.546],
    nearby: ['vedbaek', 'gammel-holte', 'naerum', 'skodsborg'],
    da: {
      intro: 'WiCare tilbyder rengøring, havepleje og byggeopgaver i Trørød – til parcelhusene og villaerne mellem Trørød Skov og Vedbæk.',
      body: 'Husene her ligger på grunde med hække, plæner og gamle træer, der skal passes, mens hverdagen kører. Vi står for fast hjemmerengøring, vinduespudsning og havearbejde og hjælper med større projekter som ny belægning eller en tilbygning. Vedbæk og Gammel Holte betjenes lige så nemt.',
    },
    en: {
      intro: 'WiCare offers cleaning, garden care and building work in Trørød – for the houses and villas between Trørød Forest and Vedbæk.',
      body: 'The homes here sit on plots with hedges, lawns and mature trees that need looking after while everyday life carries on. We provide regular home cleaning, window cleaning and gardening, and help with bigger projects such as new paving or an extension. Vedbæk and Gammel Holte are served just as easily.',
    },
  },
  {
    slug: 'gammel-holte',
    name: 'Gammel Holte',
    postal: '2840',
    municipality: 'Rudersdal',
    geo: [55.829, 12.522],
    nearby: ['oeveroed', 'troeroed', 'soelleroed', 'holte'],
    da: {
      intro: 'I Gammel Holte hjælper WiCare med rengøring, havepleje og byggeopgaver til de rummelige villaer og de gamle landsbyhuse.',
      body: 'Store grunde med hække, frugttræer og ældre bygninger kræver en partner, der kan klare både hus og have. Vi samler hjemmerengøring, vinduespudsning, havearbejde og vedligeholdelse i én aftale med et fast team. Nabokvartererne Øverød og Trørød dækkes lige så nemt.',
    },
    en: {
      intro: 'In Gammel Holte, WiCare helps with cleaning, garden care and building work for the spacious villas and the old village houses.',
      body: 'Large plots with hedges, fruit trees and older buildings call for a partner who can handle both house and garden. We bring home cleaning, window cleaning, gardening and maintenance together in one agreement with a dedicated team. The neighbouring areas of Øverød and Trørød are covered just as easily.',
    },
  },
  {
    slug: 'oeveroed',
    name: 'Øverød',
    postal: '2840',
    municipality: 'Rudersdal',
    geo: [55.821, 12.489],
    nearby: ['holte', 'soelleroed', 'gammel-holte', 'hoesterkoeb'],
    da: {
      intro: 'WiCare betjener Øverød med hjemmerengøring, havepleje og byggeopgaver til villaerne nord for Søllerød Sø.',
      body: 'Villavejene i Øverød snor sig mellem gamle træer og store grunde, hvor der altid er noget at passe. Vi tager os af den faste rengøring, vinduerne, hækkene og haven og hjælper med vedligeholdelse af huset, så du kun har én kontakt. Holte og Søllerød betjenes også.',
    },
    en: {
      intro: 'WiCare serves Øverød with home cleaning, garden care and building work for the villas north of Lake Søllerød.',
      body: 'Øverød’s residential streets wind between old trees and large plots where there is always something to look after. We take care of regular cleaning, the windows, the hedges and the garden, and help maintain the house, so you only have one contact. Holte and Søllerød are served too.',
    },
  },
  {
    slug: 'hoesterkoeb',
    name: 'Høsterkøb',
    postal: '2970',
    municipality: 'Rudersdal',
    geo: [55.855, 12.483],
    nearby: ['birkeroed', 'hoersholm', 'oeveroed', 'holte'],
    da: {
      intro: 'I Høsterkøb hjælper WiCare med rengøring, havepleje og vedligeholdelse af landsbyens gamle gårde, landsteder og villaer.',
      body: 'Mange ejendomme i Høsterkøb har store grunde, udhuse og haver, der grænser op til marker og skov. Vi samler rengøring, vinduespudsning, havearbejde og byggeopgaver i én fast aftale og tilpasser arbejdet til husets alder og materialer. Birkerød og Hørsholm dækkes også.',
    },
    en: {
      intro: 'In Høsterkøb, WiCare helps with cleaning, garden care and upkeep for the village’s old farms, country houses and villas.',
      body: 'Many properties in Høsterkøb have large plots, outbuildings and gardens that border fields and forest. We combine cleaning, window cleaning, gardening and building work into one standing agreement and adapt the work to the age and materials of the house. Birkerød and Hørsholm are covered too.',
    },
  },
  {
    slug: 'blovstroed',
    name: 'Blovstrød',
    postal: '3450',
    municipality: 'Allerød',
    geo: [55.869, 12.385],
    nearby: ['alleroed', 'hoersholm', 'birkeroed'],
    da: {
      intro: 'WiCare tilbyder hjemmerengøring, havepleje og byggeopgaver i Blovstrød – til parcelhusene og villaerne øst for Lillerød.',
      body: 'I villakvartererne omkring Blovstrød Kirke hjælper vi med det, der tager tid i en travl hverdag: fast rengøring, vinduer, hæk og have. Har I et større projekt på huset, koordinerer vi det med det samme team. Allerød og Hørsholm dækkes også.',
    },
    en: {
      intro: 'WiCare offers home cleaning, garden care and building work in Blovstrød – for the houses and villas east of Lillerød.',
      body: 'In the residential streets around Blovstrød Church we help with the things that eat into a busy week: regular cleaning, windows, hedges and the garden. If you have a bigger project on the house, we coordinate it with the same team. Allerød and Hørsholm are covered too.',
    },
  },
  {
    slug: 'lynge',
    name: 'Lynge',
    postal: '3540',
    municipality: 'Allerød',
    geo: [55.84, 12.276],
    nearby: ['alleroed', 'blovstroed', 'vaerloese'],
    da: {
      intro: 'I Lynge og Uggeløse hjælper WiCare med rengøring, havepleje og byggeopgaver til villaer, landejendomme og større grunde.',
      body: 'Med Uggeløse Skov og det åbne land tæt på har mange ejendomme haver, hegn og udhuse, der skal holdes. Vi samler rengøring, havearbejde og vedligeholdelse i én fast aftale, så du kun har ét nummer at ringe til. Allerød og Blovstrød dækkes også.',
    },
    en: {
      intro: 'In Lynge and Uggeløse, WiCare helps with cleaning, garden care and building work for villas, country properties and larger plots.',
      body: 'With Uggeløse Forest and open countryside close by, many properties have gardens, fences and outbuildings to keep in shape. We combine cleaning, gardening and maintenance into one standing agreement, so you only have one number to call. Allerød and Blovstrød are covered too.',
    },
  },
  {
    slug: 'vaerloese',
    name: 'Værløse',
    postal: '3500',
    municipality: 'Furesø',
    geo: [55.782, 12.373],
    nearby: ['hareskov', 'virum', 'lynge'],
    da: {
      intro: 'WiCare tilbyder hjemmerengøring, havepleje og byggeopgaver i Værløse og Kirke Værløse – til villaer, rækkehuse og større grunde mellem Farum Sø og Søndersø.',
      body: 'Byen er omgivet af skov på tre sider, og mange haver har store træer og hække, der skal passes. Vi står for fast rengøring, vinduespudsning, havearbejde og vedligeholdelse – samlet i én aftale med et fast team. Hareskov og Virum dækkes også.',
    },
    en: {
      intro: 'WiCare offers home cleaning, garden care and building work in Værløse and Kirke Værløse – for villas, townhouses and larger plots between Farum Lake and Søndersø.',
      body: 'The town is surrounded by forest on three sides, and many gardens have large trees and hedges that need tending. We handle regular cleaning, window cleaning, gardening and maintenance – all in one agreement with a dedicated team. Hareskov and Virum are covered too.',
    },
  },
  {
    slug: 'hareskov',
    name: 'Hareskov',
    postal: '3500',
    municipality: 'Furesø',
    geo: [55.767, 12.417],
    nearby: ['vaerloese', 'virum', 'soeborg'],
    da: {
      intro: 'I Hareskov hjælper WiCare med rengøring, havepleje og byggeopgaver til villaerne i skovbyen ved Hareskoven.',
      body: 'Når skoven ligger lige for enden af villavejen, og haverne har store, gamle træer, er der altid blade og hække at tage sig af. Vi tilbyder fast hjemmerengøring, vinduespudsning, havearbejde og vedligeholdelse af huset – samlet i én aftale. Værløse og Virum betjenes også.',
    },
    en: {
      intro: 'In Hareskov, WiCare helps with cleaning, garden care and building work for the villas of the forest town by Hareskoven.',
      body: 'When the forest starts at the end of the street and the gardens are full of old trees, there are always leaves and hedges to deal with. We offer regular home cleaning, window cleaning, gardening and upkeep of the house – all in one agreement. Værløse and Virum are served too.',
    },
  },
  {
    slug: 'soeborg',
    name: 'Søborg',
    postal: '2860',
    municipality: 'Gladsaxe',
    geo: [55.737, 12.509],
    nearby: ['dyssegaard', 'vangede', 'gentofte'],
    da: {
      intro: 'WiCare tilbyder hjemmerengøring, havepleje og byggeopgaver i Søborg – til villaerne og rækkehusene i Gladsaxe Kommune.',
      body: 'I Søborgs villakvarterer har de fleste egen have og et hus, der skal holdes – ofte ved siden af et travlt arbejdsliv. Vi står for fast rengøring, vinduespudsning, hækklipning og mindre istandsættelser med et fast team. Dyssegård og Vangede ligger lige ved siden af og dækkes også.',
    },
    en: {
      intro: 'WiCare offers home cleaning, garden care and building work in Søborg – for the villas and townhouses of Gladsaxe Municipality.',
      body: 'In Søborg’s residential quarters most homes have their own garden and a house to keep up – often alongside a busy working life. We handle regular cleaning, window cleaning, hedge trimming and smaller renovations with a dedicated team. Dyssegård and Vangede are right next door and covered too.',
    },
  },
];

export const dining: Record<string, { da: string; en: string }> = {
  hjortekaer: {
    da: 'Privat kok i Hjortekær: når Dyrehaven er nabo, bliver middagen derhjemme noget særligt. Vores kok laver maden i dit køkken – fra en rolig aften for to til fødselsdagen for hele familien – og rydder op bagefter.',
    en: 'Private chef in Hjortekær: with the Dyrehaven deer park next door, dinner at home becomes something special. Our chef cooks in your kitchen – from a quiet evening for two to a birthday for the whole family – and clears up afterwards.',
  },
  troeroed: {
    da: 'Catering og privat kok i Trørød – til middagen i villaen tæt på Trørød Skov, konfirmationen eller sommerfesten i haven. Vores kok laver maden på stedet, så alt serveres frisk, og menuen sammensættes efter jeres ønsker.',
    en: 'Catering and a private chef in Trørød – for dinner in a villa near Trørød Forest, a confirmation or a summer party in the garden. Our chef cooks on site so everything is served fresh, and the menu is built around your wishes.',
  },
  'gammel-holte': {
    da: 'Privat kok i Gammel Holte til middagsselskabet, jubilæet eller den store familiefest. Vores kok laver en menu i flere retter i jeres køkken – eller en buffet, hvis det passer bedre – og sørger for, at køkkenet er ryddet, når aftenen slutter.',
    en: 'Private chef in Gammel Holte for a dinner party, an anniversary or a big family celebration. Our chef cooks a menu of several courses in your kitchen – or a buffet if that suits better – and makes sure the kitchen is tidy when the evening ends.',
  },
  oeveroed: {
    da: 'Privat kok i Øverød – til middagen i villaen mellem Rude Skov og Søllerød Sø, havefesten eller familiens konfirmation. Vi sammensætter menuen med jer, laver maden på stedet og rydder op, når gæsterne er gået.',
    en: 'Private chef in Øverød – for dinner in a villa between Rude Forest and Lake Søllerød, a garden party or a family confirmation. We design the menu with you, cook on site and clear up once the guests have gone.',
  },
  hoesterkoeb: {
    da: 'En privat kok i Høsterkøb gør det nemt at holde middagen i landstedet eller festen i haven ved skovkanten. Vores kok laver maden på stedet, serverer efter aftale og rydder op bagefter – til få eller mange gæster.',
    en: 'A private chef in Høsterkøb makes it easy to host dinner in a country house or a party in a garden on the edge of the forest. Our chef cooks on site, serves by arrangement and clears up afterwards – for a few guests or many.',
  },
  blovstroed: {
    da: 'Privat kok og catering i Blovstrød – til fødselsdagen, konfirmationen eller middagen for vennerne. Vores kok laver maden i jeres køkken med sæsonens råvarer og tilpasser menuen til både børn og voksne.',
    en: 'Private chef and catering in Blovstrød – for a birthday, a confirmation or dinner with friends. Our chef cooks in your kitchen with seasonal produce and adapts the menu to children and adults alike.',
  },
  lynge: {
    da: 'Privat kok i Lynge til familiefesten, jubilæet eller middagen på landejendommen. Vores kok laver maden på stedet, serverer efter aftale og rydder op – så I kan bruge dagen på gæsterne.',
    en: 'Private chef in Lynge for a family party, an anniversary or dinner at a country property. Our chef cooks on site, serves by arrangement and clears up – so you can spend the day with your guests.',
  },
  vaerloese: {
    da: 'Catering og privat kok i Værløse – til konfirmationen, havefesten eller middagen i villaen tæt på Søndersø. Vores kok laver maden i jeres køkken og tilpasser menuen til anledningen og jeres gæster.',
    en: 'Catering and a private chef in Værløse – for a confirmation, a garden party or dinner in a villa near Søndersø. Our chef cooks in your kitchen and adapts the menu to the occasion and your guests.',
  },
  hareskov: {
    da: 'Privat kok i Hareskov – til middagen i villaen ved skovkanten, havefesten eller familiens store dag. Vores kok laver fine dining i jeres køkken, så I kan være værter uden at stå ved komfuret.',
    en: 'Private chef in Hareskov – for dinner in a villa on the edge of the forest, a garden party or a big family day. Our chef cooks fine dining in your kitchen, so you can host without standing at the stove.',
  },
  soeborg: {
    da: 'Privat kok i Søborg: lad middagen blive lavet i dit eget køkken, mens du er sammen med gæsterne. Fra en aften for to til den store familiefest – menuen sammensættes efter jeres smag, og vi tager os af opvasken.',
    en: 'Private chef in Søborg: let dinner be cooked in your own kitchen while you spend the evening with your guests. From an evening for two to a big family party – the menu is built around your taste, and we take care of the washing-up.',
  },
};

export const business: Record<string, { da: string; en: string }> = {
  hjortekaer: {
    da: 'Erhvervsrengøring i Hjortekær og det nærliggende Lundtofte dækker klinikker, liberale erhverv og mindre kontorer – også dem, der drives fra en villa. Vi aftaler et fast skema og gør rent på tidspunkter, hvor det ikke forstyrrer jeres kunder.',
    en: 'Commercial cleaning in Hjortekær and nearby Lundtofte covers clinics, professional practices and small offices – including those run from a villa. We agree a fixed schedule and clean at times that won’t disturb your clients.',
  },
  troeroed: {
    da: 'Vi løser erhvervsrengøring i Trørød for butikker og klinikker omkring Trørød Torv samt mindre kontorer i kvarteret. Rengøringen lægges før eller efter jeres åbningstid, og I får det samme team hver gang.',
    en: 'We handle commercial cleaning in Trørød for the shops and clinics around Trørød Torv and smaller offices in the area. Cleaning is scheduled before or after your opening hours, and you get the same team every time.',
  },
  'gammel-holte': {
    da: 'Erhvervsrengøring i Gammel Holte omfatter mindre kontorer, klinikker og liberale erhverv – også virksomheder, der drives fra en ombygget gård eller villa. Vi tilpasser frekvensen til jeres behov og arbejder diskret.',
    en: 'Commercial cleaning in Gammel Holte covers small offices, clinics and professional practices – including businesses run from a converted farmhouse or villa. We adapt the frequency to your needs and work discreetly.',
  },
  oeveroed: {
    da: 'Vi tilbyder også erhvervsrengøring i Øverød til klinikker, mindre kontorer og hjemmekontorer i villakvarteret. Fast team, faste tider og rengøring, der passer ind i jeres arbejdsdag.',
    en: 'We also offer commercial cleaning in Øverød for clinics, small offices and home offices in the villa quarter. A dedicated team, set times and cleaning that fits around your working day.',
  },
  hoesterkoeb: {
    da: 'Driver I virksomhed, klinik eller kursussted fra en af Høsterkøbs gårde eller villaer, tilbyder vi også erhvervsrengøring. Vi aftaler omfang og tidspunkter, så rengøringen passer til jeres gæster og arbejdsdag.',
    en: 'If you run a business, clinic or course venue from one of Høsterkøb’s farms or villas, we offer commercial cleaning too. We agree the scope and timing so the cleaning fits around your guests and working day.',
  },
  blovstroed: {
    da: 'Erhvervsrengøring i Blovstrød dækker butikker, klinikker og mindre virksomheder i byen og ud mod Kongevejen. Vi gør rent på faste dage og på tidspunkter, der passer til jeres drift.',
    en: 'Commercial cleaning in Blovstrød covers shops, clinics and smaller businesses in town and out towards Kongevejen. We clean on fixed days and at times that suit your operations.',
  },
  lynge: {
    da: 'Vi løser erhvervsrengøring i Lynge for kontorer, klinikker og virksomheder i erhvervsområdet og bymidten. Fast frekvens, faste teams og rengøring uden for jeres arbejdstid, hvis det passer bedre.',
    en: 'We handle commercial cleaning in Lynge for offices, clinics and companies in the business area and the town centre. A set frequency, dedicated teams and cleaning outside your working hours if that suits you better.',
  },
  vaerloese: {
    da: 'Erhvervsrengøring i Værløse dækker kontorer og klinikker omkring stationen og virksomhederne i erhvervsområdet ud mod Kirke Værløse. Vi gør rent tidligt om morgenen eller om aftenen med det samme team hver gang.',
    en: 'Commercial cleaning in Værløse covers offices and clinics around the station and the companies in the business district towards Kirke Værløse. We clean early in the morning or in the evening with the same team every time.',
  },
  hareskov: {
    da: 'Vi tilbyder også erhvervsrengøring i Hareskov for klinikker, liberale erhverv og mindre kontorer omkring stationen. Fast skema, tydelige aftaler og diskret personale.',
    en: 'We also offer commercial cleaning in Hareskov for clinics, professional practices and small offices around the station. A fixed schedule, clear agreements and discreet staff.',
  },
  soeborg: {
    da: 'Erhvervsrengøring i Søborg dækker butikker og klinikker langs Søborg Hovedgade samt kontorer og liberale erhverv i bydelen. Vi gør rent før eller efter jeres åbningstid med det samme team.',
    en: 'Commercial cleaning in Søborg covers the shops and clinics along Søborg Hovedgade as well as offices and professional practices in the district. We clean before or after your opening hours with the same team.',
  },
};

export const depth: Record<string, { da: DepthCopy; en: DepthCopy }> = {
  hjortekaer: {
    da: {
      heading: 'Privat kok i Hjortekær – middage i villakvarteret ved Dyrehaven',
      text: [
        'Hjortekær er et roligt villakvarter i Lyngby-Taarbæk Kommune, der ligger mellem Lundtofte og Jægersborg Dyrehave, med Fortunen lige mod syd. Her går turen før middagen ofte ind under Dyrehavens bøge, og mange af husene har stuer og haver med plads til både den lange middag og sommerens havefest.',
        'Vores kok, Wiktoria R., har 13+ års erfaring fra professionelle køkkener – bl.a. i Michelin-restauranter og som souschef i Folketinget. Hun planlægger menuen sammen med jer, køber ind og laver maden i jeres køkken, så alt serveres frisk. Ønsker I catering i Hjortekær til en større fest, tilpasser vi omfanget, og vin og servering kan aftales. Prisen aftales, før vi går i gang.',
      ],
      faq: [
        { q: 'Kommer jeres kok til Hjortekær og Fortunen?', a: 'Ja. Hjortekær og Fortunen hører til vores område i Lyngby-Taarbæk Kommune. Kokken laver maden hjemme hos jer og rydder op bagefter.' },
        { q: 'Kan I lave mad efter en tur i Dyrehaven?', a: 'Ja. Mange ønsker en sen frokost eller middag efter turen – fra et par varmende retter til en hel menu. Vi tilpasser tidspunkt og retter til jeres dag.' },
        { q: 'Hvad koster en privat kok i Hjortekær?', a: 'Det afhænger af menu, antal gæster, og om I ønsker vin og servering. Vi har ingen faste pakker – prisen aftales med jer på forhånd.' },
      ],
    },
    en: {
      heading: 'Private chef in Hjortekær – dinners in the villa quarter by the Dyrehaven',
      text: [
        'Hjortekær is a quiet villa neighbourhood in Lyngby-Taarbæk Municipality, set between Lundtofte and the Jægersborg Dyrehave deer park, with Fortunen just to the south. A walk under the Dyrehaven beeches often comes before dinner here, and many of the houses have living rooms and gardens with room for both a long dinner and a summer garden party.',
        'Our chef, Wiktoria R., has 13+ years of experience in professional kitchens – including Michelin-starred restaurants and as sous-chef at the Danish Parliament. She plans the menu with you, does the shopping and cooks in your kitchen, so everything is served fresh. If you would like catering in Hjortekær for a bigger party, we adapt the scope, and wine and service can be arranged. The price is agreed before we start.',
      ],
      faq: [
        { q: 'Will your chef come to Hjortekær and Fortunen?', a: 'Yes. Hjortekær and Fortunen are part of our area in Lyngby-Taarbæk Municipality. The chef cooks at your home and clears up afterwards.' },
        { q: 'Can you cook after a walk in the Dyrehaven?', a: 'Yes. Many hosts like a late lunch or dinner after the walk – from a couple of warming courses to a full menu. We fit the timing and the dishes to your day.' },
        { q: 'What does a private chef cost in Hjortekær?', a: 'It depends on the menu, the number of guests and whether you would like wine and service. We have no fixed packages – the price is agreed with you in advance.' },
      ],
    },
  },
  troeroed: {
    da: {
      heading: 'Privat kok i Trørød – fra Trørød Torv til skovkanten',
      text: [
        'Trørød er en villaby i Rudersdal Kommune, der er vokset sammen med Vedbæk og Gammel Holte. Kvarteret samles om Trørød Torv, og mod nordøst ligger Trørød Skov og landstedet Frydenlund. Husene er for det meste parcelhuse og villaer med have – og det er her, mange holder den runde fødselsdag eller familiens konfirmation hjemme.',
        'Med en privat kok fra WiCare bliver maden lavet i jeres eget køkken af vores kok, Wiktoria R., der har 13+ års erfaring fra professionelle køkkener, herunder Michelin-restauranter og Folketinget, hvor hun var souschef. Hun sammensætter menuen med jer og tager hensyn til allergier og kostbehov. Til større selskaber tilbyder vi catering i Trørød med buffet eller serveret menu – omfang og pris aftales på forhånd.',
      ],
      faq: [
        { q: 'Dækker I Trørød (2950 Vedbæk)?', a: 'Ja. Trørød hører til vores faste område i Rudersdal Kommune – ligesom Vedbæk og Gammel Holte.' },
        { q: 'Kan I lave mad til en konfirmation i Trørød?', a: 'Ja. Vi laver konfirmationsfrokost eller -middag hjemme hos jer eller i et lokale efter jeres valg. Kontakt os gerne i god tid, da mange konfirmationer ligger på de samme weekender.' },
        { q: 'Kan maden tilpasses børn og gæster med allergier?', a: 'Ja. Fortæl os om børn, vegetarer, allergier og andre kostbehov, når vi planlægger menuen, så tager kokken højde for dem.' },
      ],
    },
    en: {
      heading: 'Private chef in Trørød – from Trørød Torv to the edge of the forest',
      text: [
        'Trørød is a villa town in Rudersdal Municipality that has grown together with Vedbæk and Gammel Holte. The neighbourhood centres on Trørød Torv, and to the north-east lie Trørød Forest and the Frydenlund country house. Most homes are detached houses and villas with gardens – and this is where many families hold the milestone birthday or the confirmation at home.',
        'With a private chef from WiCare, the food is cooked in your own kitchen by our chef, Wiktoria R., who has 13+ years of experience in professional kitchens, including Michelin-starred restaurants and the Danish Parliament, where she was sous-chef. She plans the menu with you and caters for allergies and dietary needs. For larger parties we offer catering in Trørød with a buffet or a served menu – scope and price are agreed in advance.',
      ],
      faq: [
        { q: 'Do you cover Trørød (2950 Vedbæk)?', a: 'Yes. Trørød is part of our regular area in Rudersdal Municipality – just like Vedbæk and Gammel Holte.' },
        { q: 'Can you cook for a confirmation in Trørød?', a: 'Yes. We cook a confirmation lunch or dinner at your home or at a venue of your choice. Do get in touch early, as many confirmations fall on the same weekends.' },
        { q: 'Can the food be adapted for children and guests with allergies?', a: 'Yes. Tell us about children, vegetarians, allergies and other dietary needs when we plan the menu, and the chef will take them into account.' },
      ],
    },
  },
  'gammel-holte': {
    da: {
      heading: 'Privat kok i Gammel Holte – middage nær Gl. Holtegaard',
      text: [
        'Gammel Holte er den oprindelige landsby, som Holte har sit navn efter, og i dag et roligt villaområde i Rudersdal Kommune mellem Øverød og Trørød. Her ligger Gl. Holtegaard med sin barokhave, der i dag er kunsthal, og den lille Kohave Skov ligger mellem Gammel Holte og Trørød. Det er en egn, hvor mange hellere inviterer gæsterne hjem end går ud.',
        'Vores kok, Wiktoria R., har 13+ års erfaring – bl.a. som souschef i Folketinget og i Michelin-restauranter. Hun laver maden hjemme hos jer, serverer efter aftale og kan sammensætte vin til menuen. Søger I catering i Gammel Holte til en større fest, laver vi også buffet og tapas til mange gæster. Der er ingen faste pakker; omfang og pris aftales med jer.',
      ],
      faq: [
        { q: 'Kommer kokken til Gammel Holte?', a: 'Ja. Gammel Holte (2840 Holte) hører til vores faste område i Rudersdal Kommune.' },
        { q: 'Kan I sammensætte vin til menuen?', a: 'Ja. Vi kan foreslå vin til retterne og stå for servering efter aftale.' },
        { q: 'Laver I mad til et jubilæum eller en rund fødselsdag?', a: 'Ja. Fra en siddende middag for få gæster til en buffet for mange – vi tilpasser menu og omfang til anledningen.' },
      ],
    },
    en: {
      heading: 'Private chef in Gammel Holte – dinners near Gl. Holtegaard',
      text: [
        'Gammel Holte is the original village that Holte takes its name from, and today a quiet villa area in Rudersdal Municipality between Øverød and Trørød. It is home to Gl. Holtegaard with its baroque garden, now an arts centre, while the small Kohave Forest lies between Gammel Holte and Trørød. It is the kind of place where people would rather invite guests home than go out.',
        'Our chef, Wiktoria R., has 13+ years of experience – including as sous-chef at the Danish Parliament and in Michelin-starred restaurants. She cooks at your home, serves by arrangement and can pair wine with the menu. If you are looking for catering in Gammel Holte for a bigger party, we also do buffets and tapas for many guests. There are no fixed packages; scope and price are agreed with you.',
      ],
      faq: [
        { q: 'Will the chef come to Gammel Holte?', a: 'Yes. Gammel Holte (2840 Holte) is part of our regular area in Rudersdal Municipality.' },
        { q: 'Can you pair wine with the menu?', a: 'Yes. We can suggest wine for the dishes and handle service by arrangement.' },
        { q: 'Do you cook for anniversaries and milestone birthdays?', a: 'Yes. From a seated dinner for a few guests to a buffet for many – we adapt the menu and scope to the occasion.' },
      ],
    },
  },
  oeveroed: {
    da: {
      heading: 'Privat kok i Øverød – middagen derhjemme ved Søllerød Sø',
      text: [
        'Øverød ligger på nordsiden af Søllerød Sø i Holte, med Rude Skov mod vest og Søllerød Naturpark mod øst. Kvarteret er præget af villaer på store grunde, og naturen lige uden for døren gør det oplagt at samle familie og venner hjemme – til middag i stuen eller frokost i haven.',
        'Vores kok, Wiktoria R., kommer hjem til jer og laver maden fra bunden i jeres køkken. Hun har 13+ års erfaring fra professionelle køkkener, herunder Michelin-restauranter og Folketinget, hvor hun var souschef. Menuen sammensættes ud fra sæsonens råvarer og jeres ønsker, og til større selskaber tilbyder vi catering i Øverød med buffet eller serveret menu. Prisen aftales, før vi går i gang.',
      ],
      faq: [
        { q: 'Kommer kokken også til Øverød?', a: 'Ja. Øverød hører til 2840 Holte og til vores faste område i Rudersdal Kommune.' },
        { q: 'Kan I lave frokost i haven til en sommerfest?', a: 'Ja. Vi kan servere udendørs – fra tapas og buffet til en siddende frokost. Detaljerne aftaler vi med jer på forhånd.' },
        { q: 'Hvad koster en privat kok i Øverød?', a: 'Det afhænger af menuen, antallet af gæster, og om I ønsker vin og servering. Vi har ingen faste pakker – prisen aftales altid med jer på forhånd.' },
      ],
    },
    en: {
      heading: 'Private chef in Øverød – dinner at home by Lake Søllerød',
      text: [
        'Øverød lies on the north side of Lake Søllerød in Holte, with Rude Forest to the west and Søllerød Nature Park to the east. The area is made up of villas on large plots, and with nature right outside the door it is natural to gather family and friends at home – for dinner in the living room or lunch in the garden.',
        'Our chef, Wiktoria R., comes to your home and cooks from scratch in your kitchen. She has 13+ years of experience in professional kitchens, including Michelin-starred restaurants and the Danish Parliament, where she was sous-chef. The menu is built around seasonal produce and your wishes, and for larger parties we offer catering in Øverød with a buffet or a served menu. The price is agreed before we start.',
      ],
      faq: [
        { q: 'Will the chef come to Øverød as well?', a: 'Yes. Øverød belongs to 2840 Holte and to our regular area in Rudersdal Municipality.' },
        { q: 'Can you serve lunch in the garden for a summer party?', a: 'Yes. We can serve outdoors – from tapas and buffets to a seated lunch. We agree the details with you in advance.' },
        { q: 'What does a private chef cost in Øverød?', a: 'It depends on the menu, the number of guests and whether you would like wine and service. We have no fixed packages – the price is always agreed with you in advance.' },
      ],
    },
  },
  hoesterkoeb: {
    da: {
      heading: 'Privat kok i Høsterkøb – fester i landsbyen ved Rude Skov',
      text: [
        'Høsterkøb er en lille, gammel landsby i Rudersdal Kommune, der mod syd grænser op til Rude Skov og mod nord til åbne marker. Mange af de gamle gårde og landsteder er bevaret, og Høsterkøb Kirke er tegnet af arkitekten Ulrik Plesner. Med god plads både inde og ude er det oplagt at holde de store fester hjemme.',
        'Vores kok, Wiktoria R., har 13+ års erfaring fra professionelle køkkener – bl.a. i Michelin-restauranter og som souschef i Folketinget. Hun planlægger menuen sammen med jer, fra en middag i flere retter til en buffet for hele familien, og kan stå for vin og servering. Mad ud af huset betyder hos os, at maden laves frisk i jeres eget køkken og serveres, når I er klar. Catering i Høsterkøb aftales altid med jer – både omfang og pris.',
      ],
      faq: [
        { q: 'Kommer jeres kok til Høsterkøb?', a: 'Ja. Høsterkøb ligger i Rudersdal Kommune og hører til det område nord for København, vi dækker.' },
        { q: 'Kan I lave mad til et bryllup eller en stor havefest?', a: 'Ja. Vi aftaler menu, antal gæster, vin og servering med jer i god tid før dagen.' },
        { q: 'Hvad koster en privat kok til en fest i Høsterkøb?', a: 'Prisen afhænger af menu, antal gæster, og om I ønsker vin og servering. Der er ingen faste pakker – vi aftaler prisen med jer, før vi går i gang.' },
      ],
    },
    en: {
      heading: 'Private chef in Høsterkøb – celebrations in the village by Rude Forest',
      text: [
        'Høsterkøb is a small, old village in Rudersdal Municipality, bordered by Rude Forest to the south and open fields to the north. Many of the old farms and country houses survive, and Høsterkøb Church was designed by the architect Ulrik Plesner. With plenty of space indoors and out, it is a natural place to hold the big celebrations at home.',
        'Our chef, Wiktoria R., has 13+ years of experience in professional kitchens – including Michelin-starred restaurants and as sous-chef at the Danish Parliament. She plans the menu with you, from a dinner of several courses to a buffet for the whole family, and can handle wine and service. With us, the food is cooked fresh in your own kitchen and served when you are ready. Catering in Høsterkøb is always agreed with you – both scope and price.',
      ],
      faq: [
        { q: 'Will your chef come to Høsterkøb?', a: 'Yes. Høsterkøb is in Rudersdal Municipality and part of the area north of Copenhagen that we cover.' },
        { q: 'Can you cater a wedding or a big garden party?', a: 'Yes. We agree the menu, the number of guests, wine and service with you well before the day.' },
        { q: 'What does a private chef cost for a party in Høsterkøb?', a: 'It depends on the menu, the number of guests and whether you would like wine and service. There are no fixed packages – we agree the price with you before we start.' },
      ],
    },
  },
  blovstroed: {
    da: {
      heading: 'Privat kok i Blovstrød – familiefester i villabyen ved Allerød',
      text: [
        'Blovstrød er en lille villaby i Allerød Kommune, lige øst for Lillerød og Kongevejen. Af den gamle landsby er den romanske Blovstrød Kirke og gadekæret tilbage, og omkring dem ligger villaveje med haver, hvor der er plads til både den runde fødselsdag og sommerfesten. Ejnars Sti fører gående og cyklister videre mod Allerød Station.',
        'Vores kok, Wiktoria R., kommer hjem til jer og laver maden på stedet. Hun har 13+ års erfaring fra professionelle køkkener, bl.a. i Michelin-restauranter og som souschef i Folketinget. Uanset om I ønsker en middag i flere retter eller catering i Blovstrød til en større familiefest, sammensætter vi menuen med jer, og prisen aftales på forhånd.',
      ],
      faq: [
        { q: 'Kommer kokken også til Blovstrød?', a: 'Ja. Blovstrød (3450 Allerød) hører til vores område nord for København.' },
        { q: 'Kan menuen passe til både børn og voksne?', a: 'Ja. Vi kan lave en børnevenlig udgave af retterne eller en separat børnemenu – fortæl os, hvor mange børn der kommer.' },
        { q: 'Laver I mad til konfirmationer i Blovstrød?', a: 'Ja. Konfirmationsfrokost eller -middag hjemme hos jer eller i et lokale efter jeres valg. Ring gerne i god tid.' },
      ],
    },
    en: {
      heading: 'Private chef in Blovstrød – family parties in the villa town by Allerød',
      text: [
        'Blovstrød is a small villa town in Allerød Municipality, just east of Lillerød and Kongevejen. The Romanesque Blovstrød Church and the village pond are what remain of the old village, and around them are residential streets with gardens that have room for both a milestone birthday and a summer party. The Ejnars Sti path leads walkers and cyclists on towards Allerød Station.',
        'Our chef, Wiktoria R., comes to your home and cooks on site. She has 13+ years of experience in professional kitchens, including Michelin-starred restaurants and as sous-chef at the Danish Parliament. Whether you would like a dinner of several courses or catering in Blovstrød for a bigger family party, we plan the menu with you, and the price is agreed in advance.',
      ],
      faq: [
        { q: 'Will the chef come to Blovstrød too?', a: 'Yes. Blovstrød (3450 Allerød) is part of our area north of Copenhagen.' },
        { q: 'Can the menu suit both children and adults?', a: 'Yes. We can make a child-friendly version of the dishes or a separate children’s menu – just tell us how many children are coming.' },
        { q: 'Do you cook for confirmations in Blovstrød?', a: 'Yes. A confirmation lunch or dinner at your home or at a venue of your choice. Do call early.' },
      ],
    },
  },
  lynge: {
    da: {
      heading: 'Privat kok i Lynge – middage og fester mellem landsby og skov',
      text: [
        'Lynge i den vestlige del af Allerød Kommune er vokset sammen med nabolandsbyen Uggeløse. Lynge Kirke er en romansk landsbykirke med kalkmalerier fra Isefjordsværkstedet, og Uggeløse Skov er en del af Buresø-skovene. Her er der ofte god plads både inde og ude – og mange holder gerne bryllupper, jubilæer og sommerfester hjemme.',
        'Vores kok, Wiktoria R., har 13+ års erfaring fra professionelle køkkener, herunder Michelin-restauranter og Folketinget, hvor hun var souschef. Hun laver maden frisk i jeres køkken – fra frokostbuffet til en middag i flere retter – og kan stå for vin og servering. Catering i Lynge planlægges sammen med jer, og omfang og pris aftales på forhånd.',
      ],
      faq: [
        { q: 'Kommer kokken helt ud til Lynge og Uggeløse?', a: 'Ja. Lynge og Uggeløse ligger i Allerød Kommune og hører til det område nord for København, vi dækker.' },
        { q: 'Kan I lave mad til et bryllup på en landejendom?', a: 'Ja. Vi aftaler menu, antal gæster, vin og servering med jer i god tid og tilpasser os de køkkenforhold, der er på stedet.' },
        { q: 'Hvad koster catering i Lynge?', a: 'Det afhænger af menu, antal gæster, og om I ønsker vin og servering. Vi har ingen faste pakker – prisen aftales altid med jer på forhånd.' },
      ],
    },
    en: {
      heading: 'Private chef in Lynge – dinners and parties between village and forest',
      text: [
        'Lynge, in the western part of Allerød Municipality, has grown together with the neighbouring village of Uggeløse. Lynge Church is a Romanesque village church with wall paintings by the Isefjord workshop, and Uggeløse Forest is part of the Buresø woodlands. There is often plenty of room indoors and out here – and many people like to hold weddings, anniversaries and summer parties at home.',
        'Our chef, Wiktoria R., has 13+ years of experience in professional kitchens, including Michelin-starred restaurants and the Danish Parliament, where she was sous-chef. She cooks fresh in your kitchen – from a lunch buffet to a dinner of several courses – and can handle wine and service. Catering in Lynge is planned together with you, and scope and price are agreed in advance.',
      ],
      faq: [
        { q: 'Will the chef come all the way out to Lynge and Uggeløse?', a: 'Yes. Lynge and Uggeløse are in Allerød Municipality and part of the area north of Copenhagen that we cover.' },
        { q: 'Can you cater a wedding at a country property?', a: 'Yes. We agree the menu, the number of guests, wine and service with you well in advance and adapt to the kitchen facilities on site.' },
        { q: 'What does catering cost in Lynge?', a: 'It depends on the menu, the number of guests and whether you would like wine and service. We have no fixed packages – the price is always agreed with you in advance.' },
      ],
    },
  },
  vaerloese: {
    da: {
      heading: 'Privat kok i Værløse – fra Kirke Værløse til søerne',
      text: [
        'Værløse ligger i Furesø Kommune mellem Farum Sø mod nord og Søndersø mod syd og er omgivet af skov på tre sider. Den gamle landsby Kirke Værløse med sin kirke og sine gamle huse er næsten vokset sammen med den moderne by, der voksede op omkring Værløse Station. Villaerne og haverne gør det nemt at samle familien hjemme.',
        'Vores kok, Wiktoria R., har 13+ års erfaring – bl.a. som souschef i Folketinget og i Michelin-restauranter. Hun sammensætter menuen med jer og står i køkkenet, mens I er sammen med gæsterne. Søger I catering i Værløse til en større fest, laver vi også buffet og tapas, og vin og servering kan aftales. Prisen aftales, før vi går i gang.',
      ],
      faq: [
        { q: 'Kommer jeres kok til Værløse og Kirke Værløse?', a: 'Ja. Hele 3500 Værløse hører til vores område – også Kirke Værløse og Hareskov.' },
        { q: 'Laver I mad til konfirmationer i Værløse?', a: 'Ja. Vi laver konfirmationsfrokost eller -middag hjemme hos jer eller i et lokale efter jeres valg. Kontakt os gerne i god tid.' },
        { q: 'Kan I tage hensyn til vegetarer og allergier?', a: 'Ja. Menuen tilpasses vegetarer, allergier og andre kostbehov – fortæl os om dem, når vi planlægger.' },
      ],
    },
    en: {
      heading: 'Private chef in Værløse – from Kirke Værløse to the lakes',
      text: [
        'Værløse lies in Furesø Municipality between Farum Lake to the north and Søndersø to the south, and is surrounded by forest on three sides. The old village of Kirke Værløse, with its church and old houses, has almost merged with the modern town that grew up around Værløse Station. The villas and gardens make it easy to bring the family together at home.',
        'Our chef, Wiktoria R., has 13+ years of experience – including as sous-chef at the Danish Parliament and in Michelin-starred restaurants. She plans the menu with you and runs the kitchen while you spend time with your guests. If you are looking for catering in Værløse for a bigger party, we also do buffets and tapas, and wine and service can be arranged. The price is agreed before we start.',
      ],
      faq: [
        { q: 'Will your chef come to Værløse and Kirke Værløse?', a: 'Yes. All of 3500 Værløse is part of our area – including Kirke Værløse and Hareskov.' },
        { q: 'Do you cook for confirmations in Værløse?', a: 'Yes. We cook a confirmation lunch or dinner at your home or at a venue of your choice. Do get in touch early.' },
        { q: 'Can you cater for vegetarians and allergies?', a: 'Yes. The menu is adapted for vegetarians, allergies and other dietary needs – just tell us about them when we plan.' },
      ],
    },
  },
  hareskov: {
    da: {
      heading: 'Privat kok i Hareskov – villabyen i skoven',
      text: [
        'Hareskov – eller Hareskovby – er en villaby i Furesø Kommune, der voksede op omkring Hareskov Station på den gamle Slangerupbane og i dag er omgivet af Hareskoven på flere sider. Mange af vejene er opkaldt efter planter og blomster, og flere af de ældste villaer er store, herskabelige huse. Det er rammen om middage, hvor gæsterne gerne må blive længe.',
        'Vores kok, Wiktoria R., har 13+ års erfaring fra professionelle køkkener, herunder Michelin-restauranter og Folketinget, hvor hun var souschef. Hun planlægger menuen med jer, køber ind og laver maden på stedet – og rydder op, inden hun går. Til større selskaber tilbyder vi catering i Hareskov med buffet eller serveret menu; omfang og pris aftales på forhånd.',
      ],
      faq: [
        { q: 'Dækker I Hareskov?', a: 'Ja. Hareskov hører til 3500 Værløse i Furesø Kommune, som vi dækker – ligesom Værløse og Kirke Værløse.' },
        { q: 'Kan I lave en menu i flere retter?', a: 'Ja. Kokken laver alt fra en enkel middag til en menu i flere retter, sammensat efter jeres ønsker og sæsonens råvarer.' },
        { q: 'Hvad koster en privat kok i Hareskov?', a: 'Det afhænger af menu, antal gæster, og om I ønsker vin og servering. Vi har ingen faste pakker – prisen aftales med jer, før vi går i gang.' },
      ],
    },
    en: {
      heading: 'Private chef in Hareskov – the villa town in the forest',
      text: [
        'Hareskov – or Hareskovby – is a villa town in Furesø Municipality that grew up around Hareskov Station on the old Slangerup line and is now surrounded by the Hareskoven forest on several sides. Many of its roads are named after plants and flowers, and several of the oldest villas are large, stately houses. It is the setting for dinners where guests are welcome to stay late.',
        'Our chef, Wiktoria R., has 13+ years of experience in professional kitchens, including Michelin-starred restaurants and the Danish Parliament, where she was sous-chef. She plans the menu with you, does the shopping and cooks on site – and clears up before she leaves. For larger parties we offer catering in Hareskov with a buffet or a served menu; scope and price are agreed in advance.',
      ],
      faq: [
        { q: 'Do you cover Hareskov?', a: 'Yes. Hareskov belongs to 3500 Værløse in Furesø Municipality, which we cover – just like Værløse and Kirke Værløse.' },
        { q: 'Can you cook a menu of several courses?', a: 'Yes. The chef cooks everything from a simple dinner to a menu of several courses, built around your wishes and seasonal produce.' },
        { q: 'What does a private chef cost in Hareskov?', a: 'It depends on the menu, the number of guests and whether you would like wine and service. We have no fixed packages – the price is agreed with you before we start.' },
      ],
    },
  },
  soeborg: {
    da: {
      heading: 'Privat kok i Søborg – middagen derhjemme i villakvarteret',
      text: [
        'Søborg er en bydel i Gladsaxe Kommune med villaveje, rækkehuse og Søborg Hovedgade som handelsgade. Navnet stammer fra Søborghus, der lå ved den østlige ende af det, der i dag er Utterslev Mose – et fredet grønt område med søer og stier. Mange holder her fødselsdage, konfirmationer og sommerfester hjemme i haven.',
        'Vores kok, Wiktoria R., har 13+ års erfaring fra professionelle køkkener – bl.a. i Michelin-restauranter og som souschef i Folketinget. Hun kommer hjem til jer, laver maden fra bunden og serverer efter aftale. Søger I catering i Søborg til et større selskab, kan vi lave buffet, tapas eller en serveret menu; omfang og pris aftales med jer på forhånd.',
      ],
      faq: [
        { q: 'Kommer jeres kok til Søborg (2860)?', a: 'Ja. Søborg ligger lige op ad vores faste område i Gentofte Kommune og hører til de bydele, vi dækker.' },
        { q: 'Kan I lave mad til en firmafest eller reception i Søborg?', a: 'Ja. Vi laver mad til receptioner, firmafester og møder – på kontoret eller et sted efter jeres valg. Menu og omfang aftales med jer.' },
        { q: 'Hvad koster en privat kok i Søborg?', a: 'Det afhænger af menu, antal gæster, og om I ønsker vin og servering. Vi har ingen faste pakker – prisen aftales altid med jer, før vi går i gang.' },
      ],
    },
    en: {
      heading: 'Private chef in Søborg – dinner at home in the villa quarter',
      text: [
        'Søborg is a district of Gladsaxe Municipality with residential streets, townhouses and Søborg Hovedgade as its shopping street. Its name comes from Søborghus, which stood at the eastern end of what is now Utterslev Mose – a protected green area of lakes and paths. Many people here hold birthdays, confirmations and summer parties at home in the garden.',
        'Our chef, Wiktoria R., has 13+ years of experience in professional kitchens – including Michelin-starred restaurants and as sous-chef at the Danish Parliament. She comes to your home, cooks from scratch and serves by arrangement. If you are looking for catering in Søborg for a larger party, we can do a buffet, tapas or a served menu; scope and price are agreed with you in advance.',
      ],
      faq: [
        { q: 'Will your chef come to Søborg (2860)?', a: 'Yes. Søborg borders our regular area in Gentofte Municipality and is one of the districts we cover.' },
        { q: 'Can you cater a company party or a reception in Søborg?', a: 'Yes. We cook for receptions, company parties and meetings – at your office or a venue of your choice. Menu and scope are agreed with you.' },
        { q: 'What does a private chef cost in Søborg?', a: 'It depends on the menu, the number of guests and whether you would like wine and service. We have no fixed packages – the price is always agreed with you before we start.' },
      ],
    },
  },
};

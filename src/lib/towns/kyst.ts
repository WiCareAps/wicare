// Town pages added Dec 2026 (owner: "add all rich areas in all Copenhagen and the rich suburbs around Copenhagen").
// Merged into the lists in src/lib/areas.ts. Same shapes as the original 22 towns.
// Region: the Øresund coast north of Rungsted (Fredensborg + Helsingør municipalities).
// Landmarks web-verified Dec 2026 (Wikipedia, VisitDenmark, Naturstyrelsen, Bolius). No prices, dates,
// distances or population figures — and only owner-confirmed claims about WiCare.
import type { Area, DepthCopy } from '../areas';

export const towns: Area[] = [
  {
    slug: 'nivaa',
    name: 'Nivå',
    postal: '2990',
    municipality: 'Fredensborg',
    geo: [55.934, 12.506],
    nearby: ['rungsted', 'humlebaek', 'fredensborg'],
    da: {
      intro: 'Ud over privat kok og catering tilbyder WiCare rengøring, havepleje og byggeopgaver i Nivå – til villaerne nær kysten og husene i de rolige kvarterer inde i byen.',
      body: 'Mellem lystbådehavnen og parken ved Nivaagaards Malerisamling ligger mange huse med store haver, der skal passes året rundt. Vi tager os af den faste rengøring, hækken og plænen eller en større opgave i haven – efter en aftale, der passer til jeres hjem. Humlebæk og Rungsted dækkes også.',
    },
    en: {
      intro: 'Alongside our private chef and catering, WiCare offers cleaning, garden care and construction work in Nivå – for the villas near the coast and the homes in the quieter streets further inland.',
      body: 'Between the marina and the park around the Nivaagaard Collection lie many homes with large gardens that need looking after all year round. We handle the regular cleaning, the hedge and the lawn or a bigger project in the garden – under an agreement that suits your home. Humlebæk and Rungsted are covered too.',
    },
  },
  {
    slug: 'humlebaek',
    name: 'Humlebæk',
    postal: '3050',
    municipality: 'Fredensborg',
    geo: [55.962, 12.527],
    nearby: ['nivaa', 'espergaerde', 'fredensborg'],
    da: {
      intro: 'I Humlebæk tilbyder WiCare rengøring, havepleje og byggeopgaver som supplement til privat kok og catering – til husene langs Gl. Strandvej og villakvartererne længere inde i byen.',
      body: 'Langs Gl. Strandvej og omkring Sletten Havn har mange af husene store haver, der kræver løbende pasning. Vi samler rengøring, havearbejde og byggeopgaver i én aftale med et fast team, så du kun har én kontakt. Nivå og Espergærde dækkes også.',
    },
    en: {
      intro: 'In Humlebæk, WiCare offers cleaning, garden care and construction work alongside our private chef and catering – for the houses along Gl. Strandvej and the residential streets further inland.',
      body: 'Along Gl. Strandvej and around Sletten Harbour, many homes have large gardens that need regular care. We bring cleaning, gardening and construction work together in one agreement with a dedicated team, so you have just one contact. Nivå and Espergærde are covered too.',
    },
  },
  {
    slug: 'fredensborg',
    name: 'Fredensborg',
    postal: '3480',
    municipality: 'Fredensborg',
    geo: [55.975, 12.406],
    nearby: ['humlebaek', 'nivaa', 'hoersholm'],
    da: {
      intro: 'I Fredensborg tilbyder WiCare rengøring, havepleje og byggeopgaver ved siden af vores private kok og catering – til husene i slotsbyen og villaerne ud mod Esrum Sø.',
      body: 'Fra de ældre huse tæt på Fredensborg Slot til nyere villaer med god plads omkring sig hjælper vi med fast rengøring, vedligeholdelse af haven og større byggeopgaver. Det hele samles i én aftale med ét fast team. Humlebæk og Nivå dækkes også.',
    },
    en: {
      intro: 'In Fredensborg, WiCare offers cleaning, garden care and construction work alongside our private chef and catering – for the homes in the palace town and the villas towards Lake Esrum.',
      body: 'From the older houses close to Fredensborg Palace to newer villas with plenty of space around them, we help with regular cleaning, garden maintenance and larger construction projects. It all comes together in one agreement with one dedicated team. Humlebæk and Nivå are covered too.',
    },
  },
  {
    slug: 'espergaerde',
    name: 'Espergærde',
    postal: '3060',
    municipality: 'Helsingør',
    geo: [55.994, 12.557],
    nearby: ['snekkersten', 'humlebaek', 'hellebaek'],
    da: {
      intro: 'I Espergærde tilbyder WiCare rengøring, havepleje og byggeopgaver som supplement til privat kok og catering – til villaerne langs Strandvejen, husene i Mørdrup og Tibberup og de ældre huse tæt på havnen.',
      body: 'Mellem skoven Egebæksvang og Espergærde Havn ligger mange huse med haver, der skal passes, og ældre bygninger, der skal vedligeholdes. Vi tilbyder fast rengøring, havearbejde og byggeopgaver – samlet i én aftale med et fast team. Snekkersten og Humlebæk dækkes også.',
    },
    en: {
      intro: 'In Espergærde, WiCare offers cleaning, garden care and construction work alongside our private chef and catering – for the villas along Strandvejen, the homes in Mørdrup and Tibberup and the older houses near the harbour.',
      body: 'Between Egebæksvang forest and Espergærde Harbour there are many homes with gardens to look after and older buildings to maintain. We offer regular cleaning, gardening and construction work – all in one agreement with a dedicated team. Snekkersten and Humlebæk are covered too.',
    },
  },
  {
    slug: 'snekkersten',
    name: 'Snekkersten',
    postal: '3070',
    municipality: 'Helsingør',
    geo: [56.006, 12.591],
    nearby: ['espergaerde', 'hellebaek', 'humlebaek'],
    da: {
      intro: 'I Snekkersten tilbyder WiCare rengøring, havepleje og byggeopgaver ud over vores private kok og catering – til villaerne langs Strandvejen og de nationalromantiske huse i Ny Snekkersten.',
      body: 'Mange af husene i Snekkersten har en alder, der kræver lidt ekstra omtanke – både når der gøres rent, og når haven og bygningerne skal vedligeholdes. Vi tager os af den faste rengøring, haven og byggeopgaverne efter én samlet aftale med et fast team. Espergærde og Hellebæk dækkes også.',
    },
    en: {
      intro: 'In Snekkersten, WiCare offers cleaning, garden care and construction work in addition to our private chef and catering – for the villas along Strandvejen and the National Romantic houses of Ny Snekkersten.',
      body: 'Many of the houses in Snekkersten have some age to them, which calls for a little extra thought – both when cleaning and when the garden and buildings need maintaining. We take care of the regular cleaning, the garden and the construction work under one combined agreement with a dedicated team. Espergærde and Hellebæk are covered too.',
    },
  },
  {
    slug: 'hellebaek',
    name: 'Hellebæk',
    postal: '3150',
    municipality: 'Helsingør',
    geo: [56.069, 12.556],
    nearby: ['hornbaek', 'snekkersten', 'espergaerde'],
    da: {
      intro: 'I Hellebæk og Ålsgårde tilbyder WiCare rengøring, havepleje og byggeopgaver ved siden af vores private kok og catering – til helårshuse og sommerhuse mellem skoven og kysten.',
      body: 'Med Teglstrup Hegn på den ene side og kysten på den anden ligger mange huse på grunde med træer, hække og skrænter, der skal passes. Vi klarer den faste rengøring – også i sommerhuset før og efter sæsonen – samt havearbejde og byggeopgaver efter én aftale. Hornbæk og Snekkersten dækkes også.',
    },
    en: {
      intro: 'In Hellebæk and Ålsgårde, WiCare offers cleaning, garden care and construction work alongside our private chef and catering – for year-round homes and summer houses between the forest and the coast.',
      body: 'With Teglstrup Hegn forest on one side and the coast on the other, many homes sit on plots with trees, hedges and slopes that need looking after. We handle the regular cleaning – including the summer house before and after the season – as well as gardening and construction work under one agreement. Hornbæk and Snekkersten are covered too.',
    },
  },
  {
    slug: 'hornbaek',
    name: 'Hornbæk',
    postal: '3100',
    municipality: 'Helsingør',
    geo: [56.091, 12.457],
    nearby: ['hellebaek', 'espergaerde', 'snekkersten'],
    da: {
      intro: 'I Hornbæk tilbyder WiCare rengøring, havepleje og byggeopgaver som supplement til vores private kok og catering – til helårshuse og sommerhuse i byen og ud mod Hornbæk Plantage.',
      body: 'Mange sommerhuse i Hornbæk bruges i perioder og skal være klar, når familien eller gæsterne kommer. Vi tilbyder rengøring før og efter et ophold, pasning af haven og byggeopgaver – samlet i én aftale med et fast team. Hellebæk og Espergærde dækkes også.',
    },
    en: {
      intro: 'In Hornbæk, WiCare offers cleaning, garden care and construction work alongside our private chef and catering – for year-round homes and summer houses in town and out towards Hornbæk Plantage.',
      body: 'Many summer houses in Hornbæk are used for part of the year and need to be ready when the family or guests arrive. We offer cleaning before and after a stay, garden care and construction work – all in one agreement with a dedicated team. Hellebæk and Espergærde are covered too.',
    },
  },
];

// Private chef & catering hero intro per town (shown first on /omraader/[slug]).
export const dining: Record<string, { da: string; en: string }> = {
  nivaa: {
    da: 'Privat kok i Nivå – til middagen i villaen nær lystbådehavnen, konfirmationen eller fødselsdagen med hele familien. Vores kok laver maden i dit køkken og tilpasser menuen til dine gæster.',
    en: 'Private chef in Nivå – for dinner in a villa near the marina, a confirmation or a birthday with the whole family. Our chef cooks in your kitchen and adapts the menu to your guests.',
  },
  humlebaek: {
    da: 'Privat kok i Humlebæk – til middagen med udsigt over Øresund, sommerfesten i haven eller selskabet efter en dag på Louisiana. Vi sammensætter menuen med dig og laver maden på stedet.',
    en: 'Private chef in Humlebæk – for a dinner overlooking the Øresund, a summer party in the garden or a gathering after a day at Louisiana. We design the menu with you and cook on site.',
  },
  fredensborg: {
    da: 'Catering og privat kok i Fredensborg – til middagen i villaen, havefesten tæt på Esrum Sø eller familiens store fejring. Vores kok laver maden frisk på stedet.',
    en: 'Catering and a private chef in Fredensborg – for dinner in your villa, a garden party near Lake Esrum or a big family celebration. Our chef cooks everything fresh on site.',
  },
  espergaerde: {
    da: 'Privat kok i Espergærde til middagen i huset ved Strandvejen, jubilæet eller sommerfesten i haven. Vi laver maden i dit køkken, serverer efter aftale og rydder op, når gæsterne er gået.',
    en: 'Private chef in Espergærde for dinner in a house on Strandvejen, an anniversary or a summer party in the garden. We cook in your kitchen, serve by arrangement and clear up once the guests have gone.',
  },
  snekkersten: {
    da: 'Privat kok i Snekkersten – middagen for to, middagsselskabet i villaen eller sommerfesten tæt på havnen. Vores kok laver fine dining hjemme hos dig, så du kan nyde aftenen med dine gæster.',
    en: 'Private chef in Snekkersten – a dinner for two, a dinner party in your villa or a summer party near the harbour. Our chef cooks fine dining in your home, so you can enjoy the evening with your guests.',
  },
  hellebaek: {
    da: 'Privat kok i Hellebæk og Ålsgårde – til middagen i huset ved skoven, sommerfesten i haven eller weekenden i sommerhuset. Vi sammensætter menuen med dig og laver maden i dit køkken.',
    en: 'Private chef in Hellebæk and Ålsgårde – for dinner in a house by the forest, a summer party in the garden or a weekend at the summer house. We design the menu with you and cook in your kitchen.',
  },
  hornbaek: {
    da: 'Privat kok i Hornbæk – middagen i sommerhuset, festen i villaen eller en lang sommeraften tæt på stranden. Vores kok laver maden på stedet, så I kan blive siddende ved bordet.',
    en: 'Private chef in Hornbæk – dinner at the summer house, a party in your villa or a long summer evening near the beach. Our chef cooks on site, so you can stay at the table.',
  },
};

// Commercial cleaning ("erhvervsrengøring") paragraph per town.
export const business: Record<string, { da: string; en: string }> = {
  nivaa: {
    da: 'Erhvervsrengøring i Nivå dækker klinikker, kontorer og liberale erhverv i byen. Vi aftaler frekvens og tidspunkt med jer, så rengøringen passer ind i jeres hverdag – med det samme team fra gang til gang.',
    en: 'Commercial cleaning in Nivå covers clinics, offices and professional practices in town. We agree the frequency and timing with you so cleaning fits around your day – with the same team from visit to visit.',
  },
  humlebaek: {
    da: 'Vi løser også erhvervsrengøring i Humlebæk – for kontorer, klinikker og de mindre virksomheder i erhvervskvarteret ved Bakkegårdsvej. Rengøringen lægges, når den forstyrrer mindst, og I har det samme team hver gang.',
    en: 'We also handle commercial cleaning in Humlebæk – for offices, clinics and the smaller companies in the business quarter on Bakkegårdsvej. Cleaning is scheduled when it disturbs you least, and you have the same team every time.',
  },
  fredensborg: {
    da: 'Erhvervsrengøring i Fredensborg omfatter kontorer, klinikker og butikker i bymidten tæt på slottet. Vi arbejder uden om jeres åbningstider og aftaler et fast skema med jer.',
    en: 'Commercial cleaning in Fredensborg covers offices, clinics and shops in the town centre near the palace. We work around your opening hours and agree a fixed schedule with you.',
  },
  espergaerde: {
    da: 'Erhvervsrengøring i Espergærde dækker butikker, klinikker og kontorer – bl.a. omkring Espergærde Centret. Vi planlægger rengøringen efter jeres åbningstider og arbejder med faste teams og tydelige aftaler.',
    en: 'Commercial cleaning in Espergærde covers shops, clinics and offices – including around the Espergærde Centre. We plan cleaning around your opening hours and work with dedicated teams and clear agreements.',
  },
  snekkersten: {
    da: 'Vi løser også erhvervsrengøring i Snekkersten – for kontorer, klinikker og foreninger omkring havnen og Strandvejen. Rengøringen planlægges uden for jeres travleste timer, efter en fast aftale.',
    en: 'We also handle commercial cleaning in Snekkersten – for offices, clinics and clubs around the harbour and Strandvejen. Cleaning is planned outside your busiest hours, on a fixed agreement.',
  },
  hellebaek: {
    da: 'Erhvervsrengøring i Hellebæk omfatter mindre kontorer, klinikker og liberale erhverv i Hellebæk og Ålsgårde. Vi kommer på faste tidspunkter, som vi aftaler med jer, og sender det samme team hver gang.',
    en: 'Commercial cleaning in Hellebæk covers small offices, clinics and professional practices in Hellebæk and Ålsgårde. We come at set times agreed with you and send the same team every time.',
  },
  hornbaek: {
    da: 'Vi løser også erhvervsrengøring i Hornbæk – for butikker, spisesteder og kontorer i byen og ved havnen samt udlejere af feriehuse, der har brug for rengøring mellem gæsterne. Tidspunkterne aftales efter jeres sæson.',
    en: 'We also handle commercial cleaning in Hornbæk – for shops, eateries and offices in town and by the harbour, and for holiday-home owners who need cleaning between guests. Timing is agreed around your season.',
  },
};

// Local depth: unique local text (real, web-verified landmarks) + 3 FAQs per language.
export const depth: Record<string, { da: DepthCopy; en: DepthCopy }> = {
  nivaa: {
    da: {
      heading: 'Privat kok i Nivå – fejringer med plads til hele familien',
      text: [
        'Nivå ligger ud til Øresund med sin egen lystbådehavn, og inde i byen ligger Nivaagaards Malerisamling i en stor park. Mange af husene er bygget til familier, og det er her, man holder konfirmationen, den runde fødselsdag eller sommerfesten med børn, bedsteforældre og naboer.',
        'Vores kok, Wiktoria R., planlægger menuen sammen med jer og laver maden i jeres køkken – en buffet til den store familiefest eller en serveret middag i flere retter til en mindre kreds. Søger I catering i Nivå, tilpasser vi omfanget til antallet af gæster, tager hensyn til allergier og rydder op bagefter. Prisen aftales med jer, før vi går i gang.',
      ],
      faq: [
        { q: 'Kan I lave mad til en konfirmation i Nivå?', a: 'Ja. Fra en buffet til hele familien til en serveret frokost – hjemme hos jer eller i et selskabslokale. Fortæl os, hvor mange gæster I bliver, så tilpasser vi menu og omfang.' },
        { q: 'Kan menuen bygge på fisk og skaldyr?', a: 'Ja, hvis I ønsker det. Menuen sammensættes efter jeres smag og sæsonen, og vi kan lave et alternativ til gæster, der ikke spiser fisk.' },
        { q: 'Hvad koster catering i Nivå?', a: 'Det afhænger af menuen, antallet af gæster, og om I ønsker vin og servering. Vi har ingen faste pakker – prisen aftales med jer på forhånd.' },
      ],
    },
    en: {
      heading: 'Private chef in Nivå – celebrations with room for the whole family',
      text: [
        'Nivå faces the Øresund and has its own marina, and in town the Nivaagaard Collection sits in a large park. Many of the homes here are built for families, and this is where people hold the confirmation, the milestone birthday or the summer party with children, grandparents and neighbours.',
        'Our chef, Wiktoria R., plans the menu with you and cooks in your kitchen – a buffet for the big family party or a served dinner of several courses for a smaller circle. If you are looking for catering in Nivå, we scale it to the number of guests, cater for allergies and clean up afterwards. The price is agreed with you before we start.',
      ],
      faq: [
        { q: 'Can you cater a confirmation in Nivå?', a: 'Yes. From a buffet for the whole family to a served lunch – at your home or in a hired room. Tell us how many guests you expect and we will adapt the menu and scope.' },
        { q: 'Can the menu be built around fish and seafood?', a: 'Yes, if you would like that. The menu is put together around your taste and the season, and we can prepare an alternative for guests who do not eat fish.' },
        { q: 'What does catering cost in Nivå?', a: 'It depends on the menu, the number of guests and whether you would like wine and service. We have no fixed packages – the price is agreed with you in advance.' },
      ],
    },
  },
  humlebaek: {
    da: {
      heading: 'Privat kok i Humlebæk – middage mellem Louisiana og havnen',
      text: [
        'Humlebæk er kendt for Louisiana, kunstmuseet ved Øresund, og for husene langs Gl. Strandvej mellem Humlebæk Havn og Sletten Havn. Udsigten over vandet gør det oplagt at samle gæsterne derhjemme – til middagsselskabet, bryllupsdagen eller sommerfesten på terrassen.',
        'Vores kok, Wiktoria R., har 13+ års erfaring fra professionelle køkkener, bl.a. i Michelin-restauranter og som souschef i Folketinget. Hun laver en menu i flere retter i jeres køkken og kan stå for vin og servering efter aftale. Virksomheder i byen kan også bestille catering i Humlebæk til kundemiddage, receptioner og firmafester. Menu, omfang og pris aftales altid på forhånd.',
      ],
      faq: [
        { q: 'Kan I servere middagen ude på terrassen?', a: 'Ja. Vi kan servere udendørs, når vejret er til det, og vi aftaler på forhånd, hvordan vi gør, hvis middagen skal flyttes indenfor.' },
        { q: 'Laver I mad til kundemiddage og receptioner i Humlebæk?', a: 'Ja. Vi laver mad til kundemiddage, receptioner og firmafester – hos jer eller et sted efter jeres valg. Menu og omfang aftales med jer.' },
        { q: 'Hvad koster en privat kok i Humlebæk?', a: 'Det afhænger af menuen, antallet af gæster, og om I ønsker vin og servering. Vi har ingen faste pakker, og prisen aftales med jer, før vi går i gang.' },
      ],
    },
    en: {
      heading: 'Private chef in Humlebæk – dinners between Louisiana and the harbour',
      text: [
        'Humlebæk is known for Louisiana, the art museum on the Øresund, and for the houses along Gl. Strandvej between Humlebæk Harbour and Sletten Harbour. The view across the water makes it natural to gather guests at home – for a dinner party, a wedding anniversary or a summer party on the terrace.',
        'Our chef, Wiktoria R., has 13+ years of experience in professional kitchens, including Michelin-starred restaurants and as sous-chef at the Danish Parliament. She cooks a menu of several courses in your kitchen and can handle wine and service by arrangement. Local companies can also book catering in Humlebæk for client dinners, receptions and company parties. Menu, scope and price are always agreed in advance.',
      ],
      faq: [
        { q: 'Can you serve dinner out on the terrace?', a: 'Yes. We can serve outdoors when the weather allows, and we agree in advance what to do if dinner needs to move inside.' },
        { q: 'Do you cater client dinners and receptions in Humlebæk?', a: 'Yes. We cook for client dinners, receptions and company parties – at your premises or a venue of your choice. Menu and scope are agreed with you.' },
        { q: 'What does a private chef cost in Humlebæk?', a: 'It depends on the menu, the number of guests and whether you would like wine and service. We have no fixed packages, and the price is agreed with you before we start.' },
      ],
    },
  },
  fredensborg: {
    da: {
      heading: 'Privat kok i Fredensborg – fester i slotsbyen ved Esrum Sø',
      text: [
        'Fredensborg er vokset op omkring Fredensborg Slot, hvis slotshave skråner ned mod Esrum Sø. Byen har både fredede huse langs gaden op mod slottet og villakvarterer med god plads, og det er rammen om bryllupper, jubilæer og sommerfester, hvor gæsterne gerne bliver til sent.',
        'På den slags dage er en privat kok en stor hjælp: Vores kok, Wiktoria R., planlægger menuen med jer, laver maden på stedet og kan stå for vin og servering, så I kan være sammen med gæsterne. Vi laver også catering i Fredensborg til virksomheder – fx frokost til et møde eller firmaets julefrokost. Omfang og pris aftales med jer på forhånd.',
      ],
      faq: [
        { q: 'Kan I lave maden, hvis festen holdes i et telt i haven?', a: 'Ja. Maden kan laves i jeres køkken og serveres i teltet. Fortæl os om forholdene på stedet, så planlægger vi menuen derefter.' },
        { q: 'Laver I julefrokost for virksomheder i Fredensborg?', a: 'Ja. Firmajulefrokost på arbejdspladsen eller et sted efter jeres valg – menu og omfang aftales med jer. December er travl, så ring gerne i god tid.' },
        { q: 'Kan I lave både frokost og aftensmad til en fest, der varer hele dagen?', a: 'Ja, det kan vi aftale. Fortæl os om dagens program, så sammensætter vi retterne, så de passer til hvert tidspunkt.' },
      ],
    },
    en: {
      heading: 'Private chef in Fredensborg – celebrations in the palace town by Lake Esrum',
      text: [
        'Fredensborg grew up around Fredensborg Palace, whose gardens slope down to Lake Esrum. The town has listed houses along the street leading up to the palace as well as spacious residential areas, and it is the setting for weddings, anniversaries and summer parties where the guests like to stay late.',
        'On days like these a private chef makes all the difference: our chef, Wiktoria R., plans the menu with you, cooks on site and can handle wine and service, so you can spend the day with your guests. We also offer catering in Fredensborg for companies – for example lunch for a meeting or the company Christmas lunch. Scope and price are agreed with you in advance.',
      ],
      faq: [
        { q: 'Can you cook if the party is held in a marquee in the garden?', a: 'Yes. The food can be cooked in your kitchen and served in the marquee. Tell us about the setting, and we will plan the menu accordingly.' },
        { q: 'Do you cater company Christmas lunches in Fredensborg?', a: 'Yes. A company Christmas lunch at your workplace or a venue of your choice – menu and scope are agreed with you. December gets busy, so do call early.' },
        { q: 'Can you cook both lunch and dinner for an all-day celebration?', a: 'Yes, that can be arranged. Tell us the programme for the day, and we will plan dishes to suit each part of it.' },
      ],
    },
  },
  espergaerde: {
    da: {
      heading: 'Privat kok i Espergærde – fra havnen til villahaven',
      text: [
        'Espergærde har Espergærde Havn og de gamle fiskerhuse ved Strandvejen ud mod Øresund og skoven Egebæksvang som nabo mod nord. Mange af husene har haver med plads til et langt bord, og her holder familier både studenterfesten, sølvbrylluppet og sommerens havefest derhjemme.',
        'Med en privat kok fra WiCare får I en menu, der passer til anledningen – fra tapas og buffet til en serveret middag. Vores kok, Wiktoria R., laver maden på stedet og kan stå for servering efter aftale. Bestiller I mad ud af huset hos os, bliver maden lavet frisk i jeres eget køkken, og vi rydder op, inden vi går. Menu, omfang og pris aftales med jer på forhånd.',
      ],
      faq: [
        { q: 'Kan I lave mad til en studenterfest?', a: 'Ja. Vi kan lave en menu, der passer til en fest med både unge gæster og familien – fx buffet eller tapas. Omfanget aftaler vi med jer.' },
        { q: 'Kan I hjælpe med at planlægge selve festen?', a: 'Ja. Ud over maden kan vi hjælpe med at planlægge forløbet – fra tidsplan til servering og vin. Fortæl os, hvad I ønsker, så aftaler vi rammerne.' },
        { q: 'Hvad koster en privat kok i Espergærde?', a: 'Prisen afhænger af menu, antal gæster, og om I ønsker vin og servering. Der er ingen faste pakker – vi aftaler prisen med jer på forhånd.' },
      ],
    },
    en: {
      heading: 'Private chef in Espergærde – from the harbour to the villa garden',
      text: [
        'Espergærde has its harbour and the old fishermen’s houses on Strandvejen facing the Øresund, with Egebæksvang forest as its neighbour to the north. Many of the homes have gardens with room for a long table, and families here host the graduation party, the silver wedding and the summer garden party at home.',
        'With a private chef from WiCare you get a menu that suits the occasion – from tapas and buffets to a served dinner. Our chef, Wiktoria R., cooks on site and can handle service by arrangement. The food is cooked fresh in your own kitchen, and we clean up before we leave. Menu, scope and price are agreed with you in advance.',
      ],
      faq: [
        { q: 'Can you cater a graduation party?', a: 'Yes. We can put together a menu for a party with both young guests and the family – a buffet or tapas, for example. We agree the scope with you.' },
        { q: 'Can you help plan the party itself?', a: 'Yes. Beyond the food, we can help plan the running order – from the timetable to service and wine. Tell us what you have in mind and we will agree the details.' },
        { q: 'What does a private chef cost in Espergærde?', a: 'It depends on the menu, the number of guests and whether you would like wine and service. There are no fixed packages – we agree the price with you in advance.' },
      ],
    },
  },
  snekkersten: {
    da: {
      heading: 'Privat kok i Snekkersten – middage i de gamle villaer ved Øresund',
      text: [
        'Snekkersten er en tidligere fiskerby med lystbådehavn og en sandstrand med badebro. Bag Strandvejen ligger Ny Snekkersten med mange villaer i nationalromantisk stil – og flere af dem har spisestuer, der er som skabt til et rigtigt middagsselskab.',
        'Vores kok, Wiktoria R., har 13+ års erfaring fra professionelle køkkener, herunder Michelin-restauranter og Folketinget, hvor hun var souschef. Hun planlægger menuen efter jeres køkken og anledningen, laver maden på stedet og serverer ved bordet efter aftale. Til virksomheder og foreninger laver vi også catering i Snekkersten – fx til receptioner og jubilæer. Prisen aftales med jer, før vi går i gang.',
      ],
      faq: [
        { q: 'Laver I mad til en reception eller et jubilæum i en forening?', a: 'Ja. Vi laver mad til receptioner og jubilæer – i jeres lokaler eller et sted efter jeres valg. Menu, omfang og pris aftales med jer.' },
        { q: 'Kan menuen følge årstiden?', a: 'Ja. Kokken sammensætter menuen efter sæsonens råvarer og jeres ønsker – fx lette retter om sommeren og mere fyldige retter om vinteren.' },
        { q: 'Hvad koster en privat kok i Snekkersten?', a: 'Det afhænger af menu, antal gæster, og om I ønsker vin og servering. Vi har ingen faste pakker, og prisen aftales altid på forhånd.' },
      ],
    },
    en: {
      heading: 'Private chef in Snekkersten – dinners in the old villas by the Øresund',
      text: [
        'Snekkersten is a former fishing village with a marina and a sandy beach with a bathing jetty. Behind Strandvejen lies Ny Snekkersten, with many villas in the National Romantic style – and several have dining rooms that seem made for a proper dinner party.',
        'Our chef, Wiktoria R., has 13+ years of experience in professional kitchens, including Michelin-starred restaurants and the Danish Parliament, where she was sous-chef. She plans the menu around your kitchen and the occasion, cooks on site and serves at the table by arrangement. For companies and clubs we also offer catering in Snekkersten – for receptions and anniversaries, for example. The price is agreed with you before we start.',
      ],
      faq: [
        { q: 'Do you cater receptions or anniversaries for clubs and associations?', a: 'Yes. We cook for receptions and anniversaries – at your premises or a venue of your choice. Menu, scope and price are agreed with you.' },
        { q: 'Can the menu follow the seasons?', a: 'Yes. The chef builds the menu around seasonal produce and your wishes – lighter dishes in summer and heartier ones in winter, for example.' },
        { q: 'What does a private chef cost in Snekkersten?', a: 'It depends on the menu, the number of guests and whether you would like wine and service. We have no fixed packages, and the price is always agreed in advance.' },
      ],
    },
  },
  hellebaek: {
    da: {
      heading: 'Privat kok i Hellebæk – middage mellem skov og kyst',
      text: [
        'Hellebæk er vokset sammen med Ålsgårde og ligger på en smal stribe mellem kysten og skoven Teglstrup Hegn. Lige ved byen ligger Hellebæk Kohave, hvor kvæg græsser på de åbne arealer, og mange af husene har store, grønne grunde – både helårshuse og sommerhuse.',
        'Uanset om middagen holdes i villaen eller i sommerhuset, kommer vores kok, Wiktoria R., til jer og laver maden på stedet. Hun planlægger menuen efter sæsonen og jeres ønsker – fra en enkel sommermiddag til en menu i flere retter med vin til hver ret. Søger I catering i Hellebæk til en større fest, tilpasser vi omfanget og aftaler prisen med jer på forhånd.',
      ],
      faq: [
        { q: 'Kommer I også til Ålsgårde?', a: 'Ja. Hellebæk og Ålsgårde hører til det område langs kysten, vi dækker. Fortæl os adressen og datoen, når I kontakter os.' },
        { q: 'Kan vi få en vinmenu til middagen?', a: 'Ja. Vi kan sammensætte vin til hver ret efter aftale – fortæl os, hvad I kan lide, når vi planlægger menuen.' },
        { q: 'Hvordan booker vi en privat kok i Hellebæk?', a: 'Ring eller skriv til os med dato, antal gæster og anledning. Så aftaler vi menu, omfang og pris, før noget er endeligt.' },
      ],
    },
    en: {
      heading: 'Private chef in Hellebæk – dinners between forest and coast',
      text: [
        'Hellebæk has grown together with Ålsgårde and lies on a narrow strip between the coast and Teglstrup Hegn forest. Right by the town is Hellebæk Kohave, where cattle graze the open land, and many homes sit on large, green plots – year-round houses and summer houses alike.',
        'Whether dinner is held in the villa or at the summer house, our chef, Wiktoria R., comes to you and cooks on site. She plans the menu around the season and your wishes – from a simple summer supper to a menu of several courses with wine for each one. If you need catering in Hellebæk for a larger party, we scale it to the occasion and agree the price with you in advance.',
      ],
      faq: [
        { q: 'Do you also come to Ålsgårde?', a: 'Yes. Hellebæk and Ålsgårde are part of the stretch of coast we cover. Just give us the address and date when you get in touch.' },
        { q: 'Can we have wine paired with the dinner?', a: 'Yes. We can pair wine with each course by arrangement – tell us what you enjoy when we plan the menu.' },
        { q: 'How do we book a private chef in Hellebæk?', a: 'Call or message us with the date, the number of guests and the occasion. We then agree the menu, scope and price before anything is confirmed.' },
      ],
    },
  },
  hornbaek: {
    da: {
      heading: 'Privat kok i Hornbæk – sommerhusmiddage tæt på stranden',
      text: [
        'Hornbæk er kendt for sine eftertragtede sommerhuse, den brede sandstrand og havnen, og øst for byen ligger Hornbæk Plantage med stier ned til vandet. Hertil kommer familier for at holde ferie, weekender og fester – og mange vil hellere holde middagen i huset end lede efter et ledigt bord.',
        'Vores kok, Wiktoria R., laver maden i sommerhusets køkken – fra en uformel sommermiddag til en menu i flere retter – og planlægger efter det udstyr, der er i huset. Med en privat kok i Hornbæk er indkøb, madlavning og oprydning klaret, så ferien kan handle om gæsterne. Til større fester laver vi også catering i Hornbæk; omfang og pris aftales med jer på forhånd.',
      ],
      faq: [
        { q: 'Kan kokken lave mad i vores sommerhus?', a: 'Ja. Vi planlægger menuen efter køkkenet i huset – fortæl os om komfur, ovn og plads, når vi aftaler detaljerne.' },
        { q: 'Kan I lave mad, hvis vi har lejet et feriehus?', a: 'Ja, så længe køkkenet må bruges. Vi aftaler adresse, dato og menu med jer på forhånd.' },
        { q: 'Hvad koster en privat kok i Hornbæk?', a: 'Det afhænger af menuen, antallet af gæster, og om I ønsker vin og servering. Der er ingen faste pakker – prisen aftales med jer, før vi går i gang.' },
      ],
    },
    en: {
      heading: 'Private chef in Hornbæk – summer-house dinners near the beach',
      text: [
        'Hornbæk is known for its sought-after summer houses, its broad sandy beach and its harbour, and east of town lies Hornbæk Plantage, with paths running down to the sea. Families come here for holidays, weekends and parties – and many would rather host dinner at the house than hunt for a free table.',
        'Our chef, Wiktoria R., cooks in the summer-house kitchen – from a relaxed summer supper to a menu of several courses – and plans around the equipment in the house. With a private chef in Hornbæk the shopping, cooking and clearing up are taken care of, so the holiday can be about your guests. For larger parties we also offer catering in Hornbæk; scope and price are agreed with you in advance.',
      ],
      faq: [
        { q: 'Can the chef cook in our summer house?', a: 'Yes. We plan the menu around the kitchen in the house – tell us about the hob, oven and space when we agree the details.' },
        { q: 'Can you cook if we have rented a holiday home?', a: 'Yes, as long as the kitchen may be used. We agree the address, date and menu with you in advance.' },
        { q: 'What does a private chef cost in Hornbæk?', a: 'It depends on the menu, the number of guests and whether you would like wine and service. There are no fixed packages – the price is agreed with you before we start.' },
      ],
    },
  },
};

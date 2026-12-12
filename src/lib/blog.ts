export interface BlogSection { h?: string; p: string }
export interface BlogContent {
  title: string;
  description: string;
  intro: string;
  sections: BlogSection[];
  cta: string;
}
export interface BlogPost {
  slug: string;
  date: string; // ISO
  category: string;
  readingMins: number;
  en: BlogContent;
  da: BlogContent;
}

export const posts: BlogPost[] = [
  {
    slug: "choosing-luxury-home-cleaning-north-copenhagen",
    date: "2026-02-04",
    category: "Cleaning",
    readingMins: 5,
    en: {
      title: "How to Choose a Trusted Luxury Home Cleaning Service in North Copenhagen",
      description: "A practical guide for homeowners in Hellerup, Gentofte and the Strandvej area on choosing a discreet, reliable, high-end cleaning service.",
      intro: "Inviting a cleaning team into your home is an act of trust. In the northern suburbs of Copenhagen, where privacy and standards matter, choosing the right partner is about far more than price. Here is what to look for.",
      sections: [
        { h: "Discretion comes first", p: "The best household services are invisible. Ask how a company protects your privacy, whether staff sign confidentiality agreements, and how they handle keys and access. A serious provider will have clear answers." },
        { h: "Vetted, consistent staff", p: "A rotating cast of unfamiliar faces is the opposite of trust. Look for a service that assigns a dedicated, background-checked team to your home so they learn your preferences and your space over time." },
        { h: "Clear scope, no pre-bundling", p: "Premium service means the work is defined around your home and your agreement, not forced into a fixed package. You should be able to choose exactly what you need and adjust it as life changes." },
        { h: "Respect for your belongings", p: "A professional team treats your home with care and will ask you to secure cash, jewellery and valuables before each visit. That honesty is a sign of a well-run business, not a red flag." },
        { h: "Reliability you can feel", p: "Punctuality, a quick response time, and the same standard on every visit are what separate a luxury service from an ordinary one. Ask about response times and how scheduling is handled." },
      ],
      cta: "WiCare provides discreet, white-glove cleaning for homes and businesses across the northern suburbs of Copenhagen. Call us to arrange a no-obligation visit.",
    },
    da: {
      title: "Sådan vælger du en betroet luksusrengøring nord for København",
      description: "En praktisk guide for boligejere i Hellerup, Gentofte og Strandvejsområdet til at vælge en diskret, pålidelig rengøringsservice i topklasse.",
      intro: "At invitere et rengøringsteam ind i dit hjem er et udtryk for tillid. I Københavns nordlige forstæder, hvor privatliv og standarder betyder noget, handler det rette valg om langt mere end pris. Her er, hvad du skal kigge efter.",
      sections: [
        { h: "Diskretion frem for alt", p: "De bedste husholdningsservices er usynlige. Spørg, hvordan virksomheden beskytter dit privatliv, om personalet underskriver fortrolighedsaftaler, og hvordan de håndterer nøgler og adgang. En seriøs udbyder har klare svar." },
        { h: "Godkendt og fast personale", p: "Skiftende ukendte ansigter er det modsatte af tillid. Vælg en service, der tildeler dit hjem et fast, baggrundstjekket team, så de lærer dine præferencer og dit hjem at kende over tid." },
        { h: "Klart omfang, intet forudbestemt", p: "Premium service betyder, at arbejdet defineres ud fra dit hjem og din aftale, ikke presses ned i en fast pakke. Du skal kunne vælge præcis det, du har brug for, og justere det, når livet ændrer sig." },
        { h: "Respekt for dine ejendele", p: "Et professionelt team behandler dit hjem med omhu og beder dig om at sikre kontanter, smykker og værdigenstande inden hvert besøg. Den ærlighed er tegn på en velsmurt forretning, ikke en advarsel." },
        { h: "Pålidelighed du kan mærke", p: "Punktlighed, hurtig svartid og den samme standard ved hvert besøg adskiller en luksusservice fra en almindelig. Spørg om svartider, og hvordan planlægning håndteres." },
      ],
      cta: "WiCare leverer diskret white-glove hjemmerengøring i hele Københavns nordlige forstæder. Ring til os for at aftale et uforpligtende besøg.",
    },
  },
  {
    slug: "hiring-private-chef-dinner-party-hellerup",
    date: "2026-02-18",
    category: "Private Dining & Catering",
    readingMins: 6,
    en: {
      title: "Hiring a Private Chef for a Dinner Party in Hellerup & Gentofte",
      description: "Everything you need to know about booking a private chef for an intimate dinner or celebration in the northern suburbs of Copenhagen.",
      intro: "A private chef turns an evening at home into something memorable, without the work or the cleanup. Whether it is an intimate dinner for two or a milestone celebration, here is how to get it right.",
      sections: [
        { h: "Start with the occasion", p: "A relaxed family dinner, a business evening, and a 30th birthday each call for a different menu and rhythm. Tell your chef the purpose, the number of guests, and the mood you want, and let the menu follow from there." },
        { h: "Talk about tastes and dietary needs", p: "The best private dining is personal. Share favourite ingredients, dishes to avoid, allergies and dietary preferences early so the chef can design a menu around your table rather than a fixed list." },
        { h: "Consider wine and flow", p: "Great food deserves thoughtful pairing and pacing. Discuss whether you would like wine suggestions, how many courses suit the evening, and when you would like to be at the table versus mingling." },
        { h: "Let them handle the rest", p: "A professional chef brings the ingredients, cooks in your kitchen, serves each course, and leaves the kitchen spotless. Your only job is to enjoy the evening with your guests." },
      ],
      cta: "Our chef, with 13+ years of experience including Michelin-starred restaurants and the Danish Parliament, brings private dining and catering to your home. Call us to plan your evening.",
    },
    da: {
      title: "Lej en privat kok til middagsselskabet i Hellerup og Gentofte",
      description: "Alt, du behøver at vide om at booke en privat kok til en intim middag eller fejring i Københavns nordlige forstæder.",
      intro: "En privat kok forvandler en aften derhjemme til noget mindeværdigt, uden arbejdet eller oprydningen. Uanset om det er en intim middag for to eller en stor fejring, er her, hvordan du gør det rigtigt.",
      sections: [
        { h: "Start med anledningen", p: "En afslappet familiemiddag, en forretningsaften og en 30-års fødselsdag kræver hver sin menu og rytme. Fortæl din kok formålet, antallet af gæster og den stemning, du ønsker, og lad menuen følge derfra." },
        { h: "Tal om smag og kostbehov", p: "Den bedste private spisning er personlig. Del yndlingsråvarer, retter der skal undgås, allergier og kostpræferencer tidligt, så kokken kan designe en menu omkring dit bord frem for en fast liste." },
        { h: "Overvej vin og forløb", p: "God mad fortjener gennemtænkt parring og tempo. Tal om, hvorvidt du ønsker vinforslag, hvor mange retter der passer til aftenen, og hvornår du vil sidde til bords kontra mingle." },
        { h: "Lad dem klare resten", p: "En professionel kok medbringer råvarerne, laver mad i dit køkken, serverer hver ret og efterlader køkkenet skinnende rent. Din eneste opgave er at nyde aftenen med dine gæster." },
      ],
      cta: "Vores kok med 13+ års erfaring, bl.a. fra Michelin-restauranter og Folketinget, bringer fine dining og catering hjem til dig. Ring til os for at planlægge din aften.",
    },
  },
  {
    slug: "strandvej-villa-maintenance-checklist",
    date: "2026-03-03",
    category: "Garden & Construction",
    readingMins: 5,
    en: {
      title: "The Strandvej Villa Maintenance Checklist",
      description: "A seasonal checklist for keeping a luxury villa in the northern suburbs of Copenhagen in immaculate condition all year round.",
      intro: "A beautiful home stays beautiful through steady, well-planned care. Use this seasonal checklist to keep a villa along the Strandvej coast in its best condition, with one trusted partner handling the details.",
      sections: [
        { h: "Spring: reset the garden", p: "As the season turns, prune, plant and tidy the garden, clear winter debris, and prepare terraces and outdoor furniture for the lighter months. Early attention sets up the whole year." },
        { h: "Summer: protect and maintain", p: "Keep planting watered, lawns trimmed, and exterior surfaces clean. It is also the right time for construction projects while the weather cooperates." },
        { h: "Autumn: prepare for weather", p: "Clear gutters, check drainage, and service anything that will face the colder months. A little maintenance now prevents costly surprises later." },
        { h: "Winter: keep things running", p: "Regular checks of the roof, gutters and outdoor areas, and quick repairs when needed, keep the property in good shape through the darkest months." },
      ],
      cta: "WiCare handles garden work, landscaping and construction projects across the northern suburbs of Copenhagen, with scope and price agreed with you. Call us to plan your project.",
    },
    da: {
      title: "Vedligeholdelsestjeklisten til Strandvejsvillaen",
      description: "En sæsonbestemt tjekliste til at holde en luksusvilla i Københavns nordlige forstæder i upåklagelig stand året rundt.",
      intro: "Et smukt hjem forbliver smukt gennem stabil, velplanlagt pleje. Brug denne sæsonbestemte tjekliste til at holde en villa langs Strandvejen i bedste stand, med én betroet partner til detaljerne.",
      sections: [
        { h: "Forår: nulstil haven", p: "Når sæsonen skifter, beskær, plant og ryd op i haven, fjern vinterens efterladenskaber, og gør terrasser og havemøbler klar til de lysere måneder. Tidlig opmærksomhed sætter hele året op." },
        { h: "Sommer: beskyt og vedligehold", p: "Hold beplantning vandet, græsplæner klippet og udvendige overflader rene. Det er også det rette tidspunkt til byggeprojekter, mens vejret er med dig." },
        { h: "Efterår: forbered til vejret", p: "Rens tagrender, tjek afvanding, og servicér alt, der skal stå over for de koldere måneder. Lidt vedligeholdelse nu forhindrer dyre overraskelser senere." },
        { h: "Vinter: hold tingene kørende", p: "Regelmæssige tjek af tag, tagrender og udearealer og hurtige reparationer efter behov holder ejendommen i god stand gennem de mørkeste måneder." },
      ],
      cta: "WiCare klarer havearbejde, anlæg og byggeprojekter i hele Københavns nordlige forstæder – omfang og pris aftales med dig. Ring til os for at planlægge dit projekt.",
    },
  },
  {
    slug: "what-to-expect-white-glove-cleaning",
    date: "2026-03-17",
    category: "Cleaning",
    readingMins: 4,
    en: {
      title: "What to Expect from a White-Glove Cleaning Service",
      description: "How a premium, white-glove cleaning service differs from standard cleaning, and what that means for your home.",
      intro: "Not all cleaning is the same. A white-glove service is defined by attention, consistency and care. Here is what that standard actually looks like in practice.",
      sections: [
        { h: "The details others miss", p: "White-glove cleaning means the corners, edges and surfaces that ordinary cleaning overlooks. It is a difference you notice the moment you walk in." },
        { h: "Products chosen with care", p: "A premium service selects products balanced for safety and effectiveness, suited to fine surfaces and materials, rather than a one-size-fits-all approach." },
        { h: "A team that knows your home", p: "Because the same vetted team returns each time, they learn your preferences, your materials, and the small things that make your home yours." },
        { h: "Quietly thorough", p: "The best service is discreet and unobtrusive. You should feel the result without ever feeling the disruption." },
      ],
      cta: "Experience the WiCare white-glove standard in your home or business. Call us to arrange a visit.",
    },
    da: {
      title: "Hvad du kan forvente af en white-glove rengøringsservice",
      description: "Hvordan en premium white-glove rengøringsservice adskiller sig fra almindelig rengøring, og hvad det betyder for dit hjem.",
      intro: "Al rengøring er ikke ens. En white-glove service defineres af opmærksomhed, konsistens og omhu. Her er, hvordan den standard faktisk ser ud i praksis.",
      sections: [
        { h: "Detaljerne andre overser", p: "White-glove rengøring betyder de hjørner, kanter og overflader, som almindelig rengøring overser. Det er en forskel, du bemærker i samme øjeblik, du træder ind." },
        { h: "Produkter valgt med omhu", p: "En premium service vælger produkter balanceret for sikkerhed og effektivitet, tilpasset fine overflader og materialer, frem for en universel tilgang." },
        { h: "Et team der kender dit hjem", p: "Fordi det samme godkendte team vender tilbage hver gang, lærer de dine præferencer, dine materialer og de små ting, der gør dit hjem til dit." },
        { h: "Stille grundighed", p: "Den bedste service er diskret og diskret. Du skal mærke resultatet uden nogensinde at mærke forstyrrelsen." },
      ],
      cta: "Oplev WiCares white-glove standard i dit hjem i hele Københavns nordlige forstæder. Ring til os for at aftale et besøg.",
    },
  },
  {
    slug: "hosting-intimate-private-dinner-at-home",
    date: "2026-03-31",
    category: "Private Dining & Catering",
    readingMins: 5,
    en: {
      title: "Hosting an Intimate Private Dinner at Home: A Host's Guide",
      description: "Simple ways to host a beautiful, relaxed private dinner at home, and where a private chef makes the difference.",
      intro: "The best dinners feel effortless for the host. With a little planning, and the right help in the kitchen, you can be fully present with your guests from the first glass to the last course.",
      sections: [
        { h: "Set the table early", p: "Lay the table, arrange flowers and set the lighting hours before guests arrive. Calm preparation sets the tone for the whole evening." },
        { h: "Keep the guest list intimate", p: "Smaller gatherings allow real conversation. For a private dinner at home, a tighter guest list almost always makes for a warmer evening." },
        { h: "Let the kitchen be handled", p: "When a private chef takes care of the menu, cooking and service, you are free to host rather than disappear into the kitchen between courses." },
        { h: "End unhurried", p: "Leave room after the meal for coffee, conversation and a relaxed close. The goal is an evening your guests remember, not a schedule to keep." },
      ],
      cta: "Our chef handles the menu, cooking and cleanup so you can simply host. Call us to plan your dinner.",
    },
    da: {
      title: "Sådan er du vært for en intim privat middag derhjemme",
      description: "Enkle måder at være vært for en smuk, afslappet privat middag derhjemme, og hvor en privat kok gør forskellen.",
      intro: "De bedste middage føles ubesværede for værten. Med lidt planlægning og den rette hjælp i køkkenet kan du være fuldt til stede med dine gæster fra første glas til sidste ret.",
      sections: [
        { h: "Dæk bordet tidligt", p: "Dæk bordet, arrangér blomster og indstil belysningen timer før gæsterne ankommer. Rolig forberedelse sætter tonen for hele aftenen." },
        { h: "Hold gæstelisten intim", p: "Mindre selskaber giver plads til rigtig samtale. Til en privat middag derhjemme giver en kortere gæsteliste næsten altid en varmere aften." },
        { h: "Lad køkkenet blive klaret", p: "Når en privat kok tager sig af menu, madlavning og servering, er du fri til at være vært frem for at forsvinde ud i køkkenet mellem retterne." },
        { h: "Slut i ro", p: "Giv plads efter måltidet til kaffe, samtale og en afslappet afslutning. Målet er en aften, dine gæster husker, ikke en tidsplan, der skal holdes." },
      ],
      cta: "Vores kok klarer menu, madlavning og oprydning, så du blot kan være vært. Ring til os for at planlægge din middag.",
    },
  },
  {
    slug: "preparing-your-home-for-a-cleaning-visit",
    date: "2026-04-14",
    category: "Cleaning",
    readingMins: 4,
    en: {
      title: "Preparing Your Home for a Cleaning Visit",
      description: "A few simple steps before your cleaning team arrives that protect your valuables and get the best result.",
      intro: "A great cleaning visit starts before the team arrives. A few minutes of preparation protects what matters to you and helps your team deliver the best possible result.",
      sections: [
        { h: "Secure valuables first", p: "Store cash, jewellery and other valuables in a safe, secured place before each visit. A trustworthy service will always ask you to do this, and it gives everyone peace of mind." },
        { h: "Clear the surfaces you care about", p: "Putting away fragile or personal items lets the team clean thoroughly without hesitation, and keeps the things you treasure exactly where you want them." },
        { h: "Share your priorities", p: "If certain rooms or details matter most this week, say so. A dedicated team adapts each visit to what your home needs right now." },
        { h: "Leave access clear", p: "Agree in advance how the team will enter and which areas are in scope, so the visit runs smoothly from the first minute." },
      ],
      cta: "WiCare makes every cleaning visit discreet, careful and tailored to your home. Call us to arrange your cleaning.",
    },
    da: {
      title: "Sådan forbereder du dit hjem til et rengøringsbesøg",
      description: "Få enkle trin, før dit rengøringsteam ankommer, som beskytter dine værdigenstande og giver det bedste resultat.",
      intro: "Et godt rengøringsbesøg starter, før teamet ankommer. Få minutters forberedelse beskytter det, der betyder noget for dig, og hjælper dit team med at levere det bedst mulige resultat.",
      sections: [
        { h: "Sikr værdigenstande først", p: "Opbevar kontanter, smykker og andre værdigenstande på et sikkert, aflåst sted inden hvert besøg. En troværdig service beder dig altid om dette, og det giver alle ro i sindet." },
        { h: "Ryd de overflader, du holder af", p: "At lægge skrøbelige eller personlige genstande væk lader teamet rengøre grundigt uden tøven og holder de ting, du værdsætter, præcis hvor du vil have dem." },
        { h: "Del dine prioriteter", p: "Hvis bestemte rum eller detaljer betyder mest denne uge, så sig det. Et fast team tilpasser hvert besøg til, hvad dit hjem har brug for lige nu." },
        { h: "Sørg for fri adgang", p: "Aftal på forhånd, hvordan teamet kommer ind, og hvilke områder der er omfattet, så besøget forløber gnidningsfrit fra første minut." },
      ],
      cta: "WiCares hjemmerengøring gør hvert besøg diskret, omhyggeligt og tilpasset dit hjem. Ring til os for at aftale din rengøring.",
    },
  },
  {
    slug: "why-discretion-matters-household-services",
    date: "2026-05-12",
    category: "Guide",
    readingMins: 5,
    en: {
      title: "Why Discretion Matters When Choosing Household Services",
      description: "For high-profile households in North Copenhagen, discretion is not a luxury but a requirement. Here is what it really means.",
      intro: "For many households in the northern suburbs of Copenhagen, privacy is not optional. Whoever you invite into your home should understand that, and prove it in how they work.",
      sections: [
        { h: "Privacy is part of the service", p: "True discretion means your home, your schedule and your life stay private. It should be built into how a company hires, trains and works, not added as an afterthought." },
        { h: "Trust is earned in the details", p: "How a team handles keys, access and your belongings tells you everything. Small, consistent acts of care are what build long-term trust." },
        { h: "Consistency over churn", p: "A dedicated team that returns to your home protects your privacy far better than a constant stream of new faces. Continuity is itself a form of discretion." },
        { h: "Quiet professionalism", p: "The best providers are present when you need them and invisible when you do not. That balance is the mark of a service built for discerning homes." },
      ],
      cta: "WiCare is built on discretion, precision and trust, serving the northern suburbs of Copenhagen. Call us to start a conversation.",
    },
    da: {
      title: "Hvorfor diskretion betyder noget, når du vælger hjemmeservice",
      description: "For profilerede husstande nord for København er diskretion ikke en luksus, men et krav. Her er, hvad det virkelig betyder.",
      intro: "For mange husstande i Københavns nordlige forstæder er privatliv ikke valgfrit. Den, du inviterer ind i dit hjem, bør forstå det og bevise det i måden, de arbejder på.",
      sections: [
        { h: "Privatliv er en del af servicen", p: "Ægte diskretion betyder, at dit hjem, din tidsplan og dit liv forbliver private. Det bør være indbygget i, hvordan en virksomhed ansætter, træner og arbejder, ikke tilføjet som en eftertanke." },
        { h: "Tillid opbygges i detaljerne", p: "Hvordan et team håndterer nøgler, adgang og dine ejendele fortæller dig alt. Små, konsekvente handlinger af omhu er det, der opbygger langvarig tillid." },
        { h: "Kontinuitet frem for udskiftning", p: "Et fast team, der vender tilbage til dit hjem, beskytter dit privatliv langt bedre end en konstant strøm af nye ansigter. Kontinuitet er i sig selv en form for diskretion." },
        { h: "Stille professionalisme", p: "De bedste udbydere er til stede, når du har brug for dem, og usynlige, når du ikke har. Den balance er kendetegnet for en service bygget til kræsne hjem." },
      ],
      cta: "WiCare er bygget på diskretion, præcision og tillid og betjener Københavns nordlige forstæder. Ring til os for at starte en samtale.",
    },
  },
  {
    slug: "hvad-koster-en-privat-kok",
    date: "2026-12-11",
    category: "Private Dining & Catering",
    readingMins: 5,
    en: {
      title: "What does a private chef cost? What drives the price",
      description: "Hiring a private chef north of Copenhagen: what's included and what drives the price – guests, courses, wine and date. The price is always agreed in advance.",
      intro: "What does a private chef cost? The honest answer is that it depends on your dinner: how many of you there are, how many courses you would like, which ingredients and wines go on the table, and which day it falls on. That is why we have no fixed packages or price lists. You tell us what you have in mind and receive a price agreed in advance, so you know exactly what it costs before you say yes. Here is what is included when you hire a private chef, what affects the price, and how to get an accurate quote.",
      sections: [
        { h: "What is included when you hire a private chef?", p: "A private chef comes to your home and cooks on site – unlike delivered catering, where the food arrives ready-made. With us it typically covers the whole evening: the menu is planned around your wishes, the season's produce and any allergies, the chef does the shopping, cooks in your kitchen and serves the courses to you and your guests. Wine pairing and extra serving staff can be arranged as needed, and afterwards the kitchen is cleaned up, so you are not left with the washing-up. At WiCare the cooking is done by our chef, Wiktoria R. She has 13+ years of experience in professional kitchens, including Michelin-starred restaurants and as sous-chef at the Danish Parliament (Folketinget)." },
        { h: "What drives the price of a private chef", p: "Because every dinner is put together from scratch, it is your concrete choices that determine the price – whether it is an intimate dinner at home or a larger party." },
        { p: "Number of guests and courses: more guests means more ingredients, more preparation and often more hands in the kitchen and at the table. The same goes for the number of courses: a few courses is a different job from a long menu with many small servings." },
        { p: "Ingredients: the season's Danish vegetables, fish and meat from good suppliers are the foundation, but if you choose, say, lobster, scallops or special cuts, you will notice it in the price. Conversely, a menu built around the best of the season can deliver a high level without becoming needlessly expensive." },
        { p: "Wine and service: if you would like a wine pairing with each course, the wine and the work of putting it together are part of the price. If you would rather serve wine from your own cellar, the menu can be planned around it. A larger party may need extra serving staff." },
        { p: "Date, location and equipment: in December, when Christmas lunches (julefrokost) are packed together, and on Friday and Saturday evenings, demand is highest, which can affect both the price and which dates are available. We work north of Copenhagen – in Gentofte, Lyngby-Taarbæk, Rudersdal, Hørsholm and Allerød – and the address is part of the planning. If extra plates, glasses, tables or kitchen equipment need to be arranged, that is included in the quote as well." },
        { h: "Private chef, restaurant or catering – which suits you?", p: "A restaurant is the obvious choice when you want to go out and nobody has to think about planning. In return, you order from a set menu, share the room with others and follow the restaurant's hours." },
        { p: "Traditional catering, where food is delivered ready-made, is practical for larger events where the food can sit on a buffet and may well be prepared in advance. Often you handle the plating, serving and clearing up yourselves." },
        { p: "A private chef brings the restaurant experience into your home: a menu created for your table, dishes cooked and served on the spot, and complete peace to be the hosts. It suits private dinners, birthdays and anniversaries, and companies that want to give clients or colleagues something special at the office. Which option gives you the most for your money depends on the size of the party and your level of ambition – which is why it makes sense to get a specific price before you decide." },
        { p: "To see how it works with us, read more about private dinners at wicare.vip/privat-kok/, parties and celebrations at wicare.vip/selskaber/ and corporate catering at wicare.vip/firmacatering/." },
        { h: "How to get an accurate quote", p: "The more we know, the more precise the price. When you get in touch, it helps to have the following ready: the occasion, the date and time, the expected number of guests, any allergies and dietary requirements, whether you would like wine pairing or extra serving staff, and what your kitchen is like – for example the number of hobs and ovens, and whether there is enough tableware for everyone. If you have a budget in mind, do mention it. The menu can then be tailored to it." },
        { h: "Frequently asked questions", p: "Short answers to common questions about private chef prices." },
        { h: "Do you have fixed prices or packages?", p: "No. Every dinner is different, so we put the menu and the price together based on your wishes. The price is always agreed with you in advance." },
        { h: "What is included in the price?", p: "We agree that together, and it is clear before you book. It typically covers menu planning, shopping for ingredients, cooking in your kitchen, serving and cleaning up. Wine pairing, extra staff and equipment are arranged as needed." },
        { h: "Can the menu be tailored to a set budget?", p: "Yes. Tell us your budget and we will suggest a menu that fits – for example with fewer courses or with the season's produce at its heart." },
        { h: "Can you cater for allergies and dietary requirements?", p: "Yes. Let us know about allergies, intolerances and, for example, vegetarian guests when you enquire, so the menu can be planned around them from the start." },
        { h: "How far in advance should we book?", p: "There is no fixed deadline, but the sooner the better – especially for December and for weekends. Give us a call to check whether your date is available." },
      ],
      cta: "Would you like to know what your dinner will cost? Call +45 52 72 11 02 or send a WhatsApp enquiry with the occasion, date and number of guests. We will then agree the menu and the price with you – for private dinners and catering north of Copenhagen.",
    },
    da: {
      title: "Hvad koster en privat kok? Det afgør prisen",
      description: "Lej en privat kok nord for København: se, hvad der er med, og hvad der afgør prisen – gæster, retter, vin og dato. Prisen aftales altid på forhånd.",
      intro: "Hvad koster en privat kok? Det ærlige svar er, at det afhænger af din middag: hvor mange I er, hvor mange retter I ønsker, hvilke råvarer og vine der skal på bordet, og hvilken dag det skal være. Derfor har vi ingen faste pakker eller prislister. Du fortæller, hvad du har i tankerne, og får en pris, der er aftalt på forhånd, så du ved, hvad det koster, før du siger ja. Her gennemgår vi, hvad der er med, når du lejer en privat kok, hvad der påvirker prisen, og hvordan du får et præcist tilbud.",
      sections: [
        { h: "Hvad er med, når du lejer en privat kok?", p: "En privat kok – eller kok ud af huset – kommer hjem til dig og laver maden på stedet. Det er noget andet end mad ud af huset, hvor maden leveres færdig. Hos os dækker det typisk hele aftenen: Menuen planlægges ud fra dine ønsker, sæsonens råvarer og eventuelle allergier, kokken køber ind, laver maden i dit køkken og serverer retterne for dig og dine gæster. Vinparring og ekstra serveringspersonale kan aftales efter behov, og bagefter bliver køkkenet ryddet op, så du ikke står med opvasken. Hos WiCare er det vores kok, Wiktoria R., der står for maden. Hun har 13+ års erfaring fra professionelle køkkener, bl.a. fra Michelin-restauranter og som souschef i Folketinget." },
        { h: "Det afgør prisen på en privat kok", p: "Fordi hver middag sammensættes fra bunden, er det dine konkrete valg, der bestemmer prisen – uanset om det er en intim middag derhjemme eller en større fest." },
        { p: "Antal gæster og retter: Flere gæster betyder flere råvarer, mere forberedelse og ofte flere hænder i køkkenet og ved bordet. Det samme gælder antallet af retter: Få retter er en anden opgave end en lang menu med mange små serveringer." },
        { p: "Råvarerne: Sæsonens danske grøntsager, fisk og kød fra gode leverandører er grundlaget, men vælger du fx hummer, kammuslinger eller særlige udskæringer, kan det mærkes i prisen. Omvendt kan en menu bygget på sæsonens bedste råvarer give et højt niveau uden at blive unødigt dyr." },
        { p: "Vin og servering: Ønsker du vinparring til hver ret, indgår vinen og arbejdet med at sammensætte den i prisen. Vil du hellere servere vin fra egen kælder, kan menuen tænkes sammen med den. Til et større selskab kan der være brug for ekstra serveringspersonale." },
        { p: "Dato, sted og udstyr: I december, hvor julefrokosterne ligger tæt, og på fredag- og lørdagsaftener er efterspørgslen størst, og det kan påvirke både prisen og hvilke datoer der er ledige. Vi arbejder nord for København – i Gentofte, Lyngby-Taarbæk, Rudersdal, Hørsholm og Allerød – og adressen indgår i planlægningen. Skal der skaffes ekstra service, glas, borde eller køkkenudstyr, kommer det også med i tilbuddet." },
        { h: "Privat kok, restaurant eller catering – hvad passer til dig?", p: "Restauranten er det oplagte valg, når I gerne vil ud, og ingen skal tænke på planlægning. Til gengæld vælger I fra et fast kort, deler lokalet med andre og følger restaurantens tider." },
        { p: "Traditionel catering – mad ud af huset – er praktisk til større arrangementer, hvor maden kan stå på en buffet og gerne må være lavet i forvejen. Ofte står I selv for anretning, servering og oprydning." },
        { p: "En privat kok giver restaurantoplevelsen hjemme hos jer: en menu lavet til netop jeres bord, retter tilberedt og serveret på stedet og fuld ro til at være værter. Det passer godt til private middage, fødselsdage og jubilæer og til virksomheder, der vil give kunder eller kolleger en særlig oplevelse i virksomheden. Hvad der giver mest for pengene, afhænger af selskabets størrelse og ambitionsniveau – derfor giver det mening at få en konkret pris, før I beslutter jer." },
        { p: "Vil du se, hvordan det foregår hos os, kan du læse mere om private middage på wicare.vip/privat-kok/, om fester og selskaber på wicare.vip/selskaber/ og om firmacatering på wicare.vip/firmacatering/." },
        { h: "Sådan får du et præcist tilbud", p: "Jo mere vi ved, jo mere præcis bliver prisen. Når du kontakter os, er det en god idé at have styr på anledningen, dato og tidspunkt, det forventede antal gæster, allergier og særlige kostbehov, om du ønsker vinparring eller ekstra serveringspersonale, og hvordan køkkenet ser ud – fx antal kogeplader og ovne, og om der er service nok til alle. Har du et budget i tankerne, så sig det gerne. Så kan menuen tilpasses efter det." },
        { h: "Ofte stillede spørgsmål", p: "Korte svar på typiske spørgsmål om privat kok og pris." },
        { h: "Har I faste priser eller pakker?", p: "Nej. Hver middag er forskellig, så vi sammensætter menu og pris ud fra dine ønsker. Prisen aftales altid med dig på forhånd." },
        { h: "Hvad er med i prisen?", p: "Det aftaler vi sammen, og det står klart, før du bestiller. Typisk omfatter det menuplanlægning, indkøb af råvarer, tilberedning i dit køkken, servering og oprydning. Vinparring, ekstra personale og udstyr aftales efter behov." },
        { h: "Kan menuen tilpasses et bestemt budget?", p: "Ja. Fortæl os dit budget, så foreslår vi en menu, der passer – fx med færre retter eller med sæsonens råvarer i centrum." },
        { h: "Kan I tage hensyn til allergier og kostbehov?", p: "Ja. Fortæl om allergier, intolerancer og fx vegetariske gæster, når du forespørger, så menuen kan planlægges efter det fra starten." },
        { h: "Hvor langt i forvejen skal man booke?", p: "Der er ingen fast frist, men jo før, jo bedre – især i december og til weekender. Ring og hør, om din dato er ledig." },
      ],
      cta: "Vil du vide, hvad din middag koster? Ring på +45 52 72 11 02, eller send en WhatsApp-forespørgsel med anledning, dato og antal gæster. Så aftaler vi menu og pris med dig – til private middage og catering nord for København.",
    },
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

// Danish labels for the (English) category keys shown on the blog.
export const categoryDa: Record<string, string> = {
  Cleaning: 'Rengøring',
  'Private Dining & Catering': 'Privat kok & catering',
  'Garden & Construction': 'Have & byggeri',
  Guide: 'Guide',
};

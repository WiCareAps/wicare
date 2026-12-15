# WiCare – changelog

Most recent first. Detailed technical history: `git log` on GitHub (`WiCareAps/wicare`).

## December 2026
- **15 Dec** – SEO step 1 (from the report "WiCare – SEO plan: what people search in our areas"): every town page now offers what people search with the town name – a "Mad ud af huset og catering i <by>" section (privat kok & mad ud af huset, catering til fester & selskaber, konfirmation, julefrokost) and a new **"Frokostordning og firmacatering i <by>"** section for companies (frokostordning, firmacatering, firmajulefrokost + nearby towns). Hero chips now say the food is made at the customer's place and we clean up. Local text + FAQ added for the last 7 original towns (Skovshoved, Ordrup, Sorgenfri, Taarbæk, Søllerød, Vedbæk, Rungsted) – all 45 town pages now have one. **/privat-kok/** title "Privat kok i København – lej en kok til middagen" and H1 "… i København og omegn". Landing pages' town lists now headed "Julefrokost / Fester & selskaber / Konfirmation i dit område". Town-page schema lists mad ud af huset, frokostordning and konfirmation; breadcrumb points to /omraader/.
- **13 Dec (evening)** – Homepage gallery and chef photo captions now say they are from WiCare's own events (owner confirmed).
- **13 Dec (later)** – **New homepage is live** (owner approved): the candle-lit 3D story ("Aftenen bliver til") in Danish and English (/ and /en/). Everything from the old homepage is still there – the same offers, links, phone/WhatsApp/email, the Christmas-lunch link (Sept–Dec), "Mød kokken", the areas map, "Sådan foregår det", the additional services (cleaning, garden & construction, commercial cleaning) and the EN/DK switch. Copy checked line by line against the existing site (no new claims). Backup of the previous site: branch `backup/live-2026-12-13` + zips in ~/Documents/Claude/WiCare/backups/.
- **13 Dec** – **45 areas** (was 22): Copenhagen (Østerbro, Nordhavn, Indre By, Christianshavn), Frederiksberg, Dragør, more north suburbs (Hjortekær, Søborg, Trørød, Gammel Holte, Øverød, Høsterkøb, Blovstrød, Lynge, Værløse, Hareskov) and the north coast (Nivå, Humlebæk, Fredensborg, Espergærde, Snekkersten, Hellebæk, Hornbæk) – each with its own text. New overview page **/omraader/**; the coast map now runs from Dragør to Hornbæk; the site now says "i København og omegn" instead of "nord for København". Demo v3: the 3D table is now warm and candlelit (walnut table, real shadows, tea lights) – see docs/REDESIGN-DEMO.md.
- **12 Dec** – Backup of the live site (branch `backup/live-2026-12-12` + zips). Research (luxury chef/catering sites, Awwwards 3D patterns, conversion audit) and a **3D scrollytelling homepage demo** on branch `demo` – preview https://demo-wicare.rutkowska-wiktoria.workers.dev/demo/ (not live). See docs/REDESIGN-DEMO.md.
- **11 Dec** – SEO audit (PageSpeed mobile 99/96/96/100 – technically fine; rankings are held back by missing Google Business Profile, reviews and directory listings). Fixed/added: town page titles now "Catering <town> – privat kok & mad ud af huset"; **2 new towns Vangede and Dyssegård** (22 in total); deeper local text + FAQ on 10 more towns; **/privat-kok/** got a proper H1, "Sådan foregår det" and an FAQ; new page **/frokostordning/**; new guide **"Hvad koster en privat kok?"** (no prices, factors only); shorter meta descriptions; brand names in the business data ("WiCare", "Wi Care"); contrast fixes; removed the ipapi.co country lookup (errors + privacy); Cloudflare Email Obfuscation switched off (it broke a script and hid the email from search engines and AI). Found: the CVR register lists WiCare as a **cleaning** company in **Karlslunde** – see TODO.

## November 2026
- **22 Nov** – More ways for clients to reach us and be found: **WhatsApp enquiry button** (opens WhatsApp with a ready message: occasion, date, guests, town – filled in per page); new page **/konfirmation/** (confirmation 2027); **English pages Google can index** – `/en/`, `/en/private-chef/`, `/en/corporate-catering/`, `/en/parties/`, `/en/christmas-lunch/` (with hreflang, EN/DK switch moves between them); **deeper local text + FAQ** on Jægersborg, Klampenborg, Holte, Gentofte and Kongens Lyngby; **Cloudflare Web Analytics** on (cookie-free, all visitors); privacy policy section 5 updated (statistics + WhatsApp).
- **18 Nov** – SEO & AI audit. New flagship page **/privat-kok/** (old `/services/the-table/` never got indexed → now forwards). Titles now keyword-first; town pages lead with "Catering & privat kok i …". Business data for Google/AI rewritten in Danish with the chef and all services; added `/llms.txt`. **Cloudflare now allows all AI crawlers/assistants** (was blocking them). **Bing Webmaster Tools** set up, sitemap + 29 URLs submitted. Repo moved to **WiCareAps/wicare**; publishing via Chrome upload + pull request (sandbox can't push).
- **9 Nov** – dreamhousegift.com (now a for-sale page): old sitemap removed from Search Console.
- **7 Nov** – Private dining page got its own title (no longer competing with the homepage). More indexing requests.
- **3–6 Nov** – **Repositioned the whole site as a private chef & catering business**: new chef hero, dining-first homepage, "Mød kokken" section (Wiktoria R., sous-chef at Folketinget, Michelin), cleaning/garden moved to "Øvrige services", town pages rewritten dining-first. New page **/selskaber/** (parties & celebrations); homepage third card made general instead of Christmas-only. GA4 key event `generate_lead` created.

## September 2026
- Call tracking: every phone/WhatsApp/email click is a GA4 lead; GTM fixed so page views are recorded (version 4).
- New landing pages **/julefrokost/** and **/firmacatering/**; seasonal Christmas banner (Sept–Dec).
- Business cleaning page **/erhvervsrengoering/** + commercial-cleaning sections on town pages (based on Search Console demand).
- **20 town pages** (Gentofte, Lyngby-Taarbæk, Rudersdal, Hørsholm, Allerød) + coast map "Hvor vi arbejder".
- Contact form removed (call-first); fake testimonials and "Why WiCare" removed; claims checked with the owner; opening hours removed; compact footer.
- Brand switched to navy + steel blue; fonts self-hosted (fixed a deploy failure).
- Redesign prototypes (4 bold variants) built on the `redesign` branch – not live.
- Dev/main workflow with automatic build check before anything goes live; Cloudflare preview Worker.

## July–August 2026
- Site audit, Google Search Console verified and sitemap submitted.
- GDPR cookie consent (Consent Mode v2), GTM + GA4.
- Email: hello@wicare.vip via Cloudflare Email Routing, DMARC/SPF/DKIM.
- Monthly automatic audit + email-forwarding check scheduled.

# WiCare – to-do list

Last updated: 15 Dec 2026. Tick items off (or delete them) as they're done.

## Owner – biggest impact first
- [ ] **Answer the 7 questions in the SEO report** (section 6 of "WiCare – SEO plan: what people search in our areas", 15 Dec 2026): prices ("fra … kr. pr. kuvert"?), booking lead time + minimum guests, invoice/EAN for companies, which occasions (weddings, receptions, birthdays, memorial gatherings), 3–4 sample menus from Wiktoria, does WiCare ever deliver food (e.g. frokostordning) or always cook on site, and whether to build separate erhvervsrengøring town pages. Step 2 of the SEO plan (standard town FAQ, price signal, menus, occasion pages) waits for these.
- [ ] **Ask every caller "How did you find us?"** – GA4 only sees visitors who accept cookies, so this is the only sure way to know if SEO brings clients.
- [ ] **Fix the CVR registration (virk.dk, MitID)**: WiCare ApS is registered with main industry **81.21.00 cleaning** and an address in **Karlslunde 2690**. Krak, De Gule Sider and Proff copy this, so the business shows up as a cleaning company south of Copenhagen. Add the secondary industry code **56.21.00 Event catering** (or make it the main one) and check the address. Then update the free Krak/De Gule Sider profile at opdater.krak.dk (category "Catering"/"Privat kok", website, phone).
- [ ] **Join 2–3 marketplaces** (free profiles; they take a commission per booking but rank #1 for "privat kok København" and are what AI assistants quote): ChefMe (chefme.dk), Take a Chef (takeachef.com), Chefmade (chef.chefmade.dk). TasteOwl (tasteowl.dk/bliv-partner) for catering.
- [ ] **Yelp + Trustpilot business profiles** (free). Yelp's "Top 10 Privat Kok Copenhagen" list has businesses with very few reviews – a few real reviews can get WiCare onto it.
- [ ] **Create a Google Business Profile** (business.google.com) – category "Caterer" / "Personal chef", service area = København og omegn (the 45 areas on /omraader/), phone, website, photos. This is the #1 source of local clients and of AI recommendations. When it exists, add its URL to `sameAs` in `src/app/layout.tsx`.
- [ ] **Collect Google reviews** from every happy client (send the review link by SMS/WhatsApp after each event). Only real reviews may go on the website.
- [ ] **Real photos of Wiktoria**: a portrait (chef whites) + 4–6 photos of her dishes. Save the originals in `~/Documents/Claude/WiCare/`. Replaces the AI-generated chef photos (homepage hero `hero-chef.webp`, `/privat-kok/` header `dining.webp`) and the "WR" monogram.
- [ ] **Make Instagram @wiki.foodie public** (or create a public business account) – then we link it from the site.
- [ ] **Align experience claim**: Instagram says "10+ years", the website says "13+". Pick one.
- [ ] **Directory listings** (same name/phone/website everywhere): Krak, De Gule Sider, Proff (auto from CVR – check it), Trustpilot, Bing Places, Apple Business Connect.
- [ ] Optional: **Google Ads** for "privat kok" / "catering <town>" – the only way to get clients immediately.
- [ ] Optional: **Cloudflare Crawler Hints** (Caching → Configuration) – tells Bing instantly when pages change; requires accepting Cloudflare's extra terms.

## Seasonal / dated reminders
- [ ] **January 2027**: replace the "Julefrokost" link in the header menu with "Fester & selskaber" (`src/components/Navbar.tsx`, label `t.nav.parties`). The seasonal banner hides itself automatically outside Sept–Dec.
- [ ] **Before Sept 2027**: change "2026" → "2027" in `src/lib/landings.ts` (julefrokost) and `src/components/sections/SeasonalBanner.tsx` (that text is also the Christmas-lunch pill in the new homepage hero).
- [ ] **After May 2027**: change "Konfirmation 2027" → "2028" in `src/lib/landings.ts` (konfirmation badge + the link on /selskaber/), and in January share /konfirmation/ (families book Jan–Feb for April–May).
- [ ] **~Mid-February 2027**: the GitHub access key on the Mac expires (90 days). Make a new fine-grained token and run `git remote set-url …` again (see PUBLISHING.md).
- [ ] Every 1st of the month: automatic Claude audits run (site audit 08:00, email-forwarding check 08:30) – read the report in `~/Documents/Claude/WiCare/`.

## Watch (Search Console / Bing, every 2–4 weeks)
- [x] ~~Is **/privat-kok/** indexed by Google yet?~~ Yes – indexed by 22 Nov 2026 (the old `/services/the-table/` never was).
- [ ] **New homepage (live 13 Dec 2026)**: try it on a real iPhone (Safari) and an Android phone – scroll the whole story, tap Call/WhatsApp, switch EN/DK. Tell Claude anything that feels slow or odd.
- [x] ~~Are the gallery photos from WiCare's own events?~~ Yes (owner, 13 Dec 2026) – captions now say "Fra vores arrangementer".
- [ ] **Mid-January 2027: re-check the SEO plan numbers** (Search Console, compare with the 15 Dec report): average position of the 16 "catering <town>" searches (today 9–38, only Jægersborg on page 1), "frokostordning <town>" (today 13–52), "privat kok københavn" (today ~37), clicks/month (today 8), first data for the 23 towns added 13 Dec.
- [ ] "erhvervsrengøring <town>" impressions will drop (titles now lead with catering) – expected; decide if that's OK.
- [ ] GA4 key event **generate_lead** (phone/WhatsApp/email clicks) – are real leads coming in? Ignore test leads with method = `test`.
- [ ] Bing Webmaster Tools → **AI Performance**: is Copilot citing wicare.vip?
- [ ] **Cloudflare Web Analytics** (enabled 22 Nov 2026, counts every visitor without cookies): Cloudflare → Analytics & Logs → Web Analytics → wicare.vip. Compare with GA4 to see real traffic.
- [ ] Are the **English pages** (`/en/…`) indexed, and do searches like "private chef copenhagen" show up? (Search Console → Pages / Performance, filter URL contains `/en/`.)
- [ ] GA4 `generate_lead` with method = `whatsapp`: is the new WhatsApp enquiry button being used?

## Nice-to-have ideas (not started)
- A short "Om kokken" page about Wiktoria (needs her photos/story).
- Real menu examples (only if Wiktoria wants – the old sample menu was removed on purpose).
- Local press pitch: "Former Folketinget sous-chef cooks dinner in homes north of Copenhagen" (TV2 Kosmopol, Villabyerne, Lokalavisen Rudersdal/Lyngby) – one article = a strong backlink and something AI assistants cite.
- English versions of more pages (town pages, FAQ, /konfirmation/) – today only home, private chef, corporate catering, parties and Christmas lunch have `/en/` URLs.

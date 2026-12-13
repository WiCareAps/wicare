# Redesign demo – "Aftenen bliver til" (Dec 2026)

> **Status 13 Dec 2026: approved and LIVE as the homepage** (/ and /en/). Code now lives in `src/components/home/`. Previous site backed up on branch `backup/live-2026-12-13` (+ zips). The sections below describe how it was built.

**Preview (not live, noindex):** https://demo-wicare.rutkowska-wiktoria.workers.dev/demo/
**Code:** branch `demo` (= `dev` + 3 commits) – `src/app/demo/` + package.json/package-lock.json.
**Backup of the live site before any redesign:** branch `backup/live-2026-12-12` (= main `576b0d3`) and two zips in `~/Documents/Claude/WiCare/backups/` (source + ready-to-host static site).

## What the demo is
A new homepage. A 3D place setting (navy charger with a brass rim, porcelain plate, silver cutlery, wine glass, candle, menu card) floats above a walnut dining table in a warm, candle-lit room and assembles itself as you scroll through the four real steps of a booking:
1. **Menuen** – the WiCare menu card turns to the visitor.
2. **Forberedelsen** – everything lands in place with "precision guides" (dashed lines), Michelin-style.
3. **Aftenen** – wine is poured, a silver cloche comes down and lifts: seared scallops, steam.
4. **Bagefter** – the camera rises to a calm overhead view ("I bliver siddende. Vi rydder op.").
5. **Finale** – the setting moves aside for Ring / WhatsApp.

Then the real sections follow: a proof strip (price agreed first · Danish quality produce · wine by arrangement · background-checked team), the 3 dining cards, Mød kokken, the coast map, the call section, one line for cleaning/garden, footer. Phones get a sticky "Ring | WhatsApp" bar instead of the floating button stack; the menu bar stays dark over the story and its button calls (tel:) instead of jumping to the bottom of the page.

## v3 – "make it realistic, not fake and cold" (13 Dec 2026)
- Warm light only: a 3000 K pendant over the table (soft, realistic shadows) + the candle (its own shadows on desktop) + tea lights in amber votives further down the table; reflections come from a warm "room" (lamps, other candles), not a blue studio.
- Oiled **walnut table** generated in code (irregular grain, pores, plank seams) instead of the dark blue mirror.
- Film-like colour (AgX tone mapping), contact shading (ambient occlusion), depth of field, soft bloom on flames.
- Cutlery is bent like real flatware; the spoon has a real bowl; wax glows near the flame; brass candle holder and charger rim.
- Page colours around the 3D are warm too: espresso black + champagne accents; the sections below stay navy (brand) with champagne accents.
- Also synced with the live site's new 45 areas / coast map.

## How it's built (and why it stays fast and findable)
- Next.js 15 (same site), **React Three Fiber 9 + drei 10 + three.js 0.170**, **GSAP ScrollTrigger** (one timeline scrubbed over the story) + **Lenis** smooth scroll.
- **No downloaded 3D models** – every object is generated in code (lathe profiles, extruded outlines, canvas textures with the site's own fonts). No licences, no asset files.
- All text is normal HTML that scrolls natively (Google/AI crawlers and screen readers read it); only the 3D behind it follows the scroll. No scroll-jacking, no preloader, no custom cursor.
- The 3D loads after the page is idle (~180 KB gzip, only on this page); it pauses when off screen; lower resolution + no glass refraction on phones; quality drops automatically on slow devices.
- `prefers-reduced-motion`: no smooth scroll and no scroll animation – a still picture of the finished, served table.
- `id="booking"` stays on the first screen (printed QR cards).
- Tested: desktop + phone (390 px) + reduced motion in headless Chrome, and in real Chrome on the Mac (60 fps, no console errors).

## To make it the real homepage (if approved)
1. Move `Story` + the trimmed sections into `src/app/page.tsx` (and `/en/` with English copy), drop `Hero`/`SeasonalBanner`/`FloatingActions` there.
2. Remove the global `hero-chef.webp` preload in `layout.tsx` (unused by the new hero).
3. Keep the React 19 bump in package.json (Next 15 already runs React 19 for the app; type-check and build pass for the whole site).
4. Test on a real iPhone (Safari) and Android; run PageSpeed mobile; then dev → PR → main as usual.

## Other improvements found (ranked)
Already shown in the demo: sticky call bar on phones · call button in the menu bar · proof strip · cleaning reduced to one line · credentials in the first screen.

Still to do:
1. **Real photos of Wiktoria** (portrait + plating) – the current hero is AI-generated with a visible Gemini mark; the "WR" monogram looks like a placeholder. *(owner)*
2. **/privat-kok/**: call + WhatsApp buttons at the top; real event photos right under the intro; replace "Hvad er inkluderet" items that aren't inclusions (Erhvervscatering, Michelin-erfaring, Eventplanlægning) with menu · ingredients · cooking in your kitchen · service · wine · cleanup; rewrite the intro around the guest.
3. **Sample menus per occasion** (examples, "every menu is made for you") – needs Wiktoria's dishes. *(owner)*
4. **Compact cookie banner** (one row) – it currently hides the buttons on phones.
5. **Seasonal swap ~20 Dec**: banner + menu item from Julefrokost to Konfirmation 2027.
6. **FAQ page**: add the call/WhatsApp block at the end; split dining vs other services.
7. **Real reviews** (name, town, occasion) once the Google Business Profile exists. *(owner)*
8. Align Instagram "10+ years" vs site "13+". *(owner)*

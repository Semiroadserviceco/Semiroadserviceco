# Website ideas: Google Search + Google Maps

Research run: 2026-12-15. Based on a review of `index.html` and current local-SEO studies (Whitespark and BrightLocal 2026 ranking-factor reports, Google's service-area guidelines) plus a look at what Denver competitors do.

The live site could not be fetched from the research environment, so this review covers the code in this repo only.

## Fix first (quick, high impact)

1. **Make the phone number a tap-to-call link.** It is plain text right now. A broken-down driver on a phone has to copy and paste it. Use `<a href="tel:+17205550142">` in the hero sign, the footer, and a sticky "Call now" bar on mobile. Calls are also an engagement signal Google measures through the Business Profile.
2. **Put real NAP details in place** (Name, Address/area, Phone). The placeholder phone and the "draft" bar should not go live. NAP must match the Google Business Profile exactly, character for character.
3. **Put keywords in the `<title>`.** Change "Semi Road Service" to something like `Mobile Semi Truck Repair Denver, CO | Semi Road Service | 24/7 Roadside`. The H1 "Broke down? We come to your truck." has no searchable words; add a subline such as "Mobile semi truck & trailer repair in Denver and along I-25 / I-70 / I-76".
4. **Add LocalBusiness structured data** (JSON-LD, type `AutoRepair` or `EmergencyService`): name, phone, `areaServed` (the cities), `openingHours`, `url`, `logo`, `sameAs` (GBP link, Facebook), `hasOfferCatalog` for the six services. This helps Google connect the site to the Maps listing.
5. **Add the basic files:** `robots.txt`, `sitemap.xml`, `<link rel="canonical">`, a favicon, and Open Graph tags so links shared in dispatcher group chats show a proper preview.
6. **Make the request form actually send.** It is preview-only right now. A free option on GitHub Pages is Formspree or Web3Forms → email/SMS. Alternatively, swap it for a "Text us your location" `sms:` link.

## Google Maps / Business Profile (the biggest lever)

- Google Business Profile signals are about 32% of Map Pack ranking and reviews about 20% (BrightLocal 2026). The website supports this but does not replace it.
- Set up the GBP as a **service-area business**, with the primary category "Truck repair shop", plus secondary categories such as "Mobile mechanic", "Tire service", and "Roadside assistance service". List every service in the profile's Services section.
- Keep the service area **within about 2 hours' drive of the base** (Google guideline).
- **Only claim 24/7 hours if someone really answers 24/7.** Google can suspend a listing that claims 24 hours but isn't staffed around the clock. An answering service counts.
- **Get reviews:** after each job, send the driver a text with the direct review link (the invoice email could carry it too). Ask them to mention the highway or city and the repair, because keywords in reviews help ranking.
- Post GBP updates weekly: job photos ("Blowout fixed on I-70 EB near exit 289"). Photos matter more for trust and clicks than for rank.
- Embed a Google Map of the service area on the site and link to the GBP "Write a review" URL.

## New pages that can rank (site is one page today)

Competitors rank with many pages. One national directory even has a page for each I-25 exit.

- **One page per service:** `/tire-service`, `/air-brake-repair`, `/jump-start`, `/fuel-def-delivery`, `/trailer-electrical-repair`, `/light-mechanical`. Give each page unique text, an FAQ, and the call button.
- **One page per city or corridor:** `/denver`, `/aurora`, `/commerce-city`, `/brighton`, `/castle-rock`, `/fort-collins`, `/colorado-springs`, and maybe `/i-70-truck-repair`, `/i-25-truck-repair`. Each needs genuinely local content: nearby truck stops, exits, typical response time, a job done there. Thin copy-paste pages get ignored.
- **FAQ section with FAQ schema:** cost of a roadside tire change, response time, whether you take Comdata/EFS/fleet cards, whether you bill carriers directly, chain-law / Eisenhower Tunnel help in winter.
- **Spanish version** (`/es/`): many drivers search in Spanish, and few local competitors offer it. ("Reparación de camiones en carretera Denver".)

## Easy-to-use ideas for drivers

- **"Share my location" button:** use the browser's geolocation to fill the form with GPS coordinates and a Maps link. This beats guessing a mile marker at night.
- Sticky bottom bar on mobile with **Call | Text | Request**.
- Show **"Typical arrival: 45–90 min in metro Denver"** (if true). Speed is what a stranded driver wants to know.
- **Payment methods** row (fleet cards, Comdata, EFS, card, invoice-to-carrier).
- **Trust strip:** years of experience, DOT/ASE certs, insured, number of jobs, review stars pulled from GBP.
- **Winter / chain-law page:** I-70 Traction Law season is a seasonal search spike in Colorado.

## Speed / technical

- The Google Fonts stylesheet blocks rendering. Self-host the fonts or add `font-display` + preload. Aim for a Lighthouse mobile score of 95+.
- Keep the page as static HTML on GitHub Pages; this is already fast and cheap.
- Sign up for **Google Search Console** and **Bing Places/Apple Business Connect** (Apple Maps is used on iPhones and CarPlay).
- Get citations on BBB, Yelp, and trucking directories such as FindTruckService and TruckDown, with the same NAP everywhere.

## Suggested order

1. Real phone/NAP, tap-to-call, title/H1, JSON-LD, robots/sitemap (one afternoon).
2. Verify the Google Business Profile, then set up Search Console and the review-request text.
3. Service pages, then city pages, then FAQ, then the Spanish version.

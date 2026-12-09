# Ideas: an easy-to-use site that ranks on Google Search and Google Maps

Written 2026-12-09 after reviewing `index.html` on `main`. Ordered by impact for the effort.
Nothing in the site has been changed; these are proposals.

## 0. Fix first (blocks everything else)

1. **The live site may be showing fake data.** `main` has the `CNAME` for semiroadserviceco.com, so if
   GitHub Pages is on, Google can index the "Draft preview" bar, the placeholder number
   (720) 555-0142 and the prefilled sample form ("Mike R.", "Example Freight LLC"). A fake phone
   number on the site that doesn't match Google Maps hurts local ranking. Either put in the real
   details or add `<meta name="robots" content="noindex">` until they are ready.
2. **Make the phone number tappable.** Right now it is plain text with a "Copy number" button. Drivers
   are on phones: use `<a href="tel:+1...">` and add a "Text us" `sms:` link. This is the single
   biggest usability gain.
3. **Make the form actually send.** It only shows a preview message. On GitHub Pages, a form service
   (Formspree, Basin, Getform) or a tiny serverless function can email/text you the request.

## 1. Google Maps (Google Business Profile) — where most calls will come from

- Create/verify a **Google Business Profile** as a *service-area business* (hide the home address,
  list the cities/counties you cover). Primary category: **Truck repair shop**. Secondary:
  **Roadside assistance service**, **Mobile mechanic** (if offered in your region), **Tire shop**.
- Use the **exact same name, phone and website** everywhere (site footer, GBP, directories).
- Set hours to "Open 24 hours" only if you really answer at night — Google favors "open now" results.
- **Reviews are the #1 Maps lever.** Your invoice email already goes out after every job: add a
  "Leave us a Google review" link (from GBP → "Ask for reviews") to that email and text. Reply to every review.
- Add real photos weekly: your service truck, jobs on the shoulder (no customer plates), the team.
- Post a GBP update every week or two (winter battery tips, chain-law reminders, new service area).
- List on **Apple Business Connect** and **Bing Places** too (iPhone Maps and Bing).
- List in trucking directories drivers and dispatchers actually use: **FindTruckService**,
  **TruckDown**, the **Trucker Path** app, and local chambers of commerce. Each listing = a citation + backlink.

## 2. Google Search — on-page basics missing today

- **Title tag**: "Semi Road Service" has no search words. Try
  `Mobile Semi Truck Repair Denver & Colorado | 24/7 Roadside | Semi Road Service`.
- **LocalBusiness structured data** (JSON-LD, type `AutomotiveBusiness`/`AutoRepair`) with name,
  phone, `areaServed`, hours, `sameAs` (GBP, Facebook), and later `aggregateRating`.
- Add `robots.txt`, `sitemap.xml`, `<link rel="canonical">`, Open Graph tags (nice link previews when
  shared in driver group chats), and a favicon.
- Register in **Google Search Console** and submit the sitemap; check which searches show the site.

## 3. More pages = more ways to be found

One page can only rank for a few phrases. Add simple pages that reuse the current design:

- **One page per service**: "Mobile semi truck tire repair", "Truck air brake repair",
  "Semi truck jump start", "Diesel & DEF delivery", "Trailer electrical repair".
- **One page per city / highway** you truly cover: "Semi truck roadside repair in Aurora",
  "I-70 truck breakdown help", "Colorado Springs mobile diesel mechanic". Each with unique text
  (local truck stops, exits you know, typical response time) — not copy-paste.
- **Helpful guides drivers search for** (these earn traffic and links): Colorado chain law for
  commercial vehicles, what to do when you break down on I-70 in the mountains, winter
  diesel gelling and how to prevent it, roadside safety checklist. Link each guide to the call button.
- **FAQ section**: price of a service call, response time, payment methods (Comdata, EFS, fleet
  cards), do you work on trailers/reefers, after-hours rates.

## 4. Easy to use — built for a stressed driver on a shoulder

- **Sticky "Call now" bar** at the bottom on phones, always visible.
- **"Use my location" button** in the form (browser geolocation) that fills in GPS coordinates —
  far more accurate than a mile marker. Optionally a "Send location by text" link.
- Shorten the form: phone + location + problem are required; everything else optional.
- Show an honest **typical arrival time** and a **starting price** ("service call from $___").
- **Languages**: many drivers prefer Spanish, Russian/Ukrainian or Punjabi. Even a short translated
  page per language can rank with almost no competition.
- Keep it fast: it's already a light single file. Self-host the fonts and add images in WebP with sizes.

## 5. Trust signals (help both ranking and calls)

- Real photos and the owner's name/story ("Owner-operated, ___ years fixing trucks").
- Insurance, DOT/business license, certifications (ASE), payment logos.
- Embed 3–5 Google reviews on the page once you have them.
- Fleet accounts page: "Set up net-30 billing for your fleet" — dispatchers search for this.

## Suggested order

1. Real phone/name in the site + `tel:` link + noindex until ready (1 hour)
2. Google Business Profile + review link in invoice emails (1 day, then ongoing)
3. Title, JSON-LD, sitemap, Search Console (2 hours)
4. Service pages and 3–5 city pages (a week)
5. Guides, translations, directory listings (ongoing, one per week)

Reply with the real phone number, cities and services and these can be built into the site.

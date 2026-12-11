# Website ideas: Google Search and Google Maps

Running list of ideas for semiroadserviceco.com. Each scheduled run adds a new dated section
with ideas not already listed. Mark ideas `[done]` or `[skip]` as you go.

## 2026-12-11 — first pass

Based on the current one-page draft (`index.html`). Ordered by impact for a mobile truck repair
business, where most customers are drivers on a phone searching "semi truck repair near me".

### Must-do before launch (blocks ranking or calls)

1. **Real phone number as a tap-to-call link.** The number is a placeholder and is plain text.
   Wrap it in `<a href="tel:+1720...">` in the hero, a sticky bottom "Call now" bar on phones,
   and the footer. On Google, calls are the conversion that matters; on the site, one tap.
2. **Google Business Profile (GBP).** This is what shows on Google Maps. Set it up as a
   *service-area business* (hide the home address, list the cities/counties you cover),
   primary category "Truck repair shop", secondary "Mobile mechanic", "Tire shop",
   "Roadside assistance service". Hours 24/7 only if true. Link it to the website.
3. **Same name, phone and area everywhere (NAP).** Site footer, GBP, Facebook, Yelp,
   Bing Places, Apple Business Connect must match character for character.
4. **LocalBusiness structured data (JSON-LD).** Add `AutoRepair` schema with name, phone,
   URL, `areaServed` (the cities), `openingHours`, logo, and `sameAs` links to the GBP and
   socials. Helps Google tie the site to the Maps listing.
5. **Better title and description.** Current title is just "Semi Road Service". Use something
   like `Mobile Semi Truck Repair in Denver, CO | 24/7 Roadside | Semi Road Service` (~60
   chars) and put "mobile semi truck repair" + main city in the H1 area too.
6. **Make the form actually send.** Today it only shows a preview. Easiest options without a
   server: Formspree / Netlify-style form endpoint, or a `sms:` / `mailto:` fallback. Remove
   the pre-filled example values and the draft bar before going live.
7. **Basics Google expects:** `robots.txt`, `sitemap.xml`, `<link rel="canonical">`, a favicon,
   Open Graph image/tags (so links look good when shared in texts and Facebook groups), and
   register the site in Google Search Console and Bing Webmaster Tools.

### Pages that bring in search traffic

8. **One page per service.** `/tire-service`, `/air-brake-repair`, `/jump-start`,
   `/fuel-def-delivery`, `/truck-electrical`. Each answers: what we fix, typical arrival time,
   price range or "how quoting works", and a call button. People search the specific problem.
9. **One page per city / highway corridor.** e.g. "Mobile semi truck repair in Aurora, CO",
   "I-70 truck breakdown help — Denver to Limon". Only for places you really cover, and each
   page needs genuinely local content (truck stops nearby, exits, response time), not copies
   with the city name swapped, or Google ignores them.
10. **FAQ section with FAQ schema.** Short real answers: "How fast can you get to me?",
    "Do you work on trailers / reefers?", "Do you take Comdata / EFS / fleet cards?",
    "Do you invoice the carrier?", "Do you come out at night / in snow?".
11. **Breakdown checklist page** ("What to do when your semi breaks down on I-70"):
    safety steps, chain law notes, what info to have ready. Useful, shareable, and earns links
    from trucking forums and Facebook groups.

### Trust signals (help both ranking and getting the call)

12. **Reviews.** Ask every happy driver/dispatcher for a Google review — text them the direct
    review link right after the invoice. Show a few real reviews on the site (never invent
    them). Reply to every review on GBP.
13. **Real photos.** Your service truck with the logo, jobs on the roadside, the team. Upload
    to GBP weekly and use on the site (compress to WebP). Stock photos don't help.
14. **License / insurance / payment info.** USDOT or business registration if applicable,
    insured, accepted payments (fleet cards, Comchek, cards). Dispatchers look for this.

### Easy to use on a phone (drivers on the shoulder)

15. **Sticky "Call" + "Text location" bar** on mobile. A "Share my location" button that uses
    the phone's GPS and pre-fills a text message with coordinates beats typing a mile marker.
16. **Show response time** prominently ("Typically on site in 45–90 min in the Denver metro" —
    only real numbers).
17. **Speed.** Keep it a light static site; self-host or trim the three Google Fonts, add
    `width`/`height` to images. Check with PageSpeed Insights after launch (aim 90+ on mobile).

### Getting found outside Google

18. **Directories truckers actually use:** FindTruckService, TruckDown, Breakdownify,
    Truck Stop / Trucker Path listings, plus Yelp, BBB, Bing Places, Apple Maps.
    Each one is a citation (helps Maps) and a direct lead source.
19. **GBP posts and Q&A.** A short post every week or two (winter jump-start reminder, chain
    law season, new service). Seed the Q&A with common questions.
20. **Fleet / dispatcher page.** "Fleet accounts" page for local carriers: net terms, invoicing
    with PO numbers (you already mention this), one number for all their trucks. Repeat
    business from fleets beats one-off searches.

### Suggested order

Week 1: items 1–7 (launch-ready). Week 2: GBP photos + review requests (12, 13) and 2–3 service
pages (8). Then city pages (9), FAQ (10) and directories (18) over the following weeks.

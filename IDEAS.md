# Ideas: more Google Search and Google Maps traffic, easier to use

Review of the current `index.html` (Dec 2026), with ideas ranked by how much
they should help. Nothing here has been applied to the site yet.

## 1. Biggest win: Google Business Profile (this is what Google Maps shows)

The website helps, but Maps rankings come mostly from the Business Profile.

- Create or claim the profile at business.google.com as a **service-area
  business**: hide the home address and list the cities/counties you cover.
- Primary category: **Truck repair shop**. Add secondary categories that fit,
  such as Roadside assistance service, Tire shop, Diesel engine repair service,
  Mobile mechanic.
- Hours: if you really answer 24/7, set "Open 24 hours". It matters a lot
  for "near me" searches at night.
- Add 15+ real photos: the service truck with logo, jobs on I-25/I-70, tire
  changes, winter jobs. Add a few new ones each month.
- Get reviews after every job. Text the driver a short review link
  (the profile gives you one). Reply to every review and mention the service
  and city ("Thanks for calling us for the blowout on I-70 near Limon").
- Post a Google update every week or two (winter readiness, chain-up help,
  a finished job with a photo).
- Use the exact same name, phone and website everywhere (NAP consistency).

## 2. Free listings truckers actually use

Each one is a link back plus a place drivers search directly:

- FindTruckService, TruckDown, Trucker Path (and its service directory)
- Bing Places and Apple Business Connect (Apple Maps on iPhones in cabs)
- Yelp, BBB, local Chamber of Commerce

## 3. Fixes on the current page (quick, high value)

- **Make the phone number a tap-to-call link** (`<a href="tel:+1720...">`).
  Right now it is plain text; on a phone, drivers can't tap it.
- **Sticky "Call now" button** at the bottom of the screen on mobile.
- **Better title tag**, e.g.
  `Mobile Semi Truck Repair Denver & Colorado | 24/7 Roadside | Semi Road Service`
  (now it's only "Semi Road Service", which no one searches for).
- Add `LocalBusiness` / `AutoRepair` **structured data** (JSON-LD) with the
  real name, phone, service area, hours and URL. Only add it once the phone
  number is real; a fake number in schema hurts.
- Add `robots.txt`, `sitemap.xml`, a canonical link, a favicon, and Open Graph
  tags (the link preview when someone texts the site to a driver).
- Connect the form to something real (Formspree, Netlify Forms, or a
  `sms:` link with the details prefilled). Today it sends nothing.
- Remove the prefilled example values and the draft bar before launch.
- Add Google Search Console and verify the domain; submit the sitemap.

## 4. Easy-to-use ideas drivers will like

- **"Use my location" button** on the form: fills GPS coordinates and a
  Google Maps link automatically, for drivers who don't know the mile marker.
- **Text us a photo** option (`sms:` link) so drivers can show the problem.
- Short checklist "What to have ready": unit number, VIN, location, problem,
  billing contact / PO.
- **Spanish (and possibly Russian/Ukrainian) versions** of the key page.
  Many drivers prefer them, and there is less competition for those searches.
- Show "Typical arrival time" and "How payment works" (Comchek, EFS, card,
  carrier billing) right on the page; it answers the first questions people call with.

## 5. More pages = more searches you can show up for

One page can only rank for a few searches. Add simple pages, each with its own
title, a paragraph or two of real content, photos and the call button:

- **One page per service**: `/tire-service`, `/air-brake-repair`,
  `/jump-start`, `/fuel-def-delivery`, `/trailer-repair`, `/electrical`.
- **One page per city/area** you really cover: `/denver`, `/aurora`,
  `/commerce-city`, `/castle-rock`, `/colorado-springs`, `/fort-collins`.
  Write something specific for each (nearby truck stops, exits, highways),
  not the same text with the city name swapped.
- **Highway pages**: "Truck repair on I-70", "I-25 roadside truck repair",
  "I-76 truck breakdown help", listing exits/truck stops you reach.
- **Winter content** (big Colorado angle): I-70 commercial chain law
  (Sept 1 to May 31 between Dotsero and Morrison), chain-up help, gelled
  diesel, frozen air lines, cold starts. Drivers search for this every winter.
- **FAQ page**: price ranges, how fast you arrive, payment methods, what
  can be fixed roadside vs. needs a tow.

## 6. Trust signals

- Real photos of the owner/team and the service truck (no stock photos).
- Embedded Google reviews or a few review quotes with first names.
- DOT/insurance info, years of experience, "family owned", etc.
- A Google Map embed of the service area on the coverage section.

## Suggested order

1. Real phone number + tap-to-call + better title (1 hour)
2. Google Business Profile + first photos + first 5 reviews (this week)
3. Schema, sitemap, Search Console, working form (1 day)
4. Service and city pages, winter/chain-law page (ongoing, one page a week)
5. Trucker directories and Spanish version

# Ideas: more calls from Google Search and Google Maps

Review of the current `index.html` (Dec 2026). Ordered by impact for the least effort.

## 1. Fix first (quick wins on the existing page)

1. **Make the phone number tappable.** It's plain text right now. Wrap it in `<a href="tel:+1720...">`.
   Also add a call bar that stays at the bottom of the screen on phones ("Call now, 24/7"). Most
   drivers who've broken down are on a phone, so this is the biggest gain in calls.
2. **Put the real phone number in, and take the "Draft preview" bar off.** Google checks that the
   name, address and phone (NAP) on the site match your Google Business Profile exactly.
3. **Rewrite the `<title>` with keywords.** It's only "Semi Road Service" now. Try:
   `24/7 Mobile Semi Truck Repair in Denver, CO | Semi Road Service`.
4. **Add LocalBusiness schema** (JSON-LD, type `AutoRepair`) to the page. Include the name, phone,
   `areaServed` (the cities), `openingHours` 24/7, `url` and `priceRange`. This helps Google connect
   the site to your Maps listing.
5. **Add the basic SEO files:** `robots.txt`, `sitemap.xml`, a canonical link, Open Graph tags (for a
   proper preview when the link is shared in text or WhatsApp), and a favicon.
6. **Make the form actually send.** It's preview-only now. Formspree, Basin or a Google Form works on
   GitHub Pages with no server. Send the request to email or SMS.
7. **Add a "Share my location" button** to the form. It fills in the GPS coordinates and a Google Maps
   link, so a driver who doesn't know the mile marker can still be found. It's easy to use and few
   competitors have it.

## 2. Google Maps (Google Business Profile)

- Set it up as a **service-area business**, with no address shown if you work from a truck. List the
  same cities and counties as the site.
- **Primary category:** "Truck repair shop". **Secondary categories:** "Roadside assistance service",
  "Mobile mechanic", "Tire service" and "Diesel engine repair service". Check that each one exists in
  the category list.
- Add every service as a separate Service item in the profile, with a short description.
- **Reviews are the #1 Maps ranking lever you control.** Text the driver a short review link after
  every job. Reply to every review, and mention the service and city in the reply (for example,
  "Glad we got your air leak fixed on I-70 near Aurora").
- Upload real photos every week: the service truck, jobs at night, and snow jobs. Geotagging the
  photos doesn't matter; posting regularly does.
- Post a Google Update every week or two, such as winter readiness or chain-law reminders.
- Get the same NAP listed on Apple Business Connect, Bing Places, Yelp, BBB, and the trucker
  directories: FindTruckService, TruckDown, Trucker Path, and the Breakdown directories.
  Trucker Path in particular is where drivers search.

## 3. New pages (one page can't rank for everything)

Each page gets its own title, H1, FAQ and call button:

- **Service pages:** `/semi-truck-tire-repair-denver`, `/truck-air-brake-repair`,
  `/semi-truck-jump-start`, `/diesel-fuel-delivery`, `/trailer-electrical-repair`.
- **City or corridor pages:** Denver, Aurora, Commerce City, Brighton, Castle Rock, Fort Collins
  and Colorado Springs, plus highway pages for I-70, I-25 and I-76. Write real local detail on each
  one (exits, truck stops you cover, typical arrival time) so they aren't copy-paste pages.
- **Fleet accounts page:** net-30 billing, PO numbers and emailed invoices. This brings repeat
  business from carriers and dispatchers.

## 4. Content that gets searched (seasonal: it's winter now)

- "Colorado chain law for truckers: I-70 and the Eisenhower Tunnel"
- "Diesel gelled, or DEF frozen? What to do in Colorado cold"
- "Truck broke down on I-70: step-by-step checklist"
- An FAQ section on the home page: how fast can you get here, do you take Comdata/EFS checks or
  cards, what it costs, and whether you work nights.
- **Show a price range or call-out fee** ("Service call from $___"). People click on clear prices,
  and the trust that builds helps with conversions.

## 5. Easy to use, and a reason to pick you

- Show the typical arrival time ("Usually there in 45–90 min in the Denver metro").
- Show logos for the payment methods you accept: Comdata, EFS, TCH, card, Zelle.
- Add a reviews section with your real Google reviews.
- **Offer Spanish and Russian/Ukrainian versions.** A lot of Colorado drivers speak these languages,
  and there's little local competition for those searches.
- Add a WhatsApp or text button next to the call button.

## Suggested order

Week 1: items 1–5 plus the Google Business Profile setup. Week 2: the form, location button and
reviews routine. Then add one new service or city page each week.

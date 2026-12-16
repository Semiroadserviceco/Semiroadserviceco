# Ideas: getting found on Google Search and Google Maps

Research run: 2026-12-16. The site today is one page (`index.html`) with a placeholder phone number, placeholder service area and a form that doesn't send anything yet.

## What the research says

- **Google Business Profile (GBP) is the biggest factor for Maps.** Whitespark's 2026 survey of local SEO experts ranks the **primary GBP category** first out of 187 factors. Next come how close the business is to the person searching, and keywords in the business name.
- **Service-area business rules:** if trucks don't come to you, hide the street address and list service areas instead. Keep the area realistic: Whitespark lists service areas more than about 2 hours' drive as a negative factor.
- **Reviews:** both how many and how recent matter. A Denver competitor, Tony's Mobile Truck Repair, shows **4.9 stars from 122 reviews**. That's the number to beat.
- **Competitors win with many local pages.** 4RoadService has a separate page for each interstate exit (for example "I-25 exit 216") and each city. Drivers search things like "truck tire repair I-70 Limon", so these pages match those searches.
- **AI search counts now.** The 2026 surveys measure visibility in AI answers for the first time. Clear facts on the page (services, area, hours, price range, FAQ) make it easier to get quoted there.

## Top 10 ideas, most important first

1. **Set up and verify the Google Business Profile** (if it isn't done yet).
   - Primary category: *Truck repair shop*. Secondary: *Mobile mechanic*, *Roadside assistance service*, *Tire shop* (only if true).
   - Hide the address and set service areas by city/county (Denver, Aurora, Commerce City, Brighton, Castle Rock, Colorado Springs, Fort Collins and so on).
   - Hours: "Open 24 hours" only if someone really answers at 3 a.m.
   - Add real photos (the truck, the tools, jobs on I-70 in snow), list services with descriptions, post weekly updates.
2. **Use the same name, phone and website everywhere (NAP).** Replace the placeholder `(720) 555-0142` with the real number and use exactly that on the site, GBP, Facebook, Yelp, BBB and trucking directories (FindTruckService, TruckDown, Breakdown Directory, Trucker Path). Inconsistent numbers hurt rankings, and the search found a competitor with mismatched numbers.
3. **Make getting reviews automatic.** After every job, send a text with a direct Google review link (GBP > "Ask for reviews"). Ask drivers to mention the highway or town and what was fixed, e.g. "blowout on I-25 near Castle Rock". Answer every review.
4. **Add LocalBusiness schema** (JSON-LD `AutoRepair` / `EmergencyService` with `areaServed`, `openingHours`, `telephone`, `priceRange`) to `index.html`. This takes about 20 minutes and helps both Google and AI answers.
5. **Make one page per service.** For example `/tire-service`, `/air-brake-repair`, `/jump-start`, `/fuel-def-delivery`, `/trailer-electrical`, `/reefer-repair`. Each page should answer real questions: price range, how fast you get there, what is fixed on the spot and what needs a tow.
6. **Make city and highway pages, but only with real content.** For example "Mobile semi truck repair in Commerce City" or "I-70 truck repair, Denver to Limon", listing the exits, truck stops you serve (Pilot, Love's, TA) and how fast you usually arrive. Don't copy the same text onto many pages with only the city name changed: some competitors do that, and Google treats it as low quality.
7. **Add a "Share my location" button** to the request form (the browser's location API). It fills in GPS coordinates, which helps drivers who don't know the mile marker. Most competitors only have a phone number, so this is easy to use and stands out.
8. **Add an FAQ section with FAQPage schema.** Good questions: "How much does a roadside tire change cost?", "Do you take Comdata / EFS / fleet checks?", "How fast can you get to I-70 at Limon?", "Do you work in snow or chain-law conditions?" These match how drivers ask phone assistants and AI tools.
9. **Speed and mobile:** drivers search on a phone with weak signal. Load fonts with `font-display: swap` (already done) or use system fonts, keep the page under 100 KB, and put a click-to-call link (`tel:`) on the phone number. Right now it's only a copy button. Also add a call button that stays on screen while scrolling on mobile.
10. **Basic setup:** connect Google Search Console and submit a `sitemap.xml` and `robots.txt`, link the website from GBP, and remove the "Draft preview" bar before launch.

## Ideas worth trying later

- **Seasonal pages for Colorado winter:** "Gelled diesel / no-start in cold weather", "I-70 mountain corridor chain-up help". These are searched a lot in winter and few competitors cover them.
- **Fleet account page:** net-30 billing, invoices with PO numbers (already mentioned in the site copy), and a form to sign up a fleet. Repeat fleet work is worth more than one-off calls.
- **Spanish version** of the main page and the form. Many drivers search in Spanish and few local competitors offer it.
- **Show real job photos** with the town and date, e.g. "Brake chamber, I-76 near Brighton". This builds trust and adds local relevance.
- **Google Local Services Ads** ("Google Screened") once reviews are in place. These ads appear above the Maps results.

## Quick wins to do in the code now

- [ ] Put a real phone number in a `tel:` link and add a call button that stays on screen on mobile
- [ ] Add JSON-LD LocalBusiness schema
- [ ] Add `sitemap.xml` and `robots.txt`
- [ ] Add canonical tag, Open Graph tags and a favicon
- [ ] Connect the form to something real (Formspree, a Google Form, or a text/email service)
- [ ] Add an FAQ section

## Sources

- Whitespark, Local Search Ranking Factors 2026: https://whitespark.ca/local-search-ranking-factors/
- BrightLocal, Google local algorithm and ranking factors: https://www.brightlocal.com/learn/google-local-algorithm-and-ranking-factors/
- SEO.com, Complete Guide to Local SEO in 2026: https://www.seo.com/blog/local-seo-guide/
- BBB, mobile truck repair in Denver (competitors): https://bbb.org/us/co/denver/category/mobile-truck-repair
- 4RoadService, a competitor with pages for each exit: https://www.4roadservice.com/i-25-exit-216a-b/trailer-repair
- Tony's Mobile Truck Repair, Google listing: https://business.google.com/v/tonys-mobile-truck-repair/015620049247243935541/5033/_

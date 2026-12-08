# Website ideas: more Google Search and Google Maps traffic

Ideas for semiroadserviceco.com (mobile semi truck repair, Colorado).
Reviewed against the current `index.html` on 2026-12-08. Ordered by impact per hour of work.

## Do these first (they decide whether you show up at all)

1. **Set up the Google Business Profile.** This is what puts you in the
   Google Maps "map pack". Use the category **"Truck repair shop"**, and add
   "Mobile mechanic", "Tire shop" and "Roadside assistance service" as
   secondary categories. Choose **service-area business** (hide the street
   address if you don't have a shop) and list the cities you cover. Put
   the website link to `semiroadserviceco.com`, set your hours to 24/7 if
   that's true, and add 10 or more real photos of the truck, tools and
   jobs.
2. **Replace the placeholders with the real phone number.** The site still
   shows `(720) 555-0142` and the draft bar. Google compares the name,
   phone and area on the site with the Business Profile, and fake or
   mismatched details hurt your ranking. Use the exact same business name
   and phone everywhere (site, Google, Facebook, Yelp, directories).
3. **Make the phone number a tap-to-call link.** Today it's plain text with
   a "Copy number" button. A stranded driver on a phone should be able to
   tap once: `<a href="tel:+17205550142">`. Also add a sticky "Call now"
   bar at the bottom of the screen on mobile. Calls are the main conversion,
   and Google counts them.
4. **Add LocalBusiness structured data (JSON-LD).** A small hidden block
   (`AutoRepair` type) with name, phone, URL, `areaServed` (your cities),
   `openingHours` 24/7, `priceRange` and services. This helps Google
   understand the business and can show rich results.
5. **Better title and description.** Change the title from `Semi Road
   Service` to something people search, like
   `Mobile Semi Truck Repair Denver & Colorado | 24/7 Roadside | Semi Road Service`.

## Pages that rank (one page can't rank for everything)

6. **One page per service.** e.g. `/semi-truck-tire-repair/`,
   `/mobile-diesel-mechanic/`, `/truck-air-brake-repair/`,
   `/semi-truck-jump-start/`, `/diesel-fuel-delivery/`. Each with 300–600
   words of real detail: what you fix, typical arrival time, rough price
   range, photos, a call button.
7. **One page per city or highway.** e.g. "Mobile truck repair in Aurora",
   "Semi truck repair on I-70 near Limon", "I-25 roadside truck repair,
   Castle Rock to Colorado Springs". Make each one genuinely different
   (local truck stops, exits you cover, how fast you get there). Copy-paste
   pages with only the city name swapped get ignored by Google.
8. **A "price guide" page.** Drivers and dispatchers search "how much does
   a semi tire road call cost". Even ranges ("Tire road call from $X plus
   tire") build trust and earn clicks.
9. **A short FAQ section** (with FAQ structured data): Do you work 24/7? How
   fast can you get to me? Do you take Comchek / EFS / fleet billing? Do
   you work on reefers and trailers? Do you go into the mountains on I-70
   in winter?

## Reviews (the biggest Maps ranking factor you control)

10. **Ask every customer for a Google review.** Get the short review link
    from the Business Profile and send it in the invoice email and a text
    after each job. Aim for a steady flow, like 2–4 a week. Reply to every
    review.
11. **Show the reviews on the site**, with a "Read more on Google" link.
    Real driver quotes near the call button build trust fast.

## Easier to use for a stressed driver on a phone

12. **"Share my location" button** on the request form: one tap fills in
    GPS coordinates, so the driver doesn't have to find a mile marker.
13. **Make the form actually send.** Right now it's preview only. Hook it
    to a form service (Formspree, Netlify Forms, or a Google Form) or to
    SMS, so requests reach you. Remove the example data that's pre-filled.
14. **"Text us a photo" link** (`sms:` link) so drivers can send a photo of
    the problem.
15. **Payment options shown clearly**: Comchek, EFS, T-Chek, cards, fleet
    accounts. Dispatchers pick the shop that takes their payment.
16. **Spanish version** (or a Spanish section). Many Colorado drivers search
    in Spanish ("reparación de camiones en carretera"), and few competitors
    bother.

## Speed and technical basics

17. **Load fast on bad highway signal.** Drop or self-host the 3 Google
    fonts (they're the slowest part of the page), add a small favicon, and
    keep images compressed (WebP).
18. **Add `sitemap.xml` and `robots.txt`**, then register the site in
    **Google Search Console** and submit the sitemap. Search Console shows
    which searches you appear for.
19. **Open Graph tags and a logo image**, so links shared in WhatsApp,
    Facebook and trucker groups show a proper preview.
20. **Track calls and form sends** (Google Analytics 4 or the Business
    Profile's own call stats), so you know what's working.

## Getting known outside your own site

21. **Get listed in trucking directories**: FindTruckService, TruckDown,
    Yelp, Bing Places and Apple Business
    Connect (Apple Maps). Same name and phone on every one.
22. **Post weekly on your Google Business Profile**: a photo of a finished
    job with the town ("Blowout fixed on I-76 near Hudson, 40 min arrival").
    It's free and keeps the profile active.
23. **Talk to local fleets and truck stops** (Pilot, Love's, TA in your
    area) and ask to be their go-to road service. Links from their sites or
    local news help rankings too.

## Suggested order

Week 1: items 1–5 and 13. Week 2: 10, 12, 18. Then add 2 service pages and
2 city pages per week (6, 7).

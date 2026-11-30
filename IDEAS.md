# Website ideas: getting found on Google Search and Google Maps

Checked against `index.html` on 2026-11-30. Ordered by impact for a mobile
semi-truck repair business: a driver on the shoulder searches "semi truck
repair near me" on a phone, picks from the Maps pack, and calls.

## 1. Do these first (the biggest wins, little work)

1. **Set up a Google Business Profile.** This is what puts you in Google Maps
   and in the "near me" map pack. Nothing on the website matters as much.
   - Category: *Truck repair shop*. Add secondary categories: *Mobile mechanic*,
     *Tire service*, *Roadside assistance service*.
   - You work at the truck, so set it up as a **service-area business**: hide
     the street address and list the cities and counties you cover.
   - Hours: 24/7 if true. Being "Open now" at 2 a.m. wins calls.
   - Add 10+ real photos: the service truck with your logo, jobs on I-70 and
     I-25, the crew. Add new photos every month.
   - Turn on calls and messages. Answer every review.
2. **Make the phone number a tap-to-call link.** Right now it is plain text
   (`<span id="phone">`). On a phone, drivers have to copy it by hand. Use
   `<a href="tel:+17205550142">` in the hero, in the footer, and in a
   **sticky "Call now" bar** at the bottom of the screen on mobile.
3. **Use one name, phone and area everywhere (NAP).** The name, phone and
   service area must be exactly the same on the site, the Google profile,
   Yelp, Facebook, etc. Swap the placeholder `(720) 555-0142` for the real
   number before launch.
4. **Add LocalBusiness structured data (JSON-LD)** to `index.html` so Google
   knows the name, phone, hours, area and services. Type `AutoRepair`, with
   `areaServed` listing your cities, `openingHours` "Mo-Su 00:00-23:59",
   `telephone`, `url`, `logo`, and `sameAs` links to the Google profile and
   social pages. Check it with Google's Rich Results Test.
5. **Write a better `<title>` and description.** The title is only
   "Semi Road Service". Try:
   `Mobile Semi Truck Repair in Denver & Colorado | 24/7 | Semi Road Service`.
6. **Basic SEO files:** `robots.txt`, `sitemap.xml`, a canonical link, a
   favicon and an Open Graph image (so shared links look good). Then add the
   site to **Google Search Console** and submit the sitemap.

## 2. Get reviews (the main Google Maps ranking factor you control)

- After every job, text the driver and the dispatcher a short link to your
  Google review page. Put the same link on the emailed invoice.
- Show the best reviews on the site ("Fixed my air leak on I-70 at 3 a.m. in
  40 minutes").
- Ask happy fleet customers to mention the highway and city in the review.

## 3. More pages so you show up for more searches

One page can only rank for a few searches. Add short, useful pages, each with
its own title, a tap-to-call button and a request form:

- **One page per service:** `/tire-service`, `/air-brake-repair`,
  `/jump-start`, `/fuel-def-delivery`, `/trailer-electrical`,
  `/mobile-diesel-mechanic`.
- **One page per city or corridor:** "Semi truck repair in Aurora",
  "Truck roadside service on I-70 near Limon", "Fort Collins", "Colorado
  Springs", "Brighton", "Commerce City". Write real local details (truck stops
  you go to, typical response time from that town). Don't copy one page and
  swap the city name; Google ignores that.
- **FAQ page** with real driver questions, plus FAQ structured data:
  "How fast can you get to me?", "Do you bill my carrier?", "Do you go up
  I-70 in the mountains in winter?", "Do you carry steer and drive tires?",
  "How much does a roadside tire change cost?".
- **Prices "from"** (call-out fee, tire change from $X). People search for
  prices, and it builds trust.

## 4. Make it easier for drivers (more calls from the same visitors)

- **"Share my location" button** on the form: uses the phone's GPS and fills
  in where the truck is. Much easier than typing a mile marker.
- **Make the request form actually send.** It only shows a preview now. A
  free option is Formspree or a Google Form; a better one sends an SMS to
  you.
- **Spanish version** (`/es/`), since many drivers speak Spanish. Few
  competitors have one.
- **Live "now serving" note**, such as "Average arrival today: 45 min" or
  "Crew available now on I-25", that you can update from your phone.
- **Fleet / company page:** set up an account, net-30 billing, PO numbers,
  invoices to the carrier. Fleet managers search for this.
- **Fast page.** Keep it one light page per URL; load fonts with
  `font-display: swap` (already done); compress photos to WebP. Google ranks
  fast mobile pages higher.
- Remove the yellow "Draft preview" bar and the example text in the form
  before launch.

## 5. Get your name on other sites (links and citations)

- List the business on: Bing Places, Apple Business Connect (Apple Maps),
  Yelp, Facebook, BBB, and trucking directories such as
  FindTruckService, TruckDown and Breakdown Directory.
- Ask truck stops, tire dealers and towing companies you work with to link to
  you (and link to them).
- Post on the Google Business Profile weekly: a job photo + one line
  ("Blowout fixed, I-76 EB MM 31, 50 minutes").

## Suggested order

1. Google Business Profile + real phone number on the site (this week).
2. Tap-to-call, sticky call bar, JSON-LD, better title, robots/sitemap,
   Search Console.
3. Review requests after every job.
4. Service pages, then city pages, then FAQ.
5. GPS location button, working form, Spanish version.

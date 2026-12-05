# Ideas: get found on Google Search and Google Maps

Reviewed against the current `index.html` (one page, placeholder phone and area) on 2026-12-05.
Ordered by impact. The first block is quick and matters most.

## 1. Fix these first (an hour or two of work)

1. **Put in the real phone number and make it tappable.** Right now the number is
   `(720) 555-0142` (a placeholder) and it isn't a link. Drivers are on phones at the
   roadside, so the number should be `<a href="tel:+1720...">` in the hero, a sticky
   "Call now" bar at the bottom of the screen on mobile, and the footer. This is the
   single biggest usability fix.
2. **Rewrite the page title and description with the words people search.** The title is
   just "Semi Road Service". Use something like
   `Mobile Semi Truck Repair Denver, CO | 24/7 Roadside | Semi Road Service`.
   People search "mobile truck repair near me", "semi tire service Denver",
   "truck roadside assistance I-70".
3. **Add LocalBusiness structured data (JSON-LD, type `AutoRepair`).** Name, phone,
   service area (cities), hours (24/7), URL, logo, `sameAs` link to the Google Business
   Profile. Google uses this to connect the website with the Maps listing.
4. **Use the exact same name, phone and area everywhere** (site, Google Business Profile,
   Facebook, Yelp, directories). Mismatches hurt Maps ranking.
5. **Remove the yellow "Draft preview" bar and the pre-filled example form values** before
   launch. Make the form actually send (Formspree, Netlify Forms, or a simple email/SMS
   service — GitHub Pages can't process forms by itself).
6. **Basics Google expects:** `<link rel="canonical">`, favicon, Open Graph image (shows a
   preview when the link is texted), `robots.txt` and `sitemap.xml`.

## 2. Google Maps: the Business Profile is where most calls will come from

- Create/claim the **Google Business Profile** as a *service-area business* (hide the
  address if you work from home, list the cities and highways you cover).
- Primary category: **Truck repair shop**. Add secondary: *Mobile mechanic*,
  *Roadside assistance service*, *Tire shop*, *Towing service* only if you tow.
- Hours: 24 hours if true — "open now" filters matter a lot for breakdown searches.
- Add every service with a short description and starting price if possible.
- Upload real photos weekly: the service truck, jobs on I-70/I-25 (no customer plates),
  the crew. Geotagged photos of real work help.
- **Reviews are the #1 Maps ranking lever you control.** After each job, text the driver
  a short review link (`g.page/r/...`). Add a "Leave us a review" link to the emailed
  invoice. Reply to every review, mentioning the service and city naturally.
- Post a Google Update every week or two (winter readiness, chain-law tips, a recent job).

## 3. New pages that bring search traffic (biggest long-term gain)

One page per service and per city is how small local sites win "near me" searches.
Each page needs real, unique text, not copies with the city name swapped.

- **Service pages:** `/mobile-tire-service`, `/air-brake-repair`, `/jump-start`,
  `/fuel-def-delivery`, `/trailer-electrical-repair`, `/reefer-repair` (if offered),
  `/dot-inspection` (if offered).
- **City/area pages:** Denver, Aurora, Commerce City, Brighton, Castle Rock,
  Fort Collins, Colorado Springs, Greeley, Limon. Mention local landmarks drivers know:
  truck stops (e.g. the stops at I-70 exit 285/289), weigh stations, Eisenhower Tunnel.
- **Highway pages:** "Truck repair on I-70 Colorado", "I-25 semi breakdown help",
  "I-76 roadside repair". Few competitors target these.

## 4. Easy-to-use features drivers and dispatchers will love

- **"Share my location" button** on the request form: one tap fills in GPS coordinates
  so the driver doesn't need to find a mile marker.
- **Text-first option:** a `sms:` link that pre-fills "Truck down at ___, problem: ___".
- **Mile-marker → place helper** for I-25 / I-70 / I-76 (pick highway, type MM, show the
  nearest exit and town).
- **Fleet / dispatcher page:** net-30 billing, accepted payment (Comdata, EFS, card),
  fleet accounts, W-9 download. Dispatchers search too and bring repeat work.
- **Upfront price ranges** ("Jump start from $X", "Tire change from $Y + tire"). Pages
  with prices convert better and earn more clicks.
- **Spanish version** of the key page (many drivers prefer it, little competition).
- **Show response time** ("Usually on site in 45–90 min in Denver metro") once you know it.

## 5. Content that earns links and trust

- Short helpful articles: "What to do when your semi breaks down on I-70",
  "Colorado chain law for truckers (Code 15/16)", "Winter gelled-fuel tips",
  "How to find your mile marker". These answer real searches and can be shared in
  trucker Facebook groups.
- Real photos of the owner and truck on the homepage; a short "About us" story.
- Testimonials with the driver's first name and company (with permission).
- FAQ section with `FAQPage` structured data (hours, area, payment, how fast).

## 6. Listings and links (citations)

Get listed with identical name/phone: Bing Places, Apple Business Connect (iPhone Maps),
Yelp, Facebook page, BBB, **FindTruckService**, **TruckDown**, **Truckers Report**
directory, local chamber of commerce. Ask truck stops and parts suppliers you work with
to link to you.

## 7. Keep it fast

The site is already one light HTML file, which is great. Keep it that way: no heavy
page builders, compress photos (WebP), and check with PageSpeed Insights after changes.
Set up **Google Search Console** to see which searches show the site.

---

**Suggested next step:** send the real phone number, business hours, exact service area,
and services/prices, and items 1–6 of section 1 can be built in one go.

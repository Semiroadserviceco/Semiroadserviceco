# Ideas: easier website, more Google Search and Maps traffic

Run date: 2026-12-12. Written for the current one-page draft (`index.html`).
Ordered by impact for the effort. Later runs should add new ideas below rather than repeat these.

## 1. Google Maps: this matters more than the website

For "semi truck repair near me", the Google Maps results (the "map pack") get most of the calls.
The website helps, but the Google Business Profile does most of the work.

1. **Create and verify a Google Business Profile** as a *service-area business*.
   Hide the street address (you go to the truck), and list the cities and counties you cover (up to 20).
2. **Categories.** Primary: *Truck repair shop*. Secondary: *Roadside assistance service*, *Mobile mechanic*
   if offered in the picker, *Tire shop* (if you sell tires), *Diesel engine repair service*.
   Don't add *Towing service* unless you tow.
3. **Business name = the real name only** ("Semi Road Service"). Adding keywords like
   "24/7 Truck Repair Denver" to the name can get the listing suspended.
4. **Hours.** Set 24 hours only if someone really answers at 3 a.m. Listings that show "Open now" win at night.
5. **Reviews are the biggest ranking factor you control.**
   - Text every driver a short review link right after the job (GBP gives you a link).
   - Print a QR code to the review link on the emailed invoice.
   - Reply to every review, and name the service and the place in the reply ("glad we got your air leak fixed on I-70 near Limon").
6. **Photos every week:** the service truck, repairs in progress, the truck at known spots (Eisenhower Tunnel, Pilot at Commerce City). Real photos beat stock.
7. **Services list and Products** in the profile: one entry per service with a short description and a "starting at" price if you can.
8. **Use the website link with tracking:** `https://semiroadserviceco.com/?utm_source=google&utm_medium=gbp` so you can see how many visits come from Maps.
9. **Same name, phone and website everywhere.** Also list on: Bing Places, Apple Business Connect (Apple Maps, used by iPhone drivers), Yelp, BBB, and trucking directories drivers really use: FindTruckService, TruckDown, Trucker Path.

## 2. Website fixes that help both drivers and Google

Quick wins in the current page:

- **Make the phone number a tap-to-call link** (`<a href="tel:+17205550142">`). Right now it's plain text; on a phone, that's the most important button on the page.
- **Sticky "Call now" bar at the bottom on phones**, always visible while scrolling.
- **"Text us" button** (`sms:` link). Many drivers prefer texting from a noisy shoulder.
- **"Share my location" button in the form.** One tap uses the phone's GPS and adds a Google Maps link to the request, so the driver doesn't need to know the mile marker.
- **Photo upload** in the form ("send a photo of the problem") helps you bring the right parts.
- **Better title tag:** `Mobile Semi Truck Repair in Denver & Colorado | 24/7 Roadside | Semi Road Service` (keep it under ~60 characters if you can).
- **Before launch:** remove the draft bar and the example data in the form, and connect the form to something that really sends (GitHub Pages can't receive forms; Formspree, Basin or a Google Form work).
- **Payment methods drivers look for:** fuel cards and fleet payments (Comdata/Comchek, EFS, T-Chek), cards, and carrier billing. Put them near the phone number.
- **Trust details:** years in business, insured, ASE or similar certifications, real photos of you and the truck, a typical arrival time.

Technical SEO (small, one-time):

- `LocalBusiness` structured data (JSON-LD) with name, phone, `areaServed`, hours, and payment methods. Add it once the real phone number is confirmed; wrong data hurts.
- `robots.txt`, `sitemap.xml`, a canonical link, and Open Graph tags (so links shared in texts and WhatsApp show a nice preview).
- Add the site to **Google Search Console** and submit the sitemap; it shows which searches you appear for.
- Keep it fast: the single-file page is already good. Add a favicon.

## 3. More pages = more searches you can show up for

One page can only rank for a few searches. Add a small number of **genuinely useful** pages, not copy-paste city pages (Google ignores those):

- **One page per service:** "Mobile truck tire repair in Denver", "Semi truck air leak repair", "Jump start for semi trucks", "Out of DEF". Each with what you do, typical price range, how fast, photos, and FAQ.
- **Highway pages:** "I-70 semi truck roadside repair" (mountain corridor, Eisenhower Tunnel, Vail Pass, Limon), "I-25 Fort Collins to Pueblo", "I-76 to Fort Morgan". Mention exits, truck stops and chain-up areas you cover. This is content competitors don't have.
- **City pages only where you really work often**, with something specific to each (local truck stops, industrial areas, typical response time).
- **FAQ section** on the home page: "How fast can you get to me?", "Do you work at night and in snow?", "How do I pay?", "Do you bill my carrier?". These answer what people type into Google.

## 4. Content that gets shared (and gets links)

Free, practical pages truckers and dispatchers bookmark and share. Links from other sites raise rankings.

- **Colorado chain law guide for truckers** (when it applies on I-70, where the chain-up stations are, fines). Very searched every winter.
- **Truck parking and truck stops along I-70 / I-25** with a simple map.
- **"What to do when your semi breaks down in Colorado"** checklist (safety, triangles, what to tell the mechanic). Printable for fleets to give drivers.
- **Winter prep checklist** (gelling fuel, air dryer, batteries), timed for October to November.

## 5. Ideas that bring repeat business

- **Fleet / dispatcher page:** net-30 billing, one invoice per unit, a dedicated number. Fleets call again and again; one fleet can be worth hundreds of drivers.
- **Languages:** many US drivers speak Spanish, Russian/Ukrainian or Punjabi. A short page or a language switch for the key info ("call us, we come to you, how to pay") can win calls competitors miss. Answer reviews in the same language.
- **Job log with photos on the site** ("Recent jobs": "Blowout, I-25 SB MM 182, fixed in 45 min"). Fresh, local, real content and proof you work there.

## Suggested order

1. Google Business Profile + first 10 reviews.
2. Tap-to-call, sticky call bar, real form, remove draft content.
3. Search Console, sitemap, structured data.
4. Service pages and the I-70 page.
5. Chain law guide before the winter peak.

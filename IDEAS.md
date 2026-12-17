# Website ideas: Google Search and Google Maps

Research run: 2026-12-17. Each run adds a dated section at the top.

## 2026-12-17

### Quick fixes in the current `index.html` (biggest wins, least work)

1. **Make the phone number tappable.** The number in the hero sign and the footer is plain text. Wrap it in
   `<a href="tel:+1720...">`. Most drivers find you on a phone at the roadside, and "Call" is the action Google counts.
2. **Replace the placeholders before going live.** The phone (555 number), the draft bar and the pre-filled form
   values ("Mike R.", "Example Freight LLC") must go. Google can index them and fake data hurts trust.
3. **Better `<title>` and description.** "Semi Road Service" alone says nothing to Google. Use something like
   `24/7 Mobile Semi Truck Repair in Denver, CO | Semi Road Service`, with the city and service in it.
4. **Add LocalBusiness structured data (JSON-LD).** Use type `AutoRepair` (or `LocalBusiness`) with name, phone,
   `areaServed` (the cities), `openingHours` 24/7, `url` and `sameAs` (the Google Business Profile link). This helps
   Google tie the website to the Maps listing.
5. **Add `robots.txt`, `sitemap.xml`, a canonical link, a favicon and Open Graph tags** (the preview shown when
   a dispatcher shares the link by text).
6. **Make the form actually send.** Right now it only shows a preview. A free option for GitHub Pages is Formspree
   or a Google Form; otherwise the requests are lost.

### Google Maps (Google Business Profile), where most calls will come from

- **Create and verify a Google Business Profile as a service-area business** (address hidden, coverage set to the
  cities you really drive to). Google suspends listings that claim 24/7 hours they don't really keep, so only list
  24/7 if it's true.
- **Primary category: "Truck repair shop"** (not "Auto repair shop"). Secondary: "Mobile mechanic",
  "Trailer repair", "Tire shop" or "Diesel engine repair service" as they fit.
- **Name, phone and website must match exactly** on the website, the profile and every directory (NAP consistency).
- **Reviews are the #1 thing you control.** After each job, text the driver a direct review link. Steady new reviews
  (recency) matter as much as the total. Reply to every review.
- **Post weekly on the profile** (photos of real jobs, a winter-starts tip, I-70 chain-law reminder). Active profiles
  outrank dormant ones. Turn on messaging.
- **Add real photos**: the service truck with logo, jobs at the roadside, the team.

### New pages that bring search traffic

- **One page per service** (`/tire-service`, `/air-brake-repair`, `/jump-start`, `/fuel-def-delivery`,
  `/trailer-electrical`). Surveys of local SEO experts rank "a dedicated page per service" as the top website factor.
- **One page per city or corridor** (`/denver`, `/colorado-springs`, `/fort-collins`, `/i-70-mobile-truck-repair`).
  Competitors already do this, including pages per interstate exit (e.g. "I-25 exit 214B"). Each page needs real,
  unique text: local exits, truck stops, typical response time. Not copy-paste.
- **FAQ section** with FAQPage schema: "How fast can you get to I-70 at Vail Pass?", "Do you bill my carrier
  directly?", "Do you carry tires for trailers?", "What does a roadside call cost?". These also get picked up by
  Google's AI answers.
- **Seasonal page: Colorado winter breakdowns** (gelled diesel, dead batteries, chain-law, Eisenhower Tunnel and
  Vail Pass). Timely for December to March and very local.

### Easy-to-use ideas for drivers

- **"Share my location" button** on the request form that fills in GPS coordinates with one tap (browser
  geolocation). Drivers often don't know the mile marker.
- **Sticky "Call now" bar** at the bottom of the screen on phones.
- **Text-us option** (`sms:` link with a pre-written message: "Broken down at ...").
- **Fleet page** for dispatchers: billing by PO, net terms, a way to save truck unit numbers. Fleets bring repeat
  work.
- **Spanish version** of the key page; many drivers in Colorado search in Spanish.

### Directories and links (citations)

Google Business Profile, Bing Places, Apple Business Connect (Apple Maps), Yelp, Facebook, plus trucking-specific
listings such as FindTruckService, TruckDown and Truckers Report. Same name/phone/website everywhere.

### Suggested order

1. Real phone + tap-to-call + title/description + JSON-LD (1 hour).
2. Google Business Profile set up and verified, review-request text ready.
3. Working form + "share my location".
4. Service pages, then city/corridor pages, then FAQ.

### Sources

- [BrightLocal: Google local algorithm and ranking factors](https://www.brightlocal.com/learn/google-local-algorithm-and-ranking-factors/)
- [Whitespark: Local Search Ranking Factors](https://whitespark.ca/local-search-ranking-factors/)
- [Loganix: Google local search ranking factors](https://loganix.com/google-local-search-ranking-factors/)
- [BrightLocal: GBP for service-area businesses](https://brightlocal.com/learn/gbp-for-service-area-businesses/)
- [BizIQ: Diesel repair SEO playbook](https://biziq.com/blog/diesel-repair-seo-the-playbook-to-dominate-local-search-drive-fleet-leads/)
- [BizIQ: Mobile mechanic SEO](https://biziq.com/blog/mobile-mechanic-seo-the-complete-local-guide-to-attracting-more-car-repair-customers-online/)
- [4 Road Service: example of per-exit pages](https://www.4roadservice.com/i-25-us-87-exit-214b/trailer-repair)
- [Truck Parts & Service: Mobile Wrench expands in Colorado (competitor)](https://www.truckpartsandservice.com/maintenance/service-and-repair/article/15754964/mobile-wrench-expands-rapidresponse-services-in-colorado)

Note: most ranking-factor sources are surveys and vendor blogs, not Google itself. Check Google's Business Profile
guidelines before relying on any single rule.

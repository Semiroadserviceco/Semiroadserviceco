# Ideas: getting Semi Road Service found on Google Search and Google Maps

Written 2026-12-02 after reviewing `index.html` (the one-page draft).
Ordered by impact for a mobile truck repair business. Most drivers find
roadside help on a phone, in a hurry, by searching "semi truck repair near me"
or "mobile truck tire repair I-70". The site and the Google Business Profile
have to win that moment.

## 1. Google Maps (biggest lever, mostly outside the website)

1. **Create / claim the Google Business Profile** as a *service-area business*
   (hide the street address, list the cities and counties you cover).
   - Primary category: **Truck repair shop**.
   - Secondary: *Roadside assistance service*, *Mobile mechanic*/*Truck tire
     service* (pick what Google offers that matches real work).
   - Hours: say 24 hours only if you really answer 24/7. Google ranks
     "open now" results higher at 2 a.m., but missed calls lose reviews.
2. **Reviews are the #1 Maps ranking factor you control.** Text every driver
   a direct review link right after the job (it can go on the emailed
   invoice too). Ask them to mention the service and place, e.g. "fixed my
   air leak on I-70 near Limon". Reply to every review.
3. **Photos weekly**: the service truck, real jobs at truck stops, the team.
   Geotagged phone photos from real job sites help.
4. **Google Posts** once a week (a job you did, winter-start tips, coverage
   changes). Keeps the profile "active".
5. **Same name, phone and website everywhere (NAP)**: Google, Apple Business
   Connect, Bing Places, Yelp, Facebook, and trucking directories drivers
   actually use (FindTruckService, TruckDown, Trucker Path). Mismatched
   phone numbers hurt Maps rankings.
6. Use the **real local phone number** on the profile (not a call-tracking
   number as the primary).

## 2. Quick wins in the current `index.html`

| Problem now | Fix |
|---|---|
| `<title>` is just "Semi Road Service" | `Mobile Semi Truck Repair Denver & Colorado 24/7 \| Semi Road Service` |
| Phone number is plain text, not tappable | Wrap in `<a href="tel:+1...">` everywhere (hero, sticky bar, footer). A driver on the shoulder needs one tap. |
| No sticky call button on mobile | Add a fixed bottom bar on phones: **Call now** + **Text us** (`sms:`). |
| No structured data | Add `LocalBusiness`/`AutoRepair` JSON-LD (template below). |
| No Open Graph / favicon | Add `og:title`, `og:image`, favicon, so shared links look trustworthy. |
| Form only previews, sends nothing | Connect it (Formspree, Netlify Forms, or SMS/email), or hide it and push calls until it works. A broken form loses jobs. |
| No `robots.txt` / `sitemap.xml` | Add both and submit the sitemap in Google Search Console. |
| Draft bar + placeholder data | Replace phone, cities and services with real ones before Google indexes the site. |
| Google Fonts block first paint | Fine for now; later self-host or trim weights for faster mobile load (Core Web Vitals). |

## 3. More pages = more searches you can rank for

One page can only rank for a few phrases. Add simple pages, each with a
unique title, a real paragraph or two, photos, and the call button:

- **Service pages**: `/mobile-truck-tire-repair/`, `/air-brake-repair/`,
  `/semi-jump-start/`, `/diesel-def-delivery/`, `/trailer-electrical-repair/`.
- **Area pages** (only for places you really serve, with something specific
  to each, not copy-paste): `/denver/`, `/aurora/`, `/commerce-city/`,
  `/colorado-springs/`, `/fort-collins/`, plus highway pages like
  `/i-70-truck-repair/` and `/i-25-truck-repair/` that mention exits, truck
  stops and mile-marker ranges you cover.
- **FAQ page** with real driver questions: "How fast can you get to me?",
  "Do you bill my carrier / accept Comdata, EFS, fleet cards?", "Do you work
  in snow on I-70 mountain corridor?", "What does a roadside tire call cost?".
  Add `FAQPage` schema.
- **"Recent jobs" log**: short posts with a photo, place and fix. Cheap to
  write, shows real local activity, good for both Search and Maps.

## 4. Easy-to-use ideas drivers will love (and that keep people on the page)

- **"Share my location" button** that fills the request with GPS coordinates
  (browser geolocation) plus a mile-marker field. Huge for drivers who don't
  know exactly where they are.
- **Text-first option**: many drivers prefer texting a photo of the problem.
- **Clear price ranges** ("service call from $X, tire mount from $Y"). Pages
  with prices convert better and get linked/quoted more.
- **Payment methods badges**: fleet cards, Comdata, EFS, T-Chek, card,
  invoice to carrier.
- **Fleet/dispatcher page**: net-30 billing, PO numbers, account setup. Fleet
  managers search too and bring repeat work.
- **Spanish / Russian / Ukrainian language toggle** if you can take calls in
  those languages. Many drivers search in them and competitors rarely do.
- **Winter page**: chain-law info for I-70, cold-start/gelled-fuel service.
  Seasonal searches spike every storm.

## 5. Measure it

- **Google Search Console**: verify the domain, submit sitemap, watch which
  searches show the site.
- **GBP Insights**: calls, direction requests, searches.
- Track calls from the site (`tel:` link click events in GA4) so you know
  what works.

## Ready-to-paste structured data (fill in the real values)

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  "name": "Semi Road Service",
  "url": "https://semiroadserviceco.com/",
  "telephone": "+1-XXX-XXX-XXXX",
  "image": "https://semiroadserviceco.com/truck.jpg",
  "priceRange": "$$",
  "openingHours": "Mo-Su 00:00-23:59",
  "areaServed": ["Denver, CO", "Aurora, CO", "Commerce City, CO", "Brighton, CO",
                 "Castle Rock, CO", "Fort Collins, CO", "Colorado Springs, CO"],
  "address": { "@type": "PostalAddress", "addressLocality": "Denver",
               "addressRegion": "CO", "addressCountry": "US" },
  "sameAs": ["<Google Business Profile URL>", "<Facebook URL>"],
  "hasOfferCatalog": { "@type": "OfferCatalog", "name": "Mobile semi truck repair",
    "itemListElement": [
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Mobile truck tire repair" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Air brake repair" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Semi truck jump start" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Diesel and DEF delivery" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Trailer electrical repair" } }
    ] }
}
</script>
```

## Suggested order of work

1. Real phone/area/services in the site + `tel:` links + sticky call bar + title.
2. Google Business Profile live and verified; start the review-request habit.
3. JSON-LD, sitemap, robots.txt, Search Console.
4. Service pages, then 3–5 area/highway pages, then FAQ.
5. Directory listings (same NAP everywhere), weekly photos and posts.

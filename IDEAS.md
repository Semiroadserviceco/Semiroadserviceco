# Ideas: an easy site that ranks in Google Search and Google Maps

These ideas are based on the current `index.html`, a single-page draft for mobile semi truck repair in Colorado. They are grouped by impact. Items marked **(quick)** take less than an hour.

---

## 1. Google Maps: the biggest win for a roadside business

Most drivers search "semi truck repair near me" or "mobile truck tire repair" from their phone. Google answers those with the **Maps 3-pack**, before the regular results. The 3-pack is ranked from your **Google Business Profile**, not from your website.

1. **Create and verify a Google Business Profile** (business.google.com).
   - Choose **service-area business** and hide your street address. You come to the truck, and a home address in the listing can get the profile suspended.
   - Main category: **Truck repair shop**. Extra categories: *Mobile mechanic*, *Tire shop*, *Roadside assistance service*, *Towing service* (only if you tow).
   - Service areas: list the actual cities and counties you cover, such as Denver, Aurora, Commerce City, Brighton, Castle Rock, Fort Collins and Colorado Springs.
   - Hours: set **Open 24 hours** only if someone really answers at 3 a.m. Google can see when calls go unanswered.
   - Add every service from the website as a GBP "Service", with a short description of each.
   - Website link: `https://semiroadserviceco.com/?utm_source=gbp` so you can see in analytics how many visits come from Maps.
2. **Keep the business name, phone number and website the same everywhere.** Google checks that these match across listings. Pick one real phone number and use it on the site, GBP and all directories. The site still shows the 555 placeholder.
3. **Get reviews. This is the main ranking factor you control.**
   - Get the short review link from GBP and turn it into a QR code.
   - Put the review link in the invoice email ("How did we do? Leave a review"), in a follow-up text after each job, and on a sticker on the service truck.
   - Reply to every review. Mention the service and the place where it makes sense, for example "Glad we got your trailer air leak fixed on I-70 near Limon".
   - Never buy reviews or offer discounts for them. Google removes them and can suspend the profile.
4. **Post real job photos to GBP every week**: the service truck, tire changes at night, snow jobs. Active profiles rank better and get more calls. A one-line "Google Post" ("Out on I-25 tonight, 20 min ETA to Castle Rock") also counts as activity.
5. **List the business in trucker directories** where drivers search and Google crawls: FindTruckService, TruckDown, Trucker Path (Truck Services), Bing Places, Apple Business Connect (for Apple Maps and Siri), Yelp. Use the same name, phone and website as GBP.

## 2. Website quick wins (Google Search)

- **Make the phone number tappable (quick).** It is plain text right now. A driver on the shoulder should be able to call with one tap:
  `<a href="tel:+17205550142">(720) 555-0142</a>`. Also add a **Text us** button: `<a href="sms:+17205550142">`.
- **Add a sticky "Call now" bar on mobile (quick).** Keep it pinned to the bottom of the screen. On phones it is the button that brings in the most calls.
- **Add LocalBusiness structured data (quick).** This tells Google exactly what the business is and where it works. Paste it into `<head>` and fill in the real values:

  ```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    "name": "Semi Road Service",
    "url": "https://semiroadserviceco.com/",
    "telephone": "+1-720-555-0142",
    "image": "https://semiroadserviceco.com/truck.jpg",
    "priceRange": "$$",
    "openingHours": "Mo-Su 00:00-23:59",
    "areaServed": ["Denver CO","Aurora CO","Commerce City CO","Brighton CO","Castle Rock CO","Fort Collins CO","Colorado Springs CO"],
    "address": { "@type": "PostalAddress", "addressLocality": "Denver", "addressRegion": "CO", "addressCountry": "US" },
    "sameAs": ["<Google Business Profile link>", "<Facebook link>"]
  }
  </script>
  ```
- **Improve the title and description (quick).** "Semi Road Service" alone doesn't match what people type. Better:
  `<title>Mobile Semi Truck Repair Denver & Colorado | 24/7 Roadside | Semi Road Service</title>`
- **Add the basic files (quick):** `<link rel="canonical">`, Open Graph tags (so the link looks good when shared in texts and WhatsApp), a favicon, `robots.txt` and `sitemap.xml`.
- **Set up Google Search Console and Bing Webmaster Tools (quick).** Submit the sitemap. Search Console shows which searches you appear for.
- **Make the form actually send.** It is preview-only right now. Formspree, Basin or Netlify Forms work on a static site with no backend. Have it text or email you right away.
- **Use real photos** of the truck, the crew and jobs, instead of icons only. Name the files descriptively (`mobile-truck-tire-repair-denver.jpg`) and give them alt text.

## 3. More pages = more searches you can appear in

One page can rank for only a few searches. Give each main service and each main area its own page, with real, specific content. Avoid copy-paste pages that only swap the city name, because Google ignores them.

**Service pages** (one each, about 400–800 words, with photos, common problems, what to have ready and a call button):
- `/mobile-truck-tire-repair` (searched most often)
- `/semi-truck-air-brake-repair`
- `/truck-jump-start-battery`
- `/diesel-fuel-def-delivery`
- `/trailer-electrical-repair`
- `/reefer-repair` (if you do it; reefer is a profitable niche)

**Area and highway pages**, made useful for drivers:
- `/denver`, `/colorado-springs`, `/fort-collins` …, each listing the truck stops, typical response time and the highway exits you cover.
- `/i-70-truck-repair`: mountain corridor tips, chain law reminders, Eisenhower Tunnel and Vail Pass notes. Truckers search for these, and few competitors write about them.
- `/i-25-truck-repair`, `/i-76-truck-repair`.

**Helpful articles** that earn links and trust:
- "Colorado chain law for truckers: when and where" (a seasonal traffic spike every winter)
- "What to do when your semi breaks down on I-70"
- "Cold-start tips: gelled diesel and dead batteries in Colorado winters"
- "Glad-hand air leak: how to tell if it's safe to drive"

## 4. Features that make it easy to use (and get more calls)

- **"Use my location" button** on the form. The browser fills in the GPS coordinates and the nearest town, so drivers who don't know their mile marker can still be found. This would be a real difference from competitors.
- **Two-tap problem picker**: big buttons (Tire / Air leak / Won't start / Fuel / Lights / Other) instead of a dropdown, then the phone field.
- **Response-time strip**: "Typical arrival: Denver metro 45–60 min." Give honest ranges.
- **Photo upload** on the form ("Send a photo of the tire or leak"), so you can quote faster and bring the right part.
- **Fleet / dispatcher section**: net-30 billing, PO numbers, COI on request, a W-9 download. Fleets bring repeat work.
- **Spanish and Russian/Ukrainian versions.** Many Colorado drivers and small carriers speak these languages, and few local competitors offer them. Use separate pages (`/es/`) with `hreflang` tags, not an auto-translate widget.
- **FAQ section**: price ranges, payment methods (Comcheck, EFS, cards), whether you work in snow, how far you travel.
- **Keep it fast**: the page is already light. Keep it under about 1 second on 4G. Fonts can be self-hosted later to save a request.

## 5. Suggested order

1. Real phone number + `tel:` link + sticky call bar + better title (1 hour)
2. Google Business Profile created and verified (verification can take days, so start now)
3. Structured data, Search Console, sitemap (1 hour)
4. Working form + "use my location" (half a day)
5. Review system: QR code + review link in the invoice email (1 hour, then ongoing)
6. Directory listings (an afternoon)
7. Service pages, then area and highway pages, then one article per month
8. Weekly GBP photo + post (10 minutes a week)

Tell me which of these to build and I can add them to the site.

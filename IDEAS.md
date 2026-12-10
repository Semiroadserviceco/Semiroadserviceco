# Ideas: getting found on Google Search and Google Maps

Ideas for semiroadserviceco.com, ranked by how much they help and how easy they are.
Drivers search on a phone, at the roadside, often with words like
"semi truck repair near me", "mobile truck tire repair I-70" or "truck roadside service Denver".
Everything below aims at those searches.

## 1. Do these first (biggest effect, mostly free)

1. **Google Business Profile.** This is what puts you on Google Maps and in the
   "map pack" at the top of local results. It matters more than the website itself.
   - Create it at business.google.com as a **service-area business**: hide the home
     address and list the cities/counties you cover instead.
   - Primary category: "Truck repair shop". Add secondary categories such as
     "Mobile mechanic", "Tire service", "Roadside assistance service", "Towing service" (only if you tow).
   - Hours: mark **Open 24 hours** if that's true. 24/7 is a big ranking and click factor for breakdowns.
   - Add the website link, the real phone number, every service with a short description, and 10+ real photos
     (your service truck with logo, jobs on the roadside, tire changes, night calls).
   - Post an update every week or two (a recent job, a winter-tip post). Active profiles rank better.
2. **Real phone number and name everywhere, written the same way ("NAP").**
   Same business name, phone and city on the website, Google profile, Facebook, Yelp, and truck directories.
   The site still shows the placeholder (720) 555-0142.
3. **Reviews.** The number and freshness of Google reviews is one of the strongest Maps ranking factors.
   - After every job, text the driver and dispatcher a short review link (Google gives you one in the profile).
   - Put the link on the invoice email.
   - Reply to every review, mentioning the service and place ("Glad we got your trailer air leak fixed on I-70 near Limon").
4. **Tap-to-call button.** Make the phone number a `tel:` link and keep a "Call now" button stuck to the bottom of the
   screen on phones. Most of your customers will call, not fill a form.
5. **Submit the site to Google Search Console** and send it the sitemap (`sitemap.xml` and `robots.txt` are now in the repo).
   This shows which searches you appear for and flags problems.

## 2. Website changes that help ranking

6. **LocalBusiness structured data (JSON-LD)** in the page head, type `AutoRepair`, with name, phone, URL,
   `areaServed` (the cities), `openingHours: Mo-Su 00:00-23:59`, and the services. Helps Google connect the site
   to the Maps listing. Needs the real phone number before it goes in.
7. **Better title and description.** For example:
   `<title>24/7 Mobile Semi Truck Repair in Denver & Colorado | Semi Road Service</title>`.
   Put the main search words (mobile, semi truck, repair, Denver/Colorado, 24/7) in the title, the H1 and the first paragraph.
8. **One page per service.** `/tire-service`, `/air-brake-repair`, `/jump-start`, `/fuel-delivery`, `/electrical`.
   Each with 300+ words of real detail, prices or "from" prices if you can, photos, FAQs and a call button.
   Separate pages can each rank for their own search ("mobile semi tire repair").
9. **One page per area or highway.** `/denver`, `/colorado-springs`, `/fort-collins`, `/i-70`, `/i-25`, `/i-76`.
   Mention real landmarks: exits, truck stops, ports of entry, mountain passes (Eisenhower Tunnel, Vail Pass, Monument Hill).
   Write each one for real; copy-paste pages with only the city name changed can hurt.
10. **FAQ section** with `FAQPage` markup: "How fast can you get to me?", "Do you bill my carrier?",
    "Do you work on reefers/trailers?", "What does a roadside tire change cost?", "Are you open on holidays?".
    These match how people type questions into Google.
11. **Show trust:** years of experience, certifications (ASE, etc.), insurance, brands of tires carried,
    accepted payments (fleet cards like Comdata, EFS, T-Chek, if you take them), and a few real reviews on the page.
12. **Speed and phone friendliness.** The page is already one light file, which is good. Keep it that way:
    compress photos (WebP), add `width`/`height` on images, and check with PageSpeed Insights.

## 3. Get listed where truckers and fleets look

13. Truck-specific directories: FindTruckService, TruckDown, Breakdown Directory, Truckers Report forums,
    and the Trucker Path app. Many drivers search these instead of Google, and the links help Google trust the site.
14. General listings with the same NAP: Bing Places, Apple Business Connect (Apple Maps), Yelp, Facebook, BBB,
    Nextdoor. Apple Maps matters because many drivers use iPhones and CarPlay.
15. Ask truck stops, tire dealers and parts stores you work with to link to you, or list you on their
    "local services" board.
16. Introduce yourself to local fleets, brokers and towing companies as their after-hours mobile partner;
    their dispatchers send repeat work and often leave reviews.

## 4. Features that make the site easy to use (and bring people back)

17. **"Share my location" button** in the request form: one tap fills the GPS coordinates, so the driver doesn't
    need to know the mile marker.
18. **Text-us link** (`sms:`) next to the call button, for drivers who can't talk at the moment.
19. **Real form delivery:** send the form to your phone by text/email (Formspree, Netlify Forms, or a small
    serverless function), since GitHub Pages can't process forms by itself.
20. **Spanish version** of the key page (/es). Many Colorado drivers search in Spanish and few competitors have one.
21. **Winter content:** short posts like "Colorado chain law for trucks", "I-70 closures: what to do",
    "Air line freeze-ups and how to prevent them". Seasonal, useful content earns searches and shares
    every winter.
22. **Fleet account page:** a simple sign-up for companies that want net-30 billing. Fleets are repeat customers.

## Suggested order

Week 1: Google Business Profile, real phone number, tap-to-call, Search Console.
Week 2: structured data, new title/description, review-request habit.
Weeks 3-6: service pages, area/highway pages, FAQ, directory listings.
Ongoing: reviews, photos, profile posts, a winter post now and then.

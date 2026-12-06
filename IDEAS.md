# Ideas: getting found on Google Search and Google Maps

Written 2026-12-06 after reviewing the current site (`index.html`, one page, draft).
These are ordered by how much they help compared with how much work they take.

## 1. Fix first (quick, high impact)

1. **Make the phone number tappable.** Right now `(720) 555-0142` is plain text, so a
   driver on a phone has to copy it. Wrap it in `<a href="tel:+17205550142">` in the hero
   sign, footer, and add a **sticky "Call now" bar** at the bottom on mobile. For a
   breakdown business, calls are the main way Google judges that your listing is useful.
2. **Put the real phone number, business name and service area in.** Google Maps and
   Search compare the name, address/area and phone (NAP) on your site with your Google
   Business Profile. They must match exactly everywhere.
3. **Better page title and description.** Current title is only "Semi Road Service".
   Suggested:
   `Mobile Semi Truck Repair in Denver, CO | 24/7 Roadside | Semi Road Service`
   and a description that names the city, "24/7" and the main services.
4. **Add LocalBusiness structured data (JSON-LD)** so Google understands the business
   type, phone, hours (24/7), service area and website. Template at the end of this file.
5. **Remove the draft bar and the example form values** (Mike R., Example Freight) before
   launch, and connect the form to something real (Formspree, Netlify Forms, or an email
   / SMS service) so requests actually arrive.
6. **Add `robots.txt`, `sitemap.xml`, a favicon, and Open Graph tags** (so links shared in
   text messages and group chats show a preview), then submit the site in
   **Google Search Console**.

## 2. Google Maps (Google Business Profile)

- Create/claim a **Google Business Profile** as a *service-area business* (hide the home
  address, list the cities/counties you cover).
- Primary category: **Truck repair shop**. Check secondary categories that fit, such as
  roadside assistance, tire service and diesel repair.
- Hours: **Open 24 hours** (only if true; Google penalises wrong hours via user edits).
- Upload real photos: service truck with logo, jobs on the roadside, tire changes. Add a
  few new ones every month.
- **Reviews are the biggest Maps ranking factor you control.** Get the short review link
  from the profile and:
  - put a QR code + link on every emailed invoice ("Happy with the fix? 30 seconds"),
  - text the link to the driver right after each job,
  - reply to every review, mentioning the service and city naturally.
- Post a Google Business update every week or two (a job you did, winter tips, etc.).
- Answer common questions in the profile's Q&A / description.

## 3. Get listed where truckers and fleets look

Same name, phone and website on each:
- Truck-specific directories: **FindTruckService**, **TruckDown**, **Truck Stop / NATSO
  roadside listings**, Trucker Path.
- **Bing Places** and **Apple Business Connect** (Apple Maps is the default on iPhones).
- Fleet roadside programs and breakdown dispatch networks (they call you with jobs and
  they link to you).
- Local chambers of commerce and Colorado trucking associations.

## 4. More pages = more searches you can show up for

One page can only rank for a few searches. Add useful (not copy-paste) pages:
- **One page per service:** mobile truck tire repair, trailer air leak repair, semi
  jump start / battery, diesel & DEF delivery, trailer lights & 7-way repair.
- **One page per area you really cover:** e.g. "Mobile truck repair on I-70 near
  Denver", "...Colorado Springs", "...Fort Collins". Mention real exits, truck stops,
  weigh stations and typical problems there (mountain passes, Eisenhower Tunnel chain-up
  areas, cold-weather starts). Thin pages that only swap the city name can hurt.
- **FAQ page:** "How much does a mobile tire change cost?", "How fast can you get to
  me?", "Do you bill my carrier directly?", "Do you work on reefers / trailers?",
  "Do you accept Comdata / EFS / fleet cards?".
- **Short guides** truckers actually search for: "What to do when your semi breaks down
  on I-70", "Colorado chain law for trucks", "Air leak: is it safe to drive?". These bring
  traffic and links.

## 5. Make it easier to use (ideas for the request form)

- **"Use my location" button** on the form: one tap fills GPS coordinates and a Google
  Maps link, so a driver doesn't need to know the mile marker.
- **Text/WhatsApp button** next to Call, since many drivers prefer texting.
- **Photo upload** of the problem (tire, leak, dash warning) so you bring the right parts.
- **Languages:** add Spanish and Russian/Ukrainian (and possibly Punjabi) versions of the
  main page; many drivers search in those languages and few competitors do.
- **Show price ranges or the call-out fee** and the usual arrival time. Clear pricing
  builds trust and earns more calls.
- **Fleet / company account page:** net-30 billing, PO numbers, invoices emailed
  automatically. Fleet managers search for this and bring repeat work.
- Real **customer review quotes** on the page (with permission), linked to Google.

## 6. Technical

- Keep it fast: it is already a light page; compress any photos (WebP) and consider
  self-hosting the fonts.
- Check it with **PageSpeed Insights** and the **Rich Results Test** after the JSON-LD
  is added.
- Add Google Analytics or a simple privacy-friendly counter, and track phone-link taps
  as conversions.

---

### JSON-LD template (fill in real details before using)

Put this inside `<head>` in `index.html`:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  "name": "Semi Road Service",
  "url": "https://semiroadserviceco.com/",
  "telephone": "+1-720-555-0142",
  "description": "24/7 mobile semi truck and trailer repair across Colorado: tires, air and brakes, jump starts, fuel and DEF, electrical.",
  "openingHours": "Mo-Su 00:00-23:59",
  "priceRange": "$$",
  "areaServed": [
    {"@type": "City", "name": "Denver"},
    {"@type": "City", "name": "Aurora"},
    {"@type": "City", "name": "Colorado Springs"},
    {"@type": "City", "name": "Fort Collins"},
    {"@type": "State", "name": "Colorado"}
  ],
  "sameAs": [
    "GOOGLE BUSINESS PROFILE LINK",
    "FACEBOOK OR OTHER PROFILE LINKS"
  ]
}
</script>
```

# Search + Maps: what this run built, and new ideas

Run of 2026-12-03. Earlier runs (branches `claude/charming-cray-0mg2g0`,
`-m26sio`, `-4uphcc`, `-8xscvc`) each wrote a similar `IDEAS.md`; the most
complete is on `claude/charming-cray-8xscvc`. This run builds the parts that
don't need your real business details, and lists only ideas those files missed.

## Built on this branch (ready to merge)

- Title and description now name the searches drivers type: "mobile semi truck
  repair", Denver, Colorado, 24/7, I-25 / I-70 / I-76.
- Canonical URL, Open Graph tags (link preview when texted), favicon, theme color.
- Phone number is tap-to-call (`tel:`) in the hero and footer, plus a
  "Text a photo of the problem" (`sms:`) link.
- Sticky **Call now / Text us** bar on phones.
- **Use my location** button on the form: adds GPS coordinates and a Google
  Maps link for drivers who don't know the mile marker.
- Removed the fake example values from the form (now hint text only).
- `robots.txt` and `sitemap.xml` for Google Search Console.

Still placeholder: phone `(720) 555-0142` (change it in 5 spots: search
`5550142`), cities, highways and the draft bar. LocalBusiness JSON-LD is left
out on purpose until the phone number is real (template in the 8xscvc IDEAS.md).

## New ideas not in the earlier lists

1. **Merge `add-jobs-and-invoices`** so the form really sends requests. Right
   now it only previews, and a dead form costs jobs and trust.
2. **WhatsApp button** next to Call/Text. Many owner-operators (especially
   Spanish, Russian and Ukrainian speakers) use WhatsApp first.
3. **"Available now" line** at the top ("2 service trucks free, about 45 min
   to Denver metro"). Even updated by hand, it gets the call over a competitor.
4. **QR codes offline**: on the service truck, invoices, and cards left at
   truck stops on I-70/I-76 (Pilot, Love's, TA). People search the business
   name, and brand searches help Maps ranking.
5. **Ask for the review in the invoice email** with the direct Google review
   link. The invoice system on `add-jobs-and-invoices` already sends that email.
6. **GBP Services list with prices** ("Roadside tire change from $___"). Google
   shows them on the Maps listing, and price visibility gets calls.
7. **Exit-by-exit coverage table** on a highway page (I-70 exits 280-360
   etc.) with typical arrival times. Matches searches like "truck repair
   I-70 exit 316" that big competitors don't target.
8. **Storm-day banner** for chain-law / closures on I-70 with "we're running"
   status. Search interest spikes during storms; be the fresh result.
9. **Google Local Services Ads**: check whether a truck-repair category is
   offered in your area. Pay-per-lead, shown above Maps results.

---

# Run of 2026-12-04

This branch now includes everything from `claude/charming-cray-owtnn1`, plus:

- **New page: `/colorado-chain-law/`.** A plain-English I-70 chain law guide
  for truckers, with Level 1/2, the corridor and season, fines (linked to
  CDOT), winter breakdown tips, and a call button. Drivers search this every
  December, and it's the kind of useful local page that earns links (from
  driver forums and Facebook groups) and brand searches, which also help
  Maps. Linked from the homepage coverage section and added to `sitemap.xml`.
  **Check the fine amounts against CDOT**: official pages disagree.

## Note on this schedule

Six runs have now produced mostly the same idea list. Further ideas won't
help much until these blockers are fixed:

1. Real phone number (replace `5550142` everywhere), real cities and
   services, then remove the draft bar.
2. Merge this branch and `add-jobs-and-invoices` into `main` so the site
   goes live with a form that works.
3. Create and verify the Google Business Profile.

Consider changing this scheduled task to "build the next item from
NEXT-IDEAS.md" instead of "find new ideas".

## Next content pages to build (one a week)
- `/i-70-truck-repair/`: exits and truck stops covered, arrival times.
- `/gelled-diesel-help/`: cold-snap searches ("semi fuel gelled Denver").
- `/mobile-truck-tire-repair-denver/`: the highest-intent service search.

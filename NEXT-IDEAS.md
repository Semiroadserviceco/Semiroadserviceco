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

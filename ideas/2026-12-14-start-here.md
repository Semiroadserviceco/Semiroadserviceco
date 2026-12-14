# Start here: one checklist instead of 15 idea lists

Run date: 2026-12-14.

This routine has now run about 15 times. Every run left an ideas list on its own
`claude/charming-cray-*` branch, and the lists say almost the same thing. `main` has not
changed since 2026-11-27: the live site still has the placeholder phone number
(720) 555-0142, the yellow "Draft preview" bar and a form pre-filled with "Mike R." that
doesn't send anything. Google can't rank a site with a fake phone number, and Maps needs
a Google Business Profile, which no list can make for you.

Today's search found no new Google Business Profile features to act on. So this file
doesn't add another long list. It puts the earlier ones in order, as one checklist.

## What only you can do (blocks everything else)

- [ ] **Tell me the real details:** business phone, hours, the cities or highways you
      really cover, and whether you have a shop address or are mobile only.
- [ ] **Create the Google Business Profile** at business.google.com as a *service-area
      business* (hide your home address). Primary category: **Truck Repair Shop**.
      Add "Mobile mechanic" or "Trailer repair service" as extra categories if they fit.
      Verification can take days, so start this now.
- [ ] **Set the service area by city or county.** Google no longer allows a radius, and
      you can list up to 20 areas. Use the same cities on the site.

## What I can do once I have the details (about 1 day of work, already mostly written)

- [ ] Put the real phone number in and remove the draft bar and the example form values.
- [ ] Merge branch `claude/charming-cray-fr6gak`. It already has: tap-to-call, a sticky
      call bar on phones, a "share my GPS location" button, a better page title and
      description, robots.txt, sitemap.xml and a Colorado chain law guide page.
- [ ] Merge PR #1 (`add-jobs-and-invoices`) so the form really sends requests to you.
- [ ] Add business structured data (JSON-LD) with the real name, phone and area.
- [ ] Load the fonts from the site itself instead of Google Fonts (3 font families
      today), so the page loads faster on weak highway signal.
- [ ] Submit the site to Google Search Console and Bing Webmaster Tools.

## Your first month after launch

- [ ] Ask every driver for a Google review (text them the review link after the job).
- [ ] Add 2-3 real job photos to the Google profile each week.
- [ ] Same name, phone and website on Apple Maps, Bing Places, Facebook and trucker
      directories (e.g. FindTruckService, TruckDown).
- [ ] Set up missed-call text-back on your business phone.

## Later (pick when the basics are live)

One page per service and per city/highway, a price guide, FAQ, fleet accounts page,
Spanish version, short YouTube repair videos, partner links with tow companies and truck
stops. Details are in `ideas/2026-12-13-new-ideas.md` on branch
`claude/charming-cray-jbl0wt` and `ideas/2026-12-12-google-search-and-maps.md` on
`claude/charming-cray-jzr3on`.

## Suggestion about this routine

Running it daily keeps producing the same ideas. Consider pausing it, or changing it to
"check whether the site is live and what still blocks it" once a week, until the
checklist above is done.

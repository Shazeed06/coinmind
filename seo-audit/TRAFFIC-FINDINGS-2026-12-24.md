# Why traffic is low, 24 Dec 2026

Sources: Search Console and GA4 in the local Chrome, live Google results, Google's Search Status feed, and this repo.

## The 20 Dec drop is real

An earlier version of this file called the drop a likely reporting fault. That was wrong: it relied on GA4's total organic figure, where steady Bing traffic hid the Google loss.

- Search Console: impressions fell from 3,536 on 19 Dec to about 400 on 20 Dec and near zero on 21-22 Dec. The hourly view on 24 Dec shows 8 impressions in 24 hours.
- GA4, google / organic only: 11 sessions on 16-19 Dec, 4 on 20-23 Dec (-64%).
- Search Console messages: no penalty notice.
- Timing: Google's December core update finished on 18 Dec, and a deploy late on 18 Dec added 27 near-duplicate salary pages. Either or both could have contributed; neither is proven.

The long-standing problem is real: average position about 40, CTR 0.1%, 61 Google clicks in 28 days.

## Was it the redesign?

The version from just before the 16 Dec redesign was rebuilt and compared with the current one on 586 pages.

- Text, titles, canonicals, H1s and structured data: essentially unchanged. No header or footer links lost on the pages sampled.
- Fault found: a scroll-reveal script made every block below the first screen invisible until the visitor scrolled, on every page (68-112 blocks per page in a rendered test). Fixed on branch `fix/never-hide-content`. Google usually renders with a very tall screen, so this may not explain the drop.
- Four IPO pages lost 21-47% of their text: upcoming-ipo, sfc-environmental-technologies-ipo, ss-retail-ipo, zepto-ipo.
- The move from www to the main domain in October looks healthy: www impressions faded while the main domain's grew.

## Ruled out

Manual action, security issue, removal request, robots or noindex block, server errors (host status clean, 97% 200s), deindexing (URL inspection: "URL is on Google").

## What holds the site back

Google does not confirm reasons. These are the weaknesses found.

1. **Wrong prices on "live" pages.** Gold and silver used 6% import duty; it has been 15% since 13 May 2026. Pages were about 9% low.
2. **Frozen "live" data.** The OpenNext cache is read-only, so `revalidate` never ran. Prices and currency rates stayed at the last deploy (18 Dec).
3. **Inflated YouTube earnings.** Finance RPM was shown as Rs 250-450; published estimates are about Rs 90-250.
4. **Almost no authority.** 16 external links in total, mostly small directories.
5. **Near-duplicate pages.** 92 salary pages (about 96% shared text) and 25 gold city pages that differ only by a small premium with no source.

## Real audience

GA4, 26 Nov - 23 Dec: 1,189 users, but China (415) and Singapore (279) have 0 s engagement and look like bots. India is 259 users at 1m 39s.

## Fixed in code

- Import duty 15%, in one named constant. Rs 12,587/g against Rs 12,698 in the market for Hyderabad 24K.
- Gold, silver and `/api/rates` fetch at request time with a one-hour memory cache; pages show the date the price was fetched.
- Fallback prices updated and labelled "Last saved rate".
- YouTube figures corrected in both guides, the calculator page and the calculator itself, with sources and a correction note.
- Removed untrue "live", "real-time", "MCX" and "every 6 hours" claims; three IPO guides no longer print the build date as "Last updated".

## Still open

- Watch after deploy: if Yahoo Finance blocks Cloudflare, gold pages will show "Last saved rate" with 24 Dec 2026.
- City gold premiums (`adj24K`) have no source. Source them or fold the 25 pages into one.
- Salary pages need content that is unique per band.
- Links: this needs outreach, not code.
- GA4: exclude the China and Singapore bot traffic; unmark `homepage_click` as a key event if it is marked.

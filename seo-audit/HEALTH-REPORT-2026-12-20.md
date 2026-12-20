# CoinMind Site Health Report, 20 Dec 2026

Scope: local code audit of this repo, live checks of coinmind.in from this machine, and the Search Console and GA4 screens read in the local Chrome. No remote tools or connectors were used. No site code was changed.

Evidence labels: **[seen]** observed directly, **[inferred]** reasoned from what was seen, **[unverified]** could not be checked from here.

---

## 1. Verdict

The site is technically healthy and fast. The problem is **authority, focus and measurement**, not code.

| Area | Status | Evidence |
|---|---|---|
| Speed (server) | Excellent | TTFB 40-85 ms on cached pages, Cloudflare edge [seen] |
| Indexing setup | Sound | apex canonical, www 301 to apex, sitemap 518 URLs, robots OK [seen] |
| Schema / AEO | Strong | Article, FAQPage, HowTo, BreadcrumbList, Organization on key pages; llms.txt live [seen] |
| Security headers | Good | HSTS preload, CSP, nosniff, frame options [seen] |
| TypeScript | Clean | `tsc --noEmit` exit 0 [seen] |
| Google visibility | Weak | 98.9k impressions, 104 clicks in 6 months, CTR 0.1%, avg position 42.6 (Search Console) [seen] |
| Measurement | Unreliable | Direct = 78% of GA4 sessions at 99.9% engagement and 12 s; key events are polluted [seen] |
| Revenue | Zero | AdSense is installed, but every affiliate link is empty [seen] |

---

## 2. Search Console (6 months)

- Visibility only starts around **20 Oct 2026**. The site is about 8 weeks old in Google, not 6 months [seen].
- 436 pages indexed, 257 not indexed. Reasons: 135 noindex, 42 discovered not indexed, 33 crawled not indexed, 21 redirect, 11 alternate with canonical, 7 not found, 7 duplicate, 1 server error [seen].
- Of the 135 noindex pages, most are **intentional**: about 93 generated "traffic posts", AI-only posts, programmatic /sip, /currency, /income-tax, /calculators/fd, fuel pages and most /tools pages. They are excluded from the sitemap [seen in code].
- About 1,000 queries each have 1 click. No head keyword ranks. 95 of 104 clicks are from India [seen].
- Best CTR is the programmatic salary page (6 clicks from 802 impressions). The YouTube guide has 14,481 impressions and 13 clicks [seen].

## 3. GA4 (28 days)

- 1,221 sessions across 498 landing pages. Top page is the homepage at 125 sessions [seen].
- Direct 949 sessions (78%), engagement 99.9%, 12 s average. Organic Search 239 (59 s). AI Assistant 8 sessions at 1m 42s, the best quality [seen].
- Real human traffic is probably 250-300 sessions a month [inferred]. The source of the Direct traffic is **[unverified]**: source/medium was not opened.

---

## 4. Findings, ranked

### P0: fix before trusting any numbers

**P0-1. Likely polluted key events (homepage clicks).**
The GTM container (GTM-5MMG4KLC) contains a GA4 event tag `homepage_click` on measurement ID G-1ZQB0YPJCS. It fires on every `gtm.click` on `/` [seen in the live container]. In GA4 the homepage shows 257 key events out of 125 sessions, and the 7-day home card showed 741 key events against 493 views [seen]. That fits every homepage click being counted as a key event [inferred]. Whether `homepage_click` is marked as a key event in GA4 Admin is **[unverified]**.
Fix: GA4 Admin > Key events, keep only `newsletter_signup`, `calculator_used` (or a result event), `affiliate_click` and similar. Unmark `homepage_click`.

**P0-2. Unexplained Direct traffic (78%).**
Nothing in the code explains it. Page weight, tags and headers look normal [seen]. Likely causes are bots, uptime or SEO monitors, or your own testing [inferred].
Fix: GA4 > Traffic acquisition with Session source/medium, then check Cloudflare analytics for bot user agents on the same dates. Add your own IP as internal traffic. Until then, treat GA4 growth numbers as inflated.

**P0-3. GSC MCP default site is wrong.**
`workers/gagsc-mcp/wrangler.jsonc` sets `GSC_SITE_URL` to `https://www.coinmind.in/`. Your property is `https://coinmind.in/` and www redirects to it [seen]. Any GSC call without `siteUrl` will fail. Change it to `https://coinmind.in/`.
Also confirm `MCP_AUTH_TOKEN` is set on the deployed Worker; without it `/mcp` is open to anyone with the URL [seen in code].

### P1: growth blockers

**P1-1. Position problem.** Average position 42.6 means pages 4-5. A new domain with no backlinks is competing with Groww, ClearTax and ET Money. This will not move with on-page tweaks alone. It needs links and brand searches.

**P1-2. Focus.** The sitemap has 518 URLs: 147 blog, 92 salary, 82 glossary, 58 calculators, 26 gold-rate, 26 IPOs, 23 AI tools [seen]. The best-performing content is tax and salary. The AI and YouTube content dilutes topic focus.

**P1-3. Near-duplicate programmatic salary pages.** `/in-hand-salary/17.5-lpa` and `/18-lpa` have word-level similarity of about 96%, same 2,123 words, only the numbers differ [seen]. 92 are in the sitemap, and the last commit added 27 more. Google may fold these together, and "crawled / discovered, not indexed" is already 75 pages. Add unique content per band (regime comparison, state professional tax, variable pay, PF cap effect), or cap the count.

**P1-4. Volume of generated content.** `lib/trafficPosts*.ts` plus other post files total about 12,500 lines, and 93 posts are noindexed [seen]. Noindexing is fine, but unused pages still cost crawl budget and read as scaled content. Prune or redirect the ones that will never be indexed.

**P1-5. Revenue is not wired.**
- AdSense is installed (publisher ID ca-pub-5677983073792236 on every page) [seen]. Approval status is **[unverified]**.
- `lib/affiliates.ts` has four offers (demat, loan, credit card, insurance), and every `href` is empty, so all CTAs are hidden [seen].
- Newsletter capture exists via `/api/subscribe`. Calculator embed events (`calculator_embed_copy`) already exist [seen].
Fix: join Zerodha/Groww/Upstox, a credit-card network and a loan aggregator, paste links, and track `affiliate_click`.

**P1-6. CTR.** The 0.1% CTR is mostly a position effect. Recent commits already rewrote titles (`seo(ctr)`) [seen in git log]. Re-check after 28 days.

### P2: quality and trust

**P2-1. Freshness claims vs reality.** `/gold-rate/hyderabad` says "Live Market Data" and "updated every 6 hours", but on 20 Dec it displayed "Updated 18 December 2026" [seen]. **Root cause found [seen]:** `open-next.config.ts` uses `staticAssetsIncrementalCache`, which is read-only after deploy, so `revalidate = 3600` cannot refresh anything. The live response carries `x-nextjs-cache: STALE`, and pages only update when you redeploy (the date on the page is the date it was last built). Fix: configure an R2 incremental cache for OpenNext (create an R2 bucket, add the `NEXT_INC_CACHE_R2_BUCKET` binding in `wrangler.jsonc`, switch `incrementalCache` in `open-next.config.ts`), or redeploy on a schedule. Until then the "Live Market Data" and "updated every 6 hours" wording is untrue and should be softened. This also affects the IPO and any other `revalidate` pages. A stale "live" page is a trust and E-E-A-T risk.

**P2-2. Inconsistent numbers on the YouTube guide.** Finance payout is ₹2.5L-4.5L in one table and ₹1.5L-4.5L in another; the CPM range in the FAQ differs from the table [seen]. Pick one set.

**P2-3. Stock images hotlinked.** The YouTube guide has 10 Unsplash image references; blog covers hotlink Unsplash [seen]. Self-host compressed originals for speed and uniqueness.

**P2-4. Strong trust claims.** "RBI · SEBI Verified formulas" and "Fact-Checked" on the homepage are claims you must be able to defend. Soften or document per calculator.

**P2-5. CSP.** `'unsafe-inline'` and `'unsafe-eval'` are allowed in script-src, and `va.vercel-scripts.com` is allowed although the site runs on Cloudflare [seen]. Low risk, worth tightening later.

**P2-6. Stale internal docs.** `seo-audit/FINAL-REPORT.md` (Sept) says the canonical host is www; the live site is apex [seen]. Archive or update it to avoid confusion.

**P2-7. Secrets on disk.** `mcp-google-connector/service-account.json` and `workers/gagsc-mcp/.dev.vars` are git-ignored and were never committed (no git history for the file) [seen]. Keep it that way, and rotate the key if this folder is ever zipped or shared.

---

## 5. What is already good (do not break)

- apex canonical and clean www redirect
- sitemap excludes noindexed sections; robots allows AI crawlers; llms.txt live
- FAQ/HowTo/Article schema on key templates
- Calculator events already tracked (`calculator_used`, `newsletter_signup`, `calculator_share`, `calculator_embed_copy`)
- Fast edge delivery with long cache on static content

---

## 6. 30 / 60 / 90 day plan

**Week 1 (measurement)**
1. Unmark `homepage_click` as a key event; define 3-5 real key events.
2. Find the Direct traffic source; add internal-traffic filter.
3. Fix `GSC_SITE_URL`; check Worker auth token.
4. Verify gold/IPO pages actually refresh.

**By day 30 (rank and earn)**
5. Add real affiliate links (broker, card, loan) to salary, tax and SIP pages.
6. Add unique value to the top 20 salary bands; stop adding new near-duplicate bands.
7. Fix YouTube-page numbers; self-host images.
8. Prune never-indexed generated posts.

**By day 60-90 (authority)**
9. Publish the embed widget as a link-building asset; pitch data-led pieces (salary by city, tax regime break-even).
10. Build brand signals: LinkedIn, short YouTube explainers, rate-alert channel.
11. Grow the AI-citation pages (tax, IPO, rates) with dated tables and sources.
12. Add a paid tier only after events show repeat calculator use.

## 7. Targets

| Metric | Now | Day 90 target |
|---|---|---|
| GSC clicks (28 d) | about 100 | 1,000-2,000 |
| Average position | 42.6 | under 25 on target pages |
| CTR on top 30 pages | 0.1% | 2%+ |
| Real sessions (cleaned GA4) | about 250-300 / month | 3,000+ |
| Revenue | 0 | first affiliate and AdSense payouts |

These targets are my estimates, not guarantees.

## 8. Not checked

Source/medium and device reports, GA4 key-event settings, Cloudflare analytics and logs, Core Web Vitals (lab or field), backlink profile, AdSense account status, and the other 400+ pages beyond the samples fetched.

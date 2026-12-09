# Medical Bill Dispute Kit, STATUS
Updated: 2026-12-09

Live: https://medical-bill-dispute-kit.vercel.app (Vercel project medical-bill-dispute-kit, team jen-nevot-s-projects)
Source: C:\Users\vince\repos\bill-helper\index.html (single file, no build). Test rig: C:\Users\vince\repos\bill-helper\tests\ (look.js = headless functional + screenshots, st-real.js = state layer with real data, live-st.js = live site, va.js = analytics beacon probe, lint.js and merge.js = state data).
Private artifact copy: https://claude.ai/artifact/4T7FEtHLWsqAExeeASWYfg

## Done = people helped
- Number: unique visitors per week and letter_copied events per week (custom event, data.letter = letter type).
- Read from: https://vercel.com/jen-nevot-s-projects/medical-bill-dispute-kit/analytics (Vercel Web Analytics, event name letter_copied). First readable after the first week of traffic.
- Check date: none yet (deployed 2026-12-09).

## Record
- 2026-12-09 12:58 UTC first public deploy. 13:39 UTC corrected deploy after the legal audit found 24 wording problems. Wrong copy was live 40 minutes 27 seconds (computed: 13:39:00 minus 12:58:33, Vercel deployment timestamps). Lesson: audit before deploy next time.
- 2026-12-09 robots.txt and sitemap.xml live (HTTP 200). Google Search Console: site added under the personal Google account via API (HTTP 204) but NOT verified and sitemap NOT submitted; verification needs the siteverification OAuth scope the stored token lacks. Google has no indexing request from us yet.
- 2026-12-09 Vercel Web Analytics enabled; pageview and letter_copied event confirmed posting from a real browser.
- 2026-12-09 State law layer live: 51 jurisdictions, 5 fields each (ground ambulance, charity care, credit reporting, itemized bill, collections limits) plus complaint agency. Researched by 5 Opus agents (cite or drop), then every claimed right re-read against statute text by 5 verifier agents BEFORE deploy. Result: 124 live state rights with source URLs, 8 marked pending (not yet in force), 0 without a primary source. Data: C:\Users\vince\repos\bill-helper\data\states.json; raw and verified group files under data\states\. Known soft spots: KS, LA, SD complaint phones confirmed only via search results of the agency domain; AZ complaint phone blank (site blocked fetches); CO ground ambulance rests on an agency page.

## AWAITING ERIC
- [default: do not post] Three draft outreach posts (Dollar For and Patient Advocate Foundation email, Reddit post for r/HealthInsurance, r/personalfinance, r/MedicalBill) sit in the 2026-12-09 session transcript. They go out only with Eric's written approval of the exact copy. Public GitHub repo creation was denied by the auto-mode classifier; same status.

## Blocked, not on Eric
- Custom domain: money out, not bought.

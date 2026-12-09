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
- 2026-12-09 Fresh-eyes code review (Opus reviewer agent, Codex out of credits until 12/10 10:33 AM): 7/10 rubric before fixes. Fixed and redeployed (commit 63a06f8): javascript: urls from states.json no longer render as links, money() rejects signs and exponents, GFE letter no longer claims a $400 overage when the bill is at or below the estimate, nameless state falls back to "state", itemized letter renders when no issue is ticked, clipboard rejection falls back to execCommand, merge.js and lint.js exit 1 and refuse to write on a bad entry (seeded proof run), va.js no longer records a real letter_copied event. Open nits not fixed: tests have hardcoded C:/Users/vince paths and no assertions; st-test cite regex stops at the first period.

## AWAITING ERIC
- [default: do not post] Three draft outreach posts (Dollar For and Patient Advocate Foundation email, Reddit post for r/HealthInsurance, r/personalfinance, r/MedicalBill) sit in the 2026-12-09 session transcript. They go out only with Eric's written approval of the exact copy. Public GitHub repo creation was denied by the auto-mode classifier; same status. (Eric 12/9: later) [ask: Bill-helper outreach: post the Reddit threads and email Dollar For and the Patient Advocate Foundation?] [acts: yes, show me the copy = Claude puts the exact copy of each post and email here as its own card; a yes on that card sends it. | emails only = Claude puts the two emails here as cards for your send word; no Reddit. | none = Closes.] (probed 2026-12-09: nothing posted, repo clean; still open because Reddit posts and the two emails are public sends needing his approval of exact copy)

## Blocked, not on Eric
- Custom domain: money out, not bought.

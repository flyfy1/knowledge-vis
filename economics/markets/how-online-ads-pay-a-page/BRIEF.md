# how-online-ads-pay-a-page: brief and source record

## Brief
**Question.** In the instant a web page opens, how is its ad space sold, and how much reaches the site?
**Searches it answers.** how does adsense work; how much does adsense pay per 1000 views; how do google ad auctions work; real time bidding explained; adsense rpm by country. 网站广告收入, 广告竞价.
**Path.** economics/markets/how-online-ads-pay-a-page/ · long essay · zh and en · 11 chapters, 6 labs, 13 diagrams.
**Agrees with.** auction-basics (second price: honest bidding best; first price: shade to (n−1)/n; revenue 100·(n−1)/(n+1) there on a 0 to 100 scale, 10·(n−1)/(n+1) here on a 0 to 10 scale; winner's curse) and expected-value (chance × outcome, long-run average, sums).
**Related essay.** how-search-engines-rank-pages (written, in review, not live, so not linked). It leaves advertising out; this page leaves ranking out and says only that payment does not buy ordinary rank.
**Not in it.** Income promises, ways to raise clicks, a recommended network, whether to run ads, app and television ads, video income beyond one sentence.

| Chapter | Case | Lab / diagram | Limit stated |
|---|---|---|---|
| 1 The slot | billboard outside a noodle shop | dg-path | fast is not fair or open |
| 2 Who bids | umbrella stall | dg-worth (to scale) | some buyers would have bought anyway |
| 3 Click or view | apples by piece or kilo | lab: eCPM, chance of no click | click rate is a prediction |
| 4 First and second price | slips of paper | dg-rules (to scale), dg-when; lab: the switch | independence; Google's page names no type today |
| 5 Several slots | two pitches at a market | dg-slots; lab: your bid, GSP or VCG | one shot, rivals known |
| 6 Floor | the last fish | dg-floor (to scale); lab: floor | different under first price |
| 7 Who takes what | a vegetable's journey | dg-chain (to scale), dg-count | volunteers; counted differently |
| 8 1,000 views | a street with one gold shop | dg-price (to scale); lab: tenths of views | old, narrow samples |
| 9 Tracking, blocking, invalid | shared notebook | dg-bid, dg-seen | definitions differ |
| 10 Open | a match with changing rules | dg-open; open questions | dates fastest |
| 11 Estimate | how long is the drive | dg-mult; lab: range | not a forecast |

## The page's own choices
- ch2 figures, ch3 bids and click rate: invented, said so.
- ch4: values independent, uniform on $0 to $10; 1,500 auctions a day; each evening a bidder finds the best single fraction for that day from rivals' actual bids and moves part of the way. The equilibrium formula is not used. n = 2 to 8 and three seeds all settle within 0.03 of (n−1)/n. At high learning speed they settle slightly below it (daily noise). At speeds below about 10% they are still above after 30 days, and the page says so.
- ch5: rivals fixed at $4 and $2 and 200 clicks are the paper's; 199 is the paper's Remark 3. Honest bidding fails only when second place gets more than 150 clicks (value $10); the slider shows both sides.
- ch6: uniform values, second price with a floor. "Too high hurts more than too low" holds for n = 2 to 8 at every equal distance tested.
- ch8: ads seen (log spread 0.6) and price are lognormal over page views; 2 ads, 60% kept, spread 1.2 are mine. "The top tenth brings more than a tenth, the middle view less than the average" holds at every spread above 0.
- ch11: factors are the 10th and 90th percentiles of independent lognormals. All middle values are mine and are called placeholders on the page.

## Sources
"Opened" = fetched and the used part read. "Abstract" = abstract only. "Secondary" = as reported elsewhere. All on 2026-12-23.

| Used for | Source | Read |
|---|---|---|
| hero, ch3, ch7: 80%, about 68%, eCPM, other products undisclosed | https://support.google.com/adsense/answer/180195 | opened |
| ch3 the change to paying by impression | https://support.google.com/adsense/answer/14129646 ("has updated"; body still in the present tense) | opened |
| ch3, ch7: 15% on average, per impression, expected early 2024 | https://blog.google/products/adsense/evolving-how-publishers-monetize-with-adsense/ (2 Nov 2023) | opened |
| ch4 AdSense auction today; no auction type named | https://support.google.com/adsense/answer/160525 (the former first-price page, answer/10858748, redirects here) | opened |
| ch4 AdSense to first price | https://blog.google/products/adsense/our-move-to-a-first-price-auction/ (7 Oct 2021); completion on 17 Nov 2021: the former question page, https://web.archive.org/web/20241103230654/https://support.google.com/adsense/answer/10858748 (live address now redirects) | opened |
| ch4 current feedback field for first-price auctions; does not say which auctions | https://developers.google.com/authorized-buyers/rtb/openrtb-guide (`minimum_bid_to_win`; updated 2026-12-23) | opened |
| ch3, ch4 Ad Manager auction today; $10 × 10% against $5 × 50% | https://support.google.com/admanager/answer/152039 | opened |
| ch4 Ad Manager to first price; not Search, not YouTube | https://blog.google/products/admanager/simplifying-programmatic-first-price-auctions-google-ad-manager/ (6 Mar 2019), https://blog.google/products/admanager/update-first-price-auctions-google-ad-manager/ (10 May 2019) | opened |
| ch4 roll-out dates | https://support.google.com/admanager/answer/9197913 | opened |
| ch6 floors under first price | https://services.google.com/fh/files/misc/unified_first-price_auction_best_practices.pdf | opened |
| ch5 actual cost per click, Ad Rank | https://support.google.com/google-ads/answer/6297, https://support.google.com/google-ads/answer/1722122 | opened |
| ch5 payment does not buy rank | https://developers.google.com/search/docs/fundamentals/how-search-works | opened |
| ch8 page RPM | https://support.google.com/adsense/answer/190515 | opened |
| ch9 impression counted at download; viewability | https://support.google.com/adsense/answer/6157410, https://support.google.com/adsense/answer/6219980 | opened |
| ch9 invalid traffic, closed accounts | https://support.google.com/adsense/answer/16737, https://support.google.com/adsense/answer/2660562 | opened |
| ch7 payment: $100, 21st to 26th | https://support.google.com/adsense/answer/1709871, https://support.google.com/adsense/answer/7164703 | opened |
| ch11 hard to know; calculator is an estimate | https://support.google.com/adsense/answer/9902 (the calculator's own figures could not be read and are not quoted) | opened |
| ch4 2017 exchanges, 25 to 30% | https://www.adexchanger.com/platforms/big-changes-coming-auctions-exchanges-roll-dice-first-price/ (5 Sep 2017) | opened |
| ch4 header bidding explanation | Despotakis, Ravi, Sayedi, working paper, Nov 2019, https://courses.cs.washington.edu/courses/cse490z/20sp/slides/FirstPrice.pdf (journal version of 2021 not read) | opened: abstract, introduction, Proposition 4 |
| ch4 25 to 70% jump, 30 to 60 days | Goke, Weintraub, Mastromonaco, Seljan, https://arxiv.org/pdf/2110.13814 (Xandr; Sept 2017, Sept 2019, Apr 2020, June 2020. The abstract says 25 to 70%, the introduction 35 to 75% for one estimator; the synthetic estimator shows no significant jump in the last change) | opened |
| ch5 GSP | Edelman, Ostrovsky, Schwarz 2007, AER 97(1), https://www.benedelman.org/publications/gsp-060801.pdf | opened, sections I to III |
| ch6 Yahoo experiment | Ostrovsky, Schwarz, working paper dated 24 Dec 2009, https://www.econ.upenn.edu/sites/default/files/filevault/event_papers/AppliedMicro11092010.pdf (461,648 keywords, 438,632 treated; most floors moved 0.4 to 0.6 of the way from 10 cents to the theoretical value; published JPE 2023, that version not read). The unadjusted +13% is not robust and is not quoted | opened |
| ch7 51%, 15%, 12% | ISBA/PwC 2020, https://www.isba.org.uk/system/files/media/documents/2020-12/executive-summary-programmatic-supply-chain-transparency-study.pdf | opened |
| ch7 65%, 57%, 58%, 3%, 17% | ISBA/PwC study II, 18 Jan 2023, https://www.isba.org.uk/system/files/media/documents/2023-01/ISBA%20%20PwC%20programmatic%20supply%20chain%20study%20II%20(summary)-%2018%20January%202023.pdf (excludes agency, verification and ad serving; restates 2020 as 57% and 17%; sets 58% beside 12% itself) | opened |
| ch7 36% | ANA, 5 Dec 2023, https://www.ana.net/content/show/id/83522 | opened |
| ch7 43.3%, 70.5 and 72.9%; ch8 $5.55, $4.42 | ANA benchmark Q1 2026, https://www.ana.net/content/show/id/pr-2026-05-programmatic and the report, https://s3.amazonaws.com/media.mediapost.com/uploads/ANAq1ProggrammaticTransparencyBenchmarkReport.pdf (copy hosted by MediaPost). Television is 47.5% of spend; 54 then 86 participants. Seller share 70.5% in the lower half, 72.9% in the higher | opened |
| ch1 timing, ch7 court findings | US v. Google, E.D. Va. 1:23-cv-108, Doc. 1410, 17 Apr 2025, pp. 18–19, 77, 82, https://storage.courtlistener.com/recap/gov.uscourts.vaed.533508/gov.uscourts.vaed.533508.1410.0_1.pdf | opened, those parts |
| ch10 remedies | Order, Doc. 1857, https://storage.courtlistener.com/recap/gov.uscourts.vaed.533508/gov.uscourts.vaed.533508.1857.0_1.pdf; memorandum opinion of 2 Sept 2026, Doc. 1858 (106 pp., unsealed 16 Sept; pp. 3, 60 to 69, 102 to 106), https://storage.courtlistener.com/recap/gov.uscourts.vaed.533508/gov.uscourts.vaed.533508.1858.0_1.pdf; joint proposed final judgment of 2 Oct 2026, Doc. 1861-1 (II.C excludes AdSense), https://storage.courtlistener.com/recap/gov.uscourts.vaed.533508/gov.uscourts.vaed.533508.1861.1.pdf; docket copy https://www.courtlistener.com/docket/66753787/united-states-v-google-llc/ (last known filing 1 Dec 2026; no final judgment or notice of appeal listed; PACER itself not checked) | opened, those parts |
| ch8 country and subject medians | Pachilakis et al. 2021, https://arxiv.org/pdf/1907.10331.pdf (volunteers, computers; 64.7% of prices in clear text; medians not adjusted for anything else) | opened |
| ch8 device, region (the bracketed 1.12 is unlabelled, and the text gives the mean as 1.14 where the table has 1.04, so neither is used); ch9 4% | Marotta, Abhishek, Acquisti, draft May 2019, https://www.gwern.net/docs/www/weis2019.econinfosec.org/6d673b7c45f78d92436b9189097f1311f9c37991.pdf | opened |
| ch8 season | https://help.mediavine.com/why-does-rpm-drop-in-january-and-july | opened, company statement |
| ch8 YouTube pays creators 55% (watch page) | https://support.google.com/youtube/answer/72902 | opened |
| ch8 unmeasured table | https://weforads.com/blog/ad-revenue-benchmarks-2026/ | opened; quoted only as an example of a table with no method |
| ch9 52% | https://services.google.com/fh/files/misc/disabling_third-party_cookies_publisher_revenue.pdf (2019; median per publisher −64%) | opened |
| ch8 long tail; ch9 29.1%, 35.3%; ch10 4.2% | Gu, Johnson, Kobayashi, CESifo WP 11931, https://www.ifo.de/DocDL/cesifo1_wp11931.pdf (Table 1: scaled revenue mean 0.382, SD 1.196, median 0.236, over 207 million impressions). The PNAS version (10.1073/pnas.2603752123, May 2026) could not be opened; its release gives about 35%, and 66% in the EU | opened |
| ch10 cookie choice kept, Privacy Sandbox retired | https://privacysandbox.google.com/blog/privacy-sandbox-next-steps (22 Apr 2025), https://privacysandbox.google.com/blog/update-on-plans-for-privacy-sandbox-technologies (17 Oct 2025) | opened |
| ch9 browsers today | https://webkit.org/tracking-prevention/, https://developer.mozilla.org/en-US/docs/Web/Privacy/Guides/Third-party_cookies (June 2026) | opened |
| ch9 consent rules | https://www.google.com/about/company/user-consent-policy/; EU proposal still "tabled" on 13 Dec 2026, https://www.europarl.europa.eu/legislative-train/theme-a-new-plan-for-europe-s-sustainable-prosperity-and-competitiveness/file-digital-package; UK advice of May 2026, https://www.lewissilkin.com/en/insights/2026/05/21/ico-advises-government-on-consent-free-route-for-low-risk-online-advertising-102mvcn (secondary); California, https://privacy.ca.gov/2026/01/californias-opt-me-out-act-your-privacy-just-got-easier | opened |
| ch10 learning algorithms | Banchio, Skrzypacz 2022, https://arxiv.org/pdf/2202.05947 | opened: sections 1 and 2 |
| ch9 Mobilewalla | Federal Register, 6 Dec 2024, https://www.federalregister.gov/documents/2024/12/06/2024-28745/mobilewalla-inc-analysis-of-proposed-consent-order-to-aid-public-comment (proposed consent order) | opened |
| ch9 trackers on 75% of pages | https://almanac.httparchive.org/en/2025/privacy | opened |
| ch9 0.5 s per tracker | Ghostery, May 2018, https://cdn.ghostery.com/website/wp-content/uploads/2020/10/29102940/Ghostery_Study_-_The_Tracker_Tax.pdf | opened, vendor |
| ch9 Pandora | https://arxiv.org/pdf/2412.05516 | opened: abstract, introduction |
| ch9 viewable standard | https://www.iab.com/wp-content/uploads/2015/06/MRC-Viewable-Ad-Impression-Measurement-Guideline.pdf (very large ads: 30%, not mentioned on the page) | opened |
| ch9 1.1 billion | https://eyeo.com/wp-content/uploads/2026/05/eyeo_2026-ad-blocking-report.pdf | opened, vendor |
| ch9 +28% active time | https://www.mozillafoundation.org/en/research/library/the-effect-of-ad-blocking-on-user-engagement-with-the-web/ | opened (summary page) |

**Data licences.** The page ships no data set. The iPinYou auction data are offered for non-commercial use only (https://contest.ipinyou.com/), so they are neither used nor quoted. The figures above, including those from the Web Almanac and eyeo, are single numbers cited from published reports; no table is reproduced.

**Not found.** A public table of page RPM by country based on sampling (several searches). A current Google help page that names the auction type. Not opened, so not cited: the European Commission's decision, the CMA appendix, Johnson, Shriver and Du 2020.

## Tests
tests/models.cjs: auction income against integrals of the order-statistic densities, a first-price bid found by integration, and a separate simulation, for n = 2 to 8; learners against theory over three seeds; positions against the paper's $800/$200, $600/$200, $1,200/$1,592 and a second implementation over every bid; floors against the paper's 0.33, 0.42 and under a third of one per cent; page income and ranges against simulation; diagram lengths; copy and registry hygiene. tests/browser.cjs: both languages at 1280, 390 and 320 px, reduced motion, lab end points.

## Proposed edges (from > to : type, chapter)
- auction-basics > first-price-bid-shading : prerequisite (ch4)
- expected-value > real-time-bidding : used by (ch2, 3)
- real-time-bidding > first-price-bid-shading : leads to (ch4)
- first-price-bid-shading > position-auction-gsp : contrast (ch5)
- mechanism-design > position-auction-gsp : explains (ch5)
- why-a-few-firms-win > ad-reserve-price : same arithmetic (ch6)
- why-a-few-firms-win > publisher-revenue-chain : context (ch7)
- numbers-lie > publisher-revenue-chain : caution (ch8)
- how-web-login-works > ad-tracking-value : prerequisite (ch9)
- how-we-know-what-causes-what > ad-tracking-value : caution (ch2, 9)

## Existing pages that should link here
- auction-basics: what happened when a whole industry changed from second to first price (#ch4)
- mechanism-design: several slots at once (#ch5)
- expected-value: comparing a price per click with a price per view (#ch3)
- why-a-few-firms-win: the side of the platform that pays (#ch7)
- how-web-login-works: what third-party cookies are worth (#ch9)
- numbers-lie: a mean that describes nobody (#ch8)

## For the registrar
- category economics, subtopic markets; both exist. All seven concept ids and their aliases are free.
- how-search-engines-rank-pages is live in reg-repo but not in this clone: link it from ch5 ("payment does not buy a higher rank") and ch10 (AI answers).
- figures/dg-*.html are written by tools/diagrams.cjs. The rest is by hand.

Status 2026-12-23 (writer): written in both languages, built, model, browser and canvas checks passed, not registered, not independently reviewed.

Status 2026-12-23 (reviewer): READY. Read cold in both languages, sources reopened, both editions corrected together, rebuilt; build check, model tests, browser tests and canvas sweep passed on the final build. Default lab numbers were re-derived with a separate script. Open: the PNAS version of the cookie paper, the journal versions of two auction papers, and PACER itself were not read; ch9 and ch10 date fastest.
Verified-By: Claude Code (claude-opus-5-6), independent review of claims, sources, models, both editions and the 320 px labs

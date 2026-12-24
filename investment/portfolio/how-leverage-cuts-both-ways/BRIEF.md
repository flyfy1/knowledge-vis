# how-leverage-cuts-both-ways: brief and evidence

Law of the page: **the debt does not move when the price does, so the whole change lands on your own slice; and a lender's line turns "right in the end" into "still there at the end".** Mechanism only, no advice: no calculator returns a position to take, and no product or broker is recommended.

## Chapters

1 house and ratio; 2 interest; 3 margin-call price and rules by country; 4 touching once; 5 forced-sale cascade; 6 daily reset; 7 growth against leverage; 8 hidden leverage; 9 five blow-ups; 10 disputes; 11 questions.

## What neighbours own (linked, not repeated)

how-much-risk-is-worth-taking owns `volatility-drag-geometric-return` and `kelly-criterion` (random 1×/2×/3× fan; parabola); this page gives exact day-by-day arithmetic and a crash cliff, and prints the same 5.38%, 4.52%, 0.42% at μ 7%, σ 18%, r 3%. a-fair-price-for-a-bet ch9 owns futures margin with backup money. how-a-crisis-spreads ch3 has one dealer and a haircut; ch5 here has a crowd with different lines. The gap brief's ch11 ("three numbers for your own position") became questions to read a leverage claim with, to avoid advice.

## Models

| Lab | What it is | Whose settings | Checked against |
|---|---|---|---|
| ch2 house | one-year balance sheet with interest | ours | SEC $50 → $75 / $25 example; return identity |
| ch3 margin account | loan ÷ (1 − m); cash c or sales c ÷ m | reader's | SEC $16,000 example; FINRA $6,000 call; search a cent at a time |
| ch4 touching | 1,000 seeded paths, driftless GBM, daily closes; first-passage formula | ours | bridge-corrected simulation with another generator, 20,000 paths |
| ch5 crowd | loans spread evenly 20–70% of value, 25% maintenance, full sale, exponential price impact | all ours | separate program selling 20,000 accounts one at a time |
| ch6 daily reset | compounding of L × daily moves | ours | SEC/FINRA two-day example; FINRA 09-31 inverse examples; Avellaneda–Zhang formula |
| ch7 growth | r + L(μ−r) − spread(L−1)⁺ − L²σ²/2 + λ[ln(1−LJ)+LJ] | all ours | 60,000 simulated years at 2×; neighbour's figures at J = 0 |

Option example (ch8): Black–Scholes, checked by integrating the pay-off.
Own illustrative numbers: the house; the 10% futures deposit; the 100/60 company; the 1%-a-day rise.

## Proposed edges (from > to : type)

- why-the-rich-get-richer (ch4, net worth), interest-rates-bonds and what-standard-deviation-means are linked from ch1 as references, with no concept edge proposed
- why-banks-run/leverage-balance-sheet > leverage-multiplies-gains-losses : related (ch1)
- leverage-multiplies-gains-losses > margin-call-price : prerequisite (ch3)
- random-walks/gamblers-ruin-first-passage > margin-call-first-passage : applies (ch4)
- margin-call-price > forced-liquidation-cascade : prerequisite (ch5)
- forced-liquidation-cascade > how-a-crisis-spreads/fire-sales-liquidity-spiral : related (ch5)
- how-much-risk-is-worth-taking/volatility-drag-geometric-return > daily-reset-path-dependence : related (ch6)
- daily-reset-path-dependence > how-much-risk-is-worth-taking/kelly-criterion : related (ch7)
- how-a-crisis-spreads/procyclical-leverage > daily-reset-path-dependence : related (ch6, ch9: losses raise leverage, and holding the ratio means selling)
- a-fair-price-for-a-bet/margin-leverage-central-clearing > synthetic-leverage : related (ch8)

## Pages that should link back

how-much-risk-is-worth-taking (ch7), a-fair-price-for-a-bet (ch9), how-a-crisis-spreads (ch3), why-markets-go-mad (ch4), why-banks-run (ch2), index-or-active.

## Sources (retrieved 2026-12-23 and 24)

**How they were read.** "Raw" = text downloaded and searched. "Fetch" = read through a page-fetch tool that returns quotations and a summary, because the site refuses scripted downloads: SEC, FINRA, Federal Reserve History. Reviewer: open those in a browser if a figure looks doubtful.

Rules
- SEC, Margin: Borrowing Money to Pay for Stocks, https://www.sec.gov/investor/pubs/margin.htm (fetch): both worked examples, 50%, 25%, "You can lose more money than you have invested", sale without waiting.
- FINRA Rule 4210(c), https://www.finra.org/rules-guidance/rulebooks/finra-rules/4210 (fetch): 25%. Regulation T 50%: https://www.finra.org/rules-guidance/key-topics/margin-accounts (fetch).
- FINRA, Margin Calls, 4 June 2026, https://www.finra.org/investors/insights/margin-calls (fetch): $6,000 ÷ 0.4 = $15,000; no duty to notify.
- SSE notice 上证发〔2026〕108号, 22 November 2026, https://www.sse.com.cn/lawandrules/sselawsrules2025/trade/specific/margin/c/c_20261122_10838633.shtml (raw): not below 80%, in force 30 November, replaces the notice of 14 January 2026. Beijing: the articles as printed by Beijing Daily, https://news.bjd.com.cn/2026/11/22/12039891.shtml . Shenzhen, and the January rise from 80% to 100%: news reports only, https://news.bjd.com.cn/2026/11/22/12039866.shtml and https://www.yicai.com/news/103449277.html .
- SSE 融资融券交易实施细则（2023年修订）, https://www.sse.com.cn/lawandrules/sselawsrules2025/trade/specific/margin/c/c_20250616_10782015.shtml and its .docx (raw): art. 39 (margin ÷ financed amount; still prints 100%, superseded), 43 (assets ÷ debt), 44 (minimum agreed by broker and client), 36 (haircuts).
- ESMA, 27 March 2018, https://www.esma.europa.eu/press-news/esma-news/esma-agrees-prohibit-binary-options-and-restrict-cfds-protect-retail-investors (raw): 30:1 to 2:1, 50% close-out, negative balance protection, 74–89%. National measures still apply: 24 February 2026, https://www.esma.europa.eu/node/228326 (raw).

Leveraged ETFs
- SEC/FINRA alert, https://www.sec.gov/file/leveragedetfs-alerthtm (fetch): two-day example. FINRA Notice 09-31, June 2009, https://www.finra.org/rules-guidance/notices/09-31 (fetch): +2% / −6%, about +8% / −53%, −0.02% and −1.82%. The two documents give −25% and −26% for one inverse fund, so it is not used.
- Avellaneda & Zhang 2009, https://math.nyu.edu/~avellane/LeveragedETF20090515.pdf (raw; eq. 10, 56 funds).
- Tuzun 2013, https://www.federalreserve.gov/pubs/feds/2013/201348/201348pap.pdf (abstract). Ivanov & Lenkey 2014, https://www.federalreserve.gov/econresdata/feds/2014/files/2014106pap.pdf (abstract).

Growth
- Kelly 1956, https://www.princeton.edu/~wbialek/rome/refs/kelly_56.pdf (raw). MacLean, Thorp & Ziemba 2010, https://www.stat.berkeley.edu/~aldous/157/Papers/Good_Bad_Kelly.pdf (raw); it cites Samuelson 1971, "The fallacy of maximizing the geometric mean in long sequences of investing or gambling", PNAS 68, 2493–2496 (reference only).

History
- 1929: https://www.federalreservehistory.org/essays/stock-market-crash-of-1929 (fetch): "typically 10 percent", nearly 13%, nearly 12%, 89%. It does not say margin calls drove the fall, nor does this page. Margin levels before the crash and the dispute about causes: Borowiecki, Dzieliński & Tepper, "The great margin call", Economic History Review 76(3), 2023, 807–826, doi 10.1111/ehr.13213, read as the 2022 working paper, https://kjb.staff.sdu.dk/pdfs/Great%20Margin%20Call.%20KJ%20Borowiecki,%20M%20Dzielinski%20and%20A%20Tepper.%20EHR,%202022.pdf (note 16: 10–20% up to 40–50% by mid-1929, after Smiley & Keehn 1988; no comprehensive data).
- LTCM: President's Working Group, April 1999, https://www.cftc.gov/sites/default/files/tm/tmhedgefundreport.htm (raw): 28-to-1 at end 1997; $4.8, 4.1, 2.3 billion; over $125 billion; 14 firms, about $3.6 billion. The 26 and 54 are our divisions; the report says "more than 25-to-1" on the January capital. Moral hazard: Greenspan, 1 October 1998, https://www.federalreserve.gov/boarddocs/testimony/1998/19981001.htm (raw).
- 2008: FCIC, conclusions p. xix, http://fcic-static.law.stanford.edu/cdn_media/fcic-reports/fcic_final_report_conclusions.pdf ; full report p. 135 (2:1, 10:1, 400:1) and the votes, https://www.govinfo.gov/content/pkg/GPO-FCIC/pdf/GPO-FCIC.pdf . The PDF text layer drops digits; both pages were rendered and read as images.
- 2015: PBoC, 中国金融稳定报告2016, printed p. 92, https://www.pbc.gov.cn/jinrongwendingju/146766/146772/3094028/2016063018064573445.pdf (raw). Bian, He, Shue & Zhou, https://www.nber.org/papers/w25040 (abstract).
- Archegos: SEC 2022-70, https://www.sec.gov/newsroom/press-releases/2022-70 (fetch; allegations in a complaint); Credit Suisse special committee report, https://sec.gov/Archives/edgar/data/1159510/000137036821000064/a210729-ex992.htm (fetch; the writer read the first 100,000 of 338,000 characters, the reviewer had extracts from every part). SEC's $160 billion, the $120 billion told to banks on 25 March, and about $21 billion at Credit Suisse are different measures; the page uses the first two and says whose they are. The $120 billion is gross: about $70 billion long and $50 billion short. Verdict and sentence: FSB July 2025, note 10; https://www.nbcnews.com/news/us-news/archegos-bill-hwang-sentenced-18-years-prison-massive-us-fraud-rcna181134 ; the Justice Department release (24-391) was seen only as a search extract. The appeal is Second Circuit No. 26-874, also seen only as a search extract; no ruling found on 24 December 2026. FSB on incomplete information: next entry.
- Oil below zero: CFTC 8432-21, https://www.cftc.gov/PressRoom/PressReleases/8432-21 (raw).

Disputes
- FSB, 9 July 2025, https://www.fsb.org/uploads/P090725-1.pdf (raw; financial and synthetic leverage; Archegos). FSB, 14 December 2026, https://www.fsb.org/2026/12/fsb-consults-on-metrics-for-a-common-global-approach-to-monitoring-nonbank-leverage-in-sovereign-bond-markets/ (raw).
- Kupiec 1997, https://www.federalreserve.gov/pubs/feds/1997/199722/199722pap.pdf (abstract, text skimmed). Heimer & Simsek, https://www.nber.org/papers/w24176 (abstract, revision June 2019).

Not sourced, stated as reasoning or common knowledge: Treasury bonds usually move less than stocks (ch1); volatility and margins often rise after crashes (ch7).

## Building

This clone's registry is old, so the page was built and tested in a scratch clone of reg-repo and copied back.

## Status 2026-12-24 (writer)

Draft complete in both languages; not registered. Checks and open points are in the writer's report.

## Status 2026-12-24 (reviewer)

Verdict: READY. Corrected: 1929 margins (a tenth was the earlier customary share; 40–50% by mid-1929); Archegos exposure is gross, and the trial outcome is stated with dates; China's rule covers all three exchanges; FINRA's two indexes are named; the 2015 clean-up is a partial cause, as the PBoC says. Added: the margin-call price of a short sale, a test for when a daily-reset fund leads, disputes on forced sales in crashes and on 1998, one 2008 dissent, links to three pages, and tests over many seeds.

Not opened directly: sec.gov and justice.gov refuse automated clients, and federalreservehistory.org broke off both a download and a browser load. The SEC and Federal Reserve History pages were compared through quotations returned by a page-fetch tool. The Shenzhen notice itself was not found.

Verified-By: claude-code (claude-opus-5-6), independent review of claims, sources, models, both languages and the built page; not the author

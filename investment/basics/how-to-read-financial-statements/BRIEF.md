# BRIEF · investment/basics/how-to-read-financial-statements

三张财务报表是怎么连在一起的 / How to Read Financial Statements. Plan item: I6 (gap-directions-261210, section 2.3).
Writer: Claude Code (Claude Opus 5.6), 2026-12-22/23, from model knowledge only. No source was opened while writing.

Question: 一家公司利润很高，为什么账上可能没钱？ Answer: profit and cash are two readings of the same transactions, and the
difference between them always sits on a line of the balance sheet. Eleven chapters; ch1's shop returns in ch2, ch3, ch4,
ch6 and ch9, ch5's slider in ch9 and ch10, ch6's growth limit in ch9 and ch11.

The English title follows the task ("How to Read Financial Statements"), not the plan's "How the Three Financial Statements
Fit Together"; the plan's wording survives in the page's `<title>` and ch1.

## Models (models.js)

One double-entry ledger in whole units of 0.1 thousand. Rounding happens when an amount is posted, never when it is shown,
so displayed columns add up. No statement line is a balancing figure. The one set-up difference: in ch6 the owners' paid-in
capital is defined as whatever financed the opening assets.

| Ch | Lab | Defaults (all invented) |
|---|---|---|
| 1 | Ten transactions posted to all three statements | 60% of sales and 40% of beans on credit; net income 45, operating cash −51, closing cash 39 |
| 5 | Accrual choices over a ten-year life | revenue evenly, at signing or at completion; machine life 2–10 years; no income tax, so cash is identical |
| 6 | Growth and working capital | growth 40%; 90 / 75 / 30 days; self-funded limit g* = m / (n − m) = 16.7% |
| 7 | DuPont with interest and a bad year | three presets, each ROE about 14.25%; opening assets and equity as denominators; all profit paid out |
| 8 | Buybacks and stock pay | 100 thousand shares, true value 25 a share, cash earns 2% after tax |

tests/models.cjs reads each control's range from figures/*.html and walks the full grid (about 4 million control states). In
each state it re-adds the reported lines and requires, with `===`: assets = liabilities + equity; change in cash = the three
sections; direct = indirect operating cash flow; retained earnings roll forward; each year opens where the last closed.

Diagrams: nine, written by tools/diagrams.cjs from models.js. Figures 2, 3, 4 and 6 are to scale; 1, 5, 7 and 8 are schematic; 9 is a table.

## Facts checked 2026-12-23 (reviewer)

| Claim (chapter) | Source opened, or search summary where marked |
|---|---|
| IFRS 18: periods from 2027-01-01, operating profit subtotal, notes on management-defined measures (ch10) | https://www.ifrs.org/issued-standards/list-of-standards/ifrs-18-presentation-and-disclosure-in-financial-statements/ |
| Interest paid goes to financing unless lending or investing is a main business activity; IAS 7 used to allow a choice (ch4, ch10) | https://kpmg.com/us/en/articles/2026/ifrs-18-changes-statement-cash-flows.html |
| Interest paid is operating under US GAAP (ch4) | search summary of Deloitte's IFRS/US GAAP roadmap 4.3; the page itself did not load, ASC 230 not opened |
| IFRS 16: leases over 12 months, from 2019-01-01 (ch10) | https://www.ifrs.org/issued-standards/list-of-standards/ifrs-16-leases/ |
| ASC 842: public companies from 2019, 12-month exemption (ch10) | search summary of Deloitte and KPMG lease guides |
| IAS 38 requires capitalising development that meets the criteria; ASC 730 expenses R&D, with software exceptions (ch10) | https://kpmg.com/us/en/articles/2023/ifrs-vs-us-gaap-rd-costs.html |
| WorldCom moved line costs into capital asset accounts (ch9) | SEC complaint, https://www.sec.gov/litigation/complaints/comp17829.htm |
| Luckin announced that fabricated transactions had inflated 2019 revenue and costs (ch9) | 20-F for 2019, https://www.sec.gov/Archives/edgar/data/1767582/000110465921087180/a20-36633_120f.htm ; settled without admitting or denying, https://www.sec.gov/litigation/litreleases/lr-24987 |
| Alphabet servers to six years in 2023 (ch10) | 10-K for 2023, https://www.sec.gov/Archives/edgar/data/1652044/000165204424000022/goog-20231231.htm ; "from four" seen in a search summary of the same filing |
| Amazon servers five to six years in 2024, a subset back to five from 2025 (ch10) | 10-K for 2024, https://www.sec.gov/Archives/edgar/data/1018724/000101872425000004/R10.htm |
| Sloan 1996: the accrual part of earnings persists less (ch9) | The Accounting Review 71(3), 289-315; abstract wording seen in a search summary, full paper not opened |

Assumptions the page states: ch8's true value per share is assumed (prose before the lab, and the take); ch9 holds tax constant (figure caption and prose).

## Graph

Concepts owned (6 + frontier): `three-statement-articulation` (#ch1), `accrual-accounting` (#ch5), `cash-conversion-cycle` (#ch6),
`dupont-roe` (#ch7), `share-buybacks-eps` (#ch8), `earnings-quality` (#ch9), `financial-reporting-frontier` (#ch10).
Ids and aliases do not collide with site-registry.json (tested). Bare 资产负债表, 回购 and "overtrading" belong to other pages.

Proposed edges (from > to : type):

- `stocks-bonds` > `three-statement-articulation` : prerequisite (hero note: owners and lenders)
- `three-statement-articulation` > `accrual-accounting` : prerequisite (ch5)
- `accrual-accounting` > `cash-conversion-cycle` : prerequisite (ch6)
- `three-statement-articulation` > `dupont-roe` : prerequisite (ch7)
- `leverage-balance-sheet` > `dupont-roe` : related (ch2, ch7)
- `three-statement-articulation` > `dcf-valuation` : applies (ch4: free cash flow is what gets discounted)
- `share-buybacks-eps` > `valuation-multiples-pe` : related (ch8: earnings yield)
- `accrual-accounting` > `earnings-quality` : prerequisite (ch9)
- `goodharts-law` > `earnings-quality` : applies (ch9)

Pages that should link back here:

- `what-a-stock-is-worth` ch3 (where the cash in a DCF comes from) and ch4 (what "earnings" are)
- `stocks-bonds` last step (what shareholders own after the debts)
- `why-banks-run` ch2 (how a balance sheet works)
- `numbers-lie` #c9 (Goodhart's law in reported profit)
- `why-a-few-firms-win` (margins and returns), if the reviewer finds a natural sentence

## At registration

Add category `investment`, subtopic `basics`, stage, path, tags and `status: live` to page.json; flip the "no status while a draft" test; run the shared generators.

## Status 2026-12-23 (writer)

Draft complete in both languages, 5 labs, 9 diagrams, model and browser tests written. Not registered. (Reviewed below.)

## Status 2026-12-23 (reviewer)

Independent review by a separate session (same model as the writer; did not write the page). Verdict: READY for registration. Results: build --check OK; models 256/256; browser 201/201; canvas sweep PASS, 1193 states.

Corrected, zh and en together:

- IAS 38 requires, not allows, capitalising development that meets the criteria (ch10). Server lives now name Alphabet and Amazon (ch10).
- Luckin: "admitted" replaced by what the company announced; WorldCom is attributed to the SEC complaint (ch9).
- Figure 4 said every bar equals the change in a balance-sheet line; false for depreciation (24, while equipment rose by 96).
- ch1's law no longer says the statements are "right together or wrong together", which ch9 contradicts.
- Lab sentences that were false in some states: ch5 "will reverse later" in the last years; ch1 "largely become cash" at 9 against 45; ch7 "interest turns the year into a loss" with no debt; ch8 "true value" at 26 and stock pay blamed when there was none.
- Added for beginners: a word list before the first lab, EBIT and EBITDA spelled out, the vertical layout of real balance sheets, what counts as a good ROE, the effect of the constant-tax assumption, and why real cash flow lines may not match balance-sheet changes.
- Charts: a legend that wraps now pushes the plot down; at 320 px it lay on the profit line. The English ch8 axis label was clipped at 320 px and is shorter.

Verified-By: Claude Code (claude-opus-5-6), independent reviewer in a separate session. Scope: both editions read in full and compared; two or more numbers per lab re-derived in Python without models.js; facts as in the table above; links and concept ids against site-registry.json; build, model test, browser test (1280, 390, 320, reduced motion), canvas sweep.

## Status 2026-12-23 (registrar)

Registered as investment/basics. All 9 proposed edges added (prerequisite, related, applies = foundation, connection, application). Back-links
added on what-a-stock-is-worth (ch3, ch4), stocks-bonds (step 5), why-banks-run (ch2) and numbers-lie (c9). Not added: why-a-few-firms-win
(no natural sentence).

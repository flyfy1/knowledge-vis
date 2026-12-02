# BRIEF · investment/planning/how-long-will-the-money-last (N6)

**存的钱够花多少年 / How Long Will the Money Last?** New subtopic `investment/planning` (一生的钱 / Money over a
Lifetime). Brief: specs/essay-briefs/TASK-econ-series.md §3.11 "#### N6". Draft (page.json has no "status").

## Status 2026-12-02 (writer)

Written from scratch by Claude Code (claude-opus-5-5) in the Markdown template. Not yet independently reviewed.

**Built.** content.zh.md in full (12 chapters: lifetime budget · saving rate vs return · real vs nominal · withdrawal
and depletion · sequence risk · survival curve · annuities and pooling · replacement rate and three pillars ·
emergency fund · lump sum vs instalments · frontier · five questions). models.js (UMD, `window.MoneyLastModels`),
ten labs (figures/ch1–ch10-model.html, wired in app.js), seven generated SVG diagrams (tools/diagrams.cjs:
dg-life, dg-pool, dg-pillars schematic; dg-deplete, dg-order, dg-surv, dg-dca from the model), page.css (copied from
how-much-risk-is-worth-taking), bindings.cjs (76 bound numbers), REGISTRY.json (8 concepts), tests/models.cjs,
tests/browser.cjs (port 18940, own server).

**English.** content.en.md is a copy of the Chinese with only the front-matter title/desc and the hero heading in
English, written by tools/make-en-copy.cjs; page.json has `"languages": {"en": "stub"}`. Haiku translates later; then
delete the "languages" field and tools/make-en-copy.cjs. Give the translator `--print-budgets` (pillar labels have
~96 units of room each).

**Checks (2026-12-02).**
- build: `built investment/planning/how-long-will-the-money-last: 374 keys/lang, 12 chapters, 23 refs, 0 backlinking pages, 13 related, 76 bound numbers` (draft and en-stub warnings expected)
- `--check`: `OK investment/planning/how-long-will-the-money-last: outputs match the sources`
- `node …/tests/models.cjs`: `models: 712/712 checks passed`
- `NODE_PATH=… node …/tests/browser.cjs`: `browser smoke OK` (zh, 1280 and 390, no console errors, no overflow, ≥44 px targets)
- `node tests/google-analytics.cjs`: `GA privacy, host/frame guards, deduplication and publication coverage passed.`

**Housekeeping.** The research sub-agent left scratch notes in /tmp/agent-tasks/w-n6/ (outside the allowed dirs; not
deleted). Writer scratch: .agent/econ-graph-r2/w-n6/ (explore.cjs, aliases.cjs, shots/). Proposed atlas edges are
listed below in this BRIEF, not in REGISTRY.json.

**Model choices to review.**
- All money in years of spending (or income); all rates real. Every parameter is a labelled assumption.
- ch4 random returns: i.i.d. lognormal, arithmetic mean 4 %, sd 12 %; 2,000 paths, seed 4. "21 %" is one seeded run.
- ch5 SEQ: 30 seeded normal draws standardised to mean 5 %, sd 12 % and rounded to 4 decimals (mean is 5.000 % to
  2e-5). After year 30, `lastsYears` extends with the geometric mean, capped at 100; the prose uses only the 30-year
  results (end balances, year 11 depletion, % out by year 30), not the extension.
- ch6 Gompertz m = 88, b = 10, unisex, period. Compared with CDC NVSR 75(5): at 90 it is between US men 25.1 % and
  women 35.7 % (32.6 %); at 95 it is 14.8 % vs women 14.9 %, men 8.6 %. The prose says exactly that, nothing more.
- ch7: a_x = Σ v^t·tp_x (end-of-year, immediate). Self-insuring to 100 at 2 % gives 4.00 % — a coincidence of 2 %
  and 35 years, flagged in the prose. Adverse selection = insurer uses m + 3; load 5 %. Pool sim: buyers live and are priced on the m + dm curve and are
  paid exactly the quoted rate (test: poolSim.c = annuity.priced); 400 trials, seed 7. ch6 hazard doubling time is
  b·ln 2 = 6.9 years under b = 10 (bound, not a population claim).
  The "bad" branch (priced ≤ self-to-100) is only reachable at the slider limits (r 5 %, +6 years, load 25 %): the
  mortality credit is robust.
- ch9: B* = μ·ln(kq/δ) is given only with its k-sensitivity (0 at k = 0.3, 4.8 at k = 1, 9.2 at k = 3); the prose
  says the model cannot pick a number.
- ch10: monthly lognormal, μ 6 %, σ 16 %, cash 2 %, 12 months, 4,000 paths, seed 10; lump sum ahead in 55 %.

**Sources** (opened 2026-12-02 by a research sub-agent, claude-sonnet; the Cambridge page opened by the writer).
- Bengen, JFP Oct 1994 (freefincal copy of the PDF): start years 1926–1976; "In no past case has it caused a portfolio
  to be exhausted before 33 years"; stocks "as close to 75 percent … as possible, and in no cases less than 50 percent."
- Cooley–Hubbard–Walz, AAII Journal Feb 1998: data 1926–1995 (period only; footer citation, no success rate used).
- Pfau, JFP Dec 2010 (FPA PDF): 17 countries, 109 years to 2008; 4 % real safe in 4 of 17; lowest 0.47 % Japan 1940.
- Anarkulova, Cederburg, O'Doherty, Sias, JPEF 24(3) 464–500, online 17 Feb 2025 (Cambridge abstract, opened by
  writer): 38 developed countries; couple 65, 5 % ruin → 2.31 %. Working paper (SSRN 4227132, 18 Jul 2023): "The 4%
  rule leads to financial ruin in 17.4% of simulation runs."
- Morningstar articles 11 Dec 2024 (3.7 %, prior 4.0 %) and 3 Dec 2025 (3.9 %; 30 years, 90 %). The writer's own fetch
  of the 2025 article got HTTP 403; figures rest on the sub-agent's quotes.
- Mitchell–Poterba–Warshawsky–Brown, AER 89(5) 1999 (MIT PDF): 80–85 cents population, 90–94 cents annuitants.
- CDC NCHS "United States Life Tables, 2024", NVSR 75(5), 25 Aug 2026: l65/l90/l95 men 80,401/20,201/6,890, women
  87,990/31,379/13,135 (ratios computed).
- 国家卫健委《2024 年我国卫生健康事业发展统计公报》via Xinhua 2025-12-02: 人均预期寿命 79.0 岁.
- 全国人大常委会 decision 2024-09-13 (gov.cn): ages and the 15→20 year minimum contribution from 2030.
- 人社部发〔2024〕87 号 (gov.cn): personal pension nationwide from 2024-12-15. (The 12,000 yuan cap is NOT used: not
  in that document.)
- Fed SHED, "Economic Well-Being of U.S. Households in 2025", 13 May 2026: 63 %, unchanged from 2024.
- Vanguard How America Saves 2025 (report PDF / key trends page): 84 % of participants offered TDFs held them; 67 %
  professionally managed, 60 % in a single TDF or balanced fund.
- Cederburg, Anarkulova, O'Doherty, "Beyond the Status Quo", AEA 2025 paper dated 6 Dec 2024: 33/67 domestic/
  international all-equity; "Target-date fund investors need 61% more pre-retirement savings …".
- Yaari 1965, RES 32(2) 137–150 (citation only; the full-annuitisation result is the textbook statement).

**Unverified / left out.** OECD Pensions at a Glance 2025 replacement rates (oecd.org blocked: 403/Cloudflare), so the
essay names the publication but states no figure. Vanguard's DCA research (lump sum ahead about two thirds of the
time) could not be opened: left out. Bengen's exact horizon framing is from the PDF extract, not a typeset copy.

**For the registrar.**
- New subtopic `investment/planning` (一生的钱 / Money over a Lifetime) needs KNOWLEDGE_SUBTOPICS and the redirect stub.
- Concepts: the six owned ids (lifetime-budget-saving-rate #ch1, withdrawal-rate-depletion #ch4,
  sequence-of-returns-risk #ch5, longevity-risk-annuity #ch7, emergency-fund-self-insurance #ch9, frontier
  retirement-income-frontier-2026 #ch11) plus two unowned extras: survival-curve-gompertz #ch6 and
  regular-investing-lump-sum #ch10 (no one else owns them; drop if the lead prefers six). Aliases checked against
  site-registry.json and all sibling REGISTRY.json files (exact squash match): no collisions. Kept as links, not
  aliases: 替代率, 现值/折现, 保险, 提前还贷还是投资.
- Proposed edges: compound-interest>lifetime-budget-saving-rate:foundation; present-value-discounting>lifetime-budget-saving-rate:foundation;
  annuity-payment-formula>withdrawal-rate-depletion:connection; gamblers-ruin-first-passage>withdrawal-rate-depletion:connection;
  volatility-drag-geometric-return>withdrawal-rate-depletion:connection; montecarlo>withdrawal-rate-depletion:connection;
  withdrawal-rate-depletion>sequence-of-returns-risk:foundation; survival-curve-gompertz>longevity-risk-annuity:foundation;
  risk-pooling>longevity-risk-annuity:foundation; lemons-market>longevity-risk-annuity:connection;
  pension-paygo-dependency>lifetime-budget-saving-rate:connection; expected-value>emergency-fund-self-insurance:connection;
  random-walk-sqrt-t>regular-investing-lump-sum:connection; survivorship-bias>retirement-income-frontier-2026:connection.
- No plain-text draft mentions to convert.

## Status 2026-12-02 (translator)

**English.** content.en.md translated in full (structure, anchors, [[refs]], {=bindings}, lab keys, diagram labels and
footer). Front matter title/desc kept as they were. page.json: `"languages": {"en": "stub"}` removed; provenanceNote zh and
en now say the English copy was translated by Claude Haiku. A grep of content.en.md finds no CJK characters.
Pillar labels fit (largest fill 78% of room in dg-pillars p1r); no label overflows.

**Blocker: build fails on two bound numbers that carry Chinese units.** `bindings.cjs` appends CJK units to two values:
`ch3.pp2` = "55.2 元" and `ch7.credit` = "2.43 个百分点". The build rejects CJK in en output, and the parity check
requires the same `{=…}` tokens in zh and en, so the en copy cannot avoid them while bindings.cjs is unchanged. The
zh prose and tests/models.cjs both expect the units inside the value. A fix needs the writer's decision: e.g. make the
binding value unit-free, put " 元" and " 个百分点" in the zh prose after the token (rendered zh unchanged), and update
the two `bound(...)` lines in tests/models.cjs. Not done by the translator because it touches zh prose and tests.

**Checks (2026-12-02, translator).**
- `node scripts/build-pages.cjs …/how-long-will-the-money-last`: `ERROR … en: 2 string(s) still hold Chinese text (ch3.p2, ch7.p2)` (blocked as above; draft warning expected)
- `--check`: not run (build did not complete)
- `node …/tests/models.cjs`: `models: 712/712 checks passed` (zh copy; unchanged)
- `node tests/google-analytics.cjs`: `GA privacy, host/frame guards, deduplication and publication coverage passed.`

## Status 2026-12-02 (reviewer)

Verified-By: Claude Code (claude-opus-5-5), independent review: zh read-through; all ten models against standard
results; independent re-derivation of ch1–ch4, ch6, ch7, ch9 closed forms and of the ch4/ch5/ch10 Monte Carlo with
an unrelated RNG (.agent/econ-graph-r2/rev-n6/check.cjs); five sourced facts re-opened; en vs zh for ch1, ch3, ch4,
ch7, ch11 and the footer; zh and en smoke loads.

**Build blocker fixed.** `ch3.pp2` and `ch7.credit` are unit-free in bindings.cjs; " 元" / " 个百分点" now follow the
tokens in content.zh.md (rendered zh unchanged), "percentage points" follows ch7.credit in en; the two `bound(...)`
lines in tests/models.cjs pin the unit-free value and check the unit in the prose phrase.

**Models.** Re-derived and matching: ch1 s = 27.0 %, pot 16.3; ch2 46.9 / 100 years; ch3 41.2, 55.2, −0.97 %; ch4
depletion 35.0 / 46.9 years, 4.46 %, geometric 3.31 %, MC 21 % (independent 40k-path run 21.7 %; page model over 20
seeds 20.3–23.8 %); ch5 shuffles 18 % (independent 18.2 %); ch6 Gompertz survival 32.6 / 14.8 / 4.0 %, median 85.7,
hazard doubling b·ln 2; ch7 a65 15.54, credit 2.43 pp, selection 0.91, priced 5.55 %, MWR 0.86; ch9 B* = μ·ln(kq/δ)
4.8 / 0 / 9.2; ch10 55 % (independent 55.5 %), harmonic-mean cost 7.5 vs 8.33. Tests derive from closed forms and
loops, not literals. Guardrail / variable-withdrawal rules are not modelled (only mentioned as "real retirees spend
less in bad years"), so no claim to check.

**Facts spot-checked (2026-12-02).** Morningstar 3.9 % (3 Dec 2025, 30 years, 90 %, up from 3.7 %): confirmed (report PDF and Morningstar
articles); the rise came mainly from a change in Morningstar's return-assumption method, now stated in zh and en #c2
(a "3.6 % without it" figure exists only in a video transcript, so not used). China 79.0 years: NHC bulletin released 2025-12-02, Xinhua the same day (news.cn), confirmed. JPEF 24(3)
Anarkulova et al., online 17 Feb 2025, couple 65, 5 % ruin → 2.31 %: confirmed (Univ. of Arizona abstract). Fed SHED
2025 (13 May 2026) 63 %, unchanged from 2024: confirmed (Fed press release). Retirement-age decision 2024-09-13
(gov.cn / Xinhua text: from 2025-01-01 over 15 years, men 60→63, women 50/55→55/58; minimum contribution 15→20 years
from 2030-01-01, six months a year) and 人社部发〔2024〕87 号 (five departments, dated 2024-12-10, nationwide from
2024-12-15): confirmed. Vanguard HAS 2025: 67 % professionally managed; the 60 % (single TDF ≈ 59 % + balanced fund) is
of ALL participants, not "of these": #e7 reworded in zh and en. (HAS 2026, June 2026, has 69 % for 2025; not added.)

**Other edits.** zh: ch6 law "大约有一半"; ch10 typo 「分批投入的平均持有的」. en: hero sub, lead, ch1 law and live
sentence, ch3 line, ch4 annuity-formula sentence and live sentences (u.never → "forever"), footer (Morningstar title,
NHC bulletin name, MOHRSS notice number), #e3 bulletin name, ch5 lab "within 30 years". en ch3 keeps no unit after
{=ch3.pp2} on purpose (the English sentence uses bare "100"). en ch11 read in full against zh; a per-key digit diff
(rev-n6/digits.cjs) shows only month-name and "one/half" differences. Tone: no recommendation found; every
rate/product statement is conditional. Owned concepts (compound-interest, fees-compounding, risk-pooling, mortgage
ch2/5/8, how-much-risk ch7/9, can-a-country-go-bankrupt ch6/7) are linked, not re-taught.

**Checks (2026-12-02, reviewer).**
- build: `built investment/planning/how-long-will-the-money-last: 374 keys/lang, 12 chapters, 23 refs, 0 backlinking pages, 13 related, 76 bound numbers`
- `--check`: `OK investment/planning/how-long-will-the-money-last: outputs match the sources`
- `node …/tests/models.cjs`: `models: 712/712 checks passed`
- `PORT=18946 SHOT_DIR=…/rev-n6/shots … tests/browser.cjs`: `browser smoke OK` (zh); rev-n6/en-smoke.cjs: `en smoke OK` (1280/390, no errors, no overflow, no CJK)
- page.json valid, no "status", no "languages" stub
- `node tests/google-analytics.cjs`: `GA privacy, host/frame guards, deduplication and publication coverage passed.`

**Unchecked.** Bengen, Pfau, Mitchell et al. and the CDC life table not re-opened (writer's research). The /tmp/agent-tasks/w-n6
scratch from the writer's sub-agent is still there.

## Round 3 fact-check (2026-12-02)

Verified-By: fc-planning (claude-opus-5-5). PDFs text-extracted with .agent/graph-r3/factcheck-r3/fc-planning/pdftext.py.

**Verified against the primary text.**
- Bengen 1994 (FPA "Best of 25 Years" reprint, financialplanningassociation.org/sites/default/files/2021-04/MAR04 Determining Withdrawal Rates Using Historical Data.pdf, marked October 1994): "In no past case has it caused a portfolio to be exhausted before 33 years"; "a stock allocation as close to 75 percent as possible, and in no cases less than 50 percent"; data from 1926. (The 1926–1976 start-year range is from the figures, not quoted in text.)
- Pfau, JFP Dec 2010 (financialplanningassociation.org/sites/default/files/2021-10/DEC10%20JFP%20Pfau%20PDF.pdf): 17 countries, 109 years 1900–2008, 30-year retirements; "With the perfect foresight assumption, only 4 of 17 countries had a SAFEMAX above 4 percent"; Japan 1940 SAFEMAX 0.47 %.
- CDC NVSR 75(5), 25 Aug 2026 (cdc.gov/nchs/data/nvsr/nvsr75/nvsr75-05.pdf), tables 2–3: l65/l90/l95 men 80,401/20,201/6,890, women 87,990/31,379/13,135 → 25.1 / 8.6 / 35.7 / 14.9 %. Exact.
- Mitchell, Poterba, Warshawsky, Brown, AER 89(5) 1299–1318 (economics.mit.edu/sites/default/files/publications/aer.89.5.1299.pdf): "between 80 and 85 cents for an individual chosen at random from the population, and between 90 and 94 cents for an individual chosen at random from the pool of individuals who purchase annuities." Exact.
- Anarkulova, Cederburg, O'Doherty, "Beyond the Status Quo", 6 Dec 2024 (AEA 2025 paper PDF, aeaweb.org/conference/2025/program/paper/EFddaa8b): 33 % domestic / 67 % international, "Target-date fund investors need 61% more pre-retirement savings …". Exact.
- Yaari 1965 RES 32(2) 137–150 and Cooley–Hubbard–Walz AAII Journal Feb 1998: bibliographic details confirmed (econpapers; aaii.com). Vanguard HAS 2025 84 % / 67 %: confirmed by Vanguard's own 2025 preview/commentary PDFs (search level; the reviewer had opened the report).

**Changed (zh + en).**
- #e2 Pfau: the 4-of-17 result is now stated with its conditions (30-year retirements, each year's retiree given the hindsight-best fixed allocation — Pfau's "perfect foresight" best case). Previously it read as unconditional.
- #c3 and footer: author order of "Beyond the Status Quo" corrected to Anarkulova, Cederburg, O'Doherty (as on the paper).
- #e1 Bengen: "从 1926 到 1976 年每一年" / "each year from 1926 to 1976" softened to "each year since then" (1926), since
  the end year is not stated in the text I could extract.
- page.json version 20261202r3.

**Links.** Every "Links, never re-teaches" id in TASK-econ-series.md §3.11 N6 is already linked (present-value →
why-one-rate-moves-everything#ch1, annuity formula / prepayment / inflation-opportunity-cost → where-a-mortgage-payment-goes
#ch2/#ch5/#ch8, random-walks#ch2/#ch6, how-much-risk-is-worth-taking#ch7/#ch9, lemons → when-buyers-cant-see-quality#ch3,
pension levers → can-a-country-go-bankrupt#ch6/#ch7, survivorship → numbers-lie#c3, etc.). Added: ch3 → 
[[what-makes-prices-rise]] ("what drives inflation itself"), zh + en.

**Still unverified / left out.** OECD Pensions at a Glance 2025: oecd.org, oecd-ilibrary.org and read.oecd-ilibrary.org all
403; web.archive.org not fetchable. The OECD SDMX API does answer:
`https://sdmx.oecd.org/public/rest/data/OECD.ELS.SPD,DSD_PAG@DF_PRR,/CHN+OECD+USA........?lastNObservations=1&format=csv`
(dataflow "Pension replacement rates", TIME_PERIOD 2024; e.g. CHN NPRR100 M 103.6 / F 80.2, USA NPRR100 51.3; no OECD-average
row returned). The OPTIONALITY (M / MV) and sex codes were not decoded and the edition mapping is unconfirmed, so no figure
was added; a later pass can decode the DSD and use it. Search snippets give an OECD-average net 63 % — not used. Morningstar
2025 figures rest on the reviewer's check.

**Checks (2026-12-02, fc-planning).**
- build: `built investment/planning/how-long-will-the-money-last: 376 keys/lang, 12 chapters, 24 refs, 2 backlinking pages, 11 related, 76 bound numbers`
- `--check`: `OK investment/planning/how-long-will-the-money-last: outputs match the sources`
- `node …/tests/models.cjs`: `models: 712/712 checks passed`
- `node tests/google-analytics.cjs`: passed.

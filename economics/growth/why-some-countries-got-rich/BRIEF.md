# BRIEF: 为什么有的国家富 / Why Some Countries Got Rich

Built 2026-11-25 by Claude Code (claude-opus-5-5), directly in the Markdown site template. Draft: no `status` in page.json;
English is a structural stub (`languages.en = "stub"`, content.en.md is a copy of the zh skeleton) awaiting a Haiku
translation pass. Subtopic `growth` (增长 / Growth) is **not yet** in `pages.config.js` KNOWLEDGE_SUBTOPICS; the
registrar must add it before registering. Not independently reviewed.

## Files
content.zh.md / content.en.md (stub), page.json, REGISTRY.json (6 concepts), bindings.cjs (126 bound numbers),
models.js, data.js (generated once from downloaded sources, see Data), app.js, page.css (copied from the
can-a-country-go-bankrupt draft), figures/ (11 labs, 9 inline-SVG diagrams, 1 equation), tests/models.cjs (318 checks),
tests/browser.cjs (in-process server, 1280 + 390, drives every lab). Generated: index.html, copy.*.js, refs.json.

## Data (data.js)
- **Maddison Project Database 2023** (Bolt & van Zanden), GDP per capita, 2011 int'l $, 13 economies 1950–2022, via
  OWID grapher CSV `gdp-per-capita-maddison-project-database` (downloaded 2026-11-25). The China series is far below
  official growth (MPD uses alternative estimates); prose says so.
- **Solar PV module price vs cumulative capacity**, OWID chart `solar-pv-prices-vs-cumulative-capacity`, constant 2025
  US$/W and MW, 1975–2025, metadata lastUpdated 2026-10-23. Spliced: Nemet 2009 (1975–2003), Farmer & Lafond 2016
  (2004–09), IRENA 2024 global index (2010–19, thin-film to 2013), IRENA 2025 mainstream (2020–). Post-2010 European
  pvXchange benchmarks. Learning rates re-derived independently in tests: 1975–2025 24.3% (R² 0.970), 1975–2003 22.9%,
  2010–2025 37.5%.
- **Penn World Table 11.0** (released 2025-10-07) via FRED fredgraph.csv: rgdpna, rnna, emp, hc, labsh, rtfpna for CHN,
  KOR, JPN (and USA for K/Y). Period averages of log growth; α = 1 − mean labsh. Residual vs PWT's own rtfpna shown side
  by side (they differ; KR 2010–23 even in sign; prose does not interpret near-zero residuals). K/Y (rnna/rgdpna, 2017
  national prices): CN 3.09 (2000) → 5.51 (2023); US 3.34 → 3.24 (hard-coded in models.js KY).
- **UN WPP 2024** via OWID `population-by-broad-age-group`: China 15–64 = 1,000.0 m peak in 2015, 982.9 m in 2023.
The generator script and downloads live in /tmp/agent-tasks/econ-graph/growth/ (not committed).

## Facts and sources (checked = read in primary or official source this session)
| Claim | Source | Checked |
|---|---|---|
| Acemoglu: 20% exposed × 23% profitable = 4.6%; 27% labour-cost saving × 0.535 = 14.4%; TFP ≤ 0.66% / 10 yr (0.064%/yr); hard tasks: 72.6% easy, 7% saving → 0.53%; GDP 0.93–1.16% | NBER WP 32487 (May 2024), text extracted from PDF | yes, primary |
| MIT summary says 0.71% | search result snippet | secondary |
| China 2025 GDP +5.0%, 1,401,879 亿元; quarters 5.4/5.2/4.8/4.5; per capita 99,665 元 / 13,953 USD; pop −339 万 | NBS 2025 statistical communiqué (2026-02-28), via search excerpts of stats.gov.cn | secondary excerpts of official page |
| China Q3 2026 +4.5% y/y, 9 months 4.6%, target 4.5–5% | news reports of NBS release 2026-10-19 (People's Daily, Al Jazeera) | secondary |
| IMF: capital formation 38.8% GDP 2025; misallocation loss 1.2%; growth drivers | IMF 2025 Article IV press release / briefing (2026-02-18, 2025-12-11) | secondary excerpt |
| World Bank WDR 2024: 34 escaped since 1990, 108 stuck end-2023, median < 1/10 US since 1970, 3i | WDR 2024 press release / main messages (2024-08-01) | secondary excerpt |
| BNEF 2025: $108/kWh (−8%), stationary $70, China $84 | BNEF press release 2025-12-09 | secondary excerpt |
| BLS Q3 2026 productivity 3.6% saar (prelim., revision 2026-12-08), 2.1% y/y | BLS release 2026-11-05 (via search) | secondary |
| Nobel 2025 Mokyr / Aghion & Howitt (2025-10-13); 2024 AJR; 2018 Romer & Nordhaus; Solow 1987 | nobelprize.org | 2025 via search; others from memory, not re-checked |
| Brynjolfsson, Li & Raymond: +14% avg, +34% novices; QJE 140(2) 2025 | NBER w31161 abstract (WP version; another page says 15%) | secondary |
| Noy & Zhang 2023 Science: −40% time, +18% quality | memory; also cited inside Acemoglu (40% saving) | partially |
| Peng et al. 2023: 55.8% faster | memory | **not checked** |
| METR 2025-07-10: 16 devs, 19% slower, expected 24%, believed 20% | METR blog via search | secondary |
| Humlum & Vestergaard: ~3% time savings, null earnings/hours | NBER w33777 / BFI summaries (search found 3%, not 2.8%) | secondary |
| Bick, Blandin & Deming (Feb 2025): 5.4% users, 1.4% all, ~1.1% productivity | St. Louis Fed, via search | secondary |
| FRED blog Aug 2026: hours saved 1.6% → 2.2% | via search | secondary |
| Brynjolfsson, Rock & Syverson 2021: TFP 15.9% higher end-2017 | AEJ:Macro abstract via search | secondary |
| Aghion & Bunel 2024: 0.07–1.24 pp/yr, median 0.68; 0.8–1.3 by analogy | FRBSF-hosted PDF via search | secondary |
| Goldman Sachs Mar 2023: +1.5 pp/yr US labour productivity, global GDP +7% | GS pages via search | secondary |
| Anthropic Nov 2025: ~80% task speed-up, +1.8%/yr labour productivity, 10-yr universal adoption, caveats | anthropic.com page (fetched) | yes; flagged as interested party (and the essay is written by Claude) |
| Bloom et al. 2020: researchers for Moore's law 18× early-1970s | memory of AER abstract | **not re-checked** |
| Young 1995 (QJE 110(3)) thesis; Krugman 1994 | NBER w4680 abstract via search; scan unreadable | thesis only, no TFP numbers used |
| Wright 1936 ~20% per doubling; Hulten 1978; Jones 1995; MRW 1992 ~2%/yr convergence | memory | not re-checked |

## Model notes
- Solow: discrete annual map in effective-worker units; `steady()` is the exact fixed point of the discrete map
  (break-even (1+n)(1+g) − 1 + δ), so half-life uses the continuous approximation ln2/((1−α)(n+g+δ)).
- ch9 GDP: (1+TFP)^(1/(1−α)) − 1 with α = 1/3 gives 1.0%, inside Acemoglu's own 0.93–1.16%.
- ch11 conversion: TFP-type estimates ÷ (1 − α) to labour productivity only when the checkbox is on; Acemoglu's 10-yr
  level is first annualised. Aghion–Bunel's "productivity growth" treated as TFP (their framework is Acemoglu's).
- J-curve toy: measured = (1 − i)(1 + pay·S/S*), true = 1 + pay·S/S*; illustrative only.

## Not done / open
- English translation (Haiku pass), independent review, canvas-text-overlap sweep (not run), registration
  (`growth` subtopic, page-provenance entry, atlas edges listed in the agent report).
- Links to the drafts can-a-country-go-bankrupt (#ch6–7 pensions) and why-a-few-firms-win (#ch8 data-feedback-loops) are
  plain text; turn them into `[[…]]` once those pages are live, and ask why-a-few-firms-win to link back to #ch7.

## Status at wrap-up 2026-11-25
- **Done:** full zh essay (12 chapters, 11 labs, 9 inline-SVG diagrams, 「前沿在哪」 with 已确立 / 已演示 / 估计·某方声称),
  real data (Maddison 2023, PWT 11.0, OWID/IRENA solar, UN WPP 2024), 126 bound numbers. `build-pages <dir>` and `--check`
  pass; tests/models.cjs 318/318; tests/browser.cjs passes (1280 + 390, no console errors, no overflow).
- **Missing:** English translation (stub), independent review, canvas-text-overlap sweep, registration (subtopic `growth`
  must be added to pages.config.js by the registrar; page-provenance entry).
- **Unverified:** rows marked secondary / not checked in the table above (notably Peng 55.8%, Bloom 18×, China 2026 Q3 via
  news reports, Brynjolfsson 14% vs 15% version difference).
- **Concepts (REGISTRY.json):** solow-steady-state-convergence (#ch3), ideas-nonrival-increasing-returns (#ch6),
  wrights-law-cost-curve (#ch7), demographics-dependency-growth (#ch8), institutions-growth-evidence (#ch8),
  ai-productivity-frontier (#ch9). TFP / growth accounting is not registered (owned by solow-growth-accounting-tfp).
- **Edges for the registrar:** solow-growth-accounting-tfp>solow-steady-state-convergence:foundation,
  ode-phase-portraits>solow-steady-state-convergence:connection, growth-from-ideas>ideas-nonrival-increasing-returns:foundation,
  solow-steady-state-convergence>ideas-nonrival-increasing-returns:foundation, exp-log>wrights-law-cost-curve:foundation,
  data-feedback-loops>wrights-law-cost-curve:connection, solow-steady-state-convergence>demographics-dependency-growth:connection,
  institutions-trust>institutions-growth-evidence:foundation, regression-correlation>institutions-growth-evidence:foundation,
  ideas-nonrival-increasing-returns>ai-productivity-frontier:application, ai-cheap-thinking>ai-productivity-frontier:connection.

## Status 2026-12-02 (translator)
- **Done:** content.en.md is a full English translation of content.zh.md, same headings, anchors, [[refs]], {=bindings}, figure
  partials and front-matter keys. copy.en.js is regenerated by the build (it is generated from content.en.md, not hand-edited);
  REGISTRY.json title.en/desc.en now match the English heading and front matter; page.json lost the `"languages": {"en": "stub"}`
  line and its provenanceNote.en now says the English was translated by Claude Code (claude-haiku-5-5). No models or Chinese text changed.
- **Checks (2026-12-02):** `build-pages.cjs <dir>`: "built ...: 407 keys/lang, 12 chapters, 19 refs, 0 backlinking pages, 5 related,
  126 bound numbers" (only WARN: not registered). `--check`: "OK ...: outputs match the sources". `tests/models.cjs`: "318/318 checks passed"
  (it takes no options; its header lists none). `tests/google-analytics.cjs`: passed. Not run this pass: browser.cjs, canvas sweep.
- **Units:** 亿 and 万 are converted in English; bound values are kept (f.wapPeak, f.wap23 and f.cnPop read "hundred million" /
  "ten thousand" beside an English number); ¥140 trillion for the 2025 GDP and US$ figures are written literally.
- **Draft titles not yet registered:** "Can a Country Go Bankrupt?" (economics/public-finance/can-a-country-go-bankrupt, its own en
  title is still Chinese) and "Why a Few Firms Take the Whole Market" (no page found in this repo; the English is a working title).
- **Chinese issues noticed (not changed):** (1) ch6 λ: the slider label says 研究者的效率 λ ("researcher efficiency"), but the
  prose says 研究者重复劳动的程度 λ ("degree of duplicated effort"); pick one. (2) page.json provenanceNote.zh still says
  "英文稿待翻译; 尚未经过独立评审" (stale). Spot-checked by hand (not by script): rule-of-70 and convergence figures, golden-rule
  saving, solar fit range and the growth-accounting sums; no other error found. AI-estimate sources were not re-checked.
- **Still open:** registration (registrar), independent review, and the zh provenance update.

## Status 2026-12-02 (reviewer)
Verified-By: Claude Code (claude-opus-5-5), independent reviewer. Scope: zh read-through; Solow / Jones / Wright / Hulten / J-curve
numbers re-derived (k* = (0.25/0.06)^1.5 = 8.5, half-life ln2/(⅔·0.06) = 17 yr; Jones g(t) = θ/(1+(1−φ)θt) gives 1.0% / 0.67% at
t = 100 / 200, long run λn/(1−φ) = 1.5 / 4.5%; 1.07^70 = 114; Acemoglu 0.2·0.23·0.27·0.535 = 0.66%); the eight fact checks below; en/zh parity
by key and spot reads; structural checks. Not checked: PWT period rows (generator gone), Maddison raw values beyond tests, every AI estimate.
- **Fixed (zh + en):** (1) ch6 λ: slider and how-text now both say 研究者规模的回报 λ (λ < 1 = duplication; smaller λ = more duplication).
  The old prose label 重复劳动的程度 had the direction backwards. (2) ch4: g is now labour-augmenting ("effective labour"), equivalent
  to A growing at (1−α)g in ch2's notation, so it agrees with ch9/ch11's TFP/(1−α). (3) ch7 law 翻了二十多倍 → 翻了二十多番 (22 doublings,
  not 20-fold). (4) ch8: capital contribution 四个多点 only for 2010–19, three-plus for 2019–23. (5) ch8 law: unsourced "1/10 to 1/3"
  replaced by the World Bank median-income line, and the causal verdict on institutions softened. The body now gives the competing
  readings (Albouy 2012 data critique, Gallup–Sachs–Mellinger 1999 geography, Glaeser et al. 2004 human capital first), and #sum has
  the same condition. (6) IMF 1.2% is a **TFP** loss from IMF WP/25/155 (Aug 2025), not an output loss from the Article IV; prose
  and footer corrected. (7) ch10: Acemoglu's 27% is the mean of Noy–Zhang 40% and Brynjolfsson et al. 14% (the old text said
  前两类研究; the mapping comes from the arithmetic plus the original author's reading of the PDF, which I could not extract this
  session). Brynjolfsson 14/34 are marked as the 2023 NBER WP figures; the 2025 QJE abstract says 15%. (8) c1: published Economic
  Policy abstract confirms 0.66 / 0.53; the GDP range 0.93–1.16 is marked as from the WP. (9) en: 亿/万 units now read "about 1.0
  billion (10.0 × 10⁸)". (10) page.json provenanceNote zh/en updated. (11) ch8 take: WB "tenth of US" basis differs from the PPP chart.
  (12) en draft title matched to the why-a-few-firms-win front matter.
- **Reviewer's own derivation** (.agent/econ-graph-r2/rev-growth/derive.cjs, data.js only): ch4 poor g1/g10/g30 9.83/3.97/2.07%,
  peak 2.73%, level +22.47%; ch10 low 97.5 at yr 4, cross yr 7, end 108; ch5 CN 2000–10 gy 10.03, α 0.424, cap 4.98, TFP 4.38;
  ch7 LR 24.31 / 22.84 / 37.51%, 22.2 doublings, price ratio 1101; ch6 1.00 / 0.67, LR 1.5 / 4.5; ch9 0.66%, 0.066%/yr, GDP 1.00%,
  Anthropic/Acemoglu 18.1. All match the bindings.
- **Tests:** 10 checks added (λ direction, 二十多番 vs data, ch8 capital prose, IMF/27% prose, 27% = mean(40,14)); the price-drop check
  now reads D.solar rather than literals. 328/328.
- **Facts, pages opened (WebFetch):** BLS prod2 release (Q3 2026 3.6% saar, 2.1% y/y, revision 2026-12-08) ✓; Peng et al. arXiv
  2302.06590 abstract 55.8% ✓; Bloom et al. AER abstract "more than 18 times" ✓; IMF WP/25/155 page "reduce domestic aggregate TFP by
  about 1.2 percent" ✓ (essay said output → fixed); QJE 140(2) abstract via EconPapers 15% (essay said 14 for QJE → fixed); Economic
  Policy 40(121) abstract via EconPapers 0.66 / 0.53 ✓.
- **Facts, search summaries only:** NBS 2025 communiqué 1,401,879 亿, 5.0%, 99,665 元, US$13,953 ✓; NBS 2026-10-19 Q3 4.5% / 9m 4.6% ✓;
  BNEF 2025-12-09 $108 / $70 / $84, −8% ✓; IMF Article IV 2026-02-18 capital formation 38.8% ✓.
- **Added citations not opened this session (from memory, label unverified):** AJR 2001 AER 91(5); Albouy 2012 AER 102(6);
  Gallup–Sachs–Mellinger 1999; Glaeser et al. 2004 JEG 9(3).
- **Process note:** tests/models.cjs was edited by a python string replacement and this section appended with a heredoc, not with
  Edit (both inside the page dir).
- **Checks:** build-pages `--check` "OK ...: outputs match the sources"; tests/models.cjs "328/328 checks passed"; page.json valid, no
  "status"; tests/google-analytics.cjs passed; tests/browser.cjs "browser smoke OK" (zh, 1280 + 390, ephemeral port); en+zh smoke
  (.agent/econ-graph-r2/rev-growth/smoke-en.cjs, port 18920, own server): 0 console errors, 0 CJK runs in en main text.
- **Draft refs kept as plain text (registrar):** "Can a Country Go Bankrupt?" (economics/public-finance/can-a-country-go-bankrupt,
  ch8 p4) and "Why a Few Firms Take the Whole Market" (economics/markets/why-a-few-firms-win #ch8, ch7 p2; its directory does exist).
  Convert both to [[...]] at registration.
- **Open:** registration; Humlum 3% vs 2.8%; Aghion–Bunel and Goldman figures not re-opened; canvas overlap sweep not run.

## Round 3 fact-check (2026-12-02)
Verified-By: Claude Code (claude-opus-5-5), round-3 fact-check fork. Scope: the secondary / not-opened rows of the facts table, plus §4.E must-links.

**Must-links.** Both former draft mentions were already `[[...]]` refs (can-a-country-go-bankrupt#ch6, why-a-few-firms-win#ch8). The one
§4.E must-link still missing was `retirement-age-levers` (can-a-country-go-bankrupt #ch7); ch8 now links #ch6 (pay-as-you-go, dependency
ratio) and #ch7 (retirement-age lever) separately, zh + en. Every other §4.E must-link was already present: how-an-economy-is-measured
#ch1/#ch5/#ch8, scarcity-moves #c7/#c10/#c11/#c13, compound-interest, exp-log, ode-phase-portraits, die-yield-cost,
regression-correlation, survivorship-bias.

**Verified against primary pages (WebFetch):**
- NBS 2025 communiqué: 1,401,879 亿元, +5.0%, quarters 5.4/5.2/4.8/4.5, per capita 99,665 元, population −339 万. https://www.stats.gov.cn/sj/zxfb/202602/t20260228_1962662.html (US$13,953 is from Xinhua, not the communiqué page.)
- NBS 2026-10-19: Q3 +4.5%, first three quarters +4.6%. https://www.stats.gov.cn/sj/zxfb/202610/t20261019_1965618.html
- WDR 2024 press release (2024-08-01): 34 escaped since 1990, more than a third via EU/oil, 108 middle-income at end-2023, 3i. https://www.worldbank.org/en/news/press-release/2024/07/22/middle-income-trap-hinders-progress-in-108-developing-countries ; "since 1970 … never risen above 10 percent of the US level": https://www.worldbank.org/en/publication/wdr2024/brief/world-development-report-2024-main-messages
- BNEF 2025-12-09: $108/kWh (−8%), stationary $70, China $84. https://about.bnef.com/insights/clean-transport/lithium-ion-battery-pack-prices-fall-to-108-per-kilowatt-hour-despite-rising-metal-prices-bloombergnef/
- METR 2025-07-10: 16 devs, 19% slower, expected 24%, believed 20%. https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/ (the page now points to a Feb 2026 update; not added).
- Bick, Blandin & Deming (2025-02-27): 5.4% / 1.4% / 1.1%. https://www.stlouisfed.org/on-the-economy/2025/feb/impact-generative-ai-work-productivity
- FRED blog Aug 2026: 1.6% → 2.2% (about Q3 2024 → Q2 2026). https://fred.stlouisfed.org/blog/2026/08/does-generative-ai-save-time-at-work/
- Brynjolfsson, Rock & Syverson, AEJ:Macro 13(1) abstract: TFP 15.9% higher by end-2017. https://econpapers.repec.org/RePEc:aea:aejmac:v:13:y:2021:i:1:p:333-72
- Humlum & Vestergaard NBER w33777 abstract: precise nulls on earnings and recorded hours, effects >2% ruled out two years on, Denmark. https://www.nber.org/papers/w33777

**Search summaries only (consistent, not opened):** Humlum 3% time savings and 25,000 workers / 2023–24 (early BFI WP version; the
NBER abstract has no %); Aghion & Bunel 0.07–1.24 / median 0.68 / 0.8–1.3 (FRBSF PDF fetched but not text-extractable); Goldman
Sachs +1.5 pp US labour productivity / +7% global GDP (GS pages 403; Bloomberg/Reuters coverage); Noy & Zhang 40% / 18% (MIT News,
Science 403); Nobel 2025 split and citations (nobelprize.org summary via search).

**Changed (zh + en):** (1) ch10 Humlum: the 3% is attributed to the early working-paper version, and the null is stated as the NBER
abstract has it (precise zero, >2% ruled out). (2) #c1: "an MIT summary says 0.71%" replaced. 0.71% is the April 2024 draft of Acemoglu's
paper and later versions give 0.66% (search: shapingwork.mit.edu April-2024 PDF, The Register). (3) ch8 pension link split into #ch6 + #ch7.
No numbers or models changed.

**Still unverified:** Goldman Sachs figures (primary blocked), Aghion–Bunel PDF text, Noy–Zhang journal abstract, IMF Article IV 38.8%,
Humlum 3% in the paper text, classic citations from memory (AJR 2001, Albouy 2012, Gallup–Sachs–Mellinger 1999, Glaeser et al. 2004,
Wright 1936, Hulten 1978, Jones 1995, MRW 1992).

**Checks:** build "412 keys/lang, 12 chapters, 22 refs, 3 backlinking pages, 5 related, 126 bound numbers"; `--check` "OK … outputs
match the sources"; tests/models.cjs "328/328 checks passed".

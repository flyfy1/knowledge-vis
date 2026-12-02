# why-housing-costs-so-much · 房价为什么这么贵

Round 3, Tier C9 (`specs/essay-briefs/TASK-graph-r3.md` §4 C9; background TASK-econ-series §3.10). Stage: university.
One question: 盖一套房的成本差不多，为什么有的城市房价是收入的四倍，有的是二十倍？

## Status 2026-12-02 (writer)

Writer: Claude Code (claude-opus-5-5). Template essay, zh complete; `content.en.md` is a copy of the Chinese with
English front matter and hero title only, and `page.json` has `"languages": {"en": "stub"}` until the Haiku
translation lands (remove the field then). No `"status"` in page.json.

**Chapters and concepts (7 concepts, rule 3).**
1. #ch1 `land-value-location-rent`: price = land + construction; monocentric city (bid-rent); land finance.
2. #ch2 `housing-supply-elasticity`: same demand shock, elastic vs inelastic supply; kinked (durable) supply; zoning as externality management vs supply cost.
3. #ch3 `user-cost-price-to-rent`: Poterba user cost, P/R = 1/u, implied expected appreciation, sensitivity at low u.
4. #ch4 `mortgage-credit-house-prices`: two borrowing caps (payment-to-income; down payment), which binds; credit-supply evidence.
5. #ch5 `housing-demand-demographics`: stock-flow need = pop × urban share × floor area; building falls once catch-up ends; Mankiw–Weil as a cautionary case.
6. #ch6 `housing-wealth-collateral`: linear collateral loop m = θ·LTV, multiplier 1/(1−m), negative equity of a peak buyer; local-government land-finance loop.
7. #ch7 `housing-frontier`: dated facts (已确立 / 据转述), model demonstrations (已演示), contested judgements (某方判断).
8. #ch8 closing checklist (not a concept).

**Models** (models.js, all pinned by tests/models.cjs, 136 checks): monocentric city; constant-elasticity shock with
kinked supply; user cost; annuity payment cap + down-payment cap; stock-flow building need; linear collateral loop.
Six labs, six inline-SVG diagrams (dg-city, dg-kink, dg-usercost, dg-afford, dg-flow, dg-loop).

**Money and quantity formatting.** Every 万 / 亿 amount in the prose is a per-language `{zh, en}` binding built
with `scripts/lib/num-format.cjs`, pinned in tests/models.cjs:
- model prices `ch1.pc/pa/pc1000`: zh 万元 figure, en million yuan ("158" / "1.58");
- fixed parameters and worked examples `ch1.C/A/y`, `ch3.rent/price`, `ch6.price/debt/eq0/eq1`: zh 万元, en yuan ("50" / "500,000");
- household counts `ch1.N/N50/N1000`: zh 万户, en million households; `ch1.D`: zh 万户, en homes ("1" / "10,000");
- frontier readings `ch7.inv25/val25/inv26/land21/land24/land25`: zh 亿元, en billion yuan ("82,788" / "8,279");
  `ch7.area25/area26`: zh 万平方米, en million m²; `ch7.hh`: zh 万户, en million households.

The translator writes the English unit words around these ("{=ch1.pc} million yuan", "{=ch7.inv25} billion yuan",
"{=ch1.C} yuan"), never 万 / 亿. app.js shows 万元 in zh and millions of yuan in en (`u.wan` / `u.mn`).

**Links** (all live): where-taxes-fall #ch2 #ch8 #ch9 #ch10; why-one-rate-moves-everything #ch6 #ch8;
where-a-mortgage-payment-goes #ch2 #ch3 #ch6 #ch8; where-money-comes-from #ch8; why-banks-run #ch2;
why-recessions-happen #ch6; how-a-crisis-spreads #ch8 #ch9; why-markets-go-mad #ch2; what-a-stock-is-worth #ch3 #ch4;
how-an-economy-is-measured #ch3; why-some-countries-got-rich #ch8; externalities #step3; scarcity-moves #c9;
supply-demand #step0; when-buyers-cant-see-quality #ch8; why-one-rate-moves-everything #ch1 (present value). Every
concept on the brief's must-link list is linked. Rent control is linked to `price-controls-shortage`, with evidence
added only (no re-teaching).

**Aliases.** The final alias and title list (102 terms, squash-normalised exact match) was checked on 2026-12-02 against
site-registry.json concepts, atlas/graph/aliases.json and every other `*/*/*/REGISTRY.json` in the tree, including
the in-flight round-3 drafts: no collisions. Avoided: 利率和房价 /
加息房价为什么跌 / mortgage rates and house prices (equity-duration-house-affordability), 房价下跌为什么导致衰退
(balance-sheet-recession), 土地税 / 房产税会让房价跌吗 (land-tax-inelastic-base), 租金管制长期效果 / does rent
control work (price-controls-shortage). "zoning" also appears inside the SAS alias "SAS zoning" (different term).

**Proposed edges** are in REGISTRY.json `proposedEdges` (26), including three `application` edges into
`housing-frontier` (rule 2).

**Checks run (2026-12-02).**
- `node scripts/build-pages.cjs economics/markets/why-housing-costs-so-much` → built, 292 keys/lang, 8 chapters, 26 refs, 80 bound numbers (warnings: draft, en stub).
- `--check` → OK, outputs match the sources.
- `node .../tests/models.cjs` → 136/136 checks passed.
- `tests/browser.cjs` (port 19019, zh, 1280 and 390, reduced motion) → browser smoke OK (no console errors, no overflow, every model driven once). Screenshots in `.agent/graph-r3/c9-housing/shots/`.
- `node tests/google-analytics.cjs` → passed.

**Sources and verification.**
Opened or confirmed (via a research sub-agent, 2026-12-02): NBS 2025 full-year release (2026-01-19) and Jan–Oct 2026
release (2026-11-16); BIS residential property price commentary (2026-08-27); S&P Cotality Case-Shiller release
(2026-10-27); Freddie Mac PMMS page (7.21% on 2026-11-25, 6.23% a year earlier); Xinhua report of the 2024-09-24
SCIO press conference (PBOC); AEA abstract pages of Knoll–Schularick–Steger 2017 (land ≈ four-fifths of the
postwar rise) and Diamond–McQuade–Qian 2019 (−15% rental supply; citywide rent effect stated as "likely").
Secondary only (marked 据转述 in the text): MoF land-sale revenue 2021/2024/2025 (press reports); Berlin Mietendeckel
dates (de.wikipedia citing the BVerfG order); California SB 79 (Wikipedia); Case-Shiller Jan 2020 first print
212.43 (search snippets).
Not verified this session (stated qualitatively, from the writer's knowledge): Saiz 2010 metro elasticities (text
gives no numbers, only "coastal metros lowest, southern plains several times higher" and the 15% slope cut-off);
Glaeser–Gyourko–Saks 2005 Manhattan regulatory-tax size (no number given); Jordà et al. 2019 (16 countries;
housing return similar to equities, lower volatility); Jordà–Schularick–Taylor 2016 (17 countries); Poterba 1984
main point; Favara–Imbs 2015; Glaeser–Gottlieb–Gyourko 2010 "about one fifth" (also used on the live
why-one-rate page); Mian–Sufi 2014; Rogoff–Yang 2021 claims; Mankiw–Weil 47% (confirmed indirectly by the title of
Hendershott 1991, "Are real house prices likely to decline by 47 percent?"); Greenaway-McGrevy–Phillips on Auckland
(explicitly marked unverified in the text, no numbers). The reviewer should spot-check these.

**Open items for the reviewer / registrar.**
- English translation (Haiku), then remove `languages.en`.
- Registrar: register 7 concepts, enter proposedEdges, provenance entry.
- Process note: one `sed -i` was used once on bindings.cjs (replacing two literal rates by `M.READINGS.*`), against
  the round's safe-command rule; the result was checked and is pinned by tests. No other shell writes.

## Status 2026-12-02 (reviewer)

Verified-By: Claude Code reviewer (claude-opus-5-5). Scope: all six models re-derived by own script (bid-rent with
mean(edge − x) = edge/3; kinked constant-elasticity shock; user cost and 1/u; annuity payment cap vs S/(1 − LTV);
stock-flow need; AR(1) collateral loop and 1/(1 − m)); every binding matches. Sources checked against search results /
publisher pages: MoF 2025 land revenue 41,518 亿 −14.7% and 2021 peak (chinanews 2026-01-30, yicai); BVerfG 2 BvF 1/20
(25 Mar 2021, press release 15 Apr 2021; MietenWoG published GVBl 22 Feb 2020); SB 79 (signed 10 Oct 2025, effective
1 Jul 2026); Case-Shiller Jan 2020 = 212.43 (S&P release 2020-03-31); GGG 2010 "one fifth" (NBER w16230); Saiz 2010
(QJE 125(3), WRLURI, elasticities below one in coastal metros); Greenaway-McGrevy–Phillips (JUE 136, 2023).
Neutrality: no advice, no forecasts; contested policy is framed as models + evidence.

Fixes (both languages unless noted):
- Footer: GGG 2010 is NBER WP 16230, not 16304.
- #c2 Auckland: replaced "unverified" with the abstract-level result (2016 AUP upzoned ~3/4 of residential land;
  extra permits ≈ 5% of the stock over five years, roughly doubling the permit rate; permits ≠ completions); added
  the JUE 2023 citation to the footer.
- ch1 density: 10,000 homes/km² of residential land is mid-rise, not high-rise (高层 → 多层).
- en only: "{=ch1.N} households" rendered "4 households" etc. (×4) → "million households"; the ch1 lab readout
  showed "400 million households" (app.js now formats N/1e6 in en); "7.9× times annual income" → "7.9× annual
  income"; "above the existing stock" → "at"; "Cut the rate of population decline to −1%" → "Push population growth
  down to −1%"; "higher real rates" → "rising rates" (PMMS is nominal); removed a Hendershott sentence the
  translator added to ch5; "again" dropped in ch4; 2.65%→7.79% sentence reworded; tag name "Reported" made consistent.
- Process note: the content.*.md edits were applied with one python exact-replacement script (asserted unique
  matches), not the Edit tool; app.js and this file via Edit.

Checks: build → 292 keys/lang, 80 bound numbers; `--check` OK; models.cjs 136/136; tests/browser.cjs (zh) OK;
reviewer en smoke `.agent/graph-r3/c9-review/en-smoke.cjs` (port 19009, 1280 + 390, self-closing server) OK: no
console errors, no Chinese or raw placeholders, 万/亿 bindings render as ¥1.58 million, ¥8,279 billion, 881 million m²,
50 million households. Not checked: BIS 2026-08-27 figures, NBS 2026 Jan–Oct, PMMS 7.21% (writer opened them).

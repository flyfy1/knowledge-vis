# BRIEF · 一块硅片怎么把阳光变成电 / How a Solar Cell Turns Light into Current

- Path: `tech/energy/how-a-solar-cell-works/` (template essay, draft; page.json has no `status`)
- Built-By: Claude Code (claude-opus-5-5); round-3 writer, brief `specs/essay-briefs/TASK-graph-r3.md` §4 C7. Frontier facts gathered with a Sonnet research sub-agent and re-read by the writer.
- English: `content.en.md` is a structural stub written by `tools/en-stub.cjs` (`"languages": {"en": "stub"}`); Haiku translates later, then delete the tool and the `languages` field. Give the translator `node scripts/build-pages.cjs --print-budgets tech/energy/how-a-solar-cell-works`; note `dg.tilt.n` (北) has 30 units of room: use "N" / "S" in English.

## The one question

为什么单结硅电池的效率卡在三成上下，而价格十五年掉了九成？ The hero, desc and REGISTRY desc reword the price half as IRENA's dated fact (utility PV installed cost −87%, 2010→2024, "十几年降了将近九成"), because "module price fell 90% in 15 years" was not checked against a module-price series. Efficiency half answered by ch1 (spectrum split), ch3 (detailed balance + Auger → 29.4%), ch6 (tandems as the way past it). Price half is deliberately *not* modelled here: the page recaps and links the live owners (`wrights-law-cost-curve` why-some-countries-got-rich#ch7, `battery-learning-curve` why-batteries-hold-so-little#ch8, `lcoe-capture-price` how-electricity-is-priced#ch10) in a short ch7 paragraph before the fact lists (no numbers of its own; the physics point is that area-related costs make efficiency more valuable as wafers get cheaper), and quotes IRENA's dated installed-cost fall in ch7 e3. No price-vs-volume model, no LCOE model, no price bindings.

## Chapters, models, limits

| # | Concept id | Model (models.js) | Discovers (bound numbers) | Stated limit |
|---|---|---|---|---|
| 1 | `photovoltaic-effect` | Sun = 5,772 K blackbody scaled to 1,000 W/m²; cumulative photon/power tables; split below-gap / thermalisation / Eg·N | Si: 23% below, 33% heat, 44% usable; peak 1.40 eV (883 nm) | blackbody not AM1.5G; full absorption above gap |
| 2 | `solar-cell-iv-curve` | one-diode cell, explicit in junction voltage, Rs and Rsh; golden-section MPP | Jsc 41.0 mA/cm², Voc 0.718 V, FF 83%, 24.4%; ideal 25.0%; Rs 2 → 21.8%; 100 W/m² → 0.657 V, 21.5% | n = 1, 25 °C, no n = 2 term |
| 3 | `shockley-queisser-limit` | detailed balance, radiative J0 closed form (Boltzmann), loss split into 5 parts adding to 1; concentration | best 1.27 eV / 30.2%; Si 29.7%, Voc 0.87 V, V-loss 9.6%, FF-loss 4.5%; 1,000 suns 36.5% | blackbody; front emission only; 300 K; prose quotes ≈33% at 1.34 eV for AM1.5G (Rühle 2016) and 29.4% Si with Auger |
| 4 | `module-system-losses` | 60 cells (3 × 20, bypass diodes), each the ch2 cell × 244 cm², breakdown −18 V clamp, bypass −0.4 V with substring current solved; perturb-and-observe from 0.9 Voc, 0.5 V steps; loss chain with NOCT temperature | unshaded 357 W; 50% shade: global 234 W, P&O stuck at 205 W; 75%: P&O 106 W, hot cell 50 W; no bypass: 182 W with 166 W in one cell; 24.4 → 22.5 → 18.9%, PR 84% | illustrative loss factors; no thermal feedback on hot spot; no half-cell layout |
| 5 | `capacity-factor-insolation` | declination + eccentricity, Kasten–Young air mass, Meinel clear-sky DNI, isotropic diffuse 0.1·DNI, albedo 0.2, × "sky" factor, × PR from ch4; Simpson in hour angle, every 3rd day | 35° N, 30°, sky 0.64: 1,552 kWh/m², 1,305 kWh/kW (matches the 1,300 toy plant of how-electricity-is-priced ch10), CF 14.9%, best tilt 32°; flat 1,141, wall 808; 25° N / 0.85: 1,810 (20.7%); 52° N / 0.5: 881 (10.1%) | one sky factor for all clouds; south-facing fixed only |
| 6 | `tandem-perovskite` | two detailed-balance cells splitting the spectrum; 2T current-matched optimum by golden section; 4T sum | 1.68/1.12: top 21.6, bottom 17.5 mA/cm², 2T 36.3%, 4T 40.4%; best 2T top 1.77 eV, 40.9%; 1.5 eV top → 24.3% (below single Si) | no photon recycling, no parasitic absorption |
| 7 | `pv-frontier` | lifetime energy with geometric degradation vs a 22% / 0.4%-per-year Si module over 30 years; break-even rate; crossover year; T80 | 28% / 2%: crossed in year 15, only +2% over 30 y; break-even 2.2%/yr; 1%/yr → +17%; 5%/yr → 71%; T80 56 y vs 11 y | illustrative numbers, no product |
| 8 | (closing, not a concept) | three questions | — | — |

`tests/models.cjs` (101 checks) pins each model against an independent computation (Simpson integrals, brute-force MPP scans of the implicit diode equation, closed-form extraterrestrial daily irradiation of Duffie & Beckman, geometric sums), every binding, the literal model inputs quoted in the prose, and the loss-diagram bar widths.

## Links

- All 23 must-link concept anchors from the brief are linked (checked against refs.json): why-atoms-stick-together#ch5, why-chips-are-hard#ch1/#ch2/#ch10, photoelectric-effect#step1, blackbody-radiation#step5, why-the-sky-is-blue#ch3, why-the-planet-warms#ch1, power-converters#step0/#step3/#step4/#step5, series-parallel#step2, ohms-law#step0, seasons-orbit#step2, latitude-longitude#step1, why-some-countries-got-rich#ch7, why-batteries-hold-so-little#ch8, how-electricity-is-priced#ch2/#ch6/#ch7/#ch10, carnot-cycle#step4.
- **Registrar: plain-text mention to convert (B5 `how-electricity-reaches-you`, registered in parallel).**
  - key `ch5.p4` (zh and en stub): 「电网怎样在傍晚那三个小时里接住这条陡坡，见《按下开关的那一刻，电是从哪儿来的》第 8 章“太阳落山的那三个小时”。」 → replace with `[[how-electricity-reaches-you#ch8|《按下开关的那一刻，电是从哪儿来的》第 8 章“太阳落山的那三个小时”]]` (the build lint already suggests it). When `content.en.md` is translated, the same key should read `[[how-electricity-reaches-you#ch8|chapter 8, "The three hours after sunset", of Where the Power Comes From the Instant You Flip the Switch]]` (B5's English hero and ch8 headings). Then add edge `capacity-factor-insolation>duck-curve-net-load:foundation` (both ids then exist).
- Not linked on purpose: C5 `how-a-reactor-stays-critical` (unregistered; the ch5 comparison "核电站一年九成的时间满功率运行" names no page).

## Aliases

- Owns the brief's list (太阳能电池, 光伏, 光伏效应, 肖克利–奎伊瑟极限, 钙钛矿电池, 叠层电池, 容量因子, 最大功率点 and the English set) plus extras checked by `.agent/graph-r3/c7-solar/alias-check.cjs` against atlas/data.js and every REGISTRY.json, and grepped in TASK-graph-r3 §4: no collisions.
- Generic circuit terms (串联电阻, 并联电阻, 伏安特性曲线, I–V curve) deliberately not taken: they belong to `ohms-law` / `series-parallel` territory; the page owns "太阳能电池 I–V 曲线 / solar cell I–V curve" instead.
- Kept out as the brief and the live table require: 光伏为什么便宜 / solar module prices / 学习曲线 / 度电成本 / LCOE (wrights-law, lcoe owners); 太阳光谱 / solar spectrum; 太阳常数 / solar constant; 开路电压 / open-circuit voltage (held by `battery-internal-resistance`); 鸭子曲线, 弃光, 储能, 负电价.

## Proposed edges

In REGISTRY.json `proposedEdges` (34). Frontier rule 2: `tandem-perovskite>pv-frontier:application`, `shockley-queisser-limit>pv-frontier:application`. All foundation edges run from school/university prerequisites into these university concepts, or from `capacity-factor-insolation` into `lcoe-capture-price`; none runs from this page into a school-stage node.

## Sources (checked / not checked)

Opened by the research agent on 2026-12-02 (primary unless noted):
- NLR (ex-NREL) Best Research-Cell Efficiency Chart page, "Last Updated Aug. 14, 2026", and its data table (xlsx, parsed): c-Si 28.1% LONGi HIBC Mar 2026 (ISFH), Trina HBC 28.1% Mar 2026; perovskite 28.0% Hainan University Feb 2026; perovskite/Si 35.2% LONGi Feb 2026 (JRC-ESTI); overall 47.6% Fraunhofer ISE 4J concentrator May 2022.
- IRENA, Renewable Power Generation Costs in 2024, summary Table S1: utility PV installed cost $5,283/kW (2010) → $691/kW (2024), −87%; capacity factor 15% → 17%. (Header of the 13% column not checked; not used.)
- Fraunhofer ISE Photovoltaics Report dated 2026-12-01: ~706 GW production in 2025, mono ~690 GW, n-type ~86%, TOPCon dominant; weighted-average c-Si module efficiency 23.3% (Q4 2025–Q3 2026).
- IEA-PVPS Snapshot pages: ~698 GW added in 2025; ~3 TW cumulative at end-2025 (Fraunhofer 2,974 GW).
- Secondary (pv magazine / PV Tech, opened): LONGi 35.5% tandem ESTI-certified, announced 2026-07-14, area undisclosed; Green et al. Version 68 values (LONGi tandem modules 31.4% at 0.17 m², 29.4% at 1.7 m²; best c-Si module 26.4%) via pv magazine 2026-06-08 — the journal (Progress in Photovoltaics vs the pv magazine's mention of Joule) is unresolved, so the page says only "第 68 版（2026 年年中）"; Oxford PV first commercial sale 2024-09-05 (24.5%, 72-cell, Brandenburg) and its 2026-06-18 statement (~25% products with 10-year life, 26% in 2026, 27% in 2027); Qcells 28.6% M10 tandem cell Dec 2024 (Fraunhofer CalLab), IEC/UL 61215 certification of the German pilot line by TÜV Rheinland 2026-07-16.
- Richter, Hermle, Glunz, IEEE J. Photovoltaics 3(4) 2013, 29.43% (abstract via OpenAlex); Niewelt et al., SOLMAT 235, 111467, 2022, 29.4% (via Semantic Scholar).

Only snippets / from memory, marked accordingly or hedged in the prose:
- Rühle 2016 (Solar Energy 130): title and journal confirmed; the AM1.5G maximum is quoted in secondary sources as 33.7% at 1.34 eV and as 33.16% (with a back mirror) — the page says "约 33%，在 1.34 eV 附近". Not opened.
- Qcells mass-production target H1 2027: snippet only; the page says so.
- Kojima et al. 2009 (3.8%), Shockley–Queisser 1961 (J. Appl. Phys. 32, 510), Würfel textbook, Duffie & Beckman, Meinel, Kasten–Young: standard references from memory.
- Everyday figures: Si gap 1.12 eV, GaAs 1.42, CdTe ~1.5, perovskite 1.55 / 1.68 eV wide-gap, Ge 0.67; ~130 µm wafers; 182 mm cells >10 A; temperature coefficient −0.35%/°C; NOCT 45 °C; −2 mV/K Voc; "IEC 61215 is a baseline, not a 25-year proof".

Not found / honest gaps:
- No multi-year outdoor degradation data for perovskite or tandem modules found; Chinese makers' IEC 61215 perovskite certifications not verified; ITRPV not reached (certificate error); module spot prices and 2025–2026 oversupply / anti-involution news not verified — the frontier chapter therefore does not discuss industry prices or overcapacity beyond production volumes. The chapter title says "产业" for the Fraunhofer production facts only.

## Status 2026-12-02 (writer)

- Built: models.js (7 models), content.zh.md complete (7 chapters + closing), 7 labs, 6 inline-SVG diagrams (dg-photon, dg-junction, dg-module, dg-loss, dg-tilt, dg-tandem), app.js, page.css, page.json (no status, en stub), REGISTRY.json (7 concepts), bindings.cjs (60 numbers), refs via build, tests/models.cjs, tests/browser.cjs (port 19017), tools/en-stub.cjs.
- Checks: `node scripts/build-pages.cjs tech/energy/how-a-solar-cell-works --check` → "OK … outputs match the sources" (one expected lint warning: the B5 plain-text mention); `tests/models.cjs` → 101/101; `tests/browser.cjs` (zh 1280/390/320) → 19/19; `node tests/google-analytics.cjs` passes.
- Self-review fixes after the first pass: ch4 "no bypass" sentence only when the shaded cell actually heats (> 1 W) and heat is stated "at the true maximum"; satellite/concentrator efficiency reworded to the dated 47.6% concentrator record; Queisser not "Bell Labs"; module strings (not modules) reach >1,000 V; NLR chart vs data-table dates separated; Simpson interval count forced even in ch5.
- Remaining: English translation (Haiku), independent review, registration (convert the B5 mention above). Screenshots of the light check are in /tmp/agent-tasks/c7-solar-shots/ (outside the repo; delete when done).

## Status 2026-12-02 (reviewer)

- Verified-By: Claude Code (claude-opus-5-5), independent reviewer. Scope: all seven models re-derived, frontier sources spot-checked, English against Chinese, English browser smoke.
- Models: re-derived independently in `.agent/graph-r3/c7-review/rederive.py` (pure Python; polylog series for the blackbody, Newton solve for the implicit diode, voltage-domain module solve, 1-minute rectangle-rule yield every day). All bindings reproduced: split 23/33/44, peak 1.40 eV; 24.4%, Voc 0.718, FF 83%, 25.0 / 21.8 / 21.5%; SQ 1.27 eV 30.2%, Si 29.7%, 1,000 suns 36.5%; module 357, 234 global vs P&O 205 at 50% shade, 106 at 75%, hot cell 50 W, no bypass 182 W with 166 W; PR 84%, 1,305 kWh/kW (own 1,304), CF 14.9%, flat 1,141, wall 808, 25° N 1,810, 52° N 881 (own 877 with a guessed tilt); tandem 21.6/17.5 mA/cm², 36.3% 2T / 40.4% 4T, best 1.77 eV 40.9%, 1.5 eV 24.3%; degradation +2%, 2.2%/yr, 17%, 71%, T80 56/11 y. No model errors.
- Sources confirmed (opened by a fact-check sub-agent or me): IRENA 2024 $5,283→$691/kW, −87% (pv magazine, TaiyangNews; capacity factor is 17.4%, rounds to 17%); LONGi 35.5% ESTI 2026-07-14, area undisclosed (pv magazine); LONGi HIBC 28.13% ISFH and 35.2% tandem in v68 (search results); v68 module values 31.4% / 29.4% / 26.4% (pv magazine 2026-06-08; journal is Joule, so the page's no-venue wording is right); Qcells 28.6% M10 and IEC/UL 61215 by TÜV Rheinland 2026-07-16, no mass-production date (pv magazine); Oxford PV factory in Brandenburg and customer an unnamed US company (PV Tech); NREL renamed NLR. Perovskite field data: only ≥1-year KAUST outdoor tandem test (>80% retained) found, so the c3 wording "no multi-year data" stands.
- Not verified: the NLR chart image values themselves; the Fraunhofer report figures in e4 (PDF not text-extractable here). ITRPV gives 706 GW as 2025 *shipments* and n-type *wafers* ~82%, so the registrar or a later pass should confirm that Fraunhofer's own slides say "production 706 GW, n-type 86%, 23.3%" before going live, or re-attribute to ITRPV.
- English fixes: ch4 readout "Current maximum" → "Maximum now" (ambiguous with electric current); ch4.p4 NOCT sentence (meaning was garbled); ch5 title / toc / model title ("How much a year's electricity" ungrammatical); ch5.p1 "sun directly overhead" → "shines straight onto it" (zh 正对着它); ch5.p4 "barely a tenth" → "a little over a tenth" (zh 一成多); ch7.say.win "{r} as much" → "{r} more" (r is the gain). No Chinese changes needed.
- tests/browser.cjs: added en@1280 and en@390 passes with a "no Chinese visible" check (the 中 language button is excepted). Checks: build --check OK (only the expected B5 lint), models.cjs 102/102, browser.cjs 33/33 on port 19013 (self-terminating server), google-analytics.cjs passes, page.json valid without status.

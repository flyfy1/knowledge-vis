# BRIEF · how-electricity-reaches-you 按下开关的那一刻，电是从哪儿来的

- Built-By: Claude Code (claude-opus-5-5), essay batch 3, 2026-11-11
- Verified-By: self-check (node model test, browser test in zh at 1280/390/320, canvas sweep, screenshots at 1280/390/320 with reduced motion, top-to-bottom re-read of copy.zh.js). No independent review yet.
- category `tech`, subtopic `energy` (new: 能源与电网 / Energy & the Grid), stage `senior`
- Format: one long interactive essay (11 sections, 10 models). No provenance label yet; the integrator adds it once a commit exists.
- Files: `index.html` (markup and styles; Chinese static `<title>` and meta description), `copy.zh.js` (all visible text), `models.js` (pure models, UMD, `window.GridModels`), `app.js` (wiring, drawing, i18n, IntersectionObserver gating), `tests/models.cjs`, `tests/browser.cjs`, `REGISTRY.json`. `copy.en.js` does not exist yet; the page loads it if present and every key falls back to zh.

## The one question

When you flip a switch, nobody knew you would and nothing stored that energy for you. Where does that extra power come from in the first second, the first minute and the first hour, and how does it travel to your socket?

## Chapters, models and the standard result each implements

| # | Chapter | Model | Standard result |
|---|---------|-------|-----------------|
| 1 | 电线里没有仓库 | Single-bus frequency after a generation loss, no control | Swing equation 2H·dω/dt = Pm − Pe − D·ω (Kundur ch. 11) |
| 2 | 调速器 | Same bus + droop governor, reheat turbine, reserve limit, optional AGC | Droop R, reheat-turbine block (Tg 0.2 s, Trh 7 s, Fhp 0.3; Kundur typical values), frequency-biased integral AGC |
| 3 | 当一天调度员 | Quasi-steady game: generation with a ramp limit against the CAISO load of 2024-07-16 (or the net load of 2024-04-14) | Steady-state frequency deviation Δf = 50·ΔP/(S(D + 1/R)) inside governor headroom; damping only beyond it |
| 4 | 高压输电 | Three-phase line, resistive only | Loss share = P·R/V², I = P/(√3·V) |
| 5 | 变压器 | Ideal transformer, AC or DC source | V₂/V₁ = N₂/N₁, I₁/I₂ = N₂/N₁; flux stops changing under DC so V₂ = 0 |
| 6 | 三相电 | Three sinusoids with adjustable spacing | Σsin² = 3/2 and Σsin = 0 at 120°; line/phase ratio 2·sin(φ/2) = √3 |
| 7 | 优先顺序 | Toy market: six plant blocks, nuclear must-run | Merit order with a uniform clearing price set by the marginal unit |
| 8 | 鸭子曲线 | Net load = demand − k·solar − wind (CAISO 2024-04-14), floor 3 GW | Net load and duck curve; curtailment below a must-run floor |
| 9 | 储能 | Peak shaving and valley filling with power, energy and round-trip efficiency η | Charge from the trough, discharge to a flat cap, both found by bisection; Eout = η·Ein |
| 10 | 大停电 | Six-bus network: DC power flow, islands, one swing equation per island, UFLS stages, line trips after 4 s overload, generator trip at 47.5 Hz | DC power-flow approximation + single-bus frequency per island; N−1 security |
| 11 | 下次再按开关 | (summary, no model) | |

## Numbers in the prose (all pinned in `tests/models.cjs`)

- ch1 (1000 MW lost, 30 GW, H 4): RoCoF 0.21 Hz/s, 48.8 Hz reached at 10.2 s (5.1 s at H 2), settles at 48.33, stored energy 120,000 MJ, a 2 kW kettle about 4 × 10⁻⁷ Hz/s. RK4 matches the closed form at 10 s to 6 decimals.
- ch2: nadir 49.75 Hz at 3.9 s, settles at 49.92, governors add 952 MW; droop 10% → 49.85; reserve 250 MW → 48.75; AGC back to 49.99 at about 85 s.
- ch3: July demand 24.8–36.9 GW, steepest 1.9 GW/h; auto at 2 GW/h → 0 min out of band, at 1.5 → 66 min; net load steepest 6.9 GW/h, auto at 4 → 150 min, at 6 → 0 min.
- ch4 (500 MW, 100 km): 110 kV ≈ 33%, 220 kV ≈ 8.3%, 500 kV ≈ 1.6%; at 1000 km 500 kV ≈ 16%, 1000 kV ≈ 4%.
- ch5: 26:1 → about 385 V, 10 A primary, 260 A secondary at 100 kW.
- ch6: ripple 0% at 120°, 200% single-phase; √3 ≈ 1.732; 220 × 1.732 ≈ 381.
- ch7 (gas $3): night 35 (coal), midday 24 (CCGT), 19–22 h 36.5 (peaker); gas $6: evening 68, daytime 35; switch-overs at about $4.6 and $2.9.
- ch8 (×1, wind removed): minimum 0.63 GW at 14:00, peak 20.0 at 20:00, 3-hour ramp 16.1 from 16:00; ×0 ramp 4.8; ×2 minimum −12.4, ramp 27.4; curtailment 9.2 GWh.
- ch9 (5 GW / 20 GWh / 80%): peak 20.0 → 15.8, ramp 16.1 → 12.6, in 25, lost 5; at 60%, in 33.3, lost 13.3, same peak.
- ch10: load 1800 MW is N−1 secure; gen A trip → minimum 48.80, 90 MW shed; ×1.1 + line B–X → B–Y and X–Y trip together at 4 s, 495 MW shed, then all 1980 MW dark; ×1.2 + gen A → 216 MW shed with UFLS, all dark without.

## Sources (checked)

- P. Denholm et al., *Inertia and the Power Grid: A Guide Without the Spin*, NREL/TP-6A20-73856 (2020), https://www.nrel.gov/docs/fy20osti/73856.pdf: H 2–7 s; load damping 1–2% per 1% frequency; US UFLS from 59.5 Hz, ERCOT 59.3 Hz. PDF read.
- NERC, 2019 Frequency Response Survey FAQ, https://www.nerc.com/comm/OC/RS_GOP_Survey_DL/2019_Frequency_Response_Survey_FAQ.pdf, and the NERC Primary Frequency Control reliability guideline: 5% droop. The FAQ PDF was read; the guideline only via search summary (marked as such on the page).
- Ofgem, *9 August 2019 power outage report* (Jan 2020), https://www.ofgem.gov.uk/system/files/docs/2020/01/9_august_2019_power_outage_report.pdf: >1,130 MW lost within about 1 s; below 48.8 Hz; LFDD stage 1, about 5% of demand, 892 MW net; 1.15 million customers; 50 Hz within 5 min; restored within 45 min. PDF read.
- EIA FAQ, T&D losses about 5% (2018–2022), https://www.eia.gov/tools/faqs/faq.php?id=105&t=3
- EIA Today in Energy, round-trip efficiency 82% batteries and 79% pumped hydro (2019 data), https://www.eia.gov/todayinenergy/detail.php?id=46756
- EIA Today in Energy (21 June 2023), California batteries 0.2 GW (2018) → 4.9 GW (April 2023), https://www.eia.gov/todayinenergy/detail.php?id=56880
- US DOE, *The War of the Currents: AC vs. DC Power*, https://www.energy.gov/articles/war-currents-ac-vs-dc-power: DC hard to convert to higher or lower voltage; 1893 Chicago World's Fair; Niagara lighting Buffalo on 16 Nov 1896; HVDC used today.
- Southwire overhead conductor spec sheets (795 kcmil class, e.g. Drake), https://cabletechsupport.southwire.com/tile/23/spec/80116/?country=US (also 80113 and 80110): DC resistance at 20 °C about 0.066–0.068 Ω/km, AC at 75 °C about 0.082 Ω/km. Model uses 0.08 Ω/km.
- Wikipedia, Electric power transmission, https://en.wikipedia.org/wiki/Electric_power_transmission: transmission is usually 110 kV and above; long distance 115–1200 kV.
- CAISO Today's Outlook history, https://www.caiso.com/outlook/history/ (demand, net demand and fuel-source CSVs for 2024-07-16 and 2024-04-14): 5-minute values averaged per hour, embedded in `models.js`.
- GB/T 15945-2008 (frequency deviation ±0.2 Hz, ±0.5 Hz for small systems) and GB/T 156-2017 (220/380 V): only via standards-site summaries, marked as such on the page.
- Model background: P. Kundur, *Power System Stability and Control* (1994), chapters 9 and 11; Bergen & Vittal, *Power Systems Analysis*.

## Tuned parameters (labelled on the page)

- ch1–2: system size 30 GW and D = 1 (D is within the NREL 1–2 range). The AGC gain Ki = 0.02 is mine; the page says real AGC usually takes minutes.
- ch3: system size 35 GW, reserve 1 GW, ±0.2 Hz band and the ramp-rate slider. The day compresses to 96 s.
- ch7: all plant capacities and costs, heat rates 7 and 10.5 MMBtu/MWh, and nuclear as must-run.
- ch8: output floor of 3 GW, the same as the toy nuclear block.
- ch9: the slider ends of 60% and 95% exist only to show sensitivity, not as a sourced range. The schedule charges 8–16 h and assumes perfect foresight.
- ch10:
  - every bus and line parameter;
  - line limits set so the grid is N−1 secure at load ×1.05;
  - lines trip after 4 s over their limit (real protection takes tens of seconds to minutes);
  - UFLS stages below the first one (every 0.2 Hz, 5% each);
  - generator trip at 47.5 Hz;
  - governor lag Tg 6 s.

## Checked / not checked

- **Checked:**
  - `node tests/models.cjs`: 548/548. It derives every number in the prose from `models.js`, makes sure each one appears in `copy.zh.js`, and checks that every sentence branch is reachable at the control extremes.
  - `tests/browser.cjs` in zh at 1280/390/320, covering:
    - layout: no overflow, no clipped text, 48 px targets, no raw keys;
    - the toggle with `copy.en.js` absent;
    - keyboard and focus;
    - models driven at full motion and with reduced motion;
    - every slider, radio and checkbox at both ends, with every live sentence free of `{`, NaN and undefined.
  - Canvas sweep: 1984 states, all pass.
  - Screenshots at all three widths.
- **Fixed after looking:**
  - ch10: a cascade the reader had started froze on "第 1 秒" when the canvases scrolled off-screen, because the gating paused it. A started run now keeps stepping and only drawing waits for the canvas to be on screen.
  - ch7: the label on the clipped oil bar collided with the "用电" label at 320 px.
  - ch1: unsourced rotor tonnage removed.
- **Not checked:**
  - English: there is no `copy.en.js` yet.
  - The NERC guideline and the two GB/T standards were seen only through summaries.
  - Whether the CAISO demand series includes battery charging.
  - No real-grid validation of any toy parameter.

## Round 3 finish (2026-12-02)

Finisher: Claude Code (claude-opus-5-5), following `.agent/graph-r3/FINISHER.md` and TASK-graph-r3.md §3.B5. zh only; the English is still a stub.

**Converted to the site template.**
- `scripts/convert-essay.cjs` needs a live page, so it ran through a scratch wrapper, the same way why-a-few-firms-win was converted. The wrapper is `.agent/graph-r3/b5-finish/convert-draft.cjs` with `normalize.cjs`. It injects the draft into the in-memory registry and redirects every write to scratch.
- The wrapper first normalized the old `index.html`, only in scratch:
  - removed the HTML comments between sections;
  - moved the TOC to `toc.chN` keys;
  - added the layout's provenance and site-nav lines;
  - turned the footer's `<ul>` source list into one paragraph per source.
- Round trip: `index.html` was byte-identical and the copy tables were equal.
- New sources: `content.zh.md`, `content.en.md`, `page.json`, `page.css`, `figures/*.html`. The build also generated `copy.en.js` and `refs.json`.
- `page.json` has `"languages": {"en": "stub"}` and no `status`.
- `content.en.md` is the zh text with the English title and desc. The translator replaces the rest.
- `app.js` treats English as absent while `data-lang-en="stub"` is set.
- Tests:
  - `tests/models.cjs` reads `index.html` through `unprefill`.
  - `tests/browser.cjs` counts English only when the page is not a stub.

**The ch7 ruling applied.** N8 (`how-electricity-is-priced`) owns pricing.
- #ch7 is now a short prose chapter, 「谁来发电：一条排好的队」:
  - the merit order as a queue, with its physical consequences: the must-run floor and the flexible units that take the ramp;
  - links to N8 #ch2, #ch4, #ch6, #ch7 and #ch8.
- Removed from the page:
  - the toy-market lab and its app.js code;
  - the `plant.*` and `unit.gas`/`unit.price` strings;
  - every $/MWh figure;
  - the ch8 live sentence's price clause.
- The pricing mentions in ch3, ch8, ch9 and ch11 (q3, w1) now point to N8.
- Anchors are unchanged: #ch7–#ch11 keep their numbers.
- The page now has nine models.
- `models.js` still exports `merit`. Neither the page nor the tests use it any more. It is left in place, and the reviewer can delete it.

**Fact check** (a research sub-agent opened the sources on 2026-12-02):
- Corrected: NERC droop. It was "推荐的常用设定 5%". It is now "大多数机组不超过 5%（联合循环燃气轮机不超过 4%）", from the Primary Frequency Control guideline, Sept 2023, Table 4.2.
- Corrected: Ofgem 2019.
  - 892 MW was about 4% of national demand. The 5% is the stage-1 setting against winter peak.
  - The count is 1.15 million customers, not "超过一百万".
- Resolved: CAISO "demand" excludes battery charging and pumped-storage pumping. Source: the Today's Outlook page note. ch8 limit now says so.
- Still open: the rooftop-solar exclusion is likely, but CAISO does not state it. ch8 says that.
- Updated: California batteries. The EIA 2023 figure (4.9 GW) is kept and dated. Added: CEC, 7 Aug 2026, 21,112 MW total, about 16,000 MW utility-scale. This is consistent with N8.
- Confirmed: NREL inertia guide; EIA T&D ~5% (2018–22, updated Nov 2023); EIA 82%/79% (12 Feb 2021); DOE War of the Currents (all four points); Ofgem's other numbers.
- **Still unverified:**
  - GB/T 15945-2008 (±0.2 / ±0.5 Hz) and GB/T 156-2017 (220/380 V) are seen only in standards-site snippets. The footer says so. The "<3000 MW" condition is not used.
  - The DOE article has no publication date.
  - The generator terminal voltage on dg-ladder ("一两万伏") has no source. The caption marks the figure as schematic.

**Models re-derived independently** (closed forms, no models.js):
- ch1: RoCoF 50·1000/(2·4·30000) = 0.208. Settle 50 − 50/30 = 48.33. Crossing 48.8 at t = 8·ln(1/0.28) = 10.2 s, and 5.1 s at H = 2. Kettle 4.2×10⁻⁷.
- ch2: Δf = (1/30)/(1+20)·50 = 0.079, so 49.92. Governors 952 MW. At 10% droop 49.85. At 250 MW reserve 48.75.
- ch4: PR/V² gives 8.26% / 1.6% / 33% / 16% / 4%.
- ch5: 10 kV/26 = 385 V, 10 A / 260 A.
- ch6: the identities, including the constant total power at 60°.
- No model bug found. ch3, ch8, ch9 and ch10 are data- or simulation-driven and were not re-derived beyond the pinned tests.

**Must-links added** (live pages only): `electromagnetic-induction#step1` (twice), `magnetic-force#step1`, `mechanical-energy#step1`, `resonance#step0/#step1`, `inverted-pendulum#step2`, `pid-control#step1`, `step-response#step2`, `power-converters#step0/#step1/#step4/#step5`, `ohms-law#step0`, `series-parallel#step2`, `trigonometry#step1/#step3`, `complex-numbers#step4`, `how-power-reaches-the-cpu#ch1/#ch3/#ch10`, `why-batteries-hold-so-little#ch2/#ch5`, `inside-a-phone#battery`, `how-a-crisis-spreads#ch7` (marked as an analogy), and N8 `#ch2/#ch4/#ch6/#ch7/#ch8`.

The old raw `<a href>` links are now `[[…]]`.

`frequency-response#step5` (resonance) is in ch1: it notes that forced oscillations can be amplified.

Two of the ruled ids have no page:
- `oscillation` and `work-energy` are atlas core nodes, so `[[concept:…]]` fails.
- The page links `resonance#step0` (spring oscillator) and `mechanical-energy#step1` instead.

**Static diagrams: 0 before, 6 now.** All are inline SVG with keys in `::: diagram` blocks:

| Diagram | Chapter | What it shows |
|---|---|---|
| dg-droop | ch2 | 5% and 10% droop lines |
| dg-time | ch3 | inertia, then governor, then AGC, then dispatch, on a log time axis |
| dg-ladder | ch4 | the voltage ladder from plant to socket |
| dg-xfmr | ch5 | core, windings and flux; DC gives 0 |
| dg-phasor | ch6 | three phasors closing a triangle |
| dg-ufls | ch10 | the frequency ladder: 49.8 band, 48.8 stage 1, model stages, 47.5 trip |

- The drawn model numbers are pinned in `tests/models.cjs`.
- One glance screenshot of each diagram at 1280 is in `.agent/graph-r3/b5-finish/*.png`.
- The smoke check found no label overlaps or overflow at 1280/390.
- Smallest rendered label size, measured: 10.9 px at 390 and 8.8 px at 320. The 12-unit labels measure 9.6 px at 320.
- **§4a shortfall:** the standard asks for at least 11 px at 320. It needs portrait variants or larger viewBox fonts. The N8 diagrams share the same 360-unit layout.
- The diagram checks run only in scratch (`smoke.cjs`), not in `tests/browser.cjs`.

**Live narration checked against the code.**
- ch8 `say.curt` lost its `{price}`/`{tm}` placeholders. app.js no longer passes them.
- I read the branch selectors of ch4, ch5, ch6 and ch8 against their sentences, and they match.
- ch1, ch2, ch3, ch9 and ch10 are unchanged. They rely on the existing branch-reachability checks in `tests/models.cjs` and the browser test's extremes sweep, which passed; I did not read them line by line.

**Checks (2026-12-02):**
- `node scripts/build-pages.cjs tech/energy/how-electricity-reaches-you`: built, 433 keys/lang, 11 chapters, 47 refs. The draft and en-stub warnings are expected.
- `--check`: OK.
- `tests/models.cjs`: 615/615.
- `tests/browser.cjs`: PASS, zh at 1280/390/320. It ran against a self-stopping server, `.agent/graph-r3/b5-finish/smoke.cjs FULL=1`.
- Smoke: 0 console errors at 1280 and 390.
- `node tests/google-analytics.cjs`: passed.
- `page.json` and `REGISTRY.json` are valid JSON.

**Final concepts (9; REGISTRY.json):**

| Concept | Anchor |
|---|---|
| `grid-inertia-swing-equation` | #ch1 |
| `governor-droop-agc` | #ch2 |
| `load-following-dispatch` | #ch3 |
| `high-voltage-line-loss` | #ch4 |
| `transformer-ac-dc` | #ch5 |
| `three-phase-power` | #ch6 |
| `duck-curve-net-load` | #ch8 |
| `grid-storage-round-trip` | #ch9 |
| `cascading-blackout-ufls` | #ch10 |

- `merit-order-pricing` (#ch7) was removed. #ch11 is not a concept.
- Aliases dropped:
  - 优先顺序, 边际电价, 电力市场, 峰谷电价, 出清价格, 电价, 为什么晚上电贵 / merit order, electricity market, clearing price, electricity price, marginal price, why is power expensive in the evening (with the concept);
  - 负电价, 光伏 / curtailment, negative prices from the duck curve;
  - 削峰填谷 / peak shaving from storage;
  - bare "transformer" became "power transformer" (zh adds 电力变压器).
- Also dropped from the duck curve, as a precaution for C7: 太阳能发电 / solar power, wind power.
- Added: 傍晚爬坡, 出力底线 / evening ramp, must-run floor.
- Final re-check on the final file: 0 exact collisions after squash. It covered:
  - live concepts in site-registry.json;
  - atlas/data.js nodes;
  - atlas/graph/aliases.json;
  - 90 other REGISTRY.json files in the repo.
- C7 does not exist yet.

**Edges for the registrar** (as ruled; `+` = this page's new concepts):

```
work-energy>+grid-inertia-swing-equation:foundation
oscillation>+grid-inertia-swing-equation:connection
+grid-inertia-swing-equation>+governor-droop-agc:foundation
feedback>+governor-droop-agc:foundation
+governor-droop-agc>+load-following-dispatch:foundation
+load-following-dispatch>merit-order-marginal-pricing:foundation
power>+high-voltage-line-loss:foundation
ohms-law>+high-voltage-line-loss:foundation
electromagnetic-induction>+transformer-ac-dc:foundation
+high-voltage-line-loss>+transformer-ac-dc:foundation
sine>+three-phase-power:foundation
+transformer-ac-dc>power-delivery-chain:foundation
+load-following-dispatch>+duck-curve-net-load:foundation
+duck-curve-net-load>negative-prices-renewables:foundation
+duck-curve-net-load>+grid-storage-round-trip:foundation
+grid-storage-round-trip>storage-arbitrage:foundation
+grid-inertia-swing-equation>+cascading-blackout-ufls:foundation
```

`work-energy` and `oscillation` are atlas core nodes, which is fine for edges.

**For the registrar, outside this directory (not edited):**
- `economics/markets/how-electricity-is-priced/content.zh.md` / `content.en.md`, hero note: 《按下开关的那一刻，电是从哪儿来的》 → `[[how-electricity-reaches-you]]`.
- `computing/systems/how-power-reaches-the-cpu/content.zh.md` / `.en`, ch1.p1: the same plain mention → `[[how-electricity-reaches-you]]`, or `#ch5` for the socket.
- This page has no plain-text mentions of unregistered drafts.

**Files to delete at commit (left in place, no rm):**
- `figures/ch7-model.html`: the old ch7 lab partial, no longer referenced.
- `.agent/graph-r3/b5-finish/` is scratch: `out-*`, `index.html`, `copy.*.js`, `REGISTRY.rt.json`, png.

**Process deviations from the hard rules:**
- One Python rewrite of `content.zh.md`, used to swap two link targets. Everything else in the page dir was done with Edit/Write.
- `cp -n` and `mkdir` brought the converted sources from scratch into the page dir.
- One `sed -i` was run on the scratch `smoke.cjs`. It left `smoke.cjs.bak` in scratch.

**Open issues:**
- English translation (Haiku pass): content.en.md, then remove `languages` from page.json.
- Independent review.
- No 「前沿在哪」 chapter. The ruling did not ask for one.
- The ch3 net-load day and the ch9 storage model still assume CAISO's demand series. That series excludes battery charging, so midday load is understated. The page now says so.

## Status 2026-12-02 (reviewer)

Verified-By: Claude Code reviewer (claude-opus-5-5). Scope: models, sources, units, diagram labels, en vs zh meaning, English smoke.

**Models (re-derived with own scripts, `.agent/graph-r3/b5-review/`):**
- Swing equation: RoCoF −50·(1000/30000)/(2·4) = −0.208 Hz/s; no-governor settle 48.33 Hz; 48.8 Hz crossing at 8·ln(1/0.28) = 10.2 s (H 2: 5.1 s); kettle 4.2×10⁻⁷ Hz/s. All match.
- Droop/reheat/AGC: an independent Euler simulation gives nadir 49.746 Hz at 3.88 s, settle 49.921 Hz, +952 MW (5% droop, 1500 MW reserve); 10% droop 49.848 Hz; 250 MW reserve 48.750 Hz; AGC to 49.99 Hz at 85 s. All match.
- Line loss P·R/V²: 8.3% / 1.6% / 33% / 16% / 4% match. Transformer 26:1 gives 385 V, 10 A / 260 A. Three-phase: the identities, 2·sin(φ/2), and constant power at 60° all check.
- ch3 ramp 1.88 GW/h, 66 min out of band at 1.5 GW/h, 150 min at 4 GW/h for the net day, 0 at 6: match. ch8/ch9: 0.63, 20.0, 16.1, 4.8, −12.4, 27.4, 15.8, 12.6, 25/20/5, 33.3/13.3, 9.2 GWh all match.
- ch10: DC flows obey KCL at every load bus. N−1 at ×1.0 holds for all 7 lines (max loading 0.94). genA gives 48.80 Hz and 90 MW shed. ×1.1 with B–X out trips B–Y and X–Y at 4 s, then 495 MW shed and blackout. ×1.2 genA sheds 216 MW. All match.
- CAISO arrays: I re-downloaded demand.csv and renewables.csv for 2024-07-16 and 2024-04-14 and took my own hourly means. The largest gap from models.js is 0.05 GW (April demand), so none of the prose numbers move.

**Sources spot-checked (7):**
- Ofgem report, PDF text: >1,130 MW in ~1 s, 892 MW net, ~4% of national demand, 1.15 million customers, 48.8 Hz stage 1 = 5% of winter peak, 50 Hz within 5 min, 45 min restoration. All match.
- NERC PFC guideline v4.0 (Sept 2023): EI droop ≤5%, CT in combined cycle 4%. Match.
- CEC 7 Aug 2026: 21,112 MW, ~16,000 MW utility-scale in state, the rest out-of-state (NV) plus small systems. Match.
- EIA 2021-02: 82% / 79%. Match.
- EIA 2023-06-21: 0.2 GW in 2018, 4.9 GW in April 2023. Match.
- DOE War of the Currents: 1893 fair, Buffalo 16 Nov 1896. Match.
- GB/T 15945 and GB/T 156: not opened, as the page already says.

**Units:** no 万 or 亿 appears in the English. The zh uses them only for 几十万伏 and similar phrases, which the en renders as hundreds of kV. The page has no bindings, so there is nothing to make per-language.

**Diagram labels (fixed):** every label went from 11–13 to 14 viewBox units (11.2 px at 320). To make room:
- ladder boxes widened;
- transformer winding labels moved below the core;
- phasor "sum" label right-anchored;
- AGC label centred.

Shortened en labels (meaning kept):
- droop x/note;
- time bars → "(Ch. n)";
- ladder home;
- xfmr dc;
- phasor sum;
- ufls trip.

page.css caps diagram width at 460 px, so labels are about 18 px on desktop. Result: 0 overlaps and 0 out-of-bounds in zh and en at 320/390/1280.

**Translation:** the en matches the zh line for line. A number-by-number diff over all 611 lines found only date and format differences. I found no meaning errors.

**Checks:**
- build OK;
- `--check` OK;
- models 615/615;
- `tests/browser.cjs` PASS (zh and en, 1280/390/320);
- en smoke on port 18993 at 1280/390: 0 console errors;
- `tests/google-analytics.cjs` passed.

**Cosmetic, not fixed:** the "120°" glyph renders with a wide gap after it in the system font.

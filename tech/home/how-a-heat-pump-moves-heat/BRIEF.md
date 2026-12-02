# BRIEF · 冰箱和空调是怎么把热「搬」走的 / How a Heat Pump Moves Heat

- Path: `tech/home/how-a-heat-pump-moves-heat/` (template essay, draft; page.json has no `status`). Creates the new subtopic `tech/home` (not yet in pages.config.js; the registrar adds it, see TASK-graph-r3 §5.3). Stage: senior.
- Built-By: Claude Code (claude-opus-5-5); round-3 writer, brief `specs/essay-briefs/TASK-graph-r3.md` §4 C17. Frontier facts gathered with a Sonnet research sub-agent plus the writer's own searches.
- English: `content.en.md` is a structural stub written by `tools/en-stub.cjs` (`"languages": {"en": "stub"}`). Haiku translates later; then delete the tool and the `languages` field. Money bindings (`ch5.gasCost`, `ch5.hpCost`, `ch5.elecBE`) are per-language `{zh, en}` via `scripts/lib/num-format.cjs`; en should write "RMB {=x}" / "RMB {=x} per kWh".

## Status 2026-12-02 (writer)

### The one question

一度电怎么能搬三四度电的热，这不违反能量守恒吗？ Answered in ch3 (energy ledger: 1 kWh electricity + 3 kWh from outdoor air = 4 kWh; entropy ledger gives COP ≤ Tₕ/(Tₕ − T꜀)), set up by ch1–2.

### Chapters, models, limits

| # | Concept id | Model (models.js) | Bound numbers | Stated limit |
|---|---|---|---|---|
| 1 | `latent-heat-refrigerant` | Clausius–Clapeyron with constant B pinned at NIST 0 °C / 40 °C propane points; Watson latent heat; water at 100 °C | water latent/sensible 540; propane boils −43 °C at 1 atm, 0 °C at 4.7 bar, 40 °C at 13.7 bar; 375 kJ/kg ≙ 90 K of water; water boils 81 °C at 0.5 bar | constant B; <2% vs NIST −30…60 °C |
| 2 | `vapour-compression-cycle` | 4-point cycle, isentropic compression via s = s_sat + cp ln(T/T_sat), ÷ η_is; throttling at constant h | 0/40 °C: 4.7/13.7 bar, ratio 2.9, qe 267.7, w 67.8, qc 335.5 kJ/kg, COP 4.9 (cooling 3.9), x4 29%, isentropic 47 kJ/kg → COP 6.6, T2 44 → 54 °C; −10/50: ratio 4.9, COP 3.2 | no superheat/subcool, no pressure drop, no fans/pumps |
| 3 | `cop-carnot-limit` | Carnot heating COP; cycle with 6 K / 5 K approaches; Ruhnau et al. 2019 ASHP fit COP = 6.08 − 0.09ΔT + 0.0005ΔT² | 7/35: Carnot 11.0, cycle 5.1, fit 4.0; 7/55: 2.9; −7/55: 2.4; 55→35 °C saves 26% of electricity | fit is on-off units, lab conditions; dashed beyond ΔT 60 |
| 4 | `heat-pump-cold-climate` | linear demand (8 kW at −15 °C from 16 °C base); linear capacity, std −2.5%/K stop −20 °C, cc −0.6%/K stop −30 °C; resistance backup; COP from ch3 fit at 45 °C flow | balance −5 / −12 °C; at −15: 3.6 kW / eff COP 1.4 vs 6.9 kW / 2.1; at −20: 1.2 vs 1.7 | unit shapes illustrative; no defrost in the model |
| 5 | `building-heat-loss` | two-storey box, U·A + 0.34·n·V; annual = UA·HDD·24; gas vs HP bill | 100 m² code house: UA 177 W/K, 5.7 kW at −12 °C, 11,440 kWh/yr (114/m²); old 27,110 (271), passive 3,730 (37); air 26%, windows 20% of UA; 1,271 m³ gas = 3,305 元 vs 3,814 kWh = 1,907 元; break-even ratio 3.3, current 1.9, break-even elec price 0.87 元 | no solar/internal gains beyond HDD base 18; HDD approximate; SCOP a slider |
| 6 | `refrigerant-gwp` | charge × GWP × (leak·years + EOL) vs avoided CO2 vs gas boiler | R-410A: 1.8 kg lost, 3,758 kg CO2e, 251/yr vs 394 avoided → 64%; R-32 21%; R-290 0.4 kg/yr; grid break-even 0.67 kg/kWh; at 0.3 → 1,424 avoided | leak rates illustrative; average grid factor; no upstream methane |
| 7 | `heat-pump-frontier` | one-node house, τ = C/UA, C from EN ISO 13790 mass classes (110/165/260 kJ/m²K) | code/medium τ 26 h, coasts 2.5 h (22→20 °C at 0 °C), banks 9.2 kWh heat = 3.1 kWh elec; heavy 3.9 h; old 1.0 h; passive heavy 12 h; Ofgem ratio 3.3 → UK break-even SCOP 3.0 | single node |
| 8 | (closing, not a concept: rule 1) | three questions | — | — |

`tests/models.cjs` (129 checks): psat, h_l, h_fg against 10 NIST rows; first-law balance and isentropic consistency of the cycle; Carnot bound by brute-force entropy ledger; balance points; house UA recomputed by hand; break-even prices; GWP values; coasting times by Euler integration; every binding; literal model inputs quoted in prose; copy parity; app.js key and id wiring.

### Links

- Linked (refs.json, 22): frozen-bubble#step0, why-atoms-stick-together#ch7, particles-states#step1, pressure#step0, kinetic-theory#step0, thermodynamics#step1, power-converters#step0, which-way-reactions-go#ch1/#ch2 (B2, for the second law: applied, not re-derived), carnot-cycle#step4/#step5, how-power-reaches-the-cpu#ch7/#ch9/#ch10, inside-a-phone#handover, inverted-pendulum#step2, pid-control#step1, why-the-planet-warms#ch2/#ch4, how-electricity-is-priced#ch2/#ch6/#ch7.
- Must-link not linked: `work-energy` (a core node from the external oscillation atlas, no page anchor on this site; §6 of the plan). `power` is linked via power-converters#step0.
- No plain-text mentions of unregistered drafts.

### For the registrar

- Concepts: 7 (`latent-heat-refrigerant` … `heat-pump-frontier`), 22 proposed edges in REGISTRY.json `edges`, all endpoints checked to exist (`.agent/graph-r3/c17-heatpump/alias-check.cjs`). Frontier gets `building-heat-loss>heat-pump-frontier:application` (rule 2).
- Aliases: no collision with any live concept id/title/alias (same script). Owned per brief: 热泵, 空调原理, 冰箱原理, 制冷剂, 能效比, COP, 蒸气压缩循环, heat pump, how an air conditioner works, how a fridge works, refrigerant, coefficient of performance, vapour-compression cycle.
- **Alias move at registration:** 潜热 / latent heat from `frozen-bubble` to `latent-heat-refrigerant` (brief). Not added to REGISTRY yet because it would collide while `frozen-bubble` holds it.
- Not taken: 卡诺循环, 卡诺效率 (`carnot-cycle`).
- Add subtopic `tech/home` to pages.config.js.

### Sources and what is verified

- NIST WebBook propane saturation table (read 2026-12-02 by the research agent; DEF reference state): pinned in tests. Propane critical temperature 96.7 °C from memory (not re-read).
- Ruhnau, Hirth, Praktiknjo 2019 Scientific Data 6:189 eq. 4 (full text read by the research agent). Staffell et al. 2012 coefficients only from secondary sources; mentioned only as "similar".
- Kigali schedule: fluorocarbons.org summary (industry body) read in full, not the treaty text; adoption/entry-into-force dates from secondary sources; China in force 15 Sep 2021 via the UN depositary notification C.N.184.2021 (search summary, notification not opened).
- AR4 GWPs (R-410A 2,088, R-32 675, R-134a 1,430, R-22 1,810, ODP 0.055) and R-290 = 3: from memory, consistent with the Kigali basis; **not re-read from a primary table**.
- EU 2024/573: monoblock ≤12 kW GWP-150 limit from 2027 per Commission page/secondary; split-system dates conflict across sources and the prose says so.
- IEA The Future of Heat Pumps (30 Nov 2022): read directly by the research agent.
- Ofgem cap Oct–Dec 2026 (26.32 p / 7.97 p) and Jan–Mar 2027 (32.69 / 10.96): read directly.
- Electrification of Heat: 742 heat pumps (project page); median SPF 2.80 and 2.44 on coldest days from Catapult interim-report search results, not the final report.
- Gibb et al. Joule 2023: abstract/secondary only (prose says so).
- Esbjerg 70 MW CO2 seawater heat pump, first heat Nov 2024: MAN press release and pv magazine via search results.
- AtmosZero 165 °C, Skyven 215 °C: media reports only (prose says so). DOE challenge partners: energy.gov page.
- EHPA 2025 ≈ 2.9 M units, +13%: unreliable reading of the EHPA site; prose marks it unverified.
- **Unverified, from memory:** heating degree days Beijing ≈ 2,700 (model uses 2,699), Harbin ≈ 5,000, Shanghai ≈ 1,500 (HDD18); China grid ≈ 0.57 kg CO2/kWh (prose says "大致"); gas price 2.6 元/m³ and electricity 0.5 元/kWh are illustrative; natural-gas combustion 0.202 kg/kWh; U-values per insulation level are illustrative; EN ISO 13790 heat-capacity classes from memory.

### Checks run (2026-12-02)

- `node scripts/build-pages.cjs tech/home/how-a-heat-pump-moves-heat` → built, 334 keys/lang, 8 chapters, 22 refs, 72 bound numbers; `--check` → OK outputs match the sources.
- `node tech/home/how-a-heat-pump-moves-heat/tests/models.cjs` → 129/129.
- `tests/browser.cjs` (port 19037, zh at 1280/390/320, all controls driven) → 19/19, no console errors.
- `node tests/google-analytics.cjs` → passed.

### Remaining

- English translation (Haiku), then an English pass of tests/browser.cjs.
- Independent review; the registrar's alias move and subtopic.

## Status 2026-12-02 (translator)

- `content.en.md` written in full, line-for-line with content.zh.md (464 lines each). Keys, attributes, `[[refs]]`, `{=…}` bindings, placeholders, figures and the equation are identical; no CJK in the English. Money bindings kept as per-language tokens, written "RMB {=x}" and "RMB {=x} per kWh".
- Ref labels use the English page titles from pages.config.js. Note the zh label 《气体动理论》 does not match the page's title; the en label uses the real English title. Chinese prose was not changed.
- Diagram labels shortened to fit `--print-budgets` (dg-move boil/cond, dg-loop p1/p2/p4, dg-ledger out, dg-window co2/win).
- `languages` stub field removed from page.json. `tools/en-stub.cjs` could not be deleted under the no-rm rule; it should be removed by the registrar.
- `tests/browser.cjs` now takes `ESSAY_LANGS` (default zh). Run with `ESSAY_LANGS=en`, 19/19 checks pass on port 19039.
- Checks: `build-pages.cjs` built (334 keys/lang, 22 refs, 72 bound numbers); `--check` OK; `tests/models.cjs` 129/129.
- Not run: `tests/google-analytics.cjs` (not in the requested list).

## Status 2026-12-02 (reviewer)

Verified-By: Claude Code reviewer (claude-opus-5-5). Scope: every model re-derived independently against CoolProp 8.1 (propane, Lemmon EOS = NIST) and by hand; 11 sourced facts spot-checked; en vs zh for meaning; en smoke test.

- Models: psat within 0.2% from −10 to 60 °C (2.8% at −40); NBP −42.1 real vs −43 model, so the prose now states "about −42" as a literal. Cycle 0/40: real-fluid COP 4.78 vs model 4.9, w 70.8 vs 67.8 kJ/kg, x4 28.6% (match), T2 54 °C (match); −10/50: ratio 4.96, COP 3.11 vs 3.2. All within the stated "few percent". Carnot 11.0, Ruhnau fit 3.95/2.91/2.42, 26% saving, balance points −5.4/−11.6, UA 176.6 / 11,441 kWh, bills 3,305 vs 1,907 元, BE 0.87, GWP shares 64%/21%, grid BE 0.67, τ 25.9 h / 2.47 h: all match.
- Errors fixed (zh + en): #d1 said SPF 2.80 is "a little above" the UK break-even 3.0; it is below. Now compares both quarters (new binding `ch7.ukScop27` = 2.7, tested). #d3 Esbjerg coal plant closed end-Aug 2024, not Apr 2023. #e3 split-system dates are different categories (Commission page), stated, plus monobloc 2032. #c3 real name "Residential Cold Climate Heat Pump Technology Challenge"; 2024 lab/field status added. ch6: HFC concentrations are tens–100+ ppt, not "a few"; GWP sentence now names AR4, gives AR6 (R-410A ≈ 2,256, R-32 771), and says R-290 is not Kigali-controlled (GWP < 1; 3 kept as the model's value). Grid 0.57 now attributed to the MEE 0.5703 corporate-accounting factor, with the 2023 national average of about 0.53.
- en-only: "second-stage fit" → "quadratic fit"; "freezer compartment" → "food compartment" (冷藏室); "heat in a cubic metre of gas" → "a kWh of heat from gas".
- Confirmed: EHPA 2.88 M / 21 countries / +13%; EoH median 2.80 and coldest-days 2.44; IEA 2022 (500 Mt; nearly 20% by 2030); Kigali dates and schedules; AR4 GWPs; Ofgem Jan–Mar 2027 rates; AtmosZero 165 °C; Skyven 420 °F ≈ 215 °C; gas 0.202 = IPCC NCV, consistent with 10 kWh/m³. HDD 2,699 / ~5,000 / ~1,500 match JGJ 26 values as I remember them; not opened.
- Checks: build 73 bound numbers; `--check` OK; models 131/131; GA passed; `ESSAY_LANGS=en ESSAY_PORT=19040` browser 19/19 (1280, 390, 320).
- For deletion: `tools/en-stub.cjs`; `.agent/graph-r3/c17-review/venv`.

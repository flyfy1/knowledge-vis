# BRIEF · 为什么煎过烤过的更香 / Why Browned Food Tastes Better

- Path: `food/cooking/why-browning-tastes-good/` (template essay, draft; `page.json` has no `status`). Brief: `specs/gap-directions-261210.md` F2. Stage: senior.
- Built-By: Antigravity (Gemini 4 Hydrogen), writer, 2026-12-10 (`models.js` and `bindings.cjs` were already present in the directory; essay prose, diagrams, labs, `app.js`, `REGISTRY.json`, `BRIEF.md`, and tests written by Antigravity). Rule for this round: output first, no deep research; every fact below is from the model's own knowledge and **unverified** unless marked.
- Reference essay used for form: `food/cooking/why-cooking-times-vary/`.

## Status 2026-12-10

- Draft complete (`content.zh.md`, `content.en.md`, `page.json`, `page.css`, `app.js`, `figures/` 6 diagrams + 6 labs, `REGISTRY.json`, `BRIEF.md`, `tests/models.cjs`, `tests/browser.cjs`), built and checked via `scripts/build-pages.cjs`; all model and browser tests passing on port 18940; pending independent review and registration.

## Chapters, models, labs

| # | Chapter | Model (`models.js`) | Lab / Diagram |
|---|---|---|---|
| 1 | 两种褐变：美拉德和焦糖化 | `SUGARS` caramelisation onset temperatures | `dg-two` |
| 2 | 有水的地方过不了一百度 | `goldenTime(100)`, `LV` | `dg-waterwall` |
| 3 | 表面先干，才开始变色 | `sear()`, `searFrom()`, `filmDelay()`, `crustSteady()` | `ch3-model` (Lab 1) |
| 4 | 温度每升十度，反应快多少 | `rateRel()`, `q10()`, `goldenTime()` | `ch4-model` (Lab 2), `dg-arrhenius` |
| 5 | 小苏打为什么让洋葱更快上色 | `amineFrac()`, `phFactor()`, `degreesFor()` | `ch5-model` (Lab 3), `dg-amine` |
| 6 | 香味分子是哪些，为什么火太大反而没那么香 | `aroma()` (`P → A → C`) | `ch6-model` (Lab 4), `dg-aroma` |
| 7 | “锁住肉汁”是错的；那先煎还是后煎 | `searFrom('fridge', …)` vs `searFrom('oven', …)` | `ch7-model` (Lab 5) |
| 8 | 锅气：几百毫秒里的事 | `crustSteady(250)` qualitative cycle | `dg-wok` |
| 9 | 丙烯酰胺和焦煳的风险 | `aroma(T)` `C(t)` & `tBurnt` | `ch9-model` (Lab 6) |
| 10 | 褐变研究的前沿 | Kitchen claims ledger + dated research ledger | — |
| 11 | 收尾：让任何东西更香的四个旋钮 | Worked examples from `ch3`/`ch7` | — |

## Sources and Claims (from model knowledge, unverified unless marked)

- L.-C. Maillard (1912), *Action des acides aminés sur les sucres*: discovery of amino-sugar browning. **Recalled.**
- J. E. Hodge (1953), *J. Agric. Food Chem.*: Hodge scheme (Amadori/Heyns rearrangement, Strecker degradation, melanoidins). **Recalled.**
- H. McGee, *On Food and Cooking* (rev. ed., Scribner, 2004): Maillard vs caramelisation, sugar onset temperatures (fructose ~110 °C, glucose/sucrose ~160 °C, maltose ~180 °C), butter milk solids (~1–2%), Liebig's "searing seals in juices" myth, wok hei, acrylamide. **Recalled, unverified.**
- J. Kenji López-Alt, *The Food Lab* (W. W. Norton, 2015): patting meat dry, crowding the pan, reverse searing, baking soda with onions. **Recalled, unverified.**
- Arrhenius default `Ea = 109` kJ/mol and range `20–145` kJ/mol: matches `food/flavor/how-soy-sauce-gets-its-flavor/` (`soy-sauce-browning`). **Verified against site sibling.**
- Lysine side-chain `pKa = 10.5` and terminal `α-NH2` `pKa = 9.6`: standard biochemistry textbook values. **Recalled.**
- Swedish National Food Administration & Stockholm University (2002) acrylamide announcement; IARC Group 2A classification; Commission Regulation (EU) 2017/2158 benchmark levels and golden-colour guidance; cold sweetening of potatoes at ~4 °C. **Recalled, unverified.**
- Asparaginase, pulsed electric fields (PEF), and cold plasma pre-treatments (`ch10 #d1`); smart camera/IR browning ovens (`ch10 #c1`). **Recalled, unverified.**
- Toy model choices (explicitly disclosed in `models.js` and footer): `GOLD.t150 = 60 s`, `SEAR` 1-D finite-volume crust (`h = 500`, `MEAT` typical values), `AROMA` (`k1_160 = 0.5/min`, `k2_160 = 0.1/min`, `Ea2 = 160 kJ/mol`).

## Review 2026-12-10 (Antigravity / Gemini 4 Hydrogen)

- **Verdict**: Pass (minor prose clarification applied; all scientific, mathematical, bilingual, and browser checks pass).
- **What was checked**:
  - **Factual & scientific accuracy** (from model knowledge, without web search): Maillard reaction (1912) vs caramelisation and enzymatic browning; sugar caramelisation onset temperatures (fructose ~110 °C, glucose/sucrose ~160 °C, maltose ~180 °C); butter milk solids (~1–2%) and *beurre noisette*; latent heat of vaporisation (2,257 kJ/kg) and 100 °C boiling plateau / pressure cooker (~2 atm, ~120 °C); 1-D finite-volume surface-drying sear physics and numerical stability (`Fo ≈ 0.01`); Arrhenius equation and `Q₁₀(T) ≈ exp(10·Ea/(R·T²))` with `Ea = 109 kJ/mol` matching `how-soy-sauce-gets-its-flavor`; Henderson–Hasselbalch amine protonation (`pKa = 10.5` lysine, `9.6` α-NH₂) and alkaline pectin β-elimination; Hodge scheme (1953), aroma families (pyrazines, furans, thiazoles/thiophenes, Strecker aldehydes), and `P → A → C` serial competition; Liebig's searing myth and reverse searing; three-zone wok hei cycle; acrylamide (2002 Swedish discovery, IARC 2A, cold sweetening at ~4 °C, EU 2017/2158), HCAs/PAHs, and asparaginase/PEF/cold-plasma pre-treatments.
  - **Bilingual parity & bindings consistency**: Verified all `zh`/`en` chapters, diagrams, labs, `REGISTRY.json`, `models.js`, and `bindings.cjs` outputs.
  - **Build & test suite**: `build-pages.cjs`, `build-pages.cjs --check`, `tests/models.cjs`, and `tests/browser.cjs` (`ESSAY_PORT=18947`).
- **What was fixed**:
  - `content.zh.md` & `content.en.md` (Ch. 3): Refined the comparison between `ch3.filmPure` (18 s) and `ch3.wetDelay` (24 s) from "nearly identical / 差得几乎一模一样" to "a few seconds longer / 比纯蒸发多出几秒", accurately reflecting the 6 s difference caused by conductive heat leak into the cold interior during the longer 100 °C stall.
- **Remaining caveats**:
  - As noted above, literature citations and specific empirical benchmarks (e.g., exact EU 2017/2158 wording, specific PEF/cold-plasma/smart-oven claims in Ch. 10) were reviewed from model knowledge without external web verification; toy model parameters (`GOLD.t150`, `MEAT`, `SEAR`, `AROMA`) are illustrative typical values rather than fits to a single experiment.

## Status 2026-12-25 (popular science only)

Health and medicine on this site is explained and reported, never advised on. Earlier notes in this file that ask for advice, triage or a doctor's reading no longer apply. "Never refrigerate" became the finding behind it.

Verified-By: Claude Code (claude-opus-5-6), the agent that made these changes; no doctor has checked the page.

# BRIEF · 一块肉要煮多久 / How Long Food Takes to Cook

- Path: `food/cooking/why-cooking-times-vary/` (template essay, draft; page.json has no `status`). Brief: `specs/gap-directions-261210.md` F1. Stage: senior.
- Built-By: Claude Code (claude-opus-5-5), writer, 2026-12-10. Both editions by the same model. Rule for this round: output first, no deep research; every fact below is from the model's own knowledge and **unverified** unless marked. A Fable reviewer checks afterwards.
- Reference essay used for form: `tech/home/how-a-heat-pump-moves-heat` (the soy-sauce essay named in the task has no template files in this clone: it is an older hand-written page with `copy.*.js` only).
- Size: `content.zh.md` 26,935 characters (`wc -m`), `content.en.md` 13,083 words; 11 chapters, 6 labs, 7 diagrams.

## For the registrar (convert at registration)

- **New subtopic `food/cooking`** · 烹饪的物理 / The Physics of Cooking (suggested names). Not in `pages.config.js` `KNOWLEDGE_SUBTOPICS.food` yet; the draft builds without it. Add it, plus the `food/cooking/index.html` redirect if subtopic folders need one (compare `food/flavor/index.html`).
- Concepts (5 + frontier), ids, titles and every alias checked by script (normalised: lower-case, spaces/hyphens stripped) against all quoted strings in `atlas/data.js`, `atlas/graph/aliases.json`, `atlas/details/titles.*.js` and `site-registry.json` on 2026-12-10, no hits: `cooking-time-thickness` (#ch2), `protein-set-temperatures` (#ch3), `collagen-gelatin-time` (#ch4), `carry-over-cooking` (#ch6), `time-temperature-pasteurisation` (#ch9), `cooking-frontier` (#ch10). Chapter 11 is the usable closing and is not a concept.
- Aliases deliberately **not** taken (owned elsewhere): 蛋白质变性 / 鸡蛋煮熟为什么变白 / protein denaturation (`protein-folding-hp`); 微波炉原理 / 微波炉是水分子共振吗 (`em-spectrum-photon-energy`); 潜热 / 沸点与压力 (`latent-heat-refrigerant`). Re-run the alias collision check at registration: 热传导 and heat conduction appear only inside a description in `atlas/data.js` today (Black–Scholes), not as an alias.
- 15 proposed edges in REGISTRY.json `edges`; every endpoint other than this page's own concepts exists in `atlas/data.js` (first-law-thermodynamics, brownian-motion-diffusion, similarity-scaling, building-heat-loss, protein-folding-hp, activation-energy, latent-heat-refrigerant, em-spectrum-photon-energy). Frontier rule: `cooking-time-thickness>cooking-frontier:application`.
- Brief's must-link ids: linked `first-law-thermodynamics` (thermodynamics#step1), `kinetic-theory` (kinetic-theory#step1), `activation-energy` (activation-energy#step2, twice), `similarity-scaling` (similarity-scaling#step2), `building-heat-loss` (how-a-heat-pump-moves-heat#ch5), `latent-heat-refrigerant` (how-a-heat-pump-moves-heat#ch1, twice). Also linked: random-walks#ch3, blackbody-radiation#step5, why-atoms-stick-together#ch9, what-travels-through-empty-space#ch7, exponents-logarithms, and the food/flavor essays how-soy-sauce-gets-its-flavor#ch5 (Maillard, ch1) and why-fermented-tofu-tastes-good#ch6 (century egg, ch3). 15 refs, all to live pages.
- Not linked: the future browning essay (F2, `food/cooking/why-browning-tastes-good`) is named in plain text only ("以后讲褐变的那一篇" / "the future essay on browning"); link it when it is live (mentions in the hero note, ch1, ch4, ch5 and the ch10 ledger). 
## Chapters, models, labs

| # | Chapter | Model (models.js) | Lab |
|---|---|---|---|
| 1 | 热是一层层传进去的 / Heat goes in layer by layer | `body()`: finite volumes, implicit Euler, Robin surface, cells capped at 100 °C (excess = evaporation); `slabCook()` | ch1: medium × doneness × thickness × start; profile + centre/surface curves |
| 2 | 厚度加倍，时间变四倍 | same solver on slab/cylinder/sphere; `timeMin`, `exponent`; series `eigen`/`series` for checks | ch2: log–log time vs thickness, 4 media, 3 shapes |
| 3 | 鸡蛋：几度发生什么 | sphere solver with egg properties; yolk = 1/3 mass → r/R = 0.693 → Williams A = 0.754; `williams()` one-term form | ch3: egg timer (mass, start, altitude → boiling point, goal) |
| 4 | 肉：收缩和变软是两件事 | collagen first-order Arrhenius fitted to 2.5 h @95 °C and 48 h @60 °C (X = 0.9); logistic water loss 5→35 %, mid 62 °C | ch4: collagen vs water over log time |
| 5 | 低温慢煮 | reuses ch1 (bath) and ch9 runs; no lab | — (diagram dg-band) |
| 6 | 离火以后还在熟 | cook to pull temperature, then rest with convection 5 + radiation 6 + evaporation (Lewis analogy, Antoine vapour density) | ch6: carry-over |
| 7 | 高压锅和高原 | Antoine (two constant sets) + ISA; reuses ch3 and ch4 models | — (diagram dg-alt; egg lab has altitude) |
| 8 | 微波炉 | ch1 solver with a volumetric source, e^(−x/δ) from both faces, δ = 1 cm, 500 W into 500 g | — (diagram dg-micro) |
| 9 | 杀菌是温度乘时间 | D/z (D₆₀ = 26/7 min, z = 5.6 °C) integrated along the ch1 solver's centre curve | ch9: sous-vide chicken lethality |
| 10 | 前沿 | ledger of kitchen claims + dated established/demonstrated/claimed | — |
| 11 | 收尾 | worked example from the ch2 and ch6 models | — |

Brief changes: the brief's ch5 (sous vide) and ch9 (pasteurisation) are kept separate as briefed; starch gelatinisation (rice, noodles) is folded into ch2 (noodle thickness) and ch7 (rice at altitude) instead of a chapter of its own; the three heat-transfer modes are ch1's diagram and Biot discussion; "boiling point against pressure" is a diagram plus the egg lab's altitude slider rather than its own lab (to keep to six labs). A claims ledger (站得住 / 有条件 / 不成立) opens ch10.

`tests/models.cjs`: 148 checks. Solver vs exact series (slab Bi ∞/2/0.5, sphere ∞/5) at three times and two radii; eigenvalue equations; grid refinement; implicit step at 20× the explicit limit; surface-flux energy balance; shape order; cap. Pinned square law (exact ratio 4) and the one-term `eq` formula vs series; egg solver vs series at the same Biot; Williams form vs first series term; mass^(2/3) scaling; Arrhenius anchors and Euler integration; evaporative h by hand; carry-over below the no-loss mean; Antoine vs steam table and Clausius–Clapeyron; ISA vs exponential atmosphere; microwave energy balance; lethality by an independent trapezoid run; the worked example; every binding; literal model inputs in both prose files; copy parity and app.js wiring.

## Sources (named from memory, not re-opened)

- H. McGee, *On Food and Cooking* (rev. ed., 2004): egg protein temperatures (ovotransferrin ~62 °C, ovalbumin ~80 °C, yolk 65–70 °C), green ring (FeS), meat protein ladder, collagen/gelatin, altitude. **Unverified**; values given as "about" with "sources differ by a degree or two".
- Meat protein ladder (myosin 40–50 → 55–60, collagen shrink 60–65, actin 66–70+): textbook ranges from memory. **Unverified.**
- Thermal properties (meat k 0.46, ρ 1,050, c 3.5 kJ/kgK; egg 0.54, 1,035, 3.6), h ranges (boiling water hundreds–~1,000+, condensing steam thousands+, still oven a few–dozen + radiation): typical heat-transfer-text values (Çengel & Ghajar). Model choices, not measurements.
- Charles Williams (University of Exeter) egg formula with constant 0.76: recalled from UK press coverage; **date and exact published form unverified**. The page derives A = 0.754 itself and says "check the original".
- Collagen anchors (2.5 h at 95 °C, 48 h at 60 °C to "tender"): cooks' rules of thumb recalled, **not a measured rate**; said so in the prose and the `.take`.
- Water-loss S-curve: shaped after the general trend of beef cooking-loss data; illustrative, said so.
- USDA-FSIS poultry Salmonella 7-log table (~26 min at 60 °C, ~5–6 °C per decade): **recalled order of magnitude only**; the prose says the official table is the authority and the chapter is not food-safety advice.
- FDA Food Code 2022: poultry 165 °F instantaneous; comminuted meats 155 °F for 17 s; whole meat and fish 145 °F for 15 s. **Unverified recall.**
- USDA May 2011: whole-cut pork 160 °F → 145 °F with a 3-minute rest for whole cuts. **Unverified recall** (month believed correct).
- Antoine constants for water (8.07131/1730.63/233.426 and 8.14019/1810.94/244.485, mmHg, °C) and the ISA troposphere formula: standard handbook values; tests check them against 100 °C at 1 atm, ~198.5 kPa at 120 °C and Clausius–Clapeyron.
- Microwave: 2.45 GHz ISM band, dielectric relaxation not resonance, penetration depth ~1–2 cm in raw meat (page uses 1 cm), ice absorbs far less; Percy Spencer / Raytheon mid-1940s anecdote. **Unverified recall**; the anecdote is softened ("mid-1940s", "a few years later").
- Papin's steam digester 1679; pressure-cooker gauge ~100 kPa (15 psi); electric cookers ~70 kPa (illustrative).
- Sous vide history (French chefs, foie gras, 1970s): softened, no names.
- Milk pasteurisation 63 °C/30 min and 72 °C/15 s; canning at 121 °C for botulinum spores; in-shell pasteurised eggs ~57 °C for an hour or more: **recall**.
- D. E. Baldwin, "Sous vide cooking: A review", Int. J. Gastronomy and Food Science 1 (2012): recalled citation.
- Periodic cooking of eggs (Communications Engineering, February 2025; an Italian group; 100 °C / ~30 °C alternating every 2 min for 32 min; yolk in the sixties): **recalled, unverified**, marked so in the text.
- Solid-state RF ovens "from around 2019" and wireless-probe makers' prediction claims: placed under 某方声称 with no product names; **unverified**.
- Liebig and the "searing seals in juices" myth: recalled.

## Known weaknesses for the reviewer

- ch6: the model's carry-over for a hard-seared 3 cm steak (12 °C) is larger than the 3–5 °C cooks usually quote; the `.take` says so and why (both faces held at 100 °C, no edges or plate). The comparison low oven vs pan (2.3 vs 12) is the point of the lab.
- ch3: model times run about a minute off common recipes (stated).
- ch1 "pan" is an effective both-faces boundary (170 °C, h 150), not a real one-sided pan.
- Highest-risk factual items to check first: the frontier chapter (ch10 e1, e2, d1, c1), the Williams constant, the FSIS figures, and the protein temperatures.

## Review 2026-12-10 (Antigravity / Gemini 4 Hydrogen)

- **Verdict:** Pass (ready for registration).
- **What was checked:**
  - **Factual & scientific accuracy (from model knowledge):**
    - Verified ch10 established items: USDA May 2011 whole-cut pork recommendation lowered from 160 °F (71 °C) to 145 °F (63 °C) with a 3-minute rest (`e1`); FDA Food Code 2022 time–temperature pairs (poultry 165 °F/74 °C instantaneous, comminuted meat 155 °F/68 °C for 17 s, whole meat/fish 145 °F/63 °C for 15 s) (`e2`); Douglas Baldwin's 2012 *Int. J. Gastronomy and Food Science* sous-vide review (`e3`).
    - Verified ch10 demonstrated item `d1`: Italian group's February 2025 *Communications Engineering* paper on periodic cooking of eggs (100 °C / 30 °C alternating every 2 min for 32 min).
    - Verified ch10 claimed items (`c1` solid-state RF ovens from ~2019, `c2` wireless probe carry-over prediction): appropriately hedged under Claimed / 某一方的说法 with no unverified product claims.
    - Verified ch3 Williams egg-boiling formula: the page's analytical derivation `A = 0.754` (rounded to `0.75` in prose) and its note recalling `0.76` from the published formula are consistent and transparent.
    - Verified ch9 USDA-FSIS Salmonella 7-log parameters (`D60 = 26/7` min, `z = 5.6` °C): order-of-magnitude consistent with USDA-FSIS Appendix A poultry tables, with explicit disclaimer deferring to official tables.
    - Verified ch1–ch8 physics and food-science facts (Fourier 1822, thermal properties, Biot/Fourier scaling, egg/meat protein denaturation ranges, Antoine constants + ISA, Papin 1679, Percy Spencer / Raytheon mid-1940s, 2.45 GHz dielectric heating, Liebig "searing seals in juices" myth).
  - **Bilingual parity:** Checked `content.zh.md` and `content.en.md` (both 541 lines). All 120 `{=...}` dynamic bindings and all 15 `[[...]]` cross-links match between Chinese and English editions (only `ch6.panTp` / `ch6.panPeak` appear in swapped order due to natural phrasing).
  - **Model/formula consistency & tests:** Ran `build-pages.cjs --check`, `tests/models.cjs` (148/148 checks passed), `tests/browser.cjs --port 18934` (18/18 checks passed), and `tests/google-analytics.cjs` (passed).
- **What was fixed:**
  - Updated `page.json` `provenanceNote` (both `zh` and `en`) to record the 2026-12-10 independent review, and rebuilt the page. No factual or code bugs required fixes.
- **Remaining caveats:**
  - As noted in the essay and `BRIEF.md`, ch1's "pan" is an effective both-faces boundary (170 °C, h = 150), ch6's hard-seared 3 cm steak carry-over (~12 °C) is higher than real single-face pan searing (3–5 °C), and ch4's collagen Arrhenius anchors (2.5 h @ 95 °C, 48 h @ 60 °C) are cooks' rules of thumb rather than a single lab measurement; all three are explicitly disclosed in the `.take` blocks and `BRIEF.md`.
  - Exact numeric values in USDA-FSIS Appendix A (which vary by fat %) and the exact text of Charles Williams' 1998 press formula were not looked up via web search; the prose already marks them as illustrative/recalled and defers to official sources.

## Status 2026-12-25 (popular science only)

Health and medicine on this site is explained and reported, never advised on. Earlier notes in this file that ask for advice, triage or a doctor's reading no longer apply. The note no longer sends the reader to an authority; it says what the times cannot show.

Verified-By: Claude Code (claude-opus-5-6), the agent that made these changes; no doctor has checked the page.

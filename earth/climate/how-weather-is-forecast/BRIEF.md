# How weather is forecast (天气预报是怎么算出来的): brief

Brief: `specs/essay-briefs/TASK-graph-r3.md` §4 C14. Writer rules: `.agent/graph-r3/WRITER-NEW.md`.

## Status 2026-12-02 (writer)

Written from scratch in the Markdown template by Claude Code (claude-opus-5-5). Draft, not registered (page.json has no
`status`; `"languages": {"en": "stub"}`). `content.en.md` is the Chinese text with English title and desc, written by
`tools/en-stub.cjs`; Haiku translates it later (then remove the stub flag and the tool).

### What is built

- Eight chapters, one concept each (REGISTRY.json): `coriolis-geostrophic-wind`, `fronts-midlatitude-cyclones`,
  `numerical-weather-prediction`, `data-assimilation`, `predictability-limit-lorenz`, `ensemble-probability-forecast`,
  `tropical-cyclone-heat-engine`, `weather-forecast-frontier` (ch8, with `application` edges from ch3, ch4 and ch6).
- Seven labs (`figures/ch*-model.html`), eight inline-SVG diagrams (`figures/dg-*.html`), 54 bound prose numbers.
- Models (`models.js`): f-plane parcel with linear drag (RK4) and Rossby numbers; thermal wind plus the Eady
  model (growth curve, fastest wavelength, cutoff); periodic 1-D advection, upwind versus semi-Lagrangian, von Neumann
  factor; Lorenz-96 toy atmosphere (40 points, F = 8, dt = 0.05 = 6 h, 1 unit = 5 days) used for ch4 (cycled
  assimilation: free run, 3D-Var with a fixed Gaussian B, 20-member serial EnSRF with Gaspari–Cohn localisation and
  inflation), ch5 (twin experiments, error doubling, horizon, error spreading from one grid point) and ch6 (50-member
  ensembles, Brier skill, reliability diagram, over- and under-dispersive variants); Bister–Emanuel potential
  intensity with Bolton's saturation vapour pressure.
- All randomness is seeded (mulberry32). Normal draws are the sum of 12 uniforms minus 6, with no `Math.log`, and the
  chaotic paths avoid `**` and `Math.pow`. A first version used Box–Muller, and Chromium showed 4.95 where node gave
  4.96: an ulp difference in `Math.log` grew through the chaos. The browser test now asserts that the default readouts
  of labs 4–6 equal node's values; 9 numbers are compared.

### "Link, don't re-teach"

- Chaos: ch5 states the log law in one sentence and links `chaos-threebody#step3` and `#step4`. The chapter's own
  content is the weather delta: days as units, the error spreading round the latitude circle, Lorenz 1969's multi-scale
  limit, Zhang et al. 2019, and predictability of the first versus second kind. It uses Lorenz-96 rather than the
  Lorenz-63 pair the brief suggests, because `chaos-threebody` already shows the Lorenz-63 pair and its divergence time.
- Kalman: ch4 states the scalar update in one sentence, in the Kalman page's own notation (x̂⁻, P⁻, z, R, K), and links
  `kalman#step2`, `kalman#step5` and `bayes-updating#step1`.
  The chapter is about what scale changes: sparse and indirect observations, covariance B, its size, and Var versus EnKF.
- Coriolis: `atmospheric-circulation#step2` introduces the deflection. Per rule 5, ch1 registers under the new id
  `coriolis-geostrophic-wind` with the edge `atmospheric-circulation>coriolis-geostrophic-wind:foundation`.

### Must-links

All 26 must-link pages plus the 3 prerequisites appear in `refs.json` (33 refs). Checked after the build.

### Aliases

Every alias in REGISTRY.json was checked against `site-registry.json` concepts, `atlas/data.js`,
`atlas/details/*.nodes.js`, `atlas/graph/aliases.json` and every other `REGISTRY.json` in the repo. There were no
collisions. The script is `.agent/graph-r3/c14/alias-check2.cjs`. The essay does not take 蝴蝶效应, 混沌 or 季风 alone.
洛伦兹 is avoided: in the atlas it means Lorentz and the Lorenz curve.

### Tuning (disclosed in the footer)

The 3D-Var σb = 0.7 and correlation scale 0.5, and the EnKF inflation 1.03 and localisation half-width 5, came from
one grid search on the toy (`.agent/graph-r3/c14/tune.cjs`). The ordering none > 3D-Var > EnKF holds across five
other seeds (tested).

### Sources and what is verified

Read on 2026-12-02 through a research sub-agent, from Crossref metadata, Europe PMC and official pages (journal pages
themselves returned 403):

- GraphCast: Science, online 14 Nov 2023. Better on 90% of 1,380 targets. Under a minute for a 10-day forecast at 0.25°.
- Pangu-Weather: Nature, 5 Jul 2023.
- GenCast: Nature, 4 Dec 2024. Better on 97.2% of 1,320 targets. About 8 minutes for a 15-day ensemble.
- NeuralGCM: Nature, 22 Jul 2024. Includes the self-reported limit on extrapolating to different climates.
- Aardvark: Nature, 20 Mar 2025. Source of the quote about replacing the whole pipeline.
- ECMWF AIFS Single: operational 25 Feb 2025. The same page gives "around 60 million quality-controlled observations"
  but does not say per day or per cycle; the prose says so.
- AIFS ENS: operational 1 Jul 2025, 51 members, 31 km.
- 50r1 and AIFS v2: 12 May 2026. Graphics for Aurora, FourCastNet, GraphCast and Pangu were stopped.
- ENS: 51 members at 9 km since 48r1 on 27 Jun 2023.
- NOAA EPIC page, 5 Jan 2026: AIGFS, AIGEFS and HGEFS deployed.
- WeatherNext 2 blog, 17 Nov 2025.
- DeepMind blog, 6 Aug 2026 (NHC, Hurricane Melissa): the company's own claim, placed under 某方声称.
- Zhang et al. 2019 abstract: about 10 days today; up to 5 more days for a tenfold smaller initial error.

Not verified in this session; check before registration:

- **Bauer, Thorpe and Brunet 2015, "about one day per decade".** The prose flags that it was not re-read.
- **Bister and Emanuel 1998 formula.** The form with To in the denominator follows secondary literature. Its journal
  (Meteorol. Atmos. Phys. 65) is confirmed; the formula is not.
- **ECMWF 137 levels.** From memory of ECMWF documentation (L137 since 2013). The Forecast User Guide page returned 404.
- **Standard history from memory.** Richardson 1922 (about six weeks, 145 hPa in 6 h); ENIAC 1950 (about 24 h of
  computing); ensembles operational at ECMWF and NCEP from 1992.
- **Typical frontal slopes and surface cross-isobar angles.** Given as orders of magnitude only.
- **Hero's "about a day per decade" for medium-range forecasts.** It rests on the same Bauer et al. figure.
- **Claims removed or softened in the advisor pass.** ERA5's start year, the physics models' run time, Aardvark as
  "first" or "not yet better", the date the ECMWF graphics stopped, the radiosonde station count, and the direction of
  Lorenz-96's waves.
- **NHC's 2025 verification report.** Its PDF returned 403; no NHC numbers are quoted.
- **Volume and page numbers in the footer.** From memory, except where Crossref was read (Lam, Bi, Price, Kochkov,
  Allen, Bauer, Zhang, Emanuel 1986).

### Checks (2026-12-02)

- `node scripts/build-pages.cjs earth/climate/how-weather-is-forecast --check`: `OK … outputs match the sources`.
  The two expected warnings are draft and en stub.
- `node earth/climate/how-weather-is-forecast/tests/models.cjs`: `104/104 model checks passed`.
- `NODE_PATH=… node earth/climate/how-weather-is-forecast/tests/browser.cjs`: `26/26 checks passed`.
  - zh at 1280 and 390: every model driven, layout checked, no console errors.
  - Node-equality of the default readouts of labs 4–6.
  - Diagram labels at 320 px, at 14 units or more.
  - Port 19034; the test's own server stops itself.
- `node tests/google-analytics.cjs`: passed.

### For the registrar

- Add `status`, remove `languages.en = stub` after translation, add `page-provenance.json`, run the registry, atlas
  and search builds.
- Proposed edges are in REGISTRY.json `proposedEdges` (41). Mark `kinetic-theory>fronts-midlatitude-cyclones` and
  `gpu-latency-hiding>weather-forecast-frontier` [R]: the page uses them in one sentence each.
- Scratch, safe to delete, outside the page dir: `.agent/graph-r3/c14/` (alias checks, probes, tuning, screenshots).

### Status 2026-12-02 (translator)

- content.en.md translated in full from content.zh.md, same skeleton (486 lines, same keys, refs, bindings and figures). No CJK or full-width punctuation remains in it. Refs use the English titles from pages.config.js.
- page.json: `languages` stub removed; both provenance notes now name the translator; version bumped to 20261202b.
- Diagram labels: "Short-range forecast (background)" shortened to "Forecast (background)" and "Showers, thunderstorms" to "Showers, storms" (the build flagged the first; the second was at 86%). All labels are now at 85% or less of their room.
- Checks: build-pages OK (draft warning only); `--check` OK; tests/models.cjs 104/104; tests/browser.cjs 26/26 (zh only, as before, so the English rendering is not covered by it).
- Not verified: the English canvas labels (cv.*, btn.*) at 320 px; no screenshot taken.
- Chinese source unchanged. No errors found in it during translation.

## Status 2026-12-02 (reviewer)

Verified-By: Claude Code (claude-opus-5-5): independent review of models, sources and the English translation.

- Models, re-derived from scratch in Python/numpy (`.agent/graph-r3/c14-review/check.py`, `da.py`, `ens.py`), not by calling models.js:
  - f-plane: f = 1.03e-4 /s, Vg = 12.1 m/s, inertial period 16.9 h, radius 118 km, cross-isobar angles 21° and 41°.
  - Eady: max growth 0.3098 fΛ/N at μ = 1.606; cutoff at μ = 2.3994; ΔU = 34 m/s, e-folding 1.07 d, wavelength 3,790 km, cutoff 2,540 km.
  - Upwind CFL: the C = 0.5 peak after one lap is 0.589, and C = 1.1 after five laps gives 1.6e8; |A|² = 1 − 2C(1 − C)(1 − cos θ).
  - Lorenz-96: λ1 = 1.67 per unit, so the doubling time is 2.1 days. Horizons are 5.5, 11.8 and 18.8 days, against the page's 6, 12 and 19.
  - Assimilation (independent EnSRF and 3D-Var, 3 seeds each): none ≈ 5.0–5.3, 3D-Var ≈ 0.98–1.11, EnKF ≈ 0.31–0.37, all-observed 0.45 and 0.21, and quarter-observed 3D-Var 2.9–3.5. The ordering and magnitudes match the page. The quarter-observed EnKF (0.7 on the page) is seed-sensitive: 0.74, 1.95 and 1.05 across 3 seeds. It is not wrong, but it is the noisiest number on the page.
  - Ensemble: base rate 17%. The spread 1, 0.5 and 2 runs give day-4 BSS 0.62, 0.58 and 0.54, and 70%-bin frequencies of 70%, 59% and 88% (page: 71, 56 and 89). Day-8 BSS is 0.29 (page: 0.31).
  - Potential intensity: V = 73 m/s at 28 °C, V86 = 60, V(26 °C) = 68, dV ≈ 2.5 m/s per °C.
- Sources read:
  - Bauer et al. 2015 main text (PDF): "skill in the range from 3 to 10 days ahead has been increasing by about one day per decade: today's 6-day forecast is as accurate as the 5-day forecast ten years ago". Confirmed; the "not re-read" caveat is removed and the gloss and metric are added.
  - Bister & Emanuel 1998 PDF, eq. (21): V² = (Ts − To)/To · (Ck/CD)(k* − k). Confirmed; the "secondary literature" caveat is removed from the footer.
  - ECMWF: 137 levels with 9 km ENS since 48r1 on 27 Jun 2023, and 50r1 + AIFS v2 on 12 May 2026, when the Aurora, FourCastNet, GraphCast and Pangu graphics stopped. Confirmed.
  - Europe PMC abstracts: GenCast (8 min; 97.2% of 1,320) and Aardvark (the "replace the entire NWP pipeline" quote; online 20 Mar 2025). Confirmed.
  - NOAA EPIC, 5 Jan 2026 (AIGFS, AIGEFS and HGEFS). Confirmed.
  - Richardson's 145 hPa in 6 h: confirmed by Lynch.
- Errors fixed, in zh and en:
  - The DeepMind Melissa blog is dated **19 May 2026** (datePublished; modified 6 Jul 2026), not 6 Aug 2026. The prose and footer are corrected, and the blog's claim citing the NHC verification report is added, still under 某方声称.
  - EN mistranslation: "every third point" is now "every fourth point". The quarter mode observes every 4th point (隔三格一个); the button and prose are fixed, and "(10 per 6 hours)" is added in both languages.
  - EN hero: "many times a day" is now "several times a day" (几遍).
- Checks:
  - build-pages `--check` OK.
  - models.cjs 104/104.
  - google-analytics passed.
  - The English smoke test at 1280 and 390 on port 19046 (`.agent/graph-r3/c14-review/en-smoke.cjs`, self-stopping server): no console errors, no overflow, no raw keys. The only CJK is the site's 中 language toggle.
- Not checked:
  - The ENIAC "about 24 h of computing" figure (standard history, not re-read).
  - Richardson's "about six weeks". Lynch quotes "two years" for the whole work, and Richardson's own "best part of six weeks" refers to the computing itself.
  - The NHC 2025 verification report.
  - Frontal slopes.

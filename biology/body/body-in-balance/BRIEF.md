# BRIEF · body-in-balance 身体是怎么稳住的

- Built-By: Claude Code (claude-opus-5-5), essay batch 2026-11-11
- Verified-By: self-check (node model test, browser smoke test, section-by-section canvas sweep, screenshots at 1280/390/320 and reduced motion); independent review by Claude Code (claude-opus-5-5), 2026-11-11: claims and sources (7 spot-checked), every model's live sentence at control extremes, the English copy and English layout at 1280/390/320 — see "Review 2026-11-11" below
- category `biology`, subtopic `body` (身体与药 / Body & Medicine), stage `senior`
- Format: one long interactive essay in the style of `demos/scarcity-moves` (see `/tmp/agent-tasks/standard/STANDARD.md`). Not a step page: no `lesson-shell.js`, no provenance label yet (the integrator adds it once a commit exists).
- Files: `index.html` (markup + styles), `copy.zh.js` (all visible text), `models.js` (pure models, UMD), `app.js` (wiring, drawing, i18n, IntersectionObserver gating), `tests/models.cjs`, `tests/browser.cjs`. `copy.en.js` is loaded if present and every key falls back to zh.

## The one question

The body keeps dozens of quantities within narrow ranges while everything going in and out keeps changing. How does it do that, and what happens when you push on it with a meal, a drink, a pill or a fever?

Answer the essay builds: three parts. (1) Inflow = outflow, with outflow proportional to the stock, gives a set point for free (ch1–2). (2) The shape of the exit decides whether there is a plateau at all: a capped exit has none (ch3 alcohol, ch5 heat stroke). (3) Feedback pulls a pushed quantity back, and its gain and delay decide whether it lags or overshoots (ch4 glucose, ch5 fever, ch7 heart). Windows sit on top: between useful and harmful (ch6), between selecting and killing (ch8), and a population threshold (ch9). Ch10 turns these into three questions to ask about any new push.

## Changes from the planning list

- **Kept the order but made ch1 do more work**: the bucket's "gap halves every ln2/k" is the half-life, so ch2 needs no new idea.
- **Alcohol (ch3) is framed as "an exit with a cap"** and the cap is reused in ch5 for heat stroke (hyperthermia), which gave the fever chapter its contrast (set point moved vs exit saturated). That reuse was not in the plan.
- **Therapeutic window (ch6) moved after fever** and reuses the ch2 dosing model with a "slower clearance" slider, because the most useful non-obvious result is that a slow clearer crosses the upper edge a day or more after starting.
- **Antibiotics (ch8)** reuse the ch2 dosing model for the concentration. The model turned out to show that "stopping early" favours resistance only at intermediate doses; at high doses an early stop lets *sensitive* bacteria back. I kept that, and the prose labels the "complete the course" debate with confidence tags instead of repeating the rule.
- **Heart (ch7)**: the law is "to hold one quantity steady, another must swing" (O₂ delivery held, heart rate moved), which ties it to the essay's question rather than being a cardiac-output fact sheet. Links to blood-circulation steps 3 and 4.
- **Herd immunity (ch9)** links to public-health step 0 for R₀ and only derives the threshold 1 − 1/R₀, framed as ch1's in/out balance at population scale.
- **Ending (ch10)** is three questions plus four things the reader can now reason about, not advice.
- The PID page is at `engineering/control/pid-control/` (not `signal/control/`); linked to its step 1.

## Chapters

Each: law · everyday case · model (state, parameters, reader controls, what to discover, closed form) · limits.

1. **漏水的桶 / Leaky bucket** (`#ch1`). Law: outflow ∝ stock ⇒ the stock finds its own stopping point. Case: bucket with a hole. Model: `dL/dt = I − kL`, exact step `L* + (L − L*)e^{−kh}`; reader owns I (0.5–3 L/min), k (10–50 %/min), ±5 L pushes; live sim, 3 model-min per s. Discover: L* = I/k (10 L by default), gap halves every ln2/k (3.5 min) whatever the push. Limits: one compartment, one exit.
2. **半衰期和平台 / Half-life and plateau** (`#ch2`). Law: repeated dosing climbs to a plateau in ~5 half-lives regardless of dose. Model: one compartment, instantaneous absorption, exact superposition `C(t) = Σ amt·2^{−(t−tᵢ)/t½}`; plateau peak `1/(1 − 2^{−τ/t½})`, trough = peak − 1, peak/trough = `2^{τ/t½}`. Reader: t½ 2–24 h, τ 4–24 h, plan (on time / miss the 48 h dose / miss then double). Discover: 97 % after 5 t½; τ = 3t½ gives peak/trough 8; double-up peak 2.49 (+25 %), missed trough 0.49. Replay clock 8 h/s. Limits: no absorption phase, fixed clearance.
3. **酒精 / Alcohol** (`#ch3`). Law: saturated enzyme ⇒ fixed amount per hour ⇒ no plateau if intake is faster. Model: Michaelis–Menten `Vmax·C/(Km + C)`, Vmax 15 mg/100 mL/h, Km 5; each drink 20 mg/100 mL into a gut compartment absorbed at 3/h (illustrative). Reader: drinks 1–8, spacing 15–120 min. Discover: near-straight fall (13.8/h at 60, 12.0/h at 20); each extra drink adds ~1.5 h (4 → 7.3 h, 8 → 13.2 h); cap 0.75 drinks/h, faster drinking climbs throughout. Limits: absorption, individual variation; not for estimating one's own BAC.
4. **血糖 / Blood glucose** (`#ch4`). Law: negative feedback; weak ⇒ stays high, late + strong ⇒ overshoot. Model (illustrative, in the spirit of Bergman's minimal model): gut `Q' = −Q/30`; insulin signal `I' = (g·max(0, G(t−d) − 5) − I)/12`; `G' = Ra − I·G/5 − 0.002(G − 5) + glucagon·0.06·max(0, 5 − G)`, Euler h = 0.25 min. Reader: insulin strength 10–200 %, delay 0–40 min, meal size, glucagon on/off. Discover: default peak 7.7 at ~27 min, 5.0 at 2 h; 10 % ⇒ peak 8.8, 7.6 at 2 h, ~90 min above 7.8; 200 % + 40 min ⇒ 9.0 then 2.8; without glucagon it stays down. Link: PID step 1. Limits: not fitted, no incretins/glycogen/exercise; not diagnostic.
5. **发烧 / Fever** (`#ch5`). Law: fever is a moved set point, defended. Model: `dT/dt = u + load − ice − 0.01(T − 37)`, `u = clamp(0.1(Tset − T), −0.06, +0.04)`; Tset relaxes to its target with τ = 20 min; steady states solved by bisection. Reader: infection (target 39), antipyretic (target back to 37), ice, external heat load 0–10. Discover: feels cold while already at 38; fever settles at 38.8; ice only reaches 38.0 with heat production maxed; antipyretic ⇒ sweating; load 6 ⇒ 37.5, 8 ⇒ 39.0, 10 ⇒ 41.0 with sweating maxed (hyperthermia, same structure as ch3's cap). Limits: single temperature, set-point concept itself debated (Romanovsky 2004), rates illustrative.
6. **治疗窗 / Therapeutic window** (`#ch6`). Law: dosing aims to keep the level between useful and harmful. Model: quantal Hill curves effect `1/(1+(0.8/C)³)`, harm `1/(1+(5/C)⁴)`; window = [EC50 = 0.8, TC5 = 2.4]; TI = 6.25; time course from the ch2 model, 3 doses/day total, t½ = 8 h × slowdown, 6 days. Reader: split 1–4×/day, slowdown ×1–×3. Discover: once daily ⇒ 3.4/0.4, 53 % in / 30 % below / 17 % above (time shares by the midpoint rule on a 0.01 h grid over [120 h, 144 h); equals the closed form 52.7 / 30.0 / 17.3); 3× ⇒ 2.0/1.0 all inside; slowdown ×2 ⇒ first crosses at 24 h, plateau 2.4–3.4 all above. Limits: invented curves, no effect lag, interactions or cumulative toxicity.
7. **心脏的预算 / The heart's budget** (`#ch7`). Law: to hold one quantity, another swings. Model: demand `5 + 2·level` L/min; SV rises linearly to its max by level 5 (untrained 70→130 mL, trained 90→170 mL, trained values illustrative); HR target = demand/SV capped at `208 − 0.7·age`; HR follows with τ = 20 s (illustrative); live sim at 3× real time. Reader: level 0–10, age 20–70, fitness. Discover: lag after a step; rest HR 71 vs 56, level 6 131 vs 100; HRmax 194 at 20, 166 at 60; at 60 untrained max CO 21.6 < 25 needed (short 3.4). Links: blood-circulation steps 3–4. Limits: no filling-time drop, blood pressure, redistribution, lungs.
8. **抗生素 / Antibiotics** (`#ch8`). Law: concentration selects; the band between MICs keeps resistant cells. Model: S and R strains, logistic growth r = 0.4/h, K = 10⁹; kill `0.6·C²/(MIC² + C²)` with MIC_S = 1, MIC_R = 8; immune `0.1·10³/(10³ + N)`; C from the ch2 model (every 8 h, t½ 4 h); a strain below 1 cell is gone; start 10⁸ S, 10² R. Reader: dose per administration (0–48 × MIC_S), course 1–10 days. Discover: 4× ⇒ R overtakes on day 1.3, S gone day 3.3, ends resistant; 24× ⇒ cleared day 3.3; 16× ⇒ R overtakes day 2.6, cleared day 6.4 if continued, resistant if stopped at day 6; 24× for 3 days ⇒ sensitive relapse. Prose labels: 较有把握 (sub-MPC concentrations select resistance), 有争议 (Llewelyn 2017 BMJ vs critics), 本页不回答 (course length for a real infection). Limits: one site, no commensals, no gene transfer, invented parameters.
9. **群体免疫 / Herd immunity** (`#ch9`). Law: Re < 1 ⇒ the outbreak dies; immunity pushes Re below 1. Model: Reed–Frost chain binomial on N = 1200, three index cases, seeded RNG, one generation per 0.6 s; deterministic final size `z = (1 − v)(1 − e^{−R₀z})`; threshold `1 − 1/R₀`. Reader: R₀ 1–18, coverage 0–99 %, reseed. Discover: R₀ 3, v 0.5 ⇒ Re 1.5, ~29 % infected; threshold 67 %; near the threshold outcomes split by luck; measles 12–18 ⇒ 92–94 %. Link: public-health step 0. Limits: homogeneous mixing, perfect lasting immunity.
10. **推它之前，先问三个问题 / Three questions** (`#ch10`). No model. How does it leave? Who corrects it, how fast and how hard? Where is the window? Then four things the reader can now reason about, a one-paragraph synthesis and 2–4 related links.

Reuse of earlier models by name: ch2 (bucket), ch3 (bucket with a capped hole), ch5 (ch3's cap), ch6 (ch2 model), ch7 (ch4 structure), ch8 (ch2 model), ch9 (ch1 balance).

## Real-world figures and sources (checked 2026-11-11)

| Figure in the page | Source actually checked |
| --- | --- |
| Steady state after ~4–5 half-lives; most drugs first-order, ethanol zero-order | StatPearls, "Steady State Concentration" (NBK553132) and Hallare & Gerriets, "Elimination Half-Life of Drugs" (StatPearls, 2025, PMID 32119385) – abstracts via Europe PMC and search excerpts. The 97 % itself is arithmetic (1 − 2⁻⁵). |
| Ethanol: ADH Km 2–10 mg/100 mL; elimination 10–35 mg/100 mL/h, 15 a good average for moderate drinkers; faster in heavy drinkers | Jones AW. Evidence-based survey of the elimination rates of ethanol from blood with applications in forensic casework. *Forensic Sci Int* 2010;200:1–20. doi:10.1016/j.forsciint.2010.02.021 (abstract read via Europe PMC). Also Jones 2016, *Acad Forensic Pathol*, doi:10.23907/2016.007: normal 0.10–0.25 g/L/h; ethanol distributes in total body water (50–60 % of body weight). |
| 10 g pure alcohol per drink (international standard in WHO AUDIT) | WHO AUDIT manual definition as quoted in the US AUDIT 2017 adaptation (14 g US vs 10 g international) and WHO's AUDIT page; checked via search excerpts, not the manual PDF itself. The page's "20 mg/100 mL per drink for a 70 kg adult" is my own order-of-magnitude arithmetic (10 g ÷ ~42–50 L body water) and is labelled 示意. |
| Fasting glucose normal ≤ 99 mg/dL; OGTT 2 h normal < 140 mg/dL, prediabetes 140–199, diabetes ≥ 200 mg/dL (11.1 mmol/L); low < 70 mg/dL; 3.9–5.5 mmol/L | CDC, "Diabetes Testing" (cdc.gov/diabetes/diabetes-testing; reviewer re-read the page 2026-11-11) and CDC "Low Blood Sugar (Hypoglycemia)". mmol/L conversions are ÷18. |
| Public advice on antibiotics: "take them exactly as prescribed", ask a healthcare professional with questions | CDC, "Healthy Habits: Antibiotic Do's and Don'ts" (cdc.gov/antibiotic-use/about), via search excerpt 2026-11-11 (page itself not opened). |
| Core temperature ~37 °C, daily variation ~0.5 °C; fever raises the hypothalamic set point via pyrogens | Balli S, Shumway KR, Sharan S. "Physiology, Fever". StatPearls 2023 (PMID 32966005), abstract. |
| Oral temperature range 35.7–37.4 °C (mean ± 2 SD), 36 studies | Geneva II et al. Normal Body Temperature: A Systematic Review. *Open Forum Infect Dis* 2019;6:ofz032. doi:10.1093/ofid/ofz032. |
| Antipyretics act by inhibiting COX and lowering hypothalamic PGE2 | Zampronio AR et al. *Temperature* 2015, doi:10.1080/23328940.2015.1102802; Young PJ, Saxena M. *Crit Care* 2014;18:206, doi:10.1186/cc13773 (search excerpts). Set-point concept questioned: Romanovsky AA. *Am J Physiol Regul Integr Comp Physiol* 2004, doi:10.1152/ajpregu.00068.2004 (title/abstract only). |
| SV ~70 mL (55–100); resting HR 60–100; CO mean 5.25 L/min (4–8); exercise ~19.5 L/min (HR 150 × SV 130), 4–5× rest | OpenStax *Anatomy and Physiology 2e*, §19.4 Cardiac Physiology (page fetched). |
| HRmax ≈ 208 − 0.7 × age (meta-analysis of 351 studies), better than 220 − age in older adults | Tanaka H, Monahan KD, Seals DR. *J Am Coll Cardiol* 2001. doi:10.1016/s0735-1097(00)01054-8 (abstract). |
| Mutant selection window; observed in rabbits | Drlica K, Zhao X. *Clin Infect Dis* 2007, doi:10.1086/511642; Cui J et al. *J Infect Dis* 2006, doi:10.1086/508752 (abstracts). |
| "Complete the course" lacks evidence; longer courses raise resistance risk; critics say evidence for shortening is insufficient | Llewelyn MJ et al. The antibiotic course has had its day. *BMJ* 2017;358:j3418, doi:10.1136/bmj.j3418. Full text was blocked (403); the claims are from search excerpts and press coverage of the article, and the critique from published responses summarised in the same search. |
| Measles R₀ often cited 12–18; true range wider | Guerra FM et al. *Lancet Infect Dis* 2017, doi:10.1016/s1473-3099(17)30307-9 (abstract). Threshold 92–94 % is 1 − 1/R₀. |
| Herd immunity threshold concept | Fine P, Eames K, Heymann DL. "Herd immunity": a rough guide. *Clin Infect Dis* 2011, doi:10.1093/cid/cir007 (abstract). |

Model parameters not in this table (glucose dynamics, thermoregulation gains, trained stroke volume, HR time constant, all antibiotic parameters, dose–response curves) are illustrative and the page says so where they appear.

## First appearance of terms

半衰期 (ch1 forward ref, defined ch2) · 一级动力学 ch1 · 平台 ch2 · 零级动力学 ch3 · 胰岛素/胰高血糖素/负反馈 ch4 · 增益/延迟 ch4 · 设定点/前列腺素 E2 ch5 · 高热 ch5 · 剂量—反应曲线/治疗窗/治疗指数 ch6 · 心输出量/每搏量 ch7 · 最低抑菌浓度 (MIC)/突变选择窗 ch8 · R₀/阈值 ch9.

## Checked / not checked

Checked:
- `node biology/body/body-in-balance/tests/models.cjs`: every number the prose states is reproduced by `models.js` and the prose string is asserted to contain it; default control values match the states the prose describes; all placeholders are supplied; no Chinese text outside copy.zh.js except the 「中」 language button.
- `ESSAY_BASE_URL=http://127.0.0.1:18882 node …/tests/browser.cjs`: zh load with no errors (the 404 for the absent copy.en.js is ignored), no overflow at 1280/390/320, all controls ≥ 48 px, language toggle with copy.en.js absent, each model driven once, reduced motion.
- `tests/canvas-text-overlap.cjs --sweep` passes, but it does not scroll, and this page only draws canvases that are on screen, so it sees few states. A section-by-section sweep (scroll each figure into view, 11 positions per slider, 6×6 slider pairs, every button/radio/checkbox; normal and reduced motion; 1280/390/320) was run from the scratch directory.
- Screenshots of every chapter at 1280, 390, 320 and reduced motion were looked at.

## Review 2026-11-11

Reviewer: Claude Code (claude-opus-5-5). Verified-By scope: read the page in zh at 1280 as a reader; checked every prose number against `tests/models.cjs` (it derives them from `models.js`); recomputed by hand or independent script the ch2 double-up peak (2.49), the ch6 once-a-day time shares (closed form), the ch9 final size (29 %), the ch5 fever and ice steady states and the ch3 Widmark arithmetic (10 g ÷ ~48 L ≈ 21 mg/100 mL); drove every control to its extremes in zh and en and read each live sentence; read the whole English copy; English layout at 1280/390/320.

Sources re-opened by the reviewer: Geneva 2019 (oral range 35.73–37.41 °C, 36 studies; publisher page); OpenStax A&P 2e §19.4 (SV 55–100 mL, CO 5.25, 4.0–8.0 L/min, HR 60–100, exercise ≈ 19.5 L/min, 4–5×); Jones 2010, Tanaka 2001 and Guerra 2017 abstracts (Europe PMC): all as quoted; CDC "Diabetes Testing" (OGTT 2 h: < 140 normal, 140–199 prediabetes, ≥ 200 diabetes). BMJ 2017 full text still blocked (403); its content was cross-checked against press coverage, which also reports the authors called for trials and that CDC/PHE public advice became "take exactly as prescribed".

Changed:
- Model: ch6's last-day time shares double-counted the dose at 144 h and accumulated float drift; now a midpoint rule on a 0.01 h grid over [120, 144) h, matching the closed form. Prose 52/30/18 → 53/30/17; the test pins these and checks them against the closed form.
- Health framing: the opening note now also covers drinking and says model times (alcohol clearance, crossing an upper limit) are properties of toy models, not predictions. Ch2's label rules are explained "in terms of the model", with what to do after a missed dose deferred to the label and a doctor or pharmacist. Ch3's readout and live sentences say "in this model"; ch3's limit adds that the model cannot judge fitness to drive; ch10.c2 no longer reads "how long to wait after drinking". Ch8's "finish the course" paragraph now says the debate is about how future courses are set, not when a patient stops, and gives the CDC's public message. Ch4 no longer presents the weak-insulin run as diabetes: it states the CDC thresholds and that the model's worst two-hour value over all slider states is 9.1 (pinned). Ch7 notes HRmax is a population average, and that the model's untrained 20-year-old reaches 25 L/min, more than the textbook's 19.5.
- Live sentences wrong in some states: ch2 double-up before the plateau said "higher by −19 %" (new sentence); ch5 with ice after an antipyretic said the thermometer was rising (new "below set point" sentence); ch9 at Re = 1.00 said "more than 1" (new critical sentence); ch4 small meal with weak insulin said "cleaned up neatly" with 6.6 at 2 h (new "slow return" sentence); ch6 showed "hour 0" (now "with the first dose").
- English: bacteria counts as "1.0 × 10⁹" (zh 万/亿) instead of "10^8.9"; plurals (1 drink, 1 day, "doses"); site page titles match pages.config.js (Feedback Control, Enzymes, Blood Circulation, Public Health; zh "反馈控制"); button names quoted in how-lines match the buttons; imperative "keep taking doses" sentences reworded; fitness buttons "Untrained/Trained"; shorter "How you feel" values; toggle gets a divider.
- Tests: models.cjs checks copy.en.js has the same keys, placeholders and numbers as copy.zh.js; browser.cjs runs layout, clipped-text and target checks in both languages and fails on any CJK text, aria-label, title or canvas string in English mode except the 中 button.

Not checked by the reviewer: screen-reader output; the zh canvas sweep after these changes (no canvas drawing code changed; the en section sweep passed, 14 633 states); the CDC antibiotic page itself (search excerpt only); the WHO AUDIT 10 g definition.

Not checked:
- The canvas sweep in zh was run by the builder before the review; the reviewer ran it in en only.
- The BMJ 2017 full text and the WHO AUDIT manual were not read directly (see table).
- Screen-reader output was not listened to; only accessible names and `aria-live` regions were checked in the DOM.
- The builder's list above predates the independent review; see "Review 2026-11-11".

## Safety reading, 2026-12-24

No doctor has reviewed this page. The first screen now says so (key `hero.nodoc`, the same sentence on every medical page).
- Chapter 5, heat stroke (`ch5.heat`): nhs.uk/conditions/heat-exhaustion-heatstroke (28 May 2026).

## Status 2026-12-25 (popular science only)

Health and medicine on this site is explained and reported, never advised on. Earlier notes in this file that ask for advice, triage or a doctor's reading no longer apply. Heatstroke is now in the words of the NHS (reviewed 28 May 2026), without our own first aid; a missed dose is explained, not advised on.

Verified-By: Claude Code (claude-opus-5-6), the agent that made these changes; no doctor has checked the page.

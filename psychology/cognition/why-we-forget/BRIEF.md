# BRIEF · why-we-forget 背过的东西为什么会忘，怎样才记得住

- Built-By: Claude Code (claude-opus-5-5), essay batch 3, 2026-11-11
- Verified-By: self-check (node model/prose test, browser test, canvas text sweep, screenshots at 1280/390/320 and reduced motion); not independently reviewed (pending)
- category `psychology`, subtopic `cognition` (认知 / Cognition, existing), stage `senior`
- Format: one long interactive essay modelled on `biology/body/body-in-balance/`. No `lesson-shell.js`, no provenance label.
- Files: `index.html`, `copy.zh.js` (all visible text), `models.js` (UMD, `window.ForgetModels`), `app.js` (wiring, drawing, i18n, IntersectionObserver gating), `REGISTRY.json`, `tests/models.cjs`, `tests/browser.cjs`. `copy.en.js` is not written; the page loads it if present and falls back to zh key by key. No Chinese in app.js / models.js / index.html except `<title>`, meta description and the 中 button (checked by `tests/models.cjs`).

## The one question

Why does what you studied fade, and what actually makes it last? The essay answers in four parts: the shape of forgetting (ch1–2), spacing and how long the gap should be (ch3–4), what a spacing schedule costs (ch5–6), retrieval and the misleading feeling of fluency (ch7–8), followed by a robustness table (ch9) and three questions (ch10). It does not promise outcomes or recommend a product.

## Chapters (model · standard result · measured or modelled)

1. **遗忘的形状** — two-parameter exponential `A·e^{−kt}` vs power `μ·t^{−a}` (t in s) fitted by least squares to the four savings curves of Murre & Dros 2015 Table 3 (Ebbinghaus 1885, Mack 1991, Seitz 1991, Dros 2015). μ/A solved exactly, shape by log-grid + golden section. Our power fits reproduce Table 5 (Ebbinghaus μ 1.39, a 0.130). Power wins on all four; best-exp SSD / best-power SSD = 1.2 (Dros) to 24 (Ebbinghaus). Data measured; fits are ours.
2. **很多条指数的平均** — gamma mixture of exponentials, mean = `(1 + t/β)^{−α}` exactly (Laplace transform), CV = 1/√α. Illustrative: no fitted parameters; the reader sets mean half-life and CV. Links the FSRS decay 0.1542 to CV ≈ 2.5.
3. **分开比挤在一起好** — ACT-R activation with activation-dependent decay (Pavlik & Anderson 2003, Eq. 1–4; parameters a 0.167, c 0.232, s 0.252, τ −0.669, h 0.031 from their Table 1). Modelled. Default: 4 practices daily vs 30 s apart, test at 7 days → 0.31 vs 0.10; at 5 min 0.76 vs 0.82.
4. **隔多久最好** — Cepeda et al. 2008: tested best gaps 1/11/21/21 d, spline optima 3/8/12/27 d (43/23/17/8 % of RI), gains 10/59/111/77 % (text); fitted surface `A(bt+1)^{−R}`, `A = p + (1−p)e^{−ag}`, `R = 1 + c(ln(g+1) − d)²` (b .011, p .760, a .017, c .092, d 3.453) — the "1 + c" reading reproduces their 350-day optimum of 23.6 d ≈ 7 %. Fig. 3a points digitized by me (±0.02); they reproduce the published gains within 4 points and the tested best at every RI. ACT-R from ch3 run on the same design gives optima at 41–53 % of the RI (does not shrink like the data, as the paper also reports).
5. **越复习，间隔越长** — FSRS-6 with py-fsrs defaults (21 params, w20 = 0.1542): `R = (1 + F·t/S)^{−w20}`, interval `S/F·(r^{−1/w20} − 1)` rounded. Modelled. 90 % → reviews on days 2, 13, 59, 222; 97 % → nine reviews.
6. **记得越牢，复习越多** — FSRS-6 Monte Carlo (mulberry32, seed 7), 3 years. Modelled. 20/day, 90 %: ~150/day end of year 1, ~220 end of year 3, 95 % known; 97 %: ~310/day, year-1 total 2.3×, 99 % known.
7. **考自己** — Roediger & Karpicke 2006 Exp. 1 (81/75, 54/68, 42/56 %) and Exp. 2 (5 min 83/78/71, 1 week 40/56/61 %; 14.2 vs 3.4 reads; 52/28/14 % forgotten). Measured; shown as data only. Rowland 2014 g = 0.50 [0.42, 0.58], 61 studies, 159 effects, ≥1 d 0.69, <1 d 0.41.
8. **觉得会了 ≠ 记住了** — R&K Exp. 2 predictions 4.8/4.2/4.0 vs 40/56/61 %; Kornell & Bjork 2008 Exp. 1a .61 vs .35, 78 % better spaced, 78 % judged massed as good or better; combined 85 % / 83 %. Measured.
9. **可靠程度表** — eight findings with evidence, effect-size range and a confidence tag (很有把握 / 较有把握 / 一半一半 / 只当示意). Donoghue & Hattie 2021 Table 1: distributed practice d 0.85 (150 effects), practice testing 0.74, rereading 0.47.
10. **三个问题** — no model.

## Sources

| Source | Read | Used for |
|---|---|---|
| Murre & Dros 2015, PLoS ONE 10: e0120644 | full text (Europe PMC) | Table 3 data, Table 5 fits, AIC 1.5, the "boost" at 1–2 days, serial-position averaging |
| Ebbinghaus 1885; Heller, Mack & Seitz 1991 | via Murre & Dros only | data columns |
| Pavlik & Anderson 2003, ICCM 177–182 | full text | ACT-R equations and parameters |
| Pavlik & Anderson 2005, Cognitive Science 29 | **abstract only** | cited, no numbers taken |
| Cepeda et al. 2006, Psych. Bulletin 132 | **abstract only** | 184 articles / 317 experiments / 839 comparisons |
| Cepeda et al. 2008, Psych. Science 19 | full text | all ch4 numbers, surface, Fig. 3a points, "too short costs more" |
| FSRS-6: awesome-fsrs wiki "The Algorithm"; py-fsrs source | full text / code | ch5–6 model and defaults |
| Woźniak, Gorzelańczyk & Murakowski 1995 | **abstract only** | "two components of long-term memory" |
| Roediger & Karpicke 2006, Psych. Science 17 | full text | ch7–8 data |
| Kornell & Bjork 2008, Psych. Science 19 | full text | ch8 data |
| Rowland 2014, Psych. Bulletin 140 | full text | ch7 meta-analysis |
| Yang et al. 2021, Psych. Bulletin 147 | **abstract only** | 222 studies, 48,478 students, g ≈ 0.50 |
| Karpicke, Butler & Roediger 2009, Memory 17 | **abstract only** | 177 students, rereading common |
| Verkoeijen & Bouwmeester 2014, Front. Psychol. 5 | **abstract only** | replication of K&B Exp. 2 |
| Donoghue & Hattie 2021, Front. Educ. 6: 581216 | full text (Table 1) | d values and effect counts |
| Dunlosky et al. 2013, PSPI 14 | **abstract only** + Donoghue & Hattie's account | high/low utility ratings |

Removed during writing because I could not verify them: learning styles, "10 % of the brain", a Bjork storage/retrieval-strength claim, Adesope et al. 2017 g = 0.61.

## Tuned or assumed (not sourced) — labelled on the page

- ch2: half-life and CV are reader controls, not estimates.
- ch3: one practice = one encoding; "massed" = 30 s apart; the 5-minute test point; the h-scaling applied to every interval ≥ 1 hour (the model's session simplification).
- ch4 ACT-R overlay: Cepeda's design encoded as 3 encodings 20 s apart in session 1 and 2 in session 2 (my choice).
- ch5–6: Good/Again only, no same-day steps, no fuzz; first rating Good; cards never retire; seed 7; reviews of a lapse treated per FSRS forget-stability. The defaults' training data were not checked.
- Fig. 3a points are my digitization.

## Tests

- `node psychology/cognition/why-we-forget/tests/models.cjs` — every prose number recomputed from models.js or the transcribed data and found in copy.zh.js; power fits vs Table 5; digitized points vs published gains and tested best; surface optimum 23.6 d; "too short costs more" checked on the surface and the points; every live-sentence branch reached by sweeping the controls (27 templates) with placeholders filled and its claim checked; CJK check on code files.
- `ESSAY_BASE_URL=http://127.0.0.1:18967 NODE_PATH=~/Documents/integ-life/integ-games/node_modules node psychology/cognition/why-we-forget/tests/browser.cjs` — zh at 1280/390/320, a stand-in English copy (served as copy.en.js) to catch Chinese coming from code and test layout with other text, the real toggle without copy.en.js, on-screen drawing, keyboard and focus ring, every figure's key numbers, reduced motion.
- `CANVAS_BASE_URL=http://127.0.0.1:18967 node tests/canvas-text-overlap.cjs --sweep psychology/cognition/why-we-forget/`

## Not checked

English copy (not written). The papers marked abstract-only above. Whether FSRS defaults generalize to any one learner. No independent review yet.

## Round 3 finish (2026-12-02)

Finisher: Claude Code (claude-opus-5-5), ruling TASK-graph-r3.md §3.B6. zh only; English left to the translator. Still old format (no page.json): `scripts/convert-essay.cjs` needs `copy.en.js` and a live page, so conversion comes after translation, at registration.

### Sources: the seven abstract-only papers

| Paper | Now | Result |
|---|---|---|
| Cepeda et al. 2006, Psych. Bull. 132 | PDF opened (a gwern.net mirror; the eScholarship link returned HTML); only its first page, which carries the abstract, was read | 184 articles / 317 experiments / 839 assessments, and "optimal ISI grows with RI", confirmed. The footer says so. |
| Yang et al. 2021, Psych. Bull. 147 | full text (a gwern.net mirror of the published PDF; moderator table and results) | **Corrected.** g = 0.499 is against *all* controls. Against restudy g = 0.330, no/filler activity 0.610, elaborative strategies 0.095 (n.s., p = .062). Feedback 0.537 vs none 0.374. ch7.p5 and ch9.r5.s now say this; before, the page read as if 0.50 were test vs reread. |
| Karpicke, Butler & Roediger 2009, Memory 17 | full text (Table 1) | 177 students, confirmed. Added to ch8.limit: 84% list rereading, 55% rank it first, 11% (19/177) practise retrieval. |
| Verkoeijen & Bouwmeester 2014, Front. Psychol. 5:259 | full text | Replicates K&B **Exp. 2**, N = 123 MTurk: hit rate spaced 0.75 vs massed 0.66, d = 0.37 (original 0.41). Afterwards 71% still said massed taught them most. Added to ch8.limit. |
| Woźniak, Gorzelańczyk & Murakowski 1995, Acta Neurobiol. Exp. 55:301–305 | full text (ane.pl, CC BY) | Defines R (probability a trace can be invoked) and S (sets the rate R declines, hence the interval). The ch5.p1 lineage claim stands. |
| Dunlosky et al. 2013, PSPI 14 | abstract (still) | The abstract states the high/low utility ratings (practice testing and distributed practice high; rereading and highlighting low), and ch9.p2 claims only that. The footer says abstract only. |
| Pavlik & Anderson 2005, Cogn. Sci. 29 | abstract (still) | Cited only as the journal version; no number on the page comes from it. The footer says abstract only. |

Also checked:
- **Cepeda et al. 2008, published PDF.** Spline optima 3/8/12/27 d (43/23/17/8%), gains 10/59/111/77%, overall d = 1.1 (ch9.r3.s), per-cell n 23–79, the surface parameters, "23 days, 7%", and "too short costs more".
- **py-fsrs v6.3.4 (2026-11-29).** Its defaults and update formulas are identical to models.js. Dated in ch5.limit: still FSRS-6; srs-benchmark lists FSRS-7; w20 = 0.1542 is a default that FSRS-6 optimises per user.

Still unverified:
- Which data trained the FSRS-6 defaults.
- The Fig. 3a points are a digitisation, as before.

### Models

Re-derived independently in Python from the papers' equations (`.agent/graph-r3/b6-forget/rederive.py`). Everything matches:
- Murre & Dros fits: Ebbinghaus power μ 1.394, a 0.130, SSD ratio 23.8; ratios 1.18–23.8 across the four data sets.
- Gamma mixture closed form, checked by numerical integration: 4.6% / 33%; CV ≈ 2.55 for 0.1542.
- ACT-R: 0.31 / 0.10, 0.76 / 0.82, d4 0.281 / 0.411; best gaps 10 min / 2 d / 14 d.
- Cepeda surface optima: 4.96 / 13.1 / 17.1 / 23.58 d.
- FSRS review days 2, 13, 59, 222 and the nine at 97%.
- ch6 Monte Carlo on the page's 30-day window: 148 → 224 a day; 314 at 97%; year-1 total ×2.26; 95.3% vs 98.6% known.

No model bugs. One narration fix: at small CV (e.g. half-life 1 d, CV 0.1–0.5) `ch2.say.some` printed "<0.1% vs <0.1%" while claiming a growing gap, and its 10^−α tail claim does not apply inside 30 days when α is large.
- A new `ch2.say.same` branch now handles the case where the two printed values are equal.
- `ch2.say.some` now says the tail law holds "远远超过 β 天以后", and shows β.

### Other changes
- **R&K 2006 Exp. 2 labels (correction).** The Method, read in full this time, says each period lasted 5 min and Table 1 gives the reads: SSSS read the passage 14.2 times in total, about 3.5 per period.
  - The page had called the conditions 读四遍 / 读三遍考一次 / 读一遍考三次, and the hero said 连读四遍. That contradicted its own 14.2.
  - They are now 读四段 / 读三段考一次 / 读一段考三次, defined in ch7.p2 as four 5-minute periods of about 3.5 reads each.
  - The hero now reads 用四段 5 分钟…反复读了约 14 遍.
  - Exp. 1 is now "每篇先读 7 分钟" (its periods were 7 min), and the label 再读一遍 is now 再读.
  - The `illusion-of-learning` REGISTRY desc was changed in both languages.
  - A test bans the old labels in hero, ch7, ch8 and dg6. The translator should not render the labels as "read four times".
- **记忆半衰期.** The page's own uses of 半衰期 became 记忆半衰期 (ch1 slider output, ch2 control, prose and sentence). The bare term appears only inside the drug page's chapter title “半衰期和平台”. A test enforces this.
- **Two new ch2 paragraphs.**
  - p5: the mixture read as a Lomax lifetime distribution, a long tail; the mean lifetime is infinite when CV > 1. Tested numerically.
  - p6: machine forgetting as an analogy (cache replacement, Redis LFU decay, fast-weight capacity, the Gated DeltaNet decay gate).
- **Other added passages.**
  - ch8.p4 gains a sentence on Goodhart.
  - New ch8.p5 explains judging "I know it" through signal detection, labelled as an analogy.
  - ch9.p1 now covers why findings fail to replicate (small samples, multiple comparisons, regression, p values).
  - ch10.q3 gains a bandit analogy, labelled as one.
- **Seven static diagrams.** All are inline SVG in index.html, with keys `dg1.*`–`dg7.*` in copy.zh.js:
  - dg1: the savings method.
  - dg2: fast items vanish first.
  - dg3: ACT-R traces, massed vs daily; its numbers are pinned to models.js.
  - dg4: the Cepeda design.
  - dg5: the FSRS loop.
  - dg6: the R&K Exp. 2 conditions; its 1-week numbers are pinned.
  - dg7: the K&B massed vs interleaved design.
- **REGISTRY.json.**
  - `learning-research-robustness` removed (ch9 is not registered).
  - 半衰期 / half-life replaced by 记忆半衰期 / memory half-life.
  - relatedPages is unchanged; the new links become edges through the link scan at registration.

### Tests
- `node psychology/cognition/why-we-forget/tests/models.cjs`: **17669/17669 checks passed; 28 sentence templates reached**. The new checks cover:
  - Yang, Karpicke and V&B numbers;
  - the R&K "四段" labels;
  - the 记忆半衰期 rule;
  - every href resolving to a file and anchor;
  - every index.html key existing;
  - at least 6 diagrams, their numbers and 示意 captions;
  - the ch2 Lomax claim;
  - the ch2 sentence branches.
- **`tests/browser.cjs`**, run through `.agent/graph-r3/b6-forget/run-browser.cjs`, whose in-process server exits with the test: **PASS**. Three changes to it:
  - A `diagrams()` check (STANDARD §4a) now runs in zh at 1280/390/320, and in en automatically once `copy.en.js` exists.
  - The Lorem-ipsum stand-in run no longer judges SVG labels, which cannot wrap; the real English is checked instead.
  - The raw-key regex no longer flags numeric labels such as "0.10".
- `node tests/google-analytics.cjs` passes.

### Notes for the team lead
- One in-place rewrite of copy.zh.js (seven footer strings) was done with a `python3` script rather than the Edit tool. Each replacement was asserted unique, and the diff is in git.
- Scratch to delete: `/tmp/agent-tasks/b6-forget/` (downloaded PDFs, extractor). Inside `.agent/graph-r3/b6-forget/`, `rederive.py`, `smoke.cjs` and `run-browser.cjs` are worth keeping, and the `*.png` screenshots can go.

### Final concept list (8, all on this page)
`forgetting-curve` #ch1, `mixture-of-exponentials` #ch2, `spacing-effect` #ch3, `optimal-review-gap` #ch4, `spaced-repetition-schedule` #ch5, `review-workload` #ch6, `testing-effect` #ch7, `illusion-of-learning` #ch8. Ch9 stays unregistered.

Alias moves for the registrar:
- Remove 遗忘曲线 / forgetting curve from live `working-memory-attention`; it now belongs to `forgetting-curve`.
- 半衰期 / half-life stays with `drug-half-life-plateau`.

### Edges (as ruled)
```
working-memory-attention>forgetting-curve:foundation
exp-log>forgetting-curve:foundation
forgetting-curve>mixture-of-exponentials:foundation
mixture-of-exponentials>fat-tails-levy-stable:connection
forgetting-curve>spacing-effect:foundation
spacing-effect>optimal-review-gap:foundation
optimal-review-gap>spaced-repetition-schedule:application
spaced-repetition-schedule>review-workload:foundation
forgetting-curve>testing-effect:connection
testing-effect>illusion-of-learning:foundation
signal-detection-theory>illusion-of-learning:connection
drug-half-life-plateau>forgetting-curve:connection
```

### Must-links
All are relative `<a href>`, because old-format copy does not process `[[...]]`. At conversion, turn them into `[[slug#anchor|text]]`:
- `working-memory-attention`: ch1.p1, ch10.links (../memory-attention/)
- `signal-detection-theory`: ch8.p5, ch10.links (../signal-detection/#step3)
- `exp-log`: ch1.p4, ch10.links (#step2)
- `drug-half-life-plateau`: ch1.p4, ch10.links (body-in-balance#ch2)
- `mean-vs-median-long-tail`: ch2.p5 (numbers-lie#c8)
- `fat-tails-levy-stable`: ch2.p5 (random-walks#ch5)
- `regression-to-the-mean`, `small-sample-variability`, `multiple-comparisons`: ch9.p1 (numbers-lie#c1, #c2, #c4)
- `hypothesis-testing`: ch9.p1
- `cache-replacement`: ch2.p6 (how-cpu-caches-work#ch4)
- `redis-approx-lru-morris-lfu`: ch2.p6 (how-redis-answers-in-microseconds#ch8)
- `fast-weight-capacity`, `gated-deltanet-forgetting`: ch2.p6 (how-hybrid-attention-remembers#ch3, #ch5)
- `bandit-arms`: ch10.q3 (#step2)
- `goodharts-law`: ch8.p4 (numbers-lie#c9)

No unregistered drafts are mentioned in plain text. C5's future decay concept is not mentioned; when it goes live, the registrar may point 记忆半衰期's neighbourhood at it.

### Next
Haiku translation into `copy.en.js`, which must cover the new `dg*`, `ch2.p5`, `ch2.p6`, `ch8.p5` and `ch2.say.same` keys. Then template conversion and an independent review, which should read ch7–ch9 first per the ruling.

## Status 2026-12-02 (reviewer)

- Verified-By: Claude Code reviewer (claude-opus-5-5). Scope: models re-derived, FSRS checked against py-fsrs source, seven sources spot-checked in full text, en vs zh for meaning, browser test updated and run.
- **Models.** FSRS-6 in models.js matches py-fsrs `scheduler.py` (main): the 21 defaults, the `_FACTOR` and `_DECAY` definitions, `R = (1 + F·t/S)^(−w20)`, `_next_interval` (rounded, at least 1), `_initial_difficulty`, `_next_difficulty` (mean reversion to an unclamped D0(Easy)), recall stability and forget stability (min of the long-term and short-term terms). An independent Python run gives R(S, S) = 0.9; review days 2/13/59/222 at 90% and nine at 97%; CV = 1/√0.1542 = 2.55; Cepeda surface optima 4.96/13.1/17.07/23.58 d (6.7% at 350 d). `tests/models.cjs` passes 17669/17669.
- **Sources (full-text PDFs).** Yang 2021 (g 0.499 [0.442, 0.557]; no/filler 0.610, restudy 0.330, elaborative 0.095 p = .062; feedback 0.537 vs 0.374; 222 studies, 48,478 students). Rowland 2014 (k = 159, g 0.50 [0.42, 0.58], <1 d 0.41, ≥1 d 0.69, publication bias). R&K 2006 (81/75, 54/68, 42/56; 14.2 vs 3.4 reads; 52/28/14%; Table 2 4.8/4.2/4.0). Cepeda 2008 (1,354 people, 26 combinations, 32 facts, 1/11/21/21, 3/8/12/27 = 43/23/17/8%, gains 10/59/111/77%, 23 d at 350 d, surface parameters, "too short costs more"). Kornell & Bjork 2008 (120 people; .61 vs .35 on the first test block; 78%/78%; 85%/83%). Dunlosky 2013 (practice testing and distributed practice high utility; rereading and highlighting low). All confirmed.
- **Fixes, zh.** ch8.p3 said 每人看 6 幅; the paper has 6 paintings *per artist* (72 in total). Now 每位画家 6 幅.
- **Fixes, en.**
  - The R&K Exp. 2 labels had been translated as "read four times / read three, test once / read once, test three times", which the finisher had warned against. They are now "4 reading sessions / 3 reading + 1 test / 1 reading + 3 tests" in ch7.p2, ch7.cond.*, ch7.say.e2.*, ch7.p3, ch8.say.rk, ch8.p2 and dg6.aria. The dg6 labels RRRR/RRRT/RTTT are now SSSS/SSST/STTT, matching the prose.
  - ch8.p4 said "reviewing later is better"; it now says "rereading wins on a test 5 minutes later", as the zh does.
  - ch8.p3 said "another 78%"; it now says "78% also", since it is the same participants. ".61 vs .35 on the first test" now reads "on the first block of test paintings"; ch8.say.kb now compares artists, not groups, because the design is within-subject.
  - "Spread coefficient" became "coefficient of variation". The tag "Half and half" became "Uncertain".
  - ch1.p5 had overstated "cannot be attributed to sleep"; it now says "cannot on this evidence". ch5.p1 now names Woźniak alone as the author of SuperMemo.
- **tests/browser.cjs.** The two no-copy.en.js checks now test the real English: html lang `en`, h1 and document.title from copy.en.js, no visible CJK, and h1 restored after switching back to 中. Run with `.agent/graph-r3/b6-review/run-browser-18994.cjs` (an unref'd in-process server on port 18994): PASS, including real-en diagrams at 1280/390/320.
- **Unchecked.** Which data trained the FSRS defaults. The Fig. 3a digitisation. Pavlik & Anderson 2005 (abstract only).

## Drawing repair, 2026-12-25

- **Chart labels at 320 px in English (app.js only).** The canvas sweep found 9 places on the learning chart (`jlCv`) where condition names ran into each other or out of the canvas, or the title of the vertical axis did. Long names now break into lines by measured width, and a long axis title starts further left. On the recall chart the English tick "After 1 week" was left out at 320 px; the ticks now use two rows when they don't fit in one. No text and no numbers changed; no content review was done.

# 有限制的时候，怎么找到最好的 / The Best You Can Do Under Constraints — builder notes

Brief: specs/essay-briefs/TASK-graph-r3.md §4 C3. Template essay (content.zh.md + page.json "layout"), draft (no "status").

## Status 2026-12-02 (writer)

Writer: Claude Code (claude-opus-5-5), from scratch, 2026-12-02.

**Built.** 8 chapters, one concept each (rule 3; the 8th is the frontier), every chapter with a lab; 7 generated
inline-SVG diagrams (tools/diagrams.cjs, declared in page.json generators): dg-tangent, dg-vertex, dg-bnb drawn from
models.js; dg-chord, dg-kkt, dg-dual, dg-noise schematic (captions say 示意). content.en.md is a Chinese copy with English
front matter and hero heading only (tools/make-en-stub.cjs; page.json "languages": {"en": "stub"}). Haiku translates it
later; give it `.agent/graph-r3/c3-optim/label-budgets.txt` (the --print-budgets listing) with the Markdown. Remove the
"languages" field and delete tools/make-en-stub.cjs when the translation lands.

| ch | concept id | model (models.js) |
|---|---|---|
| 1 | `convexity-local-global` | gradient descent with Armijo backtracking; Boyd–Vandenberghe's convex exp-sum example (closed-form minimum) vs a bowl with three Gaussian wells; 10 × 10 scatter of starts clustered by end point; Hessian eigenvalues |
| 2 | `lagrange-multiplier-shadow-price` | Cobb–Douglas Q = 5x^0.6y^0.4 under a budget 30x + 20y = 600; tangency, λ = ∂Q*/∂I, MC = 1/λ; lab draws both gradients as pixel-space normals |
| 3 | `kkt-active-constraints` | same shop plus caps x ≤ X, y ≤ Y; active-set enumeration with KKT sign checks; λ, μx, μy |
| 4 | `linear-programming-vertices` | own dense two-phase simplex (Dantzig entering rule, Bland after 20 degenerate pivots, artificials driven out), duals from B⁻¹; bakery LP (flour 2x+y ≤ 100, oven x+y ≤ 60, hands x+3y ≤ 150, profit 30x+40y) |
| 5 | `lp-duality` | bakery dual solved by the same simplex (strong duality); four-plant dispatch LP (nuclear 8 GW/40, coal 20/300/0.9 t, CCGT 12/450/0.4 t, peaker 6/700/0.55 t) with an optional carbon cap; price = dual of the balance row, carbon price = dual of the cap; price range by one-sided differences at steps |
| 6 | `stochastic-gradient-noise` | minibatch SGD (with replacement) on a 2-parameter least-squares problem (N = 1,000, κ ≈ 10); EXACT expected excess loss from the first/second-moment recursion using the data's 3rd/4th moments; steps-to-target (0.002) with the best of 16 step sizes per batch; floors |
| 7 | `integer-programming-hardness` | 0-1 knapsack, depth-first branch and bound with the Dantzig fractional (LP) bound; uncorrelated vs strongly correlated items (v = w + 10); node counts n = 5…34 |
| 8 | `optimisation-frontier` | log-barrier method on the bakery LP: Newton with backtracking (full steps once the decrement < 1/4), central path t = 0.001·2^k; gap m/t |

**Checks (2026-12-02).**
- `node scripts/build-pages.cjs math/calculus/the-best-under-constraints` → `built …: 364 keys/lang, 8 chapters, 40 refs, 0 backlinking pages, 21 related, 84 bound numbers` (warnings: draft, en stub — expected).
- `--check` → `OK math/calculus/the-best-under-constraints: outputs match the sources`.
- `node …/tests/models.cjs` → `1414/1414 checks passed`. Pins: gradients/Hessians vs finite differences on both surfaces; convex minimum closed form, PSD Hessian on a grid, Jensen on 200 chords, 100/100 starts to one minimum; non-convex: 3 stationary PD minima, best basin = global by a 301² grid search; budget optimum vs brute force, λ = dQ*/dI; capOpt vs brute force on 7 settings with stationarity, signs, complementary slackness and μ/λ by finite differences; LP vs vertex enumeration (60 bakery objectives, 40 random LPs), strong duality, duals = d(obj)/db, complementary slackness, ≥/=/negative-b rows, infeasible/unbounded, Beale's cycling LP (optimum 1/20); dispatch vs merit order (8 demands) and vs a grid search with a cap (4 settings), price and carbon by finite differences, average abatement = carbon price; E[excess] recursion vs 600-run Monte Carlo means (4 settings, ±6 %), floors ∝ η/B, batch-curve shape; B&B vs brute force (24 instances), LP bound ≥ best ≥ rounded LP; barrier: Aᵀλ = c, gap = m/t, suboptimality ≤ m/t at 6 values of t, path ends at the simplex vertex; every prose binding pinned; prose literals tied to DEFAULTS; lab partial defaults; no CJK in code/partials; 32 must-link anchors present; no 贝尔曼/动态规划/Bellman/dynamic programming; C2 only in plain text; every binding used.
- `NODE_PATH=… node …/tests/browser.cjs` (own server on 19011, zh, 1280 and 390, drives every control, drags the ch1 landscape, checks 8 default readouts against the prose) → `18/18 browser checks passed`, no console errors. Diagram screenshots checked by eye at 390 (scratch: .agent/graph-r3/c3-optim/shots/).
- `node tests/google-analytics.cjs` → passed. page.json valid, no "status".
- Alias clash check (squash-normalised exact match of every id/title/alias against atlas/data.js, atlas/graph/aliases.json and all other REGISTRY.json files): 0 clashes (.agent/graph-r3/c3-optim/alias-exact.cjs).

**Sources and what was verified (fetched 2026-12-02 by a web-fetch sub-agent).**
- arXiv:2106.04756 (PDLP; v1 9 Jun 2021, NeurIPS 2021; 6.3× geometric-mean speed-up vs SCS on 383 MIPLIB-2017 LPs, unsolved 227 → 49).
- Google Research blog 2024-09-20 "Scaling up linear programming with PDLP" (Beale–Orchard-Hays Prize at ISMP July 2024; TSP-bound LPs up to 12 billion non-zeros; COPT 7.1 Jan 2024, HiGHS 1.7.0 Mar 2024).
- arXiv:2311.12180 (cuPDLP.jl, v1 20 Nov 2023; "comparable numerical performance … to Gurobi").
- arXiv:1906.01629 (Gasse et al., NeurIPS 2019); arXiv:2012.13349 (Nair et al., v1 23 Dec 2020; 2×–10× better primal-dual gap on all but one of six datasets).
- DeepMind blog 2023-12-14 on FunSearch (bin-packing heuristics with fewer bins than established heuristics). The Nature page itself was not reachable.
- github.com/NVIDIA/cuopt README ("near real-time solutions for large-scale LPs with millions of variables and constraints"; MIP in beta). The open-sourcing date was NOT confirmed, so the prose gives none.
- arXiv:1706.02677 (Goyal et al.; linear scaling rule verbatim; 8,192 batch, 256 GPUs, 1 hour); arXiv:1812.06162 (McCandlish et al., 14 Dec 2018; gradient noise scale predicts the largest useful batch).
- Wikipedia "Linear programming" and "Simplex algorithm": Dantzig 1947, Kantorovich–Koopmans 1975 Nobel, Klee–Minty 1972, Khachiyan 1979, Karmarkar 1984, Spielman–Teng 2001.
- Wikipedia "Karp's 21 NP-complete problems": 1972 paper; 0-1 integer programming and knapsack on the list.
- PostgreSQL docs (current = 19): geqo_threshold default 12.
- **Not fetched (from memory, standard references):** Boyd & Vandenberghe 2004 (chapter numbers; the convex test function is their §9 example); Lagrange 1788 *Mécanique analytique* and the bead-on-a-wire reading; Karush 1939 thesis, Kuhn–Tucker 1951; von Neumann's 1947 conversation with Dantzig and Gale–Kuhn–Tucker 1951; Bland 1977; Robbins–Monro 1951; Land–Doig 1960; Dantzig 1957 knapsack bound; Bottou–Curtis–Nocedal 2018; Matoušek–Gärtner 2007; "simplex typically takes about as many steps as there are constraints" (textbook folklore, worded with 通常); Spielman–Teng's analysis being of the shadow-vertex rule; the "Koch et al. 2022" solver speed-up survey was not reachable and is NOT cited.

**Links.** All brief must-links are linked: gradient-descent (#step0, #step2, #step4, #step5), newton-method#step2, contour-lines#step1,
taylor-series#step2, scarcity-moves (#c1, #c2), supply-demand#step0, how-electricity-is-priced (#ch2, #ch4, #ch7),
how-much-risk-is-worth-taking (#ch2, #ch3, #ch9), why-a-few-firms-win#ch1, how-a-chatbot-writes#ch7, backpropagation#step2,
overfitting#step1, shortest-path#step1, how-postgresql-runs-a-query#ch2, how-llvm-compiles-your-code#ch8, sorting#step4,
auction-basics#step2, mechanism-design, where-taxes-fall#ch8 (owner of 影子价格), regression-correlation#step1; prerequisites
derivative#step2, linear-functions#step2, inequalities#step3, simultaneous-equations#step4, eigenvectors#step1. The gradient-descent
lesson (mini-batch jitter, saddles, condition number) is linked as the introduction; ch1 and ch6 go past it (convexity proof,
Hessian test, Robbins–Monro, exact expected noise floor, critical batch size), per rule 5.
**Plain-text mentions for the registrar to convert:** ch1 「《一张大表里到底有多少信息》第 4 章」 → `[[how-much-is-in-a-table#ch4|…]]` once C2 registers.
**Scope kept:** no Bellman equation or dynamic programming anywhere (C16 owns them; knapsack is solved by branch and bound only,
shortest path is presented only as an LP, storage arbitrage only as an LP over hours; learned branching is named, RL is not explained).

**Aliases.** Owned per brief: 最优化, 凸优化, 拉格朗日乘数, 线性规划, 对偶, 整数规划, optimisation, convex optimisation, Lagrange multiplier,
linear programming, duality, integer programming (all present). Not taken: 随机梯度下降, SGD, 梯度下降, 影子价格, shadow price, 牛顿法, 边际,
凸性/convexity, 学习率/learning rate, 出清价格, 电网调度/grid dispatch, batching, mean-variance optimization, 边际收入等于边际成本.

**Proposed edges (registrar enters them in atlas/graph/lessons/the-best-under-constraints.json).**
Within the essay:
- `convexity-local-global>lagrange-multiplier-shadow-price:foundation`
- `lagrange-multiplier-shadow-price>kkt-active-constraints:foundation`
- `convexity-local-global>linear-programming-vertices:foundation` (LP is convex; local = global for the simplex stop)
- `kkt-active-constraints>lp-duality:foundation` (complementary slackness)
- `linear-programming-vertices>lp-duality:foundation`
- `linear-programming-vertices>integer-programming-hardness:foundation` (LP relaxation)
- `convexity-local-global>stochastic-gradient-noise:connection`
- `linear-programming-vertices>optimisation-frontier:application` (rule 2), `lp-duality>optimisation-frontier:application` (duality gap), `integer-programming-hardness>optimisation-frontier:application` (learned branching)
Prerequisites:
- `derivative>convexity-local-global:foundation`, `taylor-series>convexity-local-global:foundation`, `gradient-descent>convexity-local-global:foundation` (rule 5: intro → deep)
- `contour-lines>lagrange-multiplier-shadow-price:foundation`, `vectors>lagrange-multiplier-shadow-price:foundation`
- `inequalities>kkt-active-constraints:foundation`
- `simultaneous-equations>linear-programming-vertices:foundation`, `slope>linear-programming-vertices:connection`
- `gradient-descent>stochastic-gradient-noise:foundation`
- `big-o-notation>integer-programming-hardness:foundation`
- `newton-method>optimisation-frontier:foundation`
Outward / across:
- `marginal-thinking>lagrange-multiplier-shadow-price:foundation`, `opportunity-cost>lagrange-multiplier-shadow-price:foundation`, `price-controls-shortage>lagrange-multiplier-shadow-price:connection` [R] (rule 5: the introductory concepts point into the deep one)
- `lagrange-multiplier-shadow-price>monopoly-pricing-lerner:foundation` [R] (MR = MC as a first-order condition)
- `lagrange-multiplier-shadow-price>sharpe-ratio-capital-market-line:connection` [R]
- `kkt-active-constraints>mean-variance-efficient-frontier:connection` [R] (no short selling)
- `convexity-local-global>kelly-criterion:connection` [R]
- `lp-duality>merit-order-marginal-pricing:foundation` [R], `lp-duality>scarcity-pricing-inelastic-demand:connection` [R], `linear-programming-vertices>storage-arbitrage:connection` [R]
- `lp-duality>supply-demand:connection` [R], `lp-duality>auctions:connection` [R], `lp-duality>mechanism-auction:connection` [R]
- `linear-programming-vertices>shortest-path:connection` [R]
- `stochastic-gradient-noise>training-cross-entropy:foundation` [R], `backpropagation>stochastic-gradient-noise:connection`, `stochastic-gradient-noise>overfitting:connection` [R]
- `integer-programming-hardness>pg-cost-planner:connection` [R], `integer-programming-hardness>llvm-register-allocation-spill:connection` [R]
- (when C2 registers) `least-squares-pseudoinverse>convexity-local-global:connection`

**Post-advisor fixes (2026-12-02).** ch8 law no longer ties "billions of non-zeros" to GPUs: Google's 12-billion TSP figure is its own claim (e4b, 某方声称), GPU work is stated only as "comparable to commercial solvers". Prose costs use 百万元 (bindings 9.02 / 0.72, language-neutral; English: "million yuan"); the lab readout uses 万元 in zh and `u.mil` in other languages. ch5 lab: when the carbon cap is exactly tight (e.g. D=33, E=20) the readout shows the carbon-price range 0–300 and the `ch5.say.ctie` sentence (models.js `carbonRange`, one-sided differences). ch8 now calls the log barrier "the interior-point family's most common form" rather than Karmarkar's 1984 method.

**Open / unverified.**
- English is a stub (Chinese copy). Diagram labels need the budgets file.
- No independent review yet. Canvas sweep (tests/canvas-text-overlap.cjs) not run (light checks only, per round rules).
- ch1: the ch1 canvas takes pointer taps/drags with `touch-action: pan-y`, so on a phone a vertical drag scrolls instead of moving the start point (a tap still sets it).
- ch6: the "best step" per batch is the best of a 16-value grid (factor 1.5), so the steps-vs-batch curve has a little jitter; the prose says so. The model's κ ≈ 10 problem is convex and 2-D; real critical batch sizes are not implied.
- ch7: correlated-instance node counts jump around with n (instance-specific); the prose says hardness is found by trying.
- ch8 Newton-step count (58) depends on the stopping rule (decrement < 1e-22 or no further progress); it is pinned as computed.
- Files to delete later: none in the page. Scratch (probe, alias checks, screenshots, budgets) is in .agent/graph-r3/c3-optim/.
- Unrelated working-tree changes seen during this session (pagefind/ deletions, math/calculus/derivative and ode-phase-portraits edits, timestamps 20:31–20:35) were not made by this writer.

## Status 2026-12-02 (reviewer)

Verified-By: Claude Code (claude-opus-5-5) — independent review of models, ch8 sources, en vs zh, en smoke.

- **Models re-derived independently** (ch1–5 by hand in closed form; ch6–8 with own code in .agent/graph-r3/c3-review/derive.cjs, reusing only the page's data generators; the tight-cap range checked by hand: uncapped D=33 emits 18 + 2 = 20 kt, loosening worth 0, tightening costs 150/0.5 = 300): convex minimum (−ln2/2, 2√2e^−0.1); Cobb–Douglas optimum 12/12/60, λ = 0.1, KKT cases (57.5, λ 0.078, μy 1.31; X=10: 45.7, slack 140, μ 2.29/2.74); bakery vertices, (15,45) 2,250, duals 0/25/5; dispatch 9.02 M/h, 20.4 kt, cap 18 → coal 15.2 / gas 10.8, τ = 300, p = 570, D=28 range 300–450; tight cap D=33,E=20 → carbon range 0–300 (model picks 300, price 570, price range 450–570); full-batch GD stable iff η < 2/λmax = 1.885 (grid max 1.75), κ = 10.2; SGD floors by 1,000-run Monte Carlo = 0.00104 / 0.00223 (exact recursion matches); knapsack brute force 2^20: best 763, LP 773.3, rounded 710; barrier point at t = 0.064: suboptimality 31.4, gap 78.1. No Bellman / dynamic programming anywhere.
- **Fixes.** zh 「需求正好是 28 吉瓦时」 (read as GWh) → 「28 吉瓦的时候」, en "When demand is exactly 28 GW…" (test pin updated). en C2 plain-text title → "How Much Is Really in a Big Table?" (zh 《一张大表里到底有多少信息》 already matches C2's REGISTRY/page title; the claimed 《一张表里有多少东西》 does not exist). en ch8 law "tens of billions" → "more than ten billion" (zh 上百亿; source says 12 billion). en dropped an added "classic economic dispatch problem". e8 (Nair) both languages: the one exception was ~10^5× better, now stated.
- **Sources opened:** Google PDLP blog (date, prize, 12 billion non-zeros, COPT/HiGHS), arXiv 2012.13349 abstract, cuOpt README (near real-time; MIP beta), Spielman–Teng arXiv cs/0111050 (title, 2001), Gasse arXiv 1906.01629. FunSearch via the DeepMind blog (14 Dec 2023, Nature, fewer bins); Wikipedia for Karush 1939 Chicago thesis / Kuhn–Tucker 1951 Berkeley Symposium, Robbins–Monro 1951 Annals (Σa = ∞, Σa² < ∞), Land–Doig 1960 Econometrica, Dantzig simplex mid-1947. Spielman–Teng's shadow-vertex rule not confirmed on an opened page (standard knowledge). en e4b now "up to 12 billion".
- **Checks:** build OK; `--check` OK; models.cjs 1414/1414; google-analytics passed; en smoke at 1280/390 (own server 19028, closed): 0 console errors, no overflow, no placeholders, only CJK is the 中 toggle.
- **For registrar/lead:** C2 now has "status": "live" in its page.json; convert the zh/en plain-text C2 mentions to [[how-much-is-in-a-table#ch4|…]] at registration (and relax the models.cjs "C2 only in plain text" test). tools/make-en-stub.cjs can be deleted (translation landed). No translator status section was found in this BRIEF.

## Status 2026-12-25 (reviewer, formula explanations)

Verified-By: Claude Code (claude-opus-5-6), independent review of the worked examples, zh and en.

Worked examples recomputed with own code. ch8: the log term is added to the profit (maximisation); text, models.js, lab and a new stationarity test agree. Added why multiplier × slack is 1/t and why the sum bounds the missing profit.
Paragraphs that existed before carry their old key explicitly (`{#pN}`), because an inserted paragraph shifts the automatic numbers. Give every new paragraph its own `{#key}`.

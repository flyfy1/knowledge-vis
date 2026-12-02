# BRIEF · society/networks/how-small-choices-become-big-patterns (C11)

Brief: specs/essay-briefs/TASK-graph-r3.md §4 C11. Writer rules: .agent/graph-r3/WRITER-NEW.md.

## Status 2026-12-02 (writer)

Written from scratch by Claude Code (claude-opus-5-5) in the Markdown site template. The Chinese is complete; `content.en.md`
is a structural stub (`tools/en-stub.cjs`; `page.json` has `"languages": {"en": "stub"}`) with only the English title
and desc, waiting for the Haiku translation. When the translation lands, delete `tools/en-stub.cjs`, remove the
`languages` field and add an en@390 pass to `tests/browser.cjs`.

### What is built

- **Chapters.** Eight: ch1 Schelling · ch2 thresholds · ch3 small world · ch4 preferential attachment · ch5 friendship
  paradox · ch6 spreading (simple and complex contagion) · ch7 frontier · ch8 closing questions. ch8 is not a concept
  (rule 1).
- **Labs.** Eight (ch6 has two): `figures/ch1-model` … `ch7-model` and `ch6-complex`.
- **Diagrams.** Seven inline-SVG diagrams: `dg-sort`, `dg-thresh`, `dg-ring`, `dg-hub`, `dg-friend`, `dg-complex` and
  `dg-worlds`.
- **Models.** `models.js` holds seeded models only (mulberry32):
  - Schelling on a 40×40 torus;
  - Granovetter, both the discrete version and the normal-threshold iteration;
  - Watts–Strogatz (n = 400, k = 6) with BFS path length and clustering;
  - growth with mixed preferential and uniform attachment (N = 2,000, m = 2);
  - friendship-paradox statistics;
  - discrete-generation SIR on an ER graph and on a BA graph (both mean degree 4), with random and acquaintance
    vaccination;
  - Centola–Macy threshold-2 contagion on the WS ring;
  - a Salganik-style parallel-worlds market (48 songs, 8 worlds, 2,000 listeners).
- **Bindings.** 57 prose numbers come from `bindings.cjs`.
- **Tests.** `tests/models.cjs` passes 74 checks. They pin the models to independent results:
  - closed forms: C(0) = 0.6, the ring's mean path computed by hand, BA P(m) = 2/(m+2), uniform P(m) = 1/(m+1), the star
    example 1.6 / 2.5 / 3.4;
  - checks by other means: brute-force ⟨k²⟩/⟨k⟩, ER final size against the percolation equation S = 1 − e^(−4TS), the
    critical σ ≈ 12.2 (Granovetter's own value), Φ against tabulated values, and shares tending to q/Σq with no
    influence.
- **Checks run 2026-12-02:**
  - `node scripts/build-pages.cjs <dir> --check` printed `OK … outputs match the sources`, with the two expected
    warnings (draft, en stub).
  - `tests/models.cjs`: `74/74 checks passed`.
  - `tests/browser.cjs` (zh at 1280, 390 and 320, port 19021, its own server): `22/22 checks passed`, no console errors.
  - `tests/google-analytics.cjs`: passed.

### Links (all live; all 25 must-link and prerequisite ids appear in refs.json, checked by script)

| Chapter | Links to |
|---|---|
| ch1 | externalities, gerrymandering, game-theory |
| ch2 | logistic-growth, network-effects-critical-mass, lock-in-switching-costs, bank-run-diamond-dybvig, duverger-tendency, information-cascade-herding, reflexivity-price-feedback, prisoners-dilemma |
| ch3 | shortest-path, graph-algorithms |
| ch4 | mean-vs-median-long-tail, fat-tails-levy-stable, pagerank, markov-chains |
| ch5 | herd-immunity-threshold, survivorship-bias |
| ch6 | epidemic-r0, probability (bayes-updating#step0), vaccination-coverage-needed, contagion-financial-network, common-holdings-contagion |
| ch7 | median-voter |
| ch8 | survivorship-bias |

`information-cascade-herding` and `network-effects-critical-mass` are linked only; none of their aliases are taken.
ch2 states in one paragraph how threshold cascades differ from information cascades.

### For the registrar

- **New subtopic.** `society/networks`; no `society/networks/index.html` exists yet. Region: `society` → `society`.
- **Concepts.** Seven: `schelling-segregation`, `threshold-cascade`, `small-world-network`,
  `preferential-attachment-hubs`, `friendship-paradox`, `network-contagion-threshold` and
  `collective-behaviour-frontier`.
- **Edges.** 34 proposed edges are in `REGISTRY.json` → `proposedEdges`. They include three `application` edges into the
  frontier concept (rule 2), and edges from the live introductions (`epidemic-r0`, `information-cascade-herding`,
  `network-effects-critical-mass`) into the deeper chapters.
- **Alias collisions.** On 2026-12-02 I compared every alias, title and id against four sources and found no
  collisions: `site-registry.json` concepts, `atlas/graph/aliases.json`, every quoted string in `atlas/data.js`, and
  every unregistered `REGISTRY.json`. The comparison used the same squash as concept search. Wave-3 siblings not yet on
  disk at the time could not be checked; for example, `psychology/decision` (C6) did not exist. Rerun the collision
  pass before registration.
- **Alias wording.** 「米尔格拉姆小世界实验」 / "Milgram small-world experiment" is used rather than the bare "Milgram
  experiment", which usually means the obedience study.
- **Near-misses I deliberately avoided:**
  - 信息级联 and information cascade belong to `information-cascade-herding`; I kept only 「信息级联 网络」, as the brief
    gives it;
  - 网络效应, 临界规模, critical mass and tipping belong to `network-effects-critical-mass`; I also dropped
    「临界多数」 and "tipping point";
  - SIR, SIR模型 and 群体免疫 belong to `epidemic-r0` and `herd-immunity-threshold`;
  - 幂律尾巴 and 长尾分布 belong to live concepts.
- **Alias to review.** The bare alias 「涌现」 / "emergence" sits on `schelling-segregation`, as the brief assigns it. Note
  that `atlas/data.js` has 「能力涌现」 (LLMs), which is a different string, so there is no clash.

### Sources (checked 2026-12-02 by web search unless marked)

- Schelling 1971, J. Math. Sociol. 1(2), 143–186. The one-third rule as given is the commonly reported version; I
  did not read the original text.
- Granovetter 1978 AJS 83(6). Critical σ ≈ 12.2 for μ = 25, N = 100: reproduced by the model as 12.22; the paper itself
  was not reread. Granovetter 1973, "The Strength of Weak Ties".
- Travers and Milgram 1969, Sociometry 32(4): 296 starters and 64 completed chains (confirmed). "Five or six" people on
  average is how the essay phrases it; the exact mean (often cited as 5.2) is **not verified**.
- Watts and Strogatz 1998; Barabási and Albert 1999; Merton 1968 (Matthew effect). Standard; not re-fetched.
- Broido and Clauset, Nat. Commun. 10:1017 (March 2019): "strongly scale-free structure is empirically rare", social
  networks at best weakly scale-free, log-normal fits as well or better (confirmed). The 4% figure is from the preprint
  abstract, and the essay says so. The essay also says Barabási replied; that reply was not re-fetched.
- Feld 1991, AJS 96(6). Standard.
- Christakis and Fowler 2010, PLoS ONE (Harvard H1N1 sensor study). The search budget ran out before I could confirm it
  (search limit), so the essay states no lead-time number. **Not verified.**
- Cohen, Havlin and ben-Avraham 2003, PRL (acquaintance immunisation); Pastor-Satorras and Vespignani 2001, PRL
  (vanishing threshold). Standard; not re-fetched.
- Centola and Macy 2007, AJS. Centola 2010, Science 329: farther and faster in clustered lattices, six networks of each
  kind (confirmed). The caveat about scale comes from a 2024 arXiv replication paper (2411.07907), cited loosely as
  "later research".
- Salganik, Dodds and Watts, Science 311, 10 February 2006: 14,341 participants, eight worlds, and influence raised
  inequality and unpredictability (confirmed).
- Backstrom et al. 2012: 721 million users, 69 billion links, mean distance 4.74, which is 3.74 intermediaries
  (confirmed). Facebook research blog, February 2016: 4.57 (3.57 degrees) on about 1.59 billion users (confirmed).
- Bond et al., Nature 489 (September 2012): the 61-million randomized trial, with effects mostly through close friends
  (confirmed). The essay quotes the vote estimate only as UCSD's press release gives it: "about a third of a million".
  The paper's own split into direct and indirect votes (I recall about 60,000 and 280,000) could not be read; the PDF
  would not render, so the essay leaves it out.
- Chetty et al., Nature 608 (August 2022): 21 billion friendships and 72.2 million users aged 25–44; economic
  connectedness is among the strongest predictors of mobility (confirmed).
- Rajkumar et al., Science 377 (16 September 2022): more than 20 million people over five years; moderately weak ties
  helped most (confirmed).
- Meta 2020 election studies, Science 381 and Nature 620, 27 July 2023: chronological feed, removing reshares, and
  reducing like-minded sources had no significant effect on attitudes or polarisation; Meta's framing differed from
  the academics' (confirmed via NPR, UT Austin and Princeton coverage). The essay says the experiments ran three
  months; UT Austin's release of 27 July 2023 confirms it ("altered different aspects of Meta's algorithm for three
  months").
- Wording deliberately kept to the sources:
  - Chetty: economic connectedness "can account for" known links between mobility and segregation, poverty and
    inequality;
  - Rajkumar: "a" large-scale causal test, not "the first".
- Piccardi et al., Science 390(6776), 27 November 2025: 1,256 X users, a 10-day study during the 2024 campaign, an LLM
  reranking content showing partisan animosity, and a shift the authors put at about three years of change in
  affective polarisation (confirmed via the arXiv record).
- Vosoughi, Roy and Aral, Science 359 (March 2018): about 126,000 stories; falsehood diffused farther and faster
  (confirmed). Juul and Ugander, PNAS 118 (2021): with cascade size matched, true and false cascades look alike
  (confirmed).

### Not done or not verified

- The English translation (Haiku pass).
- Facts not verified: Bond et al.'s own split of the extra votes into direct and indirect (not used in the essay), the
  mean chain length in Milgram's study (not quoted as 5.2), the page reference for Schelling's one-third rule, and the
  Christakis–Fowler details.
- After the self-review, the following were fixed:
  - the ch5 lab's theory readout now shows the person-then-friend average its sampler converges to;
  - the ch6 sentences describe outcomes rather than thresholds, with a new `hubsafe` state for vaccination;
  - the ch2 μ slider runs 10–40, so the stated critical σ stays inside the σ slider;
  - the ch1 policy sentence and the closing line were neutralised;
  - the model count now reads eight, matching the eight labs.
- The canvas text-overlap sweep (`tests/canvas-text-overlap.cjs`) was not run; this round's light check skips it.
- Model caveats are stated in each chapter's closing paragraph:
  - the ch3 lab readouts are for a single graph (seed 1), while the curve and the prose average three graphs, and the
    lab's instructions say so;
  - ch6 uses 40 runs per point, both in the lab and in the prose.

## Status 2026-12-02 (reviewer)

Verified-By: Claude Code (claude-opus-5-5): independent review of models, sources, en against zh, and the en render.

- **Models re-derived** with independent code and RNG (`.agent/graph-r3/c11-review/rederive.cjs`), using many seeds rather
  than the page's. All matched:
  - Schelling: 0.74–0.78 at 30%, 0.56–0.62 at 25%, 0.84–0.88 at 50%;
  - Granovetter: critical σ 12.222, 4 people at σ = 12 and 100 at σ = 12.3;
  - Watts–Strogatz: L0 33.75 (closed form = BFS), C0 0.6; L/L0 0.38 and 0.15, C/C0 0.97 and 0.74 at p = 0.01 and 0.1;
  - growth: top 1% hold 11.3% (BA) and 3.8% (uniform); half the BA nodes have degree 2; uniform ⟨k²⟩/⟨k⟩ 5.47
    (theory 5.5);
  - percolation: ER S(0.4) = 0.642 (simulation 0.642); Tc 0.25 (ER) and about 0.09 (BA); attack at T = 0.2 is 1.2% (ER)
    and 12% (BA);
  - vaccination coverage needed: 44/34/59/19%;
  - complex contagion: 66 and 98 rounds; at p = 0.3 and 1 the shares are 39% and 4%;
  - market: Gini 0.25 → 0.39, 7–8 winners, best song ranked 4–34.
- **Fixed, in zh and en:**
  - Schelling 1971 (text read via PDF): his baseline checkerboard rule was "no fewer than half" alike, on a 13×16 board
    with about 30% empty squares, moving to the nearest content square. He called a one-third demand "slight"
    segregation. The paragraph now says this, and adds that computer versions on larger grids separate at about 30%.
  - Milgram: starters came from Nebraska and Boston (not "the Midwest"), with 5.2 intermediaries (verified).
  - Christakis–Fowler: a lead time of 13.9 days (verified).
  - Bond et al.: the paper's 60,000 + 280,000 = 340,000 votes (verified).
  - Piccardi: 2 points on a 100-point thermometer; the "≈3 years" claim is verified in the paper text.
  - Friendship paradox "holds for anything you can count" is corrected to quantities that grow along with degree.
  - The ⟨k²⟩-divergence claim is now conditioned on exponent ≤ 3.
  - Centola 2010: the spreading behaviour was forum registration.
  - en c2 mistranslation ("ranking can measure" → "re-ranking produces measurable changes").
  - en footer now says "random empty square".
- **Also verified:** Backstrom 4.74 (721M users, 69B links); the Meta 2020 studies (four papers, 27 July 2023, about three
  months, no significant attitude effects, Clegg's framing).
- **Tests:** `tests/browser.cjs` now has en@1280 and en@390 passes with a CJK check (the 中 switch is excluded), and
  `ESSAY_LANG` selects a language. `ESSAY_LANG=en`, port 19012: 16/16.
- **Checks:** build `--check` OK; models 75/75; GA test passed.
- **Cleanup:** `tools/en-stub.cjs` is obsolete and can be deleted. It was not deleted (hard rules).

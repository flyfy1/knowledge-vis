# BRIEF · what-computers-cannot-compute (F7)

Series: computing from first principles, rung 7 of 8 (`specs/computing-first-principles-series.md` §3.7).
Writer: Claude Code (claude-opus-5-5), 2026-12-10. Rule for this round (owner, 2026-12-10): output first, no deep
research. **No source was opened while writing.** Every real-world fact below is from the writer's memory; the
reviewer should open the sources. Model numbers are not in this list: they are computed by `models.js`, bound by
`bindings.cjs` and re-derived by `tests/models.cjs`.

## Chapters (as built; changes from the brief)

1 Turing machine · 2 writing machines (lab) · 3 universal machine · 4 Church–Turing thesis + SUBLEQ (lab) ·
5 diagonal argument (lab) · 6 halting problem, full proof (lab: halting table) · 7 Rice's theorem, consequences ·
8 busy beaver (lab: detector census + champions) · 9 misconceptions + Gödel (lab: Collatz) · 10 frontier · 11 usable.

- Brief ch2 asked for "binary addition"; replaced by unary addition plus a bracket checker (shorter tables); the prose
  says binary addition is possible with a longer table.
- Brief's "你来写停机检测器" lab sits in ch8 (it needs the census); ch6 got a halting-table lab instead, reusing the
  ch5 diagonal by name. Collatz lab added to ch9 (lead's request). SUBLEQ lab added to ch4.
- Concepts: 5 + frontier (lead's cap). `church-turing-thesis` merged into `universal-turing-machine` (title "通用图灵机
  与丘奇–图灵论题", aliases carry 丘奇–图灵论题 / 图灵完备); busy beaver folded into `halting-problem`.
- Alias 归约 / reduction left to F8 (its brief lists it).

## Main sources (from memory, not opened)

| # | Claim in the essay | Source | Confidence |
|---|---|---|---|
| 1 | Entscheidungsproblem stated 1928 | Hilbert & Ackermann, *Grundzüge der theoretischen Logik*, 1928 | high |
| 2 | Turing 1936, "On Computable Numbers…", appendix on λ-definability; published in two parts (1936–37); small errors in the universal machine later corrected (Post, Davies) | Proc. London Math. Soc. ser. 2 vol. 42 | high; corrections: medium |
| 3 | "Turing machine" named by Church in his review | Church, J. Symbolic Logic 2, 1937 | medium-high |
| 4 | Church 1936 λ-calculus undecidability | Am. J. Math. 58, 1936 | high |
| 5 | Cantor diagonal 1891; earlier uncountability proof 1874 | Cantor 1891, 1874 | high |
| 6 | "Halting problem" name attributed to Martin Davis (1950s) | Davis, *Computability and Unsolvability*, 1958 (some say 1952 lectures) | medium; softened ("一般认为") |
| 7 | Rice's theorem 1953 | Trans. AMS 74, 1953 | high |
| 8 | Cohen: virus detection undecidable, 1980s | Cohen 1984 / Computers & Security 1987 | high |
| 9 | Radó busy beaver 1962; BB(2)=6 | Bell Syst. Tech. J. 41, 1962 | high (BB(2) attribution medium) |
| 10 | BB(3)=21, Lin & Radó 1965; holdouts analysed by hand | JACM 12, 1965 | high; "a small set of holdouts" kept vague |
| 11 | BB(4)=107, Brady 1983 | Math. Comp. 40, 1983 | high |
| 12 | BB(5) champion Marxen & Buntrock 1989; bbchallenge proof announced 2024, Coq; paper 2025 | bbchallenge.org; arXiv 2025 "Determination of the fifth Busy Beaver value" | high (2025 paper date medium) |
| 13 | 5-state machine counts ("trillions"; "over a hundred million classes") | (24)^10 ≈ 6×10^13 raw; TNF count from bbchallenge | medium; written loosely |
| 14 | BB(6) > 10↑↑15 (2022, Kropitz); 2025 bound with ↑↑↑ (mxdys); Antihydra 2024 Collatz-like | bbchallenge wiki / Aaronson's blog | medium; graded 某方声称 |
| 15 | ZFC-independent TM: Yedidia & Aaronson 2016 (~7,900 states); later reduced to ~745 (2023/24 reports) | arXiv 2016; Riebel 2023 | medium; written as "七百多" |
| 16 | Conway 1972, generalised Collatz undecidable | "Unpredictable Iterations", 1972 | high |
| 17 | Collatz checked to ~2^68 (≈2020, Barina); Tao 2019 "almost all" | Barina, J. Supercomputing 2021; Tao, arXiv 2019 | medium-high |
| 18 | Rule 110 universal, Cook, published 2004 | Complex Systems 15, 2004 | high |
| 19 | Game of Life 1970, universality | Gardner 1970; Berlekamp–Conway–Guy, *Winning Ways*, 1982 | high |
| 20 | von Neumann EDVAC report 1945; influence of Turing debated | First Draft of a Report on the EDVAC | high / debate: medium |
| 21 | Gödel 1931; second theorem; Rosser/consistency nuance | Monatshefte 38, 1931 | high |
| 22 | Hilbert's 10th, Matiyasevich 1970 (Davis, Putnam, Robinson) | — | high |
| 23 | seL4 2009 (SOSP); CompCert | Klein et al. 2009; Leroy | high |
| 24 | Lean mathlib "hundreds of thousands" of theorems; AI-written Lean proofs since 2024 (e.g. AlphaProof, IMO 2024) | mathlib stats; DeepMind 2024 | medium; no product named |
| 25 | Penrose–Lucas argument; most logicians reject it | Penrose 1989/1994 | high |
| 26 | Accidental Turing completeness (C++ templates, recursive SQL, a card game) | Magic: The Gathering paper 2019 (Churchill et al.) | medium; card game not named |
| 27 | Static analysers built "never to miss" in aviation (Astrée-style) | — | medium; no product named |

## Models (what the tests pin)

- `run`/`step`: hand-written machines checked on every input in a range (add-one on 0–255, addition 1–7, brackets
  on all 2,047 strings up to length 10). Champions BB(1)–BB(5) re-run by an independent runner in the test and
  compared with literature values (1/1, 6/4, 21/5 and Σ(3)=6 via a second machine, 107/13, 47,176,870/4,098).
- `census(n, 200)`: tree-normal-form enumeration; the halting transition is fixed as 1RH. Its longest halting run
  and most 1s reproduce BB(2)=6, Σ(2)=4, BB(3)=21, Σ(3)=6 exactly; every leaf is re-run by the independent runner.
  Detectors: exact repeat of the whole configuration; translated cycle (same state at two successive edge records,
  tape between the furthest backtrack and the old record identical after the shift). Machines neither detector
  settles (12 for n=2, 1,870 for n=3) are counted as non-halting only in the "count" strategy, on the authority of
  the published BB(2), BB(3). The prose says so.
- SUBLEQ: add and multiply checked for all A ≤ 12, B ≤ 12; multiply takes exactly 5B instructions.
- Halting table: each pool machine's verdict for inputs 0–9 is checked against a 5,000-step direct run and against
  the rule the machine was written for.

## Convert at registration

- Plain-text mentions to link once live: 《一切是怎么变成 0 和 1 的》/ *How Everything Becomes Zeros and Ones* (F1,
  `how-everything-becomes-bits`, lead and ch3); 《晶体管是怎么变成逻辑门的》 (F2, lead); "第 4 层" state machines
  (F4 `+finite-state-machine`, `+finite-memory-limit`, ch1 and ch9); "第 5 层" tiny computer (F5,
  `+minimal-instruction-set`, ch3, ch4); 《为什么有些问题就是难》 / *Why Some Problems Are Just Hard* (F8, ch9,
  ch11 `p-next`).
- Proposed edges (from>to:type, chapter): `stored-program-machine>universal-turing-machine:foundation` (ch3);
  `nand-universality>universal-turing-machine:analogy` (ch4); `turing-machine>universal-turing-machine:foundation`
  (ch3); `diagonal-argument>halting-problem:foundation` (ch6); `halting-problem>rice-theorem-undecidability:foundation`
  (ch7); `quantum-speedup-limits>universal-turing-machine:contrast` (ch4, ch9); `halting-problem>big-o-notation:contrast`
  (ch9, until F8's `+polynomial-vs-exponential` exists); F4 `finite-state-machine>turing-machine:foundation` (ch1).
- Tests: `tests/browser.cjs` defaults to port 18932; on 2026-12-10 another writer's test held that port, so it was run
  with `ESSAY_PORT=18977`.

Status 2026-12-10 (writer): written, built, tests run (results in the writer's report). Independent review pending.

## Review 2026-12-10 (Antigravity / Gemini 4 Hydrogen)

- **Verdict:** PASS (no blocking issues; no factual or model errors found).
- **What was checked:**
  - Completeness of all files (`content.zh.md`, `content.en.md`, `page.json`, `REGISTRY.json`, `models.js`, `bindings.cjs`, `figures/`, `tests/models.cjs`, `tests/browser.cjs`) and `build-pages --check`.
  - Bilingual parity between `content.zh.md` and `content.en.md`: all 48 `{=...}` bindings, 41 `{#...}` anchors, and 28 `:::` blocks match in count, set, and order; tone and structure align cleanly.
  - Factual and theoretical accuracy from reviewer knowledge: Turing (1936–37, a-machine, Church's naming), Hilbert–Ackermann (1928), Church (1936), Cantor (1874, 1891), Davis (1950s halting problem naming), Rice (1953), Cohen (1984/1987), Radó (1962), Lin & Radó (1965), Brady (1983), Marxen & Buntrock (1989/1990), bbchallenge BB(5) Coq proof (2024, 47,176,870 / 4,098), Conway (1972), Cook Rule 110 (2004), Game of Life (1970), Gödel (1931) and soundness vs consistency nuance in ch9, Matiyasevich (1970), seL4 (2009), CompCert, Barina (~2^68) & Tao (2019), Penrose–Lucas critique.
  - Model & formula consistency: `tests/models.cjs` (7,043/7,043 checks passed), `tests/google-analytics.cjs`, and `tests/browser.cjs` (port 18935).
- **What was fixed:**
  - Updated `BRIEF.md` with this review section and updated `page.json` `provenanceNote` (`zh` and `en`) to record the independent review on 2026-12-10, then rebuilt the page.
- **Remaining caveats:**
  - As noted in `BRIEF.md` and `ch10`, real-world dates/records (especially recent 2024–2025 frontier items such as the BB(5) 2025 paper publication date, 2025 `↑↑↑` BB(6) lower bound, and ~745-state ZFC-independent TM) were reviewed from model knowledge and not opened source-by-source on the web; they remain appropriately hedged/graded (`Claimed` / `某方声称`) in the prose.
  - Footer in `content.*.md` still notes "尚未经过人工评审 / has not yet been reviewed by a person" since this review is an AI review.

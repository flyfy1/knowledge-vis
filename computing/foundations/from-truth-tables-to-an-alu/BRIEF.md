# BRIEF: 从一张真值表到一台运算器 / How an ALU Works: From a Truth Table to an Arithmetic Unit

Path: `computing/foundations/from-truth-tables-to-an-alu/`. Stage: senior. Rung 3 of 8 of the first-principles series
(§3.3, F3). Template essay built by `node scripts/build-pages.cjs <dir>`. Written 2026-12-22 from the writer's own knowledge;
no source was opened by the writer; the reviewer checked the facts below on 2026-12-23. This essay also fixes the ALU half of the shared machine: `computing/foundations/TINY.md`.

## The one question

手里只有与、或、非三种门。随便给我一张表，我一定能搭出照着它做的电路吗？搭出来的能不能更小、更快？

## Chapters, concepts, labs

| # | Chapter | Concept | Lab | Diagram |
|---|---|---|---|---|
| 1 | 布尔代数：只有两个数的算术 | `boolean-identities-de-morgan` | — | dg-demorgan |
| 2 | 任意真值表变成电路 | `sum-of-products` | lab1: 3/4-input table → recipe and exact minimum (Quine–McCluskey + branch and bound), both drawn | dg-sop |
| 3 | 卡诺图 | `karnaugh-map-minimisation` | lab2: reader draws groups; legality, coverage, comparison with the optimum; 4 puzzles | dg-kmap |
| 4 | 译码器和多路选择器 | `decoder-and-lookup` | — | dg-decoder |
| 5 | 超前进位 | `carry-lookahead` | lab3: ripple vs Kogge–Stone, 4–64 bits, unit-delay simulation of the netlists | dg-gpk, dg-tree |
| 6 | 减法、比较、移位、乘法 | `shift-and-add-multiplier` | lab4: 8 × 8 shift-and-add, step by step | dg-pp |
| 7 | 小机的运算器 | — (recap of `mux-alu`) | lab5: the Tiny's ALU, evaluated on the gate netlist | dg-alu (schematic) |
| 8 | 真机差在哪 | — | — | — |
| 9 | 前沿（2026-12） | `logic-synthesis-frontier-2026` | — | — |
| 10 | 能用的：检查规则和 if 有没有漏洞 | not a concept | reuses lab1's "members' rule" | — |

6 concepts + frontier, 5 labs, 8 generated diagrams (`tools/diagrams.cjs`). Order follows the spec. The published English
title differs from the spec's "From a Truth Table to an Arithmetic Unit" because readers search for "how an ALU works".

## Models and counting rule

`models.js` has one netlist engine. Two-input AND / OR / XOR and NOT each count 1 gate and 1 delay; no fan-out, no wires.
"Best" in chapters 2–3 means fewest gates among sums of products (literals − 1 + shared inverters), not among all circuits;
the prose says so. STC counts NAND gates only, so its adder numbers (4 delays per column, 281-gate ALU) differ; chapter 5
explains the adder and chapter 7 the ALU total (182 here = 479 as NANDs; 281 there). All 44 bound numbers are re-derived in `tests/models.cjs`.

## Facts from memory (writer's table; see the review below for what was checked and changed)

| Where | Claim | Confidence |
|---|---|---|
| ch2 | Shannon's master's thesis 1937, aged 21 | high |
| ch3 | Karnaugh, Bell Labs, 1953, improving an earlier chart (Veitch 1952, not named); Quine and McCluskey 1950s | high |
| ch4 | Pentium division bug 1994, missing lookup-table entries, 475 million dollar charge | high |
| ch4 | FPGAs hold from tens of thousands to millions of LUTs; 6-input LUTs common | order of magnitude |
| ch5, ch8 | Kogge–Stone 1973; Wallace 1964; Booth encoding roughly halves the partial products | high |
| ch9 | Shannon 1949: almost all functions need very large circuits | high |
| ch9 | PrefixRL (NVIDIA, 2021); "nearly 13,000" AI-designed circuits in Hopper is the company's figure | fairly high |
| ch9 | Google DeepMind won the IWLS 2023 programming contest with circuit neural networks | fairly high |
| ch9 | AlphaEvolve (2025) removed unnecessary bits in an arithmetic circuit for an upcoming TPU (company's account) | fairly high |

## Links

Must-link concepts, all covered by page anchor: `relay-logic-gates`, `nand-universality`, `binary-numbers`,
`ripple-carry-adder`, `twos-complement-overflow`, `mux-alu` (switches-that-compute ch1–5, ch8), `gate-delay-fan-out`
(how-a-transistor-becomes-a-gate ch6), `big-o-notation` (sorting step4), `ieee754-bit-layout` (how-a-cpu-does-math ch1).
Also area-model, the-best-under-constraints ch7, how-a-cpu-runs-a-program ch4 and ch5, how-everything-becomes-bits,
what-computers-cannot-compute. F4 and F5 are named in plain text; link them when they are live (ch10 `#links`; "rung 5" in
ch6 and ch7).

Proposed edges (from > to : type, chapter):
- `relay-logic-gates` > `boolean-identities-de-morgan` : foundation (ch1)
- `boolean-identities-de-morgan` > `nand-universality` : connection (ch1)
- `boolean-identities-de-morgan` > `sum-of-products` : foundation (ch2)
- `sum-of-products` > `karnaugh-map-minimisation` : foundation (ch3)
- `karnaugh-map-minimisation` > `integer-programming-hardness` : connection (ch3)
- `sum-of-products` > `decoder-and-lookup` : foundation (ch4)
- `decoder-and-lookup` > `mux-alu` : foundation (ch4, ch7)
- `ripple-carry-adder` > `carry-lookahead` : foundation (ch5)
- `gate-delay-fan-out` > `carry-lookahead` : foundation (ch5)
- `big-o-notation` > `carry-lookahead` : connection (ch5)
- `ripple-carry-adder` > `shift-and-add-multiplier` : foundation (ch6)
- `carry-lookahead` > `logic-synthesis-frontier-2026` : connection (ch9)

Pages that should link back here: switches-that-compute (ch2 → ch2–3, ch4 → ch5, ch8 → ch7),
how-a-transistor-becomes-a-gate (ch10 `#links`, now plain text), how-a-cpu-runs-a-program ch4 (ALU → ch7),
how-a-cpu-does-math (integer adder and multiplier → ch5, ch6), sorting step4 (log n example → ch5),
area-model (binary long multiplication → ch6).

Aliases avoided because switches-that-compute owns them: 布尔代数, 真值表, 多路选择器, 加法器, ALU, 标志位 / flags.

## At registration

Add `category`, `subtopic`, `stage`, `status`, `path`, `tags` to page.json (values in REGISTRY.json) and the
page-provenance entry. `TINY.md` sits beside the essays, outside any page directory; it stays in the repo and is not
published: `pages.yml` and `scripts/publish_filter.py` both exclude `*.md`.

## Checks (2026-12-23, this clone)

- `node scripts/build-pages.cjs <dir>` and `--check`: outputs match the sources (draft warning expected).
- `node <dir>/tests/models.cjs`: 285/285. Every ALU operation: definition and both netlists over all 65,536 pairs, plus
  the vectors in TINY.md.
- `node <dir>/tests/browser.cjs` (port 18944; zh 1280, zh 390, en 1280): 154/154. Desktop and phone screenshots looked at.

## Status 2026-12-23 (writer)

Complete in both languages; not reviewed, not registered, nothing committed.

## Status 2026-12-23 (reviewer)

Verdict: READY. Independent review by a separate agent (Claude Code, claude-opus-5-6), who did not write the essay.

Corrected, zh and en together:
- ch4 FPGA size "tens of thousands to millions" -> "a few thousand to several million" (AMD VP1902 product brief: 8,460K
  LUTs; Spartan-7 XC7S6: 938 slices of four 6-input LUTs).
- ch4 Pentium: "a few pairs of numbers" -> rare cases; the 475 million dollar charge also covered inventory (Intel FY1994
  10-K, read only as quoted in search results; Wikipedia; righto.com 2024).
- ch9 IWLS 2023: circuits are learned to match a truth table, and the contest sets 100 truth tables (contest PDF, iwls.org).
- ch1 De Morgan: "English" -> "British" (en only). ch7: flags "can be" updated by a load (F5 decides).
- Disclaimers in the hero note, ch9, footer and page.json now say what was checked.

Added for the reader: how 14 gates are counted (ch2), the XOR sign (ch3), K and the step from G, P to the sum bit (ch5), why
C = 1 means A >= B (ch6), signed comparison without V and the 281 / 479 / 182 gate reconciliation (ch7).

Confirmed unchanged: "nearly 13,000" (NVIDIA blog), PrefixRL DAC 2021 (arXiv 2205.07000), DeepMind's IWLS 2023 win (iwls.org,
DeepMind blog), AlphaEvolve's TPU change (DeepMind blog, 2025-05-14), Shannon 1949 Theorem 7 (archive.org text).
Years and titles of Shannon 1937, Karnaugh 1953, McCluskey 1956, Kogge-Stone 1973, Wallace 1964: search results only.

TINY.md: no operation, code or flag rule changed. Added signed comparison (exhaustively tested), the sign test, how long C
lives, the match with switches-that-compute, and room in the 4-bit opcode for F5 and F6.

Not verified: Booth encoding's "about half", statements about current industry practice in ch8 and ch9, the two textbooks.

Verified-By: Claude Code (claude-opus-5-6), independent review of both editions, facts, models, TINY.md and browser tests

## Status 2026-12-23 (registrar)

Registered as computing/foundations, stage senior. All 12 proposed edges added. Back-links added on switches-that-compute (ch2, ch4, ch8),
how-a-transistor-becomes-a-gate (ch10), how-a-cpu-runs-a-program (ch4), how-a-cpu-does-math (related essays), sorting (step 4) and
area-model (step 3). F4 and F5 stay plain text until they are live.

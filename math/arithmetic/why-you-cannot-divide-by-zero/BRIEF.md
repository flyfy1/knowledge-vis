# BRIEF · math/arithmetic/why-you-cannot-divide-by-zero

0 为什么不能做除数，0.999… 等于 1 吗 / Why Can't You Divide by Zero, and Does 0.999… Equal 1? Brief: topic 23 in
kg-1222/round-4/BRIEFS-13-24.md, extended by the lead with computers, USS Yorktown and the three Indian authors. Written by Claude Code
(claude-opus-5-6), 2026-12-24.

Question: 是老师不让除，还是真的除不了？ Answer: 6 ÷ 0 has no answer, 0 ÷ 0 has every answer; a value can be decreed, but each decree breaks a
familiar rule. The same method (what do the rules allow?) settles 0.999… = 1 and (−1)(−1) = 1.

Chapters: 1 why not · 2 0 ÷ 0 · 3 is it infinity (limits) · 4 inventing an answer · 5 Brahmagupta, Mahavira, Bhaskara · 6 point at infinity,
sphere, wheels · 7 computers · 8 USS Yorktown · 9 0.999… · 10 minus times minus, 0⁰ · 11 the false proofs.
To make room for ch5, ch7 and ch8 within eleven chapters, the brief's two chapters on 0.999… became ch9 and those on 负负得正 and 0⁰ became ch10.

## For the registrar

- Category `math`, subtopic `arithmetic` exist. Stage `junior`. `page.json` has no status.
- `figures/dg-*.html` come from `tools/diagrams.cjs`, `figures/ch*-model.html` from `tools/labs.cjs`. `figures/langs.html` is hand-written.
- Seven concepts plus `extended-number-systems`; `uss-yorktown-divide-by-zero` (#ch8) was added in review so that the Yorktown alias opens the story, not ch7. `division-by-zero-in-computers` was added to the brief's list. `negative-times-negative` and `zero-to-the-zero` share the anchor `#ch10`.
- `subnormals-nan-inf` owns NaN, infinity and their bits; this page links there and does not repeat the bit lab.

### Proposed edges (from > to : type)

| Edge | Type | Chapter |
|---|---|---|
| division-remainder > division-by-zero | foundation | ch1 |
| division-by-zero > zero-over-zero-indeterminate | foundation | ch2 |
| equation-balance > zero-over-zero-indeterminate | connection | ch2: ×0 erases |
| zero-over-zero-indeterminate > limit-epsilon-delta | connection | ch3 |
| inverse-proportion > division-by-zero | connection | ch3: two branches |
| modular-arithmetic-finite-fields > division-by-zero | connection | ch4: clocks |
| paradox-resolution-cost > division-by-zero | connection | ch4, ch11: which rule to give up |
| division-by-zero > extended-number-systems | foundation | ch6 |
| complex > extended-number-systems | connection | ch6: Riemann sphere |
| subnormals-nan-inf > division-by-zero-in-computers | foundation | ch7 |
| division-by-zero > division-by-zero-in-computers | foundation | ch7 |
| division-by-zero-in-computers > uss-yorktown-divide-by-zero | connection | ch8 |
| limit-epsilon-delta > repeating-nines-equal-one | foundation | ch9 |
| zeno-dichotomy-achilles > repeating-nines-equal-one | connection | ch9: same kind of sum |
| negative-numbers > negative-times-negative | foundation | ch10 |
| zero-over-zero-indeterminate > zero-to-the-zero | connection | ch10 |

### Pages that should link back here

- inverse-proportion step 2 ("nothing can be divided by 0") → #ch1
- how-a-cpu-does-math ch4 (1/0, 0/0) → #ch7
- trigonometry step 4 (tan 90°) → #ch6
- negative-numbers step 5 → #ch10
- real-number-line step 2 or sequences-series step 3 → #ch9
- derivative step 1 → #ch3

## Labs (models.js) and their independent checks (tests/models.cjs)

| Ch | Lab | Method on the page | Check |
|---|---|---|---|
| 3 | c·xᵖ ÷ x^q on both sides of 0 | powers of 2, exact | repeated multiplication, then division; verdict read off far in |
| 4 | A value for 1 ÷ 0 against six rules | both sides worked out | every v from −10 to 10 in halves, both products: at least one rule breaks, and only v = 0 breaks just one; reciprocal of a product for all pairs −4 to 4 |
| 6 | Four systems | circle by cases, computer by the browser's own arithmetic, wheel by pairs | wheel against Carlström's printed identities; circle has no answer exactly where the wheel gives ⊥; Kahan's list of invalid operations |
| 9 | Name the gap | BigInt | fractions built digit by digit; digit n beats the claim and n − 1 does not |
| 10 | Minus times minus | all 1,331 triples | the only value that never fails, found by search; 250 failures derived as 5 × 2 × 5 × 5 |
| 11 | First false line | substitution | first false line and its divisor for every x from 0 to 9 |

Limits said on the page: ch4 tests six rules only; ch6 systems differ between books (∞ + ∞); ch10 tries whole numbers only; ch11 substitution finds faults
but does not prove their absence. The brief's clocks (1 to 12 hours) are prose and a test, because `a-secret-in-public#mod` already has that lab.
The third proof (square roots) does not divide by zero; that is on purpose and the page says so.

## Sources (claim → where read)

| Claim | Source |
|---|---|
| a ÷ 0 undefined, by "is there a number that times 0 gives 4?" | OpenStax, *Elementary Algebra 2e*, 1.9 |
| Field: non-zero elements form a group; Riemann sphere | https://encyclopediaofmath.org/wiki/Field and /Riemann_sphere |
| Projective ∞: unsigned, unordered; extended reals: ordered, two infinities (MathWorld, AffinelyExtendedRealNumbers) | https://mathworld.wolfram.com/ProjectivelyExtendedRealNumbers.html (the rules were compared with Wikipedia's "Projectively extended real line") |
| ∞ + ∞ = ∞ with ∞ − ∞ undefined | Ponce Campuzano, LibreTexts, 2.2 |
| Wheels: 0x = 0, x − x = 0, x/x = 1 not general; name from ⊙ | Carlström 2001, abstract, sections 1.1, 1.2, 4.1. Setzer and Edalat–Potts are second-hand there and not named on the page |
| Lean: 1/0 = 0, and why it is consistent | Xena Project blog, 5 July 2020 |
| Brahmagupta: 0 ÷ 0, n ÷ 0, minus times minus | Colebrooke 1817, pp. 339–340, nos. 34–36 (scan text, archive.org algebrawitharith00brahuoft) |
| Bhaskara | *Lilavati* 44–46, pp. 19–20; *Vija-ganita* 14–16, pp. 137–138, same volume; Krishna's reasoning is in the footnotes |
| Mahavira; translator's comment | Rangacarya 1912, ch. I, no. 49 and footnote |
| 628, about 850, 1150; the "infinitesimal" reading and the doubt about it | MacTutor biographies; 1150 also in Colebrooke's preface |
| IEEE 754 results, 3/∞ = 0, no integer infinity | Kahan 1997, lecture notes |
| C undefined | N3220 (working draft), 6.5.6 |
| Go, Java, JavaScript big integers, Python | their specifications (go.dev/ref/spec; JLS 21 15.17.2; ECMA-262 6.1.6.2.5; Python reference 6.7) |
| x86 #DE; RISC-V all ones and rationale; Arm 0 | felixcloutier.com/x86/div; riscv-isa-manual m-st-ext.adoc; A64 SDIV and UDIV descriptions (copy at scs.stanford.edu/~zyedidia/arm64; "Dividing by zero writes the value zero"); Arm blog "Divide and conquer", archived 2021 (ARMv7-A gives 0; ARMv7-R and -M can be set to fault); own run |
| Yorktown | GCN 13 July, 3 Aug (letter), 31 Aug, Nov, Dec 1998; Wired 24 July 1998. DiGiorgio, "The Smart Ship Is Not the Answer", *Proceedings*, June 1998, opened in the copy archived on 28 April 1999: divide by zero, two days of pierside work, towing after "similar failures in the past". His remark that a cheap calculator gives 0 for a division by zero is not repeated: it is not generally true |
| 0.999… and students | Tall and Schwarzenberger 1978 (archived copy) |
| Systems with infinitesimals | Katz and Katz 2010, abstract |
| 0⁰ | Knuth 1992, arXiv math/9205211 |

Conflicts kept in the text: duration, towing, blame (ch8). GCN of 31 August calls Rushton captain "at the time of the failures", GCN of December gives his command as
October 1995 to June 1997, before the event; the page calls him "a former captain" and does not name him. The number of computers differs too (Wired 16, GCN 27) and is left out.

## Program results (run 2026-12-24 on an Arm Mac, macOS 27.2.1)

| Program | Whole numbers | Decimals |
|---|---|---|
| Python 3.15.2 | 1/0, 0/0, 1//0, 1%0: ZeroDivisionError; 0**0 = 1 | 1.0/0.0: ZeroDivisionError; 0.0**0.0 = 1.0 |
| Node 26.12.1 | 1n/0n: RangeError: Division by zero | 1/0 Infinity; −1/0 −Infinity; 0/0 NaN; 0/0===0/0 false; 0**0 = 1 |
| Apple clang 21.0.0, arm64, -O0, volatile operands | 7/0 = 0, 7%0 = 7, 0/0 = 0 | 1/0 inf; −1/0 −inf; 0/0 nan; pow(0,0) = 1 |
| The same, but `int z = 0; 7 / z` compiled with -O1, -O2 or -Os | prints 83575168 (reviewer's run; the value means nothing and may differ elsewhere) | |
| Go 1.27.3 | panic: integer divide by zero | +Inf, −Inf, NaN |
| Ruby 2.6.10 | ZeroDivisionError | Infinity, NaN |
| SQLite 3.54.0 | 1/0, 0/0: NULL | 1.0/0.0: NULL |
| Perl 5.34.1, awk 20200816, bc 7.0.3 (not on the page) | error | error |

Not run: x86 (no translator on this machine), Java, RISC-V.

## Status 2026-12-24 (writer)

- `scripts/build-pages.cjs --check`: outputs match the sources (draft warning only).
- `tests/models.cjs`: 5179/5179.
- `tests/browser.cjs`: 404/404, zh and en at 1280, 390 and 320, plus reduced motion.
- `tests/canvas-text-overlap.cjs --sweep`: 588 canvas states, no colliding or clipped text.
- Concept ids, titles and aliases compared with every JSON file and atlas/data.js in the registry clone: no clash.
- Footer links: 24 of 25 answer 200 to a script; the Arm blog answers 403 to scripts (it was read while writing).
- Not done: registration, back-links, review by a human expert.

## Status 2026-12-24 (reviewer)

READY. Sources hold no-break spaces (U+00A0) around ÷ × − in short formulas. Built and tested in a clone of reg-repo at rel24.

- Corrected: trigonometry link (step 3 to step 4); 0 ÷ 0 is undefined as arithmetic and "indeterminate" only as the shape of a limit; Mahavira footnote now quoted;
  *khahara* added; extended reals and signed zero added; wheels do not make 0 × (1 ÷ 0) equal 1; Arm sources; C result with optimisation; towing, repair time and who said what in ch8.
- ch9 now starts from "1 divided by the gap", and ch10 shows that 0⁰ by subtracting powers is 0 ÷ 0, so both stay on the question.
- Labs: very small and very large values print as m × 10ⁿ; formulas break after "=" on phones, never inside brackets.
- Every lab recomputed with separate code (2,289 comparisons, none different). Program table rerun, all rows the same except Java, which is not installed.
- Not opened: the IEEE 754 standard, the papers cited by MacTutor, the full text of Katz and Katz, the Navy memo, any final Navy report. x86, RISC-V and Java rest on their specifications.

Verified-By: Claude Code (claude-opus-5-6, thinking unavailable), independent review of text, sources, models and browser checks

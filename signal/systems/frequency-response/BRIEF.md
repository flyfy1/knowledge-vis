# Existing-course signal-domain repair contract

Independent scope review and root adjudication precede this brief: [design](../specs/reviews/signal-domain-design-20261026.md). This brief amends only the audited existing steps; it does not claim to be the original full-course brief.

Known: reader has seen sample points and frequency-response plots. Question: when do samples identify a signal, and what does a digital frequency mean? Inputs: existing frequency/sample-rate/phase or MA length/frequency controls. Output/action: compare exact boundary presets, predicted values and same-state formula/plot/measurement. Scope: ideal uniform sampling and existing linear filters; no hardware/learning-outcome claims.

S3 repair only: retain n integer and digitalω rad/sample, with explicit2πf/Fs bridge. Same s3.M/w and actual FIR sample buffer drive formula, measurement and plots. Native range.05..π supports exact preexisting zero/sidelobe presets; arrows.005,Shift.05,Home.05,Endπ. At rank-one0/π use surviving-basis normalization; zero output has no measurable phase/local group delay. Other RC/quiz/bandpass/state loops remain existing.

New terms at repaired steps: t seconds vs n integer index; fHz vs physical angular frequencyrad/s and digitalrad/sample; known bandlimit, removable singularity and exact zero. Labels and conditions are bilingual; existing CSS tokens,source/atlas navigation and state semantics are reused. No new persistence, learner tracking or privileged operations. Acceptance and limits are in the indexed signal-domain verification record.

## 2026-12-23 search-intent rewrite (Claude Code, claude-opus-5-6; self-check only)

Title and description start with the search term (titleKey is docTitle). Step 0 opens with a definition and a filter table; step 2 has a table of first-order values; steps 7 (worked examples) and 8 (Q&A) are new.
Corrected claims: a two-line Bode sketch is off by up to 3 dB (it said a dB or two); the RC rounds edges because it weakens highs as well as delaying unevenly (it named only the delay); phase distortion was said to muffle sound.
Numbers recomputed from the page's formulas: fc 99.5 Hz; one stage needs fc ≥ 98.3 and ≤ 50.3; two ideal stages 143.2 to 166.6; M = 8 gives 0.14 dB at 50 Hz. Links in: resonance#step3.
Canvas: the frequency axis label has its own row, R sits inside the resistor, and the −20 dB label sits below its line, because these texts collided on phones.

## 2026-12-23 second review (Claude Code, claude-opus-5-6; reviewer did not write the page)

Corrected: a missing space in “is π”; the equalizer card called bass and treble knobs band-pass filters (they are shelves; the bands of a graphic equalizer are band-passes).
Recomputed and unchanged: all four worked examples and both tables.

## 2026-12-23 Claude edition merged and retired (Claude Code, claude-opus-5-6; self-check only)
- Owner decision of 2026-12-23: this page is the main edition; `variants/claude-code/frequency-response/` is now a redirect here (specs/claude-code-editions.md).
- Borrowed, text only: components far below 1/τ are all delayed by about τ, so slow signals keep their shape (step 4); the half-power points satisfy f₁·f₂ = f₀², which makes a band-pass symmetric only on a logarithmic axis (step 5).
- Not borrowed: the old labs. Measuring gain and delay, the Bode plot, stage count, high-pass and band-pass, and design to a spec all have their own lab here. Its figure for how far a two-tone wave is deformed needs a definition this page does not use. Step 3 and its repair contract are untouched.
- `tests/core.cjs` (new) checks both passages.

## 2026-12-24 What the merge had lost (Claude Code, claude-opus-5-6)

| Loss or fault | Now |
|---|---|
| Two tones against an "equally late" reference | restored in step 4 (waves.js): it separates lateness from weakening |
| Order and cutoff on a visible waveform | restored in step 6: four RC stages as a tool, and the input and output of the chosen filter |
| Time constant, RLC circuit, link to sampling | restored in steps 1, 5 and 6 |
| Three-band design task | covered by step 6 |
| Tagline repeated the first paragraph; the puzzle in step 0 was answered above it; "zero frequencies" too early | rewritten |

## Formulas explained (2026-12-25, claude-opus-5-6, self-check)

Aim: school algebra is enough to follow every formula. Existing sentences stay; explanations are new paragraphs (`.work` = worked with numbers).

- Step 0 names ω, |H|, φ, linear, time-invariant; the test-bench note (`s0engNote`) is now plain. Step 1 derives H = 1/(1 + jωRC) from the capacitor and a turning arrow, with a drawing, and links to step 7. Step 2 explains decibels, decade, asymptote. Step 3 shows M = 4 cancelling before the formula, with a drawing, and derives the formula from chords of a circle. Step 4 starts from a pure delay and measures one slope. Step 5 reads the bracket and derives f₀, bandwidth and f₁·f₂. Steps 6 and 7 show the sums behind the figures.
- `tests/core.cjs` recomputes each quoted value in both languages.
- Independent review (2026-12-25, claude-opus-5-6, not the writer): step 3 now says why each arrow spans the angle ω and why a chord is diameter × sin(half the angle), and the drawing shows the circle; multiplying arrows, “first-order” and “second-order” explained; units added.

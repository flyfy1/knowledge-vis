# Existing-course signal-domain repair contract

Independent scope review and root adjudication precede this brief: [design](../specs/reviews/signal-domain-design-20261026.md). This brief amends only the audited existing steps; it does not claim to be the original full-course brief.

Known: reader has seen sample points and frequency-response plots. Question: when do samples identify a signal, and what does a digital frequency mean? Inputs: existing frequency/sample-rate/phase or MA length/frequency controls. Output/action: compare exact boundary presets, predicted values and same-state formula/plot/measurement. Scope: ideal uniform sampling and existing linear filters; no hardware/learning-outcome claims.

S1/S3/S4/S6 explanation repair only: exact uniform samples are distinct from line/hold display. Uniqueness requires known ideal bandlimit and ideal reconstruction; equality may hide arbitrary amplitude/phase even with nonzero samples. One-sided spectral plot is frequency-position illustration, not a full reconstruction. Two-pass finite box blur reduces rather than eliminates aliases.44.1kHz example is a bandwidth allowance, not historical derivation. Original alias,phase,clock,audio,image and reset routines remain existing.

New terms at repaired steps: t seconds vs n integer index; fHz vs physical angular frequencyrad/s and digitalrad/sample; known bandlimit, removable singularity and exact zero. Labels and conditions are bilingual; existing CSS tokens,source/atlas navigation and state semantics are reused. No new persistence, learner tracking or privileged operations. Acceptance and limits are in the indexed signal-domain verification record.

## Codex S2 sample-pair verification — 2026-10-26

[Scoped contract](../specs/sampling-pair.md), following independent gate. Existing model/figure and fs/f controls already showaliases; add only selectedintegern and pairedreadout/markers atsample n/fs versus nonsample(n+.25)/fs. Show signedg=f−kfs in[−fs/2,fs/2], then |g|; correct oldsignedintervalnote. Samepoint values sharealiasSigned and originalsin. Sample equality follows2πkn, not interpolation; nonsample mayalsocoincide, neverunique-reconstructionclaim. Knownbandlimit/fullsequence/equalitylimits from acceptedS3 retained. PassivecommitonlyS2f/fs/n history and reset, no newclock/audio/controller/graph. P0/P1/token/source/prevention details inlinkedcontract.

Accepted sampling-pair implementation source 752217ab5f3090fb306f9c7d06de4d978896728e; priorCodex1d90150 andMuse/Alberto0cdb1700/27eb5c4b contributionsretained. Publicationisaseparateverificationboundary.

## 2026-12-24 one edition (Claude Code, claude-opus-5-6; facts checked by a separate Claude agent, corrections applied)

Owner's decision: one edition per topic. The edition written in November by claude-opus-5-5 covers the subject of the earlier lesson, so its text, figures and model are now the page. Everything above this section describes the earlier lesson.

New: a direct answer, a table of where a 5 kHz tone lands at five sampling rates, questions. The sound and moiré demonstrations were subjects of the earlier lesson; their code and model are new and tested.
Anchors: 0 to 5 as in the old edition, 6 summary, 7 hear it and see it, 8 choosing a rate, 9 questions. Shown in the order 0, 1, 2, 3, 8, 4, 5, 7, 9, 6. Ids in app.js keep the numbers of the old edition.
Sources opened: Wikipedia: Nyquist–Shannon sampling theorem, Sampling (signal processing), 44,100 Hz, Anti-aliasing filter, Moiré pattern, Wagon-wheel effect.

## 2026-12-24 What the merge had lost (Claude Code, claude-opus-5-6)

Compared with the earlier lesson at this address (0c43b0a30) and the retired edition.

| Loss or fault | Now |
|---|---|
| Choosing the number of spokes; the reader’s own wheel | restored: slider in step 5 with the readout for the chosen wheel |
| Straight lines against moiré | restored as a button |
| Phase, RMS | explained at first use |
| Quiz answered above it | hint first, then the quiz |
| 24.1 kHz against 22.05 kHz | explained |
| Frame rate slider | left out: the rate can be chosen in step 2, and the wheel shows the same folding |

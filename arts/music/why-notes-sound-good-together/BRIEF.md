# BRIEF · why-notes-sound-good-together 为什么有些音放在一起好听

- Built-By: Claude Code (claude-opus-5-5), essay batch 3, 2026-11-11
- Verified-By: self-check (node model test, browser test incl. sound, canvas sweep, screenshots at 1280/390/320 and reduced motion); independent review pending
- Proposed category `arts` (艺术 / Arts), subtopic `music` (音乐 / Music), stage `senior`. This is a deliberate widening: the site had no arts/music category; the nearest homes were `physics/waves` (acoustics) and `math/applied/music-theory` (a short step page on interval names, scale degrees and cadences, which does not touch consonance, tuning or the number twelve). Registration needs the new category, subtopic and an `arts/index.html` redirect.
- Format: long interactive essay in the style of `demos/scarcity-moves` (see `/tmp/agent-tasks/standard/STANDARD.md`, `specs/essays.md`). No provenance label yet, no `lesson-shell.js`.
- Files: `index.html`, `copy.zh.js` (all visible text; English to be translated), `models.js` (pure models + the live-sentence branch choosers, UMD), `app.js` (wiring, drawing, Web Audio, i18n, on-screen gating), `REGISTRY.json`, `tests/models.cjs`, `tests/browser.cjs` (env `ESSAY_BASE_URL`, optional `SHOT_DIR`).

## The one question

Why do some notes sound good together, and why does a piano have twelve keys to the octave?

Answer built by the essay: a note is a comb of harmonics (ch1); simple ratios make combs coincide (ch2); near-misses beat and turn rough (ch3); summing roughness over all partial pairs makes the simple ratios appear as dips (ch4), and the dips move when the spectrum changes (ch5), so "consonance" in this sense belongs to the spectrum. Building a scale from that smoothest interval, the fifth, does not close (ch6); twelve equal steps is the smallest division that gets the fifth nearly right (ch7); the price is audible in the thirds (ch8). Ch9 states what the physical account does not explain (preference, culture, other tuning systems); ch10 gives three questions and three ear experiments.

## Changes from the planning list

- Kept the planned order. The planned "beats and roughness" chapter was split into ch3 (two pure tones) and ch4 (the summed dissonance curve) so that the reader first owns the Plomp–Levelt curve and then sees it summed; the inharmonic-timbre experiment became its own ch5 because it is the evidence for the chapter's claim and needed its own controls.
- Ch6 added the three-gap observation (two step sizes exactly at 2, 3, 5, 7, 12 notes) because it ties the pentatonic/diatonic/chromatic sizes to ch7's record list without being told.
- Ch7 shows that 12 × (12-TET fifth error) = −comma, tying ch6 and ch7.
- Ch8 compares three systems (12-TET, 5-limit just in C, Pythagorean in C) across all twelve keys, since "every key equally out of tune" is only visible against a system where it is not true.
- The ending (ch10) is three questions and three ear experiments, not a recap.

## Chapters

Each: law · everyday case · model · what the reader discovers · limits.

1. **一个音，其实是一叠音** (`#ch1`). Case: a plucked guitar string. Model: ideal plucked string, harmonic n ∝ sin(nπβ)/n² (Fourier series of the triangular initial shape); f0 = C3 = 130.81 Hz; reader controls harmonic count 1–16, pluck point p/24 (p = 1..12), drop the fundamental. Repetition rate = f0 · gcd(sounding harmonic numbers). Discover: pitch (period 7.64 ms) unchanged as harmonics are added or the fundamental removed; pluck at 1/6 silences 6, 12; at 1/2 all even; only when every remaining harmonic shares a factor (e.g. only the 2nd left) does the period change. Links: standing-wave step 3, Fourier step 5. Limits: stiffness, body resonance.
2. **简单的比，共用的泛音** (`#ch2`). Case: octave singing. Model: two combs of 10 harmonics (amplitude 0.88ⁿ⁻¹) at C4 and C4·p/q·2^(detune/1200); exact coincidences = ⌊10/max(p,q)⌋ (also brute-forced). "Interfering pair" (red) = a non-coinciding pair whose Plomp–Levelt roughness exceeds 25 % of the pure-tone maximum (a display threshold I chose). Discover: 5/3/2/2/1/0/0 shared pairs for 2:1, 3:2, 4:3, 5:4, 6:5, 16:15, 45:32; detuning splits each coincidence into a beating pair at |q·f2 − p·f1|.
3. **拍和粗糙** (`#ch3`). Model: beats (envelope |2cos(πΔt)|) and Plomp–Levelt roughness in Sethares' parameterisation d = min(a1,a2)·5·(e^(−3.51·s·Δ) − e^(−5.75·s·Δ)), s = 0.24/(0.0207·f + 18.96); closed-form peak Δ* = ln(5.75/3.51)/(5.75 − 3.51) · (0.0207 f + 18.96)/0.24. Reader: base 110–880 Hz (semitone steps), Δ 0–100 Hz. Discover: peak at 25.8 Hz (99 cents) at 440, 19.5 Hz (283 cents) at 110, 34.1 Hz (66 cents) at 880: the same interval is rougher low. Limits: averaged ratings; constants fitted by Sethares, not physiological.
4. **把粗糙加起来** (`#ch4`). Model: Sethares' dissonance measure: sum over all pairs of partials of two tones with N harmonics (amplitude 0.88ⁿ⁻¹), lower tone C4; dips found as local minima with ≥ 0.4 % prominence (relative to the curve's range) and refined by golden-section search; a dip is labelled p/q when within 1 cent of a ratio with q ≤ 9. Reader: N 1–10, interval 0–1250 cents, prev/next-dip buttons. Discover: N = 6 → dips at 6/5, 5/4, 4/3, 3/2, 5/3, 2/1 plus a shallow one at 967 cents (1.4 cents from 7/4); deepest at 2/1 and 3/2; N = 1 → no dips, < 5 % of peak from 720 cents; N = 2 → a shallow dip at 688 cents and the octave; 9:8 first appears at N = 9; 16:15 never within N ≤ 10; 702 → 690 cents raises roughness 0.60 → 1.11.
5. **换一种音色，低谷就搬家** (`#ch5`). Same model and formula as ch4 with other spectra: stretched partials f_n = f·A^(log₂ n) (Sethares' stretched spectra), and an ideal free–free uniform bar (roots of cos x·cosh x = 1, ratios 1 : 2.76 : 5.40 : 8.93 : 13.34 : 18.64). Reader: timbre, stretch A 1.85–2.15. Discover: the octave dip sits exactly at cents(A) over the whole slider (pinned per step); at A = 2.1 the dip is at 1284 cents and pure 2:1 is 36.6 × as rough as the new dip; the bar has no dip at 2:1.
6. **一个五度接一个五度** (`#ch6`). Model: Pythagorean chain k·log₂(3/2) mod 1, k = 1..12; comma = 1200·log₂(3¹²/2¹⁹) = 23.46 cents. Discover: two step sizes only at 2, 3, 5, 7, 12 notes (294.13/203.91; 203.91/90.22; 113.69/90.22), never more than three (three-gap theorem); the 13th note lands 23.46 cents past C.
7. **为什么偏偏是十二** (`#ch7`). Model: continued fraction of log₂(3/2) = [0; 1, 1, 2, 2, 3, 1, 5, 2, 23, …], convergents 1/2, 3/5, 7/12, 24/41, 31/53; best k/N for 3/2 and 5/4 with errors in cents; record holders 1, 2, 3, 5, 7, 12, 29, 41, 53. Reader: N 5–60; A/B playback N-ET then just. Discover: 12 → −1.96 / +13.69; 12 × −1.955 = −23.46 (the comma); 19 → −7.22 / −7.37; 31 → −5.18 / +0.78; 53 → −0.07 / −1.41; no N ≤ 30 gets both within 5 cents.
8. **平均律** (`#ch8`). Model: 12-TET, 5-limit just in C (1, 16/15, 9/8, 6/5, 5/4, 4/3, 45/32, 3/2, 8/5, 5/3, 9/5, 15/8), Pythagorean in C (chain A♭…C♯); major-triad errors per key; beat rates |4·f3 − 5·f1| and |2·f5 − 3·f1| for ideal harmonic tones. Discover: ET every key +13.69 / −1.96; C4 third beats 10.4/s, C3 5.2/s, C4 fifth 0.89/s (C3 0.44/s); just D and B♭ wolf (−21.51), E/A/B thirds +41.06; Pythagorean C♯ wolf (−23.46), E/F♯/B thirds −1.95. A DOM table lists ET − just for all twelve intervals.
9. **这套解释能走多远** (`#ch9`). No model. Confidence-tagged claims (see sources).
10. **自己去听** (`#ch10`). Three questions, three ear experiments (beats on a guitar, counting beats on a piano with the model's 5.2/s and 0.44/s marked as model values, low-register muddiness), summary, related pages.

Model reuse by name: ch4 uses ch3's curve; ch5 is ch4's model with another spectrum; ch7 reuses ch6's comma; ch8 reuses ch3's beats and ch2's coinciding partials.

## Sound

- Web Audio, sine oscillators only (additive synthesis), one shared `AudioContext` created inside the first play-button click handler (never on load, scroll or slider moves, never while muted). One demo plays at a time. A fixed control (bottom right) has a mute toggle and, above 480 px wide, a volume slider; on phones the volume slider is hidden (hardware volume) and only the mute button shows.
- Every audio demo has a visual twin that runs with sound off: spectra and waveforms (ch1), combs (ch2), the beating envelope with a moving playhead (ch3), the curve and cursor (ch4–5), the circle lighting the sounding note (ch6, `data-now`), the "now playing: N-ET / just" readout (ch7), the beat-envelope plot with playhead (ch8). Under reduced motion the playheads do not move.
- `window.__audioState()` is a read-only test hook.

## Real-world facts and sources (each opened 2026-11-11)

| Claim on the page | Source opened |
| --- | --- |
| Roughness formula and constants (d* 0.24, s1 0.0207, s2 18.96, b1 3.51, b2 5.75, C 5, min amplitude) | W. A. Sethares, "dissmeasure" code page, sethares.engr.wisc.edu/comprog.html |
| Plomp & Levelt 1965: consonance of simple-tone intervals tracks critical bandwidth; Helmholtz's beating account | Plomp R, Levelt WJM, *J Acoust Soc Am* 1965;38:548–560, abstract on mpi.nl publication page |
| "almost any interval can be made consonant or dissonant by proper choice of timbre"; gamelan spectra related to gamelan scales (presented on the page as Sethares' argument, not settled) | Sethares, *Tuning, Timbre, Spectrum, Scale* book page, sethares.engr.wisc.edu/ttss.html |
| Missing fundamental: pitch unchanged when F0 energy removed; pitch = correlate of periodicity | Oxenham AJ, Pitch perception, *J Neurosci* 2012;32:13335 (PMC3481156, full text) |
| Consonance preference correlates with harmonicity preference, not beat aversion; musical experience | McDermott, Lehr, Oxenham, *Curr Biol* 2010;20:1035 (PMC2885564) |
| Tsimane' rate consonant and dissonant chords equally pleasant; Western-like responses to roughness and discrimination; Bolivian towns weaker preference than US; authors attribute preference to exposure | McDermott, Schultz, Undurraga, Godoy, *Nature* 2016;535:547, abstract (carta.anthropogeny.org and RePEc records) |
| Fusion of simple-ratio intervals in Tsimane' and US listeners (octave > fifth, fourth > third); fusion does not predict pleasantness | McPherson et al., *Nat Commun* 2020;11:2786 (PMC7270137) |
| Zhu Zaiyu: numerical specification of 12-TET 1584; Stevin c. 1605; priority disputed | Wikipedia "Equal temperament" (and search summary of "Twelfth root of two") |
| 三分损益法 first in 《管子·地员》, ×2/3 and ×4/3; same family as Pythagorean "五度相生律" | zh.wikipedia "三分损益法" |
| Slendro: five roughly equal pitches; tuning varies between gamelan sets | Wikipedia "Slendro" |
| Arabic maqam: neutral seconds; 24-tone system a notational convention | Wikipedia "Arabic maqam" |
| A4 = 440 Hz (ISO 16, 1975) | Wikipedia "A440 (pitch standard)" (ISO page itself returned 403) |

Everything else with a number is the page's own model output (cents, ratios, beat rates, counts), recomputed by `tests/models.cjs`.

## Tuned rather than sourced

- Harmonic amplitudes 0.88ⁿ⁻¹; 6 partials by default; lower tone C4 for ch2/4/5/7/8, C3 for ch1.
- The 25 % threshold for "interfering pair" in ch2; dip prominence threshold 0.4 % and the 1-cent labelling tolerance in ch4–5.
- Synthesis gains, envelopes and durations.

## Checked / not checked

Checked: `node tests/models.cjs` (11,700 checks: every prose number recomputed, every live-sentence branch walked over each control's full range, an allow-list of every number in the chapter prose); `tests/browser.cjs` (zh at 1280/390/320, sound gating/mute/volume, muted visual twins, keyboard, toggle without `copy.en.js`, all eight models at extremes, reduced motion); canvas sweep; screenshots at 1280/390/320.

Not checked: how the synthesised sounds actually sound on real speakers (headless runs only; no human listening test); the English copy (not written); the beat rates on a real piano (stated on the page as model values); the full text of Plomp & Levelt 1965 and of McDermott 2016 (abstracts only).

## Round 3 finish (2026-12-02)

- Built-By: Claude Code (claude-opus-5-5), round 3 finisher, ruling TASK-graph-r3.md §3.B9. zh only; English is left to the translator. No `page.json` was written, and the page stays in the old format.

### What changed

- **Format.** The page is still old-format (`index.html` + `copy.zh.js`). `scripts/convert-essay.cjs` only runs on a page that is live in `pages.config.js` and has a `copy.en.js`. Convert after translation and registration. All links are bare `<a href="../../../…">text</a>`, which the converter's resolver turns into `[[refs]]`.
- **Narration bug fixed (ch7).** At N = 24 the sentence said "还不如 12 等分（−1.96）", but 24-EDO's best fifth is exactly 12-EDO's.
  - Added `ch7.say.tie`, chosen in `models.js` `say.ch7` when the best-fifth error equals the previous record's.
  - N = 24 is the only such case in 5–60. The test now also asserts that every `norecord` N is strictly worse than its previous record.
- **Narration bug fixed (ch4).** `ch4.say.between` said that moving toward the nearest dip lowers roughness. At N = 6, 926 cents, the nearest dip by cents is the shallow 967 one, which sits higher than the cursor (x = 0.975).
  - Added `ch4.say.slope`. `say.ch4` now takes the curve value.
  - The test walks N 1–10 × every cent and asserts that "between" is above its dip, and that "slope" has a deeper dip on the other side.
- **Wording fix.** `ch4.say.indip` no longer says "许多泛音正好重合": most dips have only one coinciding pair among the first N partials.
- **Other branches checked by sweep.** The ch5 stretched ratio is at least 6.36 over the whole slider. The ch2 partial numbering and the ch8 per-key claims were recomputed in `rederive.py` and are correct: "比平均律还糟" appears only on keys whose third is +41.06, and Pythagorean "off" keys are exactly 81:64. The ch1 and ch3 branches were read in code only.
- **Seven static diagrams** (inline SVG before each lab, text in `dg1`–`dg7` keys in `copy.zh.js`):
  - ch1: string modes 1–4 with their nodes.
  - ch2: the 3:2 combs.
  - ch3: beats as two waves and their sum.
  - ch4: pairs of partials, with coinciding, rough and far pairs.
  - ch5: harmonic, stretched ×2.1 and free–free bar partials.
  - ch6: twelve fifths on the octave circle, with the 23.46-cent gap drawn to scale.
  - ch8: ET against just intonation, zoomed for M3, m3 and P5.
  - Diagram numbers are pinned in tests. Note letters (C, G…) and digits are literal SVG text, not copy keys, because they are the same in both languages.
- **Must-links added** (all live; the test checks each one):
  - `music-theory#step0` (ch2) and `music-theory#step2` (ch8, harmonic function).
  - `sound-vibration#step2`, `sound-waves#step1` (ch1).
  - `frequency-response#step5` (the `resonance` concept; ch1 limit) and `vowel-space#step1` (ch1 limit).
  - `interference#step1` (ch3) and `wavelets#step2` (ch3 critical band).
  - `fractions#step1` (ch6), `exponents-logarithms#step2` and `number-combinatorics#step1` (ch7: the continued fraction is the Euclidean algorithm).
  - `signal-detection#step3` (ch8, discrimination threshold, qualitative only) and `sampling#step3` (hero sound note).
  - Already linked: standing-wave, fourier #step5 (spectrum) and #step2 (superposition).
- **Frontier fact added (ch5.p3).** Marjieh, Harrison, Lee, Deligiannaki, Jacoby, *Nat Commun* 2024, doi:10.1038/s41467-024-45812-z (US and Korean listeners, about 235k judgments).
  - Changing timbre reshapes preferred intervals, even towards inharmonic ones.
  - With bonang timbre, the preferred intervals correspond to slendro.
  - The page labels the timbre effect as demonstrated, and the origin of gamelan scales as inference. The source is in the footer.
- **Tests.** `tests/models.cjs` passes 32,877 checks. New checks: the tie, the ch4 slope/between semantics, the diagram numbers and geometry, every `data-i18n` key in index.html exists, the must-links, and no dead relative links. Every anchored must-link target was grepped for its `id="stepN"`, and all exist.

### Fact check (2026-12-02)

- **Sethares constants** re-opened on sethares.engr.wisc.edu/comprog.html: Dstar 0.24, S1 0.0207, S2 18.96, C1 5, C2 −5, A1 −3.51, A2 −5.75. The pair weight is `min` of the amplitudes, and Fmin is the lower frequency. These match `models.js`.
- **McPherson 2020** full text (PMC7270137): both groups fuse the octave most, then the fifth and fourth; the third is less fused; fusion does not predict pleasantness. This matches ch9.c2.
- **Zhu Zaiyu 1584 and Stevin c. 1605**: consistent across secondary sources (Wikipedia, a search summary of Britannica and other references). Britannica itself returned 403. Still secondary-sourced; the prose already says priority is disputed.
- **Model numbers** re-derived independently in `.agent/graph-r3/b9-music/rederive.py`. All prose numbers agree: Sethares peaks, dips at N = 1/2/6/8/9/10, 0.60 → 1.11, 1284 cents and ×36.6, bar ratios, comma, step sizes, CF terms, records, EDO errors, ET/just/Pythagorean triads and beat rates.
- **Still unverified:**
  - Full texts of Plomp & Levelt 1965 and McDermott 2016. Attempted on 2026-12-02 and blocked: the only open Plomp & Levelt PDF (math.miami.edu course page) redirects away, and no open copy of McDermott 2016 was found. Abstracts only.
  - The Marjieh paper's body: nature.com and its PDF redirect to a login, and the PMC and MPG mirrors returned a browser check or 403. The claims come from the abstract (Cambridge music faculty page) and the Cambridge news release of 27 Feb 2024; volume and article number are not stated.
  - 管子·地员, slendro and maqam rest on Wikipedia.
  - No listening test.

### Concepts (9, as ruled) and aliases

`harmonics-and-timbre` #ch1, `simple-ratios-shared-harmonics` #ch2, `beats-and-roughness` #ch3, `dissonance-curve` #ch4, `timbre-moves-consonance` #ch5, `pythagorean-tuning-comma` #ch6, `why-twelve-notes` #ch7, `equal-temperament` #ch8, `consonance-culture` #ch9. Ch10 (ending) owns none.

Alias changes in REGISTRY.json:
- **Dropped:** "fundamental frequency", which stays with `standing-wave`; 协和音程, which stays with `musical-intervals`; and its en mirror "consonant intervals".
- **Kept:**
  - On `dissonance-curve`: 为什么有些音放在一起好听, "why do some notes sound good together" and "consonance".
  - On `equal-temperament`: 十二平均律.
- **The registrar must remove from `musical-intervals` (shared file):** 为什么有些音放在一起好听, "why do some notes sound good together", "consonance", 十二平均律, and probably the en mirror "twelve-tone equal temperament". The ruling names only the zh term for that last one; decide.
- **Near-duplicates left, flagged for the registrar:**
  - 为什么八度听起来像同一个音 / "why do octaves sound the same" (ch2) against `musical-intervals`' 为什么高八度听起来像同一个音 / "why does an octave sound like the same note".
  - 连分数 / "continued fraction" lands here; no live concept owns it (quantum's Shor concept only mentions it in desc).

`relatedPages` updated to match the new links: sound-vibration, frequency-response, vowel-space, wavelets, fractions, number-combinatorics and signal-detection were added.

### Edges (as ruled, for the registrar)

`standing-wave>+harmonics-and-timbre:foundation`, `fourier>+harmonics-and-timbre:foundation`, `+harmonics-and-timbre>+simple-ratios-shared-harmonics:foundation`, `musical-intervals>+simple-ratios-shared-harmonics:foundation`, `interference>+beats-and-roughness:foundation`, `+beats-and-roughness>+dissonance-curve:foundation`, `+simple-ratios-shared-harmonics>+dissonance-curve:connection`, `+dissonance-curve>+timbre-moves-consonance:foundation`, `fractions>+pythagorean-tuning-comma:foundation`, `+pythagorean-tuning-comma>+why-twelve-notes:foundation`, `euclidean-algorithm>+why-twelve-notes:connection`, `+why-twelve-notes>+equal-temperament:foundation`, `exp-log>+equal-temperament:foundation`, `+equal-temperament>harmonic-function:connection`, `+dissonance-curve>+consonance-culture:connection`.

### For the registrar

- Plain-text mentions of unregistered drafts: none.
- The `arts` category, the `music` subtopic, an `arts/index.html` redirect and the atlas region (TASK §5.3) are needed before import.
- `tests/browser.cjs` was not re-run. Only a file:// smoke load was done (`.agent/graph-r3/b9-music/smoke.cjs`): no errors except the expected missing `copy.en.js`. Labels in all 7 diagrams are non-empty, inside the SVG, non-overlapping and at least 11 px at 1280 and 320. The translator should re-run browser.cjs after `copy.en.js` exists.
- Ready for translation.

## Status 2026-12-02 (reviewer)

- Verified-By: Claude Code (claude-opus-5-5), independent reviewer. Scope: models, sources, en against zh, English terminology, one en smoke load.
- **Models re-derived** in my own script (`.agent/graph-r3/rev-b9-music/rd.py`): Sethares peaks 25.8 Hz / 99 c at 440, 19.5 Hz / 283 c at 110, 34.1 Hz / 66 c at 880; dips for N = 1, 2 (688), 6 (6/5…2/1, plus 967.45 c, 1.38 c from 7/4), 9 (9/8); fifth ±12 c ratio 1.85 (0.60 → 1.11); stretched 2.1 dip 1284.47 c, ratio 36.6; bar 2.757 / 5.404 / 8.933; comma 23.46; three-gap steps; CF convergents and records 1, 2, 3, 5, 7, 12, 29, 41, 53; EDO errors for 12/19/31/53; triad beats 10.4 / 5.2 / 0.89 / 0.44. All agree.
- **Sources checked:** Marjieh 2024 (Europe PMC record and abstract: Nat Commun 15:1482, 235k judgements, US and South Korea, inharmonic preferences, slendro; bonang from the Cambridge release); McDermott 2016 (Europe PMC abstract: equal pleasantness for consonant, dissonant and vocal harmonies; Western-like discrimination and response to roughness; town residents weaker than US); Zhu Zaiyu 1584, 律学新说 (Wikipedia); slendro five roughly equal notes, tuning varies per gamelan (Wikipedia); Sethares constants and Plomp–Levelt citation match the footer.
- **Fixes:** the footer now reads Nat Commun 2024;15:1482 (zh and en). In en: ch1 overtones/partials terminology; ch2.p3 phrasing; ch5.limit "piano plates" changed to "metallophone bars" (琴片); ch6.limit restores the dropped 三分损益 reference; ch8.say.pyth.near now says "back (downward)" for 往回; four SVG labels shortened because they overflowed or overlapped (dg1.node, dg2.up/lo, dg3.sum, dg4.near).
- **Smoke (en, http, 320 and 1280):** 0 console errors, 68 SVG labels inside, no overlaps, no horizontal scroll, and the only CJK text is the 中 toggle. `tests/browser.cjs` was not run.

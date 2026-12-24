# BRIEF · physics/modern/what-entanglement-is

量子纠缠是什么意思：两个粒子是不是事先商量好的 / Quantum Entanglement Explained: Did the Two Particles Agree in Advance?
Entry: round-3/BRIEFS-13-24.md, R18 and A1; rules in kg-1222/WRITER.md and round-3/WRITER-TASK.md. Essay by Claude Code (claude-opus-5-6), 2026-12-24.

**Q.** 两个粒子隔得再远也“一致”，会不会只是出发前就商量好了？
**Answer.** No. Any agreed plan wins the card game at most 75% of the time; an entangled pair reaches 85.4%, and experiments go past 75%. Either side alone
is a fair coin, so no message. At least one of three assumptions fails; which one is open.

**Order of work.** The lead's instruction (24 December) put the card game first, so the page opens with it instead of a recap chapter, and the lab list
differs from the brief: Mermin's three-setting device is left out (one game carries the page; its statistic trap goes with it), and "add noise" is a slider in Lab 3.
**Not repeated from `what-quantum-computers-do#ch3`** (it keeps `entanglement-chsh`): the four movable angles, "best angles", per-deal bars. Lab 1 there does not exist
(the reader writes the plan); Lab 2 is about luck and the number of rounds; Lab 5 sends a picture instead of reading one percentage. Same names (阿丽丝, 鲍勃), same rule
(a ⊕ b = x ∧ y), same angles 0°, 45°, 22.5°, −22.5°, same state, same 85.4%. Photon angles everywhere (cos²θ), as on that page and in Malus's law on what-travels-through-empty-space.

## Outline

| Ch | Question | Lab / diagram |
|---|---|---|
| 1 | How often can you win if you agree on a plan? | **Lab 1** write a plan; Fig. 1 the loop |
| 2 | Aren't they a pair of gloves? | Fig. 2 angles; **Lab 2** rounds and luck (simulated) |
| 3 | What is an entangled state? | Fig. 3 gloves and pair, 0° and 45° |
| 4 | What was bothering Einstein? | Fig. 4 people |
| 5 | What does Bell's theorem say? | Fig. 5 three steps; **Lab 3** angle, note, purity |
| 6 | Has anyone done the experiment? | Fig. 6 five results as win rates |
| 7 | Could the instruments have been fooled? | **Lab 4** playing dumb; Fig. 7 Delft timing |
| 8 | Faster than light? | **Lab 5** a picture for Bob |
| 9 | What is ruled out, what is left? | Fig. 8 three assumptions |
| 10 | What is it used for? | Fig. 9 teleportation |
| 11 | December 2026, and reading the news | tags, three questions |

**Links.** quantum-basics; what-quantum-computers-do (page, #ch3, #ch9); what-travels-through-empty-space#ch6; probability-frequency#step2; binomial-normal#step5;
hypothesis-testing#step0; relativity#step2, #step5; a-secret-in-public#ch9. Not linked: double-slit (nothing here needs it).

## For the registrar

**New concepts:** `+quantum-entangled-state`, `+hidden-variables-instruction-sets`, `+bell-theorem`, `+bell-test-loopholes`, `+entanglement-interpretations`, `+entanglement-uses`,
`+entanglement-frontier`. `+entanglement-monogamy` of the brief is a paragraph in ch10 and an alias of `entanglement-uses` (limit of six plus frontier).

**Alias moves (A1), to do together with registration:** from `entanglement-chsh` to this page (whole question): 量子纠缠, "entanglement", 鬼魅般的超距作用, "spooky action at a
distance"; to `bell-theorem`: 贝尔不等式, "Bell inequality". They stay there: CHSH, 不可通信定理, "no-signalling", "can entanglement send messages faster than light".
They are not in REGISTRY.json yet, because `entanglement-chsh` still holds them. Whole-question phrases for the page: "quantum entanglement explained", 量子纠缠是什么意思, 量子纠缠是真的吗.
All 72 names in REGISTRY.json were compared by script with the registry at 1bc51eaa4 (2064 concepts): none taken.

| Edge (from > to) | Type | Chapter |
|---|---|---|
| quantum-amplitude > quantum-entangled-state | foundation | ch3 |
| poynting-inverse-square-pressure > quantum-entangled-state | foundation | ch3 (Malus's law) |
| quantum-entangled-state > hidden-variables-instruction-sets | foundation | ch4 |
| hidden-variables-instruction-sets > bell-theorem | foundation | ch5 |
| bell-theorem > entanglement-chsh | foundation | ch2, ch5 |
| entanglement-chsh > entanglement-uses | application | ch10 |
| bell-theorem > bell-test-loopholes | foundation | ch7 |
| binomial-normal > bell-test-loopholes | foundation | ch7 (0.039) |
| bell-theorem > entanglement-interpretations | foundation | ch9 |
| quantum-entangled-state > decoherence-noise | foundation | ch3 |
| entanglement-uses > entanglement-frontier | application | ch11 |

**Pages that should link back:** what-quantum-computers-do ch3 (what Bell's theorem rules out; the loopholes), quantum-basics (end: two particles), relativity #step5 (does entanglement
beat light?), a-secret-in-public ch9 (post-quantum mathematics against keys by physics), hypothesis-testing (196 of 245), double-slit #step3.

## Sources (opened 2026-12-24)

**Text of the source itself read, in the parts used**
- Einstein, Podolsky, Rosen 1935 https://journals.aps.org/pr/pdf/10.1103/PhysRev.47.777 : four pages; last sentence
- Bell 1964 https://journals.aps.org/ppf/pdf/10.1103/PhysicsPhysiqueFizika.1.195 ; CHSH 1969 https://journals.aps.org/prl/pdf/10.1103/PhysRevLett.23.880
- Freedman, Clauser 1972 https://journals.aps.org/prl/pdf/10.1103/PhysRevLett.28.938 : about 200 h, 0.050 ± 0.008 against ≤ 0
- Aspect, Grangier, Roger 1982 https://journals.aps.org/prl/pdf/10.1103/PhysRevLett.49.91 : S = 2.697 ± 0.015, predicted 2.70 ± 0.05
- Aspect, Dalibard, Roger 1982 https://journals.aps.org/prl/pdf/10.1103/PhysRevLett.49.1804 : 10 ns against 40 ns, 5 standard deviations (switching quasi-periodic, not random: Stanford Encyclopedia, Bell's Theorem, section 5; said in ch6)
- Stanford Encyclopedia, Quantum Entanglement and Information https://plato.stanford.edu/entries/qt-entangle/ : Schrödinger 1935, "the characteristic trait"; he coined the word (reviewer)
- Aspect 2015 https://physics.aps.org/articles/v8/123 : the loopholes, two thirds, what stays open
- Hensen 2015 https://arxiv.org/pdf/1508.05949 : 245 trials, k = 196, 220 h, 1,280 m, 4.27 µs, 90 ns to spare, p = 0.039 (complete) and 0.019 (conventional)
- Giustina 2015 https://arxiv.org/pdf/1511.03190 : 58 m, 78.6% and 76.2%, 3.74e-31 (the Stanford Encyclopedia prints 3.4e-31; the paper is followed)
- Shalm 2015 https://arxiv.org/pdf/1511.03189 : 184.9 m, 74.7% and 75.6%, 5.9e-9, adjusted 2.3e-7
- Storz 2023 https://www.nature.com/articles/s41586-023-05885-0 : S = 2.0747 ± 0.0033, 2^20 trials, P < 1e-108
- Stanford Encyclopedia, Bell's Theorem (rev. 25 Jan 2024) https://plato.stanford.edu/entries/bell-theorem/ : sections 3.2, 4, 8; Holt and Pipkin, Clauser 1976
- Toner, Verstraete https://arxiv.org/pdf/quant-ph/0611001 : S² + S² ≤ 8
- Bennett and five others 1993 https://journals.aps.org/prl/pdf/10.1103/PhysRevLett.70.1895 : two bits, original destroyed
- Nobel 2022 https://www.nobelprize.org/prizes/physics/2022/press-release/ and the popular background (PDF linked there): citation, shares, Freedman 1944–2012, Bell 1928–1990
- UK NCSC, 5 August 2025 https://www.ncsc.gov.uk/whitepaper/quantum-networking-technologies
- Gibney's survey for Nature, July 2025, as reprinted https://www.scientificamerican.com/article/physicists-divided-on-what-quantum-mechanics-says-about-reality/

**Second-hand (said in ch6):** Wu and Shaknov 1950. The paper (doi 10.1103/PhysRev.77.136) asked for a login. From Y. Shi https://arxiv.org/pdf/2502.06458 and https://arxiv.org/pdf/2507.13582.

**Abstract only**
- Weihs and others 1998 https://arxiv.org/abs/quant-ph/9810080 (400 m from the Stanford Encyclopedia) ; Wiseman 2014, The Two Bell's Theorems of John Bell https://arxiv.org/abs/1402.0351 (reviewer)
- Garg, Mermin 1987 https://journals.aps.org/prd/abstract/10.1103/PhysRevD.35.3831 (83%) ; Eberhard 1993 https://journals.aps.org/pra/abstract/10.1103/PhysRevA.47.R747
- BIG Bell Test https://arxiv.org/abs/1805.04431 ; quasars 2018 https://arxiv.org/abs/1808.05966 ; Salart 2008 https://arxiv.org/abs/0808.3316 ; second Delft run https://arxiv.org/abs/1603.05705 ; Rosenfeld 2017 https://arxiv.org/abs/1611.04604
- Micius 2017 https://arxiv.org/abs/1707.01339 ; teleportation 1997 https://arxiv.org/abs/1901.11004 , 2017 https://arxiv.org/abs/1707.00934
- Device-independent keys 2022 https://arxiv.org/abs/2109.14600 , https://arxiv.org/abs/2110.00575 ; Oxford https://arxiv.org/abs/2407.00835 , published in Nature 638, 383, 5 February 2025 https://www.nature.com/articles/s41586-024-08404-x ; Delft city link 2024 https://arxiv.org/abs/2404.03723 ; ATLAS https://arxiv.org/abs/2311.07288
- 2026: Nature 2 February https://www.nature.com/articles/s41586-026-10177-4 with https://arxiv.org/abs/2602.08472 ; Science 5 February https://arxiv.org/abs/2602.09596 ; preprint of October https://arxiv.org/abs/2610.27854
- Micius keys 2020 https://www.nature.com/articles/s41586-020-2401-y (web page, abstract and parts of the text: 1,120 km, 0.12 bits/s, error rate 4.5% against about 6.0% allowed, 3,100 s of data)

**Not opened:** Mermin 1981 and 1985 (blocked), so not cited.

## Writer's own settings
The card game's story; seeds; 5,000 rounds at most; bands of two standard deviations; Lab 3's note (one hidden direction) and white noise; Lab 4's strategy (one partner guesses, the other
may stay silent; roles drawn beforehand); Lab 5's 9 × 9 pictures; 300 dots.

## Tests
`node physics/modern/what-entanglement-is/tests/models.cjs` · `tests/browser.cjs` (own server, ESSAY_PORT, default 19061; SHOTS=dir for pictures).
Independent checks: all 16 plans by hand formula; agreement from the state vector; the note by adding up directions; the threshold 2√2 − 2; the tail for 196 of 245 built up round by round.

## Reviewer, please look at
1. Ch9: the three assumptions, and which view gives up which. No view is favoured.
2. Ch7: Lab 4 and "82.8%" beside the 75–79% of the 2015 photon tests (strong and weak entanglement).
3. Ch8 against what-quantum-computers-do ch3.
4. Ch6: Wu's experiment, second-hand; "first" is given as Yang's words.
5. Ch10: "exclusive" and what a high win rate shows about an eavesdropper.

**Status 2026-12-24 (writer).** Written, built in a clone of reg-repo main (1bc51eaa4), checked on the final build: 585/585 model checks, 543/543 browser checks (zh and en at 1280, 390, 320; reduced motion in five of six runs,
normal motion at 390 en), canvas sweep PASS (546 states), `--check` OK. Not registered; page.json has no status.

**Status 2026-12-24 (reviewer).** READY. Not written by the reviewer. Corrected in both languages: ch6 (Aspect's switching was nearly periodic, Weihs 1998 added; Wu: what Bohm and Aharonov compared, second reason it could not test Bell);
ch9 (QBism and the relational view also loosen "single results"; collapse theories: the link is in the law, with no past cause; new paragraph on whether "nature is non-local", after Wiseman 2014, no side taken);
ch10 (Ekert 1991; the Micius check was an error rate, 4.5% against about 6%; 36 minutes of contact; Oxford is Nature 2025, not a preprint); ch11 (the 10 km were spooled fibre, so not "out of the room"); ch4 (Schrödinger, "spooky");
ch5 (the notes must not know the angles); ch1 (shared and private coins); ch2 (Tsirelson named); Lab 4 button says simulated; English description ("no agreed plan beats 75%").
Checks on the final build, in a scratch clone of reg-repo main (1bc51eaa4): `OK physics/modern/what-entanglement-is: outputs match the sources`, `585/585 model checks passed`, `543/543 browser checks passed`,
`PASS: canvas growth (1 pages, 6 canvases, 0 bad)`, `PASS: 546 canvas states`. All labs and diagrams looked at at 320 px, zh and en, labs default and switched.

**Live sentence to correct** (`what-quantum-computers-do` ch3.p3): S is not the plain sum of the four correlations (that would be 1.41); the one for x = y = 1 is subtracted.
- zh, for "换成相关性的写法，四种组合的相关系数之和 S = 2√2 ≈ 2.83，超过经典的上限 2。": 换成相关性的写法，把另外三种组合的相关系数相加，再减去 x = y = 1 那一种的，得到 S = 2√2 ≈ 2.83，超过经典的上限 2。
- en, for "Written as correlations, the sum of the correlation coefficients over the four combinations is S = 2√2 ≈ 2.83, above the classical limit of 2.": Written as correlations, add the correlation coefficients of the other three combinations and subtract the one for x = y = 1: this gives S = 2√2 ≈ 2.83, above the classical limit of 2.

Verified-By: Claude Code (claude-opus-5-6), a separate session from the writer: independent review of claims, sources, models, both languages, graph names, browser tests and screenshots

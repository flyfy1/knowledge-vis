---
lang: en
---

::: strings
docTitle: Atomic Structure · One Interaction at a Time
back: ← Knowledge Index
pageTitle: Atomic Structure
tagline: An atom is not a solid ball: a tiny nucleus at the centre holds almost all the mass, and electrons arrange themselves in layers outside it. The proton count decides what it is; the outermost electron count decides how reactive it is — change the numbers and watch everything recompute.
foot: Atomic Structure · One Interaction at a Time
navLabel: Step navigation
nav0: 0 Zoom in
nav1: 1 Protons fix identity
nav2: 2 Electron layers
nav3: 3 The outer layer
nav4: 4 Ions
nav5: 5 Quiz
nav6: 6 Wrap-up
lbProton: proton
lbNeutron: neutron
lbElectron: electron
lbNucleus: nucleus
lbShell: Layer {n}
s0pick: the picked one (carbon)
:::

## Zoom into one atom: a tiny nucleus, and a lot of empty space {#step0 h2=s0t h2part=1}

::: html step0-1
s0k: STEP 0 · ZOOM IN
s0e: This step answers: is an atom solid inside? The previous page zoomed matter into a crowd of **particles** (the tiny units matter is made of). Here we pick out one of them — a carbon atom — and zoom further. Drag the slider to enlarge it: the small cluster in the middle is the **nucleus** (the tiny lump at the very centre that carries almost all the mass; it holds protons and neutrons), and the dots on the rings are **electrons** (tiny particles with negative charge). The rings only mark roughly which layer an electron lives in — they are not tracks (Step 2 explains). Use the highlight buttons to look at the two parts separately.
canvasLabel: Diagram of the atomic structure for this step; controls are described above
zoomLab: Zoom (arrow keys work)
hlNuc: Highlight the nucleus
hlElec: Highlight the electrons
reset: Reset this step
:::

::: strings
s0ro: Measured on this canvas: the nucleus spans {nd} units across, the whole atom (out to its outermost electron ring) {ad} — the nucleus is only about {pct}% of the width; the rest is empty space. In a real atom the nucleus is about one hundred-thousandth of the atom's diameter; drawn to true scale it would be smaller than a single pixel. This diagram enlarges the nucleus by well over ten thousand times so it can be seen at all. Tiny as it is, the nucleus holds about 99.97% or more of the atom's mass (electrons weigh almost nothing in comparison).
:::

## The proton count decides what it is {#step1 h2=s1t h2part=1}

::: html step1-1
s1k: STEP 1 · IDENTITY
s1e: This step answers: what makes carbon carbon, and oxygen oxygen? The nucleus holds two kinds of particle: **protons** (particles with positive charge) and **neutrons** (particles with no charge that only add weight). Count the protons and you get the **nuclear charge number** (each proton carries one unit of positive charge, so the nucleus's total positive charge is exactly the proton count). Use the − / + buttons to add or remove protons one at a time, and watch the element's name change.
s1bridge: Press +1 once: adding one proton immediately changes the element. A neutron changes the mass, not the element’s identity.
zLab: Protons Z (nuclear charge number)
s1hint: This page stops at calcium: Z is clamped to 1…20. Names and symbols are data from a table, but the identity itself is not a table lookup — whatever Z is, that is the element with that number.
:::

::: strings
s1ro: Protons Z = {z} → this is <b>{name}</b> (symbol {sym}). Neutrons N = {n} (the most common neutron count for this element); mass number A = Z + N = {a} (the mass number is just the total count of particles in the nucleus). For now the electrons match the protons: {e} (a neutral atom — Step 4 will change that). Neutrons only change the mass number A, never the identity: identity is decided by protons alone.
:::

## Electrons sit in layers — each layer has a fixed capacity {#step2 h2=s2t h2part=1}

::: html step2-1
s2k: STEP 2 · ARRANGEMENT
s2e: This step answers: how do the electrons arrange themselves outside the nucleus — in a lump, or by rules? Pick an atom first (a preset, or Z − / +); the electron count starts equal to the proton count. Then add or remove electrons one at a time with the e − / + buttons: the page seats the electrons **one by one into electron layers** (the concentric zones electrons roughly live in) — an inner layer fills completely before the next one starts. Watch where each electron lands, then check the arrangement formula below.
s2bridge: Pick Na or Cl, then press electron + / − once: the inner layer fills first, and only then does the outer arrangement change.
presetLab: Preset atoms (picking one also sets e = Z):
eLab: Electrons e
fillBtn: Replay the seating
s2model: Two model notes: (1) The rings are only the electrons' **address zones** — a diagram convention. Electrons do not actually run along the rings; once seated, an electron only shifts a little within its own layer. (2) The 2 / 8 / 8 capacities are a **simplified arrangement rule for middle school**; the real rules are finer and come later. Within this page's range (Z and e up to 20), this rule reproduces the textbook arrangements. The same limit on places holds up a whole dead star; see [[how-stars-live-and-die#ch6|How Stars Live and Die, chapter 6]].
:::

::: strings
s2ro: Element {sym} (Z = {z}), electrons e = {e}. Arrangement: <b>{cfg}</b> (electrons in each layer, innermost first; they add up to {e}). The fixed simplified capacities on this page: layer 1 holds at most 2, layer 2 at most 8, layer 3 at most 8; any more go to layer 4.
:::

## The outermost layer decides how reactive it is {#step3 h2=s3t h2part=1}

::: html step3-1
s3k: STEP 3 · TEMPERAMENT
s3e: This step answers: which number in the arrangement runs the show — why is neon aloof while sodium flares up? Click through the comparison set. The readout reports only three things: the **outermost layer count** (the last number of the arrangement), whether that layer is full, and how many are missing; the outermost layer is highlighted on the diagram. The wording is deliberately 'tends to': this is a qualitative judgement from fullness, not a promise that a reaction will happen. [[periodic-trends#step0|Periodic trends]] gives the numbers for the main-group elements of the first four periods.
s3bridge: Check the outer layer first: a full layer is more stable; a gap shows how many electrons are easier to gain or lose.
cmpLab: Comparison set:
:::

::: strings
s3ro: {sym} ({name}): arrangement {cfg}. Outermost layer: {outer}, capacity {cap} — {full}. Verdict: <b>{verdict}</b>
fullYes: full
fullNo: {gap} short of full
vStable: Stable — the outer layer is full, so it neither gains nor loses electrons easily
vLose: Tends to lose electrons — only {outer} sit in the outer layer; shedding them is much closer than filling all {cap}
vGain: Tends to gain electrons — just {gap} short of full; grabbing a few beats shedding {outer}
:::

## After electrons come and go: ions {#step4 h2=s4t h2part=1}

::: html step4-1
s4k: STEP 4 · IONS
s4e: This step answers: what does an atom become when it loses or gains electrons? Pick an atom, then drag the electron slider. The total charge is fixed by one formula: **charge = protons − electrons** (each proton counts +1, each electron −1). An atom carrying a net charge is an **ion**: positive ones are cations, negative ones are anions. Watch the arrangement on the diagram and the charge at the symbol's top-right corner change together.
s4bridge: Compare He, Ne, Na and Cl in order: full outer layers are stable; the remaining gap makes the gain-or-loss direction easier to see.
preset4Lab: Jump straight to an ion:
:::

::: strings
s4ro: {sym}: protons {z}, electrons {e}, arrangement {cfg} (an ion's arrangement = the electrons that remain, re-layered). Charge = {z} − {e} = <b>{q}</b>. {kind}
kindNeutral: Charge 0: still a neutral atom, not an ion.
kindCation: Positively charged: a cation, written {ion}.
kindAnion: Negatively charged: an anion, written {ion}.
kindBare: All electrons gone: only the bare nucleus remains — the protons are still there.
s4explore: Exploration zone: this many electrons puts more than 8 in the fourth layer — beyond what the simplified 2 / 8 / 8 middle-school rule can express. Here the arrangement string only serves to count the electrons so the charge comes out right; do not read it as the real layering — the real rules are finer and come later.
:::

## Quiz: four questions, all marked by the same rules {#step5 h2=s5t h2part=1}

::: html step5-1
s5k: STEP 5 · QUIZ
s5e: Pick one option per question. A correct pick locks the question and reveals the worked analysis; a wrong pick earns only a hint — the analysis never appears early, and none of the answers are written anywhere on this page before you earn them.
s5bridge: Use this chain while answering: protons set identity, electron arrangement sets the outer layer, and fullness hints at stability.
q1t: Q1. An atom has proton count Z = 9. Which element is it?
q2t: Q2. An atom has e = 12 electrons. What is its electron arrangement?
q3t: Q3. A sodium atom (Na, Z = 11): how many electrons are in its outermost layer, and what is the verdict?
q4t: Q4. An oxygen atom (O, Z = 8) currently has e = 10 electrons. What is it, and what is its charge?
resetQuiz: Reset the quiz
:::

::: strings
q1an: Analysis: identity is decided by protons alone. Any atom with Z = 9 is fluorine (F) — its electron and neutron counts are irrelevant (Step 1). Bonus check: fluorine's arrangement is 2, 7.
dg_q1_Ne: Neon is Z = 10. The question gives 9 protons — count carefully, then pick.
dg_q1_Na: Sodium is Z = 11 — two more than 9.
dg_q1_O: Oxygen is Z = 8, just one short — identity counts protons exactly, and one off is a different element.
q2an: Analysis: fill layer by layer with capacities 2 / 8 / 8: layer 1 takes 2, layer 2 takes 8, the remaining 2 go to layer 3 → 2, 8, 2 (Step 2).
dg_q2_2_2_8: Layer 2 was left with only 2 while layer 3 took the rest — the rule is to fill the inner layer completely first.
dg_q2_8_2_2: Layer 1 holds at most 2; 8 cannot fit into it.
dg_q2_2_8_1_1: Layer 3 got just 1 before layer 4 opened — finish the current layer first, or stop when you run out of electrons.
q3o_lose1: 1 — tends to lose electrons
q3o_gain7: 7 — tends to gain electrons
q3o_stable8: 8 — stable
q3o_lose8: 8 — tends to lose electrons
q3an: Analysis: sodium's arrangement is 2, 8, 1, so the outermost layer is the last number: 1. With capacity 8 and only 1 seated (at most half), shedding that 1 is far closer than grabbing 7 to fill up → tends to lose electrons (Step 3).
dg_q3_gain7: 7 is the 'how many short of full' number (8 − 1), not the count in the outer layer. In 2, 8, 1, the last number is the outer layer.
dg_q3_stable8: 8 is layer 2's full capacity, not sodium's outer layer. The arrangement 2, 8, 1 ends in 1.
dg_q3_lose8: Half right on direction (it does tend to lose), wrong on the count: it would lose the 1 outermost electron, not 8.
q4o_an2: An anion, charge −2
q4o_cat2: A cation, charge +2
q4o_neu0: A neutral atom, charge 0
q4o_an1: An anion, charge −1
q4an: Analysis: charge = protons − electrons = 8 − 10 = −2. Two more electrons than protons → a negatively charged anion, O²⁻; its arrangement is 2, 8, with the outer layer exactly full (Step 4).
dg_q4_cat2: The sign follows whoever has more: 10 electrons beat 8 protons, so the net charge is negative. Compute 8 − 10 before concluding.
dg_q4_neu0: 8 protons and 10 electrons are not equal in number, so the charge is not 0.
dg_q4_an1: Right direction (anion), wrong charge by one: 8 − 10 = −2, not −1.
correct: Correct — locked.
scoreQ: Quiz progress: {k}/4 correct.
s5hint: All four correct. Take away four sentences: identity is protons alone; the arrangement is the electron count filled layer by layer at 2 / 8 / 8; temperament reads the outermost layer's fullness; charge = protons − electrons, and an atom with a net charge is an ion.
:::

## An atom's identity and temperament are both written in its numbers {#step6 h2=s6t h2part=1}

::: html step6-1
s6k: STEP 6 · WRAP-UP
s6e: This page reduced an atom to three numbers: **protons Z** fix the identity, **electrons e** fix the arrangement and the charge, and the **outermost count** fixes the temperament. All three come from one set of functions on this page — the canvas, the readouts and the quiz keep the same books, so changing a number in any step recomputes every conclusion that depends on it. That is as far as the inside of one atom goes here; what happens when atoms join into molecules, and who gains or loses electrons in a reaction, belongs to later pages.
card1t: Model boundary 1: scale
card1b: The nucleus and electron sizes are enlarged for the diagram: a real nucleus is about one hundred-thousandth of the atom's diameter, and this canvas enlarges it by well over ten thousand times (Step 0's measured figures).
card2t: Model boundary 2: rings are not tracks
card2b: The concentric rings are only the electrons' address zones — a diagram convention. Electrons do not actually run along the rings; their real picture of motion belongs to deeper models later on.
card3t: Model boundary 3: simplified arrangement
card3b: The 2 / 8 / 8 capacities are a simplified middle-school rule, and this page only computes Z = 1…20; heavier elements and finer sub-layer rules are outside its scope. Neutrons take the most common isotope's fixed count and only affect the mass number.
linkParticles: → Back to Particles & States, Step 1: the temperature of a crowd of particles — temperature reads the particles' average kinetic energy (that page is about a crowd; this one is about a single atom)
s6next: Coming later (placeholders for now, no links yet): how atoms join into molecules and chemical bonds, and why mass is conserved in a reaction — both will reuse this page's three numbers.
:::

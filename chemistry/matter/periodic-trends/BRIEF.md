# BRIEF · periodic-trends 元素周期律

category `chemistry`, stage `senior`. Built-By: Claude Sonnet 5.5 via Mini Claude Code (batch b3); template: cell-structure skeleton + shared b3 scaffold; Verified-By: self-check only (node probe: hand Slater Zeff values, trend and exception checks, quiz option truth, question generator; headless-Chrome sweep; one screenshot check); no independent review. Dedup: atomic-structure covers shells/valence only.

## Steps
**0 Heat map.** Knows: elements have symbols. Question: is there a pattern in properties? Input property (r, IE₁, χ), element (slider or click); seek values and colour gradient. Controls: three property buttons recolour the 26-element table; slider/click selects element. Holds: main-group periods 1–4; noble-gas χ shown grey (no value).
**1 Along a period.** Knows: heat map. Question: how does the property change left to right? Input period, property; seek first→last change, count of rises/falls. Controls: period slider thickens one line; IE₁ shows dips Be→B, N→O. Holds: general trend, not strict.
**2 Why.** Knows: trend. Question: what causes it? Input element; seek Zeff (Slater), n*²/Zeff, fitted radius, r correlation 0.92. Controls: slide through Li→Ne (Zeff up, point moves left), then Na (jump). Holds: rough screening estimate.
**3 Down a group.** Knows: periods. Question: how do properties change down a group? Input group, property; seek ratio last/first. Controls: 4 group buttons and 3 property buttons; χ for noble gases has no value. Holds: elements in the 26-set only.
**4 Predict and compare.** Knows: trends. Question: how reliable are they? Input A/B pick; seek true larger value and whether the pair is an exception. Controls: Pick A/B (once per question), Another question, Reset (clears score, returns to question 1). Holds: deterministic question sequence; trend rule only for same period/group.
**5 Recap.** Quiz: F < O < Li (radii). Links: atomic-structure#step2, #step3, molecular-shapes#step4, electric-fields#step0.

## First-appearance terms
Atomic (covalent) radius, ionisation energy, electronegativity (0); period/group (0); effective nuclear charge, screening (2); Slater's rules (2); exception (1, 4).

## Simulation vs reality
26 main-group elements only; covalent radii are bonding-environment dependent; textbook IE₁ and Pauling χ; Slater is crude; correlation shows agreement, not a derivation.

## 2026-12-23 search-intent rewrite (Claude Code, claude-opus-5-6; self-check only)

Search Console, 2026-12-10 to 12-22: 182 impressions, average position 11.4, no clicks; 159 of them for “periodic trends”.
Title and description use the search terms (titleKey is docTitle; the shell now sets document.title from it). Step 0 opens with a definition and a summary table; steps 6 (worked examples) and 7 (Q&A) are new.
Corrected: the task in step 1 said the radius turns up only at the noble gas, but in period 4 it levels off (122, 120, 119, 120, 120, 116 pm); ionisation energy dips twice in periods 3 and 4 as well (Mg→Al, P→S; Ca→Ga, As→Se).
All values come from MODEL.EL; Slater Zeff for Na and Cl recomputed as 2.2 and 6.1. canvas-label-guard.js separates chart labels that collided on 320 px screens. Links in: molecular-shapes#step4, atomic-structure#step3.

## 2026-12-23 independent review (Claude Code, claude-opus-5-6; reviewer did not write the page)

Corrected: ionisation energy dips after groups 2 and 15 in periods 2 to 4, not in every period (In is not below Sr, nor Te below Sb); helium has two outer electrons, unlike the rest of its group. The link from atomic-structure goes to step 0, where the values are. Recomputed and unchanged: Slater values, radii order, electronegativity differences.

## 2026-12-23 merged with the Claude Code edition (Claude Code, claude-opus-5-6)

Owner's decision: one edition per topic. Borrowed as text: Zeff barely changes from Na to K to Rb while the shell moves out (so distance, not pull, lowers the ionisation energy), Zeff gains about 0.65 per step along a period, and Zeff jumps from Al 3.5 to Ga 5.0.
Not borrowed: the orbital-box animation (step 6 explains both dips in words), the second set of prediction questions, and the period-5 columns beyond rubidium's one number.

## 2026-12-23 independent review of the merge (Claude Code, claude-opus-5-6; reviewer did not do the merge)

Corrected: step 3 said that the pull on the outer electron hardly changes from sodium down. It is the net charge (Zeff) that hardly changes; the pull weakens because the electron is farther away. Recomputed and unchanged: Zeff 2.2 (Na, K, Rb), 3.5 (Al), 5.0 (Ga), also from this page's own zeff(); 496, 419 and 403 kJ/mol.

## 2026-12-24 What the merge had lost (Claude Code, claude-opus-5-6)

| Loss or fault | Now |
|---|---|
| Orbital boxes along a period (the earlier decision to leave them out is reversed) | restored in step 1; the example in step 6 stays |
| Zeff beside the property down a group, groups 13 and 14 | restored in step 3: Zeff under each bar, two more groups |
| Reasons in the feedback of step 4 | restored for every exception that can come up |
| What the radius measures; terms and units used before they were explained | explained in the opening and beside the heat map |
| Period 5 columns | left out: rubidium's numbers in the text are enough |

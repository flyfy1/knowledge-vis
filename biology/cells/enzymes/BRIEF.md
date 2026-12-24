# BRIEF · enzymes 酶

category `biology`, stage `senior`. Built-By: Claude Sonnet 5.5 via Mini Claude Code (batch b3); template: cell-structure skeleton + shared b3 scaffold; Verified-By: self-check only (node probe: Michaelis–Menten hand values, saturation, optimum T and pH, inhibitor parameters and rescue, seeded lock-and-key simulation ordering; headless-Chrome sweep); no independent review. Dedup: activation-energy (this batch) is the energy-hill view; this page covers biology-specific specificity, kinetics, T/pH dependence and inhibition.

## Steps
**0 Lock and key.** Knows: catalysts speed reactions. Question: how does an enzyme choose? Input substrate shape; seek products, rate over last 8 s. Controls: three shape buttons (each switch resets the run), Play/Pause, Reset clears counts. Holds: relative binding chances 1 : 0.15 : 0 per step, 3 enzymes, constant substrate count by respawn.
**1 Saturation.** Knows: binding. Question: does more substrate always help? Input [S], Kₘ, [E]; seek v = Vmax[S]/(Kₘ+[S]), occupied fraction. Controls: [S] to Kₘ gives Vmax/2; [E] doubles Vmax only. Holds: single substrate, steady state.
**2 Temperature.** Knows: rate vs T. Question: why an optimum? Input T; seek activity = Q10 speed-up (2× per 10 °C) × folded fraction (midpoint 50 °C, width 3). Controls: T slider; optimum from numeric scan (~46 °C). Holds: illustrative parameters.
**3 pH.** Knows: charged groups. Question: why do enzymes have optimum pH? Input pH, enzyme; seek activity = 1/(1+10^(pK₁−pH)+10^(pH−pK₂)). Controls: three enzymes (optima 2, 7, 8). Holds: simplified two-step ionisation.
**4 Inhibitors.** Knows: Kₘ, Vmax. Question: which inhibition can be rescued? Input [I], [S], type; seek Vmax,app, Kₘ,app. Controls: competitive recovers at high [S], non-competitive does not. Holds: Kᵢ = 2 mM, Kₘ = 1 mM, Vmax = 1.
**5 Recap.** Quiz: saturated enzyme, double S → hardly changes. Links: activation-energy#step3, reaction-rates#step4, acid-base-equilibrium#step0.

## First-appearance terms
Enzyme, active site, substrate, product (0); Vmax, Kₘ, saturation (1); denaturation, optimum temperature (2); optimum pH (3); competitive / non-competitive inhibitor, Kᵢ (4).

## Simulation vs reality
No induced fit, allostery, cofactors or multi-substrate kinetics; temperature and pH parameters illustrative; step-0 numbers fluctuate; measured rate ratio ≠ binding-chance ratio by design.

## 2026-12-23 search-intent rewrite (Claude Code, claude-opus-5-6; self-check only)

Search Console, 2026-12-10 to 12-22: "enzyme unit" 76 impressions, average position 8.7; the page did not define the unit.
New step 6 defines the unit and the katal and works out U, U/mL and U/mg. Title and description name enzyme units.

## 2026-12-23 independent review (Claude Code, claude-opus-5-6)

Unit examples recomputed, all right. Corrected: step 2 asked why enzymes are most active near body temperature, but the model peaks at 46 degrees and still rises between 37 and 45; the question and the text now say where 46 comes from. "An enzyme is a protein" and "irreversibly" were too absolute. The quiz answer told readers to push the slider past its maximum; it now gives a pair that can be tried. The script replaced the search title with the short heading after loading; it now keeps docTitle.

## 2026-12-23 merged with the Claude Code edition (Claude Code, claude-opus-5-6)

Owner's decision: one edition per topic. Moved: heating a tube, cooling it to 37 °C and measuring again (step 2; the original only said "usually for good"). As text: how many times faster an enzyme makes a reaction, in step 0 (e^(40/2.579) = 5.4 million; a factor of 10 per 5.9 kJ/mol).
Not borrowed: the barrier sliders (activation-energy has them), the single enzyme with three substrates (step 0 here), the 20-molecule pictures (step 1 shows occupied enzymes; step 4's readout gives apparent Vmax and Km).

## 2026-12-23 independent review of the merge (Claude Code, claude-opus-5-6; reviewer did not do the merge)

Corrected: at 20 °C the new readout said "Heated to 20 °C at most, then cooled"; a tube kept at or below 37 °C now has its own message, and the button says what it does at any temperature. The page did not say that heat damage grows with time and repetition (the model keeps only the highest temperature), nor that some enzymes refold (ribonuclease A) or tolerate heat (Taq polymerase); it does now.
Recomputed and unchanged: 5.9 kJ/mol per factor of 10 and 5.4 million for 40 kJ/mol at 37 °C, optimum 46 °C, 3.5% left after 60 °C, 16.67 nkat, 2.4 U/mL, 12 U/mg.

## 2026-12-24 What the merge had lost (Claude Code, claude-opus-5-6)

| Loss or fault | Now |
|---|---|
| 20 enzyme molecules with an inhibitor, and the substrate needed to recover 90% of the rate | restored in step 4 under the curves |
| Enzyme-substrate complex, specificity; what Ki means; why there is an optimum pH; pH of the organs | restored in steps 0, 3 and 4 |
| Sense of scale of the barrier (2.7 days against 0.04 s) | restored in step 0; the sliders stay on the activation energy page |
| Turnover of carbonic anhydrase | left out: a single fact with no figure here |
| Quiz answered by the recap just above it | asks for a number the reader has to work out |
| Activation energy, R and T not explained | explained where they first appear |

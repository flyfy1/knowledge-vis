---
lang: en
title: How Drugs Work · An Interactive Essay
desc: How does a pill weighing a few milligrams know where to go in the body and what to do? From targets, occupancy curves, agonism and antagonism, selectivity and side effects, to oral absorption and first-pass metabolism, liver enzyme interactions (grapefruit juice and prodrugs), why antibiotics do not touch viruses, placebo and regression to the mean, Phase I–III trials and the attrition ledger, the 2026 frontier, and what a drug leaflet says.
---

::: strings
nav.back: ← Knowledge Index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.mg: {v} mg
u.h: {v} h
u.nm: {v} nM
u.um: {v} μM
u.mgl: {v} mg/L
u.x: {v}×
u.pts: {v} pts
na: —
:::

# How Drugs Work {#hero}

::: strings
kicker: Health & the Body · Medicine · An Interactive Essay
:::

**This is popular science, not medical advice; an AI wrote it, and no doctor has checked it.** It explains how things work and cannot judge anyone's own case. {#nodoc .note}

How does a pill weighing a few milligrams know<br>where to go in the body and what to do? {.sub}

Swallow a ten-milligram blood-pressure tablet and it carries no GPS and no motor. It simply dissolves in stomach fluid, crosses into the bloodstream, and gets pumped to every corner of the body. Within an hour blood pressure begins to drift down, while your liver, muscles, and hair follicles do not all react at once. **A few milligrams of powder inside a seventy-kilogram body is neither a smart missile nor magic. It relies on an astronomical number of molecules colliding randomly through thermal motion, sticking only to proteins whose three-dimensional shape and charge match; whether binding flips a switch on, jams it shut, or turns it halfway determines the effect; and how much survives the gut wall and liver determines how much reaches the blood.** Chapter 1 counts the molecules in a tablet and introduces the four main families of protein targets. Chapter 2 builds the occupancy curve—concentration, affinity, and competitive antagonism. Chapter 3 separates agonists from partial agonists and potency from efficacy. Chapter 4 shows why selectivity and side effects are two sides of the same coin. Chapter 5 follows an oral dose from mouth to blood through absorption and first-pass metabolism. Chapter 6 looks at liver enzymes, grapefruit juice, and prodrugs. Chapter 7 explains why antibiotics are useless against viruses. Chapter 8 untangles placebo, natural recovery, and regression to the mean in clinical trials. Chapter 9 follows a drug through Phase I–III trials, counts why roughly nine in ten fail, and audits common beliefs about medicine. Chapter 10 covers the 2026 frontier, and Chapter 11 shows what a drug leaflet says. {.lead}

This essay was written by an AI. Its eight models are simplified mathematical toys: every number is computed live from standard pharmacology and pharmacokinetic equations, and each chapter notes what the model leaves out. It explains mechanisms and rules of evidence. Before reading, it helps to know half-life, steady-state plateau, and the therapeutic window ([[body-in-balance#ch2|How the Body Keeps Balance, ch. 2]] and [[body-in-balance#ch6|ch. 6]]), how enzymes speed up reactions ([[enzymes#step0|the lesson on enzymes]]), and randomised trials and regression to the mean ([[how-we-know-what-causes-what#ch2|How We Know A Causes B, ch. 2]] and [[numbers-lie#c1|Numbers Don't Lie, ch. 1]]). Those are linked rather than retaught. {.note}

## Targets: How Many Molecules Are in a Pill, and What They Grab {#ch1}

::: strings
toc: Targets: receptors, enzymes, channels, transporters
:::

A drug molecule does not know where it hurts and cannot steer toward a diseased organ. Carried everywhere by the bloodstream, it collides billions of times a second through thermal motion and binds only to specific proteins whose pocket shape and charge fit—a single ten-milligram tablet holds enough molecules to test every target in the body. {.law}

People often say "painkillers find the headache" or "blood-pressure pills go to the vessels," which makes a pill sound like it has eyes. In reality, ibuprofen travels to your toes, lungs, skin, and brain alike. It relieves inflammation and pain not because it went only there, but because only the cyclooxygenase (COX) enzymes active along that pathway have a pocket that fits its molecular shape; almost every other protein it bumps into bounces right off.

Drugs act mainly on four families of large protein targets. The first is **receptors**: signal receivers embedded in cell membranes or floating inside cells, normally waiting for the body's own neurotransmitters or hormones—adrenaline receptors, opioid receptors, insulin receptors. The second is **enzymes**: catalysts that split or assemble specific substrates ([[enzymes#step0|how enzymes work]]). Statins block HMG-CoA reductase in the liver to slow cholesterol synthesis; aspirin and ibuprofen block COX enzymes that make prostaglandins. The third is **ion channels**: gates across cell membranes that let sodium, potassium, or calcium ions flow. Local anaesthetics such as lidocaine plug voltage-gated sodium channels on nerves so pain signals cannot fire; amlodipine blocks L-type calcium channels in vessel smooth muscle so arteries relax. Molecules in food act on ion channels too: capsaicin opens the one that senses heat ([[why-spicy-is-not-a-taste#ch2|Why Spicy Is Not a Taste, chapter 2]]). The fourth is **transporters**: molecular ferries moving cargo across membranes. Omeprazole shuts down the stomach's proton pump; common antidepressants block serotonin reuptake transporters so the signal lingers longer in the synapse.

::: diagram dg-targets keys=dg.targets
cap: Figure 1. The four main protein target families: receptors (receive signals), enzymes (catalyse reactions), ion channels (gate ions), and transporters (shuttle molecules across membranes). Schematic.
aria: Diagram: four panels showing the four main drug targets—receptor, enzyme, ion channel, and transporter—each with a matching drug binding pocket
rec: Receptor
recSub: Relay or block a signal
enz: Enzyme
enzSub: Plug the catalytic pocket
ch: Ion channel
chSub: Close or prop open the gate
tr: Transporter
trSub: Block membrane shuttle
:::

Still, "a few milligrams" sounds impossibly small. In a 10 mg tablet (the rest of the pill is starch and binders), how can a pinch of powder spread across roughly 42 litres of body water reach tens of trillions of cells?

Avogadro's number answers that immediately. Take a typical small-molecule oral drug: 10 mg dose, molar mass 300 g/mol. Dividing mass by molar mass and multiplying by Avogadro's constant gives roughly {=ch1.n19} × 10¹⁹ drug molecules in that single tablet. Spread evenly across roughly thirty trillion cells in the human body, each cell gets about {=ch1.perCell} molecules; dissolved in 42 litres of body water, the average concentration is about {=ch1.uM} micromolar (μM). For a drug whose target affinity sits in the nanomolar range (a thousand times lower than micromolar), that is more than enough to saturate most of the pockets.

::: lab ch1-model
model.title: How many molecules are in a tablet, and how many per cell
model.how: Drag the dose (mg), molar mass (g/mol), and body-water volume sliders to see how Avogadro's constant turns milligrams of powder into molecules per cell and micromolar concentration.
ctl.mg: Dose
ctl.mw: Molar mass (g/mol)
ctl.water: Body water
cv.aria: Horizontal bar chart showing molecules per cell on a logarithmic scale from 10³ to 10⁸
cv.x: Molecules per cell (log scale)
cv.y: Scale
cv.bar: Per cell ≈
read.n: Total molecules
read.cell: Per cell
read.um: Body-water conc.
say.ok: A {mg} mg tablet puts roughly <em>{per} molecules</em> near every cell in the body, at an average concentration of <em>{um} μM</em>—that is why a few milligrams can move an entire organism.
:::

Because molecules are so numerous, drugs do not need navigation: passive diffusion and blood flow carry them everywhere. Conversely, because they visit every perfused tissue, trouble starts whenever the same or a similar target exists somewhere unintended.

This calculation treats the body as an ideal 42-litre bucket of water. In real life, some drugs bind 99% to plasma albumin, leaving only 1% free to enter target pockets; lipophilic drugs sink into fat tissue; and others are kept out of the brain by the blood–brain barrier. Chapters 4 and 5 show how uneven distribution reshapes both efficacy and side effects. {.take}

## Occupancy Curves: Concentration, Affinity, and Competition {#ch2}

::: strings
toc: Occupancy curves & competitive antagonism
:::

Drug molecules and receptors bind and unbind reversibly. When free drug concentration equals the dissociation constant Kd, exactly half of the receptors are occupied; adding a competitive antagonist that occupies the pocket without firing shifts the agonist's entire curve to the right. {.law}

Put a drug molecule $A$ and a receptor $R$ in water and they collide to form a complex $AR$, while $AR$ continually dissociates back into $A$ and $R$. At equilibrium, association matches dissociation. The ratio of off-rate to on-rate defines the **dissociation constant** $K_d$. Smaller $K_d$ means tighter binding—a lower concentration suffices to occupy the receptor.

By the law of mass action, the fraction of single-site receptors occupied is:

**Occupancy = [A] / ([A] + Kd)**

Plotted against log concentration, this traces a smooth S-shaped curve. Well below $K_d$, almost no receptors are bound. At $[A] = K_d$, occupancy is exactly {=ch2.occ10}%. At three times $K_d$ (30 nM vs 10 nM), occupancy reaches {=ch2.occ30}%; at nine times $K_d$ (90 nM), it reaches {=ch2.occ90}%. Pushing from 90% to 99% requires another tenfold jump in concentration because few empty pockets remain—which is why doubling a dose rarely doubles the effect.

Now add a second molecule $B$ that fits the same pocket without triggering any signal: a **competitive antagonist**. Beta-blockers such as metoprolol blocking cardiac $\beta_1$ receptors, or naloxone knocking fentanyl off opioid receptors, work this way. When two molecules compete for the same chairs, agonist occupancy becomes:

**Occupancy_A = ([A]/Kd) / (1 + [A]/Kd + [B]/KB)**

The extra term $[B]/K_B$ multiplies the agonist's apparent $K_d$ by the **dose ratio** $DR = 1 + [B]/K_B$. With defaults $K_d = 10\text{ nM}$ and $[A] = 30\text{ nM}$, agonist occupancy starts at {=ch2.occ30}%. Add 9 nM of an antagonist with $K_B = 1\text{ nM}$ and the dose ratio jumps {=ch2.dr}×, dropping occupancy to {=ch2.occAnt}% and pushing the concentration needed for 50% occupancy from 10 nM to {=ch2.ec50Ant} nM. Yet if you raise agonist concentration high enough, it still outcompetes the antagonist and approaches 100% occupancy: competitive antagonism is surmountable, shifting the curve right without lowering its ceiling.

::: lab ch2-model
model.title: Concentration, Kd, and how a competitive antagonist shifts the curve right
model.how: Adjust agonist concentration, affinity Kd, and antagonist concentration B. Dashed gold shows occupancy without antagonist; solid cyan shows the right-shifted curve with the competitive blocker present.
ctl.c: Agonist conc. [A]
ctl.kd: Agonist affinity Kd
ctl.b: Antagonist [B] (KB=1)
cv.aria: Receptor occupancy against log concentration: dashed gold without antagonist, solid cyan shifted right with competitive antagonist
cv.x: Agonist concentration (nM, log scale)
cv.y: Receptor occupancy
cv.free: No antagonist
cv.ant: With antagonist
read.occ: Current occupancy
read.free: Without antagonist
read.ec50: Apparent half-max
read.dr: Dose ratio (DR)
say.free: With no antagonist present, current occupancy is <em>{free}%</em>; concentration equal to Kd gives 50%.
say.ant: The antagonist raises the apparent half-max concentration by <em>{dr}×</em> (to {ec50} nM), dropping occupancy from {free}% to <em>{occ}%</em>.
:::

In the 1950s, Gaddum and Schild (Arunlakshana & Schild) turned this into the classic **Schild plot**: measure the dose ratio $DR$ across several antagonist concentrations and plot $\log(DR - 1)$ against $\log[B]$. A pure competitive antagonist yields a straight line of slope 1 whose intercept gives $K_B$ directly.

This model assumes one non-interacting binding site and reversible binding. An **irreversible or non-competitive antagonist** (such as aspirin covalently acetylating COX, or an allosteric blocker jamming the switch from another pocket) cannot be overcome by adding more agonist: instead of shifting right forever, the ceiling collapses. {.take}

## Agonists, Partial Agonists, Potency, and Efficacy {#ch3}

::: strings
toc: Agonists, partial agonists, potency, efficacy
:::

Occupying a receptor is only step one; what matters next is whether the key turns the lock. Full agonists turn it all the way, partial agonists only partway—and in the presence of a full agonist, a partial agonist acts like a brake. Potency (how little you need) and efficacy (how high the ceiling goes) are independent properties. {.law}

A key has two distinct traits: how snugly it fits the keyhole (**affinity**) and whether turning it throws the bolt (**intrinsic efficacy**). Looking only at occupancy conflates them—in many tissues, occupying just 1% to 5% of receptors already drives the downstream cellular response near 100%.

In 1983, James Black and Paul Leff formulated the **operational model** of agonism using a dimensionless parameter $\tau$ for how strongly a drug–receptor complex amplifies its signal in a given tissue:

**Response / Em = (τ · a) / (1 + (1 + τ) · a), where a = [A] / KA**

One equation cleanly separates **efficacy** (how high the ceiling reaches) from **potency** (its left–right position on the concentration axis, usually measured by $EC_{50}$).

Look at the two default drugs in the model. Reference full agonist A has $\tau_A = 30$: even with modest affinity ($K_A = 1000\text{ nM}$), its strong amplification pushes the ceiling to {=ch3.aMax}% of system maximum, with $EC_{50} = {=ch3.aEc50}$ nM—far below $K_A$. At $EC_{50}$, A occupies only {=ch3.aOcc}% of receptors, leaving over 96% seemingly "spare" (**spare receptors**).

Drug B, by contrast, binds tightly ($K_B = 10\text{ nM}$) but has weak intrinsic efficacy ($\tau_B = 1$). Alone, its $EC_{50}$ is {=ch3.bEc50} nM—much more **potent** than A—yet even at infinite concentration when 100% of receptors are occupied, its **efficacy** ceiling stops at {=ch3.bMax}%. B is a **partial agonist**.

::: diagram dg-efficacy keys=dg.efficacy
cap: Figure 2. Potency vs efficacy. Green and dashed yellow reach the same ~100% ceiling (equal efficacy), but green acts at lower concentration (higher potency); cyan acts at low concentration too, yet caps out at half-height (lower efficacy, partial agonist). Schematic.
aria: Diagram comparing three dose–response curves: two full agonists shifted left/right (different potency, same efficacy) and one partial agonist with a lower ceiling (lower efficacy)
x: Drug concentration (log)
y: Biological response
fullHigh: Full agonist (high potency)
fullLow: Full (low potency)
part: Partial agonist
pot: Potency shift
:::

Partial agonists have a counterintuitive clinical superpower: **when a full agonist is already present at high levels, adding a high-affinity partial agonist lowers the total response**. By displacing the 100%-signal full agonist with its own 50%-signal complex, the partial agonist caps the output. Toggle "Mix with full agonist A" in the lab: A alone gives {=ch3.aloneMix}% response, yet adding drug B pulls the combined response down to {=ch3.withB}%. Buprenorphine (a high-affinity partial $\mu$-opioid agonist used in opioid dependence) and aripiprazole (a dopamine partial agonist) exploit this exact dual behaviour: boosting weak signals while buffering excessive ones.

::: lab ch3-model
model.title: Operational model: potency, efficacy, and the partial-agonist brake
model.how: Adjust drug B's intrinsic efficacy τB and affinity KB to move its ceiling and left–right position independently. Check "Mix with full agonist A" to see a partial agonist pull down a full agonist's response.
ctl.tb: Drug B efficacy τB
ctl.kb: Drug B affinity KB
ctl.mix: Mix with full agonist A (90% response)
cv.aria: Operational model dose–response curves: dashed green for full agonist A, solid cyan for drug B, and solid red for the mixture when checked
cv.x: Drug concentration (nM, log scale)
cv.y: Fraction of max response
cv.full: Full agonist A
cv.drugb: Drug B
cv.mix: A + B mixed
read.bmax: B max efficacy
read.bec50: B EC50
read.amax: A max efficacy
read.with: Mixed response
say.alone: Alone, drug B tops out at <em>{bmax}%</em> efficacy with an EC50 of <em>{bec50}</em>. τB sets the ceiling; KB shifts left or right.
say.mix: Full agonist A alone reaches <em>{alone}%</em>; adding high-concentration drug B displaces A and pulls the net response to <em>{with}%</em>.
:::

The operational model compresses an entire intracellular signalling cascade into one number $\tau$ and omits biased agonism (one ligand favouring one downstream pathway over another). Still, splitting affinity, intrinsic efficacy, and concentration into three separate knobs explains almost everything drug labels mean by "potent", "selective", and "partial agonist". {.take}

## Selectivity and Side Effects Are Two Sides of the Same Coin {#ch4}

::: strings
toc: Selectivity & side effects
:::

No drug acts only on the diseased tissue. Side effects arise either when the drug hits the exact same target in the wrong organ, or when higher doses spill over onto lookalike cousin targets. Plotting population thresholds for benefit and harm as two curves shows that the safe window depends on both selectivity and how widely individuals vary. {.law}

Side effects are rarely "impurities" in the pill; most are built into the same binding physics that makes the drug work:

First, **on-target side effects**: the drug hits its intended target, just in the wrong place. First-generation antihistamines (such as diphenhydramine) block peripheral $H_1$ receptors to stop itching and sneezing, but cross the blood–brain barrier and block brain $H_1$ receptors too, causing drowsiness. Second-generation drugs (cetirizine, loratadine) are pumped back out of the brain, keeping the same target while sparing alertness. Likewise, classic chemotherapy kills rapidly dividing cancer cells—along with rapidly dividing gut lining and hair follicles.

Second, **off-target side effects**: receptors, enzymes, and kinases share evolutionary cousins with similar pockets. At low doses a drug binds its primary high-affinity target; push the dose higher for stronger effect and molecules spill onto cousin targets with ten- or twenty-fold lower affinity. **Selectivity is never absolute—it is a concentration gap between two curves.**

::: diagram dg-offtarget keys=dg.offtarget
cap: Figure 3. Two origins of side effects. Left: on-target—the same target sits in both diseased and healthy tissues. Right: off-target—higher doses spill onto a structurally similar cousin target. Schematic.
aria: Diagram contrasting on-target side effects (same receptor in two tissues) and off-target side effects (spillover onto a cousin receptor at higher dose)
onTitle: On-target side effect
onGood: Target tissue: benefit
onBad: Healthy tissue: side effect
onNote: Same target, wrong site
offTitle: Off-target side effect
offGood: Primary target
offBad: Cousin target
offNote: Spillover at high dose
:::

Chapter 6 of *How the Body Keeps Balance* framed the therapeutic window in blood concentration ([[body-in-balance#ch6|the therapeutic window]]). Here we look across a **population of individuals**. Suppose each person's threshold dose for benefit follows a log-normal distribution around $ED_{50}$, and their threshold for harm follows one around $TD_{50} = S \cdot ED_{50}$ with spread $\sigma$, where $S$ is the **therapeutic index**.

With defaults $ED_{50} = 10\text{ mg}$, $S = {=ch4.ti}$× ($TD_{50} = 200\text{ mg}$), and $\sigma = 0.6$, a 20 mg dose helps {=ch4.pBen}% of patients while harming only {=ch4.pHarm}%. Requiring at least 80% benefit and at most 5% harm leaves a safe window from {=ch4.lo} mg to {=ch4.hi} mg—a {=ch4.width}× span.

Now drag **population spread $\sigma$** upward: even with a generous 20× therapeutic index, once $\sigma$ crosses {=ch4.sdClose} (for example, fast and slow metabolisers in the same population), the upper tail of the benefit curve overlaps the lower tail of the harm curve and the safe window **closes completely**. Conversely, narrow-index drugs with $S$ of only 2–3× (warfarin, digoxin, some anti-epileptics) can still be used safely if blood-level monitoring shrinks effective variability.

::: lab ch4-model
model.title: Selectivity, population spread, and when the safe window closes
model.how: Adjust dose D, therapeutic index S (TD50/ED50), and population spread σ. Green and red curves show the fraction benefiting or harmed; the shaded green band marks doses with ≥80% benefit and ≤5% harm.
ctl.d: Dose D
ctl.s: Therapeutic index S
ctl.sd: Population spread σ
cv.aria: Two quantal dose–response curves: green for benefit, red for harm, with green shading where ≥80% benefit and ≤5% harm
cv.x: Dose (mg, log scale)
cv.y: Share of population
cv.ben: Benefiting
cv.harm: Harmed
read.ben: Benefiting at D
read.harm: Harmed at D
read.win: 80% ben / ≤5% harm
read.width: Window width
closed: Closed
say.open: At {d} mg, <em>{ben}%</em> benefit and <em>{harm}%</em> are harmed; the safe window runs from <em>{lo} to {hi} mg</em>.
say.closed: The two tails overlap: at this selectivity and spread, <em>no single dose</em> gives ≥80% benefit with ≤5% harm (window closes above σ = {sdc}).
:::

Real benefits are often graded rather than all-or-nothing thresholds, and mild dry mouth is not equivalent to liver injury. Yet the model captures a central truth: **"safe" is not a property of the molecule alone, but a joint zone carved out by selectivity, dose, and human variation.** {.take}

## From Mouth to Blood: Absorption, First-Pass Effect, and Bioavailability {#ch5}

::: strings
toc: Mouth to blood: absorption & first-pass
:::

A swallowed tablet does not enter the general circulation intact. It must dissolve, cross the gut wall, and pass through the portal vein into the liver—which metabolises a fraction on the spot (the first-pass effect). The surviving fraction is oral bioavailability F, which together with elimination sets the peaks, troughs, and steady state of repeated dosing. {.law}

An intravenous injection puts 100% of the dose straight into systemic blood. An oral pill faces two filters first. It must dissolve and cross intestinal epithelial cells (absorbed fraction $f_a$). All venous blood from the gut then flows through the **portal vein** directly into the **liver** before ever reaching the heart and systemic arteries.

As the drug passes through liver cells for the first time, metabolic enzymes break down a fraction $E_H$—the **first-pass effect** (first-pass extraction). The net fraction reaching systemic circulation—**oral bioavailability** $F$—is:

**F = fa × (1 − EH)**

When first-pass loss is extreme, swallowing fails: nitroglycerin is nearly wiped out by the liver if swallowed, so angina tablets dissolve under the tongue to enter systemic veins directly. Levodopa for Parkinson's disease is co-formulated with carbidopa specifically to block enzymes from destroying it before it reaches the brain.

::: diagram dg-firstpass keys=dg.firstpass
cap: Figure 4. Two gates between gut and systemic blood: absorption across the gut wall (fa) and first-pass extraction in the liver (EH), leaving bioavailability F = fa·(1 − EH). Schematic.
aria: Diagram showing an oral dose crossing the gut wall (fa), passing through the liver (first-pass loss EH), and reaching systemic blood with fraction F
title: Oral bioavailability F = fa × (1 − EH)
gut: Gut
fa: Absorbed fa
liver: Liver
eh: First-pass EH
lost: Metabolised on first pass
blood: Blood
f: Surviving F
:::

Chapter 2 of *How the Body Keeps Balance* used a leaky-bucket model for intravenous half-life and plateau ([[body-in-balance#ch2|half-life and plateau]]). With oral dosing, absorption adds a rising limb, turning each dose into a **Bateman curve** that rises to a peak and decays exponentially. Repeating doses every $\tau$ hours stacks each hump onto the previous tail until concentration oscillates between steady-state trough and peak after 3–5 half-lives.

With defaults of 100 mg every 8 hours, 50 L volume, 8-hour half-life, $f_a = 0.9$, and $E_H = 0.5$, bioavailability is $F = {=ch5.F}\%$. A single dose peaks at {=ch5.cmax} mg/L around {=ch5.tmax} hours; after {=ch5.t90} hours to reach 90% of plateau, steady state oscillates between {=ch5.cminSS} and {=ch5.cmaxSS} mg/L ({=ch5.accum}× accumulation).

Check "Miss dose 7" and the curve dips below trough. Now check "Double next dose": doubling the next dose to "catch up" spikes the peak to {=ch5.dblPeak} mg/L—well above the usual {=ch5.cmaxSS} mg/L ceiling. For narrow-window drugs, doubling up after a missed dose is often riskier than the missed dose itself.

::: lab ch5-model
model.title: Oral Bateman curve: absorption, first-pass loss, and doubling a missed dose
model.how: Adjust dose, interval τ, half-life t½, and hepatic extraction EH to watch 96 hours of repeated dosing. Toggle "Miss dose 7" and "Double next dose" to see why catching up with two pills spikes the peak.
ctl.d: Dose
ctl.tau: Interval τ
ctl.th: Half-life t½
ctl.eh: First-pass extraction EH
ctl.miss: Miss dose 7
ctl.dbl: Double next dose
cv.aria: Plasma concentration over 96 hours of repeated oral dosing; dashed gold line marks steady-state average
cv.x: Time (hours)
cv.y: Concentration (mg/L)
cv.cavg: Steady-state avg
read.f: Bioavailability F
read.tmax: Single-dose t_max
read.ss: Steady trough–peak
read.acc: Accumulation
say.ok: Bioavailability is <em>{f}%</em>; it takes about <em>{t90} h</em> to reach 90% of steady state.
say.miss: Missing dose 7 dips below trough, and resuming normal dosing brings levels smoothly back within a few half-lives.
say.double: Doubling the next dose spikes the peak to <em>{peak} mg/L</em> (vs usual steady peak {ssmax} mg/L)—dangerous for narrow-window drugs.
:::

A one-compartment model treats the body as a single well-mixed tank and ignores how food slows gastric emptying or how extended-release tablets flatten peaks by lowering $k_a$. Yet four parameters already explain why some pills are taken thrice daily, others once daily, and why a double dose pushes the peak up. What to do about a missed dose differs from one leaflet to the next, and this model cannot derive it. {.take}

## Liver Enzymes, Grapefruit Juice, and Prodrugs {#ch6}

::: strings
toc: Liver enzymes, grapefruit juice & prodrugs
:::

The same metabolising enzymes guard both the gut wall and the liver. A local inhibitor such as grapefruit juice only needs to shut down the gut-wall gate to multiply blood levels of high-first-pass drugs; conversely, if the pill is an inactive prodrug awaiting enzymatic activation, inhibiting that enzyme silences the medicine. {.law}

First-pass loss actually has two sequential gates: enzymes inside small-intestinal wall cells (chiefly **CYP3A4**) leave a gut-surviving fraction $F_G$, and liver enzymes leave $F_H$.

Grapefruit juice's famous warning label happens at that first gate. Furanocoumarins in grapefruit juice **irreversibly destroy CYP3A4 in the intestinal wall** without meaningfully touching liver CYP3A4 at a normal glass's intake. In the regulatory mechanistic static model, take a drug cleared 90% by CYP3A4 ($f_m = 0.9$) whose normal gut survival is only $F_G = 0.30$ (70% destroyed in the gut wall). Cutting gut enzyme activity to 20% ($a_G = 0.2, a_H = 1$) jumps $F_G'$ from 0.30 to {=ch6.fg2} (a {=ch6.gut}× jump in gut survival), multiplying total systemic exposure (AUC) by **{=ch6.auc}×**—which is why felodipine, simvastatin, and some immunosuppressants carry strict grapefruit warnings.

::: diagram dg-cyp keys=dg.cyp
cap: Figure 5. Grapefruit juice vs systemic liver inhibitors: grapefruit juice knocks down gut-wall CYP3A4 while sparing liver CYP3A4, yet opening the gut gate alone can double or triple systemic exposure. Schematic.
aria: Diagram comparing normal gut and liver CYP3A4 activity against grapefruit juice, which selectively suppresses gut-wall CYP3A4
normTitle: Normal dosing
gfTitle: With grapefruit juice
gut: Gut-wall CYP3A4
liver: Liver CYP3A4
normNote: Both gates filter normally
gfNote: Gut gate shut → surge
:::

A **systemic hepatic inhibitor** (such as ketoconazole or clarithromycin pushing $a_H = 0.1$) slows clearance too, driving AUC up {=ch6.hepAuc}× and stretching half-life. By contrast, **enzyme inducers** (rifampin, carbamazepine, St John's wort) speed up enzyme synthesis, clearing co-administered pills such as contraceptives, anticoagulants and anti-rejection drugs too fast and causing treatment failure.

Then there is the mirror image: **prodrugs**—inactive precursors designed to be switched on by the body's own enzymes. Codeine must be converted to morphine by CYP2D6; clopidogrel must be activated by CYP2C19. Toggle "Prodrug" in the lab with hepatic activity at 0.1: active drug exposure plunges to {=ch6.proActive}×—which is why CYP2C19 inhibitors such as omeprazole (or poor-metaboliser genetics) can leave a stent patient less well protected on clopidogrel. Clopidogrel itself matters a great deal: **stopped too soon after a stent, it leaves room for a clot to form in the stent.**

::: lab ch6-model
model.title: Mechanistic DDI model: gut gate, liver gate, and prodrugs
model.how: Adjust the victim drug's enzyme fraction fm, gut activity aG, and liver activity aH—or click one of the three preset scenarios—to compare single-dose plasma curves before (dashed gold) and after (solid red).
ctl.fm: Victim fraction metabolised fm
ctl.ag: Gut enzyme activity aG
ctl.ah: Liver enzyme activity aH
ctl.pro: Victim is a prodrug needing activation
btn.grapefruit: Grapefruit juice (gut only)
btn.hepatic: Strong liver inhibitor
btn.inducer: Enzyme inducer (e.g. rifampin)
cv.aria: Single-dose plasma concentration before (dashed gold) and after (solid red) drug–drug interaction
cv.x: Time (hours)
cv.y: Concentration (mg/L)
cv.before: Baseline
cv.after: With interaction
read.fg2: New gut survival FG′
read.auc: Parent AUC ratio
read.th: Half-life ratio
read.act: Active prodrug ratio
say.inhib: Enzyme inhibition raises total exposure by <em>{auc}×</em> (gut gate contributes {gut}×)—equivalent to silently taking a double or triple dose.
say.induce: Enzyme induction drops exposure to <em>{auc}×</em> of baseline, risking loss of efficacy.
say.pro: Because this is a prodrug, enzyme inhibition cuts the active metabolite to <em>{act}×</em> of normal.
:::

This static model treats enzymes as constant linear filters, omitting saturation (such as alcohol's zero-order clearance in [[body-in-balance#ch3|ch. 3 of Balance]]) and time-varying inhibitor levels. Yet it is the exact framework drug regulators use to screen drug–drug interactions on labels. {.take}

## Why Antibiotics Do Not Work on Viruses {#ch7}

::: strings
toc: Why antibiotics fail against viruses
:::

Antibiotics target bacteria's own factory—peptidoglycan cell walls, 70S ribosomes, bacterial DNA enzymes—none of which human cells possess. Viruses have no factory of their own; they hijack human 80S ribosomes inside our cells, leaving antibiotics with nothing selective to hit. {.law}

For a fever, sore throat, and runny nose, doctors routinely say "it's viral, no antibiotics." Many patients still wonder: both are infections causing inflammation, so wouldn't taking amoxicillin or azithromycin be safer?

Returning to Chapter 1's target rule explains why not: **a safe antimicrobial needs a target that exists in the pathogen and is absent or structurally distinct in human cells.**

Bacteria are self-contained single-celled organisms packed with unique targets:
- **Peptidoglycan cell walls**: penicillins, cephalosporins, and vancomycin block cell-wall assembly; human cells have no cell wall, giving a wide safety margin. {#b1}
- **70S ribosomes**: bacterial protein factories differ structurally from human cytosolic **80S ribosomes**, letting azithromycin, erythromycin, and doxycycline jam bacterial translation while sparing ours. {#b2}
- **Bacterial enzymes**: fluoroquinolones block bacterial DNA gyrase; sulfonamides block bacterial folate synthesis (humans get folate from food). {#b3}

::: diagram dg-microbe keys=dg.microbe
cap: Figure 6. Why antibiotics miss viruses. Left: bacteria are independent cells with peptidoglycan walls and 70S ribosomes—rich targets. Right: viruses are nucleic acid inside a protein coat that hijack host 80S ribosomes, leaving antibiotics no target. Schematic.
aria: Diagram contrasting bacterial cells (cell wall, 70S ribosomes, clear antibiotic targets) with viruses (coat + nucleic acid hijacking host 80S machinery)
bacTitle: Bacteria (own factory)
bacT1: Peptidoglycan cell wall
bacT2: 70S ribosomes
bacT3: Clear antibiotic targets
virTitle: Virus (hijacks host)
virT1: No wall, no ribosomes
virT2: Uses human 80S
virT3: No target for antibiotics
:::

Viruses are not cells—just DNA or RNA wrapped in a protein coat (sometimes with a lipid envelope). Inside a host cell, a virus forces **human 80S ribosomes** to build viral copies. Standard antibiotics find neither peptidoglycan nor 70S ribosomes. Treating viruses requires vaccines ([[how-vaccines-work#ch1|How Vaccines Work, ch. 1]]) or dedicated antivirals aimed at rare viral enzymes (such as oseltamivir for influenza neuraminidase or nirmatrelvir for SARS-CoV-2 3CL protease). For how the body holds a virus back without any drug, see [[how-the-immune-system-decides#ch7|How the Immune System Works: Telling Friend from Foe, chapter 7]].

Taking antibiotics "just in case" still carries a real cost: as Chapter 8 of *How the Body Keeps Balance* shows ([[body-in-balance#ch8|antibiotic selection window]]), broad-spectrum antibiotics wipe out sensitive gut and skin bacteria while leaving resistant mutants to multiply—plus risking diarrhoea and allergic reactions. For how bacteria and viruses differ, see [[how-bacteria-beat-antibiotics#ch1|How Antibiotic Resistance Works, chapter 1]].

## How We Know a Drug Works: Placebo, Regression to the Mean, and Blinding {#ch8}

::: strings
toc: Placebo, regression to the mean & blinding
:::

When a patient feels better after taking a pill, at least three things are mixed together: natural recovery, statistical bounce-back from enrolling people at their worst (regression to the mean), and the true placebo response. Without randomised controls and blinding, nobody can separate the drug's share. {.law}

Suppose 100 people with severe pain try a new patch and improve by 19 points two weeks later. Why do clinical scientists refuse to call that proof?

Because even with no active ingredient—or no pill at all—that group would still improve substantially. Part is **natural recovery** (colds, back pain, and flare-ups ebb on their own), and part is **regression to the mean** ([[numbers-lie#c1|Numbers Don't Lie, ch. 1]]).

People seek treatment or join trials when symptoms peak. Selecting everyone scoring above 60 today catches people whose true average is 50 but who happened to have a bad day; two weeks later, random noise fades and scores drift back toward 50.

Our two-visit model splits the four pieces apart. With population mean 50, SD 12, visit-to-visit correlation $\rho = 0.5$, and an entry cutoff of 60 (enrolling the worst {=ch8.enrolled}%, baseline mean {=ch8.base}):
1. **Regression to the mean** alone drops scores by {=ch8.drop} points; {#r1}
2. Adding 3 points of **natural recovery** brings the no-treatment drop to {=ch8.none} points; {#r2}
3. Adding 2 points of **true placebo effect** gives a {=ch8.placebo}-point drop in the placebo arm—meaning true expectation/ritual accounts for only {=ch8.truePlShare}% of the "placebo group" improvement; {#r3}
4. If the real drug adds 6 points, the treatment arm drops {=ch8.drug} points. Looking only at before-vs-after triples the apparent benefit; only subtracting placebo ({=ch8.drug} − {=ch8.placebo} = 6 points) isolates the molecule's true effect. {#r4}

::: lab ch8-model
model.title: Splitting "I got better after the pill" into four accounts
model.how: Adjust entry cutoff c, visit-to-visit correlation ρ, and true drug effect. Each dot is one person (cyan = enrolled above cutoff; below the diagonal = improved at visit 2).
ctl.c: Entry cutoff score c
ctl.rho: Visit correlation ρ
ctl.dr: True drug effect
cv.aria: Scatter plot of visit 1 vs visit 2 symptom scores for 200 people; vertical gold line marks the entry cutoff
cv.x: Visit 1 score
cv.y: Visit 2 score
cv.cut: Entry cutoff
read.rtm: Regression to mean
read.pl: Placebo-arm drop
read.dr: Drug-arm drop
read.share: True placebo share
say.ok: Cutoff {c} enrolls the worst <em>{enr}%</em>; regression to the mean alone drops scores by <em>{drop} pts</em>. Placebo drops {pl} pts (true placebo is {share}% of that), drug drops {dr} pts—only the difference is the drug.
:::

That is why modern medicine insists on **randomisation** (balancing regression to the mean and natural history across arms; [[how-we-know-what-causes-what#ch2|randomised controlled trials]]) and **double-blinding** (hiding who got starch vs active drug from both patients and clinicians).

This bivariate normal toy treats placebo as a fixed additive bump; in reality, injections carry larger placebo effects than pills, pain and mood respond more than tumour size, and disease trajectories are rarely Gaussian. Still, it shows why thousands of personal anecdotes cannot replace one blinded trial. {.take}

## How a Drug Survives Phase I–III—and Which Claims Held Up {#ch9}

::: strings
toc: Clinical trials, attrition & claims ledger
:::

Even after working in cells and mice, roughly nine out of ten drug candidates fail in human trials—most often in Phase II, when we finally find out whether the biological idea actually helps patients. That steep filter is also how we audit everyday claims about medicine. {.law}

Entering human testing means clearing three sequential gates:
- **Phase I**: tens of healthy volunteers (or patients in oncology) testing **safety and pharmacokinetics**—half-life, tolerability, maximum dose. {#ph1}
- **Phase II**: dozens to hundreds of patients testing **whether the drug actually treats the disease** and finding the right dose. {#ph2}
- **Phase III**: hundreds to thousands of patients in multi-centre randomised double-blind trials against placebo or standard care to confirm efficacy and catch rarer side effects before regulatory filing. {#ph3}

Industry transition data (BIO / Biomedtracker, 2006–2015) put phase success rates at {=ch9.p1}% (Phase I), {=ch9.p2}% (Phase II), {=ch9.p3}% (Phase III), and {=ch9.pa}% (regulatory approval). Multiplying them gives an overall likelihood of approval of **{=ch9.loa}%**—roughly **{=ch9.per} candidates entering Phase I for every 1 approved drug**. Phase II is the main graveyard, where ~70% of candidates fail because mouse biology did not translate to humans.

::: lab ch9-model
model.title: Clinical trial funnel: roughly ten enter Phase I for one approval
model.how: Drag Phase I, II, and III transition probabilities (defaults from BIO 2006–2015) to see how attrition compounds across stages.
ctl.p1: Phase I pass rate (safety)
ctl.p2: Phase II pass rate (efficacy)
ctl.p3: Phase III pass rate (confirmatory)
cv.aria: Horizontal funnel bars showing the share of candidates surviving from Phase I entry to final approval
cv.s1: Enter Phase I
cv.s2: Pass Phase I
cv.s3: Pass Phase II
cv.s4: Pass Phase III
cv.s5: Approved
read.loa: Overall approval rate
read.per: Candidates per approval
read.p2: Phase II pass rate
say.ok: At these rates, only <em>{loa}%</em> of Phase I candidates reach approval—about <em>{per} candidates per approved drug</em>, with Phase II ({p2}%) as the steepest bottleneck.
:::

With targets, metabolism, and trial filters in hand, we can audit six common beliefs about medicines:

::: diagram dg-ledger keys=dg.ledger
cap: Figure 7. Ledger of six common claims about medicines, checked against target, metabolic, and controlled-trial evidence.
aria: Table comparing six common claims about medicines and whether evidence supports them
r1: Antibiotics speed up colds
v1: False
r2: Grapefruit + statins spike levels
v2: True
r3: Painkillers know where it hurts
v3: False
r4: Generics match 80–125% AUC
v4: True
r5: Herbs never clash with drugs
v5: False
r6: Daily vitamin C prevents colds
v6: Mostly false
:::

1. **"Antibiotics cure colds faster"** — **False.** Nearly all colds are viral, and flu always is; antibiotics lack a target, and recovery after three days is usually natural history (Chapter 8). Bacterial infections are another matter: there the antibiotic has a target. {#l1}
2. **"Avoid grapefruit juice with certain statins or calcium-channel blockers"** — **True.** For high-first-pass CYP3A4 substrates (felodipine, simvastatin), grapefruit juice genuinely multiplies systemic exposure. {#l2}
3. **"Painkillers go straight to the sore knee"** — **False.** They circulate everywhere and act wherever COX enzymes are making prostaglandins. {#l3}
4. **"Generics must be identical in blood"** — **True within regulatory bioequivalence.** Regulators require 90% confidence intervals for AUC and $C_{\max}$ geometric mean ratios to fall within 80%–125% of the brand drug; for narrow-therapeutic-index drugs (levothyroxine, warfarin), clinicians still monitor switches closely. {#l4}
5. **"Natural herbs don't clash with prescriptions"** — **False.** Plant molecules induce or inhibit liver enzymes just like synthetic drugs; St John's wort famously induces CYP3A4 and has caused transplant rejection by clearing cyclosporine too fast. {#l5}
6. **"High-dose vitamin C prevents colds"** — **Mostly false.** Large Cochrane meta-analyses show no reduction in cold incidence in the general population (only modest benefit under extreme physical stress), and only a small (<10%) shortening of duration. {#l6}

## The 2026 Frontier: Beyond Small-Molecule Keys {#ch10}

::: strings
toc: The 2026 frontier: beyond small molecules
:::

For a century, pharmacology mostly hunted for small-molecule keys to plug deep pockets on proteins. Three newer modalities—antibody-drug conjugates, RNA therapies (siRNA and ASOs) that silence instructions before protein is made, and protein degraders (PROTACs) that tag targets for destruction—are opening the "undruggable" proteome. {.law}

Only 10–20% of human proteins carry deep pockets suitable for classic small-molecule keys. By 2026, four shifts are breaking past that limit:

First, **targeted protein degradation (PROTACs and molecular glues)**. Instead of occupying a pocket continuously, a PROTAC tethers the disease protein to an E3 ubiquitin ligase, tagging it for destruction by the cell's proteasome—and then detaches to repeat the cycle catalytically.

::: diagram dg-modalities keys=dg.modalities
cap: Figure 8. Three drug modalities compared: classic small molecules block pockets by occupancy; siRNA/ASOs cut mRNA before protein is built; PROTACs recruit E3 ligases to destroy the protein. Schematic.
aria: Diagram contrasting small-molecule occupancy inhibition, RNA silencing (siRNA/ASO), and PROTAC targeted protein degradation
m1: Small molecule
m1a: Occupies pocket
m1b: Clears & reverses
m2: siRNA / ASO
m2a: Cleaves mRNA
m2b: Stops production
m3: PROTAC
m3a: Recruits E3 ligase
m3b: Destroys target
:::

Second, **nucleic-acid drugs (siRNA, ASOs, and mRNA)**. Rather than binding a folded protein, siRNAs such as inclisiran (targeting liver PCSK9 mRNA twice a year) intercept the messenger RNA before translation; ASOs can even rewrite mRNA splicing in genetic conditions such as spinal muscular atrophy.

Third, **antibody-drug conjugates (ADCs) and multi-agonist incretins (GLP-1 class)**. ADCs tether toxic payloads to tumour-seeking antibodies, turning systemic chemotherapy into targeted delivery; meanwhile GLP-1, GLP-1/GIP, and triple-receptor agonists have reshaped metabolic and cardiovascular medicine.

Fourth, **AI-driven structure prediction and molecular generation**. Tools descended from AlphaFold and generative diffusion models dramatically speed up finding tighter, cleaner molecular keys—yet Chapter 9's funnel reminds us of the real bottleneck: **faster key-making does not by itself prove in Phase II that turning that biological lock actually cures the human disease**.

## What Do the Six Sections of a Drug Leaflet Say? {#ch11}

::: strings
toc: What a drug leaflet says
:::

A drug leaflet runs to thousands of words, but its skeleton is six fixed sections. Everything in the last ten chapters turns up in one of them. {.law}

{.qs}
- **Generic name and brand name.** Big print is the brand name; small print underneath is the active ingredient (such as acetaminophen/paracetamol or ibuprofen). Many combination cold remedies contain the same paracetamol, so two of them together can add up to an overdose and harm the liver. For anyone who has “taken more paracetamol than it says on the packet or leaflet”, the UK's National Health Service (NHS), on its <a href="https://www.nhs.uk/medicines/paracetamol-for-adults/" rel="noopener">page on paracetamol</a> (reviewed 24 March 2026), says to get help from NHS 111, because too much “can sometimes damage your liver”. Feeling well does not mean that no harm was done: the US <a href="https://medlineplus.gov/druginfo/meds/a681004.html" rel="noopener">MedlinePlus page on the same drug</a> (revised 15 October 2025) says to call a doctor right away after too much, “even if you feel well”. (Emergency numbers: 911 in the US, 999 in the UK, 112 in the EU, 120 in mainland China.) {#q1}
- **Indications and contraindications.** Indications list what Phase III trials actually proved the drug treats; Contraindications list situations where harm is established (allergies, pregnancy risks, organ failure, or dangerous co-medications). {#q2}
- **Timing and food in the dosage section.** "Three times daily" aims for even spacing (τ in Chapter 5), not three pills bunched into eight waking hours. "Empty stomach" usually protects absorption fa; "with food" aids fat-soluble dissolution or spares the stomach; "do not crush or chew" warns that breaking an extended-release matrix dumps a whole day's dose into blood at once. {#q3}
- **Adverse reactions, and the placebo column beside them.** Standard bands run from very common (≥ 10%) to common (1%–10%), uncommon (0.1%–1%), and rare (0.01%–0.1%). The control column says more: "dizziness: 8% drug vs 7% placebo" means most of that dizziness is background noise (Chapter 8), whereas "12% vs 1%" is a real drug signal. {#q4}
- **Drug interactions, and doses for weak kidneys or liver.** Chapter 6's enzymes appear here by name, as “strong CYP3A4, CYP2D6 or CYP2C19 inhibitors or inducers”; grapefruit juice and St John's wort are often listed too. The kidney line gives the filtration rate (eGFR) below which the dose changes, which is Chapter 5's clearance at work. {#q5}
- **Boxed warnings and special groups.** Pregnancy, breastfeeding, paediatric/geriatric adjustments, and boxed warnings flag the rare but severe tail of Chapter 4's harm curve. Some medicines are dangerous to stop suddenly, and the leaflet says so here. The most urgent harm is a severe allergic reaction; its signs, in the words of the UK's National Health Service, are in [[how-the-immune-system-decides#ch8|the immune system essay, chapter 8]]. {#q6}

A few milligrams of medicine work by flooding body water with Avogadro-scale numbers of molecules that collide randomly until shape and charge lock onto receptors, enzymes, channels, or transporters; occupancy follows mass action, potency and efficacy split into affinity and amplification, and selectivity—together with gut and liver first-pass enzymes and blinded Phase III trials—carves out the narrow zone where a pill helps without harming. {#sum .sum}

::: footer
Written by Antigravity (Gemini 4 Hydrogen) from model knowledge; pending independent review. See `BRIEF.md` and `models.js` for model equations and parameter notes.
:::

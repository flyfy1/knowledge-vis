---
lang: en
title: Why Browned Food Tastes Better · A Hands-on Essay
desc: Why do boiled meat and seared meat taste like two completely different foods? Starting from Maillard browning and caramelisation: why liquid water pins the surface at 100 °C, why the surface must dry before it browns, how much faster browning runs for every ten degrees, why baking soda speeds up caramelising onions, where the aroma molecules come from and why too much heat makes them sparser, why "searing seals in juices" is wrong and whether to sear first or last, how wok hei happens in fractions of a second, acrylamide and charring risks, and finally the frontier and four knobs to brown anything better.
---

::: strings
nav.back: ← Index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.c: {v} °C
u.min: {v} min
u.h: {v} h
u.s: {v} s
u.mm: {v} mm
u.kj: {v} kJ/mol
u.pct: {v}%
u.x: {v}×
u.never: never
ui.wet.dry: Patted dry (10 g/m²)
ui.wet.damp: Damp (100 g/m²)
ui.wet.wet: Wet (400 g/m²)
ui.ph.lemon: Lemon juice 2.3
ui.ph.meat: Meat 5.6
ui.ph.water: Pure water 7.0
ui.ph.soda: Baking soda 8.3
ui.ph.egg: Egg white 9.0
ui.ph.baked: Baked soda 11.3
ui.start.fridge: Straight from fridge (5 °C damp)
ui.start.oven: Low oven then sear (50 °C dry)
:::

# Why Browned Food Tastes Better {#hero}

::: strings
kicker: Food & Flavor · Cooking · A hands-on essay
:::

Why do boiled meat and seared meat taste like two completely different foods?<br>How does that golden crust grow in just a minute or two? {.sub}

Drop a piece of beef into boiling water for twenty minutes and it cooks through, turns grey, and tastes mildly meaty but flat. Pat a second piece dry and lay it in a hot pan near 200 °C for two minutes, and the surface turns deep amber while the kitchen fills with nutty, caramel, roasted aromas. Boiled meat never passes 100 °C; once the surface of seared meat dries out, it climbs past 150 °C and **Maillard browning and caramelisation** take off. Chapter 1 separates the two main kinds of kitchen browning—Maillard and caramelisation. Chapter 2 explains why liquid water pins any wet surface at 100 °C, and how slowly browning runs there. Chapter 3 builds a finite-volume conduction-and-evaporation model to watch the surface dry before it browns, counting every second lost to extra moisture. Chapter 4 uses the Arrhenius equation to measure how much faster browning runs per 10 °C, and why Q₁₀ is not a fixed constant. Chapter 5 shows why pH and a pinch of baking soda brown onions and pretzels so fast. Chapter 6 looks at the aroma families and why too much heat burns aroma into bitterness faster than it creates it. Chapter 7 dismantles the "searing seals in juices" myth and compares fridge-to-pan against reverse searing. Chapter 8 breaks down wok hei into a three-zone cycle lasting fractions of a second. Chapter 9 covers acrylamide, heterocyclic amines and charring risks. Chapter 10 is the frontier, and Chapter 11 gives four practical knobs to brown anything better. {.lead}

This essay was written by an AI from the model's own knowledge, as asked ("output first"), without re-checking every citation; typical constants and sources are listed in the footer and in `BRIEF.md` in this directory, and every model number is computed by the page's own code. You need only know what temperature is and roughly how exponentials work. The first law of thermodynamics, activation energy, collision theory, the pH scale and odour activity values are covered on other pages and linked here; how heat conducts into the interior and how long food takes to cook through are left to the companion essay on cooking times. {.note}

## Two kinds of browning: Maillard and caramelisation {#ch1}

::: strings
toc: Two kinds of browning
:::

High-heat browning in the kitchen follows two main chemical routes: one needs "reducing sugar plus amino group" (Maillard), and the other needs "sugar alone" (caramelisation). {.law}

People routinely call every brown crust "caramelisation", even on a steak or a slice of toast. In reality, most kitchen browning is two distinct chemical pathways running side by side or in sequence—plus a third, cold pathway driven by enzymes. Telling them apart explains what actually changes when you add sugar, baking soda, or butter to a pan.

The first pathway is the **Maillard reaction**. In 1912, the French physician and chemist Louis-Camille Maillard heated amino acids and sugars together and noticed that the mixture not only turned yellow and brown, but also released a cascade of unfamiliar roasted aromas. The Maillard reaction is picky about its starting materials: one partner must be a **reducing sugar** (such as glucose, fructose, lactose or maltose, whose ring can open to expose a reactive carbonyl group C=O), and the other must carry a free **amino group** (−NH₂), usually from free amino acids or the lysine side chains of proteins. Table sugar (sucrose) is not a reducing sugar on its own, though acid or high heat can split it into glucose and fructose so it joins in. Meat, milk, flour, onions and coffee beans all contain both sugars and amino acids, so searing steak, toasting bread, roasting coffee and browning onions are all predominantly Maillard browning. Soy sauce darkening over months at room temperature follows the very same chemistry at a much lower temperature (see [[how-soy-sauce-gets-its-flavor#ch5|How Soy Sauce Gets Its Flavor, ch. 5]]).

The second pathway is **caramelisation**. Caramelisation needs no amino acids at all: heat pure sugar high enough and its molecules dehydrate, fragment and re-polymerise into brown pigments and sweet, slightly bitter, buttery volatiles. Spun sugar, the crisp top of crème brûlée, and caramel sauce are pure caramelisation. Different sugars start to caramelise noticeably at different temperatures: fructose starts moving around 110 °C, glucose and sucrose around 160 °C, and maltose waits until around 180 °C. That is why honey (rich in fructose) scorches much more easily than table sugar.

::: diagram dg-two keys=dg.two
cap: Figure 1 The Maillard reaction pairs reducing sugars with free amino groups and accelerates sharply around 140 °C; caramelisation is pure sugar dehydrating and fragmenting on its own, with onset temperatures that vary widely by sugar. Schematic, using standard textbook onset temperatures.
aria: Diagram: left box shows reducing sugar plus amino group forming Maillard browning from about 140 °C; right box shows pure sugar dehydrating in caramelisation above 160 °C; bottom axis marks fructose 110 °C, glucose/sucrose 160 °C, maltose 180 °C
top: Two high-heat browning routes
mtitle: Maillard reaction
msug: Reducing sugar (C=O)
mami: Amino acid / protein (−NH₂)
mtemp: Rapid from ~140 °C
ctitle: Caramelisation
csug: Sugar pyrolysis alone
cno: No amino acids required
ctemp: ≥ 160 °C (except fructose)
scale: Caramelisation onset temperatures by sugar
fru: Fructose
glusuc: Glucose / Sucrose
mal: Maltose
foot: Both routes often run together on hot, dry surfaces
:::

A third kind of browning has nothing to do with heat: **enzymatic browning**. Cut apples, peeled potatoes and mashed avocado turn dark within minutes at room temperature because ruptured cells let polyphenol oxidase use oxygen from the air to oxidise phenols into quinones that polymerise into dark melanins. The acid in lemon juice slows the enzyme, but usually only delays the colour. Heat can put the enzyme out of action, yet in one test blanched apple slices came out darker (see [[why-onions-make-you-cry#ch8|how to keep apples from turning brown]]). Both act on the enzyme, so neither tells you anything about Maillard browning in a hot pan.

Separating Maillard from caramelisation clears up everyday kitchen puzzles. Why does butter brown and smell nutty long before vegetable oil smokes? Vegetable oil is nearly pure triglycerides—no sugar, no protein. Butter contains about 1–2% milk solids, which pack both lactose (a reducing sugar) and casein/whey proteins (amino groups). Just past 130–140 °C, those milk solids undergo rapid Maillard browning into *beurre noisette* (brown butter); clarify the butter by skimming off the milk solids and it stops browning so fast. Conversely, adding a splash of milk or cream to melting white sugar turns plain caramel into rich toffee because you have just invited amino groups into a pure-sugar pan.

Different as their starting chemistry is, both high-heat pathways hit the same physical wall in a pan or oven: **water**. As long as the surface stays wet, temperature is pinned at the boiling point of water, and both pathways crawl. Cocoa beans need roasting too before they taste of chocolate; see [[why-chocolate-turns-white#ch2|Why Does Chocolate Turn White?, chapter 2]]. {.take}

## Where there is liquid water, temperature stops at 100 °C {#ch2}

::: strings
toc: The 100 °C water wall
:::

At atmospheric pressure, boiling water clamps the temperature at 100 °C; no matter how high you turn the burner, extra heat escapes as steam instead of warming the food surface. {.law}

Why does beef boiled for half an hour stay pale and grey, while the same beef seared in a pan for two minutes turns golden brown? One physical quantity explains it: the **latent heat of vaporisation**. Boiling one kilogram of 100 °C liquid water into 100 °C steam consumes {=ch2.lv} kJ of energy (see [[how-a-heat-pump-moves-heat#ch1|How a Fridge Moves Heat, ch. 1]]). Heating that same kilogram of water from 0 °C to 100 °C takes only about 418 kJ—so boiling off one gram of water steals enough heat to bring more than five grams of ice water to a boil.

By the first law of thermodynamics, every joule entering the food surface has only two places to go: raising the surface temperature, or boiling liquid water into steam (see [[thermodynamics#step1|Thermodynamics]]). As long as liquid water coats the surface or seeps from the outer cells, reaching 100 °C triggers boiling, locking the surface at 100 °C. Turning up the flame only makes the steam leave faster; the temperature does not budge.

::: diagram dg-waterwall keys=dg.waterwall
cap: Figure 2 When cold meat hits a hot pan, its surface climbs rapidly to 100 °C, then stalls on an evaporation plateau until the surface water boils away; only then can temperature climb toward the pan temperature and browning take off. Schematic, not to scale.
aria: Diagram: surface temperature against time, dashed cyan line at 100 °C; gold curve rises to 100 °C, runs flat across the evaporation plateau, then climbs sharply once dry into the browning zone
top: The 100 °C water wall
y: Surface T
x: Time
plat: Evaporation plateau: heat goes into steam
dry: Surface dry
brown: T climbs, browning takes off
foot: At 100 °C, browning barely moves
:::

How slow is browning at 100 °C? Our page model defines "golden" as holding a surface at 150 °C for {=ch2.g150} seconds. Using a typical activation energy (explored in Chapter 4), reaching that same golden index at a pinned 100 °C takes {=ch2.g100} minutes—or {=ch2.g100h} hours! Poached chicken, steamed fish and boiled potatoes spend ten minutes to an hour or two clamped near 100 °C, where Maillard browning is not zero, just too slow to notice.

Why does frying in oil get past this wall? Refined cooking oils have smoke points around 200–230 °C, so they stay liquid without boiling at 180–200 °C. Oil also fills microscopic gaps between pan and food, boosting heat transfer and pushing escaping steam aside. Yet oil only delivers heat faster; **the surface still cannot pass 100 °C until its own water boils dry**.

Steaming, boiling and braising stay pale not because water "washes flavour away" (though water-soluble compounds do leach out), but because water's phase change traps the food in a sluggish temperature zone. Raise the pressure in a pressure cooker to roughly two atmospheres and water boils near 120 °C, where stock and stews develop noticeably deeper colour and Maillard depth than in an open pot.

How many seconds does a damp steak spend burning off that surface film in a 200 °C pan, and how hot does the crust actually get once dry? Let us calculate it directly. {.take}

## The surface must dry before it browns {#ch3}

::: strings
toc: Dry first, brown second
:::

The pan must pay off the latent-heat bill of the surface water film before the crust can cross 100 °C; extra moisture or trapped steam stretches that delay second for second. {.law}

To watch heat transfer and evaporation together, we built a 1-D finite-volume model (sharing the framework of the cooking-times essay, with the top 0.5 mm split out as a crust cell):

- **Pan-to-surface transfer**: the pan feeds heat through an oil contact film with coefficient h = {=ch3.h} W/(m²·K). {#l1}
- **The surface water bill**: the 0.5 mm crust cell holds 75% water ({=ch3.crustW} g/m²), plus a surface film—patted dry with paper towels ({=ch3.fDry} g/m²), unwrapped and damp ({=ch3.fDamp} g/m²), or freshly rinsed/marinated ({=ch3.fWet} g/m²). {#l2}
- **100 °C clamp and release**: while liquid water remains in the crust cell, excess heat boils water ({=ch2.lv} kJ/kg) and pins the crust at 100 °C; once dry, its heat capacity drops to dry solids, its temperature climbs toward the pan, and the browning index B accumulates (B = 1 is golden). {#l3}
- **Wet interior**: cells from 0.5 mm down to 25 mm stay wet and never exceed 100 °C, conducting heat inward layer by layer. {#l4}

Push the pan temperature and wetness buttons in the lab below to see the 100 °C plateau and the 70 °C grey band inside at the golden moment.

::: lab ch3-model
model.title: Surface-drying and browning simulator
model.how: Pick surface wetness and drag the pan temperature. Top: crust temperature (red) and browning index B (gold, right axis B=1 is golden) over time; cyan dot marks when the surface dries, gold dot when it reaches golden. Bottom: temperature profile from surface (0 mm) to interior (25 mm) at the golden moment, with the 70 °C grey-band line dashed.
ctl.wet: Surface wetness
ctl.pan: Pan temperature
cv.aria: Crust temperature and browning index over time, showing the 100 °C plateau and subsequent climb
cv.x: Time (s)
cv.y: Crust T (°C)
cv.t: Crust T
cv.b: Browning B
cv2.aria: Temperature profile through depth at the golden moment, marking the 70 °C grey-band threshold
cv2.x: Depth from surface (mm)
cv2.y: Temperature (°C)
cv2.grey: > 70 °C turns grey
read.dry: Time to dry
read.gold: Time to golden
read.steady: Steady dry crust T
read.grey: 70 °C grey band at golden
say.dry: {w} in a {p} pan: the surface dries at <em>{td}</em>, climbs toward {ts}, and reaches golden at <em>{tg}</em>.
say.wet: {w} in a {p} pan: just boiling off the surface water drags drying out to <em>{td}</em> and golden to <em>{tg}</em>.
say.never: At {p}, the crust dries too slowly or levels off too cool to reach golden within the run.
:::

Look at the numbers in a 200 °C pan: patted dry ({=ch3.fDry} g/m²) dries in {=ch3.dryD} s and turns golden in {=ch3.dryG} s; damp ({=ch3.fDamp} g/m²) takes {=ch3.dampD} s to dry and {=ch3.dampG} s to brown; wet ({=ch3.fWet} g/m²) stalls until {=ch3.wetD} s to dry and {=ch3.wetG} s to brown—**{=ch3.wetDelay} seconds wasted just boiling water**. Purely boiling 390 g/m² of extra water at 200 °C takes {=ch3.filmPure} s in the simple limit; in the full model the delay is {=ch3.wetDelay} s—a few seconds longer, precisely because a longer 100 °C stall leaks more heat inward into the cold meat.

This explains the most common searing mistake: **crowding the pan**. Too much cold meat drops the pan temperature and traps steam around the base, turning a sear into a stew. Raising pan temperature on a damp steak changes the golden time dramatically: at 160 °C it takes {=ch3.p160D} s just to dry and {=ch3.p160G} min to brown; at 180 °C it drops to {=ch3.p180G} min; at 220 °C to {=ch3.p220G} s; and at 250 °C to {=ch3.p250G} s.

Notice also the "steady dry crust T" readout. Even once dry, a 200 °C pan does not heat the crust to 200 °C, because wet 100 °C meat right underneath pulls heat inward: the crust levels off near {=ch3.steady200} °C (or {=ch3.steady250} °C in a 250 °C pan, and {=ch3.steady160} °C in a 160 °C pan). Heavy cast iron or a film of oil raises h and speeds up both drying and climbing; an oven's air has a far lower h, so surfaces dry much more slowly there.

This 1-D model lets only the top 0.5 mm dry and ignores pan cooling, oil splatter, and juices squeezed out as interior proteins shrink—if new moisture keeps weeping onto the surface, it gets pinned back at 100 °C. Steamed buns stay white for the same reason, a surface that never dries; see [[how-bread-rises#ch9|How Dough Becomes Bread, chapter 9]]. {.take}

## How much faster for every ten degrees {#ch4}

::: strings
toc: Speed per ten degrees
:::

"Every 10 °C doubles or triples the reaction rate" holds only loosely near room temperature; the real multiplier depends on activation energy divided by absolute temperature squared, so Q₁₀ shrinks as it gets hotter even while the absolute rate explodes. {.law}

Once the crust dries past 100 °C, why is 120 °C sluggish, 150 °C golden in a minute, and 200 °C brown in seconds? The law behind it is the **Arrhenius equation**: rate is proportional to exp(−Eₐ / (R T)), where Eₐ is the **activation energy** (see [[activation-energy#step2|Activation Energy]]), R is the gas constant, and T is absolute temperature in kelvin.

At the molecular scale (see [[reaction-rates#step0|Reaction Rates, step 0]]), higher temperature nudges average kinetic energy up linearly, but the high-energy tail of collisions exceeding Eₐ grows exponentially.

::: diagram dg-arrhenius keys=dg.arrhenius
cap: Figure 3 Raising temperature from 100 °C to 180 °C shifts the average molecular energy modestly right, but expands the tail of collisions exceeding the activation barrier Eₐ (gold dashed line) many times over. Schematic, not to scale.
aria: Diagram: two energy distribution curves, 100 °C in cyan on the left and 180 °C in red shifted right; gold dashed line marks activation barrier Ea with a much larger high-energy tail at 180 °C
top: Why a few degrees multiply the rate
y: Share of molecules
x: Collision energy
ea: Barrier Ea
tail: Tail above barrier surges
foot: When Ea >> RT, small T jumps surge rate
:::

Biology textbooks quote a handy rule of thumb: "a 10 °C rise multiplies reaction rate by Q₁₀ ≈ 2–3." Differentiating the Arrhenius law gives:

Q₁₀(T) ≈ exp(10 · Eₐ / (R · T²)) {#eq .eq}

Because T² sits in the denominator, **Q₁₀ is not constant**—it falls as temperature rises. Our model uses Eₐ = {=ch4.ea} kJ/mol (food-chemistry literature quotes roughly 20–145 kJ/mol across Maillard systems; the soy-sauce essay uses the same {=ch4.ea} kJ/mol default). With that Eₐ, Q₁₀ is:
- {=ch4.q30}× near 30 °C; {#q1}
- {=ch4.q100}× at 100 °C; {#q2}
- {=ch4.q150}× at 150 °C; {#q3}
- {=ch4.q200}× at 200 °C. {#q4}

Do not be fooled by a smaller Q₁₀ at high heat—150 °C is already {=ch4.r150}× faster than 100 °C! Drag temperature and Eₐ below to see the rate climb across orders of magnitude.

::: lab ch4-model
model.title: Arrhenius browning rate and Q₁₀
model.how: Drag surface temperature and activation energy Ea. The log-scale y-axis plots rate relative to 150 °C (1×) from 100 °C to 220 °C; the dashed line is the default Ea = 109 kJ/mol.
ctl.t: Surface temperature
ctl.ea: Activation energy Ea
cv.aria: Log-scale browning rate against temperature from 100 to 220 °C
cv.x: Surface T (°C)
cv.y: Rate (150 °C = 1×)
cv.cur: Current Ea = {ea} kJ/mol
cv.def: Default Ea = 109 kJ/mol
read.rate: Rate vs 150 °C
read.gold: Constant-T golden time
read.q10: Q₁₀ at this T
read.ref: Speedup vs 100 °C
say.steep: At {t} and Ea = {ea} kJ/mol, Q₁₀ is {q}× and golden takes <em>{g}</em>. The curve is steep—ten degrees matters.
say.flat: At a lower Ea ({ea} kJ/mol), temperature sensitivity flattens to Q₁₀ = {q}×; golden at {t} takes <em>{g}</em>.
:::

Listing the constant-temperature golden times at Eₐ = {=ch4.ea} kJ/mol shows the exponential ladder:
- **25 °C (room)**: {=ch4.days25} days—explaining why soy sauce and black garlic take months at ambient temperature. {#t1}
- **100 °C (boiling)**: {=ch2.g100} min ({=ch2.g100h} h)—ranging from {=ch4.g100lo} min at 20 kJ/mol to {=ch4.g100hi} h at 145 kJ/mol. {#t2}
- **120 °C (pressure cooker)**: {=ch4.g120} min. {#t3}
- **140 °C**: {=ch4.g140} s. {#t4}
- **150 °C (reference)**: {=ch2.g150} s. {#t5}
- **160 °C**: {=ch4.g160} s. {#t6}
- **180 °C**: {=ch4.g180} s. {#t7}
- **200 °C**: just {=ch4.g200} s! {#t8}

That is why recipes say "Maillard browning starts at 140 °C"—not because nothing happens at 139 °C, but because 140 °C is where the reaction enters the human minute-and-second cooking window.

One apparent Eₐ lumps dozens of parallel and serial steps together; real foods also slow down as reactants deplete or surfaces char. {.take}

## Why baking soda browns onions faster {#ch5}

::: strings
toc: Why baking soda speeds browning
:::

The first Maillard step needs an uncharged amino group to attack a sugar; in acidic or neutral food most amino groups are protonated and locked, and a pinch of alkali unlocks them. {.law}

Caramelising a pot of onions usually takes forty minutes to an hour, yet a tiny pinch of **baking soda** (sodium bicarbonate) turns them deep brown in ten or fifteen minutes at the exact same temperature. What changed?

Look at the electron ledger of step one. An amino group in water sits in two forms: protonated (−NH₃⁺) with a positive charge, or uncharged (−NH₂) with a free lone pair of electrons. Only the uncharged −NH₂ can act as a nucleophile and attack the sugar's carbonyl (C=O); once protonated to −NH₃⁺, the lone pair is occupied and cannot react.

::: diagram dg-amine keys=dg.amine
cap: Figure 4 In acidic or neutral conditions most amino groups carry H⁺ as −NH₃⁺ and cannot attack sugars; raising pH frees uncharged −NH₂ with its lone pair ready to react.
aria: Diagram: top red box shows R-NH3+ blocked in acid; bottom green box shows R-NH2 lone pair attacking C=O carbonyl in alkali
top: Why alkali unlocks Maillard browning
acid: Acidic / neutral (most amines protonated)
blocked: Locked; cannot attack
alk: Alkaline (uncharged amines freed)
sugar: Attacks C=O!
foot: Every 10× jump in free amine scales the starting rate
:::

The balance between the two forms is set by **pH** (see [[ph-scale#step1|The pH Scale, step 1]]) and the amine's pKₐ via the Henderson–Hasselbalch equation:

Free amine fraction = 1 / (1 + 10^(pKₐ − pH)) {#eq .eq}

For a lysine side chain on a protein, pKₐ ≈ {=ch5.pka} (terminal α-amino groups sit near 9.6). At pH 6 (raw meat is ~5.6, onions ~5.5), the reactive fraction of lysine is only **{=ch5.frac6} × 10⁻⁵**—barely three or four out of every hundred thousand!

Because 10^(pKₐ − pH) is exponential, raising pH by 1 multiplies the reactive amine fraction roughly tenfold. Drag the pH slider or click a preset below to see how much a pinch of acid or alkali shifts it.

::: lab ch5-model
model.title: pH and reactive free-amine fraction
model.how: Click kitchen pH presets or drag the pH slider. Curves show the free-amine fraction for lysine side chains (pKa 10.5, green) and terminal α-amines (pKa 9.6, cyan); readouts compare the starting rate against pH 6 and convert it to an equivalent temperature boost at 150 °C.
ctl.preset: Kitchen pH presets
ctl.ph: Surface pH
cv.aria: Henderson-Hasselbalch curves for lysine and alpha-amino groups from pH 2 to 13.5
cv.y: Free amine (%)
read.free: Free lysine fraction
read.mult: Rate vs pH 6
read.deg: Equivalent ΔT at 150 °C
say.acid: At acidic pH {ph}, free amines drop to {mu}× of pH 6—like turning the pan down by {deg} °C.
say.neutral: Near pH {ph}, almost all lysine is protonated, giving {mu}× of pH 6 (equivalent ΔT {deg} °C).
say.alkali: At alkaline pH {ph}, free amines surge to {mu}× of pH 6—equivalent to cranking the pan up by {deg} °C at 150 °C!
:::

Everyday cooking matches these numbers:
- **Baking soda (pH ≈ 8.3)**: nudging onions to baking-soda alkalinity multiplies free lysine **{=ch5.soda}×** over pH 6—equivalent to raising pan temperature by **{=ch5.degSoda} °C** at 150 °C! {#l1}
- **Egg-white wash (pH ≈ 9.0)**: brushing pastry with egg white adds protein and raises surface pH, multiplying the starting rate **{=ch5.egg}×** (worth **{=ch5.degEgg} °C**). {#l2}
- **Pretzels and alkaline noodles**: dipping pretzel dough in baked soda (sodium carbonate, pH ~11.3, theoretical starting boost {=ch5.baked}×) or food-grade lye (pH ~13.5, freeing **{=ch5.lye}%** of lysine) produces that deep mahogany gloss in minutes. {#l3}
- **Lemon juice or vinegar (pH 4)**: acidic marinades cut the starting rate to **1/{=ch5.lemon}** of pH 6, which is why sour glazes go on at the end. {#l4}

Use baking soda sparingly: too much tastes soapy and accelerates β-elimination of pectin in plant cell walls, turning onions to mush.

Scaling the whole reaction by the free-amine fraction is an upper bound on the pH effect—later steps do not accelerate at the same factor, though the direction always holds. {.take}

## What the aroma molecules are, and the aroma window {#ch6}

::: strings
toc: Aroma molecules and the aroma window
:::

Aroma is an intermediate, not a final product: precursors turn into aroma, and aroma burns into bitter char; when burning has a higher activation energy than aroma formation, hotter pans peak lower and leave a narrower window. {.law}

Maillard browning creates far more than brown colour. After initial condensation and Amadori/Heyns rearrangement, fragments undergo **Strecker degradation** and ring formation to yield volatile families:
- **Pyrazines**: roasted, nutty, popcorn, crust and coffee notes; {#f1}
- **Furans and furanones**: sweet, caramel, jammy notes; {#f2}
- **Thiazoles and thiophenes** (when sulfur amino acids like cysteine/methionine are present): savoury, meaty depth; {#f3}
- **Strecker aldehydes**: malty, cocoa, baked-potato notes. {#f4}

Even at parts per billion, their **odour activity values** (concentration divided by odour threshold, see [[why-fermented-tofu-tastes-good#ch5|Why Fermented Tofu Tastes Good, ch. 5]]) reach hundreds or thousands. Meanwhile, polymerisation builds non-volatile brown **melanoidins**.

::: diagram dg-aroma keys=dg.aroma
cap: Figure 5 Reducing sugars and amino acids form rearrangement intermediates that branch into volatile pyrazines, furans and sulfur thiazoles—and continue onward into dark, bitter burnt polymers.
aria: Diagram: reducing sugar and amino acid flow to rearrangement intermediates, branching into pyrazines, furans, and thiazoles, then downward to bitter burnt melanoidins
top: Aroma production vs overcooking
pre: Reducing sugar + Amino acid
mid: Rearrangement intermediates
f1: Pyrazines
f1d: Nutty, roasted
f2: Furans
f2d: Caramel
f3: Thiazoles
f3d: Meaty savoury
burnt: Over-pyrolysis & polymerisation: bitter char
:::

In a hot pan, aroma molecules themselves keep reacting or volatilising into bitter char. A minimal two-step serial model captures the trade-off:

P  →(k₁)  A  →(k₂)  C {#eq .eq}

At 160 °C our toy model sets k₁ = {=ch6.k1} min⁻¹ and k₂ = {=ch6.k2} min⁻¹, with a steeper activation energy for burning (Eₐ₂ = {=ch6.ea2} kJ/mol) than for aroma formation (Eₐ₁ = {=ch4.ea} kJ/mol). Because Eₐ₂ > Eₐ₁, **higher heat speeds up burning more than it speeds up aroma**.

::: lab ch6-model
model.title: The aroma window: P → A → C
model.how: Drag temperature and burning activation energy Ea₂. Cyan is precursor P, gold is aroma A, red is burnt char C; the shaded band marks the window where A stays above 80% of its peak.
ctl.t: Reaction temperature
ctl.ea2: Burning Ea₂
cv.aria: Curves of precursor P falling, aroma A peaking then falling, and burnt C rising, with 80%-peak window shaded
cv.x: Time (min)
cv.y: Relative share (%)
cv.p: Precursor P
cv.a: Aroma A
cv.c: Burnt C
read.tpeak: Time to peak
read.peak: Peak aroma height
read.win: 80% window width
read.burnt: Burnt reaches 1/3
say.wide: At {t}, aroma peaks at {pk} in <em>{tp}</em> with a generous {w} window above 80% of peak.
say.narrow: At {t}, aroma peaks at just {pk} in <em>{tp}</em>, and the 80% window shrinks to {w}—easy to overshoot.
:::

Compare the temperatures in the model:
- **140 °C**: peaks at **{=ch6.h140}%** in {=ch6.p140} min, with a **{=ch6.w140} min** window; {#t1}
- **160 °C**: peaks at **{=ch6.h160}%** in {=ch6.p160} min (80% window {=ch6.w160lo}–{=ch6.w160hi} min); {#t2}
- **180 °C**: peaks at **{=ch6.h180}%** in {=ch6.p180} s (window {=ch6.w180} s); {#t3}
- **200 °C**: peaks at just **{=ch6.h200}%** in {=ch6.p200} s, and the window narrows to **{=ch6.w200} s**! {#t4}

That is why coffee roasters and pastry chefs favour controlled, moderate heat over maximum flame: cranking the heat too high destroys early aroma before the rest of the precursors finish converting.

These rate constants and Eₐ₂ are toy choices to illustrate serial competition; real foods juggle hundreds of volatiles with different stabilities. {.take}

## "Searing seals in juices" is a myth; sear first or sear last? {#ch7}

::: strings
toc: Searing, juices, and reverse sear
:::

A browned crust is porous and not waterproof—the sizzle in the pan is juice escaping right through it; searing first or last is really about browning the outside without overcooking the inside. {.law}

In the nineteenth century, Justus von Liebig popularised the idea that searing meat in a roaring hot pan creates a waterproof crust that "seals in the juices." It sounds vivid, yet a kitchen scale disproves it immediately.

When two identical steaks are cooked to the same internal temperature, the one seared hard at high heat loses at least as much moisture as one cooked gently first. The Maillard crust is porous; the sizzling you hear is steam pouring right through it. Juice loss is governed instead by how far interior myosin (~50 °C) and actin (>70 °C) contract and squeeze water out.

So why choose between **searing first** and **reverse searing** (gentle oven first, hot pan last)? Let us run Chapter 3's drying-and-browning solver on a 5 °C damp steak straight from the fridge versus one warmed and surface-dried in a low oven to 50 °C (30% crust water left) before hitting the same 200 °C pan.

::: lab ch7-model
model.title: Straight from fridge vs low oven then sear
model.how: Toggle the starting state and drag pan temperature. Curves show the interior temperature profile at the golden moment, with the faded curve showing the other start for comparison.
ctl.start: Starting state
ctl.pan: Pan temperature
cv.aria: Depth temperature profile at the golden moment comparing fridge start and low-oven reverse sear
cv.x: Depth from surface (mm)
cv.y: Temperature (°C)
read.dry: Time to dry
read.gold: Time to golden
read.grey: 70 °C grey band
say.fridge: Fridge start in a {p} pan: spends {td} drying and <em>{tg}</em> to reach golden; {gr} mm is above 70 °C while the core is still near 5 °C.
say.oven: Low-oven start in a {p} pan: dries in {td} and browns in <em>{tg}</em> (starting warm at 50 °C, {gr} mm is above 70 °C), cooking much more evenly.
:::

At 200 °C, the contrast is stark:
- **Straight from fridge**: dries in {=ch7.fD} s and takes **{=ch7.fG} s** to reach golden; {#l1}
- **Low oven then sear**: dries in {=ch7.oD} s and reaches golden in **{=ch7.oG} s**, saving **{=ch7.save} seconds**! {#l2}

Those {=ch7.save} seconds are the difference between edge-to-edge pink and a thick grey band of overcooked meat. Warming and drying the steak gently first lets the final sear finish before heat has time to conduct deep inward.

Reverse searing shines on thick cuts (2.5 cm or thicker); thin steaks cook through so fast during the final sear that they easily overshoot. {.take}

## Wok hei: what happens in a fraction of a second {#ch8}

::: strings
toc: Wok hei in milliseconds
:::

Wok hei is not burning a dish—it is using thin carbon steel, extreme heat and constant tossing so food surfaces flash-dry and brown in fractions of a second, then cool in mid-air before the inside overcooks. {.law}

Stir-frying in a restaurant wok produces *wok hei* ("breath of the wok"), a smoky aroma hard to replicate in a heavy non-stick skillet. People often equate it with high heat, yet heating a non-stick pan until it smokes without tossing simply chars the bottom while the inside stays raw or stews in its own juices.

Wok hei compresses our previous chapters into a rapid three-zone cycle lasting fractions of a second:

::: diagram dg-wok keys=dg.wok
cap: Figure 6 Tossing splits stir-frying into three zones: flash-drying and browning against >250 °C carbon steel; venting steam and cooling in mid-air; and fine oil mist briefly pyrolysing near the burner flame.
aria: Diagram: carbon steel wok over flame at bottom; ingredients sear at >250 °C, follow gold dashed arc into cool air zone to vent steam, and oil droplets catch flame edge for smoky aroma
top: The three-zone wok hei cycle
z1: Wok wall: >250 °C flash dry & brown
z2: Mid-air: steam vents, surface cools
z3: Oil mist + flame
z4: Back to pan
foot: Thin cuts + hot steel + tossing
:::

Zone 1 is **flash contact**: thin slices (2–3 mm) hit >250–300 °C carbon steel, flashing off surface moisture in tenths of a second and jumping straight into intense Maillard browning.

Zone 2 is **mid-air venting**: before heat penetrates deep or aroma burns into char as in Chapter 6, tossing flings food into cooler air so steam escapes instead of stewing the pan, pausing thermal breakdown.

Zone 3 is **oil-mist micro-pyrolysis**: atomised droplets of oil and savoury juices pass the flame lip, undergoing brief thermal oxidation and pyrolysis into smoky lactones, pyrazines and trace volatiles that settle back onto the food.

At home, lower burner output means overloading the pan immediately drops you back to boiling; cutting thin, cooking in batches and using thin carbon steel gets you closest. In Chapter 3's model, a damp surface on a 250 °C wok levels off at {=ch3.steady250} °C and browns in {=ch3.p250G} s; on a restaurant burner, thin slices carry so little surface water that they cross 100 °C in fractions of a second before tossing cools them.

That is also why stir-fried rice noodles tossed over high heat taste dry and smoky while braised or pan-mixed noodles turn soggy: flavour is set by those fractions of a second spent hot and dry, and how fast steam is swept away.

Because surface temperatures fluctuate over tens of milliseconds, no simple steady-state model captures wok hei quantitatively—this chapter maps the three physical mechanisms it relies on. {.take}

## Acrylamide and the risk of charring {#ch9}

::: strings
toc: Acrylamide and charring risks
:::

High-heat browning also pushes amino acids and sugars down side pathways into neurotoxins and carcinogens—risks concentrate in "starchy foods cooked hot and long" and "open-flame charring." {.law}

In 2002, Swedish food-safety researchers found elevated **acrylamide** (an IARC Group 2A probable human carcinogen) in fried potatoes, crisps, toast and roasted coffee.

It forms via a Maillard branch between **free asparagine** (abundant in potatoes and grains) and **reducing sugars** above ~120 °C in low-moisture conditions. Two practical details stand out:
- **Never refrigerate raw potatoes**: storage near 4 °C triggers "cold sweetening", enzymatically turning starch into glucose and fructose so fried potatoes brown faster and form far more acrylamide. {#l1}
- **Acrylamide peaks around 160–180 °C**: hotter oil/ovens partially degrade acrylamide, yet by 200 °C the food slides rapidly into bitter char. {#l2}

In **meat**, which has little asparagine, the main high-heat hazards are **heterocyclic amines (HCAs)** (from creatine and amino acids seared long above 150 °C) and **polycyclic aromatic hydrocarbons (PAHs)** (when dripping fat burns on charcoal and smokes back onto the meat).

Extending Chapter 6's serial model shows how fast the burnt share C overtakes aroma past the peak.

::: lab ch9-model
model.title: Overcooking and burnt-share curve
model.how: Drag temperature and heating time to watch aroma A (gold) and burnt char C (red); the dashed red line marks C reaching one-third (33%).
ctl.t: Surface temperature
ctl.tm: Heating time
cv.aria: Aroma A rising then falling while burnt share C climbs past the 33% warning line
cv.x: Time (min)
cv.y: Relative share (%)
read.aroma: Remaining aroma
read.burnt: Burnt share C
read.tb: Time to 1/3 burnt
say.safe: {t} for {tm} min: burnt share is {c}, still inside the clean-flavour zone (1/3 crossed at {tb}).
say.warn: {t} for {tm} min: burnt share has climbed to {c}, starting to mask aroma (1/3 at {tb}).
say.burnt: {t} for {tm} min: burnt share is {c} (1/3 passed at {tb})—bitter, charred and high-risk.
:::

In our toy model, the burnt share passes one-third in {=ch9.b160} min at 160 °C, {=ch9.b180} min at 180 °C, and just **{=ch9.b200} s** at 200 °C!

Fortunately, flavour and safety align: EU Regulation 2017/2158 uses a simple "golden, not dark brown" benchmark; soaking cut potatoes washes off surface sugars and asparagine; and turning meat frequently over charcoal avoids flare-ups.

The burnt-share curve comes from our simplified serial toy model to show how fast the overcooking margin shrinks, not to predict milligram doses in a specific food. {.take}

## The frontier of browning science {#ch10}

::: strings
toc: The frontier of browning science
:::

First a quick ledger of kitchen claims, then where browning research stands by date: what is established, what has been demonstrated, and what is only claimed. {.law}

### Kitchen claims ledger {#h1}

- **Holds up**: patting meat dry speeds browning (Ch. 3, skips the surface water bill); a pinch of baking soda browns onions faster (Ch. 5, raises free-amine fraction); reverse searing narrows the grey band (Ch. 7, cuts hot-pan dwell time). {#k1}
- **Conditional**: hotter heat always gives better aroma (Ch. 4, 6—only before the aroma window closes); adding sugar browns meat faster (Ch. 1—sucrose must hydrolyse or reach ~160 °C first, and excess sugar scorches easily). {#k2}
- **False**: searing "seals in juices" (Ch. 7—crusts are porous); Maillard stops completely below 140 °C (Ch. 4—soy sauce browns over months at room temperature). {#k3}

### Dated research ledger {#h2}

- **Established (1912, 1953, 2002, 2017)**: Maillard's 1912 discovery and John E. Hodge's 1953 reaction scheme (Amadori rearrangement, Strecker degradation, melanoidins); the 2002 Swedish discovery of acrylamide in heated starchy foods; EU Regulation 2017/2158 setting benchmark levels and golden-colour mitigation. {#e1}
- **Demonstrated (late 2000s–present)**: commercial **asparaginase** pre-treatment of dough and potato slices to hydrolyse asparagine so foods brown normally with far less acrylamide; laboratory demonstrations of **pulsed electric fields (PEF)** and **cold plasma** pre-treatments to control surface sugars and moisture before frying. {#d1}
- **Claimed (recent)**: smart ovens and air fryers equipped with optical cameras or IR sensors claiming closed-loop browning control that halts cooking at peak golden colour; independent cross-food benchmarks under steam and oil glare remain sparse. {#c1}

## Four knobs to brown anything better {#ch11}

::: strings
toc: Four knobs to brown anything better
:::

Whether you are searing steak, roasting potatoes or caramelising onions, you really have only four knobs: **moisture, temperature, pH, and precursors**. {.law}

{.qs}
- **Knob 1: Moisture—dry the surface and vent the steam.** Pat meat dry to save tens of seconds of boiling water; never crowd the pan, or steam pins the surface at 100 °C (Ch. 2, 3). {#q1}
- **Knob 2: Temperature—cross 140 °C, but mind the narrowing aroma window.** Dry surfaces between 150 °C and 180 °C give tall, forgiving aroma peaks; for thick cuts, cook gently first and finish hot for seconds (Ch. 4, 6, 7). {#q2}
- **Knob 3: pH—alkali accelerates, acid brakes.** A pinch of baking soda or an egg-white wash frees reactive amines; save vinegar, lemon juice and tomato glazes until after browning finishes (Ch. 5). {#q3}
- **Knob 4: Precursors—supply the missing half.** Lean vegetables or plain pans lack sugar or protein: toss vegetables with a touch of honey, cook sauces in whole butter (milk solids) instead of pure oil, or brush on a drop of soy sauce (Ch. 1). {#q4}

Test those four knobs on three everyday questions:
- Why brown meat or caramelise sugar before adding braising stock? Once water enters the pot, temperature locks at 100 °C, where one minute of pan browning would take hours (Ch. 2, 4). {#ex1}
- Why toss potato chunks in a little oil and dry them before salting for an air fryer? Early salt draws water out and lengthens the 100 °C plateau; oil bridges heat transfer and pushes water aside (Ch. 3). {#ex2}
- Why does a patted-dry steak take {=ch3.dryG} s in a 200 °C pan while a low-oven steak takes {=ch7.oG} s? The fridge steak spends {=ch3.dryD} s just boiling water at 100 °C; the oven steak starts warm and mostly dry (Ch. 3, 7). {#ex3}

In one sentence: water pins the surface at 100 °C, drying plus temperature and a touch of alkali light up the Maillard reaction, and the best flavour lives in the narrow golden window before char takes over. {#sum .sum}

::: footer
**Sources.** L.-C. Maillard, *Action des acides aminés sur les sucres* (1912); J. E. Hodge, *Dehydrated Foods, Chemistry of Browning Reactions in Model Systems*, J. Agric. Food Chem. (1953). H. McGee, *On Food and Cooking* (rev. ed., Scribner, 2004): Maillard vs caramelisation, sugar onset temperatures, butter milk solids, Liebig's searing myth, acrylamide and wok hei. J. Kenji López-Alt, *The Food Lab* (W. W. Norton, 2015): surface drying, reverse searing, baking soda with onions. Swedish National Food Administration & Stockholm University 2002 acrylamide announcement; Commission Regulation (EU) 2017/2158; reviews on asparaginase, PEF and cold-plasma pre-treatments. Item-by-item notes and unverified flags are in `BRIEF.md`.

**Models.** Chapters 2, 4, 5, 6 and 9 share the Arrhenius browning rate (reference 60 s to golden at 150 °C, default apparent Eₐ = 109 kJ/mol, matching the soy-sauce essay). Chapters 3 and 7 use a 1-D finite-volume conduction-and-evaporation solver (0.5 mm crust cell + 24.5 mm wet meat, ρ = 1,050 kg/m³, k = 0.46 W/(m·K), c = 3.5 kJ/(kg·K), 75% water, pan h = 500 W/(m²·K), latent heat 2,257 kJ/kg). Chapter 5 uses Henderson–Hasselbalch for lysine (pKₐ = 10.5) and α-amino (pKₐ = 9.6) groups. Chapters 6 and 9 use the serial toy model P →(k₁) A →(k₂) C (k₁ = 0.5 min⁻¹, k₂ = 0.1 min⁻¹ at 160 °C, Eₐ₁ = 109, Eₐ₂ = 160 kJ/mol). Written by Antigravity (Gemini 4 Hydrogen).
:::

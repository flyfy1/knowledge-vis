---
lang: en
---

::: strings
back: "← Knowledge Index"
navLabel: "Membrane transport lesson steps"
pageTitle: "Membrane Transport and Osmosis"
tagline: "A cell membrane is only a few nanometres thick, yet it decides what gets in, what gets out and how fast. Start with molecules jostling at random and end with pumps that spend energy to push uphill."
foot: "Membrane Transport and Osmosis · Built with Claude Code (written by claude-opus-5-5, merged and extended by claude-opus-5-6)"
docTitle: "Membrane Transport and Osmosis: Passive vs Active Transport"
category: "Biology"
stage: "Senior High"
langLabel: "Language"
:::

## How do things get across a cell membrane? {#step6 h2=h6t pre=1}

::: strings
nav6: "The short answer"
:::

::: html step6-1
k6: "The short answer"
:::

In two main ways, plus bulk transport for large loads. **Passive transport** goes down a concentration difference, also called the **concentration gradient**, from the side with more to the side with less, and costs the cell no energy: simple diffusion, facilitated diffusion (with help from a protein) and osmosis (the water version). **Active transport** goes up the difference, from less to more, and has to be paid for, often with **ATP**, the small molecule cells use as fuel. {#x6p1 .explain}

::: html step6-2
x6r0a: "Way across"
x6r0b: "Direction"
x6r0c: "Protein?"
x6r0d: "Costs energy?"
x6r0e: "Example"
x6r1a: "Simple diffusion"
x6r1b: "more → less"
x6r1c: "no"
x6r1d: "no"
x6r1e: "oxygen, carbon dioxide"
x6r2a: "Facilitated diffusion"
x6r2b: "more → less"
x6r2c: "channel or carrier"
x6r2d: "no"
x6r2e: "glucose into a red blood cell"
x6r3a: "Osmosis (water)"
x6r3b: "to the side with more dissolved particles that cannot cross"
x6r3c: "not needed, but water channels speed it up"
x6r3d: "no"
x6r3e: "a red blood cell swelling in dilute salt water"
x6r4a: "Primary active transport"
x6r4b: "less → more"
x6r4c: "pump"
x6r4d: "yes, ATP directly"
x6r4e: "sodium–potassium pump"
x6r5a: "Secondary active transport"
x6r5b: "less → more"
x6r5c: "cotransporter"
x6r5d: "yes, indirectly: another substance’s difference pays"
x6r5e: "glucose taken up in the small intestine"
x6r6a: "Bulk transport"
x6r6b: "either way, wrapped in a piece of membrane"
x6r6c: "many"
x6r6d: "yes"
x6r6e: "a white blood cell swallowing a bacterium"
:::

The last row is for loads too big for any protein. In **endocytosis** the membrane folds around the load and pinches it off inside; in **exocytosis** a small membrane bag inside the cell merges with the membrane and empties itself outside. {#x6p2 .explain}

## Diffusion: every molecule wanders at random, so why does the crowd move one way? {#step0 h2=h0t pre=1}

::: strings
nav0: "Diffusion"
:::

::: html step0-1
k0: "Diffusion"
:::

Molecules in a liquid never stop moving, and each one is as likely to go left as right ([[kinetic-theory#step1|temperature is a measure of this motion]]). In the picture the vertical bar is the **membrane**, and molecules can pass only through its gaps, the pores. Both halves have the same volume, so the number of molecules stands for the **concentration** (how many there are per unit of volume). Every molecule has the same chance of slipping through, so the crowded side sends more across than the sparse side sends back. The difference is the **net flow**. Nothing pushes the crowd, and nobody pays for it: this is **diffusion**. {#s0e .explain}

::: html step0-2
s0lgOut: "Orange: started outside · count outside"
s0lgIn: "Cyan: started inside · count inside"
s0lgEq: "Count when both sides are equal"
s0lgInward: "All inward crossings"
s0lgOutward: "All outward crossings"
outSlider: "Molecules outside (left half)"
inSlider: "Molecules inside (right half)"
poreSlider: "Open pores"
run0: "Run / pause"
reset0: "Start again"
s0hint: "What to try: press Run with 160 outside and 40 inside. In the count chart the two lines close in on the dashed line; in the crossings chart both lines climb, and the gap between them is the net inflow. Once the counts are nearly equal, see whether the crossings stop. Set more inside than outside: which way does the net flow go? Last, close all the pores: is a difference alone enough to make anything flow?"
:::

::: strings
c0a: "Outside | inside (the bar is the membrane, gaps are open pores)"
c0b: "Molecules on each side · across: simulation step"
c0c: "Crossings so far · across: simulation step"
s0start: "Press Run to start."
s0readout: "{k} steps: {a} crossings inward, {b} outward, {net}. Now {no} outside and {ni} inside. {recent}"
netIn: "net {n} in"
netOut: "net {n} out"
netZero: "net 0"
s0recent: "In the last 1,000 steps {ra} went in and {rb} out: the crowded side sent more across."
s0recentOdd: "In the last 1,000 steps {ra} went in and {rb} out. With so few crossings, chance can hide the trend for a while."
s0recentEq: "In the last 1,000 steps {ra} went in and {rb} out. The two sides are nearly equal, both directions go on, and the net flow jitters around 0."
s0empty: "No molecules on either side: nothing to cross. Set the sliders above."
s0closedEq: "{k} steps with every pore closed: no crossings. Still {no} outside and {ni} inside. Open a pore, and molecules would cross both ways while the counts stay about equal."
s0closed: "{k} steps with every pore closed: no crossings. {no} outside and {ni} inside, just as at the start. A difference alone moves nothing; the membrane must also let the molecules through."
:::

Diffusion is quick over short distances and hopeless over long ones, because the time grows with the square of the distance. A glucose molecule in water needs about 0.07 seconds to wander 10 µm, the width of a small cell, but about 12 minutes for 1 mm and most of a day for 1 cm. That is why large animals need [[blood-circulation|blood that flows]]. The square rule comes from [[random-walks#ch2|the random walk]]. {#x0p1 .explain}

## Which molecules can pass through a membrane? {#step7 h2=h7t pre=1}

::: strings
nav7: "What gets through"
:::

::: html step7-1
k7: "What gets through"
:::

The middle of a membrane is oily: two layers of fat-like molecules, the **lipid bilayer**. Small molecules without electric charge that mix well with oil slip through. Molecules that prefer water, and above all anything charged, hardly get in. This is what **selectively permeable** means: the membrane lets some things through and holds others back. The table gives rough speeds through a bare bilayer with no proteins in it. {#x7p1 .explain}

::: html step7-2
x7r0a: "Substance"
x7r0b: "Through the bare bilayer (cm/s)"
x7r0c: "How cells move it"
x7r1a: "Oxygen, carbon dioxide"
x7r1b: "very fast"
x7r1c: "straight through"
x7r2a: "Water"
x7r2b: "about 5 × 10⁻³"
x7r2c: "straight through, and faster through water channels (aquaporins)"
x7r3a: "Urea, glycerol"
x7r3b: "about 3 × 10⁻⁶"
x7r3c: "slowly by itself, faster through channels"
x7r4a: "Glucose"
x7r4b: "10⁻⁷ or less (measurements differ widely)"
x7r4c: "carriers and cotransporters"
x7r5a: "Sodium, potassium ions (Na⁺, K⁺)"
x7r5b: "about 10⁻¹²"
x7r5c: "ion channels and pumps"
x7r6a: "Proteins, whole bacteria"
x7r6b: "not at all"
x7r6c: "endocytosis and exocytosis"
:::

Water gets through a bare bilayer billions of times more easily than a sodium ion. So the proteins in the membrane decide which ions and sugars enter, and by adding or removing them a cell can change its mind. {#x7p2 .explain}

## Facilitated diffusion: does twice the difference bring in twice as much? {#step1 h2=h1t pre=1}

::: strings
nav1: "Facilitated diffusion"
:::

::: html step1-1
k1: "Facilitated diffusion"
:::

Glucose needs help. A **carrier protein** picks up one molecule on one side, changes shape, lets go on the other side and changes back. A **channel protein** is simpler: a tunnel that is open or shut. Both only let things run downhill, so neither costs energy, and both count as **facilitated diffusion**. {#s1e .explain}

A carrier has a limit that a hole does not. Each one can make only so many trips a second, so once all are busy, a higher concentration outside cannot speed things up. At low concentrations, though, carriers bring in many times what the bare bilayer lets through, and that is why cells make them. The limit is called **saturation**, as in [[enzymes#step1|enzymes with every seat taken]]. The number that describes it is **Km**, the concentration at which half of the carriers are busy. The grey line for the bare bilayer is drawn far too high, or it could not be told from zero. The model uses Km = 5 mM (mM means millimoles per litre); for GLUT1, the glucose carrier of red blood cells, measurements of the inward trip give about 2 mM. It keeps the inside at 0, as if incoming glucose were used up at once. {#s1f .explain}

::: html step1-2
s1lgCar: "With carriers: Jmax·Co/(Km + Co)"
s1lgSim: "Lipid bilayer only: 0.02·Co (exaggerated)"
s1lgMax: "Ceiling Jmax: every carrier busy"
s1lgBusy: "Carrier on a trip (rounded to whole carriers)"
coSlider: "Concentration outside, Co (mM)"
carSlider: "Number of carriers (times the default)"
s1hint: "What to try: set Co to 1 mM and read by how much doubling it would raise the carrier flow; then do the same at 40 mM. After that, double the number of carriers and see what happens to the ceiling and to the straight line."
:::

::: strings
c1a: "Flow (relative) · across: concentration outside Co (mM)"
c1b: "Carriers in the membrane (lit = on a trip)"
s1readout: "Co = {c} mM: carriers bring in {jc} ({occ}% of them are busy; the ceiling is {jm}), the bare bilayer {js}. Doubling Co to {c2} mM would multiply the carrier flow by {rc} and the bilayer flow by 2."
s1zero: "Co = 0: no glucose outside, so nothing comes in by either way."
:::

## Why are cells so small? {#step2 h2=h2t pre=1}

::: strings
nav2: "Cell size"
:::

::: html step2-1
k2: "Cell size"
:::

What comes in per second depends on the **area** of the membrane. What has to be filled is the **volume**. Double the radius R of a round cell and its area grows 4 times but its volume 8 times, so each bit of volume gets half as much membrane: area divided by volume is 3/R. {#s2e .explain}

In the model a substance is held at concentration Co outside, and the inside Ci starts at 0. The inside catches up as Ci = Co·(1 − e^(−t/τ)), where τ = R/(3P) sets the pace and **P**, the permeability, says how easily the substance passes (here 1 µm/s, a value chosen for illustration). We compare cells by the **half-time t½**, the time to reach half of Co, which is 0.69 τ. {#s2f .explain}

::: html step2-2
s2lgCurve: "Ci/Co for this radius"
s2lgGhost: "Radii you tried before"
s2lgHalf: "Half-time t½"
rSlider: "Cell radius R (µm)"
play2: "Play 60 seconds"
s2hint: "What to try: note t½ at R = 5, 10 and 20 µm. Then press Play for a small cell and for a large one, and watch how fast the colour deepens."
:::

::: strings
c2a: "The cell (to scale; deeper colour = more inside)"
c2b: "Ci/Co · across: time t (s)"
s2readout: "R = {R} µm: area ÷ volume = 3/R = {av} per µm, τ = {tau} s. The inside is half full after t½ = {th} s and 90% full after {t9} s. {now}"
s2now: "The picture shows t = {t} s: Ci/Co {f}."
:::

A cell that lives by diffusion therefore has to stay small, or grow folds. The cells lining the small intestine carry thousands of tiny fingers, **microvilli**, that add membrane without adding much volume. {#x2p1 .explain}

## What is osmosis, and why do red blood cells burst in water? {#step3 h2=h3t pre=1}

::: strings
nav3: "Osmosis"
:::

::: html step3-1
k3: "Osmosis"
:::

**Osmosis** is the net movement of water across a membrane that lets water pass but holds back the dissolved substance. Such a membrane is called **semipermeable**. Water crosses in both directions all the time. Dissolved particles lower the tendency of water to leave their side (biologists say they lower the **water potential**), so fewer water molecules leave the side with more particles than arrive there. The net flow of water goes towards the side with more dissolved particles. The pressure that would just stop it is called the **osmotic pressure**; the more particles a solution holds per litre, the higher it is. {#s3e .explain}

What counts is the number of particles, not their kind. Their total per litre is the **osmolarity**, in milliosmoles per litre (mOsm/L); the inside of a human cell is at about 300. An outside solution is **hypotonic** if it makes the cell swell, **isotonic** if the volume stays, and **hypertonic** if the cell shrinks. With solutes that cannot cross, that simply means less, equal or more than 300. {#s3f .explain}

::: html step3-2
s3lgCell: "Cell (300 mOsm/L inside at the start)"
s3lgDots: "Dissolved particles (closer together = more concentrated)"
s3lgCore: "The 40% that stays the same (proteins, other solids)"
s3lgV: "Volume, V ÷ V₀"
s3lgGhost: "What you tried before"
s3lgBurst: "Bursts at 1.6 times (illustrative)"
cOutSlider: "Osmolarity outside (mOsm/L)"
hypo: "Hypotonic 200"
iso: "Isotonic 300"
hyper: "Hypertonic 500"
aquaOn: "Water channels: open"
aquaOff: "Water channels: closed"
s3hint: "What to try: press the three presets and compare the arrows and the volume. Then drag the outside slowly from 200 down to 100: where does the cell stop surviving? Finally, close the water channels and repeat a preset. Does the end point change, or only the time it takes?"
:::

::: strings
c3a: "A cell in the outside solution (arrows = net flow of water)"
c3b: "Volume V ÷ V₀ · across: time t (s, illustrative)"
s3readout: "Outside {c} mOsm/L ({ton}), inside 300 at the start: water {dir}. In the end the volume is {v} times the original and the inside is at {c} mOsm/L too. {now}{slow}"
s3burst: "Outside {c} mOsm/L (hypotonic): water keeps coming in. The volume would have to reach {v} times the original to balance, but at t = {tb} s it passes 1.6 times and the cell bursts.{slow}"
s3edge: "Outside {c} mOsm/L (hypotonic): the balance lies at exactly 1.6 times the original volume, the edge of bursting. {now}{slow}"
s3slow: " With the water channels closed, water has only the bilayer to pass through; here that is set to a quarter of the speed."
tonHypo: "hypotonic"
tonIso: "isotonic"
tonHyper: "hypertonic"
dirIn: "flows into the cell"
dirOut: "flows out of the cell"
s3same: "Outside 300 mOsm/L (isotonic), the same as inside: as much water leaves as comes in, and the volume stays as it was.{slow}"
s3now: "At t = {t} s: {vn} times."
:::

The model lets 60% of the cell’s volume follow the water and keeps 40% fixed (proteins and other solids), so the final volume is V ÷ V₀ = 0.4 + 0.6 × 300 ÷ outside. The bursting point and the seconds are illustrative. In 0.5% salt water, roughly 170 mOsm/L, some healthy red blood cells already burst: 3 to 53% of them is one laboratory’s normal range. {#s3g .explain}

Worked example: why is medical saline 0.9% salt? {#x3h1 .sub tag=h3 i18n=text}

::: html step3-3
x3c1: "0.9% means 9 g of salt (NaCl) in 1 litre."
x3c2: "One mole of NaCl weighs 58.44 g: 9 ÷ 58.44 = <b>0.154 mol</b> per litre."
x3c3: "In water each NaCl splits into two particles, Na⁺ and Cl⁻: 0.154 × 2 = 0.308 osmol/L = <b>308 mOsm/L</b>."
x3c4: "Blood plasma is normally at 275 to 295 mOsm per kg of water, so 0.9% saline is close to isotonic. The calculated 308 looks a little high because the ions do not act quite independently; the real effect is somewhat smaller, and red blood cells keep their size."
:::

## Osmosis in plant cells: why does lettuce wilt, and what is plasmolysis? {#step8 h2=h8t pre=1}

::: strings
nav8: "Plant cells"
:::

::: html step8-1
k8: "Plant cells"
:::

A plant cell has a stiff **cell wall** around its membrane, and most of its inside is one large water-filled bag, the **vacuole**. In pure water the cell takes in water and presses against the wall, and the wall presses back. This **turgor pressure** stops more water from entering, so the cell becomes firm instead of bursting. It holds leaves and lettuce crisp. In a salty solution the cell loses water: first the pressure drops to zero and the plant wilts; then the living part shrinks away from the wall, which is called **plasmolysis**. {#x8p1 .explain}

::: html step8-2
s8lgWall: "Cell wall"
s8lgCell: "Living part, inside its membrane"
s8lgAnimal: "The animal cell of the last section (the line ends where it bursts)"
s8lgP: "Turgor pressure"
c8Slider: "Osmolarity outside (mOsm/L)"
p8a: "Pure water, 0"
p8b: "Equal, 300"
p8c: "Salty, 600"
s8hint: "What to try: start in pure water and drag the outside up. Find the point where the pressure reaches zero, then go on and watch the membrane leave the wall."
:::

::: strings
c8a: "A plant cell"
c8b: "Turgor pressure (MPa) · across: outside (mOsm/L)"
c8c: "Volume of the living part · across: outside (mOsm/L)"
s8firm: "Outside {c} mOsm/L: water has entered until the wall pushes back with {p} MPa, about {atm} times atmospheric pressure. The cell is firm; its living part is {v} times the size at which it just touches the wall."
s8soft: "Outside {c} mOsm/L: only a little water has entered, and the wall pushes back with just {p} MPa. The cell is nearly limp; its living part is {v} times the size at which it just touches the wall."
s8limp: "Outside {c} mOsm/L, the same as inside: no turgor pressure. The living part just touches the wall, and the plant is limp."
s8plas: "Outside {c} mOsm/L: water has left and there is no turgor pressure. The living part has shrunk to {v} times and pulled away from the wall: plasmolysis."
:::

In this model the cell holds 300 mOsm/L when limp, and pure water gives it 0.67 MPa; textbooks give 0.6 to 0.8 MPa as typical. In the picture the vacuole is not drawn separately. The gap between membrane and wall fills with the outside solution, since salt passes through the wall. Put a wilted leaf in water before its cells die, and it becomes firm again (**deplasmolysis**). The same loss of water is how salt and sugar preserve food: [[why-fermented-tofu-tastes-good|microbes in strong brine cannot get the water they need]]. {#x8p2 .explain}

## Osmolarity and tonicity: can a 300 mOsm/L solution still burst a cell? {#step9 h2=h9t pre=1}

::: strings
nav9: "Osmolarity or tonicity"
:::

::: html step9-1
k9: "Osmolarity or tonicity"
:::

**Osmolarity** counts every dissolved particle. **Tonicity** describes what a solution does to a cell, and for that only particles that cannot cross the membrane matter in the end. Salt stays out. Urea, a small waste molecule, slips slowly into the cell, and water follows it. {#x9p1 .explain}

::: html step9-2
s9lgSalt: "Particles that cannot cross"
s9lgUrea: "Urea, which can"
s9lgV: "Volume, V ÷ V₀"
s9lgBurst: "Bursts at 1.6 times (illustrative)"
p9a: "300 salt"
p9b: "300 salt + 300 urea"
p9c: "300 urea only"
s9hint: "What to try: before pressing each button, predict what the volume will do. The second and third are the interesting ones."
:::

::: strings
c9a: "A cell in the outside solution"
c9b: "Volume V ÷ V₀ · across: time t (s, illustrative)"
s9a: "300 mOsm/L of salt: equal inside and outside, and nothing can cross but water. The volume stays: isotonic."
s9b: "600 mOsm/L in total, twice as much as inside. The cell first shrinks to {min} times its volume. Then urea seeps in, water follows, and the volume returns to where it began. More particles outside, yet isotonic in the end."
s9c: "300 mOsm/L, the same as inside, but all of it is urea. Urea enters, water follows, nothing outside holds it back, and at t = {tb} s the cell bursts. Equal osmolarity, yet strongly hypotonic."
s9run: "Outside: {what} (mOsm/L). {now}"
s9now: "At t = {t} s: {v} times."
:::

So “isotonic” is a statement about a solution and a membrane together, while osmolarity can be read off the solution alone. {#x9p2 .explain}

## Active transport: what does it cost to push sodium uphill? {#step4 h2=h4t pre=1}

::: strings
nav4: "Active transport"
:::

::: html step4-1
k4: "Active transport"
:::

Outside a typical animal cell the sodium concentration is about 145 mM, inside only 5 to 15. Sodium ions (Na⁺) keep **leaking in** down this difference. To send them back out, against the difference, the membrane has the **sodium–potassium pump**. For each ATP it splits, it pushes 3 Na⁺ out and brings 2 K⁺ (potassium ions) in. That is **active transport**. {#s4e .explain}

The pump works faster when there is more Na⁺ inside, but, like a carrier, it saturates. The inside settles where leak in = pump out. This is a **steady state**: sodium keeps flowing both ways, in equal amounts, and ATP is spent all the time. The pump is one of the body’s big bills, about 15 to 20% of the energy used at rest. In the model, the pump’s Km (10 mM) and the time scale are illustrative and chosen so that the default lands near 12 mM. {#s4f .explain}

::: html step4-2
s4lgLeak: "Leak in (downhill)"
s4lgPump: "Pump out (uses ATP)"
s4lgSS: "Steady state: leak = pump"
s4lgTrace: "Na⁺ inside over time"
atpSlider: "ATP supply → pump activity (%)"
leakSlider: "Na⁺ leak (times the default)"
cutAtp: "Cut off ATP"
restoreAtp: "Restore ATP"
s4hint: "What to try: cut off ATP and watch the inside, then restore it. Next set the ATP supply to 50% and note the steady state; put it back to 100% and double the leak instead. Compare the two."
:::

::: strings
c4a: "Na⁺ flow (mM/min) · across: Na⁺ inside (mM)"
c4b: "Na⁺ inside (mM) · across: time (min, illustrative)"
s4readout: "ATP supply {s}%, leak ×{l}: the inside settles at {ci} mM, so there is {ratio} times as much Na⁺ outside. There, {flux} mM leaks in and is pumped out every minute, for {atp} mM of ATP (3 Na⁺ per ATP). The curve runs from {c0} to {c1} mM in 300 minutes."
s4none: "ATP supply 0%, leak ×{l}: the pump does nothing, so there is no balance until the inside is as salty as the outside (145 mM). The curve runs from {c0} to {c1} mM in 300 minutes."
s4cut: "No ATP, so the pump has stopped and Na⁺ only comes in: from {c0} mM to {c60} mM after 60 minutes and {c1} mM after 300. The outside is at 145 mM, and the difference fades away."
:::

The difference is worth its price, because it works like a charged battery. Nerve cells use it for [[neuroscience-basics#step0|the resting voltage]] and every signal; the next section uses it to pull in sugar. For how the ATP that the pump spends is made, see [[how-cells-make-energy#ch6|Cellular Respiration Explained, chapter 6]]. {#x4p1 .explain}

## Secondary active transport: how does the gut pull in glucose against the difference? {#step10 h2=h10t pre=1}

::: strings
nav10: "Cotransport"
:::

::: html step10-1
k10: "Cotransport"
:::

After a meal the small intestine should take up every last bit of sugar, even when there is already more glucose inside its cells than in the gut. Its protein **SGLT1** couples two journeys: 2 Na⁺ run downhill into the cell and drag 1 glucose uphill with them. The protein itself uses no ATP; the energy comes from the sodium difference. This is **secondary active transport**, or **cotransport**. The kidney uses the same trick to take glucose back out of what becomes urine, mostly with **SGLT2**, which takes 1 Na⁺ per glucose. For how the kidney takes back filtered sugar this way, see [[how-kidneys-clean-blood#ch3|How Do Kidneys Work?, chapter 3]]. {#x10p1 .explain}

Two things pull sodium in: it is scarcer inside, and the inside of the cell is electrically negative, by some tens of millivolts (mV), which attracts a positive ion. Added up, they set a ceiling for how much glucose can be piled up. For how sodium and sugar together bring water back into the body in cholera, see [[how-digestion-works#ch9|How Does Digestion Work?, chapter 9]]. {#x10p2 .explain}

::: html step10-2
s10lgConc: "Paid by the concentration difference of Na⁺"
s10lgVolt: "Paid by the voltage"
s10lg2: "2 Na⁺ per glucose"
s10lg1: "1 Na⁺ per glucose"
naSlider: "Na⁺ inside (mM), 145 outside"
mvSlider: "Inside is negative by (mV)"
s10hint: "What to try: compare the two ceilings at the default. Then let the inside fill up with sodium, to 145 mM, and take the voltage to 0. What is left?"
:::

::: strings
c10a: "Energy for lifting one mole of glucose (kJ)"
c10b: "Highest glucose in ÷ out (log axis) · across: Na⁺ inside (mM)"
row2: "2 Na⁺"
row1: "1 Na⁺"
s10readout: "Na⁺ inside {n} mM, inside {v}: each mole of Na⁺ running in can pay {e} kJ. The ceiling for glucose inside ÷ outside is about {g1} with 1 Na⁺ and about {g2} with 2 Na⁺."
s10mv: "negative by {m} mV"
s10mv0: "at the same voltage as outside"
s10none: "Na⁺ inside 145 mM, the same as outside, and no voltage: sodium has nothing left to pay with. Glucose can only level out, 1 to 1."
:::

Worked example: the ceiling at 12 mM and 70 mV {#x10h1 .sub tag=h3 i18n=text}

::: html step10-3
x10c1: "Concentration: 145 ÷ 12 = 12.1 times."
x10c2: "Voltage: at body temperature every 26.73 mV gives another factor of e (2.718), so 70 mV gives e<sup>70 ÷ 26.73</sup> ≈ 13.7 times."
x10c3: "One Na⁺: 12.1 × 13.7 ≈ <b>166 times</b>."
x10c4: "Two Na⁺: the same factor twice, 166 × 166, or about <b>27,500 times</b> without rounding on the way. Real cells stay far below this ceiling, because glucose leaves through carriers on the other side."
:::

This is also why oral rehydration salts contain both salt and sugar. Glucose helps the gut take up sodium, and water follows by osmosis. {#x10p3 .explain}

## Common questions about osmosis and membrane transport {#step11 h2=h11t pre=1}

::: strings
nav11: "Q&A"
:::

::: html step11-1
k11: "Questions"
:::

Is osmosis active or passive transport? {#x11h1 .sub tag=h3 i18n=text}

Passive. Water moves by itself and the cell spends no ATP on it. A cell can steer it, though: it pumps ions across, and water follows. {#x11p1 .explain}

What is the difference between diffusion and osmosis? {#x11h2 .sub tag=h3 i18n=text}

Diffusion is any substance spreading from where there is more of it to where there is less, with or without a membrane. Osmosis is about water only, and it needs a membrane that holds the dissolved substance back. {#x11p2 .explain}

Does water stop moving when the two sides are balanced? {#x11h3 .sub tag=h3 i18n=text}

No. Molecules go on crossing in both directions, equally often, so nothing changes overall. The balance is dynamic, as in [[dissolution-saturation#step2|a saturated salt solution]]. {#x11p3 .explain}

What is the difference between facilitated diffusion and active transport? {#x11h4 .sub tag=h3 i18n=text}

Both use proteins. Facilitated diffusion only goes downhill and costs nothing; active transport goes uphill and has to be paid for. Ask about the direction, not about the protein. {#x11p4 .explain}

Does water cross by simple or by facilitated diffusion? {#x11h5 .sub tag=h3 i18n=text}

Both. Some slips straight through the bilayer; cells that move a lot of water, such as red blood cells and kidney cells, have aquaporins, through which most of it goes; that part counts as facilitated diffusion. {#x11p5 .explain}

Why does seawater make you thirstier? {#x11h6 .sub tag=h3 i18n=text}

Seawater holds more salt per litre than the kidneys can put into a litre of urine, because urine has to carry urea and other waste as well. To get rid of its salt the body has to pass more water than it drank. Meanwhile the fluid around the cells becomes hypertonic and draws water out of them. For how urine can be more concentrated than blood, see [[how-kidneys-clean-blood#ch5|How Do Kidneys Work?, chapter 5]]. {#x11p6 .explain}

What is reverse osmosis? {#x11h7 .sub tag=h3 i18n=text}

Pushing on the salty side with more than the osmotic pressure, the pressure at which osmosis would just stop, so that water flows out of it and the salt stays behind. It is used in [[how-tap-water-reaches-you|water filters]] and in [[where-wastewater-goes|recycling waste water]]. {#x11p7 .explain}

## Summary {#step5 h2=h5t pre=1}

::: strings
nav5: "Summary"
:::

::: html step5-1
k5: "Summary"
:::

::: html step5-2
s5fin: "<strong>Downhill is free, uphill has to be paid for.</strong> Random motion makes the crowded side send more across, and the difference is the net flow. Carriers and channels let more kinds of molecules run downhill, but carriers saturate. The larger a cell, the less membrane it has for its volume. If a dissolved substance cannot cross, water moves instead, towards the side with more particles: animal cells swell or shrink, plant cells become firm or pull away from their wall. Pumps spend ATP to push substances uphill; a cotransporter lets one substance run downhill and drag another one up."
formula: "Net diffusion ∝ P · area · (C outside − C inside)\nCarrier: J = Jmax · C ÷ (Km + C)\nRound cell: τ = R ÷ (3P), t½ = 0.69 τ\nFinal volume: V ÷ V₀ = 0.4 + 0.6 × 300 ÷ C outside\nPump: 1 ATP → 3 Na⁺ out, 2 K⁺ in"
boundary: "What the models leave out: each shows one mechanism at a time, with illustrative speeds. The insides of the cells are always perfectly mixed. In the sodium lab the pull of the voltage is left out of the leak. The plant cell’s wall is treated as a simple spring, and its solutes stay inside. The glucose ceiling is a limit set by energy, not a prediction of what a cell reaches."
quizTitle: "Check yourself"
quizPrompt: "A poison blocks only the sodium–potassium pump of an intestinal cell. SGLT1 is not touched, and there is still plenty of ATP. What happens to glucose uptake against the difference over the next hours?"
quizA: "Nothing: SGLT1 does not use ATP"
quizB: "It fades away"
quizC: "It speeds up, because more Na⁺ collects inside"
checkQuiz: "Check answer"
linksTitle: "Where to go next"
lk1: "→ Cell structure: the membrane as the cell’s border"
lk2: "→ Neuroscience basics: how ion differences become the resting voltage"
lk3: "→ Enzymes: the same saturation curve"
lk4: "→ How antibiotic resistance works: bacteria that pump the drug out"
lk5: "→ Random walks and Brownian motion: the maths of wandering molecules"
:::

::: strings
quizNone: "Pick an answer first."
correct: "Right. Without the pump Na⁺ leaks in and stays, the sodium difference runs down, and with it the only thing that pays for lifting glucose. The voltage fades as well, since it too lives on the pump’s work. In the end glucose can at most run downhill."
wrong: "Not quite. Ask what pays for the uphill trip, and what keeps that supply filled. You can test it in the two labs above: cut off the pump, then see what a higher Na⁺ inside does to the glucose ceiling."
:::

Sources {#x5h1 .sub tag=h3 i18n=text}

Definitions, diffusion constants and turgor: OpenStax *Biology 2e*, *Anatomy and Physiology 2e* and *College Physics 2e*. Ion concentrations and bilayer permeabilities: Alberts et al., *Molecular Biology of the Cell*, 3rd edition, read off a figure and rounded. Carriers: Holman 2020 on GLUT proteins; Wright 2021 on SGLT proteins. The pump’s share of the energy: Suhail 2010 on Na,K-ATPase. Plasma osmolality: MedlinePlus. Calculated osmolarity of saline: DailyMed, 0.9% sodium chloride injection. Oral rehydration: MSD Manual. Seawater: NOAA. Red blood cells in dilute salt water: University of Michigan laboratory, osmotic fragility test. {#x5p1 .hint}

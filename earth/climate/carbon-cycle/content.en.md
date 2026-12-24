---
lang: en
---

::: strings
back: ← Knowledge Index
category: Earth & Space
stage: Senior High
langLabel: Language
navLabel: Step navigation
foot: Built with Claude Sonnet via Mini Claude Code · 由 Claude Sonnet（Mini Claude Code）构建
pageTitle: The Carbon Cycle · Where the Atmosphere’s Carbon Goes
tagline: A ledger of five carbon reservoirs shows why natural flows balance, why a small extra emission accumulates, and why the atmosphere falls slowly after emissions stop.
docTitle: "Carbon Cycle: Stores, Flows and Where Our CO₂ Goes"
:::

## What is the carbon cycle? {#step0 h2=s0t pre=1}

::: strings
nav0: 0 Stocks and flows
:::

::: html step0-1
s0step: "Step 0 · "
s0k: Stocks and flows
:::

The **carbon cycle** is the movement of carbon among the air, living things, soils, the ocean and rocks. Plants take carbon dioxide (CO₂) out of the air by photosynthesis; breathing, decay and fire put it back. The sea surface also absorbs and releases CO₂. Over millions of years, weathering, burial and volcanoes move carbon between the air and rock. Burning coal, oil and gas adds rock carbon to the air far faster than those slow processes can remove it, and roughly half of what we emit each year stays in the air. {#s0a .explain}

::: html step0-3
flH1: Process
flH2: Carbon moves
flH3: Rough flow, billion tonnes of carbon (GtC) per year
fl1: Photosynthesis
fl1a: Air → plants
fl1b: "120"
fl2: Respiration, decay and fire
fl2a: Plants and soils → air
fl2b: "120"
fl3: Gas exchange at the sea surface
fl3a: Air ⇄ ocean
fl3b: 90 each way
fl4: Burning fossil fuels
fl4a: Rock → air
fl4b: "10"
fl5: Volcanoes; weathering and burial
fl5a: Rock → air; air → rock
fl5b: Well under 1
:::

The first four values are the rounded ones used in the model below. Real estimates differ by a few tens of percent, depending on the year and the method. For the time before industry, for example, the IPCC’s 2013 report gives about 109 for photosynthesis and about 60 each way at the sea surface. {#s0b .hint i18n=text}

In which reservoirs does Earth’s carbon sit, and how much is in each? {#s0h .sub tag=h3 i18n=text}

<b>This step answers: how big is each reservoir, how fast does carbon move through it, and how long does it stay?</b> Units are GtC (billions of tonnes of carbon). Residence time = stock ÷ yearly outflow. Before industry the air held only about 590 GtC (today it is about 900 GtC, since CO₂ has passed 420 ppm), but 210 GtC flows in and out each year, so a carbon atom stays in the air for just a few years; the deep ocean holds 37,000 GtC and keeps it for centuries. Select a reservoir to see arrow thickness (flow) and the readout. {#s0e .explain}

::: html step0-2
s0cv: Five reservoir boxes (air, land, surface ocean, deep ocean, fossil fuel) and the carbon-flow arrows between them
box_A: Air
box_L: Land
box_S: Surface sea
box_D: Deep ocean
box_F: Fossil
:::

::: strings
note_A: about 278 ppm before industry
note_L: land plants, litter and soils
note_S: dissolved inorganic carbon
note_D: mixes slowly
note_F: the arrow shows today’s burning; the natural flow is zero
lblSize: box size = stock (log scale); numbers in GtC
s0ro: {name}: stock {stock} GtC, inflow {inn}, outflow {out} GtC/yr, residence time about {turn} yr ({note}).
:::

## If photosynthesis and respiration differ by only 3%, what happens to the air? {#step1 h2=s1t pre=1}

::: strings
nav1: 1 Small imbalance
:::

::: html step1-1
s1step: "Step 1 · "
s1k: A small imbalance in big flows
:::

<b>This step answers: how much can a small difference in huge flows matter?</b> Land takes up about 120 GtC and releases about 120 GtC each year. If the two differ by just p%, the yearly net is 120×p% GtC, and about 2.12 GtC corresponds to 1 ppm in the air. The orange line shows 50 years of that difference (ignoring feedbacks, valid only over the short term); the red line is the scale of today’s fossil emissions (about 10 GtC per year). {#s1e .explain}

::: html step1-2
s1cv: Atmospheric CO₂ over 50 years: the natural-imbalance line against the emissions line
lblImbPct: Photosynthesis above respiration by p (%)
:::

::: strings
lblHuman: fossil emissions 10 GtC/yr
lblImb: natural imbalance
axYear: years
axPpm: CO₂ (ppm)
dirDown: the air falls
dirUp: the air rises
dirFlat: the air is unchanged
s1ro: Difference {p}%: net flow {net} GtC/yr ≈ {ppm} ppm/yr ({dir}), equal to {share}% of today’s fossil emissions.
:::

## If we add some carbon each year, how much does atmospheric CO₂ rise? {#step2 h2=s2t pre=1}

::: strings
nav2: 2 Emissions
:::

::: html step2-1
s2step: "Step 2 · "
s2k: Emissions accumulate
:::

<b>This step answers: how does the concentration climb under steady emissions?</b> The model includes exchange among air, land and ocean: emissions E (GtC per year) enter the air, part is taken up by land plants (which grow a little faster when there is more CO₂, called CO₂ fertilisation) and the ocean, and the rest stays. The share that stays is the “airborne fraction”. Drag the emissions and the year; the readout gives ppm and the airborne fraction. {#s2e .explain}

::: html step2-2
s2cv: Atmospheric CO₂ (ppm) rising under constant emissions with the pre-industrial level dashed
lblE: Yearly emissions E (GtC)
lblYr: Years t
:::

## Of all the carbon emitted, how much ends up in the air, on land and in the ocean? {#step3 h2=s3t pre=1}

::: strings
nav3: 3 Where it goes
:::

::: html step3-1
s3step: "Step 3 · "
s3k: Where the carbon goes
:::

<b>This step answers: where does the emitted carbon actually go?</b> Carbon is conserved: cumulative emissions = air gain + land gain + ocean gain (surface plus deep). Drag the year to see the three shares change; in the readout the three parts add up to the cumulative emissions. Mixing into the deep ocean takes decades to centuries, so the ocean’s share grows with time. A far slower store is limestone; see [[how-rocks-form#ch4|The Rock Cycle, chapter 4]]. For how sudden rises in carbon in the past relate to mass extinctions, see [[what-killed-the-dinosaurs#ch9|What Killed the Dinosaurs?, chapter 9]]. {#s3e .explain}

::: html step3-2
s3cv: A stacked bar splitting cumulative emissions into air, land and ocean
:::

**Why can the ocean not just take it all?** Most CO₂ that dissolves in seawater is held only by reacting with carbonate, and each bit used leaves less for the next. As a result, every extra 1% of carbon in surface water pushes CO₂ back into the air about 10% harder. This multiplier is called the **buffer factor**, or Revelle factor, and the model here uses 10. So the surface soon comes back into balance with the air, and the rest has to wait for slow mixing into the deep ocean. One trip through the deep sea takes about a thousand years; see [[how-ocean-currents-work#ch5|What Causes Ocean Currents?, chapter 5]]. {#s3b .explain}

What if the ocean or the plants behaved differently? {#skh .sub tag=h3 i18n=text}

Set the buffer factor to 1 and the sea takes up carbon as if it had no chemical limit; at 15 it resists harder than today. The second slider says how much faster plants grow when CO₂ rises: at 0 they do not respond at all. Each bar shows where 1,000 GtC, emitted over 100 years, ends up. {#skb .explain}

::: html step3-3
skAlt: "Two bars that split 1,000 GtC of emissions into air, land and ocean: the page's usual model, and your settings"
skRev: "Buffer factor of sea water"
skFert: "Extra plant growth (β)"
sk0: "Usual model: buffer factor 10, β = 0.15"
sk1: "Your settings"
:::

::: strings
skRo: "With your settings the air keeps {a}%, the land takes {l}% and the ocean {o}%."
:::

The same chemistry, on the scale of a beaker, is in [[buffer-capacity#step0|buffer solutions]]; how much gas or salt water can hold is in [[dissolution-saturation#step2|dissolving and saturation]]. {#skc .explain}

## If emissions stopped suddenly, would CO₂ fall back right away? {#step4 h2=s4t pre=1}

::: strings
nav4: 4 After stopping
:::

::: html step4-1
s4step: "Step 4 · "
s4k: After emissions stop
:::

<b>This step answers: how does the concentration fall once emissions stop?</b> Drag the stop year; before it, 10 GtC is emitted every year. After the stop, land and the surface ocean absorb part quickly while the rest depends on the deep ocean’s slow uptake, so the fall is fast at first and slow later; a considerable share is still in the air a hundred years on (cyan dot marks 100 years after stopping). {#s4e .explain}

::: html step4-2
s4cv: CO₂ over 300 years when emissions stop in the chosen year
lblStopYr: Stop year
:::

The atoms are swapped; the excess remains {#s4h .sub tag=h3 i18n=text}

Suppose 100 GtC is added to the pre-industrial air all at once, and those carbon atoms are marked. The cyan line shows the marked atoms still in the air; the orange line shows how much extra carbon the air still holds. Drag the year and compare them. {#s4b .explain}

::: html step4-3
s4cvb: Two falling curves; the marked carbon atoms leave the air quickly while the air’s extra carbon falls much more slowly
lblPulseYr: Years since it was added
lgTag: marked atoms
lgExtra: extra carbon
:::

::: strings
axPct: percentage left
s4rob: "Year {t} after the addition: {tag}% of the marked atoms are still in the air, and {ex}% of the extra carbon."
:::

The marked atoms leave fast because the air trades so much carbon with plants and the sea surface every year. But each one that leaves is usually replaced by an unmarked one coming back. Only a net outflow lowers the total. {#s4c .explain}

What finally removes the rest? Carbonate on the sea floor dissolves, and rocks on land weather. Both use up CO₂, over thousands to hundreds of thousands of years. This model leaves them out. {#s4w .explain}

::: strings
s2ro0: E = 0: at year {yr} the air is at {ppm} ppm, the pre-industrial level.
s2ro: E = {E} GtC/yr, year {yr}: air at {ppm} ppm; cumulative emissions {cum} GtC; airborne fraction {af}%.
lblAtm: Air
lblLand: Land
lblOcean: Ocean
lblEmitted: cumulative emissions {c} GtC
lblWhere: cyan: stays in the air · green: land · blue: ocean
s3ro0: No emissions means nothing to track.
s3ro: E = {E}, year {yr}: cumulative emissions {cum} GtC = air {a} + land {l} + ocean {o} = {sum} GtC.
lblStop: stop
s4ro: Stop at year {ys}: air at {pk} ppm at that moment; 100 years later {later} ppm, still {rem}% of the original excess; in year 300 of the chart, {end} ppm.
:::

## How do you do the sums of the carbon cycle? {#step6 h2=s6t pre=1}

::: strings
nav6: Worked example
:::

Worked examples {#s6k .step-kicker i18n=text}

Example 1: how long does carbon stay in a store? {#s6h1 .sub tag=h3 i18n=text}

::: html step6-1
ex1: Residence time = stock ÷ yearly outflow
ex2: "Air: 590 ÷ (120 + 90) ≈ 2.8 years"
ex3: "Deep ocean: 37,000 ÷ 60 ≈ 617 years"
:::

These are average times before a carbon atom moves on to another store. They do not say how quickly extra carbon disappears; see step 4. They also depend on the flows used. With the pre-industrial flows in the IPCC’s 2013 report, the air gives 589 ÷ (109 + 60) ≈ 3.5 years and the intermediate and deep ocean 37,100 ÷ 101 ≈ 370 years. “A few years” and “centuries” are the safe statements. {#s6a .explain}

Example 2: from tonnes to ppm {#s6h2 .sub tag=h3 i18n=text}

::: html step6-2
ex4: "Fossil fuels release about 10 GtC a year. Each carbon atom (mass 12) leaves as CO₂ (mass 44), so that is 10 × 44/12 ≈ 37 billion tonnes of CO₂"
ex5: "If all of it stayed in the air: 10 ÷ 2.12 ≈ 4.7 ppm a year"
ex6: "The measured rise in recent years is about 2.5 ppm a year, or 2.5 × 2.12 ≈ 5.3 GtC"
ex7: "So roughly half stays in the air; land and ocean take up the rest"
:::

Clearing forests adds about another 1 GtC a year, which is why the airborne share is usually quoted as a little under half of all human emissions. {#s6b .explain}

Example 3: the ledger after 100 years in this page’s model {#s6h3 .sub tag=h3 i18n=text}

::: html step6-3
ex8: "Emit 10 GtC a year for 100 years: 1000 GtC in total"
ex9: "It ends up as air 466 + land 232 + ocean 302 = 1000 GtC"
ex10: "Air: 278 + 466 ÷ 2.12 ≈ 498 ppm, with 47% of the emissions still airborne"
:::

You can read the same numbers in steps 2 and 3 by setting E = 10 and year 100. {#s6c .explain}

## How different is the air after 150 years under different emission paths? {#step5 h2=s5t pre=1}

::: strings
nav5: 5 Scenarios
:::

::: html step5-1
s5step: "Step 5 · "
s5k: Finale · scenarios
:::

<b>This step answers: how does the emission path decide the future concentration?</b> All four start in year 0 from the pre-industrial level. The paths are: keep emitting 10, halve at year 30, decline linearly to zero over fifty years, stop immediately. The thick line is the one you selected; the readout gives the peak, the level at year 150 and the cumulative emissions. The later emissions are cut, the more is emitted in total and the more stays in the air. {#s5e .explain}

::: html step5-2
s5cv: CO₂ over 150 years under four emission paths with the selected path in bold
scKeep: Keep emitting 10
scHalve: Halve at year 30
scNetZero: Fall to zero over 50 years
scStop: Stop immediately
:::

Hold the air at one level {#hdh .sub tag=h3 i18n=text}

Emissions stay at 10 GtC a year until the air reaches the level you choose. From then on the model emits only what land and sea take up in that year, so the level stays put. Compare a low and a high target: does either allow steady emissions? {#hdb .explain}

::: html step5-3
hdAlt: "Emissions over time: flat at 10, then a drop when the chosen level is reached, then a slow decline"
hdLab: "Level to hold (ppm)"
hdAx: "emissions (GtC per year)"
:::

::: strings
hdRo: "{p} ppm is reached in year {y}. To hold it, emissions drop to {a} GtC a year at once, to {b} after 50 years and to {c} after 200."
:::

::: html step5-4
recapTitle: Recap
recap1: Carbon flows in vast amounts among air, land and ocean, and in the natural state inflow and outflow cancel.
recap2: Human emissions are a small addition to huge flows but accumulate every year; roughly half stays in the air and the rest is gradually taken up by land and ocean.
recap3: The decline after stopping is slow because uptake by the deep ocean takes decades to centuries.
modelTitle: Scope and limits of the model
modelText: This is a five-box toy model: first-order exchange, linear “CO₂ fertilisation” (β = 0.15) and an ocean buffer factor of 10; it is tuned to a pre-industrial balance and an airborne fraction near 45–50%, and shows trends only. It omits climate feedbacks, ocean acidification, land-use change, rock weathering and permafrost, and cannot predict concentrations in a given year.
link0: → Photosynthesis: how plants turn CO₂ into sugar
link1: → Energy Pyramid: carbon and energy moving along the food chain
link2: → Climate Energy Ledger: how the greenhouse effect changes the balance
link3: → Climate Feedback: how warming amplifies or damps itself
:::

## Questions people ask about the carbon cycle {#step7 h2=s7t pre=1}

::: strings
nav7: Q&A
:::

Questions and common mistakes {#s7k .step-kicker i18n=text}

Where is most of Earth’s carbon? {#q1 .sub tag=h3 i18n=text}

In rocks, mainly limestone, which hold tens of millions of GtC. That carbon hardly moves on a human timescale, so the model leaves it out. Among the stores that exchange carbon within centuries, the deep ocean is by far the largest. {#a1 .explain}

What is the difference between the fast and slow carbon cycles? {#q2 .sub tag=h3 i18n=text}

The fast cycle runs through plants, soils, the air and the sea surface, over days to centuries. The slow cycle runs through rocks, by weathering, burial on the sea floor and volcanoes, over hundreds of thousands to millions of years. Burning fossil fuels moves carbon from the slow cycle into the fast one. {#a2 .explain}

If nature releases 20 times more CO₂ than we do, why do our emissions matter? {#q3 .sub tag=h3 i18n=text}

Because nature also takes that amount back. In step 0 the natural flows into and out of the air are both 210 GtC, so they cancel. Ours goes one way. In fact land and sea now absorb more than they release; without that, the air would be gaining about twice as much CO₂. {#a3 .explain}

A carbon atom stays in the air only a few years, so why does the excess last for centuries? {#q4 .sub tag=h3 i18n=text}

Because these are two different times: how soon one atom is swapped, and how soon the total comes down. In step 4, after 100 years, only about 6% of the marked atoms are left in the air, but about a third of the extra carbon is. {#a4 .explain}

Does our breathing add CO₂ to the air? {#q5 .sub tag=h3 i18n=text}

Not on balance. The carbon we breathe out came from food, and the plants behind that food took it from the air not long before. [[photosynthesis#step2|Photosynthesis, step 2]] follows that carbon. The fuel used to grow and transport food is a different matter. {#a5 .explain}

Can planting trees cancel our emissions? {#q6 .sub tag=h3 i18n=text}

Only in part. A growing forest stores carbon, but a mature one takes up and releases nearly equal amounts, and fire or felling returns the stored carbon to the air. The land available is also limited compared with 10 GtC of emissions every year. {#a6 .explain}

What does the extra CO₂ do? {#q7 .sub tag=h3 i18n=text}

In the air it strengthens the greenhouse effect: [[climate-energy#step2|Climate Energy Ledger, step 2]] shows the mechanism, and [[why-the-planet-warms#ch1|Why the Planet Warms]] works through the evidence. In the sea it forms carbonic acid, which has lowered the pH of surface water by about 0.1 since before industry. For whether carbon dioxide was a cause or an effect in the ice ages, see [[what-causes-ice-ages#ch6|What Caused the Ice Ages?, chapter 6]]. {#a7 .explain}

How far must emissions fall to hold CO₂ at a fixed level? {#q8 .sub tag=h3 i18n=text}

Holding the level steady does not mean holding emissions steady: they have to keep falling. In this page’s model, 10 GtC a year brings the air to 450 ppm after about 72 years. To stay there, emissions must drop at once to about 6.2 GtC a year, to about 3.2 after 50 years and about 2.4 after 200. Land and the surface ocean gradually catch up with the higher level, so each year they take up less. The figures show the trend and are not a forecast. {#a8 .explain}

Page complete. {#done .readout .success i18n=text}

::: strings
s5ro: {name}: peak {pk} ppm, {end} ppm at year 150, cumulative emissions {cum} GtC.
:::

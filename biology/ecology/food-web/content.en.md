---
lang: en
---

::: strings
back: "← Knowledge Index"
navLabel: "Food web steps"
pageTitle: "Food Chains and Food Webs"
tagline: "One small pond, 9 kinds of living things and 13 arrows from the eaten to the eater. Learn to read the web, count its chains and find trophic levels. Then see why energy runs out going up, why poison builds up, and why fishing out the pike turns the water green."
foot: "Food Chains and Food Webs · Built with Claude Code (written by claude-opus-5-5, merged and revised by claude-opus-5-6)"
docTitle: "Food Chain vs Food Web: Arrows, Trophic Levels, Energy"
category: "Biology"
stage: "Junior High"
langLabel: "Language"
sp_algae: "Algae"
sp_weed: "Pondweed"
sp_zoo: "Zooplankton"
sp_snail: "Snails"
sp_larva: "Dragonfly nymphs"
sp_fish: "Small fish"
sp_frog: "Frogs"
sp_pike: "Pike"
sp_heron: "Herons"
ss_algae: "Algae"
ss_weed: "Weed"
ss_zoo: "Zoopl."
ss_snail: "Snails"
ss_larva: "Nymphs"
ss_fish: "Fish"
ss_frog: "Frogs"
ss_pike: "Pike"
ss_heron: "Herons"
listSep: ", "
arrow: " → "
none: "nothing"
c2title: "Energy each level receives (kJ / m² / year)"
c2titleLog: "Energy each level receives (kJ / m² / year, ×10 per gridline)"
lvl: "Level {k}"
c3title: "Poison in the body (mg/kg, ×10 per gridline)"
c4title: "Numbers (percent of original)"
c4x: "Time (model units)"
up: "up"
down: "down"
same: "unchanged"
gone: "gone"
waterGreener: "turns clearly greener"
waterClearer: "gets clearer"
waterSame: "hardly changes"
correct: "Right: frogs have two foods, so one is left. There will be fewer frogs, but they do not all starve."
wrong: "Think again: in the pond picture, how many arrows point to the frogs?"
:::

## What is the difference between a food chain and a food web? {#step0 h2=h0t pre=1}

::: strings
nav0: "Chain and web"
:::

::: html step0-1
k0: "Chain and web"
:::

A **food chain** is a single line: it starts with a producer such as a plant and runs from eaten to eater until it reaches something nothing eats. A **food web** is all the chains of one place woven together. In both, **arrows point from the eaten to the eater**: they show where the energy goes (<a class="xlink" href="https://openstax.org/books/biology-2e/pages/46-1-ecology-of-ecosystems" rel="noopener">OpenStax</a>). {#x0p1 .explain}

::: html step0-2
x0t2r0a: "Compare"
x0t2r0b: "Food chain"
x0t2r0c: "Food web"
x0t2r1a: "Shape"
x0t2r1b: "one line"
x0t2r1c: "many chains woven together"
x0t2r2a: "Foods per animal"
x0t2r2b: "one shown"
x0t2r2c: "often several"
x0t2r3a: "Trophic level (place in the chain)"
x0t2r3b: "one each"
x0t2r3c: "one animal can be on several"
x0t2r4a: "If one species goes"
x0t2r4b: "everything above it loses its food"
x0t2r4c: "those with other foods can hold on"
x0t2r5a: "Example"
x0t2r5b: "algae → zooplankton → small fish → herons"
x0t2r5c: "the pond below"
:::

Each rounded box is one kind of living thing. The algae and pondweed at the bottom are **producers**: they make their own food from sunlight ([[photosynthesis#step1|Photosynthesis: the atom bookkeeping of making food]]). The other seven are **consumers**: they get their energy and materials by eating other living things. For example, “Algae → Zooplankton” reads “zooplankton eat algae”. Start at a producer and follow the arrows until nothing eats the last one: that is one food chain. {#s0e .explain}

::: html step0-3
pickPlain: "Pick a species:"
pickSpecies: "Pick a species (or tap its box in the picture):"
s0t: "Which way does an arrow point, and how many food chains hide in this web?"
s0lgProd: "Producer (makes its own food)"
s0lgCons: "Consumer (eats other living things)"
s0lgFood: "Cyan arrows: what the selected one eats"
s0lgEater: "Orange arrows: what eats the selected one"
s0lgChain: "Green: the chain being walked"
walkChains: "Walk every food chain"
stopWalk: "Stop"
:::

What to watch: tap “Algae” first and count its cyan and orange arrows (algae eat nothing, so there is no cyan one). Then tap “Herons”: only cyan arrows, no orange ones, so nothing in this pond eats them. Finally press “Walk every food chain” and see the 10 chains add up to the whole web. {#s0hint .hint i18n=text}

::: strings
s0readout: "{name}: eat {foods}; eaten by {eaters}. They appear in {n} of the web’s {total} food chains."
s0readoutProd: "{name}: a producer, so it eats nothing; eaten by {eaters}. It appears in {n} of the web’s {total} food chains (every one of them starts here)."
s0walk: "Chain {i}/{total}: {chain} ({len} species)."
s0walkIdle: "The web holds {total} food chains in all. Press “Walk every food chain” and each one turns green in turn; arrows already walked stay pale green."
s0walkDone: "Done: the {total} food chains cover all {edges} arrows. The shortest has {minLen} species, the longest {maxLen}."
:::

## How do you work out trophic levels? {#step6 h2=h6t pre=1}

::: strings
nav6: "Trophic levels"
:::

::: html step6-1
k6: "Trophic levels"
:::

Count along one chain from the producer: **producer 1, primary consumer 2, secondary consumer 3**, and so on. The same animal can be on different levels in different chains. {#x6p1 .explain}

::: html step6-2
x6t2r0a: "Level"
x6t2r0b: "Name"
x6t2r0c: "In the pond"
x6t2r0d: "Eats"
x6t2r1b: "producer"
x6t2r1c: "algae, pondweed"
x6t2r1d: "makes its own food"
x6t2r2b: "primary consumer"
x6t2r2c: "zooplankton, snails"
x6t2r2d: "producers"
x6t2r3b: "secondary consumer"
x6t2r3c: "dragonfly nymphs (small fish and frogs: level 3 in some chains, 4 in others)"
x6t2r3d: "primary consumers"
x6t2r4b: "tertiary consumer and above"
x6t2r4c: "pike, herons"
x6t2r4d: "other meat-eaters"
:::

Along one food chain the producer is level 1, whatever eats the producer is level 2, and so on up by one. That position is the **trophic level**. An animal with only one food has an easy answer. Herons, though, eat small fish and also the pike that eat small fish, so in different chains they land on different levels. Below, every chain through the chosen species is drawn as one row, with each level lined up in its own column; the chosen species has an orange box. {#s1e .explain}

::: html step6-3
s1t: "What rung of the chain is an animal on, and can it be on several at once?"
:::

What to watch: pick “Zooplankton” first; the orange box stays in column 2. Then pick “Frogs” and “Herons”: the orange boxes spread over several columns. Compare what each one eats and you can say why. {#s1hint .hint i18n=text}

::: strings
s1colHead: "Level {k}"
s1readout: "{name}: part of {n} food chains, at trophic level {levels}. Food: {foods}."
s1readoutOne: "{name}: part of {n} food chains, on level {levels} in every one."
s1readoutMany: " (What they eat already sits on different levels, so they have more than one trophic level. Textbooks sometimes quote an average, but each position is real in its own chain.)"
:::

## Why does energy decrease along a food chain? {#step1 h2=h1t pre=1}

::: strings
nav1: "Energy"
:::

::: html step1-1
k1: "Energy"
:::

Animals burn most of what they eat to stay alive, and it leaves as heat. Only about a tenth becomes body that the next level can eat. So **each level has roughly a tenth of the energy below it**, and chains are rarely longer than five levels or so. Measurements at Silver Springs, Florida, give about 20,819 kcal per square metre a year for the producers and only 21 for the tertiary consumers (<a class="xlink" href="https://openstax.org/books/biology-2e/pages/46-1-ecology-of-ecosystems" rel="noopener">OpenStax</a>). {#x1p1 .explain}

The figure uses the longest chain: algae → zooplankton → dragonfly nymphs → small fish → pike → herons. Say the algae capture 10,000 kJ per square metre of water each year (a teaching number). Of what one level eats, only part becomes its own body that the next level can eat; that share is the **energy transfer efficiency**, usually quoted as about 10% and in practice mostly between 5% and 20%. Most of the rest leaves as heat through **respiration** (cells “burning” food to stay alive); some is uneaten parts, droppings and dead bodies, which go to the **decomposers** (bacteria and fungi). Bar height is the energy each level receives; the dashed box is the energy of the level beneath it, so the gap between them is what was lost in that transfer ([[energy-pyramid#step1|Energy pyramid: where the lost energy goes]]). Too much nitrogen and phosphorus in water makes algae grow out of control; see [[where-wastewater-goes#ch6|How Sewage Treatment and Septic Tanks Work, chapter 6]]. For what happens to such a chain when sunlight fails, see [[what-killed-the-dinosaurs#ch7|What Killed the Dinosaurs?, chapter 7]]. {#s2e .explain}

::: html step1-2
s2t: "Why is there less energy the higher up you eat?"
s2lgBar: "Bar: energy this level receives (kJ / m² / year)"
s2lgGhost: "Dashed box: energy of the level that feeds it"
s2lgLost: "The gap = energy lost in that transfer"
s2lgLow: "Grey bar: under 5 kJ, too little for this level to live on"
effSlider: "Energy transfer efficiency"
scaleLin: "Plain scale"
scaleLog: "×10 per gridline"
:::

What to watch: on the plain scale, drag the efficiency from 5% to 20% and see the bars from level 4 up hug the floor. Then switch to “×10 per gridline”: every level now sits the same number of gridlines below the last, which is what “multiply by the same efficiency each level” looks like. On this scale, move the efficiency once more and count the coloured bars: 3 at 5%, 4 at 10%, and only 5 from 15% up. That is why food chains stay short. {#s2hint .hint i18n=text}

::: strings
s2readout: "At {eff}% efficiency each level keeps only {eff}% of the one below and loses {lost}%. Level {top} (herons) gets just {eTop} kJ, which is {pct}% of what the algae captured. Put the other way: for every 1 kJ a heron gets, the algae had to capture {need} kJ. If a level needs at least {min} kJ to survive (a teaching number), this chain can support {n} levels."
:::

## Food web examples: counting chains and working out energy {#step7 h2=h7t pre=1}

::: strings
nav7: "Examples"
:::

::: html step7-1
k7: "Examples"
:::

::: html step7-2
x7l1i0: "<strong>How many food chains pass through the snails?</strong> Snails eat pondweed and algae; only frogs eat snails; frogs are eaten by herons directly, or by pike that herons then eat. That is 2 starts × 2 ways up = <strong>4 chains</strong>."
x7l1i1: "<strong>Which level are herons on?</strong> The shortest chains, such as algae → zooplankton → small fish → herons, put them on level 4. The longest runs through nymphs, small fish and pike and puts them on level 6. The answer is <strong>4, 5 and 6</strong>."
x7l1i2: "<strong>How much energy reaches level 4?</strong> Producers capture 10,000 kJ and 10% passes at each step. 10,000 × 0.1 × 0.1 × 0.1 = <strong>10 kJ</strong>."
x7l1i3: "<strong>How do you find the transfer efficiency?</strong> Level 2 receives 800 kJ and level 3 receives 120 kJ, so it is 120 ÷ 800 = <strong>15%</strong>. Divide the higher level by the one below it, not the other way round."
:::

## Why do poisons build up the food chain? Biomagnification {#step3 h2=h3t pre=1}

::: strings
nav3: "Biomagnification"
:::

::: html step3-1
k3: "Biomagnification"
:::

An animal eats many times its own weight to grow. The energy in that food is burned, but **a poison that cannot be broken down or passed out stays in the body**, so each level carries more of it. The pesticide DDT built up this way in birds that eat fish and made their eggshells fragile (<a class="xlink" href="https://openstax.org/books/biology-2e/pages/46-2-energy-flow-through-ecosystems" rel="noopener">OpenStax</a>). Mercury does the same, which is why large hunting fish carry more of it than small fish (<a class="xlink" href="https://www.epa.gov/mercury/how-people-are-exposed-mercury" rel="noopener">US EPA</a>). {#x3p1 .explain}

**Concentration** here means milligrams of poison per kilogram of body (mg/kg). The key is the <a href="#step1">energy transfer efficiency</a>: to grow 1 kg of body an animal must eat about “1 ÷ efficiency” kg of food, so 10 kg at 10%. Most of the energy in that food is burned, but the poison is not. If an animal keeps a share of the poison it swallows (call it the *retention*), then each level up the concentration is multiplied by “retention ÷ efficiency”. Getting stronger going up like this is called **biomagnification**. Bar height uses a ×10-per-gridline scale; otherwise the lower bars would be invisible. {#s3e .explain}

::: html step3-2
s3t: "A trace of a hard-to-break-down poison in the pond — why is it strongest in the herons?"
s3lgBar: "Bar: poison concentration in the body (mg/kg)"
s3lgOver: "Red bar: above the warning line"
s3lgLine: "Red dashes: illustrative warning line, 1 mg/kg"
keepSlider: "Poison retention (share of swallowed poison kept in the body)"
effSlider3: "Energy transfer efficiency"
c1Slider: "Starting concentration in the algae"
:::

What to watch: keep efficiency at 10% and drag retention down from 100%. At 10% all five bars are equal; below that they shrink going up. Then put retention back at 90% and move the efficiency: the lower it is, the more food each level eats per kilogram grown, and the faster the poison piles up. Finally set the efficiency back to 10% and lower the starting concentration from 0.002 to 0.0005: all five bars drop together, each level is still 9 times the one below, the pike fall under the warning line and the herons stay above it. {#s3hint .hint i18n=text}

::: strings
s3readout: "Each level up, the concentration is multiplied by retention ÷ efficiency = {keep}% ÷ {eff}% = {f}×. Algae carry {c1} mg/kg; herons carry {cTop} mg/kg, {ratio} times as much. {over}"
s3over: "Above the illustrative warning line: {list}."
s3overNone: "Nothing is above the illustrative warning line."
s3down: "Retention is below the efficiency, so the poison actually thins out going up: substances like this get broken down or flushed out and do not build up."
:::

## What happens to a food web if one species is removed? {#step2 h2=h2t pre=1}

::: strings
nav2: "Trophic cascade"
:::

::: html step2-1
k2: "Trophic cascade"
:::

What it ate becomes more common, and what that ate becomes rarer: **the effect passes down level by level and flips each time**. This is a trophic cascade. In some North American lakes, removing the large fish-eating fish let the small plankton-eaters multiply and turned clear water green (<a class="xlink" href="https://en.wikipedia.org/wiki/Trophic_cascade" rel="noopener">Wikipedia</a>). Real webs are messier, and the result is not always so neat. {#x2p1 .explain}

Only one main chain of the web is modelled here: algae → zooplankton → small fish → pike. A set of simplified equations tracks their numbers over time (each species grows faster the more it eats and shrinks faster the more it is eaten; the algae cannot grow past a ceiling however well they do). Every curve is shown as “percent of its original number”, so all four start at 100%. From time 20 one species is fished out and kept at zero. The effect of the missing species travels down the chain, flipping direction at each level. A knock-on change passed level by level like this is a **trophic cascade** (for the back-and-forth of one predator and its prey, [[population-ecology#step2|Population ecology: why a predator makes its prey’s numbers swing]]). {#s4e .explain}

::: html step2-2
cutNone: "No fishing"
cutPike: "Fish out the pike"
cutFish: "Fish out the small fish"
cutZoo: "Remove the zooplankton"
s4t: "Fish every pike out of the pond — why does the water turn green?"
replay: "Replay"
:::

What to watch: press “Fish out the pike”. The orange small-fish line shoots up first, the cyan zooplankton line then drops, the green algae line then rises, and the bottom strip turns green: the change flips at every level. Then press “Fish out the small fish” to compare: zooplankton rise, algae fall, and the pike die out with nothing left to eat. {#s4hint .hint i18n=text}

::: strings
s4lgCut: "Dashed line: fishing starts here"
s4lgWater: "Bottom strip: water colour (greener = more algae)"
s4progress: "Time {t}/{T}. "
s4readout: "{scene}: {rows}."
s4row: "{name} {pct}% ({dir})"
s4sceneNone: "No fishing"
s4scenePike: "Pike fished out, in the end"
s4sceneFish: "Small fish fished out, in the end"
s4sceneZoo: "Zooplankton removed, in the end"
s4tailNone: "All four stay where they started: eating and being eaten balance exactly."
s4tail: "Algae end at {algae}% of before, so the water {water}."
:::

Now the whole web at once: all 9 species and all 13 arrows. The rules are the same with two additions: every species, not only the algae, grows more slowly when it gets crowded, and below 1% of its original number a species counts as gone. At time 20 the species you choose is taken out and never comes back. Each box in the web picture shows that species’ number as a percentage of the original. {#x2p2 .explain}

::: html step2-3
c7a: "The pond web after one species is removed, with the number left of each of the others"
c7b: "Numbers of every species over time"
pick7: "Remove which one? (Or tap its box in the web picture.)"
back7: "Put it back"
replay7: "Replay"
lg7up: "up"
lg7down: "down"
lg7same: "hardly changed"
lg7gone: "gone"
lg7cut: "removed"
:::

What to try: start with “Pike”. In the chain above, zooplankton fell and algae climbed to 400%. Here the change goes the other way and is small: zooplankton rise to 109% and algae slip to 94%. More small fish also means more dragonfly nymphs eaten, and nymphs eat zooplankton too, so with fewer nymphs the zooplankton have one enemy less to fear. Next tap “Snails” and watch the effect turn corners: frogs lose half their food and fall to 33%; nymphs, eaten less, rise to 132%; so zooplankton fall and algae rise. Last, tap “Zooplankton”: nymphs and small fish lose their food and vanish. Pike can still eat frogs, but not enough of them, and later they vanish as well. {#x2p3 .hint i18n=text}

::: strings
c7title: "Numbers (percent of original)"
w7readout: "{name} removed, time {t}. {rest}"
w7up: "Up: {list}. "
w7down: "Down: {list}. "
w7same: "Hardly changed: {list}. "
w7gone: "Gone: {list}. "
w7intact: "Nothing removed: all 9 species stay at their original numbers, with eating and being eaten in balance."
:::

## Why is a food web more stable than a food chain? {#step4 h2=h4t pre=1}

::: strings
nav4: "Web is sturdier"
:::

::: html step4-1
k4: "Web is sturdier"
:::

Because most animals have more than one food. **Lose one and there is still another**; in a single chain, one missing link starves everything above it. {#x4p1 .explain}

There is one rule: a consumer starves when **not one of its foods is left**. Numbers are ignored. (The whole-web model in the previous section does count them, so it is stricter: there, with the zooplankton gone, pike still have frogs to eat but die out because that is too little.) The comparison is “one food each”: the same 9 species, but each consumer eats just one thing, so the web falls apart into a few single lines. Tap boxes in the web picture (or use the buttons below) to remove species one at a time, as many as you like; removed ones get a red cross, those that starve as a result turn grey. The bar chart lists what happens when each of the 9 species is removed on its own. {#s5e .explain}

::: html step4-2
webFull: "Full food web"
webOne: "One food each"
s5t: "Lose the same species — why does a web cope better than a single chain?"
c5btitle: "Remove only this one: how many others starve"
s5lgRemoved: "Red cross: removed"
s5lgStarved: "Grey dashed box: no food left, starves"
s5lgBarFull: "Cyan bar: how many starve in the full web"
s5lgBarOne: "Orange bar: how many starve with one food each"
removeLabel: "Tap species to remove (several are fine):"
restore: "Put everything back"
:::

What to watch: in the full web, remove the zooplankton and only the dragonfly nymphs and small fish starve. Switch to “One food each” and the same move starves 5 consumers. The reason: in the full web, frogs, pike and herons still have other food. {#s5hint .hint i18n=text}

::: strings
s5readout: "{web}: removed {removed}; starved as a result: {starved} ({n} species)."
s5readoutNone: "{web}: nothing removed yet."
s5sum: "Removing each of the 9 species once: {full} knock-on starvations in total in the full web, {one} with one food each."
:::

## Common questions about food chains and webs {#step8 h2=h8t pre=1}

::: strings
nav8: "Q&A"
:::

::: html step8-1
k8: "Questions"
:::

Why doesn’t the arrow point at the food? {#x8h1 .sub tag=h3 i18n=text}

Because it shows where the energy goes, not who attacks whom. When a rabbit eats grass, energy moves from the grass to the rabbit, so it is written “grass → rabbit”. {#x8p2 .explain}

Where do decomposers fit in? {#x8h3 .sub tag=h3 i18n=text}

Bacteria and fungi feed on dead bodies and droppings from every level, so they have no fixed place, and school food chains usually leave them out. They return nutrients to soil and water for plants to use again. Webs that start from dead matter are called detrital food webs (<a class="xlink" href="https://openstax.org/books/biology-2e/pages/46-1-ecology-of-ecosystems" rel="noopener">OpenStax</a>). {#x8p4 .explain}

Does every food chain start with a plant? {#x8h5 .sub tag=h3 i18n=text}

It starts with a producer. Most are plants and algae, but some are bacteria: those at deep-sea vents make food from chemicals without any sunlight. See [[photosynthesis#step1|how photosynthesis makes food]]. {#x8p6 .explain}

Which trophic level are humans on? {#x8h7 .sub tag=h3 i18n=text}

It depends on the meal: level 2 for rice and vegetables, level 3 for beef, level 4 or higher for a hunting fish such as tuna. The lower you eat, the more people the same land can feed; see the [[energy-pyramid#step4|energy pyramid]]. {#x8p8 .explain}

If top predators have no enemies, why don’t they keep increasing? {#x8h9 .sub tag=h3 i18n=text}

They run short of food. So little energy reaches the top that it cannot feed many animals. For how food and space cap a population, see [[logistic-growth#step2|S-shaped growth]]. {#x8p10 .explain}

## Summary and quiz {#step5 h2=h5t pre=1}

::: strings
nav5: "Summary"
:::

::: html step5-1
k5: "Summary"
:::

::: html step5-2
s6fin: "<strong>Arrows</strong> point from the eaten to the eater, the way energy flows. A <strong>food chain</strong> is one path from a producer to the top; a <strong>food web</strong> is many chains woven together. Only about 5–20% of the <strong>energy</strong> survives each step up, so chains are rarely long, while a persistent <strong>poison</strong> gets more concentrated. Take one species away and the effect spreads level by level; the more foods an animal has, the less likely it is to starve with the others."
quizPrompt: "Quick check: take every snail out of the pond. Do the frogs all starve?"
quizA: "Yes, snails are their food."
quizB: "No, they can still eat dragonfly nymphs."
quizC: "Yes, because there will be more pondweed."
check: "Check"
boundary: "Where the model stops: the pond and its 9 species are made up; the 10,000 kJ, the 5 kJ a level needs, the poison levels and the warning line are teaching numbers; the two figures that run over time (the four-level chain and the whole web) use parameters chosen so they settle, so read them for the direction and rough size of the changes, and they assume every animal keeps a fixed diet and never switches; the figure on why webs are sturdier only asks “is there any food left” and ignores numbers. Real ponds also have newcomers, decomposers, animals that eat both plants and animals, and seasons."
linksTitle: "Where to next"
lk1: "→ Energy pyramid: where each level’s energy goes"
lk2: "→ Population ecology: why predator and prey numbers rise and fall together"
lk3: "→ Photosynthesis: the producers’ atom bookkeeping"
lk4: "→ Natural selection: why moths of one colour get eaten"
:::

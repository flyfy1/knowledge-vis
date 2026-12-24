---
lang: en
---

::: strings
back: "← Knowledge Index"
navLabel: "Fire triangle steps"
pageTitle: "The Fire Triangle"
tagline: "Fuel, oxygen and heat: a fire needs all three at once. See how a fire keeps itself going, and putting it out becomes one question: which side do you take away?"
foot: "The Fire Triangle · Built with Claude Code (written by claude-opus-5-5, merged and revised by claude-opus-5-6)"
docTitle: "The Fire Triangle: Fuel, Oxygen, Heat, and How to Break It"
category: "Chemistry"
stage: "Junior High"
langLabel: "Language"
lblWhite: "White P (ignites at 40 °C)"
lblRed: "Red P (ignites at 240 °C)"
lblUnder: "White P under water"
nmWhite: "White phosphorus on the plate"
nmRed: "Red phosphorus on the plate"
nmUnder: "White phosphorus under water"
nmCopper: "The copper plate itself"
burnLine: "{name}: burns."
noHeat: "{name}: does not burn — {T} °C is below its ignition point of {ign} °C."
noFuel: "{name}: does not burn. It is in air, but copper is not a fuel, however hot the water makes it."
barMatch: "Heat from the match"
barBurn: "Heat from burning"
barLoss: "Heat lost to the air"
ignLabel: "Ignition point {T} °C"
minLabel: "Extinction line {p}%"
correct: "Right. The lid shuts out oxygen and turning off the heat stops the heating. Leave the lid on until the pan is cold, or the oil can catch fire again. Oil is lighter than water: cold water sinks under the hot oil, flashes into steam and throws burning oil out of the pan, making the fire bigger. If the fire is already bigger, or the lid is out of reach, leave, close the door and call the emergency number."
wrong: "Think again: cold water sinks under hot oil, flashes into steam and throws burning oil about; fanning blows in more oxygen. Which choice removes a side without creating a new danger?"
gasAir: "air"
gasPure: "pure oxygen"
uSec: "s"
uMin: "min"
noteDust: "All the heat comes out in under a second — this is why a confined cloud of dust can explode."
:::

## What is the fire triangle? {#step0 h2=s0t pre=1}

::: strings
nav0: "Three sides"
:::

::: html step0-1
s0k: "The three sides"
:::

Burning is a fast reaction of a fuel with oxygen that gives off heat and light. The **fire triangle** names the three things every fire needs at the same time: **fuel** (something that can burn), **oxygen** (usually from the air) and **heat** (enough to make the fuel start burning). Take away any one side and a fire cannot start, or a burning one goes out. It is also called the combustion triangle. {#s0a .explain}

::: html step0-3
tria: "The fire triangle: its sides are fuel, oxygen and heat; a flame stands inside only when all three are present"
sideFuel: "Fuel"
sideO2: "Oxygen"
sideHeat: "Heat"
:::

::: strings
triAll: "All three sides are present: it burns."
triMiss: "Missing: {m}. No fire."
triSep: ", "
:::

How do we know all three are needed? The phosphorus experiment {#s0h2 .sub tag=h3 i18n=text}

This classic textbook experiment separates the conditions one at a time. A beaker of hot water is covered with a copper plate. A small piece of **white phosphorus** and one of **red phosphorus** sit on the plate, and another piece of white phosphorus lies under the water. Copper conducts heat well, so the plate is at about the temperature of the water. Every fuel has an **ignition point**, the lowest temperature at which it starts to burn; textbooks give about 40 °C for white phosphorus and about 240 °C for red. The white phosphorus on the plate differs from each of the other two pieces in just one condition, so comparing which ones burn shows whether that condition is needed. (White phosphorus is toxic and can ignite by itself in air. This is for teacher demonstration only.) {#s0e .explain}

::: html step0-2
s0lgFlame: "Flame: burning"
s0lgBubble: "Oxygen bubbles"
s0lgCopper: "Copper plate (≈ water temperature)"
waterSlider: "Water temperature (°C)"
o2btn: "Bubble oxygen onto the white phosphorus in the water"
:::

What to watch: at 80 °C with no oxygen bubbling, compare the white and red phosphorus on the plate (they differ only in ignition point). Then compare the white phosphorus on the plate with the piece under water (they differ only in oxygen). Press the oxygen button and the piece under water bursts into flame too. Finally cool the water below 40 °C: now even the white phosphorus on the plate stops burning. {#s0hint .hint i18n=text}

::: strings
c0: "Copper plate on hot water: 2 pieces on top, 1 below"
:::

## Once a fire is lit, why does it keep going? {#step2 h2=s1t pre=1}

::: strings
nav2: "Lighting"
:::

::: html step2-1
s1k: "Lighting"
:::

Keep a **heat budget** for a wooden stick. The match flame heats it. The stick is hotter than its surroundings, so it loses heat to the air, faster the hotter it gets. Once it reaches its ignition point it burns, and that heat warms it too. If more heat comes in each second (match and burning) than goes out (loss to the air), the temperature rises; if less, it falls. The model here uses a room at 20 °C and an ignition point of 300 °C. In air, burning alone can hold the stick at about 388 °C, above its ignition point, so the fire survives when the match is taken away. In the graph, time (s) runs across and temperature (°C) runs up; the pink band is the time the match is held to the stick. {#s1e .explain}

::: html step2-2
s1lgNow: "This attempt"
s1lgOld: "Earlier attempts"
s1lgMatch: "Match held to the stick"
lgIgn: "Ignition point"
holdSlider: "How long the match is held (s)"
tcSlider: "Show the heat budget at time (s)"
light1: "Light it and start the clock"
clearHist: "Clear history"
:::

What to watch: hold for 2 s, press “Light it”, and see the temperature climb part way and fall back. Drag the time slider to the moment the match comes away: only heat loss is left in the budget. Add 0.5 s each time and try again. From 3.3 s (the shortest time the model allows) the curve crosses the ignition point and never drops below it again: once the match is gone, heat from burning alone is just enough to cover the loss. Grey lines keep your earlier attempts. {#s1hint .hint i18n=text}

Worked example: how long must the match be held? {#wxh .sub tag=h3 i18n=text}

::: html step2-3
wx1: "Heated by the match alone, the stick would settle at 20 + 500 = 520 °C, and every 4 seconds the remaining gap shrinks to 37% of what it was: T = 20 + 500 × (1 − e<sup>−t/4</sup>)."
wx2: "Reaching 300 °C needs 1 − e<sup>−t/4</sup> = 280 ÷ 500 = 0.56, so e<sup>−t/4</sup> = 0.44."
wx3: "t = −4 × ln 0.44 ≈ <b>3.3 seconds</b>. Three seconds is not enough; three and a half is."
:::

Ignition points of common materials {#igh .sub tag=h3 i18n=text}

::: html step2-4
ig0a: "Substance"
ig0b: "Ignition point (°C, approx.)"
ig1a: "White phosphorus"
ig1b: "34–40"
ig2a: "Paper"
ig2b: "218–246"
ig3a: "Red phosphorus"
ig3b: "240–260"
ig4a: "Gasoline"
ig4b: "246–280"
ig5a: "Wood"
ig5b: "300"
ig6a: "Propane"
ig6b: "455"
ig7a: "Methane (main part of natural gas)"
ig7b: "537–580"
:::

The figures come from <a class="xlink" href="https://www.engineeringtoolbox.com/fuels-ignition-temperatures-d_171.html" rel="noopener">a published table of autoignition temperatures</a> and chemistry textbooks. Sources differ by tens of degrees, because the result depends on particle size, air flow and how the sample is heated, so do not use them as safety limits. Gasoline does not have an especially low ignition point; it is dangerous because it gives off flammable vapour at room temperature, and a spark can heat a little of that vapour past the ignition point. Why a reaction has a threshold at all is explained in [[activation-energy#step0|activation energy]]. {#igp .explain}

::: strings
c1top: "Heat budget right now (°C per second up or down)"
c1bot: "Stick temperature (°C) over time (s)"
s1progress: "Clock {t}/20 s. "
s1yes: "{prog}Match held for {h} s: the stick reached its ignition point at {ti} s and caught fire; once the match was taken away the temperature settles toward about {Ts} °C, held there by the heat of burning alone."
s1no: "{prog}Match held for {h} s: the stick peaked at only {Tm} °C, short of its {Ti} °C ignition point; once the match was gone, heat loss won and the temperature slid back to room temperature."
ref1s: "1 second"
:::

## Why does a candle go out under a jar? Is the oxygen used up? {#step1 h2=s2t pre=1}

::: strings
nav1: "Candle in a jar"
:::

::: html step1-1
s2k: "Candle in a jar"
:::

No, there is just not enough of it. Air is **about 21% oxygen** by volume. The candle keeps using up the oxygen in the jar, and as the share falls it gives out less heat. When that heat can no longer hold the temperature above the ignition point, the flame dies. The model here puts the **extinction line** at 16% and assumes the candle uses 4 mL of oxygen per second in fresh air, in proportion to the oxygen share. For a real candle the limit depends on the jar and the wick: in <a class="xlink" href="https://www.nsta.org/blog/fire-air-dephlogisticated-and-vernier-go-direct-wireless-oxygen-sensor" rel="noopener">one small test with an oxygen sensor</a>, a candle could not be relit until the oxygen was back to at least 17%. The top panel shows the jar and candle; the bottom one plots the oxygen share against the time since the jar went on (s). {#s2e .explain}

::: html step1-2
s2lgNow: "This run"
s2lgOld: "Other volumes"
s2lgMin: "Extinction line"
s2lgFlame: "Flame"
volSlider: "Jar volume (mL)"
cover2: "Put the jar on"
:::

What to watch: with the 1000 mL jar, press “Put the jar on” and see the flame shrink as the oxygen share falls, dying where the curve meets the 16% line. Then try 250 mL and 2000 mL: double the volume and the flame lasts twice as long. The animation runs at double speed. {#s2hint .hint i18n=text}

**Work it out:** a 1000 mL jar holds 210 mL of oxygen. Falling from 21% to 16% uses only 1000 × 5% = 50 mL and leaves 160 mL, about 76% of the original. The carbon dioxide and water vapour the candle makes also take up space and carry off heat; the model leaves that out. {#s2w .explain}

::: strings
noO2: "{name}: does not burn — the water keeps oxygen away."
c2top: "Candle under a glass jar"
c2bot: "Oxygen share in the jar (%) over time (s)"
s2progress: "{t} s: oxygen {phi}%. "
s2idle: "Jar of {V} mL: press “Put the jar on” to start. The model expects the flame to die after about {tout} s."
s2readout: "{prog}Jar of {V} mL: the flame dies about {tout} s after the jar goes on. At that moment the jar still holds {pmin}% oxygen, {left}% of what it started with — only {used} mL of oxygen was used, nowhere near all of it. The flame died because the oxygen share got too low to release enough heat."
:::

## How do you break the fire triangle? {#step3 h2=s3t pre=1}

::: strings
nav3: "Putting it out"
:::

::: html step3-1
s3k: "Putting it out"
:::

Every way of putting out a fire removes one of the three sides, and it has to remove enough of it. The top panel shows the triangle at each moment. The stick starts out burning steadily in air (about 388 °C), and at 4 s you act:<br>• **remove the fuel** (cut a firebreak, turn off the gas) — nothing left to burn;<br>• **cover it** (a pan lid, sand) — oxygen is shut out;<br>• **pour water** — water soaks up a lot of heat as it warms and boils away, pulling the temperature below the ignition point. Here each gram of water cools the stick by 130 °C over one second (a teaching value).<br>The bottom panel plots the stick’s temperature (°C) over time (s); the grey dashed line is what happens if you do nothing. {#s3e .explain}

::: html step3-2
s3lgOn: "Side still in place"
s3lgOff: "Side removed"
s3lgCurve: "Temperature after acting"
s3lgBase: "Doing nothing"
actFuel: "Remove the fuel"
actLid: "Cover it"
actWater: "Pour water"
waterAmt: "Amount of water (g)"
:::

What to watch: start with the default, 0.5 g of water — the temperature dips and recovers. Raise the amount one notch at a time and find the first one that puts the fire out. Then press “Remove the fuel” and “Cover it” and see which side of the triangle goes dark. What all three have in common: heat from burning can no longer keep up with heat loss, and once the temperature falls below the ignition point the stick cannot relight itself. In a real fire hot embers can survive elsewhere, which is why firefighters keep soaking and turning over the remains. {#s3hint .hint i18n=text}

::: html step3-3
quizPrompt: "Quick check: oil in a pan has just caught fire. The flames are small and the lid is within reach. What is the best thing to do?"
quizA: "Throw a big bowl of cold water on it"
quizB: "Put the lid on, then turn off the heat"
quizC: "Fan it hard"
check: "Check"
:::

Try a method on a fire {#fmh .sub tag=h3 i18n=text}

Choose a fire and a way to fight it, and see what happens. Think first: which side does the method remove, and can it remove enough of it? This is an exercise about the triangle. In a real fire, get out and call for help unless you are trained and the fire is small. {#fmb .explain}

::: html step3-6
fmF: "The fire"
fmM: "The method"
fmF0: "Campfire"
fmF1: "Oil in a pan"
fmF2: "Burning gas leak"
fmF3: "Forest"
fmM0: "Water"
fmM1: "Cover it"
fmM2: "Take away the fuel"
fmM3: "CO₂ extinguisher"
:::

::: strings
fmOk: "Works."
fmNo: "Not enough."
fmBad: "Dangerous."
fm00: "Water takes away heat. Soak the wood, stir it and soak it again, because embers can stay hot inside."
fm01: "Sand or soil shuts out oxygen. But it also keeps the heat in, and embers can glow under it for a long time. Water is better."
fm02: "Pull the logs apart and add none. The pieces cool, and with no more fuel the fire dies down."
fm03: "The gas pushes oxygen away and the flames go out. Then it drifts off, the embers are still hot, and the fire can start again."
fm10: "The water sinks into the hot oil, turns to steam at once and throws burning oil into the air."
fm11: "The lid shuts out oxygen. Turn off the burner and leave the lid on until the pan is cold, because hot oil can catch fire again."
fm12: "The oil itself is the fuel, and carrying the pan can spill it. Turning off the burner stops new heat, but hot oil keeps burning."
fm13: "The jet can throw burning oil out of the pan, and CO₂ hardly cools the oil, so it can catch fire again."
fm20: "Water cools, but the gas keeps coming. If the flame goes out, the gas collects and can explode."
fm21: "You cannot shut the air out of a jet of gas that keeps coming."
fm22: "Shut the valve, if you can reach it safely. Without gas the flame goes out. If you cannot reach it safely, get out and call the emergency number from outside."
fm23: "The flame may go out while the gas still flows. The gas collects and can explode."
fm30: "Large amounts of water, from hoses and aircraft, cool the edge of the fire. That is work for fire crews."
fm31: "A forest is far too big to cover. Crews throw soil only on small flames."
fm32: "Crews clear a strip down to bare soil. When the fire reaches it, there is nothing left to burn."
fm33: "An extinguisher is empty in less than a minute, and in the open the wind blows the gas away."
fmSide: "Side attacked: {s}. "
:::

Which side to remove for each kind of fire {#fth .sub tag=h3 i18n=text}

::: html step3-4
ft0a: "What is burning"
ft0b: "What to do"
ft0c: "Side removed"
ft0d: "What not to do"
ft1a: "Wood, paper, cloth"
ft1b: "Water"
ft1c: "Heat"
ft1d: "Rely on CO₂: embers can reignite once it clears"
ft2a: "Oil in a pan"
ft2b: "Slide on a lid, turn off the burner, leave the lid on until the pan is cold"
ft2c: "Oxygen, then heat"
ft2d: "Throw water; carry the pan"
ft3a: "Gasoline and other flammable liquids"
ft3b: "Extinguisher marked B (dry chemical, foam, CO₂)"
ft3c: "Oxygen; dry chemical also stops the reactions inside the flame"
ft3d: "Water: the fuel floats on it and spreads"
ft4a: "Burning gas leak"
ft4b: "Shut the valve if you can do so safely; if not, get out and call the emergency number from outside"
ft4c: "Fuel"
ft4d: "Put out only the flame: the leaking gas can build up and explode"
ft5a: "Live electrical equipment"
ft5b: "Cut the power if you can do so safely; extinguisher marked for electrical fires (see the letters below)"
ft5c: "Heat source and oxygen"
ft5d: "Water before the power is off: risk of shock"
ft6a: "Forest"
ft6b: "Clear a firebreak, drop large amounts of water"
ft6c: "Fuel, heat"
ft6d: "Try to fight it yourself"
:::

The extinguisher advice follows <a class="xlink" href="https://www.osha.gov/etools/evacuation-plans-procedures/emergency-standards/portable-extinguishers/about" rel="noopener">the US workplace safety agency (OSHA)</a>; sliding a lid over a small pan fire and turning off the burner follows <a class="xlink" href="https://www.usfa.fema.gov/gallery/pictographs/pictograph34.html" rel="noopener">the US Fire Administration</a>. Fire services do not all agree that you should try: <a class="xlink" href="https://www.london-fire.gov.uk/safety/the-home/cooking/pan-fires" rel="noopener">the London Fire Brigade</a> says not to tackle a pan fire yourself, only to turn off the heat if that is safe, then leave, close the door and call. If the fire has spread beyond where it started, smoke is filling the room or your way out could be blocked, do not fight it (<a class="xlink" href="https://www.osha.gov/etools/evacuation-plans-procedures/eap/fight-or-flee" rel="noopener">OSHA</a>). Leave, then call the emergency number. {#ftp .explain}

Fire classes: the same letter means different things {#fch .sub tag=h3 i18n=text}

::: html step3-5
fc0a: "What is burning"
fc0b: "United States"
fc0c: "UK and Europe"
fc0d: "China"
fc1a: "Solids: wood, paper, cloth"
fc2a: "Flammable liquids"
fc3a: "Burning gas"
fc4a: "Live electrical equipment"
fc4c: "no letter; a symbol on the extinguisher"
fc5a: "Metals"
fc6a: "Cooking oil and fat"
:::

The letter that matters most is C: electrical in the United States, gas in Europe and China. Read the label of the country you are in. Burning gas is normally stopped by shutting the valve, not with an extinguisher. Sources: OSHA for the US, <a class="xlink" href="https://northwalesfire.gov.wales/keeping-you-safe/at-your-business/guidance-documents/choosing-the-correct-fire-extinguisher" rel="noopener">North Wales Fire and Rescue</a> for the UK, and <a class="xlink" href="https://www2.scut.edu.cn/_upload/article/files/8e/26/fbb3245d4ee794ae075e73165597/9bb46ea3-8f3e-483a-a498-84387cd0aa30.doc" rel="noopener">the extinguisher design code GB 50140-2005</a> for China; Class F was added to the Chinese classification in 2008. {#fcp .explain}

::: strings
c3top: "The fire triangle right now"
c3bot: "Stick temperature (°C) over time (s)"
s3progress: "{t} s. "
s3fuel: "{prog}Removing the fuel: from 4 s there is nothing to burn, burning stops at once and the stick cools to room temperature. The side removed is fuel."
s3lid: "{prog}Covering it: the share of oxygen under the lid falls quickly, the heat from burning shrinks with it, and at {to} s the temperature drops below the ignition point — the fire is out. The side removed is oxygen."
s3waterOut: "{prog}{w} g of water: the temperature bottoms out at {Tm} °C, below the {Ti} °C ignition point, so burning stops; with no heat from burning the temperature never climbs back — the fire is out. The side removed is heat."
s3waterNo: "{prog}{w} g of water: the temperature only dips to {Tm} °C, still above the {Ti} °C ignition point, so burning never stops and the temperature climbs back once the water has boiled off — the fire is still going. This model needs at least about {wmin} g."
:::

## Why does chopped wood burn so much faster? {#step4 h2=s4t pre=1}

::: strings
nav4: "Chopping"
:::

::: html step4-1
s4k: "Chopping"
:::

Burning happens at the **surface**, where fuel meets oxygen. Cut a 4 cm wooden cube into n slices along each edge and you get n³ small cubes. Each small cube has 1/n² of the original surface, but there are n³ of them, so the total **surface area** grows n times. This model assumes the burn-out time is inversely proportional to both the surface area and the oxygen share, with the whole cube taking 600 s in air (a teaching value). The total heat the wood can release does not change, so the faster it burns, the more heat comes out each second (the **heat output**). Below, the number of slices per edge n runs across and the burn-out time (s) runs up, both on log scales; the same idea is worked out in [[reaction-rates#step3|reaction rates: a lump or a powder]]. {#s4e .explain}

::: html step4-2
s4lgAir: "In air"
s4lgPure: "In pure oxygen"
s4lgHist: "Values of n you tried"
s4lgRef: "1-second line"
cutSlider: "Slices per edge n (n = 1, 2, 4 … 4096)"
gasAirBtn: "Air (21% oxygen)"
gasPureBtn: "Pure oxygen (100%)"
:::

What to watch: start at n = 1 and drag right one notch at a time. Each notch doubles the slices and halves the burn-out time, so the plot is a straight sloping line. Then switch to pure oxygen: the whole line drops, and the same wood burns 4.8 times faster — which is also why a glowing splint bursts back into flame in pure oxygen. {#s4hint .hint i18n=text}

From the fire triangle to a dust explosion {#dxh .sub tag=h3 i18n=text}

Powdered wood, flour, sugar and coal can all explode, but the fire triangle alone is not enough. Two more things are needed: the dust must be **dispersed** in a thick enough cloud, and the cloud must be **confined**. The heat then comes out almost at once, the gas expands violently and the pressure bursts the room. The five together are called the <a class="xlink" href="https://www.osha.gov/publications/shib073105" rel="noopener">explosion pentagon</a>. That is why flour mills not only ban open flames but also clean up settled dust and keep it from being stirred up. {#dxp .explain}

::: strings
c4top: "Cut into {n}×{n}×{n} pieces, each {s} across"
c4bot: "Burn-out time (s) vs slices per edge n"
s4readout: "Slices per edge: {n}. Pieces: {pieces}, each {size} across, with {n} times the surface of the whole cube. In {gas} it burns out in about {time}, with a heat output {pw} times that of the whole cube in air. {note}"
:::

## Common questions about the fire triangle {#step6 h2=s6t}

::: strings
nav6: "Q&A"
:::

Questions {#s6k .step-kicker i18n=text}

Is the third side heat or temperature? {#fq1 .sub tag=h3 i18n=text}

Both names describe the same side. What matters is that the fuel’s temperature reaches the ignition point, and supplying heat is how it gets there. {#fa1 .explain}

What is the fire tetrahedron? {#fq2 .sub tag=h3 i18n=text}

It adds a fourth face to the triangle: the **chain reaction**. Reactive fragments in the flame (free radicals) keep setting off new reactions and so sustain the fire. Dry chemical extinguishers work partly by breaking that chain. The triangle is enough to explain lighting, smothering and cooling. {#fa2 .explain}

Can anything burn without oxygen? {#fq3 .sub tag=h3 i18n=text}

Ordinary fires need oxygen, but another substance can act as the **oxidizer**. Magnesium keeps burning in carbon dioxide, so a CO₂ extinguisher is no use on it; a rocket carries its own oxidizer and so can fire in space. {#fa3 .explain}

How is the explosion triangle different? {#fq4 .sub tag=h3 i18n=text}

It has the same three sides with a stricter condition: the flammable gas or vapour must be mixed with air in the right proportion. Too lean or too rich and it will not explode. For methane the limits are about 5% and 15% by volume. {#fa4 .explain}

Which side does blowing out a candle remove? {#fq5 .sub tag=h3 i18n=text}

Mainly heat and fuel. The gust carries the flame and the hot wax vapour away from the wick, and what remains is not hot enough and gives too little vapour. It is not a lack of oxygen: exhaled breath still holds about 16%, and it drags plenty of fresh air along. {#fa5 .explain}

## Key points {#step5 h2=s5t pre=1}

::: strings
nav5: "Key points"
:::

::: html step5-1
s5k: "Summary"
:::

::: html step5-2
s5fin: "Burning needs <strong>fuel, oxygen and a temperature at or above the ignition point</strong>, all at once. Together they form a loop: burning releases heat → the heat keeps the temperature up → burning continues. So:<br>• to light a fire you only need to push the temperature past the ignition point once; after that the fire feeds itself;<br>• to put it out you only need to remove one side so that heat released falls behind heat lost;<br>• the oxygen share and the contact surface set how fast it burns: the same wood, ground to dust or put in pure oxygen, burns far more fiercely, even explosively."
formula: "Fire = fuel + oxygen + temperature ≥ ignition point\nSelf-sustaining: heat released ≥ heat lost\nPut it out: remove any one condition"
boundary: "Where this holds: the heat budget on this page is a teaching model. The 300 °C ignition point, the 16% extinction line, 4 mL of oxygen per second, 130 °C of cooling per gram of water and the 600 s burn are rounded teaching values, not measurements; real fires also depend on the fuel’s shape, air flow, and the carbon dioxide and steam they produce. Follow fire-safety rules and do not copy dangerous experiments."
linksTitle: "Where to next"
lk1: "Activation energy: why a reaction must first climb an energy hill (the reason behind ignition points) →"
lk2: "Reaction rates: a lump or a powder — contact surface decides the chances →"
lk3: "Conservation of mass: why magnesium gets heavier when it burns →"
:::

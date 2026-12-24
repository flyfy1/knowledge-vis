---
lang: en
title: What Causes Ocean Currents? And How El Niño and La Niña Differ · A Hands-On Essay
desc: What causes ocean currents? Wind, the Earth’s spin, and cold salty water that sinks. Then how El Niño and La Niña differ, with six models you can try.
---

::: strings
nav.back: ← Knowledge map
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.ms: {v} m/s
u.cms: {v} cm/s
u.m: {v} m
u.km: {v} km
u.sv: {v} Sv
u.m3: {v} m³/s
u.pct: {v}%
u.deg: {v}°
u.degN: {v}° N
u.degS: {v}° S
u.x: {v}×
u.yr: {v} years
u.mon: {v} months
u.c: {v} °C
u.mix: {v} m²/s
u.per: {v} (of 76)
none: none
:::

# What Causes Ocean Currents? And How El Niño and La Niña Differ {#hero}

::: strings
kicker: Earth and space · Climate · A hands-on essay
:::

The wind keeps pushing the sea.<br>Why does the water insist on going sideways? {.sub}

**Ocean currents have two causes: the wind, and differences in how heavy seawater is.** The wind drags the surface along, the turning Earth steers the water to one side, and water heaps up in the middle of each ocean and circles the heap. On the western side of each circle the flow is narrow and fast: that is where the Gulf Stream and the Kuroshio run. Separately, cold and salty water is heavier, sinks in a few places, and creeps through the deep sea around the world. **El Niño** is a spell when the surface of the central and eastern tropical Pacific stays unusually warm; **La Niña** is a spell when it stays unusually cold. Both come from wind and water pushing each other, and they return every two to seven years or so, never on schedule. Chapters 1 to 3 show how wind makes currents, chapters 4 and 5 go deep, chapter 6 visits the fishing grounds, chapters 7 and 8 explain El Niño and La Niña, chapters 9 and 10 cover the argument about the Atlantic and the research frontier, and chapter 11 helps you read an El Niño headline. {.lead}

This essay was written by an AI. The numbers in the models are computed by the page as you use it; measured values were checked against the sources at the end while writing. The end of most chapters says what was left out. Ocean flows are so large that they have their own unit: **1 Sv (sverdrup) is one million cubic metres per second**. Tides move the sea too, but back and forth, pulled by the Moon and the Sun. That is [[what-causes-tides|a different essay]]. {.note}

## What causes ocean currents? The wind pushes, and the water goes sideways {#ch1}

::: strings
toc: What causes ocean currents?
:::

The wind can only drag a thin layer at the top of the sea. Because the Earth turns, that layer as a whole is carried to one side: to the right of the wind in the north, to the left in the south, at a right angle. {.law}

Blow across a bowl of soup and the soup goes where you blow. The sea does the same when a breeze has just begun. But a current flows for days and months, and in that time the Earth has turned many times.

### Why sideways? Start at the North Pole {#h.pole .sub3}

Imagine a large, very slippery round table at the North Pole. It turns with the Earth, once a day, anticlockwise seen from above. You sit at the centre and slide a ball towards a cup at the edge. Once it leaves your hand nothing pushes it, so it goes straight. But while it travels, the table carries the cup round to the left. The ball reaches the edge to the **right** of the cup. You are turning with the table and cannot feel it, so what you see is a ball that curves to the right by itself.

::: diagram dg-turn keys=dg.turn
cap: Fig. 1. One ball, two views. Left: seen from space, the ball goes straight and the cup moves away. Right: seen from the turning table, the ball curves to the right. The angle is greatly exaggerated.
aria: On the left a disc with a ball going straight up from the centre while the cup moves to the left. On the right the cup stays at the top and the ball’s path bends to the right.
space: From space
table: From the table
cup: cup
ball: ball
:::

You can work out how sharp the bend is. The ball moves at speed v, so after time t it has gone a distance v·t. In that time the table has turned through an angle Ω·t, where Ω is the angle the Earth turns each second. So the cup has moved aside by v·t times Ω·t, which is Ω·v·t². If you have met constant acceleration, you will recognise this: an acceleration a shifts things by ½·a·t² in time t. Compare the two and a = 2Ωv. This apparent acceleration is the **Coriolis effect**. It only turns the motion, never speeds it up, and it is larger for faster motion.

Away from the pole the idea is the same, only weaker. At the pole the ground spins on the spot like a record. At the equator it does not spin on the spot at all; it only tips over towards the east. In between, the ground does some of each, and the on-the-spot part is Ω·sin(latitude). So in general a = 2Ω·sin(latitude)·v: strongest at the poles, zero at the equator. In the Southern Hemisphere the ground spins clockwise seen from above, so water turns left. [[how-weather-is-forecast#ch1|The essay on weather forecasts]] uses the same formula for wind, and [[atmospheric-circulation#step2|the lesson on atmospheric circulation]] has a version you can play with.

The effect is small. For water moving at 20 centimetres per second at 35° north, it changes the velocity by {=ch1.acc} millionths of a metre per second, each second. A bath empties in minutes, far too quickly for that to matter, so the way it swirls has nothing to do with your hemisphere. But with nothing else acting, a parcel of water would be steered through a full circle in only {=ch1.per} hours. Currents flow for months, and for them the turning takes over.

### One layer drags the next, and each turns further {#h.spiral .sub3}

Now let the wind blow. Three forces act on the top layer: the wind drags it forward, the water below holds it back, and the Coriolis effect pulls it to the right. When they balance, it moves ahead and to the right of the wind. It drags the layer below, which turns a little further right and moves a little slower. Layer by layer, the flow turns like a spiral staircase. This is the **Ekman spiral**, worked out by the Swedish scientist Ekman in 1902.

Add up all the layers and something neat appears. Wherever one layer drags another forward, it is itself dragged back by the same amount, so all the internal drags cancel. The whole column feels only two outside forces: the wind on top, and the Coriolis effect. When the flow is steady these must be exactly opposite. The Coriolis effect always points 90° to the right of the motion, so to hold back the wind, the water **as a whole must move 90° to the right of the wind**.

::: lab ch1-model
model.title: Blow on a deep sea
model.how: Seen from above, with the wind blowing up the picture. Thin arrows are the flow at different depths, darker as you go down; the thick arrow is the flow of the whole column added up. Change the mixing first: the spiral changes. Does the thick arrow? Then drag the latitude into the Southern Hemisphere.
ctl.wind: Wind speed
ctl.lat: Latitude (the formula fails near the equator, so that part is skipped)
ctl.mix: How strongly the water mixes up and down
cv.aria: View from above: the wind blows upwards, the surface water moves diagonally ahead of it, deeper water turns further and moves slower, and the total flow is at a right angle to the wind
cv.wind: wind
cv.top: surface water
cv.net: whole column
read.v: Speed at the surface
read.a: Surface water turns from the wind by
read.z: Flow has reversed at a depth of
read.t: Flow per kilometre of width
say.n: The whole column moves <em>90° to the right</em> of the wind. Mixing makes the spiral thicker or thinner; the total does not change.
say.s: The Southern Hemisphere is a mirror image: the whole column moves <em>90° to the left</em> of the wind.
:::

With a wind of 8 metres per second at 35° north, the surface moves at about {=ch1.v0} centimetres per second. At {=ch1.rev} metres down, the flow already points the opposite way and is very weak. What the wind drives directly is only the top hundred metres or so of the ocean.

This is not only arithmetic. A study published in 1995 kept a current meter off California for several months. The average flow went to the right of the wind, within 3% of the predicted size and 4° of the predicted direction, with a measurement error of about 20%. The real spiral was flatter than the theoretical one.

The model assumes a deep sea, a steady wind and the same mixing at every depth. The conversion from wind speed to drag and the strength of mixing are ordinary values I chose. Real winds come and go, and surface water often does not turn by 45°. What can be relied on is the total and its 90°. {.take}

## Why does the ocean have five great circles? {#ch2}

::: strings
toc: Why are there five great circles?
:::

The trade winds and the westerlies send water inwards from both sides, so a very gentle hill of water builds up in the middle. Water would run downhill, but the Coriolis effect holds it, and it circles the hill instead. {.law}

Two main belts of wind matter here (for where they come from, see [[atmospheric-circulation#step3|step 3 of atmospheric circulation]]). In the Northern Hemisphere the **trade winds** near the tropics blow roughly westwards, and the **westerlies** of the middle latitudes blow eastwards. Apply the rule from chapter 1. To the right of a westward wind is north, so the trades send water north. To the right of an eastward wind is south, so the westerlies send water south. The two meet at about 30° north.

::: diagram dg-hill keys=dg.hill
cap: Fig. 2. A northern ocean seen from the east, with south on the left. Two wind belts push the upper water inwards and the surface rises. On each side the downhill push and the Coriolis effect balance, and the water flows through the page. Sketch: the hill is exaggerated several hundred thousand times.
aria: Cross-section with trade winds on the left and westerlies on the right. The surface is high in the middle, two arrows point inwards, water on the left flows west and water on the right flows east.
s: South
n: North
trade: trades: west
west: westerlies: east
in: water pushed inwards
warm: warm layer
flowW: flows west
flowE: flows east
:::

Once the middle is higher, water tends to spread out. But as soon as it moves, it is pulled to the right. In the end it goes neither up nor down but **round the hill**, always with the high side on its right. Winds circle a region of high pressure for the same reason, called geostrophic balance. So the great circles turn clockwise in the Northern Hemisphere and anticlockwise in the Southern.

How high is the hill? Use the Kuroshio off Japan. It is about 100 kilometres wide and exceeds 2 metres per second at its fastest; say 1 metre per second on average. For the slope to hold back the Coriolis effect, the sea must be about {=ch2.hill} metres higher on one side than on the other. Less than a metre in 100 kilometres is invisible to the eye, but satellite radar can measure it, and that is how oceanographers map currents.

There are five of these circles, called **subtropical gyres**: one each in the North Pacific, South Pacific, North Atlantic, South Atlantic and Indian Ocean.

::: diagram dg-map keys=dg.map
cap: Fig. 3. The five subtropical gyres. 1 North Pacific, 2 South Pacific, 3 North Atlantic, 4 South Atlantic, 5 Indian Ocean. Red brings warm water from the tropics, blue brings cold water from high latitudes, grey runs roughly along a line of latitude. K is the Kuroshio, G the Gulf Stream. The arrows are a sketch; coastlines from Natural Earth.
aria: World coastlines with arrows for five gyres: two clockwise in the north, three anticlockwise in the south, each with a red warm current on its western side and a blue cold one on its eastern side.
:::

The colours in Fig. 3 give a useful rule. On the **western** side of a subtropical ocean the current comes warm from the tropics; on the **eastern** side it comes cold from higher latitudes. At the same subtropical latitude, the sea is often colder on the eastern shore of an ocean than on the western one. That is why Californian water is colder than the water off southern Japan. Further north it is the other way round: the sea off western Europe is warmer than the sea off eastern Canada at the same latitude.

The water in a gyre does not turn neatly. The real sea is full of eddies tens to hundreds of kilometres across, and the arrows are averages over many years. The current around Antarctica meets no continent and can keep going round, so it is not one of the five. For what turbulence is like in general, see [[how-fluids-flow#ch10|Bernoulli's Principle, and Laminar vs Turbulent Flow, chapter 10]]. {.take}

## Why are the Gulf Stream and the Kuroshio so narrow and fast? {#ch3}

::: strings
toc: Why are the Gulf Stream and Kuroshio so fast?
:::

The circles are lopsided. The Coriolis effect grows stronger towards the poles, and that gradual change squeezes the centre of each circle to the west, so the returning water has to rush through a narrow gap along the western shore. {.law}

The Kuroshio starts east of the Philippines. The North Equatorial Current, flowing west, meets the coast there and splits at about 12 to 13° north; the northern branch is the Kuroshio. It passes east of the island of Taiwan, enters the East China Sea, follows the edge of the continental shelf north-east, leaves through the Tokara Strait, runs along the south coast of Japan, and finally turns away from the coast into the open Pacific.

::: diagram dg-wpac keys=dg.wpac
cap: Fig. 4. Currents of the western Pacific. The North Equatorial Current splits: north into the Kuroshio, south into the Mindanao Current. The Oyashio brings cold water from the north. Routes are a sketch; coastlines from Natural Earth, with no borders drawn.
aria: Coastlines of the western Pacific. The North Equatorial Current runs west and forks east of the Philippines; the Kuroshio goes north past Taiwan island, through the East China Sea and along southern Japan, then east; the Oyashio comes down from the north-east.
nec: N. Equatorial Current
kuro: Kuroshio
mind: Mindanao Current
oya: Oyashio
ecs: East China Sea
pac: Pacific Ocean
:::

The Japan Meteorological Agency gives these figures: about 100 kilometres wide, more than 2 metres per second at its fastest, and up to about 50 million cubic metres per second south of Japan, which is 50 Sv. Upstream, in the East China Sea, measurements give about 19 to 24 Sv; more water joins once it is out. By comparison, water in the middle and east of the gyre moves a few centimetres per second or less. Why is it the **west** that is fast?

### Keep the spin account of a column of water {#h.spin .sub3}

- **The wind pays in every day.** Trades to the west and westerlies to the east act like two hands rolling a ball: they keep turning the water in mid-ocean clockwise. {#s1}
- **For a steady state, something must spend it.** Friction with the sea floor cannot: in mid-ocean the water is too slow and the friction too weak. {#s2}
- **Moving south spends it.** A column of water turns along with the ground beneath it. The ground spins anticlockwise faster in the north and slower in the south. Water going south brings its faster anticlockwise spin with it, and that cancels the clockwise spin from the wind. So most of mid-ocean drifts slowly south. {#s3}
- **The water has to come back.** What goes south must return north somewhere, and on the way back the account runs the other way: going north adds more clockwise spin. Now friction must spend both, and it is only strong enough if the current is narrow and fast. {#s4}
- **The rush can only be on the western shore.** A northward jet along the western shore is fastest near the coast and slower further out, so it carries clockwise spin, and that is exactly what friction wears away. The account balances. On an eastern shore the jet would carry anticlockwise spin; friction would wear that away and the debt would only grow. {#s5}

In 1948 Henry Stommel calculated this with a rectangular ocean. This is his model.

::: lab ch3-model
model.title: Squeeze the centre to the west
model.how: The top picture is a view from above, with the western shore on the left. The same flow passes between any two neighbouring lines, so close lines mean fast water. Drag the change in the Coriolis effect to 0 and watch the circle become symmetrical. Bring it back to 100%. Then add friction and watch the jet widen.
ctl.b: Change in the Coriolis effect with latitude (real Earth = 100%)
ctl.r: Friction with the sea floor
play: Release drifting bottles
pause: Pause
step: Forward 100 days
cv.aria: Top: flow lines in a rectangular ocean, with the centre pushed to the west. Bottom: north-south speed across the middle of the ocean, with a narrow spike at the western shore
cv.w: western shore
cv.e: eastern shore
cv.y: northward speed, cm/s
cv.x: distance from the western shore, km
read.w: Fastest at the western shore
read.e: Fastest at the eastern shore
read.sv: Flow round the gyre
read.d: Centre of the gyre from the western shore
say.sym: If the Coriolis effect were the same everywhere, the circle would be <em>symmetrical</em> and neither side would be special. The western jet comes from the change with latitude, not from the shape of the coast.
say.west: Water at the western shore is <em>{r} times</em> as fast as at the eastern shore. The wind is the same from west to east; the lopsidedness appears by itself.
:::

With the settings I chose (an ocean 6,000 kilometres wide and a wind drag of 0.1 newtons per square metre), the real Earth’s change in the Coriolis effect gives about {=ch3.west} metres per second at the western shore and a flow of about {=ch3.sv} Sv. Without the change, both shores have {=ch3.flat} metres per second.

Real values are of the same order. The current through the Florida Straits, which feeds the Gulf Stream, has been measured since 1982. It averages about 32 Sv and has hardly changed. Not all of those 32 Sv are driven by the wind. A 1991 study traced where the water comes from, taking a total of 29 Sv. About 13 Sv, or 45%, is from the South Atlantic: the upper return flow of the deep circulation in chapter 5. The rest is from the North Atlantic and belongs largely to the wind-driven gyre. So “the wind drives the Gulf Stream” and “the Gulf Stream is part of the thermohaline circulation” are each only part of the story. **Both push it.**

These jets are not well behaved. South of Japan the Kuroshio sometimes takes a long detour, the **large meander**. The latest lasted from August 2017 to April 2025, 7 years and 9 months, the longest since 1965.

This ocean has a flat floor, straight sides and a single layer, and its flow and friction are illustrative. It cannot tell you where a jet leaves the coast, and it has no meanders or eddies. In the Southern Hemisphere the jets are on the western side too, for example the East Australian Current. {.take}

## Why does cold, salty water sink? {#ch4}

::: strings
toc: Why does cold, salty water sink?
:::

Colder water is heavier, and so is saltier water. Only where the surface is both cold and salty enough does it become heavy enough to sink into the deep. {.law}

Wind handles the top hundred metres, not a depth of four thousand. Yet deep water moves as well, and it is cold everywhere, even beneath the equator. That water must have sunk somewhere very cold.

Anyone who has floated an egg in salt water knows that salt makes water heavier ([[density|the density lesson]] has the experiment). In the sea, temperature and salt together decide the weight, so this flow is called the **thermohaline circulation**: thermo for heat, haline for salt.

::: diagram dg-density keys=dg.density
cap: Fig. 5. How many kilograms a cubic metre of surface seawater weighs, from the international equation of state (EOS-80). Temperatures and salinities are representative. Even cooled almost to freezing, surface water in the North Pacific is lighter than the water below. The gold marks show the weight of the North Pacific’s deep water.
aria: Four bars: tropical surface water about 1022, North Pacific surface water at minus 1.8 degrees about 1026.4, North Pacific deep water about 1027.7, North Atlantic surface water at 3 degrees about 1027.8. Longer bars are heavier.
a: Tropical surface: 28 °C, salinity 34.5
b: North Pacific surface at −1.8 °C, salinity 32.8
c: North Pacific deep: 2 °C, salinity 34.6
d: Northern Atlantic surface: 3 °C, salinity 34.9
x: kg per cubic metre, drawn from 1,020
:::

The differences are only a few parts in a thousand, but for seawater that is enough. Surface water in the far North Atlantic holds a lot of salt; when winter winds take its heat away, it becomes heavy enough to sink thousands of metres. Surface water in the North Pacific is too fresh, with a salinity of only about 32.8. Cool it to −1.8 °C, when it is about to freeze, and a cubic metre still weighs only {=ch4.np} kilograms, while the deep water below weighs {=ch4.deep}. It cannot sink; winter mixing reaches only about 150 metres. So **deep water forms mainly in the North Atlantic and around Antarctica, not in the North Pacific**.

When seawater freezes there is one more step. Ice holds almost no salt, so the salt stays in the water around it and makes that water heavier still. Some of the deep water at the edge of Antarctica is made this way.

Why is the North Pacific fresher? Researchers have proposed several reasons: less evaporation there, little salty subtropical water carried north, relatively more rain and snow. How much each one counts is not settled.

The figure gives densities at surface pressure; at depth, pressure squeezes water further. Nor does the thermohaline circulation simply run by itself once water has sunk. Water that goes down needs a way back up, which is the subject of the next chapter. For why salt is pushed out when the sea freezes, see [[why-salt-melts-ice#ch3|Why Does Salt Melt Ice?, chapter 3]]. {.take}

## How long does the ocean conveyor take, and does the Gulf Stream warm Europe? {#ch5}

::: strings
toc: How long is one trip, and does it warm Europe?
:::

A parcel of water takes about a thousand years to go round the deep circulation of the world. It carries a great deal of heat, but the Gulf Stream is not the only reason for Europe’s mild winters. {.law}

Water sinks in the North Atlantic, flows south along the deep western side of the ocean, joins cold water around Antarctica, and spreads into the Indian and Pacific Oceans. There it slowly warms, grows lighter, returns to the upper layers and finally comes back to the Atlantic. The route is often drawn as a **conveyor belt**.

::: diagram dg-belt keys=dg.belt
cap: Fig. 6. A section through the Atlantic, with south on the left. Upper water goes north, cools and sinks; deep water goes south, and some of it is drawn back up by the wind in the Southern Ocean. Sketch, with depth greatly exaggerated. This loop is the Atlantic meridional overturning circulation, or AMOC.
aria: Section: a red arrow north in the upper layer, down at the northern end, a blue arrow south at depth, an arrow upwards under the westerlies at the southern end, and cold water from Antarctica moving north along the bottom.
s: South
n: North
wind: westerlies
up: drawn up by wind
warm: upper water: north
sink: cools and sinks
deep: deep water: south
bottom: bottom water from Antarctica
:::

What brings it back up? Partly the Southern Ocean, where constant westerlies push surface water northwards and deep water is drawn up to replace it. Partly the stirring by tides and winds inside the ocean, which carries heat down little by little until the deep water is light enough to rise. So the conveyor needs sinking, wind and stirring, all three.

### Where does “a thousand years” come from? {#h.age .sub3}

You can make your own estimate. At 26.5° north, a line of instruments has measured this Atlantic loop since 2004. Its average is 16.9 Sv. The ocean holds about 1.335 billion cubic kilometres. That flow alone would need {=ch5.flush} years to replace the whole ocean. The US ocean agency NOAA gives about 1,000 years. The two are of the same order, and an estimate this rough can do no better: it leaves out the water that sinks around Antarctica and assumes that every parcel waits its turn. Carbon-14 and other tracers suggest that the oldest deep water in the North Pacific last touched the air 1,200 to 1,500 years ago. For why this old water makes fish, and people who eat fish, look older than they are, see [[how-carbon-dating-works#ch7|How Does Carbon Dating Work?, chapter 7]].

A cycle this slow makes the ocean a very deep store. Surface water that sinks takes its dissolved carbon dioxide with it ([[carbon-cycle|the carbon cycle]]), and its heat too, which is why [[why-the-planet-warms#ch7|the ocean delays warming]].

### Is the Gulf Stream why European winters are mild? {#h.europe .sub3}

At 26.5° north the Atlantic carries about 1.2 petawatts of heat northwards on average, or 1,200 trillion watts. That much is true. But the common conclusion, “without the Gulf Stream, London would be as cold as Canada at the same latitude”, skips two steps.

- **The sea itself is a hot-water bottle.** Seawater stores heat in summer and releases it in winter. Western Europe is downwind of an ocean, and westerly winds carry that heat ashore. It was stored on the spot in summer; no current had to bring it from far away. {#g1}
- **The wind takes a curved path.** After crossing the Rocky Mountains, the westerlies swing in a large wave: they reach eastern North America from the north and western Europe from the south-west. {#g2}

Richard Seager and colleagues worked this out in 2002 with observations and climate models. Winters differ by 15 to 20 °C between the two sides of the Atlantic, and these two effects account for about half each. Heat brought by currents warms **both** sides by a few degrees. The great exception is the coast of northern Norway, which would be locked in sea ice without its warm current.

These shares are their estimate, not a settled result. The oceanographers Peter Rhines and Sirpa Häkkinen disagree: they argue that the heat stored off Europe in summer lasts only until about December, and that the rest of the winter depends mostly on heat brought by the Gulf Stream. A review in 2015 also concludes that changes in the Gulf Stream’s heat transport over decades show up in Europe’s temperature, rain and storms.

So currents matter, but they are not the only cause. How much they count is still argued over; by Seager’s estimate they are not the largest cause. Keep that in mind for chapter 9.

The conveyor belt is a simplified picture. Real deep water does not run through a pipe; it splits into many branches and mixes on the way. “A thousand years” is an average order of size, and individual parcels differ widely. {.take}

## Why does upwelling make great fishing grounds? {#ch6}

::: strings
toc: Why does upwelling make fishing grounds?
:::

When the wind blows along a coast, surface water can be carried away from the shore, and cold, fertile water rises from below to replace it. {.law}

Plants in the sea need light and nutrients. Light reaches only the top, while nutrients sink with dead organisms into the deep. Where deep water is lifted, there are often fish. The wind can do the lifting, using the same 90° as in chapter 1.

The coast of Peru faces roughly west, and the wind blows along it towards the north all year. In the Southern Hemisphere water goes to the left of the wind, and here left is west: out to sea. The surface water leaves, and water from tens of metres to a couple of hundred metres down fills the gap. This is **upwelling**.

::: lab ch6-model
model.title: Which wind lifts deep water?
model.how: Choose a coast, then change the wind. Positive means blowing towards the north, negative towards the south. The same northward wind has opposite results in Peru and in California. Guess before you drag.
place.lbl: Coast
place.peru: Peru, 12° S
place.cal: California, 36° N
place.hai: Eastern Hainan, 19° N
ctl.w: Wind along the coast (positive: towards the north)
cv.aria: Top: the coast from above, with wind along it and surface water moving away or towards it. Bottom: a section in which cold deep water rises or sinks along the slope
cv.plan: from above
cv.sect: section
cv.wind: wind
cv.land: land
cv.sea: sea
cv.move: surface water
read.t: Per 100 m of coast, each second
read.d: Surface water moves
read.r: Water at the shore
dir.off: away from the shore
dir.on: towards the shore
dir.no: nowhere
res.up: rises and cools
res.down: sinks
res.no: no change
say.up: Surface water leaves the shore and <em>cold deep water rises</em>, bringing nutrients.
say.down: Surface water piles up at the shore and can only sink. This is <em>downwelling</em>; the coast gets no new nutrients.
say.no: Without wind along the coast there is no upwelling of this kind.
:::

The east coast of Hainan island is an example in southern China. In summer the south-west monsoon blows roughly along the shore towards the north-east. In the Northern Hemisphere water goes to the right, which here is out to sea, so a patch of cooler water appears by the coast in summer: the **Qiongdong upwelling**.

The unit in the table, cubic metres per second for each 100 metres of coast, is the one used by NOAA’s upwelling index, which uses the same formula. Off California at 36° north, the average since 1946 is about 255 in June and only about 9 in January, so upwelling there belongs to spring and summer.

These places are small on the map, a few per cent of the ocean by common estimates, but provide about a fifth of the marine catch; estimates that count more areas put the share higher. Peruvian anchoveta is the largest single-species fishery in the world, about 4.4 million tonnes a year on average recently, and it depends on that cold water. When the cold water stops, the whole industry feels it: in June 2023, during an El Niño, Peru cancelled the year’s first anchovy season in its main fishing zone, the north-centre.

There is another kind of upwelling on the equator. The trade winds blow west; north of the equator water moves to their right, northwards, and south of it to their left, southwards. As the two part, cold water rises between them. Remember this one, because the next chapter needs it.

The model computes only the flow. It does not say how deep the cold water comes from, and it ignores bends in the coast and the shape of the sea floor, which matter on every real shore. Nor does upwelling guarantee fish; nutrients, oxygen and fishing all count. {.take}

## What does the Pacific look like in a normal year? {#ch7}

::: strings
toc: What is a normal year in the Pacific?
:::

The trade winds pile warm water in the west and expose cold water in the east; a warm west and a cold east keep the trade winds steady. Wind and water hold each other up. {.law}

On the shores of Indonesia the sea is close to 30 °C and thunderstorms are common in the afternoon. Travel more than ten thousand kilometres east along the equator, to the waters off Ecuador, and the sea is about 8 °C cooler and the sky much drier. The Sun is the same. Where does the difference come from?

From the trade winds. They blow west all year and push the sun-warmed water ahead of them, so the sea surface is about half a metre higher in the west than in the east. Half a metre is little, but the change below is large. Warm water is light and floats on cold water like a layer of oil; the boundary between them is the **thermocline**. In the west the warm layer is thick and the thermocline lies deep. In the east it is thin, cold water is close to the surface, and the equatorial upwelling easily brings it up.

::: diagram dg-normal keys=dg.normal
cap: Fig. 7. The Pacific cut along the equator in a normal year. Red is warm water, blue is cold, and the line between them is the thermocline. The wind blows west; cloud and rain are in the west. Sketch: depths and the slope of the surface are greatly exaggerated.
aria: Section: trade winds from east to west, warm water deep in the west and thin in the east, cold water rising in the east, rain clouds over the west.
w: West: Indonesia
e: East: S. America
wind: trade winds
rain: cloud and rain
warm: warm water
cold: cold water
therm: thermocline
up: rises
:::

If the surface differs by half a metre, how much must the boundary below differ to balance it? Warm water is about {=ch7.drho}% lighter than cold water. To offset half a metre of height with so small a difference, the thermocline must be about {=ch7.tilt} metres deeper at one end than at the other. The estimate gives a useful trick: **a surface that is slightly higher means a warm layer that is much thicker**. A satellite measuring the height of the sea can “see” below it.

Now look up. The sea in the west is warm, so the air above it is heated and rises, making cloud, rain and low pressure. The sea in the east is cold, the air sinks, and pressure is high. Wind near the surface blows from high to low pressure, that is, from east to west: the same way as the trades.

Put the two together: **the trade winds make the west warm and the east cold, and a warm west and cold east make the trade winds stronger.** Two things that hold each other up form a positive feedback ([[climate-feedback#step2|how feedback amplifies a change]]). A positive feedback takes no sides: it props up the present pattern, and it also amplifies a change. If one part slackens, the whole thing can speed up in the other direction.

This section squashes the Pacific into a line, without north and south and without seasons. Every spring the trade winds weaken a little and the east warms a little. That is the normal seasonal cycle, not El Niño. {.take}

## What is El Niño, and how is it different from La Niña? {#ch8}

::: strings
toc: El Niño vs La Niña: what is the difference?
:::

El Niño: the trade winds weaken, warm water slips back east, and the central and eastern tropical Pacific stays unusually warm. La Niña: the trades strengthen and the east is colder than usual. They are the two ends of one system. {.law}

“El Niño” is Spanish for the little boy, and also for the Christ Child. As early as the 1600s, fishermen in South America noticed that in some years the sea was unusually warm, most of all around Christmas. “La Niña”, the little girl, is the opposite.

### El Niño vs La Niña, point by point {#h.diff .sub3}

- **Trade winds:** weaker in El Niño, stronger than usual in La Niña. {#d1}
- **Surface of the central and eastern tropical Pacific:** stays warmer than usual in El Niño, colder than usual in La Niña. {#d2}
- **Thermocline:** flatter in El Niño, with the cold water in the east pushed down; steeper in La Niña, with the cold water nearer the surface. {#d3}
- **Cloud and rain:** follow the warm water east in El Niño, leaving the west drier; more concentrated in the west in La Niña. {#d4}
- **Fish off South America:** fewer nutrients and fewer fish in El Niño; stronger upwelling in La Niña. {#d5}

::: diagram dg-nino keys=dg.nino
cap: Fig. 8. El Niño (top) and La Niña (bottom). Compare with Fig. 7: the place of the warm water, the slope of the thermocline, the strength of the wind and the position of the rain have all changed. Sketch.
aria: Top: a short wind arrow, warm water spread to the east, a flat thermocline and cloud in the middle. Bottom: a long wind arrow, warm water crowded in the west, cold water exposed in the east and cloud in the far west.
el: El Niño
la: La Niña
weak: weak trades
strong: strong trades
w: West
e: East
:::

### Once it starts, why does it keep growing? {#h.fb .sub3}

Suppose the trade winds happen to weaken for a few weeks. The warm water piled up in the west loses its support and flows back east. It also sends [[what-causes-tides#ch5|a wave eastwards along the equator]] below the surface, which pushes the thermocline down in the east. Upwelling there continues, but the water it brings up is no longer cold. So the east warms, the contrast between east and west shrinks, the trades weaken **further**, and more warm water moves east. The meteorologist Jacob Bjerknes explained this loop in the 1960s, and it is called the **Bjerknes feedback**. Start instead with trades that are too strong, and the same loop produces La Niña.

### Then why does it stop? {#h.stop .sub3}

With positive feedback alone, the Pacific would stick at one end for ever. What turns it round is the ocean’s slow accounting. During El Niño, warm water near the equator gradually drains away to the north and south. After some months the store of warm water is used up, the whole thermocline becomes shallower, upwelling reaches cold water again, and the east cools, often swinging all the way to La Niña. During La Niña the warm water builds up again, ready for the next time. This is called **recharge and discharge**. It is like a cistern: slow to fill, quick to empty.

::: lab ch8-model
model.title: Recharge and discharge in the Pacific
model.how: This is a two-variable model published in 1997, not a forecast, and time is in “model years”. Start just above the critical point (105%) with no random wind and see how regularly it swings. Lower the feedback to 85% and watch it stop by itself. Then add random wind: the swings return, and they are irregular. Note how far the warm water leads the temperature: about {=ch8.leadM} months in this model, about {=ch8.leadO} in the real ocean. The model’s lead is too short.
ctl.m: How strongly wind and sea push each other (critical = 100%)
ctl.n: Random wind (0 = none)
seed: Another set of random winds
cv.aria: Two curves over thirty model years: how far the eastern Pacific surface and the equator’s store of warm water depart from normal. The store rises and falls first
cv.t: eastern surface anomaly, °C
cv.h: warm water anomaly, m of depth
cv.x: model years
read.p: Average gap between warm peaks
read.l: Warm water leads temperature by
read.m: Largest warm departure
read.s: Without random wind
st.grow: keeps swinging
st.edge: on the edge, slowly weakening
st.die: soon stops
say.die: With feedback this weak and no wind to nudge it, the swing <em>stops by itself</em>.
say.edge: Exactly on the edge: a little more and it swings for ever, a little less and it stops.
say.reg: As regular as a clock. Real El Niños have <em>never been this punctual</em>, so something is missing. Try adding a little random wind.
say.noise: With random wind, the gaps and strengths become irregular, <em>more like the real record</em>. The larger the disturbance, the less clearly the warm water leads.
:::

At the critical point with no disturbance, the period is about {=ch8.per} years. It follows from the published settings for sea and wind; I did not tune it. Real events come two to seven years apart.

Set the feedback to 85% and add random wind, and you see something else: a swing that would stop by itself can be kept going by irregular pushes, and it keeps roughly its own rhythm. It is a relative of [[resonance#step3|pushing a swing]].

One prediction can be tested against the real ocean: the total warm water near the equator should rise first, and the surface temperature should follow months later. In the model the lead is {=ch8.leadM} months. In NOAA’s measurements from 1980 to 2025, the two match best when warm water leads by {=ch8.leadO} months. The order is right, but the model is about two months short: something this simple can get the direction right, not the month.

::: diagram dg-wwv keys=dg.wwv
cap: Fig. 9. Warm water in the equatorial Pacific (blue) and the surface temperature anomaly in the Niño-3.4 region (red), 1980 to 2025. NOAA data, five-month running means, each scaled to its own range. The blue line often moves first, but not every time.
aria: Two wavy curves. The red one has its three highest peaks around 1982, 1997 and 2015; most of the blue peaks come slightly earlier.
wwv: warm water store
sst: surface temperature
:::

This is why El Niño can be forecast months ahead: the ocean has a memory. The atmosphere does not, so [[how-weather-is-forecast#ch5|weather forecasts run out at about two weeks]]. Do not expect too much, though. The correlation between the two lines is only about {=ch8.r}, which leaves a great deal that does not follow the rule.

The model reduces the Pacific to two numbers. It has no seasons and no different types of El Niño. Real events tend to peak near the end of the year, and this model cannot say why. The size of the random wind is my choice, for illustration only. {.take}

## Could the Atlantic circulation suddenly stop? {#ch9}

::: strings
toc: Could the Atlantic circulation suddenly stop?
:::

It will very likely weaken, by an uncertain amount. Whether it could stop abruptly is still debated. The UN climate assessment of 2021 has medium confidence that there will be no abrupt collapse before 2100, which is not a guarantee. {.law}

The loop from chapter 5 is the **Atlantic meridional overturning circulation**, or AMOC. It is not the same as the Gulf Stream, which is driven largely by the wind: as long as there is wind, there are continents and the Earth turns, there will be a Gulf Stream. When the news speaks of a “collapse”, it means the AMOC.

### Why might it be sudden? {#h.why .sub3}

The loop supplies itself with salt. It carries salty water north; once cooled, that water is heavy enough to sink, and the flow continues. If a lot of fresh water arrives in the north, from more rain or melting ice, the water becomes lighter and the flow slows. A slower flow brings less salt, and the water becomes lighter still. This is another positive feedback.

In 1961 Stommel found something strange with just two boxes of water. For the same amount of fresh water, the flow can have **two** steady states, a strong one and a weak one. Push it past a certain point and it slides down by itself. Return the fresh water to its earlier amount, and the flow does not come back.

::: lab ch9-model
model.title: Two boxes, two steady states
model.how: Add fresh water slowly. The flow falls gently at first, then drops suddenly past a certain point. Now reduce the fresh water slowly and see where it recovers. None of the numbers has a unit. This graph is not a forecast and cannot tell you how far the real Atlantic is from that point. The model drops when {=ch9.fold}% of the flow is left. That is just the arithmetic of two boxes, not a threshold for the real ocean, and it has nothing to do with the size of the weakening that some studies below project.
ctl.f: Fresh water added in the north (no unit; negative = taken out)
push: Tip in a large bucket of fresh water
reset: Back to the start
cv.aria: Fresh water across, flow up. An upper solid line is the strong flow, a lower solid line the weak one, a dashed line between them is unstable, and a yellow dot shows where you are now
cv.x: fresh water (no unit)
cv.y: flow (with no fresh water = 1)
cv.on: strong
cv.off: weak
read.q: Flow now
read.s: State now
read.n: Steady states at this amount
st.on: strong
st.off: weak, reversed
n1: 1
n2: 2
say.on1: The flow is {q}% of the starting value. With no fresh water added there is only one steady state.
say.on: The flow is down to {q}% of the start and still on the strong line. <em>At this same amount of fresh water, the other state would hold as well.</em>
say.fall: Past the critical point the strong state <em>no longer exists</em>, and the flow slides to the weak side.
say.stuck: The fresh water is back below the critical point, but the flow <em>has not returned</em>. It has to go below zero: you must take fresh water out of the north.
:::

The model shows that “suddenly” is possible in principle, and no more than that. It has no wind and no Southern Ocean. In the real AMOC, wind draws water up in the Southern Ocean, which may make it sturdier. So we need observations and full climate models.

### What is known so far {#h.know .sub3}

- **Observations.** The instruments at 26.5° north show an average weakening of about 1.0 Sv per decade from 2004 to 2023 (range 0.4 to 1.6). An update in November 2026, still a preprint, gives 0.7 ± 0.6. If the error also allows for each month being tied to the ones before it, the figure is 0.7 ± 0.9, and the authors say the decline is then no longer statistically significant. Twenty years is too short to say how much of this is natural variation. {#k1}
- **The UN climate assessment.** The IPCC’s Sixth Assessment Report (2021) says the AMOC is **very likely** to weaken this century, with high confidence in the decline and low confidence in its size. It has **medium confidence** that there will be no abrupt collapse before 2100. The Fifth Assessment Report (2013) called a collapse “very unlikely”; this one lowered the confidence. {#k2}
- **More worrying studies.** A study in April 2026 used observations to constrain the models. Under medium emissions it found a weakening of 51% (give or take 8) by the end of the century compared with 1850 to 1900; the simple average of the models is 32%. Another study, in 2025, looked at simulations that continue beyond 2100. Under high emissions the circulation eventually became extremely weak in all of those models, and sometimes under medium and low emissions too. Most models do not yet include meltwater from Greenland. {#k3}
- **More reassuring studies.** In February 2025, a study pushed greenhouse gases and fresh water to extremes in 34 models; winds over the Southern Ocean still kept a weakened AMOC going, and the authors considered a collapse this century unlikely. Another study in 2025, also constrained by observations, finds a weakening of about 3 to 6 Sv by the end of the century, or 18 to 43%, whatever the emissions. It counts from 1981 to 2010, so it cannot be set directly against the 51% above. A 2026 estimate finds that Greenland’s meltwater adds only about 0.6 Sv of weakening by 2100. {#k4}
- **Why do studies that all use observations disagree so much?** A preprint in October 2026 tested such methods. The direct record is so short that the answer is very sensitive to natural variation. Its own result is a weakening of about 47%, with a range as wide as 27 to 67%. All the methods it tried point to a substantial weakening of roughly half, but none shows a collapse before 2100, which it defines as a weakening of 80%. {#k5}

If it weakens, will Europe get colder? A study in December 2026 concludes that in a world that is warming at the same time, most of Europe is unlikely to become colder than before industrialisation because of it. Ireland and Britain are a possible exception if the weakening reaches 35 to 50%. The answer also depends on how much the world warms: a modelling study in 2025 found much colder winters in north-western Europe if the circulation becomes extremely weak while global warming is only moderate.

This chapter gives no “year of collapse”, because there is no reliable way to calculate one. When you see a headline with a year in it, look first at its margin of error, and then at whether it rests on direct measurements or on a stand-in worked out from sea surface temperatures. A 2023 study, for example, worked back from sea surface temperatures and estimated a collapse around the middle of this century; researchers who analysed the instruments at 26.5° north said in 2025 that the measured change does not fit that. Floods of meltwater really did pour into the North Atlantic as the last ice age ended; see [[what-causes-ice-ages#ch7|What Caused the Ice Ages?, chapter 7]]. {.take}

## The frontier: what is still unknown about currents and El Niño? {#ch10}

::: strings
toc: The frontier: what is still unknown?
:::

How wind moves water and how salt makes it sink has long been clear. What is still debated is how much both will change in a warming world. {.law}

### Fairly well established {#h.est .sub3}

- **The current through the Florida Straits is very steady.** A re-analysis in 2024 corrected a flaw in the cable measurements. The forty-year average stays at about 32 Sv with hardly any decline. Most of the weakening reported earlier came from that flaw. {#e1}

### Being improved {#h.build .sub3}

- **A new yardstick for El Niño.** All of the tropics is warming, and the old index counts that general warming too. Australia’s Bureau of Meteorology switched to a “relative” index in September 2025 and NOAA in February 2026: first subtract the average departure of the whole tropics (chapter 11). {#b1}
- **One line of instruments is not enough.** A study in April 2026 looked at arrays at four latitudes on the western side of the Atlantic together. The deep southward flow is falling at all of them, but the eastern side makes up part of it. Looking at one place alone can mislead. {#b2}

### Still argued about {#h.arg .sub3}

- **Will warming make El Niño stronger?** The IPCC says the swings in **rainfall** linked to El Niño will very likely grow in the second half of this century, but models do not agree on the swings in **sea surface temperature**. A 2022 study disputes the second half: comparing the whole 21st century with the whole 20th, it finds larger swings in most of the models under each of four emission scenarios. {#a1}
- **Does the AMOC have a tipping point, and how far away is it?** Simple models have one, and more and more complex models show one as well. There is no direct evidence of whether the real ocean does; see chapter 9. {#a2}

### Not yet understood {#h.open .sub3}

- **Why is every El Niño different?** Some are warmest in the far east of the Pacific, some in the middle, with different effects. China’s national standard sorts them into eastern and central types. No one can yet say reliably, more than half a year ahead, which it will be. {#o1}
- **When does the Kuroshio take its long detour?** Why the one that began in 2017 lasted nearly eight years is still being studied. {#o2}

This chapter was written in December 2026 and will age faster than the others. {.take}

## How do you read a headline that says “El Niño is here”? {#ch11}

::: strings
toc: How do you read an El Niño headline?
:::

Ask three things first: who says so, with which index, and on what date. Then remember that El Niño changes the odds, not tomorrow’s weather where you live. {.law}

Most weather agencies watch the same patch of sea, the **Niño-3.4 region** in the central tropical Pacific. But their thresholds differ:

- **NOAA in the United States:** a three-month average of +0.5 °C in the relative index counts as El Niño conditions. To enter the historical table as an event, five overlapping three-month averages in a row must pass. The relative index has been the official one since February 2026. {#r1}
- **Australia’s Bureau of Meteorology:** a higher bar. The relative index has to stay at +0.8 °C. {#r2}
- **The Japan Meteorological Agency:** a region further east, Niño-3, with a five-month average of at least +0.5 °C for six months or more. {#r3}
- **China’s national standard:** a three-month average of at least 0.5 °C in the Niño-3.4 index, lasting at least five months. {#r4}

For La Niña, swap plus for minus. So for one and the same winter, one agency may say yes and another no, without either being wrong.

::: lab ch11-model
model.title: Did that winter count?
model.how: The data are NOAA’s published historical values and stop in April 2026, so the present is not included. Start with the winter of 2019 and switch between “relative” and “traditional”. Then try the +0.8 threshold and see how many winters drop out.
rule.lbl: Which yardstick
rule.roni: Relative index, 0.5, 5 in a row (NOAA now)
rule.oni: Traditional index, 0.5, 5 in a row (NOAA’s former method)
rule.rel: NOAA’s monthly relative index, 0.8, 3 months (threshold borrowed from Australia)
ctl.y: Winter beginning in
cv.aria: Bars show the index for eleven months around the chosen winter, dashed lines the thresholds. A strip below shows the verdict for every winter since 1950
cv.x: middle month of each mean
cv.y: index, °C
cv.strip: every winter, 1950 to 2025
read.v: Verdict
read.l: Passed in a row
read.w: Winters counted as El Niño
read.c: Winters counted as La Niña
v.warm: El Niño
v.cold: La Niña
v.none: neither
say.warm: By this yardstick, the northern winter that began in {y} was <em>El Niño</em>.
say.cold: By this yardstick, the northern winter that began in {y} was <em>La Niña</em>.
say.none: By this yardstick, the northern winter that began in {y} was <em>neither</em>. Try another one.
:::

With the traditional index, 76 winters include {=ch11.ow} El Niños and {=ch11.oc} La Niñas; with the relative index, {=ch11.rw} and {=ch11.rc}. The weak El Niño of the winter that began in 2019 disappears, and 1958 and 1992 each gain one. That is a count from NOAA’s current tables, which use version 6 of its sea temperature data, checked on 23 December 2026. An information sheet from NOAA’s climate services about the new index gives another list: 1958, 2014 and 2019 drop out, and only 1992 is added. That list matches NOAA’s older version 5 tables exactly. So the two do not contradict each other; they use different versions of the temperature data. These winters sit right at the threshold, and an update to the data can flip them. Apply Australia’s threshold to NOAA’s data and only {=ch11.bw} remain; that is not the Bureau’s own list.

### Is there an El Niño now? Where to look {#h.now .sub3}

**This page does not track the present.** It was written in December 2026, when NOAA’s bulletin of the 10th said that an El Niño was under way; by the time you read this, things may have changed. For the latest, see <a href="https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso_advisory/ensodisc.shtml" target="_blank" rel="noopener">NOAA’s monthly bulletin</a>, the <a href="https://wmo.int/topics/el-nino-la-nina" target="_blank" rel="noopener">World Meteorological Organization</a> or your national weather service. Look first at the date of the bulletin, then at which index it uses. For one and the same event the numbers can differ a lot: the El Niño of 2023 to 2024 peaked at {=ch11.po} °C in the traditional index and {=ch11.pr} °C in the relative one. When you read “strongest ever”, ask by which index. {#p.now}

### What does it mean where I live? {#h.me .sub3}

::: diagram dg-odds keys=dg.odds
cap: Fig. 10. What “better odds” means. One hundred winters in one place, with the warm ones coloured. In ordinary years about a third are warm; in El Niño years more are, but far from all. The numbers are made up to show the idea and are not statistics for any place.
aria: Two blocks of one hundred squares, thirty-three coloured on the left and fifty on the right.
norm: ordinary: 33
nino: El Niño: 50
:::

{.qs}
- **Read “will” as “more likely”.** A seasonal forecast speaks of chances, like [[how-weather-is-forecast#ch6|a “70% chance of rain”]]. For China, meteorologists describe it like this: in the year El Niño develops, a **higher chance** of a wet autumn in the south and a **good chance** of a mild winter; in the following summer, a **higher risk** of major floods along the Yangtze. None of these is a promise. {#q1}
- **Allow for the delay.** The atmosphere often responds some months later. In China the effects tend to be clearer in the following summer. {#q2}
- **Strong does not mean worse for you.** The World Meteorological Organization says the intensity of El Niño does not determine how severe the effects are in each country. NOAA is more specific: the stronger it is, the better the odds of the typical effects, still without a guarantee. {#q3}
- **Do not blame it for one storm.** Any single piece of weather has many causes. Sea temperatures, snow cover and the other oceans all play a part. {#q4}
- **Look at your local seasonal forecast.** It already combines El Niño with the other factors and speaks in probabilities. For decisions about floods, drought or farming, follow your national weather service. {#q5}

One more kind of “current” is quite different from everything here and more likely to endanger you: the **rip current**, a narrow, fast stream running out from a beach. It has nothing to do with ocean currents or El Niño. NOAA’s advice: if you are caught in one, don’t fight it. Swim parallel to the shore, then back to land at an angle. Choose a beach with lifeguards. {#p.safe}

In one sentence: wind and salt move the water, the turning Earth decides which way it bends, and the water in turn changes the wind. Currents are the steady part of that loop; El Niño is the wobble it makes every few years. {#sum .sum}

::: footer
**Sources.** Basics: the currents tutorial and ocean facts of NOAA’s National Ocean Service (causes of currents, Ekman spiral, gyres, conveyor belt, upwelling, El Niño and La Niña, rip currents). Observed Ekman transport: T. Chereskin (1995). Western boundary currents: H. Stommel (1948). Where the Florida Current’s water comes from: W. Schmitz and P. Richardson (1991). Kuroshio: Japan Meteorological Agency; B. Qiu (2019). Kuroshio transport in the East China Sea: *Frontiers in Marine Science* (2021). Florida Current: NOAA AOML and *Nature Communications* (2024). Density of seawater: UNESCO Technical Papers in Marine Science 44 (1983). Why the North Pacific does not sink: B. Warren (1983), as cited in J. Emile-Geay et al. (2003). Age of deep water: G. Gebbie and P. Huybers (2012). RAPID observations: G. McCarthy et al. (2025); an ESSD preprint (November 2026); “Towards two decades…”, *Phil. Trans. R. Soc. A* (2023). European winters: R. Seager et al. (2002) and his account at the Lamont-Doherty Earth Observatory; other views: P. Rhines and S. Häkkinen, as described by S. Riser and M. S. Lozier in *Scientific American* (2013), and the review by J. Palter (2015). Fisheries: FAO, *The State of World Fisheries and Aquaculture 2024*. Qiongdong upwelling: *Frontiers in Marine Science* (2023). El Niño: NOAA PMEL, CPC and Climate.gov; C. Meinen and M. McPhaden (2000); F.-F. Jin (1997). Definitions from NOAA, the Australian Bureau of Meteorology and the Japan Meteorological Agency, and from Xinhua’s report on the Chinese standard GB/T 33666-2017. Effects in China: Xinhua, 26 August 2026. AMOC: IPCC AR6 Working Group I, Summary for Policymakers and chapter 9; IPCC AR5 Working Group I, Summary for Policymakers (2013); J. Baker et al., *Nature* (2025); D. Bonan et al., *Nature Geoscience* (2025); V. Portmann et al., *Science Advances* (2026); S. Drijfhout et al. (2025); O. Mehling and H. Dijkstra (2026); R. Bonnet and S. Qasmi, EGUsphere preprint (October 2026); P. Ditlevsen and S. Ditlevsen, *Nature Communications* (2023); R. van Westen and M. Baatsen, *Geophysical Research Letters* (2025); E. Alastrué de Asenjo and F. Schaumann, *Nature* (2026); a study of four observing arrays in *Science Advances* (April 2026). El Niño and warming: IPCC AR6 chapter 4; W. Cai et al. (2022). The full list with links, and which of them were read only as abstracts or extracts, is in BRIEF.md in this page’s source folder.

**Models.** Chapter 1: Ekman’s steady solution for an infinitely deep sea. Chapter 3: Stommel’s rectangular ocean of 1948. Chapter 4: the EOS-80 formula for density at the surface. Chapter 6: wind stress divided by density and the Coriolis parameter. Chapter 8: Jin’s recharge oscillator of 1997. Chapter 9: Stommel’s two-box model of 1961. Chapter 11: a count, winter by winter, of NOAA’s published indices; the result agrees entry by entry with NOAA’s own marking. Coastlines: Natural Earth, public domain.

Written by Claude Code (claude-opus-5-6), with values checked against the sources above while writing. Independently reviewed on 2026-12-23 by a separate Claude Code (claude-opus-5-6) session (models recomputed, NOAA data downloaded again and compared, the papers behind chapter 9 checked, most of them as abstracts only, other sources spot-checked, English against Chinese); the reviewer is also an AI. The models on this page are not forecasts.
:::

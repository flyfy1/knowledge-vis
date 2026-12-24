---
lang: en
title: What Causes the Northern Lights? Solar Storms and Earth's Magnetic Field · a hands-on essay
desc: The solar wind stretches Earth's magnetic field into a tail. When the tail lets go, electrons rush down and make the air glow. Six models you can run yourself.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.km: {v} km
u.kev: {v} keV
u.kv: {v} kV
u.volt: {v} V
u.kms: {v} km/s
u.ntm: {v} nT/min
u.pct: {v}%
u.sec: {v} s
u.min: {v} min
u.hour: {v} h
u.deg: {v}°
u.pow: {v} GW
u.kwh: {v} billion kWh
u.ohm: {v} Ω·m
u.vkm: {v} V/km
u.amp: {v} A
u.times: {v}
u.south: {v} nT south
u.north: {v} nT north
u.kp: Kp {v}
:::

# What Causes the Northern Lights? Solar Storms and Earth's Magnetic Field {#hero}

::: strings
kicker: Earth and space · Astronomy · a hands-on essay
:::

The Sun sneezes.<br>Why does the Arctic sky light up? {.sub}

**The northern lights are air glowing high above the ground. The wind from the Sun pulls the Earth's magnetic field out into a long tail and stores energy in it. When the tail suddenly lets go, electrons already inside the field are driven back towards the Earth, down the field lines and into the thin air 100 to 300 km up, and that air lights up.** So the Sun pays the electricity bill, but most of the electrons that light the lamp do not fall straight from the Sun. The familiar school picture, with solar particles pouring in at the poles, leaves out the tail. When a lot of energy arrives, the ring of light grows towards the equator, and unwanted currents run through long power lines: that is a solar storm. Chapters 1 and 2 look at the lights themselves. Chapters 3 to 5 trace the energy. Chapters 6 and 7 work out where and when you can see them. Chapter 8 weighs the danger, Chapters 9 and 10 cover the history, other planets and what is still unknown, and Chapter 11 is about going out to look. {.lead}

This essay was written by an AI. The numbers from the models are computed by the page itself, and the others were checked against the sources listed at the end. Three labels show how sure we are: <span class="tag ob">Measured</span> is an observation, <span class="tag mo">Modelled</span> is the result of a calculation, and <span class="tag di">Disputed</span> means the experts disagree. Where I read only a paper's abstract, the text says so on the spot: <span class="ab">abstract only</span>. {.note}

## What are the northern lights, and where can you see them? {#ch1}

::: strings
toc: What and where?
:::

The aurora is a ring of light around each magnetic pole, 80 to 500 km up. From the ground you see only a piece of it. {.law}

On a clear winter night there is first a pale arc in the north, like the glow of a distant town. Then it brightens and folds, as if someone were shaking a curtain. For a few wild minutes it fills the sky overhead, and then it breaks into patches that slowly brighten and fade.

It is far higher than any cloud. Auroras happen between 80 and 500 km up <span class="tag ob">Measured</span>, so any cloud will hide them, and people hundreds of kilometres apart can watch the same curtain.

::: diagram dg-height keys=dg.height
cap: Fig. 1  How high the aurora is. Heights are to scale. The borders between colours are schematic: red grows from about 200 km and rules above 300. You can try this in the next chapter.
aria: A height scale from the ground to 500 km. The band from 80 to 500 km is marked as aurora; a purple lower edge near 100 km, green most common from 100 to 200 km, red above 200 km.
top: Aurora: 80 to 500 km
red: Red: high, very thin air
green: Green: brightest near 115 km
purple: Purple hem: strongest displays
ground: The ground, and you
:::

Seen from space, the aurora is a complete ring. Its centre is not the geographic North Pole but the **geomagnetic pole**, which in 2025 lay at 80.85° N, 72.76° W, tipped towards North America. The ring sits about 15 to 25 degrees from it. The south has one too, the southern lights. The US National Oceanic and Atmospheric Administration (NOAA) says that between about 60 and 75 degrees of magnetic latitude there is aurora on more than half of all nights.

That tilt is kind to some and cruel to others. Beijing and Chicago are only two degrees apart on an ordinary map. But Chicago's **magnetic latitude**, its latitude measured on the Earth's magnetic field, is {=ch1.chicago}°, and Beijing's is only {=ch1.beijing}°. A display that Chicago can see low in the north needs a far bigger storm to show in Beijing. Mohe, the northernmost town in China, has a magnetic latitude of {=ch1.mohe}°, about the same as New York.

So the first question is not "am I far enough north?" but "am I close enough to the magnetic pole?" Magnetic latitudes drift slowly as the Earth's field changes; the values here are for the start of 2026. There is also more than one way to work them out. This essay uses AACGM, the system aurora researchers commonly use. Tables that treat the Earth as a simple bar magnet give Beijing only {=ch1.beijing2}°, so check which kind you are reading. {.take}

## Why are the northern lights green, red and purple? {#ch2}

::: strings
toc: Why green, red and purple?
:::

After a hit, an atom waits before it glows. The longer the wait, the likelier it is that another collision steals the energy, so slow red light survives only where the air is extremely thin. {.law}

A neon sign glows because electrons hit gas. An aurora works the same way, except that the tube is hundreds of kilometres tall and its walls are magnetic. An electron hits an oxygen atom or a nitrogen molecule and leaves some energy behind. A little later that energy comes out as light, always in the same fixed amount, so always in the same colour ([[atomic-structure#step2|electrons in an atom can sit only on certain steps]]). This is not how [[blackbody-radiation#step1|hot iron glows]]. The aurora does not shine because it is hot.

**How long the atom waits decides where the colour appears.**

::: diagram dg-levels keys=dg.levels
cap: Fig. 2  Two steps of an oxygen atom. The jump from the upper step gives green light after about 1 second on average. The jump from the lower step to the bottom gives red light after a minute or two, or more. The spacing is schematic.
aria: Three horizontal lines for three energy states of an oxygen atom. The arrow from the top to the middle is green light, about 1 second; the arrow from the middle to the bottom is red light, a minute or two.
top: Upper step
mid: Lower step
ground: Bottom: no light
green: Green: waits ~1 second
red: Red: waits a minute or two
:::

- **Red is slow.** The oxygen atom waits about two minutes on average ({=ch2.life} seconds with the rates I use, {=ch2.life2} with another published set; NOAA says more than 150). At 115 km it would be hit {=ch2.hits115} times every second, so its energy is stolen long before, and only a few in ten thousand ever shine. Only above {=ch2.half} km do half of them make it ({=ch2.half2} km with the other set). That is why red is always at the top. {#c1}
- **Green is quicker, about 1 second.** At 100 km, {=ch2.g100}% still manage to shine. So theft is not the main thing that sets green's lower edge. Electrons rarely get much deeper, and there are fewer oxygen atoms down there. {#c2}
- **Purple hardly waits at all.** It comes from nitrogen molecules, the blue-violet part mostly from ones that have lost an electron. NOAA says there is almost no delay between the hit and the light, so little is stolen. When electrons punch deepest, green cannot follow, and a purple hem shows under the curtain. {#c3}

Many books say green light comes from electrons hitting oxygen directly. At the height where green is brightest, most of it takes a detour: the electron hits a nitrogen molecule, which hands its energy to an oxygen atom. When the electrons are more energetic and reach lower, another route probably takes over, and models do not yet match the images <span class="tag di">Disputed</span>. A 2023 study of about 58,000 pairs of images found green brightest at 114.84 km on average and blue-violet at 116.55 km, almost on top of each other. That also ruled out the popular claim that blue always sits below green <span class="tag ob">Measured</span>. The purple hem shows only when the electrons are especially energetic.

::: lab ch2-model
model.title: Light the air with slow and fast electrons
model.how: Drag the energy of the electrons and see how high each colour is brightest. Try the slowest first, then the fastest.
ctl.e: Energy of the electrons
cv.aria: On the left three curves, height against the brightness of each colour; on the right a curtain of light painted from the same curves
cv.x: Brightness (own scales)
cv.y: Height (km)
cv.g: Green
cv.r: Red
cv.p: Purple
read.g: Green is brightest at
read.p: Purple is brightest at
read.r: Red is brightest at
read.s: Red atoms that get to shine at green's height
say.slow: Slow electrons are spent high up, where the air is thin enough for red. <em>The red auroras seen at low latitudes in great storms are this end of the slider.</em>
say.mid: This is the common case. Green is brightest a little over 100 km up, where nearly all the red has been knocked out.
say.fast: Fast electrons dig deep, where oxygen atoms are scarce. Green and purple peak at nearly the same height, but the lower you look, the larger the share of purple. <em>A purple hem shows under the curtain.</em>
:::

At 4 keV, green peaks at {=ch2.peak4} km, matching the 115 km measured from the images. A **kiloelectronvolt** (keV) is a unit of electron energy: one electron pushed by 1,000 volts gains 1 keV.

This model uses one energy at a time and one state of the winter night air. Its green comes only by way of nitrogen handing over energy, and its purple is only the blue-violet part. Each colour is drawn against its own maximum, so do not compare the brightness of different colours. Real auroras contain slow and fast electrons together, which is why you often see red above green above purple. Cameras gather light for longer, so photographs show more colour than your eyes do. {.take}

## What does the Sun actually send us? The solar wind {#ch3}

::: strings
toc: What does the Sun send?
:::

The Sun blows all the time, blows hard quite often, and now and then throws a huge cloud. What matters most is whether the magnetic field it carries points south. {.law}

Think of the Sun as a hair dryer with no off switch. What it blows is not air but atoms taken apart, negative electrons and positive protons, with a little magnetism wrapped up in them. This is the **solar wind**.

::: diagram dg-send keys=dg.send
cap: Fig. 3  Three things the Sun sends. Speeds from NOAA; sizes and distances are schematic, not to scale.
aria: The Sun on the left and the Earth on the right, in three rows: the steady slow wind at about 400 km a second; fast wind from coronal holes at 500 to 800; and a big cloud, a coronal mass ejection, at 250 to 3,000.
sun: Sun
earth: Earth
a: Everyday wind: ~400 km/s
b: Fast wind: 500 to 800 km/s
c: Big cloud: 250 to 3,000 km/s
:::

- **Everyday wind.** About 400 km a second, and it never stops. {#s1}
- **Fast wind.** In places the magnetic field of the Sun's outer layer opens outwards. These places are called **coronal holes**, and the wind leaves them at 500 to 800 km a second. The Sun turns once in 27 days, so the same hole often sweeps past us again 27 days later. It usually brings moderate auroras. {#s2}
- **A big cloud.** Sometimes the magnetic field at the Sun's surface suddenly snaps and rejoins, and flings out about a billion tons of magnetised gas. This is a **coronal mass ejection**, or CME. It swells as it goes, and near the Earth it can be a quarter as wide as the distance to the Sun. The fastest arrive in under a day; the slow ones take several. The biggest storms come from these. {#s3}

A **solar flare** is something else. It is a flash of light, here in a little over 8 minutes ([[what-travels-through-empty-space#ch3|light crosses empty space at one speed]]). It can upset radio at once. Great auroras come from the slower cloud that sometimes follows it.

What makes the Sun shine is [[how-stars-live-and-die#ch2|a story for another essay]]. Here one thing matters: the same cloud can do a great deal or almost nothing, **depending on whether its magnetic field points south or north**. A southward field is opposite to the Earth's own field on the side facing the Sun, so the two can join and energy gets in. With a northward field, most of it slides past. Chapter 5 explains why.

When the news says "the Sun has erupted, expect auroras in three days", it means that a cloud may arrive. Which way its field points cannot be told reliably when it leaves. {.take}

## Why don't solar particles stream straight in at the poles? {#ch4}

::: strings
toc: Why not straight in?
:::

On the outside the magnetic field turns most of the solar wind away. On the inside it bounces most charged particles back, because the closer to the pole, the tighter the field and the better the mirror. {.law}

You have probably seen the picture: the solar wind arrives and particles slide down the field lines to the poles, like water down a funnel. It is half right. Charged particles do circle around field lines and travel along them ([[magnetic-force#step1|how a magnetic field makes a particle circle]]). But the picture misses two things.

**First, the field is a wall.** On the side facing the Sun, it stops the solar wind about 67,000 km out (10.5 Earth radii). By far the most of the wind flows around.

**Second, the field lines crowd together towards the poles, and that makes it harder and harder to go down.** A particle circles as it moves forward. Where the field gets stronger it circles faster and advances more slowly, until it stops and turns back. This is a **magnetic mirror**. The same mirror is part of the [[why-fusion-is-hard#ch5|trouble with holding particles in a fusion machine]]. So the particles bounce between a mirror in the north and one in the south, a round trip of some ten seconds.

::: lab ch4-model
model.title: Can this electron reach the air?
model.how: First drag only the angle, and find where the electron just reaches the air. Then set the electric push to 5 kV and look again.
ctl.p: Angle between its path and the field line, above the equator
ctl.v: Electric push along the line
cv.aria: The Earth and a field line that leaves the ground at 67 degrees north. The bright part is where the electron can go, and a dot bounces along it
cv.eq: Above the equator
cv.push: The push is here
cv.turn: Turns back
cv.hit: Hits the air
read.a: Turns back at
read.t: Round trip
read.c: Directions that reach the air
read.e: Energy when it hits
say.back: The electron stops {a} km up and turns back. <em>It never comes down to auroral height.</em>
say.hit: The angle is under {c}°. The mirror cannot turn it in time, so the electron hits the air, which glows a little.
say.help: Without the push this electron would bounce back. Now it hits the air with {e} keV. <em>This is how an auroral arc lights up.</em>
:::

Without the push, only electrons within {=ch4.cone}° of the field line get down. That is {=ch4.share}% of all directions, about one electron in a thousand. Sliding down the field lines is not enough to light that curtain. What leaks through gives only a faint, spread-out glow.

**Does anything come straight in? Yes, but it does not make the lights you see at night.** {#p.direct}

- The field has two narrow openings on the side facing the Sun, the **polar cusps**. Solar wind can reach the air there directly and makes a faint red glow, on the daytime side. {#d1}
- Over the polar caps there is a very thin "polar rain" of electrons from the Sun, too few to make light the eye can see. {#d2}
- In big eruptions, very energetic protons plunge into the polar regions and upset radio there. {#d3}
- And some of the gas in the tail was once solar wind that leaked in. It spends time inside the field and is accelerated before it makes an aurora. {#d4}

::: diagram dg-school keys=dg.school
cap: Fig. 4  Top: the usual picture, with particles pouring in at the poles. Bottom: the main route. The solar wind flows around the Earth and drags its field out into a tail, and the electrons that light the night sky come back from there. Schematic, not to scale; the real tail is far longer.
aria: Two drawings. In the upper one, arrows run from the Sun straight to the Earth's poles, with a cross through it. In the lower one, arrows go around the Earth, the field lines stretch into a tail on the right, and two red arrows run back from the tail to high latitudes on the Earth's night side.
a: The usual picture skips a step
b: What happens: round, then back
sun: Solar wind
tail: Tail
night: Night side lights up
:::

NOAA's tutorial is blunt about it: technically, the electrons that make auroras are not solar wind electrons. They come from inside the Earth's own magnetosphere, and the best auroras in the middle of the night come from the tail.

The **magnetosphere** is the region of space that the Earth's field controls. The model's field is that of a clean bar magnet, every electron starts with 1 keV, and the push sits 1.5 Earth radii up. The real field is bent out of shape by the solar wind, and the push moves about. {.take}

## Where do the northern lights get their energy? The magnetic tail {#ch5}

::: strings
toc: Where is the energy from?
:::

The solar wind fills the tail with energy little by little, and the tail lets it go all at once. A sudden burst of aurora is that release. {.law}

Water trickles steadily into a drop on a tap, but the drop falls only when it has grown big enough. The magnetic tail is like that. What comes in is steady, and what goes out comes in bursts.

::: diagram dg-tail keys=dg.tail
cap: Fig. 5  The four steps of a substorm. Schematic, not to scale.
aria: Four rows. One, a southward field joins the Earth's field on the side facing the Sun. Two, field lines are dragged back and the tail swells. Three, lines in the tail snap and rejoin. Four, electrons are thrown back to the Earth and the aurora bursts out.
s1: 1 Join: a southward field opens us
s2: 2 Store: lines dragged back, tail fills
s3: 3 Snap and rejoin: the tail lets go
s4: 4 Release: the aurora bursts out
:::

In 1961 James Dungey proposed that a solar wind field pointing south can join up with the Earth's field <span class="ab">abstract only</span>. The joined lines are dragged back by the wind and the tail swells, until lines in the tail break and rejoin. This breaking and rejoining, which throws energy into particles, is called **magnetic reconnection**. The whole cycle of filling and release is called a **substorm**.

In 2008 the THEMIS spacecraft caught the order of events once: reconnection about 20 Earth radii down the tail came first, and the aurora brightened at least a minute and a half later <span class="ab">abstract only</span>. In 2017 the MMS spacecraft flew right through reconnection in the tail and measured jets of electrons at 15,000 km a second <span class="ab">abstract only</span> <span class="tag ob">Measured</span>.

::: lab ch5-model
model.title: Charge the tail and see when it lets go
model.how: Start with the steady wind. Make its field stronger and see whether the gaps change. Then turn the field north, and last of all choose "Gusty".
mode.lbl: Solar wind
mode.steady: Steady
mode.gusty: Gusty
again: Another day
ctl.s: Field of the solar wind
ctl.v: Speed of the solar wind
cv.aria: The upper curve is the energy stored in the tail over one day, climbing slowly to the release line and dropping suddenly; the lower curve is the power coming in from the solar wind
cv.x: Hours
cv.e: Energy in the tail
cv.p: Power coming in
cv.trip: Release line
read.p: Average power in
read.n: Releases in a day
read.w: Average gap
read.e: Energy per release
say.none: The field points north and almost no energy gets in, so the tail neither fills nor lets go. <em>A faster wind does not help.</em>
say.steady: The wind is steady but the releases come in bursts, one every {w} hours. <em>A stronger field makes each release bigger, not more frequent.</em>
say.gusty: The wind rises and falls, so the gaps are uneven. This day had {n} releases.
say.quiet: Energy built up too slowly, and there was no release all day.
:::

This lab rebuilds the "minimal substorm model" from the description in a 2007 paper by Morley and others. The model itself comes from Freeman and Morley in 2004 <span class="ab">abstract only</span>. It has three rules and one constant: in a steady wind there is a release every {=ch5.d} hours, and its size depends on the power coming in at that moment. The real wind is not steady and its field often points north, so the real average gap is much longer, about 5.7 hours. The model does not explain why the tail snaps, but when it is fed real solar wind data it reproduces how substorms are spaced <span class="tag mo">Modelled</span>.

Take a wind of 400 km a second with a field of 5 nT pointing south. The power coming in is about {=ch5.p} million kilowatts, and {=ch5.d} hours of it make about {=ch5.w} billion kilowatt-hours. Treat that as a rough size: the area over which the field collects the wind's energy is set by experience, and an older choice halves the figure. Of the energy released, about a third heats the upper air. Another part goes into electrons coming down, and less still becomes light.

**The last push comes from just overhead.** Electrons returning from the tail still have to get past the mirror of Chapter 4. Go back to that lab. With a push of 5 kV, the share of directions that reach the air rises from {=ch4.share}% to {=ch4.share5}%, {=ch4.gain} times as many, and each electron also carries 6 times the energy. Spacecraft do see electrons that have been pushed like this. In a survey of 588 cases most had 2 to 4 keV <span class="ab">abstract only</span>, about what Chapter 2 needs to put green light at 115 km.

What powers that push? A study published in January 2026 matched spacecraft with ground cameras on a single auroral arc and credited **Alfvén waves**, which run along field lines like waves on a plucked string. That is evidence for one arc, not for all of them. In another kind of aurora the waves push the electrons directly, without a steady electric push of this sort. Both kinds have been measured; how much each contributes is not settled.

The model treats the release line as fixed, so it cannot tell you the minute of tonight's burst. Whether the trigger is reconnection far down the tail or an instability closer to the Earth is <span class="tag di">Disputed</span>; the European Space Agency also says the second cannot be ruled out. {.take}

## Why do the northern lights reach farther south in a solar storm? {#ch6}

::: strings
toc: Why farther south in a storm?
:::

The more energy gets in, the bigger the ring. As a rule of thumb, each step of Kp moves its outer edge about 2 degrees towards the equator. {.law}

Field lines are opened on the side facing the Sun, dragged back, and then have to wait to be joined up again. The more of them are open, the larger the open patch above each pole, and the auroral ring sits along the edge of that patch. So when a storm comes, the ring is stretched outwards.

**Kp** measures how disturbed the Earth's field is. It runs from 0 to 9, and is worked out every 3 hours from 13 magnetic observatories. Julius Bartels introduced it in 1949; the K index for a single observatory is older, from 1938. NOAA gives aurora watchers a simple rule: at Kp 0 the edge of the ring is at 66° magnetic latitude, and at Kp 9 it is at 48°.

::: lab ch6-model
model.title: What Kp does your city need?
model.how: Choose a city and drag Kp. The round picture is the ring seen from above the magnetic pole. The other shows how high the light stands in your sky.
ctl.city: City
ctl.kp: Kp
cv.aria: On the left the auroral ring around the magnetic pole, with the city marked; on the right the view from the city towards the pole, with the tops of the green and red light above the horizon
cv.you: You
cv.sky: Degrees above the horizon
cv.green: Green, 115 km up
cv.red: Red, 250 km up
cv.hor: Horizon
read.e: Edge of the ring (magnetic)
read.d: Distance to the edge
read.g: Green above your horizon
read.r: Red above your horizon
read.k: Lowest Kp: green / red
say.over: The ring already covers you. Look straight up, not just to one side.
say.green: The edge is still {km} km away, and the green light just clears the horizon, {g}° up. <em>Find a place with an open view towards the pole.</em>
say.red: The green is below the horizon. Only the higher red shows, {r}° up. <em>This is one reason why auroras seen from low latitudes are mostly red.</em>
say.none: By this rule there is nothing to see here now.
below: out of sight
over: overhead
city.tromso: Tromsø, Norway
city.fairbanks: Fairbanks, USA
city.yellowknife: Yellowknife, Canada
city.reykjavik: Reykjavik, Iceland
city.edinburgh: Edinburgh, UK
city.toronto: Toronto, Canada
city.london: London, UK
city.chicago: Chicago, USA
city.paris: Paris, France
city.mohe: Mohe, China
city.dallas: Dallas, USA
city.harbin: Harbin, China
city.beijing: Beijing, China
city.shanghai: Shanghai, China
city.hobart: Hobart, Australia
city.queenstown: Queenstown, New Zealand
city.melbourne: Melbourne, Australia
:::

The geometry: from the ground, green light 115 km up can be seen from as far as {=ch6.hg}° away ({=ch6.kmg} km), and red light 250 km up from {=ch6.hr}°. That agrees with NOAA's "as much as 1,000 km". London needs Kp {=ch6.london} for green to clear the horizon and Mohe Kp {=ch6.mohe}. Beijing has a chance only of red, and only from Kp {=ch6.beijing}. These are bare minimums: a faint glow on the horizon is easily lost in street light and haze.

**In great storms this straight line fails.** On 10 and 11 May 2024 Kp reached 9. The rule puts the edge at 48°. Reconstructed from what people saw with their own eyes, it reached about 35.5° in the northern hemisphere and 29.8° in the southern <span class="tag mo">Modelled</span>. Xinhua reported auroras across Heilongjiang, Inner Mongolia and Xinjiang, and the Global Times told of a student who photographed them from the hills outside Beijing. The usual models of the ring also become unreliable at high Kp <span class="ab">abstract only</span>.

So treat the rule as a starting point. Kp is a world average over 3 hours, while a burst of aurora may last only tens of minutes. A good burst at Kp 4 can beat a dull stretch at Kp 6. {.take}

## How far ahead can the northern lights be forecast? The solar cycle and Kp {#ch7}

::: strings
toc: How far ahead can we know?
:::

Days ahead, a forecast can only say "maybe". By the time it can say "yes, it is here", there is often less than an hour left. {.law}

**First, good years and lean years.** Sunspots come and go in a cycle of about 11 years. Cycle 25 peaked in October 2024 with a smoothed sunspot number of 161, well above the 105 to 125 that an expert panel predicted in 2019. As I write, in December 2026, it is on the way down. Downhill does not mean quiet: storms reached G4, the second highest level, on 12 November 2025 and again on 19 January 2026. Belgium's solar data centre expects more storms over the next two years.

NOAA sorts geomagnetic storms into five levels. In one 11-year cycle, roughly this many days reach each: {#p.scale}

- **G1** (Kp 5), about 900 days; **G2** (Kp 6), 360; **G3** (Kp 7), 130. {#g1}
- **G4** (Kp 8), about 60 days; **G5** (Kp 9), about 4. {#g2}

**Next, how long a cloud takes to get here.**

::: lab ch7-model
model.title: When does the cloud arrive?
model.how: Drag the launch speed and read the arrival time. Then change the solar wind. Last, switch the road to "Just swept".
mode.lbl: The road
mode.normal: Ordinary
mode.clear: Just swept
ctl.v: Launch speed
ctl.w: Solar wind on the way
cv.aria: Hours since launch along the bottom, distance from the Sun up the side; the curve is the cloud, the dashed line is the Earth, and the bar next to it is an error of 13 hours either way
cv.x: Hours since launch
cv.y: Distance from the Sun (Earth = 1)
cv.earth: Earth
cv.err: 13 hours either way
read.h: Reaches the Earth in
read.r: A forecast would say
read.v: Speed on arrival
read.w: Final, firm warning
range: {a} to {b} h
say.fast: The wind slows this fast cloud, but it still gets here in {h} hours. <em>This kind is the most dangerous and leaves the least time.</em>
say.mid: It slows from {v0} to {v1} km a second and arrives in {h} hours. Forecasts are off by about 13 hours on average, which is the difference between day and night.
say.slow: Slower than the wind, it gets pushed along instead. It takes {h} hours.
:::

The model treats the solar wind as drag: fast clouds are held back and slow ones carried along. It assumes that the cloud is aimed straight at us and that the wind never changes. For seven eruptions aimed nearly at the Earth it stays within 1.5 hours of published calculations of the same kind. But those calculations often missed the real arrival by ten hours or more, and once by 33.

**The "Just swept" setting is fitted.** The cloud of 1859 took only about 17 hours. On an ordinary road even 3,000 km a second needs {=ch7.t3000} hours. I halved the drag and set the wind to 500 to get {=ch7.clear}. Those numbers were chosen to hit 17 hours. Nobody measured them, and they do not explain 1859. So they need a test on other storms. Two clouds in late October 2003 left the Sun at 2,459 and 2,029 km a second and took only 18.9 and 19.7 hours. The ordinary road gives {=ch7.oct28} and {=ch7.oct29} hours; the fitted setting gives {=ch7.oct28c} and {=ch7.oct29c}. The first is off by little more than an hour, but the second is still more than four hours late. A cloud does travel faster on a road that an earlier one has swept, so the direction is right, but one fixed set of numbers cannot fit every storm. {#p.fit}

::: diagram dg-lead keys=dg.lead
cap: Fig. 6  From eruption to aurora: what can be known at each step. The horizontal axis is the time left before arrival, on a logarithmic scale.
aria: A timeline from 27 days to 15 minutes. 27 days ahead, the same coronal hole will come round again; 1 to 3 days ahead, a big cloud is seen leaving; 15 to 60 minutes ahead, a spacecraft measures the direction of its field; then the aurora.
t27: 27 days
t1: 1 day
th: 1 h
tm: 15 min
a: Same coronal hole comes back
b: A big cloud is seen leaving
c: Measured: is its field south?
x: Time left before arrival
:::

**The last sentry stands at a point called L1**, about 1.6 million km from us towards the Sun. Spacecraft there feel the wind first and measure its speed and field, and only then does anyone on the ground know what is coming. From there to the Earth takes 15 to 60 minutes, less for a faster wind. NOAA's new sentry, SOLAR-1, was launched in September 2025 and reached L1 in January 2026, and NOAA declared it operational on 10 June. NOAA says its pictures of the Sun's corona reach forecasters within 30 minutes, while those from the older SOHO spacecraft can take up to 8 hours.

**How good are the forecasts?** Honestly, middling. {#p.skill}

- **When will it arrive?** Over eleven years from 2013, predicted arrival times were off by about 13 hours on average and improved only slightly (published in 2024) <span class="ab">abstract only</span>. {#k1}
- **Storm warnings.** In 2013 NOAA's short-term warnings caught 84% of G1 storms, but half of the warnings (51%) were false alarms. That is the newest year I could find in the score tables on NOAA's site. The figures are thirteen years old, and I do not know whether warnings are better or worse today. {#k2}
- **Tomorrow's Kp.** Also in 2013, forecasts of the next day's highest Kp were off by one step on average, no better than quoting that year's average. The only newer check I found is a poster marked "preliminary results": from 2012 to 2021 NOAA forecast 1.3 to 2.1 times as many storm days each year as actually came, so it leaned towards warning too often. A UK Met Office check published in 2018 found its storm forecasts only a little better than quoting recent averages. {#k3}

[[how-weather-is-forecast|Weather forecasting]] is in a very different position. It has a vast number of measuring points, while the 150 million kilometres between the Sun and us have one or two sentries. For an aurora trip that means: book the flight on the odds, and leave the house on live data. {.take}

## How dangerous are solar storms? Power grids, satellites and GPS {#ch8}

::: strings
toc: How dangerous are solar storms?
:::

A solar storm does not hurt you as you stand on the ground. It goes for long and large things: power lines hundreds of kilometres long, satellites, and radio signals that cross the upper air. {.law}

**Quebec, Canada, in the small hours of 13 March 1989.** The storm pushed stray currents through the long transmission lines. Within 59 seconds, seven devices that held the voltage steady tripped out one after another. Twenty-five seconds later the voltage of the whole grid collapsed. More than six million people lost power for about nine hours <span class="tag ob">Measured</span>. A later study found that the blackout came early in the storm, with a substorm set off by the arrival of the second cloud <span class="ab">abstract only</span>.

The principle is that [[electromagnetic-induction#step1|a changing magnetic field pushes charges]]. When the auroral current overhead rises and falls, the magnetic field at the ground changes with it, and so there is an electric field in the ground and along the wires. In this chapter's model it is mostly a fraction of a volt to a few volts per kilometre, and far more over very resistive rock, but a line can be hundreds of kilometres long.

::: diagram dg-loop keys=dg.loop
cap: Fig. 7  The loop of a geomagnetically induced current. When the current in the auroral zone changes, so does the field at the ground. The line, the transformers at its ends and the earth make a closed loop, and the current runs around it. Schematic, not to scale.
aria: At the top a changing current high in the air, with wavy lines below for the changing magnetic field. Below, a power line earthed through a transformer at each end; the current goes along the line and back through the ground.
sky: High up: the auroral current varies
field: the field below changes too
line: Power line
tr: Transformer
earth: Back through the ground
:::

::: lab ch8-model
model.title: How much current appears in a power line?
model.how: First drag the ground from conducting to resistive and watch the current. Then lengthen the line and see whether the current keeps rising.
ctl.b: How fast the field changes
ctl.g: Resistivity of the rock below
ctl.l: Length of the line
cv.aria: Line length along the bottom and current up the side; the curve climbs steeply and then levels off, the dot is your setting, and the dashed line marks 50 amps
cv.x: Length of the line (km)
cv.y: Current (A)
cv.line: 50 A: take care
cv.max: Limit for any length
read.e: Electric field at the ground
read.i: Current in the line
read.m: Limit for an endless line
read.v: Voltage from end to end
say.low: Most transformers would hardly notice this.
say.mid: The same order as at British substations in May 2024: 14 A at most measured, 68 A at most modelled, and nobody lost power.
say.high: Over 50 A. <em>A transformer that carries this much in each phase can overheat and upset the grid, and operators have to act.</em>
:::

For the same magnetic change, the worse the rock conducts, the stronger the electric field. In the 1989 storm the one-minute peak was 21.66 V/km in Maine and under 0.02 in Idaho, a thousandfold difference <span class="ab">abstract only</span>. Quebec had both kinds of bad luck: it sits on old, poorly conducting rock, and it is close to the auroral zone. A longer line does not mean ever more current. Its resistance grows with its length, and the current levels off.

The model has one line, one kind of ground and one steady change lasting two minutes. The line resistance is an average for the Irish grid at 220 to 400 kV, and the resistance at each end is a commonly used estimate. Lines at higher voltage, like Quebec's, have less resistance per kilometre, so the same field would drive a larger current. A real grid has hundreds of lines sharing the current over uneven ground, and each line has three phases. So the model shows what makes things worse; it cannot grade a particular line, and its 50 A mark is only a guide. {#p.lab8}

### May 2024: a real test {#h.may .sub3}

It was the strongest storm in two decades. By size, one like it is expected about once in 12.5 years; by duration, once in 41 <span class="ab">abstract only</span>. What happened? {#p.may}

- **Power:** Britain had no blackout. The largest stray current measured was 14 A, and a model put it as high as 68 A elsewhere. New Zealand switched out lines in advance, measured 113 A, and had no blackout either. {#m1}
- **Satellites:** the upper air heated up and swelled. A model puts it at about six times its usual density in places 400 km up, and drag rose. In one day nearly 5,000 satellites adjusted their orbits, against about 300 normally. {#m2}
- **Navigation:** in parts of the Americas, satellite positions were off by about 60 metres. American farmers were in the middle of planting, and tractors steered by GPS had to stop. The loss was put at about 500 million dollars. ([[how-gps-finds-you#ch5|How the charged layer of the upper air slows GPS signals]]) {#m3}
- **Radio:** short-wave links failed, and some flights took routes farther south. {#m4}

A storm need not be big to do harm. In February 2022 a minor one cost 38 of 49 newly launched Starlink satellites. They were still very low, the drag suddenly rose, and they could not climb out <span class="ab">abstract only</span>.

### Could the storm of 1859 happen again? {#h.odds .sub3}

The **Carrington Event** of 1859 is the largest storm on record. Auroras were seen as far south as Panama, telegraph equipment threw sparks, and some lines went dead. What are the odds of another? Expert answers differ widely.

::: diagram dg-odds keys=dg.odds
cap: Fig. 8  Estimates of the chance of a Carrington-class storm in any ten years, in per cent, drawn to scale. Thin lines are the authors' 95% ranges; Riley 2012 gave a single number. The papers use different methods, and perhaps different thresholds.
aria: Four rows. Riley 2012, 12%; Riley and Love 2017, first curve 10.3%, range 0.9 to 18.7; second curve 3.0%, range 0.6 to 9.0; Moriña and others 2019, 0.9%, range 0.46 to 1.88.
a: Riley 2012
b: Riley and Love 2017, curve 1
c: Same paper, curve 2
d: Moriña and others 2019
x: Chance in ten years (%)
:::

Riley in 2012 and Moriña in 2019 set the same bar: a storm index, Dst, below −850 nT (May 2024 reached about −412). One got 12%, the other 0.9%. Why more than ten times apart? (I read the main parts of the 2019 paper; the other two are <span class="ab">abstract only</span>.) {#p.why}

- **They have to go beyond anything on record.** Hourly Dst values start in 1957 and include nothing as big as Carrington, so a curve has to be extended past the data. Some curves have a fat tail and some a thin one: in the 2017 paper a different curve turns 10.3% into 3.0%. {#w1}
- **Do storms come evenly?** The 2012 method assumes the same chance every year. The 2019 paper found that storms come in clusters, so the longer the quiet lasts, the smaller the chance for the next year. {#w2}
- **How strong was 1859?** Nobody measured its Dst. An early estimate was −1,760 nT, and with that bar the 2019 method gives a chance of almost nothing. {#w3}

In 2025 Riley and a colleague tried again, allowing for the strength of the solar cycle. Between the weakest and the strongest cycles the chance differs more than a hundredfold, and for the next ten years it comes out notably lower than the whole record suggests <span class="ab">abstract only</span>. So, as of 2026, an honest answer is: **somewhere from about 1% to somewhat over 10% in ten years, and the experts have not agreed** <span class="tag di">Disputed</span>. That is neither "any day now" nor "never". {#p.odds}

A NOAA page for the public says about once in 500 years, which is roughly 2% in ten years. In 2025 the UK government put the chance of "severe space weather" within five years at 5 to 25%, but "severe" and "Carrington-class" are different yardsticks and cannot be compared directly.

**How bad it would be is argued over too.** <span class="tag di">Disputed</span> {#p.harm}

- An article from NOAA quotes an estimate that 20 to 40 million people in the United States could face a long blackout, from 16 days to one or two years. {#h1}
- The body that oversees reliability of the North American grid disagreed in 2012 that large numbers of transformers would fail. It judged voltage collapse to be the most likely worst case, with recovery in hours to days. Older transformers could be damaged, though, and replacing one takes months. {#h2}
- A 2026 report by the UK's National Audit Office, using a "reasonable worst case", describes local power cuts of up to a day, or several months where transformers are damaged, and widespread disruption to flights for weeks. {#h3}

My own reading: this is a rare but real risk, and it belongs on the same list as large earthquakes and major blackouts. There is no need for fear, and no case for ignoring it. Grid operators can prepare, as New Zealand did in 2024, and that last firm warning of under an hour in Chapter 7 is meant for them. [[how-electricity-reaches-you#ch10|How a blackout unfolds]] is covered in another essay. For you, what you would keep for an ordinary power cut will do: water, batteries, a little cash. {.take}

## Who discovered what causes the northern lights? {#ch9}

::: strings
toc: Who worked it out?
:::

People have recorded auroras for nearly three thousand years, but the mechanism has been understood for less than seventy. The answer lay tens of thousands of kilometres away, and only spacecraft could go and look. {.law}

::: diagram dg-history keys=dg.history
cap: Fig. 9  From records to an explanation. The spacing is not to scale.
aria: A vertical timeline from the five-coloured light of the Bamboo Annals in the 10th century BCE, through Assyrian tablets, the Song dynasty history, the green line measured in 1868, Birkeland's currents in 1903, oxygen identified in 1925, reconnection in 1961 and currents mapped by satellite in 1973, to one observed order of events in 2008.
y1: 10th c. BCE
e1: China: "five-coloured light"
y2: 7th c. BCE
e2: Assyria: possible auroras
y3: 960–1279
e3: Many reports, Song history
y4: 1868
e4: Ångström measures the green
y5: 1903
e5: Birkeland: currents from space
y6: 1925
e6: In the lab: it is oxygen
y7: 1961
e7: Dungey: lines snap and rejoin
y8: 1973
e8: Satellite maps the currents
y9: 2008
e9: One case: tail, then light
:::

The Bamboo Annals, a Chinese chronicle, mention a "five-coloured light" in the northern sky one night near the end of King Zhao's reign. A 2022 study argues that this may be the oldest surviving record of an aurora, from 977 or 957 BCE. The magnetic pole was then about 15 degrees closer to China than it is now, so auroras were far easier to see there. It is still only a **candidate**: one sentence, no drawing, and no second account to check it against. The sentence itself is shaky too. The original manuscript was lost, turned up again in the 3rd century CE and was lost once more in the Song dynasty, and one version printed in the 16th century has a comet instead. The authors argue that this was not the original wording. (I could not read the paper and rely on the release from Nagoya University, where one of them works.)

Assyrian clay tablets of the 7th century BCE hold three reports that may be auroras. Song dynasty officials watched the sky as a matter of duty, and their history yields a whole series of sunspots and auroras <span class="ab">abstracts only for both</span>. These old books are still useful. Modern instruments have watched only a few solar cycles, and for larger storms we have to look in chronicles.

**What makes the green light was a riddle for more than fifty years.** Anders Ångström measured its wavelength in 1868, and no known gas gave off that colour. In 1923 Lars Vegard in Norway proposed frozen grains of nitrogen high in the air. In 1925 John McLennan in Canada and his student Gordon Shrum produced the same green light in the laboratory, and the answer was oxygen <span class="ab">abstract only</span>. You met the reason in Chapter 2: air at the ground is too dense, and this light never gets out.

**Where the current comes from took even longer.** Kristian Birkeland, also in Norway, put a small magnetised ball in a vacuum chamber and fired a beam of electrons at it, and the electrons were steered to the regions around its poles. In 1903, from magnetic records on the ground, he argued that currents flow down along field lines from space and back out again. Many disagreed and kept the currents circling within the upper air. From 1966 there were signs of them in satellite magnetic readings, and in 1973 the US Navy's Triad satellite traced the full pattern. Today they are called **Birkeland currents**.

He was not right about everything. He thought the electrons came straight from the Sun, with no stop in a magnetic tail. {.take}

## Do other planets have auroras? And what is still unknown (2026)? {#ch10}

::: strings
toc: Other planets, open questions
:::

Wherever charged particles hit an atmosphere there can be auroras. A different magnetic field means a different engine. {.law}

::: diagram dg-planets keys=dg.planets
cap: Fig. 10  Three engines for an aurora. Schematic; sizes are not to scale.
aria: Three rows. Earth: the solar wind stretches a tail. Jupiter: volcanoes on its moon Io supply material. Mars: no global field, so particles hit the air directly.
e: Earth
e2: The solar wind charges a tail
j: Jupiter
j2: Io's volcanoes supply material
m: Mars
m2: No global field: a direct hit
:::

- **Jupiter's** auroras are hundreds of times brighter than ours. Besides the solar wind, some of their material comes from the moon Io, whose volcanoes throw out matter that Jupiter's field captures and accelerates. So they do not depend on the solar wind alone. {#j1}
- **Mars** has no global magnetic field, so there is no funnel of the kind in that picture, and particles can hit its air directly. In a study published in 2025, the Perseverance rover caught a green glow in the sky from the ground, and this too was oxygen <span class="ab">abstract only</span>. {#j2}
- **Neptune's** auroras are harder to find. A 2025 paper reported infrared ones, seen by the Webb telescope <span class="ab">abstract only</span>. {#j3}

Why the Solar System has such different kinds of planet is the subject of [[how-the-solar-system-formed|another essay]].

### What we still don't know {#h.open .sub3}

- **What trips the tail?** Does it snap far away first, or become unstable close in? Perhaps both happen. SMILE, a joint Chinese and European spacecraft, was launched on 19 May 2026. It has sent back its first ultraviolet film of a substorm and can watch the whole ring for up to 45 hours at a stretch, which is what it takes to see the order of events. {#o1}
- **How does the front door open?** Two American spacecraft called TRACERS, launched in 2025, fly through the polar cusps again and again. The first results, announced in October 2026, are only a beginning. {#o2}
- **Why are auroral arcs so thin?** Alfvén waves are a good lead for their power supply, and waves have been seen pushing electrons in the laboratory too <span class="ab">abstract only</span>. But there is no agreed answer to why the light gathers into such narrow bands. {#o3}
- **What is STEVE?** It is a long, thin band of light that amateur photographers caught first and scientists noticed later. A satellite that happened to cross one saw no clear link with falling particles, so it may not be an aurora at all <span class="ab">abstract only</span>. {#o4}
- **Can we tell which way a cloud's field points when it leaves the Sun?** If so, the one-hour warning of Chapter 7 would become a day or two. That would be the most useful answer of all, and nobody can do it yet. {#o5}

This chapter was written in December 2026 and will be the first to go out of date. SMILE has only just begun its scientific work. {.take}

## How can you see the northern lights? {#ch11}

::: strings
toc: How can you see them?
:::

Choose the magnetic latitude and the month first, then wait for dark and clear skies, and only then look at Kp. {.law}

{.qs}
- **Choose the place by magnetic latitude.** Around 65° (Tromsø, Fairbanks, Yellowknife) you need no storm; Kp 1 or 2 is enough. Mohe needs at least Kp {=ch6.mohe}, and then only low in the north. Go back to the lab in Chapter 6 and pick the city nearest you. {#q1}
- **Choose the season by darkness.** In the far north it never gets dark in summer. Storms are a little more likely around the equinoxes in March and September. The best hours are around midnight, from about 10 pm to 2 am. {#q2}
- **Avoid three things:** cloud, a full Moon and city lights. Cloud is the worst, because the aurora is above it. {#q3}
- **On the night, trust only live data.** Open NOAA's 30-minute aurora forecast. It takes the wind measured at L1 and works out the ring for the next 30 to 90 minutes. If the field has turned south, go out. {#q4}
- **If you see one quiet arc, don't leave yet.** As Chapter 5 showed, the tail fills up before it lets go, often with several hours between bursts. A quiet arc may be the tail charging. {#q5}
- **Point a camera towards the pole and expose for a few seconds.** A camera picks up faint auroras before your eyes do. A red photograph of a sky that looks dark to you is quite normal. {#q6}
- **When you read "solar storm heading for Earth", ask three things.** What level is it? (G1 comes about 900 days in a cycle.) Has the cloud arrived, and does its field point south? Is the story about auroras, or are power grids and flights really affected? {#q7}

Next time you see the picture of particles pouring in at the poles, you can add the missing step: they go around first, stretch out a tail, fill it, and come back from behind. {#p.last}

In one sentence: the solar wind stretches and charges the Earth's magnetic tail, the tail lets go and drives electrons into the upper air, and the air lights up; when it lets go too hard, long power lines on the ground suffer as well. {#sum .sum}

::: footer
**Sources.** Overview and watching: NOAA Space Weather Prediction Center (aurora tutorial, aurora, viewing tips, storm scales, coronal mass ejections, solar wind, Kp, 30-minute forecast); D. Stern's magnetosphere pages at NASA Goddard; British Geological Survey (magnetic poles). Colours: D. Whiter et al. (2023), read in part; a second set of red-light rates from an atomic data table in Astronomy & Astrophysics (2025), from a search extract; X. Fang et al. (2010), abstract, with coefficients from the public pyeppaurora code; rate tables in S. Solomon and V. Abreu (1989); L. Piper et al. (1981), from a search extract. The tail: J. Dungey (1961); V. Angelopoulos et al. (2008); R. Torbert et al. (2018); S. Morley et al. (2007), read in part; M. Freeman and S. Morley (2004); N. Partamies et al. (2008); S. Tian et al. (2026), from summaries by the THEMIS team and NASA; ESA's Cluster pages. The ring: J. Carbary (2005); H. Hayakawa et al. (2025), read in part. Cycle and forecasts: SIDC, Belgium; C. Kay et al. (2024); P. Riley et al. (2018), author's version; a poster by N. Leftridge and R. Steenburgh (data for 2012 to 2021, preliminary); N. Gopalswamy et al. (2005), on the storms of October 2003, read in part; J. Čalogović et al. (2021) and M. Dumbović et al. (2018), read in part; NOAA's verification tables (2013); a UK Met Office check (2018), read in part; NOAA's Space Weather Prediction Center and NESDIS (SOLAR-1). History of Kp: GFZ, Germany. Storms: D. Boteler (2019); NERC (2012), read in part; J. Love et al. (2022); a report on the UK impacts of the May 2024 storm (2025); S. Elvidge and D. Themens (2025); S. Blake et al. (2016), read in part; T. Dang et al. and M. Hapgood et al. (2022); NOAA NESDIS; UK National Audit Office (2026), read in part. Odds: P. Riley (2012); P. Riley and J. Love (2017); D. Moriña et al. (2019), read in part; P. Riley and M. Ben-Nun (2025). History: Nagoya University's release on M. van der Sluijs and H. Hayakawa (2022); NASA and APL accounts of the Triad satellite (the latter from a search extract); H. Hayakawa et al. (2015, 2019); A. Egeland and W. Burke (2019), read in part; H. Kragh (2009). Planets and the frontier: Webb news pages from NASA and ESA; E. Knutsen et al. (2025); H. Melin et al. (2025); B. Gallardo-Lacourt et al. (2018); J. Schroeder et al. (2021); ESA (SMILE); NASA (TRACERS). Sightings in China: Xinhua, Global Times. For papers without a note I read only the abstract. The full list with links is in BRIEF.md in this page's source folder.

**Models.** Chapter 2: a published formula for how electrons deposit energy, in one air profile from the NRLMSIS 2.1 model (15 January 2024, 22:00 UT, 67° N). Chapter 4: a magnetic mirror in a dipole field, checked in the tests by solving the full equation of motion. Chapter 5: the minimal substorm model, rebuilt from the description in Morley et al. (2007); the gusts are my own setting. Chapter 6: NOAA's 66 minus 2 times Kp, plus lines of sight over a round Earth, with magnetic latitudes in AACGM coordinates. Chapter 7: a drag-based model with the settings of a published calculation; "Just swept" is fitted to 1859. Chapter 8: the plane-wave formula for uniform ground and a single line, with average resistances from the Irish grid.

Written by Claude Code (claude-opus-5-6) and checked against the sources above while writing. A separate Claude Code agent (claude-opus-5-6) reviewed it independently: it read both languages in full, recomputed key numbers in all six models and rechecked the sources on the odds, the forecasts, the new spacecraft and the ancient records. It did not recheck every value, and no space physicist has reviewed the page.
:::

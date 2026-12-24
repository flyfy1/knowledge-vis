---
lang: en
title: The Life Cycle of a Star: How Stars Are Born, Live and Die · A Hands-on Essay
desc: A star is gravity held off by hot gas. When the fuel runs out, its mass decides the ending: white dwarf, neutron star or black hole. With five working models.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.msun: {v} Suns
u.lsun: {v} × Sun
u.mlsun: {v} million Suns
u.k: {v} K
u.cm3: {v} /cm³
u.big: {v} billion yr
u.mid: {v} million yr
u.small: {v} yr
u.km: {v} km
u.tcm: {v} t/cm³
u.day: {v} days
never: never
none: no such star
off: off the chart
:::

# The Life Cycle of a Star: How Stars Live and Die {#hero}

::: strings
kicker: Earth & Space · Astronomy · A hands-on essay
:::

Gravity never takes a day off.<br>What holds a star up, and what happens when that runs out? {.sub}

**A star is a ball of gas that its own gravity is always trying to crush, and the pressure of the hot gas inside pushes back.** Fusion replaces the heat that leaks away as starlight, so the balance can last for millions or billions of years. When the fuel runs out, the star shrinks until something else holds it up. For a star like the Sun that is the pressure of packed electrons, and it ends as a white dwarf. The cores of the heaviest stars collapse further, into a neutron star or a black hole. Which ending a star gets depends mostly on one number: the mass it was born with. Chapters 1 and 2 build a star and show why it is so steady. Chapters 3 and 4 explain why heavy stars die young, and how a single diagram lets us read ages. Chapters 5 to 8 follow the two endings. Chapter 9 traces the elements in your body, Chapter 10 looks at what is still unknown, and Chapter 11 is for the next clear night. {.lead}

This essay was written by an AI. The numbers in the models are computed live by code on this page, and the dates, masses and temperatures were checked against the sources listed at the end. Each chapter closes by saying what its model leaves out. Two things are worth having first: how colour goes with temperature, in [[blackbody-radiation#step2|the lesson on blackbody radiation]], and why moving things orbit, in [[gravity-orbits#step1|the lesson on gravity and orbits]]. {.note}

## How are stars formed? A cold cloud that cannot hold itself up {#ch1}

::: strings
toc: How are stars formed?
:::

Gas pressure pushes a cloud apart; gravity pulls it together. The colder, denser and heavier the cloud, the more likely gravity is to win. {.law}

The space between the stars is not empty. Here and there it holds huge, dark clouds, mostly of hydrogen, at only 10 to 20 degrees above absolute zero. The largest contain more than a million times the mass of the Sun.

Two effects compete inside such a cloud. Every gas is made of particles flying about, and the hotter the gas, the faster they fly (see [[kinetic-theory#step1|what temperature is]]). When they hit something they push it, and all those pushes together are **pressure**. Left alone, a gas spreads out, like the smell of coffee across a kitchen. At the same time every particle attracts every other by gravity. In a kitchen that pull is far too weak to notice. In a cloud with the mass of the Sun, it is not.

Why does more mass help gravity? Double the amount of gas at the same temperature and density, and each particle moves just as fast as before, but it is now pulled by twice as much stuff. Past a certain mass, called the **Jeans mass**, the pull wins. For the setting the model below starts with, a small dense knot at 10 K, that point is about {=ch1.mc} times the mass of the Sun.

::: diagram dg-birth keys=dg.birth
cap: Fig. 1  From cloud to star. Rotation matters: a shrinking cloud spins faster, like a skater pulling in the arms, so some of the gas settles into a disc. Planets form there. Schematic, not to scale.
aria: Four stages. A cloud of scattered dots; a dense knot with arrows pointing inwards; a glowing ball with a flat disc round it and jets above and below; a shining star.
s1: cold, dark cloud
s2: a dense knot falls in
s3: protostar and disc
s4: a star
:::

::: lab ch1-model
model.title: Will this cloud collapse?
model.how: Change the mass, the temperature and the density. Then drag “moment” to play the story. The dashed line is what would happen with no gas pressure at all.
ctl.m: Mass of the cloud
ctl.t: Temperature
ctl.n: Hydrogen molecules per cm³
ctl.s: Moment
cv.aria: Left, a cloud that shrinks or swells with time. Right, its radius against time, compared with free fall
cv.x: time ÷ free-fall time
cv.y: radius ÷ starting radius
cv.gas: this cloud
cv.free: gravity only
read.mc: Mass needed to collapse
read.a: Gas push ÷ gravity, at the start
read.f: Free-fall time
read.e: Shrinks to 1% after
say.fall: {m} times the Sun’s mass is above the {mc} needed. <em>Gravity wins.</em> Shrinking makes gravity stronger faster than it makes the pressure stronger, so there is no stopping point.
say.fly: {m} times the Sun’s mass is below the {mc} needed. <em>The gas pushes itself apart.</em> Make it colder, denser or heavier.
:::

Try making the cloud warmer: at 30 K the same knot needs {=ch1.mc30} solar masses. Cold is what makes star birth possible.

The model keeps the temperature fixed, and at first that is realistic. Falling gas heats up, but while the cloud is thin the heat escapes as infrared light. Once the centre is thick enough to trap its own light, it stays hot, the pressure climbs, and the free fall ends. What remains is a **protostar**. It keeps shrinking slowly, and it keeps getting hotter in the middle. At around 12 million degrees, hydrogen begins to fuse into helium fast enough to replace the light that leaks away. Now it is a star. A massive one gets there within a million years; a small one takes tens of millions.

Not every knot makes it. Below about 0.075 solar masses, the shrinking stops before the centre is hot enough. The result is a **brown dwarf**, which glows for a while and then fades.

Real clouds are not smooth, still balls. They swirl, carry magnetic fields, are squeezed by their surroundings, and usually break into many pieces at once. The threshold also depends on how you define it: textbook versions of the Jeans mass differ from this one by a factor of a few. Read it as “about this much”. For how the leftover gas and dust became a disc and then planets, see [[how-the-solar-system-formed#ch2|How Did the Solar System Form?, chapter 2]]. {.take}

## What holds a star up? Gravity in, pressure out {#ch2}

::: strings
toc: What holds a star up?
:::

At every depth, the pressure of the hot gas carries the weight of everything above it. If the balance slips, the star puts itself right. {.law}

Dive to the bottom of a pool and your ears hurt, because the water down there is holding up all the water above. A star is the same. Each layer rests on the layer beneath, so the pressure has to rise steadily towards the centre. This is called **hydrostatic equilibrium**.

In an ordinary gas, high pressure takes either high density or high temperature. Knowing only the Sun’s mass and radius, a one-line estimate puts the centre at about {=ch2.tc} million degrees. Detailed solar models say 15.7 million. So the Sun would be that hot inside even if nobody had heard of fusion. Its weight demands it.

::: diagram dg-balance keys=dg.balance
cap: Fig. 2  One layer inside a star. The inner layers push outwards on it harder than the outer layers push inwards, and the difference carries the layer’s weight. Schematic, not to scale.
aria: A star with one layer marked. Blue arrows point inwards for gravity and red arrows point outwards for pressure, all the way round.
core: hot centre
in: weight, pulling inwards
out: pressure, pushing outwards
:::

Now something odd. A star shines, so it loses energy. You might expect it to cool. A star with no fuel does the opposite: it shrinks, and **it gets hotter**. A satellite brushing the upper atmosphere behaves the same way. It loses energy, drops to a lower orbit, and there it moves faster. Falling releases gravitational energy; about half is radiated away, and the other half ends up as faster motion, which in a gas means heat.

For the Sun this could go on for a while. Its stock would keep it shining for about {=ch2.tau} million years. Kelvin and Helmholtz proposed this source of sunlight in the nineteenth century. But the rocks on Earth are far older than that. Something must be paying the bill, and it is [[why-fusion-is-hard#ch1|fusion]]: four hydrogen nuclei become one helium nucleus that weighs {=ch7.eH}% less, and the missing mass leaves as energy.

Fusion is extremely sensitive to temperature, for reasons in [[why-fusion-is-hard#ch3|the essay on why fusion is hard]]. Near the Sun’s centre, the rate grows roughly as the fourth power of temperature. In heavier stars another chain takes over, which grows as about the seventeenth power. That sounds like a bomb. Try to set it off.

::: lab ch2-model
model.title: Try to upset a star
model.how: This star was in balance until we suddenly heated it by 10%. Watch it recover. Then try other disturbances, or change how well the fuel burns. Last, switch to a gas whose pressure ignores temperature.
mode.lbl: Gas inside
mode.gas: ordinary hot gas
mode.stiff: pressure ignores temperature
fuel.lbl: Fusion grows as
fuel.pp: T⁴
fuel.cno: T¹⁷
fuel.he: T⁴⁰
ctl.f: How well the fuel burns
ctl.k: Sudden temperature change
cv.aria: Three curves against time: temperature, radius and fusion power, as percentages of their balanced values
cv.x: time (million years)
cv.y: compared with balance
cv.t: temperature
cv.r: radius
cv.l: fusion power
read.t: Temperature at the end
read.r: Radius at the end
read.l: Fusion power at the end
read.w: Verdict
word.rest: in balance
word.heal: settles down
word.none: shrinks, heats up
word.run: runaway
word.fade: goes out
word.edge: on a knife edge
say.rest: Nothing has been disturbed. Fusion exactly replaces the light that escapes.
say.heal: The star settles again, at {t}% of its old temperature and {r}% of its old radius. <em>Too hot, so it swells; swelling cools it; the fusion eases off.</em>
say.none: With no fusion the star slowly shrinks and gets hotter. Its temperature doubles in about {dbl}.
say.run: The gas gets hotter but does not swell, so nothing cools it. <em>Fusion runs away after {at}.</em>
say.fade: A little too cool, and the fusion drops faster than the leak. The fire goes out.
say.edge: Nothing pulls it back and nothing pushes it further. A steeper fuel would tip it one way or the other.
:::

The bomb will not go off. Heat the gas and it expands, expansion cools it, and the fusion slows. This is **negative feedback**, the same idea as [[inverted-pendulum#step2|keeping a stick upright on your hand]], and the same trick that [[how-a-reactor-stays-critical#ch5|keeps a nuclear reactor steady]]. The steeper the fuel, the tighter the grip. Make the hydrogen burn twice as readily and the star grows by only {=ch2.dr}%, cools by {=ch2.dt}%, and shines as before.

Now choose “pressure ignores temperature” with T⁴⁰. The thermostat is gone, and five per cent is enough for a runaway. Such gas exists. It will matter in Chapters 5, 6 and 8.

This lab is my own illustration, not a solar model. The whole star is reduced to one size and one temperature, the leak of light is held constant in the ordinary gas, and the times are only a guide. The direction of each response is the reliable part. The Sun sends out particles as well as light; see [[what-causes-the-northern-lights#ch3|What Causes the Northern Lights?, chapter 3]]. {.take}

## Why do massive stars die young? {#ch3}

::: strings
toc: Why do massive stars die young?
:::

A heavier star has more fuel, but it spends it much faster. Ten times the mass means a life hundreds of times shorter. {.law}

Think of two households. One has ten times the savings of the other and spends thousands of times as much. The rich one is broke first.

Savings first. A star’s fuel is its hydrogen, so ten times the mass means about ten times the fuel. For the Sun, burning about a tenth of its mass at the present rate gives about {=ch3.simple} billion years, which is close to the detailed answer.

Now spending. Light made at the centre cannot simply walk out. It is absorbed and sent off in a new direction over and over again, and only slowly leaks to the surface. How fast it leaks, more than how fast fusion could go, sets a star’s brightness. The argument takes three steps.

- **Temperature.** More weight needs more pressure. For the same type of gas, the central temperature goes as mass divided by radius. {#s1}
- **Light in store.** The light held in each cubic metre goes as the fourth power of temperature ([[blackbody-radiation#step3|the same law as for a glowing surface]]), and the volume as the radius cubed. {#s2}
- **Leak time.** More gas in the way slows the light down; a bigger surface to leave through speeds it up. For the same transparency, the time goes as mass divided by radius. {#s3}

Divide the store by the leak time and the radius cancels. What is left is **brightness grows as the cube of the mass**. This is a sketch. It assumes that all the gas is equally see-through, and that the gas, not the light itself, supplies the pressure. Real stars come closest to it between about 5 and 20 solar masses. Nearer the Sun’s mass the rise is steeper, so between newborn stars of 1 and 10 solar masses the published models used in Chapter 4 give about {=ch3.lratio} times the brightness, not the {=ch3.cube} of a cube.

So where does fusion come in? It follows. If fusion were too weak to cover the leak, the star would shrink and heat up until it did. The leak sets the bill; fusion pays it.

::: diagram dg-life keys=dg.life
cap: Fig. 3  How long stars burn hydrogen in the core. The bars are on a logarithmic scale: each equal step to the right multiplies the time by the same number. Rounded values from the published formulas used in Chapter 4. The dashed line is the age of the universe, 13.8 billion years.
aria: Five horizontal bars. A star of 40 solar masses lasts five million years, 15 lasts thirteen million, 3 lasts 380 million, 1 lasts eleven billion, and 0.5 lasts 130 billion, past the line for the age of the universe.
m1: 40 Suns
m2: 15 Suns
m3: 3 Suns
m4: 1 Sun
m5: 0.5 Suns
v1: 5 million years
v2: 13 million
v3: 380 million
v4: 11 billion
v5: 130 billion
now: age of the universe
:::

Look at the bottom bar. Stars that light live far longer than the universe has existed. No red dwarf has ever died of old age. At the other end, a star of 40 Suns lives and dies while its neighbours are still being born.

The cube law is not exact. The gas in lighter stars is cooler and blocks light better, so near the Sun’s mass brightness climbs roughly as the fourth or fifth power. In the heaviest stars light itself carries much of the weight, and brightness climbs more slowly, closer to the square. Lifetimes also differ between models. For a star of one solar mass the fits used here give {=ch3.t1} billion years, and for 10 solar masses {=ch3.t10} million; a set of models from Geneva gives about 8.5 billion for one solar mass. {.take}

## How do you read the Hertzsprung–Russell diagram? {#ch4}

::: strings
toc: How do you read an H–R diagram?
:::

Plot stars by temperature and brightness and they fall into groups. The groups are not families of stars. They are the stages where stars spend their time. {.law}

You arrive in a strange town and have one day to find out how people live. You cannot follow anyone from birth to death, but you can look at everybody at once: many adults, some children, few newborns. From that you can work out how long each stage lasts. Astronomers have the same problem and the same solution.

Two things can be measured for a star. Its colour gives its surface temperature. Its brightness, once the distance is known, gives its **luminosity**: the total light it sends out each second. Ejnar Hertzsprung in 1911 and Henry Norris Russell in 1913 plotted one against the other. The dots did not scatter at random.

::: diagram dg-hr keys=dg.hr
cap: Fig. 4  Map of the Hertzsprung–Russell diagram. Temperature runs backwards, hot on the left. The positions are approximate.
aria: A diagram with surface temperature decreasing to the right and luminosity increasing upwards. A diagonal band, the main sequence, runs from hot and bright to cool and faint, with the Sun on it. Red giants are at upper right, supergiants along the top, and white dwarfs at lower left.
ms: main sequence
sun: Sun
giant: giants
sup: supergiants
wd: white dwarfs
hot: hot, blue
cool: cool, red
x: surface temperature
y: luminosity
:::

About nine stars in ten lie on one diagonal band, the **main sequence**. These are the stars burning hydrogen in the core, and their place along the band is set by mass: heavy ones top left, light ones bottom right. The band is crowded because this stage takes up about nine tenths of a star’s active life.

Off the band, size gives the game away. Each square metre of surface shines according to its temperature, so a star that is cool **and** very bright must be enormous: a **giant**. One that is hot and yet faint must be tiny: a **white dwarf**. Roughly one star in ten is a white dwarf, and fewer than one in a hundred is a giant.

Now a useful trick. The stars in a cluster were born at about the same time from the same cloud. Heavy ones leave the band first, so the band burns down from the top like a candle. The point it has reached is the **turn-off**, and it tells you the cluster’s age.

::: lab ch4-model
model.title: Watch a cluster grow old, then date one
model.how: First drag the age and watch the band shorten. Then switch to “date a mystery cluster”: the dots stay put, and you slide the gold line until its corner sits where the dots turn off.
mode.lbl: Mode
mode.watch: watch one age
mode.date: date a mystery cluster
ctl.a: Age
btn.show: Check my answer
btn.next: Another cluster
cv.aria: Hertzsprung–Russell diagram of 1,200 model stars with a gold line for stars of the chosen age and a ring at the turn-off
cv.x: surface temperature (K), hot on the left
cv.y: luminosity (Sun = 1)
cv.to: turn-off
read.m: Mass at the turn-off
read.t: Its temperature
read.l: Its luminosity
read.w: White dwarfs so far
say.young: Very young. Every star up to {m} solar masses is still burning hydrogen. The hottest and brightest are first to go.
say.mid: Stars above {m} solar masses have left the band. Most of them are white dwarfs now, at lower left.
say.old: An old cluster. The turn-off is down at {m} solar masses, and a row of red giants climbs up and to the right.
say.ask: Slide the line until its bend matches the dots. Your line now says {g}.
say.hit: <em>Good reading.</em> The stars were made with an age of {a}; your line says {g}.
say.miss: Not yet. The stars were made with an age of {a}; your line says {g}. Look at the top end of the band.
:::

The method works on the real sky. By fitting model lines to data from the Gaia satellite, astronomers put the Pleiades at about 110 million years, the Hyades at about 800 million, and the cluster M67 at about 3.5 billion. In the model, those ages match turn-offs at {=ch4.m110}, {=ch4.m800} and {=ch4.m3500} solar masses.

The lines use published formulas fitted to detailed stellar models with roughly the Sun’s share of heavy elements. The cluster itself is made up, with some scatter added. Three things are left out: pairs of stars that look like one, the helium-burning stage and everything after it, and stars above 8 solar masses once they leave the band. The times at which white dwarfs appear are within 20% of independent models for birth masses of 2.5 to 7 Suns, but near 1.8 Suns they may be about 30% late. For real clusters, rotation and mixing inside stars also shift the ages. For the Pleiades, published values run from 75 to 150 million years. {.take}

## What happens when a star runs out of hydrogen? The red giant {#ch5}

::: strings
toc: What makes a red giant?
:::

When the hydrogen in the core is gone, the core shrinks and heats up while the outside swells and cools. The star becomes brighter and redder at once. {.law}

After some ten billion years, the centre of a star like the Sun is helium. Helium nuclei carry twice the charge of hydrogen nuclei, so they repel each other harder and need far more heat to fuse. At this temperature the core is just ash. It makes no energy, but it still leaks heat, and Chapter 2 told us what a star does then: it shrinks and gets hotter.

The heat reaches the layer around the core, where there is still fresh hydrogen. That layer lights up. Because it sits on a small, dense, heavy core, it is squeezed hard and burns fiercely, faster than the whole core did before. The star’s total output climbs, eventually to thousands of times today’s Sun.

::: diagram dg-giant keys=dg.giant
cap: Fig. 5  The same star before and after. As a red giant it can be a couple of hundred times its old width, yet its core is still tiny. The core is drawn far too big here; at true scale it would be invisible. Not to scale.
aria: On the left a small yellow star with a small burning core. On the right a huge reddish globe with a tiny inert core wrapped in a thin burning shell.
now: today
then: red giant
core: helium core, shrinking
shell: thin shell burning hydrogen
env: huge, cool, very thin outer layers
:::

Meanwhile the outer layers swell enormously. The light is spread over a much larger surface, so each square metre can be cooler: the star turns orange-red. That is a **red giant**. In summer you can see one with your own eyes: Arcturus, or in winter Aldebaran, 45 times as wide as the Sun and over 400 times as bright.

**Why** does the outside swell when the inside shrinks? Stellar models all show it, and it follows from the full set of equations, but there is still no short explanation that everyone accepts. The usual one is that “the extra heat puffs it up”. In 2024 two researchers argued from computer experiments that this does not work, and that the pressure at the edge of the burning shell is what counts. Other specialists defend a different version, in which the outer layers turn opaque and trap heat.

The core keeps shrinking until it reaches about 100 million degrees. Then three helium nuclei can join to make carbon, at a rate that grows as roughly the fortieth power of the temperature. In stars between about 0.8 and 2 solar masses, the core is by now so dense that its pressure hardly depends on temperature. (The next chapter explains how that is possible.) You tried this combination in the lab of Chapter 2: the thermostat is off. The helium ignites in a runaway, the **helium flash**. From outside you would see nothing special. The energy goes into loosening the core until it is an ordinary gas again, and then the thermostat works once more.

After that the star burns helium quietly for about 100 million years, a hundredth of its hydrogen-burning life. Then the helium runs out too, and the star swells for a second time.

These numbers are for a star about as heavy as the Sun. Heavier stars light helium gently, without a flash. The lightest never get hot enough to burn helium at all. {.take}

## What will happen to the Sun? The white dwarf {#ch6}

::: strings
toc: What will happen to the Sun?
:::

The Sun will not explode. It will swell, lose its outer layers, and leave a white dwarf: about half its mass in a ball the size of the Earth, held up by electrons that refuse to be packed closer. {.law}

::: diagram dg-sun keys=dg.sun
cap: Fig. 6  The Sun’s future in one published calculation (Schröder and Smith, 2008). Other models shift the dates by up to about a billion years. The rows are not evenly spaced in time.
aria: A vertical timeline. At zero the Sun forms. At 4.6 billion years, today. At 10 billion years its core hydrogen runs out. At 12.2 billion years it is a red giant at its largest. At 12.3 billion years a white dwarf remains.
a1: The Sun is born
b1: 70% of today’s brightness
a2: Today
b2: brightening 1% per 110 million yr
a3: Core hydrogen runs out
b3: 1.8 times as bright as now
a4: Red giant at its peak
b4: 256× as wide, 2,700× as bright
a5: White dwarf
b5: 0.54 of today’s mass, Earth-sized
unit: Age of the Sun, billions of years
:::

Life on Earth will run into trouble long before the end. In that calculation the Sun brightens by about 10% over the next billion years or so, enough to push the Earth out of the comfortable zone. No hurry: a billion years is longer than animals have existed.

Will the Earth be swallowed when the Sun swells? **This is still open.** The Sun will lose about a third of its mass as a giant, so its grip weakens and the planets drift outwards. At the same time the Earth raises tides in the swollen Sun, and those drag it inwards. The 2008 calculation has the tide winning. A 2026 study with an improved treatment of the tides finds that the Earth will probably escape. Its authors stress that this depends on how fast the Sun sheds its gas, which is still poorly known. And there is evidence of a planet of about two Earth masses circling a white dwarf, about twice as far out as the Earth is from the Sun. Some planets do seem to survive.

In the end the core is bare: carbon and oxygen, very hot, no longer burning. The gas thrown off may glow for a time as a “planetary nebula”, which has nothing to do with planets. Whether the Sun will make a good one is uncertain. So what holds up the core now?

### Pressure without heat {#h.deg .sub3}

In an atom, [[atomic-structure#step2|each layer holds only so many electrons]]. The rule behind that applies to electrons everywhere: at most two of them can share one state, meaning one particular way of moving. The rest must find another. There is a second rule, from [[why-atoms-stick-together#ch1|the essay on why atoms stick together]]: the smaller the space an electron is confined to, the faster it must move. Put them together. Pack a lot of electrons into a small ball and the slow states fill up first. The next electrons have to take faster ones, and the ones after that faster still. Squeeze the ball, and every state becomes faster.

::: diagram dg-squeeze keys=dg.squeeze
cap: Fig. 7  Two electrons to a level. In the narrow box the levels are further apart, so the same electrons have to move faster. They push harder on the walls, even at zero temperature. Schematic.
aria: A wide box and a narrow box each hold eight electrons, two on each of four levels. In the narrow box the levels are much higher.
e: energy
wide: roomy
tight: squeezed
:::

Fast particles push, whether or not anything is hot. This is **degeneracy pressure**. It depends on how tightly the electrons are packed and hardly at all on temperature. That is why the thermostat failed in the helium core. It is also why a white dwarf can cool for ever without shrinking.

It has a strange side. For a planet of rock, more mass means a bigger ball. For a white dwarf, more mass means a **smaller** one, because the electrons must be packed tighter to carry the extra weight.

::: lab ch6-model
model.title: Add mass to a white dwarf
model.how: Slide the mass up slowly and watch the size. Then switch off relativity, which means letting electrons go faster than light if they need to, and try again.
mode.lbl: Electrons
mode.rel: real: no faster than light
mode.nr: pretend there is no limit
ctl.m: Mass
cv.aria: Left, radius against mass for white dwarfs, with a curve that falls to zero at 1.46 solar masses. Right, the star drawn to scale next to the Earth
cv.x: mass (Sun = 1)
cv.y: radius (km)
cv.rel: real electrons
cv.nr: no speed limit
cv.sirius: Sirius B, measured
cv.earth: Earth
cv.star: this star
read.r: Radius
read.e: Compared with the Earth
read.d: Density at the centre
read.v: Speed of the fastest electrons there ÷ light
say.ok: A stable star {r} km in radius. Add mass and it gets smaller.
say.edge: Only {r} km, and shrinking fast. The electrons are close to the speed of light, and their push can barely keep up with gravity. <em>Nearly at the limit.</em>
say.gone: <em>There is no such star.</em> At this mass electrons cannot hold it at any size. It has to collapse or explode.
say.nr: With no speed limit there is a stable size for every mass, here {r} km. But Sirius B is not on this curve, and the electrons would have to break the speed limit.
:::

The curve is not only theory. Sirius, the brightest star in the night sky, has a white dwarf companion with 1.018 times the Sun’s mass. For that mass the model gives a radius of {=ch6.sir} km. The measured one is {=ch6.sirobs} km. Take relativity out and you would get {=ch6.sirnr}.

Why does the curve drop to zero? When you squeeze the star, gravity’s demand and the electrons’ push both grow. As long as the electrons are slow, their push grows faster than the demand, so there is always a size that works. When they get close to the speed of light, squeezing no longer speeds them up much. Then the push and the demand grow in exactly the same proportion, and **shrinking no longer helps**. Which one is larger then depends only on the mass: add mass, and the demand rises faster than the push. The borderline is the **Chandrasekhar limit**, {=ch6.mch} solar masses in this model and usually quoted as 1.4. Subrahmanyan Chandrasekhar worked on it on a voyage from India to England in 1930, and shared the Nobel Prize in 1983.

Below the limit, nothing more happens. The white dwarf cools and dims, over billions of years. A lump of it the size of a sugar cube has a mass of about {=ch6.cube} kilograms.

The model star is perfectly cold, does not rotate, and has two nuclear particles for each electron, as carbon and oxygen do. A different mix moves the limit a little. In real stars something else gives way just before it: electrons start being forced into the nuclei, or carbon begins to burn. {.take}

## Why do massive stars stop at iron? {#ch7}

::: strings
toc: Why do massive stars stop at iron?
:::

A massive star gets new fuel out of its ashes again and again, but each round yields less and goes faster. Iron yields nothing. {.law}

In a star with more than about eight times the Sun’s mass, the core is heavy enough to keep squeezing after helium. The same cycle repeats. The fuel runs out, the core shrinks, it gets hotter, and the ash of the last round becomes the fuel of the next: carbon, then neon, oxygen and silicon. Each old fuel goes on burning in a shell further out, so the star ends up in layers like an onion.

::: diagram dg-onion keys=dg.onion
cap: Fig. 8  Layers in a star of 25 solar masses shortly before the end, with how long each fuel lasted at the centre (calculation by Woosley, Heger and Weaver, 2002). The layers are not to scale: the inner ones together are tiny compared with the hydrogen envelope.
aria: Half circles nested like an onion, from hydrogen outside to iron in the middle. A list gives the times: hydrogen 6.7 million years, helium 840,000 years, carbon 520 years, neon 11 months, oxygen 5 months, silicon 18 hours, iron core none.
h: hydrogen
he: helium
c: carbon
ne: neon
o: oxygen
si: silicon
fe: iron
th: 6.7 million years
the: 840,000 years
tc: 520 years
tne: 11 months
to: 5 months
tsi: 18 hours
tfe: gives no energy
:::

Millions of years for the first round, less than a day for the last. Why the rush? There are two reasons.

First, there is less to gain. Hydrogen to helium turns {=ch7.eH}% of the mass into energy. Helium to carbon gives {=ch7.eHe}%, which is {=ch7.ratio} times less. Everything from helium all the way to the iron group adds up to only {=ch7.eRest}%.

Second, there is a new leak. Once carbon starts to burn, at close to a billion degrees, the core makes huge numbers of **neutrinos**, particles that pass through the star as if it were not there. They carry the energy straight out, without the long walk that slows light down. The core has to burn faster and faster just to stay in place.

Then it stops. In [[why-fusion-is-hard#ch1|the curve of binding energy]], the nuclei around iron and nickel sit at the very top: nothing is bound more tightly. (By a hair, nickel-62 is the highest of all. What the star mainly makes is nickel-56, which later decays to iron.) Joining lighter nuclei gives energy up to this point. Beyond it, fusion costs energy. An iron core is ash that cannot be lit.

But it weighs as much as ever, and all around it silicon is still burning and dropping more ash on top. What holds it up is the degeneracy pressure from the last chapter, and that has a limit.

The times are for one model star. Stars that spin fast, or lose much gas in winds, or have a close companion go through different sequences. More than 70% of the heaviest stars, those of type O, are expected to swap gas with a companion at some point. The borderline of eight solar masses is uncertain too, by about one either way. {.take}

## What is a supernova? A collapse that turns into an explosion {#ch8}

::: strings
toc: What is a supernova?
:::

When the iron core outgrows the limit it falls in within a second. What bounces back tears the star apart. What stays is a neutron star or a black hole. {.law}

An iron core about as big as the Earth passes the limit. Two things then make it worse. The heat is now so fierce that light itself breaks iron nuclei to pieces, which uses up heat. And electrons are squeezed into protons, making neutrons, so the very particles holding the core up disappear. The floor is gone. The core falls inwards at up to a quarter of the speed of light, and in less than a second it is a ball only tens of kilometres across.

::: diagram dg-collapse keys=dg.collapse
cap: Fig. 9  The last second. The outer layers of the star do not know yet that anything has happened. Not to scale.
aria: Three stages from top to bottom. An iron core; arrows pointing inwards as it falls; arrows pointing outwards from a tiny ball with a ring round it.
a1: The iron core gives way
b1: over the limit, about Earth-sized
c1: iron breaks up, electrons vanish
a2: Free fall
b2: up to a quarter of light speed
c2: over in less than a second
a3: Bounce
b3: neutrons resist being packed
c3: neutrinos take most of the energy
:::

At that density the neutrons themselves refuse to be packed closer, partly by the same rule as electrons and partly because nuclear forces turn repulsive at very short range. The fall stops dead, and the gas crashing down on top bounces. That sends a shock wave outwards.

The shock alone is not strong enough. In computer models it stalls. What gets it moving again seems to be the neutrinos. The new neutron star releases an enormous amount of gravitational energy, and about 99% of it leaves as neutrinos. A small part of that, caught by the gas behind the shock, is enough to blow the star apart. That is a **core-collapse supernova**.

The first half of this story was confirmed on 23 February 1987. A star exploded in the Large Magellanic Cloud, a small neighbour of our galaxy. Detectors deep underground in Japan, the United States and the Soviet Union caught about two dozen neutrinos, hours before the first light arrived. They had come straight from the core: it really had collapsed. How the blast then gets going is still being worked out.

### What keeps the wreck glowing {#h.tail .sub3}

A supernova fades, but for months it fades far too slowly for a cloud of gas that is expanding and cooling. Something keeps heating it. The explosion makes fresh nickel-56, which turns into cobalt-56 with a [[how-a-reactor-stays-critical#ch1|half-life]] of six days, and the cobalt turns into ordinary iron. If that is the heater, the light must halve in step with the cobalt. You can check it with real measurements.

::: lab ch8-model
model.title: What is powering supernova 1987A?
model.how: The blue dots are measured. Change the half-life of the radioactive fuel until the slope fits, then the amount of nickel until the height fits. Hollow dots are late points left out of the score.
ctl.m: Nickel-56 made
ctl.h: Half-life of the heater
ctl.g: let gamma rays escape as the debris thins
cv.aria: Light of supernova 1987A from day 100 to 820 on a logarithmic scale, with a model curve
cv.x: days after the explosion
cv.y: light (million Suns)
cv.model: model
cv.obs: SN 1987A, measured
read.r: Typical miss
read.l: Model light on day 200
read.s: Gamma rays caught on day 600
say.good: <em>A fit, to within about {pc}%.</em> The half-life of cobalt-56 in the laboratory is 77 days.
say.steep: The model fades too fast. The heater needs a longer half-life.
say.flat: The model fades too slowly. Try a shorter half-life, or let more gamma rays out.
say.bright: The slope is about right, but the model is too bright. Use less nickel.
say.dim: The slope is about right, but the model is too faint. Use more nickel.
:::

With gamma rays allowed to escape, the best fit is close to the 77 days measured for cobalt-56, with about 0.07 solar masses of nickel, as published studies found. That is roughly {=ch8.earths} Earth masses of iron, made in one explosion. The gamma rays that cobalt-56 gives off were detected as well.

### What stays behind {#h.ns .sub3}

If the collapse stops at neutrons, a **neutron star** remains. The heaviest one with a well-measured size, PSR J0740+6620, has 2.08 times the Sun’s mass and is about 25 kilometres across. One cubic centimetre of it holds about {=ch8.ns} million tonnes. In 1967 Jocelyn Bell, then a research student, found the first one by its radio pulses, one every 1.33728 seconds. It is called a **pulsar**, and it works like a lighthouse: a spinning star whose beam sweeps past us. In the middle of the Crab Nebula, where Chinese astronomers recorded a “guest star” in July 1054, sits a pulsar that turns 30 times a second.

If there is too much mass even for neutrons, nothing known can stop the fall. That is [[what-is-a-black-hole#ch1|a black hole]].

::: diagram dg-fate keys=dg.fate
cap: Fig. 10  Birth mass and ending, for single stars with about the Sun’s mix of elements. In the bars for neutron stars and black holes, a brighter colour means that more of the five versions of one set of calculations (Sukhbold and others, 2016) gave that ending. Above 55 solar masses only a few masses were calculated, and the bar shows their average. These are model results, not observations. The other borders fade where they are uncertain.
aria: Four horizontal bars over a logarithmic mass scale. Brown dwarfs lie below about 0.08 solar masses, white dwarfs up to about eight, neutron stars from about eight to fifteen, in patches up to about 28, and partly again above 55. Black holes appear in patches from fifteen, and almost everywhere from 22 to 25 and from 28 to 55.
bd: brown dwarf
wd: white dwarf
ns: neutron star
bh: black hole
x: mass at birth (Sun = 1)
:::

The borders in Fig. 10 are blurred for good reasons. Observed supernova progenitors put the lower edge at 8, give or take 1. Between white dwarfs and neutron stars there may be a narrow strip, around 9 to 10 solar masses, that collapses in a different way. An influential map of 2003 drew the line to black holes at about 25. The calculations behind Fig. 10 find no single line at all: some stars of 15 to 25 solar masses fail to explode while some heavier ones succeed. The very heaviest lose most of their gas in their own winds, and some of them may leave neutron stars after all. And how much gas a star loses in winds, or to a companion, can change its fate altogether.

### The other kind of supernova {#h.ia .sub3}

A white dwarf can also explode. If it gains enough mass from a companion star, or merges with another white dwarf, its carbon ignites. You know what follows from Chapter 2: the pressure ignores temperature, there is no thermostat, and the fire runs through the whole star. As a rule nothing is left. This is **type Ia**. It is bright enough to measure distances across the universe, which is how [[cosmology-expansion#step1|the expansion of the universe]] could be followed so far out.

In the lab, all the light comes from one decay chain. After about two years the real supernova is brighter than that, because of longer-lived isotopes such as cobalt-57. The share of gamma rays caught follows a simple published formula for spreading debris, and that formula was set up for this very supernova. Switch the leak off, and the best half-life comes out near 68 days, so the match with 77 rests partly on the formula. One kind of supernova is of nearly even brightness, and astronomers used it to find that the expansion is speeding up; see [[what-dark-matter-is#ch11|What Is Dark Matter?, chapter 11]]. {.take}

## Where do the elements in your body come from? {#ch9}

::: strings
toc: Where do your elements come from?
:::

Hydrogen is left over from the Big Bang. Nearly everything else in you was made in stars that died before the Sun was born. {.law}

Weigh yourself and sort the result by element. About 65% is oxygen, 18.5% carbon, 9.5% hydrogen and 2.6% nitrogen. Count atoms and hydrogen leads, with 62%. You also carry a few grams of iron, much of it in your blood.

The hydrogen nuclei are as old as the universe. The Big Bang left about 75% hydrogen and 25% helium by mass, a trace of lithium, and practically nothing heavier. Everything else needed the furnaces of the last chapters, and it needed a way out of them.

::: diagram dg-elements keys=dg.elements
cap: Fig. 11  Main sources of some elements. The widths are not measured shares; they only show which sources matter. For carbon and nitrogen, the split between sources is still uncertain.
aria: A table of seven elements with coloured bars. Hydrogen from the Big Bang; carbon and nitrogen from smaller dying stars and massive stars; oxygen from massive stars; calcium and iron from massive stars and exploding white dwarfs; gold from neutron-rich events.
h: hydrogen
c: carbon
n: nitrogen
o: oxygen
ca: calcium
fe: iron
au: gold
sbb: Big Bang
slow: giants like the future Sun
smass: massive stars and their supernovae
sia: exploding white dwarfs (type Ia)
sr: neutron-star mergers, perhaps others
:::

- **Oxygen** comes mainly from massive stars. The next breath you take was made in stars that lived for only millions, or tens of millions, of years. {#e1}
- **Carbon** comes both from massive stars and from giants like the future Sun, which stir it up from below and blow it away. {#e2}
- **Iron** comes from both kinds of supernova. It starts as nickel-56, and you have just watched its daughter cobalt fade away. {#e3}
- **Gold** and the other heaviest elements need a storm of neutrons. In August 2017, gravitational waves announced the merger of two neutron stars, and the glow afterwards showed that heavy elements had been made. {#e4}

How do we know that stars make elements at all, and do not simply collect them? In 1952 Paul Merrill found technetium in the light of some old giant stars. Technetium is radioactive, and even its longest-lived form has a half-life of about 4 million years, far less than those stars’ ages. It must have been made there. Five years later Margaret Burbidge, Geoffrey Burbidge, William Fowler and Fred Hoyle put the whole scheme together in a paper still known by their initials, B²FH.

One earlier step deserves a mention. In 1925 Cecilia Payne showed in her doctoral thesis that stars are mostly hydrogen and helium. Leading astronomers did not believe her at first, Henry Norris Russell among them. She was right.

So some of the gas that made the Sun had already been through several generations of stars. When you hear “we are stardust”, it is meant literally, apart from the hydrogen. By number of atoms, that is more than half of you. {.take}

## What do we still not know about stars? (2026) {#ch10}

::: strings
toc: What do we still not know?
:::

The outline is firm. The open questions are at the edges: the first stars, the last seconds, and the borders between the endings. {.law}

### On firm ground {#h.firm .sub3}

- **White dwarfs freeze.** Carbon and oxygen in an old white dwarf slowly crystallise and release heat, which delays the cooling. In 2019 this was found as a pile-up of white dwarfs in Gaia data. {#f1}
- **Supernova 1987A left something behind.** In 2024 the James Webb telescope found gas near its centre lit by a source of energetic radiation. A hot young neutron star, or the wind round one, fits best. The star itself has not been seen. {#f2}

### Being argued about {#h.arg .sub3}

- **Can a massive star simply go out?** A star in the Andromeda galaxy, M31-2014-DS1, faded away without an explosion. In 2026 one team argued in *Science* that its core had collapsed straight into a black hole. A second team, using the James Webb telescope, still sees an infrared source there and finds none of the X-rays expected from a feeding black hole. They think a star may survive inside the dust, perhaps after a merger. {#g1}
- **What sets off type Ia supernovae?** For decades the usual story was a white dwarf nudged to 1.4 solar masses. In 2025 the remnant SNR 0509-67.5 showed two shells of calcium, which points to a double detonation of a **lighter** white dwarf. That reading has been disputed as well. {#g2}
- **Is there a gap in black hole masses?** Very massive stars should blow themselves apart and leave no black hole. A 2026 analysis of gravitational waves found that the lighter partner in a pair rarely lies between roughly 44 and 116 solar masses, though the upper edge rests mainly on a single event. Another study of the same catalogue saw no sharp drop near 40 to 50. {#g3}
- **Does Betelgeuse have a companion?** In 2026 a team published images from the Very Large Telescope with a faint point of light close beside it, where one had been predicted. A second look is needed to confirm that the two really orbit each other. If they do, it is probably a star of about 3 solar masses. {#g4}

### Not found yet {#h.open .sub3}

- **The first stars.** They should have been pure hydrogen and helium. The galaxy LAP1-B, seen about 800 million years after the Big Bang, has only about 0.4% of the Sun’s share of oxygen in its gas, in a mix that looks like the debris of such stars. No first-generation star has been confirmed. {#o1}
- **How the heaviest elements are shared out.** Neutron-star mergers make them, but do they make most of them? In 2025 a team reanalysed a giant flare seen in 2004 from a strongly magnetic neutron star, and argued that it shows freshly made heavy elements. Such flares might supply a few per cent of the Galaxy’s total. {#o2}

This chapter was written in December 2026 and will age faster than the rest. Several of these results are less than a year old. {.take}

## What can you tell from the colour of a star? {#ch11}

::: strings
toc: What a star’s colour tells you
:::

Go out on a clear night and wait ten minutes for your eyes to adjust. Colour gives you temperature, and temperature with brightness gives you the stage of life. {.law}

{.qs}
- **Find an orange star and a blue-white one.** In winter Orion has both: Betelgeuse at one shoulder and Rigel at the opposite foot. Orange is about 3,600 K, blue-white about 12,000 K. Taps have it the wrong way round: with stars, [[blackbody-radiation#step2|blue is hot and red is cool]]. {#q1}
- **A bright orange star is almost certainly a giant.** Small cool stars are far too faint: not one red dwarf can be seen with the naked eye. So Betelgeuse, Antares, Aldebaran and Arcturus are all swollen stars that have left the main sequence and are late in their lives. {#q2}
- **A bright blue-white star is young, by a star’s standards.** Such stars do not last. Rigel is thought to be seven to nine million years old. When it formed, the dinosaurs had been gone for more than fifty million years. {#q3}
- **Look for a small tight group: the Pleiades.** They were born together about 100 million years ago. The brightest are all blue-white, which already tells you the cluster is young: no red giants yet. That is the turn-off of Chapter 4, read with the naked eye. {#q4}
- **Look at Sirius.** You see one star. The other is a white dwarf about as big as the Earth, lost in the glare. It was once the heavier of the two, so it aged first. {#q5}
- **Do not wait up for Betelgeuse.** It will probably explode within about 100,000 years. That is soon for a star, but not for you. At several hundred light-years it would be a splendid sight and no danger. {#q6}

Two warnings. Near the horizon the air reddens everything and makes stars flash in all colours, so judge them when they are high. And faint stars all look white because your colour vision needs light. Binoculars help. {#p.warn}

What about the Sun? It looks yellow or orange when low, but its light is close to white, and it is about 4.6 billion years old: nearly halfway through its hydrogen. {#p.sun}

In one sentence: a star is a long delay in a collapse; hot gas delays it first, packed electrons or neutrons may stop it for good, and the mass at birth decides how far it falls. {#sum .sum}

::: footer
**Sources.** Textbook: *Astronomy 2e* (OpenStax), chapters 17, 18 and 21 to 23. The Sun: NASA’s Sun fact sheet; K.-P. Schröder and R. C. Smith, “Distant future of the Sun and Earth revisited” (2008); the 2026 study of the Earth’s fate: M. Esseldeurs, S. Mathis and L. Decin, *Astronomy & Astrophysics*. Why giants swell: R. Stancliffe and others (2009); A. Renzini (2023); P.-S. Ou and K.-J. Chen (2024). Lifetimes for comparison: S. Ekström and others (2012). Clouds: E. Bergin and M. Tafalla (2007). Massive stars: S. Woosley, A. Heger and T. Weaver, *Reviews of Modern Physics* (2002); S. Smartt (2009); A. Heger and others (2003); T. Sukhbold and others (2016); H. Sana and others (2012). White dwarfs: H. Bond and others on Sirius B (2017); J. Cummings and others (2018); P.-E. Tremblay and others (2019). Clusters: Gaia Collaboration (2018). Supernova 1987A: N. Suntzeff and others (1991) for the light, I. Seitenzahl and others (2014) for the model, C. Fransson and others (2024) for the remnant. Elements: E. M. Burbidge, G. Burbidge, W. Fowler and F. Hoyle (1957); J. Johnson and others (2019). Chapter 10: K. De and others (2026) and E. Beasor and others (2026) on M31-2014-DS1; P. Das and others (2025) and N. Soker (2025) on SNR 0509-67.5; H. Tong and others (2026) and A. Ray and V. Kalogera (2025) on black hole masses; M. Montargès and others (2026) on Betelgeuse; K. Nakajima and others on LAP1-B; A. Patel and others (2025) on the 2004 flare. Data on single bright stars, the human body and people’s biographies come from Wikipedia. The full list with links is in the page’s source folder.

**Models.** Chapter 1: a uniform sphere at constant temperature, R″ = 5c²/R − GM/R². Chapter 2: a one-number star with the energy of an n = 3 polytrope; my own illustration. Chapter 4: the formulas of J. Hurley, O. Pols and C. Tout (2000) at metallicity 0.02, checked against the independent program COSMIC, with white-dwarf masses from Cummings and others. Chapter 6: hydrostatic equilibrium with Chandrasekhar’s equation for cold electrons. Chapter 8: decay of nickel-56 and cobalt-56, with gamma-ray trapping as in Seitenzahl and others.

Written by Claude Code (claude-opus-5-6). Dates and measured values were checked against the sources above while writing. A separate Claude Code agent (claude-opus-5-6) reviewed it independently: the argument, the five models, Figs. 3 and 10, and the abstracts or full texts of the papers behind Chapter 10. It did not recheck every value, and no astronomer has reviewed the page.
:::

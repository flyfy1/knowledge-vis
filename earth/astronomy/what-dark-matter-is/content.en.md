---
lang: en
title: What Is Dark Matter? Dark Matter vs Dark Energy · a hands-on essay
desc: What is dark matter made of, and how do we know it is there if nobody can see it? Six models you can run, what the searches rule out, and why dark energy differs.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.kms: {v} km/s
u.gsun: {v} billion Suns
u.tsun: {v} trillion Suns
u.x: {v}×
u.pct: {v}%
u.mly: {v} million ly
u.gyr: {v} billion years
u.gev: {v} GeV
u.ty: {v} tonne-years
u.cm2: {v} cm²
u.n: {v}
u.kly: {v} thousand ly
u.gals: {v}
u.a0: {v}
:::

# What Is Dark Matter? Dark Matter vs Dark Energy {#hero}

::: strings
kicker: Earth and space · Astronomy · a hands-on essay
:::

Nobody can see it or touch it.<br>So why say it is there? {.sub}

**Dark matter is stuff that neither shines nor blocks light, and we know it only by its gravity. Galaxies spin too fast, galaxies in clusters move too fast, light bends too much, and the sound waves of the early universe do not fit without it. Four different scales all say that what we can see is far too little, and the most precise of them puts all matter at about six times the ordinary kind. At the end of 2026 nobody knows what it is made of. Dark energy is something else: dark matter pulls things together, while dark energy makes the universe expand faster and faster.** Chapters 1 to 7 are the evidence, one scale at a time. Chapters 8 and 9 ask what it could be, how people look for it and what they have ruled out. Chapter 10 gives the other road its best case: perhaps there is no dark matter, and the law of gravity needs changing. Chapter 11 is about dark energy, and Chapter 12 about what would settle the matter. {.lead}

This essay was written by an AI. The numbers from the models are computed by the page itself, and the others were checked against the sources listed at the end. Three labels show how sure we are: <span class="tag ob">Measured</span> is an observation, <span class="tag mo">Modelled</span> is the result of a calculation, and <span class="tag di">Disputed</span> means the experts disagree. Where I read only a paper's abstract, the text says so on the spot: <span class="ab">abstract only</span>. {.note}

## How do you weigh something you cannot see? {#ch1}

::: strings
toc: How do you weigh the unseen?
:::

If you know how fast something circles, and how far out, you know how much mass it circles. Whether that mass shines makes no difference. {.law}

At night, far away, someone is swinging a ball with a lamp on it. You cannot see the person or the string, only the light going round. The faster it goes, the harder the string must be pulling. Replace the string with gravity and you have the astronomer's scale.

For a circular orbit, the mass inside it is:

**M = v² × r ÷ G** {#p.f1}

M is the mass inside the orbit, v the orbital speed, r the radius, and G the gravitational constant, 6.674 × 10⁻¹¹ when lengths are in metres, masses in kilograms and times in seconds. Try it on a calculator. The Earth moves at 29.8 km a second, 149.6 million km from the Sun. In metres that is 29,800 squared, times 1.496 × 10¹¹, divided by G: {=ch1.sun} × 10³⁰ kg. That is the mass of the Sun, found without using any sunlight.

Read the same formula the other way. If the mass inside stays the same, things farther out go slower. Four times the distance means half the speed, which is what [[kepler-orbits#step3|Kepler's third law]] says too.

::: diagram dg-orbits keys=dg.orbits
cap: Fig. 1  The speeds of the planets, with both axes to scale. The dots are NASA's figures; the line uses nothing but the Sun's mass. When the mass sits in the middle, this is how speeds fall.
aria: Distance from the Sun across, orbital speed up. The planets fall from Mercury at 47 km a second to Neptune at 5.4, all on one falling curve.
x: Distance from the Sun (billion km)
y: Speed (km/s)
mercury: Mercury
earth: Earth
jupiter: Jupiter
neptune: Neptune 5.4
:::

This scale has had one great success and one great failure. Uranus strayed from its path, so people calculated where an unseen planet must be, and found Neptune. Mercury strayed too, and people calculated a planet called Vulcan, which was never there; what had to change was the theory of gravity. [[how-science-decides#ch3|Both stories are told here]]. Keep the two endings in mind through every chapter that follows.

The formula needs an orbit that is nearly round and motion that has settled down. It says how much mass is inside, and nothing about what that mass is. {.take}

## Why do galaxies spin so fast? {#ch2}

::: strings
toc: Why do galaxies spin so fast?
:::

Farther out the starlight thins away, yet the speed does not drop. By the formula of Chapter 1, the mass inside must still be growing. {.law}

Most of a galaxy's light is crowded into its middle. So the gas at the edge should behave like the outer planets: the farther, the slower. That is not what we measure.

How do you clock a galaxy? Thin hydrogen gas far outside the stars gives off radio waves 21 cm long. Gas coming towards us sends slightly shorter waves, gas going away slightly longer ones ([[doppler-effect#step2|the Doppler effect]]). A radio telescope measures ring after ring, and the result is a **rotation curve**: how fast things turn at each distance from the centre.

The three galaxies below come from SPARC, a public database <span class="tag ob">Measured</span>. The outermost point in NGC 3198 is {=ch2.kly} light-years from its centre and still turns at 149 km a second.

::: lab ch2-model
model.title: Add the mass you cannot see
model.how: First move only the weight of the stars, and try to get the line through all the points. Then add a halo. Last, press the button and let the computer look.
ctl.g: Galaxy
gal.ngc3198: NGC 3198
gal.ngc6503: NGC 6503
gal.ddo154: DDO 154 (dwarf)
ctl.u: How heavy the stars are (mass per unit of light)
ctl.v: Strength of the halo
ctl.c: Size of the halo's soft centre
btn.fit: Let the computer find a halo
cv.aria: Distance from the galaxy's centre across, rotation speed up. Points with error bars are measurements; one line counts only visible matter, the other adds a dark halo
cv.x: From the centre (thousand light-years)
cv.y: Speed (km/s)
cv.m: Measured
cv.b: Visible only
cv.a: With halo
read.v: Measured at the edge
read.p: Your model there
read.i: Mass needed inside
read.s: Mass you can see
read.k: Needed ÷ visible
say.bare: With visible matter alone, the edge is far off. <em>Make the stars heavier and the inside overshoots while the outside still falls short.</em>
say.poor: Not there yet. The line misses the points by {m} km/s on average.
say.good: That fits: the line misses the points by only {m} km/s on average. <em>But change the weight of the stars and press the button again, and it will probably fit once more.</em>
:::

Check NGC 3198 on a calculator. Put 149 km/s and {=ch2.kpc} kiloparsecs (one kiloparsec is 3,262 light-years, or 3.086 × 10¹⁹ metres) into M = v² × r ÷ G, divide by the Sun's 1.99 × 10³⁰ kg, and the mass inside must be {=ch2.inside} Suns. The stars and gas we can see add up to about {=ch2.vis}. That is {=ch2.ratio} times too little.

If the missing part is matter, it cannot lie in a flat disc like the stars. The simplest picture is a big, thin ball that wraps the whole galaxy, called a **dark matter halo**.

No single person discovered this curve. In 1939 Horace Babcock measured the Andromeda galaxy and found its outer parts turning fast. He thought of dust blocking the light, or of new dynamics being needed; his values are too high by today's measurements. In 1970 Vera Rubin and Kent Ford measured Andromeda again with better spectra, but their paper drew no conclusion about dark matter. That same year Ken Freeman noted, in an appendix, that two galaxies seemed to hold mass nobody had detected. The people who took the curves well beyond the starlight were radio astronomers: Morton Roberts and colleagues in the first half of the 1970s, and Albert Bosma, whose 1978 thesis had 25 galaxies. In 1978 Rubin, Ford and Norbert Thonnard published optical curves for ten galaxies, and credited Roberts and his collaborators with having been there first. Most optical curves did not reach so far out, and in the 1980s several astronomers pointed out that over that stretch visible matter alone could roughly explain them. {#p.hist}

So be wary of "Rubin discovered dark matter". Her work mattered a great deal, but many people put this together.

The halo in the lab is a common simplified shape, with a soft centre and a density that falls as the square of the distance. The weight of the stars is uncertain too. So a rotation curve tells you how much is missing far better than it tells you what the halo's centre looks like. In some dwarf galaxies the centre seems to hold less dark matter than the simplest simulations predict. Many think exploding stars stirred it out; this is still being studied <span class="tag di">Disputed</span>. {.take}

## Why don't galaxy clusters fly apart? {#ch3}

::: strings
toc: Why don't clusters fly apart?
:::

Galaxies in clusters move too fast. If visible matter were all there was, the clusters would have scattered long ago, and they are still here. {.law}

Bees circle a hive. Take away the hive and the swarm soon scatters. A cluster has no hive: hundreds or thousands of galaxies are kept together only by the pull of everything in it.

In 1933 Fritz Zwicky did the sum for the Coma cluster: {#p.zw}

- His figures at the time: 800 galaxies of a billion Suns each, in a ball with a radius of a million light-years (he used 10²⁴ cm). {#z1}
- With that much mass the galaxies should move at about {=ch3.zw} km a second. The sum is v² = (3/5) × G × M ÷ R, with M the total mass and R the radius. {#z2}
- The observed speeds were 1,000 km a second or more. The density, he wrote, would have to be at least 400 times greater, and that would lead to the surprising result that there is much more dark matter than luminous matter. By "dark matter" he meant matter that gives no light, not the new particles people look for today. {#z3}

Where does 400 come from? The speeds differ by a factor of {=ch3.vr}, so the masses differ by its square, about {=ch3.sq}. A telescope sees only the part of the speed that points at us; counting all three directions gives another factor of 3, about {=ch3.sq3} in all. (That step is my reconstruction. The paper gives only the result.)

He considered another way out: perhaps the cluster has never settled down. By his sum that saves only a factor of two. You can try it.

::: lab ch3-model
model.title: Take away the mass. Is the cluster still there?
model.how: 240 galaxies start with the speeds they would have if there were enough mass. At first only the visible 15% is left. Drag the time and watch them scatter, then add the mass back bit by bit.
ctl.f: How much of the mass is there
ctl.t: Time passed
cv.aria: On the left the positions of the galaxies, with a circle marking the region that held half of them at the start; on the right a curve of how the radius that holds half the galaxies changes with time
cv.x: Time (billion years)
cv.y: Radius (million light-years)
cv.now: Now
cv.start: At the start
read.s: Speeds at the start (the part towards us)
read.h: Radius holding half the galaxies
read.x: Compared with the start
say.fly: It has scattered. <em>With less than half the mass, the cluster's energy of motion beats its gravity, and nothing can hold it together.</em>
say.swell: It swells, then stops. Most galaxies stay; those at the edge get away.
say.edge: Right on the edge. <em>With only a little more than half the mass it is still slowly swelling, and after ten billion years most galaxies are far away.</em>
say.hold: It holds. The galaxies keep streaming through, yet the size of the cluster hardly changes.
say.zero: Just started, so there is nothing to see yet. Drag the time forward.
:::

The universe is about 13.8 billion years old. If the visible part were all there was, a cluster like this would have scattered billions of years ago.

Zwicky's 400 has since come down, for two reasons. First, his distance was too short: 45 million light-years. With today's redshift and expansion rate it is about {=ch3.dist} million, some {=ch3.far} times farther, and the ratio has to be divided by about {=ch3.far}. Second, the space between the galaxies is full of gas at tens of millions of degrees that shines only in X-rays, and he could not see it. Today's account runs like this: stars are 1% to 3% of a cluster, hot gas about 15%, and the rest is not ordinary matter. A 2003 analysis of Coma found about 1,400 trillion Suns, 85% of it dark <span class="ab">abstract only</span>. In other words, the total is about {=ch3.now} times what we can see.

::: diagram dg-time keys=dg.time
cap: Fig. 2  Clues that took more than forty years to put together. Yellow is clusters, blue is galaxies, green marks the steps that joined them to each other and to cosmology.
aria: A timeline. 1933 Zwicky and the Coma cluster; 1936 Smith and the Virgo cluster; 1939 Babcock and Andromeda; 1970 Rubin and Ford, and Freeman; 1974 two groups join galaxies and clusters; 1978 flat curves from Bosma and from Rubin and colleagues; 1982 Peebles proposes cold dark matter.
y1: 1933
e1: Zwicky: the Coma cluster
y2: 1936
e2: Smith: the Virgo cluster
y3: 1939
e3: Babcock: Andromeda
y4: 1970
e4: Rubin & Ford; Freeman
y5: 1974
e5: Two groups join the sums
y6: 1978
e6: Bosma; Rubin and others
y7: 1982
e7: Peebles: slow, heavy particles
:::

Why did nobody shout "dark matter!" after Zwicky? Many doubted the speeds or the distances, and some thought clusters really were flying apart. At a conference in 1961 the idea of so much unseen mass was called distasteful. The turn came in 1974. Jerry Ostriker, Jim Peebles and Amos Yahil were one group; Jaan Einasto, Ants Kaasik and Enn Saar in Estonia were the other. Both put the sums for galaxies and the sums for clusters side by side. Historians argue that cosmologists had just then begun to care how much mass the whole universe holds, and so two separate oddities became evidence for one thing.

In the lab the galaxies feel only a smooth total pull, never collide, and have no gas. Real clusters are still swallowing new galaxies and are not settled at the edges, so their masses are often uncertain by some tens of per cent. {.take}

## Can you weigh things with light? {#ch4}

::: strings
toc: Can you weigh with light?
:::

Mass bends light that passes by, and how much it bends depends only on how much mass there is. This scale does not need anything to be in orbit. {.law}

Look at a candle through the foot of a wine glass and the flame is drawn out into a ring. When one galaxy stands exactly in front of a more distant one, its gravity does the same. This is a **gravitational lens**. Why light bends and how the ring forms is [[gravitational-lensing#step2|worked out on another page]], and [[how-gravity-bends-time#ch8|why the bend is twice Newton's]] on a third; here we only use it to weigh things.

::: diagram dg-ring keys=dg.ring
cap: Fig. 3  Light from straight behind bends round the galaxy in front, and we see a ring. The total mass inside the ring sets its size. Schematic: not to scale, with the angles greatly exaggerated.
aria: We are on the left, a galaxy is in the middle and a more distant galaxy on the right. Two light rays leave the right, bend above and below the middle galaxy and reach us. The ring we see is drawn at the lower right.
us: Us
lens: Galaxy in front
src: Galaxy behind
see: What we see
:::

In 2025 the European Space Agency's Euclid telescope team reported a complete ring around a nearby galaxy, NGC 6505. Its radius is 2.5 arcseconds, like a US quarter seen from about {=ch4.coin} metres, measured from centre to rim <span class="tag ob">Measured</span>. The mass inside the ring is:

**M = c² × θ² × D ÷ (4G)** {#p.f2}

Here c is the speed of light and θ the angular radius of the ring in radians (2.5 arcseconds is {=ch4.rad} × 10⁻⁵ radians). D is built from three distances: from us to the front galaxy, times from us to the back one, divided by the distance between the two. Here it is about {=ch4.d} megaparsecs, or {=ch4.dm} × 10²⁴ metres. The answer is about {=ch4.m} billion Suns; the paper gives 153 billion.

Now the part most worth remembering: the paper estimates that only about 11% of the mass inside this ring is dark matter. **The middle of a galaxy belongs to the stars. Dark matter is mostly farther out.** That agrees with the lab in Chapter 2, where the stars nearly suffice for the inner part of the curve.

How do you weigh the outside? There the light bends too little to make rings. It only squashes the images of background galaxies by a few per cent. You cannot see that in one galaxy, but you can when you average the shapes of thousands. This is **weak lensing** ([[gravitational-lensing#step4|the three kinds of lensing]]). In 2024 a study used it to follow the speed curves of isolated galaxies out to about 3 million light-years, and still found no drop. The authors point out that this is past the edge of a standard dark halo, where a drop was expected. It is one team's result and needs repeating <span class="tag di">Disputed</span>.

In most clusters, the mass weighed by light roughly agrees with the masses found from moving galaxies and from hot gas. Their weak points differ: the moving scale fails if things have not settled, and the lensing scale fails if something else lies along the line of sight.

A lens weighs everything along the line of sight and cannot separate front from back. It also takes for granted that we know how much gravity bends light. The theories in Chapter 10 that change gravity have to change this rule as well. {.take}

## After two clusters collide, where is the mass? {#ch5}

::: strings
toc: After a collision, where is the mass?
:::

A collision parted the gas from the galaxies. Most of the mass went with the galaxies, although most of the ordinary matter is gas and was left behind. {.law}

Two crowds run at each other, everyone carrying a bucket of water. The people slip through the gaps. The water meets in the middle and stays there.

The **Bullet Cluster** is like that. Its light has travelled for more than three billion years to reach us. Two clusters went through each other. Galaxies are mostly empty space apart, so hardly any collided, but the hot gas did, and it was held back in the middle. The gas shows up in X-rays and weighs about seven times as much as the galaxies' stars. So if ordinary matter were all there was, light should bend most around the gas.

In 2006 Douglas Clowe and colleagues measured the shapes of background galaxies and found the opposite. The bending is strongest where the galaxies are, away from the gas, at 8σ <span class="tag ob">Measured</span>. σ (sigma) is the unit of error; at 8σ, a lucky accident is all but ruled out.

::: lab ch5-model
model.title: Find the mass from the shapes of background galaxies alone
model.how: Choose where the extra mass is, look at how the background galaxies are squashed, and read what the computer weighs from the shapes alone. Then cut the background galaxies to a few hundred and see whether the answer survives.
ctl.w: The extra mass
w.gal: with the galaxies
w.gas: with the gas
w.none: none, only what we see
ctl.n: Background galaxies
btn.new: Another sky
cv.aria: A patch of sky. Red clouds are hot gas, yellow dots are two groups of galaxies, short lines show how background galaxies are stretched, and deeper blue marks more mass found
cv.gas: Gas
cv.gal: Galaxies
cv.scale: 1 million ly
read.gal: Weighed at the galaxies
read.gas: Weighed at the gas
read.see: Visible: at the galaxies / gas
say.gal: The mass is with the galaxies. <em>This is what was found in the real sky in 2006.</em>
say.gas: The mass is with the gas. If the extra pull came from the gas, this is what we should have seen.
say.none: There is little in either place, and the squashing hardly shows.
say.noisy: Too few background galaxies: the error is about as large as the thing you want to measure. <em>One galaxy on its own says nothing.</em>
:::

The mass weighed at the galaxies is about {=ch5.s} times that of the stars there. Even after the collision some gas is left in the same circle; count that too, and it is still about {=ch5.r} times. The paper gives the strength of the bending; I turned it into mass, using the average distance it states for the background galaxies. The mass of the stars is estimated from their light, and the paper says that could be off by a factor of a few, so the first number is rough. The second depends mostly on the gas and is much firmer.

So the unseen mass passed through the other cluster, and through the gas, without being held back. It hardly touches ordinary matter, and seldom touches itself. In 2015 a study of 72 collisions gave a very strict limit on that. In 2017 another team went over the same clusters with better data, found several misplaced positions, and loosened the limit about fourfold <span class="ab">both: abstract only</span>. "Dark matter never touches itself" therefore still says too much.

This is often called direct proof of dark matter. It is more exact to say that it rules out explanations in which the extra pull always follows the ordinary matter. It calls for mass that does not stay with the gas. Chapter 10 has the answer from the other side.

In the lab, the positions and strengths of the four lumps come from the 2006 paper, their shape is my simplification, the visible part at the galaxies counts stars only, and each background galaxy gets a random shape of its own. The mass map made with the Webb telescope in 2025 is far more complicated than this, and computer simulations do not yet reproduce every feature of the collision. {.take}

## What does the oldest light in the universe say? {#ch6}

::: strings
toc: What does the oldest light say?
:::

The early universe had sound waves in it. Ordinary matter bounced with the light and dark matter did not, so the heights of the peaks record how much there was of each. {.law}

Strike a gong, then strike it again half full of water. It sounds different, and by listening you can tell how much water is inside.

For its first 380,000 years or so the universe was a hot, springy soup of ordinary matter and light. Gravity squeezed it and the pressure of light pushed back, and that made sound waves. Then the soup cooled, the light broke free, and it is still flying today. It is called the **cosmic microwave background**, and its warm and cool spots are a snapshot of those waves.

::: diagram dg-cmb keys=dg.cmb
cap: Fig. 4  How strong the warm and cool spots are, sorted by size. The points are the Planck satellite's 2018 data; I computed the lines with CAMB, a public program. Both axes are to scale. Larger numbers across mean smaller spots; 220 is about 0.8 degrees. The dashed red line is a universe with the dark matter taken out and dark energy put in its place.
aria: Spot size across, strength up. Planck's points have three clear peaks near 220, 540 and 810, the second and third about equally high. A gold line runs through all of them. A red line without dark matter has a first peak more than twice as high and in the wrong place, and a third peak much lower than its second.
x: Smaller spots →
y: Strength (1,000 µK²)
d: Planck data
a: With dark matter
b: Without dark matter
p1: 1st
p2: 2nd
p3: 3rd
:::

Look at the second and third peaks. More ordinary matter makes the soup heavier, which raises the squeezing peaks (the first and third) over the rebound peak (the second). More dark matter makes it harder for the pressure of light to wash the wells away, so the third peak stands up. I changed each of the two by a quarter in CAMB, and that is what happened. The measured third peak is {=ch6.obs} as high as the second. On the line without dark matter, it is only {=ch6.none}.

From this the Planck team worked out today's energy budget: about 4.9% ordinary matter, 26.5% dark matter and the rest dark energy, with errors of only one to three per cent of each value <span class="tag mo">Modelled</span>. Of all matter, {=ch6.share}% is dark.

**There is an independent check.** In its first few minutes the universe was a reactor that cooked protons and neutrons into deuterium and helium. The denser the ordinary matter, the less deuterium was left over. So deuterium in ancient gas tells you how much ordinary matter there is, without the microwave background. The two methods give {=ch6.bbn} and {=ch6.cmb} in the same units, about {=ch6.diff}% apart. One looks at the first minutes, the other at 380,000 years later.

This step is crucial. It says more than "there is something we cannot see". It says that **most of it is not ordinary matter**. Not dim stars, not cold gas, not planets: all of those belong in the 4.9%.

These percentages are worked out inside the standard model of cosmology. It passes through all those points with only six numbers, but it assumes that general relativity holds on this scale. The microwave background tells us how much dark matter there is and how it behaves. It does not tell us which particle it is. {.take}

## Could galaxies have formed without dark matter? {#ch7}

::: strings
toc: Could galaxies form without it?
:::

For its first 380,000 years ordinary matter was held apart by light and could not gather. Dark matter had no such trouble. It dug the wells early, and ordinary matter only had to fall in. {.law}

To roll a big snowball you need a small one to start with, and a long enough slope. The microwave background shows how small the universe's snowballs were: its temperature varies by only a few parts in a hundred thousand.

Gravity makes small lumps denser, but the universe is expanding at the same time and pulls things apart. So growth is slow: roughly, when the universe is ten times larger, the lump stands out ten times more. Since the microwave background was released, the universe has grown about 1,100 times. A few parts in a hundred thousand, times a thousand, is still under a tenth. Yet galaxies are here: even near the Sun, dark matter alone is about {=ch7.dens} times denser than the cosmic average. With ordinary matter alone the sum does not work.

::: lab ch7-model
model.title: When does a small lump collapse into a galaxy?
model.how: Look at the default first, then drag the dark matter down to 0. Then make the lump as strong as you can, and see whether that makes up for it.
ctl.c: Dark matter (100% is the real amount)
ctl.k: Lump compared with a typical one
cv.aria: Age of the universe across, how much denser than its surroundings the lump is up, both on log scales. The gold line is dark matter, the green line ordinary matter, and the dashed red line ordinary matter with no dark matter
cv.x: Age of the universe
cv.y: Denser than average by
cv.c: Dark matter
cv.b: Ordinary matter
cv.n: No dark matter
cv.line: Collapse begins
cv.t1: 1 Myr
cv.t2: 10 Myr
cv.t3: 100 Myr
cv.t4: 1 Gyr
read.t: Collapse begins at
read.g: Ordinary matter's lump has grown
read.d: Denser than average today by
say.ok: As soon as ordinary matter is free, it falls into the wells of dark matter, and the two lines soon meet. <em>Collapse begins when the universe is {t} billion years old.</em>
say.late: It does collapse, but only when the universe is {t} billion years old. That is too late: the Webb telescope has confirmed bright galaxies when the universe was 300 million years old.
say.never: Even today it is only {d}% denser than its surroundings. <em>No galaxies, no stars, and nobody here to drag a slider.</em>
none: Not yet
:::

This is how Peebles argued in 1982. The microwave background is too smooth. A universe of ordinary matter alone runs out of time, unless most of its mass is heavy, slow particles that ignore light and can start to gather early.

Why slow? **Neutrinos** also neither shine nor block light, and they certainly exist. But they are so light that in the early universe they flew at nearly the speed of light and smoothed small lumps away. Huge structures would then form first and galaxies later. Computer simulations in 1983 showed that this does not match how real galaxies are spread. What is left is **cold** dark matter, where cold means slow. The neutrinos we know make up only 0.5% to 1.6% of the dark part.

In this picture, the galaxies confirmed in 2024 at 300 million years <span class="ab">abstract only</span> can only have come from rarer, stronger lumps. There are more of them than expected, and why is still being studied. The lab follows only the start, while a lump is still faint; past twice the average density, real collapse is faster and messier. The size of the dark lump comes from a CAMB calculation for a galaxy-sized region. I gave ordinary matter a start that is too strong, which favours the side without dark matter, and it still is not enough. When you change the amount of dark matter, the starting lump is not recalculated. Without dark matter the lump grows only about {=ch7.none} times, not a thousand, because the gravity of light still dominated early on and dark energy took over later, and both slowed it down. {.take}

## What could dark matter be made of? {#ch8}

::: strings
toc: What could it be made of?
:::

The ordinary dark things have been counted and are not enough. The remaining candidates run from particles far lighter than an electron to black holes as heavy as an asteroid, and none has been seen. {.law}

If you lose your keys, you check your pockets first. Astronomers also began with the most ordinary explanations.

::: diagram dg-mass keys=dg.mass
cap: Fig. 5  The masses of the candidates on a log scale; each small step is a factor of 100,000. Red is where microlensing rules out a large share (no more than 1% of the dark matter); gold is still open, though the right end of the black hole range is disputed. Not every candidate is drawn, and there are more beyond both ends.
aria: An axis from 10 to the minus 42 up to 10 to the 33 kilograms. Axions are at the far left, WIMPs near 10 to the minus 25, asteroid-mass primordial black holes from 10 to the 14 to 10 to the 20, and the excluded range from tens of Earth masses to a few Suns.
ax: Axion
wimp: Heavy weak particle (WIMP)
pbh: Asteroid-mass black hole
macho: Ruled out as the bulk
sun: Sun
person: You
x: Mass (kg)
:::

- **Dim ordinary bodies.** Brown dwarfs, stray planets, dead stars. When one passes in front of a background star, that star brightens for days or months. The EROS-2 team watched 7 million stars for nearly seven years. If the Milky Way's halo were made of such bodies (taking 0.4 Suns as an example), they should have seen about 39 events. They saw 1 <span class="ab">abstract only</span>. With the deuterium of Chapter 6, that road is closed <span class="tag ob">Measured</span>. {#k1}
- **Black holes made from stars.** They used to be ordinary matter and are already in the 4.9%. They cannot be counted twice. {#k2}
- **Primordial black holes.** If black holes formed directly in the very early universe, they do not use up any ordinary matter. In 2024 the OGLE team published twenty years of data: black holes between about two ten-thousandths of a Sun and 6 Suns make up at most 1% of dark matter <span class="ab">abstract only</span>. What is mainly still open is the mass of asteroids, from about 10¹⁴ kg up. Where it ends depends on whom you ask: about 10¹⁸ kg in the Particle Data Group's 2025 review, 10²⁰ in a review of 2021. Such black holes are tiny. At 10¹⁴ kg the radius is only {=ch8.rs} × 10⁻¹³ metres, smaller than an atom; even at 10²⁰ kg it is smaller than a bacterium. How wide this window really is, experts still dispute <span class="tag di">Disputed</span>. {#k3}
- **Heavy, weakly interacting particles (WIMPs).** Tens to thousands of times heavier than a proton, dealing with everything else only through gravity and some very feeble force. Their charm is that the cooling early universe would naturally leave about the right amount. Underground detectors look mainly for these. {#k4}
- **Axions.** Much lighter, perhaps a hundred-billionth of an electron's mass. They were proposed to solve a different puzzle: why electric charge is spread so evenly inside the neutron. There would be so many that they act like a wave. If each weighed 3.3 millionths of an electronvolt, then at the density given below there would be about {=ch8.nax} trillion in every cubic centimetre around us. {#k5}

How much is around us? The rotation of the whole Milky Way puts it at about 0.2 to 0.6 GeV per cubic centimetre near the Sun; the up-and-down motion of nearby stars gives values as high as 1.5. A GeV, a billion electronvolts, is about the mass of a proton. If the particles weigh 40 GeV and we take 0.3, there are about {=ch8.nwimp} in a litre. In a ball centred on the Sun and reaching to the Earth's orbit, all the dark matter together comes to only about {=ch8.au} trillion kg, the mass of a mountain. That is why the planets' orbits do not show it.

These are the most searched-for kinds, not all of them. There may be more than one kind of dark matter, or it may take part in nothing except gravity. In that case every detector in the next chapter will come up empty. {.take}

## Have we found dark matter? What do the searches rule out? {#ch9}

::: strings
toc: Found it? What is ruled out?
:::

"There is a lot of evidence" and "we have found nothing" are both true. All the evidence is gravity. The particle searches test for some other force, which may be very feeble, or may not exist. {.law}

Someone lives upstairs. You hear footsteps, and the water meter turns, but nobody ever answers the door. You are sure someone is there, and you really do not know who.

::: diagram dg-ways keys=dg.ways
cap: Fig. 6  Three ways to look. Top: wait for one to bump into something. Middle: wait for two to destroy each other. Bottom: make some. Schematic.
aria: Three rows. In the first a dark matter particle hits a nucleus underground and the nucleus recoils. In the second two dark matter particles meet in space and turn into gamma rays. In the third two protons collide and something carries energy away unseen.
a: Underground: one hits a nucleus
b: In space: two meet and give light
c: Collider: make it, miss the energy
:::

**Underground.** Put several tonnes of very pure liquid xenon under more than a kilometre of rock, wait for a dark matter particle to hit a xenon nucleus, and look for the tiny flash. The rock keeps out cosmic rays.

::: lab ch9-model
model.title: How many hits should your detector see?
model.how: Choose a particle, then how big a detector to build and how long to wait. Everywhere above the gold line, the particle would have shown itself by now.
ctl.m: Mass of the particle
ctl.s: How easily it hits a proton (cross-section)
ctl.e: Tonnes of xenon × years
cv.aria: Particle mass across, how easily it hits a proton up, both on log scales. Above the gold line is what this detector can rule out. One dot is the particle you chose; the other is the limit the LZ experiment published in 2024
cv.x: Mass of the particle (GeV)
cv.y: Cross-section (cm²)
cv.out: Can be ruled out
cv.in: Out of sight
cv.you: Your particle
cv.lz: LZ 2024
read.n: Hits you should see
read.p: Chance of seeing none
read.r: Weakest you can test at this mass
say.seen: You should see {n} hits. If there are none at all, this particle is out.
say.edge: On the edge. You should see {n} hits, but there is a {p}% chance of bad luck and none at all.
say.miss: Fewer than {n} hits on average. <em>Seeing nothing does not show that it is not there.</em>
:::

Think of the cross-section as the size of a target. In 2024 the LZ detector in the United States, with 4.2 tonne-years of data, pushed the target for a 40 GeV particle below 2.2 × 10⁻⁴⁸ cm² <span class="ab">abstract only</span>. My simplified model gives {=ch9.reach} × 10⁻⁴⁸ for the same conditions, which is close. Part of that is luck: the limit LZ itself expected was 5.1, and its background happened to come out low, while my model has no background and misses nothing. In December 2025 LZ reported on 5.7 tonne-years: no lighter particles either, but it did see neutrinos from the Sun, at 4.5σ <span class="ab">abstract only</span>. There will be more and more of these, a background that cannot be told apart.

**One interesting event.** In September 2026 LZ reported a single high-energy hit, 248 keV (thousand electronvolts), in 2.84 tonne-years of data. Allowing for having looked in many places, it stands at 2.6σ, a chance of about one in two hundred. It was recorded in June 2023, 25 minutes after a calibration source had been taken away. That source had been on the opposite side of the detector, and its rays travel less than 4 mm in liquid xenon. The team found no known background that is likely to explain the event, but said plainly that they are not claiming to have seen dark matter. It is one event, and its energy does not suit the simplest WIMP. It needs more data <span class="tag di">Disputed</span>.

**One old claim.** Since 1997 the DAMA experiment in Italy has said that its signal rises and falls with the seasons, as if the Earth moved with and against a wind of dark matter. Its significance has reached 12.9σ. But COSINE-100 and ANAIS-112, which use the same material (sodium iodide), combined six years of data in 2025, saw no rise and fall, and contradict DAMA at 4.7σ and 3.5σ in its two energy ranges <span class="ab">abstract only</span>. What DAMA does see has no agreed explanation.

**In space.** Where dark matter is dense, pairs of particles might destroy each other and give off gamma rays.

- Dwarf galaxies are the cleanest place: a lot of dark matter and little else. After 14 years the Fermi satellite had no significant signal there <span class="ab">abstract only</span>. {#t1}
- In a paper published in November 2025, Tomonori Totani reported extra gamma rays near 20 GeV in the halo of the Milky Way, which particles of 500 to 800 GeV could produce by destroying each other. The strength needed is above the limits from dwarf galaxies; Totani argues that, given the uncertainties, dark matter remains possible. In October 2026 another team found the same signal, but its strength depends on how the background is subtracted, and different parts of the sky do not fit one halo. They see that as evidence against dark matter causing all of it, without ruling out a share. In December a third team tried more than two hundred backgrounds. The signal was always there, but its shape follows the "Fermi bubbles" blown out of the galaxy's centre and does not look like dark matter. The last two were still preprints at the time of writing <span class="tag di">Disputed</span>. {#t2}
- Extra gamma rays from the centre of the Milky Way have been argued over for years. They may be dark matter, or a crowd of fast-spinning neutron stars too faint to pick out. {#t3}

**In colliders.** If the Large Hadron Collider made dark matter, it would carry energy off without a trace. So far nothing. And even a success would show only that some invisible particle can be made, not that it is the dark matter out there.

**Axions.** A strong magnet and a cavity that is tuned like a radio could turn axions into microwaves. The American experiment ADMX has ruled out one standard kind of axion between 3.27 and 3.34 millionths of an electronvolt, provided that axions are all of the local dark matter <span class="ab">abstract only</span>. That is one small mark on a very long dial.

The lab assumes 0.3 GeV per cubic centimetre and a standard spread of speeds, has no background, and counts only the simplest kind of collision, where the nucleus recoils whole. Other assumptions turn the same "nothing seen" into a different excluded range. {.take}

## Could the law of gravity be wrong instead? {#ch10}

::: strings
toc: Could gravity be wrong instead?
:::

Change one rule of gravity and single galaxies are explained remarkably well. In galaxy clusters and the early universe, something unseen is still needed. {.law}

When a scale reads wrong, perhaps there is no hidden weight and the scale is broken. Neptune's story favours the hidden weight, Mercury's the broken scale. Mordehai Milgrom took the second idea seriously, in papers submitted in 1982 and published in 1983.

It is called **MOND**, for modified Newtonian dynamics. Accelerations in the outskirts of galaxies are tiny, less than a ten-billionth of gravity at the ground. Milgrom supposed that below some threshold a₀, gravity weakens more slowly than Newton says. a₀ is about 1.2 × 10⁻¹⁰ metres per second squared. Starting from rest, that would take {=ch10.year} years to bring you to walking pace (1.4 m a second).

**Its strongest point: there is one number, and no halo to choose for each galaxy.** {#p.best}

::: lab ch10-model
model.title: The same three galaxies, no halo, only different gravity
model.how: The data are those of the lab in Chapter 2. First drag a₀ to 0, which is Newton. Then drag it back to 1.2 and try all three galaxies.
ctl.g: Galaxy
gal.ngc3198: NGC 3198
gal.ngc6503: NGC 6503
gal.ddo154: DDO 154 (dwarf)
ctl.u: How heavy the stars are (mass per unit of light)
ctl.a: Threshold a₀ (10⁻¹⁰ m/s²)
cv.aria: Distance from the galaxy's centre across, rotation speed up. Points with error bars are measurements; one line is Newton's gravity, the other is MOND
cv.x: From the centre (thousand light-years)
cv.y: Speed (km/s)
cv.m: Measured
cv.b: Newton
cv.a: MOND
read.v: Measured at the edge
read.p: MOND says
read.m: Average miss per point
read.f: Levels off in the end at
say.newton: A threshold of 0 is plain Newton, with visible matter alone.
say.good: No halo, one number that is the same for every galaxy, and an average miss of {m} km/s. <em>The dark matter side has to explain this coincidence.</em>
say.poor: An average miss of {m} km/s is not good. Try another weight for the stars, or ask whether the distance was measured well.
:::

MOND also makes a prediction you can check on a calculator. The speed at the far edge depends only on the total ordinary mass M: **v⁴ = G × M × a₀**. NGC 3198 has about {=ch10.mb} billion Suns of stars and gas, which gives {=ch10.flat} km/s. The measured flat speed is 150.1. In 2016 three astronomers put 153 galaxies and about 2,700 points on one plot. The measured acceleration follows almost entirely from the visible matter, with very little scatter <span class="tag ob">Measured</span>.

It also said something in advance. In faint galaxies whose stars are spread very thin, all of the galaxy lies below the threshold, so mass should seem to be missing from the centre outwards, and the curve should rise slowly. That is what was later measured.

That pattern is real, and either side has to explain it. One side says galaxies produce it naturally as they form. The other says it is the law itself. Which is the better account is still argued <span class="tag di">Disputed</span>.

**Where it struggles:** {#p.hard}

- **Galaxy clusters.** Even with MOND, mass is still missing in the inner parts. A 2020 analysis of 20 clusters found that the same pattern works there only if the threshold is about {=ch10.cl} times that of galaxies, so it is no longer one number <span class="ab">abstract only</span>. In the Bullet Cluster, what is missing is still on the side of the galaxies, not the gas. In May 2026 a researcher who works on MOND redid the sum with Webb data and came to the same conclusion. In June another group argued that in the central regions ordinary matter would do if the big galaxies hide a great many dead stars, and granted that how those remains are spread and how they move is still to be shown <span class="ab">the June paper: abstract only</span> <span class="tag di">Disputed</span>. {#m1}
- **The microwave background and the growth of galaxies.** The original MOND is a single formula and says nothing about the early universe. In 2021 Constantinos Skordis and Tom Złośnik wrote a relativistic version that does fit the microwave background <span class="ab">abstract only</span>. The price is extra fields, which in the early universe behave much like dark matter. {#m2}
- **The solar system and double stars.** A 2024 comparison found the pattern in galaxies at odds with the Cassini spacecraft's precise tracking of Saturn by 8.7σ, or by only 1.9σ if galaxies with a central bulge are left out <span class="ab">abstract only</span>. In double stars that orbit far apart the acceleration also drops to about the threshold, which makes them a good test, but the results clash. A 2023 study of 8,611 pairs agreed with Newton and excluded the MOND prediction at 16σ, while granting that its best model did not fully reproduce the data. A 2026 paper used 36 pairs measured in more detail and found gravity 1.6 times stronger. It says that most of this comes from two of the pairs; without them the figure is about 1.2. Another paper took the same 36 pairs, modelled them differently and got 1.00, give or take about 0.2, which agrees with Newton <span class="tag di">Disputed</span>. {#m3}

One test in 2017 was quick and clean. Two neutron stars merged, and their gravitational waves and their light arrived almost together. Many theories of changed gravity had said the two would travel at different speeds, and those were out at once.

The lab uses the formula fitted in 2016, and a₀ is the result of that fit, so this is not an independent prediction. I also take stars to be equally heavy in every galaxy. At the far edge of NGC 3198 MOND comes out about {=ch10.over} km/s too high. That is not a small slip: to remove it, the galaxy would have to be about a fifth closer, or its stars only a fifth as heavy as assumed here. A review by MOND researchers also lists it among the few awkward galaxies, and suspects that its distance is overestimated. {.take}

## Dark matter vs dark energy: what is the difference? {#ch11}

::: strings
toc: Dark matter vs dark energy?
:::

Dark matter clumps and pulls things together. Dark energy is spread equally thin everywhere and speeds up the expansion. The names are alike; the evidence, the behaviour and the puzzles are not. {.law}

One is like raisins in dough, which can bunch up. The other is more like yeast, making the dough swell evenly everywhere. (The comparison ends there: yeast runs out, and dark energy does not seem to.)

::: diagram dg-budget keys=dg.budget
cap: Fig. 7  The energy budget of the universe, with lengths to scale. Today's numbers are Planck's 2018 results, from the 2025 tables of the Particle Data Group. The lower bar, when the universe was half its present size, follows from the same numbers.
aria: Two bars. Today: 4.9% ordinary matter, 26.5% dark matter, 68.5% dark energy. At half the present size: 79% matter of all kinds and 21% dark energy.
now: Today
then: When the universe was half as large
b: Ordinary
c: Dark matter
l: Dark energy
m: All matter
:::

- **How it was found.** Dark matter came from things that turn too fast and bend light too much. Dark energy came from two teams' observations of exploding stars in 1998 and 1999: distant type Ia supernovae were dimmer than expected, so the expansion is speeding up ([[how-stars-live-and-die#ch8|why these explosions can measure distance]]) <span class="ab">both: abstract only</span>. {#d1}
- **What expansion does to it.** When the universe doubles in size, dark matter thins to an eighth, because the same amount fills eight times the volume. If dark energy belongs to space itself, it does not thin at all. So it hardly counted early on and took over later ([[cosmology-expansion#step0|what expansion means]]). {#d2}
- **How dense it is.** Dark energy amounts to only about {=ch11.prot} protons per cubic metre. The dark matter near the Sun is about {=ch11.denser} times denser. So dark energy does nothing noticeable in the solar system or in a galaxy, and matters only over the largest distances. {#d3}

**Is dark energy one fixed number?** The simplest answer is Einstein's cosmological constant, which never changes. In March 2025 the DESI project used more than 14 million galaxies and quasars to measure the history of the expansion. Combined with the microwave background, it prefers a dark energy that is weakening, at 3.1σ; with different sets of supernovae added, at 2.8 to 4.2σ <span class="tag di">Disputed</span>. Physicists usually wait for 5σ before they say "discovery". What happened next:

::: diagram dg-sigma keys=dg.sigma
cap: Fig. 8  How significant "dark energy is changing" is, in order of publication, to scale. Open circles leave out supernovae. Every row includes DESI and the microwave background. The dashed line is the 5σ usually asked of a discovery.
aria: Four rows. March 2025, DESI with the microwave background, 3.1 sigma; with supernovae, 2.8 to 4.2; November 2025, after recalibrating the supernovae, 3.2; May 2026, with six years of the Dark Energy Survey added, 3.0, or 2.6 without supernovae. None reaches 5 sigma.
a: Mar 2025: DESI + microwaves
b: Mar 2025: + 3 supernova sets
c: Nov 2025: recalibrated
d: May 2026: + DES six-year data
five: 5σ
:::

- In November 2025 the Dark Energy Survey recalibrated its own supernovae, and the same combination fell from 4.2σ to 3.2σ <span class="ab">abstract only</span>. {#e1}
- In May 2026 it published results from all six years. On its own the survey gives 2.2σ; together with DESI and the microwave background, 3.0σ, or 2.6σ if supernovae are left out. The paper itself calls this a weak preference. {#e2}
- Others pull the opposite way. In October 2025 a team at Yonsei University argued that the brightness of these supernovae depends on the age of the stars, and that after correcting for it the expansion is not speeding up at all now. Early in 2026 more than a dozen supernova specialists replied that usual analyses already correct for this and what is left is negligible. In May the first team answered back <span class="ab">all three: abstract only</span>. {#e3}

So, at the end of 2026: there is dark energy, and most specialists think the evidence is solid. Whether it changes, nobody knows yet.

This is a separate account from dark matter. If dark energy really is changing, galaxies still turn too fast. And if a dark matter particle were found tomorrow, the speeding expansion would be as puzzling as before. {.take}

## What would settle it? {#ch12}

::: strings
toc: What would settle it?
:::

To settle it, two different methods must see the same thing at the same mass. Or a new law of gravity must pass every test at once, with nothing unseen added. {.law}

No detective closes a case on one witness. Dark matter has many, and all of them heard only footsteps.

**What is settled:** {#p.set}

- With gravity as we know it, what we can see is not enough, from single galaxies to the whole universe. {#a1}
- Most of what is missing is not ordinary matter. Two independent clues say so: the microwave background and deuterium. {#a2}
- If it is matter, it is slow, seldom collides and has almost nothing to do with light. {#a3}

**What is disputed:** {#p.arg}

- Where the neat pattern in galaxies comes from, and why the centres of some dwarf galaxies are so thin. {#b1}
- LZ's one hit in 2026, the gamma rays from the Milky Way's halo, and DAMA's seasons. {#b2}
- Whether dark energy changes. {#b3}

**What nobody knows:** what dark matter is, how many kinds there are, and what besides gravity it takes part in. {#p.unk}

::: diagram dg-settle keys=dg.settle
cap: Fig. 9  What we might see, and which side it would strengthen.
aria: Five pairs. Detectors of two materials agreeing on one mass would support heavy particles; one steady frequency in a cavity, axions; many very short microlensing events, primordial black holes; wide double stars departing from Newton in every team's analysis, changed gravity; nothing at all, a smaller range but no disproof.
h1: What we see
h2: What it points to
r1: Two materials, one mass
s1: Heavy particle
r2: A steady tone in a cavity
s2: Axion
r3: Many very short lensings
s3: Early black holes
r4: Wide pairs, all teams agree
s4: New gravity
r5: Nothing at all
s5: Fewer places left
:::

What to wait for in the next few years: LZ is still taking data and is aiming for 1,000 days. One analysis of that single hit estimates that, if it is real, there should be about 4.5 by then (with only one hit to go on, anything from under 1 to about 15 is possible), and that XENONnT and PandaX could check it with data they already have. Larger xenon and argon detectors are being designed.

**Next time you read "scientists find dark matter", ask five questions:** {#p.five}

- Is it gravity again, or some other effect? If it is gravity, it tells you where dark matter is, not what it is. {#q1}
- How many events are there, and how many were expected from background? {#q2}
- How many σ? Does that allow for having looked in many places? {#q3}
- Does it survive another material, another team, another way of subtracting the background? {#q4}
- Does the strength it needs clash with what dwarf galaxies and LZ have already ruled out? {#q5}

Try them on the examples in Chapter 9 and you will find that most headlines fail the fourth. That is not a scandal. It is how [[how-science-decides#ch4|a risky prediction]] ought to be treated.

To read on: [[gravitational-lensing#step5|how to weigh a lens from its ring]], [[what-is-a-black-hole#ch8|how one star's orbit weighs the black hole at the centre of the Milky Way]], [[how-the-solar-system-formed]], and [[how-gravity-bends-time#ch11|what general relativity cannot explain]].

"Nothing found" is disappointing, but every time it leaves fewer places to look. It is also possible that dark matter takes part only in gravity. Then there is no hit to wait for, and all we can do is weigh the sky ever more finely. Nobody likes that ending, but it cannot be ruled out. {.take}

::: footer
**Sources.** Overview: the Particle Data Group's 2025 reviews of dark matter, axions and Big Bang nucleosynthesis and its table of astrophysical constants, read in the relevant parts. History: J. de Swart, G. Bertone and J. van Dongen (2017), in full; G. Bertone and D. Hooper (2016), in part; F. Zwicky (1933) in English translation, in part. Galaxies: the SPARC database, F. Lelli, S. McGaugh and J. Schombert (2016); McGaugh et al. (2016), in part; T. Mistele et al. (2024), in part. Planets: NASA's planetary fact sheet. Clusters: E. Łokas and G. Mamon (2003); S. Allen et al. (2011), in part. Lenses: C. O'Riordan et al. (2025, Euclid), in part. Collisions: D. Clowe et al. (2006), in part; G. Angus et al. (2006), in part; D. Harvey et al. (2015); D. Wittman et al. (2017); S. Cha et al. (2025), in part. Microwave background: the Planck Collaboration (2018), in part, and its public data. Candidates: EROS-2 (2007); OGLE (2024); B. Carr et al. (2020), in part. Searches: LZ (2024, 2025), its high-energy event (2026), in part, Brown University's press release, and one follow-up analysis (2026), in part; COSINE-100 and ANAIS-112 (2025); Fermi on dwarf galaxies (2023); T. Totani (2025), K. Abazajian et al. (2026) and J. Foster et al. (2026), each in part; ADMX (2024). MOND: B. Famaey and S. McGaugh (2012), in part; C. Skordis and T. Złośnik (2021); Y. Tian et al. (2020); H. Desmond et al. (2024); I. Banik et al. (2023), K.-H. Chae et al. (2026), S. Saad and Y.-S. Ting (2026) and B. Famaey (2026), each in part; D. Zhang et al. (2026). Dark energy: A. Riess et al. (1998); S. Perlmutter et al. (1999); DESI (2025), in part; DES-Dovekie (2025); the Dark Energy Survey (2026), in part; J. Son et al. (2025); P. Wiseman et al. (2026); C. Chung et al. (2026). For papers without a note I read only the abstract. The full list with links is in BRIEF.md in this page's source folder.

**Models.** Chapter 2: star and gas speeds from SPARC plus a round halo with a soft centre. Chapter 3: 240 shells that never collide, moving in their own smooth gravity; size and mass are my settings, of the order of the Coma cluster. Chapter 5: four lumps of mass and background galaxies of random shape, weighed by least squares; the shape of the lumps is my setting. Chapter 7: the equations for slow growth of two kinds of matter, from 380,000 years on. Chapter 9: the standard halo model and the form factor of the xenon nucleus, 5.4 to 55 keV, no background. Chapter 10: the formula of McGaugh et al. (2016). The two lines in Fig. 4 were computed with CAMB.

Written by Claude Code (claude-opus-5-6) and checked against the sources above while writing. A separate Claude session reviewed it independently, checked sources again and recomputed the models. No astronomer has reviewed the page.
:::

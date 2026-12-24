---
lang: en
---

::: strings
doc.title: What Is a Black Hole, Really? · a long essay you can play with
doc.desc: What happens when a mass is squeezed inside 2GM/c²? Nine models you can push: escape speed reaching light speed, why black holes don't suck (until you are within 3 r_s), relativistic orbits, tidal stretching, slowed clocks, a shadow bigger than the horizon, and the evidence from stellar orbits and gravitational waves.
nav.back: ← Knowledge index
nav.lang: Language
:::

::: prose hero
Earth & Space · Astronomy · a long essay you can play with {#hero.kicker .kicker tag=div i18n=text}
:::

# What is a black hole, really? {#hero.title}

::: prose hero-2
A place even light cannot leave:<br>why it will not swallow us, and how we know it is there {#hero.sub .sub}

Everyone has heard of black holes: they swallow everything, and even light cannot get out. But what are they, really? A very heavy object, a hole, or something else? This essay asks just one question: **what is a black hole, really?** Below are nine models you can drag. By the end you will see that the answer needs only one length: squeeze a lump of mass M inside a radius of 2GM/c², and far away everything stays as it was, while close in, orbits, time and light all change. {#hero.lead .lead}

This page was written by an AI. The models are simplifications made to see one mechanism clearly. They cover only **non-rotating, uncharged** black holes (Schwarzschild black holes), and **make no claims about what lies inside the event horizon or about the “singularity”**. Every number in the text is calculated by a model on this page; the masses, distances and observed sizes of the objects have sources, listed at the bottom of the page. {#hero.note .note}
:::

::: strings
toc.label: Contents
:::

## Contents {#toc.title}

::: strings
ch1.title: The escape speed that even light cannot outrun
ch2.title: How big a black hole is depends only on how heavy it is
ch3.title: Black holes don't “suck”
ch4.title: Too close, and Newton is no longer enough
ch5.title: Stretched into spaghetti, or passing through unharmed
ch6.title: Near the horizon, time runs slow
ch7.title: The shadow of a black hole is bigger than the hole
ch8.title: One star weighs the center of the Milky Way
ch9.title: Two black holes collide, and spacetime shivers
ch10.title: So, what is a black hole, after all
:::

::: prose ch1
The smaller the same mass is squeezed, the faster you must move to escape from near it; squeezed down to a certain radius, the speed needed equals the speed of light. {#ch1.law .law}

Throw a stone upward and it falls back; the faster you throw it, the higher it goes. At 11.2 kilometers per second it never comes back. That is the **escape velocity** from Earth's surface. This number depends on only two things: how heavy Earth is and how far you are from its center. Keep the mass the same and squeeze Earth smaller, and where you stand is closer to the center, so escaping gets harder. {#ch1.p1}

In 1784, the Englishman John Michell followed this idea: what if a star were so dense that its escape velocity exceeded the speed of light? More than a decade later, the Frenchman Laplace wrote down the same speculation. They said that light from such a star would fall back, so people far away could not see it. {#ch1.p2}
:::

::: prose ch1-2
### Squeeze a celestial body {#ch1.model.title}

Pick a body and drag “Squeeze” to see how the escape velocity rises as the radius shrinks. Both axes are logarithmic; on the vertical axis each gridline is a tenfold step. The red dashed line is the radius where the escape velocity is exactly the speed of light. {#ch1.model.how .how}
:::

::: strings
ch1.model.aria: Logarithmic chart of escape velocity against radius: the smaller the radius, the larger the escape velocity, which equals the speed of light at the Schwarzschild radius
ch1.leg.v: Escape velocity
ch1.leg.c: Speed of light c
ch1.leg.rs: Radius where the escape velocity equals the speed of light
ch1.ctl.obj: Body
obj.earth: Earth
obj.sun: Sun
obj.sgra: Sagittarius A*
ch1.ctl.squeeze: Squeeze
ch1.read.r: Radius
ch1.read.v: Escape velocity
ch1.read.frac: Escape velocity ÷ c
ch1.read.rs: Schwarzschild radius rₛ
:::

::: prose ch1-3
You should have noticed: each time the radius shrinks to 1/100, the escape velocity rises tenfold, until at some radius it equals the speed of light. This radius is called the **Schwarzschild radius**, r<sub>s</sub> = 2GM/c², and it depends only on the mass M. For Earth it is 8.87 mm: Earth would have to be squeezed to the size of a marble, its radius shrunk by a factor of about 720 million. For the Sun it is 2.95 km, a factor of about 240,000 smaller than its present radius. Sagittarius A\*, at the center of the Milky Way, has 4.297 × 10⁶ solar masses, and its Schwarzschild radius is 1.27 × 10⁷ km, about 18 times the Sun's radius. {#ch1.p3}

A word of caution: the calculation above is **heuristic**, not a derivation of black holes. It treats light as if it were a stone that slows down and falls back; but light in a vacuum always travels at the speed of light and never slows to a stop. The real derivation comes from general relativity. In 1915 and 1916, Karl Schwarzschild solved for the spacetime around a non-rotating, uncharged spherical mass, and the solution has a special surface: anything that goes inside it, including light, can only move inward. This surface is called the **event horizon**, and its radius is exactly 2GM/c² as well. Newton's calculation gives the same number only as a coincidence of the formulas, not because the two theories describe the same thing. {#ch1.p4}

This model uses only Newton's escape-velocity formula and keeps the mass fixed while squeezing. Real celestial bodies cannot simply be squeezed at will; how black holes form from collapsing stars is not covered on this page. {#ch1.limit .take}
:::

::: strings
ch1.cv.x: Radius (log) →
ch1.cv.y: Escape velocity (× c)
ch1.cv.surface: Present surface
ch1.cv.s2: S2 closest approach
ch1.cv.rs: rₛ
ch1.say.start: {obj} today: radius {R}, escape velocity {v}, just {pct}% of the speed of light. To reach the speed of light, the radius would have to shrink to 1/{k} of what it is now.
ch1.say.start.sgra: Sagittarius A* has no surface to stand on. The orbit of star S2 tells us that this mass lies within {R} of the center (Chapter 8). At that distance the escape velocity is {v}, {pct}% of the speed of light.
ch1.say.squeezed: Squeezed to {R}: escape velocity {v}, {pct}% of the speed of light. Shrink the radius to 1/{k} of what it is now and it reaches the speed of light.
ch1.say.at: Radius shrunk to <em>{rs}</em>: by Newton's calculation, the escape velocity is exactly the speed of light. This is the Schwarzschild radius of this mass.
:::

::: prose ch2
The horizon radius is proportional to the mass: double the mass and the radius doubles too. So the bigger the black hole, the lower its average density. {#ch2.law .law}

r<sub>s</sub> = 2GM/c² is a straight line: every extra solar mass adds 2.95 km to the horizon radius. Black holes therefore span a wide range of sizes. GW150914, the remnant of two black holes merging, has 62 solar masses and a horizon radius of 183 km; Sagittarius A\* has more than four million solar masses; M87\*, photographed in 2019, has 6.5 × 10⁹ solar masses. {#ch2.p1}
:::

::: prose ch2-2
### From the mass of Earth to billions of solar masses {#ch2.model.title}

Drag the mass (log scale), or press the buttons below to jump to several real objects. The upper chart shows the horizon radius; the lower chart shows the mass divided by the volume of a sphere of radius rₛ. {#ch2.model.how .how}
:::

::: strings
ch2.model.aria: Two logarithmic charts: the horizon radius rises in proportion to mass; mass divided by volume falls in inverse proportion to the square of the mass, with the density of water marked as a line
ch2.ctl.mass: Mass
ch2.ctl.presets: Real objects
obj.gw: GW150914 after merger
obj.m87: M87*
ch2.read.rs: Horizon radius
ch2.read.rho: Mass ÷ sphere volume
ch2.read.water: Compared with water
:::

::: prose ch2-3
The line in the lower chart keeps falling: the radius is proportional to the mass, so the volume is proportional to the cube of the mass, and the average “density” is in inverse proportion to the square of the mass. For a black hole of one solar mass this number is 1.8 × 10¹⁹ kg/m³; for Sagittarius A\* it is about 1.0 × 10⁶ kg/m³, roughly 1,000 times the density of water; above about 140 million solar masses it drops below that of water. M87\*, whose horizon radius is about 128 Earth–Sun distances, comes to only 0.44 kg/m³. {#ch2.p2}

So “a black hole is an extremely dense object” holds only for small black holes. To decide whether a lump of mass is a black hole, what matters is not its density but whether all of it has fallen inside its own r<sub>s</sub>. The tides, clocks and shadows in the chapters that follow likewise scale with r<sub>s</sub>, and so with mass. {#ch2.p3}

“Mass divided by volume” is only a bookkeeping number: the space inside the horizon is not an ordinary ball, and the mass is not spread out evenly. This page makes no claims about the inside of the horizon. {#ch2.limit .take}
:::

::: strings
ch2.cv.y1: Horizon radius
ch2.cv.y2: Mass ÷ volume (kg/m³)
ch2.cv.x: Mass (solar masses, log) →
ch2.cv.earth: Earth's radius
ch2.cv.sun: Sun's radius
ch2.cv.au: Earth–Sun distance
ch2.cv.water: Water
ch2.say.dense: {m}: horizon radius {rs}; mass divided by the volume of this sphere is {rho}, {x} times the density of water.
ch2.say.thin: {m}: horizon radius {rs}; mass divided by the volume of this sphere is only {rho}, less dense than water (1,000 kg/m³).
:::

::: prose ch3
At the same distance, a black hole pulls just like any other object of the same mass; what changes an orbit is the mass, not how small the object has been squeezed. {#ch3.law .law}

In movies, black holes are vacuum cleaners that suck in everything around them. But in the formula from the last chapter, gravity depends only on mass and distance. Swap the Sun for a black hole of the same weight, and Earth is still one Earth–Sun distance away, feeling exactly the same pull. {#ch3.p1}

What differs is how close you can get. The Sun's surface lies 696,000 km from its center; go any further in and you are inside the Sun. A black hole of the same mass packs that mass inside 2.95 km, so you could keep approaching until you are near the red line from Chapter 1, and only there does gravity become extreme. {#ch3.p2}
:::

::: prose ch3-2
### Replace the Sun with a black hole {#ch3.model.title}

Press “Replace the Sun with a black hole” to see how Earth's orbit changes. Then drag “Mass at the center”: Earth returns to its starting point on the right, and at that moment the central mass becomes this value, so you can see how the orbit changes. {#ch3.model.how .how}
:::

::: strings
ch3.model.aria: Top view: the center is the Sun or a black hole of the same mass, and Earth orbits it, leaving a trail
ch3.btn.swap: Replace the Sun with a black hole
common.restart: Start over
ch3.ctl.mass: Mass at the center
ch3.read.r: Distance from the center
ch3.read.v: Earth's speed
ch3.read.t: One orbit
ch3.read.pull: Pull on Earth (acceleration)
:::

::: prose ch3-3
Swap in a black hole and the orbit does not budge: one year is still 365.3 days, and Earth feels only “how heavy and how far”. What changes the orbit is the mass itself. If the center becomes twice as heavy, Earth is pulled into an ellipse whose closest point is only 0.33 Earth–Sun distances and which takes 140.6 days per orbit; with half the mass, Earth leaves at exactly the escape velocity (the circular-orbit speed times √2 is the escape velocity). Behind this are Newton's **law of universal gravitation** and the **shell theorem**: to things outside it, a spherically symmetric body acts as if all its mass were concentrated at one point at its center. For the rules of orbits themselves, see <a href="../gravity-orbits/#step1">Gravity and Orbits</a>. {#ch3.p3}

So a black hole does not actively suck things in. Something falling into a black hole, like something falling toward the Sun, must first lose its orbital speed. An object orbiting a black hole, with no friction and no collisions, would keep going around. This claim has a limit: within 3 r<sub>s</sub> of the hole there are no stable circular orbits left, and anything that close falls in even without losing speed, which never happens in Newtonian gravity. That is the next chapter. {#ch3.p4}

This uses Newtonian gravity; at one Earth–Sun distance, the difference from relativity is too small to see. The mass “suddenly changing” is only a thought experiment, used to see what mass does. {#ch3.limit .take}
:::

::: strings
ch3.cv.orbit: Original orbit (1 AU)
ch3.cv.sun: Sun
ch3.cv.bh: Black hole of the same mass
ch3.cv.scale: Sun and black hole not drawn to scale
ch3.unit.never: never returns
ch3.say.same.sun: With the Sun at the center, Earth goes around in {T} days. Now press “Replace the Sun with a black hole”.
ch3.say.same.bh: Replace it with a black hole of the same mass and the orbit does not change at all: one orbit still takes {T} days, and the pull is the same. Without sunlight, gravity is still there.
ch3.say.heavier: The mass at the center becomes {f} solar masses: the pull grows, and Earth is drawn into a flatter ellipse, coming as close as {peri} AU, with one orbit taking {T} days. It is the mass that changes the orbit.
ch3.say.lighter: Only {f} solar masses remain at the center: the pull is not enough, and Earth is flung onto a larger ellipse, reaching as far as {apo} AU, with one orbit taking {T} days.
ch3.say.half: With the mass exactly halved, Earth's speed at this moment equals the new escape velocity. It leaves along a parabola and never returns.
ch3.say.escape: Only {f} solar masses remain at the center: Earth's speed exceeds the escape velocity, and it flies off along a hyperbola.
:::

::: prose ch4
Within a few rₛ of a black hole, gravity is stronger than Newton says: orbits no longer close, and there is no stable circular orbit inside 3 rₛ. {#ch4.law .law}

In Newtonian gravity, anything circling a point with even a little sideways speed has a “centrifugal” effect holding it back: the closer it gets, the faster it goes round, and the faster it goes round, the more it is flung outward. So Newton's ellipses can come very close without falling in. {#ch4.p1}

General relativity changes one thing: near a mass, gravity has an extra term, which grows as the distance shrinks even faster than the centrifugal effect does. Far away it is too small to matter; within a few r<sub>s</sub>, it crushes the “centrifugal barrier”. {#ch4.p2}
:::

::: prose ch4-2
### One starting point, two kinds of gravity {#ch4.model.title}

Drag the starting distance and the sideways speed (a Newtonian circular orbit has speed 1), and switch between “Relativity” and “Newton”. One panel shows the orbit. The other shows the “effective potential”: the grey curve is like a slope, the dashed gold line is the object's energy, and where the gold line meets the grey curve is where it turns back. {#ch4.model.how .how}
:::

::: strings
ch4.model.aria: Left: an orbit around a black hole, with the horizon, photon sphere and innermost stable circular orbit drawn; right: the effective potential curve and the energy line
ch4.leg.horizon: Horizon 1 rₛ
ch4.leg.photon: Photon sphere 1.5 rₛ
ch4.leg.isco: Innermost stable circular orbit 3 rₛ
ch4.leg.path: Orbit
ch4.leg.energy: Energy
ch4.ctl.r0: Starting distance
ch4.ctl.k: Sideways speed
ch4.ctl.theory: Theory of gravity
ch4.th.gr: Relativity (Schwarzschild)
ch4.th.newton: Newton
common.replay: Play again from the start
ch4.read.peri: Closest point
ch4.read.apo: Farthest point
ch4.read.prec: Closest point advances per orbit
ch4.read.other: Closest point under the other theory
:::

::: prose ch4-3
The default starting point is at 10 r<sub>s</sub>, with a sideways speed 0.9 times that of a Newtonian circular orbit. Under Newtonian gravity this is a closed ellipse reaching as close as 6.81 r<sub>s</sub>; under relativity it falls to 4.23 r<sub>s</sub>, and its closest point turns forward 153.4° per orbit. Lower the sideways speed to 0.8, and Newton's ellipse comes as close as 4.71 r<sub>s</sub>, while under relativity it falls straight into the horizon. Drag these two sliders back and forth and you will hit a floor: no stable circular orbit can be found within 3 r<sub>s</sub>. This radius is called the **innermost stable circular orbit** (ISCO). Further in, at 1.5 r<sub>s</sub>, even light can circle the black hole, but that balance breaks at the slightest touch; this ring is called the **photon sphere**, and Chapter 7 will use it again. {#ch4.p3}

Far away this correction is small, but it is not zero: the orbit turns forward a little on every revolution. The star S2 at the center of the Milky Way has already revealed this effect, and Chapter 8 works it out. {#ch4.p4}

The time in the model is the clock of the orbiting object itself; to a distant observer, objects approaching the horizon appear to run slower and slower (Chapter 6). The black hole here does not rotate; for a spinning black hole, the position of the innermost stable circular orbit changes, which this page does not calculate. {#ch4.limit .take}
:::

::: strings
ch4.unit.plunge: Falls into the horizon
ch4.unit.escape: Escapes
ch4.cv.gr: Relativity
ch4.cv.newton: Newton
ch4.cv.x: Distance from the center (rₛ)
ch4.cv.y: Effective potential
ch4.say.gr.bound: Relativity: it swings back and forth between {rp} and {ra} rₛ, and on each orbit the closest point creeps forward by {prec}°, so the path looks like a rosette. Under Newtonian gravity, with the same starting conditions, the closest point is {op} rₛ, and it returns to the same place every orbit.
ch4.say.gr.deep: Relativity: it keeps falling until it reaches {rp} rₛ before turning back, which is inside 3 rₛ. There is no stable circular orbit there, so it only passes through. Each orbit its closest point creeps forward by {prec}°. Under Newtonian gravity the closest point is only {op} rₛ.
ch4.say.gr.plunge: Relativity: the sideways speed is not enough; as it approaches, the “centrifugal barrier” collapses, and it falls all the way into the horizon. Under Newtonian gravity, the same starting conditions give only an ellipse with its closest point at {op} rₛ.
ch4.say.gr.circle: Relativity: this is exactly a circular orbit of radius {ra} rₛ. Under Newtonian gravity the same starting conditions give a closest point at {op} rₛ.
ch4.say.newton.grbound: Newton: it swings back and forth between {rp} and {ra} rₛ; the orbit closes and returns to the same place each time. Switch to relativity, and the closest point moves to {op} rₛ, advancing {oprec}° per orbit.
ch4.say.newton.grplunge: Newton: it swings back and forth between {rp} and {ra} rₛ; the orbit closes. Switch to relativity, and the same starting conditions fall into the horizon.
ch4.say.newton.circle: Newton: this is exactly a circle of radius {ra} rₛ, returning to the same place each orbit. Switch to relativity, and the closest point moves to {op} rₛ.
ch4.say.newton.circle.grplunge: Newton: this is exactly a circle of radius {ra} rₛ, returning to the same place each orbit. Switch to relativity, and the same speed is not enough to keep it circling: in relativity, a circle of the same radius needs more speed, so it falls all the way into the horizon.
ch4.say.newton.inside: Newton: it swings back and forth between {rp} and {ra} rₛ. Newtonian gravity has no horizon, so this ellipse passes through the black disk drawn; switch to relativity, and the same starting conditions fall into the horizon.
ch4.say.escape: Its energy is positive, so it flies away and does not come back.
:::

::: prose ch5
What tears you apart is not gravity itself but the difference in gravity between your head and your feet. At the horizon it is in inverse proportion to the square of the mass, so the bigger the black hole, the gentler it is. {#ch5.law .law}

Standing on the ground, your feet are about two meters closer to Earth's center than your head, so they feel slightly stronger gravity. This difference is only 6.3 × 10⁻⁷ g (g is the gravitational acceleration at the surface), far too small to feel. The Moon pulls on the near and far sides of Earth's oceans by different amounts, and this difference <a href="../what-causes-tides/#ch1">causes the tides</a>, which is why such a “difference” is called **tidal force**. {#ch5.p1}

The head-to-foot difference is roughly 2GM·L/r³, where L is your height. It changes with the cube of the distance: halve the distance and the difference becomes 8 times larger. At the horizon, r = r<sub>s</sub>; substituting r<sub>s</sub> ∝ M from the previous chapter, the tidal force at the horizon is in inverse proportion to the square of the mass. {#ch5.p2}
:::

::: prose ch5-2
### How big is the difference between head and feet {#ch5.model.title}

Drag the black hole's mass and your distance from the center (in units of rₛ, log scale). Your height is taken as 2 meters. The cyan line is the pull difference between head and feet; the gold dashed line is 1 g, meaning a pull difference equal to your own weight. {#ch5.model.how .how}
:::

::: strings
ch5.model.aria: Log chart of the head-to-foot pull difference against distance from the center, marked with the horizon and the 1 g line
ch5.leg.dg: Head-to-foot pull difference
ch5.leg.oneg: 1 g (equal to your weight)
ch5.leg.horizon: Horizon
ch5.ctl.mass: Black hole mass
ch5.ctl.r: Distance from center
ch5.read.dg: Head-to-foot pull difference
ch5.read.r: Distance from the center
ch5.read.r1: Where the pull difference equals your weight
ch5.read.h: Horizon radius
:::

::: prose ch5-3
The default is a black hole of 10 solar masses. At its horizon, the head-to-foot pull difference is 2.1 × 10⁷ g; already at 8,150 km from the center, or 276 r<sub>s</sub>, the difference exceeds your weight. At the horizon of Sagittarius A\*, this difference is only 1.1 × 10⁻⁴ g. Taking “the pull difference equals your weight” as the boundary, the dividing line lies at about 46,000 solar masses: a black hole lighter than that stretches and tears you apart before you reach the horizon; a heavier one lets you pass through the horizon intact. The first case is humorously called **spaghettification**. {#ch5.p3}

Something may surprise you: 2GML/r³ was originally Newton's expression, yet for a person falling freely along a radial line, general relativity gives the same head-to-foot stretching (with r understood in Schwarzschild coordinates). At the same time the body is squeezed sideways, by half as much as it is stretched. {#ch5.p4}

A person is treated as a 2-meter rod, and the body's tolerance for stretching is not considered, so the dividing line for “tearing apart” is only an order-of-magnitude estimate. What happens inside the horizon is not discussed on this page. {#ch5.limit .take}
:::

::: strings
ch5.unit.r1: {d}<small>{k} rₛ</small>
ch5.unit.inside: inside the horizon
ch5.cv.x: Distance from the center (rₛ, log) →
ch5.cv.y: Head-to-foot pull difference
ch5.say.over: Here, the pull difference between head and feet is {dg} g, which is {dg} times your weight. The difference already exceeds your weight at {r1} ({k} rₛ), while still far from the horizon; at the horizon it is {dgH} g.
ch5.say.before: Here the pull difference is {dg} g, not yet your weight. Going further in, it exceeds your weight at {r1} ({k} rₛ); at the horizon it is {dgH} g.
ch5.say.before.near: Here the pull difference is {dg} g, not yet your weight. It only exceeds your weight at {r1} ({k} rₛ), close to the horizon; at the horizon it is {dgH} g.
ch5.say.over.near: Here, the pull difference between head and feet is {dg} g, which is {dg} times your weight. This black hole is close to the dividing line: the difference only exceeds your weight at {r1} ({k} rₛ), near the horizon; at the horizon it is {dgH} g.
ch5.say.gentle: This black hole is big enough: even at the horizon the pull difference is only {dgH} g, less than your weight. In this model you can pass through the horizon intact, and nothing marks the moment you cross it. Here the pull difference is {dg} g.
:::

::: prose ch6
A clock hovering near a black hole runs slower than a distant clock, by the factor √(1 − rₛ/r); the closer to the horizon, the closer it comes to stopping. {#ch6.law .law}

General relativity says that how fast time runs depends on where you are in a gravitational field. For a clock hovering motionless at radius r outside a non-rotating black hole (or outside any spherical body), when a distant clock ticks one second, it ticks only √(1 − r<sub>s</sub>/r) seconds. The clock is not broken: everything there, heartbeats and atomic vibrations alike, slows by the same ratio, and the hovering person notices nothing unusual. {#ch6.p1}
:::

::: prose ch6-2
### Two clocks {#ch6.model.title}

Drag the hovering position (in units of rₛ; the part near the horizon is magnified). The two clocks start at the same moment; watch how far the gold one falls behind. Then switch the black hole's mass to see how much thrust hovering requires. {#ch6.model.how .how}
:::

::: strings
ch6.model.aria: Two clocks: a distant clock and a hovering clock; on the right, a curve shows how the clock rate changes with the hovering position
ch6.ctl.x: Hovering position
ch6.ctl.mass: Black hole mass
obj.stellar: 10 solar masses
ch6.btn.reset: Realign the two clocks
ch6.read.rate: Seconds here per distant second
ch6.read.hour: Far-away time per hour here
ch6.read.acc: Acceleration needed to hover
ch6.read.light: Stretch of light sent from here
:::

::: prose ch6-3
The default position is 1.5 r<sub>s</sub>, where the clock rate is 0.577; at 1.01 r<sub>s</sub> it becomes 0.0995, so staying there for 1 hour means roughly 10 hours pass far away. The price is thrust: hovering at 1.01 r<sub>s</sub> around Sagittarius A\* requires 3.6 × 10⁶ g. Light emitted from there also slows by the same ratio on its way to a distant observer: its frequency falls and its wavelength stretches; this is called **gravitational redshift**. The closer to the horizon the light is emitted, the dimmer and redder it looks from far away, which is one more reason black holes look black. {#ch6.p2}

The same effect appears on Earth. Put Earth's r<sub>s</sub> and radius into the same formula, and a clock on the ground runs slower than a distant one by 7.0 × 10⁻¹⁰. The orbital radius of GPS satellites is about 26,600 km; there gravity is weaker, and their clocks run 45.7 microseconds per day faster than clocks on the ground. But the satellites move fast, and by <a href="../../../physics/modern/relativity/#step0">Special Relativity</a> they run 7.2 microseconds per day slower, so in total they gain about 38 microseconds per day. Satellite clocks are set slow before launch to cancel this. {#ch6.p3}

The clocks here are “hovering”, held up by rockets; the view of someone falling freely is different, which this page does not calculate. For Earth and GPS only the gravity and the satellite speed are counted; corrections such as Earth's rotation are not included. For how far off your position would really be without this correction, see [[how-gps-finds-you#ch7|How Does GPS Work, chapter 7]]. For why a clock runs faster a little higher up, see [[how-gravity-bends-time#ch3|General Relativity Explained, chapter 3]]. Stay near a black hole for a while and you come back into everyone else’s future; see [[is-time-travel-possible#ch2|Is Time Travel Possible?, chapter 2]]. {#ch6.limit .take}
:::

::: strings
ch6.cv.far: Distant clock
ch6.cv.near: Hovering clock
ch6.cv.x: r/rₛ − 1 (log) →
ch6.cv.y: Clock rate
ch6.say.far: At {x} rₛ, the clock runs only {pct}% slow. Far away this effect is small, but it is always there.
ch6.say.mid: At {x} rₛ, while the distant clock ticks 1 second, here it ticks only {f} seconds. Hovering here requires a thrust of {acc} g.
ch6.say.near: Only {gap} rₛ from the horizon: one hour passes here while {hr} hours pass far away. Hovering takes a thrust of {acc} g, and the closer to the horizon, the greater it gets; at the horizon it would be infinite, so nothing can hover on the horizon.
:::

::: prose ch7
Light whose aim line passes within 2.6 rₛ of the center is swallowed, so the dark shadow seen from afar has a radius about 2.6 times that of the horizon. {#ch7.law .law}

Light is bent by gravity. Far away it bends only a little; the <a href="../gravitational-lensing/#step0">Gravitational Lensing</a> page on this site covers exactly this range. Close to a black hole it bends so strongly that it can go around in circles. The photon sphere of Chapter 4 lies at 1.5 r<sub>s</sub>, where light can circle the black hole, but that balance breaks at the slightest touch. {#ch7.p1}
:::

::: prose ch7-2
### Light coming from the left {#ch7.model.title}

Drag the “aim distance” b: light comes in from the left in parallel rays, and b is how close to the center it would pass if it did not bend. The grey lines are rays with various values of b; the gold line is the one you have chosen. The smaller panel is what a distant camera sees; the gold circle marks your chosen b. {#ch7.model.how .how}
:::

::: strings
ch7.model.aria: Left: parallel light rays coming from the left toward the black hole; those close in are swallowed, those farther out bend; right: the dark shadow seen from afar compared with the size of the horizon
ch7.leg.ray: Your chosen light
ch7.leg.fan: Other light
ch7.leg.photon: Photon sphere 1.5 rₛ
ch7.leg.horizon: Horizon
ch7.ctl.b: Aim distance b
ch7.read.fate: Fate of this beam
ch7.read.min: Closest distance to the center
ch7.read.def: Deflection angle
ch7.read.bc: Capture threshold for b
:::

::: prose ch7-3
With the default b = 3 r<sub>s</sub>, the light is deflected by about 98.5°. Drag b downward past 2.60 r<sub>s</sub>, and the light is swallowed, even though its aim line is still some distance from the horizon. So when we look at a black hole from afar, the radius of the dark shadow is √27/2 ≈ 2.60 r<sub>s</sub>, not 1 rₛ: the horizon hides inside a shadow much larger than itself. The ring of bright light at the edge of the shadow comes from light that grazes the photon sphere and from the glowing gas around the hole. {#ch7.p2}

In 2022, the Event Horizon Telescope (EHT) released a photograph of Sagittarius A\*: a bright ring 51.8 ± 2.3 microarcseconds across, from which the shadow's diameter is inferred to be 48.7 ± 7.0 microarcseconds (1 degree is 3.6 × 10⁹ microarcseconds). Putting in the mass measured from the star's orbits (4.297 × 10⁶ solar masses) and the distance (8,277 parsecs), this model predicts a shadow 53 microarcseconds across, consistent with the observation within the errors. A spinning black hole's shadow can shrink by up to about another 8%; this is not calculated here. The 2019 photograph of M87\* shows a ring 42 ± 3 microarcseconds across, from which the mass is estimated at 6.5 × 10⁹ solar masses. {#ch7.p3}

The rays are computed from the ray equation of a Schwarzschild black hole, and only one plane is drawn. The real image also depends on how the surrounding gas glows, the angle from which we look, and how the black hole spins. {#ch7.limit .take}
:::

::: strings
ch7.unit.captured: Swallowed
ch7.unit.escaped: Escaped
ch7.cv.from: Light coming from the left
ch7.cv.view: Seen from afar
ch7.say.direct: Light aimed straight at the horizon itself cannot, of course, come back.
ch7.say.miss: This beam's aim line is {b} rₛ from the center: it would have passed outside the horizon, but it was still pulled in. Any light with b smaller than {bc} rₛ cannot come back.
ch7.say.loop: This beam is deflected by {def}°, more than a half-turn (180°): at {min} rₛ from the center it wraps around the black hole. The closer b is to {bc} rₛ, the more it wraps around.
ch7.say.bend: This beam is deflected by {def}°, and comes as close as {min} rₛ to the center.
ch7.say.weak: Far away, it deflects by only {def}°, close to the {weak}° given by the weak-field formula 2rₛ/b. Gravitational lensing works in exactly this range.
:::

::: prose ch8
Measure how long a star takes to orbit and how big its orbit is, and Kepler's third law tells you how heavy the center is; then check how small a space that mass is packed into. {#ch8.law .law}

The center of the Milky Way lies in the direction of Sagittarius and is hidden behind dust: visible light cannot get through, but infrared can. Since the 1990s, two teams, one led by Germany's Reinhard Genzel and the other by America's Andrea Ghez, have tracked the stars there, and the two shared half of the 2020 Nobel Prize in Physics for it. One of those stars, S2, takes 16.0 years per orbit; its orbit is very elongated, with an eccentricity of 0.88. {#ch8.p1}
:::

::: prose ch8-2
### The orbit of S2 {#ch8.model.title}

The star is played back fast, about 1.6 years per second. The telescope measures angles directly: the orbit's semi-major axis is 125.058 milliarcseconds. Drag “Distance to the Galactic center” to convert the angle into a length, and see how the calculated mass changes. {#ch8.model.how .how}
:::

::: strings
ch8.model.aria: Star S2 on its elliptical orbit around Sagittarius A*, with a scale bar
ch8.ctl.d: Distance to the Galactic center
ch8.read.m: Central mass
ch8.read.peri: Closest point
ch8.read.v: Speed at this moment
ch8.read.y: Time since the last closest approach
:::

::: prose ch8-3
At the measured distance of 8,246.7 parsecs, S2's semi-major axis is 1,031 Earth–Sun distances, and the central mass is 4.26 × 10⁶ solar masses. At its closest approach, S2 is only 119 Earth–Sun distances from the center, which is 1,414 times this mass's r<sub>s</sub>, and its speed is about 7,740 km/s, or 2.6% of the speed of light. This mass is very sensitive to distance: a distance 10% larger means a mass 33% larger. {#ch8.p2}

<span class="tag h">Fairly confident</span>More than four million solar masses lie within S2's closest approach; fits also show that any mass spread out inside S2's orbit accounts for at most about 0.1% of the central mass. Packing so much mass into so small a place without it shining, the simplest explanation is a black hole. The effect from Chapter 4 shows up here too: by the weak-field formula of general relativity, 6πGM/(c²a(1−e²)), S2's closest point should advance by 12.2 arcminutes per orbit; the GRAVITY team's 2020 measurement of about 12 arcminutes agrees with general relativity. In 2018 they also measured the gravitational redshift of light from S2 at its closest approach, the effect from Chapter 6. {#ch8.p3}

Here S2 and the center are treated as a two-body problem, using only Kepler's laws; the distance and angular size are taken from the GRAVITY 2020 fit, which itself carries errors. The 4.297 × 10⁶ solar masses used in Chapters 1 and 7 come from GRAVITY's updated 2022 fit (distance 8,277 parsecs) and differ from the 4.26 × 10⁶ here by less than 1%. “It is a black hole” is an inference: it rules out many other explanations, but no one has directly seen the horizon. {#ch8.limit .take}
:::

::: strings
ch8.unit.peri: {au} AU<small>{k} rₛ</small>
ch8.unit.v: {v} km/s<small>{pct}% of light speed</small>
ch8.cv.sgra: Sagittarius A*
ch8.cv.bar: 100 AU
ch8.say.ref: At the measured distance of {D} parsecs, S2's semi-major axis is {a} AU, and Kepler's third law gives a central mass of {m} solar masses.
ch8.say.far: If the distance were {D} parsecs ({dd}% farther than measured), the same angle would correspond to an orbit of {a} AU, and the calculated mass would be {m} solar masses, {dm}% higher: mass scales with the cube of the distance.
ch8.say.near: If the distance were {D} parsecs ({dd}% closer than measured), the same angle would correspond to an orbit of {a} AU, and the calculated mass would be {m} solar masses, {dm}% lower: mass scales with the cube of the distance.
:::

::: prose ch9
As two black holes orbit each other, they radiate energy as gravitational waves; so they spiral closer and move faster, and the frequency sweeps upward like a bird's call. {#ch9.law .law}

On 14 September 2015, the two LIGO detectors in the United States recorded a signal lasting less than a second, with its frequency sweeping from 35 Hz to 250 Hz. Fits show it came from two black holes about 1.3 billion light-years away, with 36 and 29 solar masses, which merged into one black hole of 62 solar masses; about 3 solar masses were converted into the energy carried away by gravitational waves. {#ch9.p1}
:::

::: prose ch9-2
### Chirp {#ch9.model.title}

Drag the masses of the two black holes to see how long it takes, and how many cycles, to sweep from 35 Hz up to the “innermost stable circular orbit” of Chapter 4. The upper chart shows the waveform, played at one-tenth speed; the lower chart shows the frequency. {#ch9.model.how .how}
:::

::: strings
ch9.model.aria: Gravitational-wave waveform and frequency rising over time until the innermost stable circular orbit
ch9.ctl.m1: Black hole 1
ch9.ctl.m2: Black hole 2
ch9.read.mc: Chirp mass
ch9.read.f: Frequency at the innermost stable circular orbit
ch9.read.t: From 35 Hz to there
ch9.read.n: Number of wave cycles
:::

::: prose ch9-3
For 36 and 29 solar masses, the model's chirp mass is 28.1, and the sweep from 35 Hz to 68 Hz (at 3 r<sub>s</sub> of the total mass; see Chapter 4) takes 0.16 seconds and 7.1 cycles. At that point the two black holes are about 576 km apart, while the Sun's radius is 696,000 km. LIGO's signal keeps rising to 250 Hz; that last stretch is the final plunge and the merging of the two horizons, which needs supercomputers solving Einstein's equations; this formula cannot calculate it. The merged black hole has 62 solar masses and a horizon radius of 183 km. {#ch9.p2}

<span class="tag h">Fairly confident</span>This is the third independent line of evidence. The shape of the signal tells us the masses; and objects of a few tens of solar masses that can orbit this close and this fast without colliding must be packed within a few hundred kilometers. Among known objects, only black holes can do this. {#ch9.p3}

The chirp formula is the lowest-order approximation (quadrupole radiation only, with the two black holes treated as points); it does not account for the stretching of the signal by cosmic expansion (about 9% for this event), nor for the merger itself or the ringdown of the remnant. {#ch9.limit .take}
:::

::: strings
ch9.cv.y1: Waveform (schematic amplitude)
ch9.cv.y2: Frequency (Hz)
ch9.cv.x: Time (s; 0 = ISCO)
ch9.say.ok: {m1} and {m2} solar masses: chirp mass {mc}; sweeping from 35 Hz to {f} Hz takes {t} s and {n} cycles. The larger the chirp mass, the faster the sweep; the larger the total mass, the lower the frequency where it ends.
ch9.say.heavy: A pair this heavy has a frequency of only {f} Hz at the innermost stable circular orbit, close to 35 Hz or even lower: by the time the signal enters this band, the merger is already under way, and this simple formula does not reach it.
:::

::: prose ch10
A black hole is the spacetime left behind when a lump of mass falls inside 2GM/c²: seen from far away it is just mass; seen up close, orbits, time and light all change. {#ch10.law .law}

Back to the opening question. A black hole is not some special “thing”, but the shape of spacetime around a lump of mass that has entirely fallen inside its own r<sub>s</sub>. Far away it is no different from a star of the same weight (Chapter 3); close in, to a few r<sub>s</sub>, orbits are no longer stable (Chapter 4), clocks slow (Chapter 6), and light is swallowed (Chapter 7). Since r<sub>s</sub> is set by the mass, everything scales with mass: a small black hole tears you apart before you even reach the door, while a big one lets you walk through intact (Chapter 5). We believe they exist on the strength of three independent lines of evidence: stellar orbits (Chapter 8), the size of the shadow (Chapter 7), and gravitational waves from mergers (Chapter 9). The next time you read black-hole news, you can start by asking three questions: {#ch10.p1}

{.qs}
1. **How heavy is it?** The mass sets r<sub>s</sub>, and with it the size, the tides, the shadow and the frequency at merger. A few solar masses and several billion solar masses are two completely different things. {#ch10.q1}
2. **How far from it are we talking about?** Several hundred r<sub>s</sub> out, it is just ordinary gravity; only within a few r<sub>s</sub> do unstable orbits, strongly slowed time and light that circles the hole appear. {#ch10.q2}
3. **What was measured, and what was inferred?** The mass comes from orbits or waveforms, the shadow from a photograph; no observation can tell us “what is inside the horizon”. {#ch10.q3}

Four more things, which this page has deliberately left undeveloped: {#ch10.p2}

- <span class="tag l">No answer yet</span>**Inside**: this page makes no claims about what lies inside the event horizon or about the so-called “singularity”. Physicists generally think that general relativity must be replaced there by a more complete theory, but that theory does not yet exist. {#ch10.c1}
- **Spin and charge**: real black holes spin (Kerr black holes), and spin changes the innermost stable circular orbit and the shape of the shadow; this page only calculates non-spinning, uncharged Schwarzschild black holes. {#ch10.c2}
- <span class="tag m">Theoretical prediction, not observed</span>**Hawking radiation**: quantum theory predicts that a black hole has a temperature T = ħc³/(8πGMk<sub>B</sub>). A black hole of one solar mass has a temperature of 6.2 × 10⁻⁸ K, and Sagittarius A\* 1.4 × 10⁻¹⁴ K; both are far below the 2.7 K of the cosmic microwave background, so astrophysical black holes absorb more than they radiate. Only black holes lighter than 4.5 × 10²² kg (0.75% of Earth's mass) would be hotter than the microwave background. For astrophysical black holes this radiation can be ignored. {#ch10.c3}
- **Formation**: this page does not cover how stars collapse into black holes, or how the black holes at the centers of galaxies grow. For the collapsing star, see <a href="../how-stars-live-and-die/#ch8">How Stars Live and Die, chapter 8</a>. {#ch10.c4}

*A black hole* is the spacetime left behind when a lump of mass falls inside 2GM/c². Seen from afar, it is just mass; seen up close, it changes orbits, time and light; how “frightening” it is depends on how heavy it is and how close you get. {#ch10.sum .sum tag=div}

Related pages: <a href="../gravity-orbits/">Gravity and Orbits</a> (the orbits of Chapter 3), <a href="../gravitational-lensing/">Gravitational Lensing</a> (weak-field bending in Chapter 7), <a href="../kepler-orbits/">Orbital Motion</a> (Kepler's laws in Chapter 8), and <a href="../../../physics/modern/relativity/">Special Relativity</a> (velocity effects in Chapter 6). {#ch10.links style="margin-top:2em"}
:::

::: prose footer
What Is a Black Hole, Really? · <a href="../../../">knowledge.integ.life</a><br>Models in this essay: Newtonian escape velocity and the Schwarzschild radius; planetary orbits under the shell theorem (velocity Verlet integration); orbits of massive particles in Schwarzschild spacetime with the effective potential, and the light-ray equation (fourth-order Runge–Kutta integration); radial tide 2GML/r³; gravitational time dilation of a hovering clock √(1 − rₛ/r); Kepler's third law; the lowest-order chirp formula for gravitational waves; Hawking temperature. All are simplifications for teaching, and they apply only to non-rotating, uncharged black holes.<br>Data sources: CODATA 2022 (G, ħ); IAU 2015 Resolution B3 (GM and radii of the Sun and Earth); GRAVITY Collaboration 2020 (S2 orbit, mass, distance, periapsis precession) and 2018 (S2 periapsis and gravitational redshift); Event Horizon Telescope 2022 (ring and shadow of Sagittarius A\*, with mass and distance from GRAVITY 2022) and 2019 (M87\*); LIGO/Virgo 2016 (GW150914); Ashby 2003, Living Reviews in Relativity (GPS); Fixsen 2009 (microwave background temperature); University of St Andrews MacTutor History of Mathematics archive (Michell, Laplace, Schwarzschild). {#footer .wrap tag=div}
:::

::: strings
u.mm: {v} mm
u.m: {v} m
u.km: {v} km
u.au: {v} AU
u.kms: {v} km/s
u.msun: {v} M☉
u.rho: {v} kg/m³
u.times: {v} times
u.days: {v} days
u.mms2: {v} mm/s²
u.rs: {v} rₛ
u.deg: {v}°
u.g: {v} g
u.hours: {v} hours
u.pc: {v} pc
u.yr: {v} years
u.hz: {v} Hz
u.s: {v} s
:::

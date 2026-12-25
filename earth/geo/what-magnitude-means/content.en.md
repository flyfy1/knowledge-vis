---
lang: en
---

::: strings
doc.title: What “Magnitude 7” Means · Why Earthquakes Can’t Be Forecast
doc.desc: The “7” in the news measures how much of a fault slipped and how far. How hard your house shakes depends on distance, depth and the ground beneath it. Earthquakes can be given odds, but not a date. Eight draggable models: spring and block, moment magnitude, intensity attenuation, warning seconds, a block grid, the Gutenberg–Richter law, aftershock probability and a forecasting game.
nav.back: ← Knowledge Index
nav.lang: Language
:::

::: prose hero
Earth · Geology · An Interactive Essay {#hero.kicker .kicker tag=div i18n=text}
:::

# What “Magnitude 7” Really Means {#hero.title}

::: prose hero-2
What magnitude measures, why your house shakes harder than the next one,<br>and why nobody can say which day the next one will hit {#hero.sub .sub}

The news says “a magnitude 7 earthquake struck.” Where does that 7 come from? Does it measure how violent the quake is, or how hard your house shakes? Seismometers cover the globe and scientists have watched for more than a century, so why can no one say in advance which day a quake will strike? This essay answers just one question: **what does “magnitude 7” actually measure, and why can it be calculated yet not forecast?** There are eight models below, and every one can be dragged. By the end you will see that the answers come from one mechanism: a fault slowly stores up force, then releases it in a few seconds. How slowly it stores, how big the release is and when it happens decide everything else. {#hero.lead .lead}

An AI wrote this page. The models are simplifications built to make one mechanism visible: **they are not a seismic hazard assessment for any place, and this page makes no risk judgment about any particular city.** The numbers on the page are of two kinds: those the model computes (they change as you drag), and measured or agency-published figures (from the U.S. Geological Survey, USGS, and formulas and parameters from the literature). The second kind is sourced and listed at the bottom of the page. {#hero.note .note}
:::

::: strings
toc.label: Contents
:::

## Contents {#toc.title}

::: strings
ch1.title: Slow Build-Up, Sudden Release
ch2.title: “Magnitude 7” Measures the Fault
ch3.title: Magnitude Is Not Shaking
ch4.title: The Early Wave Brings the News
ch5.title: A Whole Field of Blocks
ch6.title: Small Quakes Are Many, Large Ones Few
ch7.title: Aftershocks Thin Out
ch8.title: Guess the Next One
ch9.title: Reading an Earthquake Story
:::

::: prose ch1
A fault does not move bit by bit. It stores force over decades, then lets it go in a few seconds. {#ch1.law .law}

Put a block of wood on a table, tie a rubber band to it and pull slowly forward. At first the block doesn't move and the band stretches. Then, at some moment, the block jerks forward and stops. The band stretches again and the block jerks once more. Your hand moves at a steady pace, but the block moves in fits and starts. {#ch1.p1}

The rock on either side of a fault is that block. What drags it along is the <a href="../plate-tectonics/#step1">plates</a>. Plates move about as fast as fingernails grow (in the USGS's words), from under 2.5 cm a year to more than 15 cm a year depending on location. In California the Pacific Plate slides past the North American Plate at about 5 cm a year; the San Andreas Fault takes up the largest share, about 3.5 cm a year in its central section, and other faults take up most of the rest. Friction locks the rock in place while elastic strain builds up year after year. The rock behaves like a spring over this span, <a href="../../../physics/matter/materials-science/#step0">stress is proportional to strain</a>, and what it stores is elastic energy. Eventually the strain exceeds what friction can hold, and the rock slides past in a few seconds. This explanation is called **elastic rebound**. {#ch1.p2}
:::

::: strings
dg.rb.aria: Elastic rebound diagram: a fence crossing the fault starts straight, bends over decades as the sides drift, then straightens and offsets at the fault in an earthquake
dg.rb.t1: 1. Built: fence straight across fault
dg.rb.fault: Fault
dg.rb.fence: Fence
dg.rb.t2: 2. Decades: sides drift, fence bends
dg.rb.drag: Plates drag
dg.rb.t3: 3. Seconds: slips, snaps back, offset
dg.rb.offset: Offset
dg.rb.cap: Schematic, not to scale (plan view). Friction grips the rock on either side of the fault while distant rock keeps moving, so the fence bends near the fault. When the fault slips, the bend springs back and what crosses the fault is offset. After the 1906 San Francisco earthquake, H. F. Reid proposed elastic rebound by comparing land surveys made before and after it. Fences that crossed the fault were found offset like this one.
:::

::: prose ch1-2
### A Block of Wood, a Spring, and a Plate That Drags It {#ch1.model.title}

Drag “plate speed” and “slip per event”. Above are the block, the spring and the bar that the plate drags along. Below, the blue line is the spring force, the red dashed line is the limit friction can hold, and the gold dots are each slip. While force builds, the clock runs fast (20 years per second). During a slip, it switches back to real speed. {#ch1.model.how .how}
:::

::: strings
ch1.model.aria: Spring-block model: above, a block, a spring and a pulling bar; below, a sawtooth curve of spring force over time
ch1.leg.force: Spring force
ch1.leg.limit: Friction limit
ch1.leg.slip: One slip
ch1.ctl.v: Plate speed
ch1.ctl.d: Slip per event
ch1.read.since: Since last slip
ch1.read.pct: Time until next slip
ch1.read.t: Interval between slips
ch1.read.ratio: Time storing ÷ time slipping
:::

::: prose ch1-3
With the default settings, the plate drags 3 cm a year and the block slips 2 m each time, so it **slips every 67 years and each slip lasts 4 seconds**. The time spent storing force is about 530 million times the time spent slipping. The interval depends on just two numbers: **slip per event ÷ plate speed**. Raise the speed to 15 cm a year and the interval falls to about 13 years. Drop it to 1 cm a year and it becomes 200 years. {#ch1.p3}

Notice how regular it is: every interval is the same. If a real fault were this one block of wood, forecasting an earthquake would be simple arithmetic: last year plus 67. This kind of jerky motion is called **stick–slip**. Keep this block in mind. Chapter 2 asks what magnitude the 2 m slip makes, and Chapter 5 swaps it for more than a thousand blocks. At that point the arithmetic stops working. {#ch1.p4}

Limitation: this is only one block and one spring, and friction is represented by just two fixed values, “static” and “kinetic”. A real fault slips starting from a point and spreads along the fault plane, and the duration grows with the length of the rupture. The 4 seconds here is a value I chose so that the motion is visible, not one that was measured. {#ch1.limit .take}
:::

::: strings
ch1.unit.v: {v} cm/yr
ch1.unit.d: {v} m
ch1.unit.yr: {v} yr
ch1.unit.x: {v}×
ch1.cv.time: Time (years) →
ch1.cv.force: Force
ch1.cv.ff: Fast-forward: 20 years per second
ch1.cv.slow: Real time: these 4 seconds play at true speed
ch1.cv.plate: Plate
ch1.cv.block: Block
ch1.say.first: Storing force: the spring keeps tightening and the block stays put. At the current rate, it will slip in {left} more years.
ch1.say.stick: Storing force: it has been {since} years since the last slip, and it will slip again in {left} more years. Every interval is <em>{T} years</em>, exactly.
ch1.say.slip: Slipping: over 4 seconds the block moved {d} m, releasing force that took {T} years to build.
:::

::: prose ch2
Magnitude does not measure shaking. It measures the fault: the area that slipped, multiplied by how far it slipped, then put on a logarithmic scale. {#ch2.law .law}

Many people assume “magnitude 7” describes how hard the ground shook. It actually describes the source underground: how large the fault surface was and how far it moved. For medium and large earthquakes, the USGS now uses **moment magnitude**. First compute the **seismic moment** M₀ = rock rigidity × slip area × average slip, then convert it to magnitude with Mw = ⅔(log₁₀M₀ − 9.1), where M₀ is in newton-metres. For the rigidity of crustal rock, the USGS gives 32 GPa. The older Richter magnitude (ML) measures the largest amplitude on a seismogram and is now mainly used for small nearby quakes. Moment magnitude was designed to agree roughly with it in the range where the two overlap. {#ch2.p1}

The log in the formula is <a href="../../../math/algebra/exponents-logarithms/#step2">a logarithm</a>, which turns multiplication into addition. Each increase of 1 in magnitude multiplies the seismic moment by 10 to the power 1.5, about 31.6 times. Each increase of 2 multiplies it by 1000. The energy an earthquake radiates as waves changes by the same factor. The USGS puts it as “about 32 times” per magnitude step. {#ch2.p2}
:::

::: strings
dg.ft.aria: Fault plane schematic: a tilted rectangular fault surface underground, marking its length L, width W and the offset D between the two sides
dg.ft.ground: Ground
dg.ft.slip: Offset D
dg.ft.len: Length L (along strike)
dg.ft.wid: Width W
dg.ft.eq: Seismic moment M₀ = μ × L × W × D
dg.ft.mu: μ: rock rigidity, ~32 GPa for crust
dg.ft.cap: Schematic, not to scale. Magnitude is computed from this surface: length times width is the slipping area, and D is the average offset between the two sides. The model below draws it to scale.
:::

::: prose ch2-2
### One Fault Surface: What Magnitude Is It? {#ch2.model.title}

Drag the fault's length, width and average slip. Above, the fault surface is drawn to scale. The grey dashed box is the default magnitude-7 fault. Below is a logarithmic energy ruler, one tick per factor of 10, with a few reference points marked. {#ch2.model.how .how}
:::

::: strings
ch2.model.aria: Moment magnitude calculation: above, a fault surface drawn to scale; below, a logarithmic energy scale with reference objects
ch2.ctl.l: Fault length
ch2.ctl.w: Fault width
ch2.ctl.d: Average slip
ch2.read.mw: Moment magnitude Mw
ch2.read.m0: Seismic moment (N·m)
ch2.read.e: Radiated energy (joules)
:::

::: prose ch2-3
The default is a fault 40 km long and 20 km wide, with an average slip of 1.5 m. That works out to almost exactly **magnitude 7.0**, which is what “magnitude 7” means. Try a few values and you will see how sluggish magnitude is. Doubling the slip adds only 0.2. Making the area 10 times bigger adds 0.67. Reaching magnitude 9 takes a fault 400 km long, 200 km wide, with 15 m of average slip, and faults that size exist only at subduction zones. The block in Chapter 1 slipped 2 m each time. If those 2 m happened on the default 40 × 20 km fault, that would be about magnitude 7.1. {#ch2.p3}

For energy, the calculation uses log₁₀E = 1.5 Mw + 4.8 (E in joules), the energy relation of Gutenberg and Richter. The default fault (which works out to 6.99 and displays as 7.0) radiates about 1.9 × 10¹⁵ joules, roughly 31 Hiroshima bombs (each about 15 kilotons of TNT). Magnitude 6 is about one bomb. Magnitude 9 is about 0.3% of the world's total energy consumption in 2023. The USGS also gives another approximation, log₁₀E = 5.24 + 1.44 Mw. At magnitude 7 the two differ by less than 5%. {#ch2.p4}

Limitation: the area and average slip of a real earthquake are inferred afterwards from seismic waves and surface measurements, and slip on a fault plane is very uneven. Rigidity is higher deeper in the mantle (the USGS gives 75 GPa). The energy formula is an empirical relation, and the two versions drift apart away from magnitude 7: they differ by about 20% at magnitude 9 and nearly 40% at magnitude 5. {#ch2.limit .take}
:::

::: strings
ch2.read.hiro: Equivalent to how many Hiroshima bombs
ch2.read.tnt: Equivalent TNT
ch2.unit.km: {v} km
ch2.unit.m: {v} m
ch2.unit.bomb: {v}
ch2.unit.tnt: {v} t
ch2.cv.fault: Fault surface (to scale)
ch2.cv.ref: Default magnitude-7 fault
ch2.cv.scale: {v} km
ch2.cv.energy: Energy (joules, log) →
ch2.cv.mag: Magnitude
ch2.cv.tnt: 1 t TNT
ch2.cv.hiro: Hiroshima bomb
ch2.cv.world: World's energy use in one year
ch2.say.same: This fault works out to <em>magnitude {M}</em>, the same as the default one.
ch2.say.bigger: This fault works out to <em>magnitude {M}</em>, {dM} units above the default 7.0. It radiates {ratio} times the default's energy.
ch2.say.smaller: This fault works out to <em>magnitude {M}</em>, {dM} units below the default 7.0. It radiates only one {ratio}th of the default's energy.
:::

::: prose ch3
An earthquake has one magnitude, but its shaking intensity differs from place to place. Close by, shallow, or on soft ground, it shakes harder. {#ch3.law .law}

The same speaker sounds very different when you listen up close and when you are three streets away. <a href="../../../physics/waves/sound-waves/#step7">Loudness</a> varies a great deal. Magnitude is like the speaker's power output. How hard the shaking is at your location is called **intensity**. The United States uses the Modified Mercalli Intensity scale, with Roman numerals I to XII. Intensity III feels like a truck driving past. At VI everyone feels it and heavy furniture moves. At VIII ordinary houses are seriously damaged. Other countries use their own intensity scales (China has its own national standard), but the principle is the same. {#ch3.p1}

How does intensity fall off with distance? Seismologists fit large numbers of “did you feel it?” reports and measurements to formulas called **intensity prediction equations**. The one used here was fitted by Allen, Wald and Worden in 2012 for active crustal regions. Intensity rises linearly with magnitude and falls off with the logarithm of the straight-line distance to the source. It gives an average. At the same distance, measured intensity commonly varies by about one degree either way, and the pale band in the chart shows that range. {#ch3.p2}
:::

::: strings
dg.hy.aria: Cross-section schematic: the focus underground, the epicentre directly above it at the surface, a distant town, and a right triangle formed by focal depth, epicentral distance and hypocentral distance
dg.hy.epi: Epicentre
dg.hy.town: Town
dg.hy.hypo: Focus
dg.hy.h: Depth h
dg.hy.r: Distance r
dg.hy.R: R = √(r² + h²)
dg.hy.soft: Soft soil: shakes harder
dg.hy.cap: Schematic, not to scale (cross-section). News reports give the “epicentre” as a point on the surface, but the rupture actually starts at the focus underground. The intensity formula uses the straight-line distance R to the focus, so a shallower focus shakes the area directly above more strongly. If the town sits on loose sediment, the shaking is amplified further.
:::

::: prose ch3-2
### The Farther From the Epicentre, the Lighter the Shaking {#ch3.model.title}

Drag the magnitude, the focal depth and how far the town is from the epicentre, then pick the ground type. The blue line is average intensity. The pale band is one standard deviation either way. The gold dot is the town. The purple dashed line is a comparison earthquake: magnitude 5.5 with a focus only 5 km deep. {#ch3.model.how .how}
:::

::: strings
ch3.model.aria: Curve of intensity against distance from the epicentre, with a town marker and a comparison curve
ch3.leg.curve: Average intensity
ch3.leg.band: One standard deviation either way
ch3.leg.cmp: Comparison: magnitude 5.5, 5 km deep
ch3.leg.town: Town
ch3.ctl.m: Magnitude
ch3.ctl.h: Focal depth
ch3.ctl.r: Town's distance from epicentre
ch3.ctl.ground: Ground
ch3.ground.1: Normal
ch3.ground.2: Soft ×2
ch3.ground.4: Very soft ×4
ch3.ctl.cmp: Show comparison quake
ch3.read.rh: Straight-line distance from town to focus
ch3.read.i: Average intensity in the town
ch3.read.reach: Radius within which intensity reaches VI or more
ch3.read.cmp: Comparison quake, same town
:::

::: prose ch3-3
The default is a magnitude 7 quake 15 km deep. Directly above it, average intensity is about VIII. At 100 km from the epicentre it drops to about VI. Turn on the comparison curve: a quake of only magnitude 5.5 but with its focus just 5 km deep gives an average of about VII in a town 5 km away. That is stronger than the magnitude 7 quake felt 100 km away. Depth matters a lot too. At the same magnitude 7, a focus 5 km deep gives about VIII directly above, while one 40 km deep gives only about VII. The USGS cites a real pair: the 1994 Northridge earthquake in California (magnitude 6.7, focus about 5–18 km deep) shook harder and over a wider area than the Nisqually earthquake in Washington State (magnitude 6.8, focus about 48–58 km deep), even though the latter was slightly larger. {#ch3.p3}

How the ground matters: when seismic waves pass from hard rock into loose sediment, their amplitude is amplified. After the Northridge earthquake, the USGS measured amplification at 90 sites in the Los Angeles area, ranging from 1× on bedrock to more than 7×. Using the conversion from Wald and colleagues in 1999, each 10-fold increase in peak ground velocity raises intensity by about 3.5 degrees. So 2× the amplitude raises intensity by about 1.0 degree, and 4× raises it by about 2.1 degrees. The curve of distance against intensity is called the **intensity attenuation relation**. The equivalent engineering formulas for predicting acceleration are called ground-motion prediction equations. {#ch3.p4}

Limitation: this equation is an average fit for active crustal regions, made from earthquakes of magnitude 5.0 to 7.9 at distances under 300 km. Slider settings below magnitude 5 or above 7.9 go beyond that data. It does not apply to very deep earthquakes, and it does not describe any specific place. The three ground-type settings are only illustrative. Real intensity also depends on which direction the rupture runs, how long the fault is and how the building itself was constructed. This chart is not a risk assessment for any location. In one earthquake, tall and short buildings also feel different forces; see [[how-buildings-survive-earthquakes#ch2|How Do Buildings Withstand Earthquakes?, chapter 2]]. {#ch3.limit .take}
:::

::: strings
ch3.unit.km: {v} km
ch3.unit.m: magnitude {v}
ch3.unit.i: Intensity {roman} ({v})
ch3.unit.none: Not reached
ch3.cv.x: Distance from epicentre (km) →
ch3.cv.y: Intensity
ch3.say: A town {r} km from the epicentre is {rh} km in a straight line from the focus. Average intensity is about <em>intensity {roman}</em>: {desc}
ch3.say0: A town directly above the epicentre is {rh} km in a straight line from the focus, which is the focal depth. Average intensity is about <em>intensity {roman}</em>: {desc}
ch3.say.cmpwins: If the 5.5 shallow quake had its epicentre the same distance from this town, the average would be intensity {croman}, stronger than this quake.
ch3.say.cmpsame: If the 5.5 shallow quake had its epicentre the same distance from this town, the average would also be intensity {croman}, about the same as this quake.
ch3.say.cmploses: If the 5.5 shallow quake had its epicentre the same distance from this town, the average would be only intensity {croman}.
ch3.mmi.1: Almost no one feels it.
ch3.mmi.2: Only people sitting still feel it, especially those upstairs.
ch3.mmi.3: Clearly felt indoors. It feels like a truck driving past, and many people don't realise it is an earthquake.
ch3.mmi.4: Most people indoors feel it. Some wake at night, and dishes and doors rattle.
ch3.mmi.5: Almost everyone feels it and many are woken. Some dishes and windows break, and unstable objects tip over.
ch3.mmi.6: Everyone feels it and many are frightened. Heavy furniture moves, some plaster falls, and damage is slight.
ch3.mmi.7: Well-built houses take negligible damage. Ordinary buildings suffer slight to moderate damage, and poorly built ones suffer heavy damage.
ch3.mmi.8: Ordinary sturdy buildings suffer heavy damage and some collapse. Poorly built ones suffer severe damage, and chimneys and walls fall.
ch3.mmi.9: Even purpose-built structures suffer heavy damage. Sturdy houses partly collapse, and houses are pushed off their foundations.
ch3.mmi.10: Most masonry and frame buildings are destroyed along with their foundations, and rails bend.
ch3.mmi.11: Almost all masonry buildings collapse, and bridges are destroyed.
ch3.mmi.12: Total destruction.
:::

::: prose ch4
P waves travel fast and S waves travel slowly. The difference in their arrival times tells you how far away the quake is. Earthquake early warning races to use that gap. {#ch4.law .law}

When you see lightning and count a few seconds before the thunder, you can estimate how far away the storm is. Earthquakes also send two kinds of waves through the ground. **P waves** are compressional waves (like <a href="../../../physics/waves/sound-waves/#step1">sound waves</a>, pushing back and forth), travel fast and shake lightly. **S waves** are shear waves that travel slowly and shake hard. This uses the wave speeds of the upper crust from the IASP91 international reference Earth model: P waves at 5.8 km/s and S waves at 3.36 km/s. So for every 1 second the S wave lags the P wave, the source is about 8 km farther away. {#ch4.p1}

A single station knows “how far”, but not “which direction”. If three stations each draw a circle centred on themselves, with the calculated distance as the radius, the three circles share exactly one common point, which is the epicentre. (For the geometry and the effect of timing errors, see <a href="../seismic-waves/#step1">Seismic Waves</a>. It is not repeated here.) The <a href="../../../tech/devices/inside-a-phone/#gps">GPS positioning</a> in your phone uses the same geometry. It converts signal arrival time differences into distances, and several distances give one point. The only difference is that GPS also treats the receiver's clock error as an unknown to solve. {#ch4.p2}
:::

::: strings
dg.sp.aria: Seismogram schematic: the P wave arrives first with small amplitude and the S wave later with large amplitude, and the time between them is marked S−P; below, the push-pull of the P wave and the side-to-side motion of the S wave
dg.sp.p: P arrives
dg.sp.s: S arrives
dg.sp.gap: S−P time
dg.sp.time: Time →
dg.sp.pm: P wave: push-pull along travel, fast
dg.sp.sm: S wave: side-to-side, slower, stronger
dg.sp.cap: Schematic, not to scale. A seismogram from one station: the small early shaking is the P wave, and the big later shaking is the S wave. The more seconds between them, the farther away the source.
:::

::: prose ch4-2
### Three Stations, One Epicentre {#ch4.model.title}

Drag the red epicentre on the map, or use the sliders below. Each of the three green stations reads an S−P time, converts it to a distance and draws a dashed circle. Press “Release a wave” to watch the cyan P wavefront and the gold S wavefront spread out. The focal depth is fixed at 10 km. {#ch4.model.how .how}
:::

::: strings
ch4.model.aria: A 240 × 160 km map with three stations, distance circles and a draggable epicentre
ch4.leg.st: Station
ch4.leg.circle: Distance from S−P
ch4.leg.epi: Epicentre
ch4.leg.p: P wavefront
ch4.leg.s: S wavefront
ch4.ctl.x: Epicentre east–west position
ch4.ctl.y: Epicentre north–south position
ch4.btn.go: Release a wave
ch4.read.a: Station A: S−P → distance
ch4.read.b: Station B: S−P → distance
ch4.read.c: Station C: S−P → distance
ch4.read.clock: Time since rupture began
:::

::: prose ch4-3
Locating the quake needs only a few seconds of data from the nearest stations, and those few seconds are the basis of **earthquake early warning**. An electrical signal reaches far away almost instantly, while the S wave travels only a little over 3 km per second. As soon as the nearest station picks up the P wave, the system works out the location and size and sends the alert outward, ahead of the S wave. {#ch4.p3}
:::

::: strings
dg.wt.aria: Earthquake early warning timeline schematic: rupture begins, the P wave reaches the nearest station, the system processes it and issues the alert, and finally the S wave reaches the city
dg.wt.time: Time →
dg.wt.rup: Rupture starts
dg.wt.alert: Alert sent
dg.wt.p: P at nearest station
dg.wt.s: S at city
dg.wt.proc: Locate, size
dg.wt.lead: Seconds of warning for the city
dg.wt.title: Timeline of an early warning
dg.wt.cap: Schematic, not to scale. The alert has to wait for the P wave to reach the nearest station and for the system to finish its calculation. The farther the city, the later the S wave arrives and the longer the warning. If the city is too close, the S wave overtakes the alert, which is the blind zone.
:::

::: prose ch4-4
### How Many Seconds a City Gets {#ch4.model2.title}

Drag the distance from the nearest station to the epicentre, the processing time, and the focal depth, then move the city. The green line shows how many seconds of warning the city gets. The red zone is the **blind zone**: by the time the alert arrives, the S wave has already got there. {#ch4.model2.how .how}
:::

::: strings
ch4.model2.aria: Curve of warning time against the city's distance from the epicentre, with a blind zone close in
ch4.leg.warn: Seconds of warning
ch4.leg.blind: Blind zone
ch4.leg.city: City
ch4.ctl.near: Nearest station to epicentre
ch4.ctl.proc: System processing time
ch4.ctl.h: Focal depth
ch4.ctl.city: City's distance from epicentre
ch4.read.alert: Alert issued (after rupture)
ch4.read.blind: Blind-zone radius
ch4.read.sarr: S wave reaches city (after rupture)
ch4.read.warn: Warning the city receives in advance
:::

::: prose ch4-5
With the default settings (nearest station 10 km from the epicentre, 4 seconds of processing, focus 10 km deep), the alert goes out about 6.4 seconds after rupture begins. Within about 19 km of the epicentre is the blind zone. A city 50 km away gets about 9 seconds of warning, one 100 km away about 23 seconds, and one 200 km away about 53 seconds. The blind zone falls exactly where the curve in Chapter 3 peaks: the people who most need the warning are the least likely to get it. Moving the stations closer and shortening the processing time shrinks the blind zone. The USGS ShakeAlert system documentation makes the same point: stations must be dense and processing must be fast. That document (a USGS fact sheet from 2014) says such systems can give a warning of seconds to minutes before strong shaking arrives. Only places far from the epicentre get minutes. During test operation, users in Pasadena received an alert about 6 seconds ahead of the 2014 magnitude 5.1 La Habra earthquake in California. Users in Berkeley received one 5 seconds ahead of the magnitude 6.0 Napa earthquake that same year. {#ch4.p4}

Limitation: the crust is treated as uniform, waves travel in straight lines, and the system assumes it knows as soon as it receives a P wave whether an alert should be issued. Real systems wait for several stations before they trust a magnitude estimate. A large rupture is still growing while the alert goes out, so the actual lead time is harder to calculate. Remember too that **warning is not prediction**. It is issued only after the earthquake has begun. For what to do when a warning comes or the shaking starts, see [[how-buildings-survive-earthquakes#ch11|How Do Buildings Withstand Earthquakes?, chapter 11]]. {#ch4.limit .take}
:::

::: strings
ch4.btn.stop: Stop
ch4.unit.sp: {sp} s → {d} km
ch4.unit.s: {v} s
ch4.unit.km: {v} km
ch4.cv.scale: 50 km
ch4.cv.city: City
ch4.say.loc: The three stations read S−P times of {a}, {b} and {c} seconds, which convert to distances of {da}, {db} and {dc} km. The three circles meet at a single point, and that is the epicentre.
ch4.say.run: {t} seconds after rupture began: the P wave has reached {np} stations and the S wave {ns}.
ch4.unit.late: {v} s late
ch4.cv.x: City's distance from epicentre (km) →
ch4.cv.y: Seconds of warning
ch4.say.ok: A city {d} km from the epicentre gets the alert <em>{w} seconds</em> before the S wave. Within {blind} km of the epicentre is the blind zone.
ch4.say.late: A city {d} km from the epicentre is in the blind zone. The S wave arrives first, and the alert is {late} seconds late. The blind-zone radius is {blind} km, which is exactly where the shaking is strongest.
ch4.say.noblind: A city {d} km from the epicentre gets the alert <em>{w} seconds</em> before the S wave. The focus is deep enough that the alert goes out before the S wave reaches the surface, so there is no blind zone.
ch4.say.edge: A city {d} km from the epicentre sits right at the edge of the blind zone. The alert and the S wave arrive almost together.
:::

::: prose ch5
Replace the single block with a whole field of interconnected blocks, pulled at the same steady rate, and earthquakes of every size appear with no obvious pattern. {#ch5.law .law}

A real fault is not one block. It is a large expanse of rock, gripped more tightly in some places than others, and when one spot slips it passes the load on to its neighbours. In 1967 the geophysicists Burridge and Knopoff drew a fault as a chain of blocks joined by springs. In 1992, Olami, Feder and Christensen simplified that idea into a few rules. The force on every block rises slowly together. When a block reaches 1, it slips, its force resets to zero, and a fraction α of its force goes to each of its four neighbours above, below, left and right. If a neighbour thereby reaches 1 as well, it slips too. A chain of such slips is one earthquake. {#ch5.p1}

Here there are 32 × 32 = 1024 blocks, each standing for a 2 × 2 km patch of fault. The number of blocks that slip in one quake is the rupture area. Following the method in Chapter 2, it is converted to a magnitude, assuming that a bigger rupture also slips further. The stress drop is fixed at 3 MPa, a common scaling assumption in seismology. {#ch5.p2}
:::

::: strings
dg.of.aria: Grid rule schematic: the force on the centre block reaches 1 and slips, resetting to zero and adding α to each of its four neighbours; two of those neighbours then reach 1 and slip too
dg.of.t1: 1. Full at 1: slip
dg.of.t2: 2. Reset, each +α
dg.of.full: Blue: at the limit
dg.of.slipped: Gold: just slipped
dg.of.next: Next: two blue blocks slip, a cascade
dg.of.cap: Schematic: the numbers in the cells are illustrative, with α set to 0.2. One block slips and passes its force to the neighbours above, below, left and right. If a neighbour thereby fills up, it slips too. A cascade sometimes stops at one block and sometimes spreads across hundreds.
:::

::: prose ch5-2
### 1024 Blocks, One Rule {#ch5.model.title}

It runs by itself. The colour of each block shows how far its force is from the limit. Brighter means closer. Gold marks blocks that have just slipped. Alongside is a record of each quake's magnitude over time (only those of magnitude 5 and above are drawn). Red marks magnitude 7 and above. Drag “neighbour share” to see what happens. {#ch5.model.how .how}
:::

::: strings
ch5.model.aria: A 32 × 32 grid of blocks, coloured by stress; beside it, a record of earthquake magnitudes over time
ch5.leg.stress: Stress (brighter is closer to the limit)
ch5.leg.slip: Just slipped
ch5.leg.big: Magnitude 7 and above
ch5.ctl.alpha: Neighbour share α
ch5.btn.pause: Pause
ch5.btn.fast: Fast-forward ×10
ch5.read.years: Elapsed (model years)
ch5.read.n: Number of quakes
ch5.read.last: Most recent
ch5.read.max: Largest so far
:::

::: prose ch5-3
The pulling is perfectly uniform. On the plate's pull alone, a block would take 100 model years to fill up; with the shares passed on by its neighbours, it slips about once every 24 years on average. The rules contain no random numbers. Yet the record shows quakes of all sizes. Most only slip one block (about magnitude 4.6), and occasionally dozens or hundreds of blocks slip in a chain, reaching magnitude 7. With the default α = 0.2 run for 20,000 model years, the averages are 2385 quakes of magnitude 5 and above per thousand years, 843 of magnitude 5.5 and above, and 296 of magnitude 6 and above. **Each half-magnitude step leaves about 35% as many quakes.** Turn α down to 0.1 and slips barely spread. Even after 3,000 years there is not one quake of magnitude 6.5. {#ch5.p3}

The block in Chapter 1 slipped on time, every 67 years. Each block in this field follows exactly the same rule as that one, yet taken together they are no longer punctual. Physicists call this kind of phenomenon, with simple rules, uniform driving and chain reactions of every size, **self-organised criticality**. (Whether this model is strictly self-organised criticality is still debated.) The next chapter uses it to count the ratio of large to small quakes, and Chapter 8 uses it to play at forecasting. {#ch5.p4}

Limitation: a two-dimensional grid, four neighbours and one fixed α make this a physicist's toy, not a model of any real fault. The grid has edges and cannot hold larger ruptures. The largest quake in 20,000 model years was magnitude 7.3, and even if all 1024 blocks slipped together, the maximum would be only about 7.6. The block size, the stress drop and the 100-year timescale per block were chosen by me, not measured. {#ch5.limit .take}
:::

::: strings
ch5.btn.play: Resume
ch5.btn.step: Advance 100 years
ch5.unit.yr: {v} yr
ch5.unit.m: M{m} · {n} blocks
ch5.unit.m1: M{m} · 1 block
ch5.cv.x: Model years →
ch5.cv.y: Magnitude
ch5.say.loose: With α this small, one slip barely moves its neighbours. In {y} years there were {n} quakes, {n6} of magnitude 6 and above and {n7} of magnitude 7 and above.
ch5.say.mid: In {y} years there were {n} quakes, {n6} of magnitude 6 and above and {n7} of magnitude 7 and above. The loading is steady, yet the gaps between large quakes come and go.
ch5.say.tight: With α turned up, the chain spreads more easily. In {y} years there were {n} quakes, {n6} of magnitude 6 and above and {n7} of magnitude 7 and above.
:::

::: prose ch6
Each increase of 1 in magnitude reduces the number of quakes by about a factor of ten. This straight line is called the Gutenberg–Richter law. {#ch6.law .law}

Light rain falls every day, heavy storms come a few times a year, and a once-in-a-century flood arrives maybe once in a lifetime. Earthquakes work the same way. The USGS counts, averaged over 2000–2021, worldwide per year: about 1613 quakes of magnitude 5 (5–5.9), with the fewest in any year at 1201 and the most at 2276. About 137 of magnitude 6 (104–185). About 14 of magnitude 7 (6–23). About 1.2 of magnitude 8 or above (0–4). {#ch6.p1}

Take the logarithm of the number of quakes per year that are at least magnitude M, and plot it against magnitude. The result is almost a straight line: log₁₀N = a − bM. The slope b is called the **b-value**. Fitting these four points gives a worldwide b of about 1.05. That means each increase of 1 in magnitude cuts the number of quakes to about one tenth. {#ch6.p2}
:::

::: prose ch6-2
### Counting: How Many a Year {#ch6.model.title}

Drag the magnitude threshold to read off how many quakes occur each year and how often on average. Switch to “Chapter 5 model” to see the ratios counted by the block field itself. The vertical axis is logarithmic: one gridline is a factor of 10. {#ch6.model.how .how}
:::

::: strings
ch6.model.aria: Gutenberg–Richter plot: the number of quakes at or above a magnitude (logarithmic) falls with magnitude, with a fitted straight line
ch6.leg.range: Lowest to highest in any year on record
ch6.leg.fit: Fitted line
ch6.ctl.data: Data
ch6.set.world: Worldwide observations (USGS)
ch6.set.model: Chapter 5 model
ch6.ctl.m: At least magnitude
ch6.read.gap: Average interval
ch6.read.range: Fewest–most in a single year
ch6.read.b: b-value (slope)
:::

::: prose ch6-3
According to USGS observations, worldwide quakes of magnitude 7 and above (including 8) average about 15 a year, roughly one every three weeks. Magnitude 8 and above happens about once a year. Switch to the Chapter 5 model: nobody told the block field about this law, yet the ratios it counts give a b of about 0.9 between magnitudes 5 and 6, which is also a straight line. Above 6.5 it falls below the line, and at magnitude 7 it has only about a quarter of the count the line predicts. The grid is too small to hold larger ruptures. {#ch6.p3}

A tenfold drop in count, yet each magnitude step releases 31.6 times more energy, so most of the energy belongs to the great quakes. A magnitude 8 quake releases about as much energy as 32,000 quakes of magnitude 5, while the world records only about 1613 magnitude 5 quakes a year. Note also the year-to-year swings. Magnitude 7 quakes average 14 a year, but some years have only 6 and others 23. {#ch6.p4}

Convert the magnitudes back to seismic moment (magnitude is itself a logarithm of it), and the Gutenberg–Richter line becomes a **power law**. The number of quakes with moment greater than x falls off as a negative power of x, and the exponent is b ÷ 1.5. With b = 1 the exponent is about ⅔. A distribution like this has a fat tail; it belongs to the same family as the <a href="../../../probability/stochastic/random-walks/#ch5">fat-tailed distributions</a>. The average energy per quake is almost entirely determined by the few largest ones. Add a few more years of data and the average can be rewritten by a single large quake, and the <a href="../../../probability/everyday/numbers-lie/#c8">mean and median</a> can end up far apart. {#ch6.p5}

Limitation: extending the straight line beyond the data (to magnitude 9, for example) is not guaranteed. USGS counts also depend on how magnitudes are measured and tallied, and the a and b values differ from one region to another. Most importantly, this line tells you “how many”, not “when”. {#ch6.limit .take}
:::

::: strings
ch6.leg.world: Worldwide average per year (2000–2021)
ch6.leg.model: Model count per thousand years
ch6.read.nworld: Average per year (fitted)
ch6.read.nmodel: Per thousand years (model, actual count)
ch6.read.rangeworld: Magnitude {M} and above: fewest–most in one year
ch6.read.rangenone: Fewest–most in one year (only whole magnitudes counted)
ch6.read.rangemodel: Magnitude {M} and above: fewest–most in one thousand years
ch6.unit.m: magnitude {v}
ch6.unit.days: {v} days
ch6.unit.years: {v} years
ch6.unit.range: {lo}–{hi}
ch6.cv.x: Magnitude M →
ch6.cv.yworld: Quakes per year at least M
ch6.cv.ymodel: Quakes per thousand years at least M
ch6.say.world.days: On the fitted line, worldwide quakes of magnitude {M} and above average about <em>{n} a year</em>, or one every {gap} days.
ch6.say.world.years: On the fitted line, worldwide quakes of magnitude {M} and above average about <em>{n} a year</em>, or one every {gap} years.
ch6.say.extrap: This is beyond the 2000–2021 data. It comes from extending the line, and there is no guarantee it holds.
ch6.say.model: In that block field, quakes of magnitude {M} and above average about <em>{n} per thousand years</em>, or one every {gap} years. The slope b between magnitudes 5 and 6 is about {b}.
ch6.say.model.none: That block field never produced a quake of magnitude {M} or above. The grid is only 64 × 64 km and cannot hold larger ruptures.
:::

::: prose ch7
After a large quake, aftershocks decline roughly as 1/time. You cannot say when any single one will come, but you can calculate how many will come in a given period and how likely at least one is. {#ch7.law .law}

Once the fireworks are over, the first minute is the loudest and then they become sparse. The same is true after a big quake. The mainshock shakes up the stresses around it, and the fault keeps adjusting over the following days and months. That is the aftershock sequence. The USGS's Jones and Reasenberg put it accurately in one report: aftershocks as a whole follow regular patterns, but each individual aftershock is random. An insurer can estimate how many people will file claims this year, yet cannot say who they will be. {#ch7.p1}

The aftershock rate falls off with time as 1/(t + c)^p, with p close to 1. This is the **modified Omori law**. In 1989 Reasenberg and Jones combined it with the line from Chapter 6: the rate of aftershocks of magnitude at least M, t days after the mainshock, equals 10^(a + b(mainshock − M)) × (t + c)^(−p). The average parameters they derived for California aftershock sequences are a = −1.67, b = 0.91, p = 1.08 and c = 0.05 days. The average number N over a period is the area under the curve, and the probability of at least one is 1 − e^(−N). This 1 − e^(−N) comes from the <a href="../../../probability/stochastic/poisson-process/#step2">Poisson process</a>. It assumes that, at a given aftershock rate, the aftershocks occur independently of one another. This Poisson process has a time-varying rate, because the rate itself falls with time. {#ch7.p2}
:::

::: prose ch7-2
### One Month After a Mainshock {#ch7.model.title}

Drag the mainshock's magnitude, the aftershock size you care about, the day the window opens and the length of the window. The blue line is the daily aftershock rate (the vertical axis is logarithmic). The gold band is the window you picked. Below, the red dots are a random set of aftershocks drawn from the same rule. Press “Draw again” for a new set. {#ch7.model.how .how}
:::

::: strings
ch7.model.aria: Curve of aftershock rate falling with time, a chosen time window, and a randomly drawn set of aftershocks
ch7.leg.rate: Daily aftershock rate
ch7.leg.win: Your window
ch7.leg.ev: One drawn set of aftershocks
ch7.ctl.mm: Mainshock
ch7.ctl.m: Aftershock at least
ch7.ctl.s: Window opens, days after
ch7.ctl.t: Window length in days
ch7.btn.roll: Draw again
ch7.read.n: Average number in window
ch7.read.p: Probability of at least one
ch7.read.sim: Actually occurred in this set
ch7.read.rate: Daily rate when the window opens
:::

::: prose ch7-3
The default is a magnitude 6.5 mainshock. The probability of an aftershock of magnitude 5 or above during the 7 days starting 1 day after it is about 60%. On the first day it is about 82%, and by day 10 it has dropped to about 4%. To check my implementation, I compared one cell of the table in the USGS report: a magnitude 6 mainshock, a 30-day window starting 7 days after, magnitude 5 and above. The table gives 0.206, and this page's model gives 0.206. {#ch7.p3}

Draw a few sets and you will notice that each set of red dots is different. Sometimes the window has none, and sometimes three arrive at once. But the average count is the area under the blue curve. This is the cleanest example of “you can calculate probabilities but cannot name the day”. The method is called **aftershock probability forecasting**. The Reasenberg and Jones approach was developed precisely to produce numbers like these. {#ch7.p4}

Limitation: these average parameters come from California, and they vary a great deal across regions and sequences. Hardebeck and colleagues (Seismological Research Letters, 2019) refitted the parameters using California sequences since 1980 and found that the average aftershock productivity is lower than the values Reasenberg and Jones used. According to the USGS aftershock forecasting documentation (checked December 2026), California now uses this new set of parameters. In practice, forecasts re-estimate the parameters within a day or two of the quake, using the aftershocks from that very sequence. Aftershocks can also be larger than the mainshock. With the parameters on this page, the chance of at least one that matches or exceeds the mainshock within 30 days comes out at about 13%; with a lower productivity it is smaller, but it is not zero. {#ch7.limit .take}
:::

::: strings
ch7.unit.m: magnitude {v}
ch7.unit.day: {v} days
ch7.unit.n: {v}
ch7.unit.pct: {v}%
ch7.unit.over99: Over 99%
ch7.unit.under01: Under 0.1%
ch7.unit.rate: {v} a day
ch7.cv.x: Days after mainshock →
ch7.cv.y: Daily aftershock rate
ch7.cv.mag: Magnitude
ch7.say.start0: Over the {t} days from the moment the mainshock ends, aftershocks of magnitude {M} and above average {n}, and the probability of at least one is <em>{p}</em>. In this randomly drawn set, {k} actually fell in the window.
ch7.say.later: Between {s1} and {s2} days after the mainshock, aftershocks of magnitude {M} and above average {n}, and the probability of at least one is <em>{p}</em>. In this randomly drawn set, {k} actually fell in the window.
ch7.say.bigger: An “aftershock” bigger than the mainshock is also possible, and then the original mainshock is renamed a foreshock. With these parameters, the probability of at least one such event in this window is <em>{p}</em>.
:::

::: prose ch8
Even when loading is uniform, the timing of large quakes is irregular. Long-run odds are steady, but the exact day cannot be guessed. {#ch8.law .law}

The USGS's FAQ answers the question “Can you predict earthquakes?” with no. Neither the USGS nor any other scientist has ever predicted a large earthquake, and none expects to learn how within the foreseeable future. A real prediction has to specify three things: the date and time, the location and the magnitude. What scientists can do is calculate the probability that a region will have a large earthquake within some number of years. {#ch8.p1}

The most serious attempt was at Parkfield, California. From 1857 to 1966 there were six similar magnitude 6 quakes there, about one every 22 years. Bakun and Lindh used this to estimate that the next magnitude 6 was most likely around 1988, with 95% confidence that it would come before 1993. In 1984 the US National Earthquake Prediction Evaluation Council endorsed the method. In 1985 two USGS scientists published the prediction in Science, and the USGS then filled the area with instruments to wait for it. It did not arrive until 28 September 2004, more than ten years after the window. The gap from the previous quake was 38 years, the longest known in that sequence. {#ch8.p2}
:::

::: strings
dg.ck.aria: Comparison of two timelines: above, one block slips at equal intervals; below, large quakes in a whole field of blocks come in clusters
dg.ck.r1: One block: every 67 years, exactly
dg.ck.r2: Whole grid: same mean gap, but clustered
dg.ck.time: Time →
dg.ck.cap: Schematic, not to scale: the tick marks in the lower row are drawn to show clustering, and are not the model's actual record. The two rows have about the same average interval, but only the upper row can be guessed from “last event plus the average interval”.
:::

::: prose ch8-2
### You Guess the Next Magnitude 7 {#ch8.model.title}

This is another stretch of history from the block field in Chapter 5. The grey line is quakes of magnitude 6 and above, and the red line is magnitude 7 and above. The vertical line marked “now” separates the past from the future that has not happened yet. Pick a window (how many years from now it opens, and how long it lasts) and press “Reveal” to see whether a magnitude 7 falls inside. You can also press “Guess using the periodic rule”, which places the window at “last magnitude 7 plus the average interval”. {#ch8.model.how .how}
:::

::: strings
ch8.model.aria: Earthquake timeline: past magnitude 6 and 7 quakes, a “now” line, and the time window you are betting on
ch8.leg.small: Magnitude 6 and above
ch8.leg.big: Magnitude 7 and above
ch8.leg.win: Your window
ch8.ctl.start: Years from now until the window opens
ch8.ctl.w: Window length
ch8.btn.go: Reveal
ch8.btn.periodic: Guess using the periodic rule
ch8.btn.reset: Reset score
ch8.read.score: Your score (hits / total)
ch8.read.now: Long-run hit rate for a window this wide, placed at a random moment
ch8.read.per: Long-run hit rate of the periodic rule
ch8.read.since: Since last magnitude 7
:::

::: prose ch8-3
I ran this block field for 20,000 model years. Magnitude 7 and above averages once every 100 years, but the spread of the gaps (standard deviation divided by the mean, called the **coefficient of variation**) is about 1.5. A perfectly punctual sequence scores 0, and a completely random one scores 1. This is more clustered than random: sometimes two arrive within a few years, and sometimes several hundred years pass with none. Over this long record, the probability that a magnitude 7 falls within the 30 years after a randomly chosen moment is about 27%. Placing a window of the same width using the periodic rule hits about 26%, which is no better than closing your eyes and picking one. These figures belong to this one run: in seven more runs of the same length from other starting forces, the average gap was 100 to 147 years and the 30-year probability 18% to 27%, and the periodic rule never did noticeably better. Play the same game with the block in Chapter 1, and the periodic rule hits every time. Clustered rare events occur elsewhere too. For example, in recessions <a href="../../../investment/rates/what-the-yield-curve-says/#ch11">company defaults arrive in waves</a>. That is a different mechanism, and I borrow it here only to make one point: once events cluster, scheduling them by their average interval stops working. {#ch8.p3}

Why is this so? The model is in fact entirely deterministic. If I could read the force on every block, I could calculate the next event exactly. A real fault lies more than ten kilometres underground, and no one can read how much force each rock carries. Looking at the earthquake record alone, which is all you can see on this chart, leaves only probability. This is somewhat like <a href="../../../physics/mechanics/chaos-threebody/#step3">chaos</a>: the rules are deterministic, but to predict the future accurately you must measure the present state precisely, and here the present is precisely what cannot be measured. {#ch8.p4}

Now look at “prediction” from the other side. Suppose someone invents a “precursor” signal that, each time it fires, says “a large earthquake will strike this week”. Even if it almost never misses a real quake and has only a 1% false alarm rate, the chance that a large quake hits a given place in a given week is tiny to begin with, say one in ten thousand. So when it fires a hundred times, nearly all of the alarms are false. This is the trap of <a href="../../../probability/everyday/numbers-lie/#c6">ignoring base rates</a>. The resulting <a href="../../../probability/inference/bayes-diagnostics/#step3">positive predictive value</a> is only about 1%. Economists who <a href="../../../economics/macro/why-recessions-happen/#ch8">predict recessions with leading indicators</a> run into the same arithmetic: the rarer the event, the more absurdly accurate the signal has to be before it is useful. {#ch8.p4b}

That is why serious long-range forecasts take this form: “the probability that a region will have a quake of magnitude X or above in the next 30 years is Y%”. Such figures are useful. Building codes, insurance and drills rely on them. But they do not tell you which day. Insurance is especially hard. <a href="../../../probability/stochastic/risk-pooling/#step1">Risk pooling</a> works because each policyholder's losses are independent of the others. A major quake damages thousands of homes in the same city at once, so the part of the risk that cannot cancel out within one city has to be spread across larger, more diversified pools. <span class="tag h">Fairly certain</span> No earthquake forecast able to name a date is expected in the foreseeable future, according to the USGS. <span class="tag m">Contested</span> Why Parkfield was late has several explanations. One is that its magnitude 6 quakes did not fully release the stress on the fault, so the models based on a fixed period failed. {#ch8.p5}

Limitation: this grid is a toy. How irregular large-quake intervals are on real faults differs from fault to fault, and some are more regular than this. This chapter makes one point only: even when the rules are fully deterministic and the loading is perfectly uniform, the earthquake record alone cannot tell you the day. Volcanoes often give signs first, and forecasts still go wrong; see [[why-volcanoes-erupt#ch10|Why Do Volcanoes Erupt?, chapter 10]]. {#ch8.limit .take}
:::

::: strings
ch8.unit.yr: {v} yr
ch8.unit.score: {h} / {n}
ch8.cv.now: Now
ch8.cv.past: Past (model years)
ch8.cv.future: Future
ch8.say.ready: It has been {since} years since the last magnitude 7. In the model, the average gap between magnitude 7 quakes is {mean} years. You are betting on years {a} to {b} from now.
ch8.say.readynone: No magnitude 7 has occurred in this stretch of history. In the model, the average gap between magnitude 7 quakes is {mean} years. You are betting on years {a} to {b} from now.
ch8.say.running: Time is moving forward…
ch8.say.hit: <em>Hit</em>: a magnitude {M} quake came in year {when}. Don't feel too pleased, though. A window this wide placed at a random moment also hits {p}% of the time in the long run.
ch8.say.missbefore: <em>Miss</em>: a magnitude 7 came, but it came before the window (year {when}, magnitude {M}).
ch8.say.missnone: <em>Miss</em>: no magnitude 7 came before the window closed.
:::

::: prose ch9
When you see “a magnitude X earthquake”, ask three questions: how big the fault was, how far away and how deep it was, and what the odds are next. {#ch9.law .law}

The next time you read an earthquake news story, you can read it with these three questions in mind: {#ch9.p1}

{.plain .qs}
1. **How big?** The magnitude tells you how big the fault was. A magnitude 7 is roughly a block of rock 40 × 20 km that slipped 1.5 m. Each step up multiplies the energy by about 32, so two steps is about 1000 times. {#ch9.q1}
2. **How far, how deep, and what is the ground like?** These decide the intensity, that is, how hard the shaking is where you are. For the same magnitude, a shallow quake close by can be more violent than a larger quake far away. In the same city, shaking is stronger on soft ground. {#ch9.q2}
3. **What comes next?** Look at the aftershock probability. It is highest in the first day or two, then falls roughly as 1/time. Falling does not mean there won't be another large one. {#ch9.q3}

A few conclusions you can use directly: {#ch9.p2}

- Earthquake early warning usually gives only seconds to tens of seconds. Only places far from the epicentre might get minutes. The USGS lists what to do on receiving an alert: drop, cover and hold on, shut off the stove, and stop the car safely. Places too close to the epicentre are in the blind zone, and they shake before they receive the alert. {#ch9.c1}
- Statements such as “a large quake will hit this place on a certain day” fail the USGS standard. Either they do not specify all three of time, location and magnitude, or they are so broad that they always match something. They are not predictions. {#ch9.c2}
- A proper figure looks like this: “over the next 30 years, in this region, a quake of magnitude X or above, with probability Y%”. It is for building, setting standards and preparing, not a countdown. {#ch9.c3}

A fault converts the few centimetres a year of plate motion into elastic strain, then releases it in seconds. *The area and distance released* set the magnitude. It is logarithmic, with about 32 times the energy per step. *How far you are, how deep, and what lies under your feet* set the intensity. *A large field of interconnected rock* makes small and large quakes follow a straight-line ratio, yet leaves the timing of large quakes unevenly spaced. So earthquakes can be given odds: how many a year, how large the aftershocks might be, how confident we can be over 30 years. But no date can be named: we see the earthquake record, not the force on every rock underground. {#ch9.sum .sum tag=div}

Related pages: <a href="../plate-tectonics/">Plate Tectonics</a> (where faults come from) · <a href="../seismic-waves/">Seismic Waves</a> (P waves, S waves and Earth's interior) · <a href="../../../math/algebra/exponents-logarithms/">Exponentials &amp; Logarithms</a> (why magnitude is a logarithm) {#ch9.links style="margin-top:2em"}
:::

::: prose footer
<p>This page was written by AI (Claude Code, claude-opus-5-5). All models are simplifications built to make one mechanism visible. None is a seismic hazard assessment for any place.</p><h2>Standard results used by the models</h2><ul><li>Chapter 1: spring–block stick–slip. Slip distance 2(F_static − F_kinetic)/k, interval = slip distance ÷ loading speed.</li><li>Chapter 2: moment magnitude Mw = ⅔(log₁₀M₀ − 9.1), M₀ = μAD (Kanamori 1977, the form the USGS uses; the scale defined by Hanks and Kanamori in 1979 reads about 0.03 higher). Energy log₁₀E = 1.5Mw + 4.8.</li><li>Chapter 3: Allen, Wald and Worden (2012) intensity prediction equation, hypocentral-distance form. Site amplification is converted using the slope of MMI = 3.47 log PGV + 2.35 from Wald et al. (1999).</li><li>Chapter 4: IASP91 upper-crust wave speeds vP = 5.8 and vS = 3.36 km/s. S−P distance and three-circle location. Warning time = S-wave travel time − alert time.</li><li>Chapter 5: the cellular-automaton version of the Burridge–Knopoff spring–block model by Olami, Feder and Christensen (1992). Circular rupture with fixed stress drop M₀ = 16/(7π^1.5)·Δσ·A^1.5 (Kanamori and Anderson 1975).</li><li>Chapter 6: Gutenberg–Richter law log₁₀N = a − bM, least-squares fit.</li><li>Chapter 7: modified Omori law and the Reasenberg–Jones (1989) aftershock rate, with generic California parameters.</li><li>Chapter 8: window hit rates computed over the long record from the Chapter 5 model.</li></ul><h2>Data and sources</h2><ul><li>USGS, Earthquake Magnitude, Energy Release, and Shaking Intensity (moment magnitude formula, about 32 times the energy per step, log E = 5.24 + 1.44Mw, depth comparison of Northridge and Nisqually earthquakes, effect of ground type).</li><li>USGS, Seismogenic Zone figure caption (crustal rigidity 32 GPa, mantle 75 GPa); How fast do tectonic plates move? and This Dynamic Earth (plate speeds, about 5 cm/yr across the San Andreas).</li><li>Sieh K.E. &amp; Jahns R.H. (1984) Geological Society of America Bulletin 95:883–896 (San Andreas at Wallace Creek: 33.9 ± 2.9 mm/yr over the past 3,700 years, the rest of the plate motion mainly on other faults).</li><li>Reid H.F. (1910) The Mechanics of the Earthquake; USGS, The 1906 earthquake: Reid's elastic rebound theory (offset fence near Bolinas).</li><li>USGS, Lists, Maps, and Statistics: worldwide annual counts by magnitude, 2000–2021.</li><li>USGS, The Modified Mercalli Intensity Scale (intensity descriptions); USGS Open-File Report 96-263 (Northridge site amplification of 1× to more than 7×).</li><li>Allen T.I., Wald D.J., Worden C.B. (2012) J. Seismology 16:409–433 (coefficients taken from the OpenQuake implementation); Wald D.J. et al. (1999) Earthquake Spectra 15:557–564.</li><li>Kennett &amp; Engdahl (1991), IASP91 reference Earth model (ObsPy data file).</li><li>USGS Fact Sheet 2014–3083 (2014), ShakeAlert (seconds to minutes of warning, about 6 seconds in Pasadena for La Habra, 5 seconds in Berkeley for Napa, station spacing, recommended actions). The current version 1.2 (2017) rewords the La Habra line as “alerts within 4 seconds of the beginning” of the rupture and no longer gives the 6 seconds in Pasadena (checked 2 December 2026).</li><li>Jones L.M. &amp; Reasenberg P.A., USGS Open-File Report 96-266 (aftershock behaviour, generic parameters, probability tables); Hardebeck J.L. et al., Updated California Aftershock Parameters, Seismological Research Letters 90:262–270 (online late 2018, in print 2019); USGS aftershock forecasting background (checked December 2026: California uses this generic parameter set, and other regions use Page et al. 2016).</li><li>USGS FAQ, Can you predict earthquakes?; NASA Earth Observatory note on Parkfield; Bakun W.H. &amp; Lindh A.G. (1985) Science 229 (95% interval of 1988.0 ± 5.2 years) and the USGS Parkfield experiment page (prediction for 1985–1993; method endorsed by the US National Earthquake Prediction Evaluation Council in 1984); USGS publication “Earthquake recurrence models fail when earthquakes fail to reset the stress field” (2012).</li><li>NIST SP 811 (1 ton TNT = 4.184 × 10⁹ joules); DOE/OSTI history of the Manhattan Project (Hiroshima about 15 kilotons); Energy Institute Statistical Review of World Energy 2024 (global primary energy in 2023: 620 exajoules).</li></ul> {#footer .wrap tag=div}
:::

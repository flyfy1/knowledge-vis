---
lang: en
---

::: strings
doc.title: A Little CO₂ · Why the Planet Warms
doc.desc: Only about four in every ten thousand air molecules are CO₂, so how can it warm a whole planet? Seven models you can push: the energy budget, one blanket layer, emitting from higher up, "already saturated", feedbacks, the sensitivity range and the ocean's lag. Physics only, no projections.
nav.back: ← Knowledge index
nav.lang: Language
:::

::: prose hero
Earth · Atmosphere & Climate · a long essay you can play with {#hero.kicker .kicker tag=div i18n=text}
:::

# A Little CO₂ {#hero.title}

::: prose hero-2
In the air, just over four in every ten thousand molecules are CO₂.<br>How can it warm the whole planet? {#hero.sub .sub}

People often treat this as a matter of belief. It can in fact be worked out step by step, with physics a high-school student can follow: how much sunlight a planet absorbs and how much heat it gives off; how an invisible “blanket” of air changes the temperature of the ground; why CO₂ still matters when its absorption is “already saturated”; why estimates of warming from doubling CO₂ range from 2 to 5 degrees; and why temperature always lags a beat behind. Below are seven models you can drag. When you finish, you should be able to tell which link in the chain a claim you have heard belongs to. {#hero.lead .lead}

This page was written by an AI. It covers only the physics and does not discuss what to do about it. The models below are “zero-dimensional” textbook models that treat the whole Earth as a single number, to make the mechanism clear, and they are **not climate forecasts**. The numbers in the text come in three kinds, marked with labels: <span class="tag mo">Model</span> means a value this page’s model computes itself; <span class="tag ob">Observation</span> means a measurement published by NASA or NOAA; <span class="tag as">Assessment</span> means a value and range given by Working Group I of the Intergovernmental Panel on Climate Change’s Sixth Assessment Report (IPCC AR6 WG1, 2021). Sources are listed at the bottom of the page. {#hero.note .note}
:::

::: strings
toc.label: Contents
:::

## Contents {#toc.title}

::: strings
ch1.title: What Goes In, What Goes Out
ch2.title: A Blanket That Blocks Only Infrared
ch3.title: Higher and Colder: Shedding Heat from Up Above
ch4.title: “Already Saturated”
ch5.title: Feedbacks: One Degree Becomes Three
ch6.title: Why the Range Is So Wide
ch7.title: The Ocean Slows the Pace
ch8.title: When You Hear a Claim, Ask Three Questions First
:::

::: prose ch1
A planet’s temperature settles where the sunlight it absorbs exactly equals the infrared it gives off. {#ch1.law .law}

Set a pot of water on low heat, with the flame held steady. The water warms at first, then stops rising at some temperature. The flame has not shrunk. It is just that the hotter the water gets, the more heat it loses from the pot’s sides and surface, until the loss catches up with what the flame supplies. The Earth works the same way, except that it has only one way to shed heat: sending out infrared, an invisible “heat light”, into space. {#ch1.p1}

Facing the sun, sunlight delivers 1361 W/m² <span class="tag ob">Observation</span>. About 29% of that is reflected straight back to space (by clouds, ice and snow, and the sea surface); this fraction is called the **albedo** <span class="tag as">Assessment</span>. The rest is absorbed, and then divided by 4 to get the average per square metre of surface: the Earth catches sunlight with a disc (area πR²), but gives off heat from its whole sphere (4πR²). On the other side, the infrared an object gives off grows with the fourth power of its temperature; this is the **Stefan–Boltzmann law**. The temperature at which the two sides are equal is the temperature where the planet finally settles. {#ch1.p2}
:::

::: prose ch1-2
### An Earth with No Atmosphere {#ch1.model.title}

Start from today’s average surface temperature of 288 K, but here we assume the Earth has no atmosphere. Watch where the temperature heads and where it stops. Then drag the sunlight strength and the albedo. The golden dashed line is the temperature at which the two sides are equal; the green dotted line is the observed 288 K. {#ch1.model.how .how}
:::

::: strings
ch1.model.aria: On the left, absorbed sunlight and emitted infrared, with thickness showing size; on the right, temperature over time
ch1.leg.sun: Absorbed sunlight
ch1.leg.ir: Emitted infrared
ch1.leg.t: Temperature
ch1.leg.eq: Equilibrium temperature
ch1.leg.obs: Observed: 288 K
ch1.ctl.s: Sunlight strength
ch1.ctl.a: Albedo
ch1.btn.reset: Restart from 288 K
ch1.btn.today: Back to today’s numbers
ch1.read.in: Absorbed per m²
ch1.read.out: Emitted per m²
ch1.read.t: Current temperature
ch1.read.te: Equilibrium temperature
:::

::: prose ch1-3
The default numbers describe today’s Earth: each square metre absorbs 242 W, and the planet settles at **255 K, that is −18 ℃** <span class="tag mo">Model</span>. But the actual average surface temperature is about 288 K, or 15 ℃ <span class="tag ob">Observation</span>, which is 33 K higher. Where those 33 K come from is the first thing this essay sets out to find. {#ch1.p3}

This model is sensitive to both inputs, but not enough to explain those 33 K. Raising the albedo from 0.29 to 0.30 lowers the equilibrium temperature by 0.9 K; the sunlight strength rises and falls by about 1 W/m² over the 11-year solar activity cycle <span class="tag as">Assessment</span>, and here that changes the temperature by only 0.05 K <span class="tag mo">Model</span>. The fact that heat emission grows with the fourth power of temperature can be looked at on its own on the site’s <a href="../../../physics/modern/blackbody-radiation/#step3">Blackbody Radiation</a> page. {#ch1.p4}

Here the whole Earth has just one temperature: there is no day and night, no equator and poles, and no seasons. For why different latitudes and seasons receive different amounts of sunlight, see the <a href="../climate-energy/#step0">Climate Energy Ledger</a> and <a href="../../astronomy/seasons-orbit/#step0">Earth’s Orbit & the Seasons</a>. Albedo is also treated as a fixed number, but in reality clouds and ice set it, and it changes with temperature; Chapter 5 returns to this point. {#ch1.limit .take}
:::

::: strings
ch1.cv.x: Years →
ch1.cv.y: Temperature (K)
ch1.say.cool: It emits {gap} W/m² more than it absorbs, so the planet is cooling. The closer to {te} K, the smaller the gap, and the slower the cooling.
ch1.say.warm: It absorbs {gap} W/m² more than it emits, so the planet is warming. The closer to {te} K, the smaller the gap, and the slower the warming.
ch1.say.flatLow: The temperature settles at <em>{te} K ({tec} ℃)</em>: each square metre absorbs {a} W and also emits {a} W. That is {d} K below the observed average surface temperature of 288 K.
ch1.say.flatHigh: The temperature settles at <em>{te} K ({tec} ℃)</em>: each square metre absorbs {a} W and also emits {a} W. That is {d} K above the observed average surface temperature of 288 K, but the sunlight strength or albedo is then already different from today’s Earth.
ch1.say.flatMatch: The temperature settles at <em>{te} K ({tec} ℃)</em>, less than 1 K away from the observed 288 K. But to get there, the sunlight strength or albedo would have to differ from today’s Earth.
:::

::: prose ch2
If air lets sunlight through but absorbs the infrared the ground gives off, the ground settles at a temperature warmer than 255 K. {#ch2.law .law}

On winter nights, cloudy nights are usually milder than clear ones. The clouds do not generate heat themselves. They absorb the infrared the ground sends upward, and they emit infrared of their own, half upward and half downward. The downward half returns to the ground. {#ch2.p1}

In dry air, nitrogen and oxygen together make up about 99% <span class="tag ob">Observation</span>, yet they barely absorb infrared. Their molecules are made of two identical atoms, and when they vibrate the distribution of charge does not change, so they cannot exchange energy with infrared light. What absorbs infrared are molecules such as water vapour, carbon dioxide and methane, which are made of different atoms and whose charge distribution shifts as they vibrate. So a small share does not mean a small effect: the part of the air that can absorb infrared is only this small fraction to begin with. {#ch2.p2}
:::

::: prose ch2-2
### Adding a Layer of Air Above the Ground {#ch2.model.title}

Starting from the bare planet of Chapter 1, the ground and the air layer are both at 255 K. The layer lets sunlight pass straight through, but absorbs part of the infrared the ground gives off. Drag the “absorption share” and see where the ground temperature settles. The “infrared returned to the ground” in the readings is the downward half that the air layer emits. {#ch2.model.how .how}
:::

::: strings
ch2.model.aria: Diagram of the ground, the air layer and three energy flows, plus the temperatures of the ground and the air layer over time
ch2.leg.sun: Sunlight
ch2.leg.ground: Infrared from the ground
ch2.leg.layer: Infrared from the air layer
ch2.leg.ts: Ground temperature
ch2.leg.obs: Observed: 288 K
ch2.ctl.eps: Absorption share
ch2.btn.reset: Restart from the bare planet
ch2.read.ts: Ground temperature
ch2.read.ta: Air layer temperature
ch2.read.down: Infrared returned to the ground
ch2.read.up: Infrared going to space
:::

::: prose ch2-3
With the absorption share at 0.76, the ground settles at 288 K <span class="tag mo">Model</span>, matching the observed value. Push it to 1, so the air layer absorbs all the infrared, and even then the ground reaches only 304 K. Now look at the total going to space: whatever the absorption share, at balance it equals the 242 W/m² of absorbed sunlight. This layer does not create energy. It makes the heat go back and forth between the ground and the air one more time, so the ground has to be warmer to send the same amount of heat out. This is the **greenhouse effect**. {#ch2.p3}

How thick this “blanket” is depends on how many infrared-absorbing molecules the air contains, and carbon dioxide is one of them. But this model can only answer “is there a blanket”, not “with a bit more CO₂, how much thicker is the blanket”. The next chapter takes a different view. {#ch2.p4}

Here the air layer absorbs no sunlight at all, and treats infrared of every wavelength alike (it is called a **grey body**), with heat carried by radiation alone. Real air absorbs some sunlight too, and it moves heat up from the ground by convection and by the evaporation of water. The 0.76 figure has meaning only in this toy model. {#ch2.limit .take}
:::

::: strings
ch2.cv.x: Years →
ch2.cv.y: Temperature (K)
ch2.cv.space: Space
ch2.cv.ground: Ground
ch2.say.warming: The ground is warming: the air layer sends part of the infrared back, so the ground has to become warmer before the heat it gives off balances the books. It is heading toward {eq} K.
ch2.say.cooling: The ground is cooling, heading toward {eq} K.
ch2.say.none: The absorption share is 0, so this layer is completely transparent to infrared: the ground settles at {ts} K, the same as the bare planet in Chapter 1.
ch2.say.settled: The ground settles at <em>{ts} K ({tsc} ℃)</em>, {d} K warmer than the bare planet. It emits {sfc} W per square metre, which is {down} W more than the {a} W of sunlight it absorbs; the extra is exactly the part the air layer sends back. The amount still going to space is {up} W, equal to the absorbed sunlight.
ch2.say.match: The ground settles at <em>{ts} K ({tsc} ℃)</em>, less than 1 K away from the observed 288 K. It emits {sfc} W per square metre, which is {down} W more than the {a} W of absorbed sunlight; the extra is exactly the part the air layer sends back. The amount still going to space is {up} W.
:::

::: prose ch3
A planet sheds heat to space from its highest layer. That layer’s temperature is pinned at 255 K, and the more layers there are below it, the warmer the ground. {#ch3.law .law}

On a winter day, wear three layers: the outermost one feels close to room temperature, while the one against your skin is warm. How much heat you lose to the outside depends on the temperature of the outermost layer; each layer inside has to be a little warmer than the one outside it, so the heat can pass outward layer by layer. {#ch3.p1}

Replace the single air layer of the last chapter with several layers, each absorbing all the infrared (absorption share of 1). With every layer added, the heat has to be passed on one more time. {#ch3.p2}
:::

::: prose ch3-2
### Stacking Layer upon Layer {#ch3.model.title}

Drag the number of layers and see what temperature each layer and the ground settle at. The horizontal axis is temperature; the vertical axis runs from the bottom up through the ground, layer 1, layer 2, and so on. The red arrow is infrared going to space, and the golden dashed line is 255 K. {#ch3.model.how .how}
:::

::: strings
ch3.model.aria: Temperature of the layers by height: the vertical axis is the height of each layer, the horizontal axis is temperature
ch3.leg.prof: Layer temperatures
ch3.leg.te: 255 K (the bare planet’s temperature)
ch3.leg.space: Going to space
ch3.ctl.n: Layers
ch3.btn.reset: Start all from 255 K
ch3.read.ts: Ground temperature
ch3.read.top: Top layer temperature
ch3.read.out: Infrared going to space
ch3.read.eq: The ground will finally settle at
:::

::: prose ch3-3
No matter how many layers you stack, the top layer always ends at 255 K <span class="tag mo">Model</span>: it is the only layer of the planet that “sees” space, and what it emits must equal the sunlight absorbed. Each layer below is warmer: with one layer the ground is 304 K, with two 336 K, and with four 382 K <span class="tag mo">Model</span>. The fall of temperature with height is something the model produces on its own. {#ch3.p3}

Real air also gets colder higher up. In the standard atmosphere, the ground is about 15 ℃, and the temperature drops about 6.5 ℃ for every kilometre of altitude <span class="tag ob">Observation</span>; 255 K lies at roughly 5 km of altitude <span class="tag mo">Model</span>. This gives a better picture: the Earth sheds heat to space from air a few kilometres up, which is much colder than the ground. When more infrared-absorbing molecules are present, this “emission height” moves upward; it is colder there, so it emits less infrared, and the balance opens a gap. The whole atmosphere and the ground warm together until the books balance at the new height. The next chapter uses the real way CO₂ absorbs to calculate that gap. {#ch3.p4}

Each layer is a black body that absorbs all the infrared, and heat passes between layers by radiation alone. Real air carries heat upward by convection, so its temperature falls more gently than in this model. The “number of layers” is not a real thing either; it is only a rough way of saying how many times infrared is absorbed and re-emitted before it escapes to space. {#ch3.limit .take}
:::

::: strings
ch3.cv.x: Temperature (K)
ch3.cv.y: Height (layers)
ch3.cv.ground: Ground
ch3.unit.n: {v} layers
ch3.unit.n1: {v} layer
ch3.say.start: Not yet balanced: right now the infrared going to space equals the sunlight absorbed, but the ground has not yet reached its final temperature of {eq} K, and the layers are still adjusting.
ch3.say.zero: With no absorbing layer, the ground radiates straight to space and settles at {te} K.
ch3.say.warming: Not yet balanced: only {out} W/m² goes to space, which is {gap} W/m² less than the {a} W/m² of absorbed sunlight. The surplus heat stays below, and the layers and the ground are all warming.
ch3.say.cooling: Not yet balanced: {out} W/m² goes to space, which is {gap} W/m² more than the {a} W/m² of absorbed sunlight. The layers and the ground are all cooling.
ch3.say.settled: The {n} layers have all balanced. The top layer is the one that radiates to space; its temperature is <em>{top} K</em>, the same as the bare planet in Chapter 1. The ground sits at the bottom, warmed up to {ts} K. Each extra layer makes the ground warmer, while the top layer stays the same.
ch3.say.settled1: The one layer has balanced. It is the layer that radiates to space; its temperature is <em>{top} K</em>, the same as the bare planet in Chapter 1, and the ground is warmed up to {ts} K.
:::

::: prose ch4
The middle of CO₂’s absorption band is already opaque. But each doubling of CO₂ darkens the slopes on either side of the band a bit more, widening it by the same amount every time. So its effect grows with the logarithm of concentration, and it does not stop. {#ch4.law .law}

You often hear the claim that the infrared CO₂ can absorb has already been fully absorbed, so adding more does no good. The first half of that sentence is right. {#ch4.p1}

CO₂ mainly absorbs infrared near a wavelength of 15 µm. Spectroscopy often expresses this as a wavenumber, about 667 cm⁻¹ (667 waves per centimetre). This absorption band is not a box with a sharp edge: the centre absorbs extremely strongly, and the absorption falls off exponentially toward either side, across several orders of magnitude. The model below uses this shape, taken from the 2022 fit to the CO₂ absorption spectrum by Romps, Seeley and Edman. The air temperature is fixed to the shape of the standard atmosphere: 288 K at the ground, falling 6.5 K per kilometre going up, and stopping its fall at 217 K. {#ch4.p2}
:::

::: prose ch4-2
### The CO₂ Absorption Band and the Infrared Going to Space {#ch4.model.title}

In the upper chart, the horizontal axis is wavenumber and the vertical axis is the infrared going to space at each wavenumber. The red dashed line is what the 288 K ground emits directly; the purple dashed line is what the 217 K high air emits; the cyan line is what actually escapes right now; the gold line shows the same at 280 ppm. Drag the concentration and watch how the notch changes. The lower chart is the **radiative forcing** the notch produces: how much less infrared goes to space than at 280 ppm. Then try swapping the absorption band for a “box” to compare. {#ch4.model.how .how}
:::

::: strings
ch4.model.aria1: Infrared spectrum going to space near the 15 µm absorption band
ch4.leg.out: Infrared going to space now
ch4.leg.ref: At 280 ppm
ch4.leg.hot: 288 K ground
ch4.leg.cold: 217 K high air
ch4.model.aria2: Radiative forcing against CO₂ concentration
ch4.leg.fexp: Forcing, exponential band
ch4.leg.fbox: Forcing, box shape
ch4.ctl.c: CO₂ concentration
ch4.ctl.shape: Absorption band shape
ch4.shape.exp: Exponential
ch4.shape.box: Box
ch4.ctl.lin: Use a linear scale on the horizontal axis
ch4.read.f: Forcing relative to 280 ppm
ch4.read.f2: Another doubling from here adds
ch4.read.w: Width of the saturated notch
ch4.read.tau: Optical depth at the band centre
:::

::: prose ch4-3
The default is today’s concentration, about 426 ppm <span class="tag ob">Observation</span>. The optical depth at the band centre is about 1200 <span class="tag mo">Model</span>, equivalent to stacking 1200 filters that each pass only 37%: the infrared escaping there comes from the 217 K high air, so adding more CO₂ cannot cut it any further. Yet going from 280 to 560 ppm raises the forcing by 4.70 W/m²; going from 560 to 1120 ppm, another doubling, adds 4.68 W/m² <span class="tag mo">Model</span>, almost the same. With each doubling the notch widens in total by about 17 cm⁻¹, half on each side, so the lower chart is a straight line on a logarithmic horizontal axis. This is what “**forcing grows with the logarithm of concentration**” means. {#ch4.p3}

Now try the box shape: at 280 ppm the box is already completely black, and doubling again blocks only 0.005 W/m² more <span class="tag mo">Model</span>. If CO₂’s absorption band really were a box, the claim that it is “already saturated” would hold. It does not, because the slopes on either side of the band span several orders of magnitude, so some stretch is always just beginning to darken. Logarithmic growth also means that each extra ppm adds less and less, while each doubling adds the same amount. {#ch4.p4}

The 4.7 W/m² per doubling is the output of this simplified band model, and it is higher than the assessed value: the model has only CO₂, with no water vapour or clouds, while in the real atmosphere water vapour and clouds already block part of the same stretch of spectrum. It also computes the instantaneous forcing with temperatures held fixed, which is not the same quantity as AR6’s “effective radiative forcing” (that also includes the atmosphere’s fast adjustments to the forcing). Romps and colleagues get 4–5 W/m² per doubling from the same kind of simple model in a clear sky with CO₂ alone. A commonly used formula fitted to detailed radiative calculations is ΔF = 5.35 × ln(C/C₀) W/m², which gives 3.71 W/m² for a doubling; the AR6 assessed effective radiative forcing for a doubling of CO₂ is 3.93 W/m², with a 5%–95% range of 3.46–4.40, high confidence <span class="tag as">Assessment</span>. CO₂ was about 278 ppm in 1750 and 410 ppm in 2019 <span class="tag as">Assessment</span>, and the global annual mean in 2025 was 425.6 ppm <span class="tag ob">Observation</span>. Plugging these into the formula above, the forcing from CO₂ between 1750 and 2025 is about 2.27 W/m² <span class="tag mo">Model</span>; AR6’s assessment for 1750–2019 is 2.16 W/m² (1.90–2.41) <span class="tag as">Assessment</span>. For the logarithm itself, see the site’s <a href="../../../math/algebra/exponents-logarithms/#step0">Exponentials & Logarithms</a> page. {#ch4.p5}

Here there is only the single 15 µm band, a fixed temperature profile, and no water vapour or clouds. Forcing here means how much less infrared goes to space before the temperature has changed. Romps and colleagues point out that this logarithmic relation holds roughly from 4 to 4096 ppm; at higher concentrations, CO₂’s other absorption bands also begin to matter. {#ch4.limit .take}
:::

::: strings
ch4.cv.x1: Wavenumber (cm⁻¹)
ch4.cv.y1: Going to space (W/m² per cm⁻¹)
ch4.cv.x2: CO₂ (ppm)
ch4.cv.y2: Forcing (W/m²)
ch4.unit.ppm: {v} ppm
ch4.unit.w: {v} W/m²
ch4.unit.cm: {v} cm⁻¹
ch4.say.exp: At {c} ppm the band centre is already opaque (optical depth about {tau}), yet another doubling still cuts the infrared going to space by <em>{f2} W/m²</em>. What darkens are the slopes on either side: each side of the notch widens by about {dw} cm⁻¹.
ch4.say.boxSat: The box-shaped band is already fully saturated at {c} ppm, so another doubling blocks only <em>{f2} W/m²</em> more. If CO₂’s absorption band really were like this, the claim that it is “already saturated” would be right.
ch4.say.boxZero: The box-shaped band is already fully saturated at {c} ppm, so another doubling blocks less than <em>0.001 W/m²</em> more, which is practically zero. If CO₂’s absorption band really were like this, the claim that it is “already saturated” would be right.
ch4.say.boxNot: The box-shaped band is not yet fully saturated at {c} ppm, so another doubling would still block <em>{f2} W/m²</em> more. At higher concentrations it would saturate, and after that adding more would do almost nothing.
:::

::: prose ch5
Doubling CO₂ on its own warms the Earth by only about 1.2 degrees. Water vapour, ice and snow, and clouds respond to that warming and hold on to more heat, amplifying it to around 3 degrees. {#ch5.law .law}

Say a sentence into a microphone: the speaker plays it, the microphone picks up part of that, and the speaker plays it again, each round smaller than the last. What you hear is louder than the original words, but it does not grow without limit. Only if the fraction picked up each round reached 100% does it become a piercing howl. {#ch5.p1}

Start with CO₂ alone: if the planet warms by 1 K, how much more infrared does it emit? Using the blackbody calculation of Chapter 1, that is 3.8 W/m²; AR6’s assessment from detailed calculations is 3.22 W/m², very likely between 3.0 and 3.4 <span class="tag as">Assessment</span>, and this is called the **Planck response**. Dividing the doubling forcing of 3.93 W/m² by 3.22 gives 1.22 K <span class="tag mo">Model</span> (using 3.71 W/m² it is 1.15 K), the warming from doubling CO₂ with “no feedbacks”. But once the Earth warms, the air can hold more water vapour, and water vapour itself absorbs infrared; ice and snow shrink, so albedo falls; clouds also change. Each of these makes the Earth keep a bit more heat. {#ch5.p2}
:::

::: prose ch5-2
### Amplifying Round by Round {#ch5.model.title}

Round 0 (gold) is the 1.22 K with no feedbacks. After that, each round the feedbacks respond to the previous round’s warming and add another slice (cyan). Tick or untick the three feedbacks, and drag the size of the cloud feedback, to see where it finally stops. The figures in brackets are AR6’s central estimates, in W/m²/K. {#ch5.model.how .how}
:::

::: strings
ch5.model.aria: Warming added by each round of feedback, and the cumulative warming
ch5.leg.r0: Round 0: warming with no feedbacks
ch5.leg.rk: Added by each later round
ch5.leg.final: Final warming where it stops
ch5.ctl.wv: Water vapour and lapse rate (+1.30)
ch5.ctl.al: Ice and snow albedo (+0.35)
ch5.ctl.cl: Clouds
ch5.ctl.cv: Cloud feedback
common.replay: Play again from the start
common.w: {v} W/m²
common.k: {v} K
common.kc: {k} K ({c} ℃)
common.none: —
ch5.read.t0: Warming with no feedbacks
ch5.read.f: Amplification factor f
ch5.read.now: Accumulated so far
ch5.read.ecs: Finally settles at
:::

::: prose ch5-3
With all three feedbacks set at AR6’s central values, f = 0.64, and the warming settles at 3.39 K <span class="tag mo">Model</span>. The model also always includes one small term from AR6’s table, the biogeophysical and non-CO₂ biogeochemical feedback of −0.01 W/m²/K; the Planck response plus these four terms is exactly AR6’s net feedback of −1.16. The 3.39 K agrees with the median of 3.4 ℃ that AR6 gets from forcing ÷ net feedback alone <span class="tag as">Assessment</span>, but it is only the arithmetic of that one line of evidence. Combining it with the instrumental record, past climates and other evidence, AR6 assesses a best estimate of 3 ℃, with a likely range of 2.5–4 ℃ <span class="tag as">Assessment</span>; the next chapter shows why the lines of evidence need combining. The first round of feedback adds 0.78 K, and by round 6 it has passed 95%. Switch off the water vapour term, and only 1.60 K is left: water vapour and lapse rate together are the largest term. This “warming after doubling CO₂ once everything has fully settled” is called **equilibrium climate sensitivity** (ECS). On this site, the <a href="../climate-feedback/#step2">Climate Feedback</a> page lets you switch these feedbacks on and off one at a time. {#ch5.p3}

The most uncertain part is clouds. AR6 gives a “likely” range for cloud feedback (at least a two-in-three probability) of 0.12–0.72 W/m²/K; dragging through that range, sensitivity changes from 2.69 K to 4.57 K. The “very likely” range (at least a nine-in-ten probability) is −0.10–0.94, and sensitivity then changes from 2.34 K to 6.14 K <span class="tag mo">Model</span>. A feedback that is a little uncertain turns into several degrees in the result. The next chapter looks at this more closely. {#ch5.p4}

This is a linear feedback analysis: each feedback is treated as a fixed number, unrelated to the others. AR6 points out that as the Earth warms, the net feedback tends to weaken and sensitivity grows accordingly; and for the same forcing, a different pattern of sea surface temperature gives different feedbacks. Slow feedbacks, such as ice sheets and vegetation, which take centuries or longer to appear, are not included here either. For how an ice sheet feeds its own growth, one of these slow feedbacks, see [[what-causes-ice-ages#ch5|What Caused the Ice Ages?, chapter 5]]. {#ch5.limit .take}
:::

::: strings
ch5.cv.x: Round
ch5.cv.y: Accumulated warming (K)
ch5.unit.k: {v} K
ch5.unit.fb: {v} W/m²/K
ch5.say.start: Round 0: counting CO₂ alone, the warming is {t0} K. Next, watch the feedbacks add on, round by round.
ch5.say.small: These feedbacks are weak (f = {f}), and the warming settles at <em>{ecs} K</em>, only {extra} K away from the {t0} K with no feedbacks.
ch5.say.runningNeg: Round {k}: this set of feedbacks is negative overall, so the change from the previous round is corrected in reverse by {add} K this round, bringing the total to {now} K.
ch5.say.running: Round {k}: the warming from the previous round lets water vapour, ice and clouds hold on to a bit more heat, so this round adds {add} K, bringing the total to {now} K.
ch5.say.none: All three feedbacks are switched off, leaving only the Planck response: doubling CO₂ warms by {ecs} K.
ch5.say.negative: These feedbacks are negative overall (f = {f}). Rather than amplifying, they pull the warming down from {t0} K to {ecs} K.
ch5.say.done: Amplification factor f = {f}: each round adds {fpct}% of the previous round. There are infinitely many rounds, yet the total settles at <em>{ecs} K</em>, which is {mult} times the warming with no feedbacks. By round {r95} it has passed 95% of the final value.
:::

::: prose ch6
A small difference in the amplification factor makes a large difference in the result, and the difference is larger on the high side. {#ch6.law .law}

Back to the microphone and speaker. When the volume is still far from howling, a slight turn of the knob makes the sound a little louder; the closer to howling, the more the same turn raises the volume. The closer f gets to 1, the steeper 1 ÷ (1 − f) becomes. {#ch6.p1}

The size of the feedback is estimated, and it carries uncertainty. Suppose our estimate of f is a symmetric bell curve: the middle is the most likely value, and higher and lower values are equally likely. What shape does sensitivity = 1.22 ÷ (1 − f) take? {#ch6.p2}
:::

::: prose ch6-2
### Drawing 2,000 Possible Earths {#ch6.model.title}

Each draw is one possible Earth: pick an f at random from the bell-shaped distribution of f, work out its sensitivity, and drop it into the histogram. The gold line is the exact distribution, the pale gold band is the 5%–95% range, and the green bar is the “likely” range of 2.5–4 ℃ that AR6 gives by combining several lines of evidence. Drag the centre and the uncertainty of f to see how the distribution changes. {#ch6.model.how .how}
:::

::: strings
ch6.model.aria: Distribution of equilibrium climate sensitivity: histogram and exact curve
ch6.leg.hist: Drawn Earths
ch6.leg.pdf: Exact distribution
ch6.leg.band: 5%–95% range (model)
ch6.leg.ar6: AR6 likely range 2.5–4 ℃
ch6.ctl.mu: Centre of f
ch6.ctl.sd: Uncertainty in f (standard deviation)
ch6.btn.go: Draw again
ch6.btn.ar6: Back to AR6’s feedback estimate
ch6.read.med: Median
ch6.read.range: 5%–95% range
ch6.read.high: Probability of being above 5 K
ch6.read.drawn: Drawn so far
:::

::: prose ch6-3
The default f comes from AR6’s assessment of net feedback: −1.16 W/m²/K, very likely between −1.81 and −0.51 <span class="tag as">Assessment</span>, which converts to f = 0.64 with a standard deviation of 0.12 <span class="tag mo">Model</span>. The uncertainty in f is symmetric, but the sensitivity trails a long tail: median 3.39 K, 5%–95% range 2.17 to 7.74 K <span class="tag mo">Model</span>, with the lower end 1.22 K below the median and the upper end 4.35 K above it. This range follows from assuming that f is normally distributed with a standard deviation of 0.12; it is not an assessment. When AR6 uses only the single line of evidence from “forcing and feedbacks”, it gets the same kind of result: median 3.4 ℃, very likely range 2.1–7.7 ℃ <span class="tag as">Assessment</span>. {#ch6.p3}

Halve the uncertainty in f (to 0.062), and the range narrows to 2.64–4.73 K <span class="tag mo">Model</span>: the upper end drops by 3 K, while the lower end rises by only 0.5 K. Pulling down the upper limit of sensitivity depends on estimating feedbacks more accurately. But Roe and Baker (2007) point out that this skew comes from 1 ÷ (1 − f) itself, a property of the system: halving the total uncertainty in f, as above, would mean estimating every feedback far more precisely, and shrinking the uncertainty of individual processes a little helps only a limited amount with the width of the distribution, especially the probability at the high-temperature end. AR6 combined several lines of evidence, including instrumental records, palaeoclimate and model constraints, to narrow the assessment to: best estimate 3 ℃, likely range 2.5–4 ℃, very likely range 2–5 ℃ <span class="tag as">Assessment</span>. {#ch6.p4}

Treating f as a normal distribution is only an assumption; Roe and Baker use it to show why the sensitivity distribution is skewed. Under this assumption, there is a small probability that f reaches 1, and the model then gives “infinity”. This is a flaw of the linear model, not a prediction for the Earth. {#ch6.limit .take}
:::

::: strings
ch6.cv.x: Equilibrium climate sensitivity (K)
ch6.cv.y: Probability density
ch6.unit.k: {v} K
ch6.unit.range: {lo}–{hi} K
ch6.unit.inf: {lo} K to above 20 K
ch6.unit.pct: {v}%
ch6.unit.drawn: {n} / {total}
ch6.say.zero: No uncertainty: f is exactly {mu}, so the sensitivity is <em>{med} K</em>, and the histogram is a single bar.
ch6.say.runaway: The upper end of the 95% range of f is already close to or above 1: in this linear model, on that side the sensitivity shoots past 20 K and has no upper limit; the median is {med} K. This is a flaw of the linear model, not a prediction for the Earth.
ch6.say.general: The uncertainty in f is symmetric ({mu} ± {sd}), but the sensitivity is not: the median is <em>{med} K</em>; down to {lo} K is only {dlo} K away, while up to {hi} K is {dhi} K away.
ch6.say.nearsym: When the uncertainty is small ({mu} ± {sd}), the two sides are nearly symmetric: {lo}–{hi} K, with the median at <em>{med} K</em>.
:::

::: prose ch7
To warm the ocean, a great deal of heat has to be poured into it first. So temperature always trails behind the forcing, by anything from a few years to several centuries. {#ch7.law .law}

Put the same stove under a small pot of water and a large one: both end up at the same temperature, but the large pot takes far longer to heat. More than 70% of the Earth’s surface is ocean <span class="tag ob">Observation</span>, and seawater has a large heat capacity. AR6 estimates that 91% of the surplus heat in the climate system has gone into the ocean <span class="tag as">Assessment</span>. {#ch7.p1}

The simplest model treats the upper ocean as a single pot: the forcing minus the heat the Earth sends out extra because it has warmed is the heat poured into the pot each year. The deeper the pot, the slower the warming. It has a **time constant**, equal to the pot’s heat capacity ÷ net feedback, which is the time needed to cover 63% of the gap. {#ch7.p2}
:::

::: prose ch7-2
### A Pot of Seawater {#ch7.model.title}

Two scenarios: “+1% a year” means CO₂ rises 1% each year, and after doubling at year 70 it stops rising; “doubled at once” means it doubles at year 0. Drag the depth of the ocean that takes part in the warming, and the sensitivity (default 3.4 K, carried over from Chapter 5), to see how slowly the temperature chases the forcing. {#ch7.model.how .how}
:::

::: strings
ch7.model.aria: Above, the forcing over time; below, the warming and the equilibrium warming
ch7.leg.f: Forcing
ch7.leg.t: Warming
ch7.leg.eq: Equilibrium warming (if the forcing stopped at this moment)
ch7.ctl.h: Ocean depth
ch7.ctl.ecs: Equilibrium climate sensitivity
ch7.ctl.scen: Scenario
ch7.scen.ramp: +1% a year
ch7.scen.step: Doubled at once
ch7.read.tau: Time constant
ch7.read.t: Warming now
ch7.read.n: Ocean uptake now
ch7.read.t70: Warming at year 70
:::

::: prose ch7-3
With the default depth of 100 m and sensitivity of 3.4 K, the time constant is about 7.8 years <span class="tag mo">Model</span>. At year 70, when CO₂ has just doubled, the warming is 3.03 K, 0.4 K short of equilibrium, and the ocean is still absorbing 0.42 W per square metre. After this point, even if concentrations stop rising, the temperature still has some way to climb. AR6 assesses that from 2006 to 2018 the Earth as a whole took up a net 0.79 W per square metre (0.52–1.06) <span class="tag as">Assessment</span>: right now the Earth is in the state of “temperature has not caught up yet”. {#ch7.p3}

A single-pot model has a dilemma. Set the pot shallow, and the warming at year 70 is already close to equilibrium, far higher than AR6’s assessed “transient climate response” (the warming at year 70 under +1% a year: best estimate 1.8 ℃, likely range 1.4–2.2 ℃) <span class="tag as">Assessment</span>. Set the pot 500 m deep, and at year 70 it is 1.82 K, inside that range, but the time constant becomes 39 years, and it takes more than a century to approach equilibrium <span class="tag mo">Model</span>. That is not a validation: 500 m was picked to hit that number, and a single pot cannot hold the real ocean anyway. The real ocean has both: the upper layer catches up within a few years, heat keeps seeping downward, and the deep ocean takes centuries. AR6 uses a two-layer model, with two timescales of a few years and a few hundred years <span class="tag as">Assessment</span>. For how sinking water takes heat into the deep sea, see <a href="../how-ocean-currents-work/#ch5">What Causes Ocean Currents?, chapter 5</a>. {#ch7.p4}

Only a single pot is modelled here, and forcings other than CO₂ are left out. AR6 assesses total human-caused forcing in 2019 at 2.72 W/m² (1.96–3.48), which includes the cooling from aerosols; global surface temperature in 2011–2020 was 1.09 ℃ warmer than in 1850–1900 (0.95–1.20) <span class="tag as">Assessment</span>. So this curve should not be used to match historical warming. One more point: in the model, CO₂ concentration is held still, which is not the same as stopping emissions. After emissions stop, the ocean and land keep taking up CO₂, and concentrations slowly fall; see <a href="../carbon-cycle/#step4">The Carbon Cycle</a>. For the opposite, how much dust and soot that block sunlight can cool the Earth, see [[what-killed-the-dinosaurs#ch6|What Killed the Dinosaurs?, chapter 6]]. {#ch7.limit .take}
:::

::: strings
ch7.cv.x: Years
ch7.cv.yf: Forcing (W/m²)
ch7.cv.yt: Warming (K)
ch7.unit.m: {v} m
ch7.unit.yr: {v} years
ch7.unit.k: {v} K
ch7.unit.w: {v} W/m²
ch7.say.running: Year {yr}: forcing {f} W/m², warming {t} K. If the forcing stopped here, the warming would finally reach {eq} K; {gap} K is still to come, and the ocean is absorbing {n} W per square metre.
ch7.say.startRamp: Year 0: CO₂ starts rising 1% a year, and the forcing climbs up from zero. Watch how the warming chases behind it.
ch7.say.startStep: Year 0: CO₂ doubles at once, and the forcing immediately reaches {f} W/m²; the temperature has not started moving yet.
ch7.say.caught: Year {yr}: forcing {f} W/m², warming {t} K. It has caught up with the equilibrium for this forcing, and the ocean has almost stopped taking up heat.
ch7.say.rampDone: CO₂ stops rising once it has doubled at year 70, but the temperature keeps climbing: it is {t70} K at year 70 and {t300} K by year 300, approaching the equilibrium of {ecs} K. Time constant {tau} years.
ch7.say.rampFast: This pot is shallow, and the temperature follows the forcing closely: when CO₂ doubles at year 70 it has already reached {t70} K, and after that it barely rises; the equilibrium is {ecs} K. The time constant is only {tau} years.
ch7.say.rampSlow: By year 300 it has reached only {t300} K, still {gap} K short of the equilibrium of {ecs} K: a pot this deep takes centuries to catch up.
ch7.say.stepDone: With CO₂ doubled at once, the temperature takes {tau} years to cover 63% of the gap: it is {t10} K at year 10, {t70} K at year 70, and the equilibrium is {ecs} K.
:::

::: prose ch8
Most claims about warming can be placed at one link of this essay: forcing, feedback, or the ocean’s lag. {#ch8.law .law}

The seven models together answer the opening question. CO₂ makes up only four in ten thousand of the air, but the part of the air that can absorb infrared is only this small fraction to begin with (Chapter 2). It makes the Earth shed heat from higher, colder places (Chapter 3). Its absorption band does not “run out”: each doubling blocks roughly as much extra heat again (Chapter 4). This direct effect is then amplified by water vapour, ice and snow, and clouds (Chapter 5). When you meet a new claim, you can ask these questions in order: {#ch8.p1}

{.plain .qs}
1. **Which link does it concern?** What changes the energy balance is forcing (Chapters 1 and 4); what responds to warming is feedback (Chapter 5); what determines how quickly the warming arrives is the ocean (Chapter 7). “The sun is changing” is about forcing; “water vapour is the main greenhouse gas” is about feedback; “it hasn’t warmed much these past few years” and “this year was so hot that warming must be speeding up” are both about short-term swings, while the models in this essay deal only with long-term averages. Keep the three apart. {#ch8.q1}
2. **Does it count per extra 1 ppm, or per doubling?** Forcing grows with the logarithm of concentration: each doubling adds roughly the same amount, while each extra ppm does less and less. “Already saturated” refers to the centre of the absorption band, while the change happens on its two sides (Chapter 4). In the other direction, extending today’s effect per extra 1 ppm in a straight line to very high concentrations overstates the forcing. {#ch8.q2}
3. **Is it a number the model computes, or an observed or assessed number? Is there a range?** A quantity like sensitivity means little as a single number; look at the range, and also at which side the range stretches toward (Chapter 6). “Doubling will only warm things by 1 degree” counts only the no-feedback share; “feedbacks will make warming run away” would need f to reach 1, while AR6 assesses the net feedback as virtually certain to be negative, which means f is below 1. Each takes a single number, or looks at only one end. {#ch8.q3}

With these three questions in hand, you can now work out for yourself: {#ch8.p2}

- Why an absorption band that is “already saturated in the middle” still warms the Earth when more CO₂ is added. {#ch8.c1}
- Why going from 280 to 560 ppm, and from 560 to 1120 ppm, adds roughly the same amount of forcing. {#ch8.c2}
- Why estimates of warming from doubling CO₂ range from 2 ℃ to 5 ℃, and why the range stretches further toward the high end. {#ch8.c3}
- Why, after CO₂ concentration stops rising, the temperature in the one-pot model keeps climbing for a while. {#ch8.c4}

What these models leave out matters just as much. They do not predict what will happen in a given year or place, they do not deal with gases and aerosols other than CO₂, and they do not discuss what to do. Regional changes, extreme weather and sea level need to be answered with full climate models and observations. For whether warming makes hurricanes stronger, see [[how-hurricanes-form#ch10|How Do Hurricanes Form?, chapter 10]]. {#ch8.p3}

In one line: the Earth’s temperature settles where *energy in and out are equal*; CO₂ makes the Earth shed heat from *higher, colder* places, and each *doubling* blocks one more share; *feedbacks* amplify that share by about 2.8 times; and the *ocean* decides how long it takes. {#ch8.sum .sum tag=div}

Related pages on this site: <a href="../climate-energy/#step0">Climate Energy Ledger</a> (the ledger of latitude, albedo and infrared), <a href="../climate-feedback/#step0">Climate Feedback</a>, <a href="../carbon-cycle/#step0">The Carbon Cycle</a> (where CO₂ comes from and where it goes), and <a href="../../../physics/modern/blackbody-radiation/#step0">Blackbody Radiation</a>. {#ch8.links style="margin-top:2em"}
:::

::: prose footer
A Little CO₂ · <a href="../../../">knowledge.integ.life</a><br>Models in this essay: zero-dimensional energy balance; single-layer and multi-layer atmospheres of grey bodies; an exponential-spectrum model of the 15 µm absorption band (following Romps, Seeley and Edman 2022, Journal of Climate, vol. 35); linear feedback analysis; feedback uncertainty and the sensitivity distribution (following the approach of Roe and Baker 2007, Science, vol. 318); and a one-layer ocean energy balance. These are all simplifications for teaching, not climate forecasts.<br>Data sources: NASA, Earth Fact Sheet (solar irradiance 1361 W/m², mean surface temperature 288 K, atmospheric composition); the standard atmosphere from NASA Glenn Research Center (temperature falling with height); NOAA Global Monitoring Laboratory (global annual mean CO₂ of 425.6 ppm in 2025); NOAA Ocean Service (the ocean covers more than 70% of Earth’s surface); IPCC AR6 Working Group I Summary for Policymakers and Chapter 7 (albedo 0.29; the rise and fall of the solar cycle; CO₂ concentrations and forcing in 1750 and 2019; forcing for a doubling of 3.93 W/m²; the Planck response and individual feedbacks; net feedback; climate sensitivity; transient climate response; Earth’s energy imbalance; the share of heat taken up by the ocean; observed warming). {#footer .wrap tag=div}
:::

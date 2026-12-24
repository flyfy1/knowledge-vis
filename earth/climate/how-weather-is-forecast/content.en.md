---
lang: en
title: How Weather Is Forecast · A Hands-on Essay
desc: Rain three days out can be forecast well, so why will rain thirty days out never be? This essay starts with why wind circles a low: how cyclones grow where warm and cold air meet, how the atmosphere is cut into grid cells and stepped forward, how tens of millions of observations are blended into the model to find out what 'now' is, why initial errors double in about two days so that forecasts cannot reach past two weeks, how a fifty-member ensemble produces '70% chance of rain', and where a typhoon's heat engine gets its energy. Seven hands-on models, ending with how machine-learning forecast models score against traditional ones.
---

::: strings
nav.back: ← Index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.ms: {v} m/s
u.kmh: {v} km/h
u.km: {v} km
u.h: {v} hours
u.d: {v} days
u.deg: {v}°
u.pct: {v}%
u.s: {v} s
u.x: {v}×
u.c: {v} °C
u.k: {v} K
u.kjkg: {v} kJ/kg
u.hpa: {v} hPa per 100 km
u.f: {v} × 10⁻⁴ /s
u.cat: Category {v}
u.cat0: below Category 1
u.na: not yet
u.yes: fell
u.no: did not fall
u.lat: {v}°N
ui.run: Replay
:::

# How Weather Is Forecast {#hero}

::: strings
kicker: Earth · Weather · a hands-on essay
:::

Rain three days out can be forecast well,<br>why can rain thirty days out never be forecast? {.sub}

For decades, medium-range forecasts have gained roughly one more day of accuracy about every ten years (chapter 8). That progress comes mainly not from any forecaster's experience but from a computer program that runs several times a day: it cuts the whole atmosphere into hundreds of millions of small cells and steps forward from "now" using Newton's laws and thermodynamics. **This essay covers three things in that program: how the atmosphere moves by fixed rules, how we learn what "now" looks like, and why even the best program has a limit it cannot push past.** Chapters 1 and 2 are about the weather itself: why wind circles a low, and how the boundary between warm and cold air grows swirls thousands of kilometres wide. Chapter 3 cuts the atmosphere into grid cells and steps it forward. Chapter 4 is data assimilation: blending observations and the last forecast into today's starting point. Chapter 5 is the predictability limit. Chapter 6 covers ensemble forecasts and what "70% chance of rain" really means. Chapter 7 explains where a typhoon's energy comes from. Chapter 8 is the frontier: how machine-learning weather models compare with traditional ones. {.lead}

This essay was written by AI. Each model is a small toy: a parcel of air on a turntable, a single line of grid cells with one wind, or a "toy atmosphere" of only 40 numbers (the model Lorenz proposed in 1996). Its inputs are integers chosen for the model, not real data from any day or any weather service. The numbers are computed by the code on this page. The last paragraph of each chapter says what the model leaves out. For tomorrow's weather, check your local weather service. {.note}

## Why wind circles a low {#ch1}

::: strings
toc: Geostrophic wind and the Coriolis effect
:::

Air flows from high pressure to low, but the Earth turns, and once air moves it is pushed sideways: to the right in the Northern Hemisphere. Over large areas the wind ends up blowing almost along the isobars, with the low on its left: the pressure force pushing toward the low and the deflecting force pulling outward cancel each other. {.law}

Why does air move at all? Where pressure is higher than elsewhere, air is pushed from high to low (for what pressure is, see [[pressure#step0|Pressure]]). By Newton's second law ([[newton-laws#step2|Newton’s Laws of Motion, step 2]]), this push gives the air an acceleration. If the Earth did not turn, the story would end here: the wind would blow straight into the low and fill the pressure difference within hours.

But the Earth rotates once a day ([[day-night-rotation#step2|Day and Night]]). Seen from the turning ground, a body moving in a straight line appears to curve by itself, to the right in the north and to the left in the south. This apparent force is the **Coriolis effect** (the Coriolis force). Its size is f·v, where v is the wind speed and f = 2Ω·sin φ is the Coriolis parameter; Ω is the Earth's angular velocity and φ is the latitude ([[latitude-longitude#step1|Latitude & Longitude]]). At the equator sin φ = 0, so the deflecting force vanishes; it grows toward the poles. [[atmospheric-circulation#step2|Atmospheric Circulation & Monsoons, step 2]] uses it to explain why air flowing toward the equator does not blow straight south but curves into the northeast trade winds. This chapter asks the next question: where does the deflecting force finally set the wind direction, and how strong does the wind become?

::: diagram dg-balance keys=dg.balance
cap: Figure 1. Geostrophic balance (Northern Hemisphere). The pressure difference pushes air toward the low (gold). The Coriolis effect always acts at right angles to the wind, pointing to its right (cyan). When the two are equal and opposite, the wind blows along the isobars with the low on its left. Schematic, not to scale.
aria: Diagram: several horizontal isobars, with low pressure above and high pressure below; a wind blows to the right along the isobars, a gold arrow points toward the low and a cyan arrow toward the high, and the two are the same length
low: Low
high: High
pgf: Pressure-gradient force
cor: Coriolis force
wind: Wind
iso: Isobars
:::

Imagine a parcel of air at latitude 45° N, with low pressure to the north and high pressure to the south. The pressure difference first pushes it north. Once it has speed, the Coriolis effect bends it to the right (east). As it bends further east, the pressure push (north) and the Coriolis push (south) finally cancel, and the air moves east along the isobars. The wind in this balance is called the **geostrophic wind**, with speed V = (1/ρf)·Δp/Δn: the steeper the pressure gradient, the thinner the air and the lower the latitude, the stronger the wind.

::: lab ch1-model
model.title: A parcel of air on a turntable
model.how: The air starts at rest, with the low to the north (top of the picture). Drag the latitude and the pressure difference to see how it turns, loops and finally blows along the isobars. Switch "surface friction" to see the wind cross the isobars at an angle into the low. The picture shows the 48-hour path, with a yellow dot every 6 hours.
ctl.lat: Latitude
ctl.dp: Pressure difference (per 100 km)
btn.none: Aloft (no friction)
btn.sea: Over the sea
btn.land: Over land
cv.aria: Path of a parcel of air over 48 hours: it starts at the origin, turns north and then east, and traces loops along the direction of the isobars; the lower right shows speed over time
cv.low: Low
cv.high: High
cv.km: km
cv.speed: Speed
cv.geo: Geostrophic speed
read.f: Coriolis parameter f
read.vg: Geostrophic speed
read.per: One loop takes (inertial period)
read.cross: Angle across the isobars
read.v: Final speed
say.free: The air overshoots: at one point its speed reaches twice the geostrophic speed. Then it loops slowly eastward along the isobar, one loop every {p}. With no friction the loop never stops; in the real atmosphere other processes wear it away and leave the geostrophic wind.
say.drag: With friction the loop stops quickly. The wind ends up crossing the isobars at {a}, blowing toward the low, at {r} of the geostrophic speed. This small inward crossing carries air toward the centre of the low, where it is forced upward, which is why the area near a low is cloudy and wet.
say.eq: At this latitude the Coriolis effect is weak: the same pressure difference needs a wind of {v} to balance it, and one loop takes {p}. In fact geostrophic balance does not hold near the equator, and the wind blows straight into the low and fills it in. That is why typhoons almost never form within about 5° of the equator (chapter 7).
:::

At the default pressure difference of 1.5 hPa per 100 km, which is about what you see on a weather map with isobars drawn every 4 hPa and spaced two or three hundred kilometres apart, f = {=ch1.f} × 10⁻⁴ /s at 45° N, and the geostrophic wind speed is {=ch1.vg} m/s. Air released from rest does not stay at this speed: it overshoots and loops forward. The loop period is 2π/f = {=ch1.per} hours and the radius is about {=ch1.rad} km. This looping is called **inertial oscillation**, and it is really observed in the ocean. The same effect sends wind-driven water sideways; see [[how-ocean-currents-work#ch1|What Causes Ocean Currents?, chapter 1]].

Near the ground, friction slows the wind, the Coriolis effect weakens with it, and the pressure push wins: the wind crosses the isobars at an angle into the low. The model uses a simple linear friction: over the sea the wind crosses the isobars at about {=ch1.xSea}°, over land at about {=ch1.xLand}°, in line with the observed picture of "20 to 30 degrees over the sea, more over land." This inward wind sets up the next chapter and chapter 7: air that flows in can only rise, and as it rises it cools, forms clouds and rains.

When does the deflecting force matter? Compare how long the wind takes to cross a system with how long the Earth takes to turn once. The ratio is called the **Rossby number**, Ro = U/(fL). For bathwater (0.1 m/s, half a metre wide) Ro is about {=ch1.roTub}, so the Coriolis effect is negligible, and the claim that "drains in the Northern Hemisphere always spin counterclockwise" is a myth. For a sea breeze (5 m/s, 20 km) Ro is about {=ch1.roSea}, and rotation hardly plays a role. For a low-pressure system a thousand kilometres across (10 m/s) Ro is about {=ch1.roCyc}, much less than 1, so geostrophic balance is the main theme. Weather forecasting cares about exactly this kind of large-scale system.

If you move the latitude to 10°, the same pressure difference needs a wind of {=ch1.vg10} m/s to balance it, and in reality such a wind does not blow, because the balance itself no longer holds. Tropical weather runs on a different mechanism, mainly convection, and that is one reason tropical weather is harder to forecast.

The model treats the ground as flat (using a single value of f for one latitude). It does not include the centrifugal force from curved isobars (in real lows the wind is a little weaker than the geostrophic wind, and in highs a little stronger), and friction is a single coefficient proportional to speed. In the real boundary layer, friction changes with height, and the wind direction turns with height in a spiral. {.take}

## Where warm and cold air meet {#ch2}

::: strings
toc: Thermal wind, baroclinic instability and fronts
:::

The greater the temperature difference between north and south, the faster the westerly wind grows with height, and high in the air a jet stream forms. A state in which the wind speed differs between the top and the bottom is itself unstable: it spontaneously grows swirls a few thousand kilometres wide that double in size in a day or two. These swirls are the mid-latitude cyclones, and cold and warm fronts are the boundaries between the warm and cold air that these swirls wrap around. {.law}

Why does a temperature difference become wind? Warm air molecules move faster and push outward ([[kinetic-theory#step0|The Microscopic Picture of Gas Pressure]]). At the same surface pressure, a column of warm air is taller than a column of cold air. So higher up, the pressure on the warm side grows larger than on the cold side, the pressure difference aloft gets bigger, and by the geostrophic balance of chapter 1 the wind gets stronger with height. This relation is called the **thermal wind**: the rate at which wind speed increases with height, Λ = g/(fT)·ΔT/Δy.

A 10 K temperature difference across 1,000 km at 45° N makes the westerly wind increase by {=ch2.dU} m/s from the ground to 10 km. That is the jet stream of the mid-latitudes. In winter the north–south temperature difference is larger (the high latitudes, which receive sunlight at a slant, cool much more; see [[seasons-orbit#step2|Earth’s Orbit & the Seasons, step 2]]), so the jet is stronger and the storms more frequent and more violent.

The jet stream itself stores energy. Warm air sits to the south, "below", and cold air to the north, also "below": the two bodies of air stand side by side, like oil and water in a glass held upright. A small disturbance lets cold air slide under warm air, and warm air slide over cold air (dense air sinks and light air rises; see [[buoyancy-archimedes#step1|Buoyancy and Archimedes’ Principle]]). While they exchange places, potential energy turns into the kinetic energy of the swirls. This is **baroclinic instability**. In 1949, E. T. Eady reduced it to a model that can be solved with pencil and paper: between two flat plates, the wind speed increases uniformly with height.

::: lab ch2-model
model.title: Which size of disturbance grows fastest
model.how: Drag the north–south temperature difference and the latitude. The curve is the Eady growth rate for disturbances of each wavelength: disturbances that are too short cannot grow, those that are too long grow slowly, and one wavelength in between grows fastest. The cyan vertical line marks the fastest one.
ctl.dT: Temperature difference over 1,000 km (north–south)
ctl.lat: Latitude
btn.summer: Summer (5 K)
btn.spring: Spring or autumn (10 K)
btn.winter: Winter (15 K)
cv.aria: Growth rate against disturbance wavelength: a peak at a few thousand kilometres, and disturbances shorter than a certain wavelength have zero growth rate
cv.x: Wavelength of the disturbance (km)
cv.y: e-folds per day
cv.fast: Fastest
read.dU: Extra westerly at 10 km
read.ef: Time to grow by a factor e (about 2.7)
read.dbl: Time to double
read.wl: Wavelength that grows fastest
read.cut: Shorter than this cannot grow
say.main: With a temperature difference of {t}, the jet stream is {u} faster than the ground, the fastest-growing wavelength is about {w}, and it grows by a factor e every {e}. Latitude changes only the size of the swirl, not how fast it grows: the growth rate depends on the temperature difference alone.
:::

With the default 10 K temperature difference, the fastest-growing wavelength is about {=ch2.wl} km, and it grows by a factor e (about 2.7) in about {=ch2.ef} days and doubles in {=ch2.dbl} days. Disturbances shorter than {=ch2.cut} km cannot grow at all. This matches what weather maps show: a mid-latitude cyclone is one to two thousand kilometres across, and it takes two or three days to grow from a small wave into a mature storm. In summer the temperature difference is half as large (5 K), and it takes {=ch2.efS} days to grow by a factor e. In winter, at 15 K, it takes only {=ch2.efW} days.

One result looks odd at first: in the model, latitude changes only the size of the swirl, not how fast it grows. For a fixed temperature difference, a higher latitude has a larger f and a smaller thermal wind, and the two effects cancel exactly in the growth rate.

::: diagram dg-front keys=dg.front
cap: Figure 2. A mature mid-latitude cyclone (Northern Hemisphere, from above), and a cross-section along the dashed line. The cold front (blue triangles) has cold air wedging under warm air behind it: the front is steep and the rain band is narrow and heavy. The warm front (red semicircles) has warm air climbing gently over the cold air ahead: the front is shallow and the cloud and rain spread wide. Schematic, not to scale.
aria: Diagram: the upper half shows a low-pressure centre with a cold front and a warm front extending south and a warm sector between them; the lower half is a cross-section where cold air wedges in from the left and warm air climbs a gentle slope on the right, with clouds drawn above
low: Low
cold: Cold air
warm: Warm air
cf: Cold front
wf: Warm front
sec: Section
shower: Showers, storms
rain: Steady rain
:::

As the swirl turns, it pulls warm air from the south northward and cold air from the north southward, and the boundary between warm and cold air is stretched into two lines. A **cold front** is where cold air pushes the warm air ahead of it: cold air is heavy, wedges under the warm air and forces it sharply upward. The rain band is narrow, often with thunderstorms, and afterwards the temperature drops and the sky clears. A **warm front** is where warm air chases the cold air: light warm air can only climb slowly up the slope of the cold air, and the slope is often only one or two percent. The cloud and rain can spread hundreds of kilometres, long-lasting and gentle. So the weather as a low passes often brings a spell of steady drizzle, then warmer air, then a burst of heavy rain and a turn to colder air.

This chapter has two consequences for forecasting. First, the size of weather systems is thousands of kilometres, so the grid has to be much finer than that to represent them (chapter 3). Second, storms grow out of instability: a small disturbance can grow several times in a day, and a small error in the starting state grows in the same way (chapter 5).

The Eady model treats the atmosphere as a fluid between two flat plates with uniform shear and no water vapour, and the Coriolis effect is the same everywhere. In a real cyclone, the heat released when water vapour condenses makes it grow faster and smaller, and fronts are far more complex than drawn here; occluded fronts are common. {.take}

## Cutting the atmosphere into grid cells and stepping it forward {#ch3}

::: strings
toc: Numerical weather prediction and the CFL condition
:::

Numerical weather prediction cuts the atmosphere into hundreds of millions of grid cells. Each cell records wind, temperature, pressure and moisture. Physical laws give the next moment, and then the one after that. The time step must not be so large that the wind crosses more than one cell in a single step, or the calculation blows up. {.law}

In 1922, the Englishman L. F. Richardson published a book that first wrote weather forecasting as an arithmetic problem. Working with pencil and paper, he computed the pressure at a few grid points six hours ahead. It took him about six weeks, and the result was a pressure change of 145 hPa in six hours, more than a hundred times too large. The error was not in the physics but in the starting point: his initial data contained small imbalances that the equations took as real (chapter 4 returns to this). In 1950, J. Charney, R. Fjørtoft and von Neumann used the ENIAC computer to produce the first successful 24-hour numerical forecast, and the computation itself took about 24 hours.

Today's models still solve the same few equations: the acceleration of air equals the pressure push plus the Coriolis effect plus friction (Newton's second law from chapter 1); air is neither created nor destroyed (conservation of mass); the temperature change of a parcel comes from the heat it absorbs and the work done when it is compressed (the first law of thermodynamics, see [[thermodynamics#step1|Thermodynamics]]); water vapour evaporates, condenses and falls as rain; and pressure, density and temperature are linked by the ideal gas relation. These equations have no general analytic solution. They must be advanced a small step at a time, as in [[ode-phase-portraits#step3|ODE Phase Portraits, step 3]], except that the unknowns have grown from two or three to hundreds of millions.

::: diagram dg-grid keys=dg.grid
cap: Figure 3. The atmosphere cut into grid cells. The Earth's surface is covered with cells about 9 km apart horizontally, and each column is divided vertically into more than a hundred layers. Each grid point records a few numbers: wind, temperature, pressure, moisture and so on. Processes smaller than a cell, such as a single cumulonimbus cloud, can only be estimated by "parameterisation", as an average effect on the whole cell. Schematic, not to scale.
aria: Diagram: one corner of the Earth is cut into a horizontal grid, with one column standing up divided into many layers; beside it are labels for the quantities stored at each grid point and a cumulus cloud smaller than the cell
col: One column
dx: About 9 km apart
lev: Over 100 layers
vars: Wind, pressure, moisture
cloud: Clouds smaller than a cell: parameterised
:::

How fine should the cells be? Take the ECMWF (European Centre for Medium-Range Weather Forecasts) global model as an example: about 9 km apart horizontally and 137 levels vertically. The Earth's surface is about 510 million square kilometres. At 9 km per cell that is {=ch3.cols} columns, and times 137 levels that is {=ch3.pts} grid points, each carrying several variables. Even so, the grid is limited. The shortest wave a grid can represent is two grid spacings long (the same sampling limit as in [[sampling#step3|Sampling and Aliasing]]), and in practice a feature needs five or six grid spacings or more to be computed accurately. So a cumulonimbus cloud a few hundred metres wide is invisible to the model. Its total effect can only be estimated with a "parameterisation" scheme, and this is one of the main sources of model error.

The simplest motion is the wind carrying something along, called **advection**. The model below has only this motion: a closed line of grid cells, with a constant wind, carrying a blob of "moist air" around in a loop. At each step every cell updates its value from its upwind neighbour. This is the upwind scheme.

::: lab ch3-model
model.title: How far one step can go
model.how: Drag the Courant number C (how many cells the wind crosses in one step). The grey line is where this blob of air should be; the gold line is what the grid computes. The upwind scheme blows up once C exceeds 1. Switch to the semi-Lagrangian scheme (trace the wind back to the departure point and interpolate there) and try again.
ctl.C: Courant number C = wind speed × time step ÷ grid spacing
btn.up: Upwind scheme
btn.sl: Semi-Lagrangian scheme
cv.aria: A blob of "moist air" on a closed line of grid cells: the grey line is the exact position, the gold line is the numerical solution
cv.exact: Exact
cv.num: Grid result
cv.lap: Loop {v}
read.C: Courant number C
read.peak: Current peak (starts at 1)
read.steps: Steps per loop
read.state: State
state.ok: Stable
state.grow: Growing, will blow up
state.blown: Blown up
say.diff: Stable, but the blob is smoothed a little on each loop: the peak falls from 1 to {p}. This is numerical diffusion, an error of the scheme itself, not physics.
say.exact: C is exactly 1: each step moves the blob exactly one cell, and the upwind scheme carries it without error. In the real atmosphere the wind differs from place to place, so C = 1 everywhere is impossible.
say.blow: C is above 1: the wind crosses more than one cell per step, but the upwind scheme looks only at the adjacent cell, so the information cannot keep up. The shortest waves are amplified at every step, and after a few loops the peak is already {p} and it keeps growing without limit.
say.sl: The semi-Lagrangian scheme traces the wind back to find where the air in this cell came from in the previous step, then interpolates there. At C = {c} it stays stable, with a peak of {p}. The price is that interpolation also smooths a little.
:::

At C = 0.5 the scheme is stable, but after one loop the peak is only {=ch3.keep}%: the blob has spread out, and this is the error of the scheme itself, called numerical diffusion. Once C passes 1, the upwind scheme starts to amplify the shortest waves: at C = 1.1, after five loops the peak has grown to {=ch3.blow} times. This limit is the **CFL condition** (Courant, Friedrichs and Lewy, 1928): in one step, information cannot travel farther than the scheme can "see".

With real numbers: for 9 km cells and a jet stream at 100 m/s, the time step cannot exceed {=ch3.dt100} seconds. Sound and gravity waves in the atmosphere are faster: at 300 m/s the limit is only {=ch3.dt300} seconds, and 10 days would take {=ch3.n10} steps. Operational models get around this limit with "semi-implicit, semi-Lagrangian" schemes: fast waves are handled implicitly, and advection traces the wind back, so the time step can be several times larger than the CFL limit. In the model above, switch to the semi-Lagrangian scheme: at C = 2.5 it stays stable, and after one loop the peak is still {=ch3.sl}.

This model has one variable, one uniform wind and a line of sixty cells. It has no pressure, no Coriolis effect and no phase change of water. The errors of real models come from three places: the scheme itself (like the numerical diffusion above), the parameterisation of small-scale processes that cannot be seen, and an inaccurate starting point. The third is the subject of the next chapter. For why turbulence smaller than a grid cell is so hard to compute, see [[how-fluids-flow#ch10|Bernoulli's Principle, and Laminar vs Turbulent Flow, chapter 10]]. {.take}

## What the weather is right now: blending observations into the model {#ch4}

::: strings
toc: Data assimilation
:::

A forecast has to start from "now", but nobody knows the true value at every grid point right now. Data assimilation blends the last forecast and the new observations, weighted by their respective errors, into today's starting point, called the analysis. This is a Kalman filter, except that the state has hundreds of millions of components, and nobody can write down its error matrix. {.law}

The idea for one grid point is already covered in [[kalman#step2|Kalman Filter]]: the prediction x̂⁻ carries error variance P⁻, the new measurement z carries error variance R, the gain is K = P⁻/(P⁻ + R), and the update is x̂ = x̂⁻ + K·(z − x̂⁻). Whoever is more accurate gets more trust. In meteorology the prediction is called the "background" and the updated result the "analysis", but the principle is the same. It is also a Bayesian update: the forecast is the prior and the observation is the evidence ([[bayes-updating#step1|Bayes]]). Carrying this over to the whole atmosphere brings three further problems.

First, observations are few and indirect. Weather balloons are mostly launched twice a day, and stations are concentrated on land. Aircraft only report along their routes. Satellites do not measure temperature directly. They measure radiance in certain bands, which must pass through an "observation operator" before it can be compared with the model's temperature and moisture. Weather radar infers the speed of raindrops toward the radar from the Doppler shift of the echo ([[doppler-effect#step2|The Doppler Effect]]). The ECMWF says its analysis uses about 60 million quality-controlled observations (from its February 2025 description of the AIFS going into operations, which does not say whether this is per day or per assimilation cycle). Even so, that is sparse compared with hundreds of millions of grid points, each with several variables.

Second, one observation must affect its neighbours. A single pressure observation should change not only the pressure at its own point but also the pressure around it, and even the wind: by the geostrophic balance of chapter 1, a change in the pressure field should change the wind too. Writing down these "errors that go together" gives the **background error covariance matrix** B. In [[kalman#step5|Kalman Filter]], the two-dimensional state (position and velocity) has a 2 × 2 matrix. Here the grid points alone number about {=ch4.dim}, with several variables each. Even with one number per cell, B would have {=ch4.n2} elements. It cannot be stored or computed.

Third, the matrix can only be approximated. The main methods fall into two families. **Variational methods** (3D-Var and 4D-Var) write B as a modelled, mostly fixed form and find the field that best fits both the background and the observations at once. 4D-Var goes further: it runs the model over a time window and fits all the observations within that window. The **ensemble Kalman filter** (EnKF) runs dozens of forecasts at once, and uses the differences among them to estimate where the forecast is most uncertain now and how errors are linked, so B changes with the weather every day. Today the large centres mostly use a mixture of the two.

::: diagram dg-cycle keys=dg.cycle
cap: Figure 4. The assimilation cycle. Every 6 hours (some systems are more frequent), the short-range forecast serves as the background and is combined with the observations from that period to form the analysis. Starting from the analysis, the next 6 hours are computed, and the cycle repeats. The analysis is also the starting point for the long-range forecast.
aria: Cycle diagram: three boxes, forecast, observations and analysis, form a loop with arrows labelled every 6 hours; the analysis points to an arrow leading to a medium-range forecast
fc: Forecast (background)
ob: New observations
an: Analysis
step: Every 6 hours
mix: Weighted by error
long: Go on to a 10-day forecast
:::

Below is a toy atmosphere: 40 numbers arranged on a circle of latitude, representing some weather quantity, driven by the Lorenz-96 equations (Lorenz, 1996). It is chaotic, with waves that travel around the circle and storm-like fluctuations. Lorenz mapped one time unit of the model to 5 days, so one step is 6 hours. The "truth" is one run of the model. Every 6 hours, observations with an error of 1 are taken at some of the grid points.

::: lab ch4-model
model.title: Blending observations into the toy atmosphere
model.how: Choose how dense the observations are and which assimilation method to use. The upper plot shows day 100: the white line is the truth, cyan dots are observations, the grey line is the forecast before assimilation (the background), and the gold line is the analysis after assimilation. The lower plot shows the analysis error over time, with all three methods drawn for comparison.
btn.all: An observation at every point
btn.half: One every other point
btn.quarter: One every fourth point
btn.none: No assimilation
btn.var: Fixed covariance (3D-Var)
btn.enkf: Ensemble Kalman filter (20 members)
cv.aria: The upper plot shows the truth, observations, background and analysis at 40 points on a circle of latitude; the lower plot shows the analysis error over time for three methods
cv.truth: Truth
cv.obs: Observations
cv.bg: Background
cv.an: Analysis
cv.err: Analysis error
cv.day: Days
cv.k: Grid point
read.n: Number of observations (every 6 hours)
read.o: Observation error
read.none: Error with no assimilation
read.var: 3D-Var error
read.enkf: Ensemble Kalman filter error
say.none: No assimilation: starting from a first guess about two units wrong, the forecast within a few days has nothing to do with the truth, and the error settles at about {e}, as if a state had been drawn at random from the climate.
say.var: Fixed-covariance 3D-Var brings the error down to {e}. The observation error is 1; {q}
say.enkf: The ensemble Kalman filter brings the error down to {e}, more accurate than any single observation. The analysis uses not only this moment's observations but, through the model, the information from all past observations, and its covariance changes with the weather, so it knows where the current forecast is least trustworthy.
say.varGood: With dense observations, a fixed covariance also does reasonably well.
say.varBad: When observations are sparse, a fixed covariance has no way to pass information to points without observations.
:::

With one observation every other point (20 per 6 hours), the error with no assimilation settles at {=ch4.none}, about the same as drawing a state at random. Fixed-covariance 3D-Var gives {=ch4.var}, about the observation error of 1. The ensemble Kalman filter with 20 members gives {=ch4.enkf}, about three times more accurate than a single observation. With an observation at every point, the two are {=ch4.varAll} and {=ch4.enkfAll}. With one observation every fourth point (10 per 6 hours), 3D-Var no longer helps much ({=ch4.varQ}), while the ensemble Kalman filter still reaches {=ch4.enkfQ}. The sparser the observations, the more it pays to know how errors are linked at this moment. This is the real atmosphere's situation: observations over the oceans and in the Southern Hemisphere are much sparser than over land.

This also explains Richardson's failure. He started by filling grid points directly with observations, with no balancing against the model, so the pressure and wind fields did not match, and the equations treated the imbalance as violent change. Today's analysis is worked out jointly by the model and the observations, so it automatically satisfies the model's balance.

In the toy, the model is perfect and only the initial error matters; the observation errors are uncorrelated, and the observation operator simply reads the grid point. Real assimilation must handle the errors of the model itself, correlated errors in satellite observations, nonlinear observation operators, and observations that cannot be used directly (such as infrared radiance blocked by cloud). An ensemble Kalman filter with 20 members, far fewer than the state dimension, stays stable only with "localisation" (letting an observation affect only nearby points) and "inflation" (spreading the members out a little). Both parameters were tuned here. For how weather radar estimates rain from echoes, see [[how-radar-works#ch6|How Does Radar Work?, chapter 6]]. {.take}

## Small errors, large differences: the predictability limit {#ch5}

::: strings
toc: Predictability limit
:::

The atmosphere is chaotic: an initial error roughly doubles about every two days until it is as large as the weather's own variations. Shrinking the error tenfold buys only a few more days. In the real atmosphere, small-scale errors grow faster and cascade up to larger scales, so even with perfect observations a deterministic forecast cannot get much past two weeks. {.law}

The mathematics of "a small difference at the start can lead to a very different outcome" is already covered in [[chaos-threebody#step3|Chaos and the Three-Body Problem, step 3]] and [[chaos-threebody#step4|step 4]]: two nearly identical starting points separate as e^(λt) until saturation. So the predictable time is about ln(tolerable error / initial error) ÷ λ, proportional only to the logarithm of the initial precision. This chapter does not re-derive that rule. It translates it into weather units and shows what it looks like around a circle of latitude.

::: lab ch5-model
model.title: How one error spreads around a whole circle of latitude
model.how: Two toy atmospheres start from nearly the same state. Drag the size of the initial error, and switch between "error at one point" and "error everywhere". The upper plot has 40 grid points across and days down; brighter colour means larger error. The lower plot shows the error growth averaged over 40 trials. The dashed line is the "usable" threshold (half the saturation error).
ctl.eps: Initial error (log scale)
btn.one: Error at one point only
btn.all: Error everywhere
cv.aria: The upper plot is a colour map of error spreading across 40 grid points over days; the lower plot is a log curve of mean error against days, rising in a straight line and then saturating
cv.k: Grid point
cv.day: Days
cv.err: Mean error
cv.sat: Saturated
cv.half: Usable limit
read.dbl: Error doubles every
read.hz: Forecast is usable to day
read.gain: Shrinking the error tenfold buys
read.reach: Time for one point's error to reach half the circle
say.main: With an initial error of {e}, the error doubles every {d}, and the forecast loses its usefulness on day {h}. Shrinking the initial error tenfold buys another {g}.
say.never: With an initial error of {e}, the mean error does not reach the threshold within 40 days. The error doubles every {d}.
:::

In the toy atmosphere the error roughly doubles every {=ch5.dbl} days, consistent with the doubling time of about two days for the real atmosphere that Lorenz estimated, which is why he mapped one time unit to 5 days. With an initial error of 0.5 (the same order as the ensemble Kalman filter's analysis error in the last chapter), the forecast loses its usefulness around day {=ch5.h05}. With an error of 0.1 it is day {=ch5.h01}, and with 0.01 it is day {=ch5.h001}. Each tenfold reduction in the initial error buys about {=ch5.gain} more days.

The default is "error at one point only": a bad observation at one place does not stay in one place. The error travels outward along the wave, one grid point at a time. By day {=ch5.half}, half the grid points have an error larger than the initial one. The same happens in the real atmosphere: an analysis error over the Pacific can appear in a North American forecast a few days later, and in a European one a few days after that. This is why even a forecast for one city three days ahead requires computing the whole Earth.

But the real atmosphere has one more thing the toy lacks: many scales. In 1969 Lorenz pointed out that the error doubling time for small-scale motions (a convective cell, a single gust) is not two days but a few hours or less. These small scales saturate quickly and pass their error to the next larger scale, cascading upward. So even if the large scales are measured very accurately, once the small scales are not (and they never can be), the large scales are contaminated after a few days. In the toy, you can keep shrinking the error tenfold and gain another {=ch5.gain} days each time. In the real atmosphere the days gained get fewer and fewer, until a wall is reached.

::: diagram dg-cascade keys=dg.cascade
cap: Figure 5. Error cascading from small scales to large (Lorenz's 1969 picture). The horizontal axis is spatial scale; the vertical axis is the error as a fraction of all variations at that scale. The initial error sits at the smallest scales. A few hours later the small scales are saturated, after a day the medium scales are saturated, and after about two weeks even the thousand-kilometre scales are saturated. Schematic, not to scale.
aria: Diagram: the horizontal axis runs from small to large scales, several curves show the error at successive times, and it reaches the saturation line level by level from left to right
x: Scale: small → large
y: Error / variability
sat: Saturated
t0: Start
t1: A few hours
t2: One day
t3: A few days
t4: About two weeks
:::

Where is this wall? In 2019, Zhang and colleagues ran this type of experiment with the best models of the time and concluded that deterministic forecasts were then useful for about 10 days. Even if the initial error were reduced by an order of magnitude, they gained at most about 5 more days (J. Atmos. Sci., volume 76, 2019). In the toy, a tenfold reduction buys {=ch5.gain} more days. The real atmosphere gives less than 5, and the difference is exactly the small scales that grow faster.

This wall blocks the question "will it rain on a particular day?" It does not block "will next summer be hotter than average?" That depends on slowly changing external conditions such as greenhouse gases and the ocean, not on the details of one parcel of air today. The first kind is called predictability of the first kind (it depends on the initial state), and the second kind is predictability of the second kind (it depends on external forcing). So there is no contradiction between weather that cannot be predicted beyond two weeks and climate projections for decades ahead. How big the climate feedbacks are, why sensitivity falls in a range, and why the ocean delays warming for decades are covered in [[why-the-planet-warms#ch5|A Little CO₂, chapter 5]], [[why-the-planet-warms#ch6|chapter 6]] and [[why-the-planet-warms#ch7|chapter 7]]. Ocean variations such as El Niño ([[how-ocean-currents-work#ch8|What Causes Ocean Currents?, chapter 8]]) also give seasonal forecasts a little skill beyond two weeks, out to a few months.

The toy atmosphere has one scale and 40 numbers. Its model is perfect, and its error comes only from the starting point. A real forecast also has model error, which matters as much as the initial error at long lead times. Here the "usable" threshold is half the saturation error. Forecast centres often use other criteria (for example, when the anomaly correlation falls to 0.6). The exact number of days then differs, but the doubling time and the logarithmic rule do not change. {.take}

## Running fifty times: ensemble forecasts and “70% chance of rain” {#ch6}

::: strings
toc: Ensemble and probabilistic forecasts
:::

Since the starting point is only known roughly, start from a set of equally plausible starting points and run each one. The share of members that give rain is the probability of rain. A good probability forecast must be **reliable**: on all the days when it says 70%, about seven in ten should really see rain. {.law}

The last chapter showed that after a few days a single forecast's error is too large to treat as the only answer. Since 1992, the ECMWF and the US National Centers for Environmental Prediction have operated **ensemble forecasts**: at the same time they run dozens of forecasts, each from a slightly different starting point (the perturbations are drawn roughly in the size and structure of the analysis error), and the model also receives a small random perturbation to represent its own uncertainty. The ECMWF ensemble today has 51 members (one unperturbed control forecast plus 50 perturbed members), and since June 2023 it has run at 9 km, the same as its high-resolution forecast. This is a Monte Carlo estimate ([[monte-carlo#step3|Monte Carlo, step 3]]): 50 samples estimate a distribution.

::: lab ch6-model
model.title: Fifty members and a reliability diagram
model.how: The plume plot shows 50 members' 10-day forecast at one grid point (thin lines) and the truth (white line). Values above the gold dashed line count as "rain". Drag the lead time. Switch the members' initial spread: too small is "overconfident", just right is "right", and too large is "overcautious". The reliability diagram summarises 200 forecasts, each with 40 grid points: the horizontal axis is the forecast probability and the vertical axis is how often the event actually happened.
ctl.lead: Lead time
btn.lo: Spread too small (×0.5)
btn.ok: Spread just right (×1)
btn.hi: Spread too large (×2)
cv.aria: Two plots: one is a plume of 50 member trajectories with a truth line, the other a reliability diagram in which points closer to the diagonal are more reliable
cv.day: Days
cv.thr: Rain threshold
cv.pf: Forecast probability
cv.of: Observed frequency
cv.diag: Perfect reliability
cv.clim: Climate probability
read.p: This forecast's probability
read.o: Did it rain?
read.f70: Of the cases forecast at 65%–75%, the share that happened
read.bss: Skill over always forecasting the climate probability
say.ok: On day {d}, of the {n} cases forecast at 65%–75%, {f} actually saw rain. The points lie near the diagonal, so such a probability can be taken at face value.
say.lo: The members are packed too tightly, so the probabilities are always too extreme: of the {n} cases forecast at 65%–75%, only {f} saw rain. This is an overconfident forecast.
say.hi: The members are spread too widely: of the {n} cases forecast at 65%–75%, {f} saw rain. The forecast is under-confident. This is rare in practice, but equally unreliable.
say.few: On day {d}, only {n} cases were forecast at 65%–75%. That is too few to judge whether the forecast is reliable.
:::

In the toy, "rain" is defined as a grid value above 6, which happens about {=ch6.base}% of the time in the climate. When the initial spread of the members equals the analysis error, of the {=ch6.n70} cases forecast at 65%–75% on day 4, {=ch6.f70}% saw rain. The points in the reliability diagram lie almost on the diagonal. When the members are packed too tightly (half the spread), the same 70% forecasts verify only {=ch6.f70lo}% of the time. When they are spread too widely (twice the spread), they verify {=ch6.f70hi}% of the time.

So "a 70% chance of rain tomorrow" is a frequency ([[probability-frequency#step1|Probability & Frequency]]): across all the days that were given 70%, about seven in ten saw rain. It does not mean "70% of the area will get rain", nor "rain for 70% of the time". Different weather services define the rain threshold and coverage slightly differently, but the frequency meaning is shared. For one particular day, it cannot say whether it will rain. For a month or a year, it can be checked.

How do you score a probability forecast? The most common score is the **Brier score**: square the difference between the forecast probability and the outcome (0 or 1) for each case, then average. The lower the better. The score alone can mislead: in a place where it rarely rains, always forecasting "no rain" gets a very good score. This is the trap of ignoring the base rate ([[numbers-lie#c6|Every Number Was True, and the Conclusion Was Still Wrong, chapter 6]]). So it has to be compared with always forecasting the climate probability, giving a **skill score**: 0 means no better than climate, 1 means perfect. In the toy, the skill score on day 4 is {=ch6.bss4}, falling to {=ch6.bss8} on day 8, and it is nearly gone after ten days.

Whether to issue a heavy-rain warning is a different question. Turning a probability into "issue" or "do not issue" means choosing a threshold between the hit rate and the false-alarm rate ([[signal-detection#step3|Signal Detection Theory, step 3]]). For rarer weather, even a fairly accurate forecast will produce many false alarms among its warnings, for the same reason that testing for a rare disease in [[bayes-diagnostics#step3|Bayes Diagnostics, step 3]] gives many false positives. Compare this with the record of economists predicting recessions ([[why-recessions-happen#ch8|Why the Economy Suddenly Produces Less, chapter 8]]): a special feature of weather forecasting is that it is scored every day, and decades of scores are public. The reliability diagram is exactly such a report card.

::: diagram dg-seventy keys=dg.seventy
cap: Figure 6. What "70% chance of rain" means: put all the days given 70% together, and in a reliable forecast about seven in ten saw rain. Looking at a single day, neither rain nor dry means the forecast was wrong.
aria: Schematic: ten squares stand for ten days given 70%; seven have raindrops and three are dry
title: Ten days forecast at 70%
rain: Rained
dry: Dry
sum: 7 of 10 ≈ 70%: reliable
:::

In the toy, the analysis error is known and the members and the truth come from the same perfect model, so the "just right" spread gives reliable probabilities. Real ensemble forecasts are usually still overconfident: the spread is smaller than the actual error, the spread–skill mismatch that is most pronounced near the ground. Operational centres correct this by statistical calibration against past forecasts and observations. Fifty members are also only a sample. For very rare extreme events, the difference of a few members can make the probability jump. For how to read the cone on a hurricane map, see [[how-hurricanes-form#ch8|How Do Hurricanes Form?, chapter 8]]. {.take}

## Where a typhoon gets its energy {#ch7}

::: strings
toc: Typhoon heat engine and potential intensity
:::

A typhoon is a heat engine: it takes in heat from warm sea water through evaporation and releases it at the top of the storm, more than ten kilometres high, where the temperature is below minus seventy degrees. Like a Carnot engine, the temperature difference between the two ends, together with the heat the sea surface can supply, sets how strong it can possibly become. {.law}

A typhoon (called a hurricane in the Atlantic) gets its energy not from the wind but from evaporation of sea water. Each gram of water vapour taken from the sea surface into the air carries about 2,500 joules of latent heat (for how sea water evaporates and how vapour condenses into cloud, see the first two steps of [[water-cycle#step0|The Water Cycle]]). This moist air is drawn into the storm's centre, rises in the eyewall, and condenses into rain, releasing its latent heat. The air warms, becomes lighter and keeps rising ([[buoyancy-archimedes#step1|Buoyancy and Archimedes’ Principle]]). At the top of the troposphere it flows outward, radiates its heat away high up, and slowly sinks again.

In 1986, K. Emanuel pointed out that this cycle is a Carnot heat engine ([[carnot-cycle#step4|The Carnot Cycle, step 4]]). The segment where air flows inward along the sea surface stays at roughly constant temperature and absorbs heat from the ocean. Rising in the eyewall is close to adiabatic. The segment where air flows outward at high altitude releases heat at a very cold temperature. Then it sinks back to the surface. The efficiency of the engine is (Ts − To)/Ts, where Ts is the sea-surface temperature and To is the outflow temperature, about 200 K (−73 °C). Part of the heat taken in is used to overcome friction at the sea surface and maintain the wind speed. The stronger the wind, the more energy friction uses up, so the engine can sustain only a maximum wind speed, called the **potential intensity**. Energy conservation (the first law of thermodynamics, see [[thermodynamics#step1|Thermodynamics]]) takes this form here: the enthalpy supplied by the sea surface, multiplied by the efficiency, equals the power dissipated by friction.

::: diagram dg-engine keys=dg.engine
cap: Figure 7. Cross-section of a typhoon's heat engine (half of it). (1) Air flows inward along the sea surface and takes in heat and water vapour from the warm sea. (2) In the eyewall it rises, and the water vapour condenses, releasing latent heat. (3) At more than ten kilometres up it flows outward and releases heat in the cold at about −70 °C. (4) Far away, it slowly sinks. Schematic, not to scale.
aria: Diagram: a half cross-section of a typhoon, with the eye on the left; on the right, arrows show air flowing inward along the sea surface, rising in the eyewall, flowing outward aloft and sinking far away, with the sea-surface and outflow temperatures marked
eye: Eye
s1: (1) Takes in heat
s2: (2) Rises
s3: (3) Releases heat
s4: (4) Sinks
sea: Sea surface about 28 °C
top: Outflow about −73 °C
:::

::: lab ch7-model
model.title: The strongest wind a heat engine can sustain
model.how: Drag the sea-surface temperature, the outflow temperature and the relative humidity of the air near the sea surface to see how the potential intensity changes. The horizontal axis of the plot is sea-surface temperature; the curve is the corresponding maximum wind speed, and the background bands are the Saffir–Simpson hurricane categories.
ctl.sst: Sea-surface temperature
ctl.To: Outflow temperature
ctl.rh: Relative humidity of the air near the sea surface
cv.aria: Potential intensity rising with sea-surface temperature, against background bands for categories 1 to 5, with the current setting marked as a point
cv.x: Sea-surface temperature (°C)
cv.y: Maximum wind speed (m/s)
cv.cat: Category {v}
read.eff: Carnot efficiency (Ts − To)/Ts
read.dk: Heat the sea surface can supply per kilogram of air
read.V: Potential intensity (maximum wind speed)
read.kmh: In km/h
read.cat: Hurricane category
say.main: With sea surface at {s} and outflow at {o}: efficiency {e}, potential intensity {v}, equivalent to {c}. Every 1 °C of warming of the sea raises the ceiling by about {d}.
say.dry: The air is already very moist, so the sea surface can supply little heat, and the ceiling is only {v}. The engine's fuel is not only temperature, but also how much more water vapour the air can take up.
:::

With a sea surface at 28 °C and an outflow at −73 °C, the Carnot efficiency is {=ch7.eff}%. The sea surface supplies about {=ch7.dk} kJ of heat per kilogram of air, and the potential intensity is about {=ch7.V} m/s ({=ch7.kmh} km/h), already the strongest, Category 5. Every 1 °C of sea warming raises the ceiling by about {=ch7.dV} m/s. This uses the form Emanuel later obtained by adding the heating from friction, which the engine then reuses (Bister and Emanuel, 1998), in which the denominator of the efficiency is To rather than Ts. Under the original 1986 form, the same conditions give {=ch7.V86} m/s.

A few rules of thumb are explained here. The sea surface must be warmer than about 26 °C, with a deep enough warm layer, before typhoons form easily. In the model the 26 °C ceiling is still {=ch7.V26} m/s, so the engine's efficiency does not vanish suddenly at 26 °C. The threshold comes more from whether convection can reach the top of the troposphere, and whether the warm layer is thick enough not to be cooled by the wind churning up colder water. Within about 5° of the equator there are almost no typhoons: the Coriolis effect is too weak to make them spin (chapter 1). Where the wind changes too much with height, typhoons cannot grow large: the shear of chapter 2 tilts their "chimney". And most typhoons never reach their potential intensity during their lifetime. It is only a ceiling.

For forecasting, a typhoon's track is mainly steered by the surrounding large-scale flow, which has been forecast better and better over recent decades. Its intensity is much harder, especially "rapid intensification", in which the wind speed surges within a day or two. That depends on convection on scales of a few kilometres in the eyewall and on the heat in the upper ocean, exactly the places the grid sees least clearly (chapter 3).

The model takes the outflow temperature, the relative humidity and the ratio Ck/Cd (set to 0.9) as given. It sets the air temperature equal to the sea-surface temperature, and it does not account for the cooling of the ocean by the stirring of the wind. Real potential intensity is calculated from full temperature and humidity profiles. The model gives the ceiling for a steady-state storm, not how strong any particular typhoon will be. For the conditions a hurricane needs, see [[how-hurricanes-form#ch2|How Do Hurricanes Form?, chapter 2]]; for how its limit is worked out, see [[how-hurricanes-form#ch6|How Do Hurricanes Form?, chapter 6]]. {.take}

## Where the frontier is (December 2026): machine-learning weather models and traditional ones {#ch8}

::: strings
toc: Where the frontier is
:::

Over the past three years, weather forecasting has undergone the biggest change in decades: neural networks trained on decades of "reanalysis" data have matched or beaten the best physical models on many common measures, and they run a forecast in minutes. They still rely on the analyses produced by physical models, and whether they can forecast extreme weather well, and whether they can start directly from observations, are the open questions now. {.law}

Most of these models work as follows. Decades of global analyses produced by the data-assimilation systems of chapter 4 (mainly the ECMWF's ERA5 reanalysis, which redoes decades of observations with today's assimilation system) serve as the textbook. A neural network learns "given the atmosphere now, give me the atmosphere six hours later", and it is rolled forward step by step to 10 and then 15 days. The network architectures differ: GraphCast uses a graph neural network, and Pangu-Weather uses a three-dimensional Transformer (the attention mechanism; see [[attention-mechanism#step2|Attention mechanism, step 2]]). Training takes a great deal of GPU or TPU computing, but a forecast takes only minutes on one accelerator card (GraphCast's paper reports a 10-day forecast in under a minute), whereas a physical model occupies thousands of processors on a supercomputer for each run. The reasoning behind this trade of computing is covered in the scaling laws of [[how-a-gpu-computes#ch1|How a GPU Computes, chapter 1]] and [[what-a-frontier-model-takes#ch5|What It Takes to Build and Run a Frontier Large Language Model, chapter 5]].

::: diagram dg-skill keys=dg.skill
cap: Figure 8. Results reported in two papers: among a set of verification targets chosen by each paper (combinations of variable, height and lead time), the share where the machine-learning model beats the corresponding ECMWF operational system. GraphCast was compared with the high-resolution deterministic forecast (Science, November 2023), and GenCast with the ensemble forecast (Nature, December 2024). The two papers used different targets and years, so they cannot be compared directly.
aria: Bar chart: GraphCast beats HRES on 90% of 1,380 targets; GenCast beats ENS on 97.2% of 1,320 targets
g1: GraphCast vs HRES
g2: GenCast vs ENS
n1: 1,380 targets
n2: 1,320 targets
x: Share of targets the model beats
:::

Each item below gives its date and source. They fall into three groups: established facts, work that has been published or put into operations, and claims made by one party.

### Established {#h.est .sub3}

- The predictability of the atmosphere has a limit: initial errors grow, and small-scale errors cascade to large scales (E. N. Lorenz, J. Atmos. Sci. 1963 and Tellus 1969). Zhang and colleagues' 2019 experiments estimate that deterministic forecasts were then useful for about 10 days, and that reducing the initial error by an order of magnitude gains at most about 5 more days (J. Atmos. Sci., volume 76, April 2019). {#e1}
- Progress in physical models has been slow but steady. Bauer, Thorpe and Brunet called it a "quiet revolution" in a Nature review in September 2015, with skill at 3 to 10 days advancing about one day per decade: today's 6-day forecast is as accurate as the 5-day forecast ten years earlier (measured by the anomaly correlation of 500 hPa height). {#e2}
- The ECMWF ensemble has 51 members, and since version 48r1 on 27 June 2023 its horizontal resolution has been about 9 km, the same as the deterministic forecast (the centre's website, read 2 December 2026). {#e3}

### Published or in operational use {#h.demo .sub3}

- GraphCast (Lam et al., Science, published online 14 November 2023): a 10-day global forecast at 0.25° resolution in under a minute, beating the ECMWF's high-resolution forecast HRES on 90% of 1,380 verification targets. Pangu-Weather (Bi et al., Nature, 5 July 2023) was trained on 39 years of reanalysis. It reports better results than the centre's operational system on the variables tested, and better typhoon tracks. {#d1}
- GenCast (Price et al., Nature, 4 December 2024): a generative ensemble model that produces a 15-day ensemble forecast in about 8 minutes and beats the ECMWF ensemble ENS on 97.2% of 1,320 targets. NeuralGCM (Kochkov et al., Nature, 22 July 2024) combines a physical dynamical core with learned physical processes. Its 1-to-15-day ensemble forecasts are comparable to ENS, and the authors also state that it does poorly on climate extrapolation far from its training period. {#d2}
- The ECMWF's own machine-learning model AIFS: the deterministic version went into operations on 25 February 2025, and the ensemble version (51 members, about 31 km) on 1 July 2025. Both were upgraded on 12 May 2026 together with the physical model's 50r1 version (the centre's website, read 2 December 2026). In a January 2026 announcement, the US National Oceanic and Atmospheric Administration said it had deployed AIGFS, AIGEFS and HGEFS, which combines the physical and AI ensembles (NOAA EPIC website, 5 January 2026). {#d3}
- Aardvark Weather (Allen et al., Nature, published online 20 March 2025): an analysis without a physical model, going straight from observations to global grid forecasts and site forecasts, with the site forecasts still useful at 10 days. It aims to hand the assimilation of chapter 4 to a neural network too, making an end-to-end system from observations to forecast. {#d4}

### Claims made by one party {#h.claim .sub3}

- Google DeepMind released WeatherNext 2 on 17 November 2025, saying it beats its previous generation on 99.9% of variables and lead times from 0 to 15 days. A blog post of 19 May 2026 says the US National Hurricane Center used its cyclone model in the 2025 hurricane season and forecast the rapid intensification of Hurricane Melissa and its landfall in Jamaica, and cites the centre's annual verification report as finding it the best-performing single model for track and intensity. These are the company's own claims. I could not read the full text of the National Hurricane Center's official 2025 verification report when writing. {#c1}
- The author of Aardvark writes that "a single machine-learning model can replace the whole numerical forecasting pipeline". At present, every machine-learning model that leads operationally still starts from analyses produced by physical models plus assimilation, and is trained on reanalyses of the same kind. How much of their skill comes from this "textbook" is an open question. {#c2}
- Several doubts are often raised: models trained with mean-squared error smooth their forecasts, so extremes come out too weak (generative ensemble models such as GenCast partly address this). Whether they can forecast extreme events absent from their training data, or a warmer climate, has not been tested enough. The ECMWF runs its physical model alongside its own AIFS. Its data page says it has stopped producing charts for four external models: Aurora, FourCastNet, GraphCast and Pangu-Weather (the centre's website, read 2 December 2026). {#c3}

::: footer
**Sources.** E. N. Lorenz, Deterministic Nonperiodic Flow, J. Atmos. Sci. 20, 130–141 (1963); The predictability of a flow which possesses many scales of motion, Tellus 21, 289–307 (1969); Predictability: a problem partly solved, ECMWF Seminar on Predictability (1996): the toy-atmosphere equations and the mapping of one time unit to about 5 days. E. T. Eady, Long waves and cyclone waves, Tellus 1, 33–52 (1949). L. F. Richardson, Weather Prediction by Numerical Process (Cambridge, 1922). R. Courant, K. Friedrichs, H. Lewy, Mathematische Annalen 100 (1928). E. Kalnay, Atmospheric Modeling, Data Assimilation and Predictability (Cambridge, 2003): a general discussion of assimilation, ensembles and predictability. J. S. Whitaker and T. M. Hamill, Ensemble data assimilation without perturbed observations, Monthly Weather Review 130 (2002): the serial square-root ensemble filter. G. Gaspari and S. E. Cohn, Q. J. R. Meteorol. Soc. 125 (1999): the localisation function. K. Emanuel, An air-sea interaction theory for tropical cyclones. Part I, J. Atmos. Sci. 43, 585–605 (1986); M. Bister and K. Emanuel, Dissipative heating and hurricane intensity, Meteorology and Atmospheric Physics 65 (1998) : eq. (21), with To in the efficiency denominator. D. Bolton, Monthly Weather Review 108 (1980): the saturation vapour pressure formula. P. Bauer, A. Thorpe, G. Brunet, The quiet revolution of numerical weather prediction, Nature 525, 47–55 (2015). F. Zhang et al., What is the predictability limit of midlatitude weather?, J. Atmos. Sci. 76, 1077–1091 (2019). R. Lam et al., Science 382, 1416–1421 (2023); K. Bi et al., Nature 619, 533–538 (2023); I. Price et al., Nature 637, 84–90 (2025, online December 2024); D. Kochkov et al., Nature 632, 1060–1066 (2024); A. Allen et al., Nature 641 (2025). ECMWF website: news on AIFS going into operations (25 February 2025 and 1 July 2025), the model change log, and the medium-range forecast notes (read 2 December 2026). NOAA EPIC, NOAA deploys new AI-driven global weather models (5 January 2026). Google blog, WeatherNext 2 (17 November 2025); Google DeepMind blog (19 May 2026).

**Models.** Chapter 1: an air parcel on an f-plane, constant pressure gradient, linear friction (sea 4 × 10⁻⁵ /s, land 9 × 10⁻⁵ /s), air density 1.2 kg/m³, fourth-order Runge–Kutta integration. Chapter 2: thermal wind Λ = g/(fT)·ΔT/Δy (T = 280 K), Eady model, buoyancy frequency N = 0.01 /s, height H = 10 km. Chapter 3: a periodic line of 60 cells, a Gaussian "moist air" blob, a first-order upwind scheme and a semi-Lagrangian scheme with linear interpolation. Chapters 4–6: Lorenz-96 model, 40 variables, F = 8, fourth-order Runge–Kutta, step 0.05 (6 hours), one time unit = 5 days. Chapter 4: observations every 6 hours with error 1; the 3D-Var background covariance is Gaussian (σb = 0.7, correlation scale 0.5 cells); the ensemble Kalman filter is a serial square-root filter with 20 members, Gaspari–Cohn localisation (half-width 5 cells), inflation factor 1.03; these parameters were tuned once on the toy by grid search. Chapter 5: geometric-mean error over 40 trials, saturation error taken as √2 times the climate standard deviation, "usable" threshold taken as half of it; the doubling time is fitted to the slope of the exponential growth phase. Chapter 6: 200 forecasts, 50 members, analysis error 0.4, "rain" means a grid value above 6. Chapter 7: potential intensity in the Bister–Emanuel form V² = (Ck/Cd)·(Ts − To)/To·Lv·q*(Ts)·(1 − RH), Ck/Cd = 0.9, sea-level pressure 1,015 hPa, air temperature equal to sea-surface temperature; Saffir–Simpson categories by 1-minute sustained wind (33, 43, 50, 58, 70 m/s). All random numbers come from seeded generators, so the page, the text and the tests see the same numbers. This essay was written by Claude (Anthropic's AI).
:::

---
lang: en
---

::: strings
back: ← Knowledge Index
category: Earth & Space
stage: Senior High
langLabel: Language
navLabel: Step navigation
foot: Built with Claude Sonnet via Mini Claude Code · 由 Claude Sonnet（Mini Claude Code）构建
pageTitle: Atmospheric Circulation & Monsoons · Where Winds Come From
tagline: The equator gets more sun than the poles, so air turns over in loops; Earth’s spin twists them into three cells and trade winds, and land–sea contrast flips the wind with the season.
docTitle: "Atmospheric Circulation: Three Cells, Winds and Monsoons"
:::

## What is atmospheric circulation? {#step0 h2=s0t pre=1}

::: strings
nav0: 0 Uneven heating
:::

::: html step0-1
s0step: "Step 0 · "
s0k: Uneven heating
:::

**Atmospheric circulation** is the large-scale, long-lasting movement of air that carries heat from the tropics toward the poles. The Sun heats the tropics more than the poles, and that difference drives the air; Earth’s rotation then turns the moving air sideways. Averaged over time, each hemisphere has three cells, the **Hadley**, **Ferrel** and **polar** cells. The winds along the ground beneath them are the **trade winds**, the **westerlies** and the **polar easterlies**. A **monsoon** is a wind that reverses with the season, mainly because land and sea heat up at different rates. {#s0a .explain}

Why does the same beam of sunlight get thinner toward the poles? {#s0h .sub tag=h3 i18n=text}

<b>This step answers: how does latitude set the heat each patch of ground receives?</b> A beam of fixed width hitting the ground at latitude φ spreads over 1/cos φ times the area, so heat per area falls roughly as cos φ. (This is exact for the noon Sun at an equinox. Averaged over the whole year the poles still receive about 40% of what the equator does, thanks to their long summer days.) Drag the latitude and watch the spread-out beam and the point on the orange curve move together. {#s0e .explain}

::: html step0-2
s0cv: Curve of relative heating (cos φ) versus latitude with a diagram of a beam spreading out
latLbl: Latitude (°, north positive)
:::

## With a hot equator and cold poles, how does air start to circulate? {#step1 h2=s1t pre=1}

::: strings
nav1: 1 One-cell loop
:::

::: html step1-1
s1step: "Step 1 · "
s1k: One-cell loop
:::

<b>This step answers: what flow can a temperature difference alone drive?</b> Warm air at the equator rises, flows poleward aloft, cools and sinks, and returns along the ground to fill the gap. A bigger contrast turns the loop faster (a toy relation here: speed grows with the square root of the contrast). Set the contrast to 0 and the loop stops. {#s1e .explain}

::: html step1-2
s1cv: One-cell loop: rising at the equator, poleward aloft, sinking at the poles, returning at the surface
dtLbl: Equator–pole contrast (K)
play: Play air parcels
reset: Reset
:::

**How does a temperature difference become wind?** Warm air is puffier than cold air, so the same amount of air makes a taller column. High up, at any given height, the pressure is therefore higher on the warm side, and air flows from warm to cold. That lowers the pressure at the ground on the warm side, so near the ground the wind blows from cold to warm and closes the loop. {#s1a .explain}

Try it: warm one side and watch the pressure tilt {#s1ph .sub tag=h3 i18n=text}

The figure compares air over the sea with air over the land. Air pressure is given in hectopascals (hPa): about 1000 at the ground, and less the higher you go. Each line joins the heights where the two sides have the same pressure; the bright one is 500 hPa, with half of the air below it. Both sides start with equal pressure at the ground. {#s1p .explain}

::: html step1-4
s1pcv: Lines of equal pressure over sea and land; they lie higher on the warmer side, and arrows show the loop of air
s1pn: Numbers at the right are pressures in hPa. The tilt of the lines is drawn 3 times too large; the readout has the true heights.
dt7Lbl: Land warmer than sea by (°C, average of the whole column)
:::

What to try: at 0 every line is level, and nothing pushes the air. Make the land warmer: the lines rise over the land and sink over the sea, more the higher you look. Each 1 °C of difference puts the 500 hPa line about 20 m higher over the land than over the sea. Then make the land colder: the tilt reverses, and so does the loop. Many coasts go through both every day, with a **sea breeze** off the water by day and a **land breeze** toward it at night. {#s1pt .explain}

::: strings
axKm: height (km)
s1pw: "Land {d} °C warmer: 500 hPa lies at {zl} m over the land and {zs} m over the sea, {dz} m higher on the land side. High up, air flows from land to sea; along the ground the wind blows from sea to land, as in a sea breeze."
s1pc: "Land {d} °C colder: 500 hPa lies at {zl} m over the land and {zs} m over the sea, {dz} m lower on the land side. High up, air flows from sea to land; along the ground the wind blows from land to sea, as in a land breeze."
s1p0: "Equally warm: 500 hPa lies at {zl} m on both sides. All lines are level, so there is no push and no loop."
:::

How much heat does the circulation move? {#s1h .sub tag=h3 i18n=text}

If air and sea carried no heat at all, the equator would be more than a hundred degrees warmer than the poles. Drag the transport strength, which lumps winds and ocean currents together, and watch the temperature curve flatten. Transport is given in petawatts (PW); 1 PW is 10¹⁵ watts. {#s1b .explain}

::: html step1-3
s1cvb: Annual-mean temperature from the equator to the pole; the stronger the transport, the flatter the curve; the grey dashed line is the case with no transport
trLbl: Transport strength D (W/m² per °C)
:::

::: strings
axTemp: annual-mean temperature (°C)
noTr: no transport
s1rob: "D = {D}: equator {eq} °C, pole {po} °C, a gap of {gap} °C. Poleward transport peaks at about {pw} PW, near latitude 35°."
s1rob0: "D = 0: each latitude has to balance on its own. Equator {eq} °C, pole {po} °C, a gap of {gap} °C."
:::

At about D = 0.6 both the gap and the transport come close to the real Earth, where observations give a peak of roughly 5 to 6 PW in each hemisphere. Between the equator and about 35° the Earth absorbs more heat than it gives off to space; beyond that it gives off more than it absorbs. The transport peaks near 35° because all the surplus has joined it by then. The global average does not change with D, because transport only shifts heat from low to high latitudes. This is a simplified model that knows only latitude and does not say whether winds or ocean currents do the carrying. {#s1c .explain}

::: strings
pause: Pause
axLat: latitude
axHeat: relative heating
beamNote: the same beam spread over {f}× the area
s0ro: Latitude {lat}°: cos φ = {i}; the beam spreads over {f}× the area, so heat per area is about {pct}% of the equator’s.
eqLabel: equator
polN: N pole
polS: S pole
noFlow: No contrast, nothing drives the flow
flowOn: turning
flowOff: at rest
s1ro: Contrast {dT} K: loop speed {v} (toy units), state: {state}.
north: north
south: south
west: west
east: east
pushLbl: pressure push
windLbl: actual wind
noDeflect: no deflection
deflR: deflected right
deflL: deflected left
easterly: an easterly wind (blowing toward the west)
westerly: a westerly wind (blowing toward the east)
s2ro: "Latitude {lat}°: f = {f} s⁻¹, {dir}; surface air flowing {mer} therefore becomes {res}."
s2ro0: "Latitude 0°: f = 0, so there is no deflection and the wind simply follows the pressure push."
s2roB: "Latitude {lat}°: f = {f} s⁻¹, {dir}. This is the edge between two wind belts: on average there is no steady push along the ground, so no arrows are drawn (see step 3)."
:::

## Why isn’t a wind blowing toward the equator a straight north–south wind? {#step2 h2=s2t pre=1}

::: strings
nav2: 2 Coriolis
:::

::: html step2-1
s2step: "Step 2 · "
s2k: Coriolis deflection
:::

<b>This step answers: how does Earth’s spin bend the wind?</b> Spin deflects moving air to the right in the northern hemisphere and to the left in the southern, with strength proportional to f = 2Ω sin φ (Ω ≈ 7.292×10⁻⁵ s⁻¹ is the spin rate). At the equator f = 0, so there is no deflection. Cyan is the direction the pressure push alone would give; orange is the deflected wind. Below 30° and above 60° the push along the ground is toward the equator, as in the single loop of step 1. Between them it is toward the pole, because on the real Earth that loop breaks into three and the middle one turns the other way (step 3 draws all three). The spin itself takes about 24 hours; see [[day-night-rotation#step4|which way the Earth turns]]. For why hurricanes spin, and why there are none at the equator, see [[how-hurricanes-form#ch4|How Do Hurricanes Form?, chapter 4]]. {#s2e .explain}

::: html step2-2
s2cv: Arrows showing the pressure-driven direction and the deflected wind at the chosen latitude
:::

## Which way does the surface wind blow in each latitude band? {#step3 h2=s3t pre=1}

::: strings
nav3: 3 Three cells
:::

::: html step3-1
s3step: "Step 3 · "
s3k: Three cells
:::

<b>This step answers: how do the real wind belts come from loops plus deflection?</b> Spin breaks the single loop into three cells: Hadley (0–30°), Ferrel (30–60°) and polar (60–90°). In each, the surface north–south flow (cyan) is deflected into an east–west part (orange): trade winds, westerlies, polar easterlies. Drag the latitude; the readout lists the belt, wind direction and rising or sinking air at the line. The trades and the westerlies also drive the great circles of the oceans; see [[how-ocean-currents-work#ch2|What Causes Ocean Currents?, chapter 2]]. {#s3e .explain}

::: html step3-2
s3cv: Latitude bands with three cells, surface wind arrows and rising and sinking markers
legend3a: cyan: surface north–south flow · orange: deflected east–west wind
legend3b: ↑ rising air · ↓ sinking air
:::

The three cells and their winds {#s3h .sub tag=h3 i18n=text}

::: html step3-3
cH1: Cell
cH2: Surface wind
cH3: Air rises / sinks
c1: "Hadley cell<br>0–30°"
c1a: "Trade winds: from the northeast in the north, from the southeast in the south"
c1b: Rises near the equator, sinks near 30°
c2: "Ferrel cell<br>30–60°"
c2a: "Westerlies: from the southwest in the north, from the northwest in the south"
c2b: Sinks near 30°, rises near 60°
c3: "Polar cell<br>60–90°"
c3a: "Polar easterlies: from the northeast in the north, from the southeast in the south"
c3b: Rises near 60°, sinks at the pole
:::

Winds are named after where they come **from**: a northeast trade wind blows toward the southwest. The boundaries at 30° and 60° are averages that shift with the season, and on any given day storms and land hide the neat pattern. During El Niño the trade winds weaken, and during La Niña they strengthen; see [[how-ocean-currents-work#ch8|What Causes Ocean Currents?, chapter 8]]. {#s3b .explain}

::: strings
belt_trade: trade-wind belt (Hadley cell)
belt_westerlies: westerlies (Ferrel cell)
belt_polar: polar easterlies (polar cell)
toNorth: toward the north
toSouth: toward the south
vert_rise: air rises here
vert_sink: air sinks here
vert_none: no strong vertical motion here
s3ro: "Latitude {lat}°: {belt}; surface flow {mer}, deflected into {zon}; {vert}."
s3ro0: "Latitude 0°: the trade winds of the two hemispheres meet here; surface winds are weak and air rises."
s3ro30: "Latitude {lat}°: the boundary between the trade winds and the westerlies; surface winds are weak and air sinks."
s3ro60: "Latitude {lat}°: the westerlies meet the polar easterlies here, and air rises."
sea: sea
land: land
aloft: return flow aloft
surf: surface wind
w_onshore: wind blows from sea to land
w_offshore: wind blows from land to sea
w_calm: weak wind
summerMon: summer monsoon
winterMon: winter monsoon
calmMon: land and sea are about equally warm
axAnom: difference from its own yearly average (°C)
s4ro: "{m}: land {l} °C, sea {s} °C from their yearly averages; land minus sea {d} °C → {wind} ({mon}). Over the year the land's coldest and warmest times differ by {la} °C, and it is warmest in {lp}; the sea's differ by {sa} °C, and it is warmest in {sp}."
wet: wet
dry: dry
k_wet: rainy
k_dry: dry
k_mid: in between
s5ro: Latitude {lat}°, shift {s}°: wetness index {wi} (schematic 0–1) → {kind}.
:::

## How strong is the Coriolis effect, and how far does the Hadley cell reach? {#step6 h2=s6t pre=1}

::: strings
nav6: 3 Worked example
:::

Worked examples {#s6k .step-kicker i18n=text}

Example 1: a 10 m/s wind at 45° N {#s6h1 .sub tag=h3 i18n=text}

The sideways acceleration is f·v, with f = 2Ω sin φ from step 2. {#s6a .explain}

::: html step6-1
ex1: "f = 2 × 7.292×10⁻⁵ × sin 45° ≈ 1.03×10⁻⁴ s⁻¹"
ex2: "Sideways acceleration: f·v ≈ 1.03×10⁻³ m/s², about one ten-thousandth of gravity"
ex3: "Sideways shift ½·f·v·t²: about 5 cm after 10 seconds, but about 6.7 km after 1 hour, while the air has travelled 36 km"
:::

So the effect is far too weak to notice across a room, yet it governs winds that blow for hours or days over hundreds of kilometres. (The estimate holds while the shift is small compared with the distance travelled.) {#s6b .explain}

Example 2: why the Hadley cell does not reach the pole {#s6h2 .sub tag=h3 i18n=text}

Air at rest above the equator already moves east with the ground, at the equator’s speed Ωa, where a ≈ 6.371×10⁶ m is Earth’s radius. If it drifts poleward without friction it keeps its angular momentum. It gets closer to the axis, so it must circle faster, like a skater pulling in their arms. Its wind relative to the ground is u = Ωa·sin²φ / cos φ. {#s6c .explain}

::: html step6-2
ex4: "Ωa = 7.292×10⁻⁵ × 6.371×10⁶ ≈ 465 m/s"
ex5: "At 30°: u = 465 × 0.25 / 0.866 ≈ 134 m/s"
ex6: "At 60°: u = 465 × 0.75 / 0.5 ≈ 697 m/s"
:::

On average, real upper winds near 30° blow at only a few tens of metres per second. Long before it could reach the values above, the fast westerly flow becomes unstable and breaks into the travelling highs and lows of middle latitudes, which take over the job of carrying heat poleward. That is why the Hadley cell ends near 30°, and why a fast westerly **jet stream** blows high above its edge. {#s6d .explain}

What if Earth spun faster or slower? {#q8 .sub tag=h3 i18n=text}

::: html step6-3
quizPrompt: "First a guess: if Earth spun half as fast, with a 48-hour day and nothing else changed, what would happen to the edge of the Hadley cell?"
quizA: It would stay near 30°
quizB: It would move toward the pole, to about twice the latitude
quizC: It would move toward the equator, to about half the latitude
quizCheck: Check
:::

Now try it. The orange loop is the Hadley cell, seen from the side between the equator and the pole. In the shaded part, storms carry the heat instead. {#s6e .explain}

::: html step6-4
s6cv: Side view from the equator to the pole; the Hadley cell is a loop whose edge moves with the length of the day and the temperature gap
dayLbl: Length of the day (hours)
gapLbl: Equator–pole gap without transport (°C)
:::

The faster the spin, the sooner air moving poleward reaches the extreme winds of example 2, and the narrower the cell. The figure uses an estimate by Held and Hou (1980) for a layer of air 10 km deep: the width is inversely proportional to the spin rate and proportional to the square root of the temperature gap there would be without transport. With a 24-hour day and the gap of about 120 °C from step 1, the edge lands near 32°, close to the real one near 30°. {#a8 .explain}

What to try: a 12-hour day halves the width, to about 16°. Then go back to 24 hours and move the gap from 40 to 160 °C. That is four times the gap, yet the edge only moves from 18° to 36°, twice as far: that is the square root. Past about 45° the formula shows only the trend, so the loop is dashed there. {#s6f .explain}

::: strings
pole1: pole
realEdge: real edge, about 30°
s6ro: "{h}-hour day, gap {g} °C: the estimate puts the edge of the Hadley cell at about {e}°."
s6rof: "{h}-hour day, gap {g} °C: the estimate gives about {e}°. That is past 45°, so take it only as “much wider than today”."
s6rop: "{h}-hour day, gap {g} °C: the estimate runs past the pole. The formula no longer holds; all it says is that a single cell could reach very high latitudes."
quizPick: Choose an answer first.
quizOk: "Right. Half the spin means twice the width: the estimate goes from about {a}° to about {b}°. So far from the equator it is only a rough guide, but the direction is clear."
quizNo: "Not quite. On a slower Earth the air starts with less eastward speed, so the winds of example 2 are weaker and the air can get farther. Set the day to 48 hours in the figure below."
:::

## Why does the wind at a coast reverse with the seasons? {#step4 h2=s4t pre=1}

::: strings
nav4: 4 Monsoon
:::

::: html step4-1
s4step: "Step 4 · "
s4k: Monsoon
:::

<b>This step answers: how does land–sea contrast decide the wind direction?</b> Land warms and cools faster than the sea: wind and waves stir the top few tens of metres of water, which all absorb heat together, while on land only a thin surface layer takes part. In summer the land is hotter, its air rises, surface pressure drops and the wind blows from sea to land (summer monsoon); in winter it reverses. The wind is also deflected on its way, so South Asia’s summer monsoon arrives from the southwest and its winter monsoon from the northeast. The curves show a coast at 20° N. Each gives the temperature above or below that surface’s own yearly average, worked out from the sunlight it takes in and the heat it loses. {#s4e .explain}

::: html step4-2
s4cv: Coastline cross-section with wind arrows, and the yearly temperature curves of land and sea
s4n: "Top: the wind at the coast. Bottom: red is land, violet is sea; the dashed line marks the month."
monLbl: Month
depLbl: Depth of sea that warms together (m)
:::

What to try: drag the month through the year. The land is warmest in July, soon after the strongest sunlight; the sea 50 m deep changes by less than 2 °C either way and is warmest only in September. Then make the sea shallower. At 10 m it swings by almost 8 °C either way, and the July difference drops from 24.4 to 20.8 °C. At 1 m it stores no more heat than the land does in this model: the curves coincide, so there is no difference to drive a wind in any month. The same Sun shines on both, so it is the difference in stored heat that makes the monsoon. {#s4t2 .explain}

The model has no clouds, evaporation or winds to carry heat away, so its land swings far more than real land does. Trust only the direction of the wind and the order of events (land first, sea later). The months are rough: here the wind turns in April, while the summer monsoon normally reaches the southern tip of India around 1 June. {#s4t3 .explain}

## Why do deserts and rainforests sit at particular latitudes? {#step5 h2=s5t pre=1}

::: strings
nav5: 5 Wet and dry
:::

::: html step5-1
s5step: "Step 5 · "
s5k: Finale
:::

<b>This step answers: how do the wind belts decide where it rains?</b> Rising air cools and its vapour turns into cloud and rain (equator, 60°; see [[water-cycle#step1|how clouds form]]); sinking air warms and dries (30°, the poles). The “wetness index” below is only a schematic cosine, not climate data. Drag “seasonal shift” to move the wet bands north or south as a rough picture of the tropical rain belt following the Sun. {#s5e .explain}

::: html step5-2
s5cv: Schematic wetness index against latitude with the chosen latitude marked
shLbl: Seasonal shift (°)
recapTitle: Recap
recap1: Uneven heating → temperature contrast → circulation: rising at the equator, sinking at the poles.
recap2: Coriolis deflection from spin twists north–south flow into trade winds, westerlies and polar easterlies, and splits one loop into three cells.
recap3: Land–sea contrast reverses the monsoon with the season; rising belts are wet and sinking belts are dry.
modelTitle: Scope and limits of the model
modelText: This is an idealised Earth without continents. Its simple relations show direction and trend, not observations. Real circulation also depends on terrain, land–sea layout, latent heat, jet streams and eddies, and the real rain-belt shift is far more complex than the schematic here.
link0: → Seasons & Orbit: how the overhead Sun moves north and south
link1: → Climate Energy Ledger: how latitude changes the heating
link2: → Latitude & Longitude: how latitude is measured
:::

## Questions people ask about atmospheric circulation {#step7 h2=s7t pre=1}

::: strings
nav7: Q&A
:::

Questions and common mistakes {#s7k .step-kicker i18n=text}

Why are there three cells instead of one? {#q1 .sub tag=h3 i18n=text}

Because Earth spins fast. Example 2 shows that a single cell reaching the pole would need impossibly fast winds. The Hadley and polar cells are driven directly by warm air rising and cold air sinking. The Ferrel cell between them is different: it is an average left behind by the storms of middle latitudes, and it runs in the opposite sense. {#a1 .explain}

What is the ITCZ? {#q2 .sub tag=h3 i18n=text}

The intertropical convergence zone is the band near the equator where the trade winds of the two hemispheres meet. Air rises there and heavy showers form. It follows the season, lying farther north in July and farther south in January; the “seasonal shift” slider in step 5 imitates this. The [[seasons-orbit#step2|yearly swing of the noon Sun]] is the cause. {#a2 .explain}

Is a monsoon the same as heavy rain? {#q3 .sub tag=h3 i18n=text}

No. The word describes a seasonal reversal of the wind. The summer monsoon usually brings rain because it blows from the sea and carries moisture; the winter monsoon blows from the land and is mostly dry. {#a3 .explain}

How does a monsoon differ from a sea breeze? {#q4 .sub tag=h3 i18n=text}

Both start from land and sea warming at different rates. A sea breeze reverses between day and night and reaches some tens of kilometres inland. A monsoon reverses between summer and winter, spans much of a continent, and is also shaped by the movement of the ITCZ, by mountains and by Earth’s rotation. {#a4 .explain}

Does the Coriolis effect decide which way a sink drains? {#q5 .sub tag=h3 i18n=text}

No. Example 1 gives a shift of centimetres over 100 metres of travel. In a sink, the shape of the basin and leftover motion in the water matter far more. {#a5 .explain}

Why do winds blow around a low instead of straight into it? {#q6 .sub tag=h3 i18n=text}

Away from the equator, the Coriolis effect grows until it balances the pressure push, and the wind ends up almost parallel to the isobars. [[how-weather-is-forecast#ch1|Why wind circles a low]] works through this balance. {#a6 .explain}

Why are many deserts near 30° latitude? {#q7 .sub tag=h3 i18n=text}

Air that rose near the equator has already dropped most of its water as rain. When it sinks near 30° it is compressed and warms, so its relative humidity falls and clouds seldom form. Distance from the sea, mountains and cold ocean currents decide where in that belt the deserts actually lie. {#a7 .explain}

Page complete. {#done .readout .success i18n=text}

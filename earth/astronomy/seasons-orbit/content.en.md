---
lang: en
---

::: strings
back: "← Knowledge Index"
navLabel: "Seasons lesson steps"
pageTitle: "Earth’s Tilt and the Seasons"
tagline: "Earth’s axis leans about 23.4° and keeps pointing the same way all year, so the two hemispheres take turns leaning toward the Sun. That is what makes the seasons. Drag one date and watch the orbit, the axis, the noon Sun and the length of the day, then turn the tilt down to zero and see the seasons vanish."
foot: "Earth’s Tilt and the Seasons · Built with Claude Code (written by claude-opus-5-5, merged and revised by claude-opus-5-6)"
docTitle: "Earth’s Tilt (23.4°) and Orbit: What Causes the Seasons"
category: "Earth & Space"
stage: "Junior High"
langLabel: "Language"
dateFmt: "{mon} {d}"
m6: "Jul"
m7: "Aug"
m8: "Sep"
m9: "Oct"
pause: "Pause"
spring: "spring"
summer: "summer"
autumn: "autumn"
winter: "winter"
subN: "{v}° N"
subS: "{v}° S"
leanN: "The northern end of the axis leans towards the Sun; more than half of the northern hemisphere is lit."
leanS: "The southern end leans towards the Sun; more than half of the southern hemisphere is lit."
dirS: "south"
dirN: "north"
dirZ: "overhead"
hm: "{h} h {m} min"
boundary: "Honest model notes: the Sun's position comes from the Astronomical Almanac low-precision formulas at 12:00 UT on each day of 2026, so the dates of equinoxes, solstices and aphelion may be off by a day (the 2026 aphelion is on July 6; the model puts it on July 5); heights and day lengths are geometric — no atmospheric refraction (real sunrise is a few minutes earlier, sunset later) and no allowance for the Sun's disc; the slanted orbit in step 1 is squashed vertically with Earth and Sun drawn far too large, while the orbit in step 0 is to scale; step 4 changes only the tilt, not the orbit; real warmth also depends on land and sea, currents and seasonal lag (the warmest weeks usually come a month or two after the June solstice) — this page covers only the geometry of sunlight. One more detail: southern summer coincides with perihelion, so top-of-atmosphere sunlight then is about {extra}% more than in northern summer, but the larger, slower-warming southern oceans blunt the difference."
fN: "{v}° N"
fS: "{v}° S"
fEq: "Equator 0°"
:::

## What causes the seasons? Not the distance to the Sun {#step0 h2=s0t pre=1}

::: strings
nav0: "0 Closer = hotter?"
:::

::: html step0-1
s0k: "Step 0 · Rule one answer out"
:::

The seasons come from the **tilt of Earth’s axis**. The axis leans about **23.4°** from the perpendicular to Earth’s orbit and keeps the same direction all the way round the Sun. In June the northern hemisphere leans toward the Sun, the Sun climbs high and the days are long: summer. In December it leans away, the Sun stays low and the days are short: winter. The southern hemisphere has the opposite. Distance is not the cause: Earth is closest to the Sun in early January, in the middle of northern winter. {#s0a .explain}

Check it yourself. Earth goes round the Sun once a year — its **orbit**. The orbit is an ellipse, but very nearly a circle: the closest point is called **perihelion**, the farthest **aphelion**. The closer Earth is, the more sunlight each square metre receives per second; that amount falls off with the square of the distance. "Sunlight strength" below always means the value at the top of the atmosphere (before air weakens it), compared with the value at the average distance, about 150 million km, which is called one **astronomical unit (AU)**. Drag the date or press "Play one year" to watch Earth's place on the orbit and the distance curve; then look at the readout's daily-average sunlight at 40° N and 40° S on the same day — two places exactly as far from the Sun. {#s0e .explain}

::: html step0-2
c0a: "Orbit seen from above (true proportions)"
c0b: "Earth–Sun distance (million km; axis does not start at 0)"
s0lgEarth: "Earth (on this date)"
s0lgSun: "Sun (at one focus of the ellipse)"
s0lgCircle: "a perfect circle round the Sun, for comparison"
s0lgTrail: "dates already visited"
s0lgPeri: "perihelion"
s0lgAph: "aphelion"
date: "Date (2026, shared by the whole page)"
playYear: "Play one year"
:::

::: strings
m0: "Jan"
s0readout: "{date}: Earth–Sun distance {dist} million km; sunlight is {pct}% of its value at the average distance. The northern hemisphere is in {sn}, the southern in {ss}. Daily-average sunlight today: 40° N gets {qn} W/m², 40° S gets {qs} W/m²."
s0prog: "{k}/365 days visited. "
s0hint: "What to watch: first the orbit — at true proportions it almost sits on the dashed circle. Then go to Jan 3 (perihelion): the distance is smallest, yet it is northern winter, and 40° N receives only about a third of what 40° S gets. Jul 6 (aphelion) is the mirror image. Over the year the distance changes by only about {span} million km (about {spanPct}%), and sunlight strength stays between {lo}% and {hi}%; yet on any one day the two hemispheres have opposite seasons, so distance is not the cause."
sub0: "the equator (0°)"
lean0: "Neither pole leans towards the Sun; the day–night line runs through both poles and the hemispheres are lit equally."
:::

## How many degrees is Earth tilted, and what does the tilt do? {#step1 h2=s1t pre=1}

::: strings
nav1: "1 The tilted axis"
:::

::: html step1-1
s1k: "Step 1 · The real cause"
:::

If not distance, what makes the hemispheres take turns at summer? Earth spins about an imaginary line through the poles, its **axis**. The axis is not perpendicular to the plane of the orbit but leans about 23.44°, and throughout the orbit it keeps pointing the same way in space (the North Pole points roughly at the Pole Star). So for half the year the northern end leans towards the Sun and for half the year away. The latitude where the noon Sun stands straight overhead is the **subsolar latitude** (astronomers call it the Sun's declination δ, north positive): it reaches 23.44° N around June 21 (the June solstice), 23.44° S around December 21 (the December solstice), and the equator around March 20 and September 23 (the equinoxes). {#s1e .explain}

::: html step1-2
c1a: "Orbit seen at a slant: the axis never changes direction"
c1b: "Earth from the side on this date (sunlight from the right)"
s1lgAxis: "axis (north end)"
s1lgLit: "lit hemisphere"
s1lgEq: "equator"
s1lgTrop: "tropics (±23.44°)"
s1lgPolar: "polar circles (±66.56°)"
s1lgSub: "subsolar point"
:::

What to watch: drag the date and look at the four grey Earths on the slanted orbit — the axis never changes direction; what changes is which side of Earth the Sun is on. Then the side view: in late June the north end leans into the sunlight and the yellow subsolar point climbs to the Tropic of Cancer; in late December it leans the other way and the point drops to the Tropic of Capricorn. The side view shows only the part of the tilt towards or away from the Sun. {#s1hint .hint i18n=text}

Solstices and equinoxes: the four key dates {#dth .sub tag=h3 i18n=text}

::: html step1-3
dt0a: "2026"
dt0b: "Name"
dt0c: "Sun overhead at"
dt0d: "Northern hemisphere"
dt0e: "Southern hemisphere"
dt1a: "about Mar 20"
dt1b: "March equinox"
dt1c: "the equator"
dt1d: "spring begins"
dt1e: "autumn begins"
dt2a: "about Jun 21"
dt2b: "June solstice"
dt2c: "23.4° N"
dt2d: "summer begins, longest day"
dt2e: "winter begins, shortest day"
dt3a: "about Sep 23"
dt3b: "September equinox"
dt3c: "the equator"
dt3d: "autumn begins"
dt3e: "spring begins"
dt4a: "about Dec 21"
dt4b: "December solstice"
dt4c: "23.4° S"
dt4d: "winter begins, shortest day"
dt4e: "summer begins, longest day"
:::

These are astronomical seasons, counted from the solstices and equinoxes. Weather services often use whole months instead: June, July and August for northern summer. The seasons take 365.2422 days to come round, not a whole number, which is why there are leap years; see [[how-calendars-keep-time#ch1|Why Do We Have Leap Years?, chapter 1]]. {#dtp .explain}

::: strings
m1: "Feb"
m10: "Nov"
m11: "Dec"
s1readout: "{date}: the Sun is overhead at {sub}. {lean}"
north1: "N"
south1: "S"
:::

## Why is the noon Sun higher in summer than in winter? {#step2 h2=s2t pre=1}

::: strings
nav2: "2 Noon Sun height"
:::

::: html step2-1
s2k: "Step 2 · How high the Sun climbs"
:::

As the subsolar latitude moves north and south, what does it mean for one fixed place? The **noon Sun height** h is the Sun's angle above the horizon at noon; 90° means straight overhead. It equals 90° minus the gap between your latitude φ and the subsolar latitude δ: h = 90° − |φ − δ|. The lower the Sun, the more a beam of sunlight is smeared along the ground: the patch it lights is longer and each square metre gets less. The patch is 1/sin h times as long as with the Sun overhead, and each square metre gets sin h of the overhead amount (sin h = beam width ÷ patch length) ([[climate-energy#step0|→ Climate energy budget, step 0: angle of incidence and energy]]). Sailors once used the height of the noon Sun to know their latitude; see [[how-sailors-found-longitude#ch2|How Did Sailors Find Longitude?, chapter 2]]. {#s2e .explain}

::: html step2-2
c2a: "Noon sunlight: how long a patch one beam lights"
c2b: "Noon Sun height through the year at this latitude"
s2lgBeam: "a beam of fixed width"
s2lgSpot: "lit patch on the ground"
s2lgOver: "patch length with the Sun overhead"
s2lgCurve: "noon height over the year"
s2lgNow: "this date"
pBeijing: "Beijing 40° N"
pGuangzhou: "Guangzhou 23° N"
pSydney: "Sydney 34° S"
lat2: "Latitude φ (north +, south −)"
:::

What to watch: pick "Beijing 40° N" and drag the date from December to June — the Sun climbs, the patch shrinks, and the dot on the curve reaches its top. Then pick "Sydney 34° S": on the same dates it is the other way round. Guangzhou sits near the Tropic of Cancer, so around the June solstice the Sun is almost overhead. {#s2hint .hint i18n=text}

Worked example: New York (40.7° N) {#wnh .sub tag=h3 i18n=text}

::: html step2-3
wn1: "June solstice, Sun overhead at 23.4° N: h = 90° − (40.7° − 23.4°) = <b>72.7°</b>."
wn2: "December solstice, Sun overhead at 23.4° S: h = 90° − (40.7° + 23.4°) = <b>25.9°</b>."
wn3: "Noon sunlight on each square metre of ground: sin 72.7° ÷ sin 25.9° ≈ 0.955 ÷ 0.437 ≈ <b>2.2 times</b> as much in June."
wn4: "Add the longer day (about 14 h 55 min against 9 h 5 min) and the whole day brings about <b>3.2 times</b> as much, measured at the top of the atmosphere."
:::

::: strings
m2: "Mar"
s2readout: "{date}, {lat}: noon Sun height h = 90° − |{phi}° − ({dec}°)| = {h}°, due {dir}. The patch is {stretch}× its overhead length; each square metre gets {pct}% of the overhead amount."
s2below: "{date}, {lat}: h = 90° − |{phi}° − ({dec}°)| = {h}°, so even at noon the Sun is below the horizon — a day of polar night."
:::

## Why are days longer in summer and shorter in winter? {#step3 h2=s3t pre=1}

::: strings
nav3: "3 Day length"
:::

::: html step3-1
s3k: "Step 3 · Length of the day"
:::

For how many hours is the Sun above the horizon? At any moment only half of Earth is lit; the boundary is the **day–night line** ([[day-night-rotation#step1|→ Day and night: the lit half and its boundary]]). As Earth spins, your circle of latitude is cut by that line into a lit and a dark part; the lit share is the **day length** (hours of daylight). With a tilted axis the line no longer passes through the poles, so in northern summer the lit part of a northern circle is more than half. In the model: day length = 2 × arccos(−tan φ · tan δ) ÷ 15° (hours). When |φ| is large enough that the bracket leaves −1…1, the Sun never sets (**polar day**) or never rises (**polar night**). Sunrise and sunset are given in local solar time (Sun highest at 12:00). {#s3e .explain}

::: html step3-2
c3a: "24-hour dial: yellow is daylight"
c3b: "Day length through the year at this latitude (hours)"
s3lgDay: "day"
s3lgNight: "night"
s3lgCurve: "day length over the year"
s3lgSeen: "dates already visited"
s3lgRef: "12 hours"
pEquator: "Equator 0°"
pArctic: "70° N (inside the Arctic Circle)"
lat3: "Latitude φ (north +, south −)"
:::

What to watch: pick "Beijing 40° N" and press "Play one year" — the yellow arc on the dial stretches and shrinks while the curve is traced day by day. Pick "Equator 0°": about 12 hours all year. Pick "70° N": a 24-hour polar day in summer and a 0-hour polar night in winter. On the two equinoxes every latitude gets about 12 hours. {#s3hint .hint i18n=text}

Day length by latitude {#dlh .sub tag=h3 i18n=text}

::: html step3-3
dl0a: "Latitude"
dl0b: "June solstice"
dl0c: "December solstice"
dl1a: "0° (equator)"
dl1b: "12 h"
dl1c: "12 h"
dl2a: "23.4° N (Tropic of Cancer)"
dl2b: "13 h 27 min"
dl2c: "10 h 33 min"
dl3a: "40° N (near New York, Beijing)"
dl3b: "14 h 51 min"
dl3c: "9 h 9 min"
dl4a: "51.5° N (London)"
dl4b: "16 h 24 min"
dl4c: "7 h 36 min"
dl5a: "60° N (near Helsinki)"
dl5b: "18 h 29 min"
dl5c: "5 h 31 min"
dl6a: "70° N (inside the Arctic Circle)"
dl6b: "24 h"
dl6c: "0 h"
dl7a: "33.9° S (Sydney)"
dl7b: "9 h 44 min"
dl7c: "14 h 16 min"
:::

These are geometric values. The air bends sunlight a little and the Sun is not a point, so published day lengths are several minutes longer, and more than that near the poles. Some countries move the extra light of summer mornings to the evening by changing the clock; see [[why-we-change-the-clocks#ch1|Why Do We Change the Clocks?, chapter 1]]. {#dlp .explain}

::: strings
m3: "Apr"
s3readout: "{date}, {lat}: day length {len}; sunrise {rise}, sunset {set} (local solar time)."
s3polarDay: "{date}, {lat}: polar day — the Sun stays above the horizon for all 24 hours."
s3polarNight: "{date}, {lat}: polar night — the Sun never rises."
s3same: "Here the day is 12 hours long all year."
s3range: "Over the year, day length here runs from {min} to {max}."
:::

## What if Earth had no tilt? {#step4 h2=s4t pre=1}

::: strings
nav4: "4 Turn the tilt"
:::

::: html step4-1
s4k: "Step 4 · Turn the tilt"
:::

Do all the changes so far come from the tilt? Here the **tilt** ε (how far the axis leans from perpendicular to the orbit) is a what-if setting; the orbit and distances stay the same. The subsolar latitude swings between −ε and +ε, and those two parallels are the **tropics**; places beyond 90° − ε get at least one day of polar day and one of polar night each year, and that parallel is the **polar circle**. Two charts: the noon Sun height through the year at 40° N and 40° S, and the band of latitudes the subsolar point sweeps over the year. {#s4e .explain}

::: html step4-2
c4a: "Noon Sun height: 40° N and 40° S"
c4b: "Latitudes the subsolar point visits during the year"
s4lgN: "40° N"
s4lgS: "40° S"
s4lgSub: "subsolar latitude"
s4lgTrop: "between the tropics"
s4lgPolar: "inside the polar circles"
tilt4: "What-if axial tilt ε"
real4: "Back to the real tilt 23.44°"
:::

What to watch: drag the tilt to 0° first — both noon-height curves collapse onto one flat line and the subsolar point parks on the equator. Then increase it slowly: both curves swing more, always in opposite directions; the band swept by the subsolar point widens with the tropics, and the polar circles creep towards the equator. At 45° the tropics and the polar zones meet at ±45°. Above a tilt of 40° the overhead point passes 40° N: around midsummer the noon Sun then stands north of overhead, so its height dips a little. {#s4hint .hint i18n=text}

How much are other planets tilted? {#plh .sub tag=h3 i18n=text}

::: html step4-3
pl0a: "Planet"
pl0b: "Tilt"
pl0c: "Seasons"
pl1a: "Jupiter"
pl1b: "3.1°"
pl1c: "almost none"
pl2a: "Earth"
pl2b: "23.4°"
pl2c: "clear"
pl3a: "Mars"
pl3b: "25.2°"
pl3c: "like Earth’s, about twice as long"
pl4a: "Saturn"
pl4b: "26.7°"
pl4c: "yes, about 7 years each"
pl5a: "Uranus"
pl5b: "97.8°"
pl5c: "spins on its side; about 42 years of daylight at a pole"
:::

Tilts are from <a class="xlink" href="https://nssdc.gsfc.nasa.gov/planetary/factsheet/" rel="noopener">the NASA planetary fact sheet</a>. Earth’s own tilt changes slowly too: it swings between 22.1° and 24.5° about every 41,000 years and is now decreasing (<a class="xlink" href="https://science.nasa.gov/science-research/earth-science/milankovitch-orbital-cycles-and-their-role-in-earths-climate/" rel="noopener">NASA</a>). For how these slow changes in orbit and tilt bring on ice ages, see [[what-causes-ice-ages#ch3|What Caused the Ice Ages?, chapter 3]]. {#plp .explain}

::: strings
m4: "May"
s4readout: "Tilt {eps}°: at 40° N the noon Sun height runs from {hmin}° to {hmax}° (a swing of {swing}°) and day length from {dmin} to {dmax}; 40° S swings just as much, with the seasons reversed. Tropics at ±{eps}°, polar circles at ±{polar}°."
s4zero: "Tilt 0°: the subsolar point stays on the equator all year; at 40° N the noon Sun height is {h}° and the day is 12 hours long every day — no more seasons. (With no tilt there are no tropics or polar circles.)"
:::

## Common questions about Earth’s tilt and the seasons {#step6 h2=s6t}

::: strings
nav6: "Q&A"
:::

Questions {#s6k .step-kicker i18n=text}

What is Earth’s axis? {#fq1 .sub tag=h3 i18n=text}

An imaginary line through the centre of the Earth from pole to pole. The planet spins around it once a day. Its northern end points roughly at the North Star. {#fa1 .explain}

Why is Earth tilted? {#fq2 .sub tag=h3 i18n=text}

Scientists think something big hit Earth when it was very young and knocked the axis over (<a class="xlink" href="https://spaceplace.nasa.gov/seasons/en/" rel="noopener">NASA Space Place</a>). The Moon probably formed from the debris of the same collision. For the evidence behind this idea and what it still cannot explain, see [[how-the-solar-system-formed#ch7|How Did the Solar System Form?, chapter 7]]. {#fa2 .explain}

If Earth is closest to the Sun in January, why is it cold in the north? {#fq3 .sub tag=h3 i18n=text}

Earth is only about 3% closer in January than in July, which makes sunlight about 7% stronger. The low Sun and short day matter far more: at 40° N a winter day brings only about a third of the sunlight of a summer day. {#fa3 .explain}

Why isn’t the longest day the hottest? {#fq4 .sub tag=h3 i18n=text}

For weeks after the solstice each day still brings in more heat than is lost, so land and sea keep warming. The hottest weeks usually come one to two months later. {#fa4 .explain}

Are there seasons at the equator? {#fq5 .sub tag=h3 i18n=text}

Not warm and cold ones: the day is always about 12 hours long and the noon Sun never drops below 66.6°. Many tropical places have wet and dry seasons instead, as the rain belt follows the overhead Sun north and south; see [[atmospheric-circulation#step5|atmospheric circulation]]. {#fa5 .explain}

## Summary {#step5 h2=s5t pre=1}

::: strings
nav5: "5 Summary"
:::

::: html step5-1
s5k: "Step 5 · Summary"
:::

::: html step5-2
s5fin: "The Earth–Sun distance changes by only about 3% over the year, and Earth is closest in early January during northern winter, so <strong>distance is not the cause of the seasons</strong>. The cause is <strong>an axis tilted about 23.44° that keeps its direction</strong>: the orbit carries the subsolar point back and forth between the tropics, so at any one place the <strong>noon Sun height</strong> and the <strong>day length</strong> rise and fall together — a higher Sun and a longer day bring more sunlight per day, and that is summer; the two hemispheres are always opposite. With zero tilt all of it disappears."
formula: "noon Sun height h = 90° − |φ − δ|\nday length = 2 · arccos(−tan φ · tan δ) ÷ 15° hours\nsubsolar latitude δ stays within −23.44° … +23.44°"
linksTitle: "Keep going"
lk1: "Day and night · step 1: the lit half and the day–night line →"
lk2: "Day and night · step 2: one turn is one day →"
lk3: "Climate energy budget · step 0: the slanter the light, the more spread out the energy →"
:::

::: strings
m5: "Jun"
:::

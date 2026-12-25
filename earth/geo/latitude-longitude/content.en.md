---
lang: en
---

::: strings
back: "← Knowledge Index"
navLabel: "Latitude and longitude steps"
pageTitle: "Latitude and Longitude"
tagline: "Two angles name any point on Earth: how far it is from the equator, and how far from the prime meridian. Turn a globe to learn to read them, then see how long a degree is, why maps stretch, why flight paths curve, and how longitude becomes time."
foot: "Latitude and Longitude · Built with Claude Code (written by claude-opus-5-5, merged and revised by claude-opus-5-6)"
docTitle: "Latitude and Longitude: How to Read and Write Coordinates"
category: "Earth & Space"
stage: "Junior High"
langLabel: "Language"
gradeGreat: "spot on (within 300 km)."
gradeClose: "close (within 1,000 km); check how many degrees it sits from the nearest grid line."
gradeFar: "quite far off: first make sure it is north or south of the equator, east or west of the prime meridian."
cCairo: "Cairo"
cNewyork: "New York"
cSydney: "Sydney"
cSingapore: "Singapore"
cReykjavik: "Reykjavík"
cRio: "Rio de Janeiro"
cTokyo: "Tokyo"
cCapetown: "Cape Town"
cBeijing: "Beijing"
cLondon: "London"
cHonolulu: "Honolulu"
day: "day"
night: "night"
fN: "{v}° N"
fS: "{v}° S"
fEq: "0° (equator)"
fE: "{v}° E"
fW: "{v}° W"
fPM: "0° longitude"
:::

## What are latitude and longitude? {#step0 h2=s0t pre=1}

::: strings
nav0: "Two angles"
:::

::: html step0-1
s0k: "Writing an address"
:::

**Latitude** tells you north–south: how many degrees a point is from the equator, 0° to 90°. **Longitude** tells you east–west: how many degrees it is from the prime meridian, 0° to 180°. Latitude is written first, so New York is 40.7° N, 74.0° W. Lines of latitude run across the map; lines of longitude run up and down. {#s0a .explain}

Both numbers are **angles** seen from Earth's centre, so they need nothing but the globe itself. All points with the same latitude form a circle parallel to the equator, called a **parallel**. A **meridian** is a half-circle from pole to pole. The starting one, the **prime meridian**, runs through Greenwich in London: people agreed on it, nature did not choose it. Think of latitude as "up–down" and longitude as "left–right", and you get a net much like a coordinate grid ([[coordinate-plane#step2|Coordinate plane: two numbers locate a point on a plane]]). For why maps in mainland China give coordinates that differ from GPS for the same place, see [[how-gps-finds-you#ch11|How Does GPS Work, chapter 11]]. {#s0e .explain}

::: html step0-2
c0a: "Globe: both angles measured from the centre"
c0b: "The same point on a latitude–longitude grid"
s0lgPar: "the point's parallel"
s0lgMer: "the point's meridian"
s0lgLatA: "latitude angle (from the equator)"
s0lgLonA: "longitude angle (from the prime meridian)"
s0lgRef: "equator and prime meridian"
pBeijing: "Beijing"
pLondon: "London"
pSydney: "Sydney"
pQuito: "Quito (just south of the equator)"
pPole: "North Pole"
latS: "Latitude φ"
lonS: "Longitude λ"
viewS: "Turn the globe (changes the view, not the point)"
:::

What to watch: drag only "Latitude" — the point slides along the cyan meridian, the orange wedge opens or closes, and the dot on the grid moves only up and down. Then drag only "Longitude" — the point travels round the orange parallel, the cyan wedge changes, and the grid dot moves only sideways. Finally drag "Turn the globe": the coordinates stay put; only your viewing direction changes. {#s0hint .hint i18n=text}

Examples of coordinates {#exh .sub tag=h3 i18n=text}

::: html step0-3
ex0a: "Place"
ex0b: "Latitude"
ex0c: "Longitude"
ex0d: "With signs"
ex1a: "Beijing"
ex1b: "39.9° N"
ex1c: "116.4° E"
ex1d: "39.9, 116.4"
ex2a: "New York"
ex2b: "40.7° N"
ex2c: "74.0° W"
ex2d: "40.7, −74.0"
ex3a: "Sydney"
ex3b: "33.9° S"
ex3c: "151.2° E"
ex3d: "−33.9, 151.2"
ex4a: "Rio de Janeiro"
ex4b: "22.9° S"
ex4c: "43.2° W"
ex4d: "−22.9, −43.2"
ex5a: "Singapore"
ex5b: "1.3° N"
ex5c: "103.8° E"
ex5d: "1.3, 103.8"
:::

A **negative latitude** means south of the equator, and a **negative longitude** means west of the prime meridian. Map software often uses signs instead of N, S, E and W. {#exp .explain}

Latitudes worth knowing {#kyh .sub tag=h3 i18n=text}

::: html step0-4
ky0a: "Line"
ky0b: "Latitude"
ky0c: "Why it matters"
ky1a: "Equator"
ky1b: "0°"
ky1c: "The longest parallel, about 40,030 km"
ky2a: "Tropics of Cancer and Capricorn"
ky2b: "about 23.4° N / S"
ky2c: "The farthest north and south the Sun can be straight overhead"
ky3a: "Arctic and Antarctic Circles"
ky3b: "about 66.6° N / S"
ky3c: "Beyond them the Sun stays up all day at least once a year"
ky4a: "Poles"
ky4b: "90° N / S"
ky4c: "All meridians meet; no longitude needed"
:::

The 23.4° comes from the tilt of the Earth’s axis; see [[seasons-orbit#step1|why there are seasons]]. {#kyp .explain}

::: strings
s0readout: "This point: {lat}, {lon}. {latMeaning}{lonMeaning}{back}"
s0latN: "Seen from the centre it is {v}° north of the equator; "
s0latS: "Seen from the centre it is {v}° south of the equator; "
s0lat0: "It sits on the equator (latitude 0°); "
s0lonE: "its meridian is {v}° east of the prime meridian."
s0lonW: "its meridian is {v}° west of the prime meridian."
s0lon0: "it sits on the prime meridian (longitude 0°)."
s0lon180: "it is on the 180° meridian — 180° whether you count east or west."
s0pole: "at a pole every meridian meets, so any longitude names the same point; a pole needs only its latitude."
s0noLon: "no longitude needed"
s0hidden: " (This globe is always seen from slightly north of the equator, so the South Pole stays hidden and shows as a dim dot.)"
s0back: " (The point has turned to the far side of the globe and shows as a dim dot. Drag \"Turn the globe\" to bring it back.)"
:::

## How do you read latitude and longitude on a globe? {#step6 h2=s1t pre=1}

::: strings
nav6: "Read a point"
:::

::: html step6-1
s1k: "Read it backwards"
:::

The globe above went from coordinates to a point — can you go from a point to coordinates? The yellow star on the globe is a city. Grid lines are 15° apart and every 30° line is numbered: numbers along the equator are longitudes (E east, W west), numbers along the middle vertical line are latitudes (N north, S south). Find which two parallels and which two meridians the star sits between, then estimate how far it is from each. Drag the two sliders to put the orange cross on the star and press "Check". The error is the shortest distance along the ground between the two points, in kilometres. {#s1e .explain}

::: html step6-2
c1: "Globe: which city is the star? (grid every 15°)"
s1lgStar: "star = the city to read"
s1lgGuess: "your estimate"
s1lgErr: "ground distance between them"
guessLat: "Your latitude reading"
guessLon: "Your longitude reading"
check: "Check"
nextCity: "Another city"
:::

Tip: grid lines are 15° apart, so "between 30°N and 45°N, nearer 30°N" is about 35°N. Longitude works the same way. A new city turns the globe roughly towards it, but never exactly. {#s1hint .hint i18n=text}

Degrees, minutes and seconds to decimals {#dmh .sub tag=h3 i18n=text}

One degree is 60 minutes (′) and one minute is 60 seconds (″). The Statue of Liberty is at 40°41′21″ N, 74°02′40″ W. In decimals: {#dmp .explain}

::: html step6-3
dm1: "Latitude: 40 + 41 ÷ 60 + 21 ÷ 3600 = 40 + 0.6833 + 0.0058 ≈ <b>40.689° N</b>"
dm2: "Longitude: 74 + 2 ÷ 60 + 40 ÷ 3600 = 74 + 0.0333 + 0.0111 ≈ <b>74.044° W</b>"
dm3: "West is negative, so in a map search you type <b>40.689, -74.044</b>"
:::

Enter latitude first, then longitude, and use a point, not a comma, for the decimals (<a class="xlink" href="https://support.google.com/maps/answer/18539" rel="noopener">Google Maps help</a>). For why angles are cut into sixties too, see [[why-an-hour-has-sixty-minutes#ch7|Why Are There 60 Minutes in an Hour?, chapter 7]]. {#dmq .explain}

::: strings
s1before: "Round {round}. Current estimate: {lat}, {lon}. Press \"Check\" when you are happy with it."
s1after: "Round {round}: it is {city}, {lat}, {lon}. Your estimate is {km} km away — {grade}"
s1far: " (Your cross is on the far side of the globe and shows dimly.)"
s1hist: "Rounds done: {n}. Errors: {list} km."
s1histNone: "Nothing checked yet."
f180: "180° longitude"
:::

## How far is one degree of latitude or longitude? {#step1 h2=s2t pre=1}

::: strings
nav1: "How long is 1°"
:::

::: html step1-1
s2k: "Not every degree is equal"
:::

How many kilometres apart are two places 1° of longitude apart, and does it depend on latitude? Slice the Earth and look from the side (the "side slice" panel): a parallel is a horizontal circle centred on the axis, and its radius is the horizontal distance from the axis to the surface. The larger the latitude φ, the closer the circle sits to the axis and the smaller its radius. The ratio of that radius to Earth's radius R = 6371 km depends only on φ; it is called the **cosine** of φ, written cos φ ([[trigonometry#step3|Trigonometry: cos is the horizontal part]]). So the parallel's radius is R·cos φ and its length is 2πR·cos φ; meridians cut it into 360 pieces, so 1° of longitude ≈ 111.2 × cos φ km. Meridians are different: each is half of a circle as large as the equator, so 1° of latitude along a meridian is about 111.2 km everywhere. {#s2e .explain}

::: html step1-2
c2a: "Side slice: radius of the parallel"
c2b: "Ground length of 1° of longitude (km)"
s2lgR: "Earth radius R"
s2lgr: "parallel radius R·cos φ"
s2lgCurve: "111.2 × cos φ"
s2lgRef: "length of 1° of latitude (constant)"
s2lgDot: "latitudes already visited"
lat2: "Latitude φ (north)"
:::

What to watch: drag "Latitude" from 0° to 90° — in the side slice the orange radius shortens, and on the length plot the dot slides down the curve, while the green dashed line (1° of latitude) never moves. Try 60°: 1° of longitude is exactly half its equator length. Singapore is near 1° N and Harbin near 46° N — visit both and compare. {#s2hint .hint i18n=text}

::: html step1-3
dg0a: "Latitude"
dg0b: "1° of longitude"
dg0c: "Share of the equator’s"
dg0d: "1° of latitude"
dg1a: "0°"
dg1b: "111.2 km"
dg1c: "100%"
dg1d: "111.2 km"
dg2a: "15°"
dg2b: "107.4 km"
dg2c: "97%"
dg2d: "111.2 km"
dg3a: "30°"
dg3b: "96.3 km"
dg3c: "87%"
dg3d: "111.2 km"
dg4a: "45°"
dg4b: "78.6 km"
dg4c: "71%"
dg4d: "111.2 km"
dg5a: "60°"
dg5b: "55.6 km"
dg5c: "50%"
dg5d: "111.2 km"
dg6a: "75°"
dg6b: "28.8 km"
dg6c: "26%"
dg6d: "111.2 km"
dg7a: "90°"
dg7b: "0 km"
dg7c: "0%"
dg7d: "111.2 km"
:::

These treat the Earth as a perfect sphere. One minute of latitude is about 1.85 km, which is where the nautical mile comes from, and one second is about 31 m. NOAA gives the same figures: about 111 km per degree, and about 56 km for a degree of longitude at 60° (<a class="xlink" href="https://oceanservice.noaa.gov/facts/latitude.html" rel="noopener">latitude</a>, <a class="xlink" href="https://oceanservice.noaa.gov/facts/longitude.html" rel="noopener">longitude</a>). {#dgp .explain}

::: strings
s2readout: "{at}: parallel radius = 6371 × cos {lat}° ≈ {r} km, once round ≈ {L} km. Going 1° of longitude east along it ≈ {k} km, {pct}% of the equator value; going 1° of latitude north along a meridian is still ≈ {kl} km."
s2pole: "90° N is the North Pole: the parallel shrinks to a point with radius 0, so 1° of longitude has length 0 — every meridian meets here. 1° of latitude along a meridian is still ≈ {kl} km."
:::

## Why do flat maps distort the world? {#step2 h2=s3t pre=1}

::: strings
nav2: "Flatten it"
:::

::: html step2-1
s3k: "Flatten the sphere"
:::

Parallels get shorter towards the poles, yet a rectangular map draws every parallel as long as the equator — where does the extra length come from? A rule for drawing the sphere on a flat sheet is a **projection**. Two are compared here. The **plate carrée** (equirectangular) map uses longitude and latitude directly as x and y, so parallels are evenly spaced. The **Mercator** map also spreads the parallels apart at high latitude by the same factor, so small shapes keep their form — which is why sailors liked it. The circles on the globe are all the same size on the ground (radius 800 km); see what they become on the map. Stretch = the circle's width (or height, or area) on the map ÷ the width (height, area) of the same circle at the equator; 1 means no distortion. The formulas in brackets are for a vanishingly small circle; an 800 km circle spans several degrees at high latitude, so the measured value comes out a little larger — by about 2–7% at 70° N. {#s3e .explain}

::: html step2-2
c3a: "Globe: every circle is the same size on the ground"
c3b: "Map: the same circles, as drawn"
s3lgMove: "movable circle (800 km)"
s3lgRef: "reference circles at 0°, 30°, 60°"
s3lgLand: "continents (rough hand-drawn outline)"
projPlate: "Plate carrée"
projMerc: "Mercator"
lat3: "Latitude of the orange circle"
:::

::: strings
s3readout: "{proj}, orange circle at {at}: east–west stretch ×{ew} (formula 1/cos φ = {few}), north–south ×{ns} (formula {fns}), area ×{area} (formula {farea}). {note}"
s3notePlate: "Only the width is stretched, so high-latitude circles become flat ellipses."
s3noteMerc: "Width and height stretch equally, so circles stay round — but their area grows even faster."
s3note0: "At the equator neither map distorts."
s3hint: "What to watch: with \"Plate carrée\" drag the latitude from 0° to 70° — the orange circle widens but keeps its height. Repeat with \"Mercator\": it stays round but grows. On the globe they are all the same size. Greenland sits near 72° N, where Mercator inflates area about {g}-fold — which is why it looks as big as Africa."
:::

Peel the Earth like an orange {#plh .sub tag=h3 i18n=text}

Start with the slider at the left end: the peel keeps every parallel at its true length, so its sides are curved. Now pull it into a rectangle. The three orange circles are equally large on the ground. What happens to each of them? {#plb .explain}

::: html step2-3
plAlt: "The Earth's grid changing from an orange-peel shape to a rectangle, with three circles of equal ground size"
plU: "Flatten: from peel to rectangle"
plLat: "Latitude of the circles"
:::

Every flat map trades off shape, area and distance. The peel keeps area but slants the shapes near its edges; the rectangle straightens the grid but makes the north and south too big. {#plz .explain}

::: strings
plRo: "Flattened {u}%, at {a}: lengths along the parallel are ×{k} and areas ×{k}. {n}"
plN0: "Areas are true. The middle circle is round, but the outer ones are slanted."
plN1: "The outer circles are still a little slanted, and all three are too wide."
plN2: "The slant is gone, but all three circles are too wide."
plNe: "At the equator nothing is stretched, whichever way you flatten."
:::

## Why does the shortest route look curved on a map? {#step3 h2=s4t pre=1}

::: strings
nav3: "Shortest route"
:::

::: html step3-1
s4k: "The shortest route"
:::

On a sphere, which path from A to B is shortest? On a plane it is a straight line; on a sphere it is an arc of a **great circle** — a circle whose centre is exactly Earth's centre, like the equator or any full meridian circle. Apart from the equator, parallels are not great circles: their centres sit on the axis, above or below Earth's centre. Put both cities at latitude φ, Δλ of longitude apart. Along the parallel the distance is R·cos φ × Δλ (Δλ in radians); along the great circle it comes from spherical trigonometry (the model uses the haversine formula). The great-circle route first bulges towards the pole and then comes back; on a plate carrée map it looks bent, yet it is the straight one. {#s4e .explain}

::: html step3-2
c4a: "Globe: two routes"
c4b: "The same two routes on a plate carrée map"
s4lgAlong: "along the parallel"
s4lgGreat: "great-circle route (shortest)"
s4lgEnds: "the two cities"
lat4: "Latitude of both cities φ"
dl4: "Longitude difference Δλ"
preset4: "≈ Madrid → Beijing (40° N, about 120° apart)"
:::

What to watch: keep the difference at 120° and drag latitude upwards — the further north, the larger the share the blue great circle saves, and the nearer its top comes to the pole. Then fix the latitude and drag the difference to 180°: the great circle goes straight over the North Pole. Only these two routes are compared; real flights also weigh winds, airspace and airports. {#s4hint .hint i18n=text}

Real distances between cities {#dsh .sub tag=h3 i18n=text}

::: html step3-3
ds0a: "Cities"
ds0b: "Great-circle distance"
ds0c: "Straight line on a plate carrée map"
ds0d: "Too long by"
ds1a: "London–New York"
ds1b: "5,573 km"
ds1c: "8,305 km"
ds1d: "49%"
ds2a: "Beijing–New York"
ds2b: "10,991 km"
ds2c: "21,172 km"
ds2d: "93%"
ds3a: "Singapore–Sydney"
ds3b: "6,305 km"
ds3c: "6,565 km"
ds3d: "4%"
ds4a: "Cape Town–Rio de Janeiro"
ds4b: "6,060 km"
ds4c: "6,958 km"
ds4d: "15%"
:::

The third column counts every degree on the map as 111.2 km. The farther from the equator and the bigger the longitude difference, the worse it gets. For Beijing–New York the straight line on this map runs across Eurasia and the Atlantic, while the real shortest route passes near the North Pole. {#dsp .explain}

Pick any two cities {#cth .sub tag=h3 i18n=text}

Pick two cities and compare the real route with the straight line on this map. {#ctb .explain}

::: html step3-4
ctAlt: "Map with two cities, the straight line between them and the great-circle route"
ctA: "From"
ctB: "To"
ctL1: "real shortest route"
ctL2: "straight line on this map"
:::

::: strings
ctRoSmall: "{a} → {b}: {g} km along the great circle. The straight line on the map would measure {f} km, less than 1% too much."
ctRo: "{a} → {b}: {g} km along the great circle. The straight line on the map would measure {f} km, {p}% too much."
ctWrap: "The real route leaves this map on one side and comes back on the other; the straight line goes the long way round."
ctSame: "Both cities are the same: the distance is 0 km."
cMadrid: "Madrid"
cHarbin: "Harbin"
:::

::: strings
s4pole: " On the flat map the pole is stretched into the whole top edge, so the route leaves at the top and comes back above the other city."
s4readout: "Latitude {lat}° N, {dl}° of longitude apart: along the parallel ≈ {along} km, along the great circle ≈ {great} km, saving {saved}%. The great circle bulges as far north as {top}° N."
s4zero: "Longitude difference 0°: the two points coincide, distance 0."
s4eq: "On the equator (φ = 0°) the parallel is itself a great circle; the two routes coincide and the saving is 0%."
:::

## Longitude and time: when it is noon in Beijing, what time is it in London and New York? {#step4 h2=s5t pre=1}

::: strings
nav4: "Longitude & time"
:::

::: html step4-1
s5k: "Longitude and time"
:::

Why can longitude be turned into time? Earth spins west to east, 360° in 24 hours — 15° per hour ([[day-night-rotation#step2|Day and night: one turn is one day]]). The meridian facing the Sun is the **noon meridian**: it is 12:00 there right now, and it moves 15° west every hour. Time counted so that 12:00 is when the Sun is highest is called **local solar time**: local solar time = UT + longitude ÷ 15 (east positive, west negative, in hours). UT, universal time, is the local solar time at 0° longitude. The dark half of the map is night, drawn for an equinox (the Sun over the equator, so day and night are split by two vertical lines). The law can also put the time on the clock an hour ahead; see [[why-we-change-the-clocks#ch1|Why Do We Change the Clocks?, chapter 1]]. Sailors worked out longitude from the time difference between two places; see [[how-sailors-found-longitude#ch2|How Did Sailors Find Longitude?, chapter 2]]. {#s5e .explain}

::: html step4-2
c5: "Plate carrée map: which meridian faces the Sun now?"
s5lgNoon: "noon meridian"
s5lgNight: "night (equinox day)"
s5lgSwept: "longitudes that have had noon this round"
s5lgCity: "cities (numbers in the table)"
utc5: "Universal time (local solar time at 0°)"
play5: "Play one day (24 h)"
noon5: "Back to noon in Beijing"
clear5: "Clear trace"
:::

::: strings
pause5: "Pause"
s5readout: "Universal time {utc}: the noon meridian is at {noon}. {prog}"
s5prog: "Longitudes that have had noon this round: {deg}°/360° (that is {h} hours of turning)."
s5progNone: "Press \"Play one day\" to start recording which longitudes have had noon."
s5row: "{n}. {city} ({lon}): local solar time {time}, {dn}"
s5hint: "What to watch: press \"Play one day\" — the orange noon line sweeps from right to left and the orange bar on top records which longitudes have already had noon; the cities' clocks all run together, but the gaps between them never change. Beijing is at 116.4° E and London near 0°: 116.4 ÷ 15 ≈ 7.8 hours apart. Everyday \"Beijing time\" is the local solar time of 120° E, fixed by the time zone; Beijing itself sits at 116.4° E, so its local solar time runs about {lag} minutes behind Beijing time. By the clock, noon in Beijing is 4:00 in London and 23:00 the day before in New York; in their summer time it is 5:00 and midnight."
:::

## Common questions about latitude and longitude {#step7 h2=s7t}

::: strings
nav7: "Q&A"
:::

Questions {#s7k .step-kicker i18n=text}

Which comes first, latitude or longitude? {#fq1 .sub tag=h3 i18n=text}

Latitude, then longitude, in everyday use and in map software. Alphabetical order is an easy reminder. Some data formats, such as GeoJSON, put longitude first, so check before copying numbers. {#fa1 .explain}

Which way do lines of latitude run? {#fq2 .sub tag=h3 i18n=text}

East–west, across the map. They are parallel to one another and get smaller toward the poles. Lines of longitude run north–south and meet at the poles. The confusing part is that a line of latitude is drawn across, yet the number it carries tells you how far north or south you are. {#fa2 .explain}

Where is the angle of latitude measured? {#fq3 .sub tag=h3 i18n=text}

At the Earth’s centre: one side of the angle points to the equator, the other to your position. You can estimate it at night: in the northern hemisphere the height of the North Star above the horizon is roughly your latitude. {#fa3 .explain}

How do I find the coordinates of a place? {#fq4 .sub tag=h3 i18n=text}

Press and hold a spot in a phone map app, or right-click it in Google Maps on a computer. The coordinates appear with latitude first. {#fa4 .explain}

Why does longitude go to 180° but latitude only to 90°? {#fq5 .sub tag=h3 i18n=text}

From the equator to a pole is a quarter turn, 90°. From the prime meridian to the far side of the Earth is half a turn, 180° either way. 180° E and 180° W are the same line, and the International Date Line roughly follows it. {#fa5 .explain}

## Summary {#step5 h2=s6t pre=1}

::: strings
nav5: "Summary"
:::

::: html step5-1
s6k: "Summary"
:::

::: html step5-2
s6fin: "<strong>Latitude</strong> is the angle from the equator and <strong>longitude</strong> the angle from the prime meridian, both seen from Earth's centre; together they pin down one point on the surface (a pole needs only its latitude). Because a parallel has radius R·cos φ, 1° of longitude shrinks with latitude while 1° of latitude stays about 111.2 km; that is also why flattening the globe into a rectangle must stretch high latitudes, and why the shortest route (a great circle) looks bent on a grid map. Earth turns 15° an hour, so every 15° of longitude is one hour of local solar time."
formula: "1° of longitude ≈ 111.2 × cos φ km\n1° of latitude ≈ 111.2 km\nlocal solar time = UT + longitude ÷ 15"
boundary: "Honest model notes: Earth is treated as a perfect sphere of radius 6,371 km (the real one is slightly flattened; its equatorial radius is about 21 km longer than its polar radius); city coordinates are given to about 0.1°; continent outlines are rough hand drawings for orientation only and never enter a calculation; the day–night map is drawn for an equinox only — on other days the boundary curves; time zones and daylight saving are human rules, not local solar time."
linksTitle: "Keep going"
lk1: "Coordinate plane: two numbers locate a point on a plane →"
lk2: "Trigonometry: why cos is \"the horizontal part\" →"
lk3: "Day and night: one turn of the Earth is one day →"
lk4: "Earth's orbit & the seasons: the tilted axis moves the overhead Sun between latitudes →"
:::

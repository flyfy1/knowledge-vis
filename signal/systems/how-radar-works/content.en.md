---
lang: en
title: How Does Radar Work? Echoes, Range, Speed and Rain · a hands-on essay
desc: Radar sends a short burst of radio waves and listens. The delay gives distance, the change in pitch gives speed. Weather, car and satellite radar, with 6 labs.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.km: {v} km
u.m: {v} m
u.ms: {v} m/s
u.mmh: {v} mm/h
u.dbz: {v} dBZ
u.db: {v} dB
u.pct: {v}%
u.per: {v} a second
u.times: {v} times
u.x: ×{v}
u.pulses: {v}
u.mhz: {v} MHz
u.cm: {v} cm
u.one: 1 in {v}
:::

# How Does Radar Work? Echoes, Range, Speed and Rain {#hero}

::: strings
kicker: Signals and systems · a hands-on essay
:::

The echo is weaker than the noise.<br>So how does radar know there is rain out there? {.sub}

**Radar sends out a short burst of radio waves and then listens. When the waves hit something, a little of them bounces back. How late the echo is tells you how far away the thing is. How much its frequency has changed tells you how fast it is approaching or leaving. How strong it is tells you, roughly, how big the thing is or how thick the rain.** Three things make this hard. Echoes fade extremely fast with distance and often sink below the noise. Seeing far and measuring fast get in each other's way. And a strong echo does not always mean heavy rain. Chapters 1 to 5 take these in turn. Chapters 6, 7 and 8 look at rain radar, car radar and radar on satellites. Chapter 9 asks who invented it, Chapter 10 whether it is dangerous, and Chapter 11 covers what is new and how to read a radar map. {.lead}

This essay was written by an AI. The numbers from the models are computed by the page itself, and the others were checked against the sources listed at the end. <span class="tag ob">Measured</span> marks an observation, <span class="tag mo">Modelled</span> the result of a calculation, and <span class="tag di">Disputed</span> means the experts disagree. Where the original page no longer opens, or refuses automated reading, and I read only an archived copy, the text says <span class="ab">archive copy</span>. The essay covers radar for weather, air traffic, cars and satellites. Military history appears only as history. Nothing here explains how to hide from radar, jam it or build a weapon system. {.note}

## How does radar work? {#ch1}

::: strings
toc: Send, then listen
:::

Shout, and wait for the echo. In each microsecond radio covers 150 m there and back, so the wait is the distance. {.law}

Shout across a valley, hear the echo a few seconds later, and you can work out how far the hill is ([[sound-waves#step4|the lesson on sound waves shows how]]). Radar does the same with radio waves instead of sound, and they are nearly 900,000 times faster. The word is short for "radio detection and ranging".

Radio travels at the speed of light, about 300 m in a microsecond (a millionth of a second). But the echo makes a **round trip**, so each extra microsecond of waiting means only 150 m more distance. The echo from an aircraft 100 km away takes {=ch1.us} microseconds, less than a thousandth of a second.

::: diagram dg-echo keys=dg.echo
cap: Fig. 1  Send one pulse, then listen. Time runs along the top scale; the lower scale turns it into distance. Both are to scale. The width of the pulse and the height of the echoes are schematic.
aria: A time axis. A tall pulse is sent at time zero. A small echo arrives after about 400 microseconds and a smaller one after about 667 microseconds, which correspond to 60 and 100 kilometres.
send: Sent
a: Echo
b: Weaker
t: Time (microseconds)
r: Distance (km)
:::

A radar spends most of its time listening, not sending. US weather radars send pulses that last 1.57 millionths of a second, about 1,300 of them a second. That adds up to a little over 7 seconds of sending in an hour. The other 59 minutes and 53 seconds are spent listening.

Where does the direction come from? The antenna gathers the waves into a beam, like a torch. Whichever way it is pointing when the echo arrives, that is where the target is. A bigger antenna or a shorter wavelength gives a narrower beam ([[what-travels-through-empty-space#ch11|this chapter explains why]]).

Airports use two radars stacked together. The **primary radar** listens for echoes from the aircraft itself and sees out to 60 nautical miles (about 111 km). The **secondary radar** does not rely on echoes. It asks a question, and a transponder on board answers with an identification code and the altitude. So the code and height on a controller's screen were not seen. The aircraft reported them.

All a radar knows is that something bounced the waves back. Aircraft, rain and mountains all do. Telling them apart takes the methods in the chapters that follow. {.take}

## Why does twice the distance leave only a sixteenth of the echo? {#ch2}

::: strings
toc: The fourth-power law
:::

The waves spread out on the way there and spread out again on the way back. For a small target such as an aircraft, twice the distance leaves 1/16 of the echo. For rain that fills the beam, it leaves 1/4. {.law}

Shine a torch at a road sign at night, then walk twice as far away. The sign gets much dimmer than you might expect. By the time the light reaches it, it has spread over four times the area, so only a quarter arrives. On the way back to your eye the light spreads again, and only a quarter of that arrives. A quarter of a quarter is a sixteenth.

::: diagram dg-spread keys=dg.spread
cap: Fig. 2  The waves spread out once each way. At twice the distance each leg delivers a quarter, and together they deliver 1/16. Schematic.
aria: In the top half, at distance one, the beam reaches the target and the echo returns to the radar. In the bottom half, at twice the distance, a quarter reaches the target and a quarter of that returns.
one: Distance 1: call the echo 1
two: Distance 2
go: Out: 1/4 arrives
back: Back: 1/4 of that
all: 1/4 × 1/4 = 1/16
:::

This is radar's **fourth-power law**. A signal that travels one way only, such as from a mast to your phone, follows a second-power law ([[what-travels-through-empty-space#ch9|the one-way sum is here]]). Rain is different again. The further away it is, the wider the beam and the more raindrops it takes in, which makes up for one of the two spreadings. So the echo falls only with the second power.

::: lab ch2-model
model.title: How an echo fades with distance
model.how: Drag the distance from 60 to 120 km and see how far "Echo ÷ noise" falls. Then raise the power to 16 times and see how much further the radar reaches. Finally switch to "Rain that fills the beam" and try again.
mode.lbl: Target
mode.pt: A small aircraft
mode.rain: Rain that fills the beam
ctl.r: Distance
ctl.p: Power sent
cv.aria: Distance across, and up the side how many times stronger than the noise the echo is, on a logarithmic scale. A falling line is the echo, a level line is the strength needed to see it clearly, and an upright line marks the current distance
cv.x: Distance (km, log scale)
cv.y: Echo ÷ noise (log scale)
cv.need: Needed to see clearly
cv.echo: Echo
read.s: Echo ÷ noise
read.h: Left at twice the distance
read.reach: Sees out to
read.q: Reach against power ×1
say.pt: At {r} km the echo from the small aircraft is {s} times the noise, clear enough to see. This much power reaches {d} km.
say.ptno: At {r} km the echo from the small aircraft is {s} times the noise, short of the 20 times needed. This much power reaches only {d} km.
say.rain: At {r} km the echo from the rain is {s} times the noise, clear enough to see. It falls with the second power, much more slowly than the aircraft's.
say.rainno: At {r} km the echo from the rain is {s} times the noise, short of the 20 times needed.
:::

Sixteen times the power only doubles the distance at which the radar can see the small aircraft, from {=ch2.reach} to {=ch2.reach16} km. **Power is an expensive way to buy distance.** Engineers would rather build a bigger antenna, or listen more than once, as in the next chapter.

Where do these numbers come from? The aircraft line uses an example from the free radar course of MIT Lincoln Laboratory: an airport radar with a peak power of 1.4 megawatts looks for a small aircraft 111 km away. One pulse gives an echo {=ch2.one} times the noise, and 21 pulses together give {=ch2.dwell} times. The page's formula gets the same answers <span class="tag mo">Modelled</span>. I read the lecture slides as an <span class="ab">archive copy</span>.

**Shape and material matter too.** How strongly something echoes is called its "radar cross-section", and it is not the same as its size. A flat plate facing the radar sends the waves straight back, like a mirror. Tilt it a little and most of them go somewhere else. Some materials turn part of the wave into heat, so less comes back. In physics, what people call "stealth" is these two things: changing the direction of the reflection and absorbing more of the wave. It makes the echo weaker. It does not make the object vanish.

The model assumes clear air, with no reflections from the ground and no loss in heavy rain. It also ignores the curve of the Earth. It may say that rain shows up beyond 1,000 km, but rain that far away is well below the beam (Chapter 6). The "20 times" line is my choice. I set the rain and aircraft lines equal at 50 km so that you can compare their slopes, not because real rain and real aircraft echo equally. {.take}

## How can radar hear an echo weaker than the noise? {#ch3}

::: strings
toc: Pulling echoes out of noise
:::

Listen to the same spot many times and add it all up. The echo is the same each time, so it keeps growing. The noise is different each time, so most of it cancels. {.law}

In a noisy restaurant you miss what a friend says the first time. By the fourth time you have it. The din was different each time, and the sentence was the same.

A radar sends more than one pulse in each direction. The airport radar in the last chapter hits an aircraft 21 times as its beam sweeps past. Line up those 21 echoes and add them, and the echo's amplitude becomes 21 times as large. The noise is sometimes plus and sometimes minus, so it grows only to √21, about 4.6 times. Measured as power, the echo's advantage over the noise goes up exactly 21 times.

::: diagram dg-sum keys=dg.sum
cap: Fig. 3  Sixteen arrows placed end to end. Top: echoes all point the same way and get far. Bottom: noise points a different way each time and wanders, getting on average √16 = 4 steps away. This is one random run.
aria: At the top, sixteen arrows pointing the same way form a long straight line. Below, sixteen arrows of the same length point in different directions and form a tangle that ends near where it began.
sig: Echo: 16 steps get 16 away
noise: Noise: 16 steps get about 4 away
:::

After adding, the radar has to draw a line: anything above it counts as "something is there". Set the line too low and noise will pass for a target, which is a **false alarm**. Set it too high and real targets are missed. This is the old problem of [[signal-detection#step3|signal detection theory]].

::: lab ch3-model
model.title: Add up echoes until they show
model.how: Of 120 distance cells, only one hides a target (marked with a small triangle). Set "Pulses added" to 1, then raise it step by step. Next change the false-alarm setting and see how the line moves. Each press of "Listen again" brings fresh noise.
again: Listen again
ctl.n: Pulses added
ctl.s: One echo ÷ noise
ctl.f: False alarm, per cell
cv.aria: 120 distance cells across, and the strength after adding up the side. A dashed level line is the decision line, cells above it change colour, and a small triangle marks where the target really is
cv.x: Distance cell
cv.y: Strength (mean noise = 1)
cv.line: Decision line
cv.real: Target is here
read.t: After adding, echo ÷ noise
read.p: Chance of finding it
read.f: Chance of a false alarm per round
read.w: False alarms this round
say.hit: Found this round, with no false alarms. At these settings the chance of finding it is {p}% per round.
say.hitw: Found this round, but noise crossed the line too (false alarms: {w}). The radar cannot tell which one is real.
say.miss: Not found this round: the target's cell stayed below the line. At these settings the chance of finding it is {p}% per round.
say.missw: Worse this round: the real target was missed, and noise crossed the line instead (false alarms: {w}).
:::

By default, one echo has about a sixth of the power of the noise (−8 dB). Add 64 of them and the chance of finding the target is {=ch3.p64}%. Add 256 and it is above 99.9%. So why not keep adding for ever? Because it takes time. The antenna has to keep pointing the same way, and meanwhile the target moves and the clouds change.

This is not quite how [[how-gps-finds-you#ch3|a phone finds a satellite's signal]]. The phone slides along one known code until it lines up. Here we add many echoes from the same place. Real radars do both, and the next chapter is about the sliding kind.

The model assumes a target that stands still, echoes that are identical every time and noise that is purely random. Real targets move, and raindrops shuffle about. Weather radars therefore average the power of the echoes instead. That improves things more slowly, but for the same reason. {.take}

## How does radar separate two targets that are close together? {#ch4}

::: strings
toc: Short, long and swept pulses
:::

What sets the detail is how wide a band of frequencies the pulse covers, not how short it is. Make a long pulse slide from low to high, and it can be both loud and sharp. {.law}

Give a long shout in a valley, and the echoes from the near and far slopes blur together. Clap once and you hear two clear echoes. But a clap is not loud, and from far away you hear nothing.

Radar has the same problem. A pulse of 1 microsecond makes an echo 150 m deep, and two targets closer than that blur into one. A shorter pulse separates them, but it carries less energy, and as the last chapter showed, that makes it harder to hear.

The way out is a **swept pulse**, which engineers call a chirp because it sounds like a bird. While sending, the radar slides the frequency from low to high. On receiving, it lines the echo up with a copy of the same slide, [[convolution#step3|moving one over the other and measuring the overlap]]. Only when they match exactly do all the frequencies add. A little off, and they cancel. So a pulse 10 microseconds long gets squeezed into one thin spike.

::: diagram dg-chirp keys=dg.chirp
cap: Fig. 4  Pulse compression. On the left, what is sent: long and even, with rising frequency. On the right, after lining up and adding: a thin spike with small side lobes. The right side is computed for 10 microseconds and 2 MHz; the left is schematic.
aria: On the left a waveform that gets denser from left to right; an arrow in the middle; on the right a narrow tall spike with smaller and smaller side lobes.
a: Sent: denser and denser
b: After lining up
side: Side lobes
:::

::: lab ch4-model
model.title: Two targets, three kinds of pulse
model.how: The two targets are equally strong. The long pulse you start with blurs them together. Try "Short", then "Long, swept", and watch "Energy sent". Then change the gap and the width of the sweep, and find where the two only just come apart.
mode.lbl: Pulse
mode.long: Long, 10 µs
mode.short: Short, 1 µs
mode.sweep: Long, swept
ctl.d: Gap between targets
ctl.b: Width of the sweep
cv.aria: Distance across, receiver output up. A gold line is the output for both targets together, two thin lines are each on its own, and two small triangles mark where the targets really are
cv.x: Relative distance (m)
cv.y: Receiver output
cv.sum: Together
cv.one: Each on its own
read.res: Resolution
read.e: Energy sent
read.v: Valley ÷ peak
say.merged: With a gap of {d} m it looks like one target. This pulse resolves {r} m.
say.just: With a gap of {d} m there is a shallow dip in the middle, just enough to see that there are two.
say.clear: With a gap of {d} m there are clearly two. This pulse resolves {r} m.
say.side: With a gap of {d} m there are clearly two. The small bumps around them are side lobes, not targets, and a weak target could hide under them.
:::

**Resolution = speed of light ÷ (2 × width of the band).** One megahertz gives about 150 m, five give about {=ch4.r5} m. The swept pulse carries ten times the energy of the short one and still sees finer detail. US weather radars use a plain pulse of 1.57 microseconds, which gives {=ch4.nws} m. Rain needs nothing finer.

The price is the side lobes. The largest is about a fifth as high as the main peak (some 13 dB down in power), so a strong target's side lobes can drown a weak neighbour. Real receivers press them down, which widens the main peak a little. The receiver must also let a wide enough band through, or the spike gets fat again ([[frequency-response|what frequency response means]]).

In the model the two echoes are a quarter of a cycle apart, so their powers simply add. In reality that depends on the gap down to the millimetre. Sometimes the echoes reinforce each other and sometimes they cancel, so near the limit of resolution the result varies. The receiver here has no noise, and the targets do not move. {.take}

## How does radar measure speed, and why can't it see far and fast at once? {#ch5}

::: strings
toc: Far or fast
:::

Speed comes from the pitch of the echo. Measuring high speeds takes pulses close together. But when they are close together, the next one leaves before the distant echo of the last one is back. {.law}

An ambulance siren sounds higher as it comes towards you, and echoes behave the same way. A car driving towards the radar squeezes the waves it sends back. A police speed gun sends 24.15 GHz. From a car approaching at 30 m/s (67 mph) the echo comes back about 4,830 Hz higher. The formula and its derivation are in [[doppler-effect#step7|the lesson on the Doppler effect]]. Only motion along the beam counts. A car driving straight across it causes no change at all.

A weather radar's pulse is too short to hear such a small change of pitch in it. So the radar compares the echoes of two pulses in a row and asks how far the wave has shifted between them. Each quarter of a wavelength that the drops move closer takes half a wavelength off the round trip. **If they move more than a quarter of a wavelength between pulses, the radar can no longer tell forwards from backwards.** Wheels that seem to turn backwards on film are the same effect ([[sampling#step2|the lesson on sampling shows how the folding works]]).

::: diagram dg-fold keys=dg.fold
cap: Fig. 5  When pulses come too close together, a distant echo of pulse 1 arrives after pulse 2 has gone. The radar takes it for an echo of pulse 2 and draws the target too near. Schematic.
aria: Two pulses on a time axis. The distant echo of the first arrives after the second has been sent; counted from the second pulse, the distance comes out too short.
p1: Pulse 1
p2: Pulse 2
echo: Echo of pulse 1
real: The real wait
think: What the radar thinks
:::

::: lab ch5-model
model.title: Choose a pulse rate
model.how: The open circle is where the storm really is and how fast it moves. The filled one is what the radar shows. Inside the box the radar cannot go wrong. Drag the pulse rate from low to high and watch the box change shape. Then drag the distance to 200 km and see where the filled circle goes.
mode.lbl: Wavelength
mode.s: 10 cm
mode.x: 3.2 cm
ctl.p: Pulse rate
ctl.r: True distance
ctl.v: True speed (+ = approaching)
cv.aria: Distance across, speed up. A rectangle marks the range where the radar cannot go wrong; an open circle is the true value and a filled circle is what the radar shows
cv.x: Distance (km)
cv.y: Speed (m/s, + = approaching)
cv.box: Safe
cv.true: True
cv.show: Shown
read.r: Furthest
read.v: Fastest
read.sr: Distance shown
read.sv: Speed shown
say.ok: Distance and speed are both shown correctly.
say.far: Too far: by the time the echo is back, another pulse has gone out, and the radar draws the storm at {r} km.
say.fast: Too fast: the speed is folded and shown as {v} m/s.
say.fastflip: Too fast: the speed is folded and shown as {v} m/s. Even the direction is wrong.
say.both: Both are wrong: the radar shows {r} km and {v} m/s.
:::

Greatest distance × greatest speed = speed of light × wavelength ÷ 8. Once you pick the wavelength, that product is fixed. The box keeps its area and can only get longer or taller. The US National Weather Service gives two settings that show it. At about 320 pulses a second the radar sees about 467 km (290 miles) but can only sort out speeds up to 29 km/h (18 mph). At about 1,300 a second it manages 114 km/h (71 mph) but sees only about 116 km (72 miles). For a wavelength of 10 cm the page gets {=ch5.lowr} km and {=ch5.lowv} km/h, and {=ch5.highr} km and {=ch5.highv} km/h.

Meteorologists call this the **Doppler dilemma**: no single pulse rate is best for both. Their radars get round it by scanning the lowest angles twice, once for distance and once for speed. Software then unfolds the speeds.

The model has one fixed pulse rate and one target. Real radars mix several rates to catch the folding. But where the wind in a storm changes very abruptly, the software can still unfold it wrongly. {.take}

## How does weather radar measure rain, and why is it often wrong? {#ch6}

::: strings
toc: From echo to rainfall
:::

Radar measures echoes, not rain. Big drops echo out of all proportion, so one echo strength can mean amounts of rain that differ several times over. {.law}

Could you guess how many people are in a crowd from the total area of their shadows? Not if a few giants are among them.

Raindrops are much smaller than the radar's wavelength. For things that small, the echo grows with the **sixth power of the diameter**. One drop 2 mm across echoes as strongly as 64 drops of 1 mm, but holds only as much water as 8 of them.

::: diagram dg-drops keys=dg.drops
cap: Fig. 6  The two sides echo equally strongly, but one holds eight times as much water. Drop sizes are to scale.
aria: On the left is one large raindrop, 2 millimetres across. On the right are 64 small drops of 1 millimetre. The echoes are equal, but there is eight times as much water on the right.
a: 1 drop, 2 mm
b: 64 drops, 1 mm
same: Equal echoes
w: 8 times the water on the right
:::

Echo strength is given in **dBZ**. Every 10 more means an echo ten times as strong. Getting from dBZ to rainfall takes a rule of thumb. In 1948 J. S. Marshall and W. McK. Palmer published how raindrop sizes are distributed. The US National Weather Service calls **Z = 200 × R^1.6** the Marshall–Palmer relationship and used it for its older radars. (I have seen only the catalogue entry for the paper itself.) Z is the echo strength and R the rain per hour. Today's US network uses 300 and 1.4 by default, and forecasters can switch to 250 and 1.2 for tropical downpours.

::: lab ch6-model
model.title: One echo, how much rain?
model.how: Drag the echo strength and see how far apart the three formulas are. Then set "Extra echo from melting snow" to between 5 and 10 dB and see how much it inflates the estimate.
ctl.z: Echo from the rain itself
ctl.b: Extra echo from melting snow
cv.aria: Echo strength in dBZ across, rain per hour up the side on a logarithmic scale. Three rising lines are the three formulas, and an upright line is what the radar reads
cv.x: Echo strength (dBZ)
cv.y: Rain (mm/h, log scale)
cv.mp: 200, 1.6
cv.conv: 300, 1.4
cv.trop: 250, 1.2
read.mp: Marshall–Palmer
read.conv: US default
read.trop: Tropical
read.k: Largest ÷ smallest
read.up: Melting snow inflates the default
say.plain: The radar reads {z} dBZ. The three formulas give {a} to {b} mm/h, {k} times apart, and the echo itself does not say which to use.
say.bright: The radar reads {z} dBZ, of which {x} dB comes from melting snow. That makes the default estimate {u} times too large.
say.hail: The radar reads {z} dBZ. An echo this strong may contain hail, and a formula made for rain then gives alarming figures.
:::

At 40 dBZ the three formulas give {=ch6.a40}, {=ch6.b40} and {=ch6.c40} mm/h. At 50 dBZ they give {=ch6.a50}, {=ch6.b50} and {=ch6.c50}. The conversion table published by the National Weather Service follows the first of them, with 12 mm/h (0.45 inches) at 40 dBZ and 47 mm/h (1.9 inches) at 50. **So read radar rainfall as a rough class, not as a measuring cup.** Changing the formula alone can change the answer two or three times over.

The choice of formula is not even the biggest problem. According to a review by S. Hunter that the Weather Service has published, the largest errors often come from something else: **the beam passes over the top of the rain.**

::: diagram dg-beam keys=dg.beam
cap: Fig. 7  How high a beam about 1 degree wide is when it is tilted up by 0.5 degrees. The ground is drawn flat, so the beam seems to bend up; really it is the ground that curves away. The heights are computed and drawn to scale, stretched about 20 times.
aria: Distance to 230 kilometres across, height to 8 kilometres up. The middle of the beam is about 1.5 kilometres up at 100 kilometres and about 4.1 at 200, and it gets wider and wider. Low rain lies along the ground, and far away the beam is entirely above it.
x: Distance from radar (km)
y: Height (km)
beam: Beam
low: Low rain: missed far away
:::

The ground curves and the beam is nearly straight, so the further out it goes, the higher it is. The middle of the beam is {=ch6.h100} km up at a distance of 100 km (62 miles), and {=ch6.h200} km up at 200 km. Winter rain and snow often fall from low clouds, which a distant radar misses altogether. When the beam cuts through the layer where snowflakes are melting, the opposite happens. Wet flakes echo very strongly and add 5 to 10 dB, so rainfall can be overestimated up to five times. Rain may also evaporate on the way down or be blown somewhere else.

So weather services use rain gauges on the ground to correct the radar. Radar sees where the rain is and which way it is going; a gauge knows how much came down. You need both. **A radar map is not a warning in itself: whether there is danger is for your national weather service to judge and announce.** How forecast models take in such data is in [[how-weather-is-forecast#ch4|another essay]].

The figure assumes standard air and uses 4/3 of the Earth's radius. At a tilt of 0.48 degrees and a distance of 60 km it differs by about 25 m from the height table of the National Weather Service's radar centre. That table assumes that the beam bends less, so the gap grows with distance. On nights when the air near the ground is colder than the air above, the beam can bend down further and even hit the ground, and the map then shows "rain" that is not there. {.take}

## How does radar work in cars, and are parking sensors radar? {#ch7}

::: strings
toc: Radar in cars
:::

Cars keep their distance with a radar that sends a sweeping tone all the time and listens for how far the echo lags behind in pitch. The beeping when you reverse is usually not radar but ultrasound. {.law}

Two people sing the same steadily rising slide, one starting a little late. At any moment they are the same interval apart. The later the second one starts, the wider the interval.

Car radar works like that. It is called **frequency-modulated continuous wave**, or FMCW. Instead of short pulses it sends slide after slide, each starting at 77 GHz and rising by 4 GHz in 40 microseconds. The echo arrives a little late. Mixed with what is being sent at that moment, it leaves a steady difference tone. The higher that tone, the further away the target.

::: diagram dg-fmcw keys=dg.fmcw
cap: Fig. 8  The slide being sent and the echo that arrives late. Read vertically, they are always the same frequency apart, and that gap is the distance. Schematic; the delay is greatly enlarged.
aria: Two parallel rising lines. Gold is the signal sent, cyan the echo that arrives a little later. The vertical gap between them is the same everywhere.
out: Sent
in: Echo
gap: Gap = distance
f: Frequency
t: Time
:::

With these figures, taken from a public paper by Texas Instruments, a car 50 m ahead leaves a tone of {=ch7.tone} MHz. Several cars leave several tones at once. A [[fourier#step5|Fourier transform]] separates them, and each peak is one car. By the formula in Chapter 4, a sweep of 4 GHz can separate things {=ch7.res} cm apart. A band this wide is much easier to find at millimetre wavelengths.

Speed again comes from how much the wave shifts between one slide and the next. The wavelength is only about {=ch7.lam} mm, so even tiny movements show. The price is the one from Chapter 5: with a slide every 40 microseconds, speeds above {=ch7.v} m/s fold over, so real sensors vary their pattern. Direction comes from a few small antennas side by side. The echo reaches each at a slightly different moment, and that gives the angle.

Bosch, a large supplier, makes car radars that work between 76 and 81 GHz and states ranges of 300 m or more, depending on the model. Radar brings its own waves, so it works in the dark. It also measures speed directly, while a camera has to compare one picture with the next.

**Its weak points come from the same physics.** A car stopped in your lane, a road sign, a manhole cover and a bridge all approach you at almost the same speed, so speed alone can hardly tell them apart. The antennas are also only a few centimetres wide, so the angle is coarser than a camera's. A review from 2023 lists the same weak points: low angular resolution, trouble with obstacles that stand still, and strong echoes from metal such as manhole covers. Newer sensors do better, but it still helps to combine radar with a camera. And driver assistance is not self-driving: the driver still has to watch the road.

**Parking sensors** are usually a few ultrasonic sensors in the bumper that send sound too high to hear. The idea is the same, waiting for an echo. Sound is slow, which suits distances of a few metres. ([[how-we-see-inside-the-body#ch3|Ultrasound scans]] in hospital wait for echoes too.)

The figures above are a chip maker's example, not the specification of any car. On a real road other cars' radars are sending as well and can interfere, and designers have to allow for that. {.take}

## How can a satellite see the ground move by centimetres? {#ch8}

::: strings
toc: Measuring the ground from space
:::

The satellite keeps sending as it flies. Put the echoes from along the way together, and it is as if it had an antenna kilometres long. Take a second picture days later and compare the rhythm of the echoes, and you can see the ground move by centimetres. {.law}

Europe's Sentinel-1 satellites fly at 693 km. Their antenna is 12.3 m long and their wavelength about 5.55 cm. Looking down at a slant, they are about 880 km from the ground they see, and by then the beam is already about {=ch8.real} km wide. On its own that gives only a blurred view.

**Synthetic aperture radar** (SAR) makes use of the flight. A house stays in the beam for a while, so the satellite hears its echo from many positions. Line those echoes up according to the path each one took, add them, and the effect is that of an antenna as long as the stretch flown. This lets Sentinel-1 make out things 5 by 20 m in size across a strip 250 km wide. Radio does not mind the dark, and it passes through cloud.

::: diagram dg-sar keys=dg.sar
cap: Fig. 9  A synthetic aperture. The satellite hears the echo of one house from many positions. Lined up and added, they act like one very long antenna. Schematic, not to scale.
aria: A satellite flies along a horizontal line. From five positions a line runs down to the same house on the ground. A bracket above marks the long antenna they make together.
long: Together: a "long antenna"
sat: Satellite flying
house: The same house
:::

**Now go one step further and compare two pictures.** If the ground has come a little closer to the satellite, the round trip is shorter by twice that amount, and the rhythm of the echo shifts. Half a wavelength closer, {=ch8.half} cm, is exactly one full turn. Give each turn one run through the colours and you have an **interferogram**: for every run of colours you count, the ground has moved {=ch8.half} cm along the line of sight. This is called InSAR, interferometric synthetic aperture radar.

Here is a real one. On 4 and 5 July 2019, earthquakes of magnitude 6.4 and 7.1 struck near Ridgecrest in California. Sentinel-1 took one picture on 4 July, before the first of them, and another on 10 July <span class="tag ob">Measured</span>.

::: lab ch8-model
model.title: Count the fringes of an earthquake
model.how: The white line runs from the left edge to the gold dot. Drag the dot to the right, count how many runs of colour the line crosses, and check against the reading. Then switch to "Nearer or further" to see which side moved towards the satellite.
mode.lbl: Colours
mode.c: One run = 2.8 cm
mode.l: One run = 12 cm
mode.d: Nearer or further
ctl.x: Position of the dot
cv.aria: A map of ground movement near Ridgecrest, California, about 81 by 78 kilometres. A broken zone runs from northwest to southeast, with dense nested coloured fringes on both sides. A horizontal white line joins the left edge to a gold dot that can be moved
cv.km: 20 km
cv.near: Nearer
cv.far: Further
read.d: Dot to left edge
read.n: Fringes crossed
read.m: Moved along the line of sight
say.up: From the left edge to the dot there are {n} runs of colour, {w} cm each. Compared with the left edge, the ground moved {m} cm towards the satellite.
say.down: From the left edge to the dot there are {n} runs of colour, {w} cm each. Compared with the left edge, the ground moved {m} cm away from the satellite.
say.flat: Almost no net movement up to here, less than half a run. Far from the fault, small ripples like these are mostly water vapour in the air.
say.none: The dot is on grey, where there is no usable data: the ground broke up so badly that the two pictures no longer match.
say.across: The line has crossed the grey broken zone. The fringes stop there, so you cannot simply go on counting. The processing software gives a difference of {m} cm, but treat it with care.
:::

Drag to the middle of the densest rings and there are about {=ch8.n} runs of colour from the left edge, or about {=ch8.mm} cm. **Counting colours has measured a shift of more than half a metre from nearly 700 km up.** A group at the University of California San Diego processed the same pair of pictures with different software. I compared the two point by point. I first matched their zero points and a difference in scale of about 1%, and left out the roughly 1% of points that were more than 6 cm apart. The rest typically differ by a few millimetres. From the left edge to the densest rings, their result is about 63 cm. That checks the processing, not the effect of the air, because both used the same two pictures. The second colouring supposes a wavelength of 24 cm (L-band). It has far fewer fringes, which are harder to miscount, but it hides small movements.

It has limits, and they matter:
- **One direction only.** It measures only movement towards or away from the satellite. Movement due north or south hardly shows. You need several orbits to build up the full picture. {#l1}
- **Relative only.** Every number is a comparison with another point in the picture, not an absolute height. {#l2}
- **Air can pass for movement.** Water vapour differs from day to day and shifts the rhythm a little too. The ripples of a centimetre or two far from the fault are probably mostly that. {#l3}
- **It fails where the ground changes.** Crops grow, snow falls, ground breaks up, and the two pictures no longer match. {#l4}
- **It does not predict earthquakes.** It measures movement that has already happened. For plates and faults, see [[plate-tectonics|the lesson on plate tectonics]]. {#l5}

I reduced the data to cells of about 500 m and the page redraws the fringes from those, so detail near the broken zone is lost. Two large earthquakes and many aftershocks fell between the two pictures, and the map shows them all added together. {.take}

::: html credit
text: Data: LiCSAR contains modified Copernicus Sentinel data 2019, analysed by the Centre for the Observation and Modelling of Earthquakes, Volcanoes and Tectonics (COMET). LiCSAR uses JASMIN, the UK’s collaborative data analysis environment (<a href="http://jasmin.ac.uk" rel="noopener">jasmin.ac.uk</a>). Citation: Lazecky, M.; Maghsoudi, Y. (2022): LiCSAR interferometry products. NERC EDS Centre for Environmental Data Analysis, 24 December 2026, <a href="https://catalogue.ceda.ac.uk/uuid/52cda2e0e6c04272ae15ac836c1e8493" rel="noopener">CEDA catalogue</a>. Licence: <a href="https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/" rel="noopener">UK Open Government Licence v3</a>. Changes made for this page: cropped, reduced in resolution, unreliable cells near the rupture removed, and phase converted to millimetres.
:::

## Who invented radar? {#ch9}

::: strings
toc: Who invented radar
:::

No one person. In 1904 a device could already detect ships by their echo. Thirty years later several countries, at about the same time and in secret from one another, built radar that could measure distance. {.law}

When all the parts are lying on the table, several people often put them together at once. That is what happened with radar.

::: diagram dg-time keys=dg.time
cap: Fig. 10  Some dates on record. Only those for which I found a source, not a complete list.
aria: A timeline from top to bottom. 1904, Cologne, Hülsmeyer. 1922, Washington, Taylor and Young. 1930, Young and Hyland. December 1934, Page and Young. February 1935, Daventry, Watson-Watt and Wilkins.
a: 1904  Cologne: Hülsmeyer
a2: Rings when a ship echoes; no range
b: 1922  Washington: Taylor and Young
b2: Passing ships disturb a signal
c: 1930  Washington: Young and Hyland
c2: So do aircraft overhead
d: December 1934  Page and Young
d2: Aircraft detected with pulses
e: February 1935  England: Wilkins
e2: Aircraft at 8 miles; Watson-Watt led
:::

**On 17 May 1904** a German, Christian Hülsmeyer, demonstrated his "Telemobiloskop" in Cologne. It rang a bell when a barge passed at a distance of several hundred metres. A plaque put up in 2019 by the engineers' association IEEE calls it "a predecessor of radar". <span class="tag di">Disputed</span> Whether it counts as radar depends on your definition. It knew that a ship was there, but not how far away.

**In the United States**, Albert Hoyt Taylor and Leo Young of the Navy noticed in 1922 that passing ships disturbed a radio signal <span class="ab">archive copy</span>. In 1930 Young and Lawrence Hyland found that aircraft did too. In 1934 Young suggested sending pulses instead. That December Robert Page used them to track an aircraft flying up and down the Potomac River, out to about a mile (1.6 km). The signal was so faint that it could hardly be made out, but it showed that the idea worked.

**In Britain**, the Air Ministry wanted to know whether radio waves could damage an aircraft. Robert Watson-Watt and his colleague Arnold Wilkins worked out that they could not, and proposed using them to detect aircraft instead. On 26 February 1935 they borrowed the BBC's short-wave transmitter at Daventry and saw the echo of an aircraft about 8 miles (13 km) away. It was Wilkins who did the sums and ran the equipment.

Germany and other countries were doing the same work in the mid-1930s. **Even the key part that made radar small occurred to more than one person.** A small antenna needs a short wavelength, and enough power to go with it. In February 1940 John Randall and Henry Boot in Birmingham, England, had a prototype cavity magnetron that gave 400 watts at a wavelength of 9.8 cm. They thought theirs was the first. In fact Arthur Samuel of Bell Telephone Laboratories in the US had applied for a patent on one with four cavities in 1934. N. F. Alekseev and D. D. Malairov in the Soviet Union had a working one with several cavities in 1937, and Japan had one with eight by 1939. Flaws or circumstances kept each of these from catching on.

**War made radar grow very fast, and many people paid for it.** Many of the operators at the stations along the British coast, known as Chain Home, were women of the Women's Auxiliary Air Force. On 18 August 1940 the station at Poling was bombed. Avis Joan Hearn stayed at the plotting and telephone switchboard and kept passing on the plots until the lines were cut. She was awarded the Military Medal.

**Two women physicists helped turn radar towards the sky.** Ruby Payne-Scott joined Australia's radar laboratory in 1941, and after the war she helped discover several types of radio burst from the Sun. In 1950 the laboratory learned that she had been married for years and cut her back to a temporary post. She resigned the next year, when she was expecting a child. Elizabeth Alexander led a research section at New Zealand's radar laboratory. In March and April 1945, operators at a New Zealand air force radar station on Norfolk Island picked up a signal they could not explain. She investigated it for the rest of the year and wrote several reports: it came from the Sun. Part of radio astronomy grew out of what radar operators had called interference.

I have written only about people for whom I found a source. The Soviet Union, Japan, France, the Netherlands and Italy often appear on lists of countries that had radar at the time, but I did not read good source material on them, so I leave it there. {.take}

## Is radar radiation dangerous? {#ch10}

::: strings
toc: Is radar dangerous?
:::

Radar uses radiofrequency waves. Like those of mobile phones they are non-ionising, which means that they do not break chemical bonds directly. The proven effect is heating, and that takes strong fields. The international limits are based on it. {.law}

Stand close to a campfire and it burns. A few steps back it is only warm. Radar waves weaken with distance too, and they are gathered into one beam.

A single photon of radio waves has tens of thousands of times less energy, or less still, than it takes to knock an electron loose ([[what-travels-through-empty-space#ch7|this chapter does the sum and gives the limits for phones]]). Below I only report what international bodies say, with the dates:

- **World Health Organization (WHO), Fact Sheet 226, "Radars and human health", June 1999.** <span class="ab">Archive copy</span> Radiofrequency fields that enter the body "produce heating due to energy absorption". Levels from radars in places open to the public are "at least 1,000 times below the limits for continuous public exposure allowed by the ICNIRP guidelines". In normal operation, air traffic and weather radars "pose no hazard to the general public" (weather: "no hazards"), and hand-held speed radars send only a few milliwatts. It finds "no convincing scientific evidence" that such fields induce or promote cancer, and adds that "further studies are necessary". It covers radars from 300 MHz to 15 GHz, so not the 77 GHz radars in cars. {#w1}
- **WHO, questions and answers on electromagnetic fields, August 2016.** "To date, no adverse health effects from low level, long-term exposure to radiofrequency or power frequency fields have been confirmed, but scientists are actively continuing to research this area." **International Agency for Research on Cancer (IARC), May 2011.** It classed radiofrequency fields as "possibly carcinogenic to humans" (Group 2B), based on an increased risk of glioma, a type of brain cancer, associated with wireless phone use. {#w2}
- **International Commission on Non-Ionizing Radiation Protection (ICNIRP), 2020 guidelines and web page.** It says that "the only substantiated effect of RF EMF exposure relevant to human health and safety is heating of exposed tissue". The guidelines find no evidence that continuous and pulsed waves act differently on the body, so in theory they treat them alike. They do, however, set extra limits for brief exposures of under 6 minutes. They run up to 300 GHz, so they include car radar. {#w3}

Radar differs from a phone in two ways. Its pulses are very short: the weather radar in Chapter 1 sends for only about one five-hundredth of the time, so its average power is only about one five-hundredth of its peak. And its beam is narrow, usually high up and turning. (That is my own calculation, not a statement by the bodies above.)

<strong>Up close, a powerful radar really can injure people.</strong> That is why there are fences, warning signs and safety switches. If you see those signs, stay out.

The WHO's sheet on radar is more than twenty years old. In December 2026 I could not open it on the WHO's site, and I did not find a newer one devoted to radar. The WHO is working on a new health risk assessment of radiofrequency fields. In December 2026 I found no result, and there is argument over the reviews written for it. This chapter reports what the bodies say. It is not medical or safety advice. For people with a pacemaker or similar device who work close to radars, the WHO suggests asking the maker of the device. {.take}

## What is next for radar, and how do you read a radar map? {#ch11}

::: strings
toc: What's new, and reading a radar map
:::

Antennas stop turning and electronics points the beam. One set of equipment does several jobs. And when you look at a radar map, ask three things first: how far, how strong, how long ago. {.law}

A turning dish scans circle by circle and needs several minutes for the whole sky. A tornado does not wait that long. A **phased array** radar puts very many small antennas on a flat panel and lets each send a tiny moment apart, so that the waves reinforce one another in one chosen direction ([[what-travels-through-empty-space#ch11|a figure here shows the steering]], and [[how-noise-cancelling-works#ch1|the essay on noise cancelling shows how waves cancel]]). Change those moments and the beam points elsewhere at once, so the radar can look more often where the storm is.

- **Weather.** The US National Severe Storms Laboratory says a phased array can scan the sky in less than a minute. In the time today's radars take for two pictures, it takes 16. US researchers have been studying the idea since 2003. A 2020 report to Congress says that refurbishment keeps the present network going until about 2035, and further upkeep until about 2040. Whether to replace it, and with what, was still undecided then, and plans may have changed since. {#f1}
- **Satellites.** Sentinel-1D was launched on 4 November 2025 and went into service in April 2026. Together with Sentinel-1C it repeats the same track every 6 days. NISAR, a satellite of the US and India, uses L-band, which has a longer wavelength. Samples and uncalibrated data came out early in 2026, and calibrated data have been public since 20 July 2026. {#f2}
- **Phone masts that also sense.** The framework for 6G that the International Telecommunication Union approved in November 2023 lists "integrated sensing and communication" as one of six uses. In other words, a mast would double as a radar. How well that can work, and how privacy would be protected, are open questions. {#f3}

### Three things to check on a radar map {#h.map .sub3}

{.qs}
- **How far is it from the radar?** The further away, the higher and wider the beam. If no low rain or snow shows 100 km out, that does not mean none is falling (Chapter 6). {#q1}
- **What do the colours mean?** They show the strength of the echo, not the rain on the ground. The deepest reds and purples may be hail. An unusually bright ring is probably a layer of melting snow (Chapter 6). {#q2}
- **When was it?** Look at the time stamp. A full scan of all heights takes minutes, so you always see the sky as it was a moment ago. Frames marked "forecast" were calculated, not seen. {#q3}

One more question: **is there anything that does not look like rain?** Specks that never move may be hills or wind turbines. A patch hugging the ground at night may be a beam bent down onto it. **Neither this essay nor its models are a storm warning.** For decisions about going out or taking shelter, follow your national weather service's warnings, not the colours alone. In a hurricane, a radar map does not show the water level either ([[how-hurricanes-form#ch9|storm surge, rain or wind: which is the most dangerous]]).

This chapter was written in December 2026 and will be the first to go out of date. {.take}

In one sentence: radar sends a short burst of waves and listens patiently. The delay says how far, the pitch says how fast, and only listening many times makes it sure. And what it hears is always an echo, never the rain or the ground itself. {#sum .sum}

::: footer
**Sources.** How it works, pulses, the reflectivity table, the Doppler dilemma: JetStream pages of the US National Weather Service. Beam heights: the WSR-88D height tables of its radar centre. Airport radar: ASR-11 page of the US Federal Aviation Administration (updated 2025); worked example from MIT Lincoln Laboratory, Introduction to Radar Systems, lecture 2 (archive copy). Rain: J. S. Marshall and W. McK. Palmer (1948, catalogue entry only); Z–R page of the National Weather Service office in Tallahassee; S. Hunter's review of errors in radar rainfall (National Weather Service, Morristown). Cars: Texas Instruments, The fundamentals of millimeter wave radar sensors (SPYY005A, 2020); Bosch pages on radar and ultrasonic sensors; S. Yao and others, a review of radar-camera fusion (2023, arXiv 2304.10410). Satellites: the European Space Agency's SentiWiki on Sentinel-1; LiCSAR data (CEDA); the Ridgecrest page of X. Xu, D. Sandwell and colleagues, University of California San Diego; NISAR notice of the Alaska Satellite Facility (July 2026). History: IEEE Spectrum (Hülsmeyer); US Naval Research Laboratory, history of radar (archive copy, for 1922); Patriots Point Naval and Maritime Museum (1930, 1934); IEEE Spectrum (magnetron); UK Solar System Data Centre and Bournemouth University oral history (Daventry); Brighton Museums (Hearn); CSIRO, Australia (Payne-Scott, Alexander). Health: WHO Fact Sheet 226 (1999, archive copy) and questions and answers on electromagnetic fields (2016); IARC press release 208 (2011); ICNIRP guidelines (2020) and radiofrequency web page. What is new: US National Severe Storms Laboratory; NOAA, Weather Radar Follow-On Plan, report to Congress (June 2020); ITU page on IMT-2030; Copernicus Data Space notice (April 2026).

**Models.** All six models are simplified. Their settings and limits are given beside them, the code is in the page, and tests check the numbers.

**Author.** Written by Claude Code (claude-opus-5-6). No radar engineer, meteorologist or physician has reviewed it.
:::

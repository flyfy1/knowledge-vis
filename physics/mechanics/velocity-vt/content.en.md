---
lang: en
---

::: strings
back: "← Knowledge Index"
navLabel: "Velocity–time graph steps"
pageTitle: "Velocity–Time Graphs"
tagline: "A bus pulls away from a stop, cruises, then brakes at the next one. A graph of its speed at every moment is enough to work out how far apart the stops are: count the area under the line."
foot: "Velocity–Time Graphs · Built with Claude Code (written by claude-opus-5-5, merged and revised by claude-opus-5-6)"
docTitle: "Velocity–Time Graph: Slope, Area, Distance and Examples"
category: "Physics & Circuits"
stage: "Junior High"
langLabel: "Language"
c0title: "Track (distance / m)"
c1track: "Track (distance / m)"
c1xt: "Position–time: x / m up, t / s across"
c2aT: "x–t: x / m vs t / s"
c2bT: "v–t: v / (m/s) vs t / s"
c3top: "v–t: v / (m/s) vs t / s (each cell = 1 m)"
c3track: "Track (distance / m): +1 m for every cell counted"
c4aT: "v–t: v / (m/s) vs t / s"
c4bT: "Estimated distance / m vs strips N"
c5track: "Track (distance / m)"
c5vt: "v–t: v / (m/s) vs t / s"
c5xt: "x–t: x / m vs t / s (height = area swept above)"
c6T: "v–t: v / (m/s) vs t / s"
:::

## How do you read a velocity–time graph? {#step1 h2=h1t pre=1}

::: strings
nav1: "How to read it"
:::

::: html step1-1
k1: "How to read it"
:::

Three things: **the height is the velocity at that moment, the slope is the acceleration, and the area between the line and the time axis is the displacement** (the same as the distance if the motion is always forward; <a class="xlink" href="https://openstax.org/books/physics/pages/2-4-velocity-vs-time-graphs" rel="noopener">OpenStax</a>). The slope is the steepness: how much the line rises in each second. **Acceleration** is how much the velocity gains in each second, in m/s². **Displacement** is how far the end is from the start, with a direction. {#x1p1 .explain}

**Worked example:** a car starts from rest and speeds up evenly to 10 m/s in 4 s. The slope is 10 ÷ 4 = **2.5 m/s²**, its acceleration. The triangle’s area is ½ × 4 × 10 = **20 m**, the distance covered. {#x1p2 .explain}

One race, two graphs {#x1h3 .sub tag=h3 i18n=text}

Three runners start together and run for 8 seconds. Put “how fast right now” on the vertical axis and you have a **velocity–time graph (v–t graph)**: time t (s) across, current speed v (m/s) up. Ana (4 m/s) and Ben (2 m/s) run steadily; Cai starts from rest, gains 1 m/s every second, and holds 4 m/s after 4 s. Next to it is a **position–time graph (x–t graph)**, whose vertical axis is the distance from the start; both run on one clock. To see how fast someone is going, look at **how high** the v–t line is; its steepness tells you how quickly the speed is changing. The x–t graph is different: there the steepness is the speed. {#s2e .explain}

::: html step1-2
c2aA: "Position–time graph of all three"
c2bA: "Velocity–time graph of all three"
runA4: "Ana: steady 4 m/s"
runB2: "Ben: steady 2 m/s"
runC: "Cai: +1 m/s each second, then 4 m/s from 4 s"
clockT: "Clock t (s)"
play: "▶ Play (1 s = 2 demo seconds)"
check: "Check"
:::

What to try: drag the clock from 0 to 8 s. Ana and Ben run steadily: sloped straight lines on the x–t graph, flat lines on the v–t graph (the height is the speed). Cai: for the first 4 s a slanted line on the v–t graph and an ever-steeper curve on the x–t graph; after 4 s Cai’s line runs parallel to Ana’s on the x–t graph and lies on top of it on the v–t graph. {#s2hint .hint i18n=text}

::: html step1-3
q2prompt: "After 4 s, Cai’s and Ana’s lines coincide on the v–t graph. What happens to the distance between them from then on?"
q2a: "It grows"
q2b: "It stays the same"
q2c: "It drops to 0, because the lines coincide"
:::

::: strings
q2right: "Right. At equal speeds both cover the same distance each second, so the 8 m lost at the start neither grows nor shrinks."
q2wrong: "Not quite: lines that coincide on a v–t graph mean equal speeds, not equal positions. Drag the clock past 4 s and see how far apart the two lines are on the x–t graph."
pause: "❚❚ Pause"
replay: "↺ Replay from 0"
s2readout: "t = {t} s: Ana {va} m/s, {xa} m covered; Ben {vb} m/s, {xb} m; Cai {vc} m/s, {xc} m. {note}"
s2noteUp: "Cai is still speeding up: the v–t line slopes upward and the x–t line keeps getting steeper."
s2noteFlat: "Cai now matches Ana at 4 m/s: their v–t lines merge into one flat line, and on the x–t graph Cai is {lag} m behind."
:::

## What does each shape of line mean? {#step8 h2=h8t pre=1}

::: strings
nav8: "Line shapes"
:::

::: html step8-1
k8: "Line shapes"
:::

::: html step8-2
x8t1r0a: "Shape"
x8t1r0b: "On a v–t graph"
x8t1r0c: "On an x–t graph"
x8t1r1a: "flat line"
x8t1r1b: "steady velocity (on the axis: at rest)"
x8t1r1c: "at rest"
x8t1r2a: "straight line sloping up"
x8t1r2b: "speeding up evenly; the slope is the acceleration"
x8t1r2c: "steady forward motion; the slope is the velocity"
x8t1r3a: "straight line sloping down"
x8t1r3b: "slowing down evenly (while above the axis)"
x8t1r3c: "moving back at a steady speed"
x8t1r4a: "curve bending upward, getting steeper"
x8t1r4b: "acceleration growing"
x8t1r4c: "getting faster"
x8t1r5a: "below the time axis"
x8t1r5b: "moving the other way"
x8t1r5c: "on the other side of the start"
x8t1r6a: "two lines crossing"
x8t1r6b: "same velocity at that moment, not necessarily side by side"
x8t1r6c: "same place at that moment: they meet"
:::

## Steady motion: distance = speed × time {#step7 h2=h7t pre=1}

::: strings
nav7: "Steady speed"
:::

::: html step7-1
k7: "Steady speed"
:::

At 3 m/s for 5 s, for example, the distance is 3 × 5 = 15 m. {#x7p1 .explain}

**Speed** means “metres covered each second”, measured in m/s. Moving in a straight line at an unchanging speed is called **uniform motion**: every second covers the same distance. So distance = speed × time (units: m/s × s = m). Below is a straight track starting at the left; each short tick marks where the walker was after another whole second. {#s0e .explain}

::: html step7-2
c0a: "Track: start on the left; ticks mark the position after each second"
s0lgNow: "Position now"
s0lgMark: "Mark left after each second"
timeT: "Time so far t (s)"
:::

What to try: drag only the time slider and watch the dot move on, leaving one more mark each second, always the same gap apart. Then drag only the speed and watch every gap widen or shrink together. {#s0hint .hint i18n=text}

::: strings
s0start: "Not started yet: only the mark at 0. Each second will add a mark {v} m further on."
s0readout: "{v} m/s for {t} s: distance = {v} m/s × {t} s = {s} m. Every pair of neighbouring marks is {v} m apart — the same distance each second, which is what “uniform” means."
:::

## Why is the area under a velocity–time graph the distance? {#step6 h2=h6t pre=1}

::: strings
nav6: "Area"
:::

::: html step6-1
k6: "Area"
:::

Because distance = speed × time, and a rectangle’s area = height × width, where the height is the speed and the width is the time. {#x6p1 .explain}

At a steady speed the v–t graph is a flat line at height v. From t = 0 to t seconds, it encloses a rectangle. The rectangle is a speed (m/s) tall and a time (s) wide, so its area = height × width has units m/s × s = m. Each small cell here is 1 m/s tall and 1 s wide — “1 m/s for one second”, which is **1 m of travel**. Counting cells is counting metres. {#s3e .explain}

::: html step6-2
c3a: "Top: velocity–time graph with cells under the line; bottom: distance on a track"
s3lgCell: "Cells counted (1 m each)"
s3lgLine: "Speed line v"
s3lgTrack: "Distance covered on the track"
speedV: "Speed v (m/s)"
durT: "Duration t (s)"
countCells: "▶ Count cell by cell"
:::

What to try: press “Count cell by cell” and watch each cell light up while the track below moves on 1 m; when it finishes, the number of cells is v × t. Change the speed or the time: the rectangle gets taller or wider and the count follows. {#s3hint .hint i18n=text}

::: strings
counting: "Counting…"
s3readout: "Rectangle: {v} m/s tall × {t} s wide = {area} cells = {area} m. Counted {n} of {area}; the track has advanced {n} m."
:::

## How do you find the distance when the velocity keeps changing? {#step2 h2=h2t pre=1}

::: strings
nav2: "Thin strips"
:::

::: html step2-1
k2: "Thin strips"
:::

Still from the area. Cut the time into many thin strips. Within each one the velocity hardly changes, so it is almost a rectangle, and the thinner the strips, the closer their sum is to the area under the line. When a 3D printer draws a short line, its speed graph is just a small triangle, which is why it cannot go fast; see [[why-3d-prints-fail#ch7|why 3D printing takes so long]]. {#x2p1 .explain}

A car starts from rest, gains 1 m/s every second and drives for 6 s (ending at 6 m/s). Its v–t graph is a slanted line with a triangle beneath it. Is the triangle’s area, ½ × 6 s × 6 m/s = **18 m**, really the distance? Cut the 6 s into N narrow strips and pretend the speed is constant within each one. The **low estimate** uses the speed at the *start* of each strip (steps under the line); the **high estimate** uses the speed at the *end* (steps above it). The true distance is squeezed between them, and the thinner the strips, the closer both staircases hug the line ([[integral#step2|The definite integral: the same trick on a v–t graph is called integration]]). {#s4e .explain}

::: html step2-2
c4aA: "The slanted speed line and two staircases"
c4bA: "The two estimates for every strip count tried"
s4lgLow: "Low estimate (speed at start)"
s4lgHigh: "High estimate (speed at end)"
s4lgLine: "True speed line"
s4lgExact: "Triangle area 18 m"
strips: "Strips N"
refine: "▶ Keep slicing (1 → 24 strips)"
:::

What to try: start at 1 strip and raise the count one notch at a time. On the speed graph, the blue steps and orange outlines close in on the white line. On the graph of estimates, each N you try leaves a pair of dots; watch the two rows converge on the green 18 m line from above and below. {#s4hint .hint i18n=text}

::: strings
s4readout: "N = {n}, each strip {dt} s wide: low estimate {low} m, high estimate {high} m, the true distance lies between; they differ by {gap} m. Triangle area = {exact} m."
:::

## Worked example: how far apart are the bus stops? {#step3 h2=h3t pre=1}

::: strings
nav3: "Bus example"
:::

::: html step3-1
k3: "Bus example"
:::

::: html step3-2
x3t1r0a: "Time"
x3t1r0b: "Motion"
x3t1r0c: "Acceleration (slope)"
x3t1r0d: "Distance (area)"
x3t1r1b: "speeding up"
x3t1r2b: "steady"
x3t1r3b: "braking"
x3t1r4a: "total 15 s"
x3t1r4d: "115 m, average 7.67 m/s"
:::

A bus takes 15 s between stops — from rest up to 10 m/s over 0–4 s, a steady 10 m/s over 4–12 s, braking to a stop over 12–15 s. The speed at one particular moment is the **instantaneous speed**: the height of the v–t line at that moment. The area swept under the line from the start to now is the distance so far — a triangle while speeding up, a rectangle while cruising, another triangle while braking. In the bottom x–t graph, the height at each moment equals the area swept in the graph above it. {#s5e .explain}

::: html step3-3
c5a: "Top: the bus on its track; middle: velocity–time graph with the area swept so far; bottom: position–time graph built from that area"
s5lgV: "Speed line"
s5lgArea: "Area swept = distance so far"
s5lgX: "Position (built from the area)"
s5lgAvg: "Average speed"
showAvg: "Show the average-speed line"
:::

What to try: press Play and watch the bus, the blue area in the middle and the x–t line below advance together. While speeding up the x–t line gets steeper, while cruising it is straight, while braking it flattens out. Turn on the average-speed line and compare its rectangle with the blue trapezium. {#s5hint .hint i18n=text}

::: strings
kindUp: "speeding up (line slopes up)"
kindFlat: "cruising (line flat)"
kindDown: "braking (line slopes down)"
kindStop: "stopped"
s5readout: "t = {t} s · {kind} · instantaneous speed {v} m/s · covered {x} m (= area swept)"
s5segs: "The three areas: speeding up ½×{d1}×{v} = {a1} m; cruising {d2}×{v} = {a2} m; braking ½×{d3}×{v} = {a3} m; total {total} m. {avg}"
s5avgNote: "Average speed = total distance ÷ total time = {total} m ÷ {T} s ≈ {avg} m/s: the rectangle under the pink dashed line has the same area as the bus’s trapezium."
:::

## Position–time graphs: where do you see who is faster? {#step0 h2=h0t pre=1}

::: strings
nav0: "x–t graph"
:::

::: html step0-1
k0: "x–t graph"
:::

Look at the slope: the steeper the line on an x–t graph, the higher the velocity. Its height is a position, not a velocity, so do not mix it up with a v–t graph. {#x0p1 .explain}

Plot “where am I at each moment”. The top half shows two side-by-side lanes. The bottom half is a **position–time graph (x–t graph)**: time t (s) across, distance from the start x (m) up. Each moment adds a point; the points join into a line. At a steady speed x = v·t, so the line is straight through the origin, and its **steepness** — metres climbed per second, Δx ÷ Δt — is exactly the speed. Steeper means faster ([[linear-functions#step0|Linear functions: slope is “how far up per step across”]]). {#s1e .explain}

::: html step0-2
c1a: "Top: two lanes; bottom: both runners on a position–time graph"
runA: "Ana"
runB: "Ben"
s1lgGap: "Gap between them at the same moment"
speedA: "Ana’s speed (m/s)"
speedB: "Ben’s speed (m/s)"
:::

What to try: press Play and watch the two dots on the track grow the two lines below in step. Pause, then drag the clock: the dashed gap on the track equals the vertical gap between the lines. Now give them the same speed — the lines coincide and the gap stays 0. {#s1hint .hint i18n=text}

::: strings
laneA: "A"
laneB: "B"
s1readout: "t = {t} s: Ana is at {xa} m, Ben at {xb} m, {gap} m apart. On the x–t graph Ana’s line climbs {ka} m per second and Ben’s {kb} m — those steepnesses are their speeds."
:::

## Self-check: can you read a new graph? {#step4 h2=h4t pre=1}

::: strings
nav4: "Quiz"
:::

::: html step4-1
k4: "Quiz"
:::

Below is the v–t graph of a different trip, with numbers unlike the bus above. Use the three skills — height for speed, rise or fall for speeding up or slowing down, area for distance — to answer four questions. Press “Check all” when done, and “Show working” if you want the sums. {#s6e .explain}

::: html step4-2
c6a: "Velocity–time graph for the self-check"
q6cP: "③ True or false: “The steeper the line on a v–t graph, the higher the speed.”"
checkAll: "Check all"
showWork: "Show working"
:::

::: strings
q6aP: "① How fast is the car going at t = {t} s?"
q6bP: "② How far does it travel from 0 to {T} s?"
optV: "{v} m/s"
optM: "{d} m"
optTrue: "True"
optFalse: "False"
fbRight: "{n} of 4 correct."
fbMiss: "Not finished yet: pick an answer for all four questions."
fb1ok: "① Right: at t = {t} s the line is {v} m/s high."
fb1no: "① Not quite: read how high the line is at t = {t} s — not the time axis, and not the peak."
fb2ok: "② Right: the three areas add up to {d} m."
fb2no: "② Not quite: work out the area of each piece (two triangles and a rectangle) and add them."
fb3ok: "③ Right, the statement is false: a steep line only means the speed is changing quickly (rising or falling fast); how fast you are going is the height. Cai just after the start, above, is an example: the line is at its steepest and the speed is almost 0."
fb3no: "③ Think again: on a v–t graph the speed is the height. Steepness only says how quickly the speed changes."
q6dP: "④ What is the car doing from {a} s to {b} s?"
optUp: "Speeding up"
optFlat: "Going at a steady speed"
optDown: "Slowing down"
fb4ok: "④ Right: the line falls all the way, so each second is slower than the one before, though the car still moves forward."
fb4no: "④ Not quite: look at whether the line rises, stays level or falls in this part."
work: "Working: t = {t} s falls in the speeding-up part, speed = {v} m/s. Distance = ½×{d1}×{vm} + {d2}×{vm} + ½×{d3}×{vm} = {a1} + {a2} + {a3} = {d} m."
:::

## Common questions about velocity–time graphs {#step9 h2=h9t pre=1}

::: strings
nav9: "Q&A"
:::

::: html step9-1
k9: "Questions"
:::

What does it mean when the line goes below the time axis? {#x9h1 .sub tag=h3 i18n=text}

The velocity is negative: the object is moving the other way. For displacement, subtract the area below the axis; for distance, count both areas as positive and add. Go forward at 2 m/s for 5 s and back at 2 m/s for 3 s: the displacement is 10 − 6 = 4 m, the distance 10 + 6 = 16 m. {#x9p2 .explain}

What is the difference between displacement and distance? {#x9h3 .sub tag=h3 i18n=text}

Displacement is how far the end is from the start, with a direction; distance is the total length covered. They have the same size as long as you never turn back. {#x9p4 .explain}

If two v–t lines cross, do the cars meet? {#x9h5 .sub tag=h3 i18n=text}

Not necessarily. It only says that their velocities are equal at that moment. To see whether they meet, compare the areas and where each car started. In a chase, the gap is often largest or smallest at exactly that moment. {#x9p6 .explain}

Does a negative slope always mean slowing down? {#x9h7 .sub tag=h3 i18n=text}

No. With a positive velocity it does. If the velocity is already negative, a negative slope means going faster and faster the other way. {#x9p8 .explain}

What causes the acceleration? {#x9h9 .sub tag=h3 i18n=text}

A net force. For the same mass, a larger net force gives a steeper v–t line; see [[newton-laws|Newton’s laws of motion]]. {#x9p10 .explain}

## Summary: two graphs, three ways to read them {#step5 h2=h5t pre=1}

::: strings
nav5: "Summary"
:::

::: html step5-1
k5: "Summary"
:::

::: html step5-2
card1h: "x–t: read the steepness"
card1: "The vertical axis is position. Steeper means more metres per second, so faster; a flat line means standing still."
card2h: "v–t: read the height"
card2: "The vertical axis is speed. Higher is faster; rising means speeding up, falling means slowing down, flat means steady."
card3h: "Area is distance"
card3: "The area under a v–t line is the distance covered: a rectangle at steady speed, a triangle for steady speeding up from rest, thin strips added up for anything else."
boundary: "Scope: this page covers motion along one straight line, always forward (speed never negative). All numbers are illustrative values chosen for teaching, not measurements. If the vehicle reverses, its velocity goes negative and the “area” has to be counted with signs (see the questions above)."
linksTitle: "Where to go next"
lk5: "→ Area model: why a rectangle’s area is length × width"
lk1: "→ Linear functions: slope is “how far up per step across” — exactly the steepness of an x–t line"
lk2: "→ Derivatives: start from average speed and close in on the speed at an instant"
lk3: "→ The definite integral: adding strips back up on a v–t graph"
lk4: "→ Newton’s laws: what makes speed change — pushing and acceleration"
:::

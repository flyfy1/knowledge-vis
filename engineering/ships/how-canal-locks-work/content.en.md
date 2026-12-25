---
lang: en
title: How Do Canal Locks Work? · A hands-on essay
desc: How do canal locks work? Shut a ship in a box, let water in from above, and she floats up with no pump. Diagrams, Panama, Three Gorges and five models to try.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.m: {v} m
u.cm: {v} cm
u.m2: {v} m²
u.m3: {v} m³
u.cms: {v} m³/s
u.t: {v} t
u.min: {v} min
u.sec: {v} s
u.pct: {v}%
u.deg: {v}°
u.x: {v} times
:::

# How Do Canal Locks Work? {#hero}

::: strings
kicker: Engineering · Ships · A hands-on essay
:::

A ship of tens of thousands of tonnes has to reach a lake twenty-six metres up.<br>There is no crane and no pump, so what does the lifting? {.sub}

**The ship sails into a big box with a gate at each end. The gate shuts, water is let in from the higher side, and as the water rises, so does the ship.** All she does is float. The work is done by the weight of the water, which was going to run downhill anyway and carries the ship up on its way. Going down is the same thing in reverse: the box is emptied into the lower side. The price is that each time the box is emptied, a boxful of water has gone from the high side to the low side, and it doesn't come back. Much of the cleverness in canals, the flights of steps, the V-shaped gates, the ponds at the side, is there to save that boxful or to hold it in. {.lead}

This essay was written by an AI. Three marks show where a figure comes from: <span class="tag ob">Old text</span> means I opened the original and read it; <span class="tag me">Published</span> means a canal authority, an engineering paper or a news report gives it; and <span class="tag th">Worked out</span> means this page calculated it. The ships and locks in the models are invented, to show how things work. {.note}

## Why does the ship rise with the water? {#ch1}

::: strings
toc: A box with two gates
:::

Nothing lifts the ship: she floats the whole time, and it is the water under her that goes up. {.law}

A rubber duck floats in the bath. Turn on the tap and the duck goes up, though you never touched it. A lock is that bath, with a gate at each end, one leading to high water and the other to low water.

::: diagram dg-cycle keys=dg.cycle
cap: Figure 1. The four steps of going up through a lock. Gold is a closed gate, blue arrows are water. To go down, do the same backwards, and let the water out to the low side.
aria: Four side views from top to bottom. First the ship sails into the chamber from the low water; then the gate behind her closes; then water runs in from the high side and she rises; last, the gate in front opens and she sails out.
a: 1 sail in
b: 2 shut the gate behind
c: 3 let high water in
d: 4 level: open in front
:::

The box is called the **lock chamber**. It is joined to one side at a time: first to the low water, then, once the gate has shut, to the high water. The two gates must never be open together, or the high side would come pouring through.

Why does the ship sit no deeper than before? A floating ship pushes aside as much water as she weighs, which is the subject of [[buoyancy-archimedes#step1|the lesson on buoyancy]]. The level goes up, but her weight hasn't changed and the water is no saltier or fresher, so she pushes aside as much as before. So the part of her below the surface, her [[concept:displacement-draught|draught]], stays the same.

::: lab ch1-model
model.title: Take a ship up
model.how: The chamber is 120 m long and 16 m wide, with 4 m of water in it when low. The same ship can be empty or fully loaded. Drag "Water let in" and watch the ship and the gates.
ctl.lift: From low water to high
ctl.part: Water let in
ctl.ship: Ship
opt.none: No ship
opt.light: Empty, 1,400 t
opt.full: Loaded, 4,200 t
cv.aria: Side view of a lock: low water on the left, high water on the right, and between them a chamber where a ship floats up and down with the slider
cv.low: low water
cv.high: high water
read.d: Ship sits in the water
read.t: Water through the valve so far
read.g: Low-side gate holds back
read.u: High-side gate holds back
none: —
say.low: The chamber is level with the low water. <em>The left gate can open</em> and ships can go in or out. The right gate is shut and holds back the high water.
say.mid: The chamber is in between and water presses on both gates. <em>Neither can open</em>, and the ship has to wait.
say.high: The chamber is level with the high water. <em>The right gate can open</em>. The left gate now holds back the whole chamber.
:::

Change the ship and look at "Water through the valve so far". Empty, loaded or no ship at all, the figure is the same. The next chapter comes back to that.

Why must a gate wait until the water is level? With deep water on one side and shallow on the other, the deep side pushes harder. With 6 m between the two levels, the low-side gate in the model ends up holding back about {=one.gate} t <span class="tag th">Worked out</span>.

In the model the water rises without a ripple and nothing leaks. In a real lock the water moves about, and the ship is held by ropes. {.take}

## How much water does one passage use, and does a bigger ship use more? {#ch2}

::: strings
toc: One boxful, gone for good
:::

The water let into the chamber is its area times the rise, whatever the size of the ship. {.law}

It is easy to think that a big ship takes up room, so the chamber holds less water, so big ships save water. The first half is right and the second is wrong. A big ship does take the place of some water. But she takes the same amount of room when the chamber is low as when it is high. The layer that has to be **added** isn't a litre smaller.

The chamber in the model covers 1,920 m². To rise 6 m it needs {=one.fill} m³, with a ship or without one.

If you keep the accounts beside the upper lake, though, you do see the ship. When a ship going up leaves the chamber for the lake, lake water has to fill the room she left, and the lake pays a little extra. A ship going down sails out of the lake into the chamber and pushes the same amount of water back, so the lake pays a little less.

::: diagram dg-pool keys=dg.pool
cap: Figure 2. What the upper lake loses, using the chamber of chapter 1 and the loaded ship of 4,200 t, with a fresh filling for each ship. Gold is the water a ship swaps with the lake as she enters or leaves it. Once up and once down, and it cancels out.
aria: Two bars. For a ship going up, the lake loses a chamberful plus the water the ship displaces; for one going down, a chamberful less that amount.
up: up: a chamberful + the ship
down: down: a chamberful − the ship
sum: one up and one down
unit: in m³
:::

One sentence is enough to remember: **in the same lock, a big ship and a small one send the same amount of water through the valves.** The extra on the lake's account is only a loan <span class="tag th">Worked out</span>. On a canal that crosses a summit, like Panama's, every ship enters the lake at one end and leaves it at the other, so she pays the loan back on the same trip. At a lock beside a dam, it is paid back when a ship of about the same weight goes the other way. The model in chapter 6 counts only the water through the valves.

Something else matters more. After a ship has gone up, the chamber is full. If the next ship wants to come down, she can sail straight into that ready-made boxful, and two ships share one. If the next ship is also going up, a whole boxful has to be let out first and another let in. With a single lock, you save most water by letting ships up and down in turn.

Now a real one. A chamber of the older locks at Panama takes about 101,000 m³ <span class="tag me">Published</span>. A ship climbs from one sea and comes down to the other. When ships follow each other the same way, each uses one chamberful on each side (chapter 6 counts them), or {=pan.transit} m³ in all. That is {=pan.gallon} million US gallons. The canal authority gives 52 million a transit, which agrees well.

Leaks round the gates and evaporation are left out. If a ship is so big that she needs a bigger lock, then of course more water goes, but because of the lock and not because of the ship. {.take}

## Who invented the canal lock? {#ch3}

::: strings
toc: From one gate to two
:::

The key step was to give one gate a second, and the earliest clear record of it is from the Grand Canal of China in 984. {.law}

One front door is very different from a small hall with two. In winter, with one door, all the warm air escapes when you open it. With a hall, you lose only what was in the hall.

Early rivers and canals often had a single gate. It held the water up until a boat came, then opened, and the boat shot through with the rush. A boat going the other way had to be hauled up against it. Each opening emptied a long stretch of river, and it took a long time to fill again. China had single gates like this by the first century BC <span class="tag me">Published</span>. In English they are called flash locks.

::: diagram dg-flash keys=dg.flash
cap: Figure 3. One gate and two. With one gate, the whole stretch above runs down whenever it opens. With two, only the piece in the middle does.
aria: Above, a single open gate with water rushing down from the high side; below, two gates with a small chamber between them, where only the chamber's level changes.
one: one gate: it all runs down
two: two gates: only the middle does
room: chamber
:::

Another way was to do without the water and drag boats over an earth bank. The *History of Song* shows how hard that was. There were five such slipways between Jian'an and the Huai river, and grain boats went up or down ten times on the way. Loaded boats had to be emptied first, boats were often damaged, and the men in charge took the chance to steal grain <span class="tag ob">Old text</span>.

**Qiao Weiyue**, the official in charge of this route, changed the method:

"Weiyue then ordered for the first time that two gates be built at the third slipway on the West River. The two gates were more than fifty paces apart and covered by a large roof. Hanging gates were set up to store the water, which was let out when it had become level. ... From then on the abuses were ended, and the grain boats came and went without delay." (my translation) {#songshi .note}

Fifty paces is something like seventy or eighty metres.

This is from Qiao's biography in the *History of Song*, which doesn't give a year. The year 984 comes from another book, the *Extended Continuation of the Zizhi Tongjian*, which enters it under that year. The two books also differ in a few phrases, one of them the phrase about waiting. Both say to wait until the water is level, and that is the whole secret of a lock.

The 1996 report on canal monuments by ICOMOS, the international council for historic sites, follows Joseph Needham's *Science and Civilisation in China* and lists this as the first recorded lock with two gates in the world <span class="tag me">Published</span>. Qiao gave the order. Neither book names the craftsmen who designed it and built it. Some forty years later another was built at Zhenzhou. Shen Kuo gives the savings in his *Dream Pool Essays*: five hundred hauliers a year and 1,250,000 cash in costs. Grain boats went from loads of 300 *shi* to 400, and government boats later to 700 <span class="tag ob">Old text</span>. Locks saved labour, and they also let boats grow.

For Europe, the earliest record in the same report is at Vreeswijk in the Netherlands, in 1373, followed by Milan from about 1400. Other books give somewhat different dates and places. Did Europeans think of it themselves, or hear of it from China? The report calls that a particularly difficult question <span class="tag me">Published</span>.

"Earliest clear record" isn't the same as "first lock". What nobody wrote down, or what was lost, we don't know. {.take}

## Why are lock gates V-shaped, and why do they point upstream? {#ch4}

::: strings
toc: Gates that water pushes shut
:::

Two leaves lean against each other with the point towards the high water, and the harder the water pushes, the tighter they shut. {.law}

Lean two playing cards together into a small tent, with a book at the foot of each. Press down on the ridge, and the cards press together harder. Push up from inside the tent, and they come apart at once.

These are **mitre gates**. From above, the two leaves make a very flat V that points at the high water. The water tries to push the V flat. But together the leaves are longer than the opening is wide, so it can't go flat. The leaves press on each other in the middle and pass the force on to the walls. An [[concept:arch-cable-form|arch bridge]] turns weight into squeezing in the same way.

So these gates need no bolt. The water is the bolt. The joints of an undersea tunnel are [[how-tunnels-are-built-underwater#ch6|pressed shut by the sea]] in much the same way. Point the V at the low water instead, and the first push opens it.

How big is the push? Pressure grows with depth (see [[pressure#step2|the lesson on pressure]]). Added up from the surface to the bottom, it comes to `½ × density × g × depth²` for each metre of width. With water on both sides, take the shallow side away from the deep side: `½ρg(h₁² − h₂²)`. Note the square. Double the depth and you have four times the push.

::: lab ch4-model
model.title: How far should the two leaves lean?
model.how: You are looking straight down on an opening 20 m wide. High water is at the top; on the low side the water is 5 m deep. Set the lean and the difference in level, then try hanging the gates the wrong way round.
ctl.a: Lean of each leaf
ctl.h: From low water to high
ctl.r: The V points at
opt.up: high water
opt.down: low water
cv.aria: Seen from above: a wall on each side and two leaves meeting in a V in the middle. Arrows show the push of the water and the squeeze between the leaves
cv.high: high water
cv.low: low water
read.all: Total push of the water
read.n: The leaves squeeze each other
read.b: Bending in a leaf (one flat gate = 100%)
read.l: Length of each leaf
none: —
say.level: The water is level on both sides, so there is <em>no push</em>. This is when the gates can be opened.
say.wrong: Wrong way round: <em>the water pushes them open</em>, and they hold nothing back.
say.flat: Too flat. The squeeze is <em>{x}</em> the total push, which is hard on the hinges and the walls.
say.ok: The squeeze is <em>{x}</em> the total push, and the leaves aren't very long: a fair balance.
say.steep: The squeeze is only <em>{x}</em> the total push, but the leaves are longer and heavier, and need more room to swing.
:::

With too little lean the leaves are almost in one line, and the squeeze becomes enormous. With a lot of lean the squeeze is smaller, but the leaves get longer. In the model the squeeze is {=gate.ten} times the total push at 10°, and {=gate.twenty} times at 20° <span class="tag th">Worked out</span>. There is one more gain. Compared with one flat gate across the whole opening, each leaf is bent only a little more than a quarter as hard, so it can be thinner.

The idea is often credited to Leonardo da Vinci. He did draw it, and the drawing survives in the Codex Atlanticus. The report of 1996 is more careful: mitre gates were probably introduced in Italy by Bertola da Novate in the fifteenth century, and the earliest surviving drawings are Leonardo's <span class="tag me">Published</span>. To draw something first isn't to think of it first. For the San Marco lock in Milan, the two sources I read give dates more than twenty years apart, so I give none here.

The mitre gates of the older Panama locks have leaves about 19.5 m wide and 2.1 m thick, and the tallest is 25 m high. Their lower halves are hollow and watertight, so the water carries some of their weight and spares the hinges <span class="tag me">Published</span>. Large ships are [[concept:watertight-subdivision|divided into watertight compartments]] too, but there it is to keep them afloat if water gets in.

Not every lock has mitre gates. Qiao Weiyue's gates were hung and lifted, and the new Panama locks, opened in 2016, have gates that roll across. A V holds water back from one side only, so a place where either side may be the higher one needs something else. The model treats the leaves as stiff plates and leaves out their weight. {.take}

## How is the water let in without tossing the ship about? {#ch5}

::: strings
toc: The last few centimetres are the slowest
:::

Water that wells up from many holes in the floor keeps the ship steady, and as the levels get closer it runs slower, so the last few centimetres take a long time. {.law}

Pour water hard down one side of a glass and it swirls. Let it creep up from the bottom and the surface hardly stirs. Big locks do the second.

The water first enters large tunnels in the walls, called culverts, and then comes up through many small holes in the floor. In the older Panama locks the main culverts are about 5.5 m across, and each chamber has 100 holes in its floor <span class="tag me">Published</span>. Only the valves move. The canal authority puts it plainly: no pumps are used, only gravity.

::: diagram dg-culvert keys=dg.culvert
cap: Figure 4. Two ways of filling. Above, water rushes in at one end, the surface is high there and low at the other, and the ship is pushed along. Below, it wells up through the floor and the surface stays almost level. The slope is hugely exaggerated.
aria: Above, water pours in at the right end, the surface slopes and the ship pulls on her rope; below, water rises from a row of holes in a culvert, the surface is level and the ship is still.
end: from one end: a sloping surface
floor: from below: a level surface
rope: rope
pipe: culvert
:::

When the surface slopes, the ship wants to slide down it, like a car parked on a hill, and only the ropes hold her. The slope is tiny, but the ship is heavy.

The other trouble is that it is slow. What drives the water is the difference between the two levels. When that is large, the flow is fast; as it shrinks, the flow slows down. So with the valve fully open, filling takes exactly twice as long as it would if the first rush kept up.

::: lab ch5-model
model.title: Fill a chamber
model.how: The chamber is 300 m long and 34 m wide, with 14 m of water when low, and a ship of 40,000 t lies in it. Choose the rise, the size of the valve and how fast it opens, then choose where the water comes in. All of these are this page's settings.
ctl.h: How far to rise
ctl.v: Size of the valve
ctl.o: Time to open it fully
ctl.w: Water comes in
opt.end: at one end
opt.floor: through the floor
cv.aria: A curve of the water level against time. It climbs steeply, then flattens; the last ten centimetres are in red
cv.top: level of the high water
cv.tail: the last 10 cm
cv.time: time
read.t: Time to fill
read.l: The last 10 cm take
read.q: Greatest flow
read.p: Ropes must hold about
near0: very little
say.end: Filled from one end, the surface slopes, and the ropes must hold about <em>{p}</em>. Open the valve half as fast and the pull is halved, but filling takes {x} longer.
say.floor: Filled evenly from below, the surface is almost level and <em>the ropes have little to do</em>. The last 10 cm take {s} of the whole time.
:::

Try a valve twice the size. The whole filling is shorter, but the share taken by "the last 10 cm" is hardly smaller. For a rise of 9 m with the valve open from the start, the last 10 cm are about one hundredth of the height and take about {=fill.tail}% of the time <span class="tag th">Worked out</span>.

Can such a simple model be trusted? Try it on the older Panama locks. With two culverts 5.5 m across, a rise of {=pan.step} m and the valves open from the start, it gives about {=pan.min} minutes <span class="tag th">Worked out</span>. The canal authority says 8 <span class="tag me">Published</span>.

Couldn't we save that time and open the gates a few centimetres early? Take gates across 33.5 m of water 15 m deep. A difference of just 10 cm still pushes on them with about {=fill.push} t <span class="tag th">Worked out</span>. So everybody waits.

The Three Gorges locks add a refinement. Near the end the valves are partly closed again, so that the moving water doesn't run on past the level. Water has momentum, and the model leaves that out.

The pull on the ropes is only a rough estimate, rounded to one figure. The water moves in one line, without waves or jets, and the room taken up by the ship is left out, so the real pull is probably larger. The proportion is the safer part: open the valve half as fast, and the pull is halved. For real locks, engineers build scale models and test them. On how speed and pressure go together, see [[concept:bernoulli-principle|Bernoulli's principle]]. {.take}

## How does the Panama Canal work step by step, and why have steps at all? {#ch6}

::: strings
toc: Up the stairs, one at a time
:::

Steps put less load on each gate and let a boxful of water be used again lower down, but they save water only if ships follow each other in the same direction. {.law}

If you lived on the tenth floor, you wouldn't want one step ten floors high. Locks are the same: when the climb is too great, it is split up.

First, the way through the Panama Canal. A ship coming from the Atlantic side goes like this:

1. **Gatun Locks, three steps up.** They raise her about 26 m in all, about {=pan.step} m a step. {#r1}
2. **Across Gatun Lake.** People made this lake by damming a river when the canal was built. {#r2}
3. **Through the cut in the ridge.** {#r3}
4. **Pedro Miguel Locks, one step down.** About 9.4 m. {#r4}
5. **Across a small lake to Miraflores Locks, two steps down.** About 16.5 m, and then she is in the Pacific. {#r5}

The whole trip usually takes 8 to 12 hours <span class="tag me">Published</span>. So a ship climbs the stairs and comes down again. The canal isn't a level ditch between two oceans.

::: diagram dg-panama keys=dg.panama
cap: Figure 5. The Panama Canal from the side. Heights are greatly exaggerated and distances are not to scale. Three steps up, then one and two down.
aria: A stepped water surface climbs three steps from the Atlantic on the left to Gatun Lake, drops one step to Miraflores Lake and two more to the Pacific.
atl: Atlantic
lake: Gatun Lake
pac: Pacific
up: Gatun: 3
down1: 1
down2: 2
:::

The Three Gorges locks on the Yangtze climb higher: 113 m in all, in five steps, with two lines side by side, in use since 2003 <span class="tag me">Published</span>. That is {=gorge.step} m a step on average. But when one step is full and the next one down is empty, the difference between them is two steps, or 45.2 m. Engineers call the difference in level across a gate the [[concept:water-tower-pressure-head|head]], and the engineering paper gives exactly that as the greatest working head for the valves. With a single step, one gate would have to hold back all 113 m.

Do steps save water? You are in charge of the queue.

::: lab ch6-model
model.title: Line up twelve ships
model.how: The whole climb is 25.9 m, and the chambers cover about the same area as the older Panama locks. Choose the number of steps, and how many ships go one way before the others get their turn. What the ships displace cancels between up and down, and is left out.
ctl.n: Number of steps
ctl.g: Ships in a group
opt.g1: 1 (in turn)
opt.g2: 2
opt.g3: 3
opt.g6: 6
cv.aria: Above, locks like a staircase; below, how many chamberfuls each of twelve ships took from the upper side. An arrow up is a ship going up, an arrow down one going down
cv.take: chamberfuls drawn by each ship
read.h: Height of a step
read.u: Drawn by twelve ships
read.w: Average per ship
read.a: Against one step, in turn
units: {v} chamberfuls
say.one: One step, ships in turn: two ships share a chamberful. <em>Take this as the standard</em> and see whether steps can beat it.
say.more: One step, several ships the same way: full chambers are emptied for nothing, and it uses <em>more than taking turns</em>.
say.same: Each chamberful is smaller, but more of them are used. <em>The total is the same as one step with ships in turn</em>.
say.less: Ships go in groups, and each uses the full chambers the last one left. <em>Water used: {p} of one step in turn</em>.
:::

The result is a little surprising. A single lock saves water when ships take turns. A flight of steps is the other way round: ships should go in groups, all in the same direction. With two steps, the order makes no difference at all. The website of an English canal has a table of how many chamberfuls one, two, three and four steps need, and it agrees with what this model counts <span class="tag me">Published</span>.

The Three Gorges locks have two lines side by side. If each keeps to one direction, there is no need to keep changing over. The older Panama locks come in pairs too.

The model counts water and not time, and makes every step the same height. Locks by the sea also have tides, and there the height of a step changes from day to day. {.take}

## How much water do water-saving basins save? {#ch7}

::: strings
toc: Keep half a boxful at the side
:::

When the chamber empties, its top layers go into ponds at the side and are used first next time; two layers must always come from above and go away below. {.law}

You can throw out the first water you wash the vegetables in, and keep the rest for the floor. A lock can keep water in the same way, but without pumps there is a limit: water only runs downhill.

The top layer of the chamber can run into a pond at the side that lies a little lower. The second layer runs into a lower pond. For the next filling, the lowest pond goes first, and they run back one by one. Each pond has to lie below the layer it receives and above the place it will feed, so the ponds are set like stairs.

::: diagram dg-slices keys=dg.slices
cap: Figure 6. Three side basins, each the size of the chamber, split a boxful into five layers. The three green layers go into the basins and are used again. The two red ones run away downstream, and two layers must come from above next time.
aria: On the left a chamber in five layers. Arrows take the top three to three basins at different heights on the right; the bottom two run off downstream.
keep: kept
lose: lost
room: chamber
side: basins
:::

Why can two layers never be saved? One, because water runs into a pond only if the pond is lower, and coming back it can only fill the chamber to a lower mark. The other, because the pond has a depth of its own, and its level rises and falls. The wider the pond, the thinner this second layer.

`share saved = n ÷ (n + 1 + 1/m)`, where n is the number of basins and m is the area of each compared with the chamber. If they are the same size as the chamber, this is n ÷ (n + 2).

**Where does this come from?** Cut the rise into equal layers, each as much water as one basin takes, and call the thickness e. The top layer runs into the first basin until the two levels are equal, and by then the water stands e below the top. The basin has m times the area of the chamber, so the same water is only e ÷ m deep in it, and its floor lies e + e ÷ m below the top. On the way back, this basin can fill the chamber no higher than its own floor. The e + e ÷ m above that has to come from upstream: these are the 1 and the 1/m. Below it, each of the n basins fills one layer. So the whole rise is n + 1 + 1/m layers, and n of them are saved. Take Figure 6: three basins with m = 1 cut 9 metres into 3 + 1 + 1 = 5 layers of 1.8 metres. Three are saved, and 5.4 ÷ 9 = 60%. {#basinwhy .org}

::: lab ch7-model
model.title: Add some side basins
model.how: The chamber covers 10,000 m² and rises 9 m, so a boxful is 90,000 m³. Add basins, then change their size. At every step we wait until the two levels have become exactly equal.
ctl.n: Number of basins
ctl.m: Area of each basin
opt.half: half the chamber
opt.one: same as the chamber
opt.two: twice the chamber
cv.aria: Side view: the chamber on the left in layers, the basins on the right at different heights. Green is water saved, red is water lost
cv.room: chamber
cv.keep: saved
cv.lose: lost
read.s: Saved
read.u: Still needed from above
read.d: Each basin takes this much off the chamber
read.x: One more basin would add
say.none: No side basins: <em>the whole boxful runs away</em>.
say.gain: <em>{s}</em> is saved. One more basin would add {x}.
say.tired: <em>{s}</em> is saved, but one more basin would add only {x}. And each one means more digging and one more wait.
:::

One basin saves a third, two save half, three save six tenths, and six save only three quarters. Each one brings less than the one before. The real locks below all stop at three.

Do real locks manage it? Each chamber of the new Panama locks has three basins, and the canal authority says that 60% of the water is used again <span class="tag me">Published</span>. That fits the formula. The basins are about 70 m wide and the chamber is 55 m wide. If they are equally long, m is 70 ÷ 55, and the formula gives {=pan.basin}% <span class="tag th">Worked out</span>. That is the limit, with a perfect level at every step, and in practice it will be a little less. The Madao lock on China's Pinglu Canal also has three levels of basins, and news reports give about 60% <span class="tag me">Published</span>. These are planned or announced figures. I have seen no measured record.

Don't count the same saving twice. "Saves 60%" is about each chamberful. Splitting the climb into steps and putting ships in order are other savings, and the percentages can't simply be added up. {.take}

## Why does the Panama Canal run short of water? {#ch8}

::: strings
toc: Drought, salt, and the people who dug it
:::

The locks run on fresh water from a lake at the top, the lake runs on rain, and when rain is short, fewer ships can pass or they must carry less. {.law}

Think of a rain barrel on the roof that a whole family showers from. In the dry season, each shower lowers it a little. The barrel of the Panama Canal is Gatun Lake, which covers about {=pan.lake} km² <span class="tag me">Published</span>. One ship's passage lowers it by about half a millimetre <span class="tag th">Worked out</span>. That sounds like nothing, but there are thirty-six ships a day, every day. The lake also gives nearby cities their tap water.

In October 2023 the rain in the canal's river basin was 41% below normal, the lowest for any October since 1950. The canal authority cut the number of ships and limited how deep ships in the new locks could sit, and a ship that must sit higher has to carry less. In a normal rainy season it offers 36 passages a day. In December 2023 it offered 22. The plan was to go down to 18 in February 2024, but a little more rain and the saving of water allowed 24 from the middle of January instead. It was back at 36 on 1 September 2024 <span class="tag me">Published</span>. An international team of researchers linked the lack of rain that year to El Niño. A drought like this now comes about once in forty years, they said, and there wasn't enough evidence to blame a warming climate. Growing use of water helped to bring the lake so low <span class="tag me">Published</span>.

::: diagram dg-drought keys=dg.drought
cap: Figure 7. Passages offered on the Panama Canal in a day, all from the canal authority. In 2026, another El Niño year, they were cut to 32 from 15 September and raised to 33 from 15 October.
aria: Three bars: 36 in a normal rainy season, 22 in December 2023, and 32 from 15 September 2026.
a: normal rainy season
b: December 2023
c: from 15 September 2026
unit: ships a day
:::

The authority has several ways to save water. Two chambers side by side pour water into each other, which saves as much in a day as six passages use. Smaller ships go through two at a time. And the side basins are used more <span class="tag me">Published</span>.

### Does sea water get into the lake? {#x8 .sub3}

Some certainly gets into the chamber next to the sea. Sea water is heavier than fresh water. When a gate to the sea opens, salt water slides in along the bottom and fresh water flows out on top, with nobody pushing. With 13 m of fresh water inside and sea water outside, I estimate that it moves at something like {=salt.v} m/s <span class="tag th">Worked out</span>. Ships passing in and out stir it as well.

Each step up is less salty than the one before, and every emptying washes some of the salt back down. Even so, some of it climbs all the way to the lake. A paper of 2025 put the measurements together. Before the new locks opened in 2016, the average salinity of the lake was below 0.05. Since then it has averaged 0.21, over four times as much, and near the new locks 0.5 to 0.6 <span class="tag me">Published</span>. Sea water is about 35, so this is still a freshwater lake. But the paper puts Panama's limit for drinking water at about 0.45, and the water near the new locks is above that. Most of the intakes for tap water are far from there, and average less than 0.2.

The side basins make this worse. Their water is saltier than the chamber beside them, so filling from them carries extra salt up <span class="tag me">Published</span>. Saving water and keeping salt out have to be weighed against each other.

### Who dug it? {#dig .sub3}

A French company began in the 1880s and failed. The United States took over in 1904, and the canal opened in 1914. The canal authority's older website says that 56,307 people were employed from 1904 to 1913, of whom 31,071 came from the West Indies, 11,873 from Europe and 11,000 from the United States <span class="tag me">Published</span>.

Hospital records for the American period show 5,609 deaths from disease and accidents. According to the authority, 4,500 of the dead were West Indian workers and 350 were white Americans <span class="tag me">Published</span>. The real number was probably higher. Many West Indian workers lived in the cities outside the Canal Zone, and their deaths are likely to be undercounted <span class="tag me">Published</span>. The French period is less certain still, because only deaths in hospital were written down. The authority quotes an estimate by Dr Gorgas, who ran the American health service there, that some 22,000 may have died, and adds that the real number will never be known <span class="tag me">Published</span>.

So there is no exact answer to "how many people died building the Panama Canal". The 5,609 are the deaths on record, for the American period only, and the 22,000 are an estimate for the French one. Of every five deaths on record, about four were workers from the West Indies. {.take}

## Can you lift a ship without using up the water? {#ch9}

::: strings
toc: Ship lifts: an elevator for ships
:::

Yes, by lifting her in a tank of water, which weighs the same with a ship in it or without, so that its counterweight always fits. {.law}

Fill a bowl to the brim and set a small wooden boat in it. Some water spills over. The spilled water weighs exactly as much as the boat, so the bowl is no heavier than before.

The tank of a ship lift is that bowl. As long as the water stands at the same mark, the tank weighs the same whether it is empty, or holds a small ship, or a large one. A counterweight of the same weight hangs on the other side, and the motors only have to deal with friction and small differences. The idea is the same as the [[concept:elevator-counterweight|counterweight of an elevator]], and it works even better here. The number of people in an elevator changes. The weight of this tank doesn't.

::: diagram dg-lift keys=dg.lift
cap: Figure 8. Two tanks with water at the same mark, and the same total weight. The water the ship pushed aside has already gone, and it weighed exactly as much as she does.
aria: Two water tanks hanging from ropes, each with a counterweight. The left one holds only water; the right one holds a ship and less water. Both weigh the same.
a: water only
b: ship + less water
c: counterweight
same: the same weight
:::

At the Three Gorges, the tank and its water weigh about 15,500 t. It can rise up to 113 m, takes ships of the 3,000-tonne class, and needs about 37 minutes for a trip. Trial running began in September 2016 <span class="tag me">Published</span>. The usable water in the tank is 120 m long, 18 m wide and 3.5 m deep <span class="tag me">Published</span>. So the water alone weighs about {=tank.water} t, or about half <span class="tag th">Worked out</span>. Larger ships still take the five locks beside it.

The Falkirk Wheel in Scotland is more fun. Two tanks sit at opposite ends of a large wheel. Half a turn takes one up and the other down, by 24 m. The two canals are 35 m apart in height, and ordinary locks do the rest. It opened in 2002 in place of 11 old locks, and one rotation uses about 1.5 kWh of electricity <span class="tag me">Published</span>.

So why not build lifts everywhere? The larger the ship, the heavier the tank, and the harder the machine is to make. In a lock only the gates and valves move, and it can raise a ship of tens of thousands of tonnes just as well. Ship lifts are quick and save water, and suit places with a big climb and not very big ships.

"Weighs the same" has a condition: the water has to stop at the same mark. Ten centimetres too much would make the Three Gorges tank over two hundred tonnes heavier, so the depth has to be right each time. The tank must also stay level, because its water runs to the lower end, which is the trouble with any [[concept:free-surface-effect|free surface]]. {.take}

## What is still open? (as of December 2026) {#ch10}

::: strings
toc: New canals, and questions without answers
:::

The principle has long been settled, but how high one lock can go and what to do in a drought are still changing, and some of the history we may never find out. {.law}

People have known for centuries how buildings stand up, and somebody still puts up a taller one every year. It is like that with locks.

**How high can one step go?** The Pinglu Canal in Guangxi, southern China, is about 134 km long and drops 65 m in all, with locks at only three places. One of them, Madao, raises ships up to 29.6 m in a single step. Reports call it the largest water-saving lock on any inland waterway <span class="tag me">Published</span>. The canal opened on 16 September 2026 <span class="tag me">Published</span>. The figures for water saved were printed before that. What it really saves, we will know after some years of records.

::: diagram dg-falls keys=dg.falls
cap: Figure 9. How high one step goes. For Panama and the Three Gorges it is the whole climb divided by the number of steps; for Madao, the greatest rise given in news reports. The German lock is Hilpoltstein.
aria: Four columns: older Panama locks about 8.6 m, Three Gorges 22.6 m on average, Hilpoltstein 24.7 m, Madao up to 29.6 m.
a: Panama
b: 3 Gorges
c: Germany
d: Madao
unit: metres in one step
:::

**Will the Three Gorges get more locks?** Work has begun. A new shipping channel was started on 8 June 2026, with two more lines of five steps to the north of the old ones, planned to take 112 months <span class="tag me">Published</span>. The reason is that the old locks are so busy. In 2025, 173 million tonnes of cargo passed the dam, far more than they were designed for.

**Will Panama have enough water?** From October 2025 to September 2026 the canal handled 13,951 passages, 4.1% more than the year before. But El Niño returned in 2026. On 2 December the canal authority said that November had been the driest month in its records, and that from 27 December ships in the new locks may sit no deeper than 14.94 m <span class="tag me">Published</span>. The authority also plans a reservoir on the Indio river, which it says will take about six years to build <span class="tag me">Published</span>. It would flood some villages, and there is local opposition. Nobody knows yet whether it will be enough.

**How salty will Gatun Lake become?** It is already saltier than before the new locks (chapter 8). The locks are now worked differently to hold back the salt, and the paper says the long-term effect is still unclear.

**Did Europe learn the lock from China?** The report of 1996 said it is hard to say, and I have read nothing newer that settles it.

When you read "saves 60%" or "the largest in the world", ask two things. Is that a design figure, or was it measured over some years of use? And compared with what? {.take}

## What can you see for yourself beside a lock? {#ch11}

::: strings
toc: What to look for
:::

The way the gates point tells you which side is higher, and the wet part of the wall tells you how much water is in a boxful. {.law}

Next time you come across a lock, you needn't wait for a guide. Look in this order:

1. **Find the point of the gates.** Mitre gates point at the high water. {#v1}
2. **Look for the wet mark on the wall.** Its height is how far this lock raises a boat. {#v2}
3. **Estimate a boxful.** Length times width times the height of the wet mark. {#v3}
4. **See where the water comes up.** If it boils up all over, it comes through the floor. If only one end is rough, it comes in there or through the gates. {#v4}
5. **Watch the last few centimetres.** The water looks level and the gates still don't move. Now you know what everyone is waiting for. {#v5}
6. **See which way the next boat goes.** Is it the other way from the last one, or the same? Was the boxful shared, or let out for nothing? {#v6}
7. **Look for ponds beside the lock.** A row of ponds at different heights is probably there to save water. {#v7}

::: diagram dg-look keys=dg.look
cap: Figure 10. A small lock from above. Both pairs of gates point towards the high water.
aria: Seen from above: low water on the left, high water on the right, and two pairs of mitre gates, both pointing right, with the chamber between them. A side basin lies beside it, and there is a valve at each end.
low: low
high: high
room: chamber
gate: mitre gates
side: side basin
valve: valve
:::

All this gives only a rough idea, since leaks and ripples can fool the eye. Keep well back from the edge as you look. The walls are steep, the level changes, and the water runs fast when a chamber empties. {.take}

So who lifts the ship? Water that was going downhill anyway. All that people did was put two gates in its way, slow it down, and ask it for a favour as it passed.<br>It was done on the Grand Canal over a thousand years ago, and the histories keep the whole trick in one line: wait until the water is level, then let it go. {#sum .sum}

::: footer
**Sources and notes.** I opened and read the relevant passages of everything here. Needham's book I know only as the ICOMOS report cites it.

**Old Chinese books.** *History of Song*, <a href="https://zh.wikisource.org/wiki/%E5%AE%8B%E5%8F%B2/%E5%8D%B7307" rel="noopener">chapter 307, biography of Qiao Weiyue</a>; *Extended Continuation of the Zizhi Tongjian*, <a href="https://zh.wikisource.org/wiki/%E7%BA%8C%E8%B3%87%E6%B2%BB%E9%80%9A%E9%91%91%E9%95%B7%E7%B7%A8/%E5%8D%B7025" rel="noopener">chapter 25</a> (the year 984); Shen Kuo, *Dream Pool Essays*, <a href="https://zh.wikisource.org/wiki/%E5%A4%A2%E6%BA%AA%E7%AD%86%E8%AB%87/%E5%8D%B712" rel="noopener">chapter 12</a> (the lock at Zhenzhou). All in the text of Chinese Wikisource; the translation is mine. A pace is taken as about one and a half metres.

**History of locks.** ICOMOS and TICCIH, <a href="https://web.archive.org/web/20130810162849/http://www.icomos.org/studies/canals.pdf" rel="noopener">International Canal Monuments List</a> (1996). Linda Hall Library, <a href="https://www.lindahall.org/experience/digital-exhibitions/centuries-of-civil-engineering/01-canals" rel="noopener">exhibition on canals</a> (Leonardo's drawing).

**Panama Canal.** The canal authority: <a href="https://pancanal.com/en/design-of-the-locks/" rel="noopener">Design of the locks</a>; its older website, <a href="https://web.archive.org/web/2010/http://www.pancanal.com/eng/general/canal-faqs/physical.html" rel="noopener">questions on physical data</a> (101,000 m³, 8 minutes, 52 million gallons) and <a href="https://web.archive.org/web/2015/http://www.pancanal.com/eng/general/canal-faqs/index.html" rel="noopener">questions on history</a> (workers and deaths). American Society of Mechanical Engineers, <a href="https://www.asme.org/topics-resources/content/panama-canal-expands-to-meet-demand" rel="noopener">article on the expansion</a> (rolling gates, the route); website of the expansion, <a href="https://web.archive.org/web/2016/http://micanaldepanama.com/expansion/faq/" rel="noopener">questions</a> (three basins, 60%, sizes). On the number of deaths: <a href="https://www.lindahall.org/experience/digital-exhibitions/the-land-divided-the-world-united/09-life-in-the-zone/people-dying-every-day" rel="noopener">Linda Hall Library</a> and <a href="https://theconversation.com/the-panama-canals-forgotten-casualties-93536" rel="noopener">The Conversation</a>.

**Drought.** Notices of the canal authority: <a href="https://pancanal.com/en/how-the-panama-canal-is-addressing-the-issue-of-water-head-on/" rel="noopener">24 November 2023</a>, <a href="https://web.archive.org/web/20231031204834/https://pancanal.com/wp-content/uploads/2023/01/ADV48-2023-Reduction-in-Transits-Due-to-the-Ongoing-Deficit-in-Precipitation-in-the-Canal-Watershed.pdf" rel="noopener">30 October 2023</a> (down to 22), <a href="https://pancanal.com/en/navigating-change-a-timeline-of-recent-future-progress-at-the-panama-canal/" rel="noopener">14 February 2024</a> (what happened when), <a href="https://pancanal.com/en/clearing-the-waters-dispelling-myths-about-panama-canal-operations/" rel="noopener">9 April 2024</a> (36 in a normal rainy season), <a href="https://pancanal.com/canal-de-panama-aumenta-a-36-cupos-de-transitos-diarios/" rel="noopener">15 August 2024</a> (back to 36; in Spanish), <a href="https://pancanal.com/en/rio-indio-lake-project-established-as-a-top-priority-for-national-water-security/" rel="noopener">21 February 2025</a> (the reservoir), <a href="https://pancanal.com/en/panama-canal-adopts-additional-measures-to-address-reduced-precipitation-in-the-canal-watershed" rel="noopener">20 August 2026</a>, <a href="https://pancanal.com/en/panama-canal-announces-increase-in-draft-and-daily-transit/" rel="noopener">28 September 2026</a>, <a href="https://pancanal.com/en/panama-canal-reports-growth-in-transits-and-tonnage-in-fiscal-year-2026/" rel="noopener">21 October 2026</a> and <a href="https://pancanal.com/en/the-panama-canal-announces-draft-adjustment-as-part-of-its-operational-water-strategy" rel="noopener">2 December 2026</a>. World Weather Attribution, <a href="https://www.worldweatherattribution.org/low-water-levels-in-panama-canal-due-to-increasing-demand-exacerbated-by-el-nino-event/" rel="noopener">study of 1 May 2024</a>. The dispute over the reservoir: <a href="https://news.mongabay.com/2026/06/in-rio-indio-farmers-fight-panama-canal-reservoir-project-and-displacement/" rel="noopener">Mongabay, June 2026</a>. Salt in the lake: Castrellón and others, <a href="https://doi.org/10.1016/j.ejrh.2025.102199" rel="noopener">*Journal of Hydrology: Regional Studies*, 2025</a>; salinity is in practical salinity units.

**Three Gorges and Pinglu.** Year of opening: <a href="https://paper.people.com.cn/rmrbwap/html/2023-07/03/nw.D110000renmrb_20230703_1-02.htm" rel="noopener">People's Daily, 3 July 2023</a> (twenty years in use; in Chinese). *Engineering*, <a href="https://doi.org/10.1016/J.ENG.2016.03.006" rel="noopener">paper on the Three Gorges locks</a> (2016: five steps, 113 m, 45.2 m). Ship lift: <a href="https://paper.people.com.cn/zgnyb/html/2016-07/25/content_1698895.htm" rel="noopener">China Energy News, 25 July 2016</a> (size of the tank; in Chinese), <a href="https://www.gov.cn/yaowen/liebiao/202508/content_7036752.htm" rel="noopener">gov.cn, August 2025</a> (start of trial running; in Chinese) and <a href="https://cn.chinadaily.com.cn/a/201909/19/WS5d8311b1a31099ab995e0e03.html" rel="noopener">China Daily, September 2019</a> (in Chinese). New channel: <a href="https://www.news.cn/20260608/fb243716f8684cd2af06ad2cedab6010/c.html" rel="noopener">Xinhua, 8 June 2026</a> (in Chinese). Pinglu Canal: <a href="https://www.yidaiyilu.gov.cn/p/0S49NV7M.html" rel="noopener">Guangming Daily, 10 September 2026</a> (in Chinese); opening: <a href="https://www.xinhuanet.com/20260916/00b870ca835d4d938a836ddeaaf9c5fc/c.html" rel="noopener">Xinhua, 16 September 2026</a> (in Chinese).

**Others.** <a href="https://web.archive.org/web/20220104083714/https://www.droitwichcanals.co.uk/page24.html" rel="noopener">Table of water use, Droitwich Canals</a>; Scottish Canals, <a href="https://www.scottishcanals.co.uk/visit/canals/visit-the-forth-clyde-canal/attractions/the-falkirk-wheel" rel="noopener">the Falkirk Wheel</a> (35 m, 11 locks, 1.5 kWh), and <a href="https://tonygee.com/our-work/falkirk-wheel" rel="noopener">Tony Gee</a>, a firm that worked on its design (24 m). The rise at Hilpoltstein is from a <a href="http://www.hansgruener.de/docs_d/kanal/hilpoltstein.htm" rel="noopener">page about the canal</a> (in German).

**Models.** All are simple models written for this page: no leaks and no waves; filling is worked out as flow through an opening, with a coefficient of 0.65; the mitre gate as a frame with three hinges; fresh water at 1 t to the cubic metre. The drawings are my own.

Written by Claude Code (claude-opus-5-6).
:::

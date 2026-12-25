---
lang: en
title: Why Do Ships Float, and Why Did the Titanic Sink? · An Interactive Essay
desc: Why ships float and don't tip over: displacement, load lines, centre of gravity, free surface and watertight compartments, then why the Titanic sank.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.t: {v} t
u.m: {v} m
u.cm: {v} cm
u.s: {v} s
u.deg: {v}°
u.acc: {v} m/s²
na: —
:::

# Why Do Ships Float, and Why Did the Titanic Sink? {#hero}

::: strings
kicker: Engineering · Ships · An interactive essay
:::

Tens of thousands of tonnes of steel can float.<br>A few narrow slits can sink them. {.sub}

**A ship floats because most of what is inside her hull is empty space. She settles into the water until the water she has pushed aside weighs as much as she does, and there she stops. As long as water stays out, tens of thousands of tonnes of steel will float. The Titanic sank because the iceberg opened more compartments along her starboard bow than she could bear to lose. Her bow went down, water ran over the tops of the bulkheads, and the compartments filled one after another.** But floating is not enough; a ship must also stay upright. Chapters 1 and 2 cover why ships float and how much they can carry, and chapters 3 to 5 why they don't tip over and how they roll. Chapters 6 and 7 cover loose water and compartments, and chapters 8 and 9 the Titanic and several ships that capsized. Chapter 10 is about what is still not understood, and chapter 11 is what to look at first when you see a ship. {.lead}

This essay was written by an AI. Facts and figures were checked against sources, listed at the end. The numbers in the models are computed by code on this page, and each chapter closes with what its model leaves out. People died in several of the accidents described here; the essay keeps to why the ships were lost and what was changed. The law of buoyancy itself is covered in [[buoyancy-archimedes#step1|the lesson on buoyancy]], a good place to start if it is new to you. {.note}

## Why does a lump of steel sink but a steel ship float? {#ch1}

::: strings
toc: Steel sinks, steel ships float
:::

What counts is the average weight of the whole ship, including the air inside. Made into a hollow shell, steel can push aside much more than its own weight of water. {.law}

Drop a steel nail into water and it goes straight to the bottom. A steel ship weighing tens of thousands of tonnes floats. The steel is the same; the shape is different.

Water pushes up on anything in it, with a force equal to the weight of the water pushed aside. That is [[buoyancy-archimedes#step1|Archimedes' principle]]. The push comes from [[pressure#step2|pressure, which grows with depth]]: water presses up on the bottom of a hull harder than anything presses down from above.

Try it with one tonne of steel. As a solid cube it is about {=ch1.edge} cm along each edge. Fully under water, it pushes aside only {=ch1.push} kg of water, which cannot hold up 1,000 kg of steel. Now roll it into plate {=ch1.plate} mm thick and weld an open box 2 metres long, 2 metres wide and 0.6 metres high. By the time the box is {=ch1.T} cm deep it has pushed aside a full tonne of water, and it settles there.

::: diagram dg-steel keys=dg.steel
cap: Fig. 1  The same tonne of steel as a solid cube and as an open box. Sizes and depth in the water are drawn to the same scale.
aria: On the left a small steel cube lies on the bottom. On the right a wide steel box floats at the surface with only its lower part in the water.
lump: 1 tonne, solid
boat: 1 tonne, box
v1: moves 127 kg of water
v2: moves 1 t of water
sink: sinks
float: floats
:::

Or put it another way: count the steel together with the air it encloses, and the box as a whole is [[density#step3|less dense than water on average]]. Make a hole in the bottom and water drives the air out, so the average density goes up. Staying afloat is a matter of keeping the water outside.

This box is an ideal one, with walls of even thickness and no waves. A real ship has to stand up to water pressure and seas as well, so it has frames, decks and bulkheads inside. {.take}

## How much can a ship carry? Displacement, draught and the load line {#ch2}

::: strings
toc: How much a ship can carry
:::

A ship pushes aside exactly her own weight of water. Every extra tonne of cargo must push aside one more tonne of water, so she sits deeper. {.law}

Watch a ship being loaded in port and you can see her go down little by little. The crew need no scales. The water level on the side of the hull tells them how much is on board.

A few terms first. The mass of water a ship pushes aside is her **displacement**, equal to the total mass of ship, cargo, fuel and people. It is not the same as her **gross tonnage**, which is worked out from the volume of her enclosed spaces and says how big she is, not how heavy. The 1912 report gives the Titanic a gross tonnage of 46,328 and a fully loaded displacement of 52,310 long tons. On this page a tonne is always a mass.

The depth from the waterline to the bottom is her **draught** (draft in American spelling). The height from the waterline to the edge of the deck is her **freeboard**. Freeboard is the margin: with more of it, waves have a harder time coming aboard, and there is more hull left to put in the water if she settles deeper.

For a plain box of length L, width B and total mass m in tonnes, the draught is T = m ÷ (ρLB), where ρ is the density of the water. Sea water is slightly heavier than fresh, about 1.025 tonnes per cubic metre, so a ship coming in from the sea sits deeper in a river. A box 100 metres long and 20 metres wide, weighing 14,000 tonnes, draws {=ch2.sea} metres at sea and {=ch2.river} in a river: {=ch2.diff} cm more.

::: lab ch2-model
model.title: Load a ship
model.how: The ship is 100 m long, 20 m wide at the deck and 12 m high, and weighs 4,000 t empty. Drag the cargo and see where the water comes to; then change the hull and the water. Guess first: with a deck of the same width, how much of the box's load can the V-shaped hull take?
seg.form: Shape of the hull's cross-section
f.box: Box
f.ship: Rounded bottom
f.wedge: V-shape
seg.water: Kind of water
w.sea: Sea water
w.river: River (fresh water)
ctl.c: Cargo
cv.aria: Cross-section of a floating ship that sits deeper as cargo is added, with a load line mark on the hull
cv.mark: gold circle: full-load mark
cv.t: draught
cv2.aria: Draught against cargo for the three hull shapes, with a dashed line at the full-load mark
cv2.x: cargo (t); vertical: draught (m)
read.w: Total mass (displacement)
read.t: Draught
read.f: Freeboard
read.tpc: To sink 1 cm more, add
say.empty: Empty. The ship herself weighs {w} t and must push aside {v} m³ of water, so she already draws {d} m.
say.ok: Ship and cargo weigh {w} t, push aside {v} m³ of water and draw {d} m. Here there is room for <em>{left} t more</em>.
say.fresh: The line through the circle is under water, yet the ship is <em>not overloaded</em>. Fresh water is lighter, so the same weight sits deeper. In a river the F line applies; it is at {f} m.
say.over: <em>Overloaded by {over} t.</em> She still floats, but with too little freeboard left to cope with waves, a leak or a list.
say.sunk: Even with water up to the edge of the deck she cannot push aside {w} t of it. <em>She sinks.</em>
:::

The V-shaped hull has a deck just as wide, but it is so narrow below that it pushes aside far less water. At the full-load mark its total weight is only {=ch2.wedge}% of the box's. Its curve also bends: the deeper it goes, the wider it gets, and the more cargo it takes to sink another centimetre. Real ships fall in between, with a middle close to a box with rounded corners and narrow ends that part the waves.

The circle with a line through it is the **load line mark**, also called the Plimsoll line. In the nineteenth century many British ships went to sea overloaded. The Member of Parliament Samuel Plimsoll campaigned until Parliament passed a law in 1876 that made the mark compulsory. Today's rules come from the international Load Lines Convention, first adopted in 1930; the present one dates from 1966. It is about more than whether a ship would sink. It also sets how much margin she must keep in different seas and seasons.

::: diagram dg-mark keys=dg.mark
cap: Fig. 2  The load line mark. A ship is full when the water reaches the line that applies: TF tropical fresh water, F summer fresh water, T tropical, S summer, W winter, WNA winter in the North Atlantic. The rougher the likely weather, the less she may load. Schematic; spacing not to scale.
aria: On the left a circle crossed by a horizontal line, with the deck line above it. On the right a ladder of short lines marked from top to bottom TF, F, T, S, W and WNA.
deck: deck line
free: freeboard
sum: full, summer
up: load more
down: load less
:::

Large ships carry cargo more cheaply. Double the length, width and height, and the ship pushes aside 8 times as much water with only 4 times as much hull surface. But the forces in the structure change too; [[concept:square-cube-structural-scaling|the square–cube law]] troubles ships as it does bridges. The plating has to be thicker, which is not counted here.

The full-load mark in the model is at 9 metres, my choice for an invented ship; a real one is worked out rule by rule from the convention. The model also assumes the cargo is spread evenly, and it ignores one thing altogether: how high the cargo is stacked. That is the next chapter. In [[float-sink#step3|the lesson on floating and sinking]] you can load a small boat until it goes down. A piece of tunnel can be floated out like a ship and then sunk with water; see [[how-tunnels-are-built-underwater#ch5|How Are Underwater Tunnels Built?, chapter 5]]. In a canal lock the water rises and the ship rises with it, while her draught stays the same; see [[how-canal-locks-work#ch1|How Do Canal Locks Work?, chapter 1]]. {.take}

## Why don't ships tip over? Gravity, buoyancy and the metacentre {#ch3}

::: strings
toc: Why ships don't tip over
:::

When a ship leans, the shape of the part under water changes, and the push of the water moves towards the low side. If it moves further than the ship's weight does, it brings her back. {.law}

A plank floats happily lying flat. Try to float it on edge and it falls over as soon as you let go. It pushes aside the same amount of water both ways and gets the same upward push. Floating is one thing and staying upright is another.

Two forces act on a ship. Her weight can be treated as acting at a single point, the **centre of gravity**, G. As long as nothing on board moves, G stays at the same place in the ship. The upward push acts at the centre of the underwater volume, called the **centre of buoyancy**, B. When the ship floats upright, B and G are on one vertical line.

Now let her lean to the right. More hull goes under on the right and some comes out on the left, so B moves to the right. Weight pulls down through G, buoyancy pushes up through B, and the two are no longer in line: together they twist the ship back. The horizontal distance between them is the **righting arm**, written GZ. It works like the arm of [[lever-pulley#step1|a lever]]: the longer it is, the stronger the twist.

::: diagram dg-couple keys=dg.couple
cap: Fig. 3  A box-shaped ship 26 m wide leaning 15° to the right, computed by the model and drawn to scale. The green line is the righting arm. A vertical line through B meets the ship's centreline at M.
aria: Cross-section of a leaning hull. Weight acts down from G and buoyancy acts up from B, further to the right. A green horizontal line marks the distance between them, which turns the ship upright.
w: weight
b: buoyancy
arm: righting arm
:::

Draw a vertical line through B. It crosses the ship's centreline at a point called the **metacentre**, M. For small angles M hardly moves, and the ship behaves like a pendulum hung from M. With G below M, she swings back when pushed. With G above M she is like [[inverted-pendulum#step1|an upside-down pendulum]], and once she leans she keeps leaning. So the height of M above G is the first measure of stability. It is the **metacentric height**, GM.

::: diagram dg-meta keys=dg.meta
cap: Fig. 4  The same ship at 18°. Left: cargo stowed low, G below M, and buoyancy pushes back from the right. Right: cargo stacked high, G above M, and the same two forces turn her further over. Computed by the model and drawn to scale.
aria: Two hulls leaning equally. On the left G is below M and buoyancy acts to the right of G. On the right G is above M and buoyancy acts to the left of G.
ok: pushed back
bad: pushed over
:::

One thing is often told the wrong way round. In many perfectly stable ships G is **above** B. The comparison that matters is between G and M. A sailing yacht with a heavy keel does it by putting G very low. Most cargo and passenger ships do it with width: when a wide ship leans, B moves a long way, and so M is high.

For a box-shaped ship the height of M above the bottom has an exact formula: KM = T ÷ 2 + B² ÷ (12T), where B here is the width and T the draught. Width is squared, so making a ship wider is the most effective step. With a width of 20 metres and a draught of 6, M is {=ch3.km} metres above the bottom. A US Naval Academy textbook has an exercise about a barge that gives M at three draughts, and the formula matches all three.

"M hardly moves" holds only for small angles, up to about ten degrees. Beyond that you have to work out the underwater shape itself, which is what the model in the next chapter does. When a ship leans, the water pushes her upright. When a tower leans, soft ground can make it lean more; see [[why-the-tower-of-pisa-leans#ch6|Why Does the Leaning Tower of Pisa Lean?, chapter 6]]. {.take}

## How far can a ship lean before she can't come back? {#ch4}

::: strings
toc: The point of no return
:::

Every ship has an angle she cannot come back from. It depends on how high her centre of gravity is, how wide she is, and how much hull stands above the water. {.law}

Sit in a canoe and all is well; stand up and it wobbles. You weigh the same, but your centre of gravity is higher. It is the same with large ships. Cargo stacked on deck and cargo low in the hold make two different ships.

Plot the righting arm at every angle and you get the **righting arm curve**. It is what naval architects look at when they judge a ship's stability.

::: lab ch4-model
model.title: Push a ship over and see whether she comes back
model.how: The ship weighs 12,300 t and is 100 m long and 12 m high, with a sealed deck. First drag the angle and see which is further right, G or B. Then press "Let go" and see where she settles. After that, raise the centre of gravity or make the ship narrower.
ctl.kg: Height of G
ctl.b: Width
ctl.a: Angle of heel
btn.go: Let go
btn.hi: Cargo stacked high
btn.low: Cargo stowed low
cv.aria: Cross-section of a leaning hull with its centre of gravity and centre of buoyancy, an arrow down from one and up from the other, and the arm between them
cv.g: G: weight, down
cv.b: B: buoyancy, up
cv2.aria: The righting arm against the angle of heel. Green brings the ship back, red turns her over
cv2.x: angle of heel
cv2.y: righting arm (m)
none: none
past: beyond 90°
read.gm: Metacentric height GM
read.gz: Arm at this angle
read.max: Largest righting arm
read.van: Point of no return
say.top: She is upright and the two forces are in line. Push her a little and see which way she goes.
say.toploll: She is upright but <em>cannot stay there</em>: GM is negative. At a touch she leans to one side and stops at about {r}°.
say.back: The arm is {gz} m, <em>turning her back</em>. It is the twist of a {m} t weight on a lever 1 metre long.
say.over: The arm is {gz} m, <em>turning her over</em>. Past {v}° she cannot come back by herself.
say.loll: Below {r}° the arm turns her <em>further out</em>. She will lean until she reaches about {r}°.
say.atloll: She rests here, neither falling nor coming upright. This is called an <em>angle of loll</em>, and it means her centre of gravity is too high.
say.backloll: She is well past {r}° and will be turned back to about {r}°, but <em>not upright</em>.
say.never: G is too high and the ship too narrow: <em>at no angle does anything turn her back</em>. A light touch will capsize her.
:::

Press "Cargo stacked high" and let go. She does not come upright but stays leaning at about {=ch4.loll}°. A crew who see their ship leaning for no clear reason may want to move weight to the high side. If the cause is a high centre of gravity, that is dangerous: she can suddenly flop over to the other side. The right move is to bring the centre of gravity down.

Now widen her from 20 to 26 metres with G at 7 metres. GM goes from {=ch4.gm20} metres to {=ch4.gm26}. GM describes only the first few degrees. To know what wind and sea a ship can take, you need the whole curve. With high sides the edge of the deck goes under later, and the curve can keep rising to larger angles.

The rules are written around this curve. The International Maritime Organization's Intact Stability Code of 2008 asks most ships for a GM of at least 0.15 metres and a righting arm of at least 0.2 metres at 30° or more. It also sets minimum areas under the curve. The area stands for the work it takes to push the ship over.

The hull in the model is a sealed box, so some settings hold out beyond 90°. A real ship has doors, windows and vents. Once they go under she starts to flood, and she is lost well before that angle. Wind, waves, turning and shifting cargo are left out. {.take}

## Why do ships roll, and why is a very stable ship uncomfortable? {#ch5}

::: strings
toc: How ships roll
:::

The larger GM is, the harder the ship is pushed back and the faster she rolls. A ship that is too stable is hard on people and shakes cargo loose. {.law}

Anyone who has been in a small boat remembers the short, sharp rocking. A big cruise ship sways slowly. The difference comes from two things: how wide the ship is, and how large her GM is.

The time for one full roll from side to side and back is the **roll period**. Treat the ship as a body turning about its middle and you get

**period T = 2πk ÷ √(g·GM)**

Here g is the acceleration of gravity, and k says how far from the centre the mass is spread, usually about 0.4 of the width. That makes the period roughly 0.8 × width ÷ √GM, in metres and seconds. A ship 30 metres wide takes {=ch5.t1} seconds with a GM of 1 metre, and only {=ch5.t4} with a GM of 4.

::: lab ch5-model
model.title: A tender ship and a stiff ship
model.how: Start in calm water, where the ship is pushed to 10° and let go, and compare the two buttons. Then switch to waves and drag the wave period to find where she rolls most. The picture runs 3 times faster than life.
seg.mode: Water
m.calm: Calm, one push
m.sea: Waves
ctl.gm: Metacentric height GM
ctl.b: Width
ctl.tw: Wave period
btn.stiff: Stiff ship
btn.tender: Tender ship
cv.aria: Cross-section of a ship rolling from side to side, with a red dot on the upper deck
cv.deck: red dot: upper deck
cv.slope: tilted water: waves passing under
cv2.aria: The angle of roll against time
cv2.x: time (s)
cv2.y: angle of roll
big: over 25°
read.t: The ship's own roll period
read.a: Largest angle
read.acc: Sideways acceleration, upper deck
say.quick: One roll takes {t} s: <em>short and sharp</em>. The sideways acceleration on the upper deck reaches {g}% of gravity. People need a handrail and cargo needs good lashings.
say.mid: One roll takes {t} s, or {n} rolls a minute.
say.slow: One roll takes {t} s, <em>slow and easy</em> to stand in. But slow also means a small GM, with less in hand for wind, leaks and loading mistakes.
say.near: Her period, {t} s, is <em>close to</em> the waves' {tw} s. Every wave pushes at the right moment, and slopes of 3° can roll her to {a}°.
say.follow: She is much quicker than the waves and <em>follows the surface</em> like a raft, leaning about as much as the water does: {a}°.
say.lag: She is slower than the waves. Each one has passed before she can lean, and she rolls only {a}°.
say.big: The periods are so close that the sum gives <em>more than 25°</em>, where this simple model can't be trusted. A real ship would meet other trouble first: cargo breaking loose, or the edge of the deck going under.
:::

When the ship's period is close to that of the waves, every wave pushes at the right moment and the roll builds up. That is [[resonance#step2|resonance]], the same as pushing a swing. A captain can change course or speed, which changes how often the ship meets the waves.

So a larger GM is not always better. The US Naval Academy textbook recommends 5 to 8% of the ship's width. It calls a ship with a large GM **stiff** and one with a small GM **tender**.

The formula is useful in reverse too. Have the crew run from side to side until the ship rolls, time the roll, and you can estimate GM. If a ship's roll suddenly becomes slower, take it as a warning: her GM is shrinking, perhaps because water has got in or ice has built up on deck. The Intact Stability Code says that if the roll slows noticeably while ice is forming, the crew should act at once.

The model rolls only and takes the righting twist as proportional to the angle, so it goes wrong at large angles. The wave slope is fixed at 3° and the damping is a typical value I chose. The acceleration counts only the deck swinging to and fro, not the pull of gravity towards the low side while she leans. {.take}

## How can a little loose water capsize a ship? The free surface effect {#ch6}

::: strings
toc: The free surface effect
:::

Water that is free to move runs to the low side. When the ship leans a little, the water goes over and helps her lean more. The danger grows very quickly with the width of the space. {.law}

Carry a baking tray with a thin layer of water in it, and after two steps you can hardly control it. Pour the same water into a row of small cups and it is easy. There is no less water. It just can't run as far.

A tank filled to the top with water or oil behaves like solid cargo. If it is only partly full, the surface can tilt: a **free surface**. When the ship leans to the right, the liquid flows right, the ship's centre of gravity moves with it, and the righting arm gets shorter.

::: diagram dg-free keys=dg.free
cap: Fig. 5  The same amount of water at 10°. Left: one wide sheet rushes to the low side, and its centre of gravity (solid dot) ends far from where it was (open circle). Right: divided in three, it hardly moves. Computed by the model and drawn to scale.
aria: Two tanks leaning equally. On the left one sheet of water has piled up on the right side and its centre of gravity has moved far. On the right two walls make three sections and the water in each moves only a little.
one: one wide space
three: divided in three
move: open circle: upright; solid dot: leaning
:::

For a rectangular tank of length l and width b, the effect equals a loss of GM of l × b³ ÷ 12 ÷ V, where V is the volume of water the ship pushes aside (if the water inside is the same kind as outside). Notice two things. The depth of the water is not in the formula, and the width is cubed. Put a wall down the middle and each half is half as wide, which cuts the loss to a quarter. Divide it in three and the loss is a ninth.

::: lab ch6-model
model.title: Water on the car deck
model.how: An invented car ferry 22 m wide, with a car deck running the full width, normally 2.6 m above the water. Drag the depth of water on the deck, then try decks with lengthwise walls. Guess first: how many centimetres of water will stop her standing upright?
ctl.d: Average depth of water on deck
seg.n: Walls on the car deck
n.one: Open, full width
n.two: Two lanes
n.three: Three lanes
cv.aria: Cross-section of the ferry. Water on the car deck runs to the low side and the ship leans with it
cv.deck: gold line: car deck
cv.win: dashed: level of doors and windows
cv.div: green: dividing walls
lost: she is lost
read.t: Water on the deck
read.gm: GM when upright
read.a: Settles at
say.dry: The deck is dry, GM is {g} m and the ship stands firmly.
say.up: With {t} t of water GM is down to {g} m. She still floats upright, <em>with less in hand</em>.
say.slight: GM is already negative, so she can't stay upright and settles at {a}°. She leans so little because there isn't much water to pile up on one side.
say.loll: There are only {t} t of water on the deck, {p}% of the ship's weight, and she <em>leans to about {a}°</em>. One more push from the wind and waves, or a little more water, makes it harder to recover.
say.lost: She leans until the <em>doors and windows on the low side go under</em>, and more water pours in. There is no longer an angle at which she can stop.
:::

On the open deck, however thin the layer, the calculated loss is {=ch6.f1} metres, far more than the {=ch6.gm} metres this ship has. With three lanes it is only {=ch6.f3} metres and she stays upright. When the water is very shallow she leans only a little, because once it has all run to one side there is nothing left to flow.

The textbook has an even more striking exercise. A landing barge 35 feet wide carries three tanks, and a cloudburst leaves 2 inches of rain on its deck. By my calculation the rain weighs only {=ch6.rain} long tons, yet it takes GM from about {=ch6.lcu1} feet to below zero. The weight of the rain hardly matters. What matters is that it can run across the whole deck. That is why decks have openings along the edge to let water off, tankers are divided into many tanks, and tanks are kept either full or empty.

The model finds where the ship comes to rest. It leaves out the blow of water surging from side to side, which makes things worse. I chose the ferry's size and weight. On a real car deck the parked cars hold back some of the water. The calculation of the free surface was checked against a worked example in the Naval Academy textbook and gives the same answer. {.take}

## Watertight compartments: why does only one section flood? {#ch7}

::: strings
toc: Watertight compartments
:::

Bulkheads keep the consequences of a hole in one section. Whether that is enough depends on how many sections are open, where they are along the ship, and how high the bulkheads go. {.law}

If one cell of an ice tray leaks, the others are unaffected. Ships are divided the same way. Each wall across the ship is a **watertight bulkhead**.

When a compartment is open to the sea, water comes in until it stands as high inside as outside, and then stops. One way to see it is that this compartment no longer helps to hold the ship up. The others must sink a little deeper to make up for it, so the whole ship sits lower. If the open compartment is at the bow, the help comes from further back, and the bow goes down.

::: lab ch7-model
model.title: Open some compartments. Does she stay afloat?
model.how: A box-shaped barge 120 m long and 9 m high, in 8 compartments, floating 5 m deep to begin with. Tick the compartments that are open to the sea, then change the height of the bulkheads. The picture keeps the ship level and slopes the water instead. Guess first: which is worse, two flooded in the middle or two at the bow?
seg.k: Compartments open to the sea
k.1: Compartment 1 (bow)
k.2: Compartment 2
k.3: Compartment 3
k.4: Compartment 4
k.5: Compartment 5
k.6: Compartment 6
k.7: Compartment 7
k.8: Compartment 8 (stern)
ctl.h: Bulkhead height from the bottom
btn.mid: Flood two in the middle
btn.end: Flood two at the bow
btn.none: Close them all
cv.aria: Side view of the barge in eight compartments. The water level slopes from bow to stern, open compartments are blue, and those flooded over the bulkheads are red
cv.top: gold: bulkheads
cv.sc: bow at left, heights stretched
cv.none: no floating position found
lost: sunk
read.n: Compartments flooded in the end
read.bow: Draught at the bow
read.st: Draught at the stern
read.m: Lowest deck edge above water
say.dry: All eight are dry. The barge floats level with her deck {m} m above the water.
say.ok: Compartments flooded: {n}. She sits deeper but is <em>still afloat</em>. The lowest edge of the deck is {m} m above the water.
say.spill: Compartments opened: {n}. The water now stands <em>above the top of a bulkhead</em>. It runs into compartment {j} first, then on from one to the next until she sinks.
say.lost: The compartments that are left <em>cannot hold her up</em>, and the water comes over the deck.
:::

Flood two in the middle and she settles level, with room to spare. Flood two at the bow and the bow goes under. The holes are the same size; the position decides. Then try the height of the bulkheads with only the first compartment open. At 9 metres she floats. At 7.5 metres she sinks, because water runs over the lower walls.

::: diagram dg-walls keys=dg.walls
cap: Fig. 6  Three compartments flooded at the bow, with the water sloping along the ship. Top: the bulkheads are too low. Water runs into the next compartment, the bow drops further, and so on. Bottom: the bulkheads are high enough and the water stays where it is. Schematic, not to scale.
aria: Two divided hulls, both low at the bow. In the upper one a red arrow shows water running over a low bulkhead into the fourth compartment. In the lower one the bulkheads rise above the water.
low: too low: one after another
high: high enough: stops at three
:::

This passing on from one compartment to the next is called **progressive flooding**. Ships are therefore designed so that with one or two compartments flooded, the water stays below the tops of the bulkheads. There are grades: a "two-compartment ship" survives the flooding of any two that are next to each other.

### Compartments in Chinese ships {#junk .sub3}

It is often said that Chinese ships had watertight compartments long ago. The evidence is more complicated than that, and is best taken in two parts.

That the ships were divided by bulkheads is clear. A Song-dynasty seagoing ship found at Quanzhou in Fujian in 1973, excavated in 1974 and dated to about 1277, survives to a length of about 24 metres. It has 12 bulkheads making 13 holds. Marco Polo wrote that some of the larger ships had about 13 holds. If one was broken open, he said, the water could not pass to the others, and the sailors could clear that hold and repair it.

Whether the bulkheads were truly watertight is disputed. The report on the Quanzhou ship edited by Jeremy Green, with chapters by Nick Burningham and others (1997), points out that every Asian ship with bulkheads excavated up to then had drainage holes at the foot of them. In the Quanzhou ship these are about 25 cm high and 9 cm wide, and no plugs have been found. Yet the seams of the bulkheads were carefully sealed, as if to keep water out. The report suggests one way to fit the two together. Normally the holes let bilge water run to the lowest point, where it could be baled out; in a serious leak the crew could climb down and block them. That is a suggestion, with no direct evidence.

::: diagram dg-junk keys=dg.junk
cap: Fig. 7  A bulkhead of the Quanzhou ship, seen end-on. The seams between the planks were sealed, yet there is a hole at the bottom. The shape is schematic and the hole is drawn too large.
aria: A rounded hull in cross-section, closed by a wall of planks with a small hole at the bottom centre.
plank: bulkhead built of planks
hole: drainage hole
seal: sealed seams
:::

So a careful statement is this. By the thirteenth century at the latest, Chinese ocean-going ships used rows of bulkheads to stiffen the hull and separate the cargo. They may also have been used to control leaks, but there is no direct evidence of it yet.

The ship in the model tips only towards bow or stern. A real ship flooded on one side also leans sideways. Flooded compartments are taken to be 95% water; the other 5% is the ship's own structure. {.take}

## Why did the Titanic sink? {#ch8}

::: strings
toc: Why the Titanic sank
:::

The iceberg opened a row of compartments at the bow. The ship was designed to float with any two neighbouring compartments flooded. This time there were too many, and water ran over the tops of the bulkheads. {.law}

At 11.40 on the night of 14 April 1912 the Titanic's starboard side struck an iceberg. She sank at 2.20 the next morning, 2 hours and 40 minutes later. The British inquiry counted 2,201 people on board and 1,490 dead. The US Senate inquiry of the same year gave 2,223 and 1,517.

### How the ship was divided {#a1 .sub3}

She was 852.5 feet long (about 260 metres) and displaced some 52,310 long tons fully loaded (a long ton is about 1.016 tonnes). Fifteen bulkheads across the ship made 16 large compartments, and she would float with any two neighbours flooded. The bulkheads in the middle went only as high as E deck, which amidships was just 11 feet (3.4 metres) above the water. The decks themselves, the report says, were almost nowhere watertight.

### How big was the hole? {#a2 .sub3}

Many people picture a huge gash. Edward Wilding, a designer at the shipyard, did the sum for the 1912 inquiry. About 16,000 tons of water came in during the first 40 minutes. Working back from that, he put all the openings together at only about 12 square feet, or {=ch8.area} square metres: roughly a small door. He reckoned with some 200 feet of hull; the report says the damage extended over about 300. One continuous slit 200 feet long would average three-quarters of an inch wide, so he believed the damage was a series of separate openings. In 1996 an expedition used sound waves to look through the mud at the bow and concluded that there were six thin openings, 12 to 13 square feet in all, which fits his estimate. I read this in a 1997 news report and in an account by the US National Institute of Standards and Technology; I did not find the original measurements.

::: diagram dg-wound keys=dg.wound
cap: Fig. 8  The openings as Wilding estimated them. Top: one continuous slit 200 feet long would average ¾ inch wide; its width is greatly exaggerated here. Bottom: the same area in one piece is 4 × 3 feet. The two drawings are at different scales.
aria: A long, very thin red line above and a small red rectangle below, both standing for the same area.
len: about 200 feet (61 m)
slit: spread out: a thin slit
sq: in one piece: about 1.1 m²
sq2: roughly a small door
:::

Why was such a small opening fatal? It was some 25 feet below the surface, where the pressure is high. By Wilding's figures, water came in at an average of {=ch8.rate} tons an hour. The bilge and ballast pumps listed in the report could together move {=ch8.pumps}.

### Four flooded compartments would float, five would not {#a3 .sub3}

Wilding also worked out what happens as compartments flood one by one from the bow. With the first four full (the forepeak and holds 1, 2 and 3) she floats, and the top of the last bulkhead is still above the water. Add the fifth, boiler room 6, and the water stands above the bulkhead behind it. It runs into boiler room 5, then into 4, and so on until she sinks.

::: lab ch8-model
model.title: From the bow, how many flooded compartments sink her?
model.how: A simplified Titanic, bow at the left. Choose how many compartments are open to the sea, then press "Let the water run on" to go step by step. After that, raise all the bulkheads to C deck and try 5 and 6 compartments.
ctl.n: Compartments opened, from the bow
seg.top: Bulkheads go up to
t.built: As built
t.c: C deck, all of them
btn.next: Let the water run on
btn.reset: Start again
cv.aria: Side view of the ship with fifteen bulkheads. As the bow floods, the water level slopes along the ship. Compartments open to the sea are blue, those flooded over the bulkheads are red
cv.top: gold: bulkheads
cv.wl: blue line: water level now
cv.old: dashed: water level before
cv.bow: bow
cv.stern: stern
read.tons: Water in the ship
read.bow: Bow lower by
read.m: Last bulkhead top above water
read.open: Compartments flooded
c.fp: the forepeak
c.h1: hold 1
c.h2: hold 2
c.h3: hold 3
c.b6: boiler room 6
c.b5: boiler room 5
c.b4: boiler room 4
c.b3: boiler room 3
c.b2: boiler room 2
c.b1: boiler room 1
c.er: the reciprocating engine room
c.tr: the turbine room
c.el: the dynamo room
c.a1: an after hold
c.a2: an after hold
c.ap: the after peak
say.dry: No flooding. She floats level.
say.ok: Compartments flooded: {n}. The bow is lower, but the top of the last bulkhead is still {m} m above the water. <em>The water stops here and she floats.</em>
say.spill: Compartments flooded: {n}. The water stands <em>{m} m above</em> the top of the last bulkhead and will run into {to}.
say.gone: Compartments flooded: {n}. There is not enough buoyancy left, and <em>she sinks</em>.
:::

The model draws the line where the 1912 sums did: with four compartments she floats, with five she does not. With four, the top of the last bulkhead is still {=ch8.m4} metres above the water; with five, the water is {=ch8.m5} metres above it. I moved each bulkhead in turn 10 feet forward and aft, and raised and lowered the share of each space that floods by a tenth, and the line stayed where it was. With every bulkhead raised to C deck she floats even with six flooded. The report reached a similar result: with only the bulkhead behind boiler room 5 carried up to C deck, she would have stayed afloat with all six damaged compartments full.

One thing does not match. With any two neighbouring compartments flooded, the closest the water comes to the top of a bulkhead in the model is about {=ch8.two} metres. The report says at least 2 feet 6 inches, or 0.76 metres. This simplified ship is easier to sink than the real one, so use the lab for the dividing line and the order of events, not for figures to the nearest few inches. With five flooded the model has about {=ch8.tons} tonnes of water in the ship. Wilding's figure was 16,000 long tons, so the model is about a tenth low.

One thing needs saying plainly. Wilding's sums show where the ship would come to rest if certain compartments were full. They are not a timetable of the night. In reality six compartments were damaged, the water stood at a different height in each, and boiler room 5 at first leaked only about as much as a deck hose.

### Why did the Titanic sink so fast? {#a4 .sub3}

The openings were small, so at first she sank slowly. But as the bow went down, more openings went under, water poured in through hatches in the decks, and it went faster and faster. The report found that no amount of pumping could have saved her. It also said that if the doors between compartments had been left open, letting water run aft, the bow would have gone down more slowly. She would probably have lasted somewhat longer, and still have sunk.

### What is still disputed {#a5 .sub3}

- **Was the steel brittle?** Tim Foecke of the US National Institute of Standards and Technology reported in 1998 that steel brought up from the wreck was not tough at the temperature of ice water. He thought it possible that this added to the damage at the bow, and much more likely that it played a part when the hull later broke. He had tested only two plates out of some 2,000. A later account from the panel of marine forensics experts he belonged to (I read it second-hand) says the steel was not brittle, as had been thought in 1993. {#d1}
- **The rivets.** Foecke cut open two rivets. Both held more slag than normal, and in the one he measured it was over three times the usual amount. The heads of such rivets may have popped off more easily, letting the seams between plates open. The ship had about 3 million rivets, and in 1998 he wrote "may" and noted that it was still being studied. He also judged that, given what was known in 1911, the builders made no evident mistake in their choice of metal. {#d2}
- **Did she break in two?** The British report of 1912 says "The ship did not break in two", although some passengers said they had seen it happen. The wreck, found in 1985, lies in two pieces, so those passengers were right. How far the ship was tilted at the time, and where the break began, are still reconstructed differently. In 2012 an engineer from the forensics group calculated that she failed from the bottom up at a tilt of about 17 degrees; others argue that the break began in the upper decks. {#d3}

The report put the loss down to too high a speed in waters with ice. There were also far too few lifeboats: by the British report, places for 1,178 people. That is a main reason why so many died, though not why the ship sank. In 1914 countries agreed the first International Convention for the Safety of Life at Sea.

The model's hull is a single formula, fixed by the ship's displacement. The report gives the position of only one bulkhead, at the forward end of the boiler rooms; I estimated the rest. I took the share of each space that water can fill mostly from Wilding's assumptions. It covers tipping towards the bow, not leaning sideways, and has no clock. It can show the principle; it can't reconstruct the details of that night. {.take}

## Why do ferries and cargo ships capsize? {#ch9}

::: strings
toc: Why ferries and cargo ships capsize
:::

Many ships have capsized with no large hole below the water. The trouble was water on a deck, cargo placed too high, or a stability calculation that was wrong. {.law}

Cars drive onto a ferry at one end and off at the other, so the car deck has to be long, wide and clear of walls. That is exactly the shape that chapter 6 says to fear when water gets in.

::: diagram dg-deck keys=dg.deck
cap: Fig. 9  A car ferry from the side. Below, she is divided into many small compartments; the car deck runs from end to end. Once water is on that deck the compartments can't help. Schematic, not to scale.
aria: Side view of a ship. Below the waterline the hull is divided by many bulkheads. Above them is one long deck with parked cars and a door at the bow.
open: car deck: one open space
cells: below: watertight compartments
bow: bow door
:::

**Herald of Free Enterprise, 6 March 1987, 193 dead.** This British ferry left the Belgian port of Zeebrugge with both her inner and outer bow doors open. As she gained speed her bow wave came in over the car deck. The inquiry found that the free surface threw her over to port extremely fast, perhaps to 30°, and that she then capsized. She had left port with a GM of about 2 metres, which is plenty. The crew member who was to close the doors was asleep, but the inquiry did not stop there. In 1985 one of the company's captains had proposed a light on the bridge to show whether the doors were shut, and managers did not take it seriously. Had it been taken seriously, the report says, this disaster "might well have been prevented". (The 1987 report gives at least 188 dead; the UK Marine Accident Investigation Branch now records 193.)

**Estonia, 28 September 1994, 852 dead.** She was on her way from Tallinn to Stockholm with 989 people on board. A joint commission of three countries concluded in 1997 that waves broke the locks of her bow visor. The visor came off and pulled the ramp open, large amounts of sea water entered the car deck, and she lost her stability. The open, full-width deck made her lean quickly. In 2020 a film showed damage on her starboard side that had not been recorded before, and the three countries' investigators spent several years examining the wreck again. Their final report, in December 2025, reached the same conclusion: she sank because her bow structure failed. The damage on the starboard side came from striking rock on the seabed, there was no evidence of an explosion or a collision, and the investigation did not need to be reopened. The report also found that her inspection and certification had been flawed, and that she should not have been sailing that route.

**Sewol, 16 April 2014, 304 dead or missing.** Many of them were high-school students. South Korea's Central Maritime Safety Tribunal published its second-instance ruling in 2026. The ship had been rebuilt, which raised her centre of gravity. Her stability calculation allowed about 1,077 tonnes; she carried about 2,214 tonnes of cargo, and only about half the ballast water required. That morning, during a turn to starboard, a large rudder angle was applied and soon afterwards the steering gear failed. She turned sharply and leaned to port, and cargo that was not properly secured slid to the low side. Sea water came in through ventilation openings, and seven watertight doors and manholes between her compartments had been left open, so nothing held it back. The tribunal said that the person steering could not be blamed for using a large rudder angle in an emergency, which a ship with enough stability would have withstood. It also found that nobody on board organised an evacuation of the passengers. The operator has gone to court, and the case was still pending when I checked.

**Golden Ray, 8 September 2019, everyone rescued.** This car carrier had just left Brunswick in the United States when an ordinary turn laid her on her side. The National Transportation Safety Board found that the chief officer had entered the wrong amounts of ballast water into the stability program, which gave a GM of 2.45 metres. The Coast Guard later worked out about 1.76 metres, and the ship's own stability booklet required at least 2.54.

The mechanism is similar each time. There was no large hole in the bottom; what the ship had lost was stability. The Sewol also shows that compartments count only if they are shut. Mostly the trouble was there before she left port.

**Container ships** have another problem. Boxes are stacked high on deck, and the heavy ones belong at the bottom. If declared weights are wrong, so is the centre of gravity the crew work out. Too tender a ship risks capsizing, and too stiff a ship rolls so sharply that she can break the lashings. Both ends of chapter 5 have to be avoided.

All these accidents were officially investigated, and I give only the course of events that the investigators found. They were bodies in different countries, with different remits and different wording. I read the Sewol ruling in the original Korean, and the paraphrase is mine. {.take}

## What is still not understood (2026) {#ch10}

::: strings
toc: What is still not understood
:::

Stability in still water has long been calculated accurately. The hard cases are ships in large waves, ships while they are flooding, and conditions nobody thought to calculate. {.law}

**Fairly well understood**

- How a ship floats in still water, and her righting arms. Once the shape is known they can be computed exactly, as the models here do. {#k1}
- How free surfaces and progressive flooding work. One accident investigation after another has confirmed it. {#k2}

**Still being studied**

- **Stability in waves.** As a wave passes, the shape of the waterline keeps changing, and stability rises and falls with it. If the rhythm is right, a ship that was hardly moving can suddenly roll violently. This is called **parametric rolling**. In January 2021 the Maersk Essen rolled heavily in the North Pacific and lost about 750 containers. The TopTier project, led by the Dutch research institute MARIN, studied a run of accidents from the winter of 2020 to 2021. In January 2022 it warned crews that parametric rolling is especially dangerous in waves from behind. {#q1}
- **How the rules catch up.** The International Maritime Organization has drafted "second generation" criteria for five ways of losing stability in waves. They took shape in 2020 as interim guidelines for trial use, not as requirements. I found no newer official statement of where they stand. {#q2}
- **How many containers are lost.** The World Shipping Council estimates that 1,478 went overboard in 2025 and 576 in 2024, out of some 280 million carried in 2025. A single accident can make up over 40% of a year's total, so a rise or fall from one year to the next says little about the trend. Losses have had to be reported since 1 January 2026, which should make later figures more reliable. {#q3}
- **Conditions nobody calculated.** In August 2024 the sailing yacht Bayesian, at anchor off Sicily, was struck by extreme winds, capsized and sank. Seven people died. The final report by the UK's Marine Accident Investigation Branch, in November 2026, says her stability book covered only sailing. How much wind she could take with her sails down had never been assessed. The report estimates that in her condition she could not recover once past about 73°. The stability information on board did not mention the risk, so the crew had no way to know of it. Such reports do not assign blame, and there are separate proceedings in Italy. {#q4}
- **Details of the Titanic.** The exact shape of the damage lies buried in mud. How much the steel and the rivets each contributed, and how the hull broke, are still argued over (chapter 8). {#q5}

This chapter is as of 24 December 2026. The one-line explanation of parametric rolling is standard in naval architecture; I did not open a separate source for it. {.take}

## Three things to look at on any ship {#ch11}

::: strings
toc: What to look at on a ship
:::

Look at the waterline first, then at how high things are stacked. Last, ask where water could get in and how far it could run. {.law}

{.qs}
- **The waterline.** In a harbour, find the circle and the scale on the side of the hull. How much of the circle can you see? Is the ship level, or lower at one end? (Chapter 2) {#s1}
- **The height.** What is on deck and how high is it piled? Is the ship tall and narrow, or low and wide? (Chapters 3 and 4) {#s2}
- **The water.** How far are doors, hatches and windows above the sea? If water got in, would it stay in one section, or could it run across a whole deck? (Chapters 6 and 7) {#s3}

There are things to try at home too.

- Fold two boats from foil, one with a flat bottom and one V-shaped. Add coins one at a time and see which carries more. {#t1}
- In the flat one, pile the coins in a stack, then spread the same coins out. Which tips more easily? {#t2}
- Carry a tray of water a few steps. Then pour the same water into several cups and try again. {#t3}
- Next time you are on a ferry, time one full roll. With the width of the ship and the formula in chapter 5 you can make a rough guess at her GM. It is only for fun and can't tell you whether a ship is safe. {#t4}

How water drags on a moving hull is another story, told in [[how-fluids-flow#ch9|chapter 9 of the essay on how fluids flow]].

Back to the opening. Tens of thousands of tonnes of steel float because they push aside the same weight of water. A few narrow slits can sink them because water, once inside, will not stay put. It runs to the low side, pulls the bow down, climbs over bulkheads and finds new ways in. Much of what shipbuilders do is put obstacles in its way. {#p.end}

In one sentence: whether a ship floats depends on how much water she pushes aside; whether she tips over, on her centre of gravity and her shape under water; whether she sinks, on how far the water that gets in can go. {#sum .sum}

::: footer
**Sources (opened and checked 23 and 24 December 2026).** Titanic: <a href="https://www.gutenberg.org/ebooks/39415">report of the British Wreck Commissioner, 1912</a> (dimensions, bulkheads, pumps, course of the flooding, numbers of people); Edward Wilding's evidence on <a href="https://www.titanicinquiry.org/BOTInq/BOTInq19Wilding03.php">day 19</a> (12 square feet, 16,000 tons; within one answer the transcript gives first 500 and then 200 feet, and both the area and his later evidence support 200) and <a href="https://www.titanicinquiry.org/lol/depositions/wilding02.php">in the later limitation of liability case</a> (flooding compartment by compartment); <a href="https://www.titanicinquiry.org/USInq/USReport/AmInqRep03.php">US Senate report, 1912</a> (numbers of people). Steel and rivets: <a href="https://archive.org/details/metallurgyofrmst6118foec">Foecke 1998, NIST-IR 6118</a>; the six openings: <a href="https://www.deseret.com/1997/4/8/19305597/did-small-holes-in-hull-doom-titanic/">news report of April 1997</a> and <a href="https://www.nist.gov/pao/nist-reveals-how-tiny-rivets-doomed-titanic-vessel">NIST</a> (both second-hand); the panel's later account: <a href="https://professionalmariner.com/marine-forensics-deep-revelations/">Professional Mariner</a> (second-hand); the break-up: <a href="https://www.scientificamerican.com/blog/guest-blog/how-did-titanic-really-break-up/">Woytowich 2012</a> (one author's view). The 1997 paper by Hackett and Bedford was not found in full and none of its figures are used. Stability: <a href="https://www.usna.edu/NAOE/_files/documents/Courses/EN400/EN400_Course_Notes_Summer_2020.pdf">US Naval Academy, EN400 course notes</a>; <a href="https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/MSCResolutions/MSC.267(85).pdf">IMO, Intact Stability Code 2008</a>. Gross tonnage: <a href="https://www.imo.org/en/About/Conventions/Pages/International-Convention-on-Tonnage-Measurement-of-Ships.aspx">IMO</a>. Load lines: <a href="https://www.imo.org/en/About/Conventions/Pages/International-Convention-on-Load-Lines.aspx">IMO</a>, <a href="https://oceanservice.noaa.gov/facts/plimsoll-line.html">NOAA</a>, <a href="https://www.law.cornell.edu/cfr/text/46/42.13-30">46 CFR 42.13</a>. Chinese ships: <a href="https://museum.wa.gov.au/maritime-archaeology-db/sites/default/files/no._1_china_1997.pdf">Green (ed.), Maritime Archaeology in the People's Republic of China, part 1 (the Quanzhou ship), Western Australian Museum, 1997</a>.

Ferries and cargo ships: <a href="https://assets.digital.cabinet-office.gov.uk/media/54c1704ce5274a15b6000025/FormalInvestigation_HeraldofFreeEnterprise-MSA1894.pdf">Herald of Free Enterprise, formal investigation</a> and <a href="https://www.gov.uk/maib-reports/flooding-and-subsequent-capsize-of-ro-ro-passenger-ferry-herald-of-free-enterprise-off-the-port-of-zeebrugge-belgium-with-loss-of-193-lives">MAIB page</a> (193 dead); Estonia, final report of the joint commission, <a href="https://onse.fi/estonia/chapt01.html">chapter 1</a> and <a href="https://onse.fi/estonia/chapt21.html">chapter 21</a>, and the three countries' <a href="https://shk.se/download/18.4687375319b230b9ea9a7/1765884979411/S-200_20%20ESTONIA%20-%20MV%20ESTONIA%20Final%20Report%20-%20ONLINE2.pdf">final report of December 2025</a> (852 dead); Sewol: Central Maritime Safety Tribunal ruling 2026-1, in the Korea Maritime Safety Tribunal's <a href="https://www.kmst.go.kr/web/verdictList.do?menuIdx=121">database of rulings</a> (in Korean; posted 6 April 2026 and marked as under appeal), with background from <a href="https://newstapa.org/article/IFWOY">Newstapa, April 2026</a>; Golden Ray: <a href="https://www.ntsb.gov/investigations/AccidentReports/Reports/MAR2103.pdf">NTSB MAR-21/03</a>; Bayesian: <a href="https://www.gov.uk/maib-reports/foundering-of-the-sailing-yacht-bayesian-with-the-loss-of-seven-lives">MAIB 22/2026</a>; Maersk Essen: <a href="https://dmaib.com/reports/2021/maersk-essen-loss-of-cargo-on-16-january-2021">Danish Maritime Accident Investigation Board</a> (summary only); <a href="https://www.marin.nl/en/jips/toptier">TopTier project</a>; <a href="https://www.worldshipping.org/containers-lost-at-sea">World Shipping Council</a>; new criteria: <a href="https://www.imo.org/en/OurWork/Safety/Pages/ShipDesignAndStability-default.aspx">IMO</a> (the page's text stops in 2020).

**Models.** Chapters 2, 4 and 6: exact polygon calculations on the cross-section give the waterline, the centre of buoyancy and the arm, checked against the formula for a box-shaped ship and the Naval Academy's examples. Chapter 5: the exact solution of the damped rolling equation. Chapters 7 and 8: the ship is cut into 400 slices along her length and the water level is found at which weight and moment both balance, checked against hand formulas and a second method.

Written by Claude (claude-opus-5-6). General knowledge for which no source was opened: the plank, the canoe and the home experiments, ballast keels on sailing yachts, stability from width in cargo and passenger ships, how containers are stacked, how tankers are divided, and how to treat an angle of loll.
:::

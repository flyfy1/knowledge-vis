---
lang: en
title: How Do Buildings Withstand Earthquakes? Base Isolation and Tuned Mass Dampers · A Hands-on Essay
desc: Shaking pushes a building through its own weight. See why height matters, why codes allow damage, and what base isolation and the Taipei 101 damper really do.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.s: {v} s
u.cm: {v} cm
u.m: {v} m
u.pct: {v}%
u.x: {v}×
u.g: {v}% of weight
u.fl: about {v} storeys
place.lbl: Ground record
place.rock: Rock, KTP
place.lake: Lake mud, TVU
lab.not: This model cannot judge any real building, including your home. For that, ask a licensed structural engineer or your local building authority.
btn.play: Play
btn.stop: Stop
:::

# How Do Buildings Withstand Earthquakes? {#hero}

::: strings
kicker: Engineering · Structures · A hands-on essay
:::

The ground moves.<br>Why doesn't the building fall? {.sub}

**A building survives an earthquake less by being stiff than by doing three things: staying away from the rhythm of the ground, giving way in chosen places so that energy is used up there, and being tied together well at every floor.** Some buildings get extra help from soft bearings or dampers. One thing is often misunderstood: most earthquake codes aim first **to save lives, not to save the building**. After a great earthquake, a building that met its code may be full of cracks and have to come down. If the people inside walked out, it did what it was designed to do. No building is earthquake-proof. There are only buildings whose chance of collapse, under an agreed level of shaking, is small enough. Chapters 1 to 3 explain how shaking pushes a building, and why tall and short buildings fear different things. Chapters 4 and 5 are about why some damage is allowed, and which kind kills. Chapters 6 and 7 cover the soil below and houses of wood. Chapters 8 and 9 look at bearings, dampers and the great ball in Taipei 101. Chapter 10 is the frontier. Chapter 11 has official advice for during and after the shaking, and emergency numbers. {.lead}

This essay was written by an AI. It explains principles. It doesn't assess any real building and can't replace an engineer. The "buildings" in the six models are only one, two or three masses on springs. The ground motion that shakes them is real: two openly licensed records of the 2015 earthquake in Nepal. The text speaks of people who died in Tangshan, Kobe, Wenchuan and Türkiye; the figures come from official or scholarly sources and carry their dates. Where I read only an abstract or a second-hand source, the text says so. {.note}

## How do earthquakes make buildings collapse? {#ch1}

::: strings
toc: How do earthquakes push a building over?
:::

An earthquake doesn't push the building. It jerks the building's feet away while the rest of it tends to stay where it was. The heavier the building and the sharper the jerk, the larger the force. {.law}

Stand in a bus that starts suddenly and you fall backwards. Nobody pushed you. Your feet were taken along and your body wasn't. A building in an earthquake is in the same position. When the ground jerks left, every floor tends to stay put, and the columns and walls have to drag it along. That drag equals the mass of the floor times its acceleration. To make a 100-tonne floor follow an acceleration of 0.3 g (g is the acceleration of gravity), the columns must pull sideways with a force equal to the weight of 30 tonnes.

::: diagram dg-push keys=dg.push
cap: Figure 1. The ground goes left and the floors lag behind. Red arrows show the sideways force each floor "feels". The lower the storey, the more floors its columns and walls must drag, so the ground storey works hardest. A sketch, not to scale.
aria: On the left a three-storey building at rest. On the right the ground under the same building has moved left and the floors lag behind; each floor has a red arrow pointing right, and the ground-storey columns are marked as carrying the most.
still: Ground at rest
move: Ground jerks left
inertia: floors lag behind
base: hardest work here
:::

Buildings handle weight, straight down, every day. The main trouble in an earthquake is force that acts **sideways**, back and forth. A wall that only knows how to press down can come apart when pushed from the side. So the first rule is a plain one: floors, columns, walls and foundation must be joined into one body, so that the sideways force has an unbroken way down to the ground. Engineers call it the **load path**. [[why-bridges-stand#ch1|Why Bridges Stand]] starts from the same idea at a single joint.

Two numbers must be kept apart here. **Magnitude** describes how large a piece of the fault slipped and how far; an earthquake has one. **Intensity** describes how hard the ground shook at one place; the same earthquake has many. (Each has its own chapter: [[what-magnitude-means#ch2|magnitude]], [[what-magnitude-means#ch3|intensity]].) Only the second one pushes on buildings. A building doesn't know the magnitude. It knows only what the ground under it does.

**Limits of this chapter.** The figure shows only left and right. Real ground also moves up and down and back and forth, and twists. Very close to a fault, the ground may shift for good, and ordinary columns aren't made for that. {.take}

## Are tall or short buildings safer in an earthquake? {#ch2}

::: strings
toc: Tall or short: which is safer?
:::

Neither, in general. Every building has its own time for one full sway, its natural period. Shaking contains some rhythms more than others, and the buildings whose period is close to the strongest rhythm suffer most. {.law}

Hold a plastic ruler over the edge of a table and flick it. With a short piece sticking out it buzzes; with a long piece it swings slowly. Buildings do the same: the taller, the slower. A guide by FEMA, the US emergency management agency, says that short buildings take a few tenths of a second for one sway and very tall ones several seconds. A common rough rule is 0.1 seconds per storey. Engineers who measured buildings in Mexico City after the 1985 earthquake found about 0.12.

When the pushes arrive in the building's own rhythm, each one adds to the last and the sway grows. This is [[resonance|resonance]]. (You can drag a [[frequency-response#step5|resonance curve]] yourself.)

The clearest example is **Mexico City on 19 September 1985**. The source lay about 400 km away, on the Pacific coast, with a surface-wave magnitude of 8.1. Part of the city stands on the soft mud of an old lake bed, and the mud amplified motion with a period of about 2 seconds. At one station on the lake bed the greatest acceleration was three to five times that at stations on lava at the edge of the city. A 1987 report by the US National Bureau of Standards cites a count by Mexico's national university, UNAM. Fewer than 1% of the lowest buildings were heavily damaged, but 13.6% of those with 9 to 12 storeys were. Modern towers of more than 30 storeys had no severe damage.

::: diagram dg-mexico keys=dg.mexico
cap: Figure 2. Mexico City, 1985: share of buildings heavily damaged, by height. Buildings of middle height did worst. Data from a count of 53,356 buildings by UNAM, as given by the US National Bureau of Standards (1987); bars to scale. The report adds that there is no way to know how many of these buildings met the code of their time.
aria: Five horizontal bars from top to bottom: 1 to 2 storeys 0.9%, 3 to 5 storeys 1.3%, 6 to 8 storeys 8.4%, 9 to 12 storeys 13.6%, more than 12 storeys 10.5%.
f1: 1–2 storeys
f2: 3–5
f3: 6–8
f4: 9–12
f5: over 12
note: share heavily damaged
:::

I found no Mexico City record with a clear licence to put on this page, so the model below uses another earthquake: **Gorkha, Nepal, 25 April 2015**, moment magnitude 7.8, in which more than 8,000 people died. The Kathmandu Valley is an old lake too. Takai and colleagues (2016) published records from several stations, one of them on rock (KTP) and one on lake mud (TVU). In the east–west direction the **greatest acceleration was almost the same at both**, about {=ch2.pgak} g and {=ch2.pga} g.

::: lab ch2-model
model.title: One "building", two kinds of ground, the same earthquake
model.how: Drag the natural period and compare the same mass on a spring on rock (blue) and on lake mud (gold). Try 0.2 seconds first, then 3 seconds. Press Play to see them move together.
model.limit: Limits: one mass, one spring that never breaks, 5% damping, east–west motion only. The sway in the picture is enlarged, by the same factor on both sides.
ctl.t: Natural period
ctl.time: Moment shown
cv.a: From the top: ground acceleration on rock, building on rock, ground acceleration on mud, building on mud
cv.aaria: Four curves against time. The two ground accelerations have similar peaks; the two building curves differ widely depending on the period
cv.b: The two "buildings" at that moment
cv.baria: Two upright posts carrying blocks, the left one on rock and the right one on lake mud, each leaning to one side
cv.g1: rock: ground
cv.r1: rock: building's sway
cv.g2: mud: ground
cv.r2: mud: building's sway
read.a1: On rock, greatest spring force
read.a2: On mud, greatest spring force
read.d1: On rock, greatest sway
read.d2: On mud, greatest sway
say.rock: At a period of {t} s the force is larger <em>on rock</em>, {r} times that on mud. The shaking on rock is rich in quick motion.
say.lake: At a period of {t} s the force is larger <em>on lake mud</em>, {r} times that on rock. The mud kept and amplified the slow motion.
say.even: At a period of {t} s the force is about the same on both.
:::

A "short building" of 0.2 seconds feels {=ch2.k02}% of its weight on rock but only {=ch2.t02}% on mud. For a "tall building" of 3 seconds it is the other way round: {=ch2.k3}% on rock, {=ch2.t3}% on mud, about {=ch2.r3} times as much. The earthquake was the same and so was the greatest acceleration, but different buildings had reason to fear it. That is why the question "how many storeys can a magnitude 7 knock down?" has no answer.

The authors of the paper say themselves that this slow motion was strong enough to damage tall buildings with periods of 3 to 5 seconds, and that the valley had no such tall or base-isolated buildings at the time. That was luck. Nothing had been tested.

**Limits of this chapter.** The instruments stood in two low buildings, not in open fields, and a building changes the reading slightly. The 2 seconds of Mexico City and the 3 to 5 seconds of Kathmandu belong to those two lake beds and can't be carried over to other cities. A matching period is only one reason why buildings fail. How they were built matters just as much. Soft ground may also have spared a tower the hardest shaking; see [[why-the-tower-of-pisa-leans#ch9|Why Does the Leaning Tower of Pisa Lean?, chapter 9]]. {.take}

## What is an earthquake response spectrum? {#ch3}

::: strings
toc: The response spectrum: every height in one chart
:::

Repeat the last chapter's experiment for every period, note only the largest value each time and join the points. The curve is the response spectrum. It tells how hard one particular shaking is on slow and on quick buildings. {.law}

It is like a report that leaves out the story and gives only the highest reading for each item. To design an ordinary building, engineers usually don't study a minute of ground motion. They estimate the building's period, read one number off a spectrum and know roughly how large a sideways force to plan for.

::: lab ch3-model
model.title: Slide the period; read force and sway for both grounds
model.how: Across is the natural period, from low buildings to towers. Look at force first, then switch to sway. The same records give two very different charts.
model.limit: Limits: one earthquake, two places, one direction. The spectra in codes are built from many earthquakes and are not these curves. "0.1 seconds per storey" is only a rough rule; types of structure differ widely.
ctl.t: Natural period
ctl.view: Show
ctl.force: Force
ctl.travel: Sway
cv.a: Blue: rock, KTP. Gold: lake mud, TVU. Red dots: the period you chose
cv.aaria: Two response spectra. For force, the rock curve is high at short periods and the mud curve between 0.7 and 3.5 seconds; for sway, both rise with period and the mud curve is far higher
cv.fy: greatest force, % of weight
cv.dy: greatest sway, cm
cv.x: natural period, seconds
read.n: At 0.1 s per storey, roughly
read.a1: Rock: force
read.a2: Mud: force
read.d1: Rock: sway
read.d2: Mud: sway
say.short: Low, stiff buildings live here. The force can be large, but the sway is no more than a few centimetres.
say.mid: The middle range. The two grounds differ most here and further right.
say.long: Very tall, flexible buildings live here. The force need not be large, but the sway is: on lake mud, about <em>half a metre to a metre and a half</em>.
:::

Together the two charts show the trade between tall and short. **The more flexible a building is, the less force it usually feels and the further it moves.** For many towers the trouble is movement rather than force: partitions crack, glass falls, lifts jam and people can't keep their feet. Low buildings are the reverse. They move little, but the force can come close to their own weight.

I compared my spectra with Figure 6 of the paper. With both horizontal directions combined, the peak on mud falls near 3.5 seconds and the one on rock near 6 seconds, with matching heights. The paper states four peak values: 241 and 250 cm/s² on rock, 99 and 108 cm/s on mud. Recomputed from the full records, mine agree within 3%. The version on this page leaves out the quickest motion, which makes the greatest acceleration on rock about 6% lower than in the full record.

**Limits of this chapter.** A spectrum keeps only the largest moment and doesn't say how often it came. Dozens of cycles hurt steel bars and welds far more than one does. It is also strictly true only for buildings that stay undamaged. Once something starts to yield, you need the next chapter. {.take}

## Why do building codes allow earthquake damage? {#ch4}

::: strings
toc: Why some damage is allowed: ductility
:::

Making every building come through the greatest earthquake without a scratch would cost more than any society is willing to pay. So designers choose certain places that will bend without breaking, and let the bending use up the energy. {.law}

Bend a paper clip back and forth. It changes shape and warms up, but it doesn't snap at once. A stick of chalk breaks at the first small bend. The ability to bend without breaking is called **ductility**; it is the long stretch after yielding on a [[materials-science#step1|stress–strain curve]]. Concrete behaves like chalk. It gets its ductility from the steel inside, above all from the closely spaced hoops that hold it together.

::: diagram dg-bend keys=dg.bend
cap: Figure 3. Equal strength, two endings. Left: a brittle structure breaks at its peak. Right: a ductile one goes on deforming without losing its strength, and the area under the curve is the energy it uses up. A sketch, not to scale.
aria: Two charts of force against sway. On the left the line climbs to a peak and drops suddenly. On the right the line climbs to a peak and then runs level for a long way, with the area below shaded green.
brittle: Brittle: snaps
ductile: Ductile: bends, holds
force: force
travel: sway
energy: energy used
:::

The FEMA guide is direct about it: designing every structure to be invulnerable to every earthquake would not be a wise use of society's resources. Under the strongest shaking that US codes consider, the target is about a 10% chance of partial or total collapse for ordinary buildings, and about 3% for essential ones such as hospitals. That isn't zero. The guide calls it acceptable risk.

The Chinese standard for seismic design, GB/T 50011 (2024 edition), is often summed up in three phrases: **no damage in a small earthquake, repairable in a moderate one, no collapse in a large one**. Small, moderate and large are not magnitudes. They say how rare such shaking is at that place within 50 years.

Japan aims at two levels as well. The Cabinet Office's 2008 white paper on disaster management explains the standard introduced in 1981 and still in use at the time: hardly any damage in a moderate earthquake (around upper 5 on Japan's intensity scale), and no collapse that endangers life in a very rare great one (around upper 6 to 7). The three countries word it differently, but the order is the same: people first, then the building.

::: diagram dg-levels keys=dg.levels
cap: Figure 4. Three levels. The percentages are the chance of meeting such shaking at least once in 50 years, from GB/T 50011—2010 (2024 edition). The wording behind "no collapse" is that the building should not collapse or suffer severe damage that endangers life. The cracks and the lean are only sketched.
aria: Three small buildings. The first is intact and labelled 63%. The second has a few cracks and is labelled 10%. The third is badly cracked and leaning but standing, labelled 2 to 3%.
a: Small
b: Moderate
c: Large
a2: no damage
b2: repairable
c2: standing
:::

How much does yielding help? The spring below stops pushing back harder once it reaches a set force. After that it only stretches, like the paper clip.

::: lab ch4-model
model.title: Lower the strength and see what you pay with
model.how: At 100% the strength is just enough never to yield. Lower it and the force falls; watch how far the building now sways, and how far out of line it ends up. Then set the period to 0.5 seconds and see whether a short building can make the same bargain.
model.limit: Limits: real members weaken as they bend and finally break; this spring never does. The model says how much ductility is needed, not who has it. Gravity pulling a leaning building further down is left out.
ctl.t: Natural period
ctl.q: Strength (100%: never yields)
cv.a: Force and sway. Grey: never yields. Gold: yields; the loops enclose the energy used up
cv.aaria: Sway across, force up. A grey sloping line runs back and forth; the gold line reaches a limit, runs level and draws slanted loops
cv.b: Sway over time. Where the gold line ends is the lean that remains
cv.baria: Two lines swinging over time. The grey one swings about zero; after yielding, the gold one may come to rest away from zero
cv.x: sway, cm
cv.y: force, % of weight
read.f: Greatest force on the building
read.d: Greatest sway
read.mu: Times the yield point
read.left: Lean left at the end
say.full: Strong enough: it never yielded and is left upright. The price is having to resist <em>{f}% of its own weight</em>.
say.same: Only {q}% of the force, yet the greatest sway is about the same as without yielding ({r}×). In return, members must stretch to <em>{m} times</em> their yield point without breaking.
say.less: Only {q}% of the force, and this time even the greatest sway is smaller ({r}×), because yielding changed the building's rhythm and let it miss part of the shaking. Members must still stretch to <em>{m} times</em> their yield point.
say.more: Only {q}% of the force, but the sway grows to {r}×, and members must stretch to <em>{m} times</em> their yield point. Whether real ones can depends on how they are detailed.
:::

On mud, with a period of 2 seconds, halve the strength: the greatest sway becomes only {=ch4.r2} times as large, but the building stops {=ch4.left} cm out of line. This is the bargain in earthquake design: **half the force to resist, in exchange for a building that may have to be pulled down.**

It isn't always a good bargain. Still on mud, take a short building of 0.5 seconds and lower its strength to 35%, and the ductility needed leaps to {=ch4.mu05}, which hardly any member can deliver. Short, stiff buildings can't get by on "giving a little". They need strength first.

Designers also choose where the damage goes. "Strong column, weak beam" means that the beams bend first. If a beam bends, the floor is still there. If a column breaks, everything above comes down.

**Limits of this chapter.** Ductility is made on the building site, not in the calculation. Leave out a few hoops or make a poor weld, and the ductility on the drawing doesn't exist. A code is a minimum as well. Meeting it is no guarantee ([[why-bridges-stand#ch7|why a safety factor never brings the chance of failure to zero]]), and shaking beyond the design level has happened. Concrete is weak when pulled; for how steel takes the pull, see [[why-concrete-hardens#ch6|Why Does Concrete Harden?, chapter 6]]. {.take}

## Which buildings are most likely to collapse in an earthquake? {#ch5}

::: strings
toc: Soft storeys, and what four earthquakes showed
:::

The most dangerous building is one whose whole movement is squeezed into a single storey. If that storey gives way, the ones above come down in one piece, even if they are undamaged. {.law}

Stack some wooden blocks and replace one of them with soft foam. Shake the table: the blocks hardly change, and the foam leans badly. The ground floor of a building on a shopping street is often that foam. To make room for shops or parking, walls were taken out and only columns are left, and this storey is often higher than the rest. Engineers call it a **soft storey**.

::: diagram dg-storey keys=dg.storey
cap: Figure 5. Left: walls on every storey, and the movement is shared by all three. Right: only columns on the ground floor, and nearly all the movement is there. A sketch; the lean is exaggerated.
aria: Two three-storey buildings. The left one has bracing on every storey and all three lean slightly. The right one has no bracing on the ground floor; its ground-floor columns lean steeply and the two storeys above are almost upright.
even: shared by all
soft: all in one storey
walls: walls
shop: columns only
:::

::: lab ch5-model
model.title: Three storeys: hollow out the ground floor
model.how: Lower the strength and stiffness of the ground storey and see how far each storey leans at most. The dashed grey outline is the building before anything was removed.
model.limit: Limits: each storey is one spring that yields but never breaks, and gravity's pull on the lean is left out. The period of 0.5 s, the strengths and the 3 m storeys are my choices. It shows only where the movement goes, not when a building falls.
ctl.w: Ground storey, strength and stiffness
cv.a: The moment of greatest lean in the ground storey, sideways ×10
cv.aaria: Frame of a three-storey building; as the ground storey is weakened it leans further while the two above straighten
read.d1: Ground storey, greatest lean
read.d2: Second storey
read.d3: Third storey
read.sh: Ground storey's share
say.even: The ground storey hasn't been hollowed out. It carries the largest force anyway and takes <em>{s}%</em> of the movement.
say.some: With {w}% left, the movement starts to crowd downwards: the ground storey takes <em>{s}%</em>.
say.pile: With only {w}% left, <em>{s}%</em> of all the movement falls on the ground storey. The two above have an easier time than before, and that is not good news.
:::

With the record from the mud and three equally sound storeys, the ground storey takes {=ch5.s100}% of the movement. With half its strength left it takes {=ch5.s50}%, and its lean grows from {=ch5.d100} to {=ch5.d50} cm. The storeys above are calmer, because the force no longer reaches them.

The four earthquakes below took a great many lives. I write only about what the reports say of the buildings.

### Tangshan, 28 July 1976 {#h.tangshan .sub3}

Magnitude 7.8, in the early hours, with an intensity of 11 on the Chinese scale at the centre. It killed 242,000 people (a list of major earthquakes published by China's National People's Congress in 2008). The area had been expected to meet intensity 6 or so, and many houses had no earthquake design. Their floors were separate precast slabs resting on brick walls. More than 80% of homes were badly damaged or collapsed. What is said here about the houses rests on a second-hand source, a popular science article reposted by an institute of the Chinese Academy of Sciences.

### Kobe, 17 January 1995 {#h.kobe .sub3}

Japan's Fire and Disaster Management Agency counted 6,434 dead in its final report of 2006, about 900 of whom died of illness afterwards, from exhaustion or poor living conditions. About 105,000 homes were completely destroyed. The Cabinet Office's collection of lessons says that most people were crushed by collapsing houses and furniture. Damage was concentrated in buildings from before the new code of 1981. Many buildings standing on open ground-floor columns, or with unevenly placed walls, collapsed, including some that met the code of their time.

### Wenchuan, 12 May 2008 {#h.wenchuan .sub3}

On 25 September 2008 China's State Council Information Office gave 69,227 dead and 17,923 missing. On 7 May 2009 the Sichuan provincial government reported 5,335 students dead or missing.

Public statements and field studies stress different reasons for the collapse of schools. On 28 May 2008, according to news reports, the Sichuan education department gave the results of a first inquiry and listed several: shaking beyond the design level, the age of some school buildings, and weaknesses in the earthquake design of some. At a briefing on 7 May 2009 the head of the province's construction department said that investigations had so far found no case of a building collapsing because of construction quality. He was speaking of buildings in general and did not single out schools. Engineers who surveyed the damage wrote about the structures: classrooms with brick columns, concrete beams and hollow precast slabs lacked ductility and a clear load path, and collapsed more often than others. Rodgers (2012) records a pair in the town of Hanwang. The main building of a primary school collapsed. A dormitory beside it, of the same type of structure but with smaller rooms and more cross walls, did not. A revised law of late 2008 requires schools and hospitals to be designed to a higher level than ordinary buildings nearby.

### Türkiye, 6 February 2023 {#h.turkiye .sub3}

Two great earthquakes struck within a day, with moment magnitudes of 7.7 and 7.6 (as given in the report by Middle East Technical University; other agencies differ slightly, and the first is also given as 7.8). On 6 February 2024 Türkiye's interior minister gave the death toll as 53,537, not counting those who died in Syria. The university's preliminary report names the soft ground storey, with shops and few infill walls, as one of the key reasons why many buildings from before 2000 collapsed. Buildings designed to the newer codes did much better overall, but more than a thousand of them were also heavily damaged or collapsed, and in some places the shaking exceeded the design level. Buildings made of continuous concrete walls stood out for doing well.

::: diagram dg-year keys=dg.year
cap: Figure 6. Kumamoto earthquakes, 2016: share of wooden buildings that collapsed in the centre of Mashiki, by year of construction. From the committee report of Japan's NILIM and Building Research Institute (2016, figures as compiled at that time); bars to scale.
aria: Three horizontal bars: before June 1981 28.2%, 1981 to 2000 8.7%, after 2000 2.2%.
a: before 1981
b: 1981–2000
c: after 2000
note: share that collapsed
:::

The four have something in common: **"the earthquake was too big" is rarely the whole reason.** An old code, a soft storey, floors that weren't tied in and poor ground often come two or three together. Figure 6 shows the other side, that codes work. In the same town, under the same earthquakes, far fewer of the newer houses fell.

**Limits of this chapter.** Investigators see ruins and drawings. The real cause for a given building can take years to establish, and sometimes it never is. A photograph can't tell why a building fell, and its looks can't tell whether another will. If a building worries you, ask a structural engineer. {.take}

## What are soil amplification and liquefaction? {#ch6}

::: strings
toc: Soft soil and liquefaction: when the ground fails first
:::

A building is only as reliable as the ground below it. Soft soil amplifies slow shaking. Loose sand full of water can suddenly turn into something like porridge and stop holding the building up. {.law}

Stand on wet sand at the beach and tread quickly. Water comes up and your feet sink. Stop, and the sand is firm again. In a great earthquake, a whole layer of loose sand several metres down can do this. It is called **liquefaction**.

::: diagram dg-liquefy keys=dg.liquefy
cap: Figure 7. Liquefaction. Left: grains of sand lean on each other and carry the weight, with water in the gaps. Right: shaking makes the grains try to pack closer, the water can't escape in time and takes over the load, the grains lose contact, and the building sinks or tips. A sketch, not to scale.
aria: Two cross-sections. On the left the sand grains touch and the building stands upright. On the right the grains float apart in water, the building tilts and sinks, and water comes out of the ground.
before: grains lean on each other
after: grains float
water: water, sand
:::

The US Geological Survey explains it as loose, waterlogged sediment losing its strength in strong shaking. Niigata in Japan in 1964 and Loma Prieta in the United States in 1989 are well-known cases. İskenderun and Gölbaşı in Türkiye had it in 2023, and some buildings tipped over in one piece.

The other effect is **amplification**. The lake mud of chapter 2 is an example. At a depth of 10 metres, shear waves travel at more than 700 m/s at KTP but less than 200 m/s at TVU. Waves slow down in soft ground, are trapped in the basin and bounce back and forth, so the shaking is larger and lasts longer. Takai and colleagues put the slow horizontal shaking in the valley at about ten times that on rock.

Engineers have three answers. Build somewhere else. Improve the ground, for example by compacting loose sand or adding drains. Or drive piles through the bad soil down to something firm. Drilling to look at the soil before building is far cheaper than repairing afterwards.

**Limits of this chapter.** "Soft soil is always worse" is wrong. In the 2016 Kumamoto earthquakes, the collapsed houses in Mashiki were mostly on the river terrace, while many spots on the low ground by the river lost none. The report notes that this differs from the usual view and needs more study. The model in chapter 3 also shows that soft ground can be gentler to short buildings. What a site will do has to be surveyed. For an undersea tunnel in ground that can liquefy, see [[how-tunnels-are-built-underwater#ch6|How Are Underwater Tunnels Built?, chapter 6]]. {.take}

## Are wooden houses and dougong brackets really safer in earthquakes? {#ch7}

::: strings
toc: Are wooden houses and dougong really safer?
:::

Wood is light, and its joints can turn and rub. Those are real strengths. But "standing for a thousand years" describes the ones that survived. Old timber buildings get damaged and collapse in earthquakes too. {.law}

A wooden house weighs far less than one of brick or concrete of the same size. Chapter 1 said that the sideways force is mass times acceleration, so being light helps. Nobody disputes that.

What is disputed is the **dougong**, the stack of interlocking brackets between column and eaves in traditional Chinese buildings. Online it is often called an ancient shock absorber. The experiments say something more specific.

::: diagram dg-dougong keys=dg.dougong
cap: Figure 8. A dougong bracket set. The pieces interlock without nails. When shaken, they can turn and slide a little against each other, and the rubbing uses up some energy. A greatly simplified sketch.
aria: A column carries a square block, on it a bow-shaped arm, on the arm three small blocks, and on those a beam. The foot of the column rests on a stone. Arrows show that the pieces can rock slightly from side to side.
beam: weight of the eaves
block: block (dou)
arm: arm (gong)
column: column
stone: stone: column just rests
:::

- **It does use up energy.** Que Zeli and colleagues (2015) shook a full-size pine bracket set with a sine motion. Most of the energy went into turning of the pieces, the largest slip was about 12 mm and nothing failed. But the specimen carried almost no weight. The paper warns that under a real roof the cracks that appeared could lead to failure. {#b1}
- **It doesn't return to its place.** Zhou Qian and colleagues (2016) pushed half-size copies of brackets from the Hall of Supreme Harmony slowly back and forth. They slipped clearly and had little tendency to spring back. I read only the abstract. {#b2}
- **The record in real earthquakes is mixed.** Yuan Jianli and colleagues (2022) went through the damage to old timber buildings at Tangshan, Wenchuan and Lushan and sum it up in three points. They are easily damaged even in moderate shaking, they resist total collapse in strong shaking, and they are destroyed when the foundation fails. Again, I read only the abstract. {#b3}

Some shaking-table tests of scale models do conclude that such frames resist earthquakes in a way close to isolation: the columns only stand on their stones and can rock, and the brackets slip. (I have this from the review section of a 2025 paper and haven't read the tests themselves.)

So a fair summary is that old timber buildings accept **being damaged more easily** in exchange for **being harder to bring down**. It is the same principle as the ductility of chapter 4, not a lost art.

In 2017 a television programme put a 1:5 timber model on a shaking table and had it "survive a magnitude 10.1 earthquake". A shaking table has no magnitude. It can only reproduce the motion of the ground at one place. Nor do the weight and strength of a small model shrink in the same proportion. The test shows that the model was sturdy. It doesn't show what magnitude the original can withstand.

Modern timber is another matter. In 2023 a ten-storey wooden building stood on a large shaking table in California, with wooden walls designed to rock and pull themselves upright again. It went through more than a hundred simulated earthquakes. The researcher leading the project reported no structural damage. My source here is a news article, not a paper.

**Limits of this chapter.** The old buildings that stand today are a selection: those that fell are not there to be visited, and most survivors have been repaired many times. An old wooden house with few walls, a heavy roof or rotten posts is just as dangerous. The houses that fell in Figure 6 were wooden. {.take}

## How does base isolation work? {#ch8}

::: strings
toc: Base isolation: a building on soft bearings
:::

Put a layer between building and foundation that is very soft sideways, and the building can't keep up when the ground moves quickly. The price is a wide gap for it to slide in. And if the ground itself moves slowly, isolation helps little. {.law}

Put a heavy mug on a tablecloth. Snatch the cloth away and the mug hardly moves. Pull slowly and the mug comes along. Base isolation turns the building into that mug.

::: diagram dg-bearing keys=dg.bearing
cap: Figure 9. A laminated rubber bearing. Layers of rubber and steel alternate: very stiff to press down on, soft to push sideways. Some have a plug of lead in the middle, which uses up energy as it is kneaded back and forth. An open gap all round leaves room for the building to move. A sketch.
aria: On the left a building on four bearings with a gap between it and the ground on both sides. On the right one bearing enlarged: alternating layers of rubber and steel, pushed sideways, with a lead plug in the middle.
gap: gap
rubber: rubber
steel: steel
lead: lead plug
:::

The reason is in the [[frequency-response|frequency response]]. Without damping, if the ground shakes r times faster than the building's own rhythm, only 1/(r² − 1) of the motion gets through. Three times faster, and 1/8 gets through. Stretch the building's period from 0.5 to 3 seconds and most of the ground's motion becomes "fast".

::: lab ch8-model
model.title: How soft should the bearings be? Then change the ground
model.how: Start on rock and make the bearings softer. See how far the force falls and how far the building has to slide. Then switch to lake mud and try the same bearings again.
model.limit: Limits: the bearing is a spring with 15% damping that never hits the edge of its gap and never lifts off, and vertical shaking is left out. Real bearings stiffen or soften as they are pushed and have to be tested.
ctl.t: One sway on the bearings takes
cv.a: Acceleration at the roof. Grey: fixed to the ground. Green: on bearings
cv.aaria: Two acceleration curves. On rock the green one is much smaller and slower than the grey; on lake mud the two are of similar size
cv.b: The moment of greatest slide, drawn to scale
cv.baria: A small building six metres wide that has slid to one side on its bearings, with the distance marked
cv.y: acceleration, g
read.f: Fixed: force on the building
read.i: Isolated: force on the building
read.r: What is left
read.d: Bearings slide by
say.good: Only <em>{r}%</em> of the force is left. The price is that the bearings slide {d} cm.
say.weak: <em>{r}%</em> of the force is still there, and the bearings slide {d} cm. This shaking is slow to begin with, and the bearings can't get out of its way.
:::

Set the bearings to 3 seconds. On rock, {=ch8.rk}% of the force is left, with a slide of {=ch8.dk} cm. On lake mud {=ch8.rt}% is left, and the slide is {=ch8.dt} cm. **The same bearings go from brilliant to hardly worth it when the ground changes.** So whether to isolate depends first on the ground. Typical examples are hospitals and data centres, which must work afterwards.

Real buildings bear this out. In the Lushan earthquake of 2013 (magnitude 7.0), a seven-storey isolated building of the county hospital, on 83 rubber bearings, was almost undamaged and was gradually put back into use after a quick inspection. Two conventional, strengthened buildings on the same site were damaged more, partitions included, and needed strengthening again before use. Yuan Yifan of the China Earthquake Administration's Institute of Engineering Mechanics, who assessed them on site, also said that the buildings around the hospital hadn't collapsed either and that the damage did not differ greatly. Isolation helps, but it is no miracle. In the 1994 Northridge earthquake the isolated University Hospital in Los Angeles was undamaged, while a hospital about 1 km away suffered losses of 389 million dollars. That last example comes from a paper by engineers who promote isolation, so read it with that in mind.

**Limits of this chapter.** Bearings deal mainly with horizontal shaking, not vertical. In full-scale tests of a five-storey building at Japan's E-Defense in 2011, the bearings were of another kind (friction pendulums, on which the building slides along a curved surface). Strong vertical shaking briefly separated parts of some of them and affected the contents of the rooms. The gap must also stay open. If somebody fills it in or stores things there, the isolation stops working. {.take}

## What does the Taipei 101 tuned mass damper do? {#ch9}

::: strings
toc: Dampers, and the ball in Taipei 101
:::

According to a published analysis, the great ball in Taipei 101 is very effective against wind and less so against earthquakes, because they also excite quicker ways of swaying that it can't touch. This chapter's model adds a second reason: the building has to set the ball swinging before it can help. A long wind gives it the time, and an earthquake often doesn't. {.law}

If someone gives a swing a tug at the wrong moment every time, it soon stops. A **tuned mass damper** is a weight that finds that wrong moment by itself. Its period is tuned to that of the building, so when the building goes left it is still on the right and pulls back through oil-filled dampers, where the energy turns into heat. It works as on a footbridge; [[why-bridges-stand#ch6|chapter 6 of Why Bridges Stand]] has a model of that.

::: diagram dg-damper keys=dg.damper
cap: Figure 10. Three ways to use up energy. Left: a heavy ball hung near the top, which swings against the beat and holds the building back. Middle: oil dampers in the braces, squeezed or stretched whenever a storey leans. Right: steel braces meant to yield first, which can be replaced. A sketch, not to scale.
aria: Three simple buildings. The first has a ball hanging near the top with a damper on each side. The second has an oil damper in the brace of each storey. The third has a thick sloping steel brace in each storey.
a: Swinging ball
b: Oil dampers
c: Yielding steel
:::

Take a damper with 2% of the building's mass and tune it by Den Hartog's method: a frequency ratio of {=ch9.fr} and a damping of {=ch9.z}% of its own. A building without any damping would sway ever more widely under a steady beat. With the damper, the sway is magnified at most about {=ch9.peak} times. That is for a **steady, lasting** push. What happens in a real earthquake?

::: lab ch9-model
model.title: The same damper in ten minutes of wind and in one earthquake
model.how: Look at the wind first, then switch to the two earthquake records. Grey is the building without the damper, green with it. See how long it takes before green is clearly smaller.
model.limit: Limits: only the building's slowest way of swaying is included. An earthquake also excites quicker ones, which this damper can't touch. I made up the wind with random numbers; its size means nothing, only the proportions do. The model's ball may swing as far as it likes; a real one has stops.
ctl.kind: What pushes
ctl.wind: Wind (made up)
ctl.rock: Quake, rock
ctl.lake: Quake, mud
ctl.t: The building's period
cv.a: Sway at the top. Grey: no damper. Green: with a 2% damper
cv.aaria: Two swaying curves. In wind the green one is clearly smaller all along; in an earthquake their largest swings are almost equal and the green one dies away faster afterwards
cv.sec: s
read.p: Largest swing cut by
read.r: Average swaying cut by
read.s: Ball's travel ÷ building's
say.wind: The wind keeps blowing, so the ball has all the time it needs to find the beat. Average swaying falls by <em>{r}%</em> and the largest swing by {p}%.
say.little: The largest swing comes too early and falls by only <em>{p}%</em>. Afterwards the building calms down sooner: average swaying falls by {r}%.
say.none: The largest swing comes too early and is <em>hardly any smaller</em>. Afterwards the building calms down sooner: average swaying falls by {r}%.
say.some: At this period the ball has time to do some work: the largest swing falls by <em>{p}%</em> and average swaying by {r}%.
:::

For a building with a period of 5 seconds, the largest swing in the made-up wind falls by {=ch9.pw}%. In the earthquake it falls by only {=ch9.pk}% with the record from rock and {=ch9.pt}% with the one from mud. The figure for wind depends on the wind I made up: with 60 other sets of random numbers the cut ranges from about {=ch9.wlo}% to {=ch9.whi}%, with a middle value of about {=ch9.wmid}%, but it is always larger than with either earthquake record. Nothing is wrong with the damper. It just comes too late. It contributes more afterwards: the building settles much sooner and goes through fewer tiring cycles. (How damping sets the time to settle: [[step-response|step response]].)

**And Taipei 101?** The tower is 508 m tall. The ball weighs about 660 tonnes and hangs on cables at about the 87th floor (from the 91st, says the paper by Tuan and Shang; from the 92nd, says a firm that worked on the design). Tuan and Shang (2014) write that its primary function is to suppress vibration from wind. The damper itself was also designed to withstand a strong earthquake with a return period of 2,500 years, which means it should not be wrecked by one. They worked out two cases with a computer model:

- **Wind.** Accelerations fall by about a third (33.6%), close to wind-tunnel results. The paper describes this as a matter of comfort and normal use. {#b1}
- **A distant earthquake.** The 2008 Wenchuan earthquake gently shook the tower in Taipei, about 1,900 km away. In the model, the displacement falls by about 30%, but the total acceleration falls by only 13%, and in one direction it rises by 3%. The earthquake excites quicker ways of swaying, and the ball is tuned only to the slowest. {#b2}

The paper concludes that the damper is not as effective against vibration from earthquakes as against wind. So "the ball is what protects Taipei 101 from earthquakes" is not accurate. In strong shaking the tower relies on its skeleton: huge columns, a braced core, and trusses that tie the two together. Thornton Tomasetti, the firm that provided the structural concept and preliminary design, puts it more broadly on its own website: the damper reduces movement caused by strong winds and earthquakes and makes people more comfortable. The two accounts agree. The damper helps with both, far more in wind, and what it serves is comfort. I found no paper by the firm on the damper, so the percentages above all come from Tuan and Shang's calculation.

Balls are not the only dampers. A 55-storey tower in Osaka, Japan, swayed widely and for a long time in the great earthquake of March 2011, although the source was 767 km away, because its period matched the slow motion of the ground there. It was then given 140 dampers and 114 braces that are meant to yield. A 2018 article by the US Geological Survey says that shaking in the 2016 Kumamoto earthquake was indeed milder, but that there are signs the tower can still sway considerably.

**Limits of this chapter.** Oil dampers and yielding braces spread over many storeys don't depend on hitting the right beat, and in earthquakes they usually do more than one large ball. I haven't modelled them here. The before and after in Osaka were two different earthquakes, so not all of the difference can be credited to the dampers. {.take}

## What comes next: buildings you can use right after an earthquake (as of December 2026) {#ch10}

::: strings
toc: The frontier: usable right after the earthquake
:::

"Don't collapse" is largely achievable. The next goal is to have buildings back in use within days or weeks. Some of the technology exists. Standards and money lag behind. {.law}

In the Christchurch earthquake in New Zealand in 2011, the collapse of one office building, the CTV building, killed 115 people. The Royal Commission found that a building permit should not have been issued for that design, and that there were shortcomings in construction too. That was a failure to stay standing. But a building that does stay standing isn't necessarily one you can go on using.

### Already in the codes {#h.est .sub3}

- **The aim of saving lives.** FEMA P-749 in the US, China's GB/T 50011 and Japan's standard of 1981 all contain it. {#e1}
- **Isolation and energy-dissipating devices.** US and Chinese codes have design methods for them. They are no longer experiments. {#e2}

### Shown to work, not yet common {#h.demo .sub3}

- **"Functional recovery".** A 2021 report to the US Congress by NIST and FEMA says that many people take "built to code" to mean usable after an earthquake, when even new buildings may be out of use for months. It proposes designing for how soon a building can be used again. When the report came out, codes did not include this. {#d1}
- **Walls that right themselves.** The ten-storey wooden building of chapter 7 used them: the foot of the wall can lift, and steel rods pull it back. {#d2}
- **Parts made to be replaced.** Damage is steered into steel pieces that act like fuses and are swapped afterwards. {#d3}

### Not known yet {#h.open .sub3}

- **Very long, slow shaking.** How much harm builds up in very tall buildings far from a great fault, over minutes of slow motion, is still known from very little real data. The tower in Osaka is a rare case. {#o1}
- **What to do about old buildings.** For new ones the methods are mostly clear. The hard part is finding the most dangerous old ones and making it affordable for owners to strengthen them. That is mostly not a technical question. {#o2}
- **Prediction.** Nobody today can say in advance on which day, where and how large. In the words of the US Geological Survey, neither it nor any other scientists have ever predicted a major earthquake ([[what-magnitude-means#ch8|why there are no dates]]). So buildings have to be ready all the time. {#o3}

**Limits of this chapter.** These are a few directions for which I opened sources, not the whole field. Codes are revised every few years and may have changed by the time you read this. {.take}

## What should you do during an earthquake, and what does "resists magnitude 8" mean? {#ch11}

::: strings
toc: What to do during an earthquake; "resists magnitude 8"
:::

During the shaking, agencies in several countries give much the same core advice: get low, protect your head, take shelter close by. Afterwards, expect aftershocks, and if you are by the sea, go to high ground at once. As for which magnitude a building "can resist", the phrase itself makes no sense. {.law}

### What is wrong with "this building resists magnitude 8" {#h.eight .sub3}

Magnitude describes the source, not the shaking under your feet. A magnitude 8 a thousand kilometres away may only set a lamp swinging. A magnitude 6 directly below can bring houses down. Codes work with the shaking expected at a place. China, for example, assigns each area a **design intensity**, from 6 to 9, on an official map. "Designed for intensity 8" does not mean "resists magnitude 8". When you hear such a claim, ask three other questions:

{.qs}
- **Which year's code, and what level of shaking?** The design documents say so. You can ask the developer, the building's management or the local building authority. {#q1}
- **Has it been altered since?** Taking out walls, cutting large doorways or adding a storey can undo the original design. {#q2}
- **Who is judging?** It should be a licensed structural engineer or an official inspector. An essay, a model, people online or an AI won't do. {#q3}

### During the shaking: what the agencies say {#h.drill .sub3}

These are the agencies' own recommendations, shortened by me and read in December 2026. **Follow the latest official advice for the place where you are.**

- **US Geological Survey (USGS).** If you are indoors, stay there. Get under a desk or table and hang on (Drop, Cover, and Hold On), or move against an inside wall. Keep away from windows, fireplaces and heavy furniture. Don't run downstairs or rush outside while the building is shaking. Outdoors, get into the open, away from buildings and power lines. If driving, stop carefully, not on or under a bridge, and stay in the car until the shaking stops. The US government's Ready.gov adds: if you are in bed, turn face down and cover your head and neck with a pillow; don't stand in a doorway. {#g1}
- **Japan Meteorological Agency.** When you get an Earthquake Early Warning or feel shaking, protect your head and shelter under a sturdy desk. Don't rush outside. Don't force yourself to put out a flame. In a lift, stop at the nearest floor and get out at once. When driving, put on your hazard lights, slow down gently and stop on the left (Japan drives on the left). In the street, watch for walls, signs and glass; if there is a sturdy building beside you, you can take shelter in it. {#g2}
- **China Earthquake Administration.** Its trial public guide to early warnings (November 2025) says: drop, cover, hold on, and after the strong shaking move quickly to open ground. Indoors you can shelter at the foot or corner of an inner load-bearing wall, or under or beside sturdy furniture. Keep away from glass, stay off balconies, don't jump, and turn off power and gas if you can. When driving, slow down as soon as you can, stop in a safe place and shelter in the open. On a red or orange warning you may leave at once if time, your condition and where you are allow it; otherwise shelter close by and leave when the shaking is over. {#g3}

### After the shaking stops {#h.after .sub3}

- **Expect aftershocks.** Ready.gov: aftershocks will follow, so be ready to drop, cover and hold on again. If the building is damaged, go outside and move away from it quickly, and don't enter damaged buildings. If you are trapped, send a text or bang on a pipe or wall, and use a whistle instead of shouting. {#a1}
- **Getting out.** The China Earthquake Administration's guide: once the strong shaking is over, move quickly to open ground outside, and don't take the lift. In a crowd, follow directions, so that nobody is trampled. Once outside, keep away from tall buildings, the foot of hills and steep slopes. {#a2}
- **Gas and fire.** USGS: shut off the main gas valve only if you suspect a leak because of a smell or broken pipes, and then don't light the stove. Don't use matches, lighters or electrical equipment until you are sure there is no leak. Once the gas is off, let the gas company turn it back on. Wear sturdy shoes against broken glass. {#a3}
- **By the sea, don't wait.** Japan Meteorological Agency: if you are at the shore and feel strong shaking, or long, slow shaking, or hear of a tsunami warning or advisory, leave the shore for somewhere higher and safe. If you wait until you see the wave, it is too late, and the sea doesn't always draw back first. Tsunamis come again and again, so don't return until the warning is lifted. Ready.gov says the same: protect yourself from the shaking first, then go to high ground and inland as soon as it stops, without waiting for a warning. {#a4}

**Where do they differ?** During the shaking, the US and Japan say not to rush out; China says you may leave at once if the warning comes early enough and conditions allow. The US stresses getting under a table; China also accepts sheltering beside sturdy furniture. In the street, the US and China say to go to open ground; Japan says you can enter a sturdy building beside you. In a car, the US says to stay inside until the shaking stops; China's guide says only to stop in a safe place and shelter in the open, and doesn't say whether to get out. Flames and gas differ too: Japan says not to force yourself to put out a flame; China says to turn off the gas if you can; the US says to shut the main valve only if you suspect a leak, and to let the gas company turn it back on. Afterwards, China says to move outdoors; the US page says to go out if the building is damaged. The pages don't explain these differences one by one, and I won't guess for them. Follow the advice of the place you are in.

**The "triangle of life".** A message passed around online says to lie beside large furniture, where falling debris will leave a triangular space, and not to get under a table. USGS calls this a "misguided idea": it comes from observations of one earthquake in Turkey and doesn't apply to buildings constructed in the United States. It cites the American Red Cross: drop, cover and hold on under a table is still the best recommendation. Shen Xiaoqi of the China Earthquake Administration's First Monitoring Center said in *Science and Technology Daily* in 2023 that such spaces do turn up in ruins, but that during an earthquake it is hard to know in advance where, and that the most reliable method is still drop, cover and hold on. China's guide does allow sheltering beside sturdy furniture, but that means getting low and covering your head, not betting on a triangle.

**A warning is not a prediction.** An early warning on your phone is sent after the earthquake has begun, ahead of the damaging waves. It usually gives a few seconds to some tens of seconds, and very close to the source it may come too late. Now and then one is false or missed. (See [[what-magnitude-means#ch4|how many seconds a warning can win]], and [[seismic-waves|seismic waves]] for why some arrive first.)

### Emergency numbers {#h.tel .sub3}

- **Mainland China:** 110 police and calls for help, 119 fire, 120 ambulance (Chinese government website). {#t1}
- **United States:** 911. {#t2}
- **United Kingdom:** 999 or 112. {#t3}
- **European Union:** 112, free of charge. {#t4}

More can be done on an ordinary day than in half a minute of shaking. The US government's Ready.gov advises securing bookcases, refrigerators, water heaters, televisions and things that hang on walls, keeping heavy and breakable objects low, and planning with your family where to meet if you get separated.

Earthquakes come from the slow push of the [[plate-tectonics|plates]]. They can't be stopped, and their dates can't be foretold. What can be done is to have buildings ready. A good one is not the stiffest. It is one that knows where it will bend, and that lets no floor fall when it does. {#sum .sum}

::: footer
**Ground records.** N. Takai, M. Shigefuji, S. Rajaure, S. Bijukchhen, M. Ichiyanagi, M. R. Dhital and T. Sasatani, "Strong ground motion in the Kathmandu Valley during the 2015 Gorkha, Nepal, earthquake", Earth, Planets and Space 68:10, 2016, <a href="https://doi.org/10.1186/s40623-016-0383-7" rel="noopener">doi 10.1186/s40623-016-0383-7</a>, additional files 1 and 2 (stations KTP and TVU), licensed under <a href="https://creativecommons.org/licenses/by/4.0/" rel="noopener">CC BY 4.0</a>. Changes: mean removed, instrument response corrected, content below 0.02 Hz and above 20 Hz removed (fading between 0.02 and 0.05 Hz and between 15 and 20 Hz), reduced from 100 to 50 samples a second, rounded to 0.1 cm/s², cut to 80 seconds; the page uses the east–west direction only.

**Sources.** Opened and checked while writing: US National Bureau of Standards, BSS 165 (1987, Mexico City); FEMA P-749 (2010); clauses of GB/T 50011—2010 (2024 edition); NIST SP 1254 / FEMA P-2090 (2021); Middle East Technical University, Earthquake Engineering Research Center, preliminary report (2023); State Council Information Office, 25 September 2008 (via Sina); Sichuan provincial government, 7 May 2009 (via CCTV); Sichuan education department, 28 May 2008 (via China.org.cn); Miyamoto et al., survey of damaged schools and hospitals; Rodgers, World Conference on Earthquake Engineering, 2012; China's Law on Protecting Against and Mitigating Earthquake Disasters, as revised in 2008; Hyogo Prefecture and the Cabinet Office of Japan on the 1995 earthquake; NILIM and Building Research Institute, committee report on Kumamoto (2016); Tuan and Shang, 2014; pages by Motioneering and Thornton Tomasetti on Taipei 101; Cabinet Office of Japan, white paper on disaster management (2008, building standard); National People's Congress of China on Tangshan (2008); Interior Ministry of Türkiye, 6 February 2024; USGS pages on the Osaka tower, liquefaction, what to do, the "triangle of life" and prediction (some through the Internet Archive); Ready.gov; Japan Meteorological Agency (pages on early warnings and on tsunamis); China Earthquake Administration guide of 2025 (via Shenzhen's emergency management bureau); China News on the Lushan hospital (2013); a 2012 NZSEE paper on isolated hospitals; the E-Defense tests (World Conference on Earthquake Engineering, 2012); Que et al., 2015; the Canterbury Earthquakes Royal Commission; the Chinese government website (2007), gov.uk and the European Commission on emergency numbers. Abstract only: Zhou et al., 2016; Yuan et al., 2022. Second-hand: the houses of Tangshan (popular science article reposted by the Qinghai Institute of Salt Lakes, Chinese Academy of Sciences); the ten-storey wooden building (Temblor, 2024); the "magnitude 10.1" model (People's Daily Online, 2017); Shen Xiaoqi's remark (Science and Technology Daily, 2023); shaking-table tests of model timber frames (review section of a 2025 paper in the Chinese Journal of Vibration Engineering).

**Models.** One mass: exact solution for a push that is straight between samples. Several masses: average-acceleration method; springs that yield are elastic–perfectly plastic. Damper: Den Hartog's tuning. Damping is 5%, except 15% for the bearings and 1% for the building in chapter 9.

Written by Claude Code (claude-opus-5-6) and independently reviewed on 24 December 2026 by another Claude Code (claude-opus-5-6) session; not reviewed by a structural engineer. All figures and models were made for this page.
:::

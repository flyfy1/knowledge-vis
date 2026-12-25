---
lang: en
title: How Did Sailors Find Longitude? Navigating Before GPS · An Interactive Essay
desc: How did sailors navigate before GPS? Latitude came from the sky, longitude from comparing two clocks. Harrison, the Moon method and who got the prize money.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.s: {v} s
u.min: {v} min
u.day: {v} days
u.deg: {v}°
u.arc: {v}′
u.km: {v} km
u.pct: {v}%
u.n: {v}° N
u.e: {v}° E
u.w: {v}° W
u.sd: {v} s a day
u.gbp: £{v}
:::

# How Did Sailors Find Longitude? Navigating Before GPS {#hero}

::: strings
kicker: History · Technology · An interactive essay
:::

One star gives you your latitude.<br>Why does longitude need a clock? {.sub}

**Before GPS, sailors pieced their position together. The height of a star or of the noon Sun gave them latitude. A compass and the ship’s speed told them roughly how far they had come. Near land they used landmarks and measured the depth. The hard part was longitude, the position east or west. The Earth turns one degree every 4 minutes, so if you know the time where you are and the time at the port you left, the difference gives your longitude. The trouble was knowing, in mid-ocean, what time it was back at that port.** In the later 18th century Europeans got two answers: carry a watch that keeps very steady time, or use the Moon as a clock. The two were ready at almost the same moment and were used side by side for decades. Chapters 1 to 4 are about sailing without a good clock, chapters 5 to 9 about the longitude prize, Harrison’s watch and the Moon, chapter 10 about ships in 2026, and in chapter 11 you work out your own longitude from the shadow of a stick. {.lead}

This essay was written by an AI. It is about history and principles, and it is not a guide to navigating. The ships, the seas and the Moon table in the models are invented, and their numbers are worked out by code on this page; the other claims were checked against the sources at the end. Four labels are used: <span class="tag ob">on record</span> means a law, an account book or an object of the time, or a historian who has read the archive; <span class="tag mo">calculated</span> means a model or plain arithmetic; <span class="tag di">sources differ</span> means they do not agree, or the matter is still argued over; <span class="tag as">second-hand</span> means I read only an abstract or someone else’s account. {.note}

## How did sailors navigate before GPS? {#ch1}

::: strings
toc: Navigating before GPS
:::

No single tool could tell sailors where the ship was. They put several incomplete clues together, and used each new clue to correct the old ones. {.law}

Imagine you are on an 18th-century ship with water on every side. This is roughly what you have to work with.

::: diagram dg-clues keys=dg.clues
cap: Fig. 1  Six clues, each of which tells you one thing. Only the last gives a position directly, and for that you have to be able to see the coast.
aria: A table of six rows, with the tool on the left and what it tells you on the right. Compass, direction. Log line, speed. Sandglass, time. Lead line, depth and sea bed. Stars or noon Sun, latitude. Landmarks, position.
h1: Clue
h2: What it tells you
a1: Compass
a2: which way the ship points
b1: Log line
b2: how fast it is going
c1: Sandglass
c2: how much time has passed
d1: Lead line
d2: depth, and sand or mud
e1: Stars, noon Sun
e2: latitude: north or south
f1: Hills and towers
f2: position, if you see them
:::

Speed was measured in a very simple way. Throw a wooden board into the sea, let the line run out after it, and count how many knots slip through your hand before a 28-second glass runs out. The knots were 47 feet 3 inches apart <span class="tag ob">on record</span>. Work it out, and one knot in that time comes to {=ch1.knot} nautical miles an hour <span class="tag mo">calculated</span>. That is why ships’ speeds are still given in knots.

With direction, speed and time you can draw a line on the chart from yesterday’s position to today’s (for how a chart flattens the globe, see [[latitude-longitude#step2|map projections]]). This is **dead reckoning**. A phone does the same thing in a tunnel (see [[how-gps-finds-you#ch8|what works where there are no satellites]]). It has the same weakness, too: with nothing to correct it, the error only grows.

So sailors kept looking for something outside the ship to correct themselves by. The sky gave them half of it. {.take}

## Why is latitude easy to find and longitude hard? {#ch2}

::: strings
toc: Latitude easy, longitude hard
:::

You can read latitude straight from the sky. You cannot read longitude, because the Earth turns: a few hours later, the same stars stand over someone else. Longitude is really a question about time. {.law}

At the North Pole, the Pole Star is overhead. At the equator, it sits on the horizon. In between, its height in degrees is roughly your latitude. Daytime works as well: measure the height of the noon Sun and correct it for the date (see [[seasons-orbit#step2|how high the noon Sun stands]]).

::: diagram dg-lat keys=dg.lat
cap: Fig. 2  The height of the Pole Star is close to your latitude north. It stands slightly off the true pole of the sky, so a small correction is needed.
aria: Three small pictures side by side, for the equator, 30 degrees north and 60 degrees north. The arrow from the horizon to the Pole Star is level in the first, raised 30 degrees in the second and 60 degrees in the third.
a: Equator
b: 30° N
c: 60° N
d: arrows point to the Pole Star
:::

Go east or west and the trick stops working. People at the same latitude see the same stars in the course of a night, only **earlier or later**. East and west are hidden in time.

The Earth turns 360 degrees in 24 hours, or 15 degrees an hour, or **one degree in 4 minutes** (see [[latitude-longitude#step4|longitude and time]]). Suppose it is noon where you are, and already 2 p.m. in Greenwich, London. The Sun passed over Greenwich first and took 2 hours to reach you, so you are 30 degrees west of it. If it is only 10 a.m. in Greenwich, you are 30 degrees east.

So you need two times. The time where you are is easy: look at the Sun. The time in Greenwich has to be kept for you by something. For now, suppose you own a perfect watch that always shows Greenwich time, and try it.

::: lab ch2-model
model.title: Model 1: where is the ship?
model.how: Two moments when the Sun is equally high, one before noon and one after, have noon exactly between them. Drag the gold line, and the curve is folded over at that line. The blue dots are the folded half. When they lie on the grey dots, the gold line is at noon. Then read what the watch shows at that moment.
ship.lbl: Which ship
ship.0: First, 3 November
ship.1: Second, 12 February
ship.2: Third, 15 April
ctl.t: I think noon is at
cor.lbl: Correct the Sun for the date
cor.y: Yes
cor.n: No
btn.show: Show where the ship is
btn.hide: Hide it again
cv.aria: Time on a watch set to Greenwich runs along the bottom, and the height of the Sun up the side. Grey dots are the sightings, rising and then falling. The gold vertical line is the noon you chose, and the blue dots are the other half folded over at that line.
cv.x: Greenwich time on the watch
cv.y: height of the Sun
read.noon: watch at noon
read.eq: correction for the date
read.lon: longitude
read.lat: latitude
say.off: The two halves do not match yet. They are {f} apart on average.
say.good: The two halves match. They are only {f} apart on average, and that is the rolling of the ship.
say.west: Noon comes <em>later</em> here than in Greenwich, so the ship is to the <em>west</em>: {m} ÷ 4 = {d}°.
say.east: Noon comes <em>earlier</em> here than in Greenwich, so the ship is to the <em>east</em>: {m} ÷ 4 = {d}°.
say.zero: Noon comes at the same moment in both places, so the ship is on the Greenwich meridian.
say.nocor: You have not corrected for the date. On this day the Sun and the clock are {m} apart, and that alone moves the ship by {d}°.
say.truth: The ship is really at {la}, {lo}. Your result is {k} off, east to west.
:::

The top of the curve is very flat, so it is hard to see when the Sun is highest. Matching the two sides is much sharper. This is the method of equal altitudes, and in 1770 the Board of Longitude paid for tables to go with it <span class="tag ob">on record</span>.

What is the correction for the date? The Sun is not a clock that runs evenly. At some times of the year it is ahead of the clock and at others behind: about {=ch2.fast} minutes ahead in early November, about {=ch2.slow} minutes behind in mid-February <span class="tag mo">calculated</span>. At 4 minutes to a degree, ignoring it would put you three or four degrees out.

How far is one degree? On the equator, {=ch2.k0} km. Towards the poles the meridians crowd together and a degree gets shorter: {=ch2.k45} km at 45 degrees north, and only {=ch2.k60} km at 60 <span class="tag mo">calculated</span>.

::: diagram dg-km keys=dg.km
cap: Fig. 3  How wide one degree of longitude is. If the watch is 4 minutes wrong, the ship on the chart is wrong by this much.
aria: Four bars, from top to bottom the equator, 30, 45 and 60 degrees north, with lengths of 111.2, 96.3, 78.6 and 55.6 kilometres.
a: Equator
b: 30° N
c: 45° N
d: 60° N
:::

Now look at it from the clock’s side. On the equator, a watch that is one minute wrong puts you {=ch2.kmin} km out, and a single second still puts you {=ch2.ksec} km out. [[how-gps-finds-you#ch2|The clocks in GPS]] are 300 metres out for a millionth of a second, because there the comparison is how far light travels, not how far the Earth has turned.

The ships, dates and rolling in this model are invented, and the ship does not move between the morning and the afternoon sightings. The sea is flat, the sky is clear and the watch is perfect. The next chapters take those three away one at a time. {.take}

## How far wrong does dead reckoning go? {#ch3}

::: strings
toc: How dead reckoning drifts
:::

The noon Sun pulls the north–south error back every day. Nothing pulls back the east–west error. The longer the voyage, the more the uncertainty looks like a wide flat band. {.law}

Without a good clock, east and west depend on reckoning alone. A speed that is a little off, a compass a few degrees out, a current nobody can see: all of it goes into the account.

Here 60 ships leave the same place and sail due west, 200 km a day. Each of them believes its own reckoning.

::: lab ch3-model
model.title: Model 2: half the position is easy
model.how: The cross in the middle is where the captain has marked the ship on the chart. Each dot is one ship, and shows how far it really is from where its captain thinks. Drag the days and the errors, then switch the noon Sun on and off.
ctl.d: Days at sea
ctl.s: Error in speed
ctl.c: Error in course
noon.lbl: Measure the noon Sun each day
noon.y: Yes
noon.n: No
cv.aria: A map centred on the captain’s estimate, with the east–west error across and the north–south error up. Sixty dots are sixty ships. With the noon Sun measured, the dots form a flat band.
cv.x: east–west error, km
cv.y: north–south error, km
read.ns: north–south, typical
read.ew: east–west, typical
read.max: east–west, worst ship
read.deg: as longitude, at 45° N
say.ew: After {d}, the east–west error is <em>{r} times</em> the north–south error.
say.ns: After {d}, the north–south error is the larger one, <em>{r} times</em> the east–west error.
say.same: After {d}, the errors in the two directions are about the same size.
say.y: The Sun pulls the north–south error back every day.
say.n: Without the Sun, errors pile up in both directions.
:::

With the default errors, after 30 days the ships are typically {=ch3.ew} km out east to west, and only {=ch3.ns} km out north to south <span class="tag mo">calculated</span>. I chose the size of the errors; they were not measured from logbooks. Real ships also met storms, headwinds and days with no Sun.

Part of the error here goes the same way every day and grows fastest. Another part goes now one way, now the other, and partly cancels (see [[random-walks#ch2|how far random steps get you]]). The sensors in a phone drift in the same way: see [[concept:dead-reckoning-drift|why dead reckoning drifts]].

Captains understood this and found an answer. If latitude is what you can trust, do not head straight for your destination. Sail to its latitude first, then follow that line east or west until you see it. The route is longer than the shortest one, a great circle (see [[latitude-longitude#step3|the shortest way across the globe]]), but it is hard to miss the place. {.take}

## How did Pacific, Arab and Chinese sailors navigate? {#ch4}

::: strings
toc: Pacific, Arab and Chinese sailors
:::

In many parts of the world, navigators crossed oceans and came back without an exact longitude. Their methods differed, and all rested on stars, winds, waves and courses learned by heart. {.law}

These three are the ones I could read about in enough detail. They are not a ranking, and there were many others.

**Arab navigators in the Indian Ocean.** G. R. Tibbetts, a scholar of Arabic writings on navigation, says that they knew how high the Pole Star stood at the port they wanted. They sailed on one bearing until the star reached that height, then ran along that latitude. They measured star heights constantly and were sure of their latitude. For longitude at sea they had no accurate method <span class="tag ob">on record</span>. Ibn Majid, in the 15th century, left books on this kind of sailing.

::: diagram dg-run keys=dg.run
cap: Fig. 4  Running down the latitude. Sail to the latitude of the port first, then turn and keep going until you see land. If you have misjudged the distance east to west, you arrive early or late, but you do not miss.
aria: The port of departure is at the lower right and the destination at the upper left. A blue track slants up from the first to the latitude of the second, turns, and follows that line left to the destination.
a: from here
b: to here
c: latitude of the port
d: ① until the star is high enough
e: ② turn, and follow the line
:::

**Chinese fleets.** Zheng He made seven voyages between 1405 and 1433. His navigators measured star heights with a set of 12 square boards. You held a board at arm’s length, with a cord of about 60 cm to keep the distance the same, and found the board that just filled the gap between the horizon and the star. Heights were counted in “fingers” of about 1.9 degrees each. A chart printed around 1628, long after the voyages but usually thought to go back to them, says which stars to watch, and how high, on the way from Hormuz to Calicut <span class="tag ob">on record</span>. One author suggests that Chinese navigators may already have been able to use the Moon to find longitude at sea. He calls it only conceivable, and I have seen no record of it being done on a ship <span class="tag di">sources differ</span>. **On land**, astronomers of the Yuan dynasty could already find longitude by comparing the times at which two places saw the same lunar eclipse. Arab astronomers most likely brought the method to China under the Mongol Empire.

**Pacific Islanders.** They used no charts at sea and no instruments. There were charts on shore: in the Marshall Islands, “stick charts” made of thin strips of wood were used to teach how islands bend the swells. Ben Finney’s chapter in *The History of Cartography* describes their skills: knowing the point on the horizon where each star rises, and steering by it; feeling where the swells come from and how islands bend them; and reading birds, clouds and the colour of the water to know that an island is near before it can be seen <span class="tag ob">on record</span>.

Navigators in the Caroline Islands also have an idea called **etak**. Pick an island off to one side of the route, too far away to see. Imagine that the canoe stands still and that this island moves backwards, passing under one star after another. Count the stars it has passed, and you know how many stages you have sailed.

::: diagram dg-etak keys=dg.etak
cap: Fig. 5  Etak. As the canoe moves left, the direction of the reference island slides from one star to the next. Finney says that it is a way to picture progress, not an exact measurement.
aria: Below, a route from right to left with the canoe in four positions. In the middle, one reference island. Four lines run from the canoe through the island to four stars on the horizon above.
a: stars on the horizon
b: island, out of sight
c: the canoe goes this way
:::

Scholars do not agree on how etak should be understood <span class="tag di">sources differ</span>. In use, it works. In 1976 Mau Piailug, a master navigator from the island of Satawal, guided the reconstructed double canoe *Hōkūle‘a* from Hawai‘i to Tahiti without instruments. The two are more than 2,250 miles apart in a straight line. He had never sailed that sea, so before leaving the others showed him charts and told him about the winds and currents; under way, he used the Marquesas as his reference island. In 1980 Nainoa Thompson of Hawai‘i navigated there and back in the same tradition <span class="tag ob">on record</span>.

You may have noticed that none of the three turned longitude into a number. When routes are fixed, monsoons come on time, and islands and coasts are familiar, you may not need the number. The people in a hurry for it were fleets that left Europe for unfamiliar coasts and had to get back. {.take}

## How accurate did the Longitude Prize ask you to be, and did a shipwreck cause it? {#ch5}

::: strings
toc: The Longitude Prize
:::

A British law of 1714 offered up to £20,000 for finding longitude to within half a degree. For a clock, that means being no more than 2 minutes wrong after crossing the Atlantic. {.law}

Britain was not the first to offer money. Kings of Spain did so in 1567 and 1598, and the Dutch States General in 1600 <span class="tag ob">on record</span>. The British Act had three steps <span class="tag ob">on record</span>:

- to within one degree: £10,000. {#t1}
- to within two thirds of a degree: £15,000. {#t2}
- to within half a degree: £20,000. {#t3}

The money came in two halves. One half was due when the Commissioners agreed that a method kept ships safe within 80 geographical miles of the coast. The other half was due when a ship had actually sailed with it from Britain to the West Indies without going past the limit. The Act also had a phrase that was argued over for decades: the method had to be “**practicable** and **useful** at sea”.

Suppose the crossing takes six weeks. (H4’s voyage to Jamaica took 61 days, which is stricter still.) Half a degree is {=ch5.sec} seconds, and spread over 42 days that allows {=ch5.rate} seconds a day. Try a watch of your own.

::: lab ch5-model
model.title: Model 3: is this watch good enough?
model.how: Set how many seconds the watch is wrong each day and how long you sail, and see which band it ends in. The three level lines are the limits in the Act.
ctl.r: Wrong each day by
ctl.d: Days at sea
ctl.l: Latitude of the ship
btn.a: Pocket watch: 1 minute a day
btn.b: 2.8 s a day, 42 days
btn.c: Fine house clock: 1 s a month
cv.aria: Days run along the bottom, and the total error in seconds up the side. A slanting line starts from zero, and three level lines mark the limits of 120, 160 and 240 seconds.
cv.x: days
cv.y: total error, seconds
read.out: the watch is wrong by
read.deg: longitude is wrong by
read.km: at this latitude, that is
read.pay: accurate enough for
none: none of the three
say.in: Wrong by {s}, or {d}°. That is accurate enough for the <em>{p}</em> step.
say.out: Wrong by {s}, or {d}°. That <em>misses all three limits</em>.
say.last: At this pace it passes half a degree on day {n}.
say.never: At this pace it takes more than a year to pass half a degree.
:::

The best pocket watches of the day were about a minute wrong each day <span class="tag ob">on record</span>, and used up the whole limit in two days. Good clocks on land were accurate enough: Harrison said that the long-case clocks he made in the 1720s, mostly of wood, were out by less than a second a month. But you could not take them to sea.

The model judges **accuracy**, not whether anyone would be paid. For the money, a method also had to be practicable and useful. The model assumes that the watch is wrong by the same amount every day. The Act gives its limits as distances, 60 miles to a degree. I count degrees of longitude, which is slightly stricter away from the equator.

### The wreck off the Isles of Scilly, 1707 {#h.scilly .sub3}

Many books tell it like this. In 1707 Admiral Sir Cloudesley Shovell’s fleet hit the rocks off the Isles of Scilly, southwest of England, because nobody knew the longitude. The country was shocked, and the result was the Act of 1714.

The wreck is real. On the evening of 22 October, four warships struck and sank. (Britain still used the old calendar; see [[how-calendars-keep-time#ch4|the ten lost days of 1582]].) Nobody knows exactly how many died: Royal Museums Greenwich says over 1,300, and other estimates run from 1,400 to 2,000 <span class="tag di">sources differ</span>. The rest needs care.

::: diagram dg-wreck keys=dg.wreck
cap: Fig. 6  Five things said about the wreck of 1707. The gold ones have support in the records. The red ones have no evidence from the time.
aria: A table of five rows. The first three are gold: four warships were lost; latitudes from the various ships were 25 and a half miles apart on average; a pamphlet of 1714 mentioned it. The last two are red: the wreck led directly to the Act; a sailor was hanged for giving a warning.
a1: Four warships struck and sank
a2: on record, at least 1,300 dead
b1: The ships disagreed on latitude
b2: 25½ miles apart, on average
c1: It was used to lobby in 1714
c2: once, in one pamphlet
d1: The wreck led to the Act
d2: no evidence from the time
e1: A sailor who warned was hanged
e2: a later legend that kept growing
:::

In 1960 W. E. May went through 44 logbooks from the ships that got home. Royal Museums Greenwich reports his result: the cause was a wider confusion. Charts were wrong, manuals gave different longitudes for the same place, and even latitude, which could be measured directly, differed by 25½ miles on average from ship to ship <span class="tag as">second-hand</span>. Nobody at the time blamed longitude alone. The museum’s researcher found no sign of a public outcry over longitude after the wreck. It did come up in 1714, in a pamphlet by two men promoting a scheme of their own, when Parliament was already discussing the matter.

As for the sailor who worked out the right position and was hanged for it, he is not in the records of the time. Writers in *The Mariner’s Mirror*, a journal of naval history, have traced the story: it grew up later and gained detail with each telling <span class="tag as">second-hand</span>. It may help you remember that longitude matters. It is not evidence. {.take}

## Why didn’t pendulum clocks work at sea? {#ch6}

::: strings
toc: Why pendulums fail at sea
:::

A pendulum clock counts swings, and gravity drives them. A rolling ship upsets the swing, a new latitude changes gravity, and warm weather lengthens the rod. Each of the three changes how fast the clock runs. {.law}

The idea of finding longitude with a clock was written down in 1530, by Gemma Frisius <span class="tag ob">on record</span>. It took more than two hundred years to work, because no clock could keep good time on a ship.

In the middle of the 17th century Christiaan Huygens made the first pendulum clocks, and soon some sea clocks with short pendulums. They did reasonably well in calm weather and badly in a rough sea.

::: diagram dg-pend keys=dg.pend
cap: Fig. 7  Seconds wrong per day. The first two are calculated. The last is the most that the half-degree prize allowed. The rolling of the ship has no single number, so it is not drawn.
aria: Three bars in seconds a day. Moving from Paris to Cayenne: 128 seconds slow. A steel rod 10 degrees warmer: 5.2 seconds slow. Allowed by the half-degree prize: 2.8 seconds.
a: From Paris to Cayenne (near the equator)
b: Steel rod, 10 °C warmer
c: Allowed by the half-degree prize
:::

**Gravity changes.** In 1672 a French expedition took a pendulum clock that had been set in Paris to Cayenne, in South America. The astronomer Jean Richer found that it lost 2 minutes 28 seconds a day <span class="tag ob">on record</span>. Today’s formula for gravity, using latitude alone, gives {=ch6.gmin} minutes <span class="tag mo">calculated</span>, which is about the right size. The Earth spins and is slightly flattened, so gravity is a little weaker near the equator.

**It gets warm.** A steel rod that is 10 °C warmer grows by a little more than one part in ten thousand. A longer pendulum swings more slowly, and the clock loses {=ch6.steel} seconds a day, or {=ch6.brass} with a brass rod <span class="tag mo">calculated</span>. That alone is more than the {=ch5.rate} seconds a day that the prize allowed. On his house clocks Harrison had solved this: brass and steel rods, placed so that the growth of one cancels the growth of the other.

**The ship rolls.** For this one there was no correction. A pendulum keeps time by swinging freely. If the ship underneath it swings as well, it cannot tell which swing is its own.

So the pendulum had to go. Instead, a spring can pull a small wheel back and forth. That wheel is the **balance**, and it does not depend on gravity. But springs do not like heat either: a warm spring gets weaker, and that matters even more than the longer rod did. Most learned people of the time, Newton among them, did not expect a clock to work at sea. They had good reason. Nobody had yet seen one that did. {.take}

## What was so good about Harrison’s H4? {#ch7}

::: strings
toc: What was good about H4
:::

John Harrison spent some thirty years going from a 34 kg sea clock to a large watch. Two trials at sea in the 1760s showed that a watch could keep good enough time on a ship. They did not show that anybody else could make one. {.law}

Harrison was a joiner from Lincolnshire who taught himself clockmaking. His first three sea clocks, H1, H2 and H3, were big machines. In H1, two linked bars swung against each other, so that whatever the ship did to one was cancelled by the other. H1 sailed to Lisbon in 1736 and did better than the ship’s own reckoning on the way home, and the Commissioners gave Harrison his first money. He worked on H3 for 19 years and was never satisfied with it.

Then he changed course. **H4**, finished in 1759, is a watch 13 cm across that weighs 1.45 kg <span class="tag ob">on record</span>. Three things made it good:

- **Its balance is heavy and fast.** It beats five times a second in wide swings. The rolling of a ship is too slow to upset it. {#h1}
- **It is pushed evenly.** A mainspring pulls harder when it is fully wound. In H4 the mainspring only winds up a small spring, every 7.5 seconds, and the small spring drives the balance. {#h2}
- **It copes with heat.** A strip of brass and steel bends as it warms, and makes up for the weaker spring. {#h3}

A good sea watch does not have to be exactly right, though. It may gain 3 seconds a day, as long as it gains **3 seconds every day**. Measure that on land before you leave, call it the **rate**, and subtract it at sea.

::: lab ch7-model
model.title: Model 4: fast is fine, unsteady is not
model.how: The rate is how many seconds the watch gains or loses each day, always the same. The wobble is how much extra it jumps about from day to day. Set the two separately, and see what is left when the rate has been subtracted.
ctl.r: Rate
ctl.w: Wobble from day to day
ctl.d: Days at sea
know.lbl: Rate measured before leaving
know.y: Yes
know.n: No
btn.a: Another voyage
btn.b: Far off but steady
btn.c: Close but unsteady
cv.aria: Days run along the bottom and the total error up the side. The red line is the error as shown, the green line is what is left after subtracting the rate, and the grey band is half a degree either way.
cv.x: days
cv.y: total error, seconds
cv.raw: as shown
cv.left: rate subtracted
read.raw: wrong as shown
read.left: wrong after subtracting the rate
read.deg: error in longitude
read.lim: within half a degree?
yes: yes
no: no
say.known: The rate was measured. Subtract {x}, and {l} is left, which is {g}°.
say.unknown: The rate was not measured, so all of the {l} goes into the position. That is {g}°.
say.in: It is still within half a degree.
say.out: <em>That is more than half a degree.</em>
say.steady: What is left comes from the wobble, and nobody can know it in advance.
say.none: This watch does not wobble at all, so nothing is left.
:::

This was the heart of the argument over both trials. Is the rate stated in advance, or worked out after the ship comes home?

**Jamaica, 1761 to 1762.** Harrison’s son William took H4 to sea. On arrival the watch was 5.1 seconds slow according to Royal Museums Greenwich, and 9 according to Rupert Gould in 1921, depending on how the rate is counted <span class="tag di">sources differ</span>. At Jamaica either figure is only one or two nautical miles. Over about five months, there and back, it was 1 minute 53½ seconds out, or {=ch7.jam}°, which is still within half a degree. The Board did not accept the result, for two reasons. Jamaica’s own longitude was not well known, and the rate had not been stated beforehand.

**Barbados, 1764.** This time astronomers were sent ahead to measure the island’s longitude, and Harrison declared the rate in advance: gaining 1 second a day. On arrival after 47 days the watch was 39.2 seconds out (the museum), or {=ch7.bar}°, which is under 10 nautical miles at that latitude. Gould says 43 seconds, or 10½ miles <span class="tag di">sources differ</span>. By the time it was back in Britain, five months had added up to 54 seconds. On any of these figures it was well within half a degree. The Board accepted that, but worried that this one watch might be a lucky exception.

The model is invented. Its wobble is like throwing dice, while a real watch also reacts to cold, heat and thickening oil. In 1766 and 1767 H4 was tested for ten more months at Greenwich, and did not do well. To ask whether one success had been luck was a fair question. Press “Close but unsteady” in the model, then try several voyages: now and then even a very unsteady watch passes. {.take}

## Can you tell the time by the Moon? {#ch8}

::: strings
toc: The Moon as a clock
:::

The Moon creeps past the stars by about half a degree an hour, and everyone who can see it sees the same thing. Measure how far it is from a star, look that up in a table, and you know the time in Greenwich. {.law}

Think of the starry sky as a clock face and the Moon as its hand. It goes round once in {=ch8.month} days, or {=ch8.rate} degrees an hour on average <span class="tag mo">calculated</span>. If someone has worked out beforehand how far the Moon will be from a certain star at each hour in Greenwich, you can measure the angle at sea and read the table backwards. This is the method of **lunar distances**.

::: diagram dg-moon keys=dg.moon
cap: Fig. 8  The Moon is a very slow hand. In 3 hours it moves only about 1.6 degrees, a little over three times its own width. Sizes are not to scale.
aria: Four positions of the Moon along an arc, marked midnight, 3 a.m., 6 a.m. and 9 a.m. in Greenwich, coming closer to a star on the right. A dashed line joins the Moon and the star and is labelled as the angle to measure.
a: 0 h
b: 3 h
c: 6 h
d: 9 h
e: measure this angle
f: a bright star
:::

The idea is old. Johannes Werner wrote it down in Germany in 1514. The difficulty is that both ends must be extremely accurate. Because the hand is so slow, a small error in the angle becomes a large error in time. If the angle is wrong by one arcminute, a sixtieth of a degree, the longitude is wrong by {=ch8.per} degrees. The error grows {=ch8.ratio} times, which is the number of days the Moon takes to go round <span class="tag mo">calculated</span>.

So three things were needed, and they came from different people:

- **An instrument that works on a moving deck.** Around 1731 John Hadley in England and Thomas Godfrey in the American colonies each made a reflecting octant, and the sextant followed. The ship rolls, but in the mirrors the Moon and the star roll together. {#m1}
- **A good enough table of the Moon.** The Moon is pulled by the Earth and the Sun at once, and its path is so irregular that even Newton did not get it fully right (for how a pull shapes an orbit, see [[gravity-orbits#step4|how large an orbit is]]). In the 1750s Tobias Mayer of Göttingen managed it, with equations from Leonhard Euler and a great many observations. James Bradley at Greenwich compared the tables with more than 230 observations, and none was off by as much as 1½ arcminutes <span class="tag ob">on record</span>. {#m2}
- **Books that made the sums possible for ordinary officers.** The astronomer Nevil Maskelyne tried lunar distances on the way to St Helena in 1761, explained them in English in 1763, and then ran the *Nautical Almanac*. The first came out in January 1767, with lunar distances for every three hours. Behind it stood a team of paid human computers. {#m3}

In France, Lacaille and d’Après de Mannevillette had already found longitudes at sea by the Moon in the early 1750s. **On land** there was an older way. The moons of Jupiter slip into its shadow at moments that everyone can see at once, so they also serve as a clock, and that is how Maskelyne fixed the longitude of Barbados. What stayed hard was doing the same thing on a rolling ship.

::: lab ch8-model
model.title: Model 5: the Moon as a clock hand
model.how: I invented the Moon distances in this table, one every 3 hours. Drag the angle you measured, find the Greenwich time on the chart, and compare it with your local time. Then add a small error in the measurement, and try forgetting that the Moon is close.
ctl.t: Angle you measured
ctl.l: Local time on the ship
ctl.e: Error in measuring, ±
par.lbl: Correct for the Moon being close
par.y: Yes
par.n: Forgot
cv.aria: Greenwich time runs along the bottom from noon to noon, and the angle between Moon and star up the side. A line slopes down to the right, with dots for the numbers in the table. A gold level line marks your angle, a band marks the error, and a vertical line drops to the time in Greenwich.
cv.x: time in Greenwich
cv.y: Moon to star, degrees
read.d: angle to look up
read.g: time in Greenwich
read.lon: longitude
read.err: off because of the error
say.find: The table has this angle at <em>{g}</em> in Greenwich. On the ship it is {l}. The two are {h} apart, so the ship is at <em>{p}</em>.
say.err: Measure {e} wrong, and the longitude can be off by {s}, which is {k} on the equator.
say.zero: This assumes that you measure perfectly, which nobody can.
say.bad: You forgot the correction and put the ship in the wrong place by <em>{x}</em>.
:::

Why is a correction needed? The Moon is close to us. From different places on the ground its position among the stars can differ by nearly a degree. The almanac gives the angle as seen from the centre of the Earth, and you are standing on the surface. The model uses a fixed {=ch8.par} arcminutes (a Moon 45 degrees up, with the star straight above it). Forget it and the longitude is about {=ch8.big} degrees wrong. The full calculation, called “clearing the distance”, also takes in the bending of light by the air and the width of the Moon. It was the most tiring step in the method.

Here is one worked example from start to finish, with invented numbers <span class="tag mo">calculated</span>. You measure 40°00′ from the centre of the Moon to a star, with the Moon 35 degrees up and the star 50 degrees up. Clearing it here takes in two things: the closeness of the Moon (a horizontal parallax of 57 arcminutes) and the bending of light by the air. Cleared, the distance becomes {=ch8.xd}. The table says 40°15′ at midnight in Greenwich and 38°36′ at 3 a.m. In proportion, it is now {=ch8.xg} in Greenwich. The stars tell you that local time on the ship is 21:10 the evening before. That is {=ch8.xh} hours {=ch8.xm} minutes behind, so the ship is at {=ch8.xl} degrees west. Without clearing, you would have got {=ch8.xn} and been {=ch8.xb} degrees out.

In 1765 mariners who had used the method told the Board that it took a few hours each time, but not more than four. The almanac and later tables did the astronomer’s share in advance, and left only looking up and adding for the ship. Moving the hard part ashore was as fine an achievement as making a good watch. {.take}

## Who got the longitude prize, and why did clocks win in the end? {#ch9}

::: strings
toc: Who got the prize
:::

Harrison received £22,000 over the years, but never as one big prize. The Moon method and the watch were used together for decades. The watch pulled ahead slowly, as it became cheaper and more common. {.law}

The historian Derek Howse went through the Board’s accounts and listed every payment to Harrison <span class="tag ob">on record</span>.

::: diagram dg-paid keys=dg.paid
cap: Fig. 9  Money paid to Harrison. Blue is for development, gold is the first half of the reward, green is a separate grant by Parliament in 1773. Figures from the accounts as listed by Howse in 1998.
aria: Three bars. Seven development payments from 1737 to 1760, £3,250 in all. Three payments from 1762 to 1765, £10,000 in all. A grant by Parliament in 1773 of £8,750. Total £22,000.
a: 1737–1760, seven grants
b: 1762–1765, half the reward
c: 1773, granted by Parliament
d: Total
:::

From 1737 to 1760 there were seven payments for development, £{=ch9.adv} in all. Three more, in 1762, 1764 and 1765, made up £{=ch9.half}. The accounts call this half of the greatest reward, and the condition was that he took the watch apart, explained it, and handed over his four timekeepers. The other half had to wait until other people could make such watches. Harrison felt that the rules had been changed, and turned to the King and to Parliament. In 1773 Parliament gave him another £{=ch9.last}, as “a further reward”. That adds up to £{=ch9.all} <span class="tag mo">calculated</span>. You may also see £23,065. The extra £1,065 is all in the early money. Everyone agrees on the two later sums, but the early payments are given elsewhere as £4,315, or as £4,000. The historian of clocks Jonathan Betts says that £23,065 includes expenses.

So “he never got the prize” is wrong, and “he won the prize” is too simple. The Board never awarded the £20,000 to him or to anyone else, and the last sum came from Parliament, whose Act calls it a “Reward and Encouragement”. The museum still calls H4 his “prize-winning longitude watch”.

Others were paid too. Mayer’s widow received £3,000 and Euler £300. The watchmakers Thomas Mudge, John Arnold (through his son) and Thomas Earnshaw later received £3,000 each, counting advances.

### Was Maskelyne the villain? {#h.mask .sub3}

In the popular version, Maskelyne is the astronomer who set out to keep the clockmaker down. Historians who have read the Board’s papers do not see it that way. Rebekah Higgitt writes that the hostility was Harrison’s belief, and that the evidence does not support it. In 1765 the Board recognised both methods and did not treat them as rivals for one prize. Jim Bennett says plainly that Maskelyne has been “maligned without justification”. He was Astronomer Royal for more than forty years, and helped to develop both methods. Still, from 1765 the man who tested Harrison’s watch was also the man in charge of the other method, so it is not strange that Harrison was suspicious.

The two methods needed each other as well. A watch can stop or change its rate, and out of sight of land the Moon was then the main way to find that out.

How much credit Harrison deserves is still argued over <span class="tag di">sources differ</span>. Betts, and Gould before him, treat his timekeepers as masterpieces. Bennett thinks it is hard to say without important qualification that Harrison solved the longitude problem, because the chronometers that came into use were built quite differently from H4.

::: diagram dg-time keys=dg.time
cap: Fig. 10  Two lines that arrived almost together. Gold is clocks, blue is the Moon, grey is the Board.
aria: A timeline from top to bottom. 1714 Longitude Act. 1735 Harrison’s H1. 1756 Bradley checks Mayer’s Moon tables. 1759 H4 finished. 1764 Barbados, both methods pass. 1766 Le Roy’s sea clock. 1767 first Nautical Almanac. 1769 Kendall’s copy of H4. 1780s Arnold and Earnshaw. 1828 the Board is abolished.
a: Longitude Act
b: Harrison builds H1
c: Mayer’s Moon tables pass a check
d: H4 is finished
e: Barbados: both methods pass
f: Le Roy’s sea clock, in France
g: the first Nautical Almanac
h: K1, Kendall’s copy of H4
i: Arnold and Earnshaw simplify it
j: the Board is abolished
:::

**So why did the watch win?** Because it became cheap and easy to use, while the Moon method was always hard work.

The first copy of H4 is called K1. Larcum Kendall took three years over it, and was paid £450 and a bonus of £50. Betts points out that 50 of these would have cost as much as a second-rate ship of the line. No navy could give one to every ship. On his first voyage, from 1768 to 1771, James Cook used lunar distances. He took K1 on the second, and grew very fond of it.

The design that could be made in quantity came from other people. In 1766 Pierre Le Roy in France built a sea clock whose balance swung almost entirely free and touched the rest of the machine only for the moment of the push, with the correction for heat built into the balance itself. In England, around 1780, Arnold and Earnshaw made similar ideas simpler and easier to build. Gould says that the later standard form was mainly Earnshaw’s.

It spread slowly. Only in 1825 did the Admiralty decide to give every Royal Navy ship a chronometer, and ships in home waters had to wait longer <span class="tag as">second-hand</span>. The British *Nautical Almanac* went on printing lunar distances until 1907. Then came time signals by radio. Any ship could set its clock every day, and the time in Greenwich stopped being a problem.

The Board of Longitude was abolished in 1828. In 114 years it had spent about £157,000. Only a third of that was rewards <span class="tag ob">on record</span>; the rest went on books, voyages and running costs. A good invention often takes this long to become something everyone can use: see [[why-inventions-spread-slowly#ch1|why good inventions spread slowly]]. {.take}

## Can ships still navigate without GPS? December 2026 {#ch10}

::: strings
toc: Do ships still use the stars?
:::

Yes. Satellite signals can be interfered with, so United Nations agencies and the UK’s maritime authority are asking people to keep the old methods alive. {.law}

On 1 October 2026 the UK’s Maritime and Coastguard Agency published Marine Guidance Note 719. It says that reports of interference with satellite navigation have increased markedly in recent years, above all in the Black Sea, the Baltic, the Gulf region and parts of East Asia. Some signals are drowned out, and some receivers are fed a false position (see [[how-gps-finds-you#ch9|jamming and spoofing]]) <span class="tag ob">on record</span>. In March 2025 the UN agencies for shipping, aviation and telecommunications (IMO, ICAO and ITU) had jointly urged states to protect satellite navigation signals, and to keep enough conventional navigation equipment as a backup <span class="tag ob">on record</span>.

### What is clear {#h.est .sub3}

- **The old methods are still on the list.** The note advises crews to practise navigating without satellites, and its list includes radar, looking out, **celestial navigation** and dead reckoning. A sailor of the 18th century would have recognised the last three. {#e1}
- **What time it is and where you are remain one question.** Satellite navigation also finds a position by comparing times; it compares how long signals took to arrive. When a ship loses the satellites, equipment that takes its time from them can suffer too. {#e2}

### What is not settled {#h.open .sub3}

- **What the backup should be.** The UK plans a network of low-frequency radio stations on land, called eLoran, with time signals from 2028 and full positioning by 2030. It is a plan and has not been built yet. {#o1}
- **Whether machines can watch the stars for us.** The note lists technologies under development, among them automatic celestial fixing, inertial navigation and ranging from radio stations on shore. It also says that many are unlikely to be available at scale in the near term. {#o2}

The British notice speaks for the UK, and the UN statement is an appeal, not a rule. Neither tells you what other countries require. This chapter is about what is left of the historical methods; it is not advice on navigating. I wrote it in December 2026, and it is the part of the essay that will date fastest.

Timekeeping itself is still changing too. The Earth does not turn quite evenly, and in October 2026 countries decided that clocks will stop following it closely: see [[why-things-keep-spinning#ch10|is the Earth’s spin slowing down?]] {.take}

## How do you find your own longitude with a stick and a phone? {#ch11}

::: strings
toc: Find your own longitude
:::

The moment your shadow is shortest is noon where you are. Note the universal time at that moment, convert it at 4 minutes to a degree, and you have repeated the hardest problem of the 18th century. {.law}

You have it easier than Harrison did: the time on your phone is already right. You need a straight stick, some level ground and a sunny day. Do not look at the Sun.

1. **Set up the stick.** At about half past ten in the morning, stand it upright, mark the tip of the shadow and note the time. {#s1}
2. **Wait until the shadow is the same length again.** Draw a circle round the foot of the stick, through the mark. When the tip of the shadow touches the circle in the afternoon, note the time again. {#s2}
3. **Take the middle.** Your noon is exactly halfway between the two times. This is the folding from Model 1. {#s3}
4. **Change it to universal time.** Choose UTC in your phone’s world clock, or subtract your time zone. {#s4}
5. **Correct for the date, then divide by 4.** Read from Fig. 11 how many minutes the Sun is ahead of the clock. If it is ahead, add; if it is behind, subtract. If the result is later than 12:00 you are west of Greenwich, and if it is earlier you are east. {#s5}

::: diagram dg-season keys=dg.season
cap: Fig. 11  How many minutes the Sun is ahead of the clock through the year. Above the line, add. Below it, subtract. Calculated by the code of this page from the formula of the US National Oceanic and Atmospheric Administration; it differs slightly from year to year.
aria: A curve across twelve months. It is lowest in mid-February, about minus 14 minutes, has a small peak in mid-May and a small dip in late July, and is highest in early November, about plus 16 minutes.
a: Sun ahead
b: Sun behind
c: Jan
d: Apr
e: Jul
f: Oct
g: min
:::

**An invented example.** On 12 February the middle of your two times is 04:31 universal time. On that day the Sun is {=ch11.eq} minutes behind. Subtract that and you get {=ch11.sun}, which is {=ch11.early} minutes before 12:00. Divide by 4, and you are at {=ch11.lon} degrees east <span class="tag mo">calculated</span>. Forget the correction, and you would get {=ch11.raw}.

Compare your answer with the longitude on a map (see [[latitude-longitude#step6|how to read coordinates]]). If the middle is one minute out, the longitude is a quarter of a degree out, or about {=ch2.kmin} km on the equator. If you get within one degree, you have met the lowest step of 1714, though you did it on solid ground and with a phone that was already set.

While you measure, you will feel where the difficulty in this story really lay. The principle fits on one line. All the rest is error.

The next time you read about a genius who solved a problem alone, five questions help:

1. **Who set the prize, and what did the terms say?** Passing on one voyage and being useful to everyone are different things. {#q1}
2. **Who else was working on it?** Here it was Mayer, Euler, Lacaille, Le Roy, Arnold, Earnshaw, and many computers and craftsmen whose names are not remembered. {#q2}
3. **Who is speaking for the loser?** Most of what makes Maskelyne look bad comes from his opponent. {#q3}
4. **When was the best detail first written down?** The hanged sailor is not in the records of the time. {#q4}
5. **How did people elsewhere manage?** Without this number, people crossed the Pacific. {#q5}

::: footer
**Sources.** Opened while writing: D. Howse, Britain’s Board of Longitude: The Finances, 1714–1828, 1998 (all payments and the terms of the Act; a scan, of which I read the text and the relevant pages of accounts); R. Higgitt, The Guardian, 2013 (the Barbados trial); Royal Museums Greenwich: Harrison’s clocks and the longitude problem (the present page and an older one that gives the seconds for both trials), the collection pages for H4 and K1, and two articles on the Isles of Scilly disaster of 1707; J. Bennett, OUPblog, 2017; J. Betts, lecture on Gould and Harrison; R. T. Gould, The History of the Chronometer, Geographical Journal, 1921; R. de Grijs, a brief history of lunar distances (arXiv:2007.14504), a paper on the Dutch longitude prizes (arXiv:2101.04760) and one on position-finding in Chinese navigation (arXiv:2201.08467); V. F. Lenzen and R. P. Multhauf, Development of Gravity Pendulums in the 19th Century (Richer at Cayenne); MacTutor, University of St Andrews, pages on longitude, Harrison and Mayer; G. R. Tibbetts, The History of Cartography, vol. 2, book 1, chapter 13; B. Finney, The History of Cartography, vol. 2, book 3, chapter 13; R. Feinberg, The Conversation; the website of the Polynesian Voyaging Society; Maritime and Coastguard Agency, MGN 719, 1 October 2026; International Telecommunication Union, press release, 25 March 2025; solar position formulas of the US National Oceanic and Atmospheric Administration.

Abstract only or second-hand: W. E. May’s paper of 1960 on Shovell’s last voyage was read as reported by the museum; the Board’s minutes as reported by Howse and Higgitt; the letters of Bradley and Mayer as quoted by de Grijs; of The Board of Longitude by Baker and others (Cambridge, 2025) I could read only the chapter abstracts. The hanged sailor was read as English Wikipedia and a bibliography report the articles in The Mariner’s Mirror; how £23,065 divides into sums, and the upper estimates of the dead, as English Wikipedia reports them; the date when the Navy began routine supply, in a paper on the Halifax Dockyard Observatory and in MacTutor. When this page was reviewed, Gould’s article could not be opened again.
:::

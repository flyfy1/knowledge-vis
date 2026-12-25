---
lang: en
title: How Does a Young Brain Grow, and Is Three Too Late?
desc: A brain reaches about 80% of its full volume by age three, but no door shuts then. Synaptic pruning, critical periods, orphanage studies and the teenage brain.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.mo: {v} months
u.mo1: 1 month
u.yr: {v} years
u.wk: week {v}
u.day: {v} days
u.span: {v} years
:::

# How Does a Young Brain Grow? {#hero}

::: strings
kicker: Raising children · The child's mind · A hands-on essay
:::

It grows fastest in the first three years.<br>So is it too late after three? {.sub}

**No.** The brain does grow fastest in the first few years, and a few things really are fussy about timing; the clearest example is sight in one eye. But for things parents often worry about, such as reading, arithmetic or the piano, I found no study showing a door that shuts at three. The brain first builds far more connections than it will keep, then removes some of them, region by region. Areas at the front are still changing after twenty. {.lead}

This is popular science, not medical or parenting advice, and no doctor has checked it. Every age here comes from a group of people in one particular study and can't be used to judge any one child. Results from animals say which animal. The parts about orphanages describe extreme neglect, not ordinary families. The essay was written by an AI; papers I read only as abstracts are named beside the claim or at the end. {.note}

## How fast does a brain grow in the first years? {#ch1}

::: strings
toc: How fast a brain grows at first
:::

In volume, very fast: at three it is about 80% of its largest size. But that 80% is a measure of size. It doesn't mean 80% of the learning is done. {.law}

Anyone who has bought hats for a small child has seen this. The first years need one new size after another; later the same size lasts for years. The hat is measuring the growth of the brain.

In 2008 an American team scanned the brains of 98 healthy children. Between the first weeks and the first birthday, total brain volume rose by 101% on average: it doubled. In the second year it rose by only another 15%. In 2022 a study in *Nature* joined scans of more than 100,000 people, from over a hundred studies, into one curve running from before birth to a hundred years. Seventeen weeks after conception the brain has about a tenth of its largest volume; by age three it has about 80%.

“The brain” isn't one thing, though. Measure something else and the age of the peak moves:

::: diagram dg-peaks keys=dg.peaks
cap: Figure 1. The same scans, measured in six ways, peak at six different ages (to scale). These are averages over many people, not a timetable for anyone. Data: Bethlehem et al., 2022.
aria: An axis from zero to thirty years. Cortical thickness peaks at 1.7 years, grey matter volume at 5.9, cortical surface area at 11.0, the whole cerebrum at 12.5, deep grey matter at 14.4 and white matter at 28.7
thick: thickness of the cortex
grey: grey matter volume of the cortex
area: surface area of the cortex
whole: volume of the whole cerebrum
deep: volume of the deep grey matter
white: volume of the white matter
x: age at the largest value (years)
:::

**Grey matter** holds the bodies of the nerve cells and the contacts between them. **White matter** is the long wiring. The cortex, the brain's folded outer sheet, is thickest before age two; white matter isn't at its fullest until about twenty-eight. Before asking when a brain is “finished”, you have to say what is being measured.

Most of the growth isn't new nerve cells. An adult brain has about 86 billion of them (the average of four men, give or take 8 billion). In the cortex, nearly all are made around the time of birth. A 2006 study showed this with carbon left in the air by Cold War bomb tests: the nerve cells in an adult's cortex were about as old as the adult. A few young cells are still moving into the frontal lobe in the months after birth. What grows so fast afterwards is the branches of the cells, the connections between them and the wrapping around the wires. For how a nerve cell sends a signal, see [[neuroscience-basics#step0|Neuroscience Basics]].

All this takes energy. A 2014 calculation found that in childhood the glucose used by the brain equals about two thirds of the body's resting energy use, a larger share than at birth. Those are also the years when the body grows most slowly.

### Is it true that a million connections form every second? {#h.mil .sub3}

Parenting articles repeat this everywhere, usually crediting Harvard's Center on the Developing Child. The center's page does say that more than a million new neural connections form every second in the first few years. It gives no source on that page, and I found no study that had counted them directly.

Nor can it be worked out reliably from the counts that exist. Those were made in tissue from people who had died. They show how densely **synapses**, the contacts between nerve cells, are packed in a small piece of cortex, often from only a few dozen brains (next chapter). To turn that into a rate per second you would have to guess the size of every region and how much was built and later removed. Even if the figure is roughly right, it says only that growth is fast. It doesn't say that those connections are waiting for someone to “activate” them.

Size and ability are different things. A volume curve can't tell you which child is bright, or which year is best for teaching what. {.take}

## What is synaptic pruning, and why build too much first? {#ch2}

::: strings
toc: What synaptic pruning is
:::

A small child's brain has synapses packed more densely than an adult's. A large part of growing up is taking them down. {.law}

Picture a new town where people first tread a path between every pair of houses. Years later, the busy paths have been paved and the unused ones have grown over. There are fewer ways through, and the town is easier to cross.

The brain does something similar. In 1979 Peter Huttenlocher counted synapses in 21 human brains, from newborn to age 90, in one thin layer at the front. Newborns already had about the adult density. The highest values came at one to two years, about 50% above the adult level. Density then fell slowly between two and sixteen, and stayed about level for decades. The fall is called **synaptic pruning**.

::: diagram dg-prune keys=dg.prune
cap: Figure 2. The same eight cells before and after pruning. There are fewer connections, and the ones that stay are stronger. A sketch, not a count.
aria: Two drawings side by side, each with eight round cells. On the left many thin lines join them; on the right fewer, thicker lines remain and some removed ones are dashed
a: build many
b: keep some
:::

“Pruning” suggests that building finishes before cutting begins. In fact both go on all the time. The total you can count is the difference between them.

::: lab ch2-model
model.title: More built, or more removed?
model.how: Pick a region, then change how hard the brain builds and removes. The top chart is synapse density, with the adult level set to 100. The bottom chart shows how much is built and removed each year; density peaks where the two lines cross. Last, drag the third slider and see which chart changes and which doesn't.
model.limit: Limits: with the sliders at 100%, the place of the peak, its height and the later fall come from papers. The shapes of the curves and the rates of building and removal are my own choices. The samples came from people who had died; there were few of them, and they differed a lot. These counts can't show how many human synapses are really replaced each year.
ctl.r: Region
ctl.a: Extra building in early childhood
ctl.k: Rate of removal
ctl.h: Hidden turnover: extra built and removed each year
r.vis: Visual cortex
r.fro: Frontal cortex
cv.aria: Two charts. The top one shows synapse density rising and then falling with age. The bottom one shows synapses built and removed per year; the lines cross where the top curve peaks
cv.s: synapse density
cv.ad: adult level = 100
cv.m: built per year
cv.g: removed per year
cv.x: age
tk.birth: birth
tk.m6: 6 mo
tk.y1: 1 yr
tk.y2: 2 yr
tk.y5: 5 yr
tk.y10: 10 yr
tk.y20: 20 yr
read.p: Age at the peak
read.t: Density at the peak
read.m: Built in 16 years
read.g: Removed in 16 years
none: no peak
never: never falls
say.std: Density peaks at <em>{p}</em>, at {t}, and then falls. But removal never paused while density was rising: over 16 years, {m} were built and {g} removed.
say.hid: You made the brain build and remove more every year, by equal amounts. That is {h} extra replaced over 16 years, and <em>the top chart hasn't moved</em>. Counting synapses at one moment can't show how many were swapped.
say.flat: With so little building, or such fast removal, density never rises clearly above the adult level, so there is no pruning to see.
say.stay: Density still isn't falling at 20. <em>Removal never catches up with building</em>, so synapses pile up.
:::

The model shows two things that figure 2 can't. At the peak, building and removal are exactly level; neither has stopped. And counting the total misses the turnover: speed up both together and the total stays where it was.

The visual cortex has numbers of its own. A 1987 count found synapses increasing fastest between the second and fourth months, and about 40% lost between 8 months and 11 years.

Which connection goes depends partly on use, but “use it or lose it” is only half right. John Bruer, the author of *The Myth of the First Three Years*, finds it convincing that the great rise and fall is pretty much independent of a child's surroundings. What experience affects seems rather to be which connections stay. Nor is pruning a loss: the densest age, one or two, isn't the age of the best reasoning. People who know machine learning may think of [[overfitting#step0|Overfitting]], where more parameters aren't always better. That is only a comparison; the brain isn't doing that sum.

These studies counted density, not ability. They don't say that the missing synapses were “the maths ones nobody used”. {.take}

## Does every part of the brain follow the same timetable? {#ch3}

::: strings
toc: One timetable or several
:::

In people, the area for hearing peaks early. An area at the front peaks much later and goes on pruning longer. So there is no single “golden period” for the whole brain. {.law}

In 1997 Huttenlocher and Dabholkar compared two patches of cortex. In both, synapses began to form well before birth, before the 27th week. The hearing area was densest about 3 months after birth; the frontal one only after 15 months. Pruning had ended by age 12 in the hearing area and ran to the middle of adolescence in the frontal one (I read only the abstract, which doesn't say how many brains were counted).

In 2011 another group counted the small spines on the cells' branches, where most of these synapses sit. In childhood their density was two to three times the adult level; it began to fall at puberty and went on falling until nearly 30. The two groups counted different things and reached different conclusions: one says it ends in the mid-teens, the other that it runs on through the twenties.

The samples are strikingly small, too. The 2011 group had 109 brains, but only 32 gave slices good enough to count, and only the front was studied. They also point out that between the ages of 15 and 32 Huttenlocher had a single brain, that of a 19-year-old. Whether pruning went on through those years is hard to see in samples like that.

::: lab ch3-model
model.title: Can a dozen brains show two timetables?
model.how: Each point is an invented brain that can be counted only once. Look at the two lines drawn from this batch, then press “Another batch”. Then switch to “really only one” and see whether a few samples can fool you.
model.limit: Limits: the two true curves come from the kind of model in chapter 2; where the hearing curve starts and how high it goes are invented. The number of brains, the size of the error and the way the line is drawn are my own choices too, not those of any study. Real samples are never spread so evenly over the ages.
ctl.t: The hidden truth
ctl.n: Brains per region
ctl.e: Error in each count
ctl.go: Another batch
t.two: Two timetables
t.one: Really only one
cv.note: Invented points, not measurements
cv.aria: A scatter chart with age across. Two kinds of point stand for two regions, each with a smooth line. Below, two rows of small bars show the peak ages estimated when the study is repeated four hundred times
cv.a: region 1 (hearing)
cv.f: region 2 (frontal)
cv.l: line drawn from points
cv.y: synapse density
cv.x: age (steps grow to the right)
cv.h: 400 repeats: estimated peaks
tk.m1: 1 mo
tk.m3: 3 mo
tk.y1: 1 yr
tk.y4: 4 yr
tk.y16: 16 yr
read.a: This batch: region 1 peaks at
read.f: This batch: region 2 peaks at
read.o: Of 400 repeats, region 1 first
read.v: Of 400 repeats, 5+ times later
say.twoyes: This batch says {a} and {f}, in the right order. Among repeats of this size, <em>{p}</em> get the order right. <em>Which comes first</em> is far more reliable than <em>the exact age</em>.
say.twono: This batch has the order backwards ({a} and {f}). In truth region 1 is much earlier; there are just too few samples. Among repeats of this size, <em>{p}</em> get the order right.
say.oneyes: In truth there is one timetable, yet this batch gives {a} and {f}, as if region 1 came first. <em>The difference is luck</em>. A gap of five times or more turns up in only {v} of repeats.
say.oneno: In truth there is one timetable. This batch gives {a} and {f}, with region 1 no earlier. Try a few more and the order will flip at random.
:::

With the default 12 brains there is about a {=ch3.first}% chance of seeing the right order, while the exact ages jump about. If there is really only one timetable, luck produces a fivefold gap less than 1% of the time. So in this model the **order**, hearing early and frontal late, deserves more trust than **numbers** such as 3 or 15 months.

Monkeys, interestingly, look different. In 1986 Rakic and colleagues counted visual, touch, movement and frontal areas in rhesus monkeys, and all rose and fell almost together. Huttenlocher himself wrote that humans and rhesus monkeys seem to differ here. Whether the species really differ, or the human samples are too few and the methods too unlike, is still open to argument.

::: diagram dg-myelin keys=dg.myelin
cap: Figure 3. Myelin. When a nerve fibre is wrapped in short lengths of insulation, the signal jumps from one gap to the next. A sketch, not to scale.
aria: Above, a bare thin fibre with closely spaced signal points. Below, a fibre wrapped in four thick sleeves, with the signal jumping from gap to gap
a: Bare fibre
a2: the signal creeps along step by step
b: With myelin
b2: the signal jumps, and travels much faster
:::

The other slow job is wrapping the wires in **myelin**, a fatty insulation that speeds up signals (for how the signal itself arises, see [[action-potential#step0|Action Potentials]]). In 2012 researchers compared the cortex of 33 people and 20 chimpanzees. Chimpanzees were nearly done by sexual maturity; humans went on past adolescence. White matter reaching its fullest at about twenty-eight in the scans is another view of the same slow work.

The order belongs to a set of samples. It doesn't say what a child of any given age “should” be able to do. {.take}

## What is the difference between a critical period and a sensitive period? {#ch4}

::: strings
toc: Critical and sensitive periods
:::

A critical period is like a door that shuts. A sensitive period is like a slope that gets steeper. Few doors are known that really shut tight. {.law}

You can learn to ride a bicycle at six or at forty; at forty you just fall off a few more times. Some things, though, can't be fully made up later. The two cases often get called by one name.

A **critical period** means that a certain experience has to come within a certain time; given later, it does almost nothing. A **sensitive period** means that the experience has an especially large effect during that time, and still works afterwards, only more slowly or with more effort. Many researchers use the two terms interchangeably, so look at which shape an article is describing.

::: diagram dg-windows keys=dg.windows
cap: Figure 4. Three shapes a “window” can have. Height is how much the same experience can do. A sketch, not to scale; which shape an ability has must be checked one ability at a time.
aria: Three lines. The first is high and then drops suddenly to almost zero. The second slopes gently down without reaching zero. The third stays level
cliff: Critical period: a door that shuts
slope: Sensitive period: harder, but not shut
open: Always open: learning new words, say
x: age →
:::

Language isn't one single door. The real loss appears when a child meets **hardly any language at all**. A 2002 study found that deaf people who had had little language early in life struggled to learn a new one later. People who had had a language as babies did about equally well later, whether that first language was signed or spoken and whether or not they could hear. What matters is having **one** full language early. Learning a second is a slope, and where the slope steepens is still argued over: see [[why-learning-a-language-is-hard#ch4|Why Is Learning a Language So Hard?]] and [[how-children-learn-to-talk#ch8|chapter 8 of How Do Children Learn to Talk?]]. For homes with two languages, see [[how-children-learn-to-talk#ch6|chapter 6 of the same essay]].

In 1987 Greenough and colleagues proposed another division, one more useful to parents:

::: diagram dg-expect keys=dg.expect
cap: Figure 5. Two ways of growing through experience. Examples from the abstract of Greenough et al., 1987.
aria: Two cards. The upper one shows experience the brain expects, such as light and pattern, which almost everyone meets. The lower one shows experience that differs between people, such as vocabulary and one's own neighbourhood, which can be learned all through life
e0: Waiting for experience
e1: Extra connections are built in advance
e2: Example: seeing light, dark and edges
e3: Almost any setting supplies it
d0: Changing with experience
d1: New connections grow as you learn
d2: Example: words, the place where you live
d3: Differs from person to person; no set time
:::

The first kind is the fussy one about timing. And what it waits for is thoroughly ordinary: light, patterns, people talking. Reading, arithmetic and the piano belong to the second kind. I found no evidence that any of them has a door that shuts at three. For why reading has to be taught when talking doesn't, see [[how-children-learn-to-read#ch1|chapter 1 of How Do Children Learn to Read?]].

“No door has been shown” isn't the same as “early and late make no difference”. Starting early often means more years of practice. That is the benefit of time, not evidence of a window. {.take}

## What did the one-eye experiments show? {#ch5}

::: strings
toc: The one-eye experiments
:::

The firmest evidence for a critical period comes from one eye of a kitten. A few days of closure can rewrite the brain; once the time has passed, even a year of closure has no effect that can be measured. {.law}

Two shops compete for space on one street. One closes for a few days and the other takes over the shopfronts at once. When the first reopens, the long leases have been signed.

From the 1960s Hubel and Wiesel did this experiment on **kittens**. They stitched one eye shut, opened it some time later and asked which eye the cells of the visual cortex listened to. Their 1970 paper gives the timing: sensitivity appears suddenly near the start of the fourth week, begins to decline between the sixth and eighth weeks, and is gone by about the end of the third month. At its height, three or four days of closure is enough to show. With closure from birth to three months, the share of cells that eye could influence fell from 85% to about 7%. Even with the eye open again for up to five years, the cortex recovered very little, though the animals' behaviour showed some return of sight. In adult cats, more than a year of closure had no detectable effect. These experiments did lasting damage to living animals. They are told here because so much of what is said about critical periods goes back to them.

The key is **competition**. Nothing was wrong with the eye itself; its place in the cortex had been taken by the other. This isn't the same as [[eye-vision#step0|short sight]], where light is focused in the wrong place.

::: lab ch5-model
model.title: Two eyes compete for space
model.how: The kitten's age in weeks runs across, and each row is one cell of the cortex: blue listens to the left eye, gold to the right, dark to both. The red line is when the left eye is covered; violet is the window in which the brain will still change. First drag the week when covering starts, then change when the window closes.
model.limit: Limits: this is a toy built from results in kittens. It isn't a human, and it can't be used to work out anything about a child's eyes. The window's start and end come from the 1970 paper; the speed of change and the largest possible share are my own choices. There are only two rules: the two eyes' shares of a cell always add up to the same total, and nearby cells pull each other along.
ctl.s: Cover the left eye from
ctl.d: For how long
ctl.w: The window closes in
cv.note: Toy model: strengths are invented
cv.aria: At the top, a violet window and a red bar for the covered time. In the middle, a coloured map with weeks across and one row per cell, where large blue areas turn gold while the eye is covered. At the bottom, the left eye's share over time
cv.c: left eye (gets covered)
cv.o: right eye
cv.w: window
cv.x: left eye covered
cv.cells: 64 cells
cv.y: the left eye's share
cv.t: the kitten's age in weeks
read.a: Left eye's share when uncovered
read.f: Left eye's share at week 30
read.l: Right eye's share at week 30
read.c: Same covering, after the window shuts
say.none: With no covering, each eye keeps about half, and the cells sort themselves into <em>stripes of territory</em>.
say.big: After {d} days covered, the left eye's share is down to {a}. Uncovered again, at week 30 it is still <em>{f}</em>. What the right eye gained is exactly what the left eye lost.
say.back: When uncovered, the left eye has only {a}. The window is still open, so it wins some back: <em>{f}</em> by week 30.
say.part: The covering was short, or the window was already narrowing, so the left eye lost only part of its share: <em>{f}</em> at week 30.
say.tiny: By week 30 almost nothing shows ({f}). The covering was too short, or fell mostly outside the window.
say.late: The window had shut by week {e}. Covering for {d} days from week {s} <em>changes nothing</em>. The same experience at another time has a completely different result.
:::

At the default setting, 14 days of covering takes the left eye from about half to {=ch5.a}%. Move the start to week 14 and nothing happens. [[how-the-brain-divides-its-work#ch5|Chapter 5 of How the Brain Divides Its Work]] has an example with territory for the fingers, and also explains why a map that moves need not mean new wiring.

**And people?** Nobody can do this experiment on children. But some babies are born with a cloudy lens, called a congenital cataract, and see no patterns until surgery. They gave researchers a narrow view of the question.

::: diagram dg-cat keys=dg.cat
cap: Figure 6. Two kinds of study, pointing two ways. Top: Birch and Stager in the United States, 1996, 45 children. Bottom: Project Prakash in India, Kalia et al., 2014. I read only the abstracts.
aria: Two cards. The upper one says that with a cataract in one eye, sight at ages five to eight was worse the later surgery came after about six weeks. The lower one says that people who gained sight after eight to seventeen years of blindness still improved at seeing faint contrast
a0: Timing matters a great deal
a1: One-eye cataract: worse after ~6 weeks
a2: 45 children, sight tested at age 5 to 8
a3: the two eyes compete
b0: But not everything has shut
b1: Blind 8 to 17 years, still improved
b2: measured: seeing faint contrast
b3: no link with the age sight began
:::

Both results stand. For sharp sight in one eye, the first weeks matter a lot. For children with cloudy lenses in both eyes, a 2009 study of 37 found no grace period in the first weeks. On the other hand, a woman in India who gained sight only at 12 was tested 20 years later. Her sight was still not sharp, yet she was quite skilled at recognising objects and scenes. There are also losses that show up late: children who couldn't see patterns as babies, and were then treated, showed a shortfall only when they reached the age at which others learn to tell faces apart finely.

So even “vision” has several windows, not one, each opening and closing at its own time. For how a healthy baby's sight sharpens, see [[what-newborns-can-see#ch9|chapter 9 of What Can Newborns See?]]. How cataracts are found and when they are treated is a question for doctors, and this page doesn't answer it.

The one-eye story can be told so clearly because it is simple: two rivals, one territory. It tells us nothing about reading, music or character. {.take}

## Neglect harms the brain, so does more make it better? {#ch6}

::: strings
toc: Lack harms, but does more help?
:::

Severe neglect does lasting harm, and moving into a family helps. It doesn't follow that adding extras to an ordinary home makes a better brain. {.law}

A plant without water dies. That doesn't mean twice the water makes it twice as tall.

In Romania at the end of the 1980s, many children lived in state institutions, where a few caregivers working in shifts looked after a great many children. In 2000 researchers in Bucharest began a randomised trial. They took 136 children aged 6 to 31 months who were living in institutions and divided them by lot: one group went to foster families, the other had care as usual. Whom these children became attached to is told in [[how-attachment-works#ch8|chapter 8 of the attachment essay]]; here I look only at thinking and the brain.

Should a draw decide where a child lives? The researchers wrote a paper on that question. By their account, no foster care was open to abandoned young children in Bucharest at the time, and the study paid to set it up. Children who weren't drawn were already living in institutions, and the study stopped nobody from leaving: by four and a half, 28 of the 68 in that group were still in one. They also set out what was hard to defend. Many experts already believed that families were better than institutions. And when fostering did turn out better, there wasn't the money to offer it to the other group.

At 18, those assigned to foster families still scored 9 points higher on average on an intelligence test. Because the groups were made by lot, those 9 points can be credited to the foster care. But everyone who had ever lived in an institution, taken together, still averaged about 26 points below local people of the same age who never had. The help was real, and a gap remained. But not all of those 26 points can be put down to the institutions. This comparison wasn't made by lot, and the researchers note that children placed in institutions had many other risks as well.

Another study followed Romanian children adopted by British families. Scanned as adults, 67 of them had brains 8.6% smaller on average than those of 21 people adopted within Britain, and the longer the time in the institution, the bigger the difference. Nobody was assigned by lot here. In the same project, difficulties with thinking had eased by adulthood, and those who had spent under six months in an institution were similar to the comparison group in most ways. Among those who had spent longer, difficulties with attention and with relating to other people were still more common in adulthood.

**How much earlier, how much difference?** Who got foster care was decided by lot; **the age** at which they went wasn't, so children placed early and late may have differed in other ways too. At four and a half, researchers saw higher scores in children placed before two. At eight the timing effect was modest; it showed on one subtest, processing speed. At 18, each month earlier went with 0.81 points more on average, right on the edge of the statistical threshold (49 people; age explained 6% of the differences in score).

::: lab ch6-model
model.title: Can 49 people show a gentle slope?
model.how: Each point is an invented person. The dashed blue line is the hidden true slope; the gold line is the estimate drawn from the points. Press “Another group” several times and watch the gold line swing. Then raise the number of people, or set the true slope to zero.
model.limit: Limits: the points are invented to match the published slope, number of people and range of ages. They aren't those children's data; the real ages weren't released, to protect them from being identified. The vertical axis is points above or below the group's own average. This chart can't be used to judge any person.
ctl.b: Hidden slope: points per month later
ctl.n: People
ctl.go: Another group
cv.aria: A scatter chart. Age at placement in months runs across, from 7 to 33, and the difference from the average score runs up. The points are widely scattered; a dashed blue line is the true slope and a gold line with a pale band is the estimate
cv.dot: invented person
cv.fit: fitted line
cv.band: its 95% range
cv.true: hidden slope
cv.x: age at placement, months
cv.y: points from the average
read.l: Slope from this group (95% range)
read.r: Differences explained by age
read.p: Of 600 repeats, a clear fall in
read.w: Earlier by a year scores higher
range: {b} ({a} to {c})
say.unclear: The true slope is {t}. This group gives {b}, with a range that <em>still includes zero</em>. The slope is there, but {n} people can't show it clearly: only {p} of repeats this size do.
say.clear: This group shows a clear fall: {b}. But the points are widely spread, and <em>{r} of the differences have nothing to do with the age of placement</em>. Pick any two people placed a year apart, and the earlier one scores higher {w} of the time.
say.zero: The true slope is zero. This group gives {b}, with a range that includes zero. Even with no slope, <em>the line always tilts a little</em>.
say.fluke: The true slope is zero, yet this group “clearly” shows {b}. <em>That is luck</em>: it happens in about one group in twenty.
say.wrong: The truth is a fall, but this group shows a clear rise: {b}. <em>Luck has reversed the direction</em>, which is rare.
:::

In this model, even if the 0.81-point slope is entirely real, a trial with 49 people has less than an even chance of showing it clearly. That earlier is better agrees in direction with several studies. That “two is a cliff” is more than these IQ scores can carry. The researchers themselves give timing more weight. On one measure of brain waves, those fostered before two couldn't be told apart at 16 from people who had never lived in an institution, and the team argues for moving children out as early as possible. And even if the slope is real, take any two people placed a year apart and the earlier one scores higher only {=ch6.win}% of the time.

**Now back to giving more.**

::: diagram dg-harm keys=dg.harm
cap: Figure 7. The reasoning many people carry in their heads. On the left there are data: extreme neglect harms. The dashed lines on the right are another question: what happens if you add more to an ordinary setting? The studies on the left don't answer it. A sketch, not a measured curve.
aria: A curve rises steeply from extreme neglect at the lower left and flattens in ordinary settings. To the right, where extras are added, it splits into two dashed lines, one rising a little and one falling a little, with a question mark
a: severe lack
b: ordinary home
c: extras on top
q: ? not answered
y: how development goes
:::

Extras are often defended with rats and mice raised in “enriched” cages: more room, more company, toys and running wheels, and a cortex that changes more readily. But they are compared with animals in standard laboratory cages, already far from a rodent's normal life. Bruer says the myth of the first three years was made by stitching together synapse growth, critical periods and these animals. Each piece holds on its own; the conclusion drawn from all three doesn't.

The data in this chapter are about places with no steady caregiver, where a great many children shared a few adults. They say nothing about parents who go out to work, grandparents who mind the children, or one class fewer. {.take}

## Do the effects of early programmes fade? {#ch7}

::: strings
toc: Do early programmes fade?
:::

Many early-education programmes show clear effects at the end and only a small part a year or two later. The main explanation researchers offer is that these children haven't forgotten; the others catch up. {.law}

Suppose Ming can read a hundred words before school starts, and the child at the next desk can't read any. By third grade they read about equally well. Ming hasn't gone backwards.

In 2017 Bailey, Duncan and colleagues brought together 67 early-education programmes. At the end, children were ahead in cognitive scores by 0.23 standard deviations on average (a standard deviation is a unit for how spread out a group is). Within a year that was 0.10, and one to two years later it had halved again. In the famous Perry Preschool programme, the lead in IQ was 0.75 standard deviations at age five and 0.08 at age eight.

::: lab ch7-model
model.title: How does a head start disappear?
model.how: The top chart zooms in on the first three years: the skill of two groups of children, both rising. The bottom chart shows the gap between them; the rings are published numbers. First drag the speed of catching up, then give the first group surroundings that stay a little better.
model.limit: Limits: the model has one rule, that every child moves towards the level their surroundings teach. That level rises by one standard deviation a year, from the paper's figure for kindergarten to first grade; the rest is my own choice. The rings are only as exact as “within a year” and “one to two years later”. Real programmes differ a great deal.
ctl.p: Lead at the start
ctl.g: Speed of moving to the taught level
ctl.q: Better surroundings afterwards, by
p.avg: Average of 67
p.perry: Perry Preschool
cv.aria: Two charts. In the top one two lines rise, apart at first and then together. The bottom one shows the gap shrinking over time, with rings for published numbers
cv.t: took part
cv.u: didn't
cv.g: gap
cv.p: published numbers
cv.y1: skill, first 3 years
cv.y2: gap, standard deviations
cv.x: years after the programme
read.a: Gap after 1 year
read.b: Gap after 3 years
read.c: Time for the gap to halve
read.d: Settles at
never: never halves
say.fade: The lead starts at {s}; after 3 years <em>{a}</em> is left. Look at the top chart: the children who took part <em>never go backwards</em>. The others catch up.
say.keep: The gap doesn't go to zero; it settles near <em>{q}</em>. What holds it there isn't the early push but <em>surroundings that stay better</em>.
say.grow: The later surroundings are worth more than the first lead, so the gap grows instead, towards <em>{q}</em>.
:::

With one speed (0.8 a year), the model leaves {=ch7.a1} after one year and {=ch7.a2} after two, close to the average of the 67 programmes. For Perry it leaves {=ch7.p3} after three years; the paper says 0.08. I chose that speed. It shows that “the others catch up” could explain the numbers, not that it does.

The authors describe three ways an effect could last: teach a skill that will always be needed and wouldn't be picked up anyway; help at a turning point, for example so that a child doesn't have to repeat a year; or keep the surroundings good afterwards.

Two things complicate the picture.

First, the average hides differences. In Perry the lead in IQ had all but gone, yet some benefits appeared again in adulthood. In a far more intensive programme, Abecedarian, which cared for children all day and all year from infancy to five, the lead in IQ lasted well beyond age eight. Of its 111 children, 101 were followed to age 30. Those in the programme had spent more years in education, but no clear difference was found in income or crime.

Second, large programmes don't always help. A trial of the American programme Head Start assigned 4,442 children by lot; there were effects at the end of the year and almost none over the next several years. A randomised trial in Tennessee followed 2,990 children from low-income families, and by sixth grade those who had won a pre-kindergarten place were scoring lower than those who hadn't.

The “Heckman curve”, the idea that the earlier you invest the higher the return, has been tested too. In 2020 Rea and Burton checked it against cost-benefit data from a large set of American programmes. They found no pattern of higher returns at younger ages. Heckman then told the journal's editors that the curve was never meant to show average returns by age. Rea and Burton welcomed that, because many people in policy had been reading it in just that way (I read only the abstracts).

Most of these programmes served poor families and spent public money, and the question was whether to run them. They didn't study whether an ordinary family should sign up for a class. {.take}

## Where do “set by three”, “right-brain training” and the Mozart effect come from? {#ch8}

::: strings
toc: Where the popular claims come from
:::

A popular claim usually has a small true core. Each time it is passed on, it changes who it is about and gets bolder. {.law}

Take Mozart.

::: diagram dg-mozart keys=dg.mozart
cap: Figure 8. How a finding grew. Details of the 1993 study come from Scientific American and later papers; the original is a single page with no abstract, and I couldn't open it.
aria: Four boxes joined downwards. 36 college students did spatial tasks after ten minutes of music; this became Mozart makes people smarter; then Mozart makes babies smarter; then a governor wanted to give newborns recordings
a: 1993: 36 students listen for 10 minutes
a2: then do better at paper folding, briefly
b: “Mozart makes you smarter”
b2: paper folding has become intelligence
c: “Mozart makes babies smarter”
c2: students have become babies
d: 1998: recordings for newborns
d2: proposed by the governor of Georgia, USA
:::

**The Mozart effect.** There were no babies in the first experiment. In 1999 Chabris pooled 16 studies. The abstract of his paper says that any gain is small, comes entirely from one kind of task, and reflects no change in IQ or reasoning in general. He told Scientific American that it was about one and a half IQ points, on the paper-folding task alone. In 2010 a University of Vienna team pooled about 40 studies with over 3,000 people and found no improvement specific to Mozart. (I couldn't open that paper and read the press release; in another paper of 2023 its first author puts the original effect down to studies that were too small and to biased measurement.) Music is worth hearing because it is good to hear.

**“Set by three”.** A Chinese saying goes “at three you can see the adult”, and English has its own versions. The study often called on as proof comes from Dunedin, New Zealand. About a thousand children were sorted at three into types by how they behaved in front of an observer; at 21 and 26 the groups did differ. The 2003 paper calls this the strongest evidence so far that early behaviour can foretell adult personality. But the 1996 paper itself says the effects were “small” and the link was there, “albeit weakly”. Seeing a slight tendency across a group is a long way from “set”.

Another source is the American campaign for early education in the 1990s. Bruer says it picked out very dated neuroscience and stitched it into an appealing story. His bluntest objection is to the idea that children learn best when they have the most synapses, which he says is plainly wrong.

**“We use only 10% of the brain.”** All the evidence points the other way; [[how-the-brain-divides-its-work#ch1|chapter 1 of How the Brain Divides Its Work]] has three independent checks. Where it came from is interesting too. In 1936 the journalist Lowell Thomas wrote a preface to Dale Carnegie's *How to Win Friends and Influence People*, saying that the psychologist William James used to say the average person develops only ten per cent of their **latent mental ability**. According to the British Psychological Society's article, James spoke of untapped potential, never gave an exact figure, and never said how much of the brain is in use.

**“Right-brain training.”** The two halves do divide some work, but there are no “right-brained” children, and so no right brain waiting to be trained: see [[how-the-brain-divides-its-work#ch6|chapter 6 of the same essay]].

**“Brain training.”** You get better at what you practise; little of it carries over to anything else. In 2010, 11,430 people trained online for six weeks. They improved at every task they practised, and no transfer was seen to tasks they hadn't, even very similar ones. In 2016 a long review went through the papers that brain-training companies cite themselves and came to much the same view. For the data on children, see [[can-children-wait#ch8|chapter 8 of Can Children Wait?]].

**“Praise effort, not cleverness”** has travelled the same way. The experiment is real, and the popular version is far bigger than what it found: see [[does-praise-help-children#ch1|chapter 1 of Does Praise Help Children?]].

When you read “scientists have found”, walk figure 8 backwards. Who was tested? For how long? What was measured? {.take}

## Is the teenage brain still changing? {#ch9}

::: strings
toc: The teenage brain
:::

Yes, a great deal. But “the prefrontal cortex isn't finished, so they are impulsive” is too neat. The evidence isn't that tidy. {.law}

A fifteen-year-old can be perfectly cool-headed doing a problem alone, then jump off a flight of steps because three friends are watching. It is the same brain in another setting.

What scans show is clear enough. Grey matter in the cortex declines slowly from about age six. Areas for the senses and movement settle first, and the frontal areas are among the later ones. A 2016 study of 297 people found that between 14 and 24 these late areas thinned and gained myelin faster than the rest. Thinning sounds alarming, but much of it is probably the two jobs from chapters 2 and 3: removing connections and wrapping wires. A scan can't tell how much is which.

From this came a popular explanation, the **dual systems model**: a system that seeks excitement heats up first, while the frontal system that acts as the brake hasn't caught up. In 2018 a study of over 5,000 people in 11 countries supported its broad outline:

::: diagram dg-teen keys=dg.teen
cap: Figure 9. Average trends for over 5,000 people in 11 countries. The abstract gives the peak at 19 and says self-control levels off between 23 and 26 (pale blue); the rest of each curve's shape is a sketch. Data: Steinberg et al., 2018.
aria: An axis from ten to thirty years. A gold line rises and falls with its peak at nineteen; a dashed blue line keeps rising and levels off between twenty-three and twenty-six
s: seeking excitement: highest at 19
r: self-control: levels off at 23 to 26
x: age (years)
:::

The criticism has weight as well. There are at least three points.

- **Behaviour isn't that tidy.** A 2015 review pooled risk-taking tasks from the laboratory. Teenagers took more risks than adults, also in tasks where wins and losses show at once, as the dual systems model expects. But they took only about as many as **children**, and fewer than children when a safe choice was on offer. If the accelerator heats up before the brake is ready, teenagers ought to have passed the children. The authors suggest that outside the laboratory the difference may lie in opportunity: teenagers meet more chances to take risks than children do. {#t1}
- **Nor is the brain.** A 2012 review listed conflicting results: some frontal activity rises with age and some falls, and in one study the teenagers with more mature white matter took more risks, not fewer. {#t2}
- **Risk isn't only a fault.** In 2017 Romer and colleagues argued that exploring in these years is how people gain experience, and that real trouble from poor self-control is limited to a minority. Most teenagers come through safely. {#t3}

**“The brain isn't mature until 25”** comes from the same place. It turns “some measures are still changing in the twenties” into a birthday with a round number. Look back at figure 1: white matter peaks at 28.7, another large study in 2026 puts it at 34, and the thickness of the cortex peaks before two. In 2016 Leah Somerville wrote a whole article asking what it even means to call a brain “mature”. There is no agreed answer yet.

These are averages over groups. They aren't a label for any one teenager, and on their own they don't explain why a door was slammed last night. {.take}

## What is still unknown as of December 2026? {#ch10}

::: strings
toc: What is still unknown
:::

How the brain grows has been drawn in fine detail. How experience keeps one connection and not another is still almost invisible in living people. {.law}

### New results {#h.new .sub3}

- **Charts for white matter.** In 2026 a study in *Nature* used 35,120 scans to chart white matter from birth to a hundred. Total volume is largest at about 34; another measure, of how well ordered the fibres are, peaks at about 24. The authors compare it to a growth chart. It is a reference for research, not a mark for a child. {#n1}
- **Turning points in the wiring.** In 2025 a team analysed scans of 4,216 people and reported that the way brain connections are organised changes direction at about 9, 32, 66 and 83. An earlier preprint of the same work had 8, 32, 62 and 85, so the numbers shift with the analysis. {#n2}
- **Does money change the brain?** The American trial Baby's First Years gave low-income new mothers either $333 or $20 a month, by lot. At age one there seemed to be a difference in brain waves, though it weakened under other ways of analysing it. In the age-four results published in 2026, the outcomes chosen in advance showed no difference; one exploratory analysis did. This doesn't mean money is useless, only that this effect wasn't found. {#n3}
- **Can a window be reopened?** In kittens whose sight in one eye had been damaged by covering it, ten days in total darkness brought that sight back quickly. It worked less and less well after about six months of age, and not at all in cats of about a year. This is an animal experiment. {#n4}

### No answer yet {#h.open .sub3}

- Why is one synapse kept and another removed? Some of it can be watched in animals; there is still no way to follow single synapses in a living child. {#o1}
- Do the regions of the human brain really build synapses on different timetables? Very few children's brains have ever been counted, and monkeys gave another answer. {#o2}
- When a cortex looks thinner in a scan, how much of that is pruning and how much is myelin? {#o3}
- Apart from vision and a first language, which human abilities are this fussy about timing? Not having found one isn't the same as having shown there is none. {#o4}

Claims that the evidence so far doesn't support: that three is one door for every ability; that the brain is “finished” at 25; that every synapse that goes was a chance missed. {.take}

## What does this mean at home? {#ch11}

::: strings
toc: What this means at home
:::

The doors known to shut mostly wait for very ordinary things. When an advertisement tells you to hurry, you can ask it five questions first. {.law}

There are no exercises here and no checklist, and this page recommends no course, toy or food. What it can offer is a way of reading headlines. The next time you see “golden window” or “miss it and it's gone”, ask:

1. **Who was tested?** Kittens, rats, children in institutions, college students, or children living much like yours? Chapter 5 and figure 8 are two examples. {#q1}
2. **Does it say “too little harms” or “more helps”?** There is plenty of evidence for the first. The second needs its own proof. Look back at figure 7. {#q2}
3. **Is it a door or a slope?** If it is a slope, how much does being later cost? Is there a number? {#q3}
4. **Is it still there three years on?** On average, effects are largest right at the end and shrink later, with exceptions. The model in chapter 7 draws what comes after. {#q4}
5. **Has “the brain changed” been passed off as “the child is better off”?** Learning anything changes the brain. The question is whether the ability changed. {#q5}
{.qs}

In its first years a child's brain is like a town growing at great speed: too many roads get built, and then they are thinned out one by one. The thinning takes about twenty years, and the work never quite stops. Three is a day somewhere along the way, not the last one. {#sum .sum}

To read on: for why nothing before three comes back to mind later, see [[why-we-cannot-remember-being-babies#ch5|Why Can't We Remember Being Babies?]]. For how a computer's “neural network” differs from a real brain, see [[what-a-neural-network-is#ch8|chapter 8 of What Is a Neural Network?]]. For why a trial by lot is more reliable than watching from the side, see [[how-to-read-a-medical-study|How to Read a Medical Study]].

If you are worried about one particular child's development, this page can't help, and it shouldn't be what answers you. It describes averages over many people and a few mechanisms worked out in animals. {.take}

::: footer
**Main sources.** Read in full or in the relevant passages: Bethlehem et al. 2022, *Nature* (PMC9021021); Kim et al. 2026, *Nature* (PMC13391363); Humphreys et al. 2022, *PNAS* (PMC9499516); Nelson, Fox & Zeanah 2023 (PMC10977996); Mackes et al. 2020, *PNAS* (PMC6955353); Bailey, Duncan, Odgers & Yu 2017 (PMC5779101); Pfeifer & Allen 2012 (PMC3711850); Romer et al. 2017 (PMC5626621); Mayberry & Kluender 2018 (PMC6329394); Petanjek et al. 2011, *PNAS* (PMC3156171); Zeanah, Fox & Nelson 2012, on the ethics of the Bucharest trial (PMC4158102); Fox et al. 2011 (PMC4088941); Birch et al. 2009 (PMC3310432); Oberleiter & Pietschnig 2023 (PMC9988829, introduction only).

Read only as abstracts: Chabris 1999; Campbell et al. 2012; Hubel & Wiesel 1970; Huttenlocher 1979; Huttenlocher & de Courten 1987; Huttenlocher & Dabholkar 1997; Rakic et al. 1986; Greenough et al. 1987; Miller, Keller & Stryker 1989; Birch & Stager 1996; Caspi et al. 1996, 2003; Mayberry et al. 2002; Bhardwaj et al. 2006; Ostrovsky et al. 2006; Maurer et al. 2007; Lewis & Maurer 2005; Nelson et al. 2007; Knickmeyer et al. 2008; Azevedo et al. 2009; Owen et al. 2010; Miller et al. 2012; Kalia et al. 2014; Kuzawa et al. 2014; Gogtay et al. 2004; Defoe et al. 2015; Paredes et al. 2016; Simons et al. 2016; Somerville 2016; Whitaker et al. 2016; Sonuga-Barke et al. 2017; Steinberg et al. 2018; Mitchell et al. 2019; Rea & Burton 2020; Durkin et al. 2022; Kalogeraki et al. 2017; Troller-Renfree et al. 2022, 2026; Mousley et al. 2025.

Web pages and second-hand accounts: <a href="https://developingchild.harvard.edu/key-concept/brain-architecture/">Harvard Center on the Developing Child</a> (a million a second); <a href="https://www.pbs.org/wgbh/pages/frontline/shows/teenbrain/interviews/bruer.html">an interview with John Bruer</a> (PBS; I haven't read his book); <a href="https://www.bps.org.uk/great-myths-brain-we-only-use-10-cent">British Psychological Society</a> (where the 10% came from); <a href="https://www.scientificamerican.com/article/fact-or-fiction-babies-ex/">Scientific American</a> (the 1993 experiment, Chabris's one and a half points and Georgia); <a href="https://sciencedaily.com/releases/2010/05/100510075415.htm">the University of Vienna's 2010 press release</a>.

**Models.** All five are toys I wrote; the note under each says which settings come from papers and which are my own. Random numbers use a fixed seed, so the same settings give the same result. Every picture is drawn by code and shows no real person.

This essay was written by an AI (Claude). No doctor or neuroscientist has reviewed it.
:::

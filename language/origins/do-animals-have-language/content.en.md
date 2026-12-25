---
lang: en
title: Do Animals Have Language? What Bees, Birds and Whales Can Say · A Hands-on Essay
desc: Do animals have language? They communicate, and some calls carry news about the world. Whether that is language depends on the definition. Six models to try.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.deg: {v}°
u.s: {v} s
u.km: {v} km
u.m: {v} m
u.bits: {v} bits
u.pct: {v}%
u.of: {a} / {b}
u.yes: right
u.no: wrong
ui.new: Try different luck
:::

# Do Animals Have Language? What Bees, Birds and Whales Can Say {#hero}

::: strings
kicker: Language · Nature and origins of language · A hands-on essay
:::

A bee can tell its nestmates where the flowers are.<br>Does that count as talking? {.sub}

**Animals communicate; nobody disputes that. Some of their signals also carry news about the world.** A honeybee's dance contains a direction and a distance. Several kinds of monkey call differently for different predators, and those who hear the call respond in a fitting way. **Whether that is "language" depends on which abilities you write into the definition.** If language means passing on news about the world by signals, quite a few animals have it. If it must also build endless new meanings from a limited stock of words, by rule, then as of December 2026 no animal but us has given evidence that is generally accepted. {.lead}

An AI wrote this essay; the sources are at the end. Where I read only an abstract, or took something from a news report, the text says so. For each study I try to give the number of animals and who disagrees. The sounds on this page are synthetic and play only when you press a button. No animal recordings are used. {.note}

## Do animals have language? It depends what you mean {#ch1}

::: strings
toc: It depends what you mean
:::

Split "having language" into separate abilities, check them one at a time, and most of the argument goes away. {.law}

Your dog brings the lead and drops it at your feet. You understand, and the dog gets its walk. That is communication. But the dog has no way to tell you what colour the cat was that it met in the park yesterday.

In 1960 the linguist Charles Hockett drew up a list that split human language into 13 features, and held other animals up against it. Here are a few of them in everyday words:

- **It refers**: a signal is tied to a particular thing in the world. {#f1}
- **It can be about what isn't here**: yesterday, or beyond the hill. {#f2}
- **It can say new things**: something nobody has said before, and be understood. {#f3}
- **It is learned**: you speak the way people speak where you grew up. {#f4}
- **It has two layers**: meaningless sounds make up words, and words make up sentences. {#f5}

::: diagram dg-features keys=dg.features
cap: Figure 1. Five abilities, three animals, ourselves included. The table is my own summary, not the finding of any one paper. The bee column rests on Chapters 2 and 3: a bee can report any new place, but only ever a place, so "says new things" counts as partly. The monkey column rests on Chapter 4: the calls hardly change, but what a sound means has to be learned, so "is learned" counts as partly. "Not seen" in the second and last rows follows Hockett's judgement of 1960; his examples were gibbons and other close relatives of ours. It is not proof of absence.
aria: A table. Refers: bee, monkey and human all yes. About what isn't here: bee and human yes, monkey not seen. Says new things: human yes, bee partly, monkey not seen. Learned: human yes, bee and monkey partly. Two layers: human only.
bee: bee
mon: monkey
man: human
about: refers to something
away: what isn't here
new: says new things
learn: is learned
dual: has two layers
k2: yes
k1: partly
k0: not seen
:::

The table is no ladder from low to high. A bee can report on something kilometres away, while a monkey's calls are mostly about what is in front of it, and the monkey is much the closer relative of ours.

The list is one view, not a verdict. Hockett said himself that he listed only the features that matter for language. With human language as the ruler, we are favoured from the start. If an animal has an ability we haven't thought of, there is no row for it. For how many human languages there are, see [[how-many-languages-are-there#ch1|How Many Languages Are There?, chapter 1]]. For judging machines by whether they talk like people, see [[what-the-turing-test-shows#ch1|Has Any AI Passed the Turing Test?, chapter 1]]. {.take}

## How do bees communicate the location of food? {#ch2}

::: strings
toc: The bees' dance
:::

The angle of the dance gives the direction, and the length of the waggle gives the distance. {.law}

A bee that has found good flowers returns to the dark hive and dances on the upright comb. She walks forward shaking her abdomen, circles back, walks the same stretch again and circles back the other way, tracing a figure of eight. The straight part in the middle is the **waggle run**.

The Austrian scientist Karl von Frisch, with many colleagues, spent decades learning to read it, and shared a Nobel Prize with two others in 1973. The rule goes like this. Straight up stands for the direction of the Sun. If the waggle run points 40° to the left of straight up, the flowers are 40° to the left of the Sun. By his figures a waggle run lasts about half a second for flowers 200 metres away, and about 4 seconds for 4,500 metres.

::: diagram dg-dance keys=dg.dance
cap: Figure 2. One angle, measured from "up" in the hive and from the Sun outdoors.
aria: Left, the comb: a dashed line points straight up, the waggle run leans 40 degrees to its left, with a returning loop on each side. Right, outdoors: a dashed line runs from the hive toward the Sun, and the flowers lie 40 degrees to the left of the Sun.
comb: on the comb
field: outdoors
up: straight up
sun: the Sun
hive: hive
food: flowers
:::

Now be a nestmate, and read a dance yourself.

::: lab ch2-model
model.title: Read a dance and find the flowers
model.how: The first picture is the comb. The second is a map seen from above, with the hive at the centre and a ring for every kilometre. Change the angle of the dance and the length of the waggle, then move the Sun and switch the conversion to distance. The pale gold wedge shows the usual error in a dance's direction, about 12° either way.
ctl.a: Angle of the waggle run
ctl.t: Length of one waggle
ctl.s: The Sun is in the
ctl.k: Conversion used
opt.vf: data of 1957
opt.sch: 2019 line
opt.new: 2021 experiment
cv1.aria: A dance on the comb: a dashed vertical line marks straight up, a gold line is the waggle run, with a returning loop on each side and a dot moving along them
cv2.aria: A map with the hive at the centre. An orange dot on the rim shows the direction of the Sun, a gold dot the flowers by the chosen conversion, and small blue dots the result of each of the three conversions
cv.up: up
cv.n: N
lg.sun: direction of the Sun
lg.pick: chosen conversion
lg.other: each of the three conversions
up: straight up
down: straight down
left: {a}° left
right: {a}° right
dir.0: north
dir.1: north-east
dir.2: east
dir.3: south-east
dir.4: south
dir.5: south-west
dir.6: west
dir.7: north-west
read.d: Direction of the flowers
read.k: Distance to the flowers
read.r: Range of the three conversions
say.sun: The dance points straight up: <em>fly toward the Sun</em>, which here is {d}, for about {k} km.
say.away: The dance points straight down: <em>fly away from the Sun</em>, which here is {d}, for about {k} km.
say.left: {a}° left of straight up: fly <em>{a}° to the left of the Sun</em>, which here is {d}, for about {k} km.
say.right: {a}° right of straight up: fly <em>{a}° to the right of the Sun</em>, which here is {d}, for about {k} km.
:::

Try moving only the Sun. The dance stays exactly the same, yet the flowers swing round. So a few hours later, for the same patch of flowers, the angle of the dance has to be different.

Now the distance. The three conversions have different histories. In 1957 von Frisch and a colleague lured bees as far as 4,500 metres and timed their waggles. In 2019 one group pooled several experiments into a single straight line, with data out to about 1.3 km. In 2021 another group timed 56 bees out to 1.7 km, and extended the line beyond that by calculation.

For a waggle of 1.5 seconds the three give {=d.vf}, {=d.sch} and {=d.new} km, which is fairly close. Stretch it to 4 seconds and they give {=e.vf}, {=e.sch} and {=e.new} km. The data of 1957 and of 2021 both show that beyond a kilometre or so, each extra stretch of flight adds less to the waggle. A straight line measured close to the hive puts distant flowers too near. (I couldn't read the 2019 paper; its formula is quoted from a preprint of 2024. The curve for 1957 is the one fitted again in the 2021 paper.)

**How do bees measure the distance they fly?** An influential answer is that they go by how much scenery has streamed past their eyes. Some of the papers behind it are now in a dispute that isn't settled. In 2024 two researchers, in a preprint that has not been peer reviewed, raised questions about the data in ten papers from 1996 to 2010. Two of the original authors and a colleague replied point by point in a preprint of their own and reject the charges. In 2025 that colleague published a comment arguing that the critics' simulations were seriously flawed (I read the abstract). A journal attached expressions of concern to two of the papers, from 1996 and 1997. That is a notice to readers, not a finding of error.

The argument is about the data in those papers. That the dance shows direction and distance rests on other evidence: von Frisch's experiments, the measurements of 2021, and the radar tracking in the next chapter. Those who raised the questions also say they do not challenge von Frisch's discovery.

**What is the difference between the round dance and the waggle dance?** When flowers are very near, bees dance in circles with no clear straight run. Farther out, the circles give way to the figure of eight. Von Frisch reported that the distance of the change depends on the race of bee, from 7 metres to about 50. Nor are the two dances sharply separate. As the distance grows, the round dance passes through in-between forms into the figure of eight, more like two ends of one scale. (This last point is second-hand, from an encyclopedia.) {.take}

## Do other bees understand the waggle dance? {#ch3}

::: strings
toc: Do the others understand?
:::

That a signal contains news is one claim; that the listener uses it is another, and it needs its own proof. {.law}

In the 1960s a group led by Adrian Wenner made a fair point: people can read a direction out of the dance, but that doesn't show that bees can. Perhaps the newcomers simply follow the scent of the flowers. It was a good question, and it led to better experiments.

In 2005 researchers from Britain and Germany fixed tiny transponders to bees that had followed a dance, and tracked them by radar. Most flew straight to the neighbourhood of the food and then spent a long time searching there. The crucial step was that some bees, as they left the hive, were carried up to 250 metres away before being released.

::: diagram dg-radar keys=dg.radar
cap: Figure 3. Bees moved to another spot flew the direction and distance given by the dance, arrived where there was nothing, and began to search. A sketch, not to scale.
aria: Left, the hive with food straight above it, joined by an arrow. Right, a bee released to one side flies the same stretch upward, reaches a place without food, and circles in search.
hive: hive
food: food
moved: moved up to 250 m
rel: released here
none: nothing here
:::

They made for the place where the dance would put the food, counted from where they were let go. There were no flowers there and no scent, so smell alone can't explain it. Smell and sight probably still matter for the last stretch. (I read the abstract and the press release, and neither says how many bees were tracked.)

Understanding is not the same as obeying. In 2008 a study in Argentina and Switzerland filmed 106 bees following dances, bees that already had a feeding place of their own. In 93% of cases they watched the dance and then flew back to the place they already knew. For them the dance was more like a dinner bell.

So how much news does one dance hold? [[entropy#step2|Entropy]] can measure it: how uncertain you were before, minus how uncertain you still are after, in bits. One bit cuts the possibilities in half.

::: lab ch3-model
model.title: How many bits is a dance worth?
model.how: The disc is everywhere the flowers might be, with the hive at the centre. The more precise the dance, the smaller the gold patch that is left. Change the errors and the range.
ctl.a: Error in direction
ctl.d: Error in distance
ctl.r: How far bees fly
btn.paper: Figures from the 2015 paper, rounded
cv.aria: A large disc for every place the flowers might be. A blue wedge is what remains once the direction is known, and a gold patch inside it is what remains once the distance is known too
read.x: From the direction
read.y: From the distance
read.z: Together
read.n: Worth picking
one: 1 out of {n}
say: This dance gives <em>{b} bits</em>, like picking one place out of about {n} equally likely ones. It is as if the direction were narrowed to a wedge {a}° wide, and the distance to a stretch of {m} metres.
:::

J. B. S. Haldane and Helen Spurway did this sum as early as 1954. They got about 2 bits for the direction and left out the distance (quoted from the next paper). In 2015 two researchers did it again with new data and got about {=b.dir} bits for the direction and about {=b.dist} for the distance, a little over 7 in all. That the distance gives more may come as a surprise. Bees can fly a very long way, and the error in distance was only a hundred and some metres.

The model assumes that every distance is equally likely. Real flowers are mostly near, so there is less uncertainty to begin with and the dance saves fewer bits. And this measures what the dance **holds**. How much of it the followers use is another matter.

Nor is the dance entirely inborn. In a study of 2023 (I read the abstract), young bees that grew up in colonies without experienced dancers to follow made larger errors in their first dances. The errors in direction shrank with practice. The errors in distance stayed for life. {.take}

## Are monkey alarm calls words? {#ch4}

::: strings
toc: Monkeys' alarm calls
:::

A call can point accurately to one kind of predator and still not be used the way a word is. {.law}

The vervet monkeys of Africa call differently for leopards, eagles and snakes. In 1980 Robert Seyfarth, Dorothy Cheney and Peter Marler played recordings to wild groups when no predator was near. At the leopard call the monkeys ran into the trees, at the eagle call they looked up, and at the snake call they looked down at the ground. Infants call too, but sort things only roughly; they become more exact as they grow. (I read the abstract, which doesn't give the number of monkeys.)

This became the best-known case of "animals with words". Later researchers looked harder at the calls themselves.

::: diagram dg-vervet keys=dg.vervet
cap: Figure 4. In a study of 2015, a computer sorted the calls of female vervets by sound. Above, only the 235 alarm calls of 24 females, in three classes. Below, with calls from fights added: 504 calls in five classes, which is also a harder task.
aria: Two bars. Alarm calls for three predators only: 98.7% sorted correctly. With calls given in aggression added: 71.4%.
a: Alarm calls for three predators
b: With calls from fights added
:::

The three alarms are clearly distinct from one another, but some calls given in quarrels get sorted in with the alarms, most often with the one for eagles. In the authors' view, vervet calls have little resemblance to human words, yet listeners can get very useful information from them by taking the situation into account.

A neat experiment followed in 2019. Researchers flew a drone over green monkeys in West Africa. The monkeys had never seen such a thing, but at once gave an alarm call very like the one their East African relatives give for eagles. That call seems to be inborn. Yet after hearing the drone only one to three times, they had learned to be on guard at its sound. **What they can call changes little; what to do about a sound, they learn fast.**

That leaves the listener with a problem of its own: whom to believe? Fleeing for nothing costs a few mouthfuls, and ignoring a real alarm may cost a life. [[signal-detection#step5|How sure you should be before acting is worked out in another essay]]. Here is the other half: where the sureness comes from. (The sum that is corrected after every call is the one for [[bayes-updating#step4|the coin in the essay on Bayes]].)

::: lab ch4-model
model.title: Two lookouts, one of them jumpy
model.how: A and B give 60 alarms between them. After each one the listener finds out whether there really was a predator, and gradually learns whom to trust. Compare a listener who can tell the two apart with one who can't. All the numbers are invented.
ctl.k: The listener
ctl.a: How often A is right
ctl.b: How often B is right
ctl.c: How sure before running
opt.who: knows who is calling
opt.pool: can't tell them apart
cv.aria: A line chart. Across, the number of calls heard; up, how likely the listener thinks a call is to be true. A dashed red line marks the point where it runs
cv.x: calls heard
lg.a: trust in A
lg.b: trust in B
lg.p: trust in any call
lg.cut: runs above this
read.n: Ran for nothing
read.i: Should have run
read.o: The other listener
other: {n} for nothing, {i} missed
say.both: After 60 calls, trust in A is {a}% and in B {b}%, both at or above the {c}% line. <em>By now it runs whoever calls.</em>
say.one: After 60 calls, trust in A is {a}% and in B {b}%; the line is at {c}%. <em>By now it runs for A and stays put for B.</em>
say.two: After 60 calls, trust in A is {a}% and in B {b}%; the line is at {c}%. <em>By now it runs for B and stays put for A.</em>
say.none: After 60 calls, trust in A is {a}% and in B {b}%, both below the {c}% line. <em>By now it runs for neither.</em>
say.poolrun: It can't tell who is calling, so it has a single level of trust: {a}%, at or above the {c}% line. <em>By now it runs at every call.</em>
say.poolstay: It can't tell who is calling, so it has a single level of trust: {a}%, below the {c}% line. <em>By now it ignores every call.</em>
:::

Real animals are subtler than the model. In 2004 researchers used playbacks to create "reliable" and "unreliable" callers among yellow-bellied marmots. The marmots didn't simply ignore the unreliable ones. They spent more time looking round for themselves: when you can't trust the news, you check. (I read the abstract.) Also, the listener in the model always learns the truth afterwards, and in the wild that isn't so.

Why take risks to warn others at all? That is a question for [[natural-selection#step2|natural selection]]; relatives and long-term neighbours may be part of the answer. {.take}

## Can birds make sentences? {#ch5}

::: strings
toc: Can birds make sentences?
:::

Some birds join two calls in a fixed order, and the birds that hear them care about the order. How far that is from a sentence is still argued over. {.law}

The Japanese tit has two common calls. One is made of three notes, A, B and C, and means something like "watch out": birds that hear it look around. The other is a string of D notes and means something like "come here". On finding a perched predator, tits give ABC–D in one go and gather a crowd to harass it.

In 2016 Toshitaka Suzuki and colleagues ran two playback experiments. In the first, with 21 birds, ABC–D made them both look around and come closer. In the second, with 34 birds, 17 for each order, they played the reverse, D–ABC, and the birds rarely scanned and rarely approached. A follow-up in 2017 (I read the abstract) went further. The tits' own ABC was joined to the "come here" call of another species, a mixture they would not normally hear. It worked, and in reverse it didn't.

Below are three imaginary listeners. Which of them behaves like the tits?

::: lab ch5-model
model.title: Learned by heart, or by rule?
model.how: Choose a listener and see whether it reacts to six playbacks as the real birds did. Then move the slider to see how much each would have to learn if there were more kinds of call.
ctl.k: Listener
ctl.n: Suppose there are
opt.list: a list: knows only what it has heard
opt.any: adds up what it hears, in any order
opt.rule: a rule: first "watch out", then "come here"
call.X: watch out
call.D: come here
call.XD: watch out + come here
call.DX: come here + watch out
call.XF: watch out + another species' come here
call.FX: another species' come here + watch out
pred: It would
seen: Real birds
does.00: hardly react
does.10: look around
does.01: come closer
does.11: look and come closer
kinds: {k} of each call
read.a: Same as the real birds
read.b: Things to learn
read.c: Messages understood
say.list: The listener with a list has never heard the mixture with another species' call, so it <em>doesn't react</em>. Real birds do. To understand {m} messages it must learn {l} entries.
say.any: The listener that ignores order <em>looks round and comes closer</em> even when the calls are reversed. Real birds don't. It has only {l} things to learn, but it gets them wrong.
say.rule: All six match. With {l} calls learned and one rule of order, it understands <em>{m} messages</em>.
:::

A rule only pays once there are many words. With ten kinds of each call, the list needs {=l.list} entries and the rule only {=l.rule} calls. Tits, as far as is known, have a handful, so a rule doesn't save them much.

In 2018 Johan Bolhuis and several others rejected the claim that birds have syntax. Two calls in a row, they argued, are not the layered structure of a human sentence. The reversed calls were put together by the experimenters, and nothing suggests that wild tits change the order to say something else. Suzuki and colleagues replied that this asks for more than the usual definition of compositional meaning, and they maintain that theirs is the first firm evidence of compositional syntax in an animal. The two sides differ little over the results. They differ over how much the word "syntax" should cover.

Monkeys offer something like a word ending. A study of 2009 followed the adult males in six groups of Campbell's monkeys in West Africa. For a leopard they call "krak". With an "oo" added, "krak-oo" becomes a general alert. In 2015 researchers cut the "oo" out of recordings, or spliced it on, and played them to 42 groups of Diana monkeys. How the listeners reacted depended mainly on whether the "oo" was there. (I read the abstract of this one.) The listeners were another species, though, and a single ending is a long way from the human habit of making new words without end.

In 2025 it was the bonobos' turn. A study of about 700 recordings from the wild found that all seven common call types take part in combinations. Four combinations counted as compositional, and three of those meant something other than the plain sum of their parts. Two scholars who took no part admired the amount of data, and both had reservations. One called the method a little too new to endorse fully. The other doubted that it measures combination at all, and suspected that even the chemical signals of bacteria might pass. (I read the abstract and the report in *Scientific American*.)

One caution. With ten of each, "watch out + come here" gives 100 combinations. That shows what a rule can hold, not that any bird uses that many. {.take}

## How do whales communicate over long distances? {#ch6}

::: strings
toc: How whales communicate
:::

Sound travels far in water, and low sound farthest. The clicks of sperm whales have intricate patterns, and nobody knows what they mean. {.law}

You can't see far in the sea; everything blurs within tens of metres. [[sound-waves#step1|Sound]], though, travels fast and far. In a study published in 2007, listening devices on the sea floor off the Antarctic Peninsula located blue whales up to 200 kilometres away. Their calls are very loud, and at 25 to 29 hertz they lie near the lower limit of human hearing.

Some sounds even get a line of their own. Deep in the ocean there is a layer in which sound travels most slowly. Sound that strays upward or downward is bent back into it, stays trapped, and fades more slowly. According to the US National Oceanic and Atmospheric Administration, it can travel hundreds or even thousands of miles that way.

::: diagram dg-sea keys=dg.sea
cap: Figure 5. Sound that spreads in every direction soon grows weak. Trapped in a layer of water, it fades more slowly. A sketch, not to scale.
aria: Above, a source under the surface with circles spreading outward. Below, a layer between two dashed lines, with sound paths curving up and down inside it as they travel away.
a: Spreading in every direction
b: Trapped in a deep layer
:::

That a sound arrives doesn't mean that anyone answers from there. An instrument can pick up a call at 200 kilometres. Whether whales hold a "conversation" at that range, I found no direct evidence.

**Sperm whales** have a different system: a few clicks in a short rhythm, called a coda. A study of 2022 went through 23,429 of them from 23 places in the Pacific and found that the whales fall into seven "clans", each with codas that mark it out, a little like accents.

In 2024 another group went back over 8,719 codas from at least 60 whales in the eastern Caribbean. Until then these had been sorted into 21 types. The group said that each coda can be split into four parts: its rhythm, its tempo, how its length drifts from one coda to the next, and whether there is an extra click at the end.

::: lab ch6-model
model.title: Build a coda, count the boxes
model.how: Choose a rhythm and a length. "Listen" plays quiet synthetic clicks, bursts of noise made by the computer, not a recording of a whale. Below, choose how many parts to count and see how many boxes there are.
ctl.r: Rhythm
ctl.t: Length of the coda
ctl.o: Extra click at the end
ctl.f: Parts counted
opt.r113: 1+1+3
opt.r5: five, evenly spaced
opt.r4: four, evenly spaced
opt.r31: 3+1
opt.f1: rhythm only
opt.f2: plus tempo
opt.f3: plus drift
opt.f4: plus extra click
btn.play: Listen (synthetic)
cv.aria: A time line from 0 to 2 seconds with a vertical bar for every click; a line sweeps across while the sound plays
read.a: Boxes in all
read.b: Most one coda can hold
say.part: With only these parts there are <em>{n} boxes</em>. One coda can hold at most {b} bits.
say.all: With all four parts there are <em>{n} boxes</em>, at most {b} bits per coda. The researchers say that at least 143 of them turn up often in the recordings.
:::

There are {=c.box} boxes instead of 21 types, and the most a coda could hold rises from {=c.old} bits to {=c.bits}. Mind the words "the most". This is the size of the envelope. Whether there is a letter in it, and what it says, must be found out in some other way.

The paper's title doesn't claim to have decoded anything. In the text the set of parts is called a "sperm whale phonetic alphabet", a comparison that one writer on the linguistics blog Language Log found hard to accept. The authors themselves are clear that they don't know what the codas mean. {.take}

## Do dolphins and elephants call each other by name? {#ch7}

::: strings
toc: Names in dolphins and elephants
:::

Dolphins answer to their own signature whistle. Elephant calls may contain a "name" for the one addressed, on evidence that is newer and weaker. {.law}

Early in life every bottlenose dolphin develops a whistle of its own, its **signature whistle**, and keeps it more or less for life. In an experiment of 2006, synthetic whistles stripped of all features of the voice and keeping only the rise and fall still told dolphins who was meant.

In 2013 two researchers played synthetic whistles to wild dolphins off Scotland. When a dolphin heard a copy of its own, it called back in 8 of 12 trials. For the whistle of a familiar companion it was 2 of 12, and for a stranger's, none of 10. That is only 34 playbacks in all, and in whether the dolphins swam closer there was no reliable difference between the three kinds.

The elephant study of 2024 went another way. People can't hear any names in the low rumbles of elephants, so the researchers let a computer learn. Their material was 469 calls recorded in Kenya between 1986 and 2022, and for each one they knew which elephant it was meant for.

::: diagram dg-names keys=dg.names
cap: Figure 6. Above: how often dolphins called back to three kinds of whistle, one circle per playback. Below: how often a computer guessed from an elephant's call whom it was addressing, compared with its score on scrambled data.
aria: Top: own whistle, 8 answers in 12; a familiar dolphin's, 2 in 12; a stranger's, 0 in 10. Bottom: 27.5% correct on the real data, about 8% on scrambled data.
h1: Dolphins calling back
own: their own whistle
fam: a companion's
str: a stranger's
h2: Guessing whom an elephant is calling
real: real data
fake: scrambled data
:::

At 27.5% the computer does far better than guessing, and it is still a long way from "hearing the name". The researchers then played recordings to 17 elephants. They came sooner and answered more when the call had originally been meant for them than when it had been meant for another. (I read only the abstract of the paper; these details come from an article by the author and from news reports. In 2025 the authors corrected some of the data and said the conclusions stand.)

Two things remain undone. Nobody can point to the part of the call that holds the name. And whether different elephants use the same "name" for the same elephant is unclear; the authors call the evidence mixed. With dolphins the mechanism is known: they **copy the other's own sound**. A human name needn't sound like its owner. If elephants really manage without copying, that would be closer to what we do.

And names are only a small piece of language. From calling someone by name it is a long way to saying "so-and-so didn't come yesterday". {.take}

## What did teaching sign language to apes show? {#ch8}

::: strings
toc: Teaching apes to sign
:::

They learned many signs and used them to ask for things. The evidence for sentences has always been weak, and it was mostly the animals who paid. {.law}

An ape's throat can't produce the sounds of speech. So from the 1960s on, people taught apes sign language, or to press keys with symbols.

**Washoe**, a chimpanzee, was caught in the wild in West Africa and came into the hands of the US Air Force. Then Allen and Beatrix Gardner in Nevada raised her much like a child and taught her American Sign Language. They reported their results in *Science* in 1969. (I haven't been able to read that paper.) She later moved twice with two other people who looked after her, and died in 2007 at a university's chimpanzee centre in Washington State.

**Nim** was meant to settle the matter. The psychologist Herbert Terrace wanted to show that a chimpanzee can make sentences. His group collected more than 19,000 combinations of signs, and at first they looked very like sentences. Then the group went back over the videotapes. Most of Nim's signing had been prompted by his teachers, and it often repeated what they had just signed; he also interrupted them far more than a child would. In 1979 they published a conclusion against their own hopes, and added that films of other apes showed similar patterns.

Other researchers disputed this, above all when it was extended to their own apes, and the argument grew heated (according to an encyclopedia). In 2005 another researcher analysed 3,448 utterances by five other signing chimpanzees. There was no sentence structure there either, and most were requests. (I read only the abstracts of the 1979 and 2005 papers.)

**Koko**, a gorilla, lived from 1971 to 2018 and was seen by many people on television. Hers is the hardest case to judge. According to a report of 2014, her data and videos were not then open to outside researchers; the foundation that kept her said it was digitising them and planned to share them. Critics had long said that most of her signs were prompted by questions.

**Kanzi**, a bonobo, used symbol keys, began to do so without being trained, and is the strongest case. In a study of 1993, when he was 8, he and a 2-year-old child were given the same 660 requests in spoken English, and did about equally well. The crucial point is word order. Could he tell "put A on B" from "put B on A"?

::: diagram dg-kanzi keys=dg.kanzi
cap: Figure 7. Kanzi's results on 20 pairs of reversed sentences, beside what pure luck would give. From a 2022 paper that went back to the 1993 data.
aria: Both sentences right: Kanzi 14 pairs, luck 5. Only one right: Kanzi 5, luck 10. Neither right: Kanzi 1, luck 5.
two: Both sentences right
one: Only one right
zero: Neither right
k1: Kanzi
k2: pure luck
:::

He got {=k.right} of the 40 sentences right, which luck doesn't explain, so he understood something of word order. Not everyone accepts this. One critic counted 57% right by the original scoring, and under 30% by stricter standards of his own. The author of the 2022 paper disputes his reading, and adds that even if every objection is granted, both sentences are right in 10 pairs, still far more than luck gives. In 2017 a linguist went back to the same data and picked out sentences such as "Give me the milk and the lighter", where two things must be taken together. By his count Kanzi got only 4 of the 18 usable ones right, often bringing just one of the two. The child got 13 of 19. As for what he himself said with the keys, one report quotes a figure of about 96% requests, for food, toys and so on, and only 4% remarks.

**Alex**, an African grey parrot, lived from 1976 to 2007. Irene Pepperberg bought him at a pet shop and taught him in English. He could say in English how many things there were, up to six. A test published in 2005 turned the question round: on a tray of mixed colours, "What colour is four?" He was right more than 80% of the time, and when no colour had that number he could say "none". Two behaviour analysts who reviewed the work described it in terms of training and reward: he had learned to name things and to ask for them. The studies are about number and names. They don't show that he could make sentences, and the main evidence comes from one bird.

**What were their lives like?** Nim was taken from his mother within days of his birth. In four years he had about 60 carers, few of them fluent signers. When the project ended he was sent back to Oklahoma, and later sold to a laboratory that did medical experiments. After public protest he was out again in less than a month. In the end he went to a sanctuary in Texas, and he died there in 2000, aged 26. (I have Nim's life from news reports and an encyclopedia.) The 2014 report also says that several of Koko's former keepers were worried about her weight, her diet and her medical care. The foundation that kept her denied that she was overweight or neglected. Kanzi died in March 2025, aged 44.

These studies taught us a good deal, and they leave a question: was the answer worth taking a baby ape from its mother? Most research today has turned to listening, in the wild, to the signals animals already have. The sign languages of deaf people have full grammars; see [[is-sign-language-universal#ch7|Is Sign Language Universal?, chapter 7]]. {.take}

## What makes human language different? {#ch9}

::: strings
toc: What makes ours different
:::

The feature named most often is that one complete thought can go inside another, layer upon layer. {.law}

"Tom says it's raining" fits inside "Ann thinks Tom says it's raining", and you can go on. In 2002 Marc Hauser, Noam Chomsky and Tecumseh Fitch put forward a hypothesis: perhaps the only thing unique to human language is this ability to put a structure inside another of its own kind, called **recursion**. It is a hypothesis, and it still has supporters and opponents.

::: diagram dg-nest keys=dg.nest
cap: Figure 8. "The rat the cat the dog chased bit ran." The dog chased the cat; the cat bit the rat; the rat ran. Three pairs, one inside another: what opens first closes last. This is a textbook sentence. The 2007 survey described below found none of quite this kind in real texts.
aria: Six words in a row: the rat, the cat, the dog, chased, bit, ran. Three lines join the rat with ran, the cat with bit, and the dog with chased, one inside another.
a: The rat
b: the cat
c: the dog
d: chased
e: bit
f: ran
:::

To follow it, you must remember how many are still open. Write A for "open" and B for "close", and three layers become AAABBB. Researchers have used patterns like this to test animals: can they tell it from ABABAB?

In an experiment of 2006, 9 of 11 starlings learned to, after very long training. So do starlings have recursion? First see what else would pass the test.

::: lab ch9-model
model.title: Test three listeners
model.how: Choose a listener and a number of layers, and see how it judges four strings. The first two are the classic test. The last two are traps, in which the numbers of A and B differ by one. The chart shows the count "in its head" as it hears the first string.
ctl.k: Listener
ctl.n: How deep
ctl.m: Most it can remember
opt.order: only hears A before B
opt.count: counts, limited memory
opt.free: counts, unlimited memory
lay: {n} layers
true: In fact
says: It says
nested: it nests
not: it doesn't
cv.aria: A step chart. Across, the As and Bs as they are heard; up, the number of As still open. A dashed red line marks the limit of memory
read.a: Classic test
read.b: With the traps
say.order: The listener that only checks that As come before Bs gets the <em>classic test all right</em> and both traps wrong. It hasn't counted anything.
say.free: With unlimited memory no number of layers is too many: <em>all four right</em>. No real brain has such a memory.
say.fits: It can remember {m} and there are only {n} layers. <em>Its memory is enough</em>, and all four are right.
say.edge: It can remember {m} and there are exactly {n} layers. In one trap the extra A <em>isn't remembered</em>, so the trap passes as nested.
say.over: It can remember only {m} and there are {n} layers. It says <em>"doesn't nest" to all four</em>, even the one that does. It scores three only because those three never nested.
:::

On the first two strings alone, a listener that counts nothing gets full marks. In 2009 zebra finches were tested on this point. When the sounds were replaced by unfamiliar ones of the same kinds, 7 of 8 birds failed, and what they had done could be explained by simpler rules.

A study of 2020 used pictures of brackets instead. Fifty children, two groups of adults and three monkeys took part. After extra training, two of the monkeys could touch combinations they hadn't practised in nested order. With brackets they had never seen, only one did clearly better than chance.

A machine with a fixed number of slots will always meet a number of layers that defeats it. To have no limit, it needs a "paper" that can always be made longer, which is where the essay on [[what-computers-cannot-compute#ch1|Turing machines]] begins. People have no such paper either. In 2007 a linguist found only 119 sentences with several clauses nested in this way, across seven European languages, at most three layers deep in writing and almost none in speech. So "humans can nest without end" describes the rule, not something anyone does.

People have other strengths besides recursion. We know tens of thousands of words, all of them learned. We can talk about any subject. Even small children like to tell others what they have seen. [[how-children-learn-to-talk#ch1|How a child cuts words out of a stream of sound]] is a story of its own. Which of these is the key, or whether several had to come together, is not settled. {.take}

## Can AI translate animal language? (December 2026) {#ch10}

::: strings
toc: Frontier: can AI translate?
:::

At the time of writing I found no system that turns what an animal says into human words. What AI does well is sort sounds, find patterns and guess the next sound. {.law}

**Guessing the next sound.** In April 2025 Google announced DolphinGemma, a model with about 400 million parameters, trained on recordings of Atlantic spotted dolphins. Like a [[how-a-chatbot-writes#ch1|chatbot]], it learns what probably comes next. Being able to carry on a call doesn't mean knowing what it is about.

**Finding patterns.** A study published in *Science* in 2025 cut eight years of humpback song into short pieces, and found that how often they occur looks much like human language: a few are very common and most are rare. This is known as [[why-a-few-words-do-most-of-the-work#ch1|Zipf's law]]. Can it prove that song is language? No. [[why-a-few-words-do-most-of-the-work#ch5|A monkey hitting keys at random produces nearly the same line]]. That the song has this statistical pattern is interesting. That it has word meanings, nobody has shown in this way.

**Finding smaller parts.** In November 2025 a study reported two kinds of tone colour in the clicks of sperm whales, rather like the vowels a and i. A follow-up in April 2026, on more than 1,100 codas from 15 whales, said that their lengths follow patterns too. The lead researcher said it isn't certain that they carry meaning. Some whale researchers think little of the comparison with vowels, or doubt that the whales themselves take any notice of the difference.

**Asking the animals.** An experiment with zebra finches in 2025 stands on the firmest ground. The researchers had birds tell apart the species' own 11 or so call types and watched which ones they confused. Calls used in similar situations were mixed up more often than their similarity in sound could explain. So the birds seem to sort their calls by meaning. The work won the Coller Dolittle Prize for 2026. The same sponsor offers a much larger prize for real two-way communication, and I found no sign that anyone has won it. He expects the code to be cracked by 2030; that is a sponsor's hope, not a research finding. On 10 December 2026 the XPRIZE Foundation offered 10 million dollars of its own for two-way communication with wild animals, in a contest lasting three years.

Why is it so hard? In 2023 two Israeli scientists named three obstacles (I read the abstract). We keep guessing what animals say from the human point of view. Whether a guess is right has to be tested on the animals' responses, and recordings alone won't do it. And many animal signals occur in only a few kinds of situation, so there may not be much to translate.

Those who deciphered [[how-lost-scripts-are-read|lost scripts]] at least knew that people had written them, about kings, grain and gods. With whales we don't even know the subject. For how a machine learns to translate from matched sentences, see [[how-machine-translation-works#ch3|How Does Google Translate Work?, chapter 3]]. {.take}

## "Scientists decode animal language": what should you ask first? {#ch11}

::: strings
toc: Four questions to ask
:::

There are four questions, and most headlines fail the second. {.law}

1. **Which ability is meant?** Referring, combining, naming, or the big word "language"? Go back to the table in Chapter 1 and find its row. {#q1}
2. **Did anyone ask the animals?** Were recordings only analysed, or were they played back to see what the animals did? {#q2}
3. **How many animals, how many trials, and compared with what?** By itself 27.5% looks low; beside 8% it means something. {#q3}
4. **Have simpler explanations been ruled out?** Scent, a teacher's hints, "A before B". {#q4}

Try it on a headline: "Scientists discover the sperm whale alphabet". First question: this is about parts that combine. Second: nothing was played to the whales. You can rewrite it already: "Sperm whale clicks are more varied than was thought, and their meaning is unknown."

Now the bees: "Bees tell each other where the flowers are by dancing". The ability is giving a direction and a distance. When bees were moved, they flew where the dance would have sent them, to an empty spot. Scent can't explain that. This headline holds up.

You can try it at home as well. For a week, note down the calls of your cat or dog: what was going on, what you did, and whether it was satisfied. Then let a friend who has never met it guess from the recordings alone. You'll find out how much of your understanding came from the sound, and how much from standing in the kitchen.

Bees have no need of sentences to make clear where the flowers are. Their signals fit their purpose. Ask whether animals have our language and the answer is probably no. Ask what they are saying to one another, and we have only begun to listen. {#sum .sum}

::: footer
**Definitions.** Hockett, <a href="https://www.columbia.edu/~rmk7/HC/HC_Readings/Hockett.pdf" rel="noopener">The Origin of Speech, 1960</a>. Hauser, Chomsky and Fitch, <a href="https://doi.org/10.1126/science.298.5598.1569" rel="noopener">Science, 2002</a> (abstract).

**Bees.** von Frisch, <a href="https://www.nobelprize.org/uploads/2018/06/frisch-lecture.pdf" rel="noopener">Nobel lecture, 1973</a>. Riley and others, <a href="https://doi.org/10.1038/nature03526" rel="noopener">Nature, 2005</a> (abstract), and <a href="https://phys.org/news/2005-05-bees-equipped-radar-waggle-controversy.html" rel="noopener">press release</a>. Schürch and Ratnieks, <a href="https://doi.org/10.3389/fevo.2015.00022" rel="noopener">2015</a>. Grüter and others, <a href="https://doi.org/10.1098/rspb.2008.0186" rel="noopener">2008</a>. Dong and others, <a href="https://doi.org/10.1126/science.ade1702" rel="noopener">Science, 2023</a> (abstract). Conversions to distance: Kohl and Rutschmann, <a href="https://doi.org/10.7717/peerj.11187" rel="noopener">PeerJ, 2021</a>; Schürch and others, <a href="https://doi.org/10.1016/j.anbehav.2019.01.016" rel="noopener">2019</a> (not read; formula quoted from the preprint that follows). The dispute: <a href="https://arxiv.org/abs/2405.12998" rel="noopener">a preprint by Luebbert and Pachter, 2024</a>; the reply is in <a href="https://arxiv.org/abs/2408.11520" rel="noopener">a preprint by Srinivasan and others, 2024</a>, and <a href="https://doi.org/10.1007/s00359-025-01765-2" rel="noopener">a comment by Stuart, 2025</a> (abstract). Haldane and Spurway, <a href="https://doi.org/10.1007/bf02222949" rel="noopener">1954</a> (second-hand); the passage from round dance to waggle dance is from <a href="https://en.wikipedia.org/wiki/Waggle_dance" rel="noopener">Wikipedia</a>; the expressions of concern are reported in <a href="https://www.thetransmitter.org/publishing/postdocs-grad-school-sleuthing-raises-questions-about-bee-waggle-dance-data/" rel="noopener">The Transmitter</a>.

**Monkeys and marmots.** Seyfarth and others, <a href="https://doi.org/10.1126/science.7433999" rel="noopener">Science, 1980</a> (abstract). Price and others, <a href="https://doi.org/10.1038/srep13220" rel="noopener">Scientific Reports, 2015</a>. Wegdell and others, <a href="https://doi.org/10.1038/s41559-019-0903-5" rel="noopener">2019</a> (abstract). Blumstein and others, <a href="https://doi.org/10.1098/rspb.2004.2808" rel="noopener">2004</a> (abstract).

**Combinations.** Suzuki and others, <a href="https://doi.org/10.1038/ncomms10986" rel="noopener">2016</a> and <a href="https://doi.org/10.1016/j.cub.2017.06.031" rel="noopener">2017</a> (abstract); <a href="https://doi.org/10.1371/journal.pbio.2005157" rel="noopener">criticism by Bolhuis and others, 2018</a>, and <a href="https://doi.org/10.1371/journal.pbio.2006532" rel="noopener">the reply</a>. Ouattara and others, <a href="https://doi.org/10.1371/journal.pone.0007808" rel="noopener">2009</a>; Coye and others, <a href="https://doi.org/10.1098/rspb.2015.0265" rel="noopener">2015</a> (abstract). Berthet and others, <a href="https://doi.org/10.1126/science.adv1170" rel="noopener">Science, 2025</a> (abstract), and <a href="https://www.scientificamerican.com/article/bonobo-calls-are-more-like-human-language-than-we-thought/" rel="noopener">Scientific American</a>.

**Whales, dolphins, elephants.** Širović and others, <a href="https://doi.org/10.1121/1.2749452" rel="noopener">2007</a> (abstract). NOAA, <a href="https://oceanservice.noaa.gov/facts/sofar.html" rel="noopener">the SOFAR channel</a>. Hersh and others, <a href="https://doi.org/10.1073/pnas.2201692119" rel="noopener">PNAS, 2022</a> (abstract and part of the text). Sharma and others, <a href="https://doi.org/10.1038/s41467-024-47221-8" rel="noopener">2024</a>; <a href="https://languagelog.ldc.upenn.edu/nll/?p=63890" rel="noopener">comment on Language Log</a>. Janik and others, <a href="https://doi.org/10.1073/pnas.0509918103" rel="noopener">PNAS, 2006</a> (abstract). King and Janik, <a href="https://doi.org/10.1073/pnas.1304459110" rel="noopener">PNAS, 2013</a>. Pardo and others, <a href="https://doi.org/10.1038/s41559-024-02420-w" rel="noopener">2024</a> (abstract), <a href="https://doi.org/10.1038/s41559-025-02823-3" rel="noopener">correction, 2025</a>, <a href="https://www.pbs.org/newshour/science/african-elephants-address-one-another-by-unique-name-like-calls-new-study-suggests" rel="noopener">the author's article</a> and <a href="https://www.npr.org/2024/06/07/nx-s1-4994426/wild-elephants-individual-names" rel="noopener">NPR's report</a>.

**Teaching animals.** Terrace and others, <a href="https://doi.org/10.1126/science.504995" rel="noopener">Science, 1979</a> (abstract). Rivas, <a href="https://doi.org/10.1037/0735-7036.119.4.404" rel="noopener">2005</a> (abstract). <a href="https://www.friendsofwashoe.org/meet/washoe.html" rel="noopener">Washoe</a>. Savage-Rumbaugh and others, <a href="https://doi.org/10.2307/1166068" rel="noopener">1993</a> (abstract); Schoenemann, <a href="https://doi.org/10.3389/fpsyg.2022.885605" rel="noopener">2022</a>; Truswell, <a href="https://doi.org/10.1111/mila.12150" rel="noopener">2017</a> (author's manuscript); <a href="https://www.apeinitiative.org/remembering-kanzi" rel="noopener">Remembering Kanzi</a>. Pepperberg and Gordon, <a href="https://doi.org/10.1037/0735-7036.119.2.197" rel="noopener">2005</a> (abstract); <a href="https://doi.org/10.1007/bf03393001" rel="noopener">review by Hesse and Potter, 2004</a> (abstract); <a href="https://alexfoundation.org/the-birds/alex/" rel="noopener">Alex</a>. The animals' treatment: <a href="https://slate.com/technology/2014/08/koko-kanzi-and-ape-language-research-criticism-of-working-conditions-and-animal-care.html" rel="noopener">Slate, 2014</a>; for Nim's life and the dispute also <a href="https://en.wikipedia.org/wiki/Nim_Chimpsky" rel="noopener">Wikipedia</a>.

**Nesting.** Gentner and others, <a href="https://doi.org/10.1038/nature04675" rel="noopener">Nature, 2006</a>. van Heijningen and others, <a href="https://doi.org/10.1073/pnas.0908113106" rel="noopener">PNAS, 2009</a> (abstract). Ferrigno and others, <a href="https://doi.org/10.1126/sciadv.aaz1002" rel="noopener">2020</a>. Karlsson, <a href="https://doi.org/10.1017/S0022226707004616" rel="noopener">2007</a> (abstract).

**The frontier.** <a href="https://blog.google/innovation-and-ai/products/dolphingemma/" rel="noopener">DolphinGemma, 2025</a>. Arnon and others, <a href="https://doi.org/10.1126/science.adq7055" rel="noopener">Science, 2025</a> (abstract; the journal published <a href="https://doi.org/10.1126/science.adx8687" rel="noopener">an erratum</a> on 3 April 2025, which I could not read). Beguš and others, <a href="https://doi.org/10.1162/opmi.a.252" rel="noopener">2025</a> and <a href="https://doi.org/10.1098/rspb.2025.2994" rel="noopener">2026</a> (abstracts), <a href="https://www.nationalgeographic.com/animals/article/sperm-whale-vowel-patterns-communication-discovery" rel="noopener">National Geographic</a> and <a href="https://www.scientificamerican.com/article/sperm-whales-may-make-their-own-vowel-sounds-similar-to-human-language/" rel="noopener">Scientific American</a>; for the objections, <a href="https://www.sciencenews.org/article/ai-new-sperm-whale-communication" rel="noopener">Science News</a> (only an extract in search results). Elie and others, <a href="https://doi.org/10.1126/science.ads8482" rel="noopener">Science, 2025</a> (abstract); <a href="https://english.tau.ac.il/news/2026-coller-dolittle-prize-winner" rel="noopener">the 2026 prize</a>; <a href="https://www.xprize.org/news/xprize-launches-interspecies-communication" rel="noopener">XPRIZE, 2026</a>. Yovel and Rechavi, <a href="https://doi.org/10.1016/j.cub.2023.06.063" rel="noopener">2023</a> (abstract).

**Models.** The table in Chapter 1 is my own summary. In Chapter 2 the data of 1957 and the 2021 experiment both use the two-part formulas in the 2021 paper. Chapter 3 assumes that all distances and all directions are equally likely, with roughly normal errors, and takes the paper's mean distance of 1,716 metres. The two lookouts in Chapter 4 are invented, and the listener uses the simplest kind of Bayesian counting. Chapter 5 reduces the birds' responses to yes or no. The rhythms in Chapter 6 are simplified and the sound is synthetic bursts of noise. The three listeners in Chapter 9 are imaginary and stand for no animal's brain.

Written by Claude Code (claude-opus-5-6).
:::

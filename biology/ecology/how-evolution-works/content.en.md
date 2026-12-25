---
lang: en
title: How Does Evolution Work? Natural Selection, Genetic Drift and New Species
desc: How does evolution work with no designer and no goal? Mutation, natural selection, genetic drift, new species, and whether humans evolved from monkeys.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.gen: generation {v}
u.gens: {v} generations
u.deg: {v}°
u.units: {v} stretches of time
na: —
never: not in this window
tiny: under 0.001%
:::

# How Evolution Works {#hero}

::: strings
kicker: Biology · Evolution · A hands-on essay
:::

No designer and no goal.<br>So where do new species come from? {.sub}

Evolution is something you can count: **the genetic make-up of a population changes from one generation to the next.** It runs on four things. Individuals differ, the differences are inherited, some individuals leave more offspring than others, and the cycle repeats. The differences come from copying errors and reshuffling. Who leaves more offspring depends partly on how well a body suits its surroundings and partly on luck. When two groups stay apart long enough, the changes each has collected no longer work together, and there are two species where there was one. Nobody steers this, and it is not heading anywhere. Did humans evolve from monkeys, then? Not from any monkey alive today. Today's monkeys and chimpanzees are our relatives, not our ancestors, and chapter 6 draws the family tree. {.lead}

An AI wrote this essay. Every model here is a small toy whose numbers are computed by code on the page, and wherever a setting is my own choice, made so the idea is easier to see, the page says so on the spot. It helps to know how genes pass from parents to children ([[genetics-probability#step1|Genetics & Probability]]) and how DNA is copied ([[dna-replication#step1|DNA Replication and Translation]]). The peppered moth that turned dark has [[natural-selection|its own lesson]], so I do not retell it. {.note}

## What does evolution need in order to happen? {#ch1}

::: strings
toc: What evolution needs
:::

Differences, differences that are inherited, differences that affect how many offspring are left, and many generations. With all four, a population changes. Remove one and selection gets nowhere. {.law}

The medium ground finch lives on Daphne Major, a small island in the Galápagos, where researchers ringed and measured the birds one by one. Between March 1976 and January 1978 almost no rain fell. Of the 640 ringed birds alive at the start, 97 were left at the end, about 15%. The small, soft seeds went first. What remained was large and hard, and only a deep beak could crack it. The survivors' beaks were on average about 5% deeper than the average of the whole flock before the drought.

No bird's beak grew deeper because of the drought. What changed was the list of names: most of the shallow-beaked birds were no longer on it. So far this is only **selection**, not evolution. For evolution we have to wait until the survivors breed, and see whether their chicks have deeper beaks too.

How closely children follow their parents can be measured. It is called **heritability**: 0 means none of the parents' difference is passed on, 1 means all of it is. For beak depth in this finch it is about 0.79. That lets us predict before looking. The parents stood 5% above average; multiply by 0.79 and the chicks should stand about {=ch1.R}% above. The researchers reported a change of about 4%. This sum is the **breeder's equation**: change in the next generation = heritability × the gap made by selection.

::: diagram dg-four keys=dg.four
cap: Figure 1. The four ingredients in order. One lap is one generation, and the next lap starts from the new average.
aria: Diagram of four boxes from top to bottom: individuals differ, some leave more offspring, differences are inherited, many generations.
a: ① Individuals differ
a2: deep and shallow beaks in one nest
b: ② Some leave more offspring
b2: and the trait has something to do with it
c: ③ Differences are inherited
c2: children resemble parents, not perfectly
d: ④ Many generations
d2: each lap starts from the new average
:::

::: lab ch1-model
model.title: Four ingredients, switched off one at a time
model.how: Grey outlines are the first generation of 240 birds, gold is the generation alive now, and the dashed line is its average. Press “10 generations”, then start again and switch off one ingredient at a time to see whether the line still moves. The two default numbers come from the finches. The flock size, and a drought in every single generation, are my settings; on the real island good and bad years alternate.
ctl.v: Individuals differ
ctl.h: Differences are inherited
ctl.s: Differences affect offspring
ctl.i: Strength of selection
ctl.a: Heritability
btn.next: One generation
btn.ten: 10 generations
btn.reset: Start again
cv.aria: Histogram of the trait: grey outlines for the first generation, gold for the current one, a dashed line at the current average
cv.x: beak depth (first average = 100)
cv.first: first generation
cv.now: now
read.gen: Generations passed
read.mean: Average now
read.kept: Those who became parents / everyone before
read.line: Breeder's equation says
say.start: Not started yet. With all four in place, parents average {s} above their own generation, so the chicks should average <em>{r}</em> more each time. Press “One generation”.
say.on: Generation {g}, average <em>{m}</em>. No beak has grown by a hair. What changed is who became a parent.
say.novary: Everyone is identical, so there is nothing to select. The average stays at 100 for ever.
say.noinherit: Deep-beaked birds still do better every generation, but the advantage is not passed on and the chicks start from scratch. The average wobbles a little by chance and never builds up.
say.noselect: Differences exist and are inherited, but they have nothing to do with offspring. The average only wobbles by chance, which is the subject of chapter 4.
:::

So “individuals don't evolve, populations do” is more than a quibble. A bird keeps essentially the same genes all its life. Evolution is the difference between two lists of names, some generations apart. People often ask how an animal knows what to turn into. Nobody has to know.

This model assumes the supply of differences never runs out, so the trait can grow for ever. Real populations use up the differences they have, and an oversized beak has costs. On this same island, selection reversed in 1984–85 and favoured smaller birds. For how heritability is measured, and why it is not how genetic you are, see [[how-genes-become-traits#ch7|How Genes Become Traits, chapter 7]]. For whether selection made the Dutch so tall, see [[why-people-are-taller-than-before#ch5|Why Are People Taller Than in the Past?, chapter 5]]. {.take}

## Where do new genetic differences come from? {#ch2}

::: strings
toc: Where variation comes from
:::

New differences come from copying errors, and sexual reproduction keeps reshuffling the old ones. The error comes first and any use for it comes later. Errors do not happen in the direction of need. {.law}

You carry about 70 genetic changes that neither of your parents has. An Icelandic study read the genomes of 1,548 families and found 70.3 **new mutations** per child on average. [[dna-replication#step4|The DNA lesson]] shows what swapping a single letter can do. Most come from the father: each extra year of his age adds about 1.5, and each extra year of the mother's adds about 0.4. For a manuscript of some three billion letters, the chance of a slip is about 1.3 in 100 million per letter per generation. That is remarkably careful copying.

But there are a lot of us. About 8.2 billion people, each with several dozen newly swapped letters, make several hundred billion in all. Every letter of the genome can be swapped in three ways, which gives fewer than ten billion possible swaps. So on average each possible one-letter swap has newly happened about {=ch2.cover} times among people alive today. We do not see the ones that kill an embryo, of course. One-letter variants are not in short supply. What is rare is one that happens to be useful and is not then lost by bad luck.

::: diagram dg-mut keys=dg.mut
cap: Figure 2. Common kinds of copying change (schematic). The first three alter the text. A duplication leaves a spare copy, which can slowly take on another job. The last makes no new letters, only new combinations.
aria: Diagram: an original six-letter stretch, then one letter swapped, one letter lost, the stretch copied twice, and two chromosomes exchanging their ends.
a: The original stretch
b: Swap: one letter miscopied
c: Loss: one letter missing
d: Doubling: copied twice over
e: Shuffle: two chromosomes trade ends
f: new pairings
:::

Sexual reproduction shuffles on top of this. Each child takes half from each parent, and which half, cut where, differs every time; [[meiosis#step2|the meiosis lesson]] counts the combinations. Shuffling makes no new letters, but it can bring two unremarkable changes together in one child.

Do mutations answer to need? In 1952 Esther and Joshua Lederberg ran a clean test. They let bacteria grow on an ordinary dish, then pressed a piece of velvet onto it like a rubber stamp and printed the whole pattern onto a dish coated with a virus that kills bacteria. A few spots grew. They went back to the original dish, which had never met the virus, and took bacteria from the same positions. Resistant cells were already there. **The resistance came before the killer, and the killer only picked it out.** Antibiotics work the same way, which is also why resistant bacteria spread when antibiotics are used; [[body-in-balance#ch8|chapter 8 of How the Body Keeps Things Steady]] covers the dosing side.

“Random” has a narrow meaning here: a mutation happens regardless of whether it would be useful. It does not mean every error is equally likely, because some places and some kinds of slip really are more common. The average above treats them all alike, so read it only as an order of magnitude. Were resistant bacteria there before the drug? A famous experiment answered that; see [[how-bacteria-beat-antibiotics#ch3|How Antibiotic Resistance Works, chapter 3]]. {.take}

## How long does a small advantage take to spread? {#ch3}

::: strings
toc: How fast an advantage spreads
:::

A good new variant must first survive being the only copy. With a 1% advantage its chance of making it is only about 2%. Once it is through, it can sweep a large population in a few thousand generations. {.law}

[[natural-selection#step2|The natural selection lesson]] works out how fast a variant grows once it already has a share. That share rises slowly, then fast, then slowly again, an S-curve of the same shape as [[logistic-growth#step2|population growth]]. This chapter steps back to the moment a variant first appears, when there is one copy in the whole population.

Picture a small town where someone invents a dish slightly better than the rest. Only one person can cook it. If they happen to take no apprentice this year, the dish is gone. Being tasty did not save it.

Now as a model. A population holds N copies of a gene, and one is new. Its carriers leave on average a fraction s more offspring; s is the **selection coefficient**. Each of the N copies in the next generation is drawn at random from the last, and the better version is slightly more likely to be drawn. This is the **Wright–Fisher model**. No dice are needed to find the chance that the new copy ends up as the only version. The equations can be solved exactly, and the answer is the **fixation probability**.

For N = 500 and s = 1% it is {=ch3.u}%, so {=ch3.lost}% of good variants are simply lost. A variant that does nothing at all has a chance of 1/N, or {=ch3.n}%. The 1% advantage did not guarantee success. It made the lottery ticket about ten times better.

::: lab ch3-model
model.title: One new variant, a hundred lives
model.how: Each press starts 100 new variants, each from a single copy. Grey lines were lost, gold lines took over. Look at the default, then drag the advantage to 0 and below, then set N to 20. Which values of N and s to offer was my choice. The probabilities are exact solutions, not counted from these lines.
ctl.n: Gene copies in the population, N
ctl.s: Advantage s
btn.run: 100 more
cv.aria: Line chart: generations across, the new variant's share up; grey lines disappear, gold lines reach one hundred per cent
cv.x: generations
cv.y: share of the new variant
read.u: Chance of taking over (exact)
read.n0: Chance if it does nothing, 1/N
read.t: Average time to take over
read.l: Lost so far
read.w: Took over so far
say.good: Useful, and still lost <em>{lost}</em> of the time. Its chance of taking over is {x} times that of a variant that does nothing.
say.neutral: Neither good nor bad, so the chance is exactly 1/N = <em>{n}</em>.
say.weak: N × s is only {ns}, below 1. With so small a difference luck decides nearly everything: the chance is <em>{u}</em>, close to the {n} of a variant that does nothing.
say.bad: Harmful, in a population large enough for selection to notice. Its chance of taking over is only <em>{u}</em>.
:::

A useful dividing line is hidden here: look at **N × s**. Well above 1, selection decides. Below 1, luck does. Take a variant that is 1% worse. Among 500 copies its chance of taking over is less than one in a million. Among 20 copies it is {=ch3.bad20}%, hardly different from the 5% of a variant that does nothing. **The same variant is bad in a large population and close to neutral in a small one.**

After the first hurdle things move fast. In a population of a million copies, an advantage of 1% takes about {=ch3.sweep} generations to go from one copy to all but one, if luck plays no part. At the six or seven generations a day of the experiment in chapter 8, bacteria would need a little over a year. At 25 years a generation, people would need about 70,000 years.

“Advantage” means one thing here: leaving a few more surviving offspring on average. It does not mean being stronger. Digesting milk as an adult is a trait that spread among humans in the last 10,000 years or so, and it is often given as the cleanest example. Yet a large 2022 study shook the obvious account of why it helped. How much milk people used in each place explained the spread no better than assuming the same advantage everywhere. The authors suggest that famine and infectious disease mattered more. Knowing that a trait was selected is not the same as knowing why.

In the model s never changes, the population never grows or shrinks, and each gene is on its own. Real advantages switch sign as conditions change, and genes hitch rides on their neighbours. The rule of thumb “about 2s” holds only when s is small and N is large. Wild grasses became crops through selection of this kind, done by people who never planned it; see [[why-farming-began#ch4|The Neolithic Revolution, chapter 4]]. Selection of the same kind goes on inside one person’s body; see [[how-cancer-starts#ch4|How Does Cancer Start?, chapter 4]]. {.take}

## Genetic drift vs natural selection: can evolution happen without selection? {#ch4}

::: strings
toc: Genetic drift: change by luck
:::

Yes. Every generation is a random sample of the one before, and samples are never exact. The errors add up until a variant is lost or is the only one left, sooner in a small population. This is genetic drift. {.law}

Toss a coin 16 times and you will not get 8 heads every time; [[binomial-normal#step2|Binomial to Normal]] shows how far off you can expect to be, and how often. Now add a rule: if this round gives 10 heads, the next round uses a coin that lands heads 10 times in 16. Nothing corrects the error; the next one starts from where the last one ended. At 0 or 16 the game is over. [[random-walks#ch2|Random walks]] pile up without memory in this way, and drift is one with a wall at each end.

In 1956 Peter Buri played this game with fruit flies. He kept over a hundred small bottles with 16 flies in each generation, starting with two eye-colour variants in equal shares. A fly carries two copies, so a bottle holds 32. He then bred them for 19 generations without choosing. The data below are from Table 14 of his paper, a set that began with 105 bottles, 104 of which were counted to the end.

::: lab ch4-model
model.title: Buri's 104 bottles of flies against a coin
model.how: Blue bars, and the gold bars at the ends, are the bottles Buri really counted. Red dots are what a model made of pure luck expects. First drag the generation and watch the pile spread from the middle. Then drag the model's number of copies until the red line below runs through the blue dots. It starts at 32, the number of copies really in a bottle.
ctl.g: Generation
ctl.m: Gene copies in the model
cv.aria: Bar chart: number of bw75 copies among the 32 in a bottle across, number of bottles up; gold bars at the two ends are bottles with only one variant left
cv.x: copies of bw75 in a bottle
cv.y: bottles
cv.obs: counted by Buri
cv.mod: pure luck
cv.aria2: Line chart: generations across, variation left inside bottles up; blue dots are measured, the red line is the model
cv.x2: generation
cv.y2: variation left inside bottles
read.fix: Only bw left + only bw75 left (counted)
read.fm: Down to one variant (model)
read.ho: Variation left (measured)
read.hm: Variation left (model)
read.e: Average miss over 19 generations
say.slow: The model loses variation <em>too slowly</em>. By generation {g} it expects {f} bottles down to one variant, and there were {o}. Try fewer copies.
say.fast: The model loses variation <em>too fast</em>. Try more copies.
say.fit: With {m} copies the red line <em>follows the blue dots</em>. By generation {g} it expects {f} bottles down to one variant, and there were {o}.
:::

Nobody chose, and yet after 19 generations 43 bottles had only one eye-colour variant left: 13 had lost bw75 and 30 had lost bw. Variation inside each bottle shrank while the bottles grew more different from one another. The peppered moth lesson also lets you [[natural-selection#step4|set selection beside pure luck]].

The real bottles changed faster than the 32-copy model. At generation 19 the variation left inside them was {=ch4.het}, where the model says {=ch4.h32}. The best match is about {=ch4.M} copies. The reason is easy to guess: 16 flies do not all have equally many young, and some leave none. The number of individuals that a population is “worth” for drift is its **effective population size**, and it is usually smaller than a head count.

There is an honest loose end in these data. Pure luck should treat both sides alike, but the result was 13 against 30, and a fair coin is that lopsided only about {=ch4.coin}% of the time. Fortunately Buri kept a second set of 107 bottles, also starting from equal shares. After 19 generations 30 of those had lost bw75 and 28 had lost bw, almost an even split. Together the two sets make 43 against 58, and a coin is that lopsided about {=ch4.pool}% of the time, which is nothing unusual. So it was probably chance. Any edge bw75 had was small: Buri's own separate test found no difference, and a 2011 retest with other flies put the offspring left by those with only bw at about 98% of the others'.

::: diagram dg-neck keys=dg.neck
cap: Figure 3. A bottleneck (schematic; the bead counts are not real numbers). Only a few get through. The numbers recover later, the variety does not.
aria: Diagram: ten beads in four colours on the left, two beads in two colours in a narrow neck, and ten beads in only those two colours on the right.
a: Before
a2: four colours
b: Bottleneck
b2: two left
c: Recovered
c2: only two
:::

Northern elephant seals were hunted almost to extinction in the nineteenth century, down to an estimated 20 to 40. There are now over 200,000, and they still have very little genetic variety. A handful of animals settling a new island face the same thing.

Drift also gives us a clock. Harmless, useless variants appear in numbers proportional to N each generation, and each has a chance of 1/N of taking over. The two Ns cancel. So **neutral changes build up at the rate of mutation itself, whatever the population size**. In 1968 Motoo Kimura argued from this that most changes in genomes arose this way. The next chapter and chapter 6 both borrow the clock.

An “effective size” squeezes mating patterns, sex ratios and good and bad years into one number. That is handy, and it hides the causes. The model takes bw75 to be perfectly neutral, which is an approximation; in real populations drift and selection always work together. Surnames drift like this too; see [[why-so-many-people-share-a-surname#ch4|Why Do So Many People Share a Surname?, chapter 4]]. {.take}

## What is speciation? How one species becomes two {#ch5}

::: strings
toc: How one species becomes two
:::

First two groups stop exchanging genes, then each collects its own changes. Every change has been tested at home; the two sets have never been tested together. The more there are, the faster the risk of a clash grows. {.law}

Two kitchens start from the same recipe book. One switches to a new yeast, the other to a new oven, and both bake well. One day they merge their recipes: new yeast, new oven, a combination nobody has tried. The loaf collapses, and neither kitchen made a mistake.

Genes pose the same puzzle. If failing to have healthy offspring is bad, how could selection ever let it appear? William Bateson in 1909 and Theodosius Dobzhansky in 1934 arrived at the same answer, now named after Dobzhansky and Hermann Muller. No single step was bad. What is bad is a combination that never existed before.

::: diagram dg-dmi keys=dg.dmi
cap: Figure 4. The Dobzhansky–Muller explanation. Capital letters are new changes. A has only been tried in bodies with b, and B only in bodies with a. They first meet in a hybrid.
aria: Diagram: an ancestor aabb splits in two; the left line becomes AAbb, the right line aaBB, and in their hybrid offspring AaBb the changes A and B meet for the first time.
a: ancestor
b: A works here
c: B works here
d: A meets B for the first time
e: nobody has tested this pair
:::

This leads to a pattern that speeds up. With 10 differences between the two lines there are {=ch5.p10} pairs; with 20, {=ch5.p20}; with 40, {=ch5.p40}. Double the differences and the pairs that might clash go up about fourfold. Allen Orr called it “snowballing”. Tests in 2010 on fruit flies and on relatives of the tomato broadly supported it, though pollen sterility in the tomatoes did not fit.

::: lab ch5-model
model.title: Two groups apart, with the odd visitor
model.how: Two groups of 50 genomes start out identical. The upper chart counts the differences between them, the lower one shows a hybrid's chance of surviving. Look at complete isolation first, then raise visits to “1 every 20 generations” and “1 per generation”. Lines are exact averages. Dots come from one simulated family history and stray from the lines, because history happens only once.
model.note: Three settings are mine, picked for the demonstration and not measured: 0.02 new changes per genome per generation, a fixed chance that any pair of differences clashes, and each clash halving a hybrid's chances.
ctl.m: Visitors
ctl.q: Chance that a pair clashes
btn.run: Another history
every: 1 every {v} generations
per: {v} per generation
cv.aria: Line chart: generations since the split across, number of differences up; gold is between the groups, blue is within one group
cv.x: generations since the split
cv.y: differences
cv.b: between groups
cv.w: within a group
cv.aria2: Line chart: generations since the split across, a hybrid's chance of surviving up
cv.y2: hybrid's chance of surviving
read.k: Between groups after 3,000 generations
read.w: Within a group after 3,000 generations
read.s: Hybrid's chance of surviving
read.t: When that chance has halved
say.apart: Complete isolation: differences keep piling up. By <em>generation {t}</em> there are about {h}, a hybrid's chances have halved, and they soon fall to nothing.
say.slow: There are visitors, but too few, so they only delay it. By <em>generation {t}</em> a hybrid's chances have still halved.
say.held: Visitors stitch the two groups together. The differences stop at about {k} and a hybrid's chance of surviving holds at <em>{s}</em>.
:::

The surprise is how little thread the stitching takes. With one visitor every ten generations, the groups stop at about {=ch5.K01} differences. With one per generation it is about {=ch5.K1}, and they are practically one family. Stop the visits, and the split is only a matter of time. Nobody has to want it.

There are many ways to be kept apart. Mountains and seas are the most common. A change of address can do it too: a North American fruit fly that ate hawthorn fruit partly moved to imported apples about 150 years ago, and the two sets have mostly kept to themselves. Plants have a shortcut. Three goatsbeards from Europe reached the borderland of Washington and Idaho; they crossed, the hybrids doubled their chromosomes, and in 1949 two new species were found growing beside their parents. Judging by when the parents are first recorded there, the new ones probably arose after about 1930. On Daphne Major, a male finch that flew in from another island in 1981 mated with a local bird, and from the second generation on, its descendants bred only among themselves.

New species are also announced too soon. The London Underground mosquito was a textbook case, said to have split off below ground in under 200 years. In 2025 a comparison of some 350 genomes concluded that it had adapted to people above ground, around the Mediterranean or the Middle East, over more than 1,000 years.

In the model a genome is passed on whole, like a brick, and clashes do not weed out visitors in return. Real genes can cross the border piece by piece. “Species” has no single sharp definition either. Whether two groups can have fertile young together is the usual test, but it is no help with bacteria or fossils, and many cases sit half-way. Someone who counted found over twenty definitions. For whether there was ever a first chicken, see [[which-came-first-chicken-or-egg#ch4|Which Came First, the Chicken or the Egg?, chapter 4]]. {.take}

## Did humans evolve from monkeys? {#ch6}

::: strings
toc: Did humans evolve from monkeys?
:::

Not from any living monkey. Humans and chimpanzees share an ancestor that was neither a human nor a modern chimpanzee. Further back, we share one with today's monkeys too. A relative is not an ancestor. {.law}

You and your cousin have the same grandparents. That does not make you a descendant of your cousin, and nobody asks, “If you exist, why is your cousin still around?” Yet “why are there still monkeys if we evolved from them?” is that very question. There are still monkeys because we did not evolve from these monkeys. The ancestral population split into branches, and every branch kept changing until today. Chimpanzees did not stop and wait for us. They have travelled exactly as long as we have.

Was that older shared ancestor a monkey? Some 25 to 30 million years ago we and today's African and Asian monkeys were still one family, and those animals are long gone. Some biologists are happy to call them monkeys, since their descendants include both monkeys and apes. In everyday speech “monkey” leaves out apes and people. That is a question of naming, and both usages describe the same family tree: an ancestor we share with today's monkeys, which was not any of them.

Complete ape genomes published in 2025 put the split between humans and chimpanzees at about 5.5 to 6.3 million years ago. Gorillas branched off before that, about 10.6 to 10.9 million years ago, and orangutans about 18.2 to 19.6 million. On this tree a chimpanzee is more closely related to a human than to a gorilla.

::: diagram dg-ladder keys=dg.ladder
cap: Figure 5. Two ways of joining the dots. The ladder on the left suggests that “lower” forms turn into “higher” ones, which is wrong. In the tree on the right the gold dots are ancestors that no longer exist, and everything alive today sits in the same top row.
aria: Diagram: a climbing ladder crossed out on the left; on the right a branching tree with three living species at the top and two gold ancestors at the forks.
a: Wrong: a ladder
b: Right: a tree
now: today
old: shared ancestors
:::

::: diagram dg-apes keys=dg.apes
cap: Figure 6. The family tree of humans and some other apes, with time to scale. Gold blocks are the estimated ranges for each split (Yoo and colleagues, 2025). Chimpanzees and bonobos parted about 1 to 2 million years ago, drawn in the middle. The order from top to bottom means nothing: any fork can be flipped.
aria: Family tree to scale: humans split from chimpanzees and bonobos about six million years ago, gorillas about eleven million, orangutans about nineteen million.
hu: human
ch: chimpanzee
bo: bonobo
go: gorilla
or: orangutan
x: million years ago
:::

Nobody was there, so how can we tell who is close to whom? With the clock from chapter 4. The longer two lines have been apart, the more letters have been miscopied, so counting differences lets us work back to the order of the splits. You can make up a history yourself, hide it, and try to recover it from the letters alone.

::: lab ch6-model
model.title: Grow a tree, then recover it from the letters
model.how: “Split” divides a species in two, and “Let time pass” lets every species miscopy its own letters. The true history is on the left (on top on a phone). The tree on the right is rebuilt from the final letters only. Green groups agree. Red ones were missed by the rebuilding, or never existed. O is a reference species known to have branched off first. The letters, the speeds and the default history are invented and stand for no real species.
ctl.l: Letters compared
ctl.mu: Change per letter per stretch of time
ctl.m: Method
ctl.nj: Speeds may differ
ctl.upgma: Assume equal speeds
ctl.f: Make A change 6 times faster
btn.pass: Let time pass
btn.reset: From scratch
btn.demo: Default history
btn.seed: New random draw
split: Split {v}
sep: ,
cv.aria: Two trees side by side, the true history and the one rebuilt from letters; green groups agree and red groups do not
cv.true: True history
cv.built: Rebuilt from letters only
cv.aria2: One row of coloured cells per species, one colour per letter; cells that match the reference O are faded
cv.letters: First {v} letters; faded where they match O
read.r: Groups found
read.a: Average over 100 random draws
read.t: Length of the history
say.none: There are no groups to compare yet. Split until you have at least three species, then let time pass.
say.all: This time <em>all {n} groups were found</em>. Over 100 random draws with these settings the average is {a}.
say.some: This time {r} of {n} were found. Missed: <em>{miss}</em>. Over 100 random draws with these settings the average is {a}.
:::

The default history contains three groups. With only 50 letters about {=ch6.l50}% of them are found on average, with 200 about {=ch6.l200}%, and with 1,000 nearly all. More letters average the luck away. But more is not always better. Make line A change six times faster and use the method that assumes equal speeds: even with 1,000 letters only about {=ch6.upfast}% are found, and it gets them wrong with full confidence. The method that allows different speeds finds about {=ch6.njfast}%. **More data cures bad luck. It does not cure a wrong assumption.**

Changing too fast is a problem as well. Set the change to 50% and the same positions are overwritten again and again; with 200 letters only about {=ch6.fastmu}% of groups are found, because the early traces are buried. So ancient splits are studied with slow genes and recent ones with fast genes.

Does it work on real letters? I ran the same “speeds may differ” program on published mitochondrial genes from humans, chimpanzees, bonobos, gorillas, orangutans and gibbons, with a macaque as the reference. Eight genes joined together, about 6,800 letters, gave the tree in Figure 6. Taken one at a time, three of the eight each got one group wrong.

One gene's family tree can also differ from the species tree, since descendants may keep different old versions from the ancestral population by chance. In the ape study above, that pattern showed up on average in about 39.5% of the non-sex chromosomes. Real studies therefore let many genes vote. The model also leaves things out: its letters are already lined up, every position changes at the same pace, and only the number of differences between pairs is used. Real work has to line the letters up first, allow some positions to change faster than others, and mostly relies on probability models. Turning differences into dates also takes fossils or a known mutation rate. One branch of the dinosaurs survived; see [[what-killed-the-dinosaurs#ch1|What Killed the Dinosaurs?, chapter 1]]. {.take}

## How could something as complex as the eye evolve? {#ch7}

::: strings
toc: How the eye could evolve
:::

If every small step works a little better than the last, nobody has to get there in one jump. Half an eye is very useful: knowing which side a shadow comes from beats not knowing. {.law}

Hold your palm flat and light from any side falls on it alike. Cup your hand and the fingers on one side block light from that side, so the palm can tell direction. Make the cup deeper and its mouth smaller, and the patch of world the palm sees gets narrower, which means finer detail.

All these designs are alive today. A limpet's eye does little more than tell light from dark. A nautilus has a pinhole with no lens, open to the sea water. Many snails have a lens that does not quite focus. An octopus forms images as we do. These animals are not one another's ancestors; like the species in chapter 6 they are relatives at the tips of the branches. They show just one thing, that every design along the way is good enough to live with.

::: diagram dg-eyes keys=dg.eyes
cap: Figure 7. Eyes of four living molluscs in cross-section (schematic, not to scale). Gold is the light-sensitive layer, green the lens. They are relatives living side by side, not four stages in a row.
aria: Diagram of four eyes in cross-section: a limpet's shallow cup, a nautilus's pinhole, a snail's unfocused lens, and an octopus's focused lens.
a: Limpet
a2: shallow cup: light or dark
b: Nautilus
b2: pinhole, no lens
c: Many snails
c2: a lens, out of focus
d: Octopus
d2: a lens in focus
:::

::: lab ch7-model
model.title: From a patch of sensitive skin to an eye
model.how: Drag “How far along”. On the left (on top on a phone) is a cross-section; the blue wedge is the piece of sky seen by the deepest light-sensing spot, and narrower means finer detail. On the right is that angle along the whole route. Check whether it ever gets worse. The shapes are my own simplified geometry with straight light rays. They compare coarse with fine and match no particular animal.
model.how2: Now the time. Nilsson and Pelger estimated that the whole route equals 1,829 small steps, each changing some dimension by 1%. The last three sliders set how much can change per generation. They start at the values in the paper: heritability 0.5, and 0.01 each for the strength of selection and the spread between individuals. Move them to see how much the answer depends on them.
ctl.x: How far along
ctl.n: Number of 1% steps
ctl.h: Heritability
ctl.i: Strength of selection
ctl.v: Spread between individuals
stage.flat: flat
stage.cup: sinking
stage.hole: narrowing
stage.lens: focusing
cv.aria: Left, a cross-section of an eye cup with the view of its deepest spot; right, a curve of that viewing angle narrowing step by step
cv.y: angle seen by the deepest spot
read.a: Angle seen by the deepest spot
read.l: Light let in (flat = 100%)
read.p: Change per generation
read.g: Generations needed
say.flat: A flat patch takes light from everywhere. It knows day from night but not where a shadow comes from.
say.cup: The deeper the cup, the more its rim blocks. The deepest spot sees only <em>{a}</em>, so it can begin to tell which side a shadow comes from.
say.hole: The smaller the mouth, the finer the view, now <em>{a}</em>. The price is that only {l} of the light gets in. Without a lens you choose between sharp and bright.
say.lens: A lens gathers spread-out light into a point. The mouth is no smaller and the light is still {l}, but the angle shrinks to <em>{a}</em>.
:::

From {=ch7.a0}° for the flat patch to {=ch7.a1}° for a cup and {=ch7.a2}° for a pinhole, no step goes backwards. A pinhole pays with darkness, since only {=ch7.light}% of the light gets in. That is why the next step helps at once, even if it is only a clear blob that bends light slightly.

How long would it take? In 1994 Nilsson and Pelger cut the route into 1,829 steps of 1%, which taken together are like stretching one length eighty million times over. They used a common value for heritability, 0.5, and deliberately low ones for the strength of selection and the spread between individuals, 0.01 each. Multiply the three and only {=ch7.per}% changes per generation. At that pace it takes about {=ch7.gens} generations. For a small animal with one generation a year that is over 300,000 years, which is short next to the hundreds of millions of years of animal history. Even if change were ten times slower, it would take about 3.6 million generations.

This is often described as a computer simulation of an eye evolving. It was not. It was an estimate: the authors laid out a route and asked how many generations it would take. The writer David Berlinski, a critic of evolutionary theory, pointed this out, and Nilsson agreed that no computer simulation was involved.

The estimate has soft spots of its own. It assumes that inherited variation is topped up for hundreds of thousands of generations, that selection never changes direction, and that altering the eye does no harm elsewhere in the body. Berlinski also complained that the paper does not show how the 1,829 steps were counted. And the route starts from skin that can already sense light. So the work answers whether there was enough time. It does not prove that real eyes took this route, and it says nothing about where the chemistry of light sensing or the nerves came from.

Parts are often old things put to new use. The doubled stretches of chapter 2 supply spare copies, and spares can change jobs. Two of the tiny bones in our own middle ear were once jaw bones in our ancestors.

The geometry here follows only the single deepest spot. It ignores diffraction, the number of light-sensing cells and whether a brain can use the image. “Every step is better” is a property of this route, not a law; some traits may really need drift or a change of job to get across. For which step from lifeless matter to telescopes was the hardest, see [[where-is-everybody#ch7|The Fermi Paradox Explained, chapter 7]]. {.take}

## What is the evidence for evolution? {#ch8}

::: strings
toc: The evidence
:::

Several unrelated lines of evidence point to the same tree: the order of fossils, scars in genes, who lives on islands, and change watched in the laboratory. Any one of them could have contradicted it. {.law}

**Fossils** first. There should be something in between fish and animals with four legs. Neil Shubin and his colleagues did not trust to luck. They chose the rock first: the right age, about 375 million years, the right setting, laid down in fresh water, and not yet searched. They went to Ellesmere Island in Arctic Canada from 1999 on, and in 2004 they found Tiktaalik, a fish with scales and fins that also had wrist-like bones inside the fins and a neck that could move.

Then **scars in genes**. Human chromosome 2 matches two separate chromosomes in the other great apes. The ends of a chromosome carry a special repeated sequence, like the tips of a shoelace. In 1991 researchers found two such tips joined head to head in the middle of our chromosome 2. Further out on the same arm lies a second, disused centromere, the grip by which a chromosome is pulled when cells divide. Join two chromosomes end to end and this is what is left.

::: diagram dg-chr2 keys=dg.chr2
cap: Figure 8. The seam in chromosome 2 (schematic, not to scale). White marks the repeated end sequence, black dots are centromeres, and the open circle is the disused one.
aria: Diagram: two shorter chromosomes with white ends and black centromeres above; below they are joined into one, with a white seam in the middle and one disused centromere.
a: Other great apes: two chromosomes
b: joined end to end
c: the seam: a sequence from chromosome ends
d: a disused centromere
e: Human: one chromosome
:::

There are more scars. Most animals make their own vitamin C. We and many of our primate relatives cannot, because the gene for the last step is broken in us, and the wreck is still there. A broken gene is hard to explain as good design and easy to explain as a family heirloom.

The third line is **islands**. Hawaii is extremely far from any continent, and its only native land mammal is a bat, which can fly. Darwin already pointed out in On the Origin of Species that oceanic islands have almost no frogs and no land mammals that cannot fly, although frogs often thrive once people bring them. So the islands suit them well enough. They could not get there. What does arrive splits up: the Hawaiian honeycreepers descend from finches that probably came from Asia. They began to branch about 5.7 million years ago and became dozens of species with bills of every shape.

Last, change that has been **watched**. In February 1988 Richard Lenski started 12 flasks from one strain of the bacterium E. coli. They have been transferred daily since, with frozen samples kept as a record. By 20,000 generations they grew about 70% faster than their ancestor. In one flask out of 12, by about 31,500 generations, the bacteria had begun to feed on citrate in the presence of oxygen. The experiment later moved to Texas, and by 2025, when it returned to Michigan, it had reached 82,000 generations. It happens in the wild too. After sticklebacks from the sea recolonised Loberg Lake in Alaska, the fully armoured form fell from 96% in 1990 to 11% in 2001.

For each piece alone you could think of another story. The weight comes from their being independent and still agreeing. They should not be overused either. Tiktaalik is a close relative of our ancestors, not necessarily an ancestor itself, and some older footprints may push the story further back. {.take}

## Five common misconceptions about evolution {#ch9}

::: strings
toc: Five misconceptions
:::

Most misunderstandings come from one habit: giving a subject to a process that has none. {.law}

{.qs}
- **“Evolution has a goal and always improves.”** It has no goal. Each generation is shaped only by who left offspring just now, and when conditions change, so does what counts as good. The finches of chapter 1 reversed within a few years. Complex things also become simpler: cave fish have lost their eyes, and tapeworms have lost their gut. The most numerous living things, with the longest history, are still single cells. {#m1}
- **“Individuals try to evolve.”** Individuals grow, learn and build muscle, but none of that rewrites the DNA sequence they pass on. Populations are what evolve. Each bird in chapter 1 had the same beak all its adult life. {#m2}
- **“Survival of the fittest means the strongest survive.”** Herbert Spencer coined the phrase in 1864, and Darwin adopted it only in the fifth edition of On the Origin of Species, in 1869. “Fit” refers only to how many offspring are left in a given place and time. Eating little, cooperating or hiding can all do it. Living long does not count in itself: [[why-we-age#ch3|chapter 3 of Why We Age]] describes genes that pay off in youth, charge for it in old age, and spread anyway. Nor does the phrase tell people how to treat one another. It describes what happens, not what ought to. {#m3}
- **“Evolution is only a theory, and it has been disproved.”** It has not been disproved. In everyday speech a theory is a guess. In science it is an account that explains a great many facts and has stood up to testing, as in the germ theory of disease. That living things share ancestors and that populations change is no longer in dispute among biologists. Headlines about “overturning Darwin” are nearly always about a revised detail, such as a date, a branch or the weight of one force. The next chapter covers what is still argued over. {#m4}
- **“Some species, or some people, are more evolved.”** Everything alive today goes back to the same distant ancestors and has been evolving for the same length of time. That includes all people. A 2002 study compared 377 genetic markers in 52 populations: 93% to 95% of the variation lay between individuals of the same population, and only 3% to 5% between major world regions. The small regional differences are real. They can show roughly where someone's ancestors lived, and they matter for some medical questions. But they change gradually from place to place, differ from gene to gene, do not follow racial lines, and cannot be ranked from low to high. The American Society of Human Genetics and the American Association of Biological Anthropologists have both issued statements on this. {#m5}

There is a quieter one, the belief that every trait must be “for” something. Chapter 4 has shown that some simply drifted in, and others came along with something else. Blood is red because haemoglobin happens to be that colour, not because red is any use.

The percentages in the fifth item depend on the markers and the people sampled, and a classic 1972 study using blood groups and proteins got about 85%. That most variation lies within populations is a stable result. It does not say groups are identical, only that this is not where most of the difference is. {.take}

## What do biologists still disagree about? {#ch10}

::: strings
toc: The frontier: settled and unsettled
:::

Whether evolution happened is not in question. The arguments are about how much each force matters, where one species ends, and a few very ancient turning points. This is the state of things at the end of 2026. {.law}

### On firm ground {#h.est .sub3}

- Living things share ancestors, and the trees drawn from fossils, genes and geography broadly agree (chapters 6 and 8). {#e1}
- Mutations do not foresee needs. Selection and drift act together, and N × s is a good guide to which one wins (chapters 2 to 4). {#e2}
- New species can appear within a human lifetime, especially in plants that double their chromosomes (chapter 5). {#e3}

### Still argued over {#h.open .sub3}

- **How much change is neutral.** Kimura's view survives in revised form. How much of the genome is affected by selection, directly or through its neighbours, is still sharply disputed. {#o1}
- **Whether a species can split without being separated.** There are examples of splitting in one place, but how common it is remains unclear. “Ring species”, chains of populations whose two ends do not interbreed, were once textbook favourites, and several classic cases are now disputed. {#o2}
- **Whether the theory needs extending.** In 2014 Nature asked two teams to debate this. One wanted biases in development, organisms reshaping their surroundings, and inheritance beyond genes placed at the core. The other said all of these are being studied already and need no new framework. Both accept evolution. They disagree about the frame. {#o3}

### Not yet known {#h.unk .sub3}

- **How complex cells arose.** The evidence increasingly points to a partnership between bacteria and a group of archaea called Asgard. In February 2026 a paper in Nature reported that some of the lineages closest to us carry genes for tolerating oxygen or even using it, which makes the partnership easier to picture. The order of events and the details are still unclear. {#k1}
- **Whether evolution can be predicted.** Would a replay give the same result? Lenski's 12 flasks give half an answer. All of them came to grow faster. Only one learned to eat citrate. There is no general rule yet for what is bound to happen and what is luck. {#k2}
- **Why a given trait was selected.** Adults drinking milk show that even for one of the best-studied traits, the reason may have to be rewritten. {#k3}

This chapter will date fastest. I give no figure for the share of neutral change, or for how often species split in one place, because I found none that everyone accepts. {.take}

## How to rewrite “it evolved in order to…” {#ch11}

::: strings
toc: Rewriting “in order to”
:::

Replace “what did it change for?” with three questions. What differences were there? Were they inherited? Who left more offspring, or was it just luck? {.law}

“In order to” is a handy shorthand, and biologists use it among themselves. The trouble starts when a listener takes it literally. Here are some common sentences. Try rewriting each one before reading mine. {#ex0}

{.ex}
- “Giraffes stretched their necks to reach the high leaves.”<br>→ Ancestral necks already varied, and the differences were inherited. Those with slightly longer necks left slightly more offspring, and after many generations the average was longer. Whether the gain was reaching leaves or winning fights needs separate evidence. {#x1}
- “Bacteria develop resistance to fight antibiotics.”<br>→ In a large population a very few bacteria already carried a copying error that made the drug harmless to them. The drug killed the rest. {#x2}
- “Cave fish don't need eyes, so their eyes wasted away.”<br>→ In the dark, a mutation that damages eyes no longer costs offspring, so such mutations can build up by drift. Recent studies suggest that saving the upkeep of an eye was itself an advantage, so selection pushed too. {#x3}
- “Humans have stopped evolving.”<br>→ As long as there are new mutations, and people leave different numbers of children, our genetic make-up keeps changing. Medicine changes which differences matter. It does not switch the process off. {#x4}
- “This species is an evolutionary success.”<br>→ Ask which kind: large numbers, a wide range, or a long history? These can disagree, and all of them only count up to today. {#x5}

When you read that scientists have found a trait “evolved for” some purpose, three things are worth checking. Has anyone measured whether it is inherited? Has anyone compared how many offspring are left with and without it? Has the result been compared with pure luck? If none of these was done, it is still just a good story.

Rewriting makes a sentence precise. It does not make it true. Everything after an arrow above is still a hypothesis that measurement has to settle. And “in order to” is fine for things people make, because there someone really did have a purpose. {.take}

In one sentence: copying always makes mistakes, the mistakes are passed on unequally, and groups that stop mixing collect different ones; you, the tree outside and the bacteria in your gut are tips of the branches that this unplanned process has reached today. {#sum .sum}

::: footer
**Sources.** The numbers in chapter 1 are from P. R. Grant's 1992 review (Bull. B.O.C. Suppl. 112A, from p. 97, Table 1); P. R. and B. R. Grant 2002 (Science 296) compare predictions with measurements over many years. Chapter 2: Jónsson et al. 2017 (Nature 549); Lederberg and Lederberg 1952 (J. Bacteriology 63); world population as estimated by the UN for 2024. Chapter 3: Evershed et al. 2022 (Nature 608). Chapter 4: P. Buri 1956 (Evolution 10), Table 14, copied from the facsimile in lecture slides at the University of Mainz; the second set of 107 bottles as reported by Clendenin et al. 2014 (Dros. Inf. Serv. 97), and the retest from Woodruff and Boulton 2011 (Dros. Inf. Serv. 94); Kimura 1968. Chapter 5: Orr's count as reported in later reviews; the two 2010 tests (Matute et al.; Moyle and Nakazato, both Science 329); Soltis et al. 2022 (Taxon) on goatsbeards; Lamichhaney et al. 2018 (Science 359); Haba et al. 2025 (Science 390). Chapter 6: Yoo et al. 2025 (Nature 641); the US National Center for Science Education on the monkey question; mitochondrial sequences from the US National Center for Biotechnology Information (NCBI), with accession numbers in the tests directory. Chapter 7: for Nilsson and Pelger 1994 (Proc. R. Soc. B 256) I read only the abstract, and took the step and generation counts and the three settings from long quotations of the paper by two critics, one of them David Berlinski (Commentary, 2003); Nilsson 2013 (Visual Neuroscience 30). Chapter 8: IJdo et al. 1991 (PNAS 88); the University of California Museum of Paleontology on Tiktaalik; a 2018 paper on citrate use; Bell et al. 2004 (Evolution 58) on sticklebacks; Lerner et al. 2011 (Current Biology 21) on honeycreepers. Chapter 9: the Darwin Correspondence Project; Rosenberg et al. 2002 (Science 298); Lewontin 1972; the 2018 statement of the American Society of Human Genetics; the AABA Statement on Race and Racism. Chapter 10: Laland et al. and Wray et al. 2014 (Nature 514); a 2026 Nature paper on Asgard archaea and oxygen. Facts about elephant seals, the apple fly, the Hawaiian bat and vitamin C were checked on Wikipedia or university pages. BRIEF.md in this page's directory lists every address and how much of each source was read.

**Models.** Chapter 1: 240 individuals whose chance of parenthood rises exponentially with size; a child gets the average of its parents' heritable parts plus random reshuffling. Chapters 3 and 4: Wright–Fisher sampling, with fixation chances and times solved from linear equations. Chapter 5: family histories of two groups of 50 genomes, with exact average differences from a recurrence. Chapter 6: letters change by the Jukes–Cantor rule, and trees are rebuilt by average linkage or neighbour joining. Chapter 7: straight-ray geometry, and ln(1.01) × steps ÷ change per generation. Any setting without a stated source is this page's own.

Written with Claude Code (claude-opus-5-6); the same model wrote the Chinese and English editions.
:::

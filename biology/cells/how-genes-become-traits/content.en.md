---
lang: en
title: Gene Expression Explained: How Genes Become Traits
desc: How do genes determine traits? Translate real DNA by hand, then see gene expression, polygenic traits, how much of height is genetic, and what risk scores mean.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.cm: {v} cm
u.life: {v} lifetimes
na: —
:::

# How Genes Become Traits {#hero}

::: strings
kicker: Biology · Genetics · A hands-on essay
:::

Nearly every cell in your body has the same DNA. Why do they look so different?<br>And why has nobody found “the height gene”? {.sub}

A gene is a stretch of DNA that says how to make something. The cell copies it into RNA, usually builds a protein from the RNA, and the protein does a job. How much of the job gets done, and how well, shows up in the end as something you can see or measure: a **trait**. Two things on this road are often left out. First, a cell does not read all its genes. **Which ones it reads, when, and how much is called gene expression**, and it is what separates skin from liver. Second, one gene for one trait is the exception. A trait like height is set by more than ten thousand tiny DNA differences together with food, illness and luck, which is why there is no single height gene to find. {.lead}

An AI wrote this essay. Every model here is a small toy whose numbers are computed by code on the page, and where a setting is my own choice the page says so on the spot. How DNA is copied, and how it is read three letters at a time, is shown step by step in [[dna-replication|DNA Replication and Translation]]. How parents' genes are dealt out to children is in [[genetics-probability|Genetics & Probability]]. Diseases appear here only to explain how things work. None of this is medical advice. {.note}

## How do genes determine traits? From DNA to RNA to protein {#ch1}

::: strings
toc: From DNA to a trait
:::

DNA is copied into RNA, every three letters of RNA call for one amino acid, the amino acids form a protein, and what the protein can do shows up as a trait. Changing one letter may do nothing at all, or it may change a life. {.law}

Let's take a real gene and translate it by hand. Haemoglobin is the protein in red blood cells that carries oxygen, and half of it comes from a gene called *HBB*. Here are the first 27 letters of its coding part, written as the strand the cell reads, the **template strand**:

TAC CAC GTA GAC TGA GGA CTC CTC TTC {#hand .seq}

**Step one: copy it into RNA.** Pair the letters one by one: A calls for U, T for A, G for C, and C for G. TAC becomes AUG, and CAC becomes GUG. **Step two: look up each word.** This stretch needs only eight: AUG methionine, GUG valine, CAU histidine, CUG leucine, ACU threonine, CCU proline, GAG glutamic acid, AAG lysine. Write it out on paper, then check yourself against Figure 1.

Now change the seventh group from CTC to CAC, just the middle letter. The RNA goes from GAG to GUG, and glutamic acid is swapped for valine.

::: diagram dg-hand keys=dg.hand
cap: Figure 1. The nine groups translated. Red shows group 7 after one letter is changed. The letters come from the human *HBB* reference sequence at the US National Center for Biotechnology Information (NCBI).
aria: Table of nine rows, each with three template letters, three RNA letters and the matching amino acid; an extra red row shows group seven after the change.
h1: Template
h2: RNA
h3: Amino acid
m: methionine
v: valine
h: histidine
l: leucine
t: threonine
p: proline
e: glutamic acid
k: lysine
x: After changing one letter
:::

That is the letter behind sickle cell disease. Glutamic acid likes water and valine does not. With the swap, haemoglobin molecules stick to one another when oxygen runs low, line up into stiff rods, and push a round red cell into the shape of a sickle. ([[why-atoms-stick-together#ch9|How molecules stick together]] explains why a protein's shape matters so much.) Stiff cells break easily and jam small blood vessels, which leads to anaemia and attacks of pain. From one letter to an illness, every step is in view.

::: lab ch1-model
model.title: Change one letter, see what follows
model.how: Use the slider to choose a letter, then pick a new one. You are editing the coding strand, the one that reads like the RNA and is the mirror partner of the template. The original is on top, your version below, and the group that changed is red. It opens on the sickle-cell letter. Next try changing letter 21 to A, then letter 19 to T.
ctl.p: Which letter
ctl.x: Change it to
btn.s: The sickle-cell letter
btn.r: Undo
cv.aria: Two rows of nine letter groups with their amino acids, the original above and the edited version below, with the changed group in red
cv.a: Original: coding strand, RNA, amino acid
cv.b: After the change
read.c: RNA for this group
read.a: Amino acid
read.k: Kind of change
read.n: Of 81 possible changes, this kind
kind.none: none yet
kind.silent: no effect
kind.swap: one swapped
kind.stop: stops early
kind.start: start lost
say.none: This is the normal beginning: <em>{p}</em>. Pick a letter and change it.
say.silent: The word is spelled differently, but the amino acid is <em>the same</em>. Several words can mean one amino acid, so this change never reaches the protein.
say.swap: Amino acid {i} went from {a} to <em>{b}</em>. How much that matters depends on what this spot does in the protein. The letters alone cannot tell you.
say.sickle: Amino acid {i} went from {a} to <em>{b}</em>. This is the change behind sickle cell disease.
say.stop: Group {i} now means “<em>stop here</em>”. Nothing after it is built, and only a stub is left.
say.start: The first group is the signal to begin. Without it, building <em>cannot start here</em>. The cell may begin somewhere further on, or not at all.
:::

Each of these 27 letters can be changed to three others, 81 changes in all. Of those, {=ch1.silent} leave the amino acid as it was, {=ch1.swap} swap one amino acid, {=ch1.stop} end the protein early, and {=ch1.start} spoil the start. **One wrong letter is one wrong letter, but the results are worlds apart.**

People with one copy of the sickle version have about 60% normal haemoglobin and 40% sickle haemoglobin. They usually have no symptoms, and they are less likely to get severe malaria. People with two copies have the disease. So can people with one copy whose other *HBB* gene carries a different change. How severe it is varies a great deal from person to person. The same letter shows up as a different trait depending on its partner and its surroundings.

Real genes are far longer than this, and pieces are cut out of the middle of the RNA before it is used. The first amino acid is also usually removed, so medical texts often call this spot position 6. And some genes make an RNA that does a job by itself, with no protein at all. {.take}

## What is gene expression, and why do cells with the same DNA look different? {#ch2}

::: strings
toc: Same DNA, different cells
:::

Every cell has the same book and opens it at different pages. Which genes are read, and how many times, makes a cell skin or liver. That is gene expression. {.law}

Imagine a kitchen where every cook has the same recipe book. One only ever opens the pages on salads, another only the pages on noodles. What leaves their counters is completely different, though not one word in the books differs.

::: diagram dg-cells keys=dg.cells
cap: Figure 2. The same six genes, read differently by three kinds of cell (schematic; the bar heights are not measurements). Everyone reads the first one, because every cell needs energy.
aria: Diagram of three cells, each with six bars showing how much six genes are read; the tall bars are in different places for blood, skin and liver, while the first bar is the same in all.
a: Cell about to become a red blood cell
b: Skin cell
c: Liver cell
g1: energy supply
g2: haemoglobin
g3: keratin
g4: albumin
:::

The differences can be extreme. A study that measured RNA in dozens of human tissues found that in blood just three haemoglobin genes make up more than 60% of everything copied. The Human Protein Atlas, a public database, lists 20,162 genes that make proteins. For 3,150 of them, one tissue makes at least four times as much RNA as any other. Many other genes are read almost everywhere. They look after basics such as energy and repairs.

How do we know that the unread pages have not been torn out? The most direct answer is Dolly the sheep, born in 1996. Her genetic material came from an udder cell of an adult ewe. That cell had long done nothing but udder work, and the instructions for a whole sheep were still inside.

A calico cat wears the same lesson on its coat. Female cats have two X chromosomes, and early in development each cell shuts one of them down at random. All its descendants keep the same one shut. If one X carries the orange version and the other does not, the cat ends up with orange patches and black patches. **Two neighbouring patches have the same DNA. They differ in which copy is switched off.** In 2025 two research groups finally found the orange change: about five thousand letters are missing from the X chromosome, and as a result a gene is switched on in pigment cells where it should be off. Orange is not a broken protein. It is a changed switch.

“The same DNA in every cell” is a very good approximation with exceptions. Mature red blood cells throw out their whole nucleus. Immune cells that make antibodies cut and rejoin their own DNA. And cells pick up a few new copying errors as they divide. For how each new cell gets a full set of DNA, see [[how-cells-divide#ch3|What Is Mitosis?, chapter 3]]. {.take}

## How are genes turned on and off? {#ch3}

::: strings
toc: How genes switch on and off
:::

Beside a gene are stretches of DNA that work like handles. Proteins grip them and either block copying or call it in. Two genes that hold each other down make a switch that remembers. {.law}

The first such switch to be understood was in the bacterium E. coli. It prefers to eat glucose, and lactose is its second choice. The genes for digesting lactose are normally blocked by a protein called a **repressor**. When lactose turns up, the repressor lets go. If glucose has also run out, a second protein, an **activator**, helps things along and copying runs at full speed. Two conditions give four cases, and only “lactose but no glucose” gets full power. François Jacob and Jacques Monod set out the logic of this kind of control in a paper in 1961, and later shared a Nobel Prize.

Human switches can sit a long way off. As babies we can all digest the lactose in milk. Most mammals shut that gene down after weaning, but some people keep it on for life. In 2002 researchers in Finland found that the letter that matched this best was not in the lactase gene itself. It was about 14,000 letters in front of it. **The protein is exactly the same. What changed is when production stops.**

::: diagram dg-lct keys=dg.lct
cap: Figure 3. The lactase gene and a switch far away from it (schematic, not to scale). DNA can bend, so a distant handle can touch the start of a gene.
aria: Diagram: a line of DNA with a gold switch on the left and a blue lactase gene on the right, about fourteen thousand letters apart; below, what happens when the letter is C and when it is T.
sw: switch
gene: lactase gene
dist: about 14,000 letters
c: Letter C: slowly shuts down after weaning
t: Letter T: still on in adult life
:::

One puzzle is left. A skin cell divides into more skin cells, yet the signal that first told it to become skin is long gone. How does it remember? In 2000 three researchers built the simplest possible memory into E. coli: two genes, each making a protein that shuts the other one off. Whichever gets ahead stays ahead.

::: lab ch3-model
model.title: Two genes that hold each other down
model.how: The gold and blue lines are the amounts of two proteins, with blue ahead at first. In the grey bands a short signal arrives. The first disables the blue protein and the second disables the gold one. Watch whether the new state lasts after the signal is gone. Look at the default, then drag “teamwork” down to 1, then make the signal shorter.
model.note: The equations are from the 2000 paper. Making both sides identical, and the timing of the two signals, are my settings. Time is counted in protein lifetimes, meaning how quickly a protein is diluted or broken down.
ctl.a: Strength of a gene when fully on
ctl.n: Teamwork (how many proteins must grip together)
ctl.l: Length of the signal
cv.aria: Line chart with time across; two lines show the amounts of two proteins, and two grey bands mark the signals
cv.x: time (protein lifetimes)
cv.y: amount of protein
cv.u: gold protein
cv.v: blue protein
cv.s: signal
read.need: Strength needed for memory
read.len: Signal must last at least
read.mid: Gold / blue after signal 1
read.end: Gold / blue after signal 2
never: none is enough
say.keep: The signal is long gone and the state <em>is still there</em>. These two genes remember what happened. The second signal flips them back.
say.short: The switch works, but the signal is <em>too short</em>. It ended before the blue protein had faded, and everything sprang back. It has to last at least {l}.
say.weak: Once the signal ends, both sides <em>drift back to the middle</em>. With this much teamwork, the strength must be above {m} for the state to last.
say.noco: With teamwork at 1 there is <em>no memory</em>, however strong the genes are. When a single protein can grip alone, the blocking is too gentle, and the two sides always find a draw.
:::

In the default setting the signal is brief and the state stays. With teamwork of 2, the strength must be above {=ch3.n2} to give a memory. With 3, {=ch3.n3} is enough. With 1, nothing is. The two genes in the real experiment were not equal. When I put the authors' own values into the same equations, the amount of inducer needed to flip the switch comes out at about {=ch3.iptg} micromolar, close to the 40 they saw in their experiment. They gave the signal for 6 hours, took it away, and the bacteria held their state for another 22 hours, which was as long as anyone measured.

Switches can also be used as treatment. In late 2023 the United States approved a gene therapy for sickle cell disease that does not repair the wrong letter from chapter 1. It breaks the switch of another gene, one whose job is to shut off the haemoglobin we use before birth. With that gene quiet, the fetal haemoglobin starts up again and fills the gap. In one trial, 29 of the 30 people followed for long enough had no severe pain crisis for at least 12 months.

In a real cell the switches form a web of dozens or hundreds of proteins, and they jitter at random, so now and then a cell flips by itself. The model also leaves out how DNA is wound up and chemically marked. Chapter 8 comes to the marks. For what happens to lactose that isn’t split when lactase is short, see [[how-digestion-works#ch6|How Does Digestion Work?, chapter 6]]. {.take}

## Is eye colour controlled by one gene? What about tongue rolling? {#ch4}

::: strings
toc: One gene, one trait: the exception
:::

Traits set by a single gene exist, but there are not many of them. The favourite school examples, tongue rolling, earlobes and eye colour, all turn out not to be. {.law}

Here is one where a single gene does decide: whether your earwax is wet or dry. In 2006 researchers in Japan traced it to one letter in the *ABCC11* gene. Two copies of A give dry wax, and even one G makes it wet. Many inherited diseases also come mainly from one gene. A 2021 count listed more than 6,800 conditions whose molecular cause was known, most of them rare. Where the 3 : 1 ratio in such cases comes from is drawn out in [[genetics-probability#step1|Genetics & Probability: the Punnett square]].

These are the examples that keep being taught and are wrong.

{.ex}
- **Tongue rolling.** If rolling were dominant, two parents who can't roll should never have a child who can. In a survey published in 1951, such couples had 140 children, and 48 of them could. In 1952 someone checked 33 pairs of identical twins. In 7 pairs, one could and the other couldn't. Genes probably play some part, but it is not a one-gene trait. {#y1}
- **Earlobes.** They vary smoothly from attached to free, not in two types. A 2017 study of more than 70,000 people found 49 places in the DNA linked to them. {#y2}
- **Eye colour.** One place has an unusually large effect, which is why the one-gene story sounds right. But a 2021 study of almost 193,000 people found 61 regions. In family records published in 1918, 26 of the 223 children of two blue-eyed parents were listed as brown-eyed. The author warned that some parents' eyes may have been misjudged. **So an eye colour that doesn't fit the textbook square does not show that a child has a different parent.** {#y3}

Even when only two genes are involved, they may not mind their own business. Labradors come in black, chocolate and yellow. One gene decides whether the pigment is black or brown. Another decides whether that pigment gets into the hair. If the second one is broken, whatever the first one says is never seen, and the dog is yellow.

::: diagram dg-lab keys=dg.lab
cap: Figure 4. Two black dogs that both carry the hidden versions (BbEe) have puppies: 16 equally likely combinations. Every square with two copies of e is yellow, whatever B says.
aria: Four by four grid with nine black, three brown and four yellow squares; the yellow ones are all the squares with two copies of e.
a: black
b: chocolate
c: yellow
sum: 9 : 3 : 4
:::

Two independent genes with a dominant version each would normally give 9 : 3 : 3 : 1. Here the last two groups look the same, so it becomes 9 : 3 : 4. When one gene hides what another is doing, it is called **epistasis**. A yellow dog's nose gives the secret away: a black nose means it carries B, and a brown nose means it doesn't.

Even one-gene traits have loose edges. Two people with the same change can be affected very differently, because other genes and the environment have their say too. The old family surveys sorted people roughly, and eye colour can change with age. They show that the one-gene story fails, and not much more. {.take}

## What is a polygenic trait, and why is height a bell curve? {#ch5}

::: strings
toc: Small effects make a bell curve
:::

Each gene gives a small nudge up or down. Add up many small nudges and most people land in the middle, with fewer and fewer towards the ends. {.law}

If one gene decided height, people would come in a few sizes, like pea plants. When you measure them, you get a smooth hill instead. In the early twentieth century this made some people doubt that Mendel's rules applied to humans. In 1918 Ronald Fisher showed that there was no conflict. Each gene can follow Mendel's rules exactly, and if there are enough of them the total is smooth. A trait built this way is called **polygenic**.

It works like [[binomial-normal#step3|the ball on the pegboard]]. At every row of pegs the ball steps left or right, and the more rows there are, the more the piles look like a bell. Here each gene gives you 0, 1 or 2 copies of the “slightly taller” version, which is two rows of pegs. The environment then sands off the corners.

::: lab ch5-model
model.title: Build a curve out of small nudges
model.how: Gold is the population, and the grey line is a bell with the same average and the same width. Begin with 1 gene and add more, one step at a time. Then press “200 children of one couple”. The blue bars are the children, and the two triangles are the genetic part of the parents' heights.
model.note: Every gene having the same effect, both versions being equally common, an average of 170 cm and a spread of 6.5 cm are my settings. In twin studies the standard deviation among adults of one sex is mostly between 5.5 and 7.5 cm.
ctl.n: Number of genes
ctl.e: Share of the differences due to environment
btn.fam: 200 children of one couple
btn.off: Population only
cv.aria: Bar chart with height across: gold bars for the population, a grey bell curve, and blue bars for the children of one couple
cv.x: height (cm)
cv.a: population
cv.b: bell curve
cv.c: one couple's children
read.k: Possible genetic values
read.g: Largest gap from the bell (share of its peak)
read.m: Parents' average / children's average
read.r: Shortest to tallest child
say.few: Number of genes: {n}. That allows only <em>{k} genetic values</em>, and you can still see the steps.
say.many: Number of genes: {n}. Possible genetic values: {k}. The result is <em>hard to tell from a bell</em>. The largest gap is {g} of the peak.
say.zero: With no environment to smooth things out, the curve is a row of <em>spikes</em>: {k} values and nothing in between.
say.fam: Same two parents. The children's genetic values centre near {m}, yet they range from <em>{a}</em> to <em>{b}</em>. Each child drew a different half.
:::

With the environment at 20%, one gene misses the bell by {=ch5.g1}% of its peak. Five genes miss it by only {=ch5.g5}%. So **a bell curve tells you that there are many causes. It cannot tell you how many.**

Now look at one family. For a trait built from many genes, children of the same couple still differ in their genetic values by {=ch5.fam}% as much, on average, as the whole population does. [[meiosis#step2|Meiosis]] reshuffles the deck every time. So brothers and sisters who look nothing alike are normal, and parents cannot work out a particular child's height from their own. The children's average falls near the average of the parents' genetic values. But the parents' actual heights also include a share of environment and luck, and that is not passed on, so very tall parents tend to have children who are tall, but less so than they are.

Real height genes have large and small effects and common and rare versions, and people do not choose partners at random. Men and women have to be looked at separately, or the hill gets too wide. {.take}

## What is a GWAS, and what can it find? {#ch6}

::: strings
toc: What a genome-wide study finds
:::

Line up the DNA of hundreds of thousands of people and check, place by place, which letters change along with a trait. It finds places, not causes. And because it makes so many tries, the bar has to be very high. {.law}

If ten thousand students each guess twenty coin flips, a few will do amazingly well, and it won't be skill. A **genome-wide association study**, or GWAS, has the same problem. It tests millions of places, and any one of them could match by chance.

So the field uses a bar of 5 in 100 million. A 2008 estimate put the common variation in the genomes of people of European ancestry at about one million independent tests, and 0.05 divided by a million is exactly that. [[numbers-lie#c4|Chapter 4 of How Numbers Lie]] makes the same point with green jelly beans.

::: lab ch6-model
model.title: Set the bar yourself
model.how: There are ten thousand places, and 400 of them really matter. Together those explain 40% of the differences. Each dot is a place, and higher means harder to explain by chance. Gold dots are real. Red dots above the line are false. Look at the default, then loosen the bar to 0.05, then raise the number of people to 100,000.
model.note: Ten thousand places, 400 real ones, 40%, and the size of each effect are my settings. Real studies deal with far more. The default bar of 5 in a million is 0.05 divided by the ten thousand tests made here. Real studies make many more tests, which is why they need 5 in 100 million. A place “holds up” if the new group shows an effect in the same direction with chance below 0.05, which is my rule too.
ctl.n: People in the study
ctl.p: The bar (chance must be below)
btn.new: Repeat with new people
cv.aria: Scatter plot: ten thousand places across, how unlikely a chance match is going up; a dashed line is the bar, gold dots are real effects, red dots are false ones
cv.x: place in the genome
cv.y: higher = less likely to be chance
cv.t: bar
cv.r: real, found
cv.f: false
cv.m: real, missed
read.h: Real places found
read.f: False ones let in
read.c: Differences they explain
read.w: Effects overstated
read.a: Hold up in a new group
times: {v} times
say.loose: The bar is too loose. There are {f} false hits mixed in, and <em>you cannot tell which they are</em>. Repeat the study with new people and only {f2} of the false ones hold up. That is why studies are repeated.
say.few: Almost everything above the line is real, but that is only <em>{h}</em> of the 400. The rest are not absent. Their effects are too small for this many people.
say.none: Nothing was found. All 400 real places are there. There are just <em>too few people</em> to see them.
say.many: <em>{h}</em> places were found, and they explain {c} of the differences, close to the full 40%. From here on, more people only add places with tiny effects.
:::

With the bar at 0.05, about {=ch6.fake} false places can be expected to slip in. Hold it at the default 5 in a million (0.05 divided by ten thousand tests), and a study of ten thousand people finds {=ch6.h1} of the 400 on average, while one of a hundred thousand finds {=ch6.h2}. In small studies, the places that do clear the bar also look stronger than they are, because a bit of luck helped them over.

Real research on height went exactly this way. In 2022 a study of 5.4 million people found 12,111 separate places, spread over about a fifth of the genome. Together they explain 40% of the differences in height among people of European ancestry. That answers the question at the top of this page. **It is not that there is no gene for height. There are too many.**

Finding a place is not the same as finding a gene. Neighbouring stretches of DNA are usually inherited together, so a letter that clears the bar may only be a signpost for something close by. Many of these places are not in genes at all but in switches. In 2007 a place linked to body weight was found inside a gene called *FTO*, which became famous for it. A 2015 study then found that the letter there works the switch of two other genes further away.

::: diagram dg-sign keys=dg.sign
cap: Figure 5. A signpost and what it points to (schematic). The gold letter is the one that was tested, and it is always inherited together with the red one. The red one is a switch, and what it controls is the blue gene further off.
aria: Diagram of a stretch of DNA with a gold tested letter and a red working letter side by side, and an arc from the red one to a distant blue gene.
a: the letter that was tested
b: the one that does the work
c: the gene it controls
d: always inherited together
:::

A match can also come from somewhere else entirely. A well-known joke says that if you look for a “chopsticks gene” in a big city, you will find one. People who use chopsticks and people who don't tend to have ancestors from different places, and many letters differ in frequency between those places. Researchers correct for ancestry, and they also compare brothers and sisters. A 2022 study of 178,000 siblings found that for height and several other traits, the effects inside families are somewhat smaller than those in the general population. [[how-we-know-what-causes-what|Getting from correlation to cause]] has an essay of its own.

In my model every place is independent, while real ones come in linked strings. The model also assumes that effects simply add up. {.take}

## What does heritability mean, and how much of height is genetic? {#ch7}

::: strings
toc: What heritability does and doesn't say
:::

Heritability says how much of the difference between people, in this group and this environment, comes from differences in their genes. It does not say how much of you is genetic. {.law}

Here is the exact definition. Take all the variation in a trait within a group, measured as variance, and call it 100%. The share that comes from the added-up effects of genes is the **heritability**, written *h²*. If genes are the only reason relatives are alike, it is also the slope you get when you plot children against the average of their parents. It is the same number that [[how-evolution-works#ch1|How Evolution Works, chapter 1]] uses to predict the next generation. If you also count the ways genes interact with each other, the result is called broad-sense heritability.

It is a fraction, and both its top and its bottom can change. So there are four things it does **not** say.

{.qs}
- **It is not “how genetic you are”.** If you are 170 cm tall, you cannot give 136 of them to your genes and 34 to your meals. How much of a rectangle's area comes from its length and how much from its width? For one rectangle the question has no answer. For a pile of rectangles, you can ask which of the two accounts for most of the differences. {#n1}
- **It is not fixed.** The more alike everyone's environment is, the more the remaining differences come from genes, and the higher the heritability. Make environments less equal and it falls, without a single gene changing. {#n2}
- **It does not mean “can't be changed”.** Phenylketonuria comes mainly from one gene. Left alone, it causes permanent intellectual disability. When it is found at birth and the baby is put on a diet low in phenylalanine straight away, the worst effects are avoided. South Korean women became about 20 cm taller on average within a century, far too quickly for their genes to have changed that much. For what makes a whole generation taller, see [[why-people-are-taller-than-before#ch4|Why Are People Taller Than in the Past?, chapter 4]]. {#n3}
- **It does not explain differences between groups.** See Figure 6. {#n4}

::: diagram dg-pots keys=dg.pots
cap: Figure 6. One bag of seeds, split by chance between two pots (schematic). Within each pot the soil is even, so differences in height come entirely from the seeds and heritability is 100%. The difference between the two averages comes entirely from the soil. The number for inside a pot says nothing about the gap between pots.
aria: Diagram of two pots: taller plants in good soil on the left, shorter ones in poor soil on the right; both have tall and short plants, and dashed lines mark each average.
a: good soil
b: poor soil
c: Within a pot: all from the seeds
d: Between pots: all from the soil
:::

How is it measured? The classic way is to compare twins. Identical twins have almost exactly the same DNA. Fraternal twins share half on average. Both kinds grow up in one home. How much more alike the identical ones are gives away how much genes matter. The same method is used on children's tempers in [[why-children-melt-down#ch6|Chapter 6 of Why Small Children Melt Down]].

::: lab ch7-model
model.title: Measure heritability with twins
model.how: Each dot is a pair of twins, with one twin's height across and the other's up. The closer to the diagonal, the more alike they are. Drag “other differences” from 2.5 to 6 and see what happens to heritability. Then tick “everyone grows 10 cm taller”. Finally tick the last box and see how the estimate goes wrong.
model.note: I chose the default values of the three sliders so that the results fall near those commonly reported in twin studies.
ctl.a: Differences due to genes
ctl.c: Differences due to the home
ctl.e: Other differences (food, illness, luck, measuring error)
ctl.lift: Everyone grows 10 cm taller
ctl.x: Identical twins are also raised more alike
cv.aria: Two scatter plots, identical twins on the left and fraternal twins on the right, with the heights of the two twins in each pair on the axes
cv.mz: identical
cv.dz: fraternal
cv.x: one twin's height (cm)
read.h: True heritability
read.e: What the twin method says
read.m: Identical twins' similarity
read.d: Fraternal twins' similarity
read.a: Average height
read.s: Standard deviation
say.base: Take the similarity of identical twins, subtract that of fraternal twins and double it: <em>{e}</em>, exactly the true value. The differences due to genes are fixed at {a} cm.
say.low: The differences due to genes are still {a} cm and have not moved, yet heritability is <em>{h}</em>. It is the bottom of the fraction that changed.
say.lift: Everyone is 10 cm taller and heritability <em>has not moved</em>. High heritability does not mean that the environment is powerless.
say.bias: Identical twins are now more alike for another reason. The method credits that to genes as well and says <em>{e}</em>, when the truth is {h}.
say.zero: Genes cause no differences here, so heritability is 0. That is not the same as genes not being involved. Nearly everyone has two hands, for example.
:::

With the default settings heritability is {=ch7.h}%. Stretch the other differences from 2.5 cm to 6 cm and it drops to {=ch7.low}%, although the genetic part has not moved at all. Tick the last box and the twin method reports {=ch7.bias}%, ten points above the truth.

So how much of height is genetic? The figures in the news are far apart because they answer different questions.

::: diagram dg-steps keys=dg.steps
cap: Figure 7. One trait, five ways of measuring it (to scale). The first four ask how much genetic differences account for in total. The last asks how much is explained by the places found so far. The fourth is designed to keep the family environment out, and its data come from Iceland.
aria: Five bars: British relatives eighty-eight per cent, male twins sixty-nine to eighty-four, whole DNA sequences seventy-one, the Icelandic relatives method fifty-five, places found so far forty.
a: Relatives, Britain, 2025
b: Twins, men, 2016
c: Reading all the DNA, 2025
d: Relatives, Iceland, 2018
e: Places found so far, 2022
:::

A pooled analysis of more than 140,000 twin pairs put it between 69% and 84% for men born in different periods, and between 53% and 78% for women. Methods that read DNA directly gave much less at first, and the gap became known as the **missing heritability**. A study published in late 2025 read the complete genomes of almost 350,000 people. For height it arrived at 71%, while an estimate from relatives in the same data gave 88%. So for height, reading the DNA recovers about four fifths of what relatives suggest. Averaged over 34 traits it recovers about 88%, which matches the other 88% only by coincidence. Some of what is still missing may sit in very rare letters that were not counted. Some may be that estimates from relatives also pick up things such as a shared home, and were too high to begin with.

The twin method also assumes that parents pair up at random and that genetic effects simply add. When that is not so, the estimate can be off in either direction. Every percentage in this chapter belongs to the group that was studied, at the time it was studied. For how greyness came out as 90% inherited in one study and 27% in another, see [[why-hair-turns-grey#ch8|Why Does Hair Turn Grey?, chapter 8]]. {.take}

## Can your environment change your genes? Is epigenetics inherited? {#ch8}

::: strings
toc: Environment and epigenetics
:::

The environment seldom changes the letters, but it often changes which genes are read. Those marks can stay with a cell for life. In humans, there is so far no solid evidence that they are handed down through the generations. {.law}

The coat of a Siamese cat is really a map of temperature. One of its pigment enzymes has a change that leaves it almost idle at body temperature, and it works only where things are cooler. Ears, face, paws and tail are cooler than the body, so they turn dark. The warm body stays pale. **It is one cat with one set of DNA, and the cool parts are one colour and the warm parts another.** Is its coat decided by genes or by the environment? Both answers are right, and neither is complete.

::: diagram dg-cat keys=dg.cat
cap: Figure 8. One gene, two versions of an enzyme, and what temperature does to each (schematic; the curves are not measurements). The usual version works everywhere. The Siamese version works only in the cool.
aria: Diagram with temperature across from cool to warm and pigment up; the grey line stays high, while the gold line is high in the cool and falls close to nothing at body temperature.
x: skin temperature
y: pigment
a: usual version
b: Siamese version
c: ears and paws
d: body
:::

Honeybees go further. A queen and a worker can come from genetically identical larvae, and what sets them apart is whether they keep being fed royal jelly. In 2008 researchers turned down an enzyme in the larvae that attaches chemical marks to DNA. Most of those larvae became queens without the royal treatment.

Marks like these are what **epigenetics** is about. The letters stay the same, but small chemical groups are added to them, or to the proteins the DNA is wound around, and make some genes easier or harder to read. They help keep one X shut in the calico cat of chapter 2. The marks can be copied when a cell divides, which is part of why skin stays skin.

Within a human life, the environment does leave traces. In the winter of 1944–45 there was a famine in the Netherlands. Six decades later, people who had been conceived during it had fewer marks, on average, on a gene called *IGF2* than their brothers or sisters of the same sex who had not been exposed. The difference was found only in those exposed around the time of conception.

Many articles jump from here to “your grandparents' trauma is written in your genes”. For now that jump doesn't land, for three reasons.

{.ex}
- **Most marks are wiped.** After fertilisation an embryo clears most of them and writes its own, and so do the cells that make sperm and eggs. A few places escape, but not many. {#w1}
- **A pregnancy holds three generations in one body.** When a mother starves, the child inside her is exposed directly, and so are the cells in that child that will one day become eggs or sperm. A change in the grandchildren need not mean that a mark was passed on. {#w2}
- **Families share more than marks.** DNA, meals, homes and habits all carry over from one generation to the next. A 2018 commentary on exactly this question concluded that ruling them out in humans is extremely hard and that the case has not been made. {#w3}

There are good examples of marks being passed on in plants, roundworms and fruit flies. So the accurate version is that some living things do it, and in humans it has not been shown.

“Not shown” is not “shown to be false”. The Dutch study compares averages, the difference was small, and the marks were measured only once, sixty years on. It looked at people who had been in the womb during the famine, not at their children, and it cannot tell any one person about their health. The bee experiment altered one enzyme. It shows that the marks are involved, not that they are the only cause. {.take}

## Are genetic tests accurate? What a polygenic risk score means {#ch9}

::: strings
toc: Genetic tests and risk scores
:::

A test for a single known change can give a clear answer. A risk score only moves you a little way up or down. Used on people whose ancestry differs from that of the original study, it is less accurate still. {.law}

“Genetic test” covers several things. Looking for one known single-gene change means asking what one letter is. Even when the change is there, for many diseases it raises the chance without making the disease certain. When it is not there, that speaks only for the places that were checked. A **polygenic risk score** takes the many places found as in chapter 6, weights each by its effect, and adds them into one number. A forecast that says “rain is more likely than usual for the time of year” is different from “it will rain today”. A risk score is the first kind.

A study from 2018 used coronary artery disease as an example. Among nearly 290,000 volunteers in Britain, 3.0% had it. The researchers lined people up by score and cut the line into a hundred groups. In the lowest group 0.8% had the disease, and in the highest 11.1%. A more than tenfold difference is impressive. Now turn it round: **even in the highest group, almost nine in ten did not have it.**

::: lab ch9-model
model.title: How far can a score move you?
model.how: The blue line is the chance of having the disease at each rank, and the dashed line is the average. Move the rank and see how many of 100 people at that rank have the disease. Then drag “how good the score is” down to about a fifth of its default.
model.note: The model assumes that the tendency to get the disease is spread like a bell and that people beyond a certain line have it. The default accuracy is fitted: I worked it back from the 11.1% in the top group and used no other figure. It cannot be used to work out any real person's risk.
ctl.p: Rank of the score (higher than what % of people)
ctl.r: How good the score is (share of the tendency explained)
ctl.k: Share of people with the disease
cv.aria: On the left a curve with rank across and chance of disease up; on the right a hundred dots, with people who have the disease in red
cv.x: rank of the score
cv.y: chance of disease
cv.avg: average
cv.dots: 100 people at this rank
read.r: Chance at this rank
read.x: Compared with average
read.t: Share of all cases in the top tenth
read.a: Chance that a random patient outranks a random healthy person
times: {v} times
few: fewer than 1
say.high: That is <em>{x}</em> times the average, which sounds alarming. Counted in people: out of 100 like this, about <em>{n}</em> have the disease and about {m} don't.
say.mid: Not far from average: out of 100 people like this, about <em>{n}</em> have the disease. This is the kind of result most people get.
say.low: Below average, but <em>not zero</em>: out of 100 people like this, about {n} have the disease.
say.flat: This score <em>says very little</em>. From the lowest rank to the highest, the chance only goes from {a} to {b}.
:::

The model takes one number from the study, the 11.1% in the top group, to set its accuracy. That means the score explains about {=ch9.r}% of the tendency to get the disease. I then used it to predict other figures the study reported. The middle patient should rank {=ch9.med}, and in the study it was 69. The lowest group should have {=ch9.low}%, and it had 0.8%. The middle is close, but the model is too optimistic at the low end. If I set the accuracy from the lowest group instead, it comes out at {=ch9.rlow}%, and then the highest group gets only {=ch9.toplow}%. No single accuracy fits both ends, so treat this number as a rough estimate. One result hardly depends on the choice. The tenth of people with the highest scores includes only {=ch9.top}% of all patients, or {=ch9.tenthlow}% with the second setting. **Most people who have the disease do not have a remarkable score.**

Now for ancestry. A risk score is trained on one group of people, and it loses accuracy when it is used on people of other ancestries. A 2019 analysis built scores from mostly European data. Averaged over 17 traits, they were 1.6 to 4.9 times less accurate in other groups.

::: diagram dg-drop keys=dg.drop
cap: Figure 9. How much accuracy the same scores keep in people of different ancestry (to scale, European ancestry = 100%). This measures how well the scores work for whom, not a difference between people. From a 2019 analysis of 17 traits in the UK Biobank.
aria: Five bars: European ancestry one hundred per cent, Hispanic or Latino sixty-three, South Asian fifty-nine, East Asian forty, African twenty.
a: European
b: Hispanic / Latino
c: South Asian
d: East Asian
e: African
:::

The cause is in the data, not in the people. At that time about 79% of all participants in such studies were of European descent, a group that makes up 16% of the world. Chapter 6 said that what clears the bar is often a signpost. Whether a signpost is inherited along with the thing it points to depends on a population's history, so elsewhere it can point the wrong way. The frequency of the letters differs too. The 2022 height study found that **the effects at each place are similar across groups**, yet the share explained fell from 40% to between 10% and 20%. A 2023 study went further. Accuracy fades step by step with genetic distance from the people the score was trained on, even among those all labelled “European”, and there is no sharp line anywhere.

A firm rule follows. The average scores of two groups cannot be compared to see who is higher. The scores carry the errors of the signposts and the origins of the training data, so a gap between them does not show a real difference.

Tests sold straight to consumers add another problem. In 2018 a laboratory rechecked samples from 49 people whose raw data had reported a particular change, and 40% of those changes were false alarms. These were samples sent in to be checked, not a fair sample of all results. Still, it is enough to show that raw data need to be confirmed by a specialist laboratory.

The accuracy slider squeezes every kind of error into one number. The 3.0% in the study is the share of volunteers who already had the disease, not a lifetime chance. Risk also depends on age, smoking and blood pressure, which the score cannot see. Whether to take a test, and what to do about a result, are questions for a doctor or a genetic counsellor. {.take}

## What do we still not know? {#ch10}

::: strings
toc: The frontier: known and unknown
:::

The road from DNA to protein is well lit. The road from one letter to a person is still mostly dark. This is how things stood at the end of 2026. {.law}

### On firm ground {#h.est .sub3}

- How letters become proteins. Almost all living things use the same table (chapter 1). {#e1}
- Cells differ mainly in which genes they read, not in which genes they have (chapters 2 and 3). {#e2}
- Most common human traits come from very many very small effects added together (chapters 5 and 6). {#e3}

### Still argued over {#h.open .sub3}

- **How much heritability is still missing.** After the 2025 sequencing results some think the gap is nearly closed. Others say that the estimates from relatives were too high all along. The argument is about which end should move. {#o1}
- **How tightly the gene network is tied together.** In 2017 an “omnigenic” model was proposed. In the cells that matter for a trait, nearly every active gene has a little influence, because the networks are all connected. It explains neatly why signals turn up everywhere, but it is hard to test. {#o2}
- **Whether risk scores are useful.** They do separate high from low. How much they add to cheap information such as age and blood pressure differs from one disease to another. {#o3}

### Moving fast {#h.new .sub3}

- **Reading the switches.** A model called AlphaGenome, published in January 2026, reads a million letters at once and predicts how changing one letter affects the reading of genes. It matched or beat specialised models in most comparisons. What it predicts are readings from cells, not human traits. {#k1}
- **Changing letters.** In 2025 a baby with a rare metabolic disease was given a base-editing treatment designed for that one child. Within weeks the baby could take in more protein and needed less medicine. This is one person over a few months, and the long run is unknown. {#k2}
- **Including the people who were left out.** More varied data are narrowing the gap in chapter 9, but it is far from closed. {#k3}

This chapter will date fastest. I have not given a figure for the share of effects that lie in switches, because it varies a great deal with the trait and the way of counting. {.take}

## How to read a headline that says “scientists find the gene for…” {#ch11}

::: strings
toc: How to read a gene headline
:::

Ask five things. How big is the effect? Compared with whom? Has it been repeated? Is it a place or a cause? And whose differences does that percentage describe? {.law}

A headline has room for a dozen words and none for conditions. The sentences below are common. Think about what is missing from each before you read my version. {#ex0}

{.ex}
- “Scientists find the obesity gene.”<br>→ More likely they found a place linked to body weight. For the best-known one, adults with two copies weigh about 3 kg more on average than those with none, and that already counts as large. It may also be only a signpost for some other gene nearby, as with *FTO* in chapter 6. {#x1}
- “Height is 80% genetic.”<br>→ In the group studied, about 80% of the differences in height go with differences in genes. It does not say that 80% of your height is beyond change, or that what a child eats doesn't matter. {#x2}
- “Carriers of this gene have double the risk.”<br>→ Double what? Going from 1 in 1,000 to 2 in 1,000 is very different from going from 1 in 10 to 2 in 10. Then ask whether it means a lifetime or the next few years. {#x3}
- “People in two places have different average scores, so their genes must differ.”<br>→ That does not follow. A score misleads when it is moved to another population, and what holds inside a pot cannot explain the gap between pots (chapters 7 and 9). {#x4}
- “If your grandparents went hungry, it is written into your genes.”<br>→ This has not been shown in humans. Ask first whether shared DNA, shared lives and direct effects during pregnancy were ruled out (chapter 8). {#x5}

It can clear up a few things at home too. A child who doesn't look like you is most likely just the result of shuffling. Neither a rolled tongue nor an eye colour can serve as a paternity test. And an illness that runs through a family may have been handed on at the dinner table.

The five questions protect you from exaggeration. They don't tell you whether a study was done well. For that, look at how many people took part, how it was done, and whether another team got the same answer. {.take}

In one sentence: genes are the recipe, not the dish; each cell reads only some of the pages, thousands of small differences add up, the environment keeps adjusting the heat, and what is served in the end is you. {#sum .sum}

::: footer
**Sources.** Chapter 1: the *HBB* sequence is NCBI record NM_000518.5 and the code table is NCBI's standard genetic code; the account of sickle cell disease follows the US National Heart, Lung, and Blood Institute and MedlinePlus. Chapter 2: Melé et al. 2015 (Science 348); the Human Protein Atlas, version 23; Wilmut et al. 1997 (Nature 385, abstract) on Dolly; Kaelin et al. and Toh et al. 2025 (Current Biology, abstracts) on orange cats. Chapter 3: Jacob and Monod 1961 (not read; the lactose genes were checked on Wikipedia); Enattah et al. 2002 (Nature Genetics, abstract); Gardner, Cantor and Collins 2000 (Nature 403, read in full); Frangoul et al. 2024 (NEJM, abstract); the US Food and Drug Administration's announcement of 8 December 2023. Chapter 4: Yoshiura et al. 2006 (abstract); OMIM statistics for 2021; the two sets of tongue-rolling figures are from Komai 1951 and Matlock 1952 (both Journal of Heredity), which I could not read and quote from John McDonald's site Myths of Human Genetics, also used for the points about earlobes; the eye-colour family records are Helene M. Boas 1918 (American Journal of Physical Anthropology 2, original read); Shaffer et al. 2017 and Simcoe et al. 2021 (abstracts); Schmutz et al. 2002 (abstract) on dogs. Chapter 5: Fisher 1918 (not read; as described by Visscher et al. 2006); Jelenkovic et al. 2016 (eLife 5). Chapter 6: Pe'er et al. 2008 (abstract); Yengo et al. 2022 (Nature 610); Frayling et al. 2007 and Claussnitzer et al. 2015 (abstracts); Hamer and Sirota 2000 (abstract); Howe et al. 2022 (abstract). Chapter 7: Visscher et al. 2008 (abstract); MedlinePlus pages on heritability and phenylketonuria; NCD-RisC 2016 (abstract); Young et al. 2018 (abstract); Wainschtein et al., published online November 2025 (Nature 649, relevant parts read; an author correction of 8 December 2026 says that Extended Data Figure 2b had been drawn from an earlier, incorrect version of the data and now matches the main text and tables; the 71% and 88% used here come from the main text's table and did not change). Chapter 8: Lyons et al. 2005 (abstract); Kucharski et al. 2008 (abstract); Heijmans et al. 2008 (abstract); Guo et al. 2014 (abstract); Horsthemke 2018 (relevant parts read). Chapter 9: Khera et al. 2018 and Martin et al. 2019 (relevant parts read); Ding et al. 2023 and Tandy-Connor et al. 2018 (abstracts). Chapter 10: Boyle et al. 2017, Avsec et al. 2026 and Musunuru et al. 2025 (abstracts). BRIEF.md in this page's directory lists every address and how much of each source was read.

**Models.** Chapter 1: translation codon by codon with the standard table. Chapter 3: the two equations of Gardner and colleagues, stepped through time. Chapter 5: the exact binomial distribution of 0, 1 or 2 copies per gene plus bell-shaped environmental differences; families are drawn at random. Chapter 6: the test value at each place follows a bell centred on √(people × share explained by that place). Chapter 7: variances for genes, home and everything else, added together. Chapter 9: a threshold model of the tendency to get a disease. Any setting without a stated source is this page's own.

Written with Claude Code (claude-opus-5-6); the same model wrote the Chinese and English editions.
:::

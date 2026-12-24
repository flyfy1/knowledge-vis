---
lang: en
title: How the Immune System Works: Telling Friend from Foe · An Interactive Essay
desc: How does the immune system recognise a virus it has never met? Random receptors, clonal selection, fever, allergies, autoimmunity and blood counts explained.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.day: day {v}
u.days: {v} days
u.x: {v}×
u.inv: 1/{v}
na: —
:::

# How the Immune System Works: Telling Friend from Foe {#hero}

::: strings
kicker: Health & the Body · The Body · An Interactive Essay
:::

**An AI wrote this page, and no doctor has reviewed it.** Get medical help for symptoms, and do not change your medicines because of this page. {#nodoc .note}

How does your body recognise a virus<br>it has never met? {.sub}

It does not know the virus in advance. **The immune system makes an enormous number of receptors with random shapes, removes most of those that grab your own body, and then copies the few cells that happen to fit the invader.** An older and faster line of defence, which looks for features common to microbes and absent from human cells, holds the ground during the days this takes. So “friend” and “foe” are not entries on a list. They are the result of a filter, and when the filter slips, the immune system hits the wrong target. Chapters 1 to 6 show how the filter works. Chapter 7 is about inflammation and fever, chapters 8 and 9 about two kinds of mistake, allergy and autoimmune disease, and chapter 10 about the frontier. Chapter 11 picks up a routine blood test and asks what each white cell count is counting. {.lead}

This essay was written by an AI. The models are toys: most parameters are round numbers chosen to make a mechanism visible, and each chapter ends by saying what was left out. **This page explains mechanisms. It is not medical advice and cannot tell you what your own symptoms or test results mean; for that, see a doctor.** How a vaccine makes the second response faster is covered in [[how-vaccines-work#ch1|How Vaccines Protect People]], so it is linked here rather than retold. {.note}

## How does the immune system work? {#ch1}

::: strings
toc: How does it work?
:::

Immunity has two lines of defence. One acts within minutes to hours but knows only broad categories; the other takes days to build but can home in on one small patch of one particular virus. {.law}

You nick a finger while chopping vegetables. A few hours later the cut is red, warm and slightly swollen. Your body does not yet know which bacterium got in, and it does not need to. Macrophages stationed in the skin have touched a kind of molecule that many bacteria carry on their surface and human cells never make. “This belongs to a bacterium” is enough to raise the alarm.

That is **innate immunity**. It includes barriers such as skin and mucous membranes, complement proteins that can punch holes in bacteria, and cells such as neutrophils, macrophages and natural killer cells. Its receptors are written directly in the genes. There are not many kinds, they are much the same in everyone, and they look for common microbial features: pieces of bacterial cell wall, flagella, the double-stranded RNA that turns up in quantity when viruses copy themselves. Natural killer cells also check the reverse: a cell that stops showing the identity badge every normal cell carries can be attacked too.

The second line is **adaptive immunity**, run by B cells and T cells. Each cell carries its own version of a receptor and can tell apart two viruses that differ only slightly. The price is speed. The cells that recognise any one new virus are extremely rare at first, and must spend days multiplying.

::: diagram dg-lines keys=dg.lines
cap: Figure 1. The relay between the two lines (schematic; time not to scale). Barriers are always there. Innate immunity starts within minutes to hours. Adaptive immunity needs days to build against a new enemy, and leaves memory behind.
aria: Timeline from minutes to weeks. Barriers run throughout, innate immunity starts at minutes, adaptive immunity at days, and memory at weeks and continues.
bar: Skin and mucous membranes
inn: Innate immunity
ada: Adaptive immunity
mem: Memory
t1: minutes
t2: hours
t3: days
t4: weeks
:::

The two lines do not fight separately. Besides buying time, innate immunity acts as a witness. Dendritic cells swallow fragments of the invader, carry them to a nearby lymph node and show them to T cells, along with a signal saying the fragment was picked up at the scene of trouble. Without that signal, T cells usually hold back. Chapters 5 and 9 will need this.

That leaves the puzzle with the second line. Evolution can slowly write receptors for broad categories into the genes. It cannot have written an entry for a virus that did not exist last year. So where does the receptor for it come from?

“Two lines of defence” is a handy way to remember it, but the border is blurry. Some T cells behave much like innate cells, and innate cells respond more or less strongly for a while after they have been stimulated. For how the bacteria and viruses it faces differ, see [[how-bacteria-beat-antibiotics#ch1|How Antibiotic Resistance Works, chapter 1]]. {.take}

## How does the immune system recognise a new virus? {#ch2}

::: strings
toc: How does it spot a new virus?
:::

The immune system does not see a virus and then design a key. It cuts a huge pile of random keys first and waits for the lock to arrive. {.law}

Imagine a locksmith who has no idea what lock will turn up tomorrow. Instead of trying to find out, he spends every night filing thousands of keys with his eyes shut. When a lock arrives he tries them one by one, and if the pile is big enough, a few will fit. B cells and T cells are that pile. Each cell carries just one kind of key, its **receptor**. The small patch of the lock that it grips is called an **epitope**.

The idea was hard to accept. In the first half of the twentieth century, Karl Landsteiner attached newly synthesised small molecules to proteins and injected them into animals. The animals made antibodies that gripped those very molecules, although nothing like them had existed in nature. To many people this suggested the opposite: surely the invader must shape the antibody, since no body could have prepared for it. Later work decided the question. Each B cell turned out to make only one kind of antibody, and that antibody is spelled out in DNA the cell rearranges before it meets any invader (chapter 3). The receptors that fitted had been there by chance.

::: diagram dg-match keys=dg.match
cap: Figure 2. Each cell has one kind of receptor, and its shape is settled before any virus appears (schematic). A bump on the invader happens to fit only one of these cells.
aria: Four cells in a row with differently shaped notches; below, a virus with a triangular bump. Only the second cell has a matching triangular notch, marked in green.
top: Cells made in advance, one receptor each
hit: fits
virus: invader
epi: epitope
:::

B cells and T cells look at things differently. A B cell’s receptor, which is called an **antibody** once it is released, grips the three-dimensional surface of a virus directly. A T cell’s receptor ignores whole viruses and sees only fragments of protein held up on the surface of other cells. Nearly every cell in the body constantly cuts samples from the proteins it is making and puts them on display. Once a cell displays a piece of virus, a killer T cell knows that it has been taken over.

How big must the pile be? Suppose each receptor has a chance p of gripping any given epitope, and there are N different receptors. On average N × p of them will fit, and the chance that none does is about e to the power of minus N × p.

::: lab ch2-model
model.title: How many keys before no new lock can surprise you?
model.how: The gold line is the chance that at least one receptor fits. The horizontal axis is the number of different receptors, ten times more at each step. The dashed grey line keeps the default p. Drag the number of receptors and see where the chance jumps from almost none to almost certain, then lower p and see which way that jump moves.
ctl.n: Different receptors, N
ctl.p: Chance of a fit, p
cv.aria: Chance that at least one receptor fits an epitope against the number of different receptors, on a log axis
cv.x: Different receptors N (log)
cv.y: Chance that at least one fits
cv.now: current p
cv.ref: default p (1 in 100,000)
read.fits: Receptors that fit, on average
read.hit: At least one fits
read.miss: None fits
say.line: With {n} receptors, each with a {p} chance of fitting, <em>{fits}</em> fit on average, and the chance of a complete miss is about <em>{miss}</em>.
:::

The default p is one in a hundred thousand, a round number of a realistic size: of the killer T cells that have not yet met an enemy, roughly one in a hundred thousand to one in a million recognises a given viral fragment. With a million different receptors, {=ch2.fits} fit on average and the chance of a complete miss is only about {=ch2.miss6}%. With a hundred thousand, an average of {=ch2.fits5} fits and the chance of a miss leaps to {=ch2.miss5}%. The holes do not open gradually. Once the pile drops below a certain size, large gaps appear quickly. A real virus has many epitopes and gripping any of them helps, and a human has far more than a million kinds of receptor, so it is rare for no cell at all to recognise it.

Having cells that fit is not the same as being in time. Those few cells are lost among hundreds of billions of lymphocytes, too few to win alone. Chapter 5 is about how they become many.

The model treats receptors as independent random keys with equal odds. Real receptors have biases, and one receptor can often grip several different epitopes. “One key, one lock” is only an approximation. {.take}

## How can a few genes make billions of antibodies? {#ch3}

::: strings
toc: How are so many antibodies made?
:::

Receptors are not written in the genes one by one. They are assembled on the spot from a few kinds of parts: the parts add up, but the combinations multiply. {.law}

A noodle bar may stock only a few dozen things: some noodles, some broths, some toppings. Mixed freely, they make hundreds of different bowls. Humans have only about twenty thousand protein-coding genes. If every antibody needed its own, they would have run out long ago.

Antibodies are made like the noodles. The heavy chain is joined from one V, one D and one J segment, and the light chain from one V and one J. As each B cell develops, a dedicated set of enzymes cuts out the chosen segments, splices them together and throws the DNA between them away. This is **V(D)J recombination**. In the 1970s Susumu Tonegawa showed that antibody genes really are rearranged this way, work that later won a Nobel Prize. Until then, most people assumed that every cell in the body carried the same DNA.

::: diagram dg-vdj keys=dg.vdj
cap: Figure 3. Assembling a heavy chain (schematic, with fewer segments than in life). One segment of each kind is chosen and joined, and a few letters are randomly removed and added at the seams. Paired with a light chain made the same way, it forms one receptor.
aria: Top row: several cyan V, gold D and violet J segments, one of each selected. Bottom row: the three selected segments joined, with the two seams marked in red.
v: V segments
d: D
j: J
pick: pick one of each
seam: seams: random letters added
one: one unique heavy chain
:::

In round numbers that fit the counts in the IMGT gene database, humans have about 40 usable V, 23 D and 6 J segments for the heavy chain, which gives 40 × 23 × 6 = {=ch3.heavy} combinations. The light chain comes in two sets, κ and λ, with {=ch3.light} combinations between them. Pair any heavy chain with any light chain and there are {=ch3.pairs} possibilities, from only {=ch3.pieces} segments in total. This is the multiplication rule from [[counting-permutations#step3|permutations and combinations]].

A larger gain comes from the seams. As the segments are joined, enzymes nibble off a few letters and add a few random ones. Every added letter multiplies the number of possible sequences by 4.

::: lab ch3-model
model.title: Parts add, combinations multiply
model.how: The vertical axis is the number of possible receptors (log scale, 100 times per step); the horizontal axis is the number of random letters added at the seams. The dashed red line is the rough number of B cells in one person. Change the number of V segments and see how the line shifts, then change the number of letters. Which one matters more, and at how many letters do possible receptors outnumber the cells?
ctl.v: Heavy V segments
ctl.d: Heavy D segments
ctl.n: Random letters at the seams
cv.aria: Log plot of possible receptors rising exponentially with random letters at the seams; a dashed red line marks the rough number of B cells in one person
cv.x: Random letters added at the seams
cv.y: Possible receptors (log)
cv.tot: possible receptors
cv.cells: one person’s B cells
read.pieces: Gene segments used
read.heavy: Heavy-chain combinations
read.pairs: Heavy × light
read.total: With seams (upper limit)
say.under: With {n} added letters there are at most about <em>{total}</em> possible receptors, still fewer than one person’s B cells.
say.over: With {n} added letters there are at most about <em>{total}</em> possible receptors, more than one person’s B cells. Each of us can carry only a sample of them.
:::

With 6 added letters the upper limit is already {=ch3.total}. From the {=ch3.cross}th letter on, there are more possible receptors than one person has B cells, which a 2023 estimate puts at about 300 billion. So each of us carries a random sample, and even identical twins carry different ones. That is one reason why two people infected with the same virus do not make quite the same antibodies.

Random splicing has a cost. The genetic code is read three letters at a time, so one letter too many or too few at a seam garbles everything after it. Only about one join in three stays in step. A cell has two chromosomes and can try each once; in the model, the chance that at least one works is {=ch3.two}%. A cell that fails to build a working receptor dies.

The upper limit counts spellings, not working receptors. Many spellings give the same protein or one that cannot fold, and segments are not picked with equal odds. The real number is much smaller, though still enormous. {.take}

## Why doesn’t the immune system attack your own body? {#ch4}

::: strings
toc: Why doesn’t it attack you?
:::

Some random receptors are bound to grip your own body, so T cells must pass an exam in the thymus before they start work. Those that hold on to “self” too tightly are removed. {.law}

File enough keys with your eyes shut and a few will open your own front door. Random keys do not take sides; that is the unavoidable side effect of the method in the last chapter. The body’s answer is not to file more carefully but to check afterwards.

T cells begin in the bone marrow and train in the thymus, which sits behind the breastbone, is busiest in childhood and shrinks afterwards. The exam has two parts. The first asks whether a T cell can touch the identity badges (MHC molecules) on which other cells display their fragments. Cells that cannot are useless, and die. The second shows them fragments of the body’s own proteins. Cells that grip too tightly are dangerous. Most of them die too, while some switch jobs and become **regulatory T cells**, which calm others down. The usual estimate is that about 5% or fewer pass both exams.

::: diagram dg-thymus keys=dg.thymus
cap: Figure 4. The two exams in the thymus (schematic). The first removes the useless, the second the dangerous. Only a minority walk out.
aria: Flow chart: new T cells with random receptors meet exam 1, where those that cannot touch the badge die; then exam 2, where those that grip self too tightly die or become regulatory T cells; the rest leave the thymus.
in: New T cells, random receptors
q1: Exam 1: can it touch the badge?
q2: Exam 2: grips self too tightly?
die1: No: dies
die2: Yes: dies
treg: A few become regulatory T cells
out: Leaves the thymus
:::

How does the thymus get hold of proteins found only in the pancreas, the skin or the nerves? Some of its cells use a gene called AIRE to make small amounts of many proteins that otherwise belong elsewhere, as exam questions. People born with a broken AIRE gene develop autoimmune attacks on several organs at once: direct evidence of what happens when questions are missing.

Is a stricter exam always better? Make receptors a little “stickier” and they catch viruses more easily, but they also grip the body more easily and get removed. The model below does the sums.

::: lab ch4-model
model.title: The thymus dilemma: miss enemies or let traitors through
model.how: A million new T cells face a body with 100,000 kinds of self fragment. The horizontal axis is the chance p that a receptor grips any one fragment, so stickier receptors are further right. Cyan is the share that passes. Gold is the chance that at least one remaining cell recognises a foreign fragment. Red is the share of passing cells that still grip self. Drag p and ask why gold is low at both ends, then change how much of the body the exam covers and watch red.
ctl.p: Chance of gripping, p
ctl.f: Self fragments covered by the exam
cv.aria: Three curves against receptor stickiness: the pass rate falls, coverage of foreign fragments rises then falls, and the share still gripping self rises
cv.x: Chance of gripping p (log)
cv.y: Share
cv.pass: pass the exam
cv.cover: foreign fragment recognised
cv.esc: still grip self
read.pass: Pass the exam
read.left: Cells left
read.cover: Foreign fragment recognised
read.esc: Still grip self
read.best: Best value of p
say.shy: Too choosy: nearly every cell passes, yet a foreign fragment has only a <em>{cover}</em> chance of being recognised.
say.mid: In between: the exam removes {die} of the cells, and those left still have a <em>{cover}</em> chance of recognising a foreign fragment. Of them, {esc} also grip a self fragment the exam never showed.
say.sticky: Too sticky: the exam removes almost everyone. Only {left} cells remain, and a foreign fragment has a <em>{cover}</em> chance of being recognised.
:::

By default {=ch4.pass}% of cells pass, and those left have a {=ch4.cover}% chance of recognising a foreign fragment. Make p ten times smaller and {=ch4.passL}% pass, yet the chance of recognising a foreign fragment falls to {=ch4.coverL}%. Make p ten times larger and only {=ch4.leftH} of a million cells survive, with a chance of {=ch4.coverH}%. In this model the best p is exactly one divided by the number of exam questions, and at that point somewhat over six cells in ten are removed. Removing so many is not waste. It is the price of recognising widely without hitting yourself.

Now look at the red line. The default exam covers nine-tenths of the self fragments, and {=ch4.escape}% of the cells that pass still grip something in the tenth it missed. Even a good exam lets some through. Chapter 9 picks this up.

B cells go through a similar check in the bone marrow. Those that grip self too tightly are made to swap their light chain and sit the exam again.

The model has only the second exam, although in life the first one is thought to remove more cells. A receptor here either grips or does not, with nothing in between. The numbers were chosen to show the shape and are not real human pass rates. {.take}

## Why do lymph nodes swell when you are sick? {#ch5}

::: strings
toc: Why do lymph nodes swell?
:::

The virus itself picks out the cells that can grip it, and those cells multiply furiously. This step works by amplification, not by learning. {.law}

When you have a sore throat, you can often feel a tender lump or two under your jaw. Those are lymph nodes, where fragments picked up in the throat are delivered. Cells that recognise the virus meet and divide there, and many others are held back to help, so the node swells. Most shrink again as the infection clears. A lump that stays, keeps growing or appears without an infection should be seen by a doctor.

Around 1957 Macfarlane Burnet proposed **clonal selection**. The antigen does not teach a cell how to make an antibody. It only selects suitable cells from those already present and makes them multiply. All the descendants of one cell carry the same receptor and are called a **clone**. The logic is that of [[natural-selection#step2|natural selection]]: random differences first, then the environment chooses.

::: diagram dg-clone keys=dg.clone
cap: Figure 5. Clonal selection (schematic). Of many different cells, only the one that fits is chosen to divide. Some descendants become plasma cells that make antibodies, others stay on as memory cells.
aria: Five cells of different colours in a row; the green one is chosen and divides downwards into two, then four, ending in a group of plasma cells and a group of memory cells.
rep: cells already there, all different
pick: chosen
grow: copies
plasma: plasma: antibodies
mem: memory: stays on
:::

Being chosen is not permission to fight. Most B and T cells need **two signals**. The first is that the receptor has gripped something. The second comes from another cell and means “there really is trouble here”. T cells get it from a dendritic cell that has been stirred up; B cells usually wait for a helper T cell to agree. It is like a bank vault that needs two keys turned together, so that one mistaken cell cannot do damage by itself. HIV is so dangerous because helper T cells are what it destroys, and without them neither of the other arms works properly.

::: lab ch5-model
model.title: The virus picks out the cells that know it
model.how: Each dot on the map is one kind of receptor, and its position stands for its shape. The red cross is the shape of the virus; the closer the dot, the tighter the grip. Bigger dots are bigger clones, and the gold one is the closest to the virus. Drag the day and see which dots swell first. Then switch to another virus, or cut the number of receptors to 100 or fewer, and compare the peak and the day the virus is cleared.
ctl.day: Day
ctl.n: Different receptors
btn.next: Another virus
cv.aria: Map of receptor shapes: randomly scattered dots, with the clones near the virus growing over time
cv2.aria: Log plot of the amount of virus and the total number of responding cells by day
cv.map: Map of receptor shapes
cv2.x: Day
cv2.y: Amount (log)
cv2.a: virus
cv2.b: cells that fit
read.a: Virus now
read.top: Largest clone
read.grown: Clones that grew tenfold or more
read.clr: Virus cleared
say.early: On {day} the virus is doubling and the cells that fit have only begun to copy. The largest clone has <em>{top}</em> cells.
say.fight: On {day} the largest clone has <em>{top}</em> cells, {share} of the total. Virus left: {a}.
say.done: On {day} the virus is gone (cleared on {clr}) and the clones are shrinking. The largest still has <em>{top}</em> cells.
:::

There are 400 receptors by default. The virus peaks on day {=ch5.tpk} and is cleared on day {=ch5.clr}. Of 400 clones only {=ch5.grown} ever grow tenfold or more. The largest, with {=ch5.top} cells on day 7, is the one closest to the virus. The others barely move. Cut the pile to 100 receptors and the same virus peaks {=ch5.pkRatio} times higher and lasts until day {=ch5.clrS}. The immune system still recognises it, but the best key is no longer such a good fit. This is the stock problem from chapter 2 in another form.

When the fight is over most of the clone dies and a few cells remain as memory. Why the first response is slow and the second is fast and large is the subject of [[how-vaccines-work#ch1|the first response]] and [[how-vaccines-work#ch2|the second response]], so it is not repeated here.

Real shapes have far more than two dimensions, and a virus does not stay politely on one spot. Every parameter here was chosen for illustration, not measured: the virus grows by a factor of e^1.6 (about 5) a day, the best-fitting cells by up to e^2.1 (about 8), and all clones start from one cell. The model also carries a cap on how fast immune cells can remove virus, a rate of 30 per day; no setting of the sliders reaches it. Read the days for order and relative size, not as the timetable of a real infection. {.take}

## Why do antibodies get better over time? {#ch6}

::: strings
toc: Why do antibodies improve?
:::

As chosen B cells multiply, they deliberately miscopy their own receptor genes, and the better copies survive. Within weeks, a small evolution has taken place inside one body. {.law}

If you keep changing a recipe at random, most changes do nothing, some make it worse, and now and then one makes it better. Keep only the tastiest few each time and change those again, and after several rounds the dish is something else. Random change alone brings no progress. Random change plus selection does.

Lymph nodes set up temporary workshops for this, called **germinal centres**. B cells divide there very quickly while a special enzyme makes errors in their receptor genes at about a million times the usual mutation rate. This is **somatic hypermutation**. The cells then compete for a limited supply of antigen. Those that capture more get a “keep living” signal from helper T cells. The rest die, and the next round begins.

::: diagram dg-gc keys=dg.gc
cap: Figure 6. The germinal centre cycle (schematic). Cells divide and mutate, compete for antigen, and the winners go back to mutate again. After several rounds the cells that leave grip more tightly.
aria: Cycle: on the left cells divide and mutate, on the right they compete for antigen, joined by two arrows in a loop; losers drop out below, and tighter-gripping cells leave.
mut: divide + mutate
sel: compete
back: winners go round again
lose: losers die
exit: tighter-gripping cells leave
:::

::: lab ch6-model
model.title: Mutation and selection: neither works alone
model.how: Each dot is a B cell; higher means a tighter grip (ten times per step, starting from 1). The gold line is the average. First set “kept each round” to 100%, which means no selection. Put it back to 20% and set mutation to 0. Finally keep 50% and raise mutation all the way to 100%.
ctl.m: Chance of mutation per division
ctl.keep: Kept each round
cv.aria: Scatter plot of the grip of 200 B cells over 12 rounds of mutation and selection, with a gold line for the average of each round
cv.x: Round
cv.y: Grip relative to the start (log)
cv.cell: one B cell
cv.mean: average
read.fold: Average grip
read.best: Best cell
read.dead: New cells killed by mutation
say.up: After 12 rounds the average grip is <em>{fold} times</em> the starting one. Mutation supplies differences; selection keeps the good ones.
say.flat: After 12 rounds the average is only <em>{fold} times</em> the starting grip. Either there is nothing new to choose from, or the choosing is too lax.
say.down: After 12 rounds the average has fallen to <em>{fold}</em> of the starting grip. Bad mutations far outnumber good ones, and selection cannot keep up.
:::

By default the average grip after 12 rounds is {=ch6.fold} times tighter. Forbid mutation and only choose among the original cells, and you get {=ch6.fold0} times; it stalls quickly because there is nothing new to choose. Mutate without selecting and the average falls to 1/{=ch6.lossN} of the start, since random changes mostly do harm. The process is called **affinity maturation**. It runs on the same machinery as [[natural-selection#step2|natural selection]], with weeks in one body in place of millions of years.

It also shows that the quality and the quantity of antibodies are separate things. In the weeks and months after an infection or a vaccination, the total may be falling while the antibodies that remain are more precise. T cells have no such step. Their receptors do not change after they leave the thymus.

Every parameter here was chosen for illustration, not measured. Grip is a single number with a ceiling 1,000 times above the start, and of the mutations 30% are fatal, 35% harmful, 4% helpful and 31% change nothing. So {=ch6.fold} times is the model’s answer, not a measurement. Real gains vary with the antigen, and germinal centres do not keep only the best cells. They preserve some variety, which helps when a virus changes. {.take}

## What are inflammation and fever for? {#ch7}

::: strings
toc: What are inflammation and fever for?
:::

Inflammation opens the blood vessels and lets reinforcements in. Much of what feels bad comes from your own response, and what it is fighting for is the first day or two. {.law}

A sprained ankle is red, hot, swollen and painful. So is an infected cut. Ancient Roman writers already listed the four together. The redness and heat come from small vessels widening and carrying more blood. The swelling comes from vessel walls turning leaky, so that plasma and proteins seep into the tissue. The pain comes from released chemicals acting on nerves. Each is unpleasant and each is useful: complement and antibodies arrive with the plasma, and neutrophils squeeze out through gaps in the vessel wall to swallow bacteria.

::: diagram dg-inflame keys=dg.inflame
cap: Figure 7. Steps in inflammation (schematic). Sentries in the tissue send signals, the vessel widens and turns leaky, and neutrophils squeeze out and move to where the signal is strongest.
aria: Tissue with bacteria and a macrophage above, a blood vessel below; the macrophage sends signals and neutrophils squeeze through gaps in the vessel wall towards the bacteria.
germ: bacteria
mac: macrophage: alarm
sig: signals
neu: neutrophils arrive
ves: vessel: wider and leaky
:::

Fever is the same set of signals reaching the brain. The hypothalamus raises the body’s temperature set point, so you first feel cold and shiver until your temperature catches up. [[body-in-balance#ch5|Body in Balance, chapter 5]] has a model of this to play with. Animal and laboratory studies suggest that a moderate rise helps somewhat against infection. How much it helps, and whether to bring it down, depends on the person and the illness, and is a doctor’s call.

Against viruses, innate immunity holds a special card: **interferon**. Infected cells release it to put themselves and their neighbours on alert. They make less protein, and so less virus. To see what that is worth, here is a model often used in influenza research: virus infects healthy cells, infected cells release new virus, and then they die.

::: lab ch7-model
model.title: Which day or two is innate immunity fighting for?
model.how: Red is the amount of virus (log scale). Green is the share of cells not yet infected (0 to 100% on the right). The dashed grey line is the virus with no innate response at all. Look at the default first, then move the start from day 1 to day 2. Put it back, and set the cut in virus production to 50%.
ctl.eps: Cut in virus production
ctl.ti: Response starts
cv.aria: Virus and share of healthy cells by day, with a dashed grey line for virus with no innate response
cv.x: Days after infection
cv.y: Virus (log)
cv.v: virus
cv.t: healthy cells
cv.ref: no innate response
read.r0: R₀ inside the body
read.re: R after it starts
read.peak: Virus at peak
read.tpk: Time of peak
read.saved: Healthy cells saved
say.win: Once it starts, each infected cell passes the virus to only {re} new cells, fewer than 1, so the fire goes out by itself. After 10 days <em>{saved}</em> of the cells are healthy.
say.hold: Once it starts, each infected cell passes the virus to only {re} new cells. The fire is not out, but it spreads very slowly: after 10 days <em>{saved}</em> of the cells are healthy.
say.late: Strong enough, but too late. The virus has already spread, and only <em>{saved}</em> of the cells are saved.
say.weak: Production is cut, but each infected cell still infects {re} others. The virus comes a little later and lower, and in the end only <em>{saved}</em> of the cells are saved.
say.none: No innate response. The virus peaks on {tpk} and then falls by itself, because it has run out of cells to infect: only <em>{saved}</em> are left.
:::

With no immune response at all, each infected cell in the model infects about {=ch7.r0} others. This is the [[public-health#step0|R₀ of an epidemic]] moved inside one body. The virus peaks on day {=ch7.tpk} and falls below 1 unit, which the model treats as gone, on day {=ch7.low}, with fewer than 0.1% of the healthy cells left. If innate immunity cuts virus production by 90% from day 1, {=ch7.saved1}% of the cells are still healthy after 10 days. The same cut one day later, from day 2, saves only {=ch7.saved2}%. And a 50% cut? Even from day 1 it saves just {=ch7.savedH}%. Half of {=ch7.r0} is still far above 1, so the fire burns through all the same.

Notice that with the 90% cut the red line does not fall to the bottom. It only looks level, because each infected cell still passes the virus to {=ch7.re1} others, just above 1. The virus creeps up and healthy cells go on being lost: run the same model for 60 days and {=ch7.saved60}% are left, not {=ch7.saved1}%. The balance is delicate as well. Cut production by 85% and {=ch7.saved85}% remain after 10 days; cut it by 95% and the virus dies out. The 90% was picked to show this borderline case and is not a measured strength of human interferon. In that case, innate immunity stalls: it buys days in which the multiplying cells of chapter 5 can arrive and finish the job.

The model holds a warning too. With no immunity at all, the virus still falls, because there are no cells left to infect. So a falling virus level does not by itself prove that immunity, or a drug, brought it down. You need a comparison.

Inflammation can also go too far. Too weak and it cannot contain the infection; too strong or too long and it damages your own lungs, vessels and organs. On bacteria versus viruses and when antibiotics matter, see [[how-drugs-work#ch7|why antibiotics do not work on viruses]].

**During an infection, call the emergency number at once (911 in the US, 999 in the UK, 112 in the EU, 120 in mainland China) for any one of these:** difficulty breathing or very fast breathing; confusion, slurred speech or being very hard to wake; blue, grey, very pale or blotchy lips or skin; a rash that does not fade when you press a glass against it; a stiff neck; a severe headache that keeps getting worse; a seizure. {#p.emerg}

**For a baby or young child, also call, or go to an emergency department now, for any one of these:** not feeding; being floppy or unusually sleepy; a weak, high-pitched or continuous cry; no urine for 12 hours; a temperature below 36 °C (96.8 °F); 38 °C (100.4 °F) or more under 3 months old, or 39 °C (102.2 °F) or more at 3 to 6 months. This list comes from the UK’s National Health Service and is not complete: if something seems wrong, do not wait for more signs. {#p.baby}

The equations are the simplest of those that Baccam and colleagues fitted in 2006 to volunteers infected with influenza. The parameter values were recalled from memory and could not be checked against the paper’s table, so treat them as illustrative. The authors preferred a version in which a cell waits about 6 hours before releasing virus, and it gives about 22 new infections per cell, not {=ch7.r0}. The cut from interferon and its starting day were chosen. The model has only cells that can be infected, with none of chapter 5’s T cells or antibodies, and no regrowth. “Hardly any healthy cells left” refers to the model’s effective target cells, not to a destroyed airway. {.take}

## What causes allergies? {#ch8}

::: strings
toc: What causes allergies?
:::

An allergy is not weak immunity. It is a mistaken target: a weapon that goes off within minutes, aimed at something harmless such as pollen or peanut. {.law}

One spring day someone sits in a park for ten minutes, and their eyes itch and the sneezing starts. The friend beside them breathes the same pollen and feels nothing. Pollen does not multiply and was not attacking anyone. The whole difference lies in how each immune system filed it.

The most common kind of allergy happens in two steps. The first goes unnoticed. Prompted by certain T cells, B cells make a special class of antibody against the pollen, called **IgE**. Rather than drifting in the blood, most IgE sits on the surface of **mast cells**, which are stationed in the skin, nose, airways and gut and are packed with histamine. This is **sensitisation**. The second step is the next encounter. Pollen links several IgE molecules together, and within minutes the mast cell dumps its histamine. Vessels leak, the lining of the nose swells and runs, nerves itch, airways tighten.

::: diagram dg-allergy keys=dg.allergy
cap: Figure 8. The two steps of an allergy (schematic). The first contact only loads the weapon, without symptoms. A later contact fires it.
aria: Top half: after first contact, IgE sits on the surface of a mast cell. Bottom half: on a later contact, the allergen links the IgE and the mast cell releases histamine granules.
s1: Step 1: sensitised, no symptoms
s2: Step 2: next contact, minutes
mast: mast cell
ige: IgE
hist: histamine
allg: allergen
:::

So “I have eaten it before without trouble” does not rule out an allergy. There will normally have been some contact before the first reaction, sometimes one nobody noticed. Other reactions take a different route. Allergic contact dermatitis, such as a rash from nickel, is caused by T cells and appears a day or more later. In adults, an upset stomach after milk is often a shortage of the enzyme that digests lactose, and that has nothing to do with immunity.

Why does the body keep such a risky weapon? The usual explanation is that IgE and mast cells evolved against parasites, and perhaps venoms. A streaming nose, coughing and diarrhoea are good ways to flush out an enemy too large to swallow. Parasites have become rare, but the system remains. That much is **fairly well supported**, though not the whole answer. Another popular idea is that too little contact with microbes in childhood leaves the immune system poorly calibrated. Comparisons of cities, countryside and farms support part of it, but which microbes matter, and when, is **still disputed**. It does not mean that poor hygiene prevents allergies.

Test results need care too. A positive skin prick or blood test for IgE shows sensitisation. It does not mean that eating the food will certainly cause a reaction. How much a positive result means depends on the history and on how likely an allergy was to begin with, which is exactly the subject of [[bayes-diagnostics#step3|positive predictive value]]. Whether to avoid a food or have a supervised challenge test is for a doctor to decide. Do not test yourself at home.

One situation calls for action at once. After contact with a possible allergen, any of these may be **anaphylaxis**: trouble breathing or wheezing, swollen lips, face, tongue or throat, a tight throat or trouble swallowing, faintness or confusion, blue, grey or pale skin or lips, or a widespread rash together with vomiting. There may be no rash at all. It can become life-threatening within minutes. **If the person has been prescribed an adrenaline (epinephrine) auto-injector, use it straight away. Then call the emergency number (911 in the US, 999 in the UK, 112 in the EU, 120 in mainland China), even if they start to feel better. If there is no injector, call straight away. They should lie down, or sit up if breathing is hard, and should not stand or walk. If they are no better after 5 minutes and there is a second injector, use it.** Antihistamines are not a substitute. This follows the advice of the UK’s National Health Service; if a doctor has given you an emergency plan, follow that plan.

This chapter covers only rapid, IgE-driven allergy. Why one person becomes sensitised and another does not depends on genes, the skin barrier, and the route and timing of contact. No model can yet work that out for an individual, which is why there is none here. {.take}

## What causes autoimmune disease? {#ch9}

::: strings
toc: What causes autoimmune disease?
:::

Some cells always slip through the thymus exam. Several brakes outside it normally keep them in check, and when enough of those fail together, the immune system really does turn on the body. {.law}

A company that checks backgrounds before hiring will still let in a few people it should not have. That does not mean trouble every day, because there are also locked doors, two-person sign-offs and watchful colleagues. When something does go wrong, it is seldom one safeguard that failed. It is several, at the same time.

Return to the model in chapter 4. With an exam covering nine-tenths of the self fragments, {=ch9.esc}% of the cells that pass still grip the body. Raise the coverage to 99% and {=ch9.esc99}% still do. Unless the exam is perfect, the number is never zero, and healthy people do have T cells in their blood that can recognise self. So the question is not only why some people get autoimmune disease, but why most do not.

::: diagram dg-brakes keys=dg.brakes
cap: Figure 9. Three brakes outside the thymus (schematic). Each stops some of the cells. Trouble starts when several fail together.
aria: A T cell that grips self moves from left to right through three gates: it never meets its target, it lacks the second signal, regulatory T cells hold it back; only after all three comes the attack on tissue.
cell: an escaped T cell
g1: ① never meets its target
g2: ② no second signal
g3: ③ regulatory T cells hold it back
end: all fail: attack on own tissue
:::

The first brake is distance: some tissues admit few T cells in normal times. The second is the two-signal rule of chapter 5. A cell that grips self with no sign of trouble around it becomes unresponsive, or dies. The third is the **regulatory T cell**, which actively holds down overheated neighbours. Children born without it show how much it matters. When the FOXP3 gene fails, regulatory T cells are missing or do not work, and several organs come under attack from infancy. The 2025 Nobel Prize in Physiology or Medicine went to Mary Brunkow, Fred Ramsdell and Shimon Sakaguchi for discoveries about this kind of tolerance outside the thymus.

What releases the brakes? The current picture is of several things adding up:

- **Genes.** Many autoimmune diseases are linked to a person’s MHC type, that is, to which fragments are shown to T cells. Yet often only one of a pair of identical twins falls ill. Genes set a tendency, not a fate. {#r1}
- **Infections.** Some microbial fragments happen to resemble the body’s own proteins, and cells fighting them can hit both. Rheumatic fever after a streptococcal infection is the classic case. Infection also floods the area with “trouble here” signals, which can wake cells that had gone quiet. {#r2}
- **Sex.** Many autoimmune diseases are clearly more common in women. Hormones and immune genes on the X chromosome may both play a part, but the mechanism is not settled. {#r3}

The target gives the disease its name. Against the insulin-making cells of the pancreas it is type 1 diabetes; against the myelin around nerves, multiple sclerosis; against the thyroid, a gland that runs too slow or too fast; against the lining of joints, rheumatoid arthritis. Lupus affects many parts of the body. They share a root but differ greatly in their course and their treatment.

Allergy and autoimmune disease are often described as immunity that is “too strong”. It is more accurate to call it **poorly aimed**: one hits harmless outsiders, the other hits the body itself. That is why “boosting your immune system” across the board is not obviously a good thing. Chapter 10 comes back to it.

A self-directed antibody in the blood does not by itself mean autoimmune disease, since healthy people can have them too. This chapter explains only the mechanism. Diagnosis rests on symptoms, tests and a doctor’s judgement together, and nobody should stop or change a medicine because of an essay. {.take}

## What is new in immunology? {#ch10}

::: strings
toc: What is new in immunology?
:::

The story of recent decades is a move from understanding the immune system’s brakes and steering to using them: releasing it against cancer, restraining it from attacking the body, and training it ahead of time. {.law}

The items below are sorted by strength of evidence. The recent results were checked in December 2026 against announcements, abstracts and news reports, not the full papers, so go to the original papers for details.

### Established {#h.est .sub3}

- **Releasing the brakes can treat some cancers.** Tumours press on brakes carried by T cells (CTLA-4 and PD-1). Antibodies that block those brakes give some patients with advanced cancer long remissions, and won James Allison and Tasuku Honjo the 2018 Nobel Prize. The cost is what chapter 9 would predict: with the brakes off, some patients develop autoimmune-like side effects. {#e1}
- **T cells can be given a new receptor.** In CAR-T therapy a patient’s T cells are taken out, fitted with an artificial receptor and returned. It is approved for several blood cancers. It skips the random assembly of chapter 3 and names the target directly. {#e2}

### Demonstrated {#h.demo .sub3}

- **Resetting autoimmune disease with CAR-T.** Since the early 2020s, small studies have used CAR-T cells to clear out the B cells of patients with severe lupus and related diseases. Some stayed in remission after stopping other drugs, and the B cells that grew back no longer seemed to attack the body. Patients are few, follow-up is short and the risks are real. Larger trials are under way. In December 2026 the US regulator agreed to review the first application to use CAR-T against an autoimmune disease, the rare stiff person syndrome. As of that month there was no decision. {#d1}
- **Steering antibody evolution.** The evolution in chapter 6 depends on where it starts. Against fast-changing viruses such as HIV, researchers design a series of different vaccines, first to wake rare starting B cells and then to lead them step by step to antibodies that work on many strains. In small human trials published in 2025, the first vaccine woke the right cells in nearly everyone, and a different second vaccine moved their antibodies further along. No trial has yet reached the final antibodies, and some volunteers had hives that lasted for weeks. {#d2}
- **Personal cancer vaccines.** Doctors read the mutations unique to one patient’s tumour and build an mRNA vaccine that teaches T cells to recognise them. In a 2026 phase 3 trial, 1,137 patients whose melanoma had been removed all received the PD-1 drug pembrolizumab, and about two thirds of them also received the vaccine. At two years, 82.2% of the vaccine group were alive with no recurrence, against 70.0% of the others; over the whole follow-up the risk of recurrence or death was about 42% lower (hazard ratio 0.58). The difference was not there from the start: for the first six months the two groups were almost the same (hazard ratio 0.99), and they separated only after that (0.42). This was still an interim analysis, with a median follow-up of 24.6 months, and the difference in overall survival was not statistically significant, so whether adding the vaccine helps patients live longer is not yet known. Adverse events of grade 3 or higher occurred in 23.6% against 20.3%. The trial was funded by Merck Sharp and Dohme and Moderna, and the vaccine was still experimental when the results were reported. {#d3}

### Disputed {#h.claim .sub3}

- **Reading a receptor’s target from its sequence.** Sequencing millions of one person’s receptors is no longer hard. Working out what each one grips is making progress for well-studied targets and remains unreliable for new ones. If it worked, the pile of keys in chapter 2 would have a catalogue. {#c1}
- **Whether “self or foreign” is the right question.** In the 1990s Polly Matzinger proposed the danger model, in which the immune system responds mainly to damage rather than foreignness. It explains why the second signal matters. Whether it can replace the self/non-self picture is still not agreed. {#c2}
- **Products that “boost immunity”.** Immunity is not one number that can be turned up. People who lack a particular nutrient can benefit from getting it. For everyone else, most supplements sold as immune boosters have no solid evidence behind them. {#c3}

This list picks only topics tied to earlier chapters, and the sorting is the author’s judgement. The field moves fast. “Demonstrated” does not mean available, or right for any one person; treatment is a matter for you and a doctor. {.take}

## What do white blood cell counts measure? {#ch11}

::: strings
toc: What do blood counts measure?
:::

A blood count tells you how many white cells of each kind are in your blood at that moment. It does not say what they recognise, and it cannot by itself tell you what illness you have. {.law}

A routine blood test usually has a white cell section with five types, each given as a percentage and as an absolute count. After the earlier chapters, all five names have a place.

- **Total white cells:** the number of all white cells in a set volume of blood, normally the sum of the five below. Some reports list immature cells separately. {#w0}
- **Neutrophils:** the cells in chapter 7 that squeeze out of vessels to swallow bacteria. They live briefly and are usually the largest group. {#w1}
- **Lymphocytes:** B cells, T cells and natural killer cells counted together. A routine test cannot separate them, still less see which receptors they carry. {#w2}
- **Monocytes:** passing through the blood, they can become macrophages once they enter tissue. {#w3}
- **Eosinophils:** they take part in fighting parasites and in some allergic reactions. {#w4}
- **Basophils:** the rarest group. Like the mast cells of chapter 8, they can release histamine. {#w5}

Percentages are the easiest thing to misread. They are shares of a whole, so when one type grows the others shrink on paper, even if not one of those cells has gone. Here is a made-up example. Lymphocytes are 1.8 both times. Neutrophils go from 3.6 to 7.2, and the total from {=ch11.totA} to {=ch11.totB} (all in billions per litre).

::: diagram dg-blood keys=dg.blood
cap: Figure 10. The same number of lymphocytes, two different percentages (a made-up example; bars to scale). When neutrophils double, not one lymphocyte is lost, yet their share goes from {=ch11.lymA}% to {=ch11.lymB}%.
aria: Two bars to scale. First test: total 6.0, neutrophils 3.6, lymphocytes 1.8. Second test: total 9.6, neutrophils 7.2, lymphocytes still 1.8.
a: First test: total {=ch11.totA}
b: Second test: total {=ch11.totB}
neu: neutrophils
lym: lymphocytes
oth: other
na: neut. {=ch11.neuA}%
la: lym. {=ch11.lymA}%
nb: neut. {=ch11.neuB}%
lb: lym. {=ch11.lymB}%
:::

The lymphocyte share drops from {=ch11.lymA}% to {=ch11.lymB}% while the actual count stays the same. That is why reports give both numbers, and why the absolute count usually carries more weight.

The second common misreading is the little arrow. A reference range often covers the middle 95% of healthy people, which means that one healthy person in twenty falls outside it. If a report had twenty independent items, a perfectly healthy person would have a {=ch11.out}% chance of at least one arrow. Real items are not independent, so the true figure is lower, but the point stands: a small arrow is common. Equally, a report with no arrows does not guarantee that nothing is wrong.

Other things move the numbers as well: age, pregnancy, recent hard exercise, stress, medicines, the time of day, and each laboratory’s own machines and ranges. That is why this page lists no “normal values” and does not say what a high or low result means. **Use the reference range printed on your own report, and leave the interpretation to a doctor, who will weigh it with your symptoms, history, medicines and earlier results, and repeat the test if needed.**

Questions worth taking to that appointment:

{.qs}
- For this item, does the absolute count or the percentage matter more? {#q1}
- Compared with my earlier results, is this new, or has it always been like this? {#q2}
- Could a recent infection, medicine or vaccine have affected it? {#q3}
- Should it be repeated, and when? What should bring me back sooner? {#q4}

**If you are having chemotherapy, or have been told that your neutrophils are very low or your immunity very weak, a temperature of 38 °C (100.4 °F) or more is an emergency: call the number your hospital gave you at once. If you cannot get through, go to an emergency department and tell them about the chemotherapy or the weak immunity.** For anyone else with a lasting fever, unexplained weight loss, easy bleeding or bruising, repeated infections or a lump that does not go away: do not wait to study the numbers. See a doctor soon. {#p.doctor}

A blood count is a snapshot. It counts cells in the blood, while most lymphocytes sit in lymph nodes, the spleen and other tissues, out of its sight. The example above is invented and shows only the arithmetic. {.take}

In one sentence: the immune system does not know its enemies; it makes random receptors, deletes those that hit the body, multiplies those that hit the invader and improves them as it goes. Allergy and autoimmune disease are the errors of that filter, and a blood count shows how many soldiers there are, not whom they recognise. {#sum .sum}

::: footer
**Sources opened, in whole or in part, during review (December 2026).** IMGT, numbers of human antibody genes; Sender et al. on the number of immune cells in the body (2023, PNAS); Yates on thymic selection (2014, Front Immunol); UK National Health Service pages on anaphylaxis and sepsis; US CDC page on flu warning signs; ASCO Post on the melanoma vaccine trial (2026).

**Checked only through an abstract, a catalogue record or a search summary.** Baccam et al. on influenza virus kinetics (2006, J Virol); Hozumi and Tonegawa on rearranged antibody genes (1976, PNAS); Perelson and Oster on repertoire size (1979, J Theor Biol); Matzinger’s danger model (1994, Annu Rev Immunol); Pilzecker and Jacobs on somatic hypermutation (2019, Front Immunol); the Nobel Prizes of 1987, 2018 and 2025; US guidelines on diagnosing food allergy (2010); the 2025 HIV vaccine trials; CAR-T in autoimmune disease; Long et al. on the phase 3 trial of a personal melanoma vaccine (2026, NEJM 395(24):2401–2411).

**Background, not opened.** Burnet’s clonal selection theory (1957); Landsteiner’s work on synthetic haptens; the textbook Janeway’s Immunobiology.

**Models.** Ch. 2: chance of a miss e^(−N·p). Ch. 3: heavy V·D·J times the sum of light V·J, times 4 to the power n (upper limit). Ch. 4: pass rate e^(−p·f·S), escape share 1 − e^(−p·(1−f)·S). Ch. 5: competing clones in a two-dimensional shape space, all parameters chosen, virus removal capped at 30 per day (never reached). Ch. 6: random mutation and truncation selection in 200 cells, all parameters chosen, fixed random seed. Ch. 7: target-cell-limited virus dynamics with β = 2.7 × 10⁻⁵, δ = 4, p = 0.012, c = 3 (per day), 4 × 10⁸ target cells and a starting virus of 0.093; values recalled, not checked.

Written by an AI (Claude Opus 5.6) from model knowledge. On 23 December 2026 a separate AI session (Claude Opus 5.6) reviewed the models, both language versions and the main facts, using the sources listed above as described there. The chapter 7 parameter values were not confirmed, and no doctor or immunologist has reviewed the page. For explanation only, not for diagnosis or treatment.
:::

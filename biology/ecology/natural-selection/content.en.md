---
lang: en
---

::: strings
pageTitle: Natural Selection · Why the Peppered Moth Flipped Colour
back: ← Knowledge Index
navLabel: Natural selection steps
tagline: In the industrial towns of nineteenth-century Britain, soot blackened the tree bark, and the once-rare black peppered moth became the majority within decades; after the air was cleaned up, the pale moths came back. Nobody “decided” to change colour: birds simply ate the moths they could see. This page uses a model you can take apart to ask what conditions are needed, how fast the change runs, whether it can run backwards, and how much is down to luck.
nav0: 0 Who gets eaten
nav1: 1 Three conditions
nav2: 2 How fast
nav3: 3 Going back
nav4: 4 Luck
nav5: 5 Wrap-up
:::

## On the same bark, which colour of moth is easier for a bird to find? {#step0 h2=s0t}

STEP 0 · ONE SEASON {#s0k .step-kicker i18n=text}

This step answers: how the surroundings give moths of different colour different chances of surviving. Peppered moths rest on tree trunks by day, and birds hunt them by sight. This page describes colour as a **tone** from 0 (very pale) to 1 (black): pale moths are 0.2, black moths 0.85, and the bark’s tone is set by the slider (lichen-covered bark is about 0.15, soot-blackened bark about 0.85). Model assumption: the bigger the tone difference between moth and bark, the more it stands out, and the chance of being eaten in one season = 0.6 × tone difference. So each kind’s **survival rate** (the share still alive after a season) = 1 − 0.6 × |moth tone − bark tone|. The colour difference itself first arose from a DNA mutation (<a class="xlink" href="../../../biology/cells/dna-replication/#step4">→ DNA Replication: what one changed base does</a>). Press “A season of birds” and each of 60 moths draws its fate by its survival rate. People can be the environment without meaning to: sickles and baskets turned wild grasses into crops; see <a class="xlink" href="../../../history/economy/why-farming-began/#ch4">The Neolithic Revolution, chapter 4</a>. {#s0e .explain}

::: html step0-1
c0title: 60 moths resting on the bark
s0lgL: Pale moth (tone 0.2)
s0lgD: Black moth (tone 0.85)
s0lgX: Red cross: eaten
barkSlider: Bark tone (0 pale → 1 black)
hunt0: A season of birds
reset0: Put all moths back
:::

What to watch: set the bark to 0.15 (lichen) and press “A season of birds” a few times; most of the eaten moths are black. Set it to 0.85 (soot), put the moths back and hunt again: it flips. {#s0hint .hint i18n=text}

::: strings
s0readout: Bark tone {bark}: by the model, pale moths survive {wl}% of the time and black moths {wd}%.
s0hunted: This season’s actual survivors: pale {sl}/{nl} ({pl}%), black {sd}/{nd} ({pd}%). With only 30 of each, the counts wobble around the model values.
s0equal: At a bark tone of {eq} both kinds stand out equally and survive equally.
:::

## What does it take for black moths to increase generation after generation — and can you drop one condition? {#step1 h2=s1t}

STEP 1 · THREE CONDITIONS {#s1k .step-kicker i18n=text}

This step answers: what is needed to add one season’s difference up into a change in the whole population. Each generation, birds hunt once, the survivors breed, and every survivor leaves the same number of offspring. The **black share** (called p below) goes from one generation to the next as p′ = p·w_black ÷ (p·w_black + (1 − p)·w_pale), where w is the survival rate from step 0. The population is assumed to be very large, so chance plays no part here. The three switches are the three conditions for natural selection: **variation** (both colours exist), **inheritance** (offspring match their parents; when off, whether an offspring is black depends only on a fixed background chance, not on its parents), and **unequal survival** (when off, both kinds survive equally). The chart keeps the last few runs for comparison. The same mix of random change and selection runs inside your body, where antibodies improve this way within weeks; see <a class="xlink" href="../../../health/body/how-the-immune-system-decides/#ch6">How the Immune System Works, chapter 6</a>. {#s1e .explain}

::: html step1-1
condVar: Variation
condHer: Inheritance
condSel: Unequal survival
c1title: Black share p (across: generation)
s1lgNow: Bright line: this run
s1lgOld: Dim lines: earlier runs
light: Pale moths
dark: Black moths
p0Slider: Starting black share p₀
barkSlider1: Bark tone
play1: Breed 40 generations
:::

::: strings
c1strip: This generation: each moth stands for 5%
s1readout: Generation {g}: black moths are {p}% (started at {p0}%). {why}
s1all: All three conditions hold: survival black {wd}% vs pale {wl}%, so the share moves {dir}.
s1noVar: No variation: every moth is pale, so there is nothing to select between.
s1noHer: No inheritance: more black moths survive each generation, but their offspring’s colour ignores the parents, so the next generation is back at {p0}%.
s1noSel: Equal survival: both kinds are eaten equally, so the share stays put.
s1equal: At this bark tone the two survival rates are almost equal, so the share barely moves.
dirUp: up
dirDown: down
s1hint: What to watch: with all three switches on, press “Breed 40 generations” and watch the curve climb from {p0}%. Then switch off one condition at a time and rerun: each time the line goes flat. Finally drag the bark below 0.3 and the curve heads down: the environment sets the direction.
:::

## How many generations to go from 1% black to 99%, and what decides it? {#step2 h2=s2t}

STEP 2 · HOW FAST {#s2k .step-kicker i18n=text}

This step answers: what sets the pace. Call the ratio of the two survival rates the **advantage** r = w_black ÷ w_pale (r = 1.2 means a black moth’s chance of surviving is 1.2 times a pale one’s). The share p itself traces an S-curve. Switch to the **log-odds** ln(p ÷ (1 − p)) (how many times more black moths than pale, then the natural log) and the step-1 formula shows that it rises by exactly ln r every generation, so the lower chart is a straight line of slope ln r. From 1% to 99% the log-odds must climb from −4.6 to +4.6, a total of 9.19, so the generations needed = 9.19 ÷ ln r. {#s2e .explain}

::: html step2-1
s2lgNow: Bright line: current bark
s2lgOld: Dim lines: barks tried earlier
barkSlider2: Bark tone (darker = bigger advantage for black)
:::

What to watch: drag the bark from 0.6 to 1. The S-curve steepens and the straight line tilts more; the generations needed shrink from over 80 to the teens. Note that even an r just above 1 flips the outcome, given enough time. {#s2hint .hint i18n=text}

::: strings
c2top: Black share p (starting at 1%, across: generation)
c2bot: Log-odds ln(p ÷ (1 − p))
s2readout: Bark {bark}: survival black {wd}% ÷ pale {wl}% = advantage r = {r}, ln r = {lnr}. Going from 1% to 99% takes 9.19 ÷ {lnr} ≈ {gens} generations.
s2history: Against history: in Manchester the black form was first recorded in 1848 and made up about 98% by around 1895 (a commonly quoted figure), roughly {g} generations (peppered moths breed once a year). Assuming about 1% in 1848, this page’s one-gene model needs r ≈ {rn}, i.e. black moths surviving about {pct}% more often each generation.
:::

## Once the air was clean, why did the pale moths come back? {#step3 h2=s3t}

STEP 3 · GOING BACK {#s3k .step-kicker i18n=text}

::: html step3-1
s3lgBark: Top: bark tone and its colour
s3lgEq: Dashes: the equally-visible tone / 50% share
s3lgP: Orange line: black share
yearSlider: Year
kSlider: Predation strength (eaten chance = strength × tone difference)
play3: Play from 1800
:::

What to watch: press “Play”. The orange line only shoots up decades after the bark darkens, and only falls after the bark pales. Drag predation strength from 0.6 down to 0.2 and play again: the lag gets much longer. {#s3hint .hint i18n=text}

::: strings
s3e: This step answers: if the surroundings darken and then lighten again, does the population follow both ways, and how far behind? The upper chart is a **sketch** of bark tone by year (not measurements): lichen-pale before 1850, blackened by soot from 1850 to 1900, and lightening after the UK Clean Air Act of 1956. The lower chart applies the step-1 formula year by year (peppered moths breed once a year), plus one moth in ten thousand switching colour by mutation each generation, so the rarer colour never vanishes completely. “Predation strength” is the 0.6 in the step-0 formula: the choosier the birds, the bigger the difference. The **lag** is how many years pass after the bark crosses the “equally visible” tone ({eq}) before the share crosses one half. Resistant bacteria also decline slowly once an antibiotic is no longer used; see <a class="xlink" href="../../../biology/cells/how-bacteria-beat-antibiotics/#ch6">How Antibiotic Resistance Works, chapter 6</a>.
c3top: Bark tone (sketch)
c3bot: Black share
s3readout: {year}: bark tone {bark}, black moths {p}%.
s3lag: The bark started to favour black in {bu}; black moths passed one half in {pu} ({lu} years later). The bark turned back in {bd}; black moths fell below one half in {pd} ({ld} years later).
s3lagNoDown: The bark started to favour black in {bu}; black moths passed one half in {pu} ({lu} years later). The bark turned back in {bd}, but by 2020 black moths were still above one half.
:::

## In a small population, can the favoured colour still lose? {#step4 h2=s4t}

STEP 4 · LUCK {#s4k .step-kicker i18n=text}

This step answers: the earlier sums assumed an infinite population — how much does chance matter when it is finite? Each generation black moths leave s times more offspring than pale ones (s = 0.02 means 2% more), then N moths are drawn **at random** from all the offspring to form the next generation. Wobble that comes purely from this sampling is **genetic drift**. Starting from p = 10%, every population eventually ends with black taking over completely (**fixed**) or vanishing (**lost**). Each line is one population; the readout compares the running tally with the approximate formula (1 − e^(−2Nsp)) ÷ (1 − e^(−2Ns)). Rule of thumb: when N·s is much bigger than 1 selection rules; when it is much smaller than 1 luck does. Someone has counted this drift in bottles of real fruit flies; see <a class="xlink" href="../../../biology/ecology/how-evolution-works/#ch4">How Does Evolution Work?, chapter 4</a>. The number of surnames in a village shrinks for the same reason; see <a class="xlink" href="../../../society/population/why-so-many-people-share-a-surname/#ch3">Why Do So Many People Share a Surname?, chapter 3</a>. A new word can also spread either because it is preferred or by luck; see <a class="xlink" href="../../../language/change/how-languages-change/#ch5">Why Languages Change, chapter 5</a>. {#s4e .explain}

::: html step4-1
c4title: Black share in 20 populations (across: generation)
s4lgFix: Orange: black ends up fixed
s4lgLost: Grey: black ends up lost
s4lgStart: Dashes: starting share, 10%
nSlider4: Population size N
sSlider4: Breeding advantage of black s
run4: Run 20 more populations
clear4: Clear the tally
:::

What to watch: with N = 1000 and s = 0.02 (N·s = 20) nearly every line climbs to 100%. Drop N to 10 (N·s = 0.2): the lines jump about, black is mostly lost, and the result looks much like s = 0. {#s4hint .hint i18n=text}

::: strings
s4lgOpen: White: undecided within {T} generations
s4readout: N = {N}, s = {s}, N·s = {ns}. {runs} populations so far: black fixed in {fix} ({pf}%), lost in {lost}{open}. The approximate formula gives a fixation chance of {u}%; with no advantage (s = 0) it would equal the starting share, 10%.
s4open: , undecided within {T} generations in {o}
s4empty: N = {N}, s = {s}, N·s = {ns}: the approximate formula gives a fixation chance of {u}%. Press “Run 20 more populations”.
:::

## Natural selection, taken apart {#step5 h2=s5t}

STEP 5 · WRAP-UP {#s5k .step-kicker i18n=text}

::: html step5-1
s5fin: **Conditions:** variation, inheritance, and unequal survival or breeding; drop any one and the share stops moving in a direction. **Direction:** set by the surroundings: black wins on dark bark, pale wins on pale bark, and when the surroundings turn back, so does the population, with a lag. **Pace:** log-odds rise by ln r per generation, so 1% to 99% takes about 9.19 ÷ ln r generations. **Luck:** in small populations drift can swamp a weak advantage; selection only acts reliably when N·s is much bigger than 1. No moth “wants” to change colour: the change is a statistical result of who survives and breeds. Change over much longer times is recorded in fossils; for how fossils are dated, see <a class="xlink" href="../../../earth/geo/how-rocks-form/#ch9">The Rock Cycle, chapter 9</a>.
quizPrompt: Quick check: which is the most accurate explanation for black moths increasing in industrial areas?
quizA: Moths darkened themselves to hide from birds and passed that change on.
quizB: Black moths on black bark were eaten less, so more of them survived and bred, and their offspring were black too.
quizC: Soot turned each moth’s wings black directly.
check: Check
boundary: Where the model stops: colour is treated as one gene with two types, ignoring dominance and paired chromosomes; eaten chance proportional to tone difference is this page’s assumption; the step-3 bark curve is a sketch, not measured data; the historical figures are commonly quoted records, and “about 1% in 1848” is this page’s assumption; details of the classic peppered-moth experiments were disputed, and later repeat studies supported bird predation as the main cause. The step-4 formula is an approximation that drifts from the simulation when N is very small.
linksTitle: Where to next
lk1: → DNA Replication, step 4: where variation starts — mutation
lk2: → Meiosis, step 2: how the same parents produce different offspring
lk3: → Genetics & Probability, step 0: where offspring alleles come from
lk4: → Population Ecology, step 2: predator and prey numbers rising and falling
:::

::: strings
correct: Right: the change happens at the level of which individuals survive and breed, not individuals changing themselves.
wrong: Look at step 1 again: switch off inheritance or unequal survival and the share stops changing. Individuals do not change colour because they need to.
:::

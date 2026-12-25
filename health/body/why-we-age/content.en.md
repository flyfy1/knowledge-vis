---
lang: en
title: Why We Age · An Interactive Long-form Essay
desc: The body repairs itself every day—so why does the repair eventually fall behind? Starting from the Gompertz curve where adult mortality doubles every eight years, through the evolutionary selection shadow and antagonistic pleiotropy, reliability theory of redundant machines, telomeres and cellular senescence, caloric restriction across species, why life expectancy rose while maximum lifespan barely moved, healthspan vs lifespan, and the frontier of ageing research.
---

::: strings
nav.back: ← Knowledge Index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.yr: age {v}
u.yrs: {v} yr
u.gen: gen {v}
u.gens: {v} gen
na: —
:::

# Why We Age {#hero}

::: strings
kicker: Health & the Body · The Body · An Interactive Essay
:::

**An AI wrote this page, and no doctor has reviewed it.** Get medical help for symptoms, and do not change your medicines because of this page. {#nodoc .note}

The body repairs itself every day—<br>so why does the repair eventually fall behind? {.sub}

At thirty, the chance of dying within a year is less than one in a thousand; by eighty, it is around five percent. Yet the cells in that same body are constantly being replaced: the gut lining turns over in days, red blood cells in months, the outer skin in weeks. How can a machine whose parts are routinely swapped out grow steadily older—and grow older faster and faster with each passing decade? **Ageing is not simply parts wearing out on a timer. It is the joint result of an evolutionary budget, the mathematics of a redundant machine running out of spares, and a handful of repair pathways slowly falling behind.** Chapter 1 looks at the curve that almost all mammals share: mortality doubling every eight years. Chapters 2 and 3 ask the evolutionary question: why natural selection stops caring about old age, and even locks late-life harms into the genome. Chapter 4 switches to engineering: how a machine whose parts do not age at all can still produce the same exponential curve from initial defects and shrinking redundancy. Chapters 5 and 6 step inside the cell to examine telomere counters and the chronic inflammation triggered by senescent cells. Chapter 7 tests caloric restriction: why eating less extends lifespan in worms and mice, yet shrinks in primates. Chapters 8 and 9 separate the population from the individual: why life expectancy doubled while maximum lifespan barely moved, and whether extra years are healthy years. Chapter 10 surveys the frontier, and Chapter 11 lists what currently has solid human evidence. {.lead}

This essay was written by AI. Every model here is a simplified toy: numbers are computed by code on this page, parameters are chosen to make the mechanisms clear, and the closing paragraph of each chapter states what the model leaves out. It explains mechanisms and evidence, not personal medical or anti-ageing advice; consult a clinician before starting any drug or extreme dietary regimen. Before reading, it helps to know the basics of homeostasis and feedback ([[body-in-balance#ch1|Body in Balance, Ch. 1]]), how natural selection works ([[natural-selection#step2|Natural Selection]]), how DNA replication copies a template ([[dna-replication#step3|DNA Replication]]), and how to tell correlation from causation ([[how-we-know-what-causes-what#ch1|How We Know What Causes What, Ch. 1]]). Those are linked rather than retaught. {.note}

## Mortality Doubles Every Eight Years {#ch1}

::: strings
toc: Mortality doubles every 8 years
:::

Adult yearly death risk is the sum of two parts: an age-independent background risk and an ageing risk that doubles roughly every eight years from age thirty. As long as the doubling time stays fixed, cutting the baseline ageing risk in half merely shifts the entire lifespan distribution later by one doubling time. {.law}

In 1825, the British actuary Benjamin Gompertz examined death registers from several cities and noticed something striking: past early adulthood, the yearly probability of dying does not rise in a straight line or at random—it climbs exponentially with age. On a logarithmic scale, adult mortality is almost a straight upward-sloping line. Thirty-five years later, in 1860, another actuary, William Makeham, added a constant floor to that line: regardless of age, some hazards—accidents, infections, violence—have little to do with ageing and set a baseline risk.

Put together, they form one of the most durable equations in demography and actuarial science, the **Gompertz–Makeham law**:

**Yearly death risk h(x) = A + g₃₀ × 2^((x − 30) / D)**

Here **A** is the age-independent Makeham floor, **g₃₀** is the ageing-related risk at age thirty, and **D** is the **mortality rate doubling time**. In modern high-income countries, D for adult humans is around 8 years—meaning that every 8 years you age, your odds of dying in the coming year roughly double.

With this page's default parameters (A = 0.0002, g₃₀ = 0.0006, D = 8 years), the yearly risk at age 30 is {=ch1.h30}%. By age 50, the background floor has not moved, while the ageing term has doubled two and a half times, lifting total risk to {=ch1.h50}%. By age 80, the ageing term has doubled more than six times, pushing yearly risk to {=ch1.h80}%—more than fifty times higher than at thirty, with the Makeham floor A reduced to a rounding error.

::: diagram dg-gm keys=dg.gm
cap: Figure 1: Log-scale decomposition of the Gompertz–Makeham curve. The cyan dashed line is the age-independent floor A; the gold dashed line is the ageing term doubling every 8 years; adding them gives the red total mortality. The floor is visible in youth, while old age is ruled by the slope.
aria: Schematic diagram: x-axis from age 30 to 90, y-axis is log mortality. Horizontal cyan dashed line for background risk A, upward gold dashed line for ageing term, red total curve starts near A at 30 and merges into the gold slope.
y: Yearly death risk (log)
x: Age
makeham: Background A (age-independent)
gomp: Ageing (doubles / D yr)
total: Total hazard A + ageing
a30: 30
a60: 60
a90: 90
:::

When hazard rises exponentially, the fraction still alive—the survival curve S(x)—forms a cliff that starts flat and plunges steeply. Among those alive at 30, {=ch1.s80}% still reach 80; between 80 and 100, that remaining cohort is rapidly swept away, leaving only {=ch1.s100}% at age 100, with the 1% mark falling at age {=ch1.p1}. Because risk explodes after 80, ages at death are left-skewed rather than symmetric: the mean age at death is {=ch1.mean}, the median is {=ch1.med}, and the most common (modal) age at death is even later, at {=ch1.mode}.

There is a counterintuitive piece of arithmetic hidden inside that exponential. Suppose there were no background risk (A = 0) and a miracle therapy cut your starting ageing risk g₃₀ in half—meaning your physiological wear at every age is half what it used to be. Would lifespan double? No. Multiplying an exponential by 1/2 is algebraically identical to shifting x by D: g₃₀/2 × 2^((x−30)/D) = g₃₀ × 2^((x−D−30)/D). The entire survival curve merely shifts right by nearly D years—{=ch1.medHalf} years at the median in this model. To stretch lifespan rather than translate it, changing the slope D matters far more than shifting the baseline.

Use the model below to adjust A, g₃₀, and D and watch how mortality, survival, and key age landmarks respond.

::: lab ch1-model
model.title: The Gompertz–Makeham curve: baseline vs slope
model.how: The solid cyan curve shows the share of 30-year-olds still alive at each age; the dashed grey line is the default baseline; the red curve is log-scale yearly death risk; and the gold dot marks median age at death. Try halving g₃₀ first, then stretching the doubling time D from 8 to 12 years to see which reshapes the tail.
ctl.a: Background risk A
ctl.g: Starting ageing risk g₃₀
ctl.d: Doubling time D
cv.aria: Survival and log-hazard curves from age 30 to 115: cyan is current survival, red is log hazard, dashed grey is baseline survival
cv.x: Age (years)
cv.y: Survival / log risk
cv.surv: Current survival
cv.haz: Yearly risk (log)
cv.base: Default baseline
read.h30: Risk at age 30
read.h80: Risk at age 80
read.med: Median age at death
read.mode: Modal age at death
read.s100: Alive at 100
read.p1: Age when 1% remain
say.line: With doubling time {d} years, median age at death is <em>{med}</em>, modal age is {mode}, and {s100}% reach 100.
:::

This eight-year doubling curve is not a human quirk. Fruit flies double their mortality roughly every dozen days; mice every few months; dogs, horses, and macaques each have their own doubling time. That raises a deep evolutionary puzzle: if natural selection can engineer focusing eyes and adaptive immune systems, why did it not stretch D to infinity and build an unageing organism?

This model begins at age 30 and omits the high-then-falling mortality of infancy and childhood (Chapter 8 adds them back). In real populations past 95 or 100, mortality growth often decelerates or approaches a plateau rather than climbing along the straight log line forever; Chapter 4's reliability model shows why. {.take}

## Why Natural Selection Ignores Old Age {#ch2}

::: strings
toc: Why selection fades with age
:::

Even if an animal never aged at all, predators, famine, parasites, and accidents thin out the cohort over time. By the time an organism reaches an advanced age, the share of lifetime reproduction still ahead is tiny—creating an evolutionary "selection shadow". {.law}

In 1952, British biologist Peter Medawar proposed a thought experiment. Imagine a laboratory shelf full of glass test tubes that never age—a ten-year-old tube is chemically identical to a brand-new one. Yet every year, clumsy lab workers break 5% of the surviving tubes at random. After twenty years, fewer than 40% remain; after sixty years, only about 5% are left. Now ask: if a manufacturing flaw causes a tube to shatter spontaneously on its sixtieth birthday, how much does that flaw hurt the lab's stock of tubes? Hardly at all, because 95% of tubes were already broken by accidents before they ever reached sixty.

Genomes face the same arithmetic. In the wild, animals rarely die of old age; they are eaten, starved, frozen, or killed by infection. Because external hazards are always present, **the later a gene variant acts, the larger the share of its carrier's offspring that have already been born before the harm appears**.

In 1966, evolutionary biologist W. D. Hamilton formalised this insight as **Hamilton's force of selection**. In a stationary population (r = 0) with constant adult external mortality e and steady reproduction starting at maturity age mat, a mutation that kills its carrier at age a only costs the fraction of lifetime reproduction that still lies ahead of age a. As long as e > 0, that remaining reproductive value decays exponentially:

**Force of selection s(a) = e^(−e × (a − mat)) (for a ≥ mat; 1 before maturity)**

With our default numbers—a mild wild mortality of e = 5% per year and maturity at mat = 15—a lethal mutation acting at age 20 faces {=ch2.s20}% of full selection, whereas one delayed until age 60 faces only {=ch2.s60}%. Under mutation–selection balance, the equilibrium frequency of a dominant harmful allele is roughly μ/s. As selection weakens, the allele accumulates in inverse proportion: a mutation acting at 60 settles at {=ch2.ratio} times the frequency of one acting at 20, while in an unageing world only {=ch2.alive}% of individuals even survive to 60. By around age {=ch2.blind}, selection drops below the mutation rate itself (default μ = 10⁻⁵): evolution is effectively blind past that point.

::: diagram dg-selection keys=dg.selection
cap: Figure 2: The evolutionary selection shadow. Before maturity, dying means zero offspring, so selection is 100%. After maturity, external hazards whittle down remaining reproduction; inside the shadow on the right, late-acting harmful mutations cost too little to be purged.
aria: Schematic diagram: x-axis is age, y-axis is force of selection. Flat at 100% before maturity, exponential decline afterward, with a red shaded selection shadow at older ages where late mutations accumulate.
y: Force of selection s(a)
x: Age
mat: Maturity
force: Remaining reproduction
shadow: Selection shadow
accum: Late mutations accumulate
:::

This is Medawar's **mutation accumulation theory**. It explains why lethal dominant mutations such as Huntington's disease persist in the human gene pool: symptoms typically appear between 35 and 50, after most reproduction in ancestral environments had already occurred, leaving selection too weak to scrub them out completely.

The converse holds across species. Raise external mortality to 10% a year (a mouse dodging owls and snakes) and selection at age 40 drops to {=ch2.s40e10}%—a wild mouse rarely sees year two, so evolution never invests in parts built for year three. Conversely, when lineages evolve flight (bats, birds) or armour (turtles), external mortality e plummets, pushing the selection shadow far to the right and multiplying lifespan several-fold relative to land mammals of the same size.

::: lab ch2-model
model.title: Hamilton's force of selection: how external hazard creates the shadow
model.how: The gold curve shows the force of selection s(a) on a mutation acting at age a; the dashed violet curve shows survival under external hazard alone. Drag external mortality e to see how fast selection collapses at your chosen onset age (red dot) and how high a 60-year-old mutation accumulates relative to a 20-year-old one.
ctl.ext: External yearly hazard e
ctl.age: Mutation onset age a
ctl.mat: Age at maturity mat
cv.aria: Force of selection and survival declining with age: gold is s(a), dashed violet is survival, red shading marks where selection falls below 20%
cv.x: Age (years)
cv.y: Selection / survival
cv.force: Force of selection s(a)
cv.alive: Share alive at age a
read.s20: Selection at age 20
read.sa: Selection at chosen age
read.ratio: Accumulation vs age 20
read.alive: Alive at chosen age
read.blind: Age selection goes blind
say.line: Delaying onset to <em>age {age}</em> cuts selection to {sa}% (only {alive}% survive that long), letting the allele accumulate {ratio}× higher than at 20.
:::

Mutation accumulation is only half the evolutionary story, however. It describes bad genes that happen to strike late and get ignored. What if a gene actively helps you when you are young—at the price of hurting you when you are old?

This clean toy model assumes zero intrinsic ageing, constant fecundity after maturity, and zero population growth. In reality, fertility declines with age in many species while grandparental care can add indirect fitness—pulling the selection shadow slightly earlier or later. {.take}

## Early Gain, Late Cost {#ch3}

::: strings
toc: Early gain, late cost
:::

If a gene boosts reproduction slightly in youth, natural selection can drive it to fixation even when it imposes a much larger mortality penalty in old age—because early years carry far more weight on the evolutionary ledger. {.law}

In 1957, American evolutionary biologist George C. Williams proposed a more active mechanism: **antagonistic pleiotropy**. A single gene often influences more than one trait (pleiotropy); if it helps early in life and harms late in life (antagonistic), selection must weigh the two. Because external mortality discounts the future, a small early gain easily outweighs a steep late cost.

We can do the exact accounting. In a population with external hazard e = 5% and maturity at 15, suppose a new allele raises fecundity by b = 10% during ages 15–29, while adding c = 1% extra yearly death risk from age L = 60 onward. One percent every year for decades sounds heavy. Yet in lifetime reproduction, wild-type R₀ is 9.64 and carrier R₀ is 10.01—a relative fitness gain of {=ch3.wpct}%.

Any net edge lets selection take over. Starting at 1% frequency, following p′ = p·w / (p·w + 1 − p), the allele crosses 50% in {=ch3.half} generations and marches toward fixation. Later, when descendants move into a safe modern world free of predators and famine where reaching 60 is routine, the deferred bill comes due: on Chapter 1's modern mortality curve, carriers lose {=ch3.lost} years of life expectancy at age 15. Even if the cost starts at L = 40, the allele still nets {=ch3.w40pct}% in the wild—and costs {=ch3.lost40} years in a protected world.

::: lab ch3-model
model.title: Antagonistic pleiotropy: evolutionary ledger vs modern lifespan cost
model.how: The curve tracks the allele's frequency over 300 generations. Raise early fecundity gain b, move late cost onset L earlier, or lower external hazard e to see when selection favours the trade-off and how many years it costs in a modern safe environment.
ctl.b: Early fecundity gain b (15–29)
ctl.c: Late extra hazard c
ctl.late: Cost onset age L
ctl.ext: Wild external hazard e
cv.aria: Allele frequency trajectory over 300 generations from 1% starting frequency
cv.x: Generations
cv.y: Allele frequency
cv.freq: Carrier share
read.w: Relative fitness w
read.half: Generations to 50%
read.final: Frequency at gen 300
read.lost: Modern lifespan lost
say.fix: Early gains outweigh late costs (w = <em>{w}</em>); the allele passes 50% by generation {half} and costs <em>{lost} years</em> in a protected world.
say.lost: Late costs are too steep or too early (w = <em>{w}</em>); selection purges the allele down to {final}% by generation 300.
say.neutral: Early and late effects nearly balance (w = <em>{w}</em>); selection barely moves it, with a modern cost of {lost} years.
:::

Twenty years later, in 1977, Thomas Kirkwood translated Williams's logic into an energy budget: the **disposable soma theory**. Every organism has limited metabolic energy to split between reproduction and somatic maintenance (DNA repair, protein quality control, immune surveillance). Spending enough energy to keep the soma pristine for two centuries is pointless if a fox eats you in year five; competitors who skimp on late-life maintenance and put the savings into an extra litter win. Evolution's optimum is not immortality—it is keeping the body just good enough until reproduction is done.

Real biology matches this ledger. Experimental evolution in fruit flies—breeding only from older females for dozens of generations—routinely doubles lifespan, at the price of lower early fecundity. In humans, inflammatory genes that clear childhood infections vigorously can drive atherosclerosis and neurodegeneration in old age; the tumour suppressor p53 blocks cancer in youth by locking damaged cells into senescence, yet accumulating senescent cells degrade tissues later (Chapter 6); and the APOE4 allele, the strongest genetic risk factor for late-onset Alzheimer's disease, has been associated in high-infection settings with better early-life resistance to parasites and diarrhoea.

Evolution explains *why* selection permits ageing. It does not yet explain why physical breakdown takes the specific mathematical form of an exponential curve—and why mortality can flatten at extreme old age.

This toy model tracks a single dominant locus with discrete generations and constant adult fecundity; real life-history traits are polygenic and shaped by age-varying fertility. For how likely a useful new gene is to spread at all, see [[how-evolution-works#ch3|How Evolution Works, chapter 3]]. {.take}

## Reliability Theory: Machines That Run Out of Redundancy {#ch4}

::: strings
toc: Machines running out of spares
:::

Even if every individual part in the body never ages at all (constant failure rate), a system built of vital blocks in series—each containing parallel redundant parts with random initial defects—naturally produces an exponential Gompertz-like mortality rise in adulthood followed by a late-life plateau. {.law}

Now switch from evolution to engineering. In 2001, Leonid Gavrilov and Natalia Gavrilova borrowed **reliability theory** from aerospace and nuclear engineering to show that you do not need an internal "ageing clock" to get a Gompertz curve.

Picture the body as **n** vital blocks (heart, lungs, brain, kidneys, key metabolic pathways) wired in **series**—if any single block fails completely, the organism dies. Inside each block, nature packs **parallel** redundant elements (hepatocytes, nephrons, redundant capillaries): as long as at least **one** element in a block still works, the block keeps running. Suppose every element is completely non-ageing: its yearly failure probability is a fixed constant **k** (say, 1% per year, like a capacitor with no wear-out).

::: diagram dg-reliability keys=dg.reliability
cap: Figure 3: Organism architecture in reliability theory. Vital blocks sit in series (one dead block stops the whole system), while redundant elements sit in parallel inside each block (all must fail to kill the block). When the third block exhausts its last green spare, the chain breaks.
aria: Schematic diagram: three boxes in series representing vital blocks, each containing three circles in parallel. The first two boxes still have green working circles; the third has all three red, breaking the line.
top: Vital blocks in series: one failed block stops the system
b1: Block 1 (2)
b2: Block 2 (1)
bn: Block n (0)
foot: Parallel spares: one working part keeps the block alive
:::

Here comes the crucial fork: was every block built perfectly at birth, or did construction leave random defects?

If every block starts completely full with m working elements (16 here), almost no block can lose all 16 parts in early life. Mortality sits near zero for decades and then shoots up as a steep **power law** (a Weibull curve)—curved upward on a log plot rather than straight.

Now add realistic developmental noise: the number of working elements in each block follows a Poisson distribution with mean **λ** (blocks born with zero elements are non-viable and filtered out embryonically). Everything changes:

- Blocks born with only 1 or 2 working elements begin failing in young adulthood, creating a realistic adult baseline (with defaults n = 1000, λ = 16, k = 0.01, yearly risk at 30 is {=ch4.h30}%). {#b1}
- As decades pass, blocks with modest redundancy exhaust their spares one after another; between ages 40 and 80, the effective doubling time is {=ch4.dbl4080} years—strikingly close to the human 8-year figure—with a median lifespan of {=ch4.med} years. {#b2}
- Past 80 or 100, survivors mostly hold blocks down to their last spare; the doubling time slows to {=ch4.dbl80100} years between 80 and 100 and eventually approaches a ceiling plateau of **n × k** ({=ch4.plat} per year here, the failure rate of n single parts in series). {#b3}

::: lab ch4-model
model.title: Reliability theory: how unageing parts generate a Gompertz curve
model.how: The y-axis is log mortality and the dashed grey line is Chapter 1's human Gompertz curve. Switch between "initial defects (Poisson)" and "fully built (no defects)" to watch the curve flip from Gompertz-like to Weibull, then tune mean redundancy λ and part failure rate k.
ctl.defects: Initial defects (Poisson)
ctl.full: Fully built (no defects)
ctl.lam: Mean spares per block λ
ctl.k: Part failure rate k
cv.aria: Log mortality vs age: gold or cyan for reliability model, dashed grey for human Gompertz reference
cv.x: Age (years)
cv.y: Yearly risk (log)
cv.rel: Reliability model
cv.gomp: Human Gompertz ref
read.h30: Risk at age 30
read.dbl1: Doubling time 40–80
read.dbl2: Doubling time 80–100
read.med: Median lifespan
read.plat: Theoretical plateau n·k
say.defects: With unageing parts and uneven starting redundancy (mean {m}), ages 40–80 follow a near-exponential slope with doubling time <em>{dbl1} years</em>, slowing to {dbl2} years after 80 toward a plateau of {plat}/yr.
say.full: With every block built full to {m} parts, early mortality vanishes, median lifespan jumps to <em>{med}</em>, and risk climbs steeply as a power law.
:::

Reliability theory supplies a vital mathematical bridge: even without a central ageing program, a multi-block system that absorbs random damage by burning through redundancy naturally generates exponential mortality growth in midlife and deceleration at extreme old age—a pattern observed in millions of flies, worms, and (with ongoing statistical debate) human centenarians. In the defect-free limit, median lifespan jumps to {=ch4.fmed}.

This model treats blocks as independent and non-regenerating; in real organisms, tissues actively repair and replace parts, so the effective rate k represents net loss where damage outpaces repair. The next two chapters look inside the cell to see why repair eventually falls behind. {.take}

## Telomeres and the Cell Division Counter {#ch5}

::: strings
toc: Telomeres and division limits
:::

Normal human somatic cells stop dividing after a few dozen rounds in a dish because every round of DNA copying clips a little off the protective "telomere" caps at chromosome ends—a hard boundary set to trade late-life tissue renewal for cancer protection. {.law}

Until the 1960s, many biologists believed somatic cells were immortal in culture and that ageing belonged only to whole organs. In 1961, Leonard Hayflick and Paul Moorhead overturned that view with human embryonic fibroblasts: after roughly 40 to 60 population doublings, normal cells invariably stopped dividing, even in fresh medium—a ceiling now called the **Hayflick limit**. For how the body normally replaces its cells, see [[how-cells-divide#ch10|What Is Mitosis?, chapter 10]].

Why can a cell count its divisions? The answer lies in the geometry of DNA copying ([[dna-replication#step3|the end-replication problem]]). DNA polymerase only synthesises in one direction and needs a short RNA primer to start. When it reaches the very tip of a linear chromosome and that final RNA primer is removed, the polymerase cannot fill the gap left behind. Every division therefore **clips a short stretch off the end of each chromosome**.

To protect essential genes, evolution capped chromosome ends with thousands of repeats of a non-coding sequence (`TTAGGG` in humans) bound by protective proteins—like the plastic aglets on shoelace tips. Without these **telomeres**, exposed chromosome ends would look like broken DNA and get stitched together into chaotic rearrangements.

::: diagram dg-telomere keys=dg.telomere
cap: Figure 4: Telomeres act as a division counter. Each cell division trims the gold cap until it hits a critical threshold and halts division; germ cells and some stem cells use telomerase to rebuild the cap.
aria: Schematic diagram: four horizontal bars showing chromosome ends shortening at 0, 20, and 50 divisions until hitting the red Hayflick limit, plus a green telomerase-restored stem cell bar below.
d0: Division 0
d20: Division 20
d50: Division 50
stop: Growth arrest
limit: Hayflick limit
stem: Stem cell / telomerase
note: Shorter every division unless telomerase rebuilds it
:::

Once a telomere wears down to a critical length, the exposed tip triggers a DNA-damage alarm (activating p53 and related checkpoints) that locks the cell out of the cell cycle permanently. Germ cells cannot afford this countdown, or each generation would inherit shorter chromosomes. In 1984, Elizabeth Blackburn and Carol Greider (sharing the 2009 Nobel Prize with Jack Szostak) discovered **telomerase**, a reverse transcriptase carrying its own RNA template that rebuilds lost `TTAGGG` repeats.

Telomerase is active in germ cells, early embryos, and certain adult stem cells, but switched off in most mature somatic tissues. Why switch it off? Return to Chapter 3's trade-off: **if every somatic cell kept telomerase running, any cell that gathered oncogenic mutations could divide forever**. Indeed, roughly 85–90% of human cancers reactivate telomerase to achieve immortality. Turning telomerase off trades late-life regenerative decline for cancer suppression in youth.

Yet telomeres are not the sole master clock of ageing. Laboratory mice have telomeres several times longer than humans, yet live only two to three years; post-mitotic neurons and heart muscle cells age without dividing much at all. What integrates telomere shortening, radiation, oxidative stress, and metabolic wear into tissue decline is **cellular senescence** and the inflammation it spreads.

## Senescent Cells, Damage Accumulation, and Inflammation {#ch6}

::: strings
toc: Senescent cells and inflammation
:::

A severely damaged cell faces three fates: repair, programmed suicide, or locking itself into "senescence". Young immune systems clear senescent cells promptly; ageing immune systems fall behind, letting these non-dividing cells pile up and bathe nearby tissues in chronic inflammatory signals. {.law}

When a cell suffers critical telomere erosion, double-strand DNA breaks, or oncogene activation, it chooses among three paths: **repair** and resume work; **apoptosis** (clean, programmed self-destruction); or **cellular senescence**—permanently arresting its cell cycle while staying metabolically active.

::: diagram dg-senescence keys=dg.senescence
cap: Figure 5: Three fates of a damaged cell and the SASP feedback loop. Senescence prevents damaged cells from turning cancerous, but if the immune system fails to clear them, their inflammatory secretions (SASP) damage neighbours and create more senescent cells.
aria: Schematic diagram: damaged cell branching to repair, apoptosis, and senescence; senescence leads to SASP secretion and chronic inflammation, while immune clearance on the left slows with age.
dmg: Severe DNA / telomere damage
repair: Repair
apop: Apoptosis
sen: Senescence
sasp: Secretes SASP
infl: Tissue damage & spread
imm: Immune clearance
slow: Fast in youth, slows in old age
:::

In the short term, senescence is a clever emergency tool. In wound healing or embryonic remodelling, senescent cells secrete a cocktail of cytokines, chemokines, and matrix-degrading enzymes known as the **senescence-associated secretory phenotype (SASP)**—including IL-6 and TNF-α. SASP acts like a construction flare, summoning macrophages and natural killer cells to clear the damaged cell and make room for fresh tissue.

The trouble begins when clearance falters. As the immune system itself ages (thymic involution, narrowing T-cell repertoire), senescent cells accumulate in fat, blood vessels, cartilage, kidneys, and lungs. Their persistent SASP bathes tissues in a low-grade, sterile fire known as **inflammaging**.

Like a rotting apple in a crate, chronic SASP nudges healthy neighbours toward senescence, stiffens stem-cell niches, and weakens collagen caps in arterial plaques.

Broadening the lens, telomeres and senescence are only part of a connected network. In 2013, Carlos López-Otín and colleagues organised cellular and molecular ageing into nine **hallmarks of ageing** (expanded to twelve in 2023):

- **Primary damage**: genomic instability (tens of thousands of daily DNA lesions with imperfect repair), telomere attrition, epigenetic alterations (drift in DNA methylation and histone marks that blurs cell identity), loss of proteostasis (misfolded protein aggregates outrunning chaperones and proteasomes), and disabled macroautophagy. {#b1}
- **Antagonistic responses**: deregulated nutrient sensing (Chapter 7), mitochondrial dysfunction (leaky power plants producing less ATP and more reactive oxygen species), and cellular senescence. {#b2}
- **Integrative consequences**: stem-cell exhaustion, altered intercellular communication, chronic inflammation (inflammaging), and—added more recently—gut microbiome dysbiosis. For how much grey hair has to do with stem cells running out in the follicle, see [[why-hair-turns-grey#ch3|Why Does Hair Turn Grey?, chapter 3]]. {#b3}

Because these hallmarks form an interconnected web rather than a single linear chain, fixing one node in isolation often yields modest gains—whereas turning down a master nutrient-sensing switch affects many nodes at once.

## Does Eating Less Extend Life: From Worms to Monkeys {#ch7}

::: strings
toc: Does eating less extend life?
:::

Cutting calories by 20–40% reliably extends lifespan by 30% to 100% in yeast, worms, flies, and mice. In long-lived rhesus monkeys, however, the benefit shrinks dramatically and depends heavily on how unhealthy the control diet was to begin with. {.law}

In 1935, Clive McCay at Cornell reported a counterintuitive finding: rats fed a nutrient-complete diet restricted to roughly two-thirds of normal calories stayed smaller, yet lived 30–40% longer than littermates allowed to eat freely.

Over the next decades, **caloric restriction** (reducing calories without malnutrition) became the gold standard for extending lifespan across yeast, *C. elegans* worms, fruit flies, and rodents, delaying cancer, diabetes, and cardiovascular decline alike.

Why does mild hunger buy time? In the 1990s, Cynthia Kenyon showed that mutating a single gene in *C. elegans*—`daf-2`, encoding an insulin/IGF-1 receptor—doubled worm lifespan. That discovery mapped out an ancient **nutrient-sensing network** shared across animals:

- **Insulin / IGF-1 and mTOR** act as "feast switches": when glucose and amino acids are plentiful, they drive growth, cell division, and reproduction while throttling back autophagy and stress repair. {#b1}
- **AMPK and Sirtuins** (which depend on NAD⁺) act as "famine switches": when cellular energy dips, AMPK brakes mTOR, pausing reproduction and shifting scarce resources into DNA repair, autophagy, and survival. {#b2}

This echoes Chapter 3's disposable soma theory. A wild mouse facing a famine cannot afford to spend its last calories on a litter that will starve; evolution gave it an emergency switch to halt reproduction and hunker down in repair mode until food returns.

The catch is that **this famine bonus varies enormously across species**.

::: diagram dg-species keys=dg.species
cap: Figure 6: Relative lifespan extension from caloric restriction across species (schematic summary). Short-lived species that normally pour energy into rapid reproduction have large room to shift into maintenance; long-lived primates already invest heavily in maintenance.
aria: Schematic horizontal bar chart comparing relative lifespan extension under caloric restriction in worms/yeast, mice, rhesus monkeys, and humans.
yeast: Worms / yeast
yeastv: +30% to +100%+
mouse: Lab mice
mousev: +15% to +40%
monkey: Rhesus monkeys
monkeyv: ~0% to +10% (diet-dependent)
human: Humans
humanv: Long-term lifespan unknown
x: Relative lifespan gain (schematic)
:::

Two landmark, twenty-year rhesus monkey trials tested whether the rodent result holds in primates. In 2009, the University of Wisconsin reported that 30% caloric restriction improved health and reduced age-related deaths. Three years later, the US National Institute on Aging (NIA) published its parallel monkey study—and found **no** lifespan extension at all.

When the two teams pooled and compared their data in 2017, the reason proved strikingly simple: Wisconsin's control monkeys ate a high-sugar, semi-purified diet *ad libitum* and became overweight, whereas NIA's controls ate a natural-ingredient, low-sugar diet in controlled portions. In primates, most of the benefit came from **not overeating a poor diet**. Moving from overfed to lean and healthy clearly improves metabolic health, yet starving a healthy primate does not dramatically stretch its natural lifespan ceiling.

In humans, two-year randomised trials such as CALERIE (roughly 12–15% calorie reduction in healthy adults) improved blood pressure, lipids, insulin sensitivity, and inflammatory markers, at the cost of modest losses in bone mineral density and lean muscle mass. Eating sensibly protects health; it is not a fountain of youth.

## Life Expectancy Soared, Maximum Lifespan Barely Moved {#ch8}

::: strings
toc: Life expectancy vs max lifespan
:::

Human life expectancy doubled since the late nineteenth century mainly because infant and early-adult external mortality collapsed, turning the survival curve into a rounded rectangle. The adult eight-year doubling slope barely moved, leaving the human lifespan record stuck near 122. {.law}

History books often state that "ancient people only lived to thirty-five", leading many to picture thirty-five-year-olds as decrepit elders. That confuses **life expectancy at birth** with the **rate of ageing**.

Demographers compute period life expectancy from a **period life table**: take the observed death rates at every age in a single year and ask how long a hypothetical newborn would live if it experienced those rates at each birthday. Adding infant mortality q₀ and childhood mortality (ages 1–14) to Chapter 1's adult curve completes the table.

Compare two illustrative profiles. Our "high external mortality" preset mimics an industrial country around 1900: infant mortality q₀ = 15%, childhood and adult background risk high (A = 0.005 from tuberculosis, childbirth, typhoid, and accidents). Under those rates, {=ch8.u5H}% of babies die before age 5, dragging life expectancy at birth e₀ down to {=ch8.e0H} years. Yet anyone who survives to age 15 can expect to reach {=ch8.e15H}, and a 65-year-old still has {=ch8.e65H} years ahead.

Now switch to the "modern low external mortality" preset: infant mortality drops to 0.4% and adult background risk A falls to 0.0002 thanks to clean water, sanitation, vaccines, antibiotics, obstetrics, and emergency medicine. Under-five mortality plunges to {=ch8.u5L}%, and life expectancy at birth jumps by more than thirty years to {=ch8.e0L}! Look at the far tail, however: expected age at 15 moves from {=ch8.e15H} to {=ch8.e15L}, the age at which 1% survive shifts only from {=ch8.p1H} to {=ch8.p1L}, and remaining life at 65 rises from {=ch8.e65H} to {=ch8.e65L} years.

::: lab ch8-model
model.title: Period life table: why average lifespan doubled while the ceiling barely moved
model.how: The gold curve is the current survival curve; the two dashed grey lines show the ~1900 and modern presets. Click the buttons to switch eras, or lower infant risk q₀ and background risk A without touching the doubling time D to see how much e₀ moves compared with the 1% tail.
btn.high: Preset: ~1900 high mortality
btn.low: Preset: modern low mortality
ctl.q0: Infant mortality q₀
ctl.a: Adult background risk A
ctl.g30: Starting ageing risk g₃₀
ctl.d: Doubling time D
cv.aria: Full survival curve from age 0 to 115: gold is current setting, dashed grey lines are ~1900 and modern references
cv.x: Age (years)
cv.y: Share surviving
cv.cur: Current survival
cv.ref: 1900 / modern ref
read.e0: Life expectancy at birth e₀
read.e15: Expected age at 15
read.e65: Remaining years at 65
read.u5: Under-5 mortality
read.p1: Age when 1% remain
say.line: Under these rates, life expectancy at birth is <em>{e0} years</em> ({u5}% die before 5), 15-year-olds average {e15}, and 1% pass <em>{p1}</em>.
:::

Demographers call this **mortality compression** or **rectangularisation of the survival curve**: over the past century, public health and medicine carried almost everyone safely past childhood and midlife up to the seventies and eighties—where the ageing cliff takes over.

Meanwhile, the documented human **maximum lifespan** record—Jeanne Calment at 122 years and 164 days in 1997—has stood untouched for nearly three decades, and supercentenarians past 115 remain exceedingly rare. Sanitation and medicine crushed q₀ and A, and blood-pressure drugs, statins, and surgery nudged g₃₀ downward (shifting the curve right by a few years), **but the roughly eight-year doubling time D has not been rewritten**. Against an exponential wall, shaving a few years off the baseline still leaves centenarians facing ~50% annual mortality.

## Are Those Extra Years Healthy Years? {#ch9}

::: strings
toc: Are extra years healthy?
:::

Curing a single major late-life disease and slowing ageing itself behave very differently on the survival ledger: eliminating one disease lets competing causes take over just a few years later, whereas slowing the overall ageing rate pushes both lifespan and healthspan forward together. {.law}

In 1980, Stanford physician James Fries proposed an optimistic hypothesis called **compression of morbidity**: if chronic diseases could be postponed closer to the end of life, people would stay healthy longer and spend fewer years disabled. The pessimistic counter-hypothesis—**expansion of morbidity**—warns that keeping frail patients alive with stents, dialysis, and drugs only stretches the years lived with chronic illness.

Real-world data sit in a **dynamic equilibrium**: cardiovascular deaths fell sharply, while years lived with dementia, frailty, and multimorbidity grew. Our Chapter 1 model makes the arithmetic behind this split crystal clear.

Suppose someone reaches treatment age T = 50 and faces two choices:
- **Cure one major cause of late-life death**: eliminate cancer or heart disease by cutting ageing mortality after 50 by a fixed share f = 30%. On an exponential curve, multiplying by 0.7 only shifts survival later by D × log₂(1 / 0.7) = {=ch9.cureDelay} years, adding just {=ch9.cureGain} years of remaining life expectancy at 50. Why so little? Because **the other 70% of ageing risks are still doubling every 8 years**—a phenomenon demographers call **competing risks**. {#b1}
- **Slow the rate of ageing itself**: stretch the doubling time after 50 by just X = 10% (so D becomes D / 0.9 ≈ 8.9 years). Remaining life expectancy at 50 rises from {=ch9.baseE} to {=ch9.nowE} years (a gain of {=ch9.gain} years), and the share reaching 100 more than doubles, from {=ch9.s100B}% to {=ch9.s100N}%. {#b2}

::: diagram dg-compression keys=dg.compression
cap: Figure 7: Healthspan (green) vs disabled/ill period (red) under three scenarios (schematic). Curing one disease often leaves other ageing processes to catch up quickly; slowing the underlying ageing rate aims to stretch healthy years along with total lifespan.
aria: Schematic diagram: three horizontal bars comparing baseline, curing one disease, and slowing overall ageing. Slowing ageing stretches the green healthspan segment substantially.
base: Baseline
cure: Cure one late disease (competing risks take over)
slow: Slow overall ageing rate
lh: Healthspan (independent)
lf: Illness / disability
:::

Use the model below to compare treatment age T, slowing fraction X, and single-cause cure fraction f.

::: lab ch9-model
model.title: Slowing ageing vs curing one cause: competing risks in action
model.how: The dashed grey line is conditional survival from age T on the default curve; the green curve is after intervention. First set single-cause cure f to 30% with X = 0 to see how little total life changes; then zero f and try slowing ageing by 10% or 20%.
ctl.t: Treatment start age T
ctl.x: Ageing rate slowed X
ctl.f: One cause removed f
cv.aria: Conditional survival from treatment age T to 115: dashed grey is baseline, green is intervention
cv.x: Age (years)
cv.y: Survival from age T
cv.now: After intervention
cv.base: Baseline
read.base: Baseline remaining years
read.now: New remaining years
read.gain: Years gained
read.s100: Share reaching 100
say.both: Starting at age {t}, slowing ageing by {x}% and removing {f}% of one cause adds <em>{gain} years</em>, with {s100}% reaching 100.
say.cure: Removing {f}% of one cause alone leaves other risks doubling on schedule, adding only <em>{gain} years</em>.
say.slow: Slowing ageing by {x}% from age {t} adds <em>{gain} years</em> without curing any single disease, lifting centenarian odds to {s100}%.
say.none: With both controls at zero, the curve matches the baseline.
:::

This is the central bet of **geroscience**: rather than fighting tumours, heart failure, and neurodegeneration one by one at the finish line, slow their shared upstream driver—ageing itself—so that **healthspan** expands alongside lifespan.

This model simplifies healthspan and lifespan into a single mortality curve without modelling disability states separately; whether a real therapy compresses morbidity depends on how it preserves muscle, brain, and immune function, not on death rates alone. {.take}

## The Frontier: Rapamycin, Senolytics, and Epigenetic Clocks {#ch10}

::: strings
toc: The frontier
:::

Over the past two decades, ageing biology moved from describing decline to altering its pace in animals. Separating what holds up in humans from what works only in mice—or only in marketing—requires sorting claims into three tiers. {.law}

Items below are grouped by evidence strength: established findings, demonstrated methods or early trials, and claimed or contested directions. Citations below are recalled from model knowledge without opening primary papers; BRIEF.md flags items for independent verification.

### Established {#h.est .sub3}

- **Ageing rate can be slowed pharmacologically in mammals**: The US National Institute on Aging's **Interventions Testing Program (ITP)**—testing compounds in genetically heterogeneous mice across three independent labs simultaneously—has repeatedly shown since 2009 that **rapamycin** (inhibiting mTOR from Chapter 7) extends both median and maximum lifespan in male and female mice even when started in midlife (typically reported around 9–26% depending on dose and sex). Acarbose and 17α-estradiol (primarily in males) have also passed ITP replication. {#e1}
- **Epigenetic clocks measure biological age with high precision**: Around 2013, Steve Horvath and Gregory Hannum showed that DNA methylation at a few hundred CpG sites drifts predictably with age. First-generation clocks read chronological tissue age within a few years; second-generation clocks (such as PhenoAge and GrimAge) trained directly on clinical markers and mortality predict future hospitalisation and death better than birth certificates. {#e2}
- **Exercise, blood-pressure and glycaemic control, and smoking cessation are the only interventions repeatedly proven to extend human healthspan**: No prescription drug is approved to treat human ageing itself, whereas cardiovascular-metabolic control and physical training consistently extend disease-free survival in large trials and cohorts. {#e3}

### Demonstrated {#h.demo .sub3}

- **Senolytics in mice and early human pilot studies**: Starting in 2011, James Kirkland, Jan van Deursen, and colleagues at the Mayo Clinic showed that genetically clearing senescent cells improved heart and kidney function and delayed cataracts and sarcopenia in aged mice. Small-molecule "senolytics" such as dasatinib plus quercetin (D+Q) selectively trigger apoptosis in senescent cells. Tiny open-label human pilots in idiopathic pulmonary fibrosis and diabetic kidney disease reported lower senescent-cell markers and some functional gains, but lacked large blinded placebo controls. {#d1}
- **Epigenetic clocks as surrogate trial endpoints**: Testing an anti-ageing drug on 50-year-olds using death as the endpoint would take decades and billions of dollars. Trials have begun testing whether interventions lower methylation-clock readings over months to two years. The critical unresolved gap is whether shifting a clock's readout actually lowers mortality or preserves organ function (see [[how-we-know-what-causes-what#ch1|causal inference]] for the gap between surrogate and clinical endpoints). {#d2}
- **The TAME metformin trial design**: Nir Barzilai and colleagues designed TAME (Targeting Aging with Metformin) as a multi-centre randomised trial in roughly 3,000 non-diabetic older adults to test whether metformin delays a composite endpoint of cardiovascular disease, cancer, cognitive decline, and death—establishing a regulatory template for age-related multimorbidity trials, though funding delays have slowed its rollout. {#d3}

### Claimed and Contested {#h.claim .sub3}

- **Partial reprogramming (OSK factors)**: Full Yamanaka reprogramming (Oct4, Sox2, Klf4, c-Myc) turns adult cells back into embryonic stem cells, causing fatal teratomas if left on in vivo. Dropping oncogenic c-Myc and pulsing OSK briefly ("partial reprogramming") aims to reset epigenetic marks without erasing cell identity. Lu et al. (2020, *Nature*) reported restoring optic-nerve regeneration in mice, and biotech startups are pursuing primate eye models; systemic safety and true lifespan extension in healthy mammals remain early and fiercely debated. {#c1}
- **NAD⁺ boosters (NR and NMN)**: Cellular NAD⁺ falls with age, and both sirtuins and PARP DNA-repair enzymes consume it. Supplements such as nicotinamide riboside (NR) and nicotinamide mononucleotide (NMN) reliably raise blood NAD⁺ in short human trials, yet most small randomised trials in healthy humans have shown null or inconsistent effects on insulin sensitivity, muscle strength, or cognition—and NR failed to extend mouse lifespan in the ITP. {#c2}
- **Resveratrol**: Early excitement over SIRT1 activation and lifespan extension in yeast and obese mice faded when resveratrol failed to extend lifespan in normal-diet mice in the ITP, and human bioavailability and clinical benefits remain doubtful. {#c3}
- **"Young blood" and plasma dilution**: Heterochronic parabiosis (stitching young and old mice together) improves muscle and hippocampal markers in old mice, but researchers still debate whether young factors rejuvenate tissues or whether diluting inflammatory old plasma does the work; commercial "young plasma" transfusions carry explicit FDA warnings for lack of evidence and safety risks. {#c4}

## Closing: What Currently Has Solid Evidence {#ch11}

::: strings
toc: What has solid evidence
:::

Until anti-ageing drugs clear large human randomised trials, the interventions that reliably lower age-related mortality and stretch healthspan remain a few unglamorous daily habits backed by decades of evidence. Below are five options and their trade-offs, not medical prescriptions. {.law}

{.qs}
- **Regular aerobic and resistance training**. Exercise directly modulates Chapter 6's chronic inflammation, Chapter 7's AMPK switch, and Chapter 9's healthspan: aerobic work supports cardiovascular and mitochondrial capacity, while twice-weekly strength training counters age-related muscle and bone loss. Trade-off: time, temporary soreness, and medical screening if you have cardiovascular disease. {#q1}
- **Avoid overeating while keeping protein and fibre adequate**. The primate trials in Chapter 7 show that moving from excess sugar and calories to balanced sufficiency captures most of the metabolic gain without the risks of extreme restriction. Trade-off: overly aggressive calorie cutting costs muscle and bone density, which is hazardous in older adults. {#q2}
- **Keep blood pressure, lipids, and blood glucose in safe ranges**. Much of Chapter 8's survival rectangularisation comes from antihypertensives, statins, and diabetes care—directly lowering the wear rate k on Chapter 4's redundant blocks. Trade-off: long-term monitoring, medication adherence, and managing drug side effects. {#q3}
- **Do not smoke, limit alcohol, use sun protection, and stay current on vaccines**. UV light, tobacco smoke, and acetaldehyde directly accelerate DNA and collagen damage (raising k and senescent-cell burden), while shingles, flu, and pneumococcal vaccines prevent severe infections from triggering irreversible decline in older immune systems. Trade-off: habit change and minor vaccine reactions. {#q4}
- **Protect sleep—and skip expensive, unproven "rejuvenation" supplements**. Repeated short nights made insulin work less well in small experiments, and several very short nights in a row may raise some blood markers of inflammation, though the studies disagree ([[what-sleep-does#ch9|Stages of Sleep, chapter 9]]); for pills that have not cleared human randomised trials, the best move is saving money and attention for the four proven habits above until the trials are in. {#q5}

When to consult a doctor first: before trying off-label prescription drugs (such as metformin or rapamycin), prolonged very-low-calorie fasting, or if you have chronic illness, unexplained weight loss, or marked frailty. {#p.doctor}

In one sentence: the body does not break down on a fixed timer—evolution budgeted for youth, redundancy drains through daily wear and imperfect repair, and until science rewrites the eight-year doubling slope, the surest way to keep healthy years is to spare the parts unnecessary wear. {#sum .sum}

::: footer
**Sources.** Gompertz 1825 (*Phil Trans R Soc Lond*); Makeham 1860; Medawar 1952 (*An Unsolved Problem of Biology*); Hamilton 1966 (*J Theor Biol*); Williams 1957 (*Evolution*); Kirkwood 1977 (*Nature*); Gavrilov & Gavrilova 2001 (*J Theor Biol*); Hayflick & Moorhead 1961 (*Exp Cell Res*); Blackburn, Greider & Szostak (2009 Nobel Prize); López-Otín et al. 2013 & 2023 (*Cell*, Hallmarks of Aging); McCay et al. 1935; Kenyon et al. 1993 (*Nature*, `daf-2`); Colman et al. 2009 (Wisconsin), Mattison et al. 2012 (NIA), and 2017 joint primate analysis; CALERIE two-year human trial; Fries 1980 (*NEJM*, compression of morbidity); NIA ITP rapamycin studies (Harrison et al. 2009 onward); Horvath 2013 (*Genome Biol*); Kirkland et al. senolytics & D+Q pilots; Lu et al. 2020 (*Nature*, OSK reprogramming); sleep and inflammatory markers: <a href="https://pubmed.ncbi.nlm.nih.gov/26140821/">Irwin et al. 2016</a>, <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12856123/">Ballesio et al. 2025</a>. Full verification status in BRIEF.md.

**Models.** Ch. 1: Gompertz–Makeham law h(x) = A + g₃₀·2^((x−30)/D) with defaults A = 0.0002, g₃₀ = 0.0006, D = 8 yr. Ch. 2: Hamilton force of selection s(a) = e^(−e·(a−mat)), mutation–selection balance q ≈ μ/s. Ch. 3: annual 0–120 life-cycle R₀, generation recursion p′ = p·w/(p·w+1−p), modern lifespan cost computed on Ch. 1's curve. Ch. 4: Gavrilov 2001 series-parallel reliability model with Poisson initial spares and constant failure rate k. Ch. 8: 0–120 period life table combining infant, child, and adult Gompertz–Makeham hazards. Ch. 9: conditional survival integration from treatment age T with rate slowing X and single-cause reduction f. All parameters are noted in BRIEF.md as sourced or tuned for illustration. Written by Antigravity (Gemini 4 Hydrogen) from model knowledge and independently reviewed by Antigravity (Gemini 4 Hydrogen) on 2026-12-10; the clause on sleep in chapter 11 was corrected by Claude Code (claude-opus-5-6) on 2026-12-23; educational only, not medical advice.
:::

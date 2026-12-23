---
lang: en
title: Where Wages Come From, and What AI Changes · An Interactive Long-form Essay
desc: Eight hours of work, yet some jobs pay dozens of times more than others. Does the minimum wage cost jobs? Will AI put people out of work? Starting from what one more worker adds: marginal product, monopsony, the minimum wage in two kinds of market, the race between education and technology, displacement and new tasks in the task model, bottlenecks, Baumol's cost disease and the labour share, with nine hands-on models, ending with the evidence on AI and jobs up to November 2026.
---

::: strings
nav.back: ← Index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.x: {v}×
u.yr: Year {v}
u.day: ¥{v}/day
u.hr: ¥{v}/hour
u.ppl: {v} people
u.lp: {v} log points
:::

# Where Wages Come From, and What AI Changes {#hero}

::: strings
kicker: Economics · Labour · A hands-on long-form essay
:::

Eight hours of work, yet some jobs pay dozens of times more than others.<br>When a machine appears that can do many mental tasks, how does that sum change? {.sub}

A wage is not a reward for hardship, and not the boss's goodwill. It is a bid. Chapter 1 says what that bid equals in a competitive market: the output you add by being one more person hired. Chapters 2 and 3 cover when it stops holding, when there is only one employer, and why the same minimum wage rule can have opposite effects in two kinds of market. Chapter 4 is the race between education and technology. Chapters 5–7 split "jobs" into "tasks" and ask which way wages move when machines take over some of the tasks: three forces, displacement, productivity and new tasks, and the slowest link in the chain. Chapter 8 explains why haircuts, medical care and classes keep getting more expensive, and chapter 9 explains why a bigger pie and a bigger slice for workers are two different things. Chapter 10 is the evidence on AI and jobs up to November 2026, and chapter 11 gives you five questions for reading any claim that "AI will replace X% of jobs". {.lead}

This essay was written by Claude, Anthropic's AI. Anthropic publishes data and its CEO makes claims that chapter 10 cites, so keep that relationship in mind as you read. Every model is a toy: its numbers come from the code on this page, not from any economy's data, but the structure matches the textbook originals (Cobb–Douglas, Robinson 1933, Katz–Murphy 1992, Acemoglu–Restrepo 2018/2019, Baumol 1967). The last paragraph of each chapter says what the model leaves out. Minimum wages and AI and jobs are contested topics. This essay sets out the models and the evidence without taking a side, and it offers no career advice. {.note}

## A wage is a bid for what one more person adds {#ch1}

::: strings
toc: A wage equals marginal product
:::

In a competitive market, your wage is set not by how hard you work but by "how much more output the boss gets by hiring one more person like you". Economists call this the **marginal product of labour**. Wages differ dozens of times over mainly because, across different jobs and places, the extra output from one more person differs dozens of times over. {.law}

Picture a small factory with a stock of machines (capital K) and a group of workers (labour L). Should the boss hire one more person? He works it out: how much more output per day does this person bring? If that is more than the wage he must pay, he hires. When many bosses do this sum and compete for workers, the wage is pushed up to the value of "what the last person adds": any lower, and a rival firm will poach; any higher, and hiring this person loses money. This is the first principle: **the wage equals the marginal product of labour**. "Marginal" means "one more step", the same idea as [[scarcity-moves#c2|Scarcity Moves, item 2]]. For how prices settle where supply and demand cross, see [[supply-demand#step0|Supply & Demand · Where the Market Clears]].

::: diagram dg-mp keys=dg.mp
cap: Figure 1 · Adding one more worker to the same machines adds less output each time; the wage sits at what the last worker adds. Schematic, not to scale.
aria: Schematic: workers are added one by one to the same machines; each new worker adds less output than the one before, and the last worker's addition equals the wage
h: The same machines, one worker added at a time
b1: 1st
b2: 2nd
b3: 3rd
b4: Last
y: Extra output
w: Wage = what the last worker adds
f: The more people, the less the next adds
:::

Why does each extra worker add less? The machines are fixed. The first worker can take the best machine; the hundredth can only help out nearby. The production function most used in economics writes this as a formula: output Y = A·K<sup>α</sup>·L<sup>1−α</sup>. A is the level of technology and organisation, and α is capital's share of income, around one third in the data. Differentiating with respect to L gives the marginal product of labour as (1 − α)·Y/L.

::: lab ch1-model
model.title: One more worker, how much more output?
model.how: Drag the number of workers and machines. The cyan curve is how much output each additional worker adds; the gold dot is the current last worker; the horizontal line is the wage. In a competitive market the wage sits right at that point.
ctl.L: Workers
ctl.K: Machines
cv.aria: Curve: the horizontal axis is the number of workers and the vertical axis is the daily output added by one more worker; the gold dot marks the current last worker and the wage
cv.x: Number of workers
cv.y: Output added by one more worker (¥/day)
cv.w: Wage
read.y: Daily output per person
read.w: Wage
read.add: Added by the last person
read.share: Wage as a share of output
say.base: Each person produces {y} a day and earns a wage of {w}, exactly two-thirds of output. The wage is neither "all the output goes to the worker" nor "whatever the boss feels like paying". It is what the last person adds.
say.moreL: More people, same machines: the last person adds only {add}, so the wage falls to {w}. But the wage is still {s} of output: total output has risen too.
say.moreK: More machines, so each person has better tools: the last person now adds {add}, and the wage rises to {w}. Wages rise not because people work harder, but because each person has more capital alongside them.
:::

By default there are 100 workers and 100 machines. Each person produces ¥{=ch1.y} a day, the wage is ¥{=ch1.w}, and the 100th person adds ¥{=ch1.add}, almost exactly the wage. Raise workers to 200 with machines unchanged and the wage falls to ¥{=ch1.w2L}; raise machines to 200 with workers unchanged and the wage rises to ¥{=ch1.w2K}. Whatever you do, the wage stays at {=ch1.share}% of output, which is 1 − α. That is a property of this production function, and chapter 9 looks at when it fails.

Now we can answer half the opening question. Eight hours of work: an engineer writing chip-design software in a big city, a barber with a shop in a county town, a farmer growing maize in a remote mountain village. Their pay can differ by dozens of times, and the cause is probably not who works harder. It lies in the other letters of the formula: how much capital K is alongside them, how good the technology and organisation A is, and how many people L can do this job. The same barber charges several times more in Shanghai than in a county town. His skill has not changed. What changed is that the marginal product of the people around him is higher, which lifts all wages and prices (this is the Balassa–Samuelson effect, see [[how-an-economy-is-measured#ch5|How an Economy Is Measured, chapter 5]]; chapter 8 meets it again). The other half of the explanation is **compensating wage differentials**. Adam Smith noted in *The Wealth of Nations* that dirty, dangerous or unstable work must pay more to find takers. Miners earn more than factory workers of equal skill, and the extra is compensation for risk.

The chapter's point has a one-line version in [[scarcity-moves#c9|Scarcity Moves, item 9]]: income flows to whatever is scarce. Marginal product is the precise sense of "scarce": the more one person adds and the fewer people can replace him, the higher his wage. For the most violent case of workers suddenly becoming scarce, see [[what-the-black-death-changed#ch6|The Black Death, chapter 6]]. {.take}

## When there is only one employer: monopsony {#ch2}

::: strings
toc: Monopsony
:::

"The wage equals marginal product" rests on an assumption: employers compete for workers. If the place you live has only one serious employer, or switching jobs is hard, that employer can push the wage below marginal product and deliberately hire fewer people. This is called **monopsony**, the mirror image of monopoly. {.law}

A monopolist selling in a market sells less and pushes the price up. That is what the long-form essay on why a few firms win the whole market models in full ([[why-a-few-firms-win#ch1|Why Do a Few Companies End Up Owning Whole Markets?, chapter 1]]). Monopsony is the buyer's version: a buyer who monopolises purchases of some input buys less and pays less. Joan Robinson named it in *The Economics of Imperfect Competition* in 1933, with a company town that had a single mine owner as the model case.

::: diagram dg-mono keys=dg.mono
cap: Figure 2 · Monopsony: to hire one more worker, the employer must raise everyone's wage, so it stops where the extra worker's product is still above the wage. Schematic, not to scale.
aria: Schematic: a competitive employer hires until the wage equals marginal product; a monopsony employer hires fewer people and pays a wage below marginal product, and the gap is the wage markdown
h1: Many employers competing
h2: One employer
a1: Wage = marginal product
b1: Hires fewer people
b2: Wage < marginal product
gap: Wage markdown
f: Size of the markdown = 1 / (1 + supply elasticity)
:::

The key is this: to hire one more person, this employer must offer a higher wage, and that wage is usually the same for everyone. So its true cost of one more hire is not only the newcomer's wage but also the raise given to every existing worker. It stops where "the extra output from one more person equals the true cost of that person", and at that point the wage is below marginal product. How far below depends on how easily workers can leave: the smaller the **labour supply elasticity** ε (the harder it is to leave), the deeper the cut. The model gives a clean formula: wage = marginal product × ε/(1 + ε), so the fraction taken is 1/(1 + ε).

::: lab ch2-model
model.title: How low can one employer push the wage?
model.how: Drag the elasticity of labour supply to this employer. A small value means there are few other jobs nearby, or switching is hard. The red line is marginal product, the cyan line is the wage needed to attract that many workers, and the purple line is the true cost of one more hire.
ctl.e: Labour supply elasticity ε
cv.aria: Labour market chart: the horizontal axis is employment and the vertical axis is hourly pay; it draws marginal product, labour supply and the true cost of one more hire, plus the competitive and monopsony outcomes
cv.x: Employment
cv.y: ¥/hour
cv.mrp: Marginal product
cv.sup: Supply (wage needed)
cv.mcl: True cost of one more hire
cv.comp: Competitive
cv.mono: Monopsony
read.L: Workers hired by the monopsonist
read.w: Wage it pays
read.mrp: Marginal product of the last worker
read.md: Share taken off
say.mono: This employer hires only {L} (a competitive market would hire {cL}), pays ¥{w} an hour, while the last worker is worth ¥{mrp}: a cut of {md}. The workers left out are not unwilling; the employer just does not want to raise everyone's pay to hire them.
say.near: Workers can leave easily, so the employer has little room to cut: the cut is only {md}, employment is {L}, close to the competitive market.
:::

At the default ε = 2, a competitive market would hire {=ch2.cL} people at ¥{=ch2.cw} an hour. With one employer, it hires only {=ch2.L} people at ¥{=ch2.w} an hour, while the last worker's marginal product is ¥{=ch2.mrp}: a cut of {=ch2.md}%. Raise ε to 14 and the cut shrinks to {=ch2.md14}%, with {=ch2.L14} people hired.

Real places rarely have a single employer, so is monopsony still relevant? Yes. Modern labour economics (the search model of Burdett and Mortensen, 1998; Manning's *Monopsony in Motion*, 2003) points out that as long as finding a job takes time, switching has costs, and people care about commuting and colleagues, the supply curve each employer faces is not flat. A small rise in its wage does not pull in the whole city, and a small cut does not drive everyone away at once. The lower the elasticity, the more room there is to cut. Economists have estimated this elasticity in many ways, and the results vary widely (a summary is at the end of chapter 3). If it really is in the single digits, even ordinary employers in a city have considerable room to cut.

The model assumes the employer pays everyone the same wage and cannot bargain person by person. If it could bargain fully with each worker, it would hire at the competitive level but pay each person the lowest they would accept. The model also has no unions: a union is a monopoly on the other side, and the two sides bargain, with the result landing between the two monopoly prices. How a wage is split in bargaining depends on how good each side's fallback option is. For how a fallback shapes a negotiation, see [[how-negotiation-works#ch1|How Negotiation Works, chapter 1]]. {.take}

## The minimum wage: one rule, opposite effects in two kinds of market {#ch3}

::: strings
toc: Two results for the minimum wage
:::

In a competitive market, a minimum wage above the market wage makes employers hire fewer people. In a monopsony market, a moderate minimum wage can make employers hire more. "Does the minimum wage cause unemployment?" has no answer that holds everywhere. It depends on which kind of market you are in and where the minimum wage is set. {.law}

A minimum wage is a price floor. In a competitive market, the effect of a price floor can be read straight off the [[supply-demand#step0|crossing diagram in Supply & Demand]]: set above the equilibrium price, sellers want to sell more than buyers want to buy, and the surplus is unemployment. In the labour market, the surplus "labour" is people willing to work at that wage who cannot find jobs. The mutually beneficial trades that disappear are a deadweight loss, the same kind of loss as the tax wedge in [[supply-demand#step1|step 1]] of that lesson.

But in a monopsony market, things are different. A minimum wage removes the need to raise everyone's pay when you hire one more person. Below the minimum wage, the employer pays the same rate however many people it hires, so the cost of one more hire is just the minimum wage itself. As long as that is below marginal product, the employer wants to hire more, until the supply runs out.

::: diagram dg-two keys=dg.two
cap: Figure 3 · The same minimum wage in two kinds of market: in a competitive market, a minimum wage above the original wage cuts employment; in a monopsony it lies between the marked-down wage and the competitive wage, and employment rises; set higher still, both markets lose jobs. Schematic.
aria: Schematic: a minimum wage scale running from low to high, marking the monopsony wage and the competitive wage as two cut-off points; the three zones are no effect, more hiring under monopsony, and fewer jobs in both markets
h: Where the minimum wage is set
z1: Below the marked-down wage
z2: Between marked-down and competitive wage
z3: Above the competitive wage
r1: No effect
r2: Monopsony: more hiring
r2b: Competitive market: no effect
r3: Both markets: fewer hired
m1: Marked-down wage
m2: Competitive wage
:::

::: lab ch3-model
model.title: The minimum wage in two kinds of market
model.how: Choose a market and drag the minimum wage. The grey dashed line is the minimum wage; the gold dot is actual employment and wage; the red segment is people who want to work at this wage but are not hired.
ctl.min: Minimum wage
ctl.e: Labour supply elasticity ε
seg.lbl: Market
seg.comp: Competitive
seg.mono: Monopsony
cv.aria: Labour market chart: the minimum wage line, the marginal product line and the supply line; the gold dot is actual employment, and the red segment is people who cannot find work
cv.min: Minimum wage
read.E: Actual employment
read.base: Without a minimum wage
read.w: Wage
read.u: Want to work but not hired
say.none: The minimum wage is below the current wage, so it has no effect: employment stays at {E}.
say.up: A minimum wage of ¥{m} lies between the marked-down wage and the competitive wage. Hiring one more person no longer requires raising everyone's pay, so employment rises from {b} to {E}, and wages are higher too.
say.down: A minimum wage of ¥{m} is above the competitive wage: the employer hires only up to where marginal product equals the minimum wage, {E} (previously {b}). {s} people want to work at this wage, and {u} of them are not hired.
:::

The default is monopsony with ε = 2. Set the minimum wage at ¥18 and employment rises from {=ch2.L} to {=ch3.E18}; at ¥19 it rises to {=ch3.E19}; at ¥20, exactly the competitive wage, employment reaches {=ch3.E20}, the same as in a competitive market. Higher still, the two markets look alike: at ¥22, {=ch3.E22} people are hired while {=ch3.s22} want to work at that rate; at ¥24, {=ch3.E24} are hired and {=ch3.s24} want to work. Switch to "Competitive": a ¥19 minimum wage has no effect at all, and at ¥22 employment starts to fall.

So is a minimum wage good or bad? The model's answer is: **it depends on which kind of market you are closer to, and on how far the minimum wage sits above the local wage.** That is exactly where the empirical debate lies. Below are several of the most cited studies, in date order. Each has methodological critics; here we list only what they found.

- Card and Krueger (1994, *American Economic Review*) compared fast-food restaurants in New Jersey and neighbouring Pennsylvania before and after New Jersey raised its minimum wage in 1992, and found no relative drop in employment in New Jersey. Neumark and Wascher redid the work with payroll records and concluded there was a drop, and the argument went on for years. {#ev1}
- Cengiz, Dube, Lindner and Zipperer (2019, *Quarterly Journal of Economics*) used 138 state-level minimum wage increases in the US from 1979 to 2016. They counted how many jobs disappeared just below the new minimum wage and how many appeared just above it, and found that the total number of low-wage jobs was essentially unchanged over five years. {#ev2}
- Neumark and Shirley (2022) reviewed decades of US research. Among the estimates they collected (the ones each study's own authors consider most credible), 79.2% of employment elasticities were negative, and 46.2% were significantly negative at the 5% level (figures from the 2022 revision of the NBER working paper). They conclude that negative estimates form "a clear preponderance", more so for teenagers, young adults and the less educated; they also note that the estimates from studies of low-wage industries are less one-sided. {#ev3}
- The US Congressional Budget Office estimated in July 2019 that phasing the federal minimum wage up to $15 an hour by 2025 would raise pay for 17 million workers. The median estimate of job losses was 1.3 million, with a possible range from close to zero to 3.7 million; 1.3 million people would be lifted out of poverty. This is a forecast made beforehand, not a measurement made afterwards. {#ev4}
- Sokolova and Sorensen (2021) meta-analysed 1,320 estimates of labour supply elasticity from 53 studies. The estimates vary a great deal and depend on method: direct estimates are generally smaller than those converted from "inverse elasticities". The authors also note that negative estimates are often discarded, which pushes the average up. These estimates are finite numbers, whereas perfect competition would require infinity; read through the chapter 2 model, this means employers commonly have some room to mark wages down, and how much depends on which kind of estimate you take. {#ev5}

China has enforced the *Minimum Wage Provisions* since 2004. Provinces, autonomous regions and municipalities set monthly and hourly minimum wages in tiers and adjust them regularly. Which kind of market each place is closer to is itself a question that data must answer, and this essay does not settle it. {#cn}

The model treats labour as uniform, with one wage. In reality a minimum wage also works through hours, benefits, prices, investment in automation and firms entering or leaving. Whether a study's result carries over to another place or another size of increase is the heart of the debate. For how to tell correlation from causation when reading such studies, see [[regression-correlation#step1|Regression & Correlation · The Best Line Through a Cloud]] and [[hypothesis-testing#step1|Hypothesis Testing & p-Values · A Courtroom for a Coin]]. {.take}

## The skill premium: the race between education and technology {#ch4}

::: strings
toc: The race between education and technology
:::

University graduates earn more than people without a degree, and the percentage gap is called the **skill premium**. It is not fixed. Technical progress keeps raising demand for high-skill workers, and education expansion keeps raising their supply. The premium moves in whichever direction the faster runner pulls it. {.law}

Split labour into two groups: university graduates (H) and those without a degree (L). The two groups can substitute for each other, but not perfectly: an engineer cannot simply do an electrician's job. In 1992, Katz and Murphy wrote this in a formula that can be estimated from data:

ln(w<sub>H</sub>/w<sub>L</sub>) = [(σ − 1)/σ]·ln(A<sub>H</sub>/A<sub>L</sub>) − (1/σ)·ln(H/L) {#eq tag=p .eq}

The left-hand side is the premium, in logs. The first term is technology: if technology favours high-skill workers (A<sub>H</sub> grows faster than A<sub>L</sub>) and σ is greater than 1, the premium rises. The second term is supply: the more graduates there are relative to others, the lower the premium. σ is the elasticity of substitution between the two groups. Katz and Murphy estimated it at about 1.4 using US data from 1963 to 1987. So the annual change in the premium equals (demand growth − supply growth) / σ.

::: diagram dg-race keys=dg.race
cap: Figure 4 · The race: technology pushes demand for high-skill workers up, education pushes their supply up; the premium is the gap between the two, divided by the elasticity of substitution. Schematic.
aria: Schematic: on the left, technical progress pushes demand for high-skill workers up; on the right, education expansion pushes their supply up; in the middle, the skill premium is set by the gap between them
d: Tech: high-skill demand
s: Education: skill supply
p: Skill premium
up: Demand wins: premium up
dn: Supply wins: premium down
f: Annual change = (demand growth − supply growth) ÷ σ
:::

::: lab ch4-model
model.title: The race between education and technology
model.how: Drag the demand growth from technology, the supply growth of university graduates in the first 20 years and in the next 25 years, and the elasticity of substitution σ. The curve is the skill premium over 45 years.
ctl.d: Demand growth (per year)
ctl.g1: Supply growth: first 20 years
ctl.g2: Supply growth: next 25 years
ctl.s: Elasticity of substitution σ
cv.aria: Curve: the horizontal axis is years and the vertical axis is the skill premium; a dividing line marks year 20
cv.x: Year
cv.y: Skill premium
cv.split: Supply growth changes
read.p0: Starting premium
read.p1: Year 20
read.p2: Year 45
say.fall: In the first 20 years education runs ahead and the premium falls from {p0} to {p1}; then supply slows, technology pulls ahead, and the premium climbs back to {p2}.
say.rise: Technology stays ahead throughout, and the premium rises from {p0} to {p2}.
say.flat: Demand and supply grow at the same pace, so the premium stays put.
say.other: The premium moves from {p0} to {p1} at year 20 and {p2} at year 45.
:::

Defaults: technology raises relative demand by 3% a year; for the first 20 years, relative supply of graduates grows 4% a year, then slows to 2% for the next 25 years; σ = 1.4. The premium falls from {=ch4.p0}% to {=ch4.p20}% at year 20 and climbs back to {=ch4.p45}% by year 45. Raise σ to 3, and the same race makes the premium swing only between {=ch4.s3mid}% and {=ch4.s3end}%: the more easily the two groups substitute for each other, the less supply and demand changes affect the wage gap.

The shape of this curve is roughly the story of the US in the second half of the twentieth century. In the 1970s, the baby-boom generation went to university in large numbers and the premium fell. From the 1980s, university expansion slowed while technology such as computing kept tilting toward high skills, and the premium rose sharply. Goldin and Katz's 2008 book *The Race between Education and Technology* extends this line across the whole twentieth century. China's graduate numbers have hit record highs in recent years. The Ministry of Education announced in November 2025 that 12.7 million graduates were expected in 2026, 480,000 more than the year before (People's Daily Online, 20 November 2025). The national graduate employment conference on 19 November 2026 announced an expected 12.99 million for 2027. The supply side is running fast. Where the premium goes depends on how fast demand runs.

The model has only two types of labour and one premium. It ignores differences by major, school and region, and it assumes education really does raise skills rather than only screening people (for the alternative reading, education as a signal, see [[when-buyers-cant-see-quality#ch6|When Buyers Can't See Quality: Lemons and Insurance, chapter 6]]). It also does not say why technology tilts toward high skills. The next chapter takes a different angle: technology replaces not "a kind of person" but "some tasks". For how much pay adds to inequality as a whole, see [[why-the-rich-get-richer#ch7|Wealth Inequality and the Gini Coefficient, chapter 7]]. For what schooling cost a family when places were very few, see [[how-the-keju-selected-officials#ch8|How the Keju Worked, chapter 8]]. {.take}

## Machines replace tasks, not jobs {#ch5}

::: strings
toc: Tasks, not jobs
:::

A job is a bundle of tasks. When machines take part of the bundle, the number of people in that job can fall or rise. It depends on whether, once that bundle becomes cheaper, people buy much more of what it produces. {.law}

[[scarcity-moves#c12|Scarcity Moves, item 12]] has already made this point, in three sentences: AI replaces tasks, not jobs; a person's wage depends on how much of what they do is still scarce; and in the two or three decades after ATMs appeared, the number of bank tellers in the US did not fall, because branches became cheaper to open and there were more of them. This chapter turns that example into a model you can compute, and shows what conditions make "did not fall" true.

::: diagram dg-bundle keys=dg.bundle
cap: Figure 5 · A job is a bundle of tasks, arranged by how hard they are for a machine. Once machine costs fall far enough, the tasks to the left of the cut-off go to machines; people keep the tasks on the right. Schematic.
aria: Schematic: a band of tasks running from left to right, with tasks easy for machines on the left and hard ones on the right, and a cut-off line that moves left and right with machine cost
h: Tasks within one job
e: Easy for machines
d: Hard for machines
m: Goes to machines
p: Kept by people
cut: Cut-off: machine cost = labour cost
f: Cheaper machines push the cut-off right
:::

In the model, a job's tasks run from 0 to 1, and the further right, the harder for a machine. A person does each task at cost 1; a machine doing task i costs c·e<sup>5i</sup>. Tasks where the machine is cheaper than a person go to the machine. The cost of the whole service falls, and its price falls with it. When the price falls, people buy more, and how much more depends on the **demand elasticity** η (for what elasticity means, see [[supply-demand#step2|Supply & Demand · Where the Market Clears, step 2]]). Employment in this job = share of tasks left to people × quantity sold.

::: lab ch5-model
model.title: A bundle of tasks, part taken by machines
model.how: Drag right to make machines cheaper (log scale, relative to labour cost). Then choose the demand elasticity. The three curves show employment in this job (starting at 1) under three elasticities; the gold dot is the current state.
ctl.c: Machine cost (relative to labour)
seg.lbl: Demand elasticity η
cv.aria: Curve: the horizontal axis is machine cost, getting cheaper from left to right; the vertical axis is employment in this job, with one line for each of three demand elasticities
cv.x: Machines getting cheaper →
cv.y: Employment in this job
read.a: Tasks taken by machines
read.P: Price of the service
read.Q: Quantity sold
read.E: Employment in this job
say.up: Machines take {a} of the tasks, the price falls to {P}, demand rises to {Q}, and this job ends up employing {E}, more than before: the new business created by cheaper prices outweighs the tasks taken.
say.down: Machines take {a} of the tasks, the price falls to {P}, but people only buy up to {Q}, so this job is left with just {E}.
say.gone: Machines do even the hardest tasks more cheaply than people. The whole bundle goes to machines, and employment in this job is 0.
say.flat: Machines are still more expensive than people, so nothing has changed.
:::

With a demand elasticity of 2 (a 10% drop in price brings 20% more purchases), when machine cost falls to {=ch5.pc}% of labour cost, {=ch5.pa}% of tasks go to machines, and employment in this job is {=ch5.peak}× its original level. That is the peak. Further on, too little is left for people and employment starts to fall; once machine cost drops below {=ch5.full}% of labour cost, even the hardest tasks go to machines and employment reaches zero. With an elasticity of 0.5, when machine cost falls to 10% of labour cost, employment is already down to {=ch5.Eh}% of the original, and no stretch of the curve rises. At an elasticity of exactly 1 the answer is the same. In this model, **only when demand elasticity is greater than 1 can partial automation raise employment in the job; full automation lowers it at any elasticity.**

The ATM and teller story is two stages: first ATMs took over cash handling, branches became cheaper to run, there were more branches, and tellers moved to sales and advice (Bessen, *Learning by Doing*, 2015). Later, online and mobile banking meant fewer customers came to the counter, and the number of tellers turned down: the BLS Occupational Outlook Handbook counts about 339,200 tellers in 2025 and projects a further 13% decline over 2025–2035, mainly because of online banking. The same technology, with a different elasticity or a different amount taken, gives the opposite conclusion.

The model looks at one job only. It assumes the wage is fixed and people can switch tasks at no cost. It also does not say where displaced people go or how wages change. That requires looking at the whole economy, which is the subject of the next chapter. {.take}

## Displacement, productivity and new tasks: do wages rise or fall? {#ch6}

::: strings
toc: Displacement, productivity and new tasks
:::

Automation does two things at once: it pushes people out of some tasks (the **displacement effect**), and it makes the whole economy more productive (the **productivity effect**). Whether wages rise or fall depends on which is bigger. Over the long run, what stops wages and the labour share from sliding indefinitely is a third force: a steady flow of **new tasks** that only people can do (the **reinstatement effect**). {.law}

This is the task model of Acemoglu and Restrepo (2018, *American Economic Review*; 2019, *Journal of Economic Perspectives*). The whole economy has a line of tasks running from N − 1 to N. Tasks below the automation frontier I can be done by machines; tasks above I can only be done by people. The further right a task is, the stronger people's comparative advantage in it. Three numbers tell the story: moving I to the right is automation; moving N to the right is new tasks appearing; the gap N − I is the share of tasks people do. When tasks are combined in a Cobb–Douglas way (σ = 1), **the labour share equals N − I**.

::: diagram dg-tasks keys=dg.tasks
cap: Figure 6 · The task model: machines do the tasks below I, people do the tasks between I and N. Automation pushes I to the right and takes away people's tasks; new tasks push N to the right and give them back. Schematic.
aria: Schematic: a task line from N−1 to N; tasks left of the frontier I are done by machines and tasks to the right by people; arrows to the right mark automation and new tasks
h: All tasks in an economy
mk: Done by machines
lb: Done by people
i: Automation frontier I
n0: N − 1
n1: N
a1: Automation: I moves right
a2: New tasks: N moves right
s: Labour share = N − I
:::

In this model, wage = labour share × output, so the change in log wages can be split exactly: the change in output (the productivity effect), plus the change in the labour share (the displacement effect when I moves right, the reinstatement effect when N moves right). There is one key condition: firms only hand over tasks where machines are cheaper than people. Once automation reaches the limit firms are willing to go to, at the final task automated the machine is only slightly cheaper than a person, so it adds almost no productivity, yet it still displaces a person. Acemoglu calls this case "so-so automation".

::: lab ch6-model
model.title: Automation and new tasks: which way do wages go?
model.how: Choose how good the machines are and drag the automation frontier I and the new-task frontier N (starting at I = 0.4, N = 1, labour share 60%). The coloured band at the top is the tasks; the three bars below split the change in wages into three forces (log points, adding up to the total change). Tasks beyond the gold line are more expensive for machines, so firms will not hand them over.
ctl.I: Automation frontier I
ctl.N: New-task frontier N
seg.lbl: Machines
seg.good: Much cheaper machines
seg.soso: Only slightly cheaper machines
cv.aria: Above: a band of tasks, machine tasks and people's tasks; below: three bars for the productivity effect, the displacement effect and the reinstatement effect, plus the total change in wages
cv.mk: Done by machines
cv.lb: Done by people
cv.star: Upper limit of worthwhile automation
cv.prod: Productivity
cv.disp: Displacement
cv.rein: Reinstatement
cv.tot: Total wage change
read.s: Labour share
read.y: Output
read.w: Wages
read.star: Automation worth doing up to
say.up: The productivity effect ({p}) outweighs the displacement effect ({d}); wages rise {w} and output rises {y}.
say.down: The displacement effect ({d}) outweighs the productivity effect ({p}); output rises {y}, but wages fall {w}. The pie grew, and people's share of it shrank.
say.capped: Beyond {star}, machines are more expensive than people on the remaining tasks, so firms automate only up to there. {rest}
say.bal: New tasks and automation move at the same pace, the labour share stays put ({s}), and wages rise {w} with output.
:::

The default is much cheaper machines (at the starting margin, about {=ch6.cheap}× cheaper than labour). Move I from 0.4 to 0.5 and leave N unchanged: the productivity effect is +{=ch6.prod} log points, the displacement effect is −{=ch6.disp}, output rises {=ch6.y}%, and wages rise {=ch6.w}%. Here wages peak at about I ≈ {=ch6.peak}. Push I further right and the tasks at the frontier become more "so-so", and the displacement effect starts to dominate. At the upper limit where firms are willing to automate, I* ≈ {=ch6.Is}, output is {=ch6.yIs}% above the start, the labour share has fallen to {=ch6.sIs}%, and wages are {=ch6.wIs}% below the start.

With "only slightly cheaper machines", firms automate only up to I* ≈ {=ch6.soIs}: output barely moves (+{=ch6.soY}%) and wages fall {=ch6.soW}%. This is the worst feature of so-so automation: **it displaces people without bringing enough productivity to compensate.** The specific numbers in this chapter are illustrative: labour's comparative advantage rising along the task line as e<sup>6i</sup>, and the two kinds of machine being {=ch6.cheap} times and 5% cheaper at the starting margin, were chosen to make the three forces easy to see, not taken from the papers' estimates. The papers only require labour's comparative advantage to rise across tasks, and they find that new tasks always raise the labour share and labour demand. In this toy, for new tasks to raise output themselves (otherwise firms would not adopt them), comparative advantage has to rise fast enough, and θ = 6 was chosen to meet that condition. The directional results do not depend on these values: automation always lowers the labour share, whether wages rise or fall depends on whether the cost saving is large enough, and new tasks raise the labour share. Numbers such as "wages peak near I ≈ {=ch6.peak}" or "{=ch6.wIs}% lower at I*" do change with them.

Finally, push N to the right as well. With I = 0.5 and N = 1.1, the reinstatement effect from new tasks is +{=ch6.rein}, and the new tasks themselves add {=ch6.prodN} log points to output. The labour share returns to {=ch6.sBal}%, and wages are {=ch6.bal}% above the start. **Automation and new tasks moving at the same pace keep the labour share constant, and wages rise with productivity.** That is roughly what happened over the last two centuries: the spinning machine displaced weavers, and at the same time mechanics, accountants, programmers and countless jobs that exist today appeared.

Acemoglu and Restrepo (2019) used this framework to decompose US labour demand. From 1947 to 1987, the displacement effect was about −0.48% a year and the reinstatement effect about +0.47%, roughly cancelling out. From 1987 to 2017, displacement sped up to about −0.7% a year, reinstatement slowed to about +0.35%, and the labour share of tasks fell by about 10% cumulatively (figures from the NBER working-paper version). Their 2020 paper (*Journal of Political Economy*) found that from 1990 to 2007, each additional industrial robot per thousand workers lowered the local employment-to-population ratio by about 0.2 percentage points and wages by about 0.42%. Their 2022 paper (*Econometrica*) attributes 50% to 70% of the change in US wage structure from 1980 to 2016 to automation displacing tasks in the relevant worker groups. This is one way to match the model to data, not the only reading: the effects of technology, trade and institutions are hard to separate completely. {#ev}

The model has one type of labour, and the number of machines is given (the papers' short-run case with a fixed capital stock; if capital grows in response to automation, the productivity effect is larger). New tasks come from outside the model, so it does not tell you whether new tasks will appear or who will be able to do them. It is also a log-linear toy: real labour has skill differences (chapter 4), and displaced people need to retrain and move, which takes time and cost. How fast the economy as a whole changes is the subject of another long-form essay on growth ([[why-some-countries-got-rich#ch9|Why Some Countries Got Rich]]). {.take}

## Bottlenecks: the slowest link sets the pace {#ch7}

::: strings
toc: Bottlenecks
:::

When several steps must work together and are hard to substitute for one another, speeding one step up a thousandfold makes the whole only a limited multiple faster. The slow step takes up almost all the cost, and the people who do it become more valuable, not less. {.law}

[[scarcity-moves#c11|Scarcity Moves, item 11]] made this point with a model: in a job where 60% of the work is accelerated by AI and the remaining 40% still needs people, a million-fold speed-up of the first part makes the whole only two and a half times faster. In three sentences: every technological revolution is something suddenly becoming cheap; this time what becomes cheap is part of thinking; and the steps that cannot be sped up take over centre stage. This chapter puts that model into a more general formula and looks at what it means for wages.

A CES combination of two inputs: output Y = [a·x<sub>1</sub><sup>ρ</sup> + (1 − a)·x<sub>2</sub><sup>ρ</sup>]<sup>1/ρ</sup>, with ρ = (σ − 1)/σ. x<sub>1</sub> is the step that gets accelerated, and x<sub>2</sub> is the step people do. σ is the elasticity of substitution between the two steps: when σ < 1 they are complements, and you cannot do without either. σ = 1/2 is exactly the harmonic-mean model in [[scarcity-moves#c11|that item]].

::: lab ch7-model
model.title: Speeding one step up a thousandfold
model.how: Drag the speed-up factor (log scale) and the elasticity of substitution σ. The cyan curve is total output; the dashed line is the ceiling when σ < 1; the red curve is the share of total cost taken by the slow step.
ctl.m: Speed-up of the fast step
ctl.s: Elasticity of substitution σ
cv.aria: Curves: the horizontal axis is the speed-up factor of the fast step (log scale); the left vertical axis is the multiple of total output and the right is the share of cost taken by the slow step
cv.x: Speed-up factor
cv.y: Total output (×)
cv.cap: Ceiling
cv.share: Slow step's share of cost
read.Y: Total output
read.cap: Ceiling
read.sh: Slow step's share of cost
read.w: Pay of people doing the slow step
say.neck: The fast step is {m} faster, but the whole is only {Y} faster, with a ceiling of {cap}. The slow step takes {sh} of the cost, and the pay of the people doing it rises to {w} times the original: they have become the bottleneck.
say.sub: The two steps can substitute for each other (σ ≥ 1): the whole is {Y} faster, with no ceiling; the slow step's cost share falls to {sh}.
:::

With σ = 1/2 and 60% of the work accelerated: 10 times faster makes the whole {=ch7.y10}× faster; 1,000 times faster makes it {=ch7.y1000}× faster, with a ceiling of {=ch7.cap}×. At that point the slow step takes {=ch7.sh}% of the cost, and the pay of people doing it is {=ch7.w}× the original. Output is only about two and a half times what it was, yet their pay is more than six times what it was, because the output of the whole system is stuck in their hands. Set σ to 1.5 (the two steps can substitute for each other), and at a thousandfold speed-up the whole is {=ch7.y15}× faster, and the slow step's cost share falls to only {=ch7.sh15}%.

Which case is closer to real work? In many "AI speeds it up" settings, the fast part is drafting, writing code and looking things up. The slow parts are decisions in meetings, checking, taking responsibility, getting approvals, running experiments, and persuading someone to change their mind. If these slow parts are highly complementary to the fast ones, the speed of the whole gets held back by them. Part of the reason that the studies in chapter 10 find "tasks done much faster, but aggregate data barely shows it" lies here.

The model has one hidden optimistic assumption: the slow step can only be done by people. If AI later learns to do the slow steps too, you are back to chapter 6: the bottleneck gets automated, and the people who were doing the bottleneck go from most valuable to being replaced. So for wages, the real question is not "how many times can AI speed something up?" but "what steps does AI not yet do, and how long can that last?" {.take}

## Baumol's cost disease: why stagnant sectors get more expensive {#ch8}

::: strings
toc: Baumol's cost disease
:::

If productivity in one sector takes off while another barely moves, wages must rise together across both, because the two sectors share one labour market. The sector that does not speed up therefore gets more expensive. As long as people do not cut back their purchases, its share of employment and spending keeps rising. {.law}

In 1966, economists William Baumol and William Bowen, studying the financial problems of the performing arts, gave an example: playing a Beethoven string quartet takes four people the same time it did two hundred years ago, so productivity has not changed at all. Yet today's musicians earn far more than their counterparts two centuries ago, because if the ensemble could not pay them, they would move to other sectors where productivity has risen and wages have risen with it. In 1967, Baumol wrote this up as a two-sector model.

::: diagram dg-baumol keys=dg.baumol
cap: Figure 7 · Baumol's cost disease: two sectors share one labour market. The fast-growing sector pushes wages up, and the slow-growing sector must pay the same wages, so its products grow relatively dearer. Schematic.
aria: Schematic: on the left, a sector whose productivity grows fast; on the right, a sector whose productivity stays flat; in between, a common wage; the relative price of the flat sector rises over time
l: Fast-growing sector
l2: Manufacturing, electronics
r: Slow-growing sector
r2: Haircuts, care, teaching
c: One common wage
a1: Productivity up → pay up
a2: No gain → prices rise
f: If people keep buying, its share grows
:::

In the model, labour is the only input. The fast sector's productivity grows by g each year, the slow sector's does not grow, and both pay the same wage. So the relative price of the slow sector rises by g each year. How large a share the slow sector takes of spending and employment depends on the elasticity of substitution η between the two goods: if η < 1 (people do not cut back much when a good gets dearer), its share rises; if η > 1, its share falls.

::: lab ch8-model
model.title: A hundred years of cost disease
model.how: Drag the productivity growth g of the fast sector and the elasticity of substitution η. The red line is the slow sector's share of employment (left axis, starting at 30%); the cyan line is its relative price (right axis); the gold vertical line marks year 50.
ctl.g: Productivity growth in the fast sector g
ctl.eta: Elasticity of substitution η
cv.aria: Curves: the horizontal axis is years; the red line is the slow sector's employment share, and the cyan line is its relative price
cv.x: Year
cv.share: Slow sector's employment share
cv.price: Slow sector's relative price
cv.t50: Year 50
read.p: Relative price in year 50
read.s: Employment share in year 50
read.g: Aggregate productivity growth then
say.up: After 50 years the slow sector is {p} times dearer, yet people do not cut back, so its employment share rises from 30% to {s}, and aggregate productivity growth falls from {g0}% to {g}%.
say.flat: η = 1: the slow sector becomes {p} times dearer, but its spending share stays exactly the same ({s}), and aggregate growth is {g}%.
say.down: η > 1: the slow sector becomes {p} times dearer, people switch to other goods, and its share falls to {s}, with aggregate growth at {g}%.
:::

With g = 2% and η = 0.5: after 50 years the slow sector's relative price is {=ch8.p}× its original level, and its employment share rises from 30% to {=ch8.s50}%. Aggregate productivity growth (the fast sector's 2% multiplied by its share) falls from the starting {=ch8.g0}% to {=ch8.g50}%; after 100 years the share is {=ch8.s100}% and growth is {=ch8.g100}%. That is the "disease": the slow sector becomes a growing ballast that drags down overall growth. With η = 1 the share stays put and growth holds at {=ch8.g1}%; with η = 1.5 the share actually falls to {=ch8.s15}%.

This explains many everyday puzzles: why televisions and phones keep getting cheaper while medical care, education, childcare, elder care and haircuts keep getting dearer, and why rich countries employ more and more people in health and education. Nordhaus (2008) tested this on US data by industry and found that sectors with slower productivity growth did see their relative prices rise faster, which gives strong support to the cost disease, though the demand-side response depends on the sector and cannot be generalised. Note that "getting dearer" does not mean "getting worse value": if productivity grows across the whole economy, the total that people can afford still rises.

Will AI make this more visible, or cure it? Both possibilities are in the model. If AI mainly speeds up the fast sectors (cognitive work in offices), the slow sectors' relative prices rise faster and the disease gets worse. That is the direction of the judgement in [[scarcity-moves#c13|Scarcity Moves, item 13]]: once thinking becomes cheap, income flows to what remains scarce. If AI can speed up part of the tasks in medicine and education, those sectors stop being "slow sectors". Which path dominates is one of the things the studies in chapter 10 are trying to measure. The model leaves out capital, skill differences between the two sectors and international trade, and it assumes identical wages. {.take}

## The labour share: a bigger pie and a slice of it are different things {#ch9}

::: strings
toc: The labour share
:::

The share of total income that goes to wages is called the **labour share**. As capital grows, wages rise (people have better tools alongside them). But whether the labour share rises or falls depends on how easily capital and labour can substitute for each other. {.law}

The Cobb–Douglas production function in chapter 1 has a special property: whatever the amount of capital, the labour share is always 1 − α. This fits mid-twentieth-century data well, and Kaldor listed it as one of the "stylised facts" of growth. But after the 1980s, the labour share fell in many countries. Explaining this requires a production function in which the share can move: replace Cobb–Douglas with a CES, in which the elasticity of substitution σ between capital and labour is not fixed at 1.

::: lab ch9-model
model.title: As capital grows, which way does the labour share go?
model.how: Drag capital per worker (relative to the start, log scale) and the capital–labour elasticity of substitution σ. The cyan line is the labour share at the chosen σ; the grey line is the σ = 1 benchmark. The labour share at the start is 65%.
ctl.K: Capital per worker
ctl.s: Elasticity of substitution σ
cv.aria: Curves: the horizontal axis is capital per worker (log scale) and the vertical axis is the labour share; the cyan line is the chosen elasticity and the grey line is the benchmark with elasticity 1
cv.x: Capital per worker (start = 1)
cv.y: Labour share
cv.ref: σ = 1
read.s: Labour share
read.w: Wages (start = 1)
read.Y: Output (start = 1)
say.fall: σ > 1: capital easily substitutes for labour, so as capital grows the labour share falls to {s}; but wages still rise to {w} times the start. The pie grows, so people get more in absolute terms, but a smaller proportion.
say.rise: σ < 1: capital and labour are complements, so as capital grows the labour share rises to {s}, and wages rise to {w} times the start.
say.flat: σ = 1: the labour share is fixed at {s}, and wages rise to {w} times the start.
:::

Double capital per worker: with σ = 1.25, the labour share falls from 65% to {=ch9.s125}%, while wages still rise {=ch9.w125}%. With σ = 0.6, the share rises to {=ch9.s06}%, and wages rise {=ch9.w06}%. With σ = 1 the share is unchanged and wages rise {=ch9.w1}%. **A falling labour share does not mean falling wages, but it does mean that more of the gains from growth flow to capital owners.**

Karabarbounis and Neiman (2014, *Quarterly Journal of Economics*) found that the labour share in the global corporate sector fell by roughly 5 percentage points from the early 1980s. They estimated the elasticity of substitution between capital and labour at about 1.25, and argued that the fall of about 25% since 1975 in the relative price of investment goods (especially computers and IT equipment) could explain about half of the decline. That is exactly the σ > 1 case above: machines get cheaper, firms use more of them, and the labour share falls. The elasticity itself is disputed: other studies (for example Glover and Short, in a 2019 Bank of Canada working paper) estimate it at or below 1, in which case cheaper machines cannot explain the fall in the labour share.

This is not the only explanation. Autor and colleagues (2020, *Quarterly Journal of Economics*) argue that the main cause is the concentration of market share in a few "superstar firms": they have high margins and low labour shares, and as they grow, they pull the overall labour share down. That moves the issue toward market power and antitrust ([[why-a-few-firms-win#ch12|Why Do a Few Companies End Up Owning Whole Markets?, chapter 12]]). Rognlie (2015) notes that, after depreciation, much of the rise in the capital share comes from housing. The monopsony in chapter 2 also pushes the labour share down. Economists have not settled how much each mechanism contributes. For how growth is split into capital, labour and technology, see [[how-an-economy-is-measured#ch8|How an Economy Is Measured, chapter 8]].

The model has one kind of capital, one kind of labour, and a constant σ. If AI is a kind of "capital" that does cognitive tasks, which kinds of labour it complements and which it substitutes for is a task-level question like the one in chapter 6, and a single σ cannot capture it. {.take}

## The frontier (November 2026) {#ch10}

::: strings
toc: The frontier
:::

As of November 2026, there is no reliable answer to "how many people will AI make unemployed?" What we know reasonably well is this: many jobs have a lot of their tasks "exposed" to AI; on specific tasks, AI makes people noticeably faster, with newcomers gaining the most; in national employment data the overall effect is still small, and the earliest signals appear in entry-level jobs for young people. {.law}

Each claim below gives its date and source, and falls into one of three groups: established (measured in official or large-sample data), demonstrated (found in a trial in a particular setting), or one party's estimate, claim or forecast. A reminder: "exposure" (AI can touch the task) is not the same as "being replaced". Which of the outcomes in chapters 5–6 follows exposure, more hiring or less, displacement or productivity, is exactly what these studies are trying to find.

::: diagram dg-evidence keys=dg.evidence
cap: Figure 8 · From "AI can do it" to "jobs and wages changed" there are several layers in between, and the strength of the evidence differs at each one. Schematic.
aria: Schematic: four layers from top to bottom, task exposure, single-task trials, use inside firms and occupations, and national employment and wage data, with the type of evidence at each layer marked alongside
h: Evidence sits several layers down
l1: Exposure: which tasks AI can touch
l2: Trials: speed-up on one task
l3: Use: how much firms adopt it
l4: Outcomes: jobs and wages
t1: Estimate
t2: Demonstrated
t3: Vendor data
t4: Established, small
f: Lower = closer to your question, harder to measure
:::

### Established: measured in large-sample or official data {#h.est .sub3}

- Brynjolfsson, Chandar and Chen of the Stanford Digital Economy Lab used data from ADP, the largest US payroll provider (revised 12 August 2026): in the occupations most exposed to AI, employment of 22–25-year-olds is about 19% below the counterfactual (as of June 2026. The same measure gave 15% with July 2025 data; earlier versions led with a different measure, a regression estimate controlling for firm-level shocks: 13% with July 2025 data and 16% with September 2025 data). From November 2022 to June 2026, employment of young workers in the two most exposed bands of occupations fell about 11%, while in the three least exposed bands it grew about 10%. The adjustment works mainly through fewer hires, not layoffs. The authors stress that this is descriptive, not causal: the gap shrinks once education is controlled for, there are some pre-existing trends, and the gap in ADP is larger than in national surveys. {#e1}
- Humlum and Vestergaard used Danish administrative data (April 2025, Becker Friedman Institute Working Paper 2025-56) covering 11 occupations, 25,000 employees and 7,000 workplaces. Two years after chatbots became widely available, the effect on earnings and hours was almost exactly zero: effects above 2% can be ruled out (the wording of the later revision; the first version of April 2025 said 1%). Users reported saving about 3% of their working time on average (2.8% in the first version). {#e2}
- The Yale Budget Lab's tracker (updated April 2026, using the March 2026 Current Population Survey): the change in the structure of US occupations is slightly faster than in previous technology waves, but still modest, and it began before ChatGPT appeared. How employment and unemployment are measured, and the difference between U3 and U6, is covered in [[how-an-economy-is-measured#ch6|How an Economy Is Measured, chapter 6]]. {#e3}
- The price of a unit of model output is falling fast. Epoch AI's estimate from March 2025, based on public price lists, is that the price of inference at a given capability level falls between 9 and 900 times a year, depending on the benchmark; on GPQA, measured at the GPT-4 level, it falls about 40 times a year. "A unit of output" is counted in tokens (for what a token is, see [[how-a-chatbot-writes#ch1|How a Chatbot Writes a Sentence, chapter 1]]; for how a model generates one token at a time, see [[how-a-chatbot-writes#ch8|chapter 8]]). For the model in chapter 6, this is machine cost M changing: it moves the upper limit of worthwhile automation I* to the right. {#e4}

### Demonstrated: found in trials in particular settings {#h.demo .sub3}

- Randomised trials on single tasks show large speed-ups, with newcomers gaining the most. Noy and Zhang (2023, *Science*) had professionals write business documents: the group using ChatGPT took 40% less time and scored 18% higher on quality. In Peng et al. (2023), programmers using GitHub Copilot completed a coding task 55.8% faster. Brynjolfsson, Li and Raymond studied more than 5,000 customer-service agents (2023 working paper, published in the *Quarterly Journal of Economics* in 2025): the AI assistant raised the number of issues resolved per hour by 14% on average, by 34% for novice and low-skilled workers, and barely changed things for experienced staff. {#d1}
- In more realistic settings, the results are mixed. In a randomised controlled trial published by METR in July 2025, 16 experienced open-source developers working on large codebases they knew well were 19% slower when allowed to use AI tools. A full review of these trials is in the long-form essay on growth ([[why-some-countries-got-rich#ch9|Why Some Countries Got Rich]]). The point relevant here is this: **a speed-up on a single task cannot be translated directly into wages or jobs**, because the demand elasticity in chapter 5, the substitution and reinstatement in chapter 6 and the bottlenecks in chapter 7 all sit in between. {#d5}

### One party's estimate, claim or forecast {#h.claim .sub3}

- Exposure estimates. Eloundou and colleagues (2023, arXiv 2303.10130, with authors from OpenAI) estimated that about 80% of US workers have at least 10% of their tasks exposed to large language models, and about 19% have at least half their tasks exposed. Models alone could make about 15% of tasks noticeably faster; with complementary tools, the figure rises to 47%–56%. The IMF's blog of 14 January 2024 estimated that about 40% of jobs worldwide are exposed to AI: about 60% in advanced economies, about 40% in emerging markets and about 26% in low-income countries. These are estimates of what is possible, not measurements of what will happen. {#d2}
- The *Anthropic Economic Index*: the January 2026 report (using data from November 2025) says that 52% of conversations on Claude.ai are "augmentation" (people and AI working together) and 45% are "automation" (handing the task to AI), while in developers' use through the API automation is still the majority; the March 2026 report (February 2026 data) says tasks tied to computer and mathematical occupations, mostly coding, account for 35% of Claude.ai conversations. This is one company's data about its own product. It tells you what people use it for, not the effect on jobs and wages, and this essay was itself written by that company's model. {#c1}
- Dario Amodei, CEO of Anthropic, told Axios on 28 May 2025 that AI could eliminate half of entry-level white-collar jobs within one to five years and push unemployment to 10%–20%. That is a forecast, from the head of an AI company. For several scenarios for the wider picture after AI, see [[scarcity-moves#c14|Scarcity Moves, item 14]], which is likewise judgement, not measurement. {#c2}
- On the minimum wage: the studies listed in chapter 3 remain contested. Those who see clear negative effects (such as Neumark and colleagues) and those who find that moderate increases have small effects (such as Card, Dube and others) criticise each other's methods: which control group to use, which people to look at, and over what period. The model tells you both outcomes are possible; which one is closer to reality depends on the specific market and the size of the increase. {#c3}

## Wrap-up: when you read "AI will replace X% of jobs", ask five things {#ch11}

::: strings
toc: Wrap-up: five questions
:::

{.qs}
- **Does it mean tasks, jobs, or positions?** "X% of tasks exposed" and "X% of people will lose their jobs" are very far apart. Of the exposed tasks, some will be replaced and some augmented (chapter 5). {#q1}
- **When something gets cheaper, how much more will people buy?** If demand elasticity in the job is above 1, partial automation may raise employment; if it is below 1, employment will mostly fall (chapter 5). {#q2}
- **Is it a good machine or a so-so one?** How much cost is saved decides whether the productivity effect can outweigh the displacement effect; how fast new tasks appear decides whether the labour share holds (chapter 6). {#q3}
- **What bottlenecks remain, and how long will they last?** The faster the fast steps, the more valuable the slow ones; but once a slow step is automated too, it becomes displacement (chapters 7–8). {#q4}
- **Who gave this number, when, and from what data?** Is it a measurement (payroll or administrative data), a trial (one task or one firm), or a forecast? Does the speaker sell AI (chapter 10)? {#q5}

In one sentence: a wage is a bid for "what one more person adds". AI changes that number: it makes some tasks no longer scarce and makes others more scarce. Whose wage rises and whose falls depends on which of demand, substitution, new tasks and bottlenecks is strongest, and all of these are things that can be measured, and are being measured. {#sum .sum}

::: footer
**Sources.** J. Robinson, *The Economics of Imperfect Competition*, 1933. K. Burdett and D. Mortensen, "Wage Differentials, Employer Size, and Unemployment", *International Economic Review* 39(2), 1998. A. Manning, *Monopsony in Motion*, 2003. D. Card and A. Krueger, "Minimum Wages and Employment: A Case Study of the Fast-Food Industry in New Jersey and Pennsylvania", *AER* 84(4), 1994. D. Cengiz, A. Dube, A. Lindner and B. Zipperer, "The Effect of Minimum Wages on Low-Wage Jobs", *QJE* 134(3), 2019. D. Neumark and P. Shirley, "Myth or Measurement: What Does the New Minimum Wage Research Say about Minimum Wages and Job Loss in the United States?", NBER w28388 / *Industrial Relations* 61(4), 2022. CBO, *The Effects on Employment and Family Income of Increasing the Federal Minimum Wage*, July 2019. A. Sokolova and T. Sorensen, "Monopsony in Labor Markets: A Meta-Analysis", *ILR Review* 74(1), 2021. L. Katz and K. Murphy, "Changes in Relative Wages, 1963–1987: Supply and Demand Factors", *QJE* 107(1), 1992. C. Goldin and L. Katz, *The Race between Education and Technology*, 2008. J. Bessen, *Learning by Doing*, 2015. US Bureau of Labor Statistics, *Occupational Outlook Handbook*: Tellers (accessed December 2026). D. Acemoglu and P. Restrepo, "The Race between Man and Machine", *AER* 108(6), 2018; "Automation and New Tasks: How Technology Displaces and Reinstates Labor", *JEP* 33(2), 2019; "Robots and Jobs", *JPE* 128(6), 2020; "Tasks, Automation, and the Rise in US Wage Inequality", *Econometrica* 90(5), 2022. W. Baumol and W. Bowen, *Performing Arts: The Economic Dilemma*, 1966. W. Baumol, "Macroeconomics of Unbalanced Growth", *AER* 57(3), 1967. W. Nordhaus, "Baumol's Diseases: A Macroeconomic Perspective", *B.E. Journal of Macroeconomics* 8(1), 2008. L. Karabarbounis and B. Neiman, "The Global Decline of the Labor Share", *QJE* 129(1), 2014. D. Autor, D. Dorn, L. Katz, C. Patterson and J. Van Reenen, "The Fall of the Labor Share and the Rise of Superstar Firms", *QJE* 135(2), 2020. M. Rognlie, "Deciphering the Fall and Rise in the Net Capital Share", *Brookings Papers*, 2015. A. Glover and J. Short, "Can Capital Deepening Explain the Global Decline in Labor's Share?", Bank of Canada Staff Working Paper 2019-3.

E. Brynjolfsson, B. Chandar and R. Chen, "Canaries in the Coal Mine?", Stanford Digital Economy Lab, revised 12 August 2026. A. Humlum and E. Vestergaard, "Large Language Models, Small Labor Market Effects", BFI Working Paper 2025-56, April 2025. The Budget Lab at Yale, AI and the labour market tracker, updated April 2026 (March CPS data). T. Eloundou, S. Manning, P. Mishkin and D. Rock, "GPTs are GPTs", arXiv 2303.10130, 2023. IMF blog, "AI Will Transform the Global Economy", 14 January 2024. Epoch AI, "LLM inference price trends", March 2025. A. Noy and W. Zhang, *Science* 381, 2023. S. Peng et al., arXiv 2302.06590, 2023. E. Brynjolfsson, D. Li and L. Raymond, "Generative AI at Work", *QJE*, 2025. METR, "Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity", July 2025. *Anthropic Economic Index*, reports of January and March 2026. Axios interview with Dario Amodei, 28 May 2025. Reports on the size of the 2026 and 2027 graduating classes (People's Daily Online, 20 November 2025; Guangming Online, 19 November 2026). *Minimum Wage Provisions* (Ministry of Labour and Social Security Order No. 21, 2004).

**Models.** Chapter 1: Cobb–Douglas, A = 450, α = 1/3, 100 workers and 100 machines. Chapters 2–3: linear marginal product MRP = 40 − 0.2L, supply w = 20·(L/100)<sup>1/ε</sup>, monopsony solution MRP = supply × (1 + 1/ε). Chapter 4: Katz–Murphy formula, starting premium 50%. Chapter 5: task cost c·e<sup>5i</sup>, constant-elasticity demand. Chapter 6: the σ = 1 case of the Acemoglu–Restrepo task model, with labour productivity e<sup>6i</sup> (our simplification), starting I = 0.4 and N = 1; the change in wages moves I first and then N, and is split exactly into three terms. Chapter 7: two-input CES, a = 0.6. Chapter 8: two sectors, labour the only input, CES demand, starting employment share of the slow sector 30%. Chapter 9: capital–labour CES, starting labour share 65%. All parameters were chosen for the models and do not come from real economies. This essay was written by Claude, Anthropic's AI, and on 2 December 2026 another Claude instance gave it an independent content review (models recomputed, some sources checked).
:::

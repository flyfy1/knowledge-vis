---
lang: en
title: Why Did Chinese Dynasties Rise and Fall? Testing the Dynastic Cycle · A Hands-on Essay
desc: Was a two-hundred-year-old state broken from outside, or already hollow? The dynastic cycle tested against 64 regimes, money, elites, climate and war.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.yrs: {v} years
u.nth: year {v}
u.x: {v}×
u.over: over {v} years
u.never: no survey
u.not300: not in 300 years
u.gone: collection has failed
u.imposs: impossible
u.of68: {v} of 68
:::

# Why Did Chinese Dynasties Rise and Fall? Testing the Dynastic Cycle {#hero}

::: strings
kicker: History · States and dynasties · A hands-on essay
:::

When a state that has lasted two hundred years goes down,<br>was it broken from outside, or was it already hollow? {.sub}

The familiar story says that dynasties are like people: young, then old, then dead, once every two or three centuries. The evidence supports something weaker. **Several long-lived Chinese dynasties did run into similar trouble near the end: taxes that no longer came in, armies that could not be paid, disasters that could not be absorbed. But there is no evidence of a fixed cycle, and part of the pattern comes from choosing which dynasties to look at.** So this essay does two jobs. It takes the main explanations apart one at a time, asking what each gets right and what counts against it. Then it asks whether the word "cycle" survives. Invasion and famine often deliver the last blow. Yet some states take the same blow and stay up, and the difference was there before it landed. {.lead}

You need no Chinese history to read this, only three facts. First, from 221 BCE to 1912 the supreme ruler in China was an emperor; the throne passed down within one family, and the period of that family's rule is called a **dynasty**. Second, dynasties were often separated by periods of division, with several states existing side by side. Third, people at the time explained the changes by the **Mandate of Heaven**: Heaven grants rule to a virtuous house and takes it back from one that has lost its virtue. This essay was written by an AI. Facts and figures were checked against the sources listed at the end where I could reach them, and wherever a model or its parameters are my own, the page says so on the spot. {.note}

## How Long Did Chinese Dynasties Last? {#ch1}

::: strings
toc: How long did they last?
:::

"Dynasties last two or three hundred years" owes a great deal to the list: pick the ones that lived long, and you will find that they lived long. {.law}

Walk down an old street, see six shops that have been open for a century, and you might conclude that shopkeeping is a safe trade. The shops that closed are not on the street. Dynasties are the same. Asked for Chinese dynasties, people name the Han, Tang, Song, Ming and Qing. Few begin with the Later Han of 947–951, which lasted four years, or with the Qin, the first empire, which lasted fourteen.

::: diagram dg-timeline keys=dg.timeline
cap: Fig. 1. China from 221 BCE to 1912, to scale. Gold: longer dynasties that ruled all or most of the country. Red: very short ones. Dashed boxes: several states at once. The Qing is drawn from 1644, when it took Beijing; the counts below start from 1636, when it was proclaimed.
aria: Vertical timeline of Qin, Western Han, Xin, Eastern Han, Three Kingdoms, Western Jin, division, Sui, Tang, Five Dynasties, Northern Song, Southern Song beside Jin, Yuan, Ming and Qing, with heights proportional to years
qin: Qin, 14 years
whan: Western Han, 210 years
xin: Xin, 14 years
ehan: Eastern Han, 195 years
wjin: Three Kingdoms, Western Jin
div1: Division: many rival states
sui: Sui, 38 years
tang: Tang, 289 years (15-year gap)
div2: Five Dynasties, Ten Kingdoms
nsong: Northern Song, 167 years
div3: Southern Song, Jin and others
yuan: Yuan (Mongol), 97 years
ming: Ming, 276 years
qing: Qing (Manchu), to 1912
:::

Now count from a fuller list. Wikipedia's table of major Chinese dynasties names {=ch1.nA} regimes from the Qin to the Qing, including the brief, the regional and the ones that overlapped. They lasted {=ch1.mA} years on average, and the median is only {=ch1.medA}: half of them were gone within forty years. Just {=ch1.over} passed 200, and they are not the famous six: the Liao and the Northern Yuan are among them, while the Eastern Han and Northern Song fell short.

The model below uses the real start and end dates from that table. Besides averages it shows a more useful number, the **yearly risk of ending**: the regimes that ended within an age band, divided by all the years that regimes lived through in that band. If dynasties grow old, this risk should rise with age.

::: lab ch1-model
model.title: Change the list and the "cycle" changes
model.how: The blue staircase is the share of regimes still standing at each age. The dashed gold line is what you would see if the yearly risk never changed. Click through the three lists; see whether the dashed line fits, then compare the risk in the three age bands.
ctl.set: Choose a list
ctl.famous: Six famous ones
ctl.unified: Eleven unifiers
ctl.all: All 64
cv.aria: Survival chart: horizontal axis is age from 0 to 300 years, vertical axis is the share still standing; blue staircase is the real data, dashed gold is a constant yearly risk
cv.x: Years since founding
cv.real: Real list
cv.memo: Constant yearly risk
read.n: Regimes on the list
read.mean: Average life
read.med: Median life
read.b0: Yearly risk, age 0–50
read.b1: Yearly risk, age 50–150
read.b2: Yearly risk, age 150–300
say.famous: These {n} averaged {mean} years, and none fell in its first 150, as if by appointment. <em>But they are famous because they lasted.</em>
say.unified: Add the Qin, Xin, Western Jin, Sui and Yuan and the average drops to {mean} years. The middle years are safest ({b1}); the first fifty stand at {b0}, and the years after 150 at {b2}.
say.all: On this list the most dangerous time is <em>the first fifty years</em>: {b0} a year. It falls to {b1}, then climbs to {b2} after year 150.
:::

The six famous dynasties give a handsome curve: flat, then a drop somewhere past two hundred years. With all {=ch1.nA}, the riskiest time becomes the first fifty years, at about {=ch1.a0}% a year; {=ch1.early} regimes never got past it. Seeing only the survivors is called **survivorship bias** ([[numbers-lie#c3|*Every Number Was True*, section 3]] tells the story of the bullet holes in the aircraft).

"Famous" and "unified" are lines I drew. What if they were drawn differently? I tried two more lists. Leave out the two most fragmented periods (the Sixteen Kingdoms of the fourth and fifth centuries, and the Five Dynasties and Ten Kingdoms of the tenth) and {=ch1.nC} regimes remain, averaging {=ch1.mC} years. Now the riskiest time is after year 150 ({=ch1.c2}% a year, against {=ch1.c0}% in the first fifty). Or count the two Hans as one dynasty and the two Songs as one: that makes {=ch1.nJ} unifiers averaging {=ch1.mJ} years, and the first fifty years ({=ch1.j0}%) are again riskier than those after 150 ({=ch1.j2}%). So three things hold on every one of these wider lists. The average is well below the famous six's {=ch1.mF} years. More than a third of the regimes were gone within fifty years. And the hundred years in the middle are the safest. One thing does speak for the cycle: the Tang, Ming and Qing lasted 274, 276 and 276 years, strikingly close together. But that is three cases, and the Qing figure starts from its proclamation in 1636; counted from the capture of Beijing it is 268. Whether the beginning or the end is more dangerous depends on how the list is drawn, and this table cannot settle it.

So do states grow old? Researchers disagree.

- Samuel Arbesman (2011) took 41 ancient empires and found lifespans close to an **exponential distribution** with a mean of about 220 years. Exponential means "without memory": an empire's chance of ending this year does not depend on how long it has lasted. Stefano Ciliberti (2025) repeated the test on 168 empires and got the same shape, with a mean of about 300 years. As he notes himself, that means the data do not rule it out, not that it is proved. {#h1}
- Marten Scheffer and colleagues (2023) took 324 pre-industrial states and found the opposite: the risk of ending rises over roughly the first two centuries, then levels off. The most common lifespan was around two centuries, but the spread was wide. {#h2}

The two sides used different lists and different rules for where one state stops and the next begins. Notice what they share, though. **Neither found a fixed cycle.** A constant risk has no period, and neither does a risk that rises and flattens. The most one can say is that older states may be more brittle.

My table clashes with Scheffer's result on one point. They find that young states run a lower risk; on my wider lists the first fifty years are riskier than the middle, perhaps because I count many small breakaway regimes. The table has other faults. Regimes that existed side by side are not successive "turns"; some short ones were wiped out together in a single war of unification, so they are not independent cases; and few reach the last age band. It can show that the list changes the answer. It cannot tell you the true risk. {.take}

## Did Population Growth Bring Dynasties Down? {#ch2}

::: strings
toc: Population and the treasury
:::

If a state lives on farmers' surplus, its treasury does best while the population is growing. When the land is full, people are at their most numerous, surplus is at its thinnest, and the treasury starts to drain. {.law}

Picture a gym that pays its running costs out of joining fees. While members pour in, the accounts look splendid. Then everyone nearby who wants to join has joined. The fees stop, the old members keep using the machines, and the rent is still due. The gym is at its busiest just as it begins to lose money.

One of the most influential explanations of dynastic decline has exactly this shape. After a war, people are few and land is plentiful. Households have grain to spare, taxes come in easily, the treasury fills, the state repairs dykes and stocks granaries, and the population grows. But farmland is limited. As numbers rise, each family's plot shrinks and so does its surplus. Revenue lags while costs keep climbing with the population. Once the treasury is empty, the next famine or revolt cannot be handled. The sociologist Jack Goldstone applied the idea to the fall of the Ming; Peter Turchin wrote it as equations. The half about people running into the limits of land is the **Malthusian trap** ([[why-the-industrial-revolution-started-in-britain#ch1|*Why the Industrial Revolution Began in Britain*, chapter 1]]); for growth that bends towards a ceiling, see [[logistic-growth|the lesson on the S-curve]].

::: diagram dg-loop keys=dg.loop
cap: Fig. 2. The population–treasury explanation (schematic). Green arrows: the state helps the land support more people. Red arrows: more people, thinner surplus, less tax, an emptying treasury.
aria: Loop diagram: population growth thins the surplus per head, tax falls and the treasury drains; the treasury pays for order and waterworks, which support population; when it is empty the state breaks down
pop: Population
surplus: Surplus per head
tax: Tax revenue
treasury: Treasury
order: Order, granaries
out: Empty: no reserve for famine or revolt
:::

What is the evidence? Start with the Qing dynasty. Estimates collected in a 2023 study put the population at about 125 million around 1700 and over 400 million by 1850. Farmland per person fell from 7.87 *mu* in 1736 to 2.78 in 1851 (a *mu* is about 614 square metres on that paper's conversion). State income did not keep up. In 1712 the Kangxi emperor froze the quota of the head tax. The economic historian Kent Deng treats this as a ceiling on land and head tax together, at about 30 million *taels* of silver (a tael is roughly 37 grams). Another economic historian, Tuan-Hwee Sng, finds that the state's fiscal capacity shrank steadily through the prosperous eighteenth century. All of that fits the story.

Earlier dynasties are harder, because nobody knows how many people there were. In 1602 the Ming state had about 56.3 million people on its registers. For 1600, Colin McEvedy and Richard Jones estimated about 160 million, nearly three times as many; Mark Elvin put 1580 as high as 250 million. Many researchers think the registers missed people. Deng, who sets these figures side by side, argues that the official counts are the better guide and that the modern estimates are inflated. If he is right, the story of population pressure under the late Ming has to be rewritten.

::: lab ch2-model
model.title: People and treasury: one rise, one fall
model.how: Blue is population and gold is the treasury, each on its own scale; the red background marks years without a state. First see which one peaks earlier. Then move the two rates and watch how long the state lasts. Finally tick "start again". The equations are Turchin's; the war and the restart are my additions. Values are in model units and stand for no real dynasty.
ctl.r: Fastest population growth (a year)
ctl.beta: Spending per head
ctl.shock: Cost of one war (my addition)
ctl.when: The war comes in
ctl.restart: Start again 30 years after a fall (my added rule)
cv.aria: Population and treasury over time: the treasury peaks first and falls, population peaks later; when the treasury reaches zero the state ends
cv.x: Years
cv.n: Population
cv.s: Treasury
cv.none: No state
read.life: First state lasted
read.st: Treasury fullest
read.nt: Most people
read.n: Falls in 1,000 years
say.once: The treasury peaks in year {st}, the population not until year {nt}. The state falls in <em>year {life}</em>, and the equations contain only this one fall.
say.again: With the box ticked there are {n} falls in 1,000 years, evenly spaced. <em>I put the restart in; the equations did not produce it.</em>
say.blow: A war costing {s} in year {w} (the treasury held {had}) does not topple the state at once, but it falls <em>{cut} years</em> sooner.
say.dead: In year {w} the treasury holds only {had}. It cannot pay for a war costing {s}, and the state <em>falls that year</em>.
:::

This is Turchin's "demographic-fiscal" model of 2003, with the equations and default parameters taken from a 2024 paper by Florian Wittmann and Christian Kuehn; I have not read Turchin's book itself. The paper uses these values to draw an illustration, and they are not estimated from Chinese records. The slider ranges, the war and the restart are mine. At the default settings the treasury is fullest in year {=ch2.st}, but the population goes on growing until year {=ch2.nt}, {=ch2.lag} years later. The most flourishing-looking moment comes when the treasury is already in decline. That is the model's real lesson.

Now for what it cannot show. **First, it produces no cycle.** The equations give one rise and one fall, and then they stop. The 2024 paper makes the same point: another round needs a push from outside. The neat repeating pattern on the chart comes from a rule I added. **Second, the length comes from the parameters.** Push the two rates to their extremes and the same equations give {=ch2.short} years, or {=ch2.long}. So "the model predicts two to three centuries" is not evidence. **Third, the ending is built in.** The model assumes that surplus per head and the rate of population growth move together, so the state's whole income always equals {=ch2.ratio} times the yearly increase in people (in model units). When growth stops, income must stop, exactly as at the gym. Real states can change the tax system, open new land, plant new crops or cut spending. The state in this model can do none of that.

Nor is an empty treasury the same as a fall. A state without money can borrow, raise taxes or refuse to pay, each at a price; on deficits and defaults see [[can-a-country-go-bankrupt#ch2|*Can a Country Go Bankrupt?*, chapter 2]] and [[can-a-country-go-bankrupt#ch5|chapter 5]]. Numbers pressing against the land go back to the first farmers; see [[why-farming-began#ch8|The Neolithic Revolution, chapter 8]]. For whether maize and sweet potatoes made the Qing population grow, see [[what-the-columbian-exchange-changed#ch8|What Was the Columbian Exchange?, chapter 8]]. {.take}

## How Does a State Lose Its Tax Base? {#ch3}

::: strings
toc: The shrinking tax base
:::

When the state needs the same total from fewer taxpayers, those who remain must pay more, and paying more drives out more of them. {.law}

Ten people share a house at a fixed rent. One finds a reason not to pay, and the other nine each pay a little more. Somebody decides that is too much and finds a reason too. By the time five are left, each pays double, and the urge to leave is stronger than it was at the start.

China's dynasties lived mainly on taxes on land and people, and only what was on the register could be taxed. Powerful families could win exemptions or stay off the books. Small farmers who could not bear the taxes and labour duties ran away, or put their land under a powerful family's name. The fewer names on the register, the heavier the load on each.

::: diagram dg-rolls keys=dg.rolls
cap: Fig. 3. People registered under the Tang dynasty, to scale: about 52.9 million in 755, on the eve of a great rebellion, and about 16.9 million in 764, just after it. The missing people were off the register, which is not the same as dead.
aria: Two bars: 52.9 million registered in 755 and 16.9 million in 764, about a third as long, with the gap marked as missing from the register
y755: 755: 52.9 million registered
y764: 764: 16.9 million registered
gap: 36 million off the books
q: Dead? Fled? Or was nobody counting?
:::

The Tang dynasty left an extreme example. In 755 its registers listed 52.9 million people. After the An Lushan rebellion, in 764, they listed 16.9 million. Some popular books treat the missing 36 million as the death toll. But a register counts the people the court can still reach. In the war many fled and many districts stopped reporting, so the gap mixes the dead, the fled and the uncounted. Very many people did die in the war; how many cannot be found by subtracting one of these totals from the other. For the treasury it made no difference, since the dead and the unregistered paid the same. In 780 the Tang brought in the **two-tax system**. It stopped pretending that every household held an equal plot and taxed property and land instead, which amounted to admitting that the old register could not be repaired.

::: lab ch3-model
model.title: Fewer and fewer names on the register
model.how: Red is the load on land still registered. Blue is the share of land still registered (the top of the chart, 10×, stands for 100%). Dashed gold is what the state collects, on the same scale as blue. Watch where the red line bends, then set the feedback to 0, then try a new land survey. The model and its numbers are my own.
ctl.mode: How the state responds
ctl.quota: Same total, fewer payers
ctl.rate: Same rate, less income
ctl.g: Yearly loss at the start
ctl.kap: Strength of the feedback
ctl.survey: New land survey
cv.aria: Three curves over time: the registered share falls, the load on those who remain rises faster and faster, and state income drops to zero once the load runs away
cv.x: Years
cv.b: Load on payers
cv.u: Land registered
cv.rev: State income
read.u: Registered in year 200
read.b: Load in year 200
read.dbl: Load doubles
read.brk: Load reaches 10×
say.broke: The load took until year {d} to double, but only until <em>year {y}</em> to go from 2× to 10×.
say.hold: No runaway in 300 years. The load ends at <em>{b}×</em> where it began.
say.rate: Nobody is charged more, so nothing runs away. The price: by year 300 the state collects <em>{rev}</em> of what it once did.
:::

I built this model and chose its numbers to make a point. Starting from a loss of 0.4% a year, the load takes {=ch3.dbl} years to double and only {=ch3.gap} more to reach ten times its starting level. Without the feedback (strength 0) it is just {=ch3.b0} times after three centuries. So what decides the outcome is not the leak itself but the loop: a heavier load means more flight, and more flight means a heavier load. A new land survey turns the clock back, at the cost of offending everyone who had already slipped away. Or the state can accept the loss and not raise the rate. After three hundred years it then collects {=ch3.rev}% of what it used to: the load stays flat, and the court grows poor.

There is strong evidence on the other side. Deng calculates that by the mid-nineteenth century the official tax per person came to only about one to three days' pay for an unskilled city worker. He also argues that the revolts that began in 1627 and ended the Ming were caused not by heavy taxes but by repeated crop failure. Sng's argument connects the two pictures. The empire was too large for the emperor to watch his own collectors, so official rates were kept low, while unofficial extortion fell on people with no protector. An empty treasury and hard-pressed farmers can both be true.

This chapter's model contains land and tax, but no harvests and no wars. It shows why an eroding tax base can turn bad suddenly. It does not show that any particular dynasty died of it. For why the king of France could not raise taxes either, see [[what-caused-the-french-revolution#ch3|What Caused the French Revolution?, chapter 3]]. {.take}

## What Is Elite Overproduction? {#ch4}

::: strings
toc: Elite overproduction
:::

Suppose there were once nearly enough posts to go round. Keep the posts fixed and triple the people who want them, and the queue grows far more than threefold. {.law}

A company has 100 manager's jobs a year and 120 qualified people who want one. Twenty are left over each year, and after a few years they drift away. Later the company is no bigger, but 340 people compete each year. Now 240 are left over annually. They are trained, they know one another, and each believes the job should have been theirs.

Turchin calls this **elite overproduction**: many more people expecting an elite position than there are positions. Hungry farmers, on this view, rarely bring a state down by themselves. The danger is the disappointed elite, who can write, organise and give other people's anger a leader.

China offers something countable. In the Ming and Qing dynasties officials were chosen mainly through **civil service examinations**, and the highest degree was called *jinshi*. A 2023 paper by Georg Orlandi, Turchin and others reports that in 1691 about 2,500 candidates sat the examination in the capital and 154 passed, about 6.2%. In 1850 there were about 6,000 candidates and 209 passed, about 3.5%. Candidates had grown 2.4-fold and passes only 1.4-fold. The line does not run steadily down, though: in 1890 the rate was back at 5.5%. For who is counted in these pass rates, see [[how-the-keju-selected-officials#ch2|How the Keju Worked, chapter 2]].

::: diagram dg-exam keys=dg.exam
cap: Fig. 4. Pass rates in the capital examination, to scale: each bar stands for 100 candidates, gold for those who passed. Everyone in the bar had already passed local and provincial examinations.
aria: Two bars of one hundred candidates each: 6.2 passed in 1691 and 3.5 in 1850
a: 1691, out of 100 candidates
b: 1850, out of 100 candidates
fa: 6.2 passed
fb: 3.5 passed
:::

Hong Xiuquan, who led the Taiping rebellion, had failed the examinations several times. So had Huang Chao, a rebel leader of the late Tang. The Taiping war is commonly estimated to have killed more than 20 million people.

::: lab ch4-model
model.title: The queue for posts
model.how: At the start there are 100 posts and 120 newcomers a year. Red is the number of people waiting, blue the newcomers each year, both set to 1× at the start. Compare them after 150 years, then let the posts grow too. The model and its numbers are my own.
ctl.g: Yearly growth in newcomers
ctl.gp: Yearly growth in posts
ctl.l: Average wait before giving up
cv.aria: Three curves over 150 years: the number waiting rises fastest, yearly newcomers rise more slowly, posts stay flat
cv.x: Years
cv.w: People waiting
cv.e: Newcomers a year
cv.p: Posts a year
read.pop: Newcomers grew to
read.wait: People waiting grew to
read.odds0: Chance of a post in a year, at the start
read.odds1: The same chance in year 150
say.more: Newcomers grew to {pop}×, but the queue grew to <em>{wait}×</em>.
say.same: The posts kept up: newcomers {pop}×, queue {wait}×, and the odds hardly moved.
say.less: Posts grew faster than people, and the queue shrank to <em>{wait}×</em>.
:::

The model and its numbers are mine, not Turchin's. Newcomers grow to {=ch4.pop} times the starting level and the queue to {=ch4.wait} times, while the chance of getting a post in any one year drops from {=ch4.o0}% to {=ch4.o1}%. The reason is that the queue is fed by the difference. Posts absorb a fixed slice first, and everyone beyond that slice joins the queue. The starting point therefore matters. I began with five posts for every six newcomers. In the capital examination more than nine in ten already failed in 1691, so the number turned away grew roughly in step with the candidates (about 2.5-fold), with no such explosion. If posts grow in step with people, the queue grows only {=ch4.waitP}-fold and the odds stay near {=ch4.o1P}%.

A long queue is still one step short of a revolt. Whether someone dares to act depends on how many others already have. That is the threshold model in [[how-small-choices-become-big-patterns#ch2|*How Small Choices Become Big Patterns*, chapter 2]]: a longer queue only makes it easier for a spark to catch.

There are three objections. Many thousands failed the examinations and very few rebelled, so citing Hong is picking the case after the event; Li Zicheng, whose army toppled the Ming, had been a soldier, not a failed scholar. "Elite" can be measured by top degrees, by lower degrees or by vacant posts, and each gives a different curve. And there is timing. The paper's pressure index peaks in 1840–1850, which fits the Taiping war, yet the Qing lasted until 1912. The authors reply that the pressure, though it eased, stayed far above its early level. But a theory that can wait sixty years to come true is hard to prove wrong. {.take}

## Do Complex Societies Collapse Under Their Own Weight? {#ch5}

::: strings
toc: Returns on complexity
:::

Solving problems by adding institutions is a bargain the first few times. The problems stay the same size, and each solution costs more than the last. {.law}

A small firm makes a mistake and adds an approval form. Mistakes halve. After the next one it adds another form, and they fall a little further. By the tenth form, people spend more time filling in forms than the mistakes ever cost, and the error rate has barely moved. Nobody dares to remove a single one.

In 1988 the anthropologist Joseph Tainter used this logic to explain why civilisations collapse. A society meets problems by adding officials, soldiers, rules and specialists: in his word, **complexity**. Complexity has to be paid for. The cheap, effective measures are used first and later ones cost more, which economists call **diminishing marginal returns**. When nothing is left over, an ordinary crisis can be the last. Tainter treats collapse as a kind of saving, a return to something simpler and cheaper.

::: diagram dg-steps keys=dg.steps
cap: Fig. 5. Every step is equally high: one more problem of the same size solved. Its width is the extra complexity needed, computed from this chapter's model (ceiling of 12 problems). Step 9 is far wider than step 1.
aria: Staircase with steps of equal height and growing width, the last two in red, showing that the same problem becomes more and more expensive to solve
y: Problems solved
x: Complexity spent so far
first: Step 1: cheap
last: Step 9: costly
:::

::: lab ch5-model
model.title: The tenth identical problem
model.how: Each bar is the extra cost of solving one more problem, with the first set to 1×. Gold bars are the ones your spare resources can pay for. Double the resources and see how many more you solve; then raise the ceiling, as a new technology might. The model and its numbers are my own.
ctl.budget: Spare resources
ctl.k: Most problems this approach can ever solve
cv.aria: Bar chart: the cost of the nth problem rises step by step; gold bars are affordable and grey ones are not
cv.x: Which problem
cv.done: Affordable
cv.not: Out of reach
read.n: Problems solved
read.last: Cost of the last one
read.next: Cost of the next one
read.dbl: Doubling resources adds
say.line: You can solve {n}. The next problem of the same size costs <em>{next}×</em> the first, and doubling your resources adds only {more}.
say.wall: You have solved {n} and this approach is exhausted. <em>More resources will not help; a different approach might.</em>
:::

I built the model from Tainter's prose; he gives no such equations. At the default settings, 15 units of spare resources solve {=ch5.n} problems. Twice as many solve {=ch5.n2}, only {=ch5.more} more. The eleventh costs {=ch5.c11} times as much as the first. Raising the ceiling helps far more than adding resources, and in history that means new land, new energy or new techniques.

Tainter's best-known example is Rome, whose silver coins contained less and less silver. He reads this as a state that could no longer afford itself. Critics (Ugo Bardi and colleagues, 2018) reply that the theory was not built directly on quantitative data, and that he never discusses another possibility: Spain's silver mines were running out.

Applied to China, the theory has a bigger problem. If states die of too much administration, late dynasties should be bloated. Yet Sng finds that the Qing taxed little and governed thinly, and that its fiscal capacity shrank while the population multiplied. In 1766 the court spent about 41 million taels of silver, of which some 60% went to the army and under a quarter to civil administration. That looks like a state that was too thin, not too thick.

There is no agreed way to measure complexity, so the theory seldom loses and seldom wins. Its best use is as a question: could we still afford the next problem of the same size? {.take}

## Does Solidarity Fade With Each Generation? {#ch6}

::: strings
toc: Fading solidarity
:::

The generation that wins power runs on mutual trust; the ones that inherit it run on institutions. With trust alone, a state lives only as long as a few generations do. {.law}

A few founders share one room and need no contracts. Their children saw those days and remember the rules. The grandchildren are born in the big house, where a steward does their work and, before long, their deciding. Many families tell a version of this story.

The North African scholar Ibn Khaldun turned it into a theory in his *Muqaddimah*, completed in 1377. A group wins power, he says, through ***asabiyya***, its inner solidarity or group feeling. Hard country breeds it and city comfort wears it away. He even gives a figure: a generation is forty years, and "as a rule" no dynasty outlasts three generations, or 120 years. He leaves an escape clause too, since a senile dynasty may live on if nobody comes to attack it.

::: diagram dg-gen keys=dg.gen
cap: Fig. 6. Ibn Khaldun's three generations (120 years) and the actual years of four Chinese dynasties, on one scale. All four cross the red line. These four were picked for their length; most of the short-lived regimes never reached a third generation.
aria: Bars on one scale: three generations of forty years each make 120 years; below, Western Han 210, Tang 274, Ming 276 and Qing 276 years all pass the dashed red line
ibn: 3 gens
limit: 120 years
whan: W. Han
tang: Tang
ming: Ming
qing: Qing
x: Years
:::

Checked against China, the figure fails: the Western Han, Tang, Ming and Qing all lasted far beyond 120 years. One reply is that after a few generations these states no longer stood on the founders' comradeship but on officials, law, taxation and examinations. Getting strangers to trust one another is what institutions are for ([[scarcity-moves#c10|*Scarcity Moves*, section 10]]). The tribal dynasties Ibn Khaldun had in mind may have had less of that layer.

There is a more direct test. If tension built up throughout an emperor's reign, long reigns should become more and more dangerous. The statisticians Estate Khmaladze, Ray Brownrigg and John Haywood examined China's emperors from 221 BCE to 1911 and found otherwise. Reigns ended at a constant rate however long they had already run, with a "half-life" of about 10 years. That is a finding about emperors, though, not dynasties.

Solidarity is hard to measure. A common shortcut is to see that a state collapsed and declare that its solidarity must have gone first, which uses the result to prove the cause. To make the case, someone would have to measure it before the fall, and that has rarely been done. {.take}

## Did Climate and Plague End Dynasties? {#ch7}

::: strings
toc: Climate and plague
:::

Dynasties often fell after a disaster, but disasters were common. Work out how often the two would meet by chance before you talk about causes. {.law}

On the morning of your worst day you saw a red car. If one car in ten is red, you saw one on your best day too. To show that red cars bring bad luck, you would first have to show that you see more of them on bad days.

The end of the Ming looks made for a climate story. A 2014 paper by Zheng Jingyun and colleagues traces three routes. Cold and drought ruined the army's own farms on the northern frontier, pushing military spending from 64% of the budget in 1548–1569 to 76% in 1570–1589. Grain output per person fell by 20–50% in most regions. And the great droughts of 1627–1643 set off peasant uprisings, then kept supplying hungry recruits when the rebels were nearly beaten. Epidemics came as well. The historian Ch'iu Chung-lin (2004) writes that more than 200,000 people "reportedly" died in Beijing in 1643, leaving too few to man the walls the next spring. People at the time recorded only names such as "pimple plague" and "vomit blood plague". From the symptoms he infers that these were very probably bubonic and pneumonic plague.

But the Qing faced the same cold, and it was in that same cold seventeenth century that the Qing established itself. Cold alone is not enough.

Now the statistics. In 2021 Gao Chaochao and colleagues compared 68 dynastic collapses with volcanic eruptions recorded in polar ice. In 62 of the 68 there had been an eruption between ten years before the collapse and two years after. That sounds like proof. The same ice record, however, contains 156 eruptions in 1,915 years.

::: diagram dg-window keys=dg.window
cap: Fig. 7. Schematic, not real dates. Red marks are eruptions, the blue line is one collapse, and the gold box is the 13 years we search. The denser the eruptions and the wider the box, the more likely it holds a red mark by chance.
aria: Schematic timeline: ten short red marks for eruptions and a gold window around the year of a collapse, containing one eruption
win: 13 years
end: Collapse
er: Eruptions
q: Drop a box anywhere: is there a mark in it?
:::

::: lab ch7-model
model.title: How often would they meet by chance?
model.how: Scatter 68 random years over 1,915 and count how many have an eruption nearby. Repeat 2,000 times: the blue bars show what chance gives. The red line is the 62 in the paper, which used a 13-year window. Start at 13 years, then widen it. The counts of eruptions and collapses are the paper's; the random scatter is my addition.
ctl.w: Width of the window
ctl.e: Number of eruptions
cv.aria: Histogram: horizontal axis is how many of 68 random years have an eruption nearby, blue bars show 2,000 random trials, a red vertical line marks 62
cv.x: Years with an eruption nearby (of 68)
cv.sim: Random years
cv.real: The paper's 62
read.p: Chance for any one year
read.exp: Expected by chance
read.found: Found in the paper
read.need: Window that gives 62 by chance
say.real: Chance alone gives about {exp}. <em>62 is still clearly more</em>, but only the excess can be credited to volcanoes, not all 62.
say.other: With a {w}-year window, chance gives about {exp}. Widen it to <em>{need} years</em> and you get 62 with no causation at all.
:::

On average there are {=ch7.per} eruptions in any 13 years, so a year picked at random already has a {=ch7.hit}% chance of having one nearby. Out of 68, chance alone gives about {=ch7.exp}. Sixty-two is well above that and does not look like luck. The paper does not rest on "62 of 68" either. It shuffled the collapse dates 10,000 times, compared the average number of eruptions, and found p = 0.0005; its authors also warn against single-cause explanations. My version spreads eruptions evenly at random, while real ones cluster, so treat it as a rough check. On how a correlation can become a causal claim, see [[how-we-know-what-causes-what#ch1|*How We Know What Causes What*, chapter 1]].

Rome has a similar debate. Kyle Harper's *The Fate of Rome* (2017) puts climate change and pandemics at the centre of the empire's fall. In 2018 John Haldon and five colleagues answered with a three-part review. They agreed that the environment belongs in history, but argued that Harper overstated the evidence for the plagues and left little room for human choices.

Other work points the opposite way. The Orlandi paper from chapter 4 ran a regression for the Qing and found no significant link between droughts or famines and internal wars; some studies it cites give more weight to economic depression and falling prices than to climate. {.take}

## Were Invaders the Cause, or the Last Straw? {#ch8}

::: strings
toc: Invaders and the last blow
:::

Ask who knocked it down and you get the last blow. Ask why it could not stay up this time and you get closer to the cause. {.law}

The same flu puts a thirty-year-old in bed for three days and may kill someone of ninety. The death certificate will say flu. The difference was there before the infection.

The end of the Ming is often told as a Manchu conquest. The order of events was this. In April 1644 the rebel army of Li Zicheng took Beijing, and the Chongzhen emperor hanged himself. Wu Sangui, a general guarding a gate of the Great Wall, then went over to the Manchus and let them through, and in June they entered the capital. Rebels from inside broke the capital; an army from outside won the empire. Both are true, and either one alone is half the story.

::: diagram dg-blow keys=dg.blow
cap: Fig. 8. The treasury in chapter 2's model (green), in model units. The three vertical bars are the same blow, costing 25. In year 160 about half the treasury is left. In year 40 or year 230 it falls below zero.
aria: A green curve of the treasury rising and falling over the years, with three equal vertical bars downward at years 40, 160 and 230; the middle one stays above zero and the outer two go below
y: Treasury
x: Year
below: Below zero: it falls
:::

Go back to the model in chapter 2 and set the cost of one war to 25 (the blow is my addition and is not in Turchin's equations). Put the war in year 160, when the treasury holds {=ch8.s160}, and the state survives it, falling in year {=ch8.mid} instead, {=ch8.cut} years early. Put it in year 230, when only {=ch8.s230} is left, and the state falls that year. Put it in year 40, when just {=ch8.s40} has been saved, and it falls too. **The same blow has different endings depending on when it lands.** In this model a newborn state is as brittle as an old one. The wider lists in chapter 1 were also riskier at both ends than in the middle, but that was a count, and it does not show that the treasury was the reason.

Invaders were not simply opportunists; they had pressures of their own. Bai Ying and James Kung (2011), using more than two thousand years of records, found that nomadic attacks on the farming regions became more common when rain was scarce. Chen Qiang (2015) found the same for conquest, and also that a Chinese dynasty was more likely to be conquered the earlier it had been founded relative to its rival. Chen reads this as consistent with the dynastic cycle, and it is one of the more direct pieces of statistical evidence that dynasties weaken with age.

Watch the categories in these papers. "Chinese dynasty" against "nomadic regime" is a line drawn for the statistics. The Liao, Jin, Yuan and Qing had Khitan, Jurchen, Mongol and Manchu ruling houses; they ruled large Han Chinese populations and, to varying degrees, kept existing institutions. This essay counts them exactly like the others and treats none of them as an interruption.

The model shrinks strength to a single number in a treasury. Real wars also turn on the enemy, the generals, the alliances and luck. Sometimes the conquered side was not especially weak; the other side was especially strong. {.take}

## Is the Dynastic Cycle Real? {#ch9}

::: strings
toc: Is the cycle real?
:::

For a "cycle" to mean anything, you must say what counts as one turn, how long it takes and what would prove you wrong. Without those three it is only a way of telling the story. {.law}

Watch a television series and every season seems to have a beginning, a climax and an ending. That is because the writers wrote it in seasons. If history was also written in seasons, readers will naturally find them.

The strongest objections are these five.

**1. The histories were written to that pattern.** From the *Book of Han* onwards most official histories took a dynasty as their unit and were compiled under a later one, and the Mandate of Heaven had already fixed the plot: founders are virtuous, last rulers are not. When we read rise, peak, decline and fall in such sources, part of what we are reading is the authors' template.

**2. Cut it differently and the cycle disappears.** One stretch of time can hold a single Song dynasty, or a Northern and a Southern Song, or those two alongside the Liao, Jin and Western Xia states that existed at the same time.

::: diagram dg-cuts keys=dg.cuts
cap: Fig. 9. The years 900 to 1300 cut three ways, to scale. Counted as one, the Song lasted 319 years; counted as two, 167 and 152. Add the states beside them and there is no longer a single line. The Jin was founded in 1115; it is drawn from 1125, when it destroyed the Liao.
aria: Three groups of bars: one Song dynasty; Northern and Southern Song; and Northern Song, Southern Song, Liao, Jin and Western Xia side by side
one: Cut 1: one Song dynasty
two: Cut 2: two of them
all: Cut 3: all the main states
song: Song, 319 years
ns: Northern, 167
ss: Southern, 152
ns2: N. Song
ss2: S. Song
liao: Liao
jin: Jin
xia: Western Xia
:::

**3. The ruling house changed; society may not have.** Some changes of dynasty came with war and mass death. In others the bureaucracy and the economy carried on much as before. John K. Fairbank and Edwin Reischauer wrote in 1960 that the dynastic cycle was at best a fairly superficial political pattern laid over deeper technological, economic, social and cultural change, and that it stood in the way of understanding that change. Morris Rossabi (2013) objects that it overrates emperors and courts and makes the eras without a unified dynasty look unimportant.

**4. History did not come back to where it started.** A cycle returns to its beginning. But China's registers listed about 60 million people in the year 2 CE, and by the mid-nineteenth century there were over 400 million. Victor Lieberman, comparing many parts of Eurasia, found that the periods of breakdown tended to become shorter and less disruptive over time. That looks more like a line that rises unevenly than like a circle.

**5. The equations fit too easily.** Chapter 2's model gives {=ch2.short} years or {=ch2.long}, and the restart has to be added by hand. With enough adjustable parameters almost any curve can be matched, which is [[overfitting|overfitting]]. A real test fixes the rules first and then tries them on data they have never seen.

What is left? The **mechanisms** are left. Population pressure, a leaking tax base, too few posts and disasters that could not be absorbed turned up in more than one dynasty, and it makes sense that they fed one another. But "similar trouble kept coming back" and "a loop of fixed length" are different claims. Roads are icy in winter and crashes keep happening, and nobody says that crashes have a cycle.

The idea has had a long afterlife. In 1945 the politician and educator Huang Yanpei told Mao Zedong in Yan'an that people, families, regions and whole countries rise with a rush and fall just as suddenly, and that a good many had failed to escape this "periodicity". He meant it as a warning, and a warning does not need a fixed number of years to be worth hearing. {.take}

## What Do Researchers Still Disagree About? (2026) {#ch10}

::: strings
toc: The frontier
:::

The main progress of the past fifteen years is in data: hundreds of states in a single table. The disagreements have become clearer. They have not gone away. {.law}

### Fairly secure {#h.est .sub3}

- Compare many states at once and **no cycle of fixed length appears**. Lifespans vary widely, and among the 64 regimes in chapter 1 most were short-lived. {#e1}
- What an outside shock does depends on the condition of the state it hits. Gao and colleagues explicitly reject single-cause explanations of collapse (chapters 7 and 8). {#e2}

### Evidence exists, still disputed {#h.demo .sub3}

- **Whether states age.** Scheffer and colleagues (2023) find the risk rising over the first two centuries; Ciliberti (2025), with another list, still finds the data compatible with a constant risk. {#d1}
- **Volcanoes and collapse.** The statistical link found by Gao and colleagues (2021) is strong. How it works, and how much it explains, is not settled. For how eruptions cool the weather, see [[why-volcanoes-erupt#ch9|Why Do Volcanoes Erupt?, chapter 9]]. {#d2}
- **Structural-demographic theory applied to the Qing.** Orlandi and colleagues (2023) combine land, degrees and public finance into one index of pressure. It makes sense of the story, but the indicators and the permitted lag were chosen with the ending already known. {#d3}

### Claimed, with too little evidence {#h.claim .sub3}

- **That we can date the decline of modern states.** Pre-industrial states lived on land; modern ones live on growth, credit and technology, and there is no reason to carry the number of years across. Scheffer and colleagues say only that similar mechanisms may still be at work. {#c1}
- **That one equation covers all dynasties.** When Wittmann and Kuehn (2024) changed the assumptions about how a state gains and loses wealth, the model no longer gave a single rise and fall: depending on the settings, it settled down or went on swinging. Results that depend so heavily on an assumption are for thinking with, not for drawing conclusions from. {#c2}

What is missing most is a measure that can be taken before a fall, and studies that write the prediction down first and look at the outcome afterwards. {.take}

## "Is This Country in Decline?" Six Questions to Ask {#ch11}

::: strings
toc: Six questions about decline
:::

Predictions of decline seldom come with a date. A prediction with no date can never be wrong, and is no use. {.law}

In 1979 a bestseller was published called *Japan as Number One*, and for the next ten years or so many people believed that Japan would come to dominate the world economy. The strengths they listed were real. The mistake was the leap from real strengths to the conclusion. Next time you read that a country is "repeating the last days of a dynasty", try these six questions.

{.qs}
- **Who picked the list?** The article gives three examples of decline. Does it mention countries in the same position that did not decline? (Chapter 1) {#q1}
- **Was chance worked out?** "Every decline was preceded by X." How often did X turn up when nothing declined? (Chapter 7) {#q2}
- **Is this a pressure or an ending?** Debt, resentful elites and an ageing population are pressures. Under the same pressure some countries reform and some simply get through. Does the article say why this one cannot? (Chapters 2 and 3) {#q3}
- **How much room is left?** More telling than the latest bad news is how much money, trust and ingenuity remain for the next piece of it. (Chapters 5 and 8) {#q4}
- **Is there a date and a condition?** "It will eventually decline" cannot be wrong. If a country had only a 0.5% chance of collapsing in any year, it would still have a {=ch11.p50}% chance over fifty years. Without a probability and a deadline there is nothing to judge. {#q5}
- **What would change the author's mind?** If nothing would, you are reading a belief, not an analysis. (Chapter 9) {#q6}

Back to the opening question: when a state that has lasted two hundred years goes down, was it broken from outside or already hollow? In the cases looked at here it was often both, and in that order: first the room for error shrinks, then something arrives that the state might once have survived. But shrinking room is not fate and has no fixed term. Tax reforms, land surveys and new ways of making a living have all turned the clock back before. The cycle is a line we draw afterwards, standing at the end and looking back. {#sum .sum}

::: footer
**Sources.** Read in full or in the relevant parts: Arbesman 2011 (Historical Methods); Ciliberti 2025 (Cliodynamics); Scheffer et al. 2023 (PNAS); Gao et al. 2021 (Communications Earth & Environment); Orlandi et al. 2023 (PLOS ONE); Wittmann and Kuehn 2024 (PLOS ONE), which reprints the equations of Turchin's Historical Dynamics (2003); Kent Deng, LSE working papers 76/03 (whose tables supply the Han, Tang and Ming register totals and the modern estimates) and 324; Khmaladze, Haywood and Brownrigg's research report on Chinese emperors' reigns (2009, published the next year in the International Statistical Review); Sng's 2011 working paper; Bardi et al. 2018; Ibn Khaldun, Muqaddimah, chapter 3, section 12 (Rosenthal's translation); Turchin's review of Lieberman's Strange Parallels. Abstract only: Sng 2014; Zheng et al. 2014; Bai and Kung 2011; Chen 2015; Haldon et al. 2018; Ch'iu Chung-lin 2004 (Bulletin of the Institute of History and Philology). Books not opened, described only through other papers: Goldstone, Turchin 2003, Elvin, McEvedy and Jones. By way of Wikipedia and not checked against the originals: the dates of the dynasties, the two-tax system, Hong Xiuquan, Huang Chao, the Ming–Qing transition, Tainter, Fairbank and Reischauer (1960, p. 115) and Rossabi (2013, p. xvii). Huang Yanpei's words are from a Chinese Communist Party website. BRIEF.md in this page's directory lists every address and how far each was read.

**Models.** Chapter 1 counts directly from the start and end years in Wikipedia's table; how the lists are grouped is this page's choice. Chapter 2 takes Turchin's equations and the default parameters from Wittmann and Kuehn; the restart, and the war used in chapter 8, are added here. The models and parameters of chapters 3, 4 and 5 are this page's own, made to show a mechanism, not to estimate anything. Chapter 7 takes its counts of eruptions and collapses from Gao et al.; the random process is this page's own. All the code is in models.js, and tests/models.cjs checks the numbers by a second method. Written by an AI (Claude).
:::

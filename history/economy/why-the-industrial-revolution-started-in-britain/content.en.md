---
lang: en
title: Why the Industrial Revolution Began in Britain · A Hands-on Essay
desc: For more than a thousand years, extra food mostly turned into extra people and ordinary incomes stayed where they were; after 1760 Britain became the first place to break out of that loop. Why Britain, and why then? Starting from the Malthusian trap and the data on the Great Divergence, this essay sets out the main explanations in turn: Allen's high wages and cheap coal, the institutions of North and Weingast and of Acemoglu and Robinson, Mokyr's Industrial Enlightenment, Pomeranz's coal and colonies, and Clark's A Farewell to Alms, with the Yangzi delta as the comparison. Then it looks at how the steam engine's efficiency was ground out step by step, why the take-off was so slow, whether workers' lives got better or worse, and what each explanation cannot explain. Four hands-on models and seven diagrams.
---

::: strings
nav.back: ← Knowledge index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.yr: {v} years
u.x: {v}×
u.gbp: £{v}
u.gbpt: £{v}/ton
u.lb: {v} lb
u.ton: {v} tons
u.never: not within 100 years
u.none: —
:::

# Why the Industrial Revolution Began in Britain {#hero}

::: strings
kicker: History · Economic history · A hands-on essay
:::

For more than a thousand years, ordinary incomes barely moved.<br>Why did they start moving in Britain, after 1760? {.sub}

It is hard today to imagine a world without growth: father and son, grandfather and grandson living much the same lives, the surplus of a good harvest turning, within a generation or two, into more mouths. The Industrial Revolution broke that loop. But why did it break first in Britain, and not in the equally rich and commercial Netherlands, France or the Yangzi delta of China? This essay puts the main explanations side by side in eleven chapters. A Malthusian model you can drag shows what the "trap" was, and the data on the Great Divergence show when it opened. Then come wages and coal prices (Allen), institutions (North and Weingast; Acemoglu and Robinson), knowledge and culture (Mokyr, and Clark), and coal and colonies (Pomeranz), with the Yangzi delta as the comparison. After that: how the steam engine's efficiency was ground out step by step, why the aggregate numbers took off so slowly, and whether workers' lives got better or worse. The last two chapters keep a ledger of what each explanation does and does not explain, and pick out what can still be borrowed today. {.lead}

This essay was written by an AI (Claude) from its own knowledge, as requested, without opening each original source; historical figures are rounded, and the original estimates are often uncertain by tens of percent, so read them as orders of magnitude. The four models are simplified toys meant to make one mechanism visible, not reconstructions of history. The question is still open; the essay sets out each argument with the criticism it has met and does not pick a winner. Background: output per head, compounding and the "rule of 70" are in [[why-some-countries-got-rich#ch1|Chapter 1 of Why Some Countries Got Rich]]; the general evidence on institutions and growth is in [[why-some-countries-got-rich#ch8|Chapter 8 of the same essay]], and this page covers only the British case. {.note}

## The Malthusian trap: extra food became extra people {#ch1}

::: strings
toc: The Malthusian trap
:::

Where land is limited and births follow income, a gain in technology lifts income per head only for a while; within decades it has become more people, and income per head is back where it started. {.law}

In 1798 an English clergyman, Thomas Malthus, published *An Essay on the Principle of Population*. His argument was short. Unchecked, population grows geometrically; food, limited by land, cannot keep up. So some force always pushes population back to what food can support: late marriage and fewer births (the "preventive check") or famine, disease and war (the "positive check"). The irony is that he wrote it just as Britain stood at the door out of the loop. For the thousands of years before him, though, his description was broadly right.

The best-known natural experiment is the Black Death. Between 1348 and 1350 the plague killed something like a third to a half of England's population. The land was still there and fewer people worked it; in wage historians' reconstructions, the real wage of unskilled English labourers roughly doubled over the following century or so (why the gain lasted so long is in [[what-the-black-death-changed#ch6|The Black Death, chapter 6]]). Then population slowly recovered, and by the late sixteenth century real wages had fallen back to a low level. The opposite case works the same way: new crops such as maize and sweet potatoes from the Americas let the same land feed more, and the result showed up mainly as more people rather than better-fed ones. In *A Farewell to Alms* (2007), the economic historian Gregory Clark pushed the pattern to its extreme: before 1800, he argued, the average material life of ordinary people around the world was not fundamentally better than it had been thousands of years earlier.

::: diagram dg-loop keys=dg.loop
cap: Figure 1. Malthus's loop (schematic). Technology raises income per head, higher income raises population, more people means less land each, and income per head is pushed back down.
aria: Schematic: four boxes in a loop, technology gain, income per head, population and land per head, with less land per head pushing income back down
tech: More tech or land
inc: Income per head up
pop: Population grows
land: Less land each
back: income pushed back
:::

Here is that loop as a minimal model. Income per head y depends on technology A and land per head: y = A·(land/population)<sup>β</sup>, where β is land's share of output, set here to {=ch1.beta}. Population growth follows income: above subsistence people marry earlier and more children survive, so population grows by η·ln(y/subsistence) a year; below subsistence it shrinks. The model has a biological ceiling: population can grow by at most {=ch1.nmax}% a year. (For population growth against limited resources in general, see [[logistic-growth]].)

::: lab ch1-model
model.title: The Malthusian model: a one-off jump and steady progress
model.how: In year 20, technology jumps once (a new crop, say). Drag the size of the jump, the steady yearly progress of technology, and how fast population responds to income (η), and watch income per head (gold) and population (blue) over three hundred years. The vertical axis is logarithmic, with both starting at 1.
ctl.j: One-off jump
ctl.g: Yearly tech progress
ctl.e: Population response η
cv.aria: Income per head and population over three hundred years, logarithmic scale
cv.y: Relative to start (log)
cv.x: year
cv.sub: near subsistence
lg.y: Income per head
lg.L: Population
read.peak: Income per head that year
read.half: Gain halved after
read.end: Year 300 income above subsistence
read.pop: Year 300 population vs start
read.thr: Tech progress needed to escape
say.trap: A one-off jump of {j} lifts income per head by {peak} that year; population grows in response, and after {half} half the gain is gone. Three hundred years on, income per head is only {end} above subsistence and nearly all the gain has turned into people: population is {pop} its starting level. To escape, technology must improve by more than {thr} a year.
say.escape: Technology improves by {g} a year, above the threshold of {thr}: population growth hits its ceiling and can no longer catch up. Income per head starts rising for good, by about {gy} a year in the long run, ending {endx} its starting level after three hundred years.
:::

With the defaults, technology jumps by {=ch1.j}% in year 20 and income per head rises by {=ch1.peak}% that year. But as soon as income is higher, population starts to grow and land per head shrinks; after {=ch1.half} years half the gain is gone. After three hundred years income per head is only {=ch1.end}% above subsistence, while population is {=ch1.pop} times what it was. Set the background progress to zero and the conclusion is the same: a one-off jump of {=ch1.j}% ends as {=ch1.popJ} times the population at the old income. That is the **Malthusian trap**: the fruits of technology are eaten by population. The force behind it is diminishing returns: with land fixed, each extra person adds less output than the last, the same force that in the Solow model makes each extra unit of capital earn less, except that here the fixed factor is land (see [[concept:solow-steady-state-convergence]]).

The trap has an exit, and the model can compute it. Population growth has a ceiling, so if technology improves fast enough, population cannot keep up. In this model the threshold is {=ch1.thr}% a year: below it, income per head settles a little above subsistence; above it, income per head rises without limit. Pre-industrial technical progress, on most estimates, ran at a few hundredths to about a tenth of a percent a year, far below that threshold. So in this model, "why did the Industrial Revolution happen" has a precise meaning: why did the pace of technical progress, at some time and in some place, first stay above the pace that population growth could swallow?

What actually happened later also involved a second exit: fertility stopped following income. From the late nineteenth century, European birth rates fell as people chose fewer children and invested more in each child's schooling (Oded Galor's "unified growth theory" is about this stage). The two routes, technology running faster and population no longer chasing it, arrived one after the other in reality and reinforced each other.

The model squeezes all of demography into one parameter η and leaves out every form of capital other than land. The real trap was not that strict either: before 1800, England and the Netherlands had incomes that stayed well above subsistence for a long time, and that is part of what the later chapters have to explain. β, η and the population ceiling are illustrative; the conclusion (there is a threshold, and it lies far above pre-industrial rates of progress) is not sensitive to them, but the exact years and multiples are. For what happens when a state treasury is added to this idea, see [[why-dynasties-cycle#ch2|Why Did Chinese Dynasties Rise and Fall?, chapter 2]]. For where the trap first began, see [[why-farming-began#ch8|The Neolithic Revolution, chapter 8]]. {.take}

## The Great Divergence: what the data say {#ch2}

::: strings
toc: The data on the divergence
:::

Around 1800 a few places in north-western Europe were already somewhat richer than the rest of the world; after 1820 the gap went from "somewhat" to "several times", to nearly tenfold by the early twentieth century and past tenfold by its middle. {.law}

"The Great Divergence" is the title of a 2000 book by the American historian Kenneth Pomeranz, and the phrase has come to name a fact: most of today's vast gap between rich and poor countries opened after 1800. Before that, the richest and poorest regions of the world probably differed in income per head by a factor of two or three; by the twentieth century the factor was in the tens.

Where do the numbers come from? Economic historians rebuild past living standards from three kinds of material. The first is **real wages**: find daily wages of building workers or farm labourers in the archives, find local prices of grain, cloth and fuel, and work out how many "baskets" of necessities a day's wage could buy. Robert Allen used this method for a well-known comparison: in the eighteenth century a labourer in London or Amsterdam earned about three or four times a bare subsistence basket, while labourers in Beijing or Delhi earned roughly one, with many continental European cities in between. The second is **GDP per head**, rebuilt from farm output, manufacturing output and population. The most complete British work of this kind is Broadberry, Campbell, Klein, Overton and van Leeuwen's *British Economic Growth, 1270–1870* (2015). The third is indirect evidence: heights, literacy, life expectancy.

The most quoted summary comes from Angus Maddison. On his estimates (in 1990 international dollars), British GDP per head in 1820 was about ${=f.uk1820} and China's about ${=f.cn1820}: Britain was roughly {=f.ratio1820} times as rich. The gap then widened fast. On the same estimates, British income per head doubled roughly every fifty to sixty years in the nineteenth century, while China's may even have fallen a little; by 1913 Britain was eight or nine times as rich as China.

::: diagram dg-paths keys=dg.paths
cap: Figure 2. The shapes of three paths (schematic, not to scale; only order and direction). The Netherlands got rich first and then stalled; Britain rose slowly in the eighteenth century and faster in the nineteenth; China may have been at a fairly high level under the Song and was flat or falling for a long time after.
aria: Schematic: three income-per-head curves from 1000 to 1900; Britain rises steeply at the end, China drifts flat and down, the Netherlands rises in the middle and then levels off
uk: Britain
cn: China
nl: Netherlands
x0: 1000
x1: 1900
y: Income per head (schematic)
:::

The trouble is in the details. First, when did the divergence begin? Pomeranz's book argued that until about 1750 living standards in the Yangzi delta (Jiangnan), China's most advanced region, were roughly level with England's, and that the divergence came suddenly in the late eighteenth century; this camp is often called the "California school". Most later numbers do not support so late a date. Broadberry, Guan Hanhui and David Daokui Li estimated in 2018 that Chinese GDP per head may have been close to England's under the Northern Song, then stagnated or fell for centuries, and was clearly behind by around 1700. Li Bozhong and Jan Luiten van Zanden, studying the Songjiang area in the 1820s, also found output per head well below that of the contemporary Netherlands. Second, what is the unit of comparison? Setting all of China against England is unfair to China; setting Jiangnan against England leaves a small sample with thinner data. Third, conversion choices (purchasing power parity, which basket of goods) can move the result by tens of percent.

So the safer statement is this. By the eighteenth century north-western Europe (England and the Netherlands) was a high-wage exception; Jiangnan was the richest part of Asia, but most estimates put its living standards below England's; and what happened after 1800 was of a different order. The earlier gap was "a bit more"; the later one was the difference between sustained growth and none. Think of it as compounding: at 1% a year, income per head doubles in seventy years; at 0% it never doubles (see [[why-some-countries-got-rich#ch1|Chapter 1 of Why Some Countries Got Rich]]).

Many of Maddison's pre-modern numbers are conjectures, and some data points are interpolated from very little material. This essay uses them only for orders of magnitude: a gap of two or three times in 1820, close to tenfold a hundred years later. Scholars disagree widely on how far apart Jiangnan and England were in 1700. Faced with any precise number, first ask which two places it compares and which prices it uses. {.take}

## Dear labour, cheap coal: machines paid only in Britain {#ch3}

::: strings
toc: High wages and cheap energy (Allen)
:::

Whether a labour-saving, fuel-burning machine is worth building depends on the relative prices of labour, capital and fuel; in eighteenth-century Britain labour was dear and coal was cheap, so the same machine made money in Britain and lost it elsewhere. {.law}

In *The British Industrial Revolution in Global Perspective* (2009), Robert Allen offered a very economist's explanation. He started with a question: the famous inventions of the Industrial Revolution, the spinning jenny, the water frame, coke smelting, the steam engine, did not need any knowledge unique to Britain, so why were they invented by Britons? His answer: because only in Britain did they pay.

His argument has two steps. The first is prices. Through overseas trade and rural textile work, Britain had become a high-wage economy by the seventeenth and eighteenth centuries (Chapter 2's London wage buying three or four subsistence baskets); and Britain's coal lay shallow and close to water, so coal around Newcastle was among the cheapest in Europe. In Britain, then, wages were especially high relative to the price of both capital and energy. The second step is the cost of invention. Early machines were crude and took a great deal of time and money to try, fail and improve; only where adopting them paid would anyone fund that development. Once a machine had been improved enough in Britain, it began to pay elsewhere too, and only then did the technology spread.

The example most often cited is the spinning jenny. On Allen's calculations, buying a jenny earned a high return in England, a much lower one in France and, in lower-wage India, a loss. (For his exact percentages, see the original; they are not quoted here.)

The model below turns this logic into a calculator. A machine costs K units of capital goods at price p<sub>K</sub> each; it replaces S worker-days a year at a daily wage w; if it burns fuel, it uses E units a year at price p<sub>E</sub>. Its yearly return is (w·S − p<sub>E</sub>·E) ÷ (p<sub>K</sub>·K), minus 10% depreciation. It is worth building only if that return beats the interest rate (here {=ch3.rate}%).

::: lab ch3-model
model.title: When does a machine pay?
model.how: Pick a machine and a set of prices, or drag the daily wage, the price of capital goods and the price of fuel (England = 1 for each). The horizontal axis is wage ÷ capital price, the vertical axis fuel price ÷ capital price; in the green region the machine's return beats the interest rate. The two machines' cost, labour saving and coal use, and the three preset price sets, are all invented for illustration: they follow Allen's ranking in relative position only and are nobody's data.
ctl.m: Machine
m.jenny: Spinning machine (no coal)
m.engine: Steam-powered machine (coal)
ctl.p: Prices
p.en: England
p.fr: France
p.cn: Jiangnan
ctl.w: Daily wage
ctl.k: Capital price
ctl.e: Fuel price
cv.aria: Plane with wage over capital price on the horizontal axis and fuel over capital price on the vertical axis; the green region is where the machine pays, with the three preset price sets and the current prices marked
cv.y: Fuel price ÷ capital price
cv.x: Wage ÷ capital price →
cv.pays: pays
cv.noE: Spinning machine burns no coal: only wages matter
read.r: Yearly return
read.b: Break-even daily wage
read.x: Wage ÷ capital price
read.y: Fuel ÷ capital price
say.pays: At these prices the {m} returns {r} a year, above the {rate} interest rate: worth building, and worth paying to improve. It pays as long as the daily wage is at least {be}.
say.no: At these prices the {m} returns only {r} a year, below the {rate} interest rate: nobody buys it and nobody pays to improve it. The daily wage would have to rise to {be} (it is {w} now) for it to pay.
:::

The returns below all come from invented, illustrative parameters; read them for which is higher, not as historical figures. At the default English prices, the spinning machine returns {=ch3.jEn}% a year and the steam-powered machine {=ch3.eEn}%, both above the interest rate. Switch to the illustrative French prices, with wages less than half and capital goods a little dearer, and the spinning machine falls to {=ch3.jFr}%, just below the interest rate, while the steam-powered machine, with its expensive coal, drops to {=ch3.eFr}%. With the Jiangnan set: {=ch3.jCn}% for the spinning machine and {=ch3.eCn}% for the steam-powered one. At English capital and fuel prices, the steam-powered machine pays whenever the daily wage is at least {=ch3.beEn} (England = 1).

The thing to look at is the edge of the green region. The spinning machine burns no coal, so its edge is a vertical line: only the ratio of wages to capital prices matters. The steam-powered machine's edge slopes: the dearer the fuel, the higher the wage it needs. England's point satisfies both: labour dear relative to capital, fuel cheap relative to capital. That is what Allen means by a "high-wage, cheap-energy" economy. Economists call the idea that relative prices steer the direction of invention **induced innovation**, or directed technical change; it goes back to John Hicks's *The Theory of Wages* (1932).

The strength of this explanation is that it answers "why Britain" rather than just "why Europe", and that it can be tested with price data. It has also drawn plenty of criticism.

First, were wages really high? Jane Humphries and Benjamin Schneider, in a 2019 paper in the *Economic History Review*, collected new evidence on the earnings of British hand-spinners. Spinning was mostly done by women and children, and their pay was low, far below the adult male labourer's wage that Allen used; if spinning labour was cheap to begin with, the jenny's high return does not stand. Allen replied, arguing that what counts is spinners' opportunity cost and how output is measured, and the disagreement has not been fully settled.

Second, what about the Netherlands? Seventeenth-century Dutch wages were as high as Britain's, and the Dutch had cheap peat for fuel, yet there was no Dutch industrial revolution. Allen's answer is that peat could not be expanded on the scale of coal and that Dutch wages later stagnated; his critics take it as a sign that the price conditions were not sufficient.

Third, Kelly, Mokyr and Ó Gráda, among others, argue that British workers' advantage was not that they were "dear" but that they were "good": better fed, taller and more skilled, which made it easier to build and run machines in Britain. That leads to Chapter 5.

The model has one machine and one set of prices and leaves out development costs, learning and market size. The two machines' parameters and the three preset price sets are invented, illustrative values that show relative positions only; they are not anyone's measurements, and they are not Allen's computed returns on the jenny. It shows one condition: under what prices someone would pay for a machine. It says nothing about who would think of the machine, or where those prices came from. {.take}

## Institutions: property, Parliament and the national debt {#ch4}

::: strings
toc: Institutions (North and Weingast; Acemoglu and Robinson)
:::

If a monarch can seize property and default at will, nobody invests for the long run; after 1688 the English Parliament controlled taxes and the national debt, and the state's borrowing became credible. That made Britain stronger, but whether it caused the Industrial Revolution rests on weaker evidence than the story suggests. {.law}

The general form of the institutional explanation, with the cross-country evidence and its identification problems, is in [[why-some-countries-got-rich#ch8|Chapter 8 of Why Some Countries Got Rich]]; this chapter covers only its British version.

The best-known paper is Douglass North and Barry Weingast's "Constitutions and Commitment", published in the *Journal of Economic History* in 1989. Its subject is the "Glorious Revolution" of 1688: James II was driven out, and William and Mary took the throne on terms set by Parliament. From then on taxes and borrowing needed Parliament's consent, judges could no longer be dismissed at the king's pleasure, and it became hard for the Crown to change the rules or repudiate its debts on its own. North and Weingast argued that this made the government's promises credible for the first time. Their evidence was the national debt: the Bank of England was founded in 1694, government borrowing grew many times over in the following decades, and interest rates fell from double digits to three or four percent by the middle of the eighteenth century. A state that could borrow cheaply won a long series of wars against France.

::: diagram dg-timeline keys=dg.timeline
cap: Figure 3. Some dates that are often told together. Violet is institutions, gold is technology, blue marks the Industrial Revolution gathering speed.
aria: Timeline: 1624 Statute of Monopolies, 1688 Glorious Revolution, 1694 Bank of England, 1712 Newcomen steam engine, 1769 Watt's patent and the water frame, 1800 Watt's patent expires, 1830 Liverpool and Manchester Railway
y1: 1624
e1: Statute of Monopolies: patents
y2: 1688
e2: Glorious Revolution
y3: 1694
e3: Bank of England founded
y4: 1712
e4: Newcomen's engine
y5: 1769
e5: Watt's patent; water frame
y6: 1800
e6: Watt's patent expires
y7: 1830
e7: Liverpool–Manchester railway
:::

Daron Acemoglu, Simon Johnson and James Robinson placed the story in a wider frame. Their 2005 paper "The Rise of Europe" argued that Atlantic trade enriched the merchant classes of England and the Netherlands, who then had the power to constrain their monarchs, producing more "inclusive" institutions; in Spain and Portugal, where royal absolutism was firmer, the same trade profits went to the Crown. Acemoglu and Robinson's *Why Nations Fail* (2012) summed it up: inclusive economic and political institutions give people the incentive to invest and innovate, extractive ones do the opposite. The three shared the 2024 Nobel prize in economics for their research on institutions and prosperity ([[concept:institutions-growth-evidence]]).

Britain also had more specific institutions. The Statute of Monopolies of 1624 curbed the Crown's freedom to hand out monopolies while keeping the right to grant fourteen-year patents to the "true and first inventor" of a new manufacture, and it is often seen as the start of the modern patent system. Parliament also passed large numbers of private acts approving enclosures, turnpike roads and canals: these projects rearranged the property rights of many people at once, and in Britain Parliament offered a channel in which that could be negotiated and enforced.

The criticism comes in three strands.

First, the timing does not fit. In 1996 Gregory Clark tested the story against returns on private land and rent charges and found no break around 1688: if property had suddenly become safer, private borrowing rates should have fallen, and they did not visibly change. Nathan Sussman and Yishay Yafeh found that the British government's own borrowing costs did not fall right away after the Glorious Revolution either; the real decline came much later and followed the rhythm of war and peace more closely. Others point out that private property in England was already fairly secure well before 1688.

Second, the British state was not "small". The historian John Brewer called eighteenth-century Britain a "fiscal-military state": its tax burden was among the heaviest in Europe, and most of the money went on the navy and on war. So if institutions mattered, they may have worked not through a government that did less but through a strong state that could tax, borrow, and protect sea lanes and overseas markets. That links straight back to Allen: overseas trade and empire were among the sources of Britain's high wages.

Third, the comparison. By a narrow test of whether property was secure, Qing China actually did fairly well: land could be bought, sold and mortgaged, taxes were low, and commodity markets were integrated over large areas. If China's property rights were good enough, institutions alone cannot explain why Britain rather than Jiangnan; institutionalists reply that what mattered was not land tenure but the whole set of institutions around merchants, new technology and public investment.

Another dispute concerns patents: did they encourage invention or slow its spread? Parliament extended Watt's patent to 1800, and during that time he opposed high-pressure steam and used patent lawsuits to block rival designs. Michele Boldrin and David Levine argue that this delayed the steam engine's improvement: high-pressure engines developed only after the patent lapsed, and the rapid progress of Cornish engines in Chapter 7 also came after it (mostly from the 1810s). Their critics, such as George Selgin and John Turner, reply that without the patent Watt and Boulton might not have spent so many years on development, and that high-pressure steam was also held back by materials and safety. A before-and-after comparison of this kind may be coincidence and proves nothing on its own.

The institutional explanation is about incentives, but it does not tell you directly where new technology came from, and it struggles to explain why take-off came seventy or eighty years after 1688. Most scholars today see Britain's institutions as a necessary background that let investors, traders and inventors keep their returns, but not enough by themselves to explain the time and the place. {.take}

## Knowledge: the bridge between craftsmen and science {#ch5}

::: strings
toc: Industrial Enlightenment (Mokyr) and culture (Clark)
:::

The Industrial Revolution needed more than inventions: it needed knowledge about nature and the craft of building machines to keep feeding each other, and Joel Mokyr calls the climate that formed in the seventeenth and eighteenth centuries to make that happen the "Industrial Enlightenment". {.law}

Joel Mokyr's question is the mirror image of Allen's. Allen asks why the machines paid in Britain. Mokyr asks why earlier bursts of technical progress, in Song China, in Renaissance Italy, in the seventeenth-century Netherlands, all petered out, while this one did not.

His answer starts from a distinction between two kinds of knowledge. One is knowledge of what and why: that the air has pressure, that a vacuum can do work, that heat turns water into steam; he calls it propositional knowledge. The other is knowledge of how: how to bore an iron cylinder round enough, how to keep a piston from leaking; he calls it prescriptive knowledge. Most pre-industrial progress came from craftsmen feeling their way without knowing the principles, and when they hit a bottleneck nobody knew which way to go, so progress stopped. What was new in the Industrial Revolution was a sustained exchange between the two kinds.

::: diagram dg-bridge keys=dg.bridge
cap: Figure 4. Mokyr's two kinds of knowledge and the bridges between them (schematic). On the left, knowledge about nature; on the right, knowledge of how to make things; societies, lectures, journals and craftsmen who understood the principles kept the two in contact.
aria: Schematic: a box on the left for propositional knowledge, a box on the right for prescriptive knowledge, and three bridges between them labelled societies and journals, lectures and instruments, and craftsmen and engineers
prop: What and why
propEg: air pressure, heat
pres: How to make it
presEg: boring, gears
b1: societies, journals
b2: lectures, instruments
b3: skilled artisans
:::

The steam engine is an example. In the mid-seventeenth century, the experiments of Torricelli, von Guericke and Boyle showed that the air has pressure and that a vacuum can exert force, the principle behind Newcomen's "atmospheric" engine: steam condenses, leaves a near-vacuum, and the atmosphere pushes the piston down. Watt worked as an instrument maker at the University of Glasgow and knew the chemist Joseph Black, who studied "latent heat"; Watt himself said his improvements came from careful measurement of steam and heat. The engineer John Smeaton improved waterwheels and steam engines by varying one parameter at a time and measuring the result. Birmingham's Lunar Society put the entrepreneur Matthew Boulton, Watt, the potter Josiah Wedgwood, the chemist Joseph Priestley and the physician Erasmus Darwin around one dinner table. The Royal Society, founded in 1660, the Society of Arts, founded in 1754 and offering prizes for useful inventions, and public lectures in towns across the country made knowledge cheaper to reach.

Ideas are not like objects: one person's use leaves them free for everyone else, and once published they can be improved by many hands at once (for how this non-rivalry sustains growth, see [[concept:ideas-nonrival-increasing-returns]]). Mokyr's point is that part of the Enlightenment's spirit was the belief that knowledge should be open, could accumulate and could be used to improve life. That is what let the non-rivalry of ideas take full effect.

Why Britain, then, and not France, which had an Enlightenment too and arguably stronger science? The answer Mokyr and his co-authors give is Britain's large supply of highly skilled artisans: clockmakers, millwrights, instrument makers, smiths, who could turn an idea into a working machine and keep making small fixes. Mokyr and Ralf Meisenzahl call these people "tweakers"; Kelly, Mokyr and Ó Gráda go on to argue that Britain's edge lay in the upper tail of the skill distribution, not in average literacy. A 2015 study by Mauricio Squicciarini and Nico Voigtländer offers related evidence: in France, cities with more subscribers to Diderot's *Encyclopédie* grew faster industrially after 1750, while average literacy showed no such link.

Another cultural explanation comes from Gregory Clark. Using English wills (mostly from the sixteenth and seventeenth centuries), he found that the rich left markedly more surviving children than the poor, and he argues that this held throughout 1250–1800; since the top of society could not absorb so many children, the descendants of the rich kept moving down, carrying "middle-class values" such as patience, hard work, literacy and lawfulness through the whole society. He argues that this slow change eventually made the English better suited to a modern economy. Yet another account comes from Deirdre McCloskey: the key was how society talked about merchants and innovators, and "bourgeois dignity" was granted first in the Netherlands and Britain.

The weaknesses of these explanations are just as clear. "Culture" and a "climate of knowledge" are hard to measure and can slide into accounts that fit any outcome. The Enlightenment was European, with France, Scotland, the Netherlands and the German lands all taking part, and it needs a British-specific factor such as artisan skill to land in Britain. Allen and others also point out that the inventors of early textile machinery, Hargreaves and Arkwright, were not scientists, and that the first wave of textile inventions needed almost no new science. Clark's mechanism is more contested still: he implies that behavioural traits may pass partly through inheritance, and many scholars find the evidence insufficient; besides, the pattern of the rich having more children is recorded in other societies too, and it is unclear why it would have worked only in England.

The knowledge explanation answers "why did it not stop this time", and accounts for continued progress in the nineteenth century (chemistry and electricity relied far more on science) better than the price explanation does, but it is less specific about "why Britain in 1760". Mokyr himself shared the 2025 Nobel prize in economics, with Philippe Aghion and Peter Howitt, for his work on the prerequisites of technological progress. {.take}

## Why not Jiangnan? {#ch6}

::: strings
toc: The Jiangnan comparison (Pomeranz)
:::

Eighteenth-century Jiangnan had developed markets, a flourishing textile industry and dense towns; Pomeranz argued that what it lacked were two pieces of luck: coal buried in the right places, and overseas colonies that eased the pressure on land. {.law}

Jiangnan, roughly the lower Yangzi region around Suzhou, Songjiang and Hangzhou, was one of the most commercialised regions in the eighteenth-century world. Its cotton cloth and silk were sold across the empire, grain came down the Yangzi from upstream, and women in farm households spun and wove for the market. In *The Wealth of Nations* Adam Smith described China as a very rich but "stationary" country, and that image lasted a long time in the West. The California school's contribution was to show with data that eighteenth-century Jiangnan was not behind ordinary regions of Europe and that its problem was a different one.

In *The Great Divergence*, Pomeranz argued that by about 1750 England and Jiangnan had hit the same constraint: land. Population was growing, and food, fuel (wood), fibre (cotton, wool) and building materials all had to grow on land, which was finite. That is the constraint in Chapter 1's Malthusian model. Britain broke through thanks to two "windfalls".

The first was coal. Coal releases in one go the energy of forests buried for ages, and it freed Britain's fuel supply from the limits of woodland (E. A. Wrigley calls this the move from an "organic economy" to a "mineral-based energy economy"). By the first half of the nineteenth century, the energy in the coal Britain burned each year far exceeded what all of Britain's woodland could grow in a year. Location was what mattered: Britain's coalfields, around Newcastle, in the Midlands and in South Wales, were not far from the coast and the cities, and Newcastle coal could go by ship along the coast to London. China's largest coalfields lie inland in the north, in Shanxi, Shaanxi and Inner Mongolia, more than a thousand kilometres from Jiangnan with no cheap water route all the way, and transport costs made coal dear there (there were some small mines nearer Jiangnan, but on a limited scale). Under the Northern Song, north China had had a boom centred on coal and iron (the historian Robert Hartwell estimated very high iron output in the late eleventh century), but it faded amid later wars and the shift of population to the south.

::: diagram dg-coal keys=dg.coal
cap: Figure 5. Coal and the places that needed it (schematic, not to scale). Britain's coalfields lay close to the coast and the big cities and could ship by water; China's largest coalfields are inland in the north, more than a thousand kilometres from Jiangnan, and the first leg out of the hills is overland.
aria: Schematic: on the left Britain, a short sea route between the coalfield and London; on the right China, a long dashed overland route between the inland northern coalfields and Jiangnan
uk: Britain
cn: China
ukCoal: Newcastle coalfield
ukCity: London
ukRoute: coastal shipping
cnCoal: Shanxi, Shaanxi coal
cnCity: Jiangnan
cnRoute: 1,000+ km overland
:::

The mines also gave the steam engine its first market. British coal mines went ever deeper, and their biggest problem was groundwater; Newcomen's engine was first used to pump water out, burning small coal the mine could not sell. Pomeranz argued that the mines of inland north China were fairly dry and faced other problems, such as ventilation, so there was no loop of "using coal to pump water out of coal mines".

The second windfall was the colonies. Britain imported cotton, sugar and timber from the Americas, goods that would have needed vast areas of land to produce at home. Pomeranz estimated that by about 1830 these imports amounted to tens of millions of acres of extra "ghost acres", more than Britain's own arable land. Behind these goods stood slave plantations: much of the Americas' cotton and sugar was grown by enslaved Africans under forced labour. Eric Williams's *Capitalism and Slavery* (1944) first argued systematically that profits from the slave trade and the plantations financed British industrialisation; later work has disputed the "profits" part heavily (Patrick O'Brien and others estimated colonial profits to be small relative to Britain's total investment), but Pomeranz's argument rests not on profits but on land: Britain could trade manufactures for raw materials grown on other people's land.

Run Chapter 3's calculator for Jiangnan by picking the "Jiangnan" prices (invented, illustrative values, as in Chapter 3, not measurements): the spinning machine returns {=ch3.jCn}%, the coal-burning machine {=ch3.eCn}%. All this shows is a direction: where wages are low and fuel is dear, a machine that saves labour and burns fuel loses on both counts. That direction is consistent with a well-known historical fact: Wang Zhen's *Treatise on Agriculture* (1313) illustrates a water-powered "great spinning frame" with dozens of spindles for spinning hemp, and the machine was never spread or developed further. There may be many reasons, from cotton displacing hemp to spinning being done by women in farm households in slack seasons, where the opportunity cost of labour was very low, and all of them would make it unprofitable.

The criticism again falls in three places. First, the data of Chapter 2: most new estimates put eighteenth-century Jiangnan already behind England, and Allen and co-authors' 2011 study of Chinese wages found that labourers in Beijing, Canton and the Suzhou area earned only bare subsistence, closer to the lower-wage parts of Europe than to London. If the gap was there before coal and colonies came into play, the "windfalls" cannot be the whole explanation. Pomeranz himself later accepted that the divergence may have begun somewhat earlier than he first said. Second, coal: industry can move to the coal, which is exactly what British industry later did by concentrating on the coalfields; why China developed neither the transport to bring coal out nor industry near the mines needs explaining in its own right. Third, colonies: Spain and Portugal had earlier and larger colonies and no industrial revolution, so colonies were not a sufficient condition.

Philip Huang's notion of "involution" offers another reading: with limited land, Jiangnan households kept adding family labour, raising total output while output per working day fell. The path resembles what the Japanese historian Hayami Akira called an "industrious revolution": raising output with more labour rather than more capital and energy. In the language of Chapter 3, it is the most sensible choice at relative prices where labour is cheap and capital and energy are dear.

The Jiangnan comparison shows that "why Britain" cannot be answered by looking at Britain alone. Several explanations meet here: Allen's prices (low wages and dear fuel in Jiangnan), Pomeranz's coal and land, and the institutionalists' emphasis on state support for overseas trade and sea lanes. They need not exclude each other, but how much weight each carries is still argued over. For the people who were bought and sold in the Atlantic trade, see [[what-the-columbian-exchange-changed#ch6|What Was the Columbian Exchange?, chapter 6]]. {.take}

## The steam engine's efficiency was ground out step by step {#ch7}

::: strings
toc: Steam engine efficiency
:::

The first steam engines turned less than 1% of the heat in their coal into work and could be afforded only at coal mines, where fuel was almost free; over a century, a chain of improvements raised the work done per unit of coal more than tenfold. {.law}

In 1712 the first documented engine built by Thomas Newcomen began pumping water at a coal mine near Dudley Castle in the English Midlands. The principle was simple: steam from a boiler fills a vertical cylinder, cold water is sprayed in, the steam condenses and leaves a near-vacuum, and the air outside pushes the piston down, working a pump in the shaft through a great beam. Then steam again, cold water again, a dozen or so times a minute.

The problem lay right there: on every stroke the whole cylinder was chilled by cold water, and much of the next charge of steam went into reheating the cylinder rather than moving the piston. James Watt noticed this in 1763–64 while repairing a model Newcomen engine at the University of Glasgow. His solution was the **separate condenser**: a vessel beside the cylinder, kept cold all the time, where the steam condenses, so the cylinder itself stays hot. He patented it in 1769.

::: diagram dg-condenser keys=dg.condenser
cap: Figure 6. Newcomen's engine and Watt's (schematic). Left: the cylinder is chilled by cold water and reheated on every stroke. Right: the cylinder stays hot, and the steam condenses in a separate condenser that stays cold.
aria: Schematic: on the left the Newcomen engine, one cylinder shading from red to blue to show repeated heating and cooling; on the right the Watt engine, a hot cylinder connected to a blue condenser
n: Newcomen engine
w: Watt engine
nCyl: one cylinder, hot then cold
nLoss: most steam reheats it
wCyl: cylinder stays hot
wCond: cold condenser
wGain: same coal, 3–4× the work
:::

Engines were rated by their "duty": how many pounds of water one bushel of coal (taken here as 84 lb, about 38 kg) could lift by one foot. Divide by the heat in the coal (taken here as {=ch7.mj} megajoules per kilogram) and you have thermal efficiency; convert to pounds of coal per horsepower-hour and you have what we would now call fuel consumption. The model below uses rounded historical values: Newcomen engines around 1769, as measured by Smeaton, averaged about {=ch7.dN} million; Smeaton's own improved version about {=ch7.dS} million; Watt's engine about {=ch7.dW} million; Cornish mine engines in the nineteenth century averaged about {=ch7.d14} million in 1814 and about {=ch7.d44} million in the 1840s, with the best single engine at about {=ch7.dB} million.

::: lab ch7-model
model.title: How much work from a unit of coal?
model.how: Pick an engine and see its thermal efficiency, the ceiling for an ideal heat engine, and how much coal a 10-horsepower engine running all year burns. Drag the coal price (£ per ton; the magnitude is an assumption): at the pithead, unsaleable small coal was nearly free; in coal-less Cornwall it came by ship from South Wales.
ctl.e: Engine
e.newcomen: Newcomen
e.smeaton: Smeaton
e.watt: Watt
e.corn1814: Cornish 1814
e.corn1844: Cornish 1840s
e.best: Best Cornish
ctl.p: Coal price
cv.aria: Thermal efficiency of several steam engines from 1760 to 1850, logarithmic scale, with each engine's ideal-engine ceiling as a short red line
cv.y: Thermal efficiency (log)
cv.x: year
cv.car: ideal-engine ceiling
read.eff: Thermal efficiency
read.car: Ideal-engine ceiling
read.lb: Coal per hp-hour
read.ton: 10 hp, coal per year
read.bill: Yearly coal bill
read.roy: A third of coal saved
say.base: <em>{name}</em> turns only {eff} of the coal's heat into work and burns {lb} lb of coal per horsepower-hour; a 10 hp engine burns {tons} tons a year. At the pithead, where coal is nearly free, that hardly matters; each £1 a ton on the coal price adds £{tons} a year.
say.watt: <em>{name}</em> reaches {eff} thermal efficiency, about four times Newcomen's; 10 hp for a year burns {tons} tons of coal. At this coal price it saves £{saved} a year against a Newcomen engine doing the same work, and Boulton and Watt's contract took a third of that, about £{roy}.
say.later: <em>{name}</em> reaches {eff} thermal efficiency; an ideal heat engine at its steam temperature could reach at most {car}, so it achieves {share} of the ceiling. 10 hp for a year burns {tons} tons of coal, saving £{saved} a year against a Newcomen engine.
:::

The default Newcomen engine has a thermal efficiency of only {=ch7.effN}%: of a hundred units of heat in the coal, less than one became work. It burned {=ch7.lbN} lb of coal per horsepower-hour, so a 10-horsepower engine running all year burned about {=ch7.tonN} tons. That is why Newcomen engines were used mainly at coal mines, where the coal could not have been sold anyway. Watt's engine reached about {=ch7.effW}%, {=ch7.lbW} lb per horsepower-hour, and burned only {=ch7.tonW} tons a year for the same work.

That difference decided who bought Watt's engine. In 1775 Watt went into partnership with the Birmingham manufacturer Matthew Boulton, and Parliament extended his patent to 1800. Their first big customers were in Cornwall: its tin and copper mines were deep and wet, but Cornwall had no coal of its own, and coal shipped from South Wales was expensive. Boulton and Watt's way of charging says it all: not a price for the engine, but a third of the fuel the new engine saved compared with a Newcomen engine doing the same work. At the model's assumed coal price of £{=ch7.price} a ton, a 10-horsepower Watt engine saves £{=ch7.saved} a year over a Newcomen, and the royalty comes to about £{=ch7.roy}. The dearer the coal, the better the business.

After Watt's patent expired in 1800, Cornish engineers turned to high-pressure steam (Richard Trevithick) and compounding (Arthur Woolf). From 1811 the mine owners paid for a monthly publication, *Lean's Engine Reporter*, that printed the duty of every engine, so everyone could see whose engine was good and what improvements it used. The economic historian Alessandro Nuvolari calls this "collective invention": improvements were shared openly instead of being locked up by patents. The result: the average duty of Cornish engines roughly tripled between 1814 and the 1840s, rising {=ch7.imp14}% a year on average; measured from the Newcomen engine of 1769 to the Cornish average of the 1840s, it rose {=ch7.impAll}% a year, and the work done per unit of coal increased more than tenfold in seventy-odd years. Cost curves that fall steadily with experience and cumulative output can still be seen today in solar panels and batteries (see [[concept:wrights-law-cost-curve]]).

Physics sets a ceiling. The largest share of heat a heat engine can turn into work depends only on the temperatures of its hot and cold reservoirs: 1 − T<sub>cold</sub>/T<sub>hot</sub> (in kelvin). The French engineer Sadi Carnot derived it in 1824 in *Reflections on the Motive Power of Fire*, a book written precisely to understand steam engines (for the derivation see [[carnot-cycle#step4|step 4 of The Carnot Cycle]]; for a heat engine's energy accounts, [[thermodynamics#step3|the first-law lesson]]). Newcomen's steam was at about 100 °C; with condensation taken at 40 °C, the ceiling is about {=ch7.carN}%, and the engine reached a small fraction of it. The Cornish engines of the 1840s used high-pressure steam, raising the ceiling to about {=ch7.car44}%, and actually reached {=ch7.eff44}%. A widely repeated line says that thermodynamics owes more to the steam engine than the steam engine owes to thermodynamics: theory caught up after practice.

The duties in the model are rounded historical values, and different sources differ by 20 or 30 percent; coal's heat content, the weight of a bushel and the condensing temperature are common approximations, and the coal price is an assumed magnitude. The Cornish reports used a 94 lb bushel while everything here is computed at 84 lb, so the Cornish efficiencies may be overstated by about a tenth. Real fuel costs also include carriage, repairs and boiler losses, and the steam engine's value was not only in saving coal: in the nineteenth century, it increasingly lay in freeing factories from the riverbank. {.take}

## The take-off was actually slow {#ch8}

::: strings
toc: The take-off was slow
:::

The Industrial Revolution was first a revolution in a few industries: productivity in cotton spinning, iron and steam power soared, but those industries were a small part of the whole economy, so national growth per head ran at only a few tenths of a percent a year for the first decades. {.law}

"Industrial Revolution" suggests a sudden break. Economic historians' estimates of British output have made it flatter and flatter. In Phyllis Deane and W. A. Cole's estimates of the 1960s, growth in the late eighteenth century was already fairly fast; from the 1980s, revisions by Nicholas Crafts, and by Crafts and Knick Harley, pushed it down a long way. On their estimates, British output grew by about 1% a year between 1760 and 1800 and about 2% between 1800 and 1830; after subtracting population growth, output per head grew by only a few tenths of a percent a year. Some historians even suggested dropping the word "revolution". Broadberry and colleagues' newer estimates of 2015 broadly support the picture of a slow start.

Why? The model below splits the economy in two. One part is the "modern sector" (cotton, iron, machine-making, later railways), with fast productivity growth; the other is the "traditional sector" (farming, household crafts, building, most services), growing slowly. National growth is the average of the two growth rates weighted by their shares of output. At first the modern sector is small, so however fast it grows, the average is held back; only when its share grows does national growth clearly speed up.

::: lab ch8-model
model.title: A small fast sector in a large slow economy
model.how: Drag the modern sector's share of output in 1760, each sector's yearly growth and population growth. The gold line is national growth per head (left axis), the blue line the modern sector's share (right axis), and the dashed line 1% a year. All four defaults are illustrative.
ctl.s: Modern share in 1760
ctl.m: Modern sector growth
ctl.t: Traditional growth
ctl.n: Population growth
cv.aria: National growth per head and the modern sector's share from 1760 to 1860
cv.y: Growth per head a year
cv.x: year
lg.g: Growth per head
lg.s: Modern sector share
read.g0: Growth per head, 1760
read.g40: Growth per head, 1800
read.g70: Growth per head, 1830
read.sh: Modern share, 1830
read.cr: First year above 1%
say.cross: In 1760 national growth per head is only {g0}; as the modern sector grows, it reaches {sh} of output by 1830, growth per head rises to {g70}, and it first passes 1% a year in {yr}. Over seventy years, income per head ends at {lv} its starting level.
say.never: National growth per head is {g0} in 1760 and only {g70} in 1830 (with the modern sector at {sh}); it never passes 1% a year within a century: population growth eats most of the progress, or the modern sector is too small or too slow.
:::

The defaults are these: in 1760 the modern sector is {=ch8.s}% of output and grows {=ch8.gM}% a year; the traditional sector grows {=ch8.gT}% a year; population grows {=ch8.n}% a year. National growth per head is only {=ch8.g0}% in 1760, {=ch8.g40}% in 1800 and only {=ch8.g70}% in 1830, by which time the modern sector is {=ch8.sh70}% of output. Growth per head first passes 1% a year in {=ch8.cross}. The defaults are illustrative and their level runs higher than Crafts and Harley's estimates (whose growth per head stays at a few tenths of a percent until 1830), but the shape is similar: slow for the first decades, faster afterwards.

The steam engine's own contribution to the aggregate also came late. In 2004 Crafts accounted for steam as a "general purpose technology" and found that its contribution to British labour productivity growth was small before 1830 and became large only in the second half of the nineteenth century: steam had to get more fuel-efficient (Chapter 7) and cheaper, and it had to wait for railways and steamships to carry it into transport. Into the 1830s, water power was still important in many textile mills. New technologies often take decades to show up in the aggregate numbers, and economists now call this the productivity J-curve (see [[why-some-countries-got-rich#ch10|Chapter 10 of Why Some Countries Got Rich]]).

The slow start has another side, clearer through Chapter 1's Malthusian model. After 1750 English population growth sped up, exceeding 1% a year by the early nineteenth century; by Malthus's logic, income per head should have been pushed down. Instead it did not fall, and kept inching up. In Chapter 1's model, this amounts to technical progress crossing the threshold for the first time: population and income per head growing together, which had almost never lasted before. So slow does not mean unimportant. Growth per head of a few tenths of a percent a year, alongside population growth above 1% a year, was itself something the Malthusian world had never seen.

The two-sector model holds each sector's growth rate constant and ignores relative price changes between sectors (as cotton cloth got cheaper, its share of output was held down), demand and exports, and the productivity gain from the modern sector drawing workers out of the traditional one. Every number in the real estimates is disputed, especially eighteenth-century output in services and farming. {.take}

## Did workers' lives get better or worse? {#ch9}

::: strings
toc: Workers' lives: Engels' pause
:::

In the first two generations of the Industrial Revolution, output per head rose far faster than wages: on Allen's estimates, output per worker in Britain rose by about {=ch9.y}% between 1780 and 1840 while real wages rose by only about {=ch9.w}%; the difference went into profits and investment. {.law}

In 1845 the 24-year-old Friedrich Engels published *The Condition of the Working Class in England*, describing the workers' districts of Manchester: crowding, sewage, child labour, consumption. More than a century later, British historians argued for decades over whether the Industrial Revolution made workers better or worse off, with optimists such as R. M. Hartwell and pessimists such as E. J. Hobsbawm each marshalling data. Today's rough consensus: before the mid-nineteenth century ordinary workers' lives improved very little and in some respects got worse; only from mid-century did real wages begin to rise steadily.

Several kinds of evidence point the same way, though one of them is disputed. Charles Feinstein's 1998 reconstruction of real wages shows British workers' real wages rising very little from the 1780s to the 1830s. In army and prison records, the average height of British men born in the first decades of the nineteenth century falls rather than rises (estimates differ on exactly which decades). Many researchers read this as a sign of worse childhood nutrition or more disease. Others object that volunteers and prisoners are not a fair sample: if tall men find better work elsewhere, the average in the records falls even when the population stays the same, so the true fall may have been much smaller. See [[why-people-are-taller-than-before#ch8|who is in the army records]]. Death rates in industrial cities were high, and life expectancy at birth in the cities was clearly below that in the countryside. Child labour was widespread: from hundreds of working-class autobiographies, Jane Humphries estimated that children started work at younger ages during the Industrial Revolution; only the Factory Act of 1833 banned textile mills from employing children under nine. Hans-Joachim Voth's research also suggests that annual working hours rose markedly between 1760 and 1830.

In 2009 Robert Allen named this period **Engels' pause**. His estimate: between 1780 and 1840 output per worker rose by about {=ch9.y}% and real wages by only about {=ch9.w}%.

::: diagram dg-engels keys=dg.engels
cap: Figure 7. Output per worker and real wages in Britain, 1780–1840 (1780 = 100; Allen's 2009 estimates, rounded, drawn to scale).
aria: Line chart: from 1780 to 1840, output per worker rises from 100 to about 146 and real wages from 100 to about 112
y: Output per worker {=ch9.yIdx}
w: Real wage {=ch9.wIdx}
ax: Index, 1780 = 100
:::

There is a simple piece of accounting here: the wage a worker receives equals output per worker times labour's share of output. If output rises to {=ch9.yIdx} (1780 = 100) and wages only to {=ch9.wIdx}, labour's share must have shrunk to {=ch9.ratio} of what it was, a fall of about {=ch9.fall}%. The money went to profits: in Allen's estimates, the profit rate roughly doubled over the period, and profits were reinvested in mills and machines.

Why did wages lag? Allen's explanation uses Chapter 3's logic: the new technology saved labour, letting machines replace workers, and while capital was still scarce the marginal product of labour rose slowly and profits fast. Once enough capital had accumulated, labour became scarce again and wages caught up. Another explanation stresses population: faster population growth after 1750 kept the supply of labour coming and held wages down. There is also a political one: trade unions were outlawed from 1799 to 1824, and workers had little bargaining power.

The "pause" ended around the 1840s. From then on real wages grew along with output, and urban sanitation, laws on working hours and legal trade unions followed in turn. So the honest answer to "better or worse" is this: for two generations, hardly better, and in some respects worse; in the long run, the sustained rise in ordinary living standards began with the Industrial Revolution. Both statements are true, on different time scales.

The accounting here is only an identity: it says that the gap between wages and output has to be filled by a change in labour's share, not what caused the share to fall. Real wages also depend on the price index used to deflate them (food was the largest part of workers' spending, so grain prices weigh heavily), and Allen's two numbers may be uncertain by several percentage points. For what the Luddites, who broke stocking frames from 1811 on, were really against, see [[how-knitting-and-weaving-work#ch10|Knitting vs Weaving, chapter 10]]. {.take}

## What each explanation cannot explain, and the frontier {#ch10}

::: strings
toc: A ledger, and the frontier
:::

No single explanation answers "why Britain, and why then" on its own; each holds up somewhere and is stopped somewhere else by data or a counter-example. {.law}

Put the last nine chapters side by side and sort the claims by how well they stand among scholars today. This is the writer's summary, not a measured consensus, and the labels indicate only rough weight.

### A ledger {#h.ledger .sub3}

- <span class="tag h">Holds up</span> **Long stagnation before 1800**: long-run growth per head in pre-industrial societies was close to zero, and technical progress mostly became population (Chapter 1). Caveat: north-western Europe was well above subsistence before 1800, so the "trap" was no strict line. {#l1}
- <span class="tag h">Holds up</span> **The post-1800 gap is of a new order**: a gap of two or three times in 1820 became nearly tenfold by the early twentieth century (Chapter 2). {#l2}
- <span class="tag l">Seriously challenged</span> **Jiangnan level with England around 1750** (Pomeranz's original claim): most newer wage and GDP estimates put Jiangnan already behind, though by how much is still argued; his case about coal and the land constraint does not wholly depend on this point (Chapters 2 and 6). {#l3}
- <span class="tag m">Conditional</span> **High wages, cheap energy (Allen)**: Britain's unusual relative prices are broadly accepted; hand-spinners' wages, the Dutch counter-example and whether prices were enough remain disputed (Chapter 3). {#l4}
- <span class="tag m">Conditional</span> **An institutional break in 1688 (North and Weingast)**: the rise in state fiscal capacity holds up; returns on private capital show no break around 1688, and the timing is seventy or eighty years off the take-off (Chapter 4). {#l5}
- <span class="tag m">Conditional</span> **Industrial Enlightenment and artisan skill (Mokyr)**: there is indirect evidence for the role of the upper tail of skills and of a knowledge elite; it is hard to test directly and needs another factor to land in Britain (Chapter 5). {#l6}
- <span class="tag m">Conditional</span> **Coal (Wrigley, Pomeranz)**: important for sustained growth after 1830; less so for the earliest textile take-off, and some scholars (Clark and Jacks, for example) argue that coal supply was elastic and mining's direct contribution to growth small, so that having coal was not the bottleneck (Chapters 6 and 7). {#l7}
- <span class="tag m">Conditional</span> **Colonies and slavery**: important as a source of cotton and of land; as a source of profit, its size relative to Britain's total investment is disputed; Spain and Portugal show it was not sufficient (Chapter 6). {#l8}
- <span class="tag l">Seriously challenged</span> **Clark's "rich have more children" selection mechanism**: that the rich had more surviving children is widely accepted, but how the traits were passed on, and why it worked only in England, lacks evidence (Chapter 5). {#l9}
- <span class="tag h">Holds up</span> **The slow start**: aggregate growth was slow before 1830, and steam's macroeconomic contribution came later still (Chapter 8). {#l10}
- <span class="tag h">Holds up</span> **Engels' pause**: for two generations real wages lagged far behind output; the exact size depends on the price index (Chapter 9). {#l11}

A common reading strings the explanations together: overseas trade and urbanisation made Britain a high-wage economy (Allen, with a link to institutions); high wages and cheap coal made labour-saving machines worth developing (Allen, Wrigley); Britain had enough highly skilled artisans and a habit of sharing knowledge openly to keep improving the first crude machines (Mokyr); Parliament and state capacity protected the returns to trade, markets and investment (North, Acemoglu); colonies and slave labour eased the land constraint (Pomeranz). This "everyone is a bit right" account sounds safe; the problem is that it is hard to falsify. Where scholars really disagree is this: if you could remove just one condition, would the Industrial Revolution still have happened in Britain?

### Established {#h.est .sub3}

- **2015**: Broadberry, Campbell, Klein, Overton and van Leeuwen publish *British Economic Growth, 1270–1870*, rebuilding six centuries of British GDP from the output side and supporting the picture of slow growth before 1800 and acceleration after. {#e1}
- **2018**: Broadberry, Guan Hanhui and David Daokui Li publish estimates of Chinese GDP per head for 980–1850 in the *Journal of Economic History*, finding long stagnation or decline after the Northern Song and China clearly behind Britain by the early eighteenth century. {#e2}
- **October 2024**: Acemoglu, Johnson and Robinson receive the Nobel prize in economics for their research on how institutions are formed and affect prosperity. {#e3}
- **October 2025**: Joel Mokyr receives half of the Nobel prize in economics for identifying the prerequisites for sustained growth through technological progress; the other half goes to Philippe Aghion and Peter Howitt for their theory of growth through creative destruction. {#e4}

### Demonstrated {#h.dem .sub3}

- **2015, Squicciarini and Voigtländer** (*Quarterly Journal of Economics*): the density of *Encyclopédie* subscriptions in French cities predicts industrial growth after 1750, while average literacy does not, supporting the role of a knowledge elite. {#d1}
- **2015, Walker Hanlon** (*Econometrica*): after the American Civil War cut off American cotton, British textile invention shifted markedly towards machines suited to Indian cotton, demonstrating in a natural experiment that relative prices change the direction of invention. This supports Allen's general logic but is not a test of the eighteenth century itself. {#d2}
- **2019, Humphries and Schneider** (*Economic History Review*): a reconstruction of hand-spinners' wages challenges Allen's jenny calculation; Allen replied and the debate is not over. {#d3}

### Claimed by one side {#h.claim .sub3}

- **Kelly, Mokyr and Ó Gráda** (a series of papers since 2014): British workers were better fed and more skilled, and Britain's advantage lay in the quality of its workers rather than the level of their wages. This directly challenges Allen, and the two sides measure things differently. {#c1}
- **Clark** (*A Farewell to Alms*, 2007; *The Son Also Rises*, 2014): social status and behavioural traits persist strongly within families, consistent with the selection story; most economic historians are reserved about the genetic interpretation it implies. {#c2}

The frontier section lists only items the writer is confident of, dated by year and month of publication or award; "demonstrated" means an effect was found in data, not that it explains the Industrial Revolution. {.take}

## What can still be borrowed today {#ch11}

::: strings
toc: What can still be borrowed
:::

The Industrial Revolution is not a recipe to copy, but it leaves a few questions that help in reading today's news. {.law}

Every few years someone announces a "new industrial revolution": robots, clean energy, AI. People also ask whether a given country "can industrialise" or whether workers "will be replaced by machines". The five questions below come from the earlier chapters and can be put, one by one, to any such claim. Each has a cost: asking it makes the conclusion less crisp.

{.qs}
- **Which way do relative prices push?** Chapter 3's calculator still applies: where wages are high and capital is cheap, labour-saving machines are adopted first; where electricity is cheap, power-hungry technologies land first. To judge whether a country will deploy robots at scale, look first at its wages relative to the price of robots, not at its "level of technology". The cost: prices explain why something is worth doing, not who can do it. {#q1}
- **Is the knowledge locked up, or published and tweaked by many?** Cornish engines improved fastest when improvements were published and copied (Chapter 7); patents protect inventors and can also slow diffusion (Chapter 4). Open-source software, open papers and industry standards are modern versions of the same question. The cost: complete openness weakens the incentive for the few who spend heavily on development, and there is no general optimum between the two. {#q2}
- **Will it show up in the aggregate numbers, and how soon?** If an industry's productivity rises several times over but it is a tenth of the economy, national growth moves only a little (Chapter 8). When you read that a technology "will boost GDP", ask how large the sectors it touches are and how fast they can grow. The cost: by this arithmetic you will underestimate a real turning point, as an observer in 1800 would have underestimated the Industrial Revolution. {#q3}
- **Who gains first?** Engels' pause shows that a generation or two may separate rising output per head from rising ordinary incomes (Chapter 9). When you read that a technology "will benefit everyone", the question is the time scale: it may be true in the long run, but that generation or two are real people. The cost: redistribution itself changes the incentives to invent and invest, and there is no simple answer here. {#q4}
- **Where is the constraint?** In the eighteenth century the constraint was land: food, fuel and fibre all had to grow on it, and coal and colonies loosened it (Chapter 6). Today the constraint may be energy, the grid, critical minerals or computing power. How far a technology can go often depends on whether its scarcest input can expand. The cost: constraints move, and today's bottleneck may not be tomorrow's. {#q5}

A last reminder about evidence. The Industrial Revolution is one of the most studied economic events in human history; archives, prices, wages, patents and wills have been combed through several times, and scholars still do not agree on "why Britain". To any claim that explains it in one line, "because of institutions", "because of coal", "because of culture", you can first ask: what about the Netherlands? What about Jiangnan? What about the seventy years after 1688?

::: footer
**Sources (listed from the writer's memory; the reviewer also read them against its own knowledge only, without opening the originals; see BRIEF.md in this page's directory).** Malthus, *An Essay on the Principle of Population* (1798). Clark, *A Farewell to Alms* (2007), *The Son Also Rises* (2014), and Clark (1996) on returns to private capital around 1688. Galor, unified growth theory. Pomeranz, *The Great Divergence* (2000). Allen, *The British Industrial Revolution in Global Perspective* (2009), "Engels' pause" (Explorations in Economic History, 2009), and Allen and co-authors (2011) on Chinese wages. Broadberry, Campbell, Klein, Overton and van Leeuwen, *British Economic Growth, 1270–1870* (2015). Broadberry, Guan and Li (2018, Journal of Economic History). Li Bozhong and van Zanden on the Songjiang area and the Netherlands (2012). Maddison, historical statistics of the world economy. North and Weingast (1989, Journal of Economic History). Acemoglu, Johnson and Robinson (2005, American Economic Review); Acemoglu and Robinson, *Why Nations Fail* (2012). Sussman and Yafeh on British government borrowing costs. Brewer, *The Sinews of Power* (1989). Boldrin and Levine on Watt's patent; Selgin and Turner's reply. Mokyr, *The Gifts of Athena* (2002), *The Enlightened Economy* (2009), *A Culture of Growth* (2016). Meisenzahl and Mokyr (2012); Kelly, Mokyr and Ó Gráda's series of papers. Squicciarini and Voigtländer (2015, Quarterly Journal of Economics). McCloskey, *Bourgeois Dignity* (2010). Wrigley, *Energy and the English Industrial Revolution* (2010). Hartwell on Northern Song iron output. Eric Williams, *Capitalism and Slavery* (1944); O'Brien on colonial profits. Philip Huang on Jiangnan "involution"; Hayami Akira on the "industrious revolution". Wang Zhen, *Treatise on Agriculture* (1313). Smeaton, Lean's Engine Reporter, and Nuvolari on "collective invention" in Cornish steam. Carnot, *Reflections on the Motive Power of Fire* (1824). Deane and Cole (1962); Crafts (1985); Crafts and Harley (1992); Crafts (2004, Economic Journal). Feinstein (1998, Journal of Economic History); Humphries, *Childhood and Child Labour in the British Industrial Revolution* (2010); Humphries and Schneider (2019, Economic History Review); Voth on working hours. Hanlon (2015, Econometrica). Clark and Jacks (2007) on coal. The Nobel prize website (2024, 2025).

**Models.** Chapter 1 is a Malthusian model with a fixed land share and population growth that depends on income; Chapter 3 is a calculator of a machine's return at given relative prices (the machines and the three price sets are illustrative); Chapter 7 converts rounded historical duties into thermal efficiency, coal use and the Carnot ceiling; Chapter 8 is a share-weighted two-sector growth model; Chapter 9 is the accounting identity linking wages, output and labour's share. All of them are in models.js, and every model number on the page is recomputed from the model by tests/models.cjs. This essay was written by an AI (Claude).
:::

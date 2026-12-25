---
lang: en
title: The Technology Adoption Curve: Why Good Inventions Spread Slowly · An Interactive Essay
desc: Why do good inventions spread so slowly? Hybrid corn, factory motors, containers and mobile money, and what the technology adoption S-curve cannot predict.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.yr: year {v}
u.yrs: {v} years
u.usd: ${v}
u.bu: {v} bushels
u.pts: {v} points
u.x: {v} times
:::

# The Technology Adoption Curve: Why Good Inventions Spread Slowly {#hero}

::: strings
kicker: History · Technology · An Interactive Essay
:::

If the new thing is clearly better,<br>why doesn't everyone switch at once? {.sub}

Usually not because people are foolish. For something new to spread, people have to know about it and believe it. It has to pay for the person using it and become cheap enough to buy. It needs the right equipment around it, people who can work it, a changed way of working, and standards and laws that leave room for it. **If one is missing, everyone waits, and they tend to arrive one at a time.** This essay takes the reasons one by one, each with a piece of history that has numbers, and ends with the famous S-curve and what it can really tell us. {.lead}

This essay was written by AI. The historical figures were checked against sources, listed at the end; where I could read only a paper's abstract, the text says so. Numbers in the models without a source are my own, chosen to make the reasoning clear. Everything about AI carries a date. It is not a forecast and not investment advice. {.note}

## How long does an invention take to spread? {#ch1}

::: strings
toc: How long an invention takes to spread
:::

From invention to use by most people is often a matter of decades. {.law}

Edison's lamp dates from 1879, and the first central power stations from the early 1880s. You might expect every home to be lit ten years later. In fact, in 1899 only 3% of American homes had electric light, and motors supplied less than 5% of the power that drove machines in factories. It took about twenty more years for motors to reach half.

Plot the share of people using something against the year and you have its **adoption curve**, also called a diffusion curve. It often looks like a stretched S: slow, then fast, then slow again. The mathematics is in [[logistic-growth#step2|"Logistic Growth"]]. The question here is what decides how many years it takes.

A 2026 working paper from the World Intellectual Property Organization used 31 technologies and 139 countries to estimate the "adoption lag": how many years pass, on average, between an invention and its first use in a country.

::: diagram dg-lag keys=dg.lag
cap: Figure 1. Estimated average years from invention to adoption in a country, drawn to scale. The paper's invention dates are in brackets. The three gold bars are later inventions that were not quick. Data: WIPO working paper 91 (2026).
aria: Ten horizontal bars, from 117 years for mechanical spindles and 65 for tractors down to 6 for the internet and 2 for 4G; solar power, dated 1954, took 56 and electric cars, dated 1973, took 37
spindle: Spindles (1779)
tele: Telephone (1876)
elec: Electricity (1882)
car: Cars (1885)
tractor: Tractors (1892)
pc: PCs (1973)
ev: Electric cars (1973)
solar: Solar power (1954)
net: Internet (1983)
g4: 4G (2009)
:::

The average over all of them is 41 years. These are estimates from a model, not counts, and each technology covers a different set of countries, so read them for rough size only.

Look at the quick ones too. Röntgen discovered X-rays in November 1895; by the next February a doctor in the United States was using them to look at a broken bone. That is three months. So "new things are always slow" is wrong as well. What needs explaining is the difference: **why did some take a century and others a season?**

A few tags in the text say what a claim rests on: {#tagp}

{.tags}
- <span class="ev c">records</span> From statistics, archives or surveys. They show what happened, not always why. {#t1}
- <span class="ev d">trial</span> A comparison with a control. {#t2}
- <span class="ev t">calculated</span> From a model or my own arithmetic, and true only if the assumptions are. {#t3}
- <span class="ev l">abstract only</span> I could not read the full paper. {#t4}

"Spread" can be measured in several ways: how many countries have it, how many homes, or how much of the output is made with it. Chapter 11 has an example: in one country, 18% of firms had taken up AI, but 41% of workers. Before comparing speeds, ask what the share is a share of. The marine chronometer, too, took decades to spread after it was shown to work; see [[how-sailors-found-longitude#ch9|How Did Sailors Find Longitude?, chapter 9]]. {.take}

## Everyone has heard of it, so why does no one use it? {#ch2}

::: strings
toc: Heard of it, not using it
:::

News travels fast and conviction slowly. Between hearing about a thing and staking your own harvest on it there can be years. {.law}

A neighbour says the new restaurant is good. You nod, and go six months later. Farmers in Iowa in the late 1920s were like that about a new kind of corn seed.

**Hybrid corn** is seed made by crossing two inbred lines. It yields more and stands up better to drought. In 1941 two sociologists interviewed farmers in two Iowa communities, and their full report came out in 1950. By 1935 more than 95% had heard of the seed, while fewer than 25% had planted any. From first hearing to first planting took 5.5 years on average. <span class="ev c">records</span>

::: diagram dg-wait keys=dg.wait
cap: Figure 2. Average years between first hearing of hybrid corn and first planting it, drawn to scale, grouped by when the farmer began. Data: Ryan and Gross (1950).
aria: Four horizontal bars: farmers who planted before 1934 waited 1.6 years, those of 1934 to 1936 waited 4.4, those of 1937 to 1939 waited 6.4 and the last group 9.2
a: Planted before 1934
b: 1934 to 1936
c: 1937 to 1939
d: Later still
:::

Who told them? For 49% the first word came from a seed salesman. But asked who had influenced them most, 45.5% named neighbours and 32% salesmen. One farmer put it plainly: "I just figured I'd let the neighbors try it first." The researchers concluded that some channels tell you a thing exists, and others get you to act.

In 1969 Frank Bass turned these two forces into a very small model. Each year some of those who have not yet adopted are moved by outside news (call that p). Others are drawn in by people who already have it, more strongly the more there are (call that q). He fitted it to the sales of eleven American household appliances and got a p and a q for each.

::: lab ch2-model
model.title: Coming on your own, or being brought along
model.how: First switch between the three appliances; their values are from Bass's 1969 paper. Then drag "Drawn in by others" to 0 and see what the curve becomes.
k.lbl: Which one
k.fridge: Refrigerator
k.tv: B&W television
k.aircon: Room air conditioner
k.own: My own
ctl.p: Moved by outside news each year (p)
ctl.q: Drawn in by others (q)
cv.aria: A curve of the total share who have adopted, with bars below for the share added each year
cv.x: Year
cv.y: Share using it
leg.cum: Total so far
leg.new: Added each year (drawn 4 times larger)
read.half: Half reached
read.nine: Nine in ten
read.peak: Most new users
read.alone: Came on their own
never: over 100 years
nopeak: at the start
say.s: For the first years almost nothing seems to happen; most new users arrive in year {n}. Of everyone who ends up with it, only {a} came on their own. The rest were brought along.
say.flat: With no one drawing others in, there is no S. The first year adds the most and every later year adds less. Half is reached after {h}.
say.weak: The pull of other users is no stronger than outside news, so growth slows from the first day and there is no slow start.
fixed: The appliances use p and q from the paper's table 1, with time counted from the model's own start. "Came on their own" is worked out by formula. The model assumes everyone adopts in the end, which need not be true.
:::

For refrigerators the model puts peak sales in year {=ch2.frpeak} and for black-and-white television in year {=ch2.tvpeak}, matching the paper's own table. A later survey pooled 293 estimates for 52 durable goods in 28 countries; the medians were p = 0.012 and q = 0.42. With those, half is reached in {=ch2.half} years. With no one drawing others in, it takes {=ch2.alone}. <span class="ev t">calculated</span>

But an S-shaped curve does not prove that people are influencing each other. The same survey warns that differences in income and a falling price can draw the same S. Chapter 5 has a model in which nobody influences anybody.

### Why does proof not settle it? {#ch2b}

Sometimes the trouble is that the evidence itself is unclear. In 1747 James Lind, on board a warship, split twelve sailors with scurvy into six pairs. Only the pair given oranges and lemons improved strikingly. <span class="ev d">trial</span> The Royal Navy officially introduced lemon juice 42 years after he published.

This is often told as a story of stupid officials. The medical historian Ulrich Tröhler disagrees. The navy was flooded with ideas about scurvy, and Lind's was one among many. His trial had no theory behind it, and he gave no reason for the treatments he chose. And he also recommended a boiled-down concentrate; boiling destroyed much of the vitamin C, so people who tried it saw no benefit.

::: diagram dg-ward keys=dg.ward
cap: Figure 3. Deaths of mothers per 1,000 births at the Vienna maternity hospital, drawn to scale. Doctors and medical students worked in the first clinic and began washing in chlorine solution in May 1847. Data: Loudon (2013).
aria: Three horizontal bars: 98.4 in the first clinic from 1840 to 1846, 36.2 in the midwives' second clinic over the same years, and 12.7 in the first clinic in 1848
a: First clinic, 1840 to 1846
b: Second clinic (midwives), same years
c: First clinic, 1848 (hands washed)
:::

Semmelweis made students wash their hands, and the figure shows the result. <span class="ev c">records</span> Yet for decades maternity wards in general did not follow. The popular version says he saved mothers and was driven mad by ignorant colleagues. The historian Irvine Loudon calls most such claims "sheer nonsense". Semmelweis took thirteen years to publish his book, which was muddled and full of attacks on his critics. When antisepsis became routine in maternity wards in the 1880s, it came from Lister's surgery and from bacteriology, not from him.

For proof to travel it needs at least three things: others can repeat it, there is a reason that makes sense, and somebody is willing to explain it well.

The Iowa survey relied on farmers remembering events from ten or more years before, so dates will be off here and there. And people asked who influenced them do not always know. {.take}

## Better for whom? {#ch3}

::: strings
toc: Better for whom
:::

"Better" has to become "better for me". The same thing can pay on a large farm and lose money on a small one. {.law}

Good shoes cost more and last two years longer. Someone who walks to work every day thinks they are worth it. Someone who goes out once a month does not. Neither has the sums wrong.

Hybrid seed yielded more but had to be bought again every year, because seed saved from the crop did poorly. The economic historian Richard Sutch went back to Iowa's field trials. From 1926 to 1933 hybrids beat ordinary corn by 9.3% on average, not the 15% to 20% that is often quoted. <span class="ev c">records</span> In the Depression the seed cost $3 an acre, and corn sold for 32 cents a bushel.

::: lab ch3-model
model.title: Doing the sums for a farmer in 1932
model.how: Up is what you gain or lose per acre by switching; across is how much more the new seed yields. Look at the starting position, then drag the corn price to 80 cents, roughly what it fetched in the late 1920s.
ctl.g: Extra yield
ctl.c: Corn price
ctl.s: Extra seed cost per acre
k.lbl: Which farm
k.usual: Ordinary farm
k.best: High-yield farm
cv.aria: Two rising lines showing gain or loss per acre on an ordinary farm and a high-yield farm; below zero is a loss
cv.x: Extra yield, %
cv.y: Gain per acre ($)
u.cent: {v} cents
leg.usual: Ordinary farm (38.2 bushels an acre)
leg.best: High-yield farm (61.3 bushels)
read.more: Extra corn per acre
read.worth: What it sells for
read.net: After switching
read.need: Extra yield needed
say.lose: The extra corn sells for {w} and the seed costs {s} more. Switching loses {n} an acre. Staying put is what the arithmetic says.
say.win: The extra corn sells for {w} and the seed costs {s} more, a gain of {n} an acre. Now it is the farmers who stay put that lose.
say.even: The extra corn and the extra cost nearly cancel. It comes down to whether you trust the trial plots.
fixed: Yields, 9.3%, $3 and 32 cents are from Sutch (2008); corn fetched 80 to 85 cents in the late 1920s. Assumes the old seed was free and leaves out drought resistance and saved labour.
:::

At the starting position the extra {=ch3.more} bushels are worth only ${=ch3.worth}, less than the seed. So why did anyone plant it? Sutch points to salesmanship, a champion of hybrids in high government office, and then the droughts of 1934 and 1936, when hybrids visibly stood up better. One company gave farmers free seed for half their land and took half the extra crop as payment. Hybrids covered 0.7% of Iowa's corn land in 1933 and 98.9% in 1942.

The tractor comes down to the same sums. American farms had over 26 million horses and mules in 1920 and about 3 million by 1960. Why did it take forty years? A common explanation was that farmers were too slow. In 2014 Manuelli and Seshadri reworked it with wages and prices. Farm wages halved in the early 1930s and doubled in the 1940s, and while labour was cheap, horses and hands were not a bad deal. In their model farmers make no mistakes at all, and the tractor still spreads slowly. <span class="ev t">calculated</span>

There is a similar argument about the Industrial Revolution, that machines paid only where labour was dear and coal was cheap: see [[why-the-industrial-revolution-started-in-britain#ch3|chapter 3 of that essay]].

It also matters who pays and who gains. The owner buys the machine and the worker is replaced by it; the seed company profits from every convert. When something "ought" to be used and isn't, start by asking who those people are. {.take}

## China had movable type, so why did it keep carving blocks? {#ch4}

::: strings
toc: Movable type and carved blocks
:::

When an invention spreads in one place and not in another, it is often because the sums differ, not because one side was clever and the other slow. {.law}

If you need three copies of a document, you go to a copy shop. You do not open a printing works.

Shen Kuo recorded in his Dream Pool Essays that in the 1040s a commoner named Bi Sheng made movable type out of clay. He gave both sides of it: for two or three copies it saved no trouble, and for tens, hundreds or thousands it was marvellously quick. The usual story is that China invented movable type and failed to use it, while Europe changed the world with it. That leaves out half of the matter.

::: diagram dg-print keys=dg.print
cap: Figure 4. The two methods spend money in different places (a sketch, not to scale).
aria: Two columns. Blocks: carve one per page, keep them for decades, print a few whenever wanted. Movable type: make a whole set of characters first, set each page again for every new printing
h1: Carved blocks
h2: Movable type
a1: One block per page
b1: A full set of type first
a2: Blocks can be stored
b2: Broken up and reused
a3: Print a few more later
b3: Reprint: set it again
a4: Small sums, over time
b4: One large sum
:::

With an alphabet, a set of letters, figures and signs comes to a hundred or so kinds. Chinese needs several thousand different characters, with many copies of the common ones, so a set of over two hundred thousand pieces was not unusual. Carvers in China were also paid little. In the 1810s the missionary William Milne priced one book: at least £{=ch4.blocks} to carve the blocks, and more than four times that with movable type. <span class="ev c">records</span> And if someone wanted twenty more copies ten years later, the blocks were still on the shelf. The Qing court did make over two hundred thousand wooden types, because it could afford them and had many books to print.

The economic historian Luis Angeles concluded in 2017 that woodblocks were a rational choice for commercial printers in China, and that they did not make printing dearer, so they cannot explain why China printed fewer books than Europe. <span class="ev l">abstract only</span>

Nor did movable type sweep Europe at once. By 1500, fifty years after printing began in Mainz, one study counts presses in {=ch4.cities} of {=ch4.all} historic European cities, or {=ch4.share}%. <span class="ev c">records</span>

Milne's figure is one man's estimate for one book, and he had a case to make. It is not the average cost of Chinese printing. {.take}

## Why wait until it gets cheaper? {#ch5}

::: strings
toc: Waiting until it gets cheaper
:::

Most new things begin expensive and poor. The more are made, the cheaper they get, and the cheaper they get, the more are bought. Whether that wheel turns depends on whether the two ends meet. {.law}

The first flat televisions were so dear that you saw them in airports. A few years later you bought one at the supermarket. You had not changed. The price had.

Many products follow a pattern: each time the total ever made doubles, the cost falls by a roughly fixed share. That is the **learning curve**, or Wright's law. From 1975 to 2025 the total solar power installed doubled {=ch5.dbl} times and the price of panels fell to 1/{=ch5.drop} of what it was, or about {=ch5.rate}% for each doubling. <span class="ev t">calculated</span> That uses only the first and last years; a fit to all fifty-one gives about a quarter. For the proper fit and its weak points see [[why-some-countries-got-rich#ch7|chapter 7 of "Why Did Some Countries Get Rich?"]]; for batteries see [[why-batteries-hold-so-little#ch8|chapter 8 of the battery essay]].

In the model below **nobody hears from anybody and nobody copies anybody**. Each person has a price in mind and buys once the real price is below it. Only the price changes.

::: lab ch5-model
model.title: An S-curve with no one copying anyone
model.how: The gold line is the share who have bought, the blue line is the price. Drag "Price cut per doubling" from 20% to 10% and see where the wheel jams. Then add some early orders.
ctl.lr: Price cut per doubling of output
ctl.push: Early orders (share of everyone)
cv.aria: An adoption curve that starts slowly, speeds up and levels off, with a price curve that keeps falling
cv.x: Year
cv.y: Share
leg.f: Have bought
leg.c: Price (starts at 100%)
read.end: Bought in the end
read.price: Final price
read.fast: Fastest growth
read.start: Could afford it at first
say.none: The price never falls, so only the {f} who could afford it at first ever buy. However good it is, it stays there.
say.stall: It stops at {f}. Too few buy for the price to fall, and the price does not fall far enough to bring in more.
say.part: It stops at {f}. The price came down a good deal, but to the rest it is still not worth it.
say.go: The wheel turned, and {f} bought in the end. Nobody imitated anybody, and the curve still starts slowly and then takes off.
fixed: My own settings: the first price is four times what the middle person would pay; what people would pay follows a log-normal spread (standard deviation 0.8); each year a quarter of those who can afford it buy; output equal to 1% of everyone was made before sales began. Early orders are not counted as buyers.
:::

At the starting position {=ch5.f20}% buy in the end. Halve the price cut and nothing else, and it stops at {=ch5.f10}%. The same invention has two very different futures, and the only difference is how fast it gets cheaper.

Everyone here has a threshold. If the threshold were not a price but "how many around me have it", you would get another kind of chain reaction: see [[how-small-choices-become-big-patterns#ch2|chapter 2 of "How Small Choices Become Big Patterns"]].

Low prices and large output cause each other, and one chart cannot say which is pushing. Many products never got cheap and nobody mentions them now; the examples that reach the textbooks are mostly the ones that worked. {.take}

## What else does it need before it works? {#ch6}

::: strings
toc: What else it needs before it works
:::

An invention is seldom useful alone. It waits for other things to arrive, and they are waiting for it. {.law}

Someone gives you an electric car, but your building has nowhere to charge it. The car stays parked.

Putting freight in a metal box is not a hard idea. American, British and French railways tried it before the Second World War. On 26 April 1956 Malcolm McLean, who ran a trucking business, sent a converted tanker from Port Newark to Houston with 58 boxes on board. What he had understood was that the box alone was no use. Everything around it had to change.

::: diagram dg-parts keys=dg.parts
cap: Figure 5. For the box to be useful, all of these had to change as well (a sketch). Dates from Bernhofen, El-Sahli and Kneller (2013).
aria: A container in the middle with six boxes around it: purpose-built cranes in 1959, purpose-built ships, new docks, trucks and trains, agreed sizes in 1964, and the consent of unions and ports
box: Metal box
a: Cranes (1959)
b: Special ships
c: New docks
d: Trucks, trains
e: One size (1964)
f: Unions, ports agree
:::

The first purpose-built crane started work in 1959. International sizes were not settled until 1964. Dock unions resisted, since the people who carried cargo would lose their work, and large ports such as New York and London were reluctant to spend the money. For ten years it was mostly an American affair, and transatlantic services began only in 1966.

Then it was quick. Of Britain's trade that could go in containers, 20% did in 1967 and about 80% in 1973. Cargo moved per dock worker per hour went from {=ch6.t0} tons to {=ch6.t1}. <span class="ev c">records</span> **Assembling the pieces was slow. Once they were together, the rest was not.**

### Why did X-rays need only three months? {#ch6b}

Because almost nothing was missing. The cathode-ray tubes Röntgen used were already in many physics laboratories, and the electrical machines then popular for treating pain could make X-rays too. On New Year's Day 1896 he posted 90 copies of his paper, and within days newspapers around the world had the story. He chose not to patent it. Doctors had a very definite need: where is the bullet, and where is the break? And the answer was there on the plate, with no harvest to wait for. By the end of the year there were more than a thousand books and papers.

Put the questions of the earlier chapters to it. Who knew? Everyone. Who gained? Doctors and patients. Was it dear? The equipment was already bought. What was missing? Hardly anything. It is an honest exception: **when the conditions are in place, an invention can move as fast as the news of it.**

Speed has a price too. Shops in the United States and France were soon using X-rays to remove unwanted hair. My source does not say how that went, so I only note that spreading fast is not the same as being understood. {.take}

## They put in electric motors, so why were factories no faster? {#ch7}

::: strings
toc: Why motors did not speed up factories
:::

Swap an old machine for a new one and you gain a little. To gain a lot, you rearrange the work around the new machine, and the first years of that are often worse. {.law}

The office changes its software, and for a month everyone is slower than before. Some offices get through it. Some go back.

In a steam-powered factory one large engine turned long shafts under the ceiling, and belts ran from the shafts to each machine. Machines had to stand along the shafts, and when the shafts turned, they all turned. Turning them took between a third and three quarters of the power.

Most of the first factories to buy motors simply replaced the engine and kept the shafts and belts. It saved some coal, but fuel was only 0.5% to 3% of the cost of production. Later each machine got a motor of its own. Then the shafts could come down, skylights could go in, and machines could stand in the order of the work. Reports of the time spoke of 20% to 30% more output from the same space, machines and people.

::: lab ch7-model
model.title: Rearranging a factory
model.how: Up is output compared with the old way. The blue line is one factory; the gold line is the whole industry, where only some factories rebuild each year. Look first at the years when gold is below zero, then drag "Years to learn it" up.
ctl.d: Output lost at first
ctl.t: Years to learn it
ctl.g: Extra output once learned
ctl.m: Factories rebuilt each year
cv.aria: Two lines that dip and then rise; one factory falls far and recovers soon, the whole industry falls a little and recovers slowly
cv.x: Years since rebuilding began
cv.y: Compared with the old way
leg.one: One factory
leg.all: Whole industry
read.level: This factory is back to level
read.even: Its losses are made good
read.low: Industry at its lowest
read.half: Industry has half the gain
say.j: This factory is back to level after {a}, and has made good its losses after {b}. The industry needs {h} to get half the gain. From the statistics of the first {b} you would say that motors do nothing.
say.nodip: Nothing is lost during rebuilding, so the gain starts at once. The industry still needs {h} to get half of it, because only some factories rebuild each year.
over: over 80 years
fixed: Apart from the 20% to 30%, which is near what manufacturers reported, these settings are mine. Output recovers in a straight line, the same number of factories rebuilds each year until all have, and every rebuilding succeeds in the end. Real factories had no such promise, so the model shows what line "lose first, gain later" draws. It does not prove that history went that way.
:::

A line that dips before it rises is called a **J-curve**. At the starting position the whole industry climbs above where it began {=ch7.even} years after rebuilding starts, at exactly the moment when a single factory has made good its losses. That is no accident: while equal numbers rebuild each year and the job is not yet finished, the two are the same.

The real figures for American manufacturing also fall and then rise, but do not take that as proof yet.

::: diagram dg-devine keys=dg.devine
cap: Figure 6. Output per unit of capital in American manufacturing, with 1879 as 100, drawn to scale. Data: Devine (1983), table 2.
aria: A line falling from 100 in 1879 to 48.9 in 1919, back to 74.5 in 1929, 113.6 in 1948 and 118 in 1953
y: 1879 = 100
:::

The line was already falling in 1879, when factories had no electric motors, and in 1899 motors still supplied less than 5% of the power. So the fall of those first twenty years cannot be put down to them. After that came wars, a depression and other inventions.

The economic historian Paul David put it this way in 1990. Factories were rebuilt only as the old buildings wore out, so the gains came decades late. In the 1920s efficiency in manufacturing grew noticeably faster, and about half of the speed-up is matched, in a statistical sense, by the growth of electric motors.

Not everyone agrees. In 2014 the economic historians Cristiano Ristuccia and Solomos Solomou compared the United States, Britain, France, Germany and Japan. America did speed up. Germany took up electric power as fast as other countries and did not. Britain was behind America in electricity, yet its growth quickened about as much in the 1920s. They concluded that electric power brought no general boost and was one cause among many.

Then why not rebuild sooner? **Because the old factory still worked.** One column of Devine's tables gives the power in American factories that was not electric: {=ch7.m99} million horsepower in 1899 and {=ch7.m19} million in 1919, so it had grown, not shrunk. By 1929 it was down to {=ch7.m29} million. <span class="ev c">records</span> Taking the country as a whole, for twenty years motors were added to the old power and did not replace it. The old power was retired in large amounts only in the 1920s. The industries that led were those building many new plants, such as tobacco, metal products and electrical machinery. Electricity also became cheaper after 1914 to 1917.

::: diagram dg-drive keys=dg.drive
cap: Figure 7. Total horsepower driving machines in American factories, drawn to scale. Gold is electric motors, grey is everything else. Data: Devine (1983), table 3, in millions of horsepower.
aria: Four bars growing longer from 1899 to 1929; the gold electric part grows from under a twentieth to nearly four fifths, while the grey part first grows and then shrinks
el: Electric motors
old: Other power
:::

If you look only at the motor, you will keep wondering what everyone was waiting for. Look at the old building with twenty good years left in it, and you will see.

The J-curve makes a handy excuse: "No results yet, so big results must be coming." While the line is down, you cannot tell whether it will rise. Plenty of reorganisations simply fail. {.take}

## Does everyone have to switch together? {#ch8}

::: strings
toc: Does everyone have to switch together
:::

Some things are useful only if others use them. Then being early, being standard or being legal can matter more than being better. {.law}

You install a chat app and there is nobody to talk to. Once the whole class has it, you can hardly do without it.

When something is worth more the more people use it, that is a **network effect**. It puts a hump in the road: below it, use shrinks back; beyond it, use grows by itself. How to work out where the hump lies is in [[why-a-few-firms-win#ch5|chapter 5 of "Why Do a Few Companies End Up Owning Whole Markets?"]].

**Mobile money.** M-PESA began in Kenya in March 2007, and by the end of 2009 about 65% of households were using it. <span class="ev c">records</span> It looks like a start from nothing, and it was not. By 2008 there were as many mobile subscriptions as 83% of everyone aged 15 and over. The operator had nearly 80% of the market. People were already sending each other phone credit as money. And the small agents where cash could be paid in and taken out spread along with it: about 4,000 in 2008, about 16,000 a year later, and in time 23,000. One by one, the conditions of the earlier chapters were there. Similar services in Tanzania and South Africa had done much less well at the time. In China, users of online payment numbered 1.029 billion in December 2024, according to the China Internet Network Information Center. That includes payment on computers and is measured differently from Kenya, so the two should not be compared directly.

**A shared standard.** Before sizes were settled, each line's containers fitted only its own ships. Agreeing took years, but afterwards other people's investment worked for you too.

### Is the keyboard story wrong? {#ch8b}

You may have heard it: the QWERTY layout was arranged to stop typewriters jamming; later came the faster Dvorak layout; but everyone had learned the old one, and it was too late to change.

Paul David's argument, in 1985, ran like this. Typists wanted to learn the keyboard that offices had, and offices wanted to buy the keyboard that typists knew. Each side waited for the other, and trained hands are hard to retrain. So a small early lead, won partly by accident, could lock everyone into a worse choice, even though there were soon other ways to stop the jamming.

In 1990 Stan Liebowitz and Stephen Margolis disagreed. To say that people are locked into a worse choice, they argued, you must first show that the other one is really better. So they went back to the evidence. David had cited a navy experiment in which retraining paid for itself within ten days. They found the 1944 report. It did not say how the typists were chosen, the two groups could not fairly be compared, and Dvorak himself owned the patent on the new keyboard. In a controlled test published in 1956, ten typists practised Dvorak four hours a day and needed well over 25 days to regain their old speed; then, against a group practising on QWERTY, they improved less. <span class="ev d">trial</span>

My own reading is that **the evidence is not good enough to say that a better keyboard was locked out by history.** Nor does it follow that markets always choose the best, and the 1956 test used experienced typists, so it cannot say how beginners would do. Lock-in can certainly happen, and [[why-a-few-firms-win#ch6|chapter 6 of the essay on markets]] shows how in a model. Whether a real case is one has to be checked each time.

### How long can the law hold something back? {#ch8c}

Margarine was cheap and took business from dairy farmers. Congress taxed it in 1886. In 1902 it raised the tax on margarine coloured yellow to 10 cents a pound and cut the tax on the uncoloured kind to a quarter of a cent; the worry was that it looked like butter. The taxes were repealed only in 1950, after 64 years. Opponents said it left poor people with nothing to spread on their bread. What finally shifted was not only the argument. Margarine had come to be made from more American crops, and states that grew soybeans were no longer solidly against it.

The law is not always in the way. An American government board helped to push through standard container sizes. And food and medicines have to be shown to be safe first; there, being slower is the point. {.take}

## Can an S-curve predict the future? {#ch9}

::: strings
toc: Can an S-curve predict the future
:::

An S-curve is good at describing a journey that is over. Halfway along, it cannot tell you where the top is. {.law}

A child of six is shooting up. From those few years alone you could not work out whether they will stop at 1.6 metres or 1.9.

The usual S-curve has three numbers: how fast it climbs (the slope), when it passes halfway, and how high it ends (the ceiling). In 1957 Zvi Griliches used it to describe hybrid corn state by state, in what became a classic study. <span class="ev l">abstract only</span> How did he choose the ceilings? According to a 2019 paper by Keith Meyers and Paul Rhode, he tried one value after another until the points fell on a straight line on logarithmic paper. They also report that Dixon went over it again in 1980 with more years of data, and found that planting had gone on past the ceilings Griliches had set. I have not read Dixon's paper itself.

Try it on the real figures.

::: lab ch9-model
model.title: Stand in the past and guess the ceiling
model.how: Dots are the share of American corn land under hybrid seed. Choose the year you are "standing in"; you may use only the dots up to then. Drag the ceiling and see how far the curve is from the dots. Last, tick "Show what happened".
ctl.last: Standing in
ctl.k: Ceiling you guess
ctl.show: Show what happened
cv.aria: Dots for the share in each year and a fitted S-curve; later dots appear when the box is ticked
cv.y: Hybrid share of corn land
leg.used: Dots used for the fit
leg.later: What came later
leg.fit: S-curve
read.off: Typical miss
read.best: Best-fitting ceiling
read.range: Ceilings that miss by under 1 point
read.next: The curve's figure for 1942
range: {a} to {b}
norange: none
say.wide: Any ceiling from {a} to {b} misses the dots by less than 1 point. The best is {c}, but from these figures you cannot say where it will stop.
say.trap: Only ceilings from {a} to {b} still miss by less than 1 point, and the best is {c}. It looks convincing. But the real figure in 1960 was 96.3%.
fixed: Data: US Department of Agriculture, in Ryan and Gross (1950), table 1; the 1960 figure is from Sutch (2008). The fits are mine, not from any paper: for each ceiling, the curve that comes closest to the dots (least squares). A ceiling may not lie below a share already reached. The limit of 1 point is my choice.
:::

The result is more interesting than I expected. Standing in 1939, any ceiling from {=ch9.lo39}% to {=ch9.hi39}% will do, and the best is {=ch9.b39}%. Standing in 1942, only {=ch9.lo42}% to {=ch9.hi42}% will do, and the best is {=ch9.b42}%. <span class="ev t">calculated</span> Yet the real figure in 1960 was 96.3%. **With more dots the answer became surer, and it was still wrong.**

These ceilings are my own fits, so how far can you trust them? A second method, taking logarithms first and fitting a straight line, gives {=ch9.log39}% and {=ch9.log42}%. If the country really followed a single S-curve, the rough 95% ranges would be {=ch9.ci39}% and {=ch9.ci42}%. For 1939 that is much narrower than the range above, because it is judged against the best curve, which lies very close to the dots; the 1 point is a looser ruler of my own. Whichever method you use, the best-fitting ceiling is far from 96.3%.

What about Iowa alone? Standing in 1936, its best ceiling is {=ch9.io36}%, just as wrong. Standing in 1939, with 73.4% of its corn land already planted, it is {=ch9.io39}%, which is right. So early on, even one state's ceiling cannot be found; it can be once the state is most of the way there. The whole country had reached only 45.7% by 1942, yet its curve already looked as if it was levelling off.

My explanation is that the country is not one curve but many added together. Iowa began around 1933 and was at 98.9% by 1942. Other states began years later, when seed suited to their land existed. When the leaders slowed down, the whole country seemed to be nearing its top.

The arithmetic is easy. The time such a curve takes from 10% to 90% of its ceiling is 4.39 divided by the slope. Iowa's slope, in my fit, is about {=ch9.sia}, which gives {=ch9.tia} years. The speed can be measured. The ceiling is a separate guess. The Bass model of chapter 2 is no different: it assumes everyone adopts in the end, and that ceiling was typed in.

::: diagram dg-line keys=dg.line
cap: Figure 8. Share of American homes with a landline telephone, drawn to scale. In 1929 it looked finished. Data: Comin and Hobijn and others, processed by Our World in Data.
aria: A line at 10% in 1903, 41% in 1929, down to 31% in 1934, 90% in 1969, 95% in 2002 and down to 41.7% in 2018
a: 1929: 41%
b: 2002: 95%
c: 2018: 41.7%
:::

The landline has two more warnings. Stopping is not the same as reaching the top, and what has reached the top can come down. The Depression pushed it back for years, and mobile phones brought it back to two homes in five. An S-curve has no Depression in it, and no mobile phones.

So when somebody shows you a few early years and a handsome S-curve and tells you how large the market will be, ask one thing: **was the ceiling measured, or typed in?** {.take}

## Is new technology spreading faster and faster? {#ch10}

::: strings
toc: Is technology spreading faster and faster
:::

Probably somewhat faster. How much faster depends on the year you start from, what you count as one thing, and which examples you look at. {.law}

You have probably seen the chart: the telephone took decades, the internet took years, some new app took days. Such charts often play three tricks.

**One: where the clock starts.** Researchers compared generative AI with personal computers. In late 2024, 32% of American workers used generative AI at work; in 1984, 25% used a computer. The first had been out for about two years, counting from ChatGPT in late 2022, and the second for three, counting from IBM's machine of 1981. But the authors say in a footnote that three computers were already on sale in 1977. From there, 25% took seven years. It is the same curve, and moving the start makes it more than twice as slow.

**Two: what counts as one thing.** In figure 1, 4G took only 2 years. It replaced the equipment of 3G; the towers, the phones, the customers and the habit of paying were already there. To compare that with laying the first telephone lines is to compare redecorating with building a house. Solar power and electric cars are recent inventions too, and are put at 56 and 37 years. What counts as use matters just as much. In the comparison above, use at work is 32% against 25%, which is close. Use outside work is 38% against 5%, about seven times as much.

**Three: only arrivals can be seen.** Imagine a thousand inventions whose speed of spreading never changes. Look back from 2026. For those of 1850 you can see even the ones that took a century. For those of 2000, any that need more than twenty-six years have not arrived, and you cannot count them.

::: lab ch10-model
model.title: Nothing sped up, and yet it seems to have
model.how: Across is the year of invention. The white line is the true average wait; the blue line counts only those that have arrived by 2026. Look at the blue line with "Truly getting faster" at 0, then raise it little by little.
ctl.m: Average wait
ctl.f: Truly getting faster (per decade)
ctl.y: Inventions of which year
cv.aria: A white line for the true average wait and a blue line for the visible one, which falls further below it the closer the year is to today
cv.x: Year of invention
cv.y: Average wait, years
leg.real: True average
leg.seen: Visible average
f.none: no change
f.v: {v}% shorter
read.real: True average
read.seen: Visible average
read.got: Already arrived
say.same: Nothing got faster. Yet inventions of {y} seem to wait only {s} years on average, because {g} have not arrived yet and are not counted.
say.both: The true average fell from {m} years in 1800 to {r}, but it looks like {s}. The two are mixed together, and the blue line alone cannot separate them.
say.old: Nearly all inventions this old have arrived, so the visible average is about the same as the true one.
fixed: A model of my own: waiting times follow a gamma distribution (shape 3). It shows how large this bias can be. It does not correct any particular study.
:::

At the starting position the inventions of 2000 wait 40 years on average, and seem to wait only {=ch10.s00}. <span class="ev t">calculated</span>

So has it sped up or not? In 2000 Christophe Van den Bulte studied 31 American household appliances from 1923 to 1996. One that reached 5% of homes in 1946 took about 13.8 years to go from 10% to 90% of its ceiling. One that reached 5% in 1980 took about 6.9, so yes, twice as fast. But once rising incomes, changes in population and the kinds of product were allowed for, no unexplained speeding up was left. <span class="ev l">abstract only</span> The WIPO paper also finds that lags fell, from about 50 years before 1950 to about 15 after 2000. In its data 2G has usable estimates for 23 countries, out of 139 in all.

These are three different measures: how long to reach a country, how long to go from few to many inside one, and what share use it after so many years. When you read "faster and faster", ask which is meant. {.take}

## Is it the same with computers and AI? {#ch11}

::: strings
toc: Is it the same with computers and AI
:::

Many users do not yet mean results. History shows that the wait can be long. It does not show what this wait will bring. {.law}

A line credited to the economist Robert Solow in the 1980s says that we see computers everywhere except in the productivity statistics. That is the **productivity paradox**. In 1990 Paul David compared it with electric motors: someone in 1900 could have said that dynamos were everywhere except in the productivity statistics.

David added a warning straight away: computers are not dynamos, and the comparison should not be pushed too far. The J-curve of chapter 7 could also be drawn only afterwards.

Today the question is about AI. What follows are dated facts, in the versions I read up to 24 December 2026.

::: diagram dg-ai keys=dg.ai
cap: Figure 9. The United States at the end of 2025, with three answers to "how many have taken up AI", drawn to scale. They come from three surveys that asked different things. Firms were asked about any use of AI in the business in the past two weeks. Workers were asked whether they use generative AI for their job at all; only 12% did so every working day. The last bar comes from asking executives, weighted by number of staff. Data: Federal Reserve note of 3 April 2026.
aria: Three horizontal bars: 18% of firms, 41% of workers and 78% of people employed at firms that use AI
a: Firms that use AI
b: Workers using generative AI at work
c: People employed at firms using AI
:::

{.qs}
- **It is being taken up quickly.** The US Census Bureau found that 19.8% of firms had used AI in the previous two weeks as of 3 May 2026, and 37% of those with 250 or more staff. From August to November 2024 it was about 5%, but in November 2025 the question was widened from producing goods or services to any business function, so the two cannot be compared directly. {#a1}
- **The overall effect is still small.** A 2026 paper by Federal Reserve economists says the effect of AI on overall productivity growth appears "small so far", and that the recent pickup in productivity likely reflects things that came before generative AI spread. {#a2}
- **In some places almost nothing changed.** A Danish study of April 2025 followed 25,000 workers in 11 occupations, with pay records up to June 2024. It found no effect of chatbots on pay or hours, and on average could rule out changes above 1%. Users reported saving 2.8% of their working time. That covers the first year and a half; it could not see what came later. {#a3}
- **The experts disagree.** The same Federal Reserve paper lists several estimates for the next ten years, all resting on assumptions: one adds about 0.7% to productivity in total over the decade, another 0.3 to 0.9 points every year, and a third has a middle value of 0.7 points a year. Put on a yearly basis, they differ by 4 to 13 times. The first is worked out in [[why-some-countries-got-rich#ch9|chapter 9 of the essay on growth]]. {#a4}

Both readings make sense. One says this is the low part of a J-curve, and results will come when work has been rearranged. The other says this may be about all it can do. **The figures so far cannot separate them.** I do not know which is right, and this essay does not guess.

### What can you ask about the next invention? {#useP}

{.qs}
- **Who knows, and who believes it?** Has anyone like me already used it (chapter 2)? {#q1}
- **Who does it pay for?** In money and time, is the person who pays the person who gains (chapters 3 and 4)? {#q2}
- **Is it getting cheaper?** By how much for each doubling, and who are the first buyers (chapter 5)? {#q3}
- **What is missing?** List what has to be in place before it works, and find the slowest (chapter 6). {#q4}
- **What habits must go?** How many years are left in the old way, how bad are the first years, and who bears them (chapter 7)? {#q5}
- **Must others use it too?** Is there a standard, and whose side is the law on (chapter 8)? {#q6}
- **Where did the forecast's ceiling come from?** And who chose the starting year (chapters 9 and 10)? {#q7}

The slowest item often sets the pace for all. X-rays passed the whole list and took three months. Motors in factories were stuck on the fifth and waited forty years. {#sum .sum}

This list was drawn from inventions that succeeded. Something can pass every item and still fail, and far more inventions left no name behind. It helps you ask, and does not decide for you. Farming spread more slowly still, in kilometres and centuries; [[why-farming-began|the essay on the Neolithic Revolution]] tells that story. {.take}

::: footer
**Sources.** Electrification: David (American Economic Review 1990); Devine (Journal of Economic History 1983); Ristuccia and Solomou (European Review of Economic History 2014, read as Cambridge working paper 1404). Adoption lags: Fink, Menéndez and Raffo, WIPO working paper 91 (2026). Hybrid corn: Ryan and Gross, Iowa Agricultural Experiment Station bulletin 372 (1950); Sutch (2008, working paper); Meyers and Rhode (2019, conference paper), which also describes Griliches (Econometrica 1957, read as an abstract only) and Dixon (Econometrica 1980, not read). Tractors: Manuelli and Seshadri (AER 2014, read as the 2013 working paper). Diffusion models: Bass (Management Science 1969); Van den Bulte and Stremersch (Marketing Science 2004, read as a working paper); Van den Bulte (2000, abstract only). Scurvy: Tröhler (2003); handwashing: Loudon (2013), both in the James Lind Library; the design of Lind's trial from The Conversation (2016). Printing: Shen Kuo, Dream Pool Essays, chapter 18; Lin (Crossroads, volume 10); McDermott and Burke, eds (2015); Angeles (Economic History Review 2017, abstract only); Dittmar (working paper). Containers: Bernhofen, El-Sahli and Kneller (2013 working paper). X-rays: the Nobel Prize website; American Physical Society (2001). Mobile money: Jack and Suri (working paper); China Internet Network Information Center, 55th report. Keyboards: David (AER 1985); Liebowitz and Margolis (Journal of Law and Economics 1990). Margarine: Office of the Historian, US House of Representatives (2014); the 1902 rates are quoted in the US Supreme Court case Moxley v. Hertz (1910). Household adoption and solar prices: Our World in Data. AI: Bick, Blandin and Deming (version of October 2025); US Census Bureau (May 2026); Federal Reserve note (3 April 2026) and working paper 2026-074; Humlum and Vestergaard (working paper of April 2025). BRIEF.md lists every address.

**Models.** Chapter 2: the exact solution of the Bass model, with the peak years of the paper's table 2 checked from the parameters in table 1. Chapter 3: Sutch's figures and simple arithmetic. Chapter 5: a learning curve and people who would pay different prices. Chapter 7: one factory recovering in a straight line, added up over the factories rebuilt each year. Chapter 9: for each ceiling, the nearest logistic curve by least squares, checked against a straight line through the logarithms. Chapter 10: a gamma distribution cut off in 2026. Settings without a source are mine. Written with Claude Code (claude-opus-5-6); no human expert has reviewed it.
:::

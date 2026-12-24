---
lang: en
title: How Do Companies Set Prices? Dynamic Pricing, Versions, Bundles and $9.99 · An Interactive Essay
desc: How do companies set prices? What tests show about three-tier plans, bundles, plane tickets, $9.99, free trials and personal prices, with five models to try.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.money: ${v}
u.people: {v} people
u.seats: {v}
u.cents: {v} cents
u.visits: {v} people
none: not sold
:::

# How Do Companies Set Prices? Dynamic Pricing, Versions, Bundles and $9.99 {#hero}

::: strings
kicker: Economics · Markets · An Interactive Essay
:::

Why does this cost what it costs?<br>And why did the person next to you pay something else? {.sub}

A price does not grow out of a cost. What the seller wants to know is the most each person would pay. Nobody will tell them, so they guess, or they arrange the sale so that customers give themselves away. Three plans on a page, a bundle, a cheap early ticket and a $9.99 tag are all arrangements of that kind. **Most companies are less clever than this sounds: in surveys, more than half say they take their cost and add something.** This essay keeps three things apart: what theory says a seller should do, what companies say they do, and what experiments have measured. {.lead}

This essay was written by AI. The models are small: a few groups of customers and one seller, with numbers I picked so that you can check them, and each lab says which. Real companies appear only where there is a public source. Laws are described as they stood when read on 23 December 2026, and they change. Nothing here is legal or business advice. {.note}

## How do companies really set prices? {#ch1}

::: strings
toc: How companies really set prices
:::

If you knew the most each person would pay, pricing would be arithmetic. Real companies don't know, so most of them start from cost. {.law}

Ten people come to a market stall, each wanting one jar of honey. The first would pay up to $20, the second $18, and so on down to the tenth, who would pay only $2. That figure is a person's **willingness to pay**: the highest price at which they still buy. A jar costs the seller $2, and there can be only one price on the sign. At ${=ch1.p}, {=ch1.n} people buy and the profit is ${=ch1.best}. At $10 or at $14 it is ${=ch1.near}.

::: diagram dg-ten keys=dg.ten
cap: Figure 1. The highest price each of ten people would pay, to scale. The dashed line is a price of $12: people in gold buy, people in grey walk away. Whatever stands above the line is money the buyers keep.
aria: Ten bars falling from 20 to 2; a dashed line at 12, which the first five bars reach or pass
line: price $12
yes: buy
no: walk away
:::

Two parts of this picture bother the seller. The gold above the line is money customers would have paid and didn't. The grey above cost is trade that could have happened and didn't. Every trick in the chapters below is after one of the two.

That is theory. What do companies say? Central banks in nine euro-area countries asked more than 11,000 of them. Weighted by the size of each economy, {=ch1.s0}% said they add a margin to cost, {=ch1.s1}% said they follow competitors' prices, and {=ch1.s2}% said something else. <span class="ev l">what firms say</span> In the same surveys about 80% charge different prices by quantity or case by case, so adding a margin does not mean treating everyone alike.

::: diagram dg-say keys=dg.say
cap: Figure 2. How companies say they set prices, to scale. From a European Central Bank working paper of 2005; the rounded figures add up to 99.
aria: Three bars: cost plus a margin 54%, competitors' prices 27%, other 18%
cost: cost plus
rival: rivals
other: other
:::

Another study looked at the prices themselves. Most US food, drug and general-goods chains charge nearly the same price in every branch, although shoppers in some places care far more about price than in others. The authors estimate that this costs the median chain about $16 million a year. <span class="ev c">estimated</span> The explanations they often heard from the trade were managers' habits and worry about the brand.

You will meet these labels as you read: {#tagp}

{.tags}
- <span class="ev t">theory</span> What a seller who knew demand ought to do. {#t1}
- <span class="ev l">what firms say</span> Answers to a questionnaire. Saying and doing can differ. {#t2}
- <span class="ev c">estimated</span> Worked out from real sales with a model, so it leans on the model. {#t3}
- <span class="ev d">field experiment</span> Different people were shown different prices or pages at random, and their purchases were counted. {#t4}

Cost still matters. Selling below it makes no sense, so it is a floor. Nor do surveys prove that companies get it wrong: a margin picked from long experience may already reflect how many customers would leave. For prices that are bargained over, see [[how-negotiation-works#ch2|How Negotiation Works, chapter 2]]. What people say in a survey usually runs high; for how high, see [[will-anyone-want-it#ch1|Minimum Viable Products and A/B Tests, chapter 1]]. {.take}

## How many customers can you lose if you raise the price 10%? {#ch2}

::: strings
toc: What a 10% rise can cost you
:::

Whether a rise pays depends on two numbers: how many customers leave, and how much you were making on each sale. {.law}

A noodle shop sells a bowl for $10. Ingredients and labour come to $5, and it sells 100 bowls a day, so it makes $500. At $11 it makes $6 a bowl, and 84 bowls are enough to keep it level. It can lose about 16 customers in 100.

Now take a shop where $8 of every $10 is cost: after a 10% rise it can lose a third of its customers. And take a software seller for whom only $1 in $10 is cost: lose one in ten and the rise was for nothing. **The more you were making on each sale, the more a lost customer hurts.**

::: diagram dg-loss keys=dg.loss
cap: Figure 3. The most customers you can lose after a 10% rise without being worse off, to scale. It is the rise divided by (margin + rise), where the margin is what is left of each dollar of price after the cost of that unit.
aria: Three bars: with a 20% margin 33% can leave, with 50% it is 17%, with 90% it is 10%
a: margin 20%
b: margin 50%
c: margin 90%
:::

The percentage by which sales fall when the price rises 1% is the **price elasticity of demand**. What it is and how it is estimated is in [[who-pays-a-tariff#elasticity|the elasticity chapter of the essay on tariffs]] and in [[supply-demand#step2|step 2 of the supply and demand lesson]]. The rule that turns an elasticity into a markup, with a model to drag, is in [[why-a-few-firms-win#ch1|chapter 1 of “Why Do a Few Companies End Up Owning Whole Markets?”]], and is not repeated here.

One number is worth keeping. A review of 81 studies and 1,851 estimates found an average elasticity of −2.62 for brands. <span class="ev c">estimated</span> At that figure a 10% rise loses about {=ch2.lost}% of sales, so it does not pay for a brand with a margin above about {=ch2.m}%.

That is an average over many brands, not a figure for the noodle shop downstairs. When one brand gets dearer, people switch brand; when everything of its kind does, there is less to switch to. So a whole category usually has a smaller elasticity than one brand in it. {.take}

## Why do so many products come in three versions? {#ch3}

::: strings
toc: Why products come in versions
:::

A seller can't see who would pay more, so they put out several versions and let people sort themselves. The catch: buyers of the dear one must be left with a gain, or they will take the cheap one. {.law}

A note-taking app has 100 users in three groups. The 50 students only take notes. The 35 office workers need syncing and sharing. The 15 studios have a team to run. Here is the most each would pay for each version. The numbers are mine, and one more copy costs almost nothing.

{.tags}
- **Students (50)**: Basic 10, Standard 12, Pro 13 {#g1}
- **Office workers (35)**: Basic 14, Standard 24, Pro 26 {#g2}
- **Studios (15)**: Basic 16, Standard 30, Pro 60 {#g3}

The obvious plan is to charge each group its maximum: Basic $10, Standard $24, Pro $60. That brings in only ${=ch3.naive}. An office worker gains nothing from Standard at $24 but keeps $4 by taking Basic, so all of them take Basic. The studios don't buy Pro either; they drop to Standard.

To hold the office workers, Standard must leave them at least $4 too, so it can cost no more than $20. At that price Standard would leave a studio $10, so Pro can cost no more than $50. Now the menu brings in ${=ch3.best}. Selling Pro alone, at $13 so that everyone buys, brings in ${=ch3.one}.

::: diagram dg-menu keys=dg.menu
cap: Figure 4. With prices of $10, $20 and $50: what each group pays and what it keeps, to scale. The full bar is the most they would pay for the version they pick. Those who want the good version most keep the most, because the seller has to let them.
aria: Three bars: students pay 10 and keep 0, office workers pay 20 and keep 4, studios pay 50 and keep 10
a: students · Basic
b: office · Standard
c: studios · Pro
pay: paid
keep: kept
:::

**Why would anyone make the cheap version worse on purpose?** Take syncing out of Basic. Students never used it and still pay $10. For office workers and studios Basic is now worth $4 less. They are no longer tempted, so Standard can go to $24 and Pro to $54, and the menu brings in ${=ch3.worse}. The extra $200 comes from a change that only takes something away.

This is old. In 1849 the French engineer Jules Dupuit wrote about third-class railway carriages with no roof. The company was not saving the few thousand francs. It wanted to keep people who could afford second class out of third: it “hits the poor, not because it wants to hurt them, but to frighten the rich”. A case from the twentieth century, as the economist Hal Varian retells it, is IBM's LaserPrinter E, the same as the standard model except for a chip that slowed it from 10 pages a minute to 5. Economists call these “damaged goods”. In theory they can even leave everyone better off, because without the cheap version some people would get nothing. <span class="ev t">theory</span>

::: lab ch3-model
model.title: Set the prices of three versions
model.how: Drag the three prices and watch which version each group takes and how much you collect. It opens with each group's maximum. First try Standard at 20 and Pro at 50. Then set “Basic is worth less” to 4.
ctl.p0: Price of Basic
ctl.p1: Price of Standard
ctl.p2: Price of Pro
ctl.worse: Basic is worth less to office and studios
ctl.fee: Cost of each extra version
taste.lbl: How the groups differ
taste.mixed: They value different things
taste.scaled: Some just pay more
fixed: My settings: groups of 50, 35 and 15; under “Some just pay more”, students would pay $8, $12 and $16 for the three versions, office workers $12, $18 and $24, studios $24, $36 and $48; one more copy costs nothing; when two versions leave the same gain, customers take the dearer one. The best menus come from trying every combination of whole prices from 1 to 60.
g.0: Students
g.1: Office
g.2: Studios
v.0: Basic
v.1: Standard
v.2: Pro
row: {g}: {v}, pay {p}, keep {s}
rowno: {g}: buy nothing
read.income: You collect
read.one: Best with one, after costs
read.two: Best with two, after costs
read.three: Best with three, after costs
say.best: You have found the best three-version income.
say.slip: Somebody is trading down. Either make the dearer version cheaper, so they gain by it too, or make the cheap one worth less to them.
say.none: One group is buying nothing.
say.more: You collect {a}. After costs, the best number of versions is {n}, which leaves {b}.
:::

In two cases three versions lose. The first is when each extra version costs money to run. Drag that cost past ${=ch3.f1} and two versions do better; past ${=ch3.f2}, one is enough. The second is when groups differ only in how much they would pay. Switch the lab to “Some just pay more”: an office worker now values every version at one and a half times what a student does, and a studio at three times. One version brings in ${=ch3.s1}, two ${=ch3.s2}, three ${=ch3.s3}. **In this example, where one more copy costs nothing, versions earn more because people value different things. Differences in wealth alone are not enough.** That changes if the better version also costs more to make. Suppose each copy costs $0, $4 and $12: with differences in wealth alone, the best two versions now earn ${=ch3.c2} and the best single one ${=ch3.c1}.

Getting people to show who they are by what they choose is called **self-selection**. Insurance deductibles rely on it too: see [[when-buyers-cant-see-quality#ch5|chapter 5 of “When Buyers Can't See Quality”]].

The model has no rivals, and the seller knows each group's maximum. With rivals about, someone else can sell a good basic version while you are busy spoiling yours. {.take}

## Do three-tier pricing pages and the decoy effect work? {#ch4}

::: strings
toc: Do three plans and decoys work?
:::

“Add an option nobody will buy, and people move to the one you want to sell.” That has held in quizzes where products are described by numbers. With real things, it mostly failed to appear. {.law}

You have seen the page: three boxes, the middle one marked “most popular”, and beside it something that is plainly a bad deal. Three ideas stand behind it, and the evidence for them differs.

**The decoy.** In 1982 Huber, Payne and Puto reported that adding an option clearly worse than A, but not clearly worse than B, makes more people choose A. In 2014 two teams checked. Yang and Lynn tried 91 times across 23 kinds of product and got a reliable effect 11 times, significantly fewer than their sample sizes should have given. Frederick, Lee and Baskin ran 19 studies closer to real shopping, each with 68 to 681 people, with drinks to taste and photos of hotel rooms, and found no decoy effect; when the same things were turned into numbers, it mostly came back. The original authors replied that the effect is real but has conditions.

The example closest to a pricing page is a periodical with three offers: web only, print only, or both, with the last two at the same price. In the first classroom test, as Frederick and colleagues retell it, with 59 students, the share choosing “both” fell from 72% to 43% when “print only” was taken away. They repeated it twice themselves, with 515 people and with 2,003, and saw no such effect.

::: diagram dg-decoy keys=dg.decoy
cap: Figure 5. Ninety-one attempts, one square each. Gold marks the 11 that produced a reliable decoy effect (Yang and Lynn, 2014).
aria: Ninety-one small squares, eleven of them gold
yes: 11 reliable
no: 80 not
:::

There is a counter-example from real sales; I could read only the authors' abstract. At a large online diamond shop, some stones are no better than another but dearer, which makes them decoys. From a model, the authors estimate that shoppers notice such a pair only 11 to 25% of the time. When they do, the better deal sells 1.8 to 3.2 times as fast, and the shop's gross profit is about 14% higher for it. <span class="ev c">estimated</span> Diamonds happen to be sold as a row of numbers, which fits the finding above.

**The middle feels safe.** A review of 142 experimental results found that people do choose the middle option more often. The size of the effect changes a great deal with how it is measured, and the measures sometimes contradict each other.

**A high price makes its neighbours look cheap.** This is anchoring. [[why-we-choose-badly#ch1|Chapter 1 of “Why We Choose Badly, Predictably”]] explains it, and chapter 7 there says it survived large repeats. That is about **estimating**: how many countries, how high a mountain. **Paying** is another matter. A review of 53 studies found a moderate effect on willingness to pay (a correlation of about 0.27, with a 95% interval from 0.18 to 0.36), and warned that this is an upper limit. One team repeated a famous experiment and found very weak effects on ordinary goods and none on lotteries.

Another team ran 16 field studies with about 22,000 people, most of them real “pay what you want” sales. <span class="ev d">field experiment</span> Sometimes the anchor was strong. When a doughnut sign said “$1.75 or pay what you want”, people paid $1.04 on average; when it said “$0.25 or pay what you want”, they paid $0.44. But raising an anchor from $20 to $50 changed nothing, because almost nobody would pay that much anyway. Telling customers what others paid on average did nothing either. In made-up questions about payment, the anchor worked reliably again. So chapter 7 of that essay is right that anchoring is real; when people actually pay, it is just more particular about its conditions.

So none of the three is empty talk, and none is a switch. What is safe to say is that the layout of three boxes changes what some people choose. How many can only be learned by testing that page.

One more step needs care: more people choosing the middle is not the same as more profit. Some of them may have come down from the top. A case study that reports only a higher click rate has not answered the question. {.take}

## Why does bundling make more money? {#ch5}

::: strings
toc: Why bundles can earn more
:::

One person prefers this, another prefers that. Added together, their maximums come closer. Once they are close, a single price can sell to nearly everyone. {.law}

In 1963 the economist George Stigler explained this with two exhibitors and two films. Exhibitor A would pay $8,000 for the big film and $2,500 for the small one. Exhibitor B would pay $7,000 and $3,000. (I could not get the original; the figures come from his biography in the Concise Encyclopedia of Economics.)

::: diagram dg-stigler keys=dg.stigler
cap: Figure 6. Stigler's example. Sold separately, each film can be priced only at the lower of the two maximums. Added together, the two exhibitors' maximums are nearly the same.
aria: Table: exhibitor A 8,000 and 2,500, total 10,500; exhibitor B 7,000 and 3,000, total 10,000. Separately 19,000, as a bundle 20,000
x: big film
y: small film
sum: total
a: exhibitor A
b: exhibitor B
sep: separately
bun: as a bundle
:::

Sold separately, at $7,000 and $2,500, both buy both films and the seller collects ${=ch5.sep}. Sold as a pair for $10,000, both buy again, and the seller collects ${=ch5.bun}. A leans towards the big film and B towards the small one, and in the sum the leanings cancel. The films are no better than before; only the gap between buyers has shrunk. Why film companies really sold this way is disputed: a later account says it stopped buyers from spending effort on picking through the films and refusing the ones that looked weak. So the example shows that a bundle **can** earn more. It doesn't prove that this was the reason.

The lab replaces the two exhibitors with 100 customers. Each has a maximum price for each of two goods, from $1 to $10.

::: lab ch5-model
model.title: Separately, only as a bundle, or both?
model.how: Each dot is a kind of customer: across is their maximum for good A, up is their maximum for good B, and a bigger dot means more people. Drag “tastes” to both ends. Then add a cost, and see when the bundle loses.
ctl.r: How the two tastes go together
ctl.c: Cost of each good
view.lbl: Show
view.sep: Separate
view.bun: Bundle only
view.mix: Both
r.neg: opposite
r.zero: unrelated
r.pos: the same
r.some: {d} {v}
fixed: My settings: maximums are whole numbers from 1 to 10, and for each good all ten are equally common; the two goods have the same single price; when it makes no difference, people buy. Each way of selling uses its own best prices, found by trying them all.
cv.aria: Grid of customers by their two maximum prices, coloured by what they buy
cv.x: maximum for good A
cv.y: maximum for good B
leg.both: buys both
leg.one: buys one
leg.none: buys nothing
read.sep: Separate, profit per 100
read.bun: Bundle only, per 100
read.mix: Both, per 100
read.price: Prices in the picture
price.sep: {p} each
price.bun: {P} a pair
price.mix: {p} each, {P} a pair
say.bun: The bundle alone earns {d} more than selling separately. The two maximums offset each other, so one price reaches more people.
say.sep: The bundle alone earns {d} less than selling separately. To get the one they want, some people must take another that they value at less than it costs to make.
say.same: Both ways earn the same. Whoever likes A likes B just as much, so adding them offsets nothing.
:::

With unrelated tastes and no cost, selling separately earns ${=ch5.s0} per 100 customers and the bundle ${=ch5.b0}. With exactly opposite tastes the bundle earns ${=ch5.b1}, because everyone's two maximums add up to $11. With identical tastes the two are equal and bundling does nothing. Now make each good cost $4. With unrelated tastes the bundle earns ${=ch5.bc} and loses to separate selling at ${=ch5.sc}: some people are being handed a thing they value at $1 that cost $4 to make.

That is why software, music and television channels are so often bundled and furniture is not. One more song costs almost nothing to include. One more table costs wood.

With many goods, a price for every combination is impossible. One study found that pricing only by how many items you take often comes close to the best that could be done. <span class="ev c">estimated</span> Nor is unbundling sure to be cheaper. A simulation of US cable television sold channel by channel had the fees that channels charge roughly doubling, which ate up the viewers' gain: the estimate runs from −5.4% to +0.2%.

This model has one seller. A large company may also tie two products together to push a rival out. That is a different question, treated in [[why-a-few-firms-win#ch9|chapter 9 of “Why Do a Few Companies End Up Owning Whole Markets?”]] {.take}

## Why are plane tickets so expensive one day and cheap the next? {#ch6}

::: strings
toc: Why ticket and room prices move
:::

Prices move for two separate reasons. Seats sell faster or slower than expected; and the later people come, the more likely it is that they have to go. {.law}

Take a Friday flight. Those looking a month ahead are mostly on holiday, and if it is dear they pick another day. Those looking the day before are mostly going to a meeting, and they have to be there. The airline can't tell who is who, but it knows they come at different times.

::: diagram dg-two keys=dg.two
cap: Figure 7. The two reasons (schematic). Top: at any one moment, many seats left means a lower price and few left a higher one. Bottom: the closer to departure, the more the people looking are willing to pay.
aria: Schematic: in the top half, many seats left lowers the price and few raises it; in the bottom half, a time line with holiday travellers early and business travellers late
h1: 1. Look at the seats
many: many left
down: lower
few: few left
up: higher
h2: 2. Look at the calendar
early: early: holidays
late: late: business
low: pay less
high: pay more
:::

An economist separated the two using data from US routes. <span class="ev c">estimated</span> Compared with one price throughout, moving prices help holidaymakers who buy early. Business travellers who buy late pay more, though seats are kept for them. In the 2021 draft of the paper, the airlines take in 7.6% more and passengers as a group are 6.3% worse off; counting both sides, the gain is about 1%. On a single route it can go either way. About two thirds of the extra income comes from late buyers who will pay more, and the rest from seats selling fast or slowly.

Are real airlines that clever? Another team was given the internal data of a large US airline. There, a price is passed along a line of departments: one plans the flights, one sets a ladder of fares, one forecasts demand, and a set of rules then opens and closes the steps of the ladder. The team found forecasts that lean the same way for years, and rules that ignore the fact that a dearer flight sends people to the next one. <span class="ev c">estimated</span> On some of the routes they also worked out what would happen if a single mind set the prices: holidaymakers would gain, business travellers would lose, and the gains to buyers and seller together would be about 9% smaller.

Small sellers are further still from theory. On Airbnb in San Francisco, most hosts either charge the same every night or follow a simple pattern, such as a little more at weekends, and experience doesn't change that. The author estimates that it costs hosts between 0 and 15% of profit, and guests about 14% of what they gain from staying. <span class="ev c">estimated</span>

**Then why doesn't the umbrella shop charge more when it rains?** Because customers remember. A Canadian telephone survey published in 1986 asked about a shop that sells snow shovels for $15 and, the morning after a big storm, charges $20. Of 107 people, 82% called it unfair. That is what people say, not what they do. But it helps explain why many shops would sooner run out than raise the price.

Electricity prices also shoot up when supply is tight, in a market where demand hardly moves: see [[how-electricity-is-priced#ch4|chapter 4 of “How Electricity Is Priced”]].

The airline studies cover selected routes, and the internal data come from one company. They can't tell you whether next week's ticket will go up or down. Ad space on a web page has no price tag at all: it is auctioned each time the page opens, see [[how-online-ads-pay-a-page#ch1|How Ad Auctions Work, chapter 1]]. {.take}

## How should the last few seats be priced? {#ch7}

::: strings
toc: Pricing the last few seats
:::

Sell a seat now and you lose the chance to sell it to someone who would pay more. In this chapter's model, a good price is what customers would pay on average, plus the worth of that chance. {.law}

Three days to go and one seat left. Someone offers $300. Do you take it? It depends on whether a person who would pay $500 may still turn up. With plenty of time, wait. If the doors are closing, sell: an empty seat is worth nothing.

This kind of problem has an exact answer. In 1994 Gallego and van Ryzin proved that if customers arrive at random ([[poisson-process|a Poisson process]]) and their maximums follow one common shape, the exponential distribution, the best price can be written as a formula. It obeys two rules: the fewer seats are left, the higher the price; the longer nothing sells, the lower. So the price moves like a saw. It slides a little every day and jumps when a seat goes.

::: diagram dg-extra keys=dg.extra
cap: Figure 8. The best asking price halfway through the selling period, for different numbers of seats left. To scale, from the lab's opening settings.
aria: Four bars: the asking price is highest with 1 seat left, and lower with 2, 5 and 10
k1: 1 left
k2: 2 left
k5: 5 left
k10: 10 left
:::

::: lab ch7-model
model.title: Ten seats, a deadline and customers who come at random
model.how: The gold line is the moving price and each dot is a sale. The dashed cyan line is the best price that never moves. Press “New customers” several times. Then raise “Late-comers pay more” and watch the saw turn into a climb.
ctl.n: Seats
ctl.N: People who look, on average
ctl.g: Late-comers pay more
btn.new: New customers
g.v: end to end {v}
fixed: My settings: the average maximum is $150 and the number of people is random; nobody holds out for a lower price and nobody cancels. The average incomes are worked out backwards from the deadline and do not depend on this batch of customers.
cv.aria: Asking price over time, with dots for sales and a dashed line for the fixed price
cv.x: departure
cv.x0: on sale
cv.y: Asking price ($)
cv.fixed: fixed price
cv.mean: average asking price
read.dyn: Moving price, average income
read.fix: One good price, average income
read.gain: Extra from moving
read.price: Best fixed price
say.run: {k} people came this time. The moving price took in {a} and the fixed price {b}.
say.win: The moving price won.
say.lose: The fixed price won: a good method can still meet bad luck.
say.tie: It was a draw.
:::

“Average” here means every possible outcome weighted by its chance, the [[expected-value#step0|expected value]]. At the opening settings the moving price takes in ${=ch7.dyn} on average. A single price of ${=ch7.fp}, never changed, takes in ${=ch7.fix}. The difference is {=ch7.gain}%. My settings are not a lucky case. The original paper has a table for the case where, with unlimited seats, the best price would sell 10 on average. It runs from 1 to 20 seats, and in it the best fixed price is never more than 5.5% behind; from about 12 seats on it is within about 1%. The two authors say so themselves: if demand is well known and prices can be set freely, moving prices earn little as a way of coping with this kind of luck.

So what are airlines after? Set “Late-comers pay more” to 1, and the average asking price climbs from ${=ch7.g0} when sales open to ${=ch7.g1} near departure. It dips only in the last stretch, when unsold seats have to go. With the slider at 0 it is almost flat for most of the time. The roomier the plane, the more this matters: with 20 seats, the extra from moving prices goes from {=ch7.a20}% to {=ch7.b20}% when the slider is at 1.5. **In this model, fares rise towards departure mainly because the people looking are more pressed, not because seats run out.** On real routes, the study in the last chapter found both at work.

The model assumes that nobody waits for a lower price and that there are no rivals. Once enough people learn to wait until the end, the daily slide stops working. Real airlines also face things the model leaves out: they can only open and close fares from a ladder fixed in advance, they sell a few seats too many because some people cancel or don't show up, a seat may be worth keeping for a connecting passenger, and they have to guess demand while they sell. {.take}

## Does charm pricing like $9.99 actually work? {#ch8}

::: strings
toc: Does $9.99 actually work?
:::

In large sets of real sales, people are strikingly sensitive to the first digit. Yet when all the experiments are put together, the average effect is small and it varies a lot. {.law}

$4.99 and $5.00 are one cent apart. But if people read a price from left to right, the first digit gets in first: one is “four something” and the other is “five”. As a formula: felt price = (1 − t) × real price + t × whole dollars. Here t is how far you look at the first digit alone.

::: diagram dg-digit keys=dg.digit
cap: Figure 9. As the real price goes from 3 to 6, the felt price (gold) jumps at every whole number. To scale, with t = 0.2.
aria: A grey straight line for the real price; below it a gold line that jumps up at 4, 5 and 6
real: real price
felt: felt price
x: price on the tag
:::

What do real sales say?

- **US shops**: from scanner data on 3,500 products in 25 chains, Avner Strulov-Shlain estimates that shoppers react to one more cent on a .99 price as if it were more than 20 cents. Shops price as if it were only 1.5 to 3. He puts the gross profit they give up at 1 to 4%. <span class="ev c">estimated</span> {#b1}
- **Lyft**: a paper of 2023 reports that the company had not been using .99 prices. In an experiment with 21 million passengers, about half of the fall in demand as prices rise came at the moment of crossing a whole dollar. <span class="ev d">field experiment</span> {#b2}
- **A clothing catalogue**: in three experiments by Anderson and Simester, prices ending in 9 sold more every time, more so for new items, and less so beside a “Sale” sign. An account from Chicago's business school says one item was offered at $44, $49 and $54. It sold best at $49, and about equally at $44 and $54. The first digit can't explain why $49 beat $44, since both start with 4; the authors think that a 9 works like a sign saying “good value”. <span class="ev d">field experiment</span> {#b3}

That sounds settled. But in 2023 a review put together 69 studies, 362 results and more than 40,000 people, and the average effect was 0.13 standard deviations (95% interval 0.01 to 0.25). Roughly: take one person at random from each group, and the chance that the one who saw $9.99 is keener to buy is {=ch8.g}% instead of 50%. After allowing for the fact that good news gets published, it shrinks further and sometimes can't be told from nothing. (On why that happens, see [[how-we-know-what-causes-what#ch6|chapter 6 of “How Do We Know What Causes What?”]]) The review also checked quality: .99 did not make things seem worse.

Why don't they agree? I can see three differences, all of them only possible reasons. Small experiments often ask whether you would buy, while sales data count what was bought. Some compare $9.99 with $10.00 and others with $9.50. And the goods and the people differ. There is no single number that holds for everything.

::: lab ch8-model
model.title: How much weight does the first digit carry?
model.how: The curve shows the profit at each price. Set “looking only at the first digit” to 0 and it is smooth. Raise it slowly: a cliff appears at every whole number, and the best price is drawn to .99.
ctl.t: Looking only at the first digit
ctl.e: How sensitive buyers are to price
ctl.c: Cost of each item
fixed: My settings: one seller; for each 1% rise in the felt price, sales fall by the percentage called “sensitivity”, 3 to begin with. The best price is found by trying every cent.
cv.aria: Profit against price, dropping at every whole number
cv.x: price on the tag ($)
cv.y: Profit (best = 100)
read.best: Best price
read.plain: Price if you ignore the first digit
read.gain: Extra profit from the best price
read.cent: One cent more than .99 feels like
say.nine: The first digit has drawn the best price to {p}.
say.plain: The first digit matters too little here; the best price stays at {p}.
:::

At the opening value of t, 0.2, going from $4.99 to $5.00 feels like {=ch8.cent} cents, which matches the “more than 20” above. The best price is then ${=ch8.best}, while a seller who ignored the first digit would charge ${=ch8.plain}. Notice the other half of the model. As you raise the cost, the best price sits still at .99 and then leaps to the next .99. That is one possible reason why many prices stay put for a long time and then move by a whole dollar.

The model gives everyone the same t. Most of the research is on prices in dollars; I did not find experiments of this size for the ¥9.9 prices common in China. {.take}

## Why do free trials and subscriptions keep charging you? {#ch9}

::: strings
toc: Free trials and subscriptions
:::

Part of the money in subscriptions comes from people who no longer use them and haven't cancelled. Experiments also show that many people see this coming and stay away. {.law}

You take out a monthly gym membership and picture yourself going three times a week. One study followed 7,752 members of three US health clubs. Those paying more than $70 a month went 4.3 times on average, which comes to over $17 a visit, when a ten-visit pass cost $10 a visit. For why we overrate our future selves, see [[why-we-choose-badly#ch2|present bias]]; for why doing nothing counts as saying yes, see [[why-we-choose-badly#ch3|defaults]].

**What is forgetting to cancel worth?** When a bank card is replaced, a subscription breaks and the number has to be typed in again. With data from a large payment network, researchers found far more people cancelling in exactly those months. From this they estimate that the everyday reluctance to cancel roughly doubles income on average at ten large subscription services. The services differ widely, from 14% more to over 200% more. <span class="ev c">estimated</span>

**So the harder it is to leave, the better for the seller? Not always.** A European newspaper offered more than a million readers one of two contracts at random: one renews itself, the other stops by itself. With the first, 35% fewer signed up, and after 20 months there were 23% fewer subscribers in all. <span class="ev d">field experiment</span> Many people know that they will forget, so they don't come in.

**How long should a trial be?** One software company gave new users 7, 14 or 30 days at random. Seven days for everyone brought about 5.6% more subscribers than 30, and on average they stayed longer. In long trials the last stretch often went unused. That is one company. <span class="ev d">field experiment</span>

**Do tricks on the page work?** In a large online experiment, mild tricks more than doubled sign-ups to a dubious service, and aggressive ones nearly quadrupled them, but the aggressive ones also made many people angry. That measures signing up, not cancelling.

::: diagram dg-exit keys=dg.exit
cap: Figure 10. One step in, five steps out (schematic; no particular company). Most of the new rules are about shortening the lower row.
aria: One step above: click to start. Five steps below: find the link, sign in, please-stay page, phone call, wait for confirmation
in: Start
in1: one click
out: Cancel
o1: find link
o2: sign in
o3: “stay!”
o4: phone
o5: wait
:::

What are the rules now? These were read on 23 December 2026, main points only: {#rulep}

- **China**: article 18 of the online trading measures, in force since 1 May 2021. Five days before an automatic renewal, the seller must give a conspicuous reminder; during the service there must be a simple way to cancel at any time. {#r1}
- **US, federal**: an appeals court threw out the Federal Trade Commission's “click to cancel” rule on procedural grounds on 8 July 2025. On 13 March 2026 the Commission began again by asking for comments; its page on the rule shows no new draft since. An older law on online shopping is still in use: on 25 September 2025 Amazon settled charges about its Prime membership with a $1 billion penalty and $1.5 billion in refunds. {#r2}
- **US, California**: what was ordered online must be cancellable online, a rule that is several years old. Contracts made or renewed since 1 July 2025 come with more duties, such as a yearly reminder. {#r3}
- **UK**: a new set of rules covers contracts made on or after 1 January 2027. They require reminders before renewals and before a trial ends, a way to leave online if you joined online, and a 14-day change of mind after a trial turns into a paid contract or a contract renews for a year or more. {#r4}
- **EU**: since 19 June 2026, online contracts need a “withdraw” button. It is for the legal change-of-mind period, not for ending a subscription that is running. A cancel button, and a second yes at the end of a trial, are in the Digital Fairness Act proposed on 11 November 2026, which is not yet law. {#r5}
- **Germany**: since 1 July 2022, long-running contracts made online must come with a cancel button. {#r6}

“Doubles” is an average from a model, and it holds the number of first sign-ups fixed. It leaves out those who never subscribed for fear of forgetting, and the newspaper experiment says they are not few. {.take}

## Do websites show different prices to different people? {#ch10}

::: strings
toc: Are you shown a personal price?
:::

It can be done, and people fear it. What has been measured is little: sometimes prices differ, but from outside it is hard to tell whether that is because of who you are. {.law}

Two people sit side by side, open the same shop, and see two prices. Is it because one has the dearer phone? It could be a random test, or the place, the time, the stock, or a member's voucher. To tell them apart, many people who differ in just one way would have to look at the same moment.

::: diagram dg-found keys=dg.found
cap: Figure 11. Feared and measured. On the left, what people say; on the right, what public studies can support so far. Schematic: the size of a box means nothing.
aria: Two columns: fears on the left, measured results on the right
h1: feared
h2: measured
a1: a price for each
b1: gaps in 6% of cases
a2: huge gaps
b2: median gap < 1.6%
a3: because it's you
b3: hard to see from outside
:::

**What has been measured:**

- A study published by the EU in 2018 sent people posing as different customers to 160 websites in eight countries. For identical products, prices differed in only 6% of situations, and the median gap was under 1.6%. A different order of products was more common: about six sites in ten changed what you see first. The authors ask for care with the price figures, because the technology moves fast and prices are often set by algorithms. {#m1}
- In September 2022 the Beijing Consumers Association reported on 18 platforms where a new and an old customer bought the same thing at the same time. In 27 of 63 tries they paid different amounts, mainly because their discounts differed in kind or size. That is a small number of tries, and it doesn't show how the discounts were handed out; I read the report as reprinted in the press. {#m5}
- In 2014 a group of computer scientists had more than 300 real people look at 16 sites, and on nine of them found something that varied by person: different prices or a different order. Travel sites did it more. {#m2}
- In January 2025 staff at the US Federal Trade Commission published early material on firms that set prices for shops. These firms hold data on location, browsing and purchases. The examples in it are hypothetical, and it doesn't say how much more anyone really paid. {#m3}
- In September 2025 more than 400 volunteers looked at the same shops on Instacart at the same time. Some items had several prices, up to 23% apart. The company said these were random tests that used no personal data, and it ended them on 22 December 2025. **Different prices at the same moment were real. That doesn't show that a price was fitted to a person.** {#m4}

**If it were really done, what would happen?** Dubé and Misra worked with a job site whose buyers are small firms. They first tried prices at random, then set prices by customer characteristics and checked the result in the field. <span class="ev d">field experiment</span> Compared with the best single price, expected profit rose a further 19%. Buyers as a group lost, yet more than 60% of them gained, because their price was below the single one. Another study simulated prices based on browsing history and got about 13% more profit; age, income and the like gave almost nothing, 0.25%. <span class="ev c">estimated</span>

**The rules are moving.** New York State requires sellers to say when an algorithm has used personal data to set a price. A ban in New York City became law on 12 December 2026 and takes effect a year later. The state legislature passed a ban as well, but the governor vetoed it on 19 December 2026. The EU's proposed Digital Fairness Act would forbid something narrower: using a profile to set a price that is likely to harm a buyer the seller knows to be a minor or vulnerable. China's rule is described in [[why-a-few-firms-win#ch1|chapter 1 of “Why Do a Few Companies End Up Owning Whole Markets?”]], and insurance in [[when-buyers-cant-see-quality#ch10|chapter 10 of “When Buyers Can't See Quality”]].

**What is not known:**

- How many prices today are really fitted to a person? I searched several times, in English and Chinese, and found no large measurement from the last two years. The EU's was done in 2017. {#o1}
- Is it more common in phone apps than on web pages? Apps are harder to look into. {#o2}
- Who gets a voucher and who doesn't has the same effect as a personal price, and is seldom counted. {#o3}
- When sellers' algorithms watch each other, do prices rise together? This essay did not look into that research. {#o4}

“Little has been measured” does not mean “it isn't there”. These studies are old, or look from outside, and the practice someone most wants to hide is the hardest to measure. {.take}

## How can a small seller find the right price? {#ch11}

::: strings
toc: Finding a price without data
:::

Ask people what they would pay and the answers come out too high. A real price tag is the most trustworthy. But with few visitors, you mostly can't tell which of two prices is better. {.law}

You have made a small tool and don't know whether to charge $10 or $12. These are the methods that have been tested, each closer to a real sale than the one before.

::: diagram dg-ladder keys=dg.ladder
cap: Figure 12. Four ways to ask (schematic). The lower you go, the more the answer costs the person who gives it.
aria: Four steps: ask directly; choose among offers; a random price; a real price tag
s1: ask: what would you pay?
s2: choose among several offers
s3: name a sum, draw a price
s4: a real price: who buys?
free: just talk
real: real money
:::

- **Ask.** Over 77 studies, people said on average 21% more than they really paid. Having them choose among several offers sounds smarter, but in this review it overshot by more. {#w1}
- **Draw a price at random.** Ask for the most a person would pay, then draw a price. If it is no higher than their figure, they buy at the drawn price. This way nobody gains by saying too much or too little. It isn't perfect: when water filters were sold like this in Ghana, 10 to 18 percentage points fewer people bought than at a plain price, and the gap was largest among people who dislike risk. {#w2}
- **Put up a real price.** The most trustworthy, and the slowest. {#w3}

There is some comfort: one study set four methods against real purchases and found that, although stated sums run high, they can still point to the right price.

Suppose you can use two prices at once, each seen by a few hundred people. Can you trust the result?

::: lab ch11-model
model.title: Two prices: which is really better?
model.how: The first four sliders are a truth that only you know: how many people would buy at each price. Then decide how many people see each. The curve is the chance that the one that looks better is better. Start with 200, then drag to the right.
ctl.p1: Price A
ctl.p2: Price B
ctl.a1: A: share who would buy
ctl.a2: B: share who would buy
ctl.n: People shown each price
fixed: My settings: people are split at random and don't affect each other; what is compared is money taken in, before costs. The chances are exact (binomial); the number needed uses the normal approximation.
cv.aria: Chance of choosing right against people per price, rising slowly from one half
cv.x: people per price
cv.y: Chance of choosing right
read.e1: A: truly takes in per 100
read.e2: B: truly takes in per 100
read.win: Chance of choosing right
read.need: For 95% right, each side needs
need.inf: they are equal
say.weak: Only a {w} chance of choosing right, not much better than tossing a coin.
say.mid: A {w} chance of choosing right, which leaves {l} for being misled or seeing a draw.
say.good: A {w} chance of choosing right.
say.same: The two prices really take in the same, so either will do.
say.level: B breaks even with A if {b} of people buy.
:::

In the opening truth, 5% buy at $10 and 4.6% at $12, so $12 really takes in a tenth more. Yet with 200 people on each side the chance of choosing right is {=ch11.w200}%, and with 1,000 it is only {=ch11.w1000}%. For 95% each side needs about {=ch11.need} people. **A shop with few visitors learns little by comparing two similar prices.** Prices far apart, such as $10 and $20, are easier to tell apart.

Learning while you sell, by sending more and more people to whichever looks better, is [[bandit-arms|the bandit problem]]. Why the split must be random is in [[how-we-know-what-causes-what#ch2|chapter 2 of “How Do We Know What Causes What?”]] And remember chapter 6: showing people different prices at the same moment can itself feel unfair, and in some places there are rules about it. I found no experiment that compared these methods in very small shops, so I can't say which is the best use of effort.

And as a buyer, what can you notice? These go only as far as the evidence does: {#buyp}

{.qs}
- **Look for the plan you will use.** Decide what you need before you look at the three boxes. The middle one isn't always better, or always worse (chapter 4). {#q1}
- **Compare a bundle with the one thing you want.** Don't compare it with the “total value”, which includes things you would never have bought (chapter 5). {#q2}
- **Read .99 as the next whole number.** It takes no effort and offsets that small error (chapter 8). {#q3}
- **On the day a trial starts, decide whether you will keep it.** Put the end date in your calendar. If you do want it, you can sign up again (chapter 9). {#q4}
- **If you see two prices, check the simple reasons first.** Time, place, membership, a random test. You can sign out and look again; but seeing the same price doesn't prove there is no personal pricing (chapter 10). {#q5}
- **In day-to-day ticket prices, luck plays a large part.** If you know you have to go, waiting is a bet (chapters 6 and 7). {#q6}

In one sentence: a price is a seller's guess at what you would pay. Versions, bundles, moving prices and $9.99 are ways to guess better; some of them work well, and some are only well known. {#sum .sum}

The model compares two prices and only the first purchase. People who came for a low price may stay longer, or may send more back, and a short test can't see either. {.take}

::: footer
**Sources.** Euro-area surveys: Fabiani et al., ECB Working Paper 535 (2005). Chains: DellaVigna and Gentzkow (QJE 2019). Elasticity: Bijmolt et al. (JMR 2005). Versions: Dupuit, De l'influence des péages (1849, read in French in an Italian reprint; the English wording is Ekelund's, as quoted by Varian); Varian, Versioning Information Goods (the printer, after Deneckere and McAfee 1996). Decoys: Huber et al. (1982, 2014); Yang and Lynn (JMR 2014); Frederick et al. (JMR 2014); Wu and Cosguner (Marketing Science 2020). Middle options: Neumann et al. (2016). Anchors: Li et al. (2021); Fudenberg et al. (2012); Jung et al. (JMR 2016). Bundles: Stigler (1963, figures from his Econlib biography); Kenney and Klein (1983); Adams and Yellen (1976); Chu et al. (AER 2011); Crawford and Yurukoglu (AER 2012). Moving prices: Gallego and van Ryzin (Management Science 1994); Williams (Econometrica 2022); Hortaçsu et al. (QJE 2024); Huang (Airbnb, working paper); Kahneman et al. (AER 1986). Price endings: Schindler and Kibarian (1996); Anderson and Simester (2003, read as an abstract and in their review of 2008); Troll et al. (2023); List et al. (REStud 2023); Strulov-Shlain (REStud 2023). Subscriptions: DellaVigna and Malmendier (AER 2006); Einav et al. (AER 2025); Miller et al. (working paper); Yoganarasimhan et al. (2023); Luguri and Strahilevitz (2021). Personal prices: European Commission (2018); Beijing Consumers Association (2022); Hannak et al. (IMC 2014); Dubé and Misra (JPE 2023); Shiller (2020). Willingness to pay: Schmidt and Bijmolt (2019); Becker et al. (1964); Berry et al. (JPE 2020); Miller et al. (JMR 2011). Some papers were read only as abstracts. Those that carry a main claim are the ones on chain-store prices, brand elasticities, Yang and Lynn's 91 attempts, the 142 results on middle options, the repeat of the anchoring experiment, the review of $9.99, the first digit in US shops, pricing by number of items, cable television, tricks on web pages, the gap between stated and real payments, and two studies of personal prices (the job site and browsing history). BRIEF.md lists every source, with links, and the sources for the laws.

**Models.** Chapter 3: every menu of whole prices from 1 to 60 is tried. Chapter 5: 10 × 10 kinds of customer, every price tried. Chapter 7: solved backwards from the deadline; with steady demand it agrees with the formula and table 1 of the 1994 paper. Chapter 8: the felt-price formula, tried cent by cent. Chapter 11: exact binomial sums. The settings are mine. Written with Claude Code (claude-opus-5-6); no human expert has reviewed it. For information only, not legal or business advice.
:::

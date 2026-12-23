---
lang: en
title: Minimum Viable Products and A/B Tests: How to Tell If Anyone Wants Your Idea · A Hands-on Essay
desc: Everyone says they'd buy it, so why does nobody pay? What interviews, landing pages, pre-orders and A/B tests can tell you, and how many people you need.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.usd: ${v}
u.x: {v}×
u.people: {v}
u.ideas: {v}
u.looks: {v}
:::

# Minimum Viable Products and A/B Tests: How to Tell If Anyone Wants Your Idea {#hero}

::: strings
kicker: Economics & Money · Markets · A hands-on essay
:::

Everyone says, “Sure, I'd buy that.”<br>So why does nobody pay once it exists? {.sub}

Because saying it costs nothing, and the people you ask would rather not disappoint you. **To find out whether anyone wants something, look at what they will give up for it: money, time, or the trouble they have already gone to.** Across 77 studies, the prices people named were on average 21% higher than what they would really pay. In an earlier review, a few results were several times too high. A “minimum viable product” is something just complete enough to test an idea, built before you decide whether to make the whole thing. It can bring you bad news sooner. It cannot promise that good news is true. With few people, luck can pass for demand, and if you check the results every day, two identical pages will often produce a “winner”. This essay covers what each kind of test can tell you, how many people it takes, and what happened to founders who were taught these methods in randomised trials. {.lead}

This essay was written by AI. The neighbour with the vegetable boxes is invented, every model is simplified, and each one says which numbers I chose. The subject is how to read evidence. It is not business, investment or legal advice, and following it does not promise success. Averages in the studies describe groups of people, not your particular idea. {.note}

## Why do people say they'll buy and then not buy? {#ch1}

::: strings
toc: Saying yes and paying
:::

Naming a price costs nothing, so named prices tend to run high. How high depends on what is being sold and how you ask. {.law}

A neighbour wants to sell vegetable boxes: one a week, from nearby farms, collected at the end of the street. They ask around. “Would you buy one for $60?” Plenty of people nod. In the first week of sales, far fewer turn up.

Nobody set out to lie. When they answered, $60 was just a number. When it came to paying, $60 was dinner out. Researchers call the gap between what people say they would pay and what they do pay **hypothetical bias**.

From here on, important figures carry a small label saying where they come from.

{.tags}
- <span class="ev d">Randomised trial</span> People were put into groups at random and compared, the best evidence that the method made the difference. {#t1}
- <span class="ev l">Review</span> Many studies looked at together. {#t2}
- <span class="ev s">Single study</span> One paper, which may hold only for the people it studied. {#t3}
- <span class="ev c">Official statistics</span> Counts made by a government agency. {#t4}
- <span class="ev t">Company account</span> What a company or founder says about itself, hard for outsiders to check. {#t5}

In 2019, Schmidt and Bijmolt pooled 77 studies and found that hypothetical prices averaged 21% above real ones. The gap was wider for expensive things and for goods people make a special effort to choose.<span class="ev l">Review</span> An earlier review by Murphy and colleagues covered 83 results from 28 studies, some valuing ordinary goods and some public ones. They divided the stated value by the real one. The median ratio was 1.35, but the mean was 2.60 and the largest was 25.<span class="ev l">Review</span>

::: diagram dg-stated keys=dg.stated
cap: Figure 1. Stated prices when the price really paid is set to 100. Bars are to scale. The two reviews cover different studies, so do not subtract one from the other.
aria: Bar chart: price really paid 100, mean in the 2019 review 121, median in the 2005 review 135, mean in the 2005 review 260
a: Price really paid
b: Price stated, 2019 review, mean
c: Price stated, 2005 review, median
d: Price stated, 2005 review, mean
:::

The mean is so far from the median because a few results were wildly off. The ten largest ratios averaged more than 10, while the other 73 averaged about 1.5. That is why a fixed rule such as “knock 20% off whatever they say” is unreliable: you don't know which kind of case yours is.

::: lab ch1-model
model.title: What happens if you price from a survey?
model.how: There are 100 people. Their true limits are spread evenly from $0 to $100, and each box costs $20 to supply. I chose those numbers. Set how far people overstate and how much they differ, then see what price the survey recommends and what that price would really earn.
btn.mild: 21% too high on average
btn.mid: Middle person 35% too high
btn.skew: A few exaggerate wildly
ctl.m: Middle person: stated ÷ real
ctl.s: How much people differ
ctl.p: Your price
s.none: all alike
s.some: somewhat
s.wide: a lot
cv.aria: Line chart: price along the bottom, share of people willing to buy up the side. The gold line for people who say they would buy runs above the blue line for people who really would, or trails a long tail beyond it
cv.x: Price ($)
cv.y: Willing to buy (%)
cv.said: Say they would
cv.paid: Really would
read.said: Say they'd buy at this price
read.paid: Really would at this price
read.mean: Average: stated ÷ real
read.at: Price the survey recommends
read.hoped: Profit the survey promises
read.real: Real profit at that price
say.fine: People do what they say, so the survey's {at} is the best price.
say.mild: The survey recommends {at}; the best price is really {best}. Following it costs you {lost} of the profit, so <em>the price is not far wrong</em>. But the survey promises {over} more than you would really earn, so <em>the forecast is</em>.
say.bad: The survey recommends {at}; the best price is really {best}. Following it <em>loses {lost} of the profit</em>.
say.none: The survey recommends {at}, a price at which <em>nobody at all would buy</em>. A few wild answers have dragged the whole curve to the right.
:::

When everyone overstates by the same 21%, the survey recommends ${=ch1.at} and the best price is really ${=ch1.best}. Following the survey costs only {=ch1.lost}% of the profit, yet the profit it promises is {=ch1.over}% more than you would earn. Inflated answers can still point to roughly the right price while badly overstating sales. Miller and colleagues raised the same possibility in 2011 after comparing several ways of asking: biased answers may still lead to the right pricing decision.<span class="ev s">Single study</span> Now press “A few exaggerate wildly”, and that comfort disappears.

The model assumes everyone overstates in the same general way. Real people don't. Some go high, some go low, and some are just haggling. The only solid comparison is to have some of them actually pay. Once you know the most people would pay, choosing the price is the subject of [[how-prices-are-chosen#ch1|How Do Companies Set Prices?, chapter 1]]. {.take}

## What should you ask in a customer interview, and can you trust your friends? {#ch2}

::: strings
toc: Polite answers
:::

People look after the feelings of whoever is asking. “Do you like it?” mostly collects politeness. “What did you do last time?” collects a few facts. {.law}

Serve guests a dish you cooked, ask if it's good, and they will say yes. To find out if it really is, see who takes a second helping.

This politeness has been measured. In 2012, Dell and colleagues showed 200 men in Bangalore, India, a video on each of two phones. The videos were identical, but the interviewer said she was working to improve the player on one of the phones. Of the 144 who preferred one, 2.5 times as many chose the interviewer's as chose the other. When a foreigner with a translator asked rickshaw drivers, it was 5 times. When a local interviewer asked local students, the bias was too small to tell from chance.<span class="ev s">Single study</span> These were students and rickshaw drivers in one city, in groups of 50, of whom only 28 to 44 stated a preference, so the ratios won't carry over to other places. The direction is worth remembering, though: **the same thing is more likeable because it is yours.**

Don't assume the effect is this large everywhere. In 2018, de Quidt and colleagues took 11 standard economics experiments and deliberately told participants what the researchers hoped to see. Answers did move, but the range averaged only about 0.13 standard deviations, and the authors judged that such effects are probably modest in typical experiments.<span class="ev s">Single study</span> Pressure may be small in an anonymous task and much larger when someone is looking you in the eye.

So is “I plan to buy one” worthless? No. In late 1989, a survey asked 1,000 households whether they planned to buy a car within the next year.

::: diagram dg-car keys=dg.car
cap: Figure 2. The 95 households that said they would buy a car within a year, one dot each. The 42 in gold did. So did 9 of the 905 that said they would not.
aria: Dot chart: 95 dots, 42 of them gold, for households that said they would buy a car and did
h: 95 households said they would buy
y: 42 did (44%)
n: 53 did not
o: Of 905 that said no, 9 bought (1%)
:::

Of those who said yes, 44% bought. Of those who said no, 1% did. So a stated plan carries real information about who is more likely to buy. It makes a poor sales forecast, though: 95 households said yes, but even counting the 9 who bought without planning to, only 51 bought. The forecast is nearly double.<span class="ev s">Single study</span> And everyone already knows what a car is. Morwitz and colleagues compared many sets of data and found that intentions predict better for existing products, for durable goods and for purchases coming soon, and less well for new products. (I opened neither this paper nor its abstract and know it only from a search summary.)<span class="ev l">Review</span> Your new idea is on the wrong side of that list. There is another catch: being asked makes people more likely to act on their answer, so how well a survey predicts for the people it questioned overstates how well it predicts for everyone else.<span class="ev s">Single study</span>

::: diagram dg-ladder keys=dg.ladder
cap: Figure 3. Four ways to ask about the same thing. Each step down costs the person more, and is harder to answer out of kindness. The order comes from reasoning, not measurement.
aria: Diagram: four boxes from top to bottom, would you buy it, what did you do last time, what did it cost in money and time, and will you pay a deposit now
a: “Would you buy this?”
b: “What did you do last time?”
c: “How much money and time did it take?”
d: “Pay a deposit now, collect on Saturday?”
la: costs a nod
lb: needs a real memory
lc: needs actual numbers
ld: needs money
:::

Instead of “Would you buy a vegetable box?”, our neighbour could ask: “Where did you buy last week's vegetables? Have you ever gone out of your way for fresher ones? Have you tried something like this before, and why did you stop?” If nobody has ever gone to any trouble over it, that is a clue. The problem may not be big enough to pay to solve.

“Ask about the past, not the future” is standard advice in books on interviewing. The reasoning is sound, but I found no experiment that compared the two kinds of question and checked which predicted sales better. People also misremember. It's a good habit, not a proven law. Asking only the people who will say yes is another way to fool yourself; see [[why-we-believe-wrong-things#ch1|Confirmation Bias and the Dunning–Kruger Effect, chapter 1]]. {.take}

## Twenty people looked and nobody bought. What does that tell you? {#ch3}

::: strings
toc: When numbers are tiny
:::

No buyers does not mean no demand. If none of n people buy, the true share could still be as high as about 3/n. {.law}

You cast a net into a pond 20 times and catch nothing. The pond may be empty, or it may hold a few fish. The one thing you can rule out is a pond so full that nearly every cast would catch something.

There is an easy rule for this, the **rule of three**: if none of n people buy, the upper limit on the true share, at the 95% confidence level, is about 3 divided by n. For 20 people the rule gives 15%, and the exact figure is {=ch3.z20}%. For 30 people it gives 10%, and the exact figure is {=ch3.z30}%. In 1983, Hanley and Lippman-Hand wrote a short paper about it called “If nothing goes wrong, is everything all right?” They were writing about harm in medicine, but the arithmetic is the same.

::: lab ch3-model
model.title: A few came, a few bought
model.how: Set how many people looked and how many bought, and see where the true share could lie (95% interval, exact binomial). Then set “Suppose the true share is” to see how often a result this poor would turn up. I chose the starting numbers.
ctl.n: People who looked
ctl.k: People who bought
ctl.r: Suppose the true share is
cv.aria: Bar chart: number of buyers along the bottom, chance up the side, with red bars for results as low as yours or lower
cv.x: Buyers among this many people
cv.y: Chance (%)
read.rate: Share you saw
read.range: True share could be
read.few: Chance of so few, if so
say.zero: Nobody bought. The true share could still be as high as {hi}, the top of the two-sided 95% interval (the one-sided limit is {top}; the rule of three says {rule}). If the true share were {r}, this would happen <em>{few}</em> of the time.
say.common: You saw {rate}, but the true share could be anywhere from <em>{lo} to {hi}</em>. If it were {r}, a result this low or lower would happen {few} of the time, which is <em>not unusual</em>.
say.rare: You saw {rate}. If the true share were {r}, a result this low or lower would happen only <em>{few}</em> of the time, so {r} looks <em>too optimistic</em>.
:::

Suppose 5% of passers-by really would buy a vegetable box, which would be respectable. After 30 people, there is still a {=ch3.miss}% chance of not one sale. Or suppose 3 of 30 buy. That looks like 10%, but the true share could be anywhere from {=ch3.lo}% to {=ch3.hi}%. Ordering stock on that basis is close to guessing. There are more examples in [[numbers-lie#c2|the section on small samples]], and [[statistical-inference#step1|confidence intervals]] explains where these ranges come from.

The 95% describes the method, not this one result. Draw samples over and over, work out the interval the same way each time, and at least 95% of the intervals will contain the true share. It does not mean “there is a 95% chance that the true share is in here”. To say that, you would also need to know how many ideas like this one succeed, which is the subject of Chapter 5.

What are five interviews good for, then? They can't measure a share. They can show that something exists.

::: diagram dg-heard keys=dg.heard
cap: Figure 4. The chance of hearing a view at least once when you talk to 5 people chosen at random. Bars are to scale, from the formula 1−(1−p)⁵.
aria: Bar chart: if 5% of people hold the view, the chance of hearing it is 23%; if 10% do, 41%; if 20% do, 67%; if 50% do, 97%
a: 5% of people think so
b: 10% of people think so
c: 20% of people think so
d: 50% of people think so
:::

You will almost certainly hear a complaint shared by half of all people. One shared by a tenth of them, you will probably miss. Talk to 12 people and the chance of hearing that rarer one reaches {=ch3.h12}%. In 2006, Guest and colleagues analysed 60 interviews from two West African countries and found that nearly all the themes had appeared in the first 12, although the people interviewed were much alike.<span class="ev s">Single study</span>

The well-known advice that “five users are enough” is about something else. Nielsen estimated that one person runs into about 31% of the problems in an interface on average, so five people together uncover about 85%. That finds **faults**. It does not measure **demand**. Five people can all use a thing smoothly without one of them being willing to pay for it. Even if all five say they would buy, the 95% interval for the true share still runs from {=ch3.five}% to 100%, and that is before allowing for politeness.

All these sums assume the people were a random sample. If the 20 were all friends, or all came from one online group, even the most precise interval describes only that group. {.take}

## What do landing pages, fake doors and pre-orders really measure? {#ch4}

::: strings
toc: The painted door
:::

Each time you ask for a little more, fewer people stay and the signal gets better. A click is curiosity. Paying comes close to wanting. Coming back means it was worth having. {.law}

A restaurant is thinking about a new dish. It puts the dish on the menu first, tells anyone who orders it that it has sold out, and counts the orders. (Saying “sold out” is common, but it isn't true. There is a better way, later in this chapter.) That is a **fake door test**: a door painted on a wall, with no room behind it yet. Online, the door is a page describing the product (a landing page) or a button that doesn't do anything yet, and you count the clicks.

::: diagram dg-door keys=dg.door
cap: Figure 5. The same people, going further in step by step. Widths are illustrative, not to scale. How many are left at each step varies enormously, and I found no reliable general figures.
aria: Diagram: five boxes narrowing from top to bottom, see it, click, leave contact details, pay, buy again, with what each step tells you on the right
s1: See it
s2: Click
s3: Leave an email
s4: Pay
s5: Buy again
l1: you can reach people
l2: the pitch is intriguing
l3: happy to hear more
l4: believe it's worth it
l5: used it, still want it
:::

The strength of the method is that it watches what people do instead of listening to what they say. But a fake door can mislead you in both directions.

{.tags}
- **False “they want it”.** People clicked out of curiosity or by accident. The visitors were friends and people in the trade. The advert brought in the keenest few first. The page promised something better than you can make. {#f1}
- **False “nobody wants it”.** The page was unclear. The visitors were never going to need it. People hesitate to pay a name they don't know. Some things have to be tried before anyone sees the point, and one sentence can't show that. {#f2}
- **Not tested at all.** Whether the finished thing works for people, whether buyers come back, and whether it can make money. {#f3}

A refundable deposit sits in between: weightier than an email address, lighter than a purchase, because changing your mind is free. A full pre-order is the strongest signal, but it is also a promise. Mollick studied more than 48,000 projects on the crowdfunding site Kickstarter and found that over three quarters of the funded ones delivered late. In a later survey of 47,188 backers, he estimated that about 9% of projects never delivered.<span class="ev s">Single study</span> Pre-orders show that people will pay up front. They don't show that you can build it.

The last step is the closest to what people call **product-market fit**. The term has no agreed definition. Roughly, it means that some group of people really needs the thing, keeps using it, and comes looking for it. So it can only be seen once the thing exists and people have used it for a while. A landing page can't measure it.

There's one more thing that shouldn't be skipped: a fake door lets people believe something exists. Imagine you were the one who pushed it. A few rules help:

{.tags}
- Tell the truth the moment they click: “We haven't built this yet. We're finding out whether anyone wants it.” Don't pretend it has sold out. {#h1}
- If the thing doesn't exist, don't take money. If you do take it, say first when you will deliver and how refunds work if you can't, and then do that. {#h2}
- Keep only the information you need, and say what it is for. {#h3}
- Don't put up fake doors around health, safety or urgent need of money. Some people arrive with a real problem. {#h4}

These rules are this essay's own position, not a statement of the law. Taking payments and collecting personal data are regulated in most places, and you would need to look that up separately.

Fake doors are used widely, yet I found no published controlled study showing how well click rates predict later sales. Nor could I find a source for the “anything over x% is worth building” figures that circulate online, so none of them appear here. Where the visitors come from changes the result too: for search see [[how-search-engines-rank-pages#ch1|How Search Engines Rank Pages, chapter 1]], and for adverts [[how-online-ads-pay-a-page#ch5|How Ad Auctions Work, chapter 5]]. {.take}

## If the test says yes, how likely is it to be right? {#ch5}

::: strings
toc: Passing is not proof
:::

When good ideas are rare to begin with, many of the ideas that pass a test passed by luck. {.law}

When an airport metal detector goes off, it is usually a belt buckle, not a weapon. The machine isn't broken; hardly anyone was carrying a weapon in the first place. Testing an idea works the same way. The first question is how many ideas of this kind turn out to be wanted.

::: diagram dg-tree keys=dg.tree
cap: Figure 6. 1,000 ideas take the same test. Suppose 100 of them are really wanted. The test: show each to 200 people and pass it if at least 4 buy. Counts come from the model below. Not to scale.
aria: Diagram: 1,000 ideas split into 100 wanted and 900 not wanted; 85 and 128 of them pass the test; of the 213 that pass, 40% are really wanted
all: 1,000 ideas
yes: 100 are wanted
no: 900 are not
py: 85 pass
pn: 128 also pass
out: 213 pass, and 40% of them are wanted
:::

::: lab ch5-model
model.title: Of the ideas that pass, how many are real?
model.how: “Wanted” here means 3% of people would buy, and “not wanted” means only 1% would. I chose those two numbers and all the starting settings. Set the share of good ideas, how many people see each one, and how many must buy for it to pass.
ctl.b: Ideas wanted to begin with
ctl.n: People shown each idea
ctl.k: Buyers needed to pass
bars.title: What becomes of 1,000 ideas
bar.a: Pass, wanted
bar.b: Pass, not wanted
bar.c: Fail, but wanted
bar.d: Fail, not wanted
read.pass: Wanted, given a pass
read.fail: Wanted, given a fail
read.hit: Good ideas that pass
read.slip: Bad ideas that slip by
say.half: Of the ideas that pass, only <em>{p}</em> are really wanted, so a pass is <em>more likely luck</em>. Of those that fail, {f} were wanted after all.
say.more: Of the ideas that pass, <em>{p}</em> are really wanted. Of those that fail, {f} were wanted after all.
say.none: The bar is so high that almost nothing passes, so the test tells you nothing.
:::

At the starting settings, {=ch5.hit}% of good ideas pass, and so do {=ch5.slip}% of bad ones. After a pass, the chance that an idea is really wanted goes from 10% to {=ch5.pass}%, which is a big step and still less than half. Ask for 6 buyers instead and it rises to {=ch5.pass6}%, but then only {=ch5.hit6}% of good ideas get through. To do well on both counts, you need more people. The arithmetic is the same as for [[bayes-diagnostics#step3|a positive medical test]], and [[bayes-updating#step1|Bayesian updating]] works through it step by step. “Positive” results in science need the same discount: see [[how-we-know-what-causes-what#ch6|the chapter on power and replication]].

So how many real ideas are good ones? There is no single figure. Each of these defines “good” in its own way:

{.tags}
- Of the changes tested at Microsoft, only about a third improved the measure they were meant to improve, and at Bing it was fewer. This was before 2013, with professional teams changing mature products.<span class="ev t">Company account</span> {#b1}
- In 2,766 experiments on one website-testing platform, about 70% of the effects were really zero. Among results “significant” at the 5% level, 18% to 25% were false.<span class="ev s">Single study</span> {#b2}
- Of 1,091 inventions assessed by a Canadian agency, only 7% to 9% reached the market. Of the 75 that did, 60% lost money.<span class="ev s">Single study</span> {#b3}

What do founders themselves expect? A survey published in 1988 asked 2,994 people who had recently started or bought a business. 81% put their own chance of success at 7 in 10 or better, and 33% put it at 10 in 10. For businesses like theirs, only 39% said 7 in 10 or better.<span class="ev s">Single study</span> [[why-we-choose-badly#ch5|The chapter on overconfidence]] covers gaps like this.

Can experts guess better? McKenzie and Sansone followed 2,506 firms from a large business plan competition in Nigeria. The judges' scores had no clear relation to survival, jobs, sales or profits three years later, and machine learning did little better.<span class="ev s">Single study</span> These applicants had already reached the final stages. So the study doesn't show that judges can't tell good from bad, only that it is hard to rank people who have already passed several rounds.

The model has only “wanted” and “not wanted”, while real ideas come in degrees. It also assumes that the people in the test resemble your future customers, and Chapter 4 showed how often that fails. Starting from how similar cases turned out also works for guessing how long a project takes; see [[why-projects-run-late#ch9|Why Projects Run Late, chapter 9]]. {.take}

## How many people does an A/B test need, and can you stop early? {#ch6}

::: strings
toc: How many, and no peeking
:::

The smaller the difference, the more people you need, and the number climbs fast. Every extra look is another chance for luck to fool you, and stopping at the first “win” fools you most. {.law}

“Ten coin tosses, and I win if it's mostly heads.” Fair enough. Change it to “we keep tossing until I'm ahead” and you will win almost every time. The coin is the same. What changed is when you stop.

Take the numbers first. In an **A/B test**, visitors are split at random, half seeing the old page and half the new one. Suppose 2.0% of people buy from the old page and you want to be able to detect 2.5%. By the usual standards (5% false alarms, and an 80% chance of catching a real difference), you need about {=ch6.need} people on each side, nearly 28,000 in all. If the new page were twice as good, at 4.0%, about {=ch6.need4} a side would do. A small business rarely has tens of thousands of visitors to spare, so all it can detect is a very large difference. The formula and the reasoning are in [[hypothesis-testing#step4|the lesson on sample size]].

Now for peeking.

::: lab ch6-model
model.title: Look every day, stop when you win
model.how: The old page sells to 2.0% of people. Each line is one test, and its height shows how “significant” the difference between the pages looks. Once a line crosses a dashed line, somebody announces a result. Tests that cross are in red or gold, with a dot where they stop. The percentages come from an exact recursion and the lines are drawn at random. I chose the settings.
diff.lbl: The new page is really
diff.same: no different
diff.up: a bit better (2.5%)
ctl.n: People on each side
ctl.l: Number of looks
btn.go: Draw 20 more tests
cv.aria: Line chart: 20 wandering lines, with progress through the test along the bottom and significance up the side; two dashed lines mark where a result is announced, and some lines cross them along the way
cv.x: Progress through the test (%)
cv.y: How significant (z)
cv.line: Line for “there is a difference”
read.once: Difference announced, one look at the end
read.many: Difference announced, stopping when seen
read.pic: Lines that crossed in the picture
say.same: There is really no difference. With one look at the end, false alarms are {once}. Look {l} times and stop when you like what you see, and they become <em>{many}</em>.
say.one: There is really no difference. With a single look, false alarms are <em>{once}</em>, the price agreed in advance.
say.up: The new page really is a bit better. One look at the end has a {once} chance of seeing it; to see it reliably you need about {need} people a side. Stopping when you see it seems to catch more ({many}), but <em>it would announce good news just as readily when there was none</em>.
:::

With no real difference, one look gives 5% false alarms, 10 looks give {=ch6.l10}% and 20 looks give {=ch6.l20}%. This isn't a new discovery. In 1974 McPherson worked out that ten looks bring false alarms to nearly 20%. He was writing about clinical trials.

::: diagram dg-looks keys=dg.looks
cap: Figure 7. The chance of a false alarm when the pages are identical and you stop at the first “significant” result. Bars are to scale, computed by recursion.
aria: Bar chart: 1 look 5% false alarms, 5 looks 14%, 10 looks 19%, 20 looks 25%, 40 looks 30%
a: 1 look
b: 5 looks
c: 10 looks
d: 20 looks
e: 40 looks
:::

Stopping early does a second kind of damage. Even when the difference is real, stopping at its best-looking moment tends to exaggerate it.

There are three remedies, and all must be agreed beforehand. The simplest is to fix the number of people and look once you reach it. If you must look along the way, raise the bar each time: with ten looks, testing each at about 1.07% instead of 5% brings the overall false alarm rate back to 5%. The third is to use methods designed for continuous watching, which some testing platforms already do; Johari and colleagues explained the idea in 2017, describing the method used by one such platform, Optimizely.<span class="ev s">Single study</span> If a page is broken or someone is being harmed, stop at once, of course. That isn't deciding a winner.

The 5% and 80% here are conventions, not laws of nature. If mistakes are cheap and easy to undo, you can loosen them, as long as you accept that you will be wrong more often. Give chance enough tries and something striking will turn up; see [[why-probability-fools-us#ch8|Why Probability Fools Us, chapter 8]]. {.take}

## With few visitors, should you test many ideas or one idea well? {#ch7}

::: strings
toc: Many ideas or one
:::

If ideas are all much alike, test a few of them well. If now and then one is exceptional, test more of them, even roughly. All this assumes that the average new idea does slight harm. {.law}

You have a day to find somewhere to eat. If every place in town is about the same, comparing two or three is enough. If one tucked-away kitchen is astonishing, walk more streets and take a single bite at each.

::: diagram dg-split keys=dg.split
cap: Figure 8. The same number of visitors, divided two ways. Illustrative, not to scale.
aria: Diagram: one large box holding all the visitors for a single idea, above ten small boxes dividing them among ten ideas
a: One idea: a clear view
b: Ten ideas: each one blurry
c: but ten chances to hit something special
:::

::: lab ch7-model
model.title: Share the same visitors among several ideas
model.how: Each idea's true effect is random. On average it lowers the share who buy by 0.2 percentage points, and nearly all effects are smaller than 1 point either way. You split visitors evenly, look at each result, and keep only the ideas that seem to help. The curve is the average total gain from all of them, as a share of what the best split would give. I chose that average, the size of the effects and the 5% share who buy now. The text below the lab shows what happens when the average changes.
v.lbl: Visitors in all
v.a: 5,000
v.b: 10,000
v.c: 20,000
tail.lbl: Exceptional ideas
tail.t0: almost never
tail.t5: occasionally
tail.t3: sometimes, and huge
ctl.k: Number of ideas
cv.aria: Line chart: number of ideas along the bottom on a log scale, share of the greatest gain up the side; the curve peaks in the middle, and the peak moves right as exceptional ideas become more common
cv.x: Number of ideas (log scale)
cv.y: Share of the best split (%)
cv.top: best
read.each: Visitors per idea
read.share: Share of greatest gain
read.best: Best number of ideas
say.few: You are spread <em>too thin</em>: with only {each} people per idea, you can't tell good from bad. The best split is about {k}.
say.many: You are testing <em>too few</em> and missing the exceptional ones. The best split is about {k}.
say.near: Close to the best split, which is about {k}.
:::

With 20,000 people and almost no exceptional ideas, the best number to test is about {=ch7.k0}. Spread them over 100 and you get only {=ch7.over}% of the greatest gain. Switch to “sometimes, and huge” and the best number becomes about {=ch7.k3}; stay at 10 and you get only {=ch7.under}%. With fewer people, the best number of ideas falls too.

A lot depends on the average idea being slightly bad, as a few other values show. Keep 20,000 people and almost no exceptional ideas. If the average idea lowers sales by 0.4 points, the best number is about {=ch7.a4}. At 0.2 points it is about {=ch7.k0}, and at 0.1 about {=ch7.a1}. If the average idea does neither good nor harm, the best number climbs to {=ch7.a0}, the most this model tries: you can always drop the bad ones, so every extra idea is a free ticket. With “sometimes, and huge”, the first three become {=ch7.f4}, {=ch7.k3} and {=ch7.f1} (the limit again). So “exceptional ideas mean you should test more” shows up only when the average idea is somewhat bad, and the exact number depends on your guess about that average.

In 2020, Azevedo and colleagues worked this out using 1,450 experiments at Bing. The tail there is very fat: the best 2% of ideas account for about 75% of the gains. They estimated that testing 20% more ideas on the same users would raise the output by 17%, provided the extra ideas are as good as the others and cost nothing more.<span class="ev s">Single study</span> But the average Bing experiment had nearly 20 million people in it, so “roughly” is relative.

If results arrive quickly, you can also adjust as you go, gradually sending more people to whatever looks better: see [[bandit-arms|multi-armed bandits]].

The model assumes you already know roughly how good and bad ideas are spread, which in reality is hard to know. It also assumes that ideas are free, that you never run out of them, and that the average one is slightly bad. In reality, building one more idea often costs far more than finding another hundred people. If the average idea isn't bad, the model says the more the better, and the real limit becomes your time. Testing many at once also produces more lucky “winners”: see [[numbers-lie#c4|multiple comparisons]]. {.take}

## Do nine in ten start-ups fail, and who is missing from the success stories? {#ch8}

::: strings
toc: Failure rates and success stories
:::

Success stories include only the survivors, and popular failure rates often have no source. Ask the same two questions of both: how many were there to begin with, and what counts as failure? {.law}

A lottery shop has photos of its winners on the wall and none of its losers. Going by the photos, buying tickets makes people happy.

Here is a story that is often told. In its early days Dropbox put out a demonstration video, and according to its founder, the waiting list went from 5,000 people to 75,000 overnight.<span class="ev t">Company account</span> It may be entirely true. What it leaves out is how many others also put out a video, also saw their list grow, and still came to nothing. Fewer still write about the video nobody watched. A waiting list is free to join, too, so it is only the third step in Chapter 4.

::: diagram dg-stories keys=dg.stories
cap: Figure 9. To know if a method works, you need all four boxes. Stories usually show only the top left. Illustrative, not data.
aria: Four-box diagram: tested first and succeeded gets written up; tested first and failed, did not test and succeeded, and did not test and failed are rarely told
c1: Succeeded
c2: Did not
r1: Tested first
r2: Didn't test
yes: in the books
no: rarely told
:::

This is **survivorship bias**, and [[numbers-lie#c3|this section]] shows its general form.

Failure rates have a similar problem. I looked for the source of the most popular ones:

{.tags}
- **“Nine in ten start-ups fail.”** I could not trace an original source. In 2017 a Fortune article investigated it, and the author admitted having used it before and took it back. The article cites data on 27,259 start-ups that took venture capital between 1990 and 2010: the share returning investors no more than they put in had not been above 60% since 2001. That measures whether investors made money, not whether companies closed. I searched again in December 2026 and still found only pages citing one another or naming different origins. {#x1}
- **“42% fail because there is no market need.”** This one has a source. CB Insights read 101 accounts founders had written about their own failures. A later edition read 111, where this reason came second at 35%, and each company could give several reasons. It means “of founders willing to write about it, this many mentioned this reason”, not that 42% of failed companies failed this way.<span class="ev t">Company account</span> {#x2}
- **“80% of new products fail.”** Castellion and Markham traced this one in 2013 and called it a persistent myth. Studies since 1977 put the figure at about 40% or less. Those are products launched by companies, not new companies.<span class="ev l">Review</span> {#x3}

Is there a more solid figure? The US Bureau of Labor Statistics counts newly opened workplaces every year and checks how many still employ anyone.

::: diagram dg-bls keys=dg.bls
cap: Figure 10. About 629,000 private-sector workplaces opened in the United States in the year to March 2013, and the percentage still open each year after. Bar heights are to scale.
aria: Bar chart: 79.6% left after one year, 50.6% after five, 34.7% after ten
x: Years after opening
:::

After one year 79.6% remained, after five years 50.6%, and after ten years 34.7%.<span class="ev c">Official statistics</span> That is far better than “nine in ten fail”, but look at what is being counted. These are workplaces, including new branches of old firms. The clock starts with the first employee. Restaurants, clinics and site offices are all in there, not only “start-ups”. And closing isn't the same as failing: people retire, sell up, or leave for something better.

Another country, counting another way, gets another number. The UK Office for National Statistics counts businesses registered for value added tax or payroll tax, including those with no employees. Of those first registered in 2020, 37.6% were still active in 2025.<span class="ev c">Official statistics</span> You can't set that directly against the American 50.6%: the unit counted, the starting point and the years all differ, and the British group opened in the first year of the pandemic. Over five years, one group lost nearly half and the other over six in ten. Neither lost nine in ten.

Companies backed by venture capital are a small group with a very different pattern. Hall and Woodward found that almost three quarters of their founders received nothing when the company was sold or closed, while a very few received more than a billion dollars.<span class="ev s">Single study</span>

So “how many fail” has no single answer. It depends on whether you mean companies, branches, products or investments, where, after how many years, and whether closing counts as failing. Looking for what a few viral hits have in common goes wrong in the same way; see [[why-some-things-go-viral#ch11|Why Do Some Things Go Viral?, chapter 11]]. {.take}

## Does the lean startup method work? What randomised trials found {#ch9}

::: strings
toc: Do these methods help?
:::

The clearest effect of teaching founders to state a hypothesis and test it is that more of them give up, and sooner. It may also help revenue, but that estimate is very rough. {.law}

A weather forecast doesn't stop the rain. It helps you decide earlier not to climb the mountain. Methods for testing ideas may help in the same way, by changing your mind sooner.

To find out whether a method works, it isn't enough to see how its users did, because [[how-we-know-what-causes-what#ch2|they may have been different to begin with]]. Fortunately, some researchers have run randomised trials.

Camuffo and colleagues published the first in 2020. They divided 116 early-stage Italian start-up teams into two groups at random. Both had ten sessions of the same length on the same topics. One group spent about 30% of that time learning to decide “like scientists”: write down why you think people will want it, set out hypotheses that could be proved wrong, test them with interviews and small trials, and fix the standard in advance. The teams were followed for about a year. Of the 59 taught this way, 24 gave up and 19 made a major change of direction. Of the other 57, it was 20 and 11. The trained group had higher average revenue, but only 17 of the 116 had any revenue at all, and one of them alone had €437,000.<span class="ev d">Randomised trial</span> Seventeen firms can't support a claim that “the method multiplies revenue”.

In 2024, the same researchers extended this to four trials with 759 firms, including the original 116. The trials began between 2016 and 2019 in Milan, Turin and London. Both groups were taught interviews, surveys and A/B tests. The difference was whether anyone led them to write down their reasons and hypotheses first and then test those. So the comparison isn't “testing” against “no testing”. It is testing a stated hypothesis against testing however you like.

::: diagram dg-trial keys=dg.trial
cap: Figure 11. How many percentage points more of the trained teams gave up their project. Bars are to scale. On its own, the first trial can't be told apart from zero, and the third only comes close.
aria: Bar chart: trial one 3.5 percentage points, trial two 9.6, trial three 15.8, trial four 9.7, all together 9.8
r1: Trial 1, 116 firms
r2: Trial 2, 250 firms
r3: Trial 3, 132 firms
r4: Trial 4, 261 firms
all: All together, 759 firms
:::

{.tags}
- **More gave up, and sooner.** The share giving up was 9.8 percentage points higher (p = 0.001; working back roughly from the p value, I get a 95% interval of about 4 to 16 points), and they did so 2.7 weeks earlier on average. {#e1}
- **“More changes of direction” did not replicate.** In the first trial, trained teams changed direction more often. The three later trials found no such difference. The authors now say trained teams are more likely to change exactly once and less likely to do so three times or more. That account was put forward to explain the new results, so it still needs its own test. {#e2}
- **Revenue: perhaps a benefit, very uncertain.** The average was €6,999 higher (p = 0.03; by the same rough working, a 95% interval of about €700 to €13,300). All four trials pointed the same way, but taken singly only one could be told apart from zero. Many teams had no revenue, and the largest had almost €1.49 million. A few firms can easily swing an average like that. Even the way the error is calculated can change the verdict. The first trial's gain of about €10,800 counted as significant in the 2020 paper (p = 0.01). Calculated differently in 2024, it could no longer be told apart from zero (p = 0.125). {#e3}

It also matters who ran the trials and how things were measured. The researchers designed and ran the courses themselves, the instructors knew which group they were teaching, and founders reported their own revenue. The money came from governments, universities and research funds. I found no conflict-of-interest statement in either paper.

Is giving up sooner a good thing? If the idea was never going to work, it saves time and money. But nobody knows whether some of the abandoned ideas would have worked.

In 2024, Novelli and Spina analysed the 261 London firms separately. Judging by the place, the dates and the number of firms, this is Trial 4 above, so it isn't a further piece of independent evidence. On average, they found no clear difference in revenue (p = 0.46). They then compared firms by how well developed their plans were at the start. With developed plans, trained firms earned more than untrained ones. With vague ideas, they earned less in the short run.<span class="ev d">Randomised trial</span> The authors treat this as exploratory, and invite others to register hypotheses in advance and test them.

Another study had no random assignment. Koning and colleagues looked at about 35,000 start-ups and found that those using A/B testing tools were doing 30% to 100% better after a year. But the firms chose for themselves whether to use the tools, so other differences may be mixed in.<span class="ev s">Single study</span>

What about more general business training? McKenzie's 2021 review of randomised trials in developing countries found that it raised profits by 10.1% on average (95% interval 4.1% to 16.1%) and sales by 4.7% (0.2% to 9.2%).<span class="ev l">Review</span> In a randomised trial with 1,500 small business owners in Togo, a course on personal initiative raised profits by 30%. A traditional business course raised them by 11%, which could not be told apart from zero.<span class="ev d">Randomised trial</span>

These trials teach a whole way of thinking, not just “build a minimum viable product first”. I found no randomised trial of fake doors, landing pages or minimum viable products on their own. The main trials also come from one group of researchers, so independent repeats would be welcome. {.take}

## What can't you know before you build it? {#ch10}

::: strings
toc: What nobody knows yet
:::

A cheap test can answer some questions. Others have no answer until the thing exists and people have used it for a while. {.law}

When you view a flat, you can see the light. You can't see when the upstairs neighbours go to bed. You find that out by living there.

::: diagram dg-known keys=dg.known
cap: Figure 12. What you can find out first, and what has to wait. The split comes from reasoning, and there is plenty of grey in between.
aria: Two columns: before building you can ask whether the problem exists, how people cope now and whether they will pay first; only afterwards do you learn whether it works in daily use, whether people return and what rivals do
h1: Before you build
h2: Only afterwards
a1: Is there a problem?
a2: How do they cope?
a3: Will they pay first?
b1: Is it good to use?
b2: Will they return?
b3: What will rivals do?
:::

In a 2014 article on funding new ventures, Kerr, Nanda and Rhodes-Kropf argue that for many new businesses the chance of success can't be known until money has gone in. They therefore see investment as a series of experiments, each buying a little information. Cheap tests bring some of that information forward, but not all of it.

These questions, at least, are still open:

{.qs}
- **How closely do clicks on a fake door track later sales?** Someone would need to publish predictions first, build the products, and then check. Platforms hold data like this, but little of it is public. {#o1}
- **Can people judge something they have never seen?** Most studies of plans and purchases use products everyone knows. The newer the thing, the more such studies are needed, and the harder they are to do. {#o2}
- **Does early testing favour small improvements?** Small changes are easy to test and big ones are not. Felin and colleagues have argued that leaning on customers' immediate reactions can miss ideas that need a longer view. This is still an argument, not a finding. {#o3}
- **Can AI playing the part of customers replace asking real ones?** There is more and more research on this. I haven't checked it, so I draw no conclusion. By the logic of Chapter 1, though, even a real person's “I'd buy it” is weak evidence, so an imitation of one would first have to be checked against real payments. {#o4}
- **How many abandoned ideas would have worked?** Nobody can see the road not taken. A randomised trial can compare two groups. It can't tell you how one particular idea would have ended. {#o5}

“Can't be known” doesn't mean “don't test”. It means testing can tell you more, but it can rarely make you certain. In the opening example of Chapter 5, even after a pass the chance that the idea was really wanted was only 40%. The rest is a risk, and it should be no bigger than you can afford to lose. {.take}

## How do you validate an idea? Decide first what would count as “nobody wants it” {#ch11}

::: strings
toc: Decide what counts as no
:::

Before you see any results, write down the result that would change your mind. If you can't, the test can't change it. {.law}

Before going out you agree: “If it's still raining at nine, we stay home.” At nine it is raining a little less, and you feel like waiting a bit longer. A rule made beforehand protects you from the excuses you will make later.

::: diagram dg-card keys=dg.card
cap: Figure 13. The card our neighbour wrote for the vegetable boxes. The numbers are invented, checked with the method of Chapter 3, and not a recommended standard.
aria: Diagram: a card stating the guess, whom to ask, what to count, how many people, how many buyers would mean nobody wants it, and when to look
t: Written before starting, and dated
a: Guess: 10 homes in 100 will pay
b: Ask: neighbours we don't know, not friends
c: Count: $60 paid up front, not nods
d: Look: only after asking 60 homes
e: Fewer than 3 pay: stop or change the idea
f: 3 or more: run 4 weeks, see who renews
:::

How often would this card get it wrong? You can work it out. If 10% of people really would pay, the chance that fewer than 3 homes in 60 do is {=ch11.miss}%, so a good idea is seldom turned away. If only 2% would, there is still a {=ch11.slip}% chance of slipping through. Work out these two numbers first, then decide whether the test is worth running. This card takes money first, so the rules of Chapter 4 apply: explain before anyone pays, and refund everyone in full if you stop.

The habits below are all cheap, but they rest on different things. Numbers 3 to 5 are arithmetic, number 7 is my own position, and numbers 1, 2 and 6 rest mainly on reasoning. The interview study in Chapter 2 lends number 2 a little support, but it questioned strangers, not friends:

{.qs}
- **Ask “what did you do last time?” more often than “would you?”** Then give people a chance to commit something on the spot. {#q1}
- **Find people who owe you no favours.** Kind words from friends are friendship, not demand. {#q2}
- **First work out what so few people can show.** If nobody buys, divide 3 by the number of people to see what you still can't rule out. {#q3}
- **Fix the number of people and the number of looks.** You may peek along the way, but don't stop because it looks good. {#q4}
- **When a test says yes, ask how many ideas like it succeed.** One pass is a good reason to test again with different people. {#q5}
- **When you hear a success story, ask how many did the same and failed.** {#q6}
- **Be honest with the people you test.** They are doing you a favour. {#q7}

You can do all this and still be wrong. Something nobody wanted may only have been badly explained. Something people wanted may not last past the second month. Nor has this essay said whether you should go ahead. Some things are worth making even if you know hardly anyone wants them, because you want to make them. {#p.end}

In a sentence: don't go by whether people say they'll buy, look at what they will give up; when numbers are small, admit you can't see clearly; decide what counts as losing before you start; and on whatever remains unknown, risk only what you can afford to lose. {#sum .sum}

::: footer
**Saying and doing.** Schmidt and Bijmolt 2019; Murphy et al. 2005 (read as a working paper); Miller et al. 2011; Sun and Morwitz 2010 (the car figures are from its Table 5, a survey of late 1989); Morwitz, Steckel and Gupta 2007 (search summary only); Chandon, Morwitz and Reinartz 2005; Dell et al. 2012; de Quidt, Haushofer and Roth 2018; Guest, Bunce and Johnson 2006; Nielsen 2000. {#say}

**Testing and statistics.** Hanley and Lippman-Hand 1983; McPherson 1974 (as described by the James Lind Library); Johari et al. 2017; Berman and Van den Bulte 2022; Kohavi et al. 2013; Azevedo et al. 2020. {#stat}

**Success rates and forecasts.** Cooper, Woo and Dunkelberg 1988; Åstebro 2003; McKenzie and Sansone 2019; Hall and Woodward 2010; Kerr, Nanda and Rhodes-Kropf 2014; Mollick 2014 and 2015; Castellion and Markham 2013; US Bureau of Labor Statistics, Business Employment Dynamics, Table 7; UK Office for National Statistics, Business demography 2025; Fortune, September 2014 and June 2017; CB Insights on start-up failures; TechCrunch, October 2011. {#base}

**Training trials.** Camuffo et al. 2020 and 2024; Novelli and Spina 2024; Koning, Hasan and Chatterji 2022; McKenzie 2021 (figures and intervals from the author's World Bank blog post); Campos et al. 2017; Felin et al. 2019. {#trials}

**Models.** I chose every setting unless the text beside it names a paper. For several papers I read only the abstract. BRIEF.md says which, with addresses and a record of what was checked. Written by Claude Code (claude-opus-5-6). {#models}
:::

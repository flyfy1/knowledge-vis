---
lang: en
title: How Ad Auctions Work, and How Much AdSense Pays a Web Page · A Hands-on Essay
desc: How does a web page earn from ads? How ad auctions work, how much AdSense pays per 1,000 views, who takes a cut on the way, and why earnings vary so widely.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.usd: ${v}
u.x: {v}× either way
u.people: {v}
u.clicks: {v} an hour
:::

# How Ad Auctions Work, and How Much AdSense Pays a Web Page {#hero}

::: strings
kicker: Economics & Money · Markets · A hands-on essay
:::

You open a web page.<br>How was its ad space sold in that instant, and how much reaches the site? {.sub}

Usually by auction, on the spot. While your browser is still loading the page, many buyers have already bid automatically, and the highest bidder gets to show you one ad, once. **What the site earns is roughly page views × ads seen per view × the price per showing × the share left after everyone in between has taken a cut.** Take Google's AdSense, which publishes its terms: the platform that buys the ad takes its fee first, and the site gets 80% of what remains. When the ad was bought through Google Ads, that comes to about 68% of what the advertiser spent. As for what a thousand views are worth, there is no single answer. In one study of 200 volunteers in 2019 and 2020, the median ad price for readers in the United States was two and a half times the price in Spain. Prices also differ by subject, device and time. This essay gives the ranges that somebody has measured, and says who measured them. {.lead}

This essay was written by AI. The shops and sites in the examples are invented, every model is simplified, and each one says which numbers I chose. Google comes up often because it publishes its rules and because a court has examined it closely, not because I recommend it. Nothing here forecasts anyone's income or offers tips for getting more clicks. Google's help pages were read on 23 December 2026 and may change. Video sites split their money differently, and Chapter 8 mentions them only briefly. {.note}

## How is an ad slot sold while the page loads? {#ch1}

::: strings
toc: An auction in an instant
:::

Before the page has finished appearing, its ad space has been offered, bid for and sold. When someone else opens the page, it is sold all over again. {.law}

Imagine a noodle shop with an electronic billboard by the door. As each customer walks up, several businesses glance at them and write down a price. The highest puts its ad on the board, and it lights up as the customer sits down. Then the next customer arrives and it all happens again. An ad printed in a newspaper is sold once for all its readers. An ad on a web page can be sold one reader at a time.

::: diagram dg-path keys=dg.path
cap: Figure 1. How one showing is sold. The request travels down and the bids travel up. Illustrative: the number of layers varies, and time is not to scale.
aria: Diagram: five boxes from top to bottom, the web page, the site's ad server, the ad exchange, the buying platform and the advertiser, with a downward arrow for the request and an upward arrow for bids
s0: You open a page
s1: The site's ad server
s2: Ad exchange
s3: Buying platform
s4: Advertiser
down: request
up: bids
:::

This is called **real-time bidding**. A snippet of code on the page tells the site's ad server that there is a space to fill. The server passes the message to one or more **ad exchanges**, and each exchange asks the platforms that buy on behalf of advertisers. One ad appearing once on one screen is an **impression**. The platforms bid automatically under conditions the advertiser set in advance. Nobody is sitting there pressing a button.

How fast is it? In a 2025 ruling, a United States court wrote that the whole process takes no longer than the page takes to load, often well under half a second. A witness from one exchange testified that they had 250 milliseconds to run an auction, and ran billions of them an hour. <span class="ev c">court</span>

Not every ad is sold this way. Large sites also agree prices and volumes with advertisers directly, and some space is offered only to a few invited bidders. Ads on a search results page are a different auction again, covered in Chapter 5.

From here on, important claims carry a small label saying where they come from.

{.tags}
- <span class="ev d">official</span> Rules published by the platform itself. Good evidence of what the rules are, but the platform chooses what to say. {#t1}
- <span class="ev c">court</span> The opinion in the United States case against Google over advertising technology, where both sides could challenge the facts. {#t2}
- <span class="ev s">study</span> A paper, an experiment, or an audit commissioned by a trade body. The text says who did it and how large it was. {#t3}
- <span class="ev t">company figure</span> A number published by a firm that sells something related. Outsiders usually cannot check it. {#t4}

A fast auction is not necessarily a fair one, or an open one. A site usually cannot see what each company along the way charged. Chapter 7 returns to that. {.take}

## Who bids for an ad slot, and how do they choose a price? {#ch2}

::: strings
toc: Who is bidding
:::

A showing is worth the chance that this person will go on to buy, times what a sale earns. The same space is worth very different amounts to different buyers. {.law}

On a rainy day a stall outside the station is worth a lot to someone selling umbrellas and almost nothing to someone selling sunscreen. The stall is the same. What the people walking past need has changed.

Here is the arithmetic, with invented numbers. A shoe shop finds that among ordinary readers, two in every ten thousand showings lead to a sale, and each pair earns it $15. One showing is then worth $0.003 on average, or $3 per thousand. If the reader was looking at shoes in the shop's own site yesterday and is ten times as likely to buy, a thousand showings are worth $30. This is an [[expected-value#step0|expected value]]: chance times outcome, added up. Any single showing almost always leads to nothing. The average only means something over many.

::: diagram dg-worth keys=dg.worth
cap: Figure 2. What the same showing is worth to three buyers, in dollars per thousand. Invented numbers; bars to scale.
aria: Bar chart: an ordinary reader is worth 3 dollars to a shoe shop and 9 to a bank; someone who looked at shoes yesterday is worth 30 to the shoe shop
a: Shoe shop, ordinary reader
b: Bank, ordinary reader
c: Shoe shop, saw shoes yesterday
:::

So what a bidding platform most wants to know is who you are, where you are, what you are reading and what you looked at before. The more it knows, the better it can tell a $3 chance from a $30 one. That is the economic reason tracking exists. Chapter 9 looks at what it costs.

The price also depends on the trade. Opening a bank account may earn far more than selling a pair of shoes, so a bank can afford to pay more even if fewer people respond. That may be part of the reason that, as Chapter 8 shows, space on news pages sells for more than space on games pages.

The sum has a hole in it. Some of the people who bought shoes after seeing the ad were going to buy them anyway. The ad deserves credit only for the extra sales, and “people who saw it bought more” cannot separate the two. That takes a randomised comparison: see [[how-we-know-what-causes-what#ch1|how we know what causes what]]. Bidders often get this wrong as well. {.take}

## How do you compare paying per click with paying per view? {#ch3}

::: strings
toc: Per click or per view
:::

Multiply the price of a click by the chance of a click, then by a thousand, and it sits on the same scale as a price per thousand showings. {.law}

At a fruit stall one seller prices apples by the piece and another by the kilo. To see who is cheaper you need to know how many apples make a kilo. Ads are the same. One advertiser says “I'll pay $0.80, but only if someone clicks”. Another says “I'll pay $3 for a thousand showings”.

The price per thousand showings is known as **CPM**. A per-click bid converted to that scale is an **effective CPM**, or eCPM. With a click rate of 0.5%, a thousand showings bring 5 clicks on average. At $0.80 each that is ${=ch3.e}, which beats $3, so the advertiser paying per click wins.

::: lab ch3-model
model.title: Per click against per view: who wins?
model.how: A pays per click and B pays per showing. Drag A's bid and click rate, then B's bid. The starting numbers are mine, not industry averages.
ctl.cpc: A: bid per click
ctl.ctr: A: click rate
ctl.cpm: B: bid per 1,000 showings
ctl.views: Number of showings
bars.title: Both as a price per 1,000 showings
bar.a: A
bar.b: B
read.even: Click rate A needs to draw level
read.clicks: Average clicks from these showings
read.none: Chance of no click at all
say.click: A's bid converts to <em>{a}</em> per thousand, above B's {b}, so <em>A wins</em>. Yet over {v} showings there is a {z} chance of no click at all.
say.show: A's bid converts to only {a} per thousand, below B's {b}, so <em>B wins</em>. A's price per click looks high, but too few people click.
say.tie: The two bids convert to exactly the same price, <em>{a}</em> per thousand.
:::

Now drag the number of showings down to its lowest, 100. A's converted price does not move, yet the chance of no click at all passes one half. The average is right. With so few showings, it just says little about what will happen this time. The [[expected-value#step2|lesson on expected value]] shows how many tries it takes to settle down.

Which way does the site get paid? AdSense used to pay sites mainly by the click. In November 2023 Google announced a move to paying by the impression, expected in early 2024, saying that this was the standard for display advertising. Its help page now says that AdSense pays sites an effective CPM for advertisers' bids. <span class="ev d">official</span> So a page can earn something even if nobody clicks. It does not follow that being seen is worth much.

The click rate is a prediction, not a known fact. Who makes it, and how well, decides who wins. Google's Ad Manager documentation has a further conversion: if a $10 bid has a 10% chance of actually being shown and a $5 bid has a 50% chance, it picks the $5 bid. <span class="ev d">official</span> {.take}

## First-price or second-price: what does the winner pay? {#ch4}

::: strings
toc: First price, second price
:::

Change the rule and the bids change too. If you pay the runner-up's price, bid what it is worth to you. If you pay your own, bid lower. {.law}

A second-hand seller says: “Everyone write a price on a slip of paper. The highest takes it and pays what they wrote.” If it is worth $80 to you, you will not write 80, because you would gain nothing by winning. Suppose the seller says instead: “The highest takes it, but pays the second-highest price.” Now writing 80 costs you nothing. If you win, you never pay more than 80, and if you lose, it went for more than it was worth to you.

The second rule is a **second-price** auction and the first a **first-price** auction. The [[auction-basics#step1|lesson on auctions]] shows step by step why honest bidding is best under the second-price rule, so I will just use the result. In advertising, bidding below your value in a first-price auction is called **bid shading**.

::: diagram dg-rules keys=dg.rules
cap: Figure 3. Three buyers value the space at $8, $5 and $3. On the left the winner pays the runner-up's price. On the right the winner pays its own bid, but everyone has shaded: with three bidders, the model in this chapter settles at two thirds of value. Heights to scale.
aria: Two groups of bars: on the left bids of 8, 5 and 3, with the winner paying 5; on the right bids shaded to 5.3, 3.3 and 2, with the winner paying 5.3
left: Second price
right: First price
pay: Winner pays
val: Dashed: what it is worth
:::

Display ads on web pages used to be sold mostly at the second price. Within a few years nearly all of that had changed to the first price.

::: diagram dg-when keys=dg.when
cap: Figure 4. When the rules changed. The gaps between years are not to scale.
aria: Timeline: in 2017 several exchanges began using first price, in 2019 Google Ad Manager moved to first price, in 2021 AdSense moved to first price, and in November 2023 AdSense announced payment by impression
y1: 2017
y2: 2019
y3: 2021
y4: 2023
a1: Several exchanges move
b1: Google has not yet
a2: Google Ad Manager
b2: Tests in June, done by December
a3: AdSense
b3: Announced Oct, done Nov
a4: AdSense
b4: Announces pay per impression
:::

A trade report from September 2017 says AppNexus, Index Exchange and OpenX were leading the move to first price, and quotes a manager at one buying platform who put 25% to 30% of sales on that basis at the time. Google's Ad Manager began with 1% of traffic in June 2019, rolled out more widely from 10 September, and by its own release notes was entirely first-price by 16 December. AdSense announced on 7 October 2021 that it would follow, and Google's question page at the time gave 17 November as the day the change was complete. Google said the Ad Manager change did not affect search ads or YouTube. <span class="ev d">official</span>

Why change? Google said it was for simplicity and transparency. Despotakis, Ravi and Sayedi offer another explanation from a theoretical model: once sites began asking several exchanges at the same time, each exchange moved to first price to raise the sale price it could expect, although some may end up earning less once all have moved. <span class="ev s">study</span> Neither account is the result of an experiment.

::: lab ch4-model
model.title: The day the rule changes, and the month after
model.how: For 10 days the winner pays the runner-up's bid. From day 11 it pays its own. Every evening each buyer looks back and asks what fraction of its value would have earned it most today, then moves a little that way. Values are drawn at random between $0 and $10 per thousand, all equally likely, which is my choice.
ctl.n: Number of bidders
ctl.speed: How far they move each day
cv.aria: Line chart: day on the horizontal axis, the site's average income per thousand showings on the vertical axis, jumping when the rule changes and then falling back close to where it began
cv.x: Day
cv.y: Average sale price per 1,000 ($)
cv.switch: rule changes
cv.theory: theory
read.before: Average before
read.jump: First day after
read.after: Last ten days
read.frac: Final bid, as a share of value
say.slow: The price jumps by <em>{j}</em> on the day of the change. These buyers learn slowly, and thirty days later it is still {d} higher than before.
say.done: The price jumps by <em>{j}</em> on the day of the change. Once buyers learn to shade, it is <em>back near where it was</em>. They end up bidding about {f} of their value; theory says {t}.
:::

With three bidders the price goes from ${=ch4.b} to ${=ch4.j} on the day of the change, because everyone is still bidding honestly but now pays in full. Once they have learned, it returns to about ${=ch4.a}. Nobody gave these buyers a formula. They only look back at each day, and they stop where theory says they should: with n bidders, at (n−1)/n of their value. The [[auction-basics#step2|lesson on auctions]] explains that under these assumptions the two rules earn the seller the same in the long run, which is called revenue equivalence. Here you can see the road that leads there.

Someone has measured this in the real world. Goke and co-authors used data from one exchange to compare sites whose auctions changed with sites whose did not, over four changes between 2017 and 2020. The price of each showing sold first jumped by 25% to 70%. In the last three changes the gap shrank over the next 30 to 60 days. A second method of estimation gave less tidy results, and with it the jump in the final change was no longer clear. The authors read the pattern as buyers gradually learning to shade. <span class="ev s">study</span> The direction matches the model. That the sizes look similar proves nothing.

Revenue equivalence has conditions: bidders judge independently, are alike, and do not cooperate. Real buyers often rely on the same data, and winning may be a sign that you [[auction-basics#step5|guessed too high]]. Also, Google's current help pages on the AdSense and Ad Manager auctions say only that the highest converted bid wins and never pays more than it bid. They do not name the type. Calling them first-price rests on the announcements of 2019 and 2021 and the question page of that time. Google's technical guide for buyers still has a feedback field used only for first-price auctions, but it does not say which auctions those are. {.take}

## How do Google's search ad auctions sell several slots at once? {#ch5}

::: strings
toc: Several slots at once
:::

When several places are sold together, paying the next bidder's price looks like a second-price auction, but honest bidding is not always best. Sometimes it pays to drop a place. {.law}

A night market has two pitches by the entrance. Two hundred people an hour pass the first and 199 pass the second. The first costs $4 per customer and the second costs $2. You would take the second.

Search ads are sold like this, several places at a time. Higher bids go nearer the top, and each click costs roughly what it takes to stay ahead of the next bidder down. The rule is called the **generalized second-price auction**, and according to the paper below Google introduced it in February 2002. In 2007 Edelman, Ostrovsky and Schwarz showed that although it looks like a second-price auction, honest bidding is not always the best strategy in it. <span class="ev s">study</span>

::: diagram dg-slots keys=dg.slots
cap: Figure 5. The example in the paper. Three advertisers value a click at $10, $4 and $2, and there are only two places. Each pays the bid of the one below.
aria: Diagram: the first place goes to A, who bid 10 dollars and pays 4 per click; the second to B, who bid 4 and pays 2 per click; C, who bid 2, gets no place
s1: A bids $10
s2: B bids $4
s3: C bids $2
p1: pays $4 a click
p2: pays $2 a click
no: no place
c1: 200 clicks an hour
c2: fewer clicks here
:::

::: lab ch5-model
model.title: Your bid: first place or second?
model.how: Two rivals always bid $4 and $2. The first place gets 200 clicks an hour. Drag your bid, what a click is worth to you, and the clicks in second place. The curve shows what each bid would earn. If you tie, you lose the tie.
ctl.bid: Your bid
ctl.value: A click is worth to you
ctl.c2: Clicks in second place
rule.lbl: What you pay
rule.gsp: The next bid down
rule.vcg: The harm you do to others
cv.aria: Step chart: your bid on the horizontal axis, profit per hour on the vertical axis, jumping once as the bid passes 2 dollars and once as it passes 4
cv.x: Your bid ($)
cv.y: Profit per hour ($)
cv.truth: honest bid
read.pos: Your place
read.ppc: Paid per click
read.profit: Your profit per hour
read.truth: Honest bidding would earn
pos.1: First
pos.2: Second
pos.0: None
say.shade: Honest bidding earns {t}. Bidding under $4 and taking second place earns <em>{b}</em>. Here <em>honesty is not the best bid</em>.
say.truth: Honest bidding earns <em>{t}</em>, and no other bid earns more.
say.none: A click is worth so little to you that an honest bid wins no place, and that is also the best outcome.
:::

The starting settings are the paper's counter-example: first place earns ${=ch5.p1} and second place earns ${=ch5.p2}. Drag the clicks in second place below {=ch5.turn} and honest bidding becomes best again. Then change the rule to “the harm you do to others”. Whatever you drag, honest bidding is always best. That rule is called VCG, and the [[mechanism-design#s1|lesson on mechanism design]] explains why.

Real search ads also weigh quality. Google says an ad's rank depends on the bid, the quality of the ad and its landing page, the context of the search and other factors, and that you pay the least needed to hold your place. <span class="ev d">official</span> The money goes to the search company, not to the pages in the results. Google also states that payment does not buy a higher rank among the ordinary results; for how those are ranked, see [[how-search-engines-rank-pages#ch7|How Search Engines Rank Pages, chapter 7]].

In the model you bid once and know what the others bid. In life people keep changing bids and cannot see their rivals clearly, and things may settle in several different places. {.take}

## How high should a floor price be? {#ch6}

::: strings
toc: Floor prices
:::

A floor stops space being sold for next to nothing, and leaves some of it unsold. It matters most when few are bidding. With many bidders it does almost nothing. {.law}

At closing time only one person at the market wants the last fish. With no minimum, they name the price. Put up a sign saying “at least $5” and you may earn a few dollars more, or watch them shake their head and leave.

::: diagram dg-floor keys=dg.floor
cap: Figure 6. Two bids, $8 and $5, and the winner pays the second price. The floor is set at three different heights, with three different results. Heights to scale.
aria: Three groups of bars: with a floor of 3 the price is 5, with a floor of 7 the price is 7, with a floor of 9 there is no sale
a: Floor 3
b: Floor 7
c: Floor 9
ra: Sells at 5
rb: Sells at 7
rc: No sale
line: Dashed line: the floor
:::

The middle case is the temptation and the one on the right is the cost. Choosing a floor means balancing the two, and it is the same sum as [[why-a-few-firms-win#ch1|a monopolist setting a price]]: ask more and you earn more on each sale but make fewer.

::: lab ch6-model
model.title: Raise the floor slowly
model.how: The winner pays the second price, and nothing sells below the floor. Each bidder's value is drawn at random between zero and a top value, which is my choice. The curve is average income per thousand requests, counting unsold space as zero.
ctl.n: Number of bidders
ctl.r: Floor price
ctl.H: Top value among bidders
cv.aria: Curve: floor price on the horizontal axis, average income per thousand requests on the vertical axis, rising slowly to a peak at half the top value and then falling steeply
cv.x: Floor price ($)
cv.y: Average income per 1,000 requests ($)
cv.none: no floor
read.rev: Average income
read.none: With no floor
read.sold: Share of space sold
read.best: Best floor
say.good: This floor raises average income <em>by {g}</em>, while {u} of the space goes unsold.
say.flat: This floor hardly changes income ({g}).
say.bad: The floor is too high. Average income <em>falls by {g}</em> and {u} of the space stays empty.
:::

With two bidders, the best floor lifts income from ${=ch6.n0} to ${=ch6.n1}, a gain of 25%. Make it six bidders and the same floor adds only {=ch6.g6}%. Now drag the top value down to about half: demand has weakened, the floor has not followed, and income drops. The curve is steeper on the right than on the left, so in this model, if you are unsure, a floor that is too high hurts more than one that is too low.

The effect in a real experiment was much smaller. On Yahoo's search ads, Ostrovsky and Schwarz moved the floors of about 440,000 keywords from a uniform 10 cents roughly halfway to the values worked out from theory. After adjusting for search volume, income rose by 2.7%. For rare keywords, searched fewer than ten times a day, it fell by 2.2%. <span class="ev s">study</span>

In a first-price auction the floor plays a different part. The winner already pays its own bid, so, as Google's guide points out, the floor no longer closes the gap between first and second. It still blocks low bids, and may lead buyers to shade a little less. A shop setting a price tag also has to guess the most each person would pay; see [[how-prices-are-chosen#ch1|How Do Companies Set Prices?, chapter 1]]. {.take}

## How much of an advertiser's dollar reaches the publisher? {#ch7}

::: strings
toc: Who takes what
:::

Several layers of fees lie between what the advertiser spends and what the site receives. In the few audits there have been, sites got between half and seven tenths. The audits counted differently, so their figures cannot be compared directly. {.law}

A vegetable passes through a buyer, a lorry, a wholesaler and a shop before it reaches your bowl. Each does some work and each takes a cut. The trouble with advertising is that the accounts are scattered among all these companies, and it is hard to put together a complete set.

In 2020 ISBA, the British advertisers' association, had PwC try. Fifteen advertisers and twelve publishers took part, with data from early 2020. Of 267 million impressions, only 31 million, or 12%, could be traced from end to end. Of the money in those, publishers received 51%, and 15% could not be explained. <span class="ev s">study</span>

::: diagram dg-chain keys=dg.chain
cap: Figure 7. Where $100 of advertisers' money went. ISBA and PwC, 2020. Only impressions whose accounts could be matched, from large advertisers and premium sites. Bars to scale.
aria: Bar chart: agency 7, buying platform 8, other buyer technology 10, unexplained 15, selling platform 8, other seller technology 1, publisher 51
agency: Agency
dsp: Buying platform
dtech: Other buyer tech
unknown: Unexplained
ssp: Selling platform
stech: Other seller tech
pub: Publisher
:::

They looked again in 2022. Of 1.3 billion impressions they first picked out 104 million that could in principle be matched, and 58% of those were, against 12% the first time. Publishers received 65% and the unexplained part was 3%. But this time the fees of agencies, verification tools and ad serving were left out. Recalculated on the same basis, the 2020 figures are 57% for publishers and 17% unexplained. So the improvement was from 57% to 65%, not from 51% to 65%. <span class="ev s">study</span>

The American advertisers' association, ANA, asks a different question: of each dollar that enters a buying platform, how much turns into a proper ad that a real person could see? Its 2023 study looked only at ads on the open web, and the answer was 36%. In the first quarter of 2026 it was 43.3%, but almost half of that money was spent on television, so the two do not make a trend. The sum takes away more than fees. It also removes ads that could not be seen, could not be measured or were fraudulent. The 2026 report splits advertisers into a better and a worse performing half. Counting fees alone, sellers received 72.9% from the first and 70.5% from the second. <span class="ev s">study</span>

::: diagram dg-count keys=dg.count
cap: Figure 8. Why these percentages cannot be set side by side: they start from different places and subtract different things.
aria: Diagram: three rows for ISBA, ANA and AdSense, each stating where the count starts and what is subtracted
h1: Starts from
h2: Takes away
r1: ISBA
r2: ANA
r3: AdSense
a1: Advertiser spend
b1: All the fees
a2: Money in the DSP
b2: Fees and unseen
a3: After buyer's fee
b3: Google's 20%
:::

**AdSense's own figures.** Google's help page, read on 23 December 2026, says that for content ads the platform buying the ad takes its fee, and the site gets 80% of the rest. When the advertiser uses Google Ads, that platform keeps 15% on average, so the site gets 0.85 × 0.80 = {=ch7.g}, or about 68%. When the advertiser uses another platform, that platform sets its own fee, and the page does not say what it is. Google does not disclose the shares for its other products. The money is not paid out as it arrives, either. For an account in US dollars the balance must reach $100. Payment then goes out between the 21st and 26th of the following month, and a smaller balance is carried forward. <span class="ev d">official</span>

**What a court found.** In April 2025 the federal court for the Eastern District of Virginia ruled that Google had illegally monopolised two markets, the ad servers that publishers use and ad exchanges, and had unlawfully tied the two together. The opinion says that of every $100 spent on digital advertising, typically $20 to $40 goes to advertising technology companies. Google's exchange took 20%, unchanged for well over a decade, while rivals were often closer to 10%. Of the 3,815 largest publishers, only 6 had been given a discount. The court treated this as direct evidence of monopoly power. The plaintiffs failed to prove their third claim, a monopoly on the advertisers' side. <span class="ev c">court</span> What Google must do about it is the subject of a second ruling, covered in Chapter 10. These findings concern the system large publishers use. AdSense, which small sites often use, is a separate route.

Firms volunteer for these audits, and those that do are mostly large advertisers and established sites. The ones not examined are more likely to have problems. The audits show that half to seven tenths is common. They cannot tell you the share for any particular site. {.take}

## How much do 1,000 page views earn, and why does it vary so much? {#ch8}

::: strings
toc: What 1,000 views are worth
:::

Ad prices have a long tail: a few views are worth a lot and most are worth very little. So the average describes neither most views nor anyone else's site. {.law}

There are ten shops on a street and one sells gold. “The average shop on this street takes $5,000 a day” may be true. If yours is the noodle shop, it is no use to you.

First, separate two numbers. **CPM** is what an advertiser pays for a thousand showings of an ad. **Page RPM** is what a site receives from a thousand page views; AdSense works it out as earnings divided by page views, times a thousand. <span class="ev d">official</span> How many slots a page has, whether they sold and how the money was split all lie between the two. Whenever you see a figure, ask which one it is.

Here are the prices I could find that someone actually measured. All are what advertisers paid (CPM), not what a site took home, and none is today's price:

{.tags}
- **By country.** In 2019 and 2020 Pachilakis and co-authors had 200 volunteers install an extension in the browser on their computers and recorded about 12,000 ads, roughly two thirds of them with a readable sale price. Medians: United States $2.49, Switzerland $1.47, Spain $1.00. <span class="ev s">study</span> {#m1}
- **By subject.** In the same data the median was $1.58 for news, $0.88 for entertainment and $0.82 for games. <span class="ev s">study</span> {#m2}
- **By device.** Marotta and co-authors analysed a week of sales in May 2016 on 60 sites belonging to one large media company. Averages: $1.26 on computers and $1.08 on phones; $1.28 for readers in the United States and $0.96 in the European Union. <span class="ev s">study</span> {#m3}
- **By time.** Advertisers in the ANA's benchmark paid an average of $5.55 in the last quarter of 2025 and $4.42 in the next. That includes ads on television and in apps, and different advertisers took part in the two quarters, so the season is not the only cause. <span class="ev s">study</span> Mediavine, a company that manages ads, says RPM on its sites falls by 40% to 60% every January and July. <span class="ev t">company figure</span> {#m4}

::: diagram dg-price keys=dg.price
cap: Figure 9. Old data: what advertisers paid per thousand showings, in dollars. This is not what a site earned, and it cannot tell you what a page would earn today. The upper two groups are medians from the 200 volunteers of Pachilakis and co-authors; the lowest group is averages from the one company studied by Marotta and co-authors. Compare lengths only within a group. Bars to scale.
aria: Three groups of bars: by country, United States 2.49, Switzerland 1.47, Spain 1.00; by subject, news 1.58, entertainment 0.88, games 0.82; by device, computer 1.26, phone 1.08
g1: Country, 2019 to 2020
g2: Subject, same data
g3: Device, 2016, one company
us: USA
ch: Switzerland
es: Spain
news: News
ent: Entertainment
games: Games
desk: Computer
mob: Phone
:::

These studies are old, their samples are narrow, and they do not separate the effects of country, subject and device. Most of the figures will have changed. What can be trusted is that the differences are not small: up to two and a half times between countries and about two times between subjects, though less than a fifth between devices. I found no public table of page RPM by country based on proper sampling. Tables saying things like “finance $15 to $40 per thousand, games $5 to $12” do circulate. That one comes from WeForAds, which sells advertising services, and the page does not say how it was measured. YouTube is another matter: its help page says creators receive 55% of net revenue from ads on a video's watch page, with a different sum for Shorts. <span class="ev d">official</span> Do not read video figures as if they were for web pages.

::: lab ch8-model
model.title: From views to income: how far do averages mislead?
model.how: Income = views × ads seen per view × price × share kept. You decide how widely prices differ between views, and whether valuable readers see more ads or fewer. All the starting numbers are mine, and none is a forecast.
ctl.views: Page views a month
ctl.price: Average price per 1,000 showings
ctl.sigma: Spread of prices
ctl.rho: Valuable readers see
fixed: Held fixed: 2 ads seen per page view on average, and the site keeps 60%.
rho.neg: fewer ads
rho.zero: the same
rho.pos: more ads
bars.title: Page views split into ten groups, from least to most valuable, and the income each brings
cv.aria: Bar chart: the share of income brought by each tenth of page views, with the last bar the tallest
cv.x: Least to most valuable tenth
cv.y: Share of income (%)
read.naive: Averages multiplied
read.exact: Average income in the model
read.rpm: Average page RPM
read.med: RPM of the middle view
say.base: The most valuable tenth of views brings in <em>{t}</em> of the income. The middle view earns at a rate of only {m} per thousand, while the average is {r}.
say.off: Multiplying the averages gives {a}. The average in the model is <em>{b}</em>, a difference of {d}, because price and ads seen are not independent.
:::

At the starting settings the most valuable tenth of views brings in {=ch8.top}% of the income. It is the same story as [[numbers-lie#c8|mean and median]]. Now drag the last slider. If valuable readers are more likely to block ads, or to leave after a glance, multiplying the averages overstates the income. [[expected-value#step3|Expected values can always be added]]. They can be multiplied only when the quantities have nothing to do with each other.

The long tail shows up in measurements too. Gu, Johnson and Kobayashi describe 200 million showings from August 2024. To keep the income confidential they multiplied it by a factor they do not reveal, so the amounts are no use, but the proportions are. The median is only about six tenths of the average, and the standard deviation is more than three times the average. <span class="ev s">study</span>

The model packs every difference into one “spread of prices”. On a real site the differences come from particular things: where readers are, what they are reading, and which month it is. {.take}

## What do tracking, ad blocking and invalid clicks cost, and whom? {#ch9}

::: strings
toc: Tracking, blocking and fraud
:::

An ad is worth more when the reader can be recognised, and readers pay for that in privacy and waiting. Ads that are unseen or blocked, and clicks that are fake, count for nothing. {.law}

A shop assistant who remembers what you looked at last time can make better suggestions, and is also better at getting you to spend. It feels different if every shop on the street shares one notebook about you.

### What is tracking worth? {#h.track .sub3}

A third-party [[how-web-login-works#ch2|cookie]] lets advertising companies recognise the same browser on different sites. How much does a site lose without it? The answers are far apart:

{.tags}
- In 2019 Google turned off third-party cookies for a random group of users. The 500 largest publishers lost 52% of their income from them on average. <span class="ev s">study</span> Google has an interest in the result. {#k1}
- Gu, Johnson and Kobayashi used an open, industry-wide experiment in 2024. Across 200 million impressions on more than 5,000 sites, all handled by one ad management company, the average loss was 29.1%. Counting only impressions that would have had a cookie, it was 35.3%. <span class="ev s">study</span> (A working paper of 2025. I could not read the version published in PNAS in 2026.) {#k2}
- Marotta and co-authors ran no experiment. They made statistical adjustments to one company's sales records and concluded that a cookie adds only about 4%. <span class="ev s">study</span> (A preliminary draft from 2019.) {#k3}

The two experiments are better evidence, but they share a limit. When only some people have no cookie, advertisers can move their money to the people they can still recognise. Where the money would go if nobody had one is something this kind of experiment cannot answer.

**The rules today depend on the browser and the country.** In December 2026 Safari blocks third-party cookies by default, Firefox keeps them separate for each site, and Chrome allows them unless the user turns them off. The European Union and the United Kingdom require the reader's consent first, and Google makes that a condition of using its ad products there. Plans to relax this are still only proposals: the EU's is going through its legislature, and the UK's is advice the regulator gave in May 2026. A law in California requires browsers to offer, by 1 January 2027, a single setting that tells every site not to sell or share the user's information.

### What do readers pay? {#h.reader .sub3}

**Information.** A bid request sends details about you to many companies, and they see it whether or not they bid. In 2024 the US Federal Trade Commission alleged that a data company, Mobilewalla, had collected large amounts of phone data with locations from ad auctions, and kept it even when it had not won the space. The case was settled, and the allegations were not tested at trial.

::: diagram dg-bid keys=dg.bid
cap: Figure 10. One request goes to many companies. All receive the information and only one wins the space. Illustrative.
aria: Diagram: a request in the centre sends information to five buyers; one wins, and the other four lose but have seen the information too
req: Request: page, device, rough location
win: Won
lose: Lost, but saw it too
:::

**Time.** The 2025 Web Almanac counts at least one tracker on three quarters of pages on computers. In 2018 Ghostery measured the 500 most popular sites in the United States and found that each extra tracker went with about 0.5 seconds more loading time. <span class="ev t">company figure</span> Ghostery sells a blocker, and this is a correlation, not an experiment: pages with many trackers tend to have more of everything else too. For what a browser has to do with all those scripts, see [[how-chromium-renders-a-web-page#ch1|how a page is drawn]].

**Patience.** The music service Pandora ran a randomised experiment on almost 35 million listeners for 21 months. The more ads people heard, the less they listened, and the long-run effect was three times what a one-month test would have shown. <span class="ev s">study</span> (One of the authors worked for Pandora.) Web pages may differ. Still, it is a reminder that the cost of more ads arrives slowly and does not show in short-term figures.

### What counts as a valid showing? {#h.valid .sub3}

::: diagram dg-seen keys=dg.seen
cap: Figure 11. Being served is not being seen. Illustrative; the widths are not proportions.
aria: Diagram: four boxes, each narrower than the last, an ad is requested, starts to download, is half visible for a second, and is looked at by a person, with the reasons for each loss on the right
s1: Ad requested
s2: Starts to download
s3: Half shown for 1 s
s4: Someone looks
l1: unsold or blocked
l2: too far down the page
l3: no one can promise it
:::

AdSense counts an impression once the ad begins to download. <span class="ev d">official</span> The industry standard for a **viewable** ad asks for more: at least half its pixels on screen for one continuous second, or two seconds for video. Note that “viewable” means it had a chance to be seen, not that anyone looked.

**Blocking.** eyeo, which sells ad-filtering technology, estimates that 1.1 billion people were using a blocker at the end of 2025. <span class="ev t">company figure</span> For a site, those views bring no ad income. As for readers, Mozilla compared Firefox users who installed a blocker with similar users who did not, and found that the first group spent 28% more active time browsing. <span class="ev s">study</span> The groups were matched, not randomised.

**Invalid clicks.** AdSense forbids clicking ads on your own site, asking others to click, using software to click, and layouts that invite accidental clicks. Income traced to these is taken back, which is why the “estimated earnings” shown during the month differ from the final figure, and serious cases lose the account. <span class="ev d">official</span> The reason is simple. A fake click spends an advertiser's money and buys nothing.

“Blocked”, “viewable” and “invalid” are defined and measured differently from one report to another. Multiplying percentages taken from different reports does not give a reliable result. {.take}

## What is still unknown about online ads? {#ch10}

::: strings
toc: What is still unknown
:::

Courts, browsers and algorithms are all changing the rules at once, and nobody can say for sure whether sites will end up with more or less. {.law}

Halfway through a football match, one person is changing the size of the goal, another is swapping the ball and a third is replacing the goalkeeper. If you want to guess the score, you first have to work out which way each change pushes. Online advertising is in that position now. This chapter was written in December 2026 and will date faster than the rest.

::: diagram dg-open keys=dg.open
cap: Figure 12. Three parties are changing the rules at once, and the effect of each on what sites earn is unclear. Illustrative.
aria: Diagram: three boxes, courts, browsers and bidding algorithms, each with an arrow to what sites earn and a question mark beside it
a: Courts
b: Browsers
c: Bidding software
la: share bid data
lb: allow tracking?
lc: compete or bid low
out: What sites earn
:::

**A court has ordered changes. What will they do?** The 2025 ruling found that Google had broken the law. The ruling of 2 September 2026 says what should be done about it. The judge rejected three structural demands, including the sale of the ad exchange. The court accepted most of the demands about conduct: the exchange must connect to Prebid, an open-source bidding system, send bids to rival ad servers on the same terms, and give publishers their auction data. The order is to last six years and apply worldwide. <span class="ev c">court</span>

None of this is in force yet. On 2 October the two sides filed a joint draft of the final judgment, with several deadlines still in dispute. The draft says that it does not apply to AdSense. <span class="ev c">court</span> The public copy of the case file that I read on 23 December shows no final judgment and no appeal, though the copy may be incomplete. There is no evidence yet on whether sites will earn more.

**What are ads worth without tracking across sites?** Google built a set of technologies to replace third-party cookies. In the experiment by Gu and co-authors above, they recovered only 4.2% of the loss. In 2025 Chrome decided to keep letting users choose about cookies, and most of the replacement was retired. <span class="ev d">official</span> I found no experiment that measures a world in which everyone's cookies are gone.

**Could bidding algorithms learn not to compete?** Banchio and Skrzypacz had simple learning algorithms take part in auctions over and over. Under first price they settled on very low bids, and under second price they did not. Telling them the lowest bid that would have won brought competition back. <span class="ev s">study</span> (A computer simulation with two bidders whose values never change.) The buyers in Chapter 4 did not do this, because I let them see what rivals had bid and did not let them experiment. Which of these the real market resembles is not clear.

{.tags}
- Could the time and data that ads cost readers be shown to sites and advertisers, the way a price is? {#o1}
- How different is the money that audits could not trace from the money that they could? {#o2}
- If AI answers questions directly and fewer people visit pages ([[how-search-engines-rank-pages#ch10|How Search Engines Rank Pages, chapter 10]]), are those who still come worth more or less? {#o3}

There are many questions I have not listed. This essay leaves out ads in phone apps and on television in particular. {.take}

## How do you estimate what a page could earn? A range, not a number {#ch11}

::: strings
toc: Estimate a range
:::

When several things are unknown, the honest answer is a range. The largest unknown decides almost all of its width. {.law}

The income model in Chapter 8 multiplies four numbers as if we knew each of them. This chapter uses the same product and admits that three of them are unknown.

If a friend asks how long the drive to another city takes, you say “four to six hours”, not “4 hours and 52 minutes”. An exact figure would only show that you had not thought about traffic.

::: diagram dg-mult keys=dg.mult
cap: Figure 13. Four numbers multiplied together. The first can be counted. The others have to be estimated.
aria: Diagram: page views, ads seen per view, price per thousand showings and share kept, four boxes multiplied to give income, with the last three marked as estimates
v: Page views
a: Ads seen
p: Price
s: Share kept
known: can be counted
guess: estimates, each with a range
out: A range of income
:::

::: lab ch11-model
model.title: Put what you don't know into the sum
model.how: Each slider sets a middle value or how unsure you are of it. “3× either way” means there are 8 chances in 10 that the truth lies between a third of the middle value and three times it. The middle values are placeholders of mine, so put in your own. The range is only as good as the numbers you enter.
ctl.views: Page views a month
ctl.price: Middle price per 1,000
ctl.kp: Unsure of the price
ctl.ka: Unsure of ads seen
fixed: Held fixed: a middle value of 2 ads seen per page view; the site keeps 60%, 1.2× either way.
cv.aria: Curve: monthly income on a logarithmic horizontal axis, high in the middle and low at both sides, with the 8 in 10 range shaded
cv.x: Income a month ($, each step is 10×)
cv.y: Likelihood
read.lo: Low end
read.hi: High end
read.rpm: As page RPM
read.all: Everything bad, to everything good
say.line: On your settings, there are 8 chances in 10 that it lies between <em>{a} and {b}</em>. The high end is {k} times the low end. Quoting only the middle, {m}, would hide that gap.
:::

At the starting settings, twenty thousand views give between ${=ch11.lo} and ${=ch11.hi} a month. This is not a forecast for any site. Look at the width: the high end is {=ch11.k} times the low end, almost entirely because the price is uncertain. Drag “unsure of ads seen” to its lowest and the range narrows only slightly. Drag “unsure of the price” down and it tightens at once. So to estimate better, start by finding out about whatever you are least sure of. Multiplying all the worst cases together gives a much wider range, because it is rare for everything to go wrong at once.

AdSense's own help page also says it is hard to know in advance how much you will earn, and that its calculator gives only an estimate. <span class="ev d">official</span>

If you see someone post their earnings, or are thinking of putting ads on a page of your own, these questions help:

{.qs}
- **Is the figure CPM or page RPM?** One is what an advertiser pays and the other is what a site receives. They can differ by a factor of two or more. {#q1}
- **Where were the readers, what were they reading, and in which year and season?** If a figure does not say, do not apply it to yourself. {#q2}
- **Who measured it?** Was it a sample, an audit of volunteers, or a company's report on its own service? Earnings that people post are often from their best month. {#q3}
- **Where does the share start from?** “80%” and “68%” can describe the same money. {#q4}
- **What do readers pay?** One more ad slot shows up in income immediately. A slower page, and readers who do not come back, take much longer to show. {#q5}
- **What would you lose without ads?** With few views, even the high end of the range may be small. Knowing that leaves you freer to decide whether to have them. {#q6}

This essay has not said whether you should run ads, or which company is better. That depends on your readers, and on what you made the site for. {#p.end}

In a sentence: ad space is auctioned one showing at a time, the price depends on who is looking, the layers in between take their cut first, and the page gets what is left. So the only honest forecast is a range. {#sum .sum}

::: footer
**Official pages (read 23 December 2026).** AdSense Help: revenue share, questions about its change, payment thresholds and dates, the auction, RPM, how impressions are counted, viewability, invalid traffic, closed accounts, how much you will earn; the first-price question page, now withdrawn, in a web archive copy of November 2024. Ad Manager Help: auction model, 2019 release notes; guide to the unified first-price auction. Authorized Buyers: OpenRTB guide. YouTube Help: revenue share. Google's EU user consent policy. Google Ads Help: actual cost per click, Ad Rank. Google's blog: March and May 2019, October 2021, November 2023; notices on keeping cookie choice in Chrome and on retiring Privacy Sandbox technologies. WebKit and MDN on third-party cookies. MRC guideline on viewable impressions. {#docs}

**Court and regulator.** United States v. Google (E.D. Va., 1:23-cv-108), opinion of 17 April 2025; order and remedies opinion of 2 September 2026 (unsealed 16 September); the parties' proposed final judgment of 2 October 2026. European Parliament, legislative progress page on the Digital Omnibus, updated 13 December 2026; the UK regulator's advice as described by the law firm Lewis Silkin, May 2026; California's privacy agency on AB 566. Federal Trade Commission, Mobilewalla, Federal Register, 6 December 2024. {#court}

**Studies.** Edelman, Ostrovsky and Schwarz 2007; Ostrovsky and Schwarz, working paper of 2009 (published in the JPE in 2023); Goke and others 2021; Despotakis, Ravi and Sayedi, working paper of 2019; Banchio and Skrzypacz 2022; ISBA and PwC 2020 and 2023; ANA 2023 and first quarter of 2026; Pachilakis and others 2021; Marotta, Abhishek and Acquisti, draft of 2019; Google's 2019 cookie experiment; Gu, Johnson and Kobayashi, working paper of 2025; the Pandora ad-load experiment, 2024; Mozilla on ad blocking; Web Almanac 2025. Company figures: Mediavine, Ghostery 2018, eyeo 2026, WeForAds 2026. AdExchanger report of September 2017. {#studies}

**Models.** Except for the paper's example in Chapter 5, every setting is mine. Chapters 4 and 6 assume that bidders' values are independent and uniform. Chapters 8 and 11 assume that prices are lognormal. No data set with a restricted licence is used. Addresses and what was checked are in BRIEF.md. This essay was written by Claude Code (claude-opus-5-6). {#models}
:::

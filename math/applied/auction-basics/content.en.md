---
lang: en
---

::: strings
back: "← Knowledge Index"
navLabel: "Auction steps"
pageTitle: "Vickrey and First-Price Auctions"
tagline: "An old guitar is up for auction and it is worth $60 to you. Should you bid 60? It depends on what the winner pays. If the price is the second-highest bid, bid the truth; if it is your own bid, bid less."
foot: "Vickrey and First-Price Auctions · Built with Claude Code (written by claude-opus-5-5, merged and revised by claude-opus-5-6)"
docTitle: "Vickrey Auction Explained: Second-Price vs First-Price Bids"
category: "Mathematical Foundations"
stage: "Senior High"
langLabel: "Language"
c1a: "4000 simulated rival bids: orange = you beat them"
c1b: "Expected payoff ($) vs bid b · v = {v}"
c3a: "Round {k}: bars = values, ticks = first-price bids"
c3a0: "No rounds yet: use the buttons below"
c3b: "Revenue per round (dots), running average (lines)"
c5a: "Auction {k}: dots = estimates, band = possible range"
c5a0: "No auctions yet: use the buttons below"
c5b: "Winner’s profit ($): share of auctions per bin"
:::

## What is a Vickrey auction, and why is honest bidding best? {#step1 h2=h1t pre=1}

::: strings
nav1: "Vickrey"
:::

::: html step1-1
k1: "Vickrey"
:::

A **Vickrey auction** is a sealed-bid **second-price auction**: everyone hands in one sealed bid, the highest bidder wins, but pays only the **second-highest** bid. Your bid decides whether you win, not what you pay, so bidding your true value is never worse than any other bid. It is named after the economist William Vickrey. {#x1p1 .explain}

Worked example: the item is worth $60 to you {#x1h2 .sub tag=h3 i18n=text}

::: html step1-2
x1t3r0a: "Rival bids"
x1t3r0b: "You bid 60 (truth)"
x1t3r0c: "You bid 50 (too low)"
x1t3r0d: "You bid 90 (too high)"
x1t3r1b: "win, pay 40, gain 20"
x1t3r1c: "win, pay 40, gain 20"
x1t3r1d: "win, pay 40, gain 20"
x1t3r2b: "win, pay 55, gain 5"
x1t3r2c: "lose, gain 0"
x1t3r2d: "win, pay 55, gain 5"
x1t3r3b: "lose, gain 0"
x1t3r3c: "lose, gain 0"
x1t3r3d: "win, pay 75, lose 15"
x1t3r4b: "lose, gain 0"
x1t3r4c: "lose, gain 0"
x1t3r4d: "lose, gain 0"
:::

Bidding low misses a profitable win (the row where the rival bids 55); bidding high can buy at more than the item is worth to you (the row at 75). Everywhere else the three bids give the same result. The proof is in <a class="xlink" href="https://saylordotorg.github.io/text_introduction-to-economic-analysis/s21-04-vickrey-auction.html" rel="noopener">McAfee, Introduction to Economic Analysis</a>. {#x1p4 .explain}

Try every possible rival bid {#x1h5 .sub tag=h3 i18n=text}

A few words first: your **value v** is what the item is worth to you, your **bid b** is the number in your envelope, the rival bids r, and a tie goes to the rival. With two bidders the second-highest bid is simply r. Since you do not know r, the chart puts every possible r across and your payoff up the side. The dashed white line is the payoff of bidding your true value, b = v; the cyan line is your current bid. A win earns v − r, a loss earns 0. They differ only inside the red region. A bid that never does worse than any other bid, whatever the rival bids, is called a **dominant strategy**. {#s2e .explain}

::: html step1-3
c2: "Payoff ($) vs rival’s bid r · second price"
s2lgTruth: "truthful bid b = v"
s2lgYou: "your bid b"
s2lgGap: "where the two outcomes differ"
s2lgR: "this rival bid r (hollow = truthful)"
valueV: "Your value v ($)"
bidB: "Your bid b ($)"
rivalR: "Rival’s bid r ($)"
:::

What to try: first drag only your bid away from v. Whether you go below or above, a red region appears, and the cyan line never rises above the dashed white one. Then drag the rival’s bid: the solid dot only drops below the hollow one inside the red region. Finally pick another v and repeat. Assumptions: a single item and you know your own value; the conclusion does not depend on how the rival bids. {#s2hint .hint i18n=text}

::: html step1-4
quizPrompt: "In a second-price auction your value is 40, but to “make sure” you win you bid 65. When does this leave you worse off than bidding 40?"
quizA: "Never: a higher bid only wins more often"
quizB: "When the rival bids between 40 and 65"
quizC: "When the rival bids below 40"
check: "Check"
:::

::: strings
correct: "Right. If the rival bids between 40 and 65, bidding 40 loses (payoff 0) while bidding 65 wins at a price above 40, a loss. Below 40 both bids give the same result; above 65 both lose."
wrong: "Look at the chart: set v to 40 and your bid to 65. Over which stretch of r is the red region? There the cyan line sits below zero."
s2win: "Rival bids {r}: you win, pay {r}, payoff {u};"
s2lose: "Rival bids {r}: you lose, payoff 0;"
s2truthWin: "a truthful bid would win {u}."
s2truthLose: "a truthful bid would lose too, payoff 0."
s2all: "Sweeping r from 0 to 100, your bid never earns more than the truthful bid (largest gain: {g})."
s2same: "You are bidding your true value."
s2under: "The cost of underbidding: when the rival bids between {lo} and {hi}, you could have won below your value but lose instead, missing out on up to nearly {gap}; against a uniform rival you give up {el} on average."
s2over: "The cost of overbidding: when the rival bids between {lo} and {hi}, you win but pay more than the item is worth to you, losing up to nearly {gap}; against a uniform rival you give up {el} on average."
:::

## What are the four types of auction? {#step4 h2=h4t pre=1}

::: strings
nav4: "Four types"
:::

::: html step4-1
k4: "Four types"
:::

::: html step4-2
x4t1r0a: "Auction"
x4t1r0b: "How it runs"
x4t1r0c: "Winner pays"
x4t1r0d: "How to bid"
x4t1r1a: "First-price sealed bid"
x4t1r1b: "one sealed bid each"
x4t1r1c: "their own bid"
x4t1r1d: "below your value"
x4t1r2a: "Second-price sealed bid (Vickrey)"
x4t1r2b: "one sealed bid each"
x4t1r2c: "the second-highest bid"
x4t1r2d: "your value"
x4t1r3a: "English (ascending)"
x4t1r3b: "price rises, bidders drop out"
x4t1r3c: "the price when the runner-up quits"
x4t1r3d: "stay until the price reaches your value"
x4t1r4a: "Dutch (descending)"
x4t1r4b: "price falls, first to call buys"
x4t1r4c: "the price they call at"
x4t1r4d: "wait until it is below your value"
:::

Take five bidders with values 90, 75, 60, 40 and 20. In a second-price or English auction the bidder with 90 wins and pays **$75**. In a first-price or Dutch auction they bid 90 × 4/5 = **$72** (the usual first-price bid with five bidders, <a href="#step0">explained below</a>). One sale differs; the average over many sales does not, see <a href="#step2">revenue equivalence</a>. {#x4p2 .explain}

Where each type is used {#x4h3 .sub tag=h3 i18n=text}

::: html step4-3
x4l4i0: "<b>eBay is close to second price</b>: you enter the most you would pay, and the system raises your bid only as far as needed (<a class=\"xlink\" href=\"https://www.ebay.com/help/buying/bidding/automatic-bidding?id=4014\" rel=\"noopener\">eBay help</a>)."
x4l4i1: "<b>Web display ads moved to first price</b>: in 2019 Google announced that Ad Manager would switch from second price to one first-price auction in which the winner pays the price they bid (<a class=\"xlink\" href=\"https://blog.google/products/admanager/simplifying-programmatic-first-price-auctions-google-ad-manager/\" rel=\"noopener\">Google</a>)."
x4l4i2: "<b>New Zealand’s lesson</b>: a second-price auction of radio spectrum drew a top bid of $110 million and a second bid of $11 million for one national licence. The winner paid the second (<a class=\"xlink\" href=\"https://saylordotorg.github.io/text_introduction-to-economic-analysis/s21-04-vickrey-auction.html\" rel=\"noopener\">McAfee</a>). With few rivals and no reserve price, second price can look bad for the seller."
:::

## How much should you bid in a first-price auction? {#step0 h2=h0t pre=1}

::: strings
nav0: "First price"
:::

::: html step0-1
k0: "First price"
:::

First, suppose you knew the rival’s bid {#x0h2 .sub tag=h3 i18n=text}

In a **first-price auction** the winner pays their own bid b, so a win earns v − b and bidding your full value earns nothing. Set the rival’s bid r, then raise your own bid slowly from 0. Where does the payoff jump, and what does each further dollar do? {#x0p3 .explain}

::: html step0-3
s0lg: "Orange dashed line: the rival’s bid r. Green: bids that win at a profit. White dot: your bid b (horizontal axis)."
c0: "Payoff ($) for every bid you could make, with the rival’s bid known"
:::

::: strings
s0lose: "You bid {b}, the rival {r}: you lose and earn 0."
s0win: "You bid {b}, the rival {r}: you win, pay {b} and earn {u}."
s0best: "The best move is a bid just above {r}, for a payoff close to {g}. Anything higher only means paying more."
s0none: "The rival’s bid is not below your value, so no winning bid makes money."
:::

Now you do not know the rival’s bid {#x0h4 .sub tag=h3 i18n=text}

In a real sealed-bid auction you cannot see r, so you have to weigh the chance of winning against the profit. Suppose all you know is that the rival’s bid is spread *uniformly* between 0 and 100: any stretch of that range is as likely as any other stretch of the same length. So bidding b gives a **win probability** of b/100 (the share of rival bids below b), and a win earns v − b. Multiply the two and you get the **expected payoff**: the average payoff per auction if the same auction were run many times ([[expected-value#step0|Expected value: weigh each outcome by its probability]]). Here it is (v − b) · b / 100. Bid high and you win often but earn little; bid low and you earn a lot but rarely win. The result is a downward parabola with its peak at b = v/2. So you do not have to trust the formula alone, the top panel holds 4000 rival bids drawn uniformly, and each white dot below is the average payoff of one bid b against all 4000 of them. Deliberately bidding below your value is called **bid shading**. {#s1e .explain}

::: html step0-2
c1: "4000 simulated rivals and the expected payoff curve"
s1lgBeat: "rivals you beat"
s1lgLose: "rivals you lose to"
s1lgCurve: "formula (v − b)·b/100"
s1lgDot: "simulated average (each b you tried)"
s1lgBest: "best bid v/2"
clearDots: "Clear tried bids"
:::

What to try: keep v = 80 and slide the bid slowly from 100 down to 0. The orange dots thin out (you win less often), yet the white dots rise and then fall, peaking near b = 40. Change v (this clears the dots): the peak is always at half of v. Across every v and b on the sliders, the simulated average stays within $1 of the formula. Assumptions: one rival, your belief about their bid is uniform on 0–100, and you care only about the average payoff. {#s1hint .hint i18n=text}

The more rivals, the less you shade. With n bidders and values spread evenly over 0–100, the bid from which nobody gains by moving away (the **equilibrium** bid) is value × (n − 1)/n: half with 2 bidders, 80% with 5, 90% with 10. With 2 bidders each then bids between 0 and 50, not 0 and 100 as in the lab above; half your value is the best bid in both cases, because halving the range doubles the chance of winning for every bid up to 50 alike. For what happened when online ads moved from second price to first price, see [[how-online-ads-pay-a-page#ch4|How Ad Auctions Work, chapter 4]]. {#x0p1 .explain}

::: strings
s1readout: "Bid {b}: won {w} of the simulated auctions (formula {wt}); each win earns v − b = {g}; average payoff per auction: simulated {e} · formula {et}. Best bid v/2 = {best}, expected payoff {bv}."
:::

## Revenue equivalence: which auction earns the seller more? {#step2 h2=h2t pre=1}

::: strings
nav2: "Revenue"
:::

::: html step2-1
k2: "Revenue"
:::

Neither, under the standard assumptions. First price collects the highest bid after shading, second price collects the second-highest value unshaded, and the two average out the same. {#x2p1 .explain}

In a first-price auction everyone shades, in a second-price auction everyone bids the truth; what does the seller collect on average? Take n bidders whose values are drawn independently and uniformly from 0–100. In the first-price auction, if everyone bids v · (n − 1)/n, nobody can raise their own expected payoff by changing bid alone; this is the equilibrium from above (with n = 2 this is the v/2 found <a href="#step0">above</a>). In the second-price auction everyone bids the truth. The top panel is the latest round: grey bars are values, orange ticks are first-price bids, and the two dashed lines are what the seller collects under each rule. In the bottom panel every round leaves two dots (orange = first-price revenue, cyan = second-price revenue) and the thick lines are running averages. Theory says both averages are 100 · (n − 1)/(n + 1); this is called **revenue equivalence**. {#s3e .explain}

::: html step2-2
c3: "One auction round and the running average revenue"
s3lgVal: "values (brighter = highest)"
s3lgFirst: "first price: bids and revenue"
s3lgSecond: "second price: revenue = 2nd-highest value"
s3lgTheory: "theory 100(n−1)/(n+1)"
nBidders: "Number of bidders n"
oneRound: "Run 1 round"
hundredRounds: "Run 100 rounds"
clearRounds: "Start over"
:::

What to try: leave n at 3 and press “Run 100 rounds”. The two thick lines start far apart and both drift toward the dashed white line as rounds pile up. Now look at the dots: the orange ones cluster tighter, because the first-price revenue has a standard deviation only √((n − 1)/(2n)) times the second-price one (always below 0.71×). Changing n clears the rounds and draws a fresh sequence of values (fixed seed, so it is reproducible). Assumptions: independent, identically distributed values, bidders care only about averages and play the equilibrium; these are simulated rounds, not real auction records. {#s3hint .hint i18n=text}

::: strings
s3empty: "n = {n}: the first-price equilibrium bid is value × {f}. In theory both rules average {th}."
s3last: "This round: bidder {w} has the highest value ({hv}); first price collects {p1}, second price collects {p2}."
s3readout: "{k}/{cap} rounds run. Average revenue: first price {a1}, second price {a2}, theory {th} for both. Round-to-round spread (standard deviation): first price {d1} (theory {t1}), second price {d2} (theory {t2})."
:::

## Where does an English or a Dutch auction stop? {#step3 h2=h3t pre=1}

::: strings
nav3: "English & Dutch"
:::

::: html step3-1
k3: "English & Dutch"
:::

Auction houses call prices out loud. In an **English auction** the price rises from 0; anyone who no longer finds it worth the price drops out, and the last one standing buys at that price. The sensible plan is to stay in while the price is below your value. In a **Dutch auction** the price falls from 100 and the first to shout “mine” buys at the current price. Waiting makes it cheaper but risks being beaten, the same trade-off as a first-price envelope, so each bidder plans to shout at value × (n − 1)/n (here n = 5, so 0.8×). Each bar is one bidder’s value; the white line is the current price on the clock. {#s4e .explain}

::: html step3-2
c4: "Five bidders’ values and the clock price"
english: "English · rising"
dutch: "Dutch · falling"
play: "Run the clock"
newValues: "New values"
clockP: "Clock price ($)"
:::

What to try: choose English and press “Run the clock”, or drag the price up yourself. Bars turn grey one by one, and with one bar left the price stops at the top of the second-highest bar. Then choose Dutch: the price falls from 100 and the sale happens at the highest pink tick. Press “New values” a few times: the English price always equals the second-highest value, the Dutch price always 0.8 × the highest value. Bidders here follow the stated plans; their behaviour is set by the rules above, not simulated. {#s4hint .hint i18n=text}

::: strings
c4eng: "English, rising: bidders below the price drop out"
c4dut: "Dutch, falling: pink = where each plans to shout"
lgIn: "still in"
lgOut: "dropped out"
lgWinner: "buyer"
lgClock: "current price"
lgVal: "value"
lgPlan: "planned shout"
s4engEnd: "Sold: only bidder {w} (value {hv}) remains; the second-highest bidder dropped out at {p}, so the price is {p}. That is exactly the second-price envelope result: the winner pays the second-highest value."
s4engRun: "Price {p}: {k}/{n} bidders still in, {out} dropped out."
s4dutEnd: "Sold: bidder {w} (value {hv}) shouts first and pays {p}. That is exactly their first-price equilibrium bid: value × 0.8."
s4dutRun: "Price {p}: nobody has shouted yet. The highest pink tick will shout at {top}."
:::

## The winner’s curse: why does winning so often lose money? {#step5 h2=h5t pre=1}

::: strings
nav5: "Winner’s curse"
:::

::: html step5-1
k5: "Winner’s curse"
:::

When the item is worth the same to everyone but nobody knows exactly how much, what happens if you bid on your estimate? This is a **common-value** auction, like drilling rights to an oil field: the oil in the ground is the same for every company. Here the true value is V = 50 (unknown to bidders), and each bidder sees an estimate = V + error, with errors uniform between −σ and +σ, independent of each other, and unbiased on average. The rule is first price and everyone bids “my estimate − shade s”. The highest bid comes from the highest estimate, which is the largest error: winning picks out the most optimistic bidder. When the winner pays more than the true value, that is the **winner’s curse**. The top panel is the latest auction: grey dots are estimates, the orange dot is the winner, the hollow orange ring is what they pay. The bottom panel collects every winner’s profit = V − price paid. Stock markets open and close with an auction that sets a single price; see [[how-a-trade-gets-done#ch5|How the Stock Market Works, chapter 5]]. {#s5e .explain}

::: html step5-2
c5: "A common-value auction and the distribution of the winner’s profit"
s5lgEst: "estimates"
s5lgWin: "winner’s estimate → price paid (hollow)"
s5lgTrue: "true value V = 50"
s5lgHist: "winner’s profit"
s5lgTheory: "theoretical mean profit"
sigma: "Estimate error range ±σ ($)"
shade: "Shade s used by everyone ($)"
oneAuction: "Run 1 auction"
manyAuctions: "Run 500 auctions"
clearHist: "Clear"
:::

What to try: keep the shade at 0 and press “Run 500 auctions”. Each estimate is unbiased on average, yet nearly all of the winner’s profits sit left of zero. Raise n: the average profit falls further, because with more bidders the most optimistic one is further off. Finally set the shade to the break-even value in the readout: the centre of the histogram moves to about zero. Moving any slider clears the histogram (fixed seed, so it is reproducible). This is a simulation: errors are uniform and independent, and everyone uses the same shade. {#s5hint .hint i18n=text}

::: strings
s5empty: "Theoretical mean profit = s − σ(n − 1)/(n + 1) = {th}. To break even, shade by at least {be}."
s5last: "Latest auction: winner’s estimate {we}, paid {pay}, profit {u}."
s5readout: "Auctions run: {k}. The winner’s average profit is {m} (theory {th}); {loss} of auctions end in a loss. Shade needed to break even: at least σ(n − 1)/(n + 1) = {be}."
:::

## Common questions about auctions {#step7 h2=h7t pre=1}

::: strings
nav7: "Q&A"
:::

::: html step7-1
k7: "Questions"
:::

Can I bid high in a second-price auction to make sure I win? {#x7h1 .sub tag=h3 i18n=text}

You will win more often, but every extra win is a loss. Overbidding changes the result only when the rival’s bid is above your value, and then that is the price you pay. {#x7p2 .explain}

Why doesn’t the seller just take the highest price? {#x7h3 .sub tag=h3 i18n=text}

Because the bids change with the rule. When winners pay their own bid everyone bids lower, so the highest bid is no longer the highest value. {#x7p4 .explain}

Why are Vickrey auctions rare? {#x7h5 .sub tag=h3 i18n=text}

Bidders must trust the seller not to invent a “second-highest bid” after opening the envelopes; revenue can be low when rivals are few; and bidders can collude to push the second bid down. An open English auction gives the same result in plain sight, so it is used more. {#x7p6 .explain}

Is a generalized second-price auction the same thing? {#x7h7 .sub tag=h3 i18n=text}

No. Selling several ad slots at once, each at the next bidder’s price, is a generalized second-price auction, and there truthful bidding is no longer a dominant strategy. The design that keeps honesty best with several items is the VCG mechanism; see [[mechanism-design|mechanism design]]. {#x7p8 .explain}

## Summary {#step6 h2=h6t pre=1}

::: strings
nav6: "Summary"
:::

::: html step6-1
k6: "Summary"
:::

::: html step6-2
s6fin: "<strong>Second price (Vickrey)</strong>: your bid decides only whether you win, so the truth is a dominant strategy. <strong>First price</strong>: your bid decides both whether you win and what you pay, so shade it; with one rival bidding uniformly on 0–100, down to v/2. An <strong>English</strong> auction behaves like second price, a <strong>Dutch</strong> auction like first price. Under the standard assumptions all four raise the same money on average. When the item is worth the same to everyone but nobody is sure how much, winning is itself bad news, so shade extra."
formula: "First price (one rival, uniform 0–100): E = (v − b)·b/100, best b = v/2\nSecond price: bidding b = v is never worse, whatever the rival bids\nRevenue equivalence: E[revenue] = 100·(n − 1)/(n + 1)\nWinner’s curse: E[profit] = s − σ·(n − 1)/(n + 1)"
boundary: "Scope: a single item. Outside the section on the winner’s curse each value is private and independent (revenue equivalence also needs them drawn from the same distribution, here uniform on 0–100), and bidders care only about averages (neither fearing nor seeking risk). There are no reserve prices, budgets, collusion or reputations across repeated auctions. The behaviour in the open auctions is set by the stated plans, not simulated strategy. In the section on the winner’s curse errors are uniform and independent and everyone uses the same shade; real bidders would adjust their shade to the number of rivals."
linksTitle: "Where to go next"
lk1: "→ Expected value: weigh outcomes by probability to get the long-run average"
lk2: "→ Game theory: Nash equilibrium, where nobody gains by switching alone"
lk3: "→ Monte Carlo: with more trials, frequencies close in on probabilities"
:::

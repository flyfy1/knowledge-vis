---
lang: en
---

::: strings
doc.title: Where Money Comes From · a long essay you can play with
doc.desc: The number in your bank account is not a stack of banknotes in a vault. What it is, who creates it, and why each year it buys a little less. Eight models you can drag.
back: ← Knowledge index
lang.label: Language
:::

::: prose hero
Economics and money · a long essay you can play with {#hero.kicker .kicker tag=div i18n=text}
:::

# Where money comes from {#hero.title}

::: prose hero-2
The number in your account,<br>and who wrote it there {#hero.sub .sub}

Open your banking app and you see a number. It is not a stack of banknotes in a vault with your name on it. So what is it? Who created it? And why does the same number buy a little less every year? The nine chapters below answer this one question, and eight models you can drag help you see each step. {#hero.lead .lead i18n=text}

This page was written by an AI. The models are simplifications built to show one mechanism, not measurements of reality. Several points in monetary economics are still disputed. I set out the mechanisms each side relies on and state my confidence. This page explains mechanisms only. It is not advice on borrowing, saving or investing. {#hero.note .note i18n=text}
:::

::: strings
toc.aria: Contents
:::

## Contents {#toc.title}

::: strings
toc.1: Money is an IOU everyone accepts
toc.2: Loans create deposits out of nothing
toc.3: A bank with no losses can still fail
toc.4: Does more money mean higher prices?
toc.5: Who loses money to inflation
toc.6: Interest is the price of time
toc.7: How a mortgage gets paid off
toc.8: How the central bank's rate reaches your mortgage
toc.9: Same burger, different prices
toc.10: What you can now work out yourself
:::

## Money is an IOU everyone accepts {#ch1.title}

::: prose ch1
Money is not a thing. It is an IOU. Whichever IOU everyone is willing to accept becomes money. {#ch1.law .law i18n=text}

Imagine a small town with no money. The baker wants fish, the fisherman wants shoes, and the cobbler wants bread. Each of the three has something the others want, yet no two of them can trade. The fisherman doesn't need bread, and the cobbler doesn't need fish. To trade by swapping goods directly, you have to find someone who **happens to have what you want and happens to want what you have**. {#ch1.p1}

The fix is to keep a record. The baker takes the fish and writes the fisherman a note: “I owe you one loaf of bread.” The fisherman takes the note to the cobbler and buys shoes with it. The cobbler then takes the note to the baker and collects his bread. The accounts balance, and all three get what they wanted. This only works if everyone who receives a note trusts the person who wrote it. {#ch1.p2}
:::

::: prose ch1-2
### 48 people, 8 kinds of goods, 3 ways to pay {#ch1.lab.title}

Each person makes one kind of good and wants another. Every round, everyone is paired off at random. The three rows of dots are the same group meeting in the same order; only the way they pay differs. A lit dot means that person has got the good they wanted. Drag the number of goods and the trust in private IOUs, and watch the three curves separate. {#ch1.lab.how .how i18n=text}
:::

::: strings
ch1.cv: Share of people who have got the goods they need, by round, under three ways of paying
ch1.row.barter: Barter
ch1.row.personal: Private IOUs
ch1.row.bank: Bank IOUs
ch1.ctl.n: Kinds of goods
ch1.ctl.q: Trust in private IOUs
ch1.btn.restart: Restart
ch1.btn.step: Run 10 more rounds
ch1.r.round: Rounds run
ch1.r.barter: Barter: traded
ch1.r.personal: Private IOUs: traded
ch1.r.bank: Bank IOUs: traded
:::

::: prose ch1-3
The problem with barter has a name: the **double coincidence of wants**. Every trade needs two desires to match at the same moment. The more kinds of goods there are, the fewer chances there are of a match, and the faster they fall off. An IOU splits one trade into two. When you buy, you only need the seller to have what you want. What they want next, they can spend the IOU on somewhere else. {#ch1.p3}

IOUs have a problem of their own: whoever holds one must believe the person who wrote it will make good. Set trust to 100%, and private IOUs work as well as bank IOUs. Set it to 10%, and for the first 30 rounds they are no better than barter. So the best IOU is one written by a third party everyone trusts. Today that third party is the bank, and behind the bank is the central bank. The number in your account is the bank's IOU to you: “I owe you this much. You can ask for it at any time, or pass it on to someone else.” {#ch1.p4}

This model shows **why** IOUs work well, not **how** money actually appeared in history. The textbook story that barter came first and money later is disputed by anthropologists and historians, and many think record-keeping and credit came before coins. The model also leaves out forgery, default and the cost of storage. For the evidence on each side, see [[how-money-changed-shape#ch1|The History of Money, chapter 1]]. {#ch1.take .take}
:::

::: strings
ch1.see: Why exchange makes both sides better off, and what comparative advantage is: see Chapter 3 of Scarcity Moves (in Chinese) →
ch1.out.n: {n} kinds
ch1.out.q: {q}%
ch1.ax.x: Round →
ch1.ax.y: ↑ People who have traded
ch1.r.unit.round: {v} rounds
ch1.r.unit.pct: {v}%
ch1.say.n2: With only two kinds of goods, meeting the other type always leads to a trade: what you want is exactly what they have, and what they want is exactly what you have. IOUs don't add much here.
ch1.say.main: With {n} kinds of goods, <em>{stuck}</em> people can never trade under barter: nobody in town has both what they want and wants what they make. Holding a bank IOU, they can buy what they need after an average of <em>{eb}</em> rounds. Private IOUs are accepted by only {q}% of people, and it takes an average of <em>{ep}</em> rounds.
:::

## Loans create deposits out of nothing {#ch2.title}

::: prose ch2
When a bank makes a loan, it doesn't lend you someone else's deposit. It writes a new number into your account. That is how money gets created. {#ch2.law .law i18n=text}

The common account is that you deposit money at a bank, and the bank lends it to someone else. On that account, the bank is just a go-between, and the total amount of money never changes. {#ch2.p1}

What actually happens is this. You borrow 100,000 yuan from a bank to buy a car. The bank approves it and makes two entries in its books. On the asset side: “You owe me 100,000” (a loan). On the liability side: “I owe you 100,000” (the extra deposit in your account). No one's existing deposit has got smaller. A moment earlier, those 100,000 yuan of deposits didn't exist; a moment later, they do. The Bank of England puts it plainly in its public explanation: about 80% of the money in the UK is deposits created by commercial banks this way, notes and coins make up only about 3%, and most of the rest is the reserves commercial banks hold at the central bank. {#ch2.p2}
:::

::: prose ch2-2
### Looking at the whole banking system as one balance sheet {#ch2.lab.title}

Press “Make a loan” and watch both sides grow together; press “Receive a repayment” and watch money disappear. Switch between the two accounts, then press “Let banks lend until stopped” to see which limit bites first. {#ch2.lab.how .how i18n=text}
:::

::: strings
ch2.cv: Banking system balance sheet: reserves and loans on the left; deposits, central bank borrowing and capital on the right
ch2.cv2: Total deposits (the quantity of money) after each operation
ch2.seg.R: Reserves
ch2.seg.L: Loans
ch2.seg.D: Deposits
ch2.seg.B: Central bank borrowing
ch2.seg.E: Capital
ch2.mode.label: How the central bank supplies reserves
ch2.mode.textbook: Textbook: central bank sets the quantity
ch2.mode.today: Today: reserves on demand at the policy rate
ch2.ctl.k: Capital requirement (capital ÷ loans, minimum)
ch2.ctl.rr: Reserve requirement ratio
ch2.btn.loan: Make a loan (+10)
ch2.btn.repay: Receive a repayment (−10)
ch2.btn.qe: Central bank buys bonds from households (+10)
ch2.btn.limit: Let banks lend until stopped
ch2.btn.reset: Back to start
ch2.r.D: Total deposits (money)
ch2.r.cap: Capital ÷ loans
ch2.r.res: Reserves / required
ch2.r.B: Reserves borrowed from central bank
:::

::: prose ch2-3
In the default textbook setup, the bank is stopped by reserves after just one more loan: the central bank supplies 10 yuan of reserves, the reserve requirement is 10%, and deposits can't go beyond 100. This is the textbook **money multiplier**: reserves times 1 ÷ reserve ratio gives the maximum deposits possible. On this account, the central bank controls the amount of money by controlling the *quantity* of reserves. {#ch2.p3}

Switch to “Today's central bank” and the same bank keeps lending for three more loans before stopping, and what stops it is capital, not reserves. Today's major central banks describe their approach this way: they set the *price* of reserves, the policy rate, and then supply whatever reserves banks need at that price. Reserves follow loans, rather than loans following reserves. What really limits lending are three things: whether there are creditworthy people who want to borrow, whether banks have enough capital to absorb bad loans, and whether the interest rate makes the business worth doing. {#ch2.p4}

The two accounts can be checked against reality. The Federal Reserve cut the reserve requirement to zero from March 26, 2020. On the textbook formula, the multiplier should have become infinite, yet deposits did not. From August 2008 to August 2014, the US monetary base (banknotes plus reserves) grew to about 4.8 times its former level, while M2 (mostly deposits) grew only to about 1.47 times. The People's Bank of China, by contrast, still actively uses the reserve requirement as a tool: after the cut in May 2025, economists estimate the average reserve requirement for financial institutions at about 6.2%. {#ch2.p5}
:::

::: prose ch2-4
### Where this is disputed, and how sure I am {#ch2.claim.h}

{compact=1}
- <span class="tag h">Fairly confident</span> When banks make loans, they create deposits at the same time, and when loans are repaid, the deposits disappear. This is an accounting fact, and central banks' explanations agree on it. {#ch2.claim.1}
- <span class="tag h">Fairly confident</span> In systems like the US, UK and euro area, which operate through interest rates and have plenty of reserves, the quantity of reserves is not a hard limit on lending. {#ch2.claim.2}
- <span class="tag m">Even odds</span> Whether reserve requirements still bind elsewhere. In systems where reserves are tight and the central bank also adjusts reserve requirements (China, for example), they change banks' funding costs and the funds available to them. The effect is above zero, but how large it is depends on how the central bank also manages interest rates and open-market operations. {#ch2.claim.3}
:::

::: prose ch2-5
This model merges all banks into one, so it leaves out something: when you transfer a loan to a customer of another bank, your bank loses reserves. A single bank therefore cares about reserves more than the system as a whole does. The model also leaves out loan demand: in reality, “is anyone asking to borrow?” often matters more than “can banks lend?” {#ch2.take .take}
:::

::: strings
ch2.out.pct: {v}%
ch2.cv.assets: Assets
ch2.cv.liab: Liabilities + capital
ch2.cv2.y: Total deposits
ch2.cv2.x: Operations →
ch2.cv2.max: Textbook multiplier ceiling {v}
ch2.r.capv: {v}% (required {k}%)
ch2.r.resv: {r} / {need}
ch2.say.loan: That loan just made assets (loans) and liabilities (deposits) <em>both</em> go up by 10. There are now 10 more yuan of deposits in the world, and nobody's deposit has gone down.
ch2.say.repay: When a borrower repays, the deposit in their account and their loan owed to the bank both fall by 10. Those 10 yuan of deposits <em>disappear</em>.
ch2.say.qe: The central bank buys bonds from households, and when it pays, banks' reserves and households' deposits both rise by 10. On the textbook multiplier, deposits can now reach up to <em>{max}</em>.
ch2.say.stop.reserves: Stopped by <em>reserves</em>: one more loan and required reserves would fall short. In the textbook account, deposits can be at most {mult} times reserves, which is {max}.
ch2.say.stop.capital: Stopped by <em>capital</em>: one more loan and capital would fall below {k}% of loans. Reserves are not the bottleneck. {borrow}
ch2.say.borrowed: The missing {b} of reserves was borrowed from the central bank at the policy rate.
ch2.say.noborrow: No reserves were borrowed from the central bank along the way.
ch2.say.start: Where things stand: the bank has just made a loan of 10 yuan. The loan on the left and the deposit on the right have both risen by the same amount.
:::

## A bank with no losses can still fail {#ch3.title}

::: prose ch3
A bank turns money that depositors can withdraw at any time into loans that take years to come back. If enough people come for their money at once, even a bank that has lost nothing can fail. {#ch3.law .law i18n=text}

A mismatch is hidden in the balance sheet from the last chapter. Your deposit can be withdrawn at any time, while the mortgage the bank lent out takes thirty years to collect. Normally that's not a problem: few people come for their money each day, so the bank only needs to keep some cash on hand. {#ch3.p1}

The trouble is that every depositor knows this. If you hear that others are withdrawing, the most rational thing is to get there first, because those at the back of the line may get nothing. Nobody has done anything wrong; each person is protecting themselves, and the bank falls anyway. {#ch3.p2}
:::

::: prose ch3-2
### A hundred depositors, and a bank that has made no losses {#ch3.lab.title}

The bank keeps some cash and lends out the rest. A loan held to maturity pays back 1.5 times what was lent, but sold early it fetches only part of that. 20 people need their money anyway. Drag the size of the rumour and watch whether the rest follow. You can also change how much cash the bank keeps and what share of a loan's value a fire sale recovers, or switch on deposit insurance. {#ch3.lab.how .how i18n=text}
:::

::: strings
ch3.cv: A grid of one hundred depositors: who withdrew early and who got nothing
ch3.leg.need: Need the money anyway
ch3.leg.rumour: Believe the rumour
ch3.leg.follow: Follow the crowd
ch3.leg.stay: Stay
ch3.leg.unpaid: Reach the front, nothing left
ch3.cv2: The more people withdraw early, the less each yuan is worth to those who stay until the end
ch3.ctl.rho: Scared into withdrawing by the rumour
ch3.ctl.lam: Cash the bank keeps
ch3.ctl.s: Fire-sale recovery
ch3.btn.ins: Deposit insurance
ch3.btn.replay: Run another day
ch3.r.w: Depositors who withdrew early
ch3.r.thr: Tipping point
ch3.r.V: Paid per 1 yuan to those who stay
ch3.r.unpaid: Queued but got no money
ch3.r.ins: Insurer pays out
:::

::: prose ch3-3
In the default setup the bank keeps 30% in cash and has no bad loans at all. If nobody panics, the 80 people who stay get back about 1.44 yuan for every yuan at maturity. But once more than 47.5% have withdrawn early, those who stay get back less than 1 yuan. Depositors don't all wait for that line to be crossed: in the model people differ in how nervous they are, and the most nervous go to the bank when withdrawals are still a dozen or so points short of it. So a rumour needs to send only 16 people who don't need their money yet; with the 20 who did, that is 36%, the most nervous can't sit still, and the rest follow one after another until everyone is at the counter. After the fire sale, only the first 65 in line are paid. {#ch3.p3}

This is a **bank run**, and the model economists cite most often comes from Diamond and Dybvig (1983). Its key point: the same bank can end up in either of two outcomes, one where everyone stays calm and one where everyone runs, and which one happens depends on what people *believe* others will do. Real examples are not far away. On March 9, 2023, customers withdrew about $42 billion from Silicon Valley Bank in a single day, and requests for about another $100 billion were queued for the next day; regulators closed the bank that next day. That run started not from a rumour but from the bank's real losses, yet it moved so fast because of the same mechanism. {#ch3.p4}

Try raising fire-sale recovery to 100%. The tipping point disappears: if the bank can turn its loans into cash at full value, a run is pointless. This is the role of the central bank as **lender of last resort**: it lends the bank cash against its good loans as collateral, so the bank doesn't have to sell them cheap. Deposit insurance takes another route: it promises those who stay that they will get their principal back, so nobody needs to rush. Switch insurance on and send the same rumour: the insurer pays nothing, because the run never starts. In the US, deposit insurance covers $250,000 per depositor, per bank, per ownership category. China has had deposit insurance since May 1, 2015; the maximum payout to one depositor at one bank is 500,000 yuan. {#ch3.p5}

Limitations of the model: I set the depositors' panic level myself. In reality, how rumours spread and when regulators step in would change the outcome. The model also doesn't distinguish between banks that are really insolvent (liabilities exceed assets) and banks that just can't come up with cash right now (illiquid), and there is a large grey area between the two. Deposit insurance has its own cost too: when depositors stop caring what the bank does, the bank may take bigger risks. {#ch3.take .take}
:::

::: strings
ch3.out.rho: {p}% ({n} people)
ch3.out.pct: {v}%
ch3.out.s: {pct}%
ch3.cv.x: Depositors who withdrew early →
ch3.cv.y: ↑ Paid per 1 yuan to those who stay
ch3.cv.one: 1 yuan
ch3.cv.thr: Tipping point
ch3.r.people: {v} people
ch3.r.pct: {v}%
ch3.r.yuan: {v} yuan
ch3.r.none: —
ch3.say.calm: Only {w} people withdraw early, still below the tipping point of {thr}%. Those who stay get back <em>{V} yuan</em> per 1 yuan at maturity, which beats withdrawing now, so no one follows the crowd.
ch3.say.run: The rumour sends {r} people to the bank. With those who needed their money anyway, {w0} are already queuing, close to the tipping point of {thr}%. The most nervous don't wait for the line to be crossed, <em>another {c} people follow</em>, withdrawals pass the tipping point, and staying no longer pays. Even by fire-selling its loans the bank raises only {paid} yuan, and the <em>{u} people at the back get nothing</em>. If nobody had panicked, everyone would have got back at least 1 yuan.
ch3.say.runOver: The rumour sends {r} people to the bank. With those who needed their money anyway, {w0} are queuing at once, already past the tipping point of {thr}%, so staying no longer pays and <em>another {c} people follow</em>. Even by fire-selling its loans the bank raises only {paid} yuan, and the <em>{u} people at the back get nothing</em>. If nobody had panicked, everyone would have got back at least 1 yuan.
ch3.say.never: When loans can be sold at full value, however many withdraw early, those who stay lose nothing. With no tipping point, the rumour can't spread.
ch3.say.insured: With deposit insurance, those who stay are sure of getting back at least 1 yuan, so they have no reason to follow the crowd. {w} people withdraw, the bank keeps running as normal, and the insurer <em>pays out nothing</em>.
ch3.say.insuredPay: The rumour brings {w} people in together. After the bank fire-sells loans to meet them, those who stay are left with only {V} yuan per 1 yuan, and the gap is filled by insurance: the insurer pays <em>{cost} yuan</em>. Depositors lose nothing, so no one has a reason to follow the crowd.
ch3.say.insuredFail: The rumour is so large that insurance can't stop it: {w} people come together, more than the bank can raise in cash. The insurer pays <em>{cost} yuan</em>, and depositors lose nothing.
:::

## Does more money mean higher prices? {#ch4.title}

::: prose ch4
Over the long run, money grows faster than goods, so each yuan buys less. But there is a moving variable between money and prices: how fast money changes hands. {#ch4.law .law i18n=text}

The first two chapters explained how money gets created. What happens if too much is created? The oldest answer is an identity: **quantity of money × how many times each yuan changes hands in a year = prices × the amount of goods actually bought**. The left side is the money spent in a year; the right side is the value, at prices, of the goods that same money buys. Both sides describe the same thing, so they are always equal. {#ch4.p1}

The identity itself doesn't say what drives what. To read “more money leads to higher prices” into it, you need two more assumptions: that velocity is roughly stable, and that real output is set by factories, workers and technology, not by how much money there is. The second roughly holds over the long run. The first depends: when money grows extremely fast, swings in velocity are small by comparison; when inflation is low, velocity often swings as much as money does (there is a US example later in this chapter). In the short run, both often fail. The model below puts the short run and the long run side by side: sellers set prices with inertia, first raising them by last year's inflation and then slowly catching up with actual demand. {#ch4.p2}
:::

::: prose ch4-2
### A year-by-year price machine {#ch4.lab.title}

For the first six years, money grows 2% a year, just keeping pace with output, and prices don't move. From year 1, money growth switches to the rate you set. Watch the gold line (money growth), the red line (inflation) and the teal line (output above or below normal). You can drag the sliders midway, or press “supply shock” to raise production costs by 8% at once. {#ch4.lab.how .how i18n=text}
:::

::: strings
ch4.cv: Money growth, inflation and output gap by year
ch4.leg.money: Money growth
ch4.leg.infl: Inflation
ch4.leg.gap: Output above normal
ch4.ctl.gM: Money growth per year
ch4.ctl.gV: Change in velocity per year
ch4.btn.shock: Supply shock (costs up 8%)
ch4.btn.reset: Restart from year 1
ch4.btn.finish: Run all 30 years
ch4.r.year: Year
ch4.r.infl: This year's inflation
ch4.r.gap: Output above normal
ch4.r.buy: What 100 yuan from the start buys now
ch4.r.long: Long-run inflation
:::

::: prose ch4-3
The default setting raises money growth from 2% to 8%. For the first two years, sellers still adjust prices the old way, so the extra money first shows up as extra purchases, and in year 2 output is about 4.9% above normal. Then prices catch up and overshoot: in year 4, inflation reaches 8.0%, above the 5.9% it finally settles at, and during those years output falls below normal. In the end, inflation settles at 5.9%, which is exactly 8% money growth minus 2% output growth (more precisely, 1.08 ÷ 1.02 − 1). Over the long run, the extra money has only bought higher prices. Economists call this long-run **neutrality of money**. {#ch4.p3}

Now try velocity. Keep money growth at 8%, and set velocity to fall 3% a year: people hold the money they receive rather than spending it, and long-run inflation drops to about 2.7%. This is not hypothetical. From 2008 to 2014, the US monetary base rose to about 4.8 times its former level, yet consumer prices rose only about 1.8% a year on average from 2009 to 2020. M2 velocity fell from about 2.17 in early 1997 to about 1.13 in the second quarter of 2020. There was more money, but it wasn't chasing goods. {#ch4.p4}

Press “Supply shock” to see a different kind of inflation: the amount of money hasn't changed, but production costs jump (say, energy prices), so prices rise anyway while output falls. In this machine, with money growth unchanged, the price jump can't hold: the slump that follows makes prices actually fall back to their old path, and the economy swings back and forth a few times on the way. In reality prices rarely fall back like this: prices and wages are hard to cut, and central banks have to choose between holding down inflation and keeping the slump shallow, which is exactly why supply shocks put them in a bind. The 2021–2022 inflation had both forces. US M2 rose about 40% between February 2020 and March 2022, while energy and supply chains were also disrupted, and in June 2022 consumer prices were up about 9.1% on a year earlier. {#ch4.p5}
:::

::: prose ch4-4
### What causes inflation: where economists disagree, and my confidence levels {#ch4.claim.h}

{compact=1}
- <span class="tag h">Fairly confident</span> Persistent high inflation and hyperinflation both come, at root, from rapid growth in money, usually because governments print money to cover deficits. Friedman said that “inflation is always and everywhere a monetary phenomenon.” Within this range, the evidence is strongest. {#ch4.claim.1}
- <span class="tag h">Fairly confident</span> In the short run, supply shocks (energy, food, supply chains) can push up prices on their own, while also reducing output. {#ch4.claim.2}
- <span class="tag m">Even odds</span> Whether the money supply can be used to predict inflation when inflation is not high. Velocity is unstable, so many central banks have stopped targeting the money supply and instead watch interest rates and people's inflation expectations. {#ch4.claim.3}
- <span class="tag l">Just a guess</span> How much of the 2021–2022 inflation came from money, government spending and supply shocks, respectively. I think all three played a part, but researchers' estimates of the shares differ widely. {#ch4.claim.4}
:::

::: prose ch4-5
This model has only one sector, people's inflation expectations look only at last year's inflation, there are no interest rates, and there is no central bank response. So it draws the adjustment process more neatly than reality does. What it can show is three things: over the long run, money growth falls on prices; in the short run, it first falls on output; and velocity can pull the two apart. {#ch4.take .take}
:::

::: strings
ch4.see: “Your spending is someone else's income,” and how money circulates in a small town: see Chapter 8 of Scarcity Moves (in Chinese) →
ch4.out.pct: {v}%
ch4.ax.x: Year →
ch4.ax.y: ↑ % per year
ch4.cv.shock: Shock
ch4.r.yearv: Year {v}
ch4.r.pct: {v}%
ch4.r.buyv: {v} yuan's worth of goods
ch4.say.boom: Year {t}: there is more money, but prices haven't caught up yet, so people buy more first, and output runs <em>{gap}%</em> above normal. During this stretch, printing money looks like a good thing.
ch4.say.catch: Year {t}: prices are catching up, inflation is <em>{infl}%</em>, and the benefit from output is fading.
ch4.say.over: Year {t}: prices overshoot. Inflation of {infl}% is above the long-run level of {long}%, and output is actually <em>{gap}%</em> below normal.
ch4.say.slow: Year {t}: money growth has slowed, but sellers keep raising prices out of habit, so inflation of <em>{infl}%</em> is still above its long-run level of {long}%; the same money buys less, and output is {gap}% below normal.
ch4.say.below: Year {t}: inflation of <em>{infl}%</em> has dropped below its long-run level of {long}%, output is still {gap}% below normal, and the economy is still swinging back and forth.
ch4.say.wobble: Year {t}: inflation of <em>{infl}%</em> is close to its long-run level of {long}%, and output, still {gap}% below normal, is recovering.
ch4.say.settle: Inflation has settled near its long-run level of <em>{long}%</em>, and output is back to normal. Over the long run, the extra money has only bought higher prices.
ch4.say.settlePlain: Inflation has settled near its long-run level of <em>{long}%</em>, and output is back to normal.
ch4.say.flat: Money growth combined with changes in velocity exactly matches output growth, so prices barely move.
ch4.say.after: Year {t}: the shock brought no extra money, so the price jump can't hold. Output is {gap}% below normal, and the slump is pushing prices back down; inflation this year is <em>{infl}%</em>, and in the long run it returns to {long}%.
ch4.say.afterHigh: Year {t}: after prices were pushed back, the economy swings the other way: output is {gap}% above normal and inflation this year is <em>{infl}%</em>. The back-and-forth comes from sellers in the model looking only at last year; reality is not this tidy.
ch4.say.afterSmall: Year {t}: the after-effects of the shock linger; output and inflation keep swinging, each swing smaller than the last. Inflation this year is <em>{infl}%</em>, and it ends up back at its long-run level of {long}%.
ch4.say.shock: Year {t}: costs jump 8% and sellers pass it on, so inflation is <em>{infl}%</em>. There is no more money than before, so people can afford less, and output is {gapAbs}% below normal. Rising prices and a weakening economy at the same time is called <strong>stagflation</strong>.
:::

## Who loses money to inflation {#ch5.title}

::: prose ch5
Inflation doesn't destroy wealth; it moves wealth from some people's hands to others'. How much moves depends on how much of the inflation was unexpected. {#ch5.law .law i18n=text}

If prices rise 8% a year, does everyone lose? Not necessarily. If you borrowed money, what you owe is a fixed number. When prices rise, wages rise too, and that number becomes easier to pay back. The person who lent you the money gets back the same number, but it buys less. One person's loss is another person's gain. {#ch5.p1}
:::

::: prose ch5-2
### One contract, three people {#ch5.lab.title}

In year 0 a saver lends a borrower 100 yuan at a fixed rate set from the inflation everyone expects at the time: a 2% real return plus expected inflation (by default 2% expected, so 4.04%). In years 1 to 4 prices actually rise faster, then go back to the expected pace. Drag actual inflation, expected inflation and how many years wages lag, and watch the three lines (all in year-0 prices). {#ch5.lab.how .how i18n=text}
:::

::: strings
ch5.cv: Saver's real wealth, borrower's real debt, and workers' real wages by year
ch5.leg.plan: What the saver meant to get back
ch5.leg.saver: What the saver actually gets back (also what the borrower actually repays)
ch5.leg.wage: Workers' real wages (year 0 = 100)
ch5.ctl.a: Actual inflation, years 1–4
ch5.ctl.e: Inflation expected when the contract is signed
ch5.ctl.lag: Years wages take to catch up with prices
ch5.btn.ch4: Use long-run inflation from the Chapter 4 machine
ch5.r.rate: Contract rate
ch5.r.saver: Saver's actual payback in year 10
ch5.r.transfer: Transferred from saver to borrower
ch5.r.wage: Real wages workers lost out on
:::

::: prose ch5-3
In the default setting people expect 2%, but the first four years bring 8% a year. The saver planned to get back, in year 10, what 121.9 yuan buys today, but actually gets 97.0 yuan's worth. The missing 24.9 yuan doesn't vanish: it is what the borrower is spared. A worker whose pay catches up a year late earns about 5.6% less in real terms in each of the first four years, about 2.7 months' pay in all; with a two-year lag, about 5.2 months. {#ch5.p2}

Now raise “expected inflation” to 8% as well. The contract rate automatically rises to 10.16%, and the saver gets back 121.9 yuan again. **Expected inflation doesn't move wealth**, because people write it into interest rates and wage contracts. What moves wealth is **unexpected** inflation. Nominal rate ≈ real rate + expected inflation. This relationship is called the **Fisher relation**, and the next chapter uses it again. {#ch5.p3}

Who are the net borrowers in real life? Families with fixed-rate mortgages, heavily indebted companies, and the biggest borrower of all: the government. Who are the net savers? Depositors and bondholders who receive fixed interest, and people on fixed pensions. Cash and current-account balances pay almost no interest, so inflation hits them most directly. {#ch5.p4}

The model fixes interest rates so they can't be renegotiated, and it has no taxes. Wages adjust only to past prices, without regard to whether labour is scarce. In reality, floating-rate loans adjust their rates with inflation, and how fast wages catch up varies widely across industries. {#ch5.take .take}
:::

::: strings
ch5.out.pct: {v}%
ch5.out.lag: {v} years
ch5.ax.x: Year →
ch5.ax.y: ↑ In year-0 prices
ch5.cv.burst: 4 surprise years
ch5.r.pct: {v}%
ch5.r.yuan: {v} yuan
ch5.r.wagev: {v} months' wages
ch5.say.none: Realised inflation matches expectations, and the contract rate already built it in. The saver gets back the {plan} yuan they meant to, and <em>nobody gains at anyone else's expense</em>.
ch5.say.surprise: Unexpected inflation means the saver gets back only <em>{saver} yuan</em> in real terms in year 10, {transfer} yuan less than planned, and those {transfer} yuan are exactly what the borrower no longer has to repay. {wage}
ch5.say.deflation: Inflation below expectations works the other way: the saver gets back <em>{gain} yuan</em> more, and the borrower actually repays that much more. {wage}
ch5.say.wageLag: Wages catch up {lag} years late, so over those years workers lose about {m} months' real wages.
ch5.say.wageGain: Wages catch up {lag} years late, while prices rise more slowly than expected, so workers actually gain about {m} months' real wages.
ch5.say.wageNone: Wages keep pace with prices in the same year, so workers lose nothing.
:::

## Interest is the price of time {#ch6.title}

::: prose ch6
The interest rate is the price of today's money in terms of tomorrow's. Subtract expected inflation, and what's left is the real price of time. {#ch6.law .law i18n=text}

Borrowing is buying time: you get to use today money you will only earn tomorrow. Interest is the price you pay for that. In the last chapter's contract, the 4.04% rate has two parts: 2% is the price of time, what the saver asks for putting off spending; the other roughly 2% makes up for expected inflation. This is the Fisher relation in a concrete case. {#ch6.p1}

The price can be read backward. At a 4% annual rate, 104 yuan one year from now is worth 100 yuan today, and 100 yuan ten years from now is worth about 67.6 yuan today. This is called **present value**. It explains something that often confuses people: when interest rates rise, bonds already issued fall in price. An old bond still promises the same stream of future cash, but new buyers discount it at the higher new rate, so that stream is now worth less. {#ch6.p2}

Who sets this price? The central bank directly controls only the shortest-term rate, usually the rate at which banks lend each other reserves overnight (each country picks its own exact rate): the price in Chapter 2's “reserves on demand at the policy rate.” The other rates, from one-year deposits to thirty-year mortgages, are set by markets, which add their own judgements about future interest rates, inflation and risk on top. Chapter 8 looks at how long this chain of transmission takes. {#ch6.p3}

This chapter has no new model: the derivations of present value and bond prices are covered elsewhere on this site. {#ch6.note .take}
:::

::: strings
ch6.see1: How present value is calculated, and why compounding run backwards is discounting: see Step 3 of Compound Interest & Discounting →
ch6.see2: Why old bonds must fall in price when interest rates rise: see Step 3 of Interest Rates & Bonds →
:::

## How a mortgage gets paid off {#ch7.title}

::: prose ch7
Each month's payment covers interest first; only the rest pays down principal. Interest is charged on the principal still owed, so in the early years you mostly pay interest. {#ch7.law .law i18n=text}

Chapter 2 said that when a bank makes a loan, it creates deposits out of thin air. So how does that money disappear? Through your monthly repayments. The most common way to repay is the **level-payment (annuity) mortgage**: the same amount every month. Each month, the bank first collects a month's interest on the principal you still owe; what remains of your payment after interest is the principal you repaid that month. {#ch7.p1}
:::

::: prose ch7-2
### A loan, split year by year {#ch7.lab.title}

Each bar is one year's payments: red is interest, teal is principal. The white line is the principal still owed. Drag the rate and term, and add an extra monthly payment, to see how the bars and the white line wind down early. The last slider converts monthly payments back into today's money using inflation. {#ch7.lab.how .how i18n=text}
:::

::: strings
ch7.cv: Share of each year's payments that goes to interest and principal, and remaining principal
ch7.leg.int: Interest
ch7.leg.prin: Principal
ch7.leg.bal: Remaining principal (right axis)
ch7.ctl.rate: Annual interest rate
ch7.ctl.years: Term
ch7.ctl.extra: Extra monthly payment
ch7.ctl.infl: Inflation (used for discounting)
ch7.btn.ch5: Use the expected inflation from Chapter 5
ch7.r.M: Fixed monthly payment
ch7.r.first: Interest share of the first payment
ch7.r.tot: Total interest paid
ch7.r.saved: After extra payments
ch7.r.real: Last month's payment, in today's money
:::

::: prose ch7-3
The default example: borrow 1,000,000 yuan at 4% a year for 30 years. The monthly payment is about 4,774 yuan. In the first month, about 69.8% goes to interest; over the first 5 years, about 66.7% of payments still goes to interest. Over 30 years, total interest comes to about 719,000 yuan. If you pay an extra 1,000 yuan a month, all of it goes to principal, and every later month's interest falls too. The loan is then paid off after about 21.6 years, 8.4 years early, saving about 225,000 yuan in interest. {#ch7.p2}

Now move the last slider to 2%. Inflation doesn't change the numbers in the contract, but it changes what they're worth: the 4,774 yuan due in the last month, 30 years from now, is worth only about 2,640 yuan today. This is the borrower's side from Chapter 5: a fixed-rate borrower's real burden of each monthly payment gets lighter as prices rise. {#ch7.p3}

Whether extra payments are worth it depends on what the money could do otherwise, whether there are prepayment penalties, and how much emergency cash you need to keep. None of this is in the model, and this page gives no advice on it. The model assumes the rate stays fixed for 30 years; with a floating rate, the transmission chain in the next chapter would rewrite this table directly. {#ch7.take .take}
:::

::: strings
ch7.see: How the same formula gives the monthly payment, and why the principal owed falls slowly at first and then faster: see Step 5 of Compound Interest & Discounting →
ch7.out.pct: {v}%
ch7.out.years: {v} years
ch7.out.yuan: {v} yuan
ch7.ax.x: Year →
ch7.ax.y: ↑ Paid per year ('000 yuan)
ch7.ax.y2: Owed ('000) ↑
ch7.r.yuan: {v} yuan
ch7.r.pct: {v}%
ch7.r.wan: {v} yuan
ch7.r.savedv: Paid off {y} years early, {s} yuan less interest
ch7.r.savednone: —
ch7.say: Of the payments made in the first 5 years, <em>{early}%</em> is interest. {extra}
ch7.say.extra: With an extra {x} yuan a month, all the surplus goes to principal, so every later month's interest is smaller too, and the loan is paid off <em>{y} years early</em>.
ch7.say.noextra: Try adding an extra monthly payment: it pays no interest and goes straight to principal.
:::

## How the central bank's rate reaches your mortgage {#ch8.title}

::: prose ch8
The central bank directly sets only one rate. It has to pass through banks, mortgage contracts and every household's budget before it reaches prices, which usually takes one to three years. {#ch8.law .law i18n=text}

The news says the central bank raised rates by 0.25 percentage points. That number shows up in the interbank market the next day, in new loans a few weeks later, and then, after a long wait, in your monthly payment, your spending and the price tags at the supermarket. {#ch8.p1}
:::

::: prose ch8-2
### A transmission chain with delays {#ch8.lab.title}

In month 0 the central bank raises rates, and holds them for 18 months before reversing. The four bands from top to bottom are: central bank rate and market rates; new loan rates and the average rate all mortgages actually pay; how far spending is above or below normal; how far inflation is above or below normal. Drag the share of floating-rate mortgages and the number of years fixed rates are locked, and watch how the troughs of the bottom two bands change. {#ch8.lab.how .how i18n=text}
:::

::: strings
ch8.cv: Four bands of policy rate, mortgage rate, spending and inflation by month
ch8.ctl.d: Size of rate rise
ch8.ctl.v: Share of floating-rate mortgages
ch8.ctl.F: Average fixed-rate lock period
ch8.btn.replay: Replay from month 0
ch8.r.month: Month
ch8.r.paid: Average mortgage rate households actually pay
ch8.r.spend: Spending vs normal
ch8.r.infl: Inflation vs normal
ch8.r.peak: When inflation is pushed lowest
:::

::: prose ch8-3
The default setting: a 2-percentage-point rate rise, 30% of mortgages at floating rates, and fixed rates locked for 5 years on average. New loan rates catch up within a few months, but the average rate all mortgages actually pay moves much more slowly, because 70% of borrowers are still on old contracts. Spending hits its lowest around month 19, and inflation is pushed to its lowest only around month 25, about 0.43 percentage points below normal. {#ch8.p2}

Push the floating-rate share to 100%: everyone's monthly payment changes at once, the trough in inflation deepens to about 0.60 percentage points, and it comes a little earlier. Set it to 0% with a 5-year lock, and the trough shrinks to about 0.35 percentage points. This is why the same rate rise has different effects in countries where floating-rate mortgages dominate and in countries where long fixed rates are the norm (such as the 30-year fixed mortgage common in the US). In a 2023 speech, the ECB's chief economist Lane said that fixed-rate loans and deposits shield people from rate rises in the short run, and that most of the effect of a rate rise is expected to show up over the following two to three years. {#ch8.p3}

Every link in this chain has come up in earlier chapters. Banks price reserves at the new policy rate (Chapter 2), new loans get more expensive, fewer people want to borrow, and less new deposit money is created. Old bonds fall in price (Chapter 6). Spending falls, and sellers' inertia in adjusting prices is the same as in the machine in Chapter 4, so prices take a long time to turn. {#ch8.p4}
:::

::: prose ch8-4
{compact=1}
- <span class="tag m">Even odds</span> How long it takes. Each delay in the model is one I chose; the model only promises that the order and the rough shape are right: first market rates, then loans, then spending, and prices last. Researchers' estimates of the timing differ widely, and they change with the mix of mortgages, how indebted people are and how much they trust the central bank. Friedman called these “long and variable lags.” {#ch8.claim}
:::

::: prose ch8-5
Limitations of the model: it has only one channel, the mortgage channel. In reality, rate rises also work through the exchange rate (next chapter), share and house prices, business investment, and people's expectations of future inflation, and expectations may be the fastest of these. {#ch8.take .take}
:::

::: strings
ch8.out.pp: {v} points
ch8.out.pct: {v}%
ch8.out.years: {v} years
ch8.lane.rate: Central bank rate · market rates
ch8.lane.mort: New-loan rate · average rate paid
ch8.lane.spend: Spending vs normal
ch8.lane.infl: Inflation vs normal
ch8.ax.x: Month →
ch8.r.monthv: Month {v}
ch8.r.pp: {v} points
ch8.r.pct: {v}%
ch8.r.peakv: Month {m}: {v} points
ch8.say: Month {t}: the average mortgage rate households actually pay has risen only <em>{paid}</em> percentage points (the central bank raised rates by {d}). Spending bottoms out in month {sm}, and inflation reaches its lowest in month <em>{im}</em>, by which time the central bank has long stopped raising rates.
:::

## Same burger, different prices {#ch9.title}

::: prose ch9
Over the long run, exchange rates drift toward making the same goods cost the same in two countries. But they move very slowly, and in the short run, capital flows decide. {#ch9.law .law i18n=text}

A burger sells for 20 yuan at home and for 4 units of foreign currency abroad. If 1 unit of foreign currency is worth 5 yuan, the two prices match. The exchange rate that equalises prices across two countries is called **purchasing power parity**. The logic behind it is arbitrage: wherever it's cheaper, people buy, until the gap disappears. {#ch9.p1}

But burgers can't be shipped, and neither can shop rent or shop assistants. What actually determines the exchange rate in the short run is the money that flows to buy and sell currencies: when a foreign country raises rates, money floods in to buy its currency, and that currency becomes more expensive. {#ch9.p2}
:::

::: prose ch9-2
### Two countries, one burger, twenty years {#ch9.lab.title}

At the start, capital has just flowed into the foreign country, and its currency is 30% above purchasing power parity. The gold line is the actual exchange rate; the dashed teal line is PPP. Drag home inflation to see how the PPP line moves, and drag “years for the gap to halve” to see how fast the gold line catches up. Two buttons deliver a shock to the exchange rate right now. {#ch9.lab.how .how i18n=text}
:::

::: strings
ch9.cv: Actual exchange rate and PPP exchange rate by year
ch9.leg.E: Actual exchange rate
ch9.leg.ppp: Purchasing power parity
ch9.ctl.piH: Home inflation
ch9.ctl.H: Years for the gap to halve
ch9.btn.up: Foreign rate hike: money flows into the foreign country
ch9.btn.down: Home rate hike: money flows back home
ch9.btn.ch4: Use long-run inflation from the Chapter 4 machine
ch9.btn.replay: Replay from year 0
ch9.r.year: Year
ch9.r.E: 1 unit of foreign currency buys
ch9.r.ppp: Purchasing power parity
ch9.r.home: Home burger
ch9.r.abroad: Foreign burger in home yuan
:::

::: prose ch9-3
In the default setting, home inflation is 5% and foreign inflation is 2%. The PPP line rises steadily: home prices rise faster, so the home currency has to depreciate over the long run, and after 20 years 1 unit of foreign currency buys about 8.93 yuan. The gold line starts 30% above parity and slowly moves toward it, reaching within 5% of parity in about 9.75 years. Together, these two lines give the two meanings of purchasing power parity: over the long run, **a currency with higher inflation depreciates**, and the evidence for this is fairly solid; in the short run, the exchange rate can stay away from parity for a long time. {#ch9.p3}

How long can the gap persist? Researchers using decades of data find that the “time for the gap to halve” is mostly 3 to 5 years. Rogoff (1996) called this agonisingly slow speed of adjustment the “purchasing power parity puzzle.” The model's default of 4 years is drawn from that range. The Economist has used the Big Mac to make this comparison since 1986: burger prices across countries diverge persistently, and burgers in poorer countries tend to be cheaper. {#ch9.p4}
:::

::: prose ch9-4
{compact=1}
- <span class="tag h">Fairly confident</span> Over the long run, a currency whose inflation runs persistently above other countries' will depreciate. <span class="tag m">Even odds</span> Which way the exchange rate will move in a given year. Short-run exchange rates are very hard to predict; even professional models often fail to beat the simple guess that next year will look like this year. {#ch9.claim}
:::

::: prose ch9-5
The model has only one burger, and the gap fades at a fixed speed. In reality, a large part of a burger's price is rent and wages, which cannot be traded across borders. Poorer countries have lower wages, so their burgers are cheaper, even if the exchange rate is entirely “correct.” This effect is named after Balassa and Samuelson, and The Economist therefore publishes a separate version adjusted for income per person. {#ch9.take .take}
:::

::: strings
ch9.see: How prices coordinate millions of strangers: see Chapter 4 of Scarcity Moves (in Chinese) →
ch9.out.pct: {v}%
ch9.out.years: {v} years
ch9.ax.x: Year →
ch9.ax.y: ↑ Yuan per 1 unit of foreign currency
ch9.r.yearv: Year {v}
ch9.r.yuan: {v} yuan
ch9.say.dear: Year {t}: converted at the exchange rate, the foreign burger costs <em>{p}%</em> more than the home burger. Capital flows have pushed the foreign currency above parity.
ch9.say.cheap: Year {t}: converted at the exchange rate, the foreign burger costs <em>{p}%</em> less than the home burger. The foreign currency is below parity.
ch9.say.par: Year {t}: the two burgers cost about the same, and the exchange rate is back near purchasing power parity.
:::

## What you can now work out yourself {#ch10.title}

::: prose ch10
Money is an IOU. Its value depends on who wrote it, how much there is to buy, and what everyone believes will happen next. {#ch10.law .law i18n=text}

Back to the opening question. The number in your account is a bank's IOU to you (Chapter 1). Most of it was created when a bank made a loan, and a part of it disappears with every loan repaid (Chapter 2). It is safe because most people don't come for their money at once, and because deposit insurance and the central bank stand behind it (Chapter 3). It buys a little less each year because money and the speed of spending together grow faster than goods over the long run, and sometimes because production costs suddenly rise (Chapter 4). {#ch10.p1}

With these models in hand, here are some things you can work out yourself, or at least know what to ask: {#ch10.p2}

- **When you read “the central bank is flooding the market with money.”** First ask whether it is adding reserves or deposits. More reserves don't mean more deposits; in the Chapter 2 model, capital is what stops the bank first. Then ask whether the money is actually being spent, that is, whether velocity has changed (Chapter 4). {#ch10.li1}
- **When you're worried about one bank.** Ask two separate questions: has it lost so much that its liabilities exceed its assets, and can it come up with cash right away? Is your deposit within the deposit insurance limit (Chapter 3)? {#ch10.li2}
- **When you estimate long-run inflation.** Money growth + change in velocity − real output growth. This rule of thumb only works when velocity is stable, and it is often off when inflation is low (Chapter 4). Then ask whether this inflation was already expected: what was expected is already written into interest rates and wages; only the unexpected part moves wealth away from savers (Chapters 4 and 5). {#ch10.li3}
- **When you read a repayment schedule.** Monthly interest = remaining principal × annual rate ÷ 12; only what's left reduces principal. Extra payments reduce only principal (Chapter 7). {#ch10.li4}
- **When you hear about a rate rise.** First ask whose rate is floating: they feel it first. Prices take years to respond (Chapter 8). {#ch10.li5}
- **When you compare prices across two countries.** Work out purchasing power parity from the ratio of local prices, and compare it with the actual exchange rate. Gaps of tens of percent are common, and they can last for years (Chapter 9). {#ch10.li6}

If you can remember only one method, make it three questions: **Whose IOU is this? Whose price is locked by a contract, and until when? Was this change expected, or is it a surprise?** Most news about money can be unpacked with these three questions. {#ch10.p3}

One last time: this page explains mechanisms and gives no advice on anyone's borrowing, saving or investing. The numbers in the models are set to make the mechanisms visible; the real numbers depend on your country and your contract. {#ch10.p4 .take}
:::

::: prose ch10-2
### Keep reading {#ch10.more}
:::

::: strings
ch10.link1: Compound Interest & Discounting: how time makes money grow by multiples →
ch10.link2: Interest Rates & Bonds: why bond prices fall when rates rise →
ch10.link3: Scarcity Moves: ten basic ideas of economics (in Chinese) →
ch10.link4: Stocks & Bonds: owning a piece of a company, or lending it money →
:::

::: prose footer
Models in this essay: a random-pairing exchange model (the double coincidence of wants), a banking-system balance sheet with two ways of supplying reserves, a Diamond–Dybvig-style bank run model, a quantity-equation model with sticky prices and adaptive expectations, a fixed-rate contract under the Fisher relation, level-payment mortgage repayment, a first-order lagged rate transmission chain, and a real exchange rate that reverts to purchasing power parity. All are simplifications for teaching; parameters are in BRIEF.md in the same folder. {#foot.models i18n=text}

Sources for real-world figures: the Bank of England explainer “How is money created?”; the Federal Reserve's reserve requirements page and FRED data (BOGMBASE, M2SL, M2V, CPIAUCNS); Xinhua's report on the May 2025 reserve requirement cut; testimony to Congress by Michael Barr, the Fed's Vice Chair for Supervision, on March 28, 2023; the FDIC's deposit insurance guide; China's Deposit Insurance Regulations (State Council Decree No. 660); a speech by the ECB's Philip Lane on February 16, 2023; Rogoff (1996). Full links are in BRIEF.md. {#foot.sources i18n=text}

Written by Claude Code (claude-opus-5-5) · This page is not lending, saving or investment advice. {#foot.author i18n=text}
:::

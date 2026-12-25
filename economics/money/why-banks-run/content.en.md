---
lang: en
title: What Is a Bank Run? Leverage, Liquidity and the 2008 Crisis
desc: Banks borrow short and lend long: deposits can leave at any moment, while loans and bonds take years to come back. From the balance sheet and the arithmetic of leverage, the essay separates a shortage of cash from insolvency, uses the Diamond–Dybvig model to show why a run turns on what everyone expects, then follows how rising rates hollowed out Silicon Valley Bank's bonds, fire sales and contagion, the shadow banks of 2008, and the three defences: deposit insurance, the lender of last resort and capital rules.
---

::: strings
nav.back: ← Index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.x: {v}×
u.bn: ${v} billion
u.yr: {v} yr
u.day: {v} days
u.round: Round {v}
u.of8: {v} / 8 banks
u.pp: {v} pp
u.none: No run
u.never: covers all uninsured deposits
:::

# Why Banks Run {#hero}

::: strings
kicker: Economics · Money and Banking · A hands-on essay
:::

A bank that made no bad loans can collapse in two days;<br>a bank that is insolvent can limp on for years. What is the difference? {.sub}

On 9 March 2023, more than $40 billion of deposits were withdrawn from Silicon Valley Bank in a single day, and the bank was shut the next day. Most of its loans had not defaulted. Its main holdings were US Treasuries and mortgage-backed securities guaranteed by government agencies, close to the "safest" assets in the world. This essay uses nine chapters and four draggable models to answer three questions: **why banks are naturally vulnerable to runs**, **when a run is panic and when the bank really is in trouble**, and **what defenses society has built, and what those defenses cannot stop**. {.lead}

The models in this essay are deliberately simple toys, meant to make the mechanisms visible. Real figures are dated and sourced. Nothing here is investment advice, and nothing here judges whether any existing bank is safe. Background you will need: for how loans create deposits, see [[where-money-comes-from#ch2|Where Money Comes From, chapter 2]] (chapter 3 there has a simpler run model); for why interest rates and bond prices move in opposite directions, see [[interest-rates-bonds#step3|Interest Rates & Bonds]]. {.note}

## The Bank's Ledger: Borrow Short, Lend Long {#ch1}

::: strings
toc: The Bank's Ledger: Borrow Short, Lend Long
:::

A bank's liabilities (your deposits) can be withdrawn at any time, but its assets (loans and bonds) take years to pay back. This "borrow short, lend long" is the reason banks exist, and the root of their vulnerability to runs. {.law}

You deposit ¥100,000 in a bank. The number in your account is money the bank owes you (money itself is a kind of IOU; see [[where-money-comes-from#ch1|Where Money Comes From, chapter 1]]), and you can withdraw it tomorrow if you want. The bank takes everyone's deposits and lends out a 30-year mortgage, or buys a 10-year government bond. The mortgage is repaid a little each month and is fully repaid only after 30 years; the bond matures in 10 years, and if cash is needed before then, it has to be sold at the market price.

Open the bank's books and you see two sides. On the left are the things it **owns** (assets). On the right are what it **owes to others** and what **belongs to shareholders** (liabilities and equity). The two sides always match: assets = liabilities + equity. Equity, the part left after subtracting liabilities from assets, is the shareholders' money, and it is the first thing used to fill a hole when the bank loses money. In liquidation, depositors and other creditors are paid first, and shareholders come last (for the difference between owning shares and holding debt, see [[stocks-bonds]]).

::: diagram dg-bs keys=dg.bs
cap: Figure 1. A commercial bank's balance sheet (schematic, not to scale). Left: cash and reserves at the central bank, bonds, loans. Right: deposits, other borrowing, equity. Equity is the difference between the two sides and is usually a small share of assets.
aria: Schematic of a bank balance sheet: on the left, cash, bonds and loans; on the right, deposits, other borrowing and a very thin slice of equity
ha: Assets
hl: Liabilities and equity
cash: Cash and reserves
bonds: Bonds
loans: Loans
dep: Deposits
other: Other borrowing
eq: Equity
:::

The balance sheet has two mismatches. The first is **maturity**. Deposits on the right can almost all be withdrawn on demand, while loans and bonds on the left are long-term. Economists call this **maturity transformation**: the bank turns money depositors want to be able to use at any time into money borrowers can keep for many years. Society needs this. One person can keep cash available at all times while the same money becomes someone else's house or factory. The cost is that if too many people come at once, the bank cannot turn a 30-year mortgage back into cash on the spot.

::: diagram dg-mat keys=dg.mat
cap: Figure 2. Maturity mismatch (schematic). Deposits can be withdrawn at any time; loans take decades to repay. On an ordinary day few people come to withdraw, so a small cash buffer is enough. The trouble is the day everyone comes together.
aria: Schematic: a short bar for deposits that can be withdrawn at any time, above a long bar for loans repaid over thirty years, with a label for the maturity mismatch in between
dep: Deposits
deps: Withdrawable any time
loan: Loans and long-term bonds
loans: Repaid over years or decades
now: Today
later: 30 years later
gap: Maturity mismatch: short liabilities, long assets
:::

The second mismatch is **leverage**. Most of the right-hand side is borrowed money (deposits are also money the bank has borrowed from you), and the shareholders' own money is a very small slice. The next chapter works out how thin that cushion is. {.take}

## Leverage: A Very Thin Cushion {#ch2}

::: strings
toc: The Arithmetic of Leverage
:::

Leverage is assets divided by equity. At leverage of L, a fall of only 1/L in assets wipes out equity entirely; a 1% fall in assets cuts equity by L%. {.law}

Suppose you buy a ¥1,000,000 house with ¥300,000 of your own money and a ¥700,000 mortgage. If the house price falls 10%, your ¥300,000 loses ¥100,000, a third of your stake. The smaller the down payment, the larger the share of your capital that the same price drop eats up. Banks put down far less than that.

Let's work with 100 units of assets. Leverage of 30× means that of those 100 units, only {=ch2.e30} belong to shareholders, and the other {=ch2.d30} are borrowed. If the assets lose 2%, that is 2 units lost, and the shareholders' stake falls from {=ch2.e30} to {=ch2.e30after}, a drop of {=ch2.eq30}%. A fall of just {=ch2.e30}% in assets would reduce equity to zero.

::: diagram dg-cushion keys=dg.cushion
cap: Figure 3. The same 100 units of assets at 10× and 30× leverage, showing how thick the equity cushion (gold) is. Drawn to scale: at 10× equity is 10; at 30× it is only 3.3.
aria: Two columns of equal height: at 10× leverage the base contains a gold band of equity, while at 30× the gold equity is only a thin line
l10: 10× leverage
l30: 30× leverage
debt: Borrowed money
e10: Equity 10
e30: Equity 3.3
:::

::: lab ch2-model
model.title: A small fall in assets: how much equity is lost, and how much must be sold
model.how: Drag leverage and the asset loss. The bars at the top are the balance sheet before and after the loss. The purple part is the assets that must be sold to bring leverage back to its original level. First look at the default, "30× leverage, 2% loss", then drag leverage down to 10× to compare.
ctl.lev: Leverage (assets ÷ equity)
ctl.loss: Asset loss
cv.aria: Balance sheets before and after the loss: borrowed money, equity, the loss, and assets that must be sold
cv.before: Before loss
cv.after: After loss
cv.sell: After selling
leg.debt: Borrowed money
leg.eq: Equity
leg.loss: Loss
leg.sell: Must be sold
read.cushion: Equity (per 100 units of assets)
read.eqloss: Equity fell by
read.lev1: Leverage after the loss
read.sell: Sold to restore original leverage
say.ok: At {L}× leverage, a {loss}% fall in assets cuts equity by {eq}%, and leverage rises passively to {lev1}×. To get back to {L}×, the bank must sell <em>{sell}</em> units of assets, {sellPct}% of what remains.
say.dead: At {L}× leverage, equity is only {E} units, and a {loss}% loss in assets wipes it out: <em>insolvent</em>. No amount of selling can fix that.
:::

The most surprising part of the model is the purple bar. After a 2% loss, a bank at 30× leverage has passively risen to {=ch2.lev30}×. If it wants (or is required) to return to 30×, it must sell {=ch2.sell30} units of assets, {=ch2.sell30pct}% of what remains, more than half. Equity is now only {=ch2.e30after} units, and at 30× that can support only 40 units of assets. The same 2% loss at a 10× bank reduces equity by only {=ch2.eq10}%, and selling {=ch2.sell10} units restores the original position. When a highly leveraged institution loses money, its most instinctive response is to sell assets in large amounts. This pattern returns in chapter 6.

30× is not an invented number. The 2007 annual report of Lehman Brothers (fiscal year ended 30 November 2007) states total assets of ${=f.lehA} billion, shareholders' equity of ${=f.lehE} billion, and a "leverage ratio" of {=f.lehLev}×. In other words, a fall of only about {=f.lehCushion}% in assets would wipe out shareholders' equity. Less than a year later, Lehman filed for bankruptcy on 15 September 2008. Commercial banks are bound by capital rules and usually run far lower leverage; chapter 7 covers those rules.

Limits of the model: it looks at one asset and one liability, and does not distinguish assets that are easy to sell from those that are hard to sell. Real capital rules are not as simple as "assets ÷ equity"; they weight assets by risk. The model also leaves out the upside of leverage: an asset earning 1% lifts equity by close to L% (less the interest on the borrowing), which is exactly why banks want leverage. For how to read the balance sheet of an ordinary company, see [[how-to-read-financial-statements#ch2|How to Read Financial Statements, chapter 2]]. The same sum applies to a person who borrows to buy shares; see [[how-leverage-cuts-both-ways#ch1|Leverage and Margin Calls Explained, chapter 1]]. {.take}

## Out of Cash, or Insolvent? {#ch3}

::: strings
toc: Illiquid or Insolvent
:::

A bank can have "more assets than liabilities but no cash in hand", which is a liquidity problem. Or it can have "assets that are already less than its liabilities", which is a solvency problem. The first can be survived if someone is willing to lend. The second cannot be fixed by any amount of borrowing. {.law}

You own a house worth ¥3,000,000 with no mortgage, but next week you owe a friend ¥100,000 and have only ¥20,000 in cash. You are not poor; you just cannot produce cash right now. If you take three months to sell the house, you can get ¥3,000,000. If you must sell tomorrow, perhaps someone will pay only ¥2,000,000. At that moment, someone willing to lend you ¥100,000 secured against the house can carry you through the crisis entirely.

Banks are the same. **Illiquidity** means the assets are enough to cover the debts but cannot be turned into cash immediately. **Insolvency** (lack of solvency) means that even at a reasonable price, the assets are not enough to cover the debts. Distinguishing these two is the starting point of all bank supervision. In the first case, the central bank should lend to the bank. In the second, the bank should be allowed to close and be resolved in an orderly way: shareholders lose everything first, and then the question is who bears the remaining hole.

::: diagram dg-quad keys=dg.quad
cap: Figure 4. Four cases, split by whether assets cover debts and whether cash can be raised immediately (schematic). Real crises often slide from the top right to the bottom right: forced sales at low prices turn assets that would have covered the debts into assets that do not.
aria: A two-by-two grid: across, whether cash can be raised immediately; down, whether assets cover debts; the four cells are healthy, liquidity crisis, zombie bank and failed
c1: Can raise cash
c2: Cannot raise cash
r1: Assets
r1b: cover debts
r2: Assets
r2b: fall short
a: Healthy
as: Keeps operating
b: Liquidity crisis
bs: Should be lent to
c: Zombie bank
cs: Lives on deposits
d: Failed
ds: Resolve in order
:::

The difficulty is that the two problems turn into each other. A bank that urgently needs cash has to sell assets at low prices (the purple bar in the previous chapter). The cheaper it sells, the bigger the loss, and assets that would have covered the debts no longer do: a liquidity crisis becomes a solvency crisis. In the other direction, a bank that is already insolvent can keep paying out cash for as long as depositors have not noticed and new deposits keep coming in. It looks as if nothing is wrong. During the US savings-and-loan crisis of the 1980s, many institutions kept operating this way for years while the hole grew.

So in a crisis, central banks and regulators keep asking a question that is very hard to answer: is this bank short of cash, or is it already insolvent? The answer often depends on what price the assets are valued at, and that price depends on whether everyone is selling in a panic. The model in the next chapter turns this into a game. {.take}

## The Run as a Game of Expectations {#ch4}

::: strings
toc: The Run Game
:::

As long as others do not run, waiting is best for you; as long as others all run, grabbing your money first is best for you. The same bank with the same assets can end up either "fine" or "run", and which one depends on what people believe. {.law}

This phenomenon was shown on this site in [[where-money-comes-from#ch3|Where Money Comes From, chapter 3]], with a hundred depositors. This chapter writes it as a game and asks which measures can change the outcome. Think of a crowded cinema where someone suddenly shouts "fire!" If you believe there is no fire, the best thing is to sit still. But if you believe everyone else is about to rush for the exits, staying seated is the most dangerous choice, even if there is no fire at all. A bank run works the same way: each depositor does what is sensible for themselves, but together they topple a bank that had no real problem.

Note that this is not the [[prisoners-dilemma]]. In the prisoner's dilemma, betraying is better for you no matter what the other person does, so there is only one bad outcome. A bank run is a **coordination game** (see [[game-theory]]): if others wait, you are willing to wait; if others run, you want to run too. Both outcomes are self-consistent, and the question is which one people end up coordinating on.

Douglas Diamond and Philip Dybvig wrote this down as a model in 1983; together with Ben Bernanke, they shared the 2022 Nobel Prize in Economics. The model has three dates. Today, each person deposits ¥1. Tomorrow, some people (here 20%) really need their money and must withdraw it. The day after, those who keep waiting can collect the returns from the bank's long-term investment. The bank pays ¥1 to those who withdraw tomorrow. If it does not have enough cash, it has to sell its long-term investments early, and each ¥1 of assets then brings back only s.

::: diagram dg-dd keys=dg.dd
cap: Figure 5. The three dates of the Diamond–Dybvig model, and the choice facing a "patient" depositor (schematic). The two diagonal cells are each self-consistent: if everyone waits, the bank is fine; if everyone withdraws, the bank fails.
aria: Timeline: at t=0, deposit ¥1; at t=1, withdraw ¥1 or the bank sells assets urgently; at t=2, wait to collect the long-term return; below is a two-by-two payoff table
t0: Deposit ¥1
t1: Withdraw: get ¥1
t1s: Bank sells urgently if short
t2: Wait: gains
t2s: Survives
th: Patient depositor: what do you do?
cw: You wait
cr: You withdraw
r1: Others wait
r1w: Get ¥1.3
r1r: Get ¥1
r2: Others withdraw
r2w: Nothing
r2r: Perhaps get a little
eq: Both outcomes are equilibria: fine, or run
:::

The model below is this game. A depositor who does not need the money soon (called a "patient depositor" here) asks: if a fraction w of people come to withdraw tomorrow, how much will I get if I wait until the day after (green line)? How much will I get if I withdraw now (gold line)? The point where the green line falls below the gold line is the **tipping point**. The red dots show the successive rounds: in each round, half of the depositors adjust their decision according to what they think others will do.

::: lab ch4-model
model.title: A bank with no losses, and the number in depositors' heads
model.how: The starting point is how many patient depositors you think will withdraw. The default is 30%: first see how the bank fails, then drag it to 20% and the bank is fine. Then try three measures: raising the share of assets that can be recovered in a fire sale, raising the share of deposits covered by insurance, and opening the lender of last resort. Finally add a small asset loss and see which measures still work.
ctl.b: Patient depositors who initially expect to withdraw
ctl.s: Recovered per ¥1 of asset sold urgently
ctl.loss: Loss on long-term investments
ctl.q: Share of deposits covered by insurance
ctl.lolr: Central bank as lender of last resort
cv.aria: The horizontal axis is the share of people withdrawing tomorrow; the two lines are what waiting and withdrawing each pay, and the red dot is the position in each round
cv2.aria: Share of patient depositors withdrawing in each round
cv.x: Share withdrawing tomorrow, w →
cv.y: Recovered per ¥1 deposited
cv.tip: Tipping point
cv.one: ¥1
cv2.x: Round →
cv2.y: Patient depositors withdrawing
leg.wait: Payoff of waiting until the day after
leg.run: Payoff of withdrawing tomorrow
leg.path: Position in each round
read.tip: Tipping point (share withdrawing tomorrow)
read.tipb: Worry needed to trigger a run
read.w: Final share withdrawing tomorrow
read.out: Outcome
out.ok: Bank is fine
out.fail: Bank fails
out.lolrok: Central bank lends, and the bank survives
say.calm: Initially {b} of patient depositors are expected to withdraw, which is below the {tipb} needed to trigger a run. Seeing that waiting pays more, fewer and fewer people withdraw, and in the end only the {w} who really need cash withdraw. <em>The bank is fine.</em>
say.run: Initially {b} of patient depositors are expected to withdraw, which exceeds the {tipb} threshold. Once more than {tip} withdraw tomorrow, waiting pays less than withdrawing, so more and more people join, and <em>the bank fails</em>. If its long-term investments have not lost value, this is a failure caused purely by expectations.
say.fund: If the long-term investments lose {loss}, then even with no panic, only {c2} is returned per ¥1 the day after, less than withdrawing now. This is not panic. It is <em>insolvency</em>, and everyone wants to leave first.
say.safe: With these settings, no matter how worried people are at the start, the number withdrawing never reaches the point where waiting stops paying: <em>the bad equilibrium of a run no longer exists</em>.
:::

A few things can be read from the model:

{.ul}
- **A bank that has lost not a cent can still fail.** With the default settings, the long-term investments are fully intact. Still, if about {=ch4.tipb}% of patient depositors are believed to withdraw at the start, the run feeds on itself. Below that number, the panic dies away on its own. Both outcomes are "equilibria": no single person can change the result alone. {#r1}
- **The harder assets are to sell, the easier a run is.** When an urgent sale recovers ¥0.8 per ¥1, a run needs about {=ch4.tipbS8}% worry; when the recovery is only ¥0.4, about {=ch4.tipbS4}% is enough. The harder assets are to sell in a crisis, the more fragile the bank. {#r2}
- **Deposit insurance gives most people no reason to run.** Insured depositors get their money back whatever happens, so they do not join. In Diamond and Dybvig's original model, a government guarantee of all deposits removes the run equilibrium altogether, and because the run then never happens, the guarantee almost never has to pay out. Here insurance covers only part of the deposits: with these settings, once insured deposits exceed about {=ch4.qthr}%, even if every uninsured depositor withdrew, the tipping point is not reached. At Silicon Valley Bank, deposits above the insurance limit were about {=f.svbUnins}% of the total (chapter 5). {#r3}
- **A lender of last resort can break the bad equilibrium, but only for a healthy bank.** Once it is open, the central bank lends to the bank at a penalty rate, the bank does not need to sell assets urgently, and waiting pays again. But once the loss exceeds about {=ch4.lolrthr}%, the return on long-term investments can no longer cover the penalty rate, and a large enough panic can still topple the bank. Once the loss exceeds {=ch4.lossthr}%, the bank is insolvent: the day-after payout is less than ¥1, a run is rational, and no amount of lending can stop it. {#r4}

Another remedy, proposed by Diamond and Dybvig themselves, is a "suspension of convertibility": once withdrawals exceed a set share, payments stop. In the model it works, but it amounts to telling depositors "your money may not be available", and in practice it is rarely used.

This model splits depositors into "need the money soon" and "do not", and it simplifies "first come, first served" into pro-rata payment. It is also a common variant of the original: in Diamond and Dybvig's paper, early liquidation carries no discount, and a run can bring the bank down because the deposit contract promises early withdrawers more than 1; here the bank pays 1 and fire sales recover only s, which works the same way and is easier to read. It cannot tell you on which day a run will happen: the model says there are two equilibria, but not which one will be selected. Later work on "global games" (Morris and Shin, and Goldstein and Pauzner's 2005 paper) shows that if each depositor has only a little private and slightly noisy information about how sound the bank is, the outcome becomes unique: a run happens whenever the bank's fundamentals fall below a certain line. In other words, panic and fundamentals are not opposites; fundamentals decide when panic wins. When the two equilibria are equally good, the difficulty is a different one; see [[why-some-countries-drive-on-the-left#ch5|Why Do Some Countries Drive on the Left?, chapter 5]]. {.take}

## No Bad Loans, Still a Loss: Interest-Rate Risk {#ch5}

::: strings
toc: Rate Risk and SVB
:::

A bank funds long-term bonds with short-term deposits. When rates rise, the market price of the bonds falls. The loss does not have to be recognized in the accounts yet, but once depositors withdraw and the bank is forced to sell bonds, the paper loss becomes a real one. {.law}

Three years ago you bought a ¥100 face-value, 10-year government bond paying 1.5% a year. Now new bonds of the same kind pay 4%. Nobody will pay ¥100 for your old bond that pays only 1.5%, so if you want to sell, you must cut the price. As long as you hold it to maturity you lose nothing; but if you need cash next month, you must sell at the lower price. For why rising rates push bond prices down, see [[interest-rates-bonds#step3|Interest Rates & Bonds]]. How far prices fall depends on duration D; see [[why-one-rate-moves-everything#ch2|Why One Central-Bank Rate Moves the Price of Everything, chapter 2]], and for how duration is computed and how far off the approximation is, [[what-the-yield-curve-says#ch6|What the Yield Curve Says, chapter 6]]. Here we use only the approximate result: for a bond portfolio A, a rise of Δy in rates reduces its market value by roughly D × Δy × A.

This is exactly the problem at Silicon Valley Bank. From 2019 to 2021, technology companies raised large amounts of venture capital and deposited it there, and the bank's assets grew from about $71 billion to more than $200 billion. Loan demand did not keep up with deposits, so the bank put the money into long-term bonds. The Federal Reserve's review in April 2023 gives a comparison: at the end of 2022, securities made up {=f.svbSecPct}% of its total assets, against an average of {=f.peerSecPct}% at large banks; deposits above the insurance limit were {=f.svbUnins}% of its total, against an average of {=f.peerUnins}% at large banks. Its "held-to-maturity" bond portfolio had a weighted average duration of {=f.svbDur} years.

::: diagram dg-svb keys=dg.svb
cap: Figure 6. Silicon Valley Bank's balance sheet at 31 December 2022 (in billions of dollars, drawn to scale). Held-to-maturity bonds are carried at purchase cost; their market value is {=f.svbHtmLoss} below cost, nearly as large as equity of {=f.svbEq}. Data: SVB Financial Group 2022 annual report; uninsured share of 94% from the Federal Reserve review.
aria: Six horizontal bars: total assets, securities, deposits, uninsured deposits, equity, and the unrealized loss on held-to-maturity bonds; the last two are almost the same length
assets: Total assets
sec: Securities (book value)
dep: Deposits
unins: Of which uninsured (about 94%)
eq: Equity
loss: Unrealized loss on held-to-maturity bonds
:::

The Federal Reserve began raising rates in 2022. Measured at year-end yields, the 10-year US Treasury rose from {=f.y10a}% to {=f.y10b}%, and the 2-year from {=f.y2a}% to {=f.y2b}%. The model below simplifies Silicon Valley Bank's balance sheet into cash, bonds bought at 1.5%, and the remaining loans, using its year-end 2022 figures for deposits and equity.

::: lab ch5-model
model.title: As rates rise, how much of a bank's equity is left at market value
model.how: Drag "rate rise" to see how much the bonds fall and how much equity is left at market value (gold). Then drag "uninsured deposits withdrawn": when cash is not enough, bonds must be sold at market prices, and the paper loss becomes real. Finally, drag "bonds as a share of assets" to 25%, the average for large banks.
ctl.dy: Rate rise
ctl.t: Bond duration (years)
ctl.bond: Bonds as a share of assets
ctl.run: Uninsured deposits withdrawn
cv.aria: Horizontal bars: book equity, unrealized loss on bonds, and equity at market value; below them, withdrawals, cash and bonds that must be sold
cv.book: Book equity
cv.loss: Unrealized loss
cv.mtm: Equity at market value
cv.wd: Withdrawn
cv.pay: How the withdrawal is funded
cv.cash: Cash
cv.sold: Bonds forced to sell
read.loss: Bond price fall
read.mtm: Equity at market value
read.sold: Bonds sold under pressure (face value)
read.star: Rate rise that takes market equity to zero
say.ok: A rate rise of {dy} percentage points lowers bond prices by {loss}, leaving equity at market value of <em>{mtm}</em>. If {wd} is withdrawn, bonds worth {sold} must be sold, a real loss of {real}, and book equity is {book}.
say.under: A rate rise of {dy} percentage points lowers bond prices by {loss}. The unrealized loss of {mloss} already exceeds equity of {eq}: <em>in this model, the bank is insolvent at market value</em>, even though book equity still shows {book}. Uninsured depositors who work this out will find leaving first the most sensible thing to do.
say.fail: With {wd} withdrawn, cash plus all the bonds sold at market value is still not enough: <em>the bank cannot pay out on the day</em>.
:::

In the default setting, a 2.5-percentage-point rise in rates lowers the price of bonds with a 6.2-year duration by {=ch5.loss}%. The unrealized loss is ${=ch5.mloss} billion, equity is only ${=f.svbEq} billion, and at market value equity is already ${=ch5.mtm} billion. The tipping point in the model is a rate rise of {=ch5.star} percentage points, which falls between the 2022 rises of the 10-year and 2-year yields. The toy model slightly overstates the loss. The reported equity already has the market loss on available-for-sale bonds deducted. The real situation is that the held-to-maturity portion alone was ${=f.svbHtmLoss} billion below cost, consuming more than 90% of equity. If bonds are cut to the 25% share typical of large banks, then under the same rate rise equity at market value is still ${=ch5.mtm25} billion, and it reaches zero only at a rise of about {=ch5.star25} percentage points.

Accounting rules hide this on the face of the balance sheet. Held-to-maturity bonds are carried at purchase cost, and the market loss appears only in the notes, without reducing capital. As long as the bonds are not sold, the loss stays a "paper loss". On 8 March 2023, Silicon Valley Bank announced that it had sold ${=f.afsSold} billion of available-for-sale bonds, booking an after-tax loss of ${=f.afsLoss} billion, and planned to raise ${=f.raise} billion. The news was meant to reassure the market, but it became a reverse **signal**: a bank that urgently needs to raise capital is probably short of cash (the general logic of signals is discussed in [[when-buyers-cant-see-quality#ch6|chapter 6 of When Buyers Can't See Quality: Lemons and Insurance]]). Depositors began to run the sum in the model above. On the next day, 9 March, it lost more than ${=f.out9} billion of deposits. Management expected a further outflow of more than ${=f.out10} billion on 10 March, bringing the two-day total to about {=f.outPct}% of deposits. On 10 March, the bank was closed. For comparison, before Washington Mutual failed in 2008, it lost ${=f.wamu} billion in {=f.wamuDays} days.

Limits of the model: it revalues all securities at market value, while the real equity already deducts losses on the available-for-sale portion, so it overstates the hit somewhat. It treats the bonds as zero-coupon bonds repaid in one lump sum at maturity, ignoring coupons, hedges (Silicon Valley Bank had removed most of its rate hedges in 2022), and the change in duration caused by prepayment on mortgage bonds. It also leaves out the side of a rate rise that makes the bank's deposits themselves "more valuable": if depositors stay and deposit rates rise slowly, low-rate deposits are an asset to the bank. This is the reason regulators and banks long argued that rate risk is "naturally hedged". That argument depends on deposits staying put. For a bank with 94% uninsured deposits, the premise does not hold. {.take}

## One Falls, Then Others: Fire Sales, Shadow Banks and 2008 {#ch6}

::: strings
toc: Contagion and 2008
:::

Runs do not happen only at banks with counters, and they do not hurt only the bank that is run on. Any institution that borrows short from money that can be withdrawn at will and invests in long-term assets that are hard to sell can be run on. When one institution is forced to sell at low prices, it also pushes down the prices of every institution holding similar assets. {.law}

In a neighborhood, one family needs cash urgently and puts its house up for sale at a low price. The neighbors' houses have not changed at all, but the appraised value falls along with the transaction price. If the neighbors also bought with a lot of borrowed money, and their banks ask them to top up collateral at the new appraised value, they too have to sell, and the price falls another notch.

This is what the purple "must be sold" bar of chapter 2 looks like when it applies to a whole group of institutions. They hold similar assets, and each one deleverages to a target leverage. One sells, the price falls, others take losses at market prices, and they start selling too. Brunnermeier and Pedersen (2009) call this a **loss spiral**. When the haircut on collateral rises as prices fall, a second layer, a **margin spiral**, is added. So contagion does not need any lending relationship: holding the same assets is itself a channel. How this spreads through a network step by step is a subject for a separate essay on this site; this essay stops here.

::: diagram dg-spiral keys=dg.spiral
cap: Figure 7. The fire-sale spiral (schematic). Prices fall → losses at market value and thinner equity → leverage limits breached and haircuts on borrowing rise → forced selling → prices fall further.
aria: Four boxes joined in a loop: asset prices fall, losses at market value, forced selling, leverage limits breached
a: Asset prices fall
b: Market losses
c: Forced selling
d: Leverage too high
mid: Prices fall
:::

Deposits are not the only kind of money that can be withdrawn at will. A large company may hold $5 billion in cash, well above the deposit insurance limit, and lend it overnight to a trader on Wall Street against a pile of bonds as collateral, to be repaid with interest the next morning. This is called a **repo** (repurchase agreement). Money market funds work similarly: investors can redeem shares at $1 at any time, and the fund uses the money to buy short-term commercial paper. These arrangements do what banks do, borrowing short, lending long and using leverage, but they have no deposit insurance and cannot borrow from the central bank. Economists call them the **shadow banking** system (how shadow banking sliced and packaged mortgage risk is in [[how-a-crisis-spreads#ch9|chapter 9 of "Why the Whole Market Runs Short of Cash When One Firm Fails"]]).

::: diagram dg-repo keys=dg.repo
cap: Figure 8. Repo: the "deposits" of shadow banking (schematic). A cash lender can choose each day not to roll over, or demand more collateral. When haircuts rise, the same bonds raise less cash.
aria: Three boxes: a cash pool lends to a dealer, the dealer uses the cash to hold mortgage securities, and returns the securities as collateral to the lender
mmf: Cash pool
dealer: Trader
mbs: Mortgage bonds
cash: Cash lent overnight, rolled daily
coll: Securities as collateral, less haircut
hc: Higher haircut = a run
hcs: No queue needed, just stop rolling over
:::

The 2008 crisis was largely a run on these "banks" that are not called banks. House prices began to fall in 2007, and mortgage-backed securities (MBS), packages of many mortgages, became hard to value. Pooling thousands of mortgages spreads away the risks of individual households (see [[diversification]]), but it cannot spread away a common shock, a national fall in house prices. Lenders in the repo market began to demand higher haircuts. Gorton and Metrick (2012) call this a "run on repo": no one lines up at a counter, the lenders simply stop rolling over. In September 2007, the UK's Northern Rock suffered a bank run with queues at its branches. In March 2008, Bear Stearns, drained of funding, was acquired by JPMorgan Chase. On 15 September, Lehman Brothers filed for bankruptcy, the largest failure in US history. The next day, the Reserve Primary Fund, a money market fund holding Lehman paper, announced its net asset value had fallen below $1 per share, and money market funds faced mass redemptions. The US Treasury then provided a temporary guarantee to money market funds, the Federal Reserve widened the lender of last resort to investment banks and the commercial paper market, and after rates fell to zero it began large-scale asset purchases (see [[why-one-rate-moves-everything#ch10|Why One Central-Bank Rate Moves the Price of Everything, chapter 10]]).

Why was Lehman not rescued? Officials at the time said the Federal Reserve could lend only to institutions with enough collateral, and Lehman did not have it. Critics argue its failure could have been avoided, and the later rescue of AIG shows the law was not as rigid as claimed. The debate continues. What is clear is that the episode forced everyone to face "**too big to fail**" again: an institution large enough and connected enough that its failure triggers a chain reaction. Rescuing it, however, teaches it and its creditors to expect a rescue next time, so they take more risk. This is a textbook case of **moral hazard**. The general form of the problem is covered in [[when-buyers-cant-see-quality#ch7|chapter 7 of When Buyers Can't See Quality: Lemons and Insurance]]. {.take}

## Three Lines of Defense: Insurance, the Lender of Last Resort, Capital Rules {#ch7}

::: strings
toc: Deposit Insurance and Rules
:::

Deposit insurance means small depositors have no reason to run. The lender of last resort means a healthy bank does not have to sell at fire-sale prices. Capital and liquidity rules mean banks hold an extra cushion before anything goes wrong. Each has a cost, and each has things it cannot stop. {.law}

A city prevents fires by requiring every building to have extinguishers and fire doors, and by running a fire brigade; when a house burns, insurance pays out. No single measure guarantees that nothing will go wrong, but together they make fires much rarer and keep them from spreading far. Banks' defenses are also layered.

::: diagram dg-def keys=dg.def
cap: Figure 9. Several lines of defense for banks (schematic). The further down, the more serious the problem and the heavier the tools used.
aria: Five layers from top to bottom: capital requirements, liquidity requirements, lender of last resort, deposit insurance, resolution
kap: Capital requirements
kaps: The equity cushion must be thick enough
liq: Liquidity requirements
liqs: Keep enough assets that are easy to sell
lolr: Lender of last resort
lolrs: The central bank lends to healthy banks
ins: Deposit insurance
inss: Small depositors are repaid
res: Resolution
ress: Shareholders lose first
:::

**Deposit insurance.** China's Regulations on Deposit Insurance have been in force since 1 May 2015. Article 5 provides that the principal and interest of all insured deposit accounts of the same depositor at the same insured institution are **added together**, with a maximum payout of RMB {=f.cnLimit}. Anything above that is paid from the failed institution's liquidated assets. Note that the limit applies per bank. Suppose you have RMB {=ch7.cnA} at Bank A and RMB {=ch7.cnB} at Bank B. If both fail, you get back RMB {=ch7.cnCov} in full: the RMB {=ch7.cnUnc} above the limit at Bank A must wait for liquidation. The People's Bank of China says that at the end of June 2026 there were {=f.cnInst} insured institutions, and the RMB 500,000 limit fully covers more than 99% of depositors. The standard US limit set by the Federal Deposit Insurance Corporation (FDIC) is ${=f.usLimit} per depositor, per insured bank, per ownership category of account.

The insurance logic appeared in the model of chapter 4: people who are insured have no reason to run, and when fewer people run, a run cannot snowball. The cost is **moral hazard** (chapter 6 showed that "too big to fail" is the same thing): depositors stop caring where the bank puts their money, so the bank may take bigger risks. That is why insurance caps are set, so that large depositors keep some incentive to monitor the bank. Silicon Valley Bank's problem was exactly that almost all its depositors were large. On 12 March 2023, US regulators invoked the "systemic risk exception" and guaranteed **all** deposits at Silicon Valley Bank and Signature Bank, including the portion above the limit. The Federal Reserve also created a lending facility (BTFP) that accepted bonds as collateral at **face value** rather than market value, so that other banks did not have to sell bonds at the low prices described in chapter 5. How the central bank uses reserves and rates to control funding between banks in normal times is covered in [[why-one-rate-moves-everything#ch5|Why One Central-Bank Rate Moves the Price of Everything, chapter 5]].

**Lender of last resort.** In 1873, Walter Bagehot, editor of *The Economist*, wrote in *Lombard Street* the principle that has been quoted ever since: in a crisis, the central bank should **lend freely**, at a **penalty rate**, to banks that offer **good collateral**. Lending freely is what breaks the bad equilibrium of chapter 4. The penalty rate ensures banks do not rely on it in normal times. Good collateral means it rescues banks that are short of cash, not insolvent ones, which is the line drawn in chapter 3. The difficulty is that line itself: in a crisis, whether collateral is "good" depends on whether the central bank chooses to rescue.

**Capital and liquidity rules.** Basel III, adopted after 2008, requires that Common Equity Tier 1 capital be at least {=f.cet1}% of risk-weighted assets, plus a {=f.ccb}% capital conservation buffer. The leverage ratio, which ignores risk weights, must be at least {=f.lev}% (equivalent to leverage of no more than about 33×; large banks face higher requirements). The **liquidity coverage ratio** (LCR) requires that the high-quality liquid assets a bank holds cover its net outflows over a hypothetical 30-day stress scenario, so that LCR ≥ {=f.lcr}%. The scenario assumes how much of each type of deposit runs off within 30 days: insured stable retail deposits {=f.ro.ins}%, other retail deposits at least {=f.ro.ret}%, operational corporate deposits {=f.ro.op}%, and other corporate deposits {=f.ro.corp}%.

::: lab ch7-model
model.title: A 30-day assumption, a two-day run
model.how: Set the structure of deposits and the high-quality liquid assets the bank holds (per 100 of deposits). The teal line is the 30-day outflow the rule assumes; the red line is the real pace of a run, with uninsured deposits leaving at a set daily rate; the gold line is the liquid assets held. The default is the Silicon Valley Bank-style structure: almost all uninsured corporate deposits.
ctl.ins: Insured retail deposits
ctl.corp: Uninsured corporate deposits
ctl.h: High-quality liquid assets
ctl.speed: Daily outflow of uninsured deposits in a run
cv.aria: Horizontal axis is days; the teal line is the cumulative outflow the rule assumes, the red line the cumulative outflow in a fast run, and the gold line the high-quality liquid assets
cv.x: Days →
cv.y: Cumulative outflow (per 100 of deposits)
leg.basel: 30-day outflow assumed by the rule
leg.fast: Actual outflow in a fast run
leg.hqla: High-quality liquid assets held
read.out: 30-day outflow assumed by the rule
read.lcr: Liquidity coverage ratio
read.mix: Deposit mix (insured / retail / corporate)
read.days: Days the bank lasts in a fast run
say.pass: Under the rule, the 30-day outflow is {out}, and the liquidity coverage ratio is {lcr}, <em>compliant</em>. But if uninsured deposits leave at {speed} a day, these liquid assets are <em>used up in {days}</em>.
say.fail: Under the rule, the 30-day outflow is {out}, and the liquidity coverage ratio is only {lcr}, <em>not compliant</em>. If uninsured deposits leave at {speed} a day, the liquid assets are used up in {days}.
say.cover: Under the rule, the 30-day outflow is {out}, and the liquidity coverage ratio is {lcr}. The liquid assets held already <em>cover all uninsured deposits</em>, so even a very fast run can be withstood, at the cost of the bank barely doing any maturity transformation.
:::

In the default setting, deposits are almost entirely uninsured corporate deposits. The 30-day outflow assumed by the rule is {=ch7.out}, against 40 of liquid assets held, a coverage ratio of {=ch7.lcr}%, which is compliant. But Silicon Valley Bank lost about a quarter of its deposits on the first day. At a daily pace of 25%, these liquid assets would be used up in {=ch7.days} days. The "30 days" in the rule was calibrated on the experience of 2008; Silicon Valley Bank's depositors tried to withdraw more than 80% within two days. (How much social media and mobile banking contributed is debated; see the debate in chapter 8.) The Federal Reserve's review also notes that under the rules in force before the 2019 relaxation, Silicon Valley Bank would already have been subject to the full LCR, and that its high-quality liquid assets at December 2022 were about {=f.lcrShort}% short of it.

The costs of regulation are just as real. The more capital required, the fewer loans a bank can make and the higher the rates it charges. The more liquid assets required, the more the bank looks like a fund that only buys government bonds, and the less it does the socially useful work of maturity transformation. Where the rules are set is a trade-off between "fewer crises" and "more credit", not a purely technical question. For what happened without deposit insurance and with a central bank that held back, see [[what-caused-the-great-depression#ch3|What Caused the Great Depression?, chapter 3]]. {.take}

## Where the Frontier Is (November 2026) {#ch8}

::: strings
toc: Where the Frontier Is
:::

Since 2023 the United States has not seen another run like Silicon Valley Bank's. But the risk has moved elsewhere. Social media makes runs faster. Private credit and stablecoins do bank-like things outside the banking system. Some of the measures taken in the 2023 rescues are still being argued over in courts and in regulatory rules. {.law}

Below, the material is split into three kinds: what has already happened and can be checked; what results when these readings are fed into this essay's models; and the views of researchers, regulators and market participants.

### Established: what happened and what was published {#h.est .sub3}

- <span class="tag h">Established</span> **The 2023 bank failures.** Silicon Valley Bank was closed on 10 March 2023, Signature Bank on 12 March, and First Republic on 1 May, when it was acquired by JPMorgan Chase (per the FDIC list of failed banks). On 19 March, Credit Suisse was acquired by UBS with the backing of the Swiss government, and the Swiss Financial Market Supervisory Authority (FINMA) ordered the full write-down of about CHF {=f.csAt1} billion of AT1 bonds. On 1 October 2025, the Swiss Federal Administrative Court overturned FINMA's decision, finding that the write-down lacked sufficient legal basis. The judgment is not yet final and can be appealed to the Federal Supreme Court (court press release of 14 October 2025). {#e1}
- <span class="tag h">Established</span> **In 2026, {=f.fdic26} US banks failed, none of them close to Silicon Valley Bank's size.** The FDIC list shows {=f.fdic26} bank failures in 2026 up to 27 November (there were {=f.fdic25} in 2025). The largest was United Fidelity Bank in Indiana, closed on 27 November with assets of about ${=f.big26} billion, about {=f.big26Pct}% of Silicon Valley Bank's. {#e2}
- <span class="tag h">Established</span> **The "money that can run", as the Federal Reserve sees it.** In the Federal Reserve's *Financial Stability Report* of November 2026 (data to 28 October 2026): in the second quarter of 2026, runnable money-like liabilities totaled ${=f.fsrRun} trillion, about {=f.fsrRunGdp}% of GDP. Of this, uninsured deposits were ${=f.fsrUnins} trillion, repo ${=f.fsrRepo} trillion, and money market funds ${=f.fsrMmf} trillion. The liquidity coverage ratio of large banks is about {=f.fsrLcr}% of the requirement. The report also notes that many large banks still hold large amounts of high-quality liquid assets in long-dated mortgage securities held to maturity, whose market value is far below book value, so selling them would crystallize losses. This is the mechanism of chapter 5. {#e3}
- <span class="tag h">Established</span> **Private credit enters the official statistics.** From the same report: the financial assets of private credit vehicles grew from about $350 billion in 2012 to more than ${=f.pcAssets} trillion in 2025. At the end of 2025 they had lent about ${=f.pcLoans} trillion to US businesses, about {=f.pcShare}% of non-financial corporate debt. Since September 2026, the Federal Reserve's flow of funds accounts have reported them separately. {#e4}
- <span class="tag h">Established</span> **Stablecoins now have federal law.** The US GENIUS Act sets a federal regulatory framework for payment stablecoins and takes effect on 18 January 2027. The Federal Reserve reports that the total market value of stablecoins has been roughly stable at about ${=f.stable} billion over the past year, and about 99% of it is denominated in US dollars. {#e5}

### Demonstrated: how fast a run can be {#h.demo .sub3}

- <span class="tag m">Demonstrated</span> **Two days, against sixteen.** The comparison given in the Federal Reserve's review: Silicon Valley Bank lost more than ${=f.out9} billion in one day, and more than ${=f.out10} billion was expected the next day. Washington Mutual, in 2008, lost ${=f.wamu} billion over {=f.wamuDays} days. Fed into the model of chapter 7: even with a compliant liquidity coverage ratio, at a daily pace of 25%, the liquid assets last only {=ch7.days} days. {#d1}
- <span class="tag m">Demonstrated</span> **A stablecoin run and a bank run are the same mechanism.** In March 2023, Circle, the issuer of the stablecoin USDC, disclosed that ${=f.usdc} billion of its reserves were held at Silicon Valley Bank. USDC fell in secondary markets to about ${=f.usdcLow} at one point (data sources range from 0.86 to 0.88), and only returned to $1 after the US announced the guarantee of all deposits (Federal Reserve FEDS Notes, 17 December 2025). Whether a holder can redeem at $1 depends on whether the reserve assets can be turned into cash in time. This is the "s", the amount recovered in an urgent sale, from chapter 4. The stablecoin version of the run model is in [[what-makes-a-stablecoin-stable#ch5|chapter 5 of Stablecoins, CBDCs and New Kinds of Money]]. {#d2}

### Research and positions {#h.claim .sub3}

- <span class="tag l">Research</span> **Social media speeds up runs.** The Federal Reserve's review argues that Silicon Valley Bank's run was driven by depositors concentrated in the venture capital community, who withdrew together "fueled by social media". A 2023 working paper by Cookson and coauthors, using Twitter data, found that banks with more discussion during the run saw their stock prices fall more. This research is still developing, and the size of the causal effect is disputed. {#c1}
- <span class="tag l">Regulators' view</span> **Could private credit be the next run?** The European Central Bank's *Financial Stability Review* of May 2026 notes concern over defaults linked to private credit, such as First Brands and Tricolor. Semi-liquid private credit products faced large redemption requests from early 2026. But the ECB judges that private credit alone causing systemic instability is currently unlikely. The Federal Reserve's November report says these products can limit redemptions and run low leverage, which helps reduce run risk. The Bank of Canada's 2026 report warns that links between private credit funds and banks are growing, so stress could spread through the banks. {#c2}
- <span class="tag l">Debate</span> **Should deposit insurance be expanded?** Since 2023, some in the US have argued for higher or even unlimited insurance on corporate payment accounts, so that the next time does not depend on a temporary "systemic risk exception". Opponents argue this would increase moral hazard and let large depositors stop monitoring banks altogether. There is no settled answer as this essay is written. {#c3}

The figures in this chapter are the latest available as of 25 November 2026 (the FDIC failure list was rechecked on 2 December); sources are listed in the footer. "Demonstrated" only means that the readings have been fed into this essay's toy models. It is not a forecast, and it makes no judgment about any particular institution. {.take}

## Five Questions to Ask About a Bank {#ch9}

::: strings
toc: Five Questions First
:::

Whether a bank can be run on depends not on whether it is "big" or "famous", but on the five things below. Most of them can be found in the bank's annual report and regulatory disclosures. {.law}

{.qs}
- **How much of its money is "able to run"?** The higher the share of uninsured deposits, wholesale funding and repo in its liabilities, the easier it is to run on (chapters 4, 5 and 6). For an ordinary depositor, the most direct rule is: keep your total principal and interest at each bank within the insurance limit (RMB 500,000, or the limit in your country). {#q1}
- **How thick is the equity cushion?** Capital adequacy and leverage ratios. The higher the leverage, the more equity the same loss consumes, and the more likely forced selling becomes (chapter 2). {#q2}
- **How much is left at market value?** Compare the unrealized losses on held-to-maturity securities, disclosed in the notes, with equity. A bank that is insolvent at market value makes a run rational (chapter 5). {#q3}
- **Are its assets easy to sell?** More cash and government bonds, fewer long-term loans, means smaller losses when money is needed urgently. The harder assets are to sell, the less panic is needed to trigger a run (chapters 3 and 4). {#q4}
- **Who steps in when things go wrong?** Whether it has deposit insurance, whether it can borrow from the central bank, and how tightly it is connected to other institutions (chapters 6 and 7). {#q5}

Back to the opening question: a bank can run because it funds long-term investments with money that can be withdrawn at any time, and supports them with only a very thin layer of equity. That allows "everyone believes it is fine" and "everyone believes it will fail" to fulfill themselves. Society uses deposit insurance, the lender of last resort and capital rules to make the bad outcome much harder to reach. But these defenses can only handle panic; they cannot handle a real loss. For a bank that is truly insolvent, the right course is an orderly closure, not a rescue. {#sum .sum}

::: footer
**Sources.** Silicon Valley Bank: Federal Reserve, *Review of the Federal Reserve's Supervision and Regulation of Silicon Valley Bank* (28 April 2023); SVB Financial Group 2022 Form 10-K consolidated balance sheet (sec.gov); FDIC list of bank failures, 2023. US Treasury yields: FRED year-end readings, using the sources cited in [[why-one-rate-moves-everything]]. Lehman Brothers: 2007 annual report (fiscal year ended 30 November 2007). Deposit insurance: Regulations on Deposit Insurance (State Council Decree No. 660, in force 1 May 2015), Article 5; People's Bank of China statement on the number of insured institutions (Xinhua Finance, 10 September 2026); FDIC deposit insurance explanation. Basel III: Basel Committee on Banking Supervision, *Basel Framework*, LCR chapter; ECB Macroprudential Bulletin, December 2023, on LCR outflow rates. Credit Suisse: FINMA announcement of 19 March 2023; Swiss Federal Administrative Court press release of 14 October 2025 (B-2334/2023). 2026: FDIC, *Bank Failures in Brief 2026*; Federal Reserve, *Financial Stability Report* (November 2026); ECB, *Financial Stability Review* special feature (May 2026); Bank of Canada, *Financial System Review* (2026); Federal Reserve FEDS Notes, *In the Shadow of Bank Run* (17 December 2025). Theory: Diamond and Dybvig (1983), *Journal of Political Economy* 91(3); Goldstein and Pauzner (2005), *Journal of Finance* 60(3); Brunnermeier and Pedersen (2009), *Review of Financial Studies* 22(6); Gorton and Metrick (2012), *Journal of Financial Economics* 104(3); Greenwood, Landier and Thesmar (2015), *Journal of Financial Economics* 115(3); Bagehot (1873), *Lombard Street*. Item-by-item sourcing, and what has not been verified, is in BRIEF.md linked from this page's contents.

**Models.** Chapter 2 is a balance sheet with one asset; chapter 4 is the Diamond–Dybvig model (withdrawals are paid pro rata, a close approximation to first come, first served; each round half of depositors adjust by a best response, which is slightly smoothed); chapter 5 reprices bonds as zero-coupon bonds using yields; chapter 7 uses the Basel LCR outflow rates. Everything is in models.js. Every number on the page is recomputed from the model by tests/models.cjs. This essay was written by AI (Claude) and is not investment advice.
:::

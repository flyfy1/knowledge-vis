---
lang: en
title: Why We Choose Badly, Predictably · A Hands-on Essay
desc: The first number you see drags your estimate, your patience today differs from your patience next month, not choosing is a choice, money gets split into mental accounts, "90% sure" is often right less than half the time, and what comes to mind easily seems common. Anchoring, present bias, defaults, mental accounting, overconfidence and availability, with seven hands-on models; then which findings survived large replications, and the frontier: how big the effect of a nudge really is.
---

::: strings
nav.back: ← Index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.n: {v} people
u.pct: {v}%
u.x: {v} times
u.d: {v} days
u.yuan: RMB {v}
na: —
:::

# Why We Choose Badly, Predictably {#hero}

::: strings
kicker: Psychology & Cognition · Judgement & Decision-Making · A long essay you can play with
:::

Why do people's choices drift away from "work it out, then choose",<br>and why do they drift so consistently that we can predict it? {.sub}

When you sign up for a gym membership, you are sure you will go three times a week. The same decision gives a different answer if you make it a month ahead than if you make it on the day. A company switches its pension plan from "sign up yourself" to "enrolled automatically, quit if you don't want it", and the share of people taking part goes from just over a third to over four-fifths. **If people only got things wrong now and then, the errors would point in every direction and cancel out. But these errors keep leaning the same way, in a way we can predict in advance. What is behind that?** Chapter 1 starts with how an irrelevant number pulls on your estimate. Chapter 2 covers why patience changes its mind over time. Chapter 3 covers the pull of "not choosing" itself. Chapter 4 covers why money gets split into mental accounts. Chapter 5 has you take a "90% sure" quiz yourself. Chapter 6 covers why what comes easily to mind seems common. Chapter 7 asks a question this field has to answer: if you rerun the famous experiments, do the results still hold? Chapter 8 is the frontier, and Chapter 9 wraps up. {.lead}

This essay was written by AI. Each model is a toy, scaled down: the numbers come from code on the page, several models have their parameters fitted to published experiments, and each chapter's last paragraph says what the model leaves out. Before reading, it helps to know expected value ([[concept:expected-value]]) and the basic method of probability ([[bayes-updating#step0|the Bayes lesson]]). Prospect theory, loss aversion, the disposition effect and herding are covered in [[why-markets-go-mad|How Long Can a Price Stay Wrong?]] and are only linked here, not re-taught; sunk costs and marginal thinking are in [[scarcity-moves#c2|Chapter 2 of Scarcity Moves]]. {.note}

## The first number drags the estimate {#ch1}

::: strings
toc: The first number drags the estimate
:::

When we estimate something we don't know, we tend to start from some number at hand and move toward what seems "about right", but we don't move far enough. Even when the number at hand is obviously random, it still pulls the answer toward itself. {.law}

In 1974, Tversky and Kahneman published a paper in *Science* that has since been cited tens of thousands of times, and it contains a simple experiment. The host spins a wheel from 0 to 100 in front of the participants. The wheel was rigged to stop only at 10 or 65. After the spin, they were asked: "Is the percentage of African countries in the United Nations higher or lower than this number?" Then they were asked: "What is your estimate?" The group whose wheel stopped at 10 had a median estimate of 25%. The group whose wheel stopped at 65 had a median of 45%. Everyone had watched the wheel spin at random, yet it still pulled the answers twenty percentage points apart.

The same paper has an example without a wheel. Two groups of high school students had five seconds to estimate a product. One group saw 8×7×6×5×4×3×2×1, the other saw 1×2×3×4×5×6×7×8. The descending group's median estimate was 2,250; the ascending group's was 512. The correct answer is 40,320. Both groups had time to work out only the first few steps, and the size of those first few steps decided where they "moved up from". Both groups moved far too little.

::: diagram dg-anchor keys=dg.anchor
cap: Figure 1. Tversky and Kahneman's 1974 wheel experiment. The wheel could only stop at 10 or 65. The two groups' median estimates differ by 20 percentage points, which is {=dg.anchor.idx} of the 55-point gap between the anchors. Drawn from the figures the paper reports.
aria: Diagram: on the left, a wheel stopped at 10, and this group's median estimate is 25%; on the right, a wheel stopped at 65, and that group's median estimate is 45%; in the middle, the two anchors differ by 55 and the two answers differ by 20
lo: Wheel stopped at 10
hi: Wheel stopped at 65
q: African share of UN members (%)?
mlo: Median 25%
mhi: Median 45%
gap1: Anchor gap 55
gap2: Answer gap 20
f: Effect = answer gap ÷ anchor gap = {=dg.anchor.idx}
:::

Psychologists measure "how far it was pulled" with one number: the gap between the two groups' median answers, divided by the gap between the two anchors. This is the **anchoring index**. Zero means no effect at all; one means the answer simply copies the anchor. In the wheel experiment, the anchoring index is 20 ÷ 55 = {=ch1.idx}. In 1995, Jacowitz and Kahneman tested fifteen general-knowledge questions systematically, and the average anchoring index came out close to one half.

The model below describes this in the simplest possible way. Each person has an answer B in their head (some think high, some think low). After seeing the anchor A, the answer they say out loud is w × A + (1 − w) × B, where w is "the share that gets pulled". Everyone's answer changes by the same rule, so the person in the middle is still in the middle. The median of each group is therefore exactly w × anchor + (1 − w) × the original median. Subtract the two medians and divide by the gap between the anchors, and the anchoring index equals w. Working backwards from the two medians in the wheel experiment gives w = {=ch1.idx}, and the original median of people's private answers is about {=ch1.m}%.

::: lab ch1-model
model.title: Spin the wheel once, then look at 400 people
model.how: Try it yourself first: press "Spin the wheel" to get a number, say whether the answer is higher or lower than it, then write your estimate and press "Submit". Then drag the two sliders. Each dot is one person's answer: the cyan group saw 10, the gold group saw 65. The vertical lines are each group's median, and the green line is today's true share.
btn.spin: Spin the wheel
ctl.hl: Compared with the wheel number
opt.higher: Higher
opt.lower: Lower
ctl.guess: Your estimate (%)
btn.submit: Submit
ctl.w: Share pulled by the anchor w
ctl.s: Disagreement among people
cv.aria: Two rows of dots: the top row is the answers of people who saw 10, the bottom row those who saw 65. Each row has a median line; the green line is the true share, and your answer is marked with a white triangle
cv.lo: Anchor 10
cv.hi: Anchor 65
cv.truth: True
cv.you: You
read.lo: Median of the anchor-10 group
read.hi: Median of the anchor-65 group
read.idx: Anchoring index
read.gap: Gap between the two medians
me.none: No answer yet. Press "Spin the wheel" to start.
me.spun: The wheel stopped at <em>{a}</em>. Say whether the answer is higher or lower, then write your estimate.
me.done: You saw {a} and wrote <em>{g}%</em>. In 1974, the group that saw {a} had a median of {m}%; the group that saw the other number ({o}) had {mo}%. The true share today is about 28% (54 of 193 member states are African countries).
me.bad: Please enter a number between 0 and 100.
say: With w = {w}, the two group medians are {lo}% and {hi}%, a gap of {g} points. Of the people who saw 65, {s} gave an answer above the true 28%.
:::

The default w is {=ch1.idx}, and the medians of the two rows fall at 25% and 45%. If you move w to 0.5 (near the average Jacowitz and Kahneman measured), the two medians become {=ch1.lo5}% and {=ch1.hi5}%. Two things to notice. First, the anchor only moves answers; it doesn't change the disagreement that each person already had. If you widen the "disagreement" slider, each row spreads out, but the medians don't move. Second, your own single answer tells you nothing much: each person sees only one anchor, so you cannot know what you would have written if you had seen the other number. Anchoring shows up in the **average of two groups**, which is why Chapter 7 asks whether this average effect still holds for a different set of people.

Why do people fall short? There are two explanations, each with experimental support. One is **insufficient adjustment**: starting from the anchor and moving in the plausible direction, people stop once things "seem about right", and that boundary is closer to the anchor than it should be. The other is **selective accessibility**: when you first answer "higher or lower than 65?", you search your memory for evidence that supports "higher", and that evidence then feeds into your estimate. Both mechanisms push answers toward the anchor, and they don't exclude each other.

Anchors are not just a laboratory matter. The "original price" crossed out on a price tag, the first offer in a negotiation, the salary from your last job in a pay negotiation: each plays the role of the wheel. In [[why-markets-go-mad|How Long Can a Price Stay Wrong?]], investors treat the price they paid as a reference point ([[why-markets-go-mad#ch6|the prospect theory chapter]]). This chapter is about an earlier step: even the estimate of "what this is worth" can be pulled away by a number that showed up first.

The model assumes that everyone is pulled by the same share, and that the size of the anchor does not change w. In real experiments, absurd anchors (such as "is it higher or lower than 10,000?") have a weaker effect, and experts are not necessarily less affected. The anchoring index varies a lot with the question, the group of people and the size of the anchor; 0.36 and 0.5 are only examples. For whether to name the first number in a negotiation, see [[how-negotiation-works#ch5|How Negotiation Works, chapter 5]]. Whether anchors make people actually pay more is much less certain; see [[how-prices-are-chosen#ch4|How Do Companies Set Prices?, chapter 4]]. {.take}

## Today's money and tomorrow's money: inconsistent patience {#ch2}

::: strings
toc: Inconsistent patience
:::

If a person discounts the future by "taking the same cut for each day of waiting", the way they choose today will be the way they choose a month from now. But people's discounting is steep close up and flat far away. So when they look far ahead, they choose "wait and get more", and when the moment arrives, they switch to "I want it now". {.law}

In economics, the standard answer for how much tomorrow's money is worth today is **exponential discounting**: each extra day of waiting multiplies the value by the same factor, the way interest works in reverse ([[why-one-rate-moves-everything#ch1|Chapter 1 of Why One Central-Bank Rate Moves the Price of Everything]]; for why interest is the price of time, see [[where-money-comes-from#ch6|Chapter 6 of Where Money Comes From]]). Exponential discounting has a nice property: the comparison between two options depends only on how far apart they are, not on how far away they are from now. So today's you, next month's you, and next year's you agree on the same pair of options.

But that is not how people actually choose. Consider two options: RMB 100 now, or RMB 110 in one week. Many people take the 100 today. But if you push both options a year into the future, "RMB 100 in one year, or RMB 110 in one year and one week", almost everyone picks the 110. Just moving the whole thing into the future flips the choice. Under exponential discounting, this cannot happen.

::: diagram dg-curves keys=dg.curves
cap: Figure 2. Two discount curves. The exponential curve (cyan) takes the same cut each day. The hyperbolic curve (gold) drops fast at first and then levels off. Under the hyperbolic curve, a week right now looks like a big difference, while a week a year from now hardly matters. Illustrative, not to scale.
aria: Diagram: the horizontal axis is the number of days of waiting, the vertical axis is the value discounted back to today; the cyan exponential curve falls evenly, the gold hyperbolic curve falls steeply at first and then flattens; on the left it is labelled "a week now: big difference", and on the right "a week a year out: small difference"
x: Days to wait
y: Value today
e: Exponential
h: Hyperbolic
near: A week now: big gap
far: A week far away: small gap
:::

Psychologist George Ainslie and economist David Laibson each described this curve that "drops steeply at first, then flattens" in their own forms. Hyperbolic discounting: a payment t days away is worth 1/(1 + k·t) of its face value. Quasi-hyperbolic discounting (also called the β-δ model; Laibson used it in 1997 to study saving): as soon as the payment is not now, first apply one cut β to everything, and then discount exponentially by δ each day. Both say the same thing: **"now" has a special privilege**. The distance between now and any other moment looks larger than the distance between any two future moments. This is called **present bias**.

::: lab ch2-model
model.title: How far ahead you decide can change what you pick
model.how: Two options: A is RMB 100 on a given day, B is RMB 110 after another 7 days. The horizontal axis is "how many days A is away from now". The two lines show each option's value discounted back to today: gold is A, cyan is B. Whichever line is higher is the one you pick. Change the discounting method, and drag the impatience slider.
ctl.kind: Discounting method
opt.exp: Exponential
opt.hyp: Hyperbolic
opt.qh: Quasi-hyperbolic β-δ
ctl.k: Impatience k (per day)
ctl.b: Preference for "now" β
cv.aria: Two lines: the values of RMB 100 and RMB 110 discounted back to today, plotted against days from now; where the lines cross is the day the choice flips
cv.x: Days from now that A is
cv.a: A: 100 dollars
cv.b: B: 110 dollars in 7 days
cv.flip: From here on, pick B
read.today: Choosing today
read.flip: Deciding this many days ahead, you would pick B
read.va: Value today of A
read.vb: Value today of B
pick.a: A (RMB 100)
pick.b: B (RMB 110)
flip.never: Never flips
flip.always: Always picks B
say.exp: Under exponential discounting, the two lines keep the same ratio everywhere and never cross: today you pick {p}, and it doesn't matter how far ahead you decide. This person may be very impatient, but they are consistent.
say.hyp: Choosing today, A is worth RMB {va} and B is worth RMB {vb}, so you pick {p}. But if you decide <em>{f}</em> or more in advance, you would pick B. When that day actually arrives, you switch back to A.
say.hypb: At this low level of impatience you also pick B today: with k below {k}, waiting 7 days for 10% more is worth it.
say.qh: As long as both options are in the future, β appears on both sides and cancels out, so this person always picks B. But once A becomes "now", B gets an extra factor of β = {b}, so today B is worth only RMB {vb}, and you <em>pick A</em>.
say.qhb: When β is close to 1, "now" has no special privilege, and this person is as consistent as an exponential discounter.
say.qhl: With β = {b}, the privilege of "now" is not large enough: today B is still worth RMB {vb}, more than A's RMB {va}, so you still pick B today. Lower β and see where the flip begins.
:::

The default is hyperbolic discounting, with k = 0.05. Choosing today, A is worth RMB 100, while B, discounted back, is worth only RMB {=ch2.vb0}, so you pick A. But if you decide more than {=ch2.flip} days ahead, the two lines cross and you pick B. This flip point can be computed directly: solve 100 × (1 + k(t + 7)) = 110 × (1 + k·t) to get t = 70 − 1/k. With k = 0.05, that is {=ch2.flip} days. As soon as impatience exceeds {=ch2.kInd} per day, you pick A today.

Is "RMB 100 today rather than RMB 110 in a week" irrational in itself? Annualised, waiting a week for 10% more is equivalent to an annual interest rate of {=ch2.ann}%. No real interest rate is that high, so on this single choice, picking A is already very impatient. But economics does not say how patient a person should be; it only cares about consistency. The real trouble is the flip: last month's you arranged to wait until that day, and the you of that day overturned the arrangement. Two "yous" are fighting, and the outcome is predictable: the one who wins is always the one standing in "now".

This is exactly the structure of procrastination. Exercise, saving and writing a paper have their benefits in the future and their pain in the present. When you plan them, they sit in "the future", and the discounting on both sides looks like a good deal. When it's time to act, the pain has become "now", and the sums no longer work out. DellaVigna and Malmendier (2006) studied 7,752 members of three US gyms: people who chose monthly contracts paid over $70 a month but went an average of only 4.3 times a month, which works out to more than $17 per visit, while a 10-visit card at the same gyms cost about $10 per visit. Over the membership period, they paid on average about $600 more than they would have on a pay-per-visit basis. Their explanation: when signing up, people overestimated how often they would go in the future.

If you know you will change your mind later, you can try to tie your future self down: fixed deposits, deposits you forfeit, deadlines you set for yourself. These are called **commitment devices**. They have a market, and that alone shows that people see through their own present bias. The defaults in Chapter 3 are, in a sense, commitments that you don't have to make yourself.

The model has one person, two options and certain amounts. Real measurement is hard: when experiments pay out money, people can save what they receive today, so "when they want money" and "when they want to spend it" are not the same thing. Augenblick, Niederle and Sprenger (2015) changed the option to "how many boring tasks to do", and present bias clearly appeared: people's allocation for a given day, set a week ahead, was about 9% larger than what they chose on that day. When the rewards were money, the estimated β was between 0.97 and 0.99, with almost no present bias. So "people have present bias about money" needs qualifying; "people have present bias about effort and enjoyment" has stronger evidence. For how a similar formula describes procrastination and deadlines, see [[what-keeps-us-going#ch3|Intrinsic vs Extrinsic Motivation, chapter 3]]. {.take}

## Not choosing is also a choice {#ch3}

::: strings
toc: Not choosing is also a choice
:::

Every choice has an outcome for "what happens if I do nothing", and this is the default. As long as changing an option takes a little effort, many people stay with the default, so whoever sets the default is making the choice for many people. {.law}

In the late 1990s, a large US company changed one rule. Previously, new employees had to fill in a form to join the company's 401(k) retirement savings plan. After the change, new employees joined automatically (with 3% of their salary saved each month by default), and they could opt out, which also required filling in one form. Madrian and Shea (2001) compared employees hired before and after the rule change: **the share who joined rose from 37% to 86%**. Under both rules, people's freedom to choose was exactly the same. Only the outcome of "doing nothing" changed.

::: diagram dg-default keys=dg.default
cap: Figure 3. The same form, two defaults. Under opt-in, people who don't fill in the form stay out of the plan. Under opt-out, people who don't fill in the form stay in. Madrian and Shea's 2001 figures.
aria: Diagram: on the left, "Opt in", where 37% of people fill in the form and join the plan while the rest stay out; on the right, "Opt out", where 86% stay in the plan and 14% fill in a form to opt out
in: Opt in
out: Opt out
inA: Fill in form → joins
inB: No action → stays out
outA: No action → stays in
outB: Fill in form → quits
pin: Joined 37%
pout: Joined 86%
f: Same freedom; only the no-action outcome changes
:::

Organ donation is another example that is often cited. Johnson and Goldstein (2003) compared European countries. Countries where "consent is assumed, and you can register to refuse" had effective consent rates mostly above 98% (Sweden about 86%). Countries where "no consent by default, you must register yourself" had only 4% to 28%. They also ran an online experiment: with the same question about willingness to donate, 42% said yes when the default was "no", 82% when the default was "yes", and 79% when there was no default and people had to choose. But a consent rate is not the same as actual donations; actual donations also depend on hospitals, family views and the details of the system, and the gap between the two is much smaller.

Why is the default so powerful? At least three reasons. **Changing takes effort**: you have to find the form, read the options and decide. Chapter 2 showed that the effort is paid in the present and the benefit comes later, so it's easy to keep putting it off. **The default feels like a recommendation**: people guess that whoever designed the plan probably thought it was good for most people. **The default becomes the reference point**: once you're enrolled automatically, "being in the plan" becomes the starting state, and leaving feels like a loss (on reference points and loss aversion, see [[why-markets-go-mad#ch6|Chapter 6 of How Long Can a Price Stay Wrong?]]).

The model below uses only the first reason. Each employee's benefit v from joining the plan differs (in standard-deviation units, with mean μ), and changing the default costs a "hassle cost" c. Under opt-in, only people with v > c fill in the form. Under opt-out, only people with v < −c fill in the form to quit. If everyone is forced to state a choice ("active choice"), those with v > 0 join. Working backwards from Madrian and Shea's two numbers gives μ = {=ch3.mu} and c = {=ch3.c}. In other words, the hassle of "filling in a form" is about {=ch3.c} standard deviations of the benefit distribution.

::: lab ch3-model
model.title: Opt in, opt out, or must choose
model.how: The curve is the distribution of employees' benefit v from joining. The green section is the people who end up joining. Change the rule and watch the green move; drag the average benefit and the hassle cost. The three bars below show the share who join under each of the three rules.
ctl.reg: Rule
opt.in: Opt in
opt.out: Opt out
opt.active: Must choose
ctl.mu: Average benefit of joining μ
ctl.c: Hassle of changing the default c
cv.aria: A bell curve with the benefit of joining on the horizontal axis; the green area is the people who join; below are three bars showing the share joining under opt in, opt out and must choose
cv.v: Benefit of joining v
cv.in: Opt in
cv.out: Opt out
cv.act: Must choose
read.rate: Share joining under this rule
read.sway: People whose choice is decided by the default
read.unw: Under opt out, stays in but would rather not
read.miss: Under opt in, wanted it but did not join
say.in: Opt in: only people whose benefit exceeds the hassle (v > {c}) fill in the form, and {r} join. {m} of people would benefit from joining but stayed out because of the hassle.
say.out: Opt out: only people whose benefit is below −{c} fill in the form to quit, and {r} join. The cost is that {u} of people would actually rather not join but stay in because of the hassle.
say.active: When people must choose, there is no default to stay on; everyone chooses by their own benefit, and {r} join. The hassle cost doesn't change the result; it just means everyone pays it once.
:::

In the model, {=ch3.sway}% of people lie between opt-in and opt-out: their decision is fully determined by the default. Among them there are two groups. Under opt out, {=ch3.unw}% would rather not join but are too lazy to quit. Under opt in, {=ch3.miss}% would benefit from joining but never filled in the form. Under a must-choose rule, the share joining is {=ch3.act}%, between the two. Which rule is better depends on which group you care about more, and how large the benefit of joining is for these people. For most young employees, a little retirement saving probably has a positive benefit, so the cost of an automatic enrolment mistake is smaller. But for someone carrying high-interest debt or with no emergency fund, saving more for retirement may not be right ([[how-long-will-the-money-last#ch9|Chapter 9 of How Long Will the Money Last?]] explains why emergency funds come first).

The power of defaults has side effects. Madrian and Shea found that after automatic enrolment, 76% of participants stayed at the default 3% contribution rate, and about three-quarters kept their whole balance in the default money market fund. In the days of opt-in, people who did join often chose higher contribution rates. The result: "more people participate, but many save less." The "Save More Tomorrow" plan by Thaler and Benartzi (2004) was designed for exactly this problem: employees agree in advance that each time their pay rises, their contribution rate will automatically increase. At the first company to try it, participants' saving rate rose from 3.5% to 13.6% over 40 months. It turns the present bias of Chapter 2 around: the commitment is made for a distant "later", when saving more doesn't feel painful. Saving automatically on a fixed rule, rather than re-deciding every month, is also a behavioural benefit of [[how-long-will-the-money-last#ch10|regular investing]].

From 2012, the UK gradually required employers to enrol employees automatically in workplace pensions. This is the same principle working at the scale of a whole country: among eligible private-sector employees, the share with a workplace pension rose from 42% in 2012 to 88% in 2025 (UK Department for Work and Pensions, published July 2026). For the arithmetic of pensions and demographics, see [[can-a-country-go-bankrupt#ch6|Chapter 6 of Can a Country Go Bankrupt?]]. In 2008, Thaler and Sunstein called this kind of approach a **nudge**: it forbids no option and does not meaningfully change economic [[scarcity-moves#c5|incentives]]; it only changes how options are laid out (the choice architecture). A reasonable question follows: who has the right to set defaults for others? "If you didn't know which kind of employee you would be, which rule would you agree to?" is the logic of the [[veil-of-ignorance#step0|veil of ignorance]]. The [[ethics-decisions#step0|ethical frameworks lesson]] lists several ways of judging, based on consequences, rights and consent.

The model has only one mechanism, the hassle cost, and it assumes everyone's cost is the same. Real employees differ a lot in their hassle costs and in how much they understand the plan. The "recommendation" role of defaults and the "reference point" role are not included. Working backwards from two numbers to μ and c only shows that this set of assumptions fits the data; it does not prove that this is the real cause. Auto-renewal also counts doing nothing as a yes; see [[how-prices-are-chosen#ch9|How Do Companies Set Prices?, chapter 9]]. {.take}

## Money gets split into mental accounts {#ch4}

::: strings
toc: Money gets split into mental accounts
:::

Money is supposed to be interchangeable: RMB 100 is RMB 100. But people label money in their heads and sort it into different accounts, each tracked and judged separately, so the same money gets treated as different things depending on which account it sits in. {.law}

In 1981, Tversky and Kahneman asked two groups of people a question. One group read: "You bought a ten-dollar theatre ticket. When you get to the theatre, you find you have lost the ticket. Would you pay another ten dollars for a ticket?" Only 46% said they would. The other group read: "You plan to buy a ten-dollar theatre ticket. When you get to the theatre, you find you have lost a ten-dollar bill. Would you still buy a ticket?" 88% said they would. In both cases your total wealth is down by ten dollars, and buying a ticket costs ten dollars. The difference is the account. When the ticket is lost, the "theatre" account has already spent ten dollars, so buying another feels like paying twenty dollars for one show. When the bill is lost, the loss is booked to the "cash" account and has nothing to do with the theatre.

::: diagram dg-jars keys=dg.jars
cap: Figure 4. The same ten dollars lost, but booked to different accounts. Lose the ticket and the theatre account has already spent ten dollars; lose the money and the loss falls on the cash account. Tversky and Kahneman's 1981 figures.
aria: Diagram: on the left, "Lost a ticket": the theatre account has already spent ten dollars, and only 46% buy again; on the right, "Lost a ten-dollar bill": the loss falls on the cash account, and 88% still buy the ticket
l: Lost a ticket
r: Lost a $10 bill
jl: Ticket account: 10 spent
jr: Cash account: down 10
show: Theatre account
pl: Buy again: 46%
pr: Buy anyway: 88%
f: Same $10 lost in total wealth
:::

Thaler called this kind of thing **mental accounting**; he wrote two systematic papers on it, in 1985 and 1999. Accounts can be divided by source (salary, bonus, windfall, gambling winnings as "house money"), by purpose (rent, food, entertainment, education), or by time (this month's budget). Separate accounts can be useful: they are a tool for self-control, like moving part of your salary into an account you can't easily dip into ([[how-long-will-the-money-last#ch1|Chapter 1 of How Long Will the Money Last?]] covers lifetime budgeting). The problem arises when the accounts stop being substitutes for each other.

A common example is "saving while borrowing". Many households keep money in a savings account earning very little interest while carrying credit card debt at a much higher rate. Gross and Souleles (2002) were the first to document this systematically. In the 2001 US Survey of Consumer Finances, 27% of households were rolling over credit card debt (averaging about $5,800 at roughly 14% annual interest) while holding liquid assets averaging about $7,300 (Telyukova's 2013 calculation). If money were truly interchangeable, every unit of savings would carry the same [[scarcity-moves#c1|opportunity cost]]: using it to pay off the debt would save the interest spread every year. The model below works out this sum and also the other side of it: savings are also insurance. If you suddenly need money and have no cash on hand, you may pay a price (on why people will pay to avoid uncertainty, see the certainty equivalent in [[when-buyers-cant-see-quality#ch1|Chapter 1 of When Buyers Can't See Quality]]; on why an emergency fund is worth keeping, see [[how-long-will-the-money-last#ch9|Chapter 9 of How Long Will the Money Last?]]).

::: lab ch4-model
model.title: Saving while borrowing
model.how: Drag the savings, the credit card debt, the card's annual interest rate, and the chance of an urgent need within a year. The savings rate is fixed at 1.5%. When an urgent need arises and you have no cash on hand, you pay an extra RMB 3,000 (high-cost borrowing, missed opportunities, late penalties). The bar on the left is the extra interest per year from keeping the savings instead of repaying the debt; the bar on the right is the expected annual value of the savings as insurance.
ctl.S: Savings
ctl.D: Credit card debt
ctl.rd: Card's annual interest rate
ctl.p: Chance of an urgent need in a year
cv.aria: Two bars: on the left, the extra interest paid per year by saving while borrowing; on the right, the expected yearly value of savings as emergency insurance
cv.cost: Extra interest paid
cv.cover: Expected value of insurance
read.cost: Extra paid per year if you don't repay
read.cover: Insurance value of savings (per year)
read.net: Difference
read.left: Savings left after repaying
say.pos: Using savings to pay off RMB {p} of debt saves RMB {c} a year in interest, and leaves RMB {l} in savings. Keeping the savings for insurance costs RMB {n} extra per year.
say.neg: Here the insurance value of savings (RMB {v}) exceeds the interest spread (RMB {c}): if repaying the debt would leave you with no cash at all, keeping the savings makes sense.
say.zero: With no debt or no savings, there is no such trade-off to calculate.
:::

The default numbers are: savings of RMB 20,000, credit card debt of RMB 10,000, and a card rate of 18%. Using the savings to pay off the debt saves RMB {=ch4.cost} a year in interest and leaves RMB 10,000 in savings. The expected insurance value of the savings, assuming a 10% chance each year of an urgent need and an extra RMB 3,000 cost when you have no cash, is RMB {=ch4.cover}. After repaying, half the savings remain, so the insurance role is still there. In this example, the cost of "keeping the savings and not repaying" is therefore not mainly explained by insurance.

To be fair, economists have several explanations for "saving while borrowing". Some households worry that repaying the card will lower their credit limit, so they couldn't borrow again when they need to. Some need cash for rent and other bills that can't be paid by card. And in some households one partner manages savings and the other uses the card. Mental accounting is one explanation, and it covers another group of people: "savings are for emergencies and must not be touched" and "debt is a separate matter".

Mental accounting also makes people judge "how much I save" by percentages rather than absolute amounts. Another question from Tversky and Kahneman (1981): a shop sells an item for $15, and a store 20 minutes' drive away sells it for $5 less. Would you go? 68% said yes. The same $5 saving on an item that costs $125 was taken up by only 29%. The 20-minute drive is the same, and the $5 is the same; only the "account" the $5 sits in looks different. Seen through a [[scarcity-moves#c2|marginal]] lens, the only thing to compare is "20 more minutes of driving" against "saving $5". "How much has already been spent" has nothing to do with this decision, and it's the same logic as [[scarcity-moves#c2|sunk costs]].

The model only calculates interest and a simplified cost of "urgent need"; it does not include reduced credit limits, credit records ([[when-buyers-cant-see-quality#ch9|how credit scores are built]]) or each household's specifics. It is not saying how anyone should handle their money. It just shows how the sum works out when money is treated as interchangeable. {.take}

## Feeling 90% sure {#ch5}

::: strings
toc: Feeling 90% sure
:::

Ask people for a range that has a 90% chance of containing the correct answer, and the share of ranges that actually contain it is often far below 90%. People don't just lack knowledge; they don't know how little they know. Their ranges are too narrow. {.law}

**Overconfidence** means many things in everyday speech. Moore and Healy (2008) split it into three kinds: overestimating your own performance (thinking you scored 80 when you got 60), overestimating your position relative to others (believing you drive better than most people), and being too sure about how precise your own judgement is. The third is the easiest to measure and the most stable. Ask people for a range and see how often the true answer falls inside it. When that frequency matches the confidence people state, we call it **well calibrated**.

Before we start, try one. Below are ten questions. For each, write a range that you feel 90% sure contains the correct answer. You don't need to know the answer; just make the range wide enough that you genuinely feel you would miss only about one of the ten.

::: lab ch5-model
model.title: Ten ranges you are 90% sure of
model.how: For each question, write a lower and an upper bound so that you are 90% sure the correct answer falls between them. Press "Submit" when done. If you don't want to write your own, press "Show a typical answer sheet". Each row on the chart is a question: the horizontal axis shows your range relative to the correct answer on a logarithmic scale, and the vertical line is the correct answer. The sliders below are a model: they show the hit rate for an interval that is a fraction of the width it should be.
q.eiffel: Year the Eiffel Tower was completed
q.moon: Mean distance from Earth to the Moon (km)
q.bones: Number of bones in an adult human body
q.newton: Year Newton's Principia Mathematica was published
q.un: Number of UN member states (2026)
q.piano: Number of keys on a standard piano
q.everest: Height of Mount Everest (metres)
q.sunlight: Seconds for sunlight to reach Earth
q.libai: Birth year of Li Bai (CE)
q.light: Distance light travels in a vacuum in one second (km)
ph.lo: Lower
ph.hi: Upper
btn.check: Submit
btn.demo: Show a typical answer sheet
btn.clear: Clear
ctl.s: Interval width ÷ ideal width
cv.aria: Ten rows, one per question: the horizontal line is the range you wrote, the vertical line is the correct answer; ranges that hit are green, ranges that miss are red
cv.none: Press "Submit" after filling in the ranges
read.hits: Hits
read.p: Probability that a well-calibrated person would hit this few
read.s: Model: hit rate for an interval this wide
read.sw: For 80% intervals that hit only 36%, the width is only this fraction of the proper width
hits: {h} / {n}
say.none: Not submitted yet. Fill in at least one question before you press "Submit".
say.good: {h} of {n} right, in line with 90% confidence. Your ranges are about the right width, which is actually uncommon.
say.part: You filled in {n} questions and hit {h}. Too few to tell whether your ranges are too wide or too narrow; fill in all ten before you submit.
say.mid: You filled in {n} questions and hit {h}. A person whose ranges are about the right width would hit this few or fewer with probability {p}. The gap is small, but your ranges could be somewhat wider.
say.low: You filled in {n} questions and hit {h}. If your ranges were truly 90% likely to contain the answer, the chance of hitting this few or fewer is only {p}. The more likely explanation: your ranges are too narrow.
say.demo: This is a typical answer sheet: every range is written around the correct answer, but each is only about half the width it should be, and {h} of ten were hit.
:::

If your ranges were the right width, you would hit about 9 out of 10 on average. The chance of hitting 8 or fewer is {=ch5.p8}%, and the chance of hitting 6 or fewer is only {=ch5.p6}%. Yet across decades of this kind of research, the share of people's 90% ranges that contain the true answer is usually below half (Moore and Healy's 2008 review; some studies find as low as 30%). This is not a knowledge problem: if you know little, you can simply write wider ranges. The problem lies in the judgement of "how much I know".

How narrow is too narrow? A simple model makes it measurable. Suppose your uncertainty is a bell curve. A 90% range should then extend 1.645 standard deviations on each side of the centre. If you write a range that is only s times the proper width, the hit rate is 2Φ(1.645 s) − 1. When the range is half the proper width, the hit rate is {=ch5.hit5}%.

The best-known field measurement comes from corporate CFOs. Ben-David, Graham and Harvey (2013) analysed ten years of forecasts by US corporate CFOs for the S&P 500's return over the next year, each time asked for an 80% range. The true return fell inside the range only 36% of the time. Using the same model in reverse, their ranges were only {=ch5.cfo} times the proper width, about a third. These people's job is to make forecasts, and the narrower their ranges, the more aggressive the investment at their companies tended to be.

[[why-markets-go-mad|How Long Can a Price Stay Wrong?]] covers the consequences of overconfidence in trading accounts: believing your information is better, and so trading too much ([[why-markets-go-mad#ch7|the disposition effect and overtrading chapter]]). This chapter covers its source, and how to measure it.

Be careful: calibration and "knowing a lot" are different things. [[signal-detection#step3|Signal detection theory]] splits judgement into two parts: the ability to tell things apart (sensitivity) and the criterion for saying yes. Calibration measures the second kind: when you say "90%", is it really 90%? A person who knows nothing but always says "50%" can be well calibrated; an expert who knows a lot can still sound too certain. Fortunately, calibration can be trained. Weather forecasters give a rain probability every day and learn the result the next day, and their calibration is famously good. The faster and clearer the feedback, the better the calibration.

The model assumes that each person's uncertainty about each question is symmetric and bell-shaped, and that ranges are narrowed by the same proportion. Real overconfidence varies by question: on very hard questions people tend to be overconfident, while on very easy ones they are sometimes under-confident (this is called the hard-easy effect). Whether you write the lower and upper bounds first or give a best guess first also changes how wide the ranges are. Ten questions are too few, and your own hit count has a great deal of random variation. It is often said that the least able are the most confident; for how much of that famous chart is statistics, see [[why-we-believe-wrong-things#ch8|Confirmation Bias and the Dunning–Kruger Effect, chapter 8]]. For overconfidence about how long work will take, see [[why-projects-run-late#ch4|Why Projects Run Late, chapter 4]]. For how differently founders rate their own chances and those of others, see [[will-anyone-want-it#ch5|Minimum Viable Products and A/B Tests, chapter 5]]. {.take}

## What comes to mind easily feels common {#ch6}

::: strings
toc: What comes to mind easily feels common
:::

When estimating how common or how likely something is, people often use two shortcuts: how easily an example comes to mind, and how well it "looks like" a typical case. These shortcuts usually work, but they lead to predictable errors when examples are especially vivid, or when "looking like" and "how common" disagree. {.law}

**Availability.** In 1973, Tversky and Kahneman asked: in English, are there more words starting with K, or more words whose third letter is K? Most people said the former, but in ordinary English text the latter is far more common. The reason: it's easy to look up words by their first letter and hard to think of words by their third letter, so "how easily it comes to mind" was taken as "how many there are". In the same way, reports of plane crashes, shark attacks and terrorist attacks are frequent and vivid, so people overestimate those dangers; chronic diseases such as diabetes and hypertension, which kill every day but are mundane, are often underestimated. Lichtenstein and colleagues (1978) asked people to estimate the annual number of deaths from more than forty causes, and the results followed this pattern: rare, dramatic causes were overestimated, while common, ordinary causes were underestimated. "Coming to mind" depends on memory, and what is easily remembered and retrieved depends on where attention went ([[memory-attention#step0|working memory and attention]]). When everyone around you is talking about the same thing, it becomes more available in everyone's mind, and that is one route by which a group can all see things wrongly together (the other route is in [[why-markets-go-mad#ch5|the herding chapter]]).

**Representativeness.** The "Linda problem" of 1983 is probably the best-known example. Linda is 31, single, outspoken and very bright. She majored in philosophy, cares about discrimination and social justice, and took part in anti-nuclear demonstrations. Which is more likely: "Linda is a bank teller", or "Linda is a bank teller and is active in the feminist movement"? About 85% chose the second. But the second statement is a subset of the first, so it cannot be more probable. The description "looks like" a feminist activist, and "looks like" overrode the basic rules of probability. This is called the **conjunction fallacy**.

::: diagram dg-linda keys=dg.linda
cap: Figure 5. The conjunction fallacy. "Bank teller and feminist activist" is a small piece of the "bank teller" circle, so its probability cannot be larger than the whole circle. Illustrative, not to scale.
aria: Diagram: a large circle for bank tellers and a circle for feminist activists; the small overlapping part is both; the overlap must be smaller than the whole bank-teller circle
a: Bank teller
b: Feminist activist
ab: Both
f: Both ≤ bank teller
f2: About 85% rank "both" first
:::

Representativeness also leads people to treat small samples as if they were large. People expect a small sample to "look like" the population. Tversky and Kahneman (1971) called this the "law of small numbers", and its consequences are covered in *Every Number Was True, and the Conclusion Was Still Wrong*: [[numbers-lie#c2|small samples vary more]], [[numbers-lie#c1|things tend to regress after extremes]], and [[numbers-lie#c6|base rates are neglected]]. The base-rate problem is really a representativeness problem: once a description "looks like" a type of person, people forget how common that type is to begin with. The right approach is to combine both pieces of information with [[bayes-updating#step1|Bayesian updating]].

A striking twist comes from "hot hand" in basketball. In 1985, Gilovich, Vallone and Tversky analysed shooting records and found that after a player makes several shots in a row, the next shot is no more likely to go in than usual. They concluded the "hot hand" is an illusion: people see patterns in a random sequence that do not exist. It became a classic example of representativeness and went unchallenged for over thirty years. In 2018, Miller and Sanjurjo pointed out a hidden bias in the analysis itself: in a finite sequence, if you select only the shots that follow a hit and compute the hit rate, the expected value is below the true rate, even when every shot is fully independent.

::: lab ch6-model
model.title: A fair coin, and why the rate after a run comes out low
model.how: Each row is a random series of coin flips (gold is heads). The boxed flip is the one that comes right after k heads in a row. Each row computes the share of heads among its boxed flips, and then all rows are averaged. Drag the number of flips per series n and the run length k. The "exact value" is computed by listing every possible sequence.
ctl.n: Flips per series n
ctl.k: Heads in a row k
btn.run: New batch
cv.aria: Several rows of coin sequences; gold dots are heads, grey are tails; the boxed flip is the one right after a run of heads; each row shows the share computed for that row
read.exact: Exact expected share
read.sample: Average of this batch
read.seqs: Sequences that have a share
read.truth: True chance of heads on each flip
say: The coin is completely fair, and every flip has a 50% chance of heads. But by the method of "compute the share in each series and then average", the expected value is only <em>{e}</em>. Taking this low number as the baseline, a player whose "shooting after hits" matches their normal rate is actually getting more accurate after making shots.
:::

The simplest case is 4 flips and looking at the flip after each heads. Of the 16 outcomes, 14 contain at least one such position. Computing the share in each and averaging gives an expected value of {=ch6.p41}%, not 50%. The reason: in a finite sequence, a heads followed by a heads "uses up" the next heads, and the more heads that come in a run, the more their weight in the share is diluted. Make n longer and the bias shrinks; make k larger and the bias grows: with 10 flips and looking at the flip after 3 heads in a row, the expected value is only {=ch6.p103}%. Miller and Sanjurjo used this bias to recalibrate the 1985 data and found that players' shooting after hits was actually higher than the corrected baseline. The original conclusion was reversed: the "hot hand" may well exist, and how large it is remains under debate.

The story illustrates two things. First, "people see patterns in randomness" is real, but the judgement "in this case the person was mistaken" can also be wrong. Second, every conclusion must be read in light of how it was calculated: the same data, with a hidden bias in the statistical method, can reverse the conclusion. That is the topic of the next chapter.

The model uses only fair coins and fixed-length sequences; it does not simulate real shots of varying difficulty or defensive adjustments. How large the "hot hand" really is remains under debate. For what later studies found, see [[why-probability-fools-us#ch10|Monty Hall Problem and Birthday Paradox, chapter 10]]. {.take}

## Which findings survived: after the replications {#ch7}

::: strings
toc: Which findings survived
:::

A famous effect is not necessarily a real one. In the 2010s, psychology and behavioural economics re-ran many classic experiments with large samples, many labs and preregistered designs. Some results held up even better than first thought, some shrank, and some disappeared. {.law}

Many of this field's conclusions come from laboratory studies with a few dozen people. The sixth chapter of the other long essay, [[how-we-know-what-causes-what#ch6|*How Do We Know What Causes What?*]], covers the arithmetic behind this: when a study has too few people, a real effect is usually not detected; once it is "detected", the reported size is often inflated; and how many significant results in a field are real depends on statistical power and on how many ideas that were tested were true to begin with. That chapter also lists the totals from several large replication projects since 2015. This chapter does not repeat that arithmetic. Instead it looks at this essay's field: which specific effects have been re-tested, what the results were, and how the literature as a whole was distorted by the file drawer.

First, the specific effects. The results below are grouped into three categories, and each entry is a large-sample, multi-lab or preregistered re-test.

::: diagram dg-ledger keys=dg.ledger place=wide
cap: Figure 6. How several well-known effects fared in large-scale replication studies (as of 2026). The grouping is this essay's summary; details and sources are in the text.
aria: Three-column list. Held up: anchoring, default effect, framing effect, loss aversion, sunk cost. Shrank or conditional: present bias (for money), too much choice, average effect of nudges. Did not replicate: ego depletion, priming with the elderly walking slowly, money priming, signing at the top of a form
h1: Held up
h2: Shrank, or conditional
h3: Did not replicate
a1: Anchoring
a2: Default effect
a3: Framing effect
a4: Loss aversion
a5: Sunk cost
b1: Present bias (money)
b2: Too much choice
b3: Average nudge effect
c1: Ego depletion
c2: Elderly priming
c3: Money priming
c4: Signing at the top
f: Small tweak, big effect: re-test before believing
:::

**Those that held up.** In the "Many Labs 1" project of 2014, 13 classic effects were re-run in 36 samples with more than six thousand people. Anchoring was one of the largest and most stable effects and replicated in almost every sample. The framing effect (the same programme described as "saves 200 lives" or "400 people will die") and sunk-cost effects also replicated. The default effect remains clear in later meta-analyses (see below), and there is large-scale field evidence for it (Chapter 3). Loss aversion also replicated in a 2020 study covering 19 countries ([[why-markets-go-mad#ch6|the prospect theory chapter]] has the details). What these effects have in common: they are large, the manipulation is direct, and they can be seen across different populations.

**Those that shrank, or hold only under conditions.** Present bias for money weakened under strict designs (Chapter 2). "Too much choice makes people not buy" comes from the famous 2000 jam experiment: among people who stopped at a tasting stall, 30% bought when six jams were on display and only 3% when there were 24. But a 2010 meta-analysis of 50 experiments and over 5,000 people found the average effect was almost zero, with large differences between studies, and it appeared only under some conditions. The average effect of nudges is the question the model below addresses.

**Those that did not replicate.** "Ego depletion" (willpower is like a muscle that tires with use) in a 2016 preregistered replication across 23 labs and 2,141 people gave an effect of 0.04 standard deviations, close to zero. A 2021 attempt across 36 labs and 3,531 people obtained 0.06, again very small. Priming studies in which people read words related to old age and then walked more slowly, and money priming, in which images of money make people more selfish, have not reappeared in replications. The most dramatic case is a nudge study: a 2012 paper reported that people were more honest when they signed at the top of a form rather than the bottom. A 2020 large-sample replication with the original authors' involvement (six studies, nearly 5,800 people) found no effect. In 2021, independent investigators found fabricated evidence in the data of one field study in the original paper, and the paper was retracted that September.

Why does a field accumulate so many conclusions that do not hold up? Apart from small samples on each study ([[numbers-lie#c2|small samples vary more]]), there are two structural reasons. First, the same data can be analysed in many ways, and one of them will usually be significant ([[numbers-lie#c4|multiple comparisons]]). Second, **publication bias**: significant, expected results are more likely to be published, and non-significant ones stay in the file drawer. Readers see a filtered literature, like looking only at the planes that came back ([[numbers-lie#c3|survivorship bias]]), so the average effect is inflated. Researchers check for this with a **funnel plot**: the horizontal axis is the effect estimated by each study, and the vertical axis is how precise the study is (larger studies are more precise and sit higher). Without publication bias, the points should be symmetric around the true effect, narrow at the top and wide at the bottom, like an upside-down funnel. With bias, the bottom (small studies) keeps only one side.

::: diagram dg-funnel keys=dg.funnel
cap: Figure 7. Funnel plots. Left: all studies are published, and the points are symmetric around the true effect. Right: only the small studies with overestimated effects get published, so a corner of the funnel is missing, and the average is pulled to the right. Illustrative.
aria: Diagram: two funnel plots. On the left, points are distributed symmetrically on both sides of the true effect. On the right, the points on the lower left are gone and only the right side remains, and the average line is pulled to the right of the true effect
l: All published
r: Only significant published
y: Bigger studies higher
x: Estimated effect
t: True effect
m: Published mean
f: The missing corner is the studies in the drawer
:::

::: lab ch7-model
model.title: Studies in the drawer
model.how: A field has many studies testing the same effect, each with 10 to 200 people per group. A study whose direction matches expectations and is significant is always published; the rest are published only with some probability. Solid gold dots are published, grey hollow dots stay in the drawer. Drag the true effect and the probability that a non-significant study is still published, and see how far the published average (red line) sits from the true effect (green line); the purple line is a common correction. The readouts are exact expected values; the dots are one random draw.
ctl.d: True effect (in standard deviations)
ctl.q: Chance a non-significant study is still published
btn.run: New batch of studies
cv.aria: Funnel plot: the horizontal axis is the estimated effect, the vertical axis is how precise the study is; solid gold dots are published studies, hollow grey dots are unpublished; the green line is the true effect, the red line is the average of published studies, and the purple line is the corrected estimate
cv.x: Estimated effect
cv.y: Bigger studies higher
cv.true: True
cv.pub: Published average
cv.pet: Corrected
read.pub: Average effect in the published literature
read.pet: Corrected estimate
read.share: Studies published
read.infl: Published average relative to the truth
say: True effect {d}, with only {s} of studies published, gives a published average of <em>{m}</em>. Reading the published literature, you would think the effect is {x} its true size.
say0: True effect 0, meaning nothing is there; but the published average is <em>{m}</em>, so the literature appears to show "a small, stable effect".
:::

The default is a field where the true effect is small (0.1 standard deviations) and only one in ten non-significant results gets published. Only {=ch7.share}% of studies are published, and the published average effect is {=ch7.naive}, which is {=ch7.infl} times the true value. Set the true effect to 0: a non-existent effect has an average of {=ch7.naive0} in the literature. Set the probability that non-significant studies are published to 1, and the bias disappears. The purple line is a correction called PET: because the smallest studies are filtered most heavily, it uses study precision to explain the size of the estimates, and then extrapolates to what an infinitely large study would estimate. In the default case, it gives {=ch7.pet}, closer to the truth than {=ch7.naive}; when the true effect is 0, it returns exactly {=ch7.pet0}. But when the true effect is larger (0.3), it overcorrects and gives {=ch7.pet3}. Correction methods can tell you that the literature may have been inflated, but they are poor at telling you how large the true effect really is.

This is exactly the debate of 2022 about whether nudges work at all. Mertens and colleagues published a meta-analysis in *PNAS* covering over 450 effects from more than 200 studies and over two million people, finding an average effect of about 0.45 standard deviations, a medium size. A few months later, Maier and colleagues replied in the same journal with a paper titled "No evidence for nudging after adjusting for publication bias": after their correction, the overall average effect was 0.04. Another group, Szaszi and colleagues, also published in *PNAS* that year; depending on how severe the publication bias was assumed to be, the corrected effect ranged from 0.08 to 0.31, and they argued that one should not expect nudges to have a large and consistent effect. For defaults on their own, the evidence is much stronger: Jachimowicz and colleagues (2019) pooled 58 studies of defaults and found an average effect of 0.68 standard deviations.

So the question "can we trust the conclusions of behavioural economics?" cannot be answered with a single verdict. Effects that are large and whose mechanisms are direct (anchoring, defaults, loss aversion) have survived replication. Findings of the kind "a small tweak brings a striking change" are the ones most often shrunk or lost on re-testing. This matches the arithmetic in [[how-we-know-what-causes-what#ch6|Chapter 6 of *How Do We Know What Causes What?*]]: small studies, small effects and publication bias together make significant results the most likely to be inflated.

The model assumes that all studies measure the same true effect and that publication depends only on significance. In real literatures, the effect itself varies across populations and contexts (heterogeneity), and publication bias takes more complicated forms. PET is just one of several correction methods; there are also selection models, Bayesian model averaging and others, and they often disagree. For which findings of stress research held up and which did not, see [[what-stress-does#ch10|What Stress Does to Your Body and Brain, chapter 10]]. The claim that corrections make people believe an error more did not hold up either; see [[why-we-believe-wrong-things#ch9|Confirmation Bias and the Dunning–Kruger Effect, chapter 9]]. Moral judgements also shift with the order or the language of the story; see [[what-is-the-trolley-problem#ch7|The Trolley Problem Explained, chapter 7]]. {.take}

## Where the frontier is {#ch8}

::: strings
toc: Where the frontier is
:::

Bias has been measured for fifty years, so the frontier now asks "how big" and "for whom": how much of a nudge's effect remains when it is applied to millions of people, which of dozens of interventions works best when they are compared together, and how much an effect varies across populations. {.law}

Below, each item is dated and sourced, and sorted into three categories: conclusions that are established, methods or measurements that have been demonstrated, and claims by one side or matters still disputed.

::: diagram dg-scale keys=dg.scale
cap: Figure 8. The same kind of intervention, two sources. Nudge trials published in academic journals raised the target behaviour by {=dg.scale.acad} percentage points on average. Large-scale trials run by two US government nudge units averaged only {=dg.scale.unit} points. Figures from DellaVigna and Linos (2022), bars drawn to scale.
aria: Two horizontal bars: nudges in academic journals averaged a gain of 8.7 percentage points; large-scale trials by government nudge units averaged 1.4 percentage points
a: Nudges in academic journals
b: Government nudge-unit trials
va: {=dg.scale.acad} points
vb: {=dg.scale.unit} points
f: Scaled up and fully public: about one-sixth
:::

### Established {#h.est .sub3}

- The 2002 Nobel Prize in Economics was awarded to Kahneman (shared with Vernon Smith), for bringing insights from psychology into economics, especially on judgement and decision-making under uncertainty; the 2017 prize went to Thaler for his contributions to behavioural economics. Kahneman died on 27 March 2024 (Nobel Prize announcement; obituaries). {#e1}
- The effect of defaults on participation has appeared repeatedly in the field and has been written into law: the 2006 US Pension Protection Act cleared legal obstacles to automatic enrolment, and the UK has been phasing in automatic enrolment into workplace pensions since 2012 (Chapter 3). {#e2}
- Nudge effects in academic journals differ systematically from effects at scale. DellaVigna and Linos (2022, *Econometrica* vol. 90, no. 1) compared 126 randomised trials run by government nudge units (covering about 23 million people) with nudge studies published in academic journals. The average effects were 1.4 and 8.7 percentage points (relative effects of about 8.0% and 33.4%). About seventy per cent of the gap can be explained by selective publication and low power in the academic literature (Figure 8). {#e3}

### Demonstrated {#h.demo .sub3}

- **Megastudies.** Milkman and colleagues (2021, *Nature* vol. 600) tested 54 interventions to promote exercise among 61,293 members of a single chain of gyms. Forty-five per cent of them significantly increased weekly gym visits during the four-week intervention period (an increase of 9% to 27%), but only 8% still had a significant effect after the interventions ended. Predictions made in advance about which interventions would work best did not hit the mark. The same year, another study (*PNAS* vol. 118, no. 20) tested 19 text messages reminding 47,306 patients to get a flu vaccine. On average they raised vaccination rates by about 5%, and the best one told patients "your vaccine has been reserved for you". This design allows dozens of ideas to be compared in the same population, at the same time, against the same standard, and it reduces the room for publishing only good results. {#d1}
- **Preregistered multi-lab replications** have become a routine tool: the "Many Labs" series, Registered Replication Reports (RRRs), and multi-country replications of single classic effects (such as the 2020 19-country test of prospect theory). Most of the evidence in Chapter 7 comes from this kind of study; the method itself is introduced more systematically in [[how-we-know-what-causes-what#ch6|Chapter 6]] and [[how-we-know-what-causes-what#ch7|Chapter 7]] of *How Do We Know What Causes What?*. {#d2}

### Claims by one side, and disputed matters {#h.claim .sub3}

- The debate over "nudges have a medium-sized average effect" (Mertens et al., January 2022, *PNAS* vol. 119, no. 1) versus "close to zero after correcting for publication bias" (Maier et al., July 2022, same journal, vol. 119, no. 31) is unresolved. The authors of the first reply that nudge effects vary a great deal, so the real question is "which nudge works, under which conditions", not one overall average; critics argue that with a literature this affected by publication bias, even the averages within categories are unreliable. Both sides agree that averages hide enormous variation, and that large megastudies and preregistered at-scale trials are more reliable sources of evidence. {#c1}
- How common present bias is, and how large it is: the evidence is weaker when measured with money and stronger when measured with labour and consumption (Chapter 2). Different measurement methods give very different estimates of β, and whether "present bias can explain why people save too little" remains disputed. {#c2}
- Aftershocks from retractions and data fraud: in September 2021 the "signing at the top" paper was retracted after one of its field studies was alleged to have fabricated data. In June 2023, the independent investigators at Data Colada blog pointed to problems in another study in the same paper, and in several other papers by one of its authors. That author sued the university and the investigators; the defamation claim against the investigators was dismissed in September 2024, and the university revoked her tenure in May 2025; in November 2026 a court granted the university summary judgment on her remaining claims against it, while stating that the ruling did not decide whether she had committed research misconduct (per news reports). These events do not overturn the main conclusions of behavioural economics, but they make the credibility of any single striking study lower. {#c3}
- New aggregation is under way: a preprint released in May 2026 (Gandhi, Kiyawat and Tipton) built a database of 280 experiments and 789 choice-architecture interventions, aiming to estimate "which kinds of nudges work under which conditions". It has not yet been peer reviewed. {#c4}

## Wrap-up: before your next choice {#ch9}

::: strings
toc: Wrap-up: before your next choice
:::

{.qs}
- **Who gave you the first number?** Before estimating a price, a time or a risk, ask yourself: am I moving up or down from some number that just happened to appear? Estimate once from a different starting point and see how much the answer changes (Chapter 1). {#q1}
- **How will I choose about this in a month?** Look at the decision from further away. If the answer differs when you look far ahead and when you look close up, "now" is probably at work. You can set the decision you make from far away as your default, so your future self has one fewer choice to make (Chapters 2 and 3). {#q2}
- **How wide is my "90% sure" range?** Add a range to your estimates, and make it wide enough that you genuinely feel you would miss only once in ten. Then look for a chance to check, and see how often you were right when you said "90%" (Chapter 5). {#q3}

In one sentence: human bias can be predicted, and because it can be predicted it can be designed for, exploited, and guarded against in advance, while the research on bias itself also has to survive being re-run. {#sum .sum}

::: footer
**Sources.** A. Tversky, D. Kahneman, Judgment under Uncertainty: Heuristics and Biases, Science 185(4157), 1974. K. Jacowitz, D. Kahneman, Measures of Anchoring in Estimation Tasks, PSPB 21(11), 1995. D. Laibson, Golden Eggs and Hyperbolic Discounting, QJE 112(2), 1997. G. Ainslie, Specious Reward, Psychological Bulletin 82(4), 1975. S. DellaVigna, U. Malmendier, Paying Not to Go to the Gym, AER 96(3), 2006. N. Augenblick, M. Niederle, C. Sprenger, Working over Time, QJE 130(3), 2015. B. Madrian, D. Shea, The Power of Suggestion, QJE 116(4), 2001. E. Johnson, D. Goldstein, Do Defaults Save Lives?, Science 302(5649), 2003. R. Thaler, S. Benartzi, Save More Tomorrow, JPE 112(S1), 2004. R. Thaler, C. Sunstein, Nudge, 2008. R. Thaler, Mental Accounting and Consumer Choice, Marketing Science 4(3), 1985; Mental Accounting Matters, JBDM 12(3), 1999. A. Tversky, D. Kahneman, The Framing of Decisions and the Psychology of Choice, Science 211(4481), 1981. D. Gross, N. Souleles, QJE 117(1), 2002. I. Telyukova, Household Need for Liquidity and the Credit Card Debt Puzzle, Review of Economic Studies 80(3), 2013. UK Department for Work and Pensions, Workplace Pension Participation and Savings Trends 2009 to 2025 (30 July 2026). D. Moore, P. Healy, The Trouble with Overconfidence, Psychological Review 115(2), 2008. I. Ben-David, J. Graham, C. Harvey, Managerial Miscalibration, QJE 128(4), 2013. A. Tversky, D. Kahneman, Availability, Cognitive Psychology 5(2), 1973; Extensional versus Intuitive Reasoning, Psychological Review 90(4), 1983; Belief in the Law of Small Numbers, Psychological Bulletin 76(2), 1971. S. Lichtenstein et al., Judged Frequency of Lethal Events, JEP: Human Learning and Memory 4(6), 1978. T. Gilovich, R. Vallone, A. Tversky, Cognitive Psychology 17(3), 1985. J. Miller, A. Sanjurjo, Surprised by the Hot Hand Fallacy?, Econometrica 86(6), 2018.

R. Klein et al., Many Labs 1, Social Psychology 45(3), 2014. M. Hagger et al., A Multilab Preregistered Replication of the Ego-Depletion Effect, PPS 11(4), 2016. K. Vohs et al., Psychological Science 32(10), 2021. S. Iyengar, M. Lepper, JPSP 79(6), 2000. B. Scheibehenne, R. Greifeneder, P. Todd, JCR 37(3), 2010. L. Shu et al., PNAS 109(38), 2012 (retracted 2021); A. Kristal et al., PNAS 117(13), 2020. K. Ruggeri et al., Nature Human Behaviour 4, 2020. S. Mertens et al., PNAS 119(1), 2022. M. Maier et al., PNAS 119(31), 2022. B. Szaszi et al., PNAS 119(31), 2022. J. Jachimowicz et al., When and Why Defaults Influence Decisions, Behavioural Public Policy 3(2), 2019. Data Colada, [98] Evidence of Fraud in an Influential Field Experiment About Dishonesty (17 August 2021). S. Gandhi, K. Kiyawat, E. Tipton, choice-architecture intervention database, PsyArXiv preprint v2 (15 May 2026). S. DellaVigna, E. Linos, RCTs to Scale, Econometrica 90(1), 2022. K. Milkman et al., Megastudies Improve the Impact of Applied Behavioural Science, Nature 600, 2021; PNAS 118(20), 2021. T. Stanley, H. Doucouliagos, Meta-regression Approximations to Reduce Publication Selection Bias, Research Synthesis Methods 5(1), 2014. Nobel Prize in Economics announcements, 2002 and 2017.

**Models.** Chapter 1: answer = w × anchor + (1 − w) × original answer, where the original answer is log-normally distributed (median worked back from the 1974 medians); 200 people per group, fixed seed; medians and the anchoring index are exact. Chapter 2: exponential e^(−kt), hyperbolic 1/(1 + kt), quasi-hyperbolic β·δ^t (δ = 0.999 per day); the flip point is computed exactly from the hyperbolic formula. Chapter 3: benefit of joining is normal with mean μ and standard deviation 1; the cost of changing the default is c; μ and c are worked back exactly from 37% and 86%. Chapter 4: interest spread × repayable amount, compared with the probability of an urgent need × its cost. Chapter 5: with interval width s times the ideal width, hit rate 2Φ(1.645 s) − 1; for a well-calibrated person, the number of hits follows a binomial distribution. Chapter 6: all 2ⁿ sequences are listed to compute the exact expected value; rows are random samples with a fixed seed. Chapter 7: ten study sizes are equally likely; a study is published if it is significant in the expected direction, and otherwise with probability q; the published mean and the PET intercept are computed exactly from moments of a truncated normal distribution; dots are one random draw. All parameters are chosen for the model unless a source is given; random numbers use a fixed seed. This essay was written by Claude (Anthropic's AI); its model numbers and a sample of its sources were checked independently by a separate AI reviewer agent (December 2026). It has not yet been reviewed by a person.
:::

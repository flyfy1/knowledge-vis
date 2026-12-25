---
lang: en
---

::: strings
pageTitle: Bayes · Check the Base Rate Before the Evidence
back: ← Knowledge Index
navLabel: Bayes step navigation
tagline: The spam filter fires. How likely is it that this email really is spam? It depends on two things: how common spam was before the alarm, and how common the alarm is for spam versus normal mail. Over seven steps you will count heads, rewrite the rule as “prior odds × likelihood ratio”, and finally use it to estimate an unknown rate from a stream of clicks.
nav0: 0 Count 1000
nav1: 1 Two directions
nav2: 2 Odds
nav3: 3 Chained evidence
nav4: 4 Unknown rate
nav5: 5 Duelling priors
nav6: 6 Wrap-up
:::

## The filter fired. How likely is this email to be spam? {#step0 h2=s0t}

STEP 0 · COUNT HEADS FIRST {#s0k .step-kicker i18n=text}

This step asks: knowing how accurate the filter is, what is the chance that a **flagged** email is spam? The set-up: the filter flags **90%** of spam, and it also wrongly flags **10%** of normal mail (false alarms). Before any alarm, the share of spam among all mail is the **base rate**; start it at 1%. The hardest method to get wrong is counting: picture 1000 emails split by these proportions, then look only at the flagged group. Each small square below is one email; the counts are expected counts from the proportions, not one random draw. {#s0e .explain}

::: html step0-1
quizPrompt: Guess first: base rate 1%, and the filter fires. The chance that this email is spam is closest to…
quizA: 90% — the filter catches 90% of spam
quizB: 50% — it either is or it isn’t
quizC: 8% — most alarms are false alarms
check: Check
c0aria: Square chart of 1000 emails and a bar showing what the flagged pool is made of
lgSpamF: Spam · flagged
lgSpam: Spam · not flagged
lgHamF: Normal · false alarm
lgHam: Normal · not flagged
baseRate: Base rate (share of spam before any alarm)
onlyFlagged: Show flagged emails only
:::

What to try: first press “Show flagged emails only”. The unflagged squares fade, and the bright ones left are everything you can actually see once the alarm goes off; the orange share among them is the answer. Then drag the base rate up from 1%. The filter has not changed (still 90% and 10%), yet the orange share of the flagged pool keeps climbing, reaching 50% at a 10% base rate. {#s0hint .hint i18n=text}

::: strings
correct: Right. Of 1000 emails only 10 are spam, and 9 of those are flagged; of the 990 normal ones, 99 are false alarms. Among the 108 flagged emails just 9 are spam, about 8.3%. Drag the slider below to see how this moves with the base rate.
wrong: Look at the picture below: among the flagged emails (bright squares), how many are orange and how many cyan? “90%” is the share of spam that gets flagged, not the share of flagged mail that is spam.
c0grid: 1000 emails (one per square)
c0bar: Flagged pool: how much of it is spam?
s0readout: Of 1000 emails, {S} are spam and {Fs} of them are flagged (90%); {H} are normal and {Fh} of them are false alarms (10%). {F} are flagged in all, {Fs} of them spam: P(spam | flagged) = {Fs}/{F} = {post}.
:::

## Is “90% of spam gets flagged” the same as “90% of flagged mail is spam”? {#step1 h2=s1t}

STEP 1 · TWO DIRECTIONS OF CONDITIONING {#s1k .step-kicker i18n=text}

This step asks: what are the two directions of **conditional probability**, and how do you convert one into the other? P(B | A) reads “the probability of B given A”: look only at the part where A happened and ask what share of it is B. The square below has area 1 and stands for all mail. Slice it vertically first: the left strip, of width π, is spam (π is the **base rate**, also called the **prior**: the probability before seeing evidence); the right strip, of width 1 − π, is normal mail. Then light up the flagged part of each strip from the bottom: the spam strip up to height a = P(flag | spam), the normal strip up to height b = P(flag | normal). a and b are **likelihoods**: the chance of seeing this evidence if a given hypothesis is true. The two lit areas are πa and (1 − π)b. The **posterior** we want, P(spam | flag), is the orange share of all lit area — which is **Bayes’ rule**: P(spam | flag) = πa ÷ (πa + (1 − π)b). {#s1e .explain}

::: html step1-1
c1aria: Area chart of all mail and the flagged pool
lg1A: Spam and flagged: area πa
lg1B: Normal and flagged: area (1 − π)b
lg1N: Not flagged
prior1: Prior π (share of spam)
hit1: Likelihood a = P(flag | spam)
fa1: Likelihood b = P(flag | normal)
:::

What to try: drag only the prior π. The orange strip widens and narrows while its lit height a stays put, yet the orange share of the flagged pool moves. Then hold π and drag the false-alarm rate b toward 1%: the lit part of the normal strip shrinks, the cyan part of the pool gets shorter, and the posterior rises. The two conditional probabilities only come close when π is not small and b is tiny at the same time. {#s1hint .hint i18n=text}

::: strings
c1mosaic: All mail: width = share, lit height = flag rate
c1pool: Flagged pool: the two lit areas laid end to end
s1readout: a = P(flag | spam) = {a} reads vertically: how much of the orange strip is lit. P(spam | flag) = {A} ÷ ({A} + {B}) = {post} reads horizontally: how much of the flagged pool is orange. They differ by {gap} percentage points.
:::

## Why does the same evidence sometimes move the probability a lot and sometimes barely at all? {#step2 h2=s2t}

STEP 2 · SWITCH TO ODDS {#s2k .step-kicker i18n=text}

This step asks: can we separate “the prior” from “the strength of the evidence”, so that evidence acts as one fixed amount? The trick is to trade probability for **odds**: odds = P ÷ (1 − P), the ratio of “yes” to “no”; 1% is odds of 1 : 99. Evidence strength is the **likelihood ratio** LR = P(evidence | yes) ÷ P(evidence | no); the filter of step 0 has LR = 0.9 ÷ 0.1 = 9. In odds, Bayes’ rule is a single multiplication: **posterior odds = prior odds × LR** (split step 1’s πa ÷ (1 − π)b and that is what you get). Take logs and the multiplication becomes addition: on a “log-odds” axis the same evidence always pushes you right by the same distance, log₁₀ LR. The top axis is log-odds, labelled with the matching probabilities; the bottom chart has the prior across and the posterior up, for the current LR. In the Monty Hall problem, whether the host knows where the car is changes exactly this ratio; see <a class="xlink" href="../../../probability/basics/why-probability-fools-us/#ch2">Monty Hall Problem and Birthday Paradox, chapter 2</a>. In everyday arguments the weight of a reason is worked out the same way; see <a class="xlink" href="../../../philosophy/reasoning/how-arguments-work/#ch5">Logical Fallacies and Valid vs Sound Arguments, chapter 5</a>. Two scientific theories can be compared the same way too; for which one the 1919 eclipse favoured, see <a class="xlink" href="../../../philosophy/reasoning/how-science-decides/#ch4">What Is Falsifiability?, chapter 4</a>. For how much a black raven and a green apple each weigh for “all ravens are black”, see <a class="xlink" href="../../../philosophy/reasoning/what-is-the-raven-paradox/#ch4">What Is the Raven Paradox?, chapter 4</a>. For how to use this step on a claim you hear, see <a class="xlink" href="../../../philosophy/reasoning/when-is-a-true-belief-knowledge/#ch11">When Is a True Belief Knowledge?, chapter 11</a>. {#s2e .explain}

::: html step2-1
c2aria: Prior and posterior on a log-odds axis, and the posterior as a function of the prior
lg2Prior: Prior
lg2Arrow: Push from the evidence, log₁₀ LR
lg2Post: Posterior
lg2Diag: Diagonal: LR = 1, evidence changes nothing
prior2: Prior P
lr2: Likelihood ratio LR
clearHist: Clear history
:::

What to try: keep LR = 9 and drag the prior from 0.1% to 99.9%. Each prior you try leaves an arrow on the top axis, and every arrow has the same length — that is “evidence only multiplies the odds”. Converted back to probability, though, a 1% prior only reaches 8%, while a 50% prior reaches 90%. In the bottom chart, the vertical distance between the curve and the diagonal is how far the probability got pushed: it is small when the prior is near 0 or 100%, and for LR = 9 it peaks at a 25% prior (25% → 75%). Then change LR: evidence with LR < 1 turns the arrow around to point left, and at LR = 1 the arrow has zero length. {#s2hint .hint i18n=text}

::: strings
c2line: Log-odds axis (ticks show the matching probability)
c2curve: Posterior (up) against prior (across), current LR
s2readout: Prior {p}, odds {po}  ×  LR {lr}  =  posterior odds {qo}, posterior {q}. Log-odds moves from {lp} to {lq}, a shift of {d} (= log₁₀ {lr}).
:::

## An email contains several telling words. How does the evidence add up? {#step3 h2=s3t}

STEP 3 · ONE PIECE OF EVIDENCE AFTER ANOTHER {#s3k .step-kicker i18n=text}

This step asks: with more than one piece of evidence, how does the posterior update step by step? The rule chains: the posterior after the first piece of evidence is the prior for the second. In odds, you multiply in each likelihood ratio in turn. Each card below is a word: how often it appears in spam, how often in normal mail, and their ratio LR. Chaining has a precondition, **conditional independence**: once you know an email is spam, whether one word appears tells you nothing about another, and likewise for normal mail. That is exactly the assumption of a naive Bayes filter. In real mail words are often correlated, and then chaining overstates the total strength of the evidence. {#s3e .explain}

::: html step3-1
c3aria: Evidence ledger: a staircase of log-odds against the number of words seen
lg3Up: LR > 1: pushes toward spam
lg3Down: LR < 1: pushes toward normal
lg3Ghost: Order before shuffling
prior3: Prior (before any word)
undo: Undo last word
shuffle: Shuffle order and recompute
clearAll: Clear
:::

What to try: press “free”, “winner”, “meeting” in turn and watch the staircase go up, up, down; the height of each step is set by that word’s LR alone. Then press “Shuffle order and recompute”: the grey dashed line is the old path, the new path passes through different probabilities, yet it lands on the same point, because multiplication does not care about order. Finally drag the prior to 50%: the whole staircase slides, its shape unchanged. {#s3hint .hint i18n=text}

::: strings
w_free: free
w_prize: winner
w_link: click here
w_invoice: invoice
w_attach: attachment
w_meeting: meeting
wcard: spam {s} · normal {h}
wlr: LR = {lr}
c3title: Log-odds as evidence accumulates (ticks show probability)
s3readout: Ledger: {ledger}  →  posterior {p} ({n} words)
s3empty: No evidence yet: posterior = prior {p}. Press a word button above to add it to this email.
s3shuf: Order shuffled: the probabilities along the way changed, the end point did not.
:::

## How do you update when the unknown is a proportion, not a yes or no? {#step4 h2=s4t}

STEP 4 · THE UNKNOWN IS A RATE {#s4k .step-kicker i18n=text}

This step asks: a new button has an unknown click rate θ (the share of visitors who click it). After watching some visitors, where could θ be, and how much uncertainty is left? Now there are not two hypotheses but one for every possible value of θ. The recipe is the same as before: give every θ between 0 and 1 a **prior** weight (here equal everywhere, meaning no preference); for each visitor, multiply every θ’s weight by its **likelihood** (θ if they clicked, 1 − θ if not), then rescale so the total area is 1. The resulting curve is the **posterior distribution**: the area under any stretch of it is the probability that θ lies there. The data are **simulated**: the program generated 400 visitors with a true click rate of 0.3. The page draws the truth as a dashed line; in real life you never see it. A **90% credible interval** is the middle stretch left after trimming 5% of the posterior area from each side. {#s4e .explain}

::: html step4-1
c4aria: Posterior distribution of the click rate, and its mean and 90% credible interval as visitors arrive
lg4Now: Current posterior
lg4Old: Earlier posteriors (one per press)
lg4Band: 90% credible interval
lgTrue: True θ = 0.3 used by the simulation
add1: One more visitor
add10: 10 more
add100: 100 more
reset: Start over
:::

What to try: press “One more visitor” a few times and watch the curve tilt a little toward clicked or not clicked each time. Then press “100 more”: the old curves stay behind in grey while the new one is taller and narrower. The bottom chart keeps the interval at every n: it narrows, and in this stream it misses the dashed truth only once between n = 0 and 400, at n = 21 (10 of the first 21 visitors happened to click). In the readout, “width × √n” settles between 1.4 and 1.6 once n ≥ 25: the interval shrinks roughly like 1/√n, so you need four times the data to halve it. {#s4hint .hint i18n=text}

::: strings
c4top: Posterior of the click rate θ (up: probability density)
c4bot: Posterior mean and 90% credible interval against visitors n
s4readout: {n}/400 visitors, {k} clicked. Posterior mean {m}, 90% credible interval [{lo}, {hi}], width {w}; width × √n = {ws}.
s4zero: 0/400 visitors: posterior = prior (flat), mean 0.5, 90% credible interval [0.05, 0.95].
s4full: All 400 simulated visitors used.
:::

## Two people start with different priors and see the same data. Do they end up agreeing? {#step5 h2=s5t}

STEP 5 · HOW MUCH THE PRIOR MATTERS {#s5k .step-kicker i18n=text}

This step asks: the prior is a choice — does its influence on the conclusion last forever? Two people watch the same stream of visitors (the 400 from step 4). The orange one expects most visitors to click, so their prior is concentrated near 0.7. For the cyan one you can pick between two priors: one expects few clicks, concentrated near 0.1; the other is more extreme and insists θ cannot exceed 0.2, giving zero prior weight to everything above 0.2. Both update with step 4’s method. Dashed curves are their priors; solid curves are their **posteriors** after n visitors. For whether two people also end up agreeing when they share only conclusions and not evidence, see <a class="xlink" href="../../../philosophy/reasoning/what-is-common-knowledge/#ch7">What Is Common Knowledge?, chapter 7</a>. Even a fair coin can start a dispute: for how far Sleeping Beauty should believe in heads when she wakes, see <a class="xlink" href="../../../philosophy/reasoning/are-we-living-in-a-simulation/#ch4">Are We Living in a Simulation?, chapter 4</a>. {#s5e .explain}

::: html step5-1
c5aria: Posteriors under two priors on the same data, and the paths of their posterior means
lg5A: High prior (concentrated near 0.7)
lg5Prior: Dashed: each prior
n5: Visitors seen n
bLow: Cyan: low prior
bCap: Cyan: insists θ ≤ 0.2
play5: Play from 0 to 400
:::

What to try: pick “low prior” and drag n from 0 to 400 (or press play). In the bottom chart the two mean lines start 0.53 apart and end only 0.02 apart at n = 400, both near the dashed line. The more data, the sharper the product of likelihoods, and the less the prior matters. Then switch to “insists θ ≤ 0.2” and replay: the cyan mean presses against 0.2 and cannot pass it. Priors wash out only under conditions: the prior must leave the truth some non-zero chance, and the data must really come from the model. {#s5hint .hint i18n=text}

::: strings
lg5Blow: Low prior (concentrated near 0.1)
lg5Bcap: Insists θ ≤ 0.2
c5top: Both posteriors right now
c5bot: Both posterior means against visitors n
s5readout: n = {n}, {k} clicked. Orange posterior mean {a}, cyan {b}, a gap of {gap}.
s5capNote: The cyan prior is zero above 0.2; any likelihood times zero is still zero, so this posterior can never move above 0.2.
:::

## One rule, three ways to write it {#step6 h2=s6t}

STEP 6 · WRAP-UP {#s6k .step-kicker i18n=text}

::: html step6-1
s6fin: The whole page used one rule. **Counting**: look only at the group where the evidence happened and count the share where the hypothesis holds. **Area**: posterior = the area of “hypothesis true and evidence seen” ÷ the total area of “evidence seen”. **Odds**: posterior odds = prior odds × likelihood ratio, and after taking logs each piece of evidence just adds a fixed distance. When the unknown is a continuous rate the rule does not change: multiply every possible value by its likelihood, then renormalise.
formula: "P(H | E) = P(H)·P(E | H) ÷ P(E)\nposterior odds = prior odds × LR, LR = P(E | H) ÷ P(E | ¬H)\nposterior(θ) ∝ prior(θ) × likelihood(data | θ)"
boundary: Where it holds: the likelihoods must be known and trustworthy (the filter may not be 90% and 10% on your inbox); chaining several pieces of evidence needs conditional independence, or correlated evidence gets counted twice; reading the same record twice is not two pieces of evidence; a prior that gives some value zero weight can never be rescued by data; the click data on this page are simulated, so model and data agree — in practice the model itself can be wrong.
linksTitle: Where to next
lk1: Genetics probability, step 3: infer the genotype from a dominant trait (the same “reverse” question) →
lk2: Hypothesis testing, step 2: the false-alarm risk of p ≤ 0.05 answers the other direction of conditioning →
lk3: Statistical inference, step 4: frequentist confidence intervals, to set beside this page’s credible intervals →
lk4: Probability as frequency, step 1: the more spins, the steadier the frequency →
lk5: Central limit theorem, step 0: average many numbers, and the average takes on a bell shape →
lk6: Kalman filter, step 2: this round’s posterior is the next round’s prior, and the estimate is updated again and again →
lk7: Monte Carlo, step 1: with enough throws, the frequency shows the probability →
lk8: Knowledge map: what Bayesian updating is connected to →
:::

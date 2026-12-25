---
lang: en
title: The Wisdom of Crowds: When the Average Beats the Expert, and When It Fails · A Hands-On Essay
desc: Why can the average of many wrong guesses be nearly right? The wisdom of crowds explained, from Galton's ox to prediction markets, with five models to try.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.lb: {v} lb
u.ppl: {v}
u.move: {a} → {b}
u.of: {a} / {b}
:::

# The Wisdom of Crowds: When the Average Beats the Expert, and When It Fails {#hero}

::: strings
kicker: Society · Cooperation · A hands-on essay
:::

Why can the average of many wrong guesses<br>be nearly right? {.sub}

**Because some people guess too high and others too low, and errors in opposite directions cancel when you average them. Errors that everybody shares do not cancel, however many people you ask.** So the size of the crowd matters less than three other things: how alike people’s errors are, who has been listening to whom, and how the answers are combined. {.lead}

An AI wrote this page. It deals only with questions that have a right answer, such as the weight of an ox. “What should we want?” is a different kind of question, and no average can settle it. Prediction markets appear here only to show how a price can carry information; nothing on this page is betting or investment advice. The people in the models are invented, and each model says which numbers come from a paper and which are mine. Evidence comes in two grades: <span class="g g1">Established</span> means proved, or broadly agreed across studies; <span class="g g2">Demonstrated</span> means seen in particular studies. Where I read only the abstract of a paper, the text says so. {.note}

## What happened when 800 people guessed the weight of an ox? {#ch1}

::: strings
toc: 800 people guess the weight of an ox
:::

Francis Galton collected 787 guesses in 1907. Their mean was 1,197 lb, and the ox weighed 1,197 lb. That neat result is real, but the figures he printed contain small errors, and some of the guessers were experts. {.law}

At a livestock show in Plymouth, England, a fat ox stood on display. For sixpence you could buy a card and write down what you thought it would weigh once slaughtered and dressed. The closest guesses won prizes. Galton, a statistician of eighty-five, borrowed the cards, about 800 of them. He set aside 13 that were defective or illegible and put the other 787 in order.

::: diagram dg-ox keys=dg.ox
cap: Figure 1. The 19 values Galton printed in Nature on 7 March 1907, drawn to scale. Each dot shows what percentage of the cards gave that weight or less. The green line is the true weight, which is also the mean of all the cards. The gold line is the card in the middle: 1,208 lb in his papers. He printed 1,207, so that dot sits just left of the line.
aria: The horizontal axis runs from 1,060 to 1,310 pounds. Nineteen dots climb from lower left to upper right, from 5 per cent at 1,074 lb to 95 per cent at 1,293 lb. A green vertical line stands at 1,197 and a gold one at 1,208.
t: True weight and mean: 1,197
m: Middle card: 1,208
x: Weight guessed (lb)
y: Cards at or below this
:::

One person alone was not very accurate: half of the cards fell outside the range from 1,162 to 1,236 lb. Together they were. What Galton cared about was not the mean but the **median**, the card in the middle once all are lined up. His reasoning came from voting. If every guess counts as one vote, a majority would call any other figure too high or too low. He reported a median of 1,207 lb against a weight of 1,198 lb, a miss of 9 lb.

Later that month, after readers wrote in, he added the mean: 1,197 lb.

More than a century later the statistician Kenneth Wallis went through Galton’s surviving worksheets. He found small slips in the printed numbers.

::: diagram dg-slip keys=dg.slip
cap: Figure 2. The figures as printed and as they stand in Galton’s papers, in pounds. The second column comes from Wallis’s check, published in 2014.
aria: Three rows, two columns. Middle card: 1,207 in print, 1,208 in the papers. Weight of the ox: 1,198 in print, 1,197 in the papers. Difference: 9 in print, 11 in the papers.
h1: In print
h2: In his papers
r1: Middle card
r2: Weight of the ox
r3: Difference
:::

The organiser’s letter gives the weight as 10 hundredweight, 2 quarters and 21 pounds, which makes {=ch1.lb} lb. The 394th card on the worksheets says 1,208. Wallis suggests that Galton noticed a subtraction in his draft that did not work, and corrected the wrong number. So the median was really 11 lb out, and the mean was right to the nearest pound. <span class="g g1">Established</span>

That does not make it a triumph of the ordinary person. At the time one reader, F. H. Perry-Coste, objected. He suspected that the great majority of the competitors were butchers, farmers and others who worked with cattle. If so, this was not the voice of the people but the voice of experts. Galton replied that he had inferred there were many non-experts among them, but had no facts to test it with.

**The limit of this chapter.** This was one ox and one competition. There was luck in the mean landing exactly on the truth. The same method will not do as well with every ox. {.take}

## Why do the errors cancel out? {#ch2}

::: strings
toc: Why the errors cancel out
:::

Measured in squares, the error of the average equals the average person’s error minus the spread of opinion. That is algebra and always holds, but it promises less than many popular books suggest. {.law}

Try it yourself first. Here is a jar of beans. Estimate how many there are by eye.

::: lab ch2-model
model.title: You and a crowd guess the beans
model.how: Set your estimate with the slider, then press “Show the other guesses”. Blue dots are the others and the gold dot is you. Change the size of the crowd, or take another jar.
model.note: Every bean is drawn and none is hidden, so with patience you could count them. I invented the other guesses: the typical person is 5% low, and about two thirds of the guesses lie between 0.68 and 1.46 times that typical guess. Your number stays on this page; it is not saved or sent. The squared figures are rounded to one decimal so that they add up.
ctl.g: Your guess
ctl.n: Other people
btn.show: Show the other guesses
btn.next: Another jar
cv.aria: A jar of beans above. Once the answers are shown, a number line below has blue dots for the others’ estimates, a gold dot for yours, a green line for the true number and a white line for the average
cv.t: True number
cv.a: Average
cv.you: You
cv.x: Estimated number of beans
read.t: True number
read.a: Average of everyone
read.crowd: Error of the average, squared
read.each: Squared error per person, averaged
read.spread: Spread of opinion
say.hide: Estimate first. The other guesses and the true number appear only when you press the button.
say.win: You are {m} away and the average is {a} away, so this time you beat it. Of {n} people, <em>{c}</em> did.
say.lose: You are {m} away; the average is only <em>{a}</em> away. Number of people out of {n} who beat the average: {c}.
say.tie: You and the average are equally close, both <em>{a}</em> away.
:::

The last three readings always fit together:

**error of the average² = average of everyone’s error² − spread of opinion** {#idn}

The spread is each person’s distance from the average, squared and then averaged. Its usual name is the [[what-standard-deviation-means#ch4|variance]].

**Why must it hold?** Take any one guess. Its distance from the truth splits into two steps: from the guess to the average, and from the average to the truth. Add the steps and square the sum, and you get three terms: the first step squared, the second step squared, and twice the product of the two. Now average over everyone. The product term vanishes, because the distances from the average are partly positive and partly negative and add up to exactly zero. What remains says that everyone’s error², averaged, equals the spread plus the error of the average². Move one term across and you have the line above. {#proof}

In machine learning, Anders Krogh and Jesper Vedelsby used the same formula in 1995 to analyse groups of neural networks. It is also known as the diversity prediction theorem.

It does guarantee one thing. Unless everyone gives the same answer, the squared error of the average is smaller than the members’ squared errors are on average. Now look at what it does **not** promise.

::: diagram dg-two keys=dg.two
cap: Figure 3. Two groups estimate the same number; the truth is 100. Drawn to scale. Both groups average 110, so both averages are equally wrong. The upper group has far more spread, but only because its members are further off.
aria: Two number lines. The first group guesses 90, 100 and 140, the second 108, 110 and 112. Both average 110 and the truth is 100. First group: 566.7 minus 466.7 is 100. Second group: 102.7 minus 2.7 is 100.
t: Truth 100
a: Average 110
w: A group that disagrees
n: A group that agrees
:::

{.qs}
- **It does not say the average beats the best person.** In the upper group of Figure 3 somebody guessed exactly 100, which beats the average. {#l1}
- **It does not say the average beats most people.** Three people guess 100, one guesses 200, and the truth is 100. The average is 125, and three of the four did better. A few wild answers raise the average error per person, and they pull the average off course too. {#l4}
- **It does not say the average is accurate.** Both groups miss by 10. The formula only compares the average with the members of the group. {#l2}
- **It does not say that more spread is better.** Spread and individual error are tied together. Bring in somebody who guesses wildly and the spread rises, but so does the average error, and the group’s answer may get worse. Spread is a free gain only if individual errors stay the same. {#l3}

A stronger claim, “diversity trumps ability”, comes from a 2004 paper by Lu Hong and Scott Page (I read the abstract). That is a different theorem. It is about a team of problem-solving methods that take turns improving an answer, not about averaging. In 2014 the mathematician Abigail Thompson argued that the theorem as stated was wrong, that the corrected version says almost nothing, and that the paper gives “diversity trumps ability” no foundation. Others have written in reply (Kuehn in 2017, Singer in 2019; I have seen only the titles and other people’s references to them). Whatever you make of that dispute, it is separate from the line of algebra above.

**The limit of this chapter.** The formula uses squared errors. With plain distances (“off by so many beans”) the error of the average is still never larger than the members’ average error, but there is no such tidy equation. {.take}

## Should you use the mean or the median? {#ch3}

::: strings
toc: Mean or median?
:::

The mean uses every answer, so every absurd answer gets a say. The median looks only at the middle of the line, and absurd answers must make up half of the total before they can drag it away. {.law}

Someone means 1,200 and writes 12,000. Any pile of forms has a few of those.

::: lab ch3-model
model.title: Slip some mistakes into Galton’s cards
model.how: The blue dots are Galton’s 19 printed values, treated as 19 cards. Add miswritten cards with the slider and see where three methods end up. An arrow means the answer has left the chart.
model.note: The 19 values are real; the miswritten cards are mine. “Trimmed mean” drops the lowest fifth and the highest fifth, then averages the rest. Galton’s printed middle value, 1,207, is used as it stands.
ctl.k: Miswritten cards
ctl.o: Type of mistake
opt.many: A zero too many (12,000)
opt.few: A zero too few (120)
cv.aria: The horizontal axis is in pounds. A row of blue dots shows the 19 real cards and a green line the weight of the ox. Three rows below mark the mean, the trimmed mean and the median
cv.true: Ox: 1,197
cv.odd: Miswritten: {k}
cv.x: Pounds
read.mean: Mean
read.trim: Trimmed mean
read.med: Median
say.none: With no miswritten cards, all three methods land near the true weight. The mean is closest. Trimming moves the answer towards the median, which here makes it slightly worse.
say.pull: Miswritten cards: {k}. That is enough to pull the mean to <em>{a} lb</em>, down among the lightest real cards. The trimmed mean and the median are still near the middle, at {t} and {m}.
say.hold: Miswritten cards: {k}. The mean has already run off to <em>{a} lb</em>. The trimmed mean and the median are still among the real cards, at {t} and {m}.
say.trim: Miswritten cards: {k}. Dropping a fifth at each end no longer removes them all, so the trimmed mean has gone to {t} lb. The median is still among the real cards, at <em>{m} lb</em>.
say.break: Miswritten cards now make up half of the pile or more. Even the median gives way: <em>{m} lb</em>. At this point no method can rescue the data.
:::

The median does move. A few cards that are too high push it up past a few real cards, but it stays among them. Statisticians call this resistance to bad data **robustness**.

So why not always use the median? Because in Galton’s case the mean happened to do better. Wallis also points out that, with these data, trimming only pulls the answer away from 1,197 towards the median and makes it worse. One ox cannot tell us which method is better in general, but it does show which question to ask: **is the odd answer a slip, or does that person know something the others don’t?**

In one kind of question both can be off. When people guess large numbers there are often many low answers and a few enormous ones, and those few lift the mean; see [[numbers-lie#c8|how mean and median part ways in a long tail]]. You can play with the different kinds of average in [[mean-median-mode#step4|Mean, Median, Mode]], and [[averaging-leveling#step2|Level by Pouring]] shows the mean as water finding its level.

**The limit of this chapter.** Galton’s 19 values are marks picked out of 787 cards. Treated as cards themselves they have a mean of {=ch3.m19}, very close to 1,197, but they are not the full data. {.take}

## Does a bigger crowd give a better answer? {#ch4}

::: strings
toc: Is a bigger crowd better?
:::

If everyone errs in their own way, more people means a better answer. If their errors are even slightly alike, accuracy hits a floor that no number of people can break through. {.law}

A hundred people estimate the height of a building from the same photograph, and the photograph was taken from low down, so the building looks taller than it is. Part of the error in those hundred answers is a single error, repeated a hundred times.

::: diagram dg-share keys=dg.share
cap: Figure 4. Two kinds of error (a sketch). On the left everyone is off in their own direction, and averaging leaves almost nothing. On the right the same push is added to everyone, and it survives the averaging whole.
aria: Two panels. On the left eight arrows point different ways and their average below is very short. On the right eight arrows lean to the right and their average below is still a long arrow to the right.
a: Separate errors
b: Shared error
s: After averaging
:::

Shared errors come in two kinds. Some always push the same way, as when everyone underestimates. Others could go either way, but this time everyone happened to be pushed together, perhaps by the same news story. You can set both.

::: lab ch4-model
model.title: How many independent people is a crowd worth?
model.how: Each dot is one fresh start: find new people and take their average. The top row asks one person each time, the bottom row asks the crowd. Set the crowd to its largest size, then change the likeness and see whether the bottom row can still close in.
model.note: I set one person’s typical error at 20. “Likeness” is the correlation between any two people’s errors, the same for every pair; in real crowds some pairs are more alike than others. The dots are spaced evenly along a bell curve, not drawn at random.
ctl.n: People
ctl.r: Likeness of errors
ctl.b: Everyone too high by
cv.aria: Two rows of dots. The upper row is widely scattered and shows the results of asking one person. The lower row is narrower and shows the averages of a crowd. A green line marks the truth
cv.one: Asking one person
cv.many: Averages (people: {n})
cv.t: Truth
read.w: Worth this many independent people
read.cap: The most any crowd can be worth
read.m: Typical error of the average
read.f: The part no crowd size removes
v.inf: no limit
say.one: With one person there is nothing to cancel. The typical error is <em>{m}</em>.
say.free: Everyone errs separately, so {n} people are worth {n} people. The typical error falls from 20 to <em>{m}</em>, and more people would lower it further.
say.like: With a likeness of {r}%, {n} people are worth only <em>{w}</em> independent ones. Asking the whole world would be worth {c}.
say.push: Everyone is too high by {b}, so the average is too high by {b} as well, whatever the size of the crowd. With luck counted in, this crowd’s typical error is <em>{m}</em>, of which {f} can never be removed.
:::

With a likeness of just 10%, {=ch4.n100} people are worth only {=ch4.w100} independent ones, and no crowd is worth more than {=ch4.cap}. The rule is simple: the ceiling is 1 divided by the likeness. The same arithmetic governs [[diversification#step4|spreading your investments]], where the part that rises and falls together stays, however many assets you hold. The separate part shrinks with the square root of the number of people, as in the [[central-limit-theorem#step3|central limit theorem]]; for reasoning from the people you asked to everyone else, see [[statistical-inference|statistical inference]]. <span class="g g1">Established</span>

**What about voting?** When the only answers are right and wrong, the counterpart of the average is the majority vote. In 1785 Condorcet showed that if everyone has the same chance of being right, that chance is above one half, and their successes are independent of one another, then a larger group’s majority is more likely to be right, and the chance approaches certainty. The calculation, with a model, is in [[same-votes-different-winner#ch9|chapter 9 of Same Ballots, Different Winner]].

These conditions are demanding. People who look at the same evidence are not independent, even if they never talk. The Stanford Encyclopedia of Philosophy’s entry on jury theorems describes a tension between independence and competence: the more common causes you allow for, the easier it is to believe in independence, and the harder to believe that every person is right more than half of the time. Courts show the problem clearly, since everyone hears the same testimony; see [[how-courts-decide#ch7|chapter 7 of Beyond a Reasonable Doubt]]. And if each person is right less than half of the time, a bigger crowd is only more reliably wrong.

**The limit of this chapter.** The likeness of a real crowd is hard to measure in advance. The model shows how much it matters. It does not say what it is for any given group. For why three interviewers hearing one conversation are worth less than three separate conversations, see [[do-job-interviews-predict-performance#ch7|Do Job Interviews Predict Performance?, chapter 7]]. {.take}

## Do people guess better after talking it over? {#ch5}

::: strings
toc: Is it better to talk first?
:::

Knowing what others think usually brings opinions together. It does not necessarily bring them closer to the truth. That depends on who listens to whom, and on who holds their ground. {.law}

The manager speaks first: “I’d say three months.” The next people say two and a half, three and a half. It sounds like a consensus, but there may be only one estimate in the room.

Researchers have gone back and forth on this. In 2011 Jan Lorenz and colleagues put numerical questions about geography and crime statistics to 144 students, in groups of 12. Each question was answered five times. On some questions people saw the group’s average or everybody’s answers between rounds; on others they saw nothing, for comparison. When they could see, opinions narrowed sharply, the group’s error did not shrink reliably, and people grew more confident. The same year Simon Farrell used the same data to point out that **individuals** had become more accurate. The authors replied that their question was about the **group**: individuals can improve while the group as a whole does not. (I could not open Farrell’s comment, and rely here on the opening of the authors’ reply.)

In 2017 Joshua Becker and colleagues ran a larger experiment. In it 1,360 people estimated quantities from images. Of these, 1,040 were placed in networks of 40: they saw the average answer of their “neighbours” and could revise twice. The rest could also revise twice, but saw nobody else’s answers. In one kind of network everyone had the same number of connections. In the other, one person was seen by many.

::: diagram dg-net keys=dg.net
cap: Figure 5. Who listens to whom (a sketch, with 9 people in each group). On the left everyone hears two neighbours and nobody matters more than anyone else. On the right everyone hears only the person in the middle, who hears the average of all the others. If everyone holds on to the same share of their own view each round, the person in the middle ends up with half of the total weight.
aria: On the left nine dots form a ring, each joined to the next. On the right a gold dot in the centre is joined to eight dots around it.
a: A circle of equals
a2: Each: 1/9
b: One centre
b2: The centre: 1/2
:::

::: lab ch5-model
model.title: Twenty-four people listen and revise
model.how: The truth is 100. In every round each person moves towards the average of what they hear. Set the rounds to the maximum and see whether the average has moved. Then choose “One centre” and change the gold person’s first answer.
model.note: Moving part of the way to the average you hear is known as the DeGroot model. The people, their first answers and the size of the step are mine. The other 23 are 6 too high on average, and everyone keeps half of their own number each round. “One centre” is the extreme case, in which the others hear nobody but the person in the middle. With “The accurate hold firmer”, the most accurate person keeps nine tenths and the least accurate one tenth. Real people are never this tidy.
ctl.net: Who hears whom
ctl.how: Who holds firm
ctl.t: Rounds of talk
ctl.p: Gold’s first answer
opt.ring: Two neighbours
opt.web: Four at random
opt.star: One centre
opt.same: All alike
opt.near: The accurate hold firmer
cv.aria: Above, a network of twenty-four people, with the one you control in gold. Below, a number line with faint dots for the answers before talking and bright dots for the answers now, a green line for the truth and a white line for the average now
cv.before: Before
cv.now: Now
cv.t: Truth 100
read.a: Average
read.s: Spread of opinion
read.m: Average miss per person
say.start: Nobody has spoken yet. The average of the twenty-four is <em>{a}</em>, and people miss by {m} on average.
say.flat: The average has not moved: still <em>{b}</em>. The spread has shrunk from {s} to {u}. The typical person is closer to the truth, but the group’s average has learned nothing.
say.toward: The average has moved from {a} to <em>{b}</em>, closer to 100. The accurate people change less, so they carry more weight.
say.starToward: The centre started at {p}, and the group’s average moved from {a} to <em>{b}</em>. This time that happens to be closer to 100. With someone else in the middle, the luck could turn.
say.starAway: The centre started at {p}, and the group’s average moved from {a} to <em>{b}</em>, further from 100. Twenty-four people met, and the one in the middle counted for far more than one twenty-fourth.
:::

In a circle of equals, if everyone gives way to the same degree, the average **stays put**. Opinions close in and individuals improve, but the group’s average is what it was. With a centre, one person’s weight rises from one twenty-fourth to about a half.

Real people added something. In the equal networks, Becker and colleagues found that individual error fell by 23%, the median’s error by 12% and the mean’s error by 10%. Their explanation is that the people who were more accurate at the start revised less. In the centralised networks there was no reliable improvement overall. Where the centre pulled people towards the truth, the mean’s error fell by 43%; where it pulled them away, the error rose by 19%. Among those who saw no other answers, the mean did not change reliably. <span class="g g2">Demonstrated</span> (I read the authors’ manuscript.)

They also argue that the small size of the groups can explain the negative results of earlier experiments. So the dispute is less about whether discussion is harmful or helpful than about this: given who is connected to whom, who ends up being trusted more? The same two shapes appear in [[why-some-things-go-viral#ch4|how news spreads]], as broadcast and person to person.

Discussion does other things that this model leaves out. Swapping reasons rather than numbers can teach people something. It can also make a group that already leans one way [[why-we-go-along#ch7|more extreme]]. When people speak in turn, later ones may [[why-markets-go-mad#ch5|simply follow those before them]]. And when listeners can see the download counts, a song’s success [[why-some-things-go-viral#ch5|owes a lot to luck]].

**The limit of this chapter.** In these two experiments people saw numbers and did not actually talk. Both gave strangers small tasks with known answers. Discussion at home or at work also involves pride and interests, so the results do not carry over directly. {.take}

## Should you ask an expert or a crowd? {#ch6}

::: strings
toc: An expert or a crowd?
:::

If somebody really is much more accurate, and you can tell who it is, give that person more weight. If you cannot tell, ask a few people with a good record, separately, and average their answers. {.law}

If the roof leaks, do you ask a hundred passers-by or one roofer? The roofer. But to guess the beans in a jar? There are no bean experts, so ask the hundred.

The model in chapter 4 gives a dividing line. Suppose an expert’s typical error is half of everyone else’s. Then, once the crowd’s errors are more than {=ch6.half}% alike, **no number of people** can beat that expert by averaging.

::: diagram dg-expert keys=dg.expert
cap: Figure 6. Size of the typical error, drawn to scale. The figures come from the chapter 4 model, with an error of 20 for one person and a likeness of 10%. The first five people help most. Between a hundred people and an endless crowd there is hardly any difference.
aria: Five horizontal bars: one person 20, the average of five 10.6, the average of a hundred 6.6, an endless crowd 6.3, and an expert with half the error 10.
a: One person
b: Average of five people
c: Average of a hundred
d: Average of an endless crowd
e: One expert (half the error)
:::

The hard part is telling who the expert is. Confidence, a title and a loud voice are not accuracy. In 2014 Albert Mannes, Jack Soll and Richard Larrick proposed a middle way: rank people by how they did on several recent questions, take the top few, say five, and average those. In simulations and 90 older data sets this was both accurate and robust. Averaging everyone, or trusting one person, did well in some settings and badly in others (I read only the abstract). <span class="g g2">Demonstrated</span>

Why can five be enough? In Figure 6, five people have already cut the error from 20 to {=ch6.five}, and a hundred only get it down to {=ch6.hund}.

**The limit of this chapter.** A record means something only if it covers the same kind of question and enough of them. After a single round, whoever came first was probably lucky too, and will [[numbers-lie#c1|slip back towards the average]] next time. {.take}

## What if most people are wrong? {#ch7}

::: strings
toc: When most people are wrong
:::

Ask one more question: “What do you think other people will say?” An answer that gets more votes than people expected is often the right one, because those who know the facts also know that they are in the minority. {.law}

“Philadelphia is the capital of Pennsylvania. True or false?” Many people say true, because Philadelphia is famous. Those who say false know that the capital is Harrisburg, and also know that many others will be fooled.

In 2017 Dražen Prelec, Sebastian Seung and John McCoy turned this into a rule. Everyone gives two things: their own answer, and an estimate of the percentage who will say “true”. Then pick the answer whose actual share beats the predicted share. They call it the **surprisingly popular** answer.

::: diagram dg-surp keys=dg.surp
cap: Figure 7. The idealised example in the paper, drawn to scale. “True” gets 67% of the votes, a majority. But people predicted 81% on average. It did worse than expected, so the rule picks “false”.
aria: Four horizontal bars, all showing the share who answer “true”. If it really were the capital, 95 per cent; if not, 67 per cent; average prediction, 81 per cent; actual count, 67 per cent.
a: If “true” were right
b: If “true” were wrong
c: Average prediction
d: Actual count
:::

Why does the prediction land in between? Nobody is certain which of the two worlds they live in, so everyone’s prediction is a blend of the two, somewhere between 67% and 95%. The actual count comes from only one of them. So the right answer always gets more votes than the blend predicts.

::: lab ch7-model
model.title: Majority vote against “surprisingly popular”
model.how: The question is “Is this statement true?” Choose what is really the case, then set how many people would lean towards “true” in each of the two worlds. See when the majority gets it wrong, and what the other rule picks.
model.note: The model is the paper’s; the slider ranges are mine. The number of people is treated as unlimited. Everyone reasons by Bayes’ rule and knows the shares in both worlds. Real people are never that perfect. The starting values are close to the paper’s example.
ctl.w: The statement is
ctl.p: Chance it is true, before any clue
ctl.a: Lean to “true” if it is true
ctl.b: Lean to “true” if it is false
opt.no: False
opt.yes: True
cv.aria: Two horizontal bars. The upper one is the share who actually answer “true”, the lower one the share people predicted on average. A line marks 50 per cent
cv.act: Actually say “true”
cv.pre: Predicted to say “true”
cv.half: Half
read.act: Actually say “true”
read.pre: Average prediction
read.maj: Majority picks
read.sp: Surprisingly popular
v.yes: True
v.no: False
v.tie: a tie
v.none: neither
say.save: The majority picks “{j}”, which is wrong. But “{s}” got more votes than predicted, so the second rule picks “{s}”, <em>and is right</em>.
say.both: The majority picks “{j}” and the surprisingly popular answer is also “{s}”. <em>Both rules are right.</em>
say.tie: The vote is an exact tie, so the majority gives no answer. The surprisingly popular answer is “{s}”, <em>which is right</em>.
say.same: The clues are too weak to change anyone’s first opinion, so everybody votes the same way. With no minority there is no surprise, <em>and the rule cannot help</em>.
:::

In the model the rule is always right as long as some people vote differently from others, and the paper proves it. What about real people? The authors used 490 items (some questions were put to several groups), including state capitals, general knowledge, images of skin lesions and prices of artworks. The rule made 21.3% fewer errors than a simple majority: 48% fewer on the capitals, but only 14% fewer on general knowledge. <span class="g g2">Demonstrated</span>

**The limit of this chapter.** The rule can dig out knowledge that some of the people already have. It cannot make knowledge that nobody has. If the evidence they have all seen is misleading, the surprisingly popular answer will be wrong too. The proof assumes an endless crowd; with few people the rule can miss even if everyone reasons perfectly. And when people already predict a vote close to half and half, it seldom overturns the majority, which is what happened with the general knowledge questions. {.take}

## How do prediction markets work, and what does the price mean? {#ch8}

::: strings
toc: How prediction markets work
:::

A price is roughly a weighted average of what the traders believe, and those with more money in it count for more. It can be read as a probability, but only roughly, and only if enough informed people take part. {.law}

Imagine a slip of paper that is worth $1 if a certain event happens and nothing if it doesn’t. If you think the chance is 70%, you find it cheap at 60 cents and dear at 80. As many people buy and sell, the price at which it settles can be read as the chance they give the event. A 2006 model by Justin Wolfers and Eric Zitzewitz explains why: in their simplest version the price is exactly the traders’ average belief, weighted by wealth. With looser assumptions it is usually still close, though sometimes biased (I read the relevant sections).

Researchers have used this to ask which scientific papers would hold up when repeated. In 2012 and 2014 Anna Dreber and colleagues ran small markets on 44 psychology studies and gave each participating researcher $100 to trade with. Beforehand, participants also filled in a survey. Of the 41 repeats that were finished, {=ch8.rep} gave the same result as the original.

::: diagram dg-market keys=dg.market
cap: Figure 8. How often each method predicted the outcome of a repeat, drawn to scale (Dreber and colleagues, 2015). The market was right on 29 of 41, the survey average on 23 of 40.
aria: Three horizontal bars: market price 71 per cent, average of the survey 58 per cent, coin toss 50 per cent.
a: Market price
b: Average of the survey
c: Coin toss
:::

The market was right {=ch8.mkt}% of the time and the survey average {=ch8.sur}%. Later work pooled four such projects, with 103 findings. The markets were right on 73% of them. The correlation with the outcome was 0.58 for prices and 0.56 for the surveys (I read only the abstract). <span class="g g2">Demonstrated</span> So the market was ahead in the first project, and by that last measure the two were about level once all four were pooled. What matters may be less the market itself than having informed people and combining what they think.

Another route is the **forecasting tournament**. Nobody buys or sells. People state probabilities and are scored on accuracy afterwards. In a two-year tournament on world events, five university-based groups competed. The winning group named three things that helped: training people to use probabilities, letting them discuss in teams, and putting the top 2% together (I read only the abstract). When someone who says “70%” is right seven times in ten, they are called calibrated; see [[why-we-choose-badly#ch5|the chapter on overconfidence]]. Weather forecasting is [[how-weather-is-forecast#ch6|a good example of this done well]].

**When should you doubt a price?** When few people take part, a couple of trades can push it about. When everyone reads the same news, the floor from chapter 4 is still there. And when people buy for fun, to protect themselves against a loss, or to make the price look high, it no longer speaks only about chances. People may also follow a price, and then it acts as a heater as well as a thermometer; see [[why-markets-go-mad#ch5|information cascades]].

**The limit of this chapter.** This is about how a price carries information. It does not show that the price in any particular market is right, and it is not a reason to take part. Many places restrict such markets by law. {.take}

## How can a meeting use everyone’s judgement? {#ch9}

::: strings
toc: Running a better meeting
:::

Write first, talk second. Discuss in small groups, then average the groups’ answers. That way you keep the independent judgements and still get the benefit of discussion. {.law}

Suppose the manager in chapter 5 had handed out slips of paper, asked everyone to write a number, and had them all turned over at once. The result would have been eight estimates, not one estimate and seven echoes.

At an event in Buenos Aires, Joaquin Navajas and colleagues asked an audience of 5,180 people for numbers, such as the height of the Eiffel Tower. Each person first wrote an answer alone. Then groups of five had one minute to agree on one.

The result was striking. On the four questions the groups discussed, the average of just 4 group answers, 20 people in all, had 49% less error than the average of 1,400 individual answers. <span class="g g2">Demonstrated</span> (I read the 2017 preprint.)

Does this contradict chapter 5? No. The groups could exchange reasons and not only see each other’s numbers. And since the groups did not consult one another, their errors could still cancel.

::: diagram dg-meet keys=dg.meet
cap: Figure 9. One way to order a meeting. I put it together from chapters 4, 5 and 9; no single experiment tested the whole sequence.
aria: Four boxes from top to bottom: write down a number and a reason alone; show them all at once; split into groups and discuss the widest gaps; each group gives one number, then take the mean or median.
a: 1  Write a number and a reason
a2: Keeps separate errors separate
b: 2  Show them all at once
b2: Nobody sets the tone
c: 3  Small groups: the widest gaps
c2: Lets those who know speak up
d: 4  Combine the groups’ numbers
d2: Group errors can still cancel
:::

Writing first also means that everyone has to do some thinking and nobody can ride on the others. Why people contribute less and less over time is the subject of [[why-strangers-cooperate#ch6|chapter 6 of The Evolution of Cooperation]].

Whoever chairs the meeting should speak last. And someone who knows why the answer should move needs a way to say so; see [[why-we-go-along#ch11|chapter 11 of Why People Conform]].

**The limit of this chapter.** The Eiffel Tower has a known height, and one minute was enough. Whether to move the office has no known answer. That is a choice, not an estimate, and an average will not help. {.take}

## What is still disputed in December 2026? {#ch10}

::: strings
toc: What is still disputed (2026)
:::

Nobody disputes that separate errors cancel and shared ones don’t. What is disputed is which kinds of contact make a crowd more accurate, and whether many AIs count as many people. {.law}

::: diagram dg-ledger keys=dg.ledger
cap: Figure 10. My own tally from the literature I read, December 2026.
aria: Three boxes. Proved or broadly agreed: the error of the average is never larger than the members’ average error, and shared errors stay. Disputed: when discussion helps, whether to show people the mean or the median, and how many people a set of AIs is worth. Not supported: a large crowd is always right, and more disagreement is always better.
h1: Proved, or broadly agreed
a1: Average’s error ≤ members’ average error
a2: Shared errors stay at any crowd size
h2: Disputed
b1: Which kinds of discussion help
b2: Whether to show the mean or the median
b3: How many people many AIs are worth
h3: Not supported
c1: A big crowd must be right
c2: More disagreement is always better
:::

{.qs}
- **Which number should people be shown?** Many websites show you other people’s answers before you give your own. A preprint dated 10 December 2026 proves that, in its model, a crowd shown the running mean does no worse in the long run than people answering independently. Shown the running median, it can settle in many different places, and the more people copy, the wider that range. The authors reanalysed 399 estimation tasks, found results that fit, and suggest leaving copied answers out of the number shown. It is very new and I found no sign of peer review yet. {#n1}
- **Where does the benefit of discussion come from?** The two experiments in chapter 5 and the one in chapter 9 differ in their tasks, group sizes and kinds of contact. I did not find a large study that compares numbers only, reasons only, and both, in the same population. {#n2}
- **Is a crowd of AIs a crowd?** A 2024 study combined the answers of 12 language models to 31 yes-or-no forecasting questions. The result was not statistically different from that of 925 human forecasters (I read only the abstract). But a 2025 study of more than 350 models found that they make similar mistakes. On one set of test questions, when two models were both wrong they gave the same wrong answer 60% of the time, and the larger and more accurate models made highly similar errors (abstract only). That is the “likeness” of chapter 4. {#n3}
- **Have AIs caught up with the best forecasters?** On 16 July 2026 a forecasting research institute announced that, on its own test, the best AI systems had “likely reached parity” with a group of outstanding human forecasters. On 24 July a rival forecasting organisation objected. The comparison used human answers given once, in 2024, by people working mostly alone, without their usual team discussion. Both sides have an interest in the outcome: the institute runs the test, and the other organisation sells forecasts made by people. The institute itself notes that its comparison rests on a statistical extrapolation that grows less reliable over time. It said it would ask people again in autumn 2026; at the time of writing I had found no result. {#n4}

**The limit of this chapter.** These are recent results. Some are preprints or an organisation’s own posts, and next year this may need rewriting. I searched mainly in English. {.take}

## What should you do first when you ask people for their estimates? {#ch11}

::: strings
toc: What to do first
:::

Have everyone write down an answer before they hear anyone else’s. It is the cheapest step, and the hardest to make up for later. {.law}

Next time you need a number, such as how long it will take, what it will cost or how many will come, ask yourself five questions in order:

{.qs}
- **Is there a right answer?** If so, averaging makes sense. If not, you are discussing what you want, and need another method. {#q1}
- **Are people likely to err in the same direction?** If they all rely on the same material or the same experience, more of them will not help. One person with a different source is worth more than ten who are alike. {#q2}
- **Has somebody already set the tone?** Then trust the later answers less. Next time, write first and talk second. {#q3}
- **Is there an absurd answer?** Ask whether it is a slip or whether that person knows something. If you cannot find out, use the median. {#q4}
- **Has anybody been good at this before?** Look at the record, not the volume of the voice. If you can find a few such people, average theirs. {#q5}

::: diagram dg-first keys=dg.first
cap: Figure 11. Five questions before you combine answers, put together from the earlier chapters.
aria: Five rows, each with a question and what to do. Is there a right answer? If not, discuss what you want. Will errors lean one way? If so, find a different source. Has someone set the tone? If so, write first next time. Is there an absurd answer? If so, ask, or use the median. Has anyone a good record? If so, average those few.
a: Is there a right answer?
a2: No: discuss what you want
b: Will errors lean one way?
b2: Yes: find a different source
c: Has someone set the tone?
c2: Yes: next time, write first
d: Is there an absurd answer?
d2: Yes: ask, or use the median
e: Has anyone a good record?
e2: Yes: average those few
:::

**What if you are on your own?** Wait a while, estimate again from a different angle, and average the two. It may help a little, for the same reason as before: your two errors are not quite the same. They will be very alike, though, so don’t expect much. A better source is [[why-projects-run-late#ch9|how long similar things took in the past]]. {#alone}

Think of Galton’s ox once more. Those 800 people each paid for a card and filled it in for themselves. No board told them what the others had written, and some of them knew cattle very well. The average owed its accuracy to those conditions, and not only to the number of people. {#ox}

**The limit of this chapter.** I drew these five questions from the chapters above, and no experiment has tested them as a set. They help you waste less of what people know. They do not guarantee a right answer. {.take}

A crowd is not wise because it is large. It is wise when people have thought for themselves, know different things, and somebody combines their answers with care. {#sum .sum}

::: footer
**Sources.** “Abstract” means that I read only the abstract, “title” that I found only the title. Where nothing is noted I read the text or its relevant parts.

The ox: F. Galton, Vox Populi, Nature 75, 7 March 1907, and the letters under The Ballot-Box, 28 March 1907 (including F. H. Perry-Coste’s); K. F. Wallis, Statistical Science 29, 2014.

Cancelling and diversity: A. Krogh, J. Vedelsby, NIPS 7, 1995; L. Hong, S. Page, PNAS 101, 2004 (abstract); A. Thompson, Notices of the AMS 61, 2014; in reply to her, D. Kuehn, Critical Review 29, 2017, and D. J. Singer, Philosophy of Science 86, 2019 (titles and references only). The name “diversity prediction theorem” is credited to Hong and Page in Á. Romaniega’s 2023 preprint, arXiv 2307.04709; I have not read their own book. Jury theorems: Stanford Encyclopedia of Philosophy, Jury Theorems, 2021.

Discussion: J. Lorenz et al., PNAS 108, 2011; S. Farrell, PNAS 108, 2011 (could not open); H. Rauhut et al., Reply to Farrell, PNAS 108, 2011 (opening paragraph); J. Becker, D. Brackbill, D. Centola, PNAS 114, 2017 (authors’ manuscript); J. Navajas et al., arXiv 1703.00045, 2017; M. Kontalexi, A. Gelastopoulos, P. Analytis, arXiv 2612.17048, 2026 (first part).

Experts, minorities and markets: A. Mannes, J. Soll, R. Larrick, J Pers Soc Psychol 107, 2014 (abstract); D. Prelec, H. S. Seung, J. McCoy, Nature 541, 2017; A. Dreber et al., PNAS 112, 2015; M. Gordon et al., arXiv 2102.00517, 2021 (abstract); J. Wolfers, E. Zitzewitz, NBER Working Paper 12200, 2006, read as IZA Discussion Paper 2092 of the same year; B. Mellers et al., Psychol Sci 25, 2014 (abstract).

AI: P. Schoenegger et al., arXiv 2402.19379, 2024 (abstract); E. Kim et al., arXiv 2506.07962, 2025 (abstract); a post by the Forecasting Research Institute, 16 July 2026; a post by Good Judgment, 24 July 2026.

**Models.** Chapter 2: each invented guess is the true number × 0.95 × e to the power (0.38 × a normal random number), with a fixed seed. Chapter 3: the 19 centiles Galton printed. Chapter 4: the standard deviation of the average is 20 × √(likeness + (1 − likeness) ÷ people), combined with the common push as a sum of squares. Chapter 5: new number = share kept × own number + the rest × the average heard. Chapter 7: two worlds and one private clue, worked out exactly with Bayes’ rule. This page was written by Claude, an AI made by Anthropic, and no human has reviewed it.
:::

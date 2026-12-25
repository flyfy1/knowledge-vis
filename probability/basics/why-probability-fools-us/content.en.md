---
lang: en
title: Monty Hall Problem and Birthday Paradox: Why Probability Fools Us · A Hands-on Essay
desc: The Monty Hall problem and birthday paradox explained with fractions: why switching wins 2/3, why 23 people are enough, and how to solve the next puzzle.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
none: —
u.pct: {v}%
u.of: {v} / {n}
u.frac: {a}/{b} = {p}%
u.ppl: {v} people
u.onein: 1 in {v}
u.near: >99.95%
:::

# Monty Hall Problem and Birthday Paradox: Why Probability Fools Us {#hero}

::: strings
kicker: Probability & Statistics · Basics · A hands-on essay
:::

The answers can be worked out exactly.<br>Why does intuition keep missing them? {.sub}

The answers first. **In the Monty Hall problem, switching doors wins 2/3 of the time and staying wins 1/3, provided the host knows where the car is and always opens a losing door and offers you the switch. In the birthday paradox, 23 people are enough for a better-than-even chance that two of them share a birthday, provided birthdays are independent and all 365 days are equally likely.** Both need nothing beyond fractions, yet a great many people get them wrong, some of them highly trained. The slip is seldom in the arithmetic. It usually comes earlier, when we count the wrong thing. We treat unequal cases as equal, or forget to ask how a piece of news reached us, or hear “somebody” as “me”. Chapters 1 to 3 take Monty Hall apart. Chapters 4 and 5 practise the same skill on boxes and children. Chapters 6 and 7 are about birthdays, Chapters 8 and 9 about coincidences and streaks. Chapter 10 covers what researchers still dispute, and Chapter 11 gives you five steps to use on a puzzle you have never seen. {.lead}

This essay was written by an AI, and all it asks of you is fractions. Every puzzle has its assumptions written out. Change them and the answer changes, and the models let you do that yourself. Every probability is calculated exactly and then checked a second way. Claims about history and psychology were checked against the sources listed at the end; for several of them only the abstract was read. This is about reasoning; it is not a guide to any game. {.note}

## Monty Hall problem explained: why is it better to switch? {#ch1}

::: strings
toc: Monty Hall: why switch?
:::

Your first pick hides the car 1/3 of the time. When a host who knows where it is opens an empty door, that 1/3 does not move, so the other closed door holds the remaining 2/3. {.law}

There are three closed doors, with a car behind one and goats behind the other two. You pick door 1. The host, who knows where the car is, opens door 3 and shows you a goat. Then he asks: would you like to switch to door 2?

Many people answer that two doors are left, so it is fifty-fifty and makes no difference. Before arguing, write down the rules. The standard answer rests on four assumptions:

- The car is equally likely to be behind each door. {#a1}
- The host knows where the car is. {#a2}
- He always opens one of the other two doors, and it always hides a goat. {#a3}
- He always offers the switch. If both other doors hide goats, he opens either one with equal chance. {#a4}

No formula is needed; just count. You may pick any of 3 doors, and the car may be behind any of 3 doors. That makes 3 × 3 = 9 cases, all equally likely.

::: diagram dg-nine keys=dg.nine
cap: Fig. 1  Nine equally likely cases. Each cell names the choice that wins. In the 3 on the diagonal you picked the car at the start, so staying wins. In the other 6, switching wins.
aria: A table of three rows and three columns. Rows are the door you pick, columns are the door with the car. The three diagonal cells say stay and the other six say switch.
car: Door with the car
p1: You: 1
p2: You: 2
p3: You: 3
stay: stay
swap: switch
:::

Look at any one cell. Say you pick door 1 and the car is behind door 2. The host cannot open your door, and he cannot open the one with the car. Only door 3 is left, so switching takes you straight to the car. Whenever your first pick is wrong, the host is forced to point out where the car is. That happens in 6 of the 9 cells, and 6/9 = 2/3.

So someone who always switches loses in one situation only: **when the first pick was right**. That happens 1/3 of the time.

::: lab ch1-model
model.title: Monty Hall simulator: 3, 10 or 20 doors
model.how: Click a door. The host opens all the others but one. Then stay or switch. After a few rounds, press “1,000 rounds each way”. Try again with 20 doors and see whether your gut feeling changes.
ctl.n: Doors
btn.stay: Stay
btn.swap: Switch
btn.again: New round
btn.run: 1,000 rounds each way
d.goat: goat
d.car: car
d.mine: yours
d.aria: Door {i}
read.ms: You stayed: rounds won
read.mw: You switched: rounds won
read.ss: 1,000 rounds of staying: won
read.sw: 1,000 rounds of switching: won
read.es: Staying, exact
read.ew: Switching, exact
say.pick: Pick a door. There are {n}, with the car behind one.
say.offer: You picked door {i}. Doors with goats the host has opened: {g}. He left door {j} closed. Do you <em>stay or switch</em>?
say.won: <em>You won.</em> The car was behind door {c}. One round proves nothing, so play several or let the computer play 1,000.
say.lost: A goat this time. The car was behind door {c}. A good choice can lose and a poor one can win. What counts is the share over many rounds.
:::

With more doors, the same thing is easier to see. With ten doors, the host opens eight, and switching wins {=ch1.ten}% of the time. With twenty, he opens eighteen, and switching wins {=ch1.twenty}%. Your first pick was very unlikely to be right, and he has sifted all the others down to one.

Whether you win a single round is luck. The probability is the share over many rounds, and [[probability-frequency#step2|step 2 of “Probability & Frequency”]] shows why that share steadies as you play more.

The puzzle is named after the host of an American television show. Steve Selvin posed it in a letter to *The American Statistician* in 1975. It became famous in 1990, when the columnist Marilyn vos Savant answered a reader’s question in *Parade* magazine. The real show did not follow these rules, so the numbers here describe the puzzle and not the programme. {.take}

## What if Monty Hall doesn’t know where the car is? {#ch2}

::: strings
toc: What if he doesn’t know?
:::

“He opened door 3 and there was a goat” can mean two things. If the host knows where the car is, switching wins 2/3. If he forgot and happened to reveal a goat, switching wins only 1/2. You see the same scene; what differs is how it came about. {.law}

Suppose the host slept badly and has forgotten where the car is. He opens one of the other two doors at random. By luck, it hides a goat. Relieved, he asks whether you want to switch.

Count again, this time writing down the chance of each case. You picked door 1. The car is behind door 1, 2 or 3 with chance 1/3 each, and he opens door 2 or 3 with chance 1/2 each. So each of the six cases has chance 1/3 × 1/2 = 1/6.

- Car behind 1, he opens 2 or 3: a goat both times, 2/6 in all, and staying wins. {#f1}
- Car behind 2, he opens 3: a goat, 1/6, switching wins. Car behind 3, he opens 2: a goat, 1/6, switching wins. {#f2}
- Car behind 2, he opens 2; or car behind 3, he opens 3: there is the car, 2/6 in all. The round is void. {#f3}

You have seen a goat, so cross out the last line. Of the remaining 4/6, switching wins 2/6 and staying wins 2/6. It is fifty-fifty. The answer people give by instinct is right for this host.

::: diagram dg-hosts keys=dg.hosts
cap: Fig. 2  You pick door 1 and meet three hosts. Lengths are drawn to the chances. The host who knows never wastes a round. The one who forgot reveals the car in 1/3 of rounds, and those are rounds that switching would have won.
aria: Three horizontal bars. The host who knows: staying wins one third, switching wins two thirds. The host who forgot: staying wins, switching wins and void take one third each. The trapping host: staying wins one third, and in the other two thirds there is no offer.
knows: Knows, and always offers a switch
forgets: Forgot, and opens a door at random
trap: Offers only if you picked the car
stay: stay wins 1/3
swap: switch wins
void1: car shown
void2: no offer: you lose
:::

That is the whole point. A host who knows **always** avoids the car. A host who forgot **sometimes** reveals it. When he does not, that is news in itself. If you hold the car, he cannot possibly reveal it. If you do not, he reveals it half the time. So “no car appeared” makes your own door more believable, and it rises from 1/3 to 1/2.

::: lab ch2-model
model.title: Change the host
model.how: You always pick door 1. Change the host and watch which cases get crossed out. Then tick “only rounds where he opens door 3” and drag his habit.
ctl.host: Which host
h.knows: Knows, always offers
h.forgets: Forgot, opens at random
h.trap: Offers if you’re right
h.kind: Offers if you’re wrong
ctl.q: If both hide goats, he opens 3
ctl.d3: Only rounds where he opens door 3
c.car: "Car behind {c}; "
c.open: he opens {o}
c.none: no offer
f.stay: stay wins
f.swap: switch wins
f.shown: void: car shown
f.nooffer: no chance to switch
f.other: not counted: opened 2
btn.run: Play 30,000 random rounds
read.off: Rounds with an offer
read.stay: Of those, staying wins
read.swap: Of those, switching wins
read.sim: Switching wins, random rounds
say.knows: He knows, and he offers every time. Always switching wins <em>{p}%</em>. Drag his habit and this number stays put.
say.door: Counting only rounds where he opened door 3, switching wins <em>{p}%</em>. His habit ({q}%) now matters. The fonder he is of door 3, the less “he opened 3” says about door 2.
say.forgets: He forgot. Rounds that show the car are void. In the rest, staying and switching each win <em>50%</em>.
say.trap: He offers only when you are right, so switching <em>always loses</em>.
say.kind: He offers only when you are wrong, so switching <em>always wins</em>.
say.void: With this setting he never opens door 3 and offers you a switch.
:::

The model hides a finer point. Suppose the host knows, but has a habit: when both other doors hide goats, he always opens door 3. Someone who always switches still wins 2/3. But in the rounds where he opened door 3, switching wins only 1/2, and in the rounds where he opened door 2, switching always wins. The two questions sound alike and are different. One asks how often the policy “always switch” wins. The other asks how often switching wins after seeing this particular door. Only because the standard puzzle has him choose evenly are both answers 2/3.

Whatever his habit, a host who knows and always offers can never make switching worse than staying: the worst case is 1/2. A host who sets traps can. So if someone tells you only that “he opened a door and there was a goat”, and not what rule he followed, the puzzle has no single answer. The same find can count as evidence or not, depending on how it was found; see [[what-is-the-raven-paradox#ch5|What Is the Raven Paradox?, chapter 5]]. {.take}

## Why do so many people think it is 50/50? {#ch3}

::: strings
toc: Why does everyone say 50/50?
:::

Shown two options, we take them to be equally likely. But “two are left” is only a count. The chances depend on how those two came to be left. {.law}

Vos Savant wrote that she received thousands of letters, nearly all insisting that she was wrong. By her count, 92% of letters from the general public disagreed with her, and so did 65% of letters from universities. Letter writers are not a random sample, since the people who write in are mostly the ones who object. So these figures do not tell us how many people would get it wrong. They do show that a degree is no protection.

A systematic review in 2018 gathered the experiments published since 2000. Most people do not only say “fifty-fifty”; they also prefer to **stay**. In an earlier comparison across cultures that the review cites, between 79% and 87% kept their first door. The review lists many causes. Three of them matter most here.

{.fix}
- **Share it out among what is left.** Cross out what is ruled out, count the rest and divide evenly. This works well whenever the remaining options really are equally likely, which is why it became a habit. Here it fails: your door was a blind pick, and the other one survived a sifting. {#w1}
- **Leave the host out of it.** His move depends on yours: when you are wrong, only one door is open to him. People tend to treat the door he opens as something that just happened. {#w2}
- **Losing by switching hurts more.** “I had it, and I gave it away!” stings more than “I stayed and lost”. Studies found that people dwell more on the rounds they lost by switching, and remember more of them than there were. {#w3}

::: diagram dg-hundred keys=dg.hundred
cap: Fig. 3  A hundred doors, of which the host opens 98 with goats. Your door is still the one you pointed at blindly. The other was sifted out of 99. Each square is one door.
aria: On the left a hundred squares: one gold square is your door and ninety-nine blue ones are the rest. On the right ninety-eight squares are empty, leaving your gold door and one blue door.
before: Just after your pick
after: After he opens 98
me: Yours: 1%
rest: The other 99: 99%
one: The one left: 99%
:::

What helps? Most of what worked in the review makes the host’s position visible. People were asked to play the host, or were told a different story. Suppose you back one of three boxers. The other two fight first, and the winner will then face yours. Would you like to change to the winner? Clearly more people say yes, because everyone understands that winning a fight tells you something.

Pigeons have played this game too. In an experiment published in 2010, six pigeons played over and over, and after a month they switched in about 96% of rounds. Six students played 200 rounds each, and in the last 50 they switched only about two-thirds of the time. This does not mean pigeons understand probability better. They do not need to; they simply adjust to results. The samples were also tiny. But it is a reminder that honest feedback can be worth more than a persuasive wrong explanation. {.take}

## Bertrand’s box paradox: you see a gold coin. Is the other one gold? {#ch4}

::: strings
toc: Bertrand’s box paradox
:::

Seeing a gold coin does more than rule out one box. It also makes the two remaining boxes unequal. A box that could show you gold in two ways has to be counted twice. {.law}

Monty Hall has an older relative. In 1889 the French mathematician Joseph Bertrand described three boxes that look the same. Each has two drawers, with one coin in each drawer. The first box holds two gold coins, the second one gold and one silver, and the third two silver. In the form usually told today, you choose a box at random, open one of its drawers at random, and see a gold coin. What is the chance that the other coin in that box is gold as well?

Instinct says that the silver box is out, two boxes are left, so 1/2. The answer is 2/3.

::: diagram dg-box keys=dg.box
cap: Fig. 4  Three boxes, six drawers. You opened a random drawer, so count the three gold coins and not the two boxes.
aria: Three boxes with two drawers each. The first holds gold coins one and two, the second gold coin three and a silver coin, the third two silver coins.
b1: gold, gold
b2: gold, silver
b3: silver, silver
r1: Gold 1: its partner is gold
r2: Gold 2: its partner is gold
r3: Gold 3: its partner is silver
:::

All six drawers are equally likely, and three of them hold gold. The coin you see is one of those three, each with the same chance. Two of the three have a gold partner, so the answer is 2/3.

If that still feels wrong, Bertrand supplied an elegant check. Suppose that after seeing gold, the chance of having the mixed box were 1/2. Then by the same reasoning it would also be 1/2 after seeing silver. If it is 1/2 whatever you see, you need not look at all: it must have been 1/2 from the start. But at the start it was one box in three, or 1/3. That is a contradiction, so the 1/2 was wrong.

Now use what Chapter 2 taught: **who opened the drawer, and how?** Suppose you did not open it at random. Instead, someone who knows the contents shows you a gold coin whenever the box has one. The gold-gold box will show you gold, and so, every time, will the mixed box. Each now counts once, and the answer really does become 1/2.

Notice the direction. In Monty Hall, someone who knows moved the answer from 1/2 to 2/3. Here, someone who knows moves it from 2/3 to 1/2. So a rule of thumb such as “if someone knows, adjust upward” is useless. Ask each time: under each possible truth, how likely was I to see this? The likelihood ratio in [[bayes-updating#step2|step 2 of “Bayes”]] does exactly that job. {.take}

## Boy or girl paradox: what is the chance that both children are boys? {#ch5}

::: strings
toc: Boy or girl paradox
:::

“At least one of them is a boy” is not enough to work out a probability. You also need to know what process brought you that sentence. {.law}

A family has two children. You learn that at least one is a boy. What is the chance that both are boys? Assume each child is equally likely to be a boy or a girl, and that one does not affect the other. Real births are not split exactly evenly; we pretend they are to keep the reasoning clear.

Listed by elder and younger, there are four equally likely families: boy-boy, boy-girl, girl-boy, girl-girl. Girl-girl is ruled out, three are left, and boy-boy is one of them: 1/3. But someone else says: this child I met is a boy, and the other one has nothing to do with him, so 1/2. Both have reasoned carefully. Who is wrong?

Neither. They answered two different questions.

::: diagram dg-news keys=dg.news
cap: Fig. 5  The same four families, and two ways of hearing the news. The width of the colour is the chance that this family gives you this news: a full box is certain, half a box is one half.
aria: Four rows of families and two columns. In the first column a parent is asked whether there is at least one boy, and boy-boy, boy-girl and girl-boy are all full. In the second you meet one child at random and it is a boy: boy-boy is full, boy-girl and girl-boy are half full.
ask: “Any boys?”
meet: Met a boy
f1: Boy, then boy
f2: Boy, then girl
f3: Girl, then boy
f4: Girl, then girl
sum: Both boys
a: 1/3
m: 1/2
:::

**First way: you ask a parent**, “Do you have at least one boy?”, and the honest answer is yes. Boy-boy, boy-girl and girl-boy families would all say so. Each counts once, and boy-boy is 1/3 of them.

**Second way: you happen to meet one of the two children**, and it is a boy. From a boy-boy family, you were certain to meet a boy. From a mixed family, you had only half a chance. So boy-boy counts once and the other two count a half each, which gives 1 ÷ (1 + ½ + ½) = 1/2.

Martin Gardner set this puzzle in *Scientific American* in 1959 and gave the answer 1/3. He later acknowledged that the wording was ambiguous, because the answer depends on how the information was obtained. In 1982 Maya Bar-Hillel and Ruma Falk wrote a paper on puzzles of this kind, and stressed the same thing: the process that produced the information has to be part of the model.

::: lab ch5-model
model.title: Every family on one grid
model.how: Each square is one equally likely kind of family, with the elder child across and the younger down. First change where the news came from. Then drag the slider so that the boy in the news has one more feature.
ctl.news: How the news reached you
w.ask: You asked: any such boy?
w.meet: You met one at random
w.elder: You were told: the elder
ctl.k: Feature of the boy
k.one: none
k.many: 1 child in {k} has it
btn.tue: Born on a Tuesday (1 in 7)
btn.run: 200,000 random families
cv.aria: Grid of families. Lit squares would give you this news. Gold means two boys, blue means a boy and a girl
cv.eb: Elder: boy
cv.eg: Elder: girl
cv.yb: Younger:|boy
cv.yg: Younger:|girl
lg.both: You get the news, both are boys
lg.one: You get the news, one boy and one girl (dimmed: only half the time)
lg.out: You would not get this news
read.kept: Families giving the news (squares)
read.both: Of those, both boys
read.p: Chance that both are boys
read.sim: In random families
say.ask: You asked whether there is a boy. Of the {b} kinds of family that say yes, {a} has two boys: <em>{p}%</em>.
say.askk: You asked for a boy with a feature that 1 child in {k} has. Of the {b} squares that say yes, {a} have two boys: <em>{p}%</em>. The rarer the feature, the closer to 50%.
say.meet: You met one child at random, and it was such a boy. However rare the feature, the answer is <em>{p}%</em>.
say.elder: You were told about the elder child, so nothing at all is known about the younger: <em>{p}%</em>.
:::

Press “Born on a Tuesday”. One more assumption: all seven days are equally likely, whatever the sex. Suppose you ask the parent, “Do you have a boy born on a Tuesday?” After an honest yes, the chance of two boys goes from 1/3 to 13/27, almost a half. What has Tuesday to do with sex? Nothing. What changed is **which families say yes**. A family with two boys has two chances of a Tuesday, so it says yes almost twice as often as a family with one.

You can count this on the grid. Each child is now one of 14 kinds (boy or girl, times seven days), so there are 14 × 14 = 196 squares. The lit ones are the left column (the elder is a boy born on a Tuesday) and the top row (the younger is), which meet in a corner. The gold part has 7 squares down and 7 across, and they share the corner square, which counts only once: 7 + 7 − 1 = 13. The blue part has 7 + 7 = 14. That makes 27 lit squares, 13 of them gold.

The more unusual the feature, the fewer families have two children with it, and the less that shared square matters. The question becomes more and more like pointing at one particular child, and the answer heads for 1/2.

The 13/27 belongs to one process only: you asked, and the parent answered honestly. If you instead happen to meet one of the children, and he turns out to be a boy born on a Tuesday, the answer is still 1/2. Switch the grid to “You met one at random” to see it.

Hardly anyone in real life asks, “Do you have a boy born on a Tuesday?” When a parent remarks that “my younger one is a boy, born on a Tuesday”, they picked out one child and were not answering your question. As long as that choice had nothing to do with sex or weekday, the chance that the other child is a boy is 1/2. Forcing 13/27 onto an everyday chat uses the wrong process. {.take}

## Birthday paradox explained: why are 23 people enough? {#ch6}

::: strings
toc: Birthday paradox: why 23?
:::

Count pairs, not people. Twenty-three people make 253 pairs, and each pair is one chance of a match. {.law}

In a class of 30, do two people share a birthday? With 365 days in a year, 30 people feel like far too few. Assume that birthdays are independent, that all 365 days are equally likely, and that nobody was born on 29 February. The answer is {=ch6.p30}%.

It is awkward to work out the chance that somebody matches, and easy to work out the chance that nobody does. Let people walk into the room one at a time:

- Person 1: any day will do. {#s1}
- Person 2: must avoid 1 day, so 364/365. {#s2}
- Person 3: must avoid 2 days, so 363/365. {#s3}
- And so on to person 23: must avoid 22 days, so 343/365. {#s4}

All of these must happen, so multiply the 22 fractions together. The result is about 0.493. Take that from 1 and you get {=ch6.p23}%. With 22 people it is {=ch6.p22}%, just short of a half, so 23 is the first number to pass it. By 57 people it is {=ch6.p57}%.

::: diagram dg-pairs keys=dg.pairs
cap: Fig. 6  Each line is one pair. From 3 people to 23 is about 8 times as many people. From 3 lines to 253 is more than 80 times as many lines.
aria: Three circles. Three people are joined by three lines, six people by fifteen lines, and twenty-three people by two hundred and fifty-three lines, so many that they blur.
n1: 3 people
n2: 6 people
n3: 23 people
m1: 3 pairs
m2: 15 pairs
m3: 253 pairs
:::

Where does intuition go wrong? On hearing the question, we quietly swap it for another: <strong>does anyone share *my* birthday?</strong> That chance really is small. In a room of 23, the chance that one of the other 22 has your birthday is only {=ch6.mine23}%. To pass a half you need 253 people besides yourself ({=ch6.mine254}%; with 252 it falls just short, at {=ch6.mine253}%).

Did you notice the same 253? It is no accident. To hit your birthday, 253 people give 253 comparisons. Among themselves, 23 people give 23 × 22 ÷ 2 = 253 comparisons. **About the same number of comparisons gives about the same chance.** The 253 comparisons inside the room are not fully independent, which is why the exact value, {=ch6.exact}%, is slightly above {=ch6.mine254}%.

::: lab ch6-model
model.title: Birthday paradox calculator
model.how: Drag the number of people and compare the gold line (any two people) with the blue one (you). Press “Another room” to see where one group’s birthdays fall in the year. Leave the source of the days alone until Chapter 7.
ctl.n: People in the room
ctl.days: How birthdays are spread
d.equal: 365 equal days
d.all: US births 2000–2014
d.y2014: Born in 2014 only
btn.draw: Another room
btn.run: 5,000 random rooms
cv.aria: Line chart. People across, chance up. Gold is the chance that any two people share a birthday, blue the chance that somebody shares yours
cv.room: Timeline of one year. Each vertical line is a birthday in the room. A tall gold line means two or more people
cv.x: people in the room
cv.y: chance (gold: any two; blue: you)
cv.jan: 1 January
cv.dec: 31 December
read.pairs: Pairs of people
read.same: Any two share a day
read.mine: Somebody shares yours
read.sim: Rooms with a match
say.line: With {n} people there are {m} pairs. The chance that any two share a birthday is <em>{p}%</em>. The chance that somebody shares yours is only <em>{q}%</em>.
say.hit: " The room drawn above <em>has a match</em>: look for the tall gold line."
say.miss: " The room drawn above has no match."
:::

For the same sum written as a formula with permutations, see [[counting-permutations#step5|step 5 of “Permutations & Combinations”]]. For why the same sum decides how long a digital fingerprint must be, see [[hashing#step3|step 3 of “Hashing”]].

“More likely than not” does not mean “certain”. In almost half of all rooms of 23, nobody matches. If you try it on one class and find no match, the calculation is not refuted. Try several classes. The chance that two strangers share a surname can be worked out too; see [[why-so-many-people-share-a-surname#ch7|Why Do So Many People Share a Surname?, chapter 7]]. {.take}

## Real birthdays are not spread evenly. Is it still 23? {#ch7}

::: strings
toc: Uneven real birthdays
:::

Uneven birthdays can only make a match more likely. With 15 years of real US births, the number needed to pass a half is still 23. {.law}

The last chapter assumed 365 equally likely days. That is plainly untrue: some months have more births, and holidays have fewer. If the assumption fails, does the conclusion? Rather than argue, let us run the numbers.

The data here are the US Social Security Administration’s daily birth counts for 2000 to 2014, about 62.2 million births, tidied up and published by the news site FiveThirtyEight.

::: diagram dg-births keys=dg.births
cap: Fig. 7  Average births per day in each month, compared with the average for the whole year, United States, 2000–2014. Heights are drawn from the data. September is highest and January lowest.
aria: Twelve bars, one per month. June to October are above average, with September highest at about six per cent above. November to May are below average, with January lowest at about four per cent below.
y: Above or below the year’s average
x: Month
:::

An average day in September has {=ch7.sep}% more births than an average day of the year, and one in January has {=ch7.jan}% fewer. Christmas Day has {=ch7.xmas}% fewer. Those look like large gaps. The method is the same as in the last chapter: find the chance that nobody matches. But the chance of each day is no longer 1/365. It is that day’s share of all births. Now it matters which days are already taken, so every way of giving 23 people 23 different days has to be worked out and added up, which is a job for a computer. With the true shares of all 366 days, 29 February included, the chance of a match among 23 people is {=ch7.all}%. With equal days it was {=ch6.exact}%. It has barely moved.

Why does it go up? Shrink the year to two days and you can see it. If each day has half the births, two people match with chance ½ × ½ + ½ × ½ = 0.50. If one day has 70% and the other 30%, it is 0.7 × 0.7 + 0.3 × 0.3 = 0.58. When people crowd into popular days, they bump into each other more. It has been proved for any number of days: with the number of days fixed, a match is least likely when all days are equally likely.

Something else has a clearer effect. Adding 15 years together smooths out the days of the week. If everyone in the room was born in the same year, as in one school year group, weekends come back into play. For 23 people born in 2014, the chance of a match is {=ch7.one}%. For 22 it is {=ch7.one22}%, still below a half. So 23 holds up again.

Go back to the model in Chapter 6 and switch the days to these two sets of real data. The gold line hardly moves.

A false assumption does not automatically make a conclusion false. Ask how much the answer changes when you replace the assumption. Here it changes very little; in Chapter 2 it changed a great deal. Checking this is called **sensitivity analysis**. One assumption not tested here is that the people in the room are unrelated. If a pair of twins walks in, or it is a party for September babies, everything changes. The data also come from only one country. {.take}

## Why do one-in-a-million coincidences happen every day? {#ch8}

::: strings
toc: One-in-a-million coincidences
:::

“It happened to me” and “it happened to somebody” are different questions. Multiply a tiny chance by enough people and enough days, and the extraordinary becomes routine. {.law}

You dream about an old classmate you have not heard from in years, and the next day they call. How strange is that? Suppose something like this has a one-in-a-million chance of happening to a given person on a given day. For you, the chance is about {=ch8.year}% in a year and about {=ch8.life}% in eighty years. That is rare indeed.

But take a city of a million people. The chance that every one of them has an ordinary day is 0.999999 multiplied by itself a million times, about 0.368 (if people are independent of one another). So the chance that it happens to **at least one person** in the city today is {=ch8.day}%. That person will tell everyone. The rest will have nothing to tell.

::: diagram dg-wide keys=dg.wide
cap: Fig. 8  After the event, we are amazed by the probability of the innermost question. The one that was really answered is the outermost. Schematic, not to scale.
aria: Three nested boxes. Innermost: me, today, exactly this. Middle: me, in my lifetime, exactly this. Outermost: someone, some day, something odd.
i: me, today, this
m1: me, in my lifetime, this
m2: more days
o1: someone, some day, something odd
o2: more people, and more things that count
:::

::: lab ch8-model
model.title: On how many days of the year does it happen?
model.how: Each square is a day. It lights up if the event happens to at least one person. Start with a million people, then drag that down to 1. After that, make the event rarer.
ctl.p: Chance per person per day
ctl.n: People
btn.run: Another year
cv.aria: Three hundred and sixty-five small squares. Lit squares are days on which the event happens to at least one person
read.me: One given person, in a year
read.any: At least one person, in a day
read.exp: Average people per day
read.days: Days lit in this year
say.rare: With this many people ({n}), the chance of it happening on a given day is {p}. Days lit this year: {d}. If you saw it here, surprise would be justified.
say.some: For one given person the chance in a year is {me}. But among {n} people, the chance that it happens to at least one of them on a given day is <em>{p}</em>. Days lit this year: {d}.
say.daily: With enough people, even something this rare happens <em>almost every day</em>. Among {n} people, the chance of at least one on a given day is {p}.
:::

In 1989 the statisticians Persi Diaconis and Frederick Mosteller called this the “law of truly large numbers”: with a large enough sample, any outrageous thing is likely to happen. Their example was a woman who won a state lottery twice. The press gave the odds as 1 in 17 trillion. That is the chance that one given person who buys one ticket in each of two lotteries wins both. They quote two other statisticians, who asked a different question: whether **somebody**, somewhere in the United States, would win twice within seven years. That chance was better than even. This is a lesson in counting and no reason to buy a ticket: for any given person, it still almost never happens.

There is a second way to get more coincidences: **relax what counts as one**. If only the same birthday counts, you need 23 people to pass a half. If the same day or a neighbouring day counts, 14 are enough ({=ch8.near}%). If the same birthday **or** the same last three digits of a phone number counts, 20 are enough ({=ch8.either}%, taking all three-digit endings as equally likely).

You can check both. Take the 20 first. The chance that no birthdays match is 365/365 × 364/365 × … × 346/365 ≈ 0.589. The chance that no phone endings match is 1000/1000 × 999/1000 × … × 981/1000 ≈ 0.826. The chance that neither happens is 0.589 × 0.826 ≈ 0.486, and taking that from 1 gives the answer. 

Now the 14, this time by counting arrangements. Treat the year as a circle, with 31 December next to 1 January, and fix the first person’s birthday. The other 13 people can each have any of 365 days, so the number of arrangements is 13 factors of 365 multiplied together. In how many of them does nobody share a day or have a neighbour? In those, every birthday is followed by an empty day. Set the 14 empty days aside and 351 are left. The first person has one, and the other 13 pick different days from the remaining 350, in 350 × 349 × … × 338 ways, which is also 13 factors. Divide one by the other: the chance of no match is 350/365 × 349/365 × … × 338/365 ≈ 0.463. (A single fraction here is not the chance for the next person through the door. Only the whole product means something.)

Looking back, almost anything can count: the same name, the same school, the same film. In our surprise, we seldom count how many other things would have surprised us just as much.

The same trap appears in data analysis. Try twenty comparisons, and one is likely to look “significant”; see [[numbers-lie#c4|section 4 of “Every Number Was True, and the Conclusion Was Still Wrong”]].

All this shows that a coincidence does not need a special explanation. It does not prove that a particular one has no cause. If several people in one factory get the same rare illness, the right response is to investigate, and not to shrug that anything can happen in a large sample. In court, hearing “the chance of a coincidental match” as “the chance of innocence” does real harm; see [[how-courts-decide#ch5|How Courts Decide, chapter 5]]. {.take}

## Why do random results look streaky? {#ch9}

::: strings
toc: Why randomness looks streaky
:::

Real randomness comes in clumps. In 50 coin flips, a run of at least 6 on the same side is more likely than not. The flips that people make in their heads tend to be too tidy. {.law}

Try a small experiment. Pretend to flip a coin 50 times and write down heads or tails. Then really flip one 50 times. Put the two side by side and find the longest run in each. In the invented one it will probably be shorter.

::: diagram dg-seqs keys=dg.seqs
cap: Fig. 9  The longest run in 50 flips; the numbers are percentages. Gold: 85 people flipping a coin in their heads, the first 50 flips of each (open data from Guseva et al., 2023). Blue: exact values for a real coin. The people pile up at 4; the coin runs longer. Heights are drawn from the data.
aria: Six pairs of bars by length of the longest run. Among 85 people, 21 per cent had three or less, 44 per cent had four, and 20 per cent had six or more. For a fair coin, 2 per cent have three or less and 54 per cent have six or more.
hand: People, in their heads (85, %)
coin: Fair coin, exact (%)
x: Longest run in 50 flips
:::

Exact counting gives the odds. In 50 flips of a fair coin, the longest run, heads or tails, is at least 5 with chance {=ch9.best5}% and at least 6 with chance {=ch9.best6}%. In 100 flips, it is at least 7 with chance {=ch9.best7}%.

And people? In an online experiment published in 2023, 85 people were asked to toss a coin in their heads and press a key for each result. The goal was a sequence no different from that of a real coin. Each made about 1,000 choices; only the first 50 are used here. A run of 6 or more turned up for just {=ch9.p6}% of them, against {=ch9.best6}% for a real coin. For {=ch9.p3}% of them no run was longer than 3, against only {=ch9.hand}% for a real coin.

::: lab ch9-model
model.title: Can you invent a random sequence?
model.how: The 50 flips shown first were made up by the AI model that wrote this essay. They are one example and say nothing about how people do it. Press “Heads” and “Tails” to write your own, 50 or more, and see where your longest run falls. Then press “Really flip 50” to compare.
btn.h: Heads
btn.t: Tails
btn.clear: Clear
btn.flip: Really flip 50
btn.hand: The AI’s invented one
cv.seq: The sequence so far. Gold is heads, blue is tails, and dotted squares belong to the longest run
cv.aria: Bar chart of how likely each length of longest run is for a fair coin flipped this many times. Gold marks the current sequence
cv.x: length of the longest run
cv.y: chance (fair coin)
read.n: Flips so far
read.best: Longest run
read.alt: Changes of side (50% on average)
read.low: Fair coin: this short, or shorter
say.few: Flips so far: {n}. Write at least 20 before comparing.
say.smooth: The longest run is only {b}. For a fair coin flipped {n} times, the chance of this or shorter is just <em>{low}</em>. It changes sides too often to look flipped.
say.usual: A longest run of {b} is <em>quite ordinary</em> for a fair coin flipped {n} times.
say.long: A longest run of {b} is on the long side: for a fair coin flipped {n} times, the chance of at least that is {high}. Unusual, but one sequence is not enough to accuse the coin.
:::

Why do we fake it so badly? A fair coin changes sides half the time. In 1997 Ruma Falk and Clifford Konold summarised many experiments. In the sequences people wrote, and in those they judged most random, about 60% of the steps were changes of side. After three heads in a row, the hand itches to change. For the 85 people above, the average over the first 50 flips was {=ch9.palt}%. The AI’s sequence in the model changes sides {=ch9.alt}% of the time and never gets past 3 in a row, but it is a single example and tells us nothing about people.

Nor is this an iron law. The wording of the request matters. In the same experiment, another 80 people were told only to choose “randomly”. In their first 50 choices, {=ch9.r6}% of them had a run of 6 or more, close to a real coin, and three pressed the same side at least 20 times running.

Intuition follows a mistaken rule: even a short stretch should look like the long run, half heads and half tails. But a coin does not remember, and every specific sequence of a given length is equally likely. In 4 flips, HHHH and HTTH each have chance 1/16. The first looks special because we compare “all heads”, which can happen in one way, with “mixed and messy”, which can happen in many.

From there it is a short step to another mistake: after several heads, feeling that tails is “due”. That is the gambler’s fallacy, and [[probability-frequency#step4|step 4 of “Probability & Frequency”]] puts it to the test. For why the **gap** between heads and tails actually tends to widen as you keep flipping, see [[random-walks#ch1|Chapter 1 of “Random Walks and Brownian Motion”]].

A streak does not prove a cause, and it does not rule one out. The “hot hand” in basketball is the classic case. People believed in it. A famous 1985 study called it an illusion. In 2018 two economists showed that the study’s method was biased, and on correcting it they reached the opposite conclusion. The argument is not over. [[why-we-choose-badly#ch6|Chapter 6 of “Why We Choose Badly, Predictably”]] tells the story, and the next chapter gives the current state. {.take}

## Are people really bad at probability? What is still disputed in 2026 {#ch10}

::: strings
toc: Are we really bad at this?
:::

Nobody disputes the answers to the puzzles. What is disputed is why people miss them, and whether these are really mistakes in everyday life. {.law}

### Fairly solid {#h.sure .sub3}

- **Rewording helps, but only so far.** Say “so many out of a thousand people” instead of a percentage, and more people get the sum right. A 2017 meta-analysis pooled problems of this kind. As a later paper reports it, when they were stated as probabilities, about 4% of people solved them on average. When they were stated as counts of people, about 24% did. So three-quarters still got them wrong. Counting squares, as this essay keeps doing, is the same trick. The most important use is medical testing; see [[bayes-diagnostics#step3|step 3 of “Bayes Diagnostics”]]. {#r1}
- **Our idea of “random” tends to change sides too often.** This turned up in many experiments, with similar numbers. How strong it is depends on the instructions: the 80 people in Chapter 9 changed sides only 54% of the time in their first 50 choices. {#r2}

### Still disputed {#h.open .sub3}

- **Is that a bias at all?** In 2009 Ulrike Hahn and Paul Warren pointed out that we can hold only a short stretch in mind, and that in short stretches different patterns are not equally common. In 20 flips, the chance of never seeing HHHH is {=ch10.hhhh}%, while the chance of never seeing HHHT is only {=ch10.hhht}%. This does not contradict Chapter 9. Twenty flips have 17 places where a pattern can start, and at each of them both patterns have chance 1/16. So **on average both turn up equally often**, 17/16 times. What differs is how the appearances are spread. HHHH can overlap itself, since five heads in a row contain it twice, so its appearances bunch together. HHHT cannot overlap itself. With the same total, the pattern that bunches is packed into fewer sequences, and more sequences have none. So the feeling that four heads are rarer may be a fair lesson from experience. Two tests in 2018 pointed in opposite directions. Stian Reimers and colleagues asked people which patterns were more likely to turn up, and concluded that they judge by whether a pattern looks random and are not sensitive to the actual chances. Warren, Hahn and colleagues compared sequences written by people with truly random ones, and questioned whether “bias” is the right word. The matter is not settled. {#o1}
- **Is there a hot hand?** In 1985 Thomas Gilovich and colleagues analysed shooting records and did not find that a player who had just made several shots was more likely to make the next. In 2018 Joshua Miller and Adam Sanjurjo showed that picking out only “the shot after a streak” in a finite record understates the hot hand. Once they corrected for this, the data from the original shooting experiment supported it. In 2022 two other researchers tested the same data by other methods. Of 26 players, only one shot in a way clearly unlike chance, and measuring the effect well would take far more data. In 2024 Miller and Sanjurjo analysed four controlled shooting experiments and reported strong evidence that it exists. Results from real games are mixed. A study of 12 regular NBA seasons found a small hot hand in free throws but none in field goals, where a longer streak was followed by worse shooting. A fair summary: the 1985 verdict of pure illusion went beyond its evidence, a hot hand in controlled shooting is likely, and its size in games is unclear. {#o2}
- **Is the brain sampling?** One school holds that the brain may not represent probabilities directly. It calls a few examples to mind and counts them. Small samples wobble, and that one mechanism could explain several biases that look unrelated. It is an attractive model and not an established fact. {#o3}

### Machines recite answers too {#h.ai .sub3}

- **A 2025 preprint took famous puzzles, made them easier, and gave them to large language models.** The models did well on the originals and often failed the altered ones, as if they had memorised the original answers. (These were famous puzzles in mathematics and logic, not only in probability.) This essay was written by a language model as well, so the warning applies to me: to see “three doors” and say “switch” without asking who the host is would be exactly the mistake in Chapter 2. {#m1}

These figures are averages across studies. The participants were often students or internet users who chose to take part, and the problems were on paper. They show that problems like these are hard. They do not show how well someone judges things they know well. {.take}

## How do you solve a new probability puzzle? Five steps {#ch11}

::: strings
toc: A method for new puzzles
:::

Write down the process before the numbers. Once it is clear how the news could have reached you, most paradoxes reduce to counting squares. {.law}

These five steps are drawn from the chapters above.

{.qs}
- **Write down the process.** Who did what, and did anyone know something? What else might you have been told? (The host, Chapter 2; the two children, Chapter 5.) {#q1}
- **List cases that really are equally likely.** If you are not sure they are, split them further: down to drawers, down to elder and younger. (The boxes, Chapter 4.) {#q2}
- **Cross out what does not fit, and give the rest a weight.** How likely was each case to produce what you saw? Certain counts as one, half the time counts as a half. {#q3}
- **Ask who, and how many chances.** Me, or anyone? This pair, or any pair? Today, or any day? (Birthdays, Chapter 6; coincidences, Chapter 8.) {#q4}
- **Change one assumption and work it out again.** Turn 3 into 100, or a host who knows into one who does not. If the answer stays put, it is solid. If it moves, you have found the heart of the puzzle. If in doubt, let a computer try it tens of thousands of times, as in [[monte-carlo#step1|step 1 of “Monte Carlo”]]. {#q5}

Try them on a new one. It comes from *Pillow-Problems* by Lewis Carroll, the author of *Alice’s Adventures in Wonderland*:

A bag holds one counter, either white or black with equal chance. A white counter is put in, the bag is shaken, and a counter is drawn at random. It is white. What is the chance that the one left in the bag is white too? {#p.carroll .eg}

Before reading on, write down steps one and two yourself. Instinct says: a white one went in and a white one came out, so nothing has happened and it is still 1/2.

::: diagram dg-bag keys=dg.bag
cap: Fig. 10  Four equally likely cases. The gold ring marks the white counter that was added. In row 4 a black counter comes out, which is not what we saw, so cross it out.
aria: Four rows. Row one: the original is white and is drawn, leaving white. Row two: the original is white, the added one is drawn, leaving white. Row three: the original is black, the added one is drawn, leaving black. Row four: the original is black and is drawn, crossed out.
h1: In the bag
h2: Drawn
h3: Left
no: out
:::

**The process:** the draw was blind, nobody peeked, and it could have been black. **Equally likely cases:** the original is white or black, and the counter drawn is the original or the added one, so 2 × 2 = 4. **Cross out:** “the original is black and was drawn” gives a black counter, which does not fit. **Count:** 3 cases are left, and in 2 of them the remaining counter is white. The answer is 2/3, the same as Carroll’s.

**Now change one assumption.** What if the person looked into the bag and deliberately took out a white one? If the original is white, they can. If it is black, they still can. Each case counts once, so the chance that the remaining counter is white is 1/2. The same movement and the same counters give a different answer, because of one glance. When instinct said that nothing had happened, this was the version it was describing.

So here is the answer to the question at the top. Intuition is not guessing wildly. It gives a careful answer to **a question**, but often not to the one that was asked. It answers for the host who forgot where the car is, or for “does anyone share my birthday”, or for “will this happen to me”. The next time a probability seems absurd, do not start by hunting for the arithmetic error. Ask which question you just answered. {#p.end}

The method works when the process can be written down. In real life it often cannot: you do not know why someone told you this, or what they left out. Then the honest answer is a range, or “it depends”. And once you have a probability, whether to act on it is a separate question; see [[expected-value#step1|step 1 of “Expected Value”]]. {.take}

**Probability does not fool us. The assumption we never said aloud does. Write it down, and the rest is counting.** {#sum .sum}

::: footer
**Sources.** Monty Hall: vos Savant’s columns, 1990–1991 (web archive); Wikipedia, “Monty Hall problem” (for Selvin’s two letters of 1975, not read in the original, and the rule variants); Saenen et al., Why Humans Fail in Solving the Monty Hall Dilemma: A Systematic Review, *Psychologica Belgica* 58(1), 2018; Herbranson and Schroeder, Are Birds Smarter Than Mathematicians?, *Journal of Comparative Psychology* 124(1), 2010. Boxes: Bertrand, *Calcul des Probabilités*, 1889, pp. 2–3 (translation at bayesianspectacles.org). Two children: Wikipedia, “Boy or girl paradox” (Gardner’s columns not read in the original); Bar-Hillel and Falk, Some Teasers Concerning Conditional Probabilities, *Cognition* 11(2), 1982 (abstract). Uneven birthdays: Munford, A Note on the Uniformity Assumption in the Birthday Problem, *The American Statistician* 31(3), 1977 (abstract). Coincidences: Diaconis and Mosteller, Methods for Studying Coincidences, *JASA* 84, 1989. Randomness: Falk and Konold, Making Sense of Randomness, *Psychological Review* 104, 1997; Hahn and Warren, *Psychological Review* 116, 2009 (abstract); Reimers, Donkin and Le Pelley, *Cognition* 172, 2018 (abstract); Warren, Gostoli, Farmer, El-Deredy and Hahn, *Journal of Experimental Psychology: Human Perception and Performance* 44, 2018 (abstract); Guseva, Bogler, Allefeld and Haynes, *Frontiers in Psychology* 14:1113654, 2023. Hot hand: Miller and Sanjurjo, *Econometrica* 86(6), 2018, and *Review of Economics and Statistics* 106(6), 2024 (abstract); Ritzwoller and Romano, *Review of Economic Studies* 89(2), 2022; Lantis and Nesson, NBER Working Paper 26510 (abstract). The 1985 study is described from these later papers. Counts of people: Weber, Binder and Krauss, *Frontiers in Psychology* 9:1833, 2018 (reporting McDowell and Jacobs, *Psychological Bulletin*, 2017, of which only the abstract was read). Sampling: Zhu, Sanborn and Chater, *Psychological Review* 127(5), 2020 (abstract). Language models: Malek et al., arXiv 2507.07313, 2025 (abstract). The bag: Carroll, *Pillow-Problems*, no. 5. Links are in BRIEF.md.

**Data.** US daily births 2000–2014: Social Security Administration, compiled by FiveThirtyEight, CC BY 4.0. Sequences made up by people: Guseva, Bogler, Allefeld and Haynes (2023), osf.io/z8rjx, CC BY 4.0; the data is reduced here to the first 50 choices of each of the 85 people told to toss a coin in their heads and the 80 told to choose randomly, with the statistics recomputed here. They were adults recruited online who pressed keys at a set pace, not people writing on paper.

**Models.** Monty Hall, the two children and the bag: every case listed. Birthdays: 1 minus the chance that all birthdays differ, worked out exactly for uneven days with elementary symmetric polynomials. Coincidences: 1 − (1 − p)ᴺ, assuming people and days are independent with equal chances. Longest runs: step by step, tracking the current run. Random numbers on the page come from a fixed seed, so reloading repeats the same luck. Written by Claude Code (claude-opus-5-6). Independently reviewed and revised on 2026-12-23 by a separate Claude Code (claude-opus-5-6) session, which recomputed every probability and checked some of the sources and both languages. The reviewer is also an AI.
:::

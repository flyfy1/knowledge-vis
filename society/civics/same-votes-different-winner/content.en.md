---
lang: en
---

::: strings
doc.title: Same Ballots, Different Winner · Voting Rules and Fairness
doc.desc: Hold the voters' preferences fixed and change the counting method, and you can change the winner. Eleven small models you can play with: the spoiler, the median voter, majority cycles, strategic voting, Arrow's theorem, the Alabama paradox in seat allocation, drawing districts, and Condorcet's jury theorem.
nav.back: ← Knowledge Graph
lang.group: Language
:::

::: prose hero
Society and public choice · an interactive long read {#hero.kicker .kicker tag=div i18n=text}
:::

# Same Ballots, Different Winner {#hero.title}

::: prose hero-2
A group has to turn its members' preferences into one decision.<br>Does the way the votes are counted make the choice for them? {#hero.sub .sub}

Twenty-one people choose one of three options: A, B, or C. Each of them hands in a complete ranking. Nobody abstains, and nobody lies. Below are those twenty-one ballots, and the winner each of four common counting methods announces. {#hero.lead .lead i18n=text}
:::

::: strings
hero.th.n: Voters
hero.th.rank: Their ranking (most preferred on the left)
:::

::: prose hero-3
The ballots never change, yet the four methods pick three different winners. This essay asks one question: **why does the same set of preferences produce a different winner under a different count? Is there a counting method that is fair in itself?** {#hero.q .hq}

This page was written by an AI. It only describes how the rules work and does not judge any real election, party, or country. Each model is a simplification built to make one mechanism visible, and its limits are noted at the end of each chapter. {#hero.note .note i18n=text}
:::

::: strings
hero.row: {n} people
hero.rule.plurality: Most first-place votes
hero.rule.runoff: Top two face off again
hero.rule.borda: Points by rank (2, 1, 0)
hero.rule.condorcet: Wins every head-to-head
hero.win: {c} wins
hero.detail.plurality: A has 8 first-place votes
hero.detail.runoff: C is eliminated first, then B beats A {b} to {a}
hero.detail.borda: C scores {c} points, A and B {a} each
hero.detail.condorcet: C beats A {ca} to {ac}, and beats B {cb} to {bc}
nav.toc: Contents
toc.1: One group of voters, five counting methods
toc.2: The spoiler
toc.3: The median voter
toc.4: Majorities can go in circles
toc.5: Ranking your favorite first can backfire
toc.6: Arrow's theorem: something has to give
toc.7: Seat allocation: one more seat, one fewer
toc.8: Drawing district lines
toc.9: When the crowd is right
toc.10: How to read “this system is fair”
:::

::: prose ch1
01 {#ch1.num .num tag=div i18n=text}
:::

## One group of voters, five counting methods {#ch1.title}

::: prose ch1-2
A ballot never names its own winner. The winner comes from the ballots and the counting method together. {#ch1.law .law i18n=text}

A class has to choose one of four places for a spring outing. Everyone has a ranking in mind: where they most want to go, where next, and where least. Once the rankings are collected, one step is still missing: how to count them. {#ch1.p1}

There are five common counting methods, and each one sounds reasonable: {#ch1.p2}

{compact=1}
- **Plurality**: look only at each person's first choice. Whichever option has the most first-place votes wins. {#ch1.li1}
- **Runoff**: if an option gets more than half the first-place votes, it wins outright. Otherwise the two leaders face off in a second round, and everyone picks the one they prefer. {#ch1.li2}
- **Instant runoff**: each round, the option with the fewest first-place votes is eliminated, and its ballots pass to each voter's next choice, until someone has a majority. {#ch1.li3}
- **Borda count**: score by rank. With four candidates, first place is worth 3 points, second 2, third 1, and last 0. The highest total wins. {#ch1.li4}
- **Head-to-head**: pair the candidates off and see which one a majority prefers in each pairing. A candidate who wins every pairing is called a **Condorcet winner**; one may not exist. {#ch1.li5}
:::

::: prose ch1-3
### Ninety-nine voters, four candidates {#ch1.model.title}

Each dot is one voter, placed by their positions on two issues. Voters rank the candidates by distance: the closer, the higher. A dot's color is that voter's first choice, and the pale background marks each candidate's “nearest” territory. Drag A, B, C, and D to see when the winners in the five boxes below split apart. {#ch1.model.how .how i18n=text}
:::

::: strings
ch1.model.aria: Chart of voter and candidate positions on two issues
:::

::: prose ch1-4
In the default setup, B has the most first-place votes (35), because the group in the upper right has only B as a choice, while the voters on the left are split between A and D. In the runoff, C is only one vote behind A (25 to 26) and is eliminated in round one, so A beats B 55 to 44 in the runoff. Instant runoff eliminates D first. Most of D's supporters give their second choice to C, so the one eliminated is A, and C wins 64 to 35 in the end. The Borda count and head-to-head also pick C. {#ch1.after1}

Notice that the runoff and the instant runoff differ only in whether the field is cut down to two in one step or one candidate at a time. With this group of voters, that single difference changes the winner. {#ch1.after2}

The voters in this model rank purely by distance, everyone tells the truth, and ties are broken alphabetically. Real people weigh issues differently, abstain, and act strategically. The following chapters bring these back one at a time. In 1789 the French first quarrelled for weeks over how to count votes; see [[what-caused-the-french-revolution#ch6|What Caused the French Revolution?, chapter 6]]. {#ch1.limit .take}
:::

::: strings
ch1.tile.plurality: {n} first-place votes
ch1.tile.runoff.outright: Majority in round one, {n} votes
ch1.tile.runoff: Runoff {a} : {b} over {o}
ch1.tile.irv: Round {r}: {n} votes
ch1.tile.borda: {n} points
ch1.tile.condorcet: Wins every head-to-head
ch1.tile.condorcet.none: Majorities go in circles
ch1.firsts: "First-place votes: "
ch1.say.k1: All five methods pick <em>the same person: {w}</em>. With the candidates placed this way, the rule doesn't matter. Move them around and see how easily this agreement breaks.
ch1.say.k2: The five methods pick <em>{k} different winners</em>: {list}.
ch1.say.k3: The five methods pick <em>{k} different winners</em>: {list}. The ballots haven't changed.
ch1.say.item: {r} picks {c}
:::

::: prose ch2
02 {#ch2.num .num tag=div i18n=text}
:::

## The spoiler {#ch2.title}

::: prose ch2-2
Adding one candidate who cannot win can decide which of the others does. {#ch2.law .law i18n=text}

Two people are running for class president, and A has more supporters than B. Then C enters the race. C's platform is close to A's. C cannot win, but he takes away some of the votes that would have gone to A. B wins. C never wins, yet he decides who does. {#ch2.p1}

Below, voters are arranged along a line, with left and right standing for positions on one issue. A and B are fixed; you place C. {#ch2.p2}
:::

::: prose ch2-3
### One hundred and one voters, and a third candidate who can stand anywhere {#ch2.model.title}

Drag the slider to move C. The top shows the voters, colored by first choice. The three bands below show which candidate wins under each counting method when C stands at each position; the white line marks C's current position. First watch C stand to the left of A, then move him between A and B. {#ch2.model.how .how i18n=text}
:::

::: strings
ch2.model.aria: Voter distribution along a line, and the winners under three methods as a third candidate moves
ch2.slider: C's position
:::

::: prose ch2-4
Three things can be read from the bands. First, when C stands to the left of A (roughly 0.04 to 0.32), plurality hands the win to B, while instant runoff and head-to-head still pick A: once C is eliminated, his votes flow back to A. Second, when C stands between A and B (roughly 0.33 to 0.64), he becomes the Condorcet winner himself: he can beat A head-to-head and can beat B. But except at the far left, his first-place count is the smallest of the three, so plurality and instant runoff both squeeze him out. In this stretch, the first half lets B win and the second half lets A win. Third, the head-to-head result never changes because a loser enters or leaves. {#ch2.after1}

Social choice theory calls this requirement **independence of irrelevant alternatives**: whether A or B ranks higher should depend only on how voters compare A and B, not on whether C is in the race. Plurality and instant runoff both fail this test. {#ch2.after2}
:::

::: prose ch2-5
### The same three people, twelve elections in a row {#ch2.model2.title}

Results are announced after each election. Some of the voters who backed the third-place candidate switch to whichever of the top two they prefer in the next election. This is “not wasting your vote.” Drag the switching rate, and press “Restart” to watch the votes flow across twelve elections. C's position follows the slider above. {#ch2.model2.how .how i18n=text}
:::

::: strings
ch2.model2.aria: Vote shares of three candidates over twelve elections
ch2.s: Share who switch each election
ch2.restart: Restart
:::

::: prose ch2-6
With the default settings (35% of third-place voters switch each election), B wins the first election, A overtakes in the fifth, and after the tenth C's votes are nearly gone. Under rules that count only first choices, in single-member districts, voters themselves shrink a three-way contest to two. The political scientist Maurice Duverger wrote this up as a “law” in his 1951 book *Political Parties*. {#ch2.after3}

It is better described as a **tendency** than as a law. The model assumes everyone sees the same polls, so the third candidate is third everywhere. If a small party's supporters are concentrated in a few places, where it comes first, it can survive for a long time. Under proportional seat allocation, third-place votes are not wasted, and the tendency is much weaker. {#ch2.after4}

The voters in the model all sit on one line, switching depends only on the national ranking, and the number of voters is fixed at one hundred and one. {#ch2.limit .take}
:::

::: strings
ch2.r.plurality: Plurality
ch2.r.irv: Instant runoff
ch2.r.pair: Head-to-head
ch2.axis: Position →
ch2.tile.first: First place: A {a} · B {b} · C {c}
ch2.tile.h2h: Without C, A vs. B {a} : {b}
ch2.say.spoil: C gets only {c} votes and cannot win, but he takes votes away from A: <em>under plurality, B wins</em>. Without C, A would have beaten B {a} to {b}.
ch2.say.squeeze: C stands in the middle, where <em>he can beat A head-to-head and can also beat B</em>. He is the Condorcet winner, yet with the fewest first-place votes ({c}) he is knocked out in the first round. This is called the “center squeeze.”
ch2.say.cwins: C himself wins under plurality.
ch2.say.cwnot: C can beat A head-to-head and can beat B, so he is the Condorcet winner. But plurality picks {p} and instant runoff picks {i}.
ch2.say.calm: With C standing here, the result doesn't change: all three methods pick {w}.
ch2.say.other: Here the three methods pick {p}, {i}, and {c}, respectively.
ch2.axis2x: Election number →
ch2.axis2y: ↑ Vote share
ch2.t.round: Election {k} / {n}
ch2.t.share: A {a}% · B {b}% · C {c}%
ch2.t.lead: {w} wins this election
ch2.say2.flip: {w0} wins the first election. The third-place supporters switch election after election, until <em>in election {k}, {w1} overtakes</em>; by the twelfth election the third candidate is down to {c}%.
ch2.say2.same: {w} stays in the lead throughout. The third candidate's share shrinks from {c0}% to {c}%, as votes drain toward the top two.
:::

::: prose ch3
03 {#ch3.num .num tag=div i18n=text}
:::

## The median voter {#ch3.title}

::: prose ch3-2
When everyone sits on one line and likes positions less the farther they are from their own favorite, a candidate standing at the middle voter's position cannot be beaten head-to-head. {#ch3.law .law i18n=text}

A long beach has two ice cream stands. Tourists walk to whichever is closer. If one stand steps toward the center, it takes some customers from the other, so both move, and eventually they stand back to back in the middle of the beach. The economist Hotelling told this story in 1929; Downs applied it to elections in 1957. {#ch3.p1}

The logic lies with the person in the middle. Line the voters up from left to right; the 51st of 101 is called the **median voter**. A candidate standing at his position gets at least half the voters, including him, no matter where the opponent stands. {#ch3.p2}
:::

::: prose ch3-3
### Where a position can beat the incumbent {#ch3.model.title}

The gold marker is the incumbent; drag it or use the slider. The pale gold area is “every position that can beat the incumbent head-to-head.” Press “Let challengers take turns” and in each election a challenger moves to the position that wins the most votes and replaces the incumbent, leaving a trail. Start on a single line, then switch to two issues. {#ch3.model.how .how i18n=text}
:::

::: strings
ch3.mode1: One line
ch3.mode2: Two issues
ch3.model.aria: The incumbent's position and all positions that can beat him head-to-head
ch3.x: Incumbent's left-right position
ch3.y: Incumbent's up-down position
ch3.play: Let challengers take turns
ch3.step: One election
ch3.reset: Reset
:::

::: prose ch3-4
On one line, challengers step toward the center and stop at the median voter (0.48): no position there can beat him. This is the **median voter theorem** (Black, 1948). It holds when each voter has a favorite point and likes positions less the farther they are from it. In game-theory terms, both candidates standing at the median is a <a href="../../../math/applied/game-theory/#step2">Nash equilibrium</a>: whoever moves away alone loses. {#ch3.after1}

Switch to two issues and things change. Among these ninety-nine voters, no position on the grid is unbeatable. The hardest to beat is near the center, but still about 1% of positions can win against it. Challengers who reach the center keep circling around it. McKelvey (1976) showed that with more than one issue, majority voting generally has no “place to stop,” so whoever controls the order of proposals can in principle steer the outcome very far. {#ch3.after2}

The trajectories in the model never go far; they keep circling near the center. There is theory behind this too: if candidates compete with each other, rather than one person controlling the order of votes, rational outcomes fall within a fairly small region in the middle (the so-called “uncovered set”). Whether real outcomes behave this way is still debated. But the single “middle point” no longer exists. Chapter 6 returns to this chapter: voters on a single line are exactly one way out of Arrow's theorem. {#ch3.after3}

The challengers here know every voter's position, and the voters always vote and vote only by distance. Real candidates also have to think about party primaries, donations, and who will actually turn out. So “moving to the center” is clearest only when conditions come close to these. {#ch3.limit .take}
:::

::: strings
ch3.pause: Pause
ch3.t.win: Positions that beat the incumbent: {p}%
ch3.t.median: Median voter at {m}
ch3.t.rounds: Incumbent replaced: {k}
ch3.t.center: Near the center, only {p}% can win
ch3.axis: Position →
ch3.median: Median
ch3.say1.stop: The incumbent stands on the median voter, and <em>no position can beat him head-to-head</em>. The challengers stop.
ch3.say1.move: The incumbent is on the {side} side of the median voter. The positions that can beat him are all on the side toward the center: a challenger need only get closer to the median voter than he is to win over half the votes.
ch3.left: left
ch3.right: right
ch3.say2: With the incumbent standing here, <em>{p}%</em> of positions can beat him head-to-head. Against these voters, no position is at 0%, so challengers keep replacing him.
:::

::: prose ch4
04 {#ch4.num .num tag=div i18n=text}
:::

## Majorities can go in circles {#ch4.title}

::: prose ch4-2
Each person's own ranking is consistent, yet the majority's rankings can loop around in a circle. {#ch4.law .law i18n=text}

Three roommates are deciding what to have for dinner: noodles, rice, or dumplings. Lin ranks noodles > rice > dumplings. Zhou ranks rice > dumplings > noodles. Wu ranks dumplings > noodles > rice. Each of them is consistent. {#ch4.p1}

Now hold head-to-head votes. Noodles against rice: Lin and Wu choose noodles, 2 to 1. Rice against dumplings: Lin and Zhou choose rice, 2 to 1. Dumplings against noodles: Zhou and Wu choose dumplings, 2 to 1. A majority prefers noodles to rice, rice to dumplings, and dumplings to noodles. Whichever pair is put to a vote first decides what they end up eating. {#ch4.p2}
:::

::: prose ch4-3
### Three people, three options, rank them yourself {#ch4.model.title}

Choose a ranking for each of the three voters. Each side of the triangle is one head-to-head contest; the arrow points to the loser, and the tally sits beside it. The default is the loop above. Try changing one of the voters to see when the loop breaks. {#ch4.model.how .how i18n=text}
:::

::: strings
ch4.model.aria: Diagram of head-to-head majority relations among three options
:::

::: prose ch4-4
### How common cycles are when rankings are random {#ch4.model2.title}

Suppose each voter picks one of the six rankings completely at random. Drag the number of voters to see the probability of a cycle (computed exactly, not simulated). The dashed line marks the limit as the number of voters goes to infinity. {#ch4.model2.how .how i18n=text}
:::

::: strings
ch4.model2.aria: Number of voters against the probability of a majority cycle
ch4.n: Number of voters
:::

::: prose ch4-5
With three people each ranking at random, there are 6 × 6 × 6 = 216 possibilities, and 12 of them produce a cycle: a probability of 1/18, about 5.6%. The more people there are, the higher this gets, but it does not keep climbing. It approaches 8.8% (Guilbaud, 1952). This phenomenon is called the **Condorcet paradox**, which Condorcet described as early as 1785. {#ch4.after1}

How does this connect to Chapter 3? If everyone is arranged on one line, with each voter having a favorite point, such a cycle cannot occur, and the median voter is the Condorcet winner. Cycles come from disagreements that cannot be lined up on a single scale, such as people who each have their own favorite among noodles, rice, and dumplings. {#ch4.after2}

“Completely random” is a deliberately pessimistic assumption. Real voters' preferences have structure, so cycles are much rarer. But they are not zero, and once they appear, whoever sets the order of the votes decides the outcome. {#ch4.limit .take}
:::

::: strings
ch4.voter: Voter {k}'s ranking
ch4.opt: {a} > {b} > {c}
ch4.t.pair: {a} vs. {b}: {x} : {y}
ch4.say.cycle: <em>The majority goes in a circle</em>: {chain}. There is no Condorcet winner, and who wins depends on which pair is compared first.
ch4.beats: {a} beats {b}
ch4.say.winner: {w} beats the other two head-to-head, so it is the Condorcet winner. There is no cycle.
ch4.t.prob: Cycle with {n} people: {p}%
ch4.t.limit: With infinitely many people: {p}%
ch4.axisx: Number of voters →
ch4.axisy: ↑ Probability of a cycle
:::

::: prose ch5
05 {#ch5.num .num tag=div i18n=text}
:::

## Ranking your favorite first can backfire {#ch5.title}

::: prose ch5-2
Under nearly every counting method, there are times when an insincere ballot does better than an honest one. {#ch5.law .law i18n=text}

Under plurality, many people have thought: “The one I like best can't win anyway, so I'll vote for the one who can win and that I can live with.” This is not dishonest; the rule rewards doing it. {#ch5.p1}

Below are the same ninety-nine voters and four candidates from Chapter 1 (the two chapters are linked, so dragging here works too). The page looks for a group of voters with identical rankings and asks: how many of them would have to change their ballots to produce a winner they all prefer? {#ch5.p2}
:::

::: prose ch5-3
### Who can get a better result by changing their ballot {#ch5.model.title}

Choose a counting method. The thin circles are a group of voters with the same ranking; the thick circle marks the few among them who would need to change their ballots. Turn on “Let them change ballots” to see the result, and drag the candidates to try another setup. {#ch5.model.how .how i18n=text}
:::

::: strings
ch5.model.aria: Voter distribution, and a group of voters who can change the result by altering their ballots
ch5.apply: Let them change ballots
:::

::: prose ch5-4
In the default setup, under plurality, if 9 of the 13 people who rank C > D > A > B switch to A, then A beats B. Under the runoff, if just 2 of the 34 people who rank B > C > A > D switch to C, C gets into the runoff and wins, and these 34 would rather have C than A. Under both rules, putting your favorite first ends up helping someone you would rather not see win. Instant runoff and the Borda count find no such group in the default setup, but that does not make them safer: drag C down between A and D (about 0.36, 0.36) and all four rules find one, with just 2 switchers each under instant runoff and the Borda count. {#ch5.after1}

Gibbard (1973) and Satterthwaite (1975) each proved a general result: as long as there are more than two candidates, the rule is not dictated by one person, and every candidate has some chance of winning, there must be situations in which someone can get a better result by changing a ballot. Auctions can avoid this. In a <a href="../../../math/applied/auction-basics/#step1">second-price auction</a>, telling the truth never costs you, because the winner pays the second-highest bid; your bid decides only whether you win, not what you pay. Voting has no money to make such an adjustment, so it cannot escape this theorem. {#ch5.after2}

The page only searches for “a group of people with identical rankings all switching to the same ballot.” Real coalitions can be more complicated. Changing a ballot also requires knowing how others will vote, and in reality that information comes from unreliable polls. {#ch5.limit .take}
:::

::: strings
ch5.t.group: This group's true ranking: {r} ({n} people)
ch5.t.need: Switchers needed: {k}, voting {b}
ch5.t.result: Winner: {a} → {b}
ch5.t.none: Not found
ch5.say.found: Under {rule}, when this group votes sincerely, the winner is {a}. If just <em>{k} of them</em> change their ballot to {b}, the winner becomes {c}, and they all prefer {c}. {betray}
ch5.say.betray: The switchers did not rank their favorite first.
ch5.say.bury: Their favorite still ranks first; what they change is the order of the lower places.
ch5.say.cycle: Right now the majority goes in a circle, so head-to-head voting picks no one, and there is no way to swap in a better winner by changing ballots.
ch5.say.none: Under {rule}, with the candidates placed this way, no group of voters with identical rankings can get a better result by changing its ballots. That does not make the rule safe: drag C down between A and D (about 0.36, 0.36) and look again.
ch5.say.condorcet: When head-to-head voting has a Condorcet winner ({w}), no group can swap him out by changing ballots: those who want to replace him already rank someone else above him. The cost: when majorities go in circles, this rule cannot pick anyone at all.
:::

::: prose ch6
06 {#ch6.num .num tag=div i18n=text}
:::

## Arrow's theorem: something has to give {#ch6.title}

::: prose ch6-2
No counting method that looks only at rankings can meet a handful of reasonable requirements all at once. The oddities in Chapters 2 to 4 are each one of those requirements giving way. {#ch6.law .law i18n=text}

In 1951, the economist Arrow listed several things a good counting method should do, then proved that with three or more candidates they cannot all hold at once. In plain terms, the conditions are: {#ch6.p1}

{compact=1}
- **Unrestricted preferences**: each person may rank the options in any order. (Chapter 3 gave this up: if everyone is on one line, majority voting works fine.) {#ch6.li1}
- **Unanimity**: if everyone prefers X to Y, the result should also rank X above Y. {#ch6.li2}
- **Independence of irrelevant alternatives**: whether X or Y ranks higher depends only on how people compare X and Y. (In Chapter 2, plurality and instant runoff gave this up, and so did the Borda count.) {#ch6.li3}
- **No dictator**: the result must not always follow one particular person's ranking. {#ch6.li4}
- **A complete ranking with no cycles**. (In Chapter 4, head-to-head voting gave this up: when majorities go in circles, it cannot produce a ranking.) {#ch6.li5}

So the more accurate question to ask about “which rule is fair” is: **which requirement are you willing to give up?** With only two candidates, the problem disappears. May proved in 1952 that simple majority is the only rule that does three things at once: it treats every voter the same; it treats both candidates the same; and when someone's vote moves toward a candidate, the result can only move that candidate's way, so a tie becomes a win for them. The trouble starts with the third candidate. {#ch6.p2}

There is one way out: change the ballot itself. Arrow's theorem covers only rankings. If each voter says not just “who comes first” but “which ones I can accept” (**approval voting**), or gives each candidate a score (**score voting**), the theorem's premises no longer hold. {#ch6.p3}
:::

::: prose ch6-3
### Approval voting: who you can accept {#ch6.model.title}

Each voter approves every candidate close enough to them (the nearest one is always approved). The circles show how near counts as acceptable. Drag this distance to see how the candidate with the most approvals changes. The candidates are still the four from the previous two chapters. {#ch6.model.how .how i18n=text}
:::

::: strings
ch6.model.aria: Approval voting: the acceptable range around each candidate
ch6.r: How near counts as acceptable
:::

::: prose ch6-4
When the distance is small, each person approves almost only their nearest candidate, so approval voting reverts to plurality and B wins. When the distance widens to about 0.20, C overtakes with more approvals and stays in front from then on. More input is collected, but the extra information raises a new problem: **the threshold of “acceptable” is set by each person**. Where the threshold sits changes the result, so it becomes something people can play strategically. Score voting is the same: clever voters push their scores to the extremes. {#ch6.after1}

Arrow's theorem is often read as “democracy is impossible.” What it actually says is much narrower: no counting method can keep all these requirements across every possible set of voters. Every real rule chooses where to give way, and the place it gives way is where it will produce strange results. {#ch6.after2}
:::

::: strings
ch6.t.count: {c}: approved by {n} people
ch6.say: The most approvals go to <em>{w}</em> ({n} people approve). The same voters in Chapter 1: plurality picks {p}, the Borda count picks {b}, and head-to-head picks {c}.
:::

::: prose ch7
07 {#ch7.num .num tag=div i18n=text}
:::

## Seat allocation: one more seat, one fewer {#ch7.title}

::: prose ch7-2
Dividing seats by population always runs into fractions. How you handle fractions is also a counting method. {#ch7.law .law i18n=text}

Elections are not only about choosing people. How many seats a legislature has must be divided among regions by population. A state with 2.56% of the national population, in a 300-seat legislature, should get 7.67 seats by proportion. No one can be 0.67 of a legislator, so the numbers must be rounded, and the rounded totals across all regions must add up to exactly 300. {#ch7.p1}

The most natural method is the **largest remainder method** (called the Hamilton method in the US): each state first takes its whole-number part, and the remaining seats go to the largest fractional parts. In the second half of the 19th century, this is how the US House of Representatives was apportioned. {#ch7.p2}
:::

::: prose ch7-3
### The 1880 census, 38 states {#ch7.model.title}

Drag the total number of seats. The bars show each state's fractional share of its entitlement, sorted from largest to smallest; states to the left of the white line get one extra seat. Each extra seat in the total raises every state's entitlement in proportion to population, and larger states rise faster. Switch to the Huntington–Hill method to compare. {#ch7.model.how .how i18n=text}
:::

::: strings
ch7.m.ham: Largest remainder
ch7.m.hh: Huntington–Hill
ch7.model.aria: States sorted by the fractional part of their entitlement, and the line where an extra seat is awarded
ch7.h: Total seats in the House
:::

::: prose ch7-4
After the 1880 census, C. W. Seaton, chief clerk of the Census Office, computed every apportionment from 275 to 350 seats and found that at a total of 299 Alabama had 8 seats, but at 300 it had only 7, while Texas and Illinois each gained one. Set the slider to 300 to see it: Alabama's entitlement rises from 7.646 to 7.671, Texas's from 9.640 to 9.672, and Illinois's from 18.640 to 18.70. The fractional parts of the last two states pass Alabama's. This came to be called the **Alabama paradox**. {#ch7.after1}

Recomputed from the same population table (this is the page's own calculation, not something in the historical record), the largest remainder method produces such cases four times between 275 and 350 seats; Alabama is just the one that was remembered. Today the US uses the Huntington–Hill method, adopted in 1941, which cannot produce the Alabama paradox. But it has its own cost. Balinski and Young (1982) proved that with four or more states, no apportionment method can do both of these: always keep each state's seats between its entitlement rounded down and rounded up; and never let a state whose population grows faster than another's lose a seat to it. Huntington–Hill keeps the second and gives up the first. You can think of this as the seat-allocation version of Arrow's theorem. Seats can’t be cut. For sharing out other things that can’t be cut, see [[how-to-split-things-fairly#ch4|How to Split Things Fairly, chapter 4]]. {#ch7.after2}

What the record establishes: Seaton found Alabama with 8 seats at 299 and 7 at 300, Texas and Illinois each gaining one, and the entitlements of those three states. The full table is this page's reconstruction: the populations of the 38 states from Table I of the 1880 census (49,371,340 in total), with Nevada (entitled to 0.38) first given the one seat the Constitution guarantees, and the rest shared by largest remainders. Computed this way, the seats and entitlements match the record. I could not find Seaton's original worksheets, and the result is fragile: at 300 seats Alabama's fractional part is only 0.0006 below Texas's, and if Nevada's seat is not set aside first, the same table lets Alabama keep its eighth seat at 300. {#ch7.limit .take}
:::

::: strings
ch7.axis: ↑ Fractional part (largest first)
ch7.cut: Gets an extra seat
ch7.t.state: {s}: entitled to {q}, seats {n}
ch7.t.lost: Loses a seat compared with {h} seats: {list}
ch7.t.nolost: No state has fewer seats than at {h} seats
ch7.t.list: Between 275 and 350 seats, cases where the total rises by one but a state loses one: {list}
ch7.t.listnone: Between 275 and 350 seats, this method never once made a state lose a seat as the total grew
ch7.t.item: {s} at {a} → {b} seats
ch7.say.lost: As the total rises from {h0} to {h1}, <em>{s} actually loses a seat</em>. Its entitlement rises from {q0} to {q1}, but the fractional parts of larger states rise faster and overtake it from behind.
ch7.say.ok: As the total rises from {h0} to {h1}, no state loses a seat.
ch7.say.hh: The Huntington–Hill method first gives each state one seat, then hands out the remaining seats one at a time to the states for which an extra seat is worth the most. So when a seat is added, only one state gains, and no state loses.
ch7.state.AL: Alabama
ch7.state.TX: Texas
ch7.state.IL: Illinois
ch7.state.FL: Florida
ch7.state.GA: Georgia
ch7.state.ME: Maine
ch7.state.NY: New York
ch7.state.PA: Pennsylvania
ch7.state.NV: Nevada
:::

::: prose ch8
08 {#ch8.num .num tag=div i18n=text}
:::

## Drawing district lines {#ch8.title}

::: prose ch8-2
Keep the voters the same and change only the district boundaries, and seats can move from one side to the other. {#ch8.law .law i18n=text}

In many places, voters are divided into districts, each electing one representative. The lines are drawn by people. The person drawing them doesn't have to change a single ballot; they only decide who is grouped with whom. {#ch8.p1}

Two techniques are enough: **packing** the opponent's voters into a few districts, where they win by huge margins and the surplus votes are wasted; or **cracking** them across many districts, where they come up just short everywhere. {#ch8.p2}
:::

::: prose ch8-3
### 81 voters, nine districts {#ch8.model.title}

Gold, 35 people; cyan, 46 people; their positions are fixed. Each district has 9 people, and its background shows the color that wins it. First try one of the ready-made maps. Then pick a district number and click or drag over the grid to assign cells to it (a district counts only if its 9 cells are connected). {#ch8.model.how .how i18n=text}

Ready-made maps {#ch8.preset .meta i18n=text}
:::

::: strings
ch8.canvas: District map. Move the cursor with the arrow keys; press Space or Enter to assign the cell under the cursor to the selected district.
:::

::: prose ch8-4
Choose a district to paint {#ch8.paint .meta i18n=text}
:::

::: prose ch8-5
The same 81 people, under five maps, give gold between 1 and 6 seats. In proportion to votes, they should have about 4 seats. The “crack gold” map squeezes gold into one district of nine all-gold votes, and spreads the remaining gold voters around so that every other district falls short of 5 votes. {#ch8.after1}

The **efficiency gap** (proposed by Stephanopoulos and McGhee) is one measure of this: all votes of the losing side count as “wasted,” votes of the winning side beyond half also count as wasted, and the difference between the two sides' wasted votes is divided by total votes. Under “crack gold” it is 25.3%, against gold; under “crack cyan” it is −30.2%, against cyan. In the US this kind of map is called a gerrymander, after a salamander-shaped district map from Massachusetts in 1812. {#ch8.after2}

The efficiency gap has blind spots too. With two parties and equal-sized districts, it works out to exactly twice the share of the vote above one half, minus the share of seats above one half, so a fairly proportional result can still produce a sizable reading. No single number can prove a map is fair on its own. In this grid the voters are fixed and everyone votes; in reality, districts must also have equal populations, respect administrative boundaries, and keep communities together. {#ch8.limit .take}
:::

::: strings
ch8.model.aria: A 9 by 9 grid of voters and nine districts
ch8.p.blocks: 3 × 3 blocks
ch8.p.rows: Horizontal strips
ch8.p.cols: Vertical strips
ch8.p.crackGold: Crack gold
ch8.p.crackCyan: Crack cyan
ch8.paint.k: District {k}
ch8.t.seats: Seats: gold {g} · cyan {c}
ch8.t.votes: Votes: gold {g}%
ch8.t.eg: Efficiency gap: {e}
ch8.t.eg.gold: {e}% against gold
ch8.t.eg.cyan: {e}% against cyan
ch8.t.eg.zero: 0%
ch8.t.invalid: Map not finished: {why}
ch8.why.size: Some districts are not 9 cells
ch8.why.cont: District {list} is not connected
ch8.compare: "Gold's seats under the five ready-made maps, same voters: "
ch8.compare.item: {name} {n}
ch8.say: Gold gets {pct}% of the vote and wins <em>{g} of 9 seats</em>. {extra}
ch8.say.packed: Gold wins {n} votes in one district, and the surplus votes are wasted.
ch8.say.even: ""
:::

::: prose ch9
09 {#ch9.num .num tag=div i18n=text}
:::

## When the crowd is right {#ch9.title}

::: prose ch9-2
If each person is a little better than a coin flip, and each judges independently, the majority will be far more reliable than any one of them. Both “ifs” are essential. {#ch9.law .law i18n=text}

The previous eight chapters asked how to combine different preferences. Another kind of vote asks a question that has a right or wrong answer: is the defendant guilty, is this bridge safe? Here the vote is pooling judgments. {#ch9.p1}

In the same book where he described majority cycles (1785), Condorcet proved something else: if each juror judges independently and the probability p that each one is right is greater than one half, then the more jurors there are, the closer the majority's chance of being right gets to 100%. This is **Condorcet's jury theorem**. It is the mathematics of coin flipping, and <a href="../../../probability/basics/binomial-normal/#step5">the binomial distribution</a> page explains how to calculate it. {#ch9.p2}
:::

::: prose ch9-3
### The probability the majority is right {#ch9.model.title}

Drag each person's chance of being right (p), the share who copy a leader, and the number of people. The curve shows how the majority's chance of being right changes with group size (computed exactly); the gray line is the reference with no copying. “Copying” means that before voting, a person looks at how an opinion leader votes and does the same. The leader's own chance of being right is also p. {#ch9.model.how .how i18n=text}
:::

::: strings
ch9.model.aria: Curve of the majority's chance of being right as the group size changes
ch9.p: Each person's chance of being right, p
ch9.c: Share who copy the leader
ch9.n: Number of people
:::

::: prose ch9-4
When each person is 60% right, a majority of 11 is right about 75% of the time, and a majority of 101 about 98%. But if each person is only 45% right, a majority of 101 is right only about 16% of the time, and of 301 about 4%. It is the same theorem, magnifying judgments slightly worse than a coin flip into near-certain error. {#ch9.after1}

Copying is more troubling. When each person is 60% right, once more than one-sixth of the group copies the leader (1 − 1/(2 × 0.6) ≈ 17%), adding more people only pushes the majority's chance of being right toward 60%, the leader's own level. The wisdom of crowds comes from independent errors canceling out. When everyone copies the same answer, the errors no longer cancel. For what happens when people estimate a number instead of voting right or wrong, see [[when-crowds-are-wise#ch4|The Wisdom of Crowds, chapter 4]]. {#ch9.after2}

In the model, everyone has the same p, and everyone who copies copies the same one person. Real correlations are more complicated. This is also why many settings that need a collective judgment have people write down their views on their own before discussing them. How many votes a jury needs to convict also changes which mistake it makes; see [[how-courts-decide#ch7|How Courts Decide, chapter 7]]. {#ch9.limit .take}
:::

::: strings
ch9.axisx: Number of people →
ch9.axisy: ↑ Probability the majority is right
ch9.t.now: Majority of {n} right: {v}%
ch9.t.one: One person right: {p}%
ch9.t.lim: Infinitely many: {v}%
ch9.say.up: Each person is only a little better than a coin flip ({p}%), yet a majority of {n} is right <em>{v}%</em> of the time.
ch9.say.down: Each person is worse than a coin flip ({p}%). The more people there are, the more <em>surely the majority is wrong</em>: with {n} people, the majority is right only {v}% of the time.
ch9.say.copy: {c}% of people copy the leader. In a large group, the majority follows the opinion leader, and its chance of being right tends toward <em>{lim}%</em>, which is exactly the leader's own skill. The majority is no smarter and no dumber than the person it copies.
ch9.say.coin: Each person is exactly a coin flip (50%), and no matter how many there are, it stays at 50%.
:::

::: prose ch10
10 {#ch10.num .num tag=div i18n=text}
:::

## How to read “this system is fair” {#ch10.title}

::: prose ch10-2
“Fair” is not a property of a rule but a checklist: which requirements it keeps, which it gives up, and whether the one it gives up causes trouble in the cases you care about. {#ch10.law .law i18n=text}

Back to the opening question. The same preferences can produce different winners because each counting method answers a slightly different question: who is ranked first by the most people (plurality), who ranks highest on average across everyone's rankings (the Borda count), who can beat everyone else one-on-one (head-to-head). Is there a rule that is fair in itself? With only two options, yes: simple majority. With three or more, the theorems of Arrow, Gibbard–Satterthwaite, and Balinski–Young tell us from three directions that no rule can keep all the reasonable requirements at once. {#ch10.p1}

So the next time you hear “this system is the fairest” or “that result is unfair,” you can ask these questions: {#ch10.p2}

{compact=1}
- **Which kind of fairness is meant?** The winner most people like best? A winner nobody strongly opposes? Seats and votes in proportion? Each is a reasonable notion of fairness, and they conflict with one another. {#ch10.li1}
- **What does it give up?** Can it be swayed by a spoiler (Chapter 2)? What happens when majorities go in circles (Chapter 4)? Does it reward changing ballots (Chapter 5)? {#ch10.li2}
- **With this group of voters, would a different counting method change the result?** If all five methods pick the same person, arguing about the rule matters little. If they split, the rule is part of the result. {#ch10.li3}
- **Has what happens before the count been taken into account?** How seats are divided (Chapter 7), how districts are drawn (Chapter 8), whether voters judge independently (Chapter 9). {#ch10.li4}
- **Were the rules set before knowing the outcome, or after?** Choosing rules while you don't know which side you will be on is one convincing approach; the <a href="../../../psychology/ethics/veil-of-ignorance/#step0">veil of ignorance</a> page covers this line of thinking. {#ch10.li5}
:::

::: prose ch10-3
Social choice theory cannot give a perfect rule. What it gives is a manual: under which conditions each rule produces which strange outcomes. Those who choose a rule and know this manual are more honest than those who pretend a perfect rule exists. {#ch10.p3}
:::

::: prose ch10-4
Related pages: <a href="../../../math/applied/game-theory/#step2">Game Theory · Look at the Other Choice First</a> · <a href="../../../math/applied/mechanism-design/#s0">Mechanism Design &amp; Auctions · How Bids Change Outcomes</a> · <a href="../../../math/applied/auction-basics/#step1">Vickrey Auction Explained: Second-Price vs First-Price Bids</a> · <a href="../../../math/applied/prisoners-dilemma/">The Prisoner’s Dilemma &amp; Evolutionary Games · How Cooperation Survives</a> · <a href="../../../psychology/ethics/veil-of-ignorance/#step0">The Veil of Ignorance · Choosing a Society Before You Know Who You Will Be</a> {#ch10.more .take style="margin-top:1.6em"}
:::

::: prose footer
Models in this essay: five counting rules (plurality, two-round runoff, instant runoff, Borda count, Condorcet head-to-head), one- and two-dimensional spatial voting models, strategic withdrawal (Duverger), the median voter and winning sets (Black, McKelvey), cycle probabilities under impartial culture (Guilbaud), a search for group manipulation (Gibbard–Satterthwaite), approval voting, the largest remainder and Huntington–Hill methods, districts and the efficiency gap, and Condorcet's jury theorem with herding. All are simplified teaching models. {#footer.models i18n=text}

The sources for the historical numbers (state populations in 1880, the entitlements behind the Alabama paradox, the years of each theorem) are recorded in BRIEF.md in this directory. {#footer.sources i18n=text}

This page was written by Claude Code (AI). {#footer.ai i18n=text}
:::

::: strings
cand.handle: Candidate {c}, at position ({x}, {y}). Use the arrow keys to move; hold Shift to move faster.
plane.axisX: Position on issue one →
plane.axisY: ↑ Position on issue two
rule.plurality: Plurality
rule.runoff: Runoff
rule.irv: Instant runoff
rule.borda: Borda count
rule.condorcet: Head-to-head
rule.none: None
sep: ", "
gt: " > "
:::

---
lang: en
title: How Small Choices Become Big Patterns · A Hands-on Essay
desc: Nobody wants segregation, a stampede or an overnight hit, so why do they happen anyway? Starting from people who only look at the few people around them: Schelling's segregation model, Granovetter's thresholds and avalanches, the small world of six degrees, hubs grown by the rich getting richer, why your friends have more friends than you, and how things spread on a network, with eight hands-on models, ending with social-network experiments run on tens of millions of people.
---

::: strings
nav.back: ← Index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.n: {v} people
u.r: {v} rounds
u.x: {v}×
u.k: {v} friends
u.steps: {v} steps
u.of: ranked {a} to {b}
ui.seed: New batch
ui.run: Start moving
ui.pause: Pause
ui.reset: Reset
:::

# How Small Choices Become Big Patterns {#hero}

::: strings
kicker: Society · Networks · A hands-on essay
:::

Nobody wants segregation, a stampede or an overnight hit.<br>Each person takes only a small step. Why do these things still happen? {.sub}

In one city, every family just doesn't want to be the only outsider in its building, yet a few years later whole blocks have split into two colours. In a crowd of a hundred, nobody wants trouble, yet the square suddenly erupts. A song goes viral in one world and goes unnoticed in another that is almost identical. **What individuals want and what the group ends up doing can be very far apart.** This essay uses eight hands-on models to explain why. Chapters 1–2 ask what follows when "each person looks at the people around them": Schelling's segregation model and Granovetter's threshold model. Chapters 3–5 look at the shape of the network of connections itself: why six steps can reach anyone, why a few people are connected to most others, and why your friends have more friends than you do on average. Chapter 6 asks how things spread across this network, and why viruses and new habits travel differently. Chapter 7 is the frontier: researchers have already run experiments on tens of millions of people, and the results are more cautious than you might expect. {.lead}

This essay was written by AI. Each model is a small toy: a few thousand people, one rule, numbers computed by the code on the page, and fixed random seeds. The sources for the literature and experiments are listed at the end. Each chapter closes with a paragraph on what its model leaves out. Segregation, elections and platform algorithms are contested topics. Here we only say what the models imply and what the experiments measured, and we do not take a side. {.note}

## A slight preference is enough to split the city in two {#ch1}

::: strings
toc: Schelling's segregation model
:::

Each person only asks that 30% of their neighbours be like them, and nobody wants segregation. But if everyone moves on their own, the city still splits into two large areas. Mild individual preferences, through repeated small adjustments, amplify into a strong collective pattern. {.law}

Around 1969, economist Thomas Schelling began working through this by hand on a checkerboard. In 1971 he published it in the first volume of the *Journal of Mathematical Sociology*: two kinds of people placed at random on a 13 × 16 grid, with about three in ten squares left empty (he suggested readers try it themselves with a roll of copper pennies and a roll of silver nickels). His basic rule was this. If fewer than half of a person's neighbours in the eight surrounding squares share their colour, the person is "unhappy" and moves to the nearest empty square where they would be happy. Moving them one at a time, after a few rounds the board showed large patches of copper and large patches of silver. He also tried milder demands: on that small board, asking for one third of neighbours alike gave only "slight" segregation, while asking for one half gave "striking" segregation. The model later became one of the most cited in the social sciences. Later researchers ran it by computer on larger grids and found that in such versions a demand of around 30% already produces clear separate areas; the model below is one such version.

The key to the model is that **each person only looks at those nearby**. Nobody sees the whole board, and nobody wants a "copper district" or a "silver district". When one person moves, the proportion of same-colour neighbours changes for both the old and the new location. In the old building one more person of the same colour has left, which may make others there unhappy. In the new building there is one more person of the other colour, which may make someone there unhappy too. One move leads to the next.

::: diagram dg-sort keys=dg.sort
cap: Figure 1. A person's "neighbourhood" is the eight squares around them. The person in the middle has 6 households around them: 2 share his colour, which is one third. If he requires at least 30% same-colour neighbours, he is exactly satisfied. His own staying or leaving also changes the proportions for everyone around him. Illustration.
aria: Diagram: a three-by-three grid with one person in the centre, two same-colour neighbours, four other-colour neighbours and two empty squares
me: Him
same: Same colour 2
other: Other colour 4
empty: Empty 2
rule: Same colour ÷ households = 2 ÷ 6 ≈ 33%
:::

::: lab ch1-model
model.title: A 40 × 40 city
model.how: Drag "how many same-colour neighbours are needed" and press "Start moving". In each round, every unhappy person moves in random order to an empty spot where they are happy. Watch the curve on the right: the average share of same-colour neighbours starts at one half and rises to where it ends up.
ctl.tol: How many same-colour neighbours are needed
cv.aria: A 40 by 40 grid with cyan and gold residents and dark empty squares; beside it a curve showing the average share of same-colour neighbours over rounds
cv.like: Average share of same-colour neighbours
cv.round: Rounds
read.like: Average share of same-colour neighbours
read.un: Still unhappy
read.rd: Have moved
say.mix: The start is random: on average, each person has half of their neighbours of the same colour. Requiring {tol} same colour leaves {un} people unhappy. Press "Start moving".
say.run: Round {r}: the average share of same-colour neighbours is <em>{like}</em>, and {un} are still unhappy.
say.done: After {r} rounds nobody wants to move. Each person only requires {tol} same colour, yet on average <em>{like}</em> of their neighbours are the same colour as them.
say.stuck: After {r} rounds, {un} people still cannot find a happy spot, so the city keeps moving.
:::

With the default settings, the city is half copper and half silver with one tenth of the squares empty, and each person requires at least 30% of their neighbours to match. In other words, everyone can accept being in the minority in their building. At random, the average share of same-colour neighbours is {=ch1.start}. After {=ch1.rounds} rounds nobody wants to move, and the average share of same-colour neighbours is then {=ch1.like}. With five different random seeds, the results all fall between {=ch1.lo} and {=ch1.hi}. Lower the requirement to 25% and the end result is {=ch1.l25}. Raise it to 50% and the end result is {=ch1.l50}. The relationship between preference and result is not linear: going from 25% to 30% jumps the result from {=ch1.l25} to {=ch1.like}. The reason is that a full neighbourhood has only 8 neighbours. A 25% requirement means at least 2 same-colour neighbours, while 30% means at least 3. When the threshold crosses a whole number, unhappy people appear in large clusters.

This is what Schelling wanted to show: **inferring motives from outcomes is easy to get wrong.** Seeing a city split into two halves, one would assume its residents strongly want segregation. The model says mild preferences are enough. The reverse also holds: someone who requires "at least 30% same colour" does not lose out themselves, yet when they move away, the effect on their former neighbours is not borne by them. This is an [[externalities#step3|externality]]. The model's implication is that under this "everyone moves on their own" rule, even when each person has only a small preference, individual good intentions alone are not enough to make the pattern disappear. Whether and how society should respond is a question of public choice, and it is not answered by the model.

Residential patterns also connect to politics. When people cluster by preference, voters are already concentrated on the map, which makes the drawing of electoral boundaries especially important. The same votes can yield very different numbers of seats depending on how the districts are drawn. See the districting discussion in [[same-votes-different-winner#ch8|Same Ballots, Different Winner, chapter 8]]. Schelling's model is also one of the simplest [[game-theory#step0|games]]: each person best-responds to their own situation, and the system settles into a state that nobody wants to move from, yet nobody chose that state.

In real cities, segregation has many causes beyond preference: income gaps, house prices, historical lending discrimination and law matter far more than "wanting to live among one's own kind". The model only shows that "preference alone is enough to produce segregation". It does not show that real-world segregation is caused by preference. The model also has no house prices, moving is free, and empty squares are everywhere. The two groups are equal in size, while in a real city a minority group would feel the effects much more strongly. Plants do something similar: new buds only avoid their neighbours, and the flower head comes out in spirals; see [[is-the-golden-ratio-real#ch6|Golden Ratio and Fibonacci Sequence in Nature, chapter 6]]. {.take}

## How many must go first before I follow: thresholds and cascades {#ch2}

::: strings
toc: Thresholds and cascades
:::

Each person has a number in mind: how many others must act before I act. How many people in a group end up moving is not determined by the average level of "boldness". It is determined by how these numbers are arranged. Remove one person and the whole avalanche may stop at the first step. {.law}

In 1978, sociologist Mark Granovetter wanted to explain an unsettling phenomenon: two groups that look almost the same, where one erupts and the other does nothing. He imagined a square with 100 people, each with a "threshold". A person with threshold 0 acts first no matter what anyone else does. A person with threshold 1 joins as soon as they see one person act. A person with threshold 10 needs to see ten people act.

Consider an extreme example first. Suppose the 100 people have thresholds exactly 0, 1, 2, and so on up to 99, one each. The person with threshold 0 acts, so the person with threshold 1 joins, so the person with threshold 2 joins, and so on, one after another, until all {=ch2.full} people are swept in. Now change just one person: swap the threshold-1 person for a threshold-2 person. The threshold-0 person acts, looks around, and sees only themselves. Nobody has threshold 1, so everything stops at {=ch2.one} person. The next day's news would say the first crowd were "rioters", and the second were "one oddball and ninety-nine law-abiding citizens". Yet the two groups differ by only one person, and by only a tiny amount.

::: diagram dg-thresh keys=dg.thresh
cap: Figure 2. Thresholds work like a row of dominoes. In the top row the thresholds are 0, 1, 2, 3 and so on, and each fallen piece is just enough to knock over the next. In the bottom row the threshold-1 piece is replaced by a 2. When the first piece falls, nothing after it can reach far enough, so the avalanche stops at the first step. Illustration.
aria: Diagram: two rows of dominoes; in the top row thresholds 0, 1, 2, 3, 4 fall one after another; in the bottom row thresholds 0, 2, 2, 3, 4 and only the first falls
top: Thresholds 0, 1, 2, 3 …… all fall
bot: Thresholds 0, 2, 2, 3 …… stops at 1 person
lab: Threshold
:::

More generally, draw the distribution of thresholds as a cumulative curve F(x): the number of people whose threshold is at most x. Start with 0 people. The number who join in the next round is F(current number of people). The round after that is F(that number), and so on, until the curve first meets the diagonal. This step-by-step path is called a "cobweb diagram", and the meeting point is where the group comes to rest.

::: lab ch2-model
model.title: A hundred people's thresholds, and where they come to rest
model.how: Look at two tidy examples first, then choose "normal distribution": thresholds average μ and spread out by σ. Drag σ and watch when the curve stops touching the diagonal. The result jumps from a few people to almost everyone.
ctl.mode: How thresholds are distributed
ctl.uni: One each from 0 to 99
ctl.brk: Replace threshold 1 with 2
ctl.nrm: Normal distribution
ctl.mu: Average threshold μ
ctl.sd: Spread σ
cv.aria: The horizontal axis is the number of people who have already joined, the vertical axis is the number who will join next round; the gold curve is the cumulative distribution of thresholds, grey is the diagonal, and the cyan zigzag is the cobweb round by round
cv.x: People who have already joined
cv.y: People who will join next round
read.fin: People who finally join
read.rd: Rounds taken
read.crit: Critical σ for this μ
say.full: Each person pushes exactly the next one, so all one hundred are drawn in, taking {r} rounds.
say.one: Only one threshold is different, and the avalanche stops at the very first person.
say.small: The curve meets the diagonal early, and in the end only <em>{n}</em> people join. Once σ grows beyond {c}, the result jumps to almost everyone.
say.big: The curve stays above the diagonal, and in the end <em>{n}</em> people join. When σ is less than {c}, the same average threshold gets only a few people to join.
:::

Granovetter worked through this example himself: 100 people, average threshold 25, spread normally. With a small spread (small σ), almost nobody has a low enough threshold to start, and only a handful join. With a larger spread, enough "radicals" start, and the people behind them join layer by layer. Using the model on this page, the critical point is at σ ≈ {=ch2.crit}. At σ = 12, only {=ch2.s12} people end up joining. At σ = 12.3, it is {=ch2.s123}. The average level of boldness hasn't changed at all, yet the result jumps from "a few people" to "everyone". **Group behaviour is not the behaviour of an average person multiplied a hundred times.**

The threshold model explains many "suddenly" moments. Adoption curves for new products and new habits are often S-shaped: slow at first, then spreading rapidly past some point, and finally saturating. This has the same shape as the [[logistic-growth#step2|logistic curve]] of population growth. A platform first needs to gather a critical mass of users before later people find it worth joining. This is [[why-a-few-firms-win#ch5|network effects and critical mass]]. Once everyone uses the same thing, switching away becomes very costly. See [[why-a-few-firms-win#ch6|lock-in in chapter 6]] of the same article. Bank runs are also threshold problems. Each depositor estimates "how many others will withdraw". The more people withdraw, the more those who remain want to withdraw too, and two equilibria are possible. See [[why-banks-run#ch4|chapter 4 of Why Banks Run]]. Elections have it too: everyone believes the third party cannot win, so nobody votes for it, so it really cannot win. This is the expectation coordination behind [[same-votes-different-winner#ch2|Duverger's tendency]].

It is important to distinguish two kinds of "following others". In the threshold model, people follow because others' actions directly change their own situation. A person who causes trouble risks being arrested, but when a hundred do it, the police cannot arrest them all. Software everyone uses is more useful. The other kind is the **information cascade**. What earlier people do reveals what they know. Later people rationally trust those before them and give up their own private information, so a whole chain of people follows the same mistake. See [[why-markets-go-mad#ch5|chapter 5 of How Long Can a Price Stay Wrong?]]. The two look alike from the outside, but the mechanisms differ, and so do the remedies. An information cascade can be interrupted by publishing more information, while a threshold cascade requires changing incentives. The other kind of loop, in which prices and beliefs push each other, is called [[why-markets-go-mad#ch9|reflexivity]]. Threshold problems are also not the [[prisoners-dilemma#step3|prisoner's dilemma]]. In the prisoner's dilemma each person has an incentive to defect. In a threshold problem each person only wants to match others. It is a coordination problem with several possible outcomes, and where it settles depends on how it starts.

The model assumes that everyone sees everyone else and only counts numbers without caring who they are. Real people see only the few around them, and friends count for more than strangers. This is the network that the following chapters add. The thresholds themselves are not fixed either: police and weather can change them. For a case from history, when a growing queue for office turns into revolt, see [[why-dynasties-cycle#ch4|Why Did Chinese Dynasties Rise and Fall?, chapter 4]]. For whether people find a new product on their own or follow others, see [[why-inventions-spread-slowly#ch2|The Technology Adoption Curve, chapter 2]]. For why nobody saw 1789 coming, see [[what-caused-the-french-revolution#ch8|What Caused the French Revolution?, chapter 8]]. For how many drivers must change sides before the rest follow, when the neighbours drive on the other side, see [[why-some-countries-drive-on-the-left#ch8|Why Do Some Countries Drive on the Left?, chapter 8]]. {.take}

## Six people to anyone {#ch3}

::: strings
toc: Small-world networks
:::

Human networks have two properties that seem to contradict each other. Your friends mostly know each other (they cluster), yet any two people are only a few steps apart (the distance is short). Add a very small number of "distant ties" to a clustered network and the distances shrink dramatically while the clustering barely changes. This is called a small world. {.law}

In 1967, psychologist Stanley Milgram ran an experiment: nearly three hundred people in Nebraska and the Boston area were asked to pass a letter to a stockbroker near Boston. The rule was that they could only send it to someone they knew personally and who they thought was more likely to know the target. In the 1969 paper by Milgram and Travers, 64 of 296 letter chains reached the target, and the chains that arrived went through 5.2 intermediaries on average, or about six steps. The phrase "six degrees of separation" spread from there.

First, consider why this is surprising. Your friends mostly live nearby, work in the same place and know each other. Sociologists call this **clustering**: the probability that two of your friends are friends with each other is high. If everyone only knew the people around them, the network would be like a ring of people holding hands, and it would take many steps to get from one side to the other. A completely random network is not like human society either. In a random network the distances are short, but the chance that your two friends know each other is negligible.

::: diagram dg-ring keys=dg.ring
cap: Figure 3. Left: each person is connected only to the nearest few on either side. Friends know each other, but getting from one side to the other takes many steps. Right: by swapping one or two links for "distant acquaintances", a single shortcut halves the distances between many people, while most people's close-knit groups stay the same. Illustration.
aria: Diagram: two rings of nodes; the left has only links between neighbours, the right has an extra shortcut link across the centre
ring: Only near neighbours
short: Add one shortcut
far: Distant acquaintance
:::

In 1998, Duncan Watts and Steven Strogatz published a simple model in *Nature*. Arrange n people in a circle, with each person connected to the nearest k/2 people on either side. Then go through each link in turn and, with probability p, reconnect its far end to a randomly chosen person. At p = 0 you have a regular ring; at p = 1 you get something close to a completely random network. They measured two things: the average number of steps (the shortest-path length L; see [[shortest-path#step1|shortest paths]] and the breadth-first search in [[graph-algorithms#step1|graph algorithms]]), and the proportion of friends who know each other (the clustering coefficient C).

::: lab ch3-model
model.title: A ring of 400 people, with a few links rewired
model.how: Drag the rewiring share p (logarithmic scale). On the left is the network: grey lines are near-neighbour links, and gold lines are the distant links created by rewiring. The two curves on the right show L and C relative to the ring (each p averaged over 3 networks). The readouts below only describe the network on the left. Find the range where L has already dropped while C is still barely moving.
ctl.p: Rewiring share p
cv.aria: On the left, a ring of 400 points and the links between them; on the right, two curves against p: average distance and clustering coefficient, both relative to their values at p = 0
cv.L: Average distance L / L(0)
cv.C: Clustering C / C(0)
cv.p: Rewiring share p
read.L: Average number of steps
read.C: Proportion of friends who know each other
read.Lr: Distance remaining
read.Cr: Clustering remaining
say.ring: Still nearly a ring: friends mostly know each other, but the average trip from one side to the other takes {L} steps.
say.small: Small world: with only {p} of links rewired, the average distance has already dropped to <em>{lr}</em> of the ring's, while clustering is still <em>{cr}</em>.
say.random: Close to a random network: distances are short, but the proportion of friends who know each other has fallen to just {cr}, so it no longer looks like human relationships.
:::

For a ring of 400 people with 6 near neighbours each, the average number of steps is {=ch3.L0}, and the proportion of friends who know each other is {=ch3.C0} (which equals the formula 3(k−2)/4(k−1)). Rewire only 1% of links and the average distance drops to {=ch3.l01} of the ring's, while clustering is still {=ch3.c01}. Rewire 10%, and the distance drops to {=ch3.l10}, with clustering still at {=ch3.c10}. **A few distant links do most of the work.** Each shortcut does not only shorten the distance between the two people at its ends, but also the distance between the entire circles of friends at each end.

This also explains why "six" is not a surprising number. In a random network, the average distance is roughly ln N ÷ ln k: each step multiplies the number of people you can reach by k. The world has about 8 billion people. If each person has 150 acquaintances, then ln 8 billion ÷ ln 150 ≈ {=ch3.six}. Real networks have clustering, so the figure is a little longer, but as long as there are a few distant ties, the answer is still on the order of a few steps.

In 1973, sociologist Granovetter also proposed a related idea: finding a job or hearing news often depends not on close friends but on "weak ties", acquaintances you do not know well. The reason lies in this chapter's structure. Close friends know each other, so they hear much the same news. Weak ties are often shortcuts to another circle.

The model gives everyone about the same number of friends, which real networks do not do. The next chapter addresses this. Milgram's experiment is open to many criticisms. Most chains broke along the way, and those that arrived may have been biased toward short ones. Large-scale measurements on email and social platforms came later; see chapter 7. For how a few long sea routes carried plague across Europe, see [[what-the-black-death-changed#ch3|The Black Death, chapter 3]]. {.take}

## A few nodes link to most: where hubs come from {#ch4}

::: strings
toc: Hubs and the rich get richer
:::

If new arrivals prefer to connect with people who already have many connections, the network grows a few "hubs" with huge numbers of links: most people have only a few, and a few have hundreds or thousands. The distribution of friend counts then has a long tail, with the mean far above the median. {.law}

Links between web pages, citations between papers and routes between airports all share this structure: most nodes connect to only a few others, and a few connect to vast numbers. In 1999, Albert-László Barabási and Réka Albert proposed a mechanism to explain it: **growth plus preferential attachment**. The network keeps growing, and each new node links to a few existing nodes, with the probability of linking to a given node proportional to that node's existing number of links. Nodes with many links attract new links more easily, so they get even more. This is "the rich get richer". The sociologist Robert Merton had already called this pattern the "Matthew effect" in science in 1968.

::: diagram dg-hub keys=dg.hub
cap: Figure 4. A new node adds two links. An existing node's chance of being chosen is proportional to its number of links: a hub with 5 links is five times as likely to be chosen as a node with 1 link. Over the rounds, the early, well-connected nodes stand out more and more. Illustration.
aria: Diagram: a new node with two dashed lines pointing to a large hub node and a small node; a label beside the hub reads chance multiplied by 5
new: New arrival
hub: Hub: 5 links
small: 1 link
odds: Chance of being chosen ∝ existing links
:::

::: lab ch4-model
model.title: Let a network grow from 3 nodes to 2,000
model.how: Each new node adds 2 links. Drag the "chosen by number of links" share: 1 is pure preferential attachment, and 0 means picking an existing node at random. The chart shows "what share of nodes have at least k links", with both axes logarithmic. The dashed lines are the theoretical curves for the two extremes.
ctl.a: Share chosen by number of links
cv.aria: A log-log chart: the horizontal axis is the number of links, the vertical axis is the share of nodes with at least that many; gold dots are the network that grew in this run, and two dashed lines show the theory for pure preferential attachment and pure random choice
cv.x: Number of links k
cv.y: Share with at least k links
cv.ba: Pure preferential attachment: the tail looks like a power law
cv.uni: Pure random choice: the tail decays quickly
read.max: Most-connected node
read.top: Links held by the top 1% of nodes
read.mean: Average number of links
read.med: Median number of links
say.pa: Chosen by number of links: the largest hub has <em>{max}</em> links, and the top 1% of nodes hold {top} of all links.
say.mix: Partly chosen by number of links: the tail falls between the two extremes, and the largest node has {max} links.
say.uni: Chosen at random: the largest node has only {max} links, and there are no real hubs. Early nodes gain a small advantage, but nothing snowballs.
:::

Both networks have an average number of links of {=ch4.mean} (each new node brings 2 links, and each link counts at both ends). In the network grown by pure preferential attachment, the largest node has {=ch4.maxPA} links, and the top 1% of nodes hold {=ch4.topPA} of all links. In the randomly grown network, the largest node has only {=ch4.maxU} links, and the top 1% hold {=ch4.topU}. In the preferential-attachment network, the median is only {=ch4.medPA}, far below the mean. As with income distributions, a few extremely rich people pull the mean up. See the long-tail mean versus median discussion in [[numbers-lie#c8|Every Number Was True, and the Conclusion Was Still Wrong]]. In theory, the degree distribution of pure preferential attachment in a large network is P(k) = 2m(m+1) / k(k+1)(k+2). The tail falls off as the inverse cube of k, which is a power law. Nodes with only 2 links should make up half, and in this network they make up {=ch4.atMin}. A power-law tail means the variance can be absurdly large. Fat tails in financial returns are the same mathematics; see [[random-walks#ch5|chapter 5 of Random Walks and Brownian Motion]].

The position of hubs matters, and search engines exploit this. A page is important because many important pages link to it. [[pagerank#step2|PageRank]] turns this circular definition into a [[markov-chains#step3|Markov chain]] of a random surfer. The long-run share of time spent on each page in the link network is that page's ranking, and hubs absorb most of that time.

The name "scale-free network" refers to this power-law tail: there is no typical size. The idea was once thought to hold almost everywhere, but it was later tested rigorously. In 2019, Anna Broido and Aaron Clauset used a unified statistical method to examine nearly a thousand real networks and found that strict power laws are rare. Social networks are at most "weakly scale-free", and many networks fit a log-normal distribution just as well or better. Barabási and colleagues responded that the criteria were too strict. Both sides agree that real networks commonly have heavy tails and hubs. The dispute is over whether the tails are strictly power laws and whether preferential attachment is the only mechanism.

In the model, nodes never leave, links never break, and old nodes always keep the advantage. In real networks, new stars can overtake the old (an improved version of the model gives each node a "fitness" value). Links also have costs and limits: no one can have a million real friends. Wealth has a long tail like this at the top, from a different cause; see [[why-the-rich-get-richer#ch6|Wealth Inequality and the Gini Coefficient, chapter 6]]. {.take}

## Your friends have more friends than you {#ch5}

::: strings
toc: The friendship paradox
:::

Pick a person at random, then pick one of their friends. That friend, on average, has more friends than the first person. This is not because you are unpopular. It comes from the sampling method: people with many friends appear on many people's friend lists, so they are more likely to be reached by "sampling by friendship". {.law}

In 1991, sociologist Scott Feld published a short paper titled "Why Your Friends Have More Friends Than You Do." Using friendship data from a high school, he found that most students have fewer friends than the average number of friends their friends have. This sounds as if most people are antisocial, but it is a pure mathematical fact.

Imagine the simplest network: one person has 4 friends, and each of those 4 knows only that one person. Across the five people, the average number of friends is (4 + 1 + 1 + 1 + 1) ÷ 5 = 1.6. But if you ask each person, "How many friends do your friends have?", the four outer people all say "4", and the central person says "1". The four outer people find that their friends are more popular than they are, and they are right.

::: diagram dg-friend keys=dg.friend
cap: Figure 5. A star: the person in the middle has 4 friends, and each person around them has only 1. Averaged over people, the number of friends is 1.6. But if the four outer people look at "how many friends my friends have", every one of them sees the centre's 4. Illustration.
aria: Diagram: a central node connected to four outer nodes; the centre is labelled 4 friends and each outer node is labelled 1 friend
c: 4 friends
l: 1 friend
avg: Averaged over people: 1.6
edge: Following friendships: 2.5
loc: Each person asks friends, then averages: 3.4
:::

In general, when you reach a person by following a random friendship, your chance of reaching someone is proportional to their number of friends k. So the "friend" you reach has, on average, ⟨k²⟩ ÷ ⟨k⟩ friends. This is greater than the average ⟨k⟩ by variance ÷ ⟨k⟩. As long as people's friend counts are not all the same, friends are "more popular", and the more unequal the counts, the larger the gap. In the diagram above, the four friendships have eight endpoints. Four fall on the centre (4 friends each) and four on the outer nodes (1 friend each). Following friendships, the average is (4 × 4 + 4 × 1) ÷ 8 = 2.5. Another method is to have each person first average their friends' friend counts, then average across the five people: (1 + 4 × 4) ÷ 5 = 3.4. The two methods give different numbers, but both are greater than 1.6.

::: lab ch5-model
model.title: Sample a person, then one of their friends
model.how: Using the 2,000-node network from the previous chapter, "sample 20 people". Each time you sample a person, also sample one of their friends. The left column shows the friend counts of the people sampled. The right column shows the friend counts of their friend. The white line is the average of each column. Switch to a network grown by random choice and watch the gap shrink.
ctl.net: Which network
ctl.ba: Network grown by preferential attachment
ctl.uni: Network grown by random choice
ctl.draw: Sample 20 people
cv.aria: Two columns of dots: the left column shows the friend counts of randomly sampled people, the right column shows the friend counts of one friend of each, and the vertical axis is logarithmic
cv.p: Person sampled
cv.f: One of their friends
read.n: Already sampled
read.p: Sampled people average
read.f: Their friends average
read.th: Network-wide average friend count
say.none: Nothing sampled yet. People in this network average {m} friends. If you pick someone at random and then pick one of their friends, that friend averages {th}.
say.some: After sampling {n} people, they average {p} friends and their friends average <em>{f}</em>. {few} of the people in the network have fewer friends than their own friends do on average.
:::

In the 2,000-person network grown by preferential attachment from the previous chapter, each person has {=ch5.mean} friends on average. But the person you reach by following a random friendship has {=ch5.edge} friends on average. If each person averages their friends' friend counts, and then you average across everyone, the result is {=ch5.local}. Overall, {=ch5.fewer} of people have fewer friends than their friends do on average. In the network grown by random choice, where friend counts are more even, the friends'-friend average falls to {=ch5.edgeU}, and the share of people with fewer friends than their friends is {=ch5.fewerU}. The paradox remains, but weaker. **The more unequal the friend counts, the stronger the paradox.**

This has practical uses. During the 2009 H1N1 flu season, Nicholas Christakis and James Fowler at Harvard ran an experiment: they picked a random group of students, then asked each of them to nominate a friend, forming a "friend group". The nominated friends were more central in the network, and the flu reached them earlier than the random group, by about two weeks (13.9 days) by the paper's estimate. They could serve as early-warning sentinels for an outbreak. Vaccines can also use this idea. When vaccine supply is short, rather than vaccinating people at random, one could pick people at random and vaccinate "one of their friends" instead. This is more likely to reach highly connected hubs. Chapter 6's model measures how much this saves. For the share of people needed for herd immunity, see [[body-in-balance#ch9|chapter 9 of How the Body Keeps Things Steady]].

The same bias shows up elsewhere. You may feel that everyone around you is doing better than you, partly because people who post often and have many friends appear more frequently in your feed. This is closely related to [[numbers-lie#c3|survivorship bias]]: the sample was not drawn at random but was filtered by some mechanism.

In the model, friendship is symmetric, and friends either exist or do not. Real people have degrees of closeness, and on platforms a "friend" may be a single follow. The paradox often holds for anything that grows along with friend count: your co-authors have on average more papers than you have, and your friends get colds earlier than you do. {.take}

## How things spread on a network {#ch6}

::: strings
toc: Spreading on networks
:::

Viruses, rumours and new habits all travel along human networks, but the shape of the network changes the threshold for spreading. With the same transmissibility, an outbreak is more likely on a network with hubs, and vaccinating through friends is more efficient. Things that need several friends to "confirm" before they are accepted spread in a different way: they need a clustered network, and distant shortcuts are not much help. {.law}

The most important number in epidemic models is the basic reproduction number R₀: the average number of people one patient infects. When R₀ is above 1 an outbreak grows, and when it is below 1 it dies out. See [[public-health#step0|Public Health]]. That model assumes a "well-mixed" population in which everyone has the same chance of meeting anyone else. Networks make this concrete: a patient can only pass the disease to their friends.

Suppose each patient passes the disease to each friend with probability T (called transmissibility), and then recovers. An infected person was reached by following a friendship, and by the reasoning from the previous chapter, their friend count is on average higher than usual. Excluding the person who infected them, they have (⟨k²⟩ − ⟨k⟩) ÷ ⟨k⟩ friends left to infect. So the reproduction number on a network is R = T × (⟨k²⟩ − ⟨k⟩) ÷ ⟨k⟩, and the threshold for an outbreak is when T exceeds ⟨k⟩ ÷ (⟨k²⟩ − ⟨k⟩). The more unequal the friend counts, the larger ⟨k²⟩ becomes and the lower the threshold. This is really a percolation problem: each friendship is kept with [[probability-frequency#step0|probability]] T, and the question is whether the kept edges form one large connected cluster.

::: lab ch6-model
model.title: Same average friend count, two networks
model.how: Both networks have 2,000 people and an average of 4 friends. Each point is the average of 40 outbreaks. Cyan is the random network (friend counts are about the same), and gold is the preferential-attachment network from chapter 4 (which has hubs). Drag the transmissibility T and watch the final share infected. The dashed vertical lines mark each network's theoretical threshold. Then try vaccination: at random, or "pick people at random and vaccinate one of their friends".
ctl.T: Transmissibility T
ctl.vac: How to vaccinate
ctl.none: None
ctl.rand: At random
ctl.fr: Vaccinate friends
ctl.v: Vaccine coverage
cv.aria: The horizontal axis is transmissibility T, the vertical axis is the final share infected. The cyan curve is the random network and the gold curve is the network with hubs, each with a dashed vertical line for its theoretical threshold; the white vertical line is the current T
cv.x: Transmissibility T
cv.y: Final share infected
cv.er: Random network
cv.ba: Network with hubs
read.er: Infected in random network
read.ba: Infected in network with hubs
read.rer: R in random network
read.rba: R in network with hubs
say.below: The outbreak fizzles on both networks: on average, fewer than 2% are infected.
say.between: It fizzles on the random network, but on the network with hubs <em>{ba}</em> of people are infected.
say.above: It takes off on both networks: {er} on the random network and {ba} on the network with hubs.
say.hubsafe: The network with hubs is held down ({ba}), but on the random network <em>{er}</em> are still infected. On a network with hubs, it matters more whom you vaccinate than how many.
:::

According to the model on this page, the threshold for the random network is T ≈ {=ch6.tcER} (theoretical value 0.25), while for the network with hubs it is only {=ch6.tcBA}. Its hubs have as many as {=ch6.maxBA} connections, while the most connected person in the random network has only {=ch6.maxER}. At T = 0.2, on average only {=ch6.er20} of people are infected in the random network, versus {=ch6.ba20} in the network with hubs. At higher transmissibility, such as T = 0.4, both networks see large outbreaks, at {=ch6.er40} and {=ch6.ba40} respectively. **The shape of the network determines the threshold, not just the size.** In theory, in an infinite pure power-law network (with exponent at most 3, such as one grown by preferential attachment), ⟨k²⟩ diverges and the threshold drops to zero: even the weakest disease can spread.

The arithmetic of vaccination changes too. At T = 0.4, to bring average infection below 2%: on the random network, random vaccination needs {=ch6.vERr} coverage, and vaccinating friends needs {=ch6.vERf}. On the network with hubs, random vaccination needs {=ch6.vBAr}, while vaccinating friends needs only {=ch6.vBAf}. On a network with hubs, random vaccination is wasteful, because most doses go to people with only two or three friends. Vaccinating friends works without knowing who the hubs are, and it still reaches hubs more often. Under "well-mixed" assumptions the required vaccination rate is (1 − 1/R₀) divided by vaccine efficacy; see [[how-vaccines-work#ch6|chapter 6 of How Vaccines Protect You and the People Around You]]. Networks can make this number lower or higher. Contagion in financial systems is also a network problem, only what spreads is losses. When one institution falls, it can drag others down through debt relationships. See [[how-a-crisis-spreads#ch7|chapter 7 of Why the Whole Market Runs Short of Cash When One Firm Fails]]. When institutions holding the same assets sell off together, that creates another invisible edge; see [[how-a-crisis-spreads#ch5|chapter 5]] of the same article.

::: diagram dg-complex keys=dg.complex
cap: Figure 6. Two kinds of spreading. Simple contagion (viruses, messages): one infected friend is enough to pass it on. Complex contagion (new habits, risky actions): you join only after seeing at least two friends do it. In a clustered network, friends know each other and can give the same person a "double confirmation". A shortcut to a distant place brings only one confirmation, which is not enough. Illustration.
aria: Diagram: on the left a person is infected by one carrier; on the right a person adopts only when both neighbours have adopted, and a person connected by only one distant line does not adopt
s: Simple: one is enough
c: Complex: two needed
yes: Joins
no: Only one, does not join
:::

Not everything spreads like a virus. In 2007, sociologists Damon Centola and Michael Macy distinguished **complex contagion**. Adopting a new behaviour that carries risk or cost, such as joining a gym, attending a rally, or switching to software that few people use yet, usually requires seeing several friends do it first, just like the thresholds in chapter 2. For complex contagion, the distant shortcuts of chapter 3 are much less useful: the person at the other end of a shortcut is just one person, who cannot provide a second confirmation.

::: lab ch6-complex keys=ch6.x
model.title: The same ring, two ways of spreading
model.how: The 400-person ring from chapter 3. Start with a small group. In each round, a "simple contagion" person adopts if at least one friend has adopted, while a "complex contagion" person needs at least two. Drag the rewiring share p. The curve shows the final adoption share averaged over 10 networks. The left panel shows who adopted in the current network.
ctl.p: Rewiring share p
ctl.kind: Spreading style
ctl.s: Simple: one is enough
ctl.c: Complex: two needed
cv.aria: On the left, the ring, with adopters shown in gold; on the right, two curves for the final adoption share of simple and complex contagion as the rewiring share p changes
cv.s: Simple contagion
cv.c: Complex contagion
cv.p: Rewiring share p
cv.y: Final adoption share
read.sh: Final adoption share
read.rd: Rounds taken
say.spread: It spreads everywhere: {sh} of people adopt, after {r} rounds.
say.stall: It stalls: only <em>{sh}</em> of people adopt. The shortcuts connect people to distant places, but the people there see only one confirmation.
:::

On a regular ring, simple contagion takes {=ch6.sR0} rounds to spread everywhere, while rewiring 10% brings that down to {=ch6.sR10}. Complex contagion is slower on the ring ({=ch6.cR0} rounds), but it still spreads. At 10% rewiring it still spreads everywhere. At 30% rewiring, on average only {=ch6.c30} of people adopt, and with a completely random network only {=ch6.c100} remain. **The structure that makes viruses travel fast can stop new behaviour from travelling.** In 2010, Centola published an online experiment in *Science*: he assigned the members of an online health community to networks of different structures and watched how one behaviour, registering for a health forum, spread. It spread farther and faster in clustered networks than in random ones. The network in that experiment was of limited size, and later studies on larger networks found that the results depend on scale and threshold. The model's finding that "moderate rewiring benefits both kinds of spreading" also illustrates this.

In the model, each person has an equal chance of passing the disease to each friend, and time runs in generations. Real transmissibility varies from person to person, with "superspreaders". People also reduce contact out of fear, and the network itself changes as the outbreak evolves. In complex contagion, every person's threshold is 2, while real people differ from one another. Most posts online never get past one step, and the largest spreads are mostly broadcasts; see [[why-some-things-go-viral#ch4|Why Do Some Things Go Viral?, chapter 4]]. A faith often arrives first through people one knows; for how researchers counted this, see [[how-religions-spread#ch4|Major World Religions, chapter 4]]. {.take}

## Where the frontier is (December 2026): experiments on tens of millions of people {#ch7}

::: strings
toc: Where the frontier is
:::

Most models in the first six chapters date from the last century, and the most recent ones from the early 2000s. What has changed over the past fifteen years is that social platforms have let researchers measure spreading on real networks of tens of millions of people for the first time, and even run randomised experiments. The results confirm that "friends influence each other", but they also repeatedly remind us that the influence is often smaller than the story suggests and more complicated than the model. {.law}

Here is an "experiment" you can run on this page. In 2006, Matthew Salganik, Peter Dodds and Duncan Watts built an online music market where over 14,000 people could listen to and download songs by unknown bands. One group could not see others' choices. The other groups were placed into eight separate "worlds", each showing the download counts of its own world. The same songs and the same kinds of listeners produced very different results across worlds. The stronger the social influence, the more unequal and less predictable the outcomes. The model below is a simplified version of this experiment.

::: diagram dg-worlds keys=dg.worlds
cap: Figure 7. The idea of the parallel-worlds experiment: the same songs and the same kind of listeners, split into several separate worlds. In each world a small early lead, amplified because later listeners pick based on download counts, lets the winners differ across worlds. Illustration; bar heights are not data.
aria: Diagram: three worlds, each with three bars representing the same three songs; the tallest bar differs from world to world
head: The same three songs, in three separate worlds
w1: World 1
w2: World 2
w3: World 3
win: The winner differs in every world
:::

::: lab ch7-model
model.title: 8 parallel worlds, the same 48 songs
model.how: Each song has a fixed "appeal". In each world, 2,000 listeners arrive in turn and each downloads one song. Their choice mixes appeal with picking according to existing download counts, with the mix set by the strength of "social influence". The horizontal axis is the rank of appeal, and each dot is one song's share in one world.
ctl.w: Strength of social influence
cv.aria: The horizontal axis is the songs ranked by appeal, the vertical axis is the download share; each dot is a song's share in one of eight worlds, and colour distinguishes the worlds
cv.x: Appeal rank (1 = most appealing)
cv.y: Download share
read.g: Inequality (Gini coefficient)
read.u: Unpredictability
read.win: Different winners
read.best: The most appealing song ranks
say.low: With weak social influence, each song's share mostly reflects its appeal, the eight worlds give similar results, and only {win} different winners appear.
say.mid: With moderate social influence, the good songs are still mostly on top, but rankings begin to drift between worlds, and {win} different winners appear.
say.high: With strong social influence, whoever is downloaded first pulls ahead. The eight worlds produce <em>{win}</em> different winners, and the most appealing song ranks {best}.
:::

With no social influence, the eight worlds produce {=ch7.win0} different winners, with a Gini coefficient of {=ch7.g0}. The same song's share differs between two worlds by an average of {=ch7.u0} of its average share. With social influence raised to 0.9, the Gini coefficient rises to {=ch7.g9}, the difference for the same song across worlds rises to {=ch7.u9}, and the eight worlds produce {=ch7.win9} different winners. The most appealing song ranks between {=ch7.b9lo} and {=ch7.b9hi} across the worlds. This explains why "going viral" is hard to predict, and why after-the-fact explanations of why something became popular are often unreliable: we only see the one world that actually happened. With only two songs, the chance that the worse one wins can be worked out exactly; see [[why-some-things-go-viral#ch5|Why Do Some Things Go Viral?, chapter 5]].

Each item below is dated and sourced, and falls into one of three groups: established facts, things that have been done or demonstrated, and claims or interpretations by one side.

### Established {#h.est .sub3}

- In 2012, Lars Backstrom, Paolo Boldi and colleagues calculated, on Facebook's roughly 721 million active users and about 69 billion friendship links at the time, that the average distance between any two people was 4.74 steps, meaning 3.74 people in between (paper "Four Degrees of Separation", ACM Web Science 2012). In February 2016 Facebook's research team estimated, for about 1.59 billion users, an average distance of 4.57 steps. {#e1}
- In March 2019, Broido and Clauset reported in *Nature Communications* (vol. 10, article 1017) a test on nearly a thousand real networks. Their conclusion was that strict scale-free structure is "empirically rare": social networks are at most weakly scale-free, and many networks fit a log-normal distribution equally well or better. Their preprint gave the figure that only 4% had the strongest evidence. Barabási and colleagues later argued against their criteria. {#e2}
- In August 2022, Raj Chetty and colleagues published in *Nature* a measure of "economic connectedness" from 21 billion Facebook friendships (72.2 million US users aged 25 to 44): what share of the friends of low-income people are high-income. This is one of the strongest predictors of upward mobility found so far. The authors reported that it accounts for previously known links between mobility and racial segregation, poverty and inequality. {#e3}

### Done or demonstrated {#h.demo .sub3}

- On US Election Day in November 2010, Robert Bond and colleagues ran a randomised experiment on 61 million Facebook users. People who saw a "your friends have voted" profile picture turned out slightly more than those who saw only the voting information. The effect spread mainly through close friends (*Nature*, September 2012). The paper estimated that this single message directly got about 60,000 more people to vote, and through contagion among friends added about 280,000 more votes, about 340,000 in total. {#d1}
- In 2010, Centola published an online experiment in *Science*: behaviour spreads farther and faster in clustered networks than in random ones (6 networks of each kind). In September 2022, Karthik Rajkumar and colleagues published in *Science* a five-year randomised experiment on LinkedIn with over 20 million people, using "people you may know" suggestions. Moderately weak ties helped most with changing jobs, and the weakest and strongest ties helped less. It is a large-scale causal test of Granovetter's 1973 "strength of weak ties". {#d2}
- On July 27, 2023, Meta's research with outside academics on the 2020 US election published four papers in *Science* and *Nature*. Changing feeds to chronological order, removing reshares, and reducing content from like-minded sources each clearly changed what users saw. Over the three-month experimental period, however, they measured no significant effect on political attitudes or polarization. {#d3}
- On November 27, 2025, Tiziano Piccardi and colleagues published in *Science* an experiment that did not need platform cooperation. Using a browser extension and large language models, they re-ranked the feeds of 1,256 X users in real time during the 2024 US election. Raising or lowering the share of content with "partisan animosity" made participants' feelings toward the other party cool or warm accordingly (by about 2 points on a 100-point feeling thermometer). The authors said the size of the effect was comparable to about three years of change in US affective polarization. {#d4}

### Claims and interpretations by one side {#h.claim .sub3}

- In March 2018, Soroush Vosoughi, Deb Roy and Sinan Aral reported in *Science* that, among about 126,000 verified Twitter stories from 2006 to 2017, false news spread farther, faster and deeper than true news. In 2021, Jonas Juul and Johan Ugander pointed out in *PNAS* that when true and false stories are matched on cascade size, their spreading structures are almost indistinguishable. The dispute is over whether "false news is naturally more viral" or "false news simply attracts more initial attention". {#c1}
- Interpretations of the 2023 Meta study differ widely. Meta said it showed that social media has little influence on key political attitudes. Academics involved in the study were more cautious, noting that the experiment lasted only three months, during an election peak, so the results cannot be generalised to longer periods or other settings. The 2025 Piccardi results show that, at least in the short term and for targeted content, re-ranking produces measurable changes in attitudes. How these two sets of results fit together is not yet settled. {#c2}
- [[same-votes-different-winner#ch3|The median voter theorem]] predicts that when two candidates compete, policies move toward the middle voter. Whether clustering of like-minded people in social networks pushes voters further apart, weakening this convergence, is a question on which the 2023 and 2025 experiments above give inconsistent answers. {#c3}

## Wrap-up: when something goes viral or suddenly tips, ask three questions {#ch8}

::: strings
toc: Wrap-up: three questions
:::

{.qs}
- **Can you infer motives from outcomes?** Mild preferences can produce strong patterns (chapter 1), and one person's difference can decide whether an avalanche happens (chapter 2). When you see an extreme outcome, do not rush to conclude that everyone is extreme. {#q1}
- **What shape is the network?** Whether it has hubs and whether it is clustered determines where the threshold lies, whose vaccination matters, and whether shortcuts help viruses or new habits (chapters 4–6). {#q2}
- **Which world are we seeing?** Things that go viral always have explanations afterwards, but in a parallel world they might have stayed unnoticed (chapter 7). Studying only the successes is [[numbers-lie#c3|survivorship bias]]. {#q3}

In one sentence: collective outcomes are not individual wishes amplified, but the product of individual rules acting repeatedly on a network. To understand an outcome, look at both the rules and the shape of the network, not just at what people think. {#sum .sum}

::: footer
**Sources.** T. C. Schelling, Dynamic Models of Segregation, Journal of Mathematical Sociology 1(2), 1971. M. Granovetter, Threshold Models of Collective Behavior, American Journal of Sociology 83(6), 1978; The Strength of Weak Ties, AJS 78(6), 1973. J. Travers, S. Milgram, An Experimental Study of the Small World Problem, Sociometry 32(4), 1969. D. J. Watts, S. H. Strogatz, Collective dynamics of 'small-world' networks, Nature 393, 1998. A.-L. Barabási, R. Albert, Emergence of Scaling in Random Networks, Science 286, 1999. A. D. Broido, A. Clauset, Scale-free networks are rare, Nature Communications 10, 1017, 2019. S. L. Feld, Why Your Friends Have More Friends Than You Do, AJS 96(6), 1991. N. A. Christakis, J. H. Fowler, Social Network Sensors for Early Detection of Contagious Outbreaks, PLoS ONE, 2010. R. Cohen, S. Havlin, D. ben-Avraham, Efficient Immunization Strategies for Computer Networks and Populations, Physical Review Letters 91, 2003. R. Pastor-Satorras, A. Vespignani, Epidemic Spreading in Scale-Free Networks, Physical Review Letters 86, 2001. D. Centola, M. Macy, Complex Contagions and the Weakness of Long Ties, AJS 113(3), 2007. D. Centola, The Spread of Behavior in an Online Social Network Experiment, Science 329, 2010. M. J. Salganik, P. S. Dodds, D. J. Watts, Experimental Study of Inequality and Unpredictability in an Artificial Cultural Market, Science 311, 2006. L. Backstrom et al., Four Degrees of Separation, WebSci 2012. R. M. Bond et al., A 61-million-person experiment in social influence and political mobilization, Nature 489, 2012. R. Chetty et al., Social capital I, Nature 608, 2022. K. Rajkumar et al., A causal test of the strength of weak ties, Science 377, 2022. A. M. Guess et al. and B. Nyhan et al., 2020 US election studies, Science 381 and Nature 620, 27 July 2023. T. Piccardi et al., Reranking partisan animosity in algorithmic social media feeds alters affective polarization, Science 390, 27 November 2025. S. Vosoughi, D. Roy, S. Aral, The spread of true and false news online, Science 359, 2018. J. L. Juul, J. Ugander, Comparing information diffusion mechanisms by matching on cascade size, PNAS 118, 2021.

**Models.** Chapter 1: a 40 × 40 torus grid with 10% empty squares and an eight-neighbour rule. Unhappy people move in random order to a random empty square where they are happy; if none exists, they move to a random empty square. Chapter 2: Granovetter's discrete threshold model, and, with normally distributed thresholds, the iteration r ← N·Φ((r − μ)/σ). Chapter 3: the Watts–Strogatz model with n = 400, k = 6, rewiring each link with probability p; average distance is computed by breadth-first search over connected pairs only. Chapter 4: start from 3 connected nodes; each new node adds 2 links, choosing an existing node in proportion to its number of links with a given probability and uniformly otherwise. Chapter 5: computed directly on the network from chapter 4 and also by random sampling. Chapter 6: random and preferential-attachment networks of the same 2,000 people with an average of 4 friends; discrete-generation SIR, where each edge transmits with probability T each generation, with 5 initial patients and 40 runs averaged; complex contagion is a synchronous update with threshold 2. Chapter 7: 48 songs, 8 worlds, 2,000 listeners per world, with selection probability a linear mix of appeal share and "downloads plus one" share. All parameters were chosen for the models, and random numbers use fixed seeds. This essay was written by Claude (Anthropic's AI).
:::

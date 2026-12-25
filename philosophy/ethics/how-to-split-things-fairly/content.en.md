---
lang: en
title: How to Split Things Fairly: Cake, Rent and Shapley Values Explained · A hands-on essay
desc: How do you split a cake, the rent or a taxi fare fairly? Four exact meanings of fair, where they clash, and what cut and choose and the Shapley value guarantee.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.eur: €{v}
u.sep: ", "
u.and: " and "
p.0: Ana
p.1: Ben
p.2: Cleo
p.all: All three
:::

# How to Split Things Fairly: Cake, Rent and Shapley Values Explained {#hero}

::: strings
kicker: Philosophy · Ethics · A hands-on essay
:::

People want different things.<br>So what does “fair” mean, exactly? {.sub}

**Fair is not one idea but several, and each can be stated exactly.** Everyone gets a fair share by their own measure. Nobody would rather have someone else’s share. Everyone is equally pleased. Nothing good is wasted. Everyone pays for the cost they bring. When two people share a cake, the first two are the same thing. With three people, or with things that can’t be cut, they come apart, and sometimes no division meets them all. This page says what each one means, where they clash, and which methods guarantee which. {.lead}

The page doesn’t tell you which one is “real” fairness. That is a value judgement, and mathematics can’t make it for you. The people, tastes, rents and fares here **are invented**, and the labs don’t take your own numbers. Inheritance and divorce are fields where such rules get used, but this page is not about the law and gives no legal advice. {.note}

## Cut and choose: why does it work, and who does better? {#ch1}

::: strings
toc: Cut and choose
:::

One person cuts, the other picks first. A cutter who makes two halves that are equally good by their own taste can’t lose. A chooser who takes the piece they like better can’t lose either. {.law}

A long cake has strawberries at one end and nuts at the other. Two children both want the bigger piece, but they don’t mean the same thing by “bigger”. One sees only strawberries, the other loves nuts. Measure the middle with a ruler, cut there, and both may be unhappy.

Cut and choose needs no ruler and no adult. It only needs each person to know their own taste.

::: diagram dg-half keys=dg.half
cap: Fig. 1. One cake, and two people whose halfway points lie in different places. The numbers are points each person gives to each part, out of 100. The tastes are invented.
aria: A cake in four parts, strawberry, cream, chocolate and nuts. Person A gives them 50, 25, 15 and 10 points, so half is at the end of the first part. Person B gives 10, 15, 25 and 50, so half is at the end of the third part.
s: berries
c: cream
h: chocolate
n: nuts
a: A’s points
b: B’s points
ha: half for A
hb: half for B
:::

Suppose A cuts, at A’s own halfway point. Whichever piece B takes, A keeps 50 points by A’s own count. B picks first, so B gets at least 50 by B’s count. Each has secured half by their own taste, and **neither has to trust what the other says**.

So who does better, the cutter or the chooser? Try it below. You are the cutter.

::: lab ch1-model
model.title: Lab 1. You cut, the other person chooses
model.how: Drag the slider to move the knife. First leave the hint off and look for the safest cut. Then switch on “I know the other’s taste” and see whether you can get more. The other person always takes the piece they like better. The tastes are invented.
ctl.x: Cut at, from the left
ctl.o: The other’s taste
o.same: same as yours
o.choc: loves chocolate
o.nuts: loves nuts
ctl.know: I know the other’s taste
cv.you: You
cv.they: Other
cv.half: half
cv.aria: Two bars of the same cake, the upper one scored by your taste and the lower one by the other person’s. A vertical line marks the knife. The piece the other person takes is dimmed.
read.you: You get (by your taste)
read.worst: You’d get, if they took the other piece
read.they: They get (by their taste)
say.safe: This is your own halfway point. Whichever piece they take, you have <em>50 points</em>. If you don’t know the other person, only this cut guarantees that much.
say.gain: You get {you} points, <em>more than half</em>. That depends on having read the other’s taste correctly. If they took the other piece, you would be left with {worst}.
say.loss: They took the piece you like better, and you have only {you} points, <em>less than half</em>. You did not cut at your own halfway point, and that is where the risk came from.
say.tie: This is exactly the other’s halfway point. Either piece suits them, so they may take either. You are sure of at least {worst} points.
:::

The game is not symmetrical. **If the cutter doesn’t know the other person**, the cutter is sure only of exactly half, while the chooser may get more. The chooser does better. **If the cutter does know**, the knife can move to just beside the other’s halfway point, keeping more of what the cutter likes. Against someone who loves nuts, a cut at 74 gives you {=ch1.gain} points. If you both have the same taste, knowing it doesn’t help. Your best cut depends on what the other person will do next, and that is where [[game-theory|game theory]] begins.

The idea even has a shadow in a real treaty. Article 8 of Annex III to the UN Convention on the Law of the Sea says that whoever applies to mine the international seabed must divide the area into two parts of equal estimated commercial value. The International Seabed Authority then designates which part is reserved for its own side. The applicant cuts, the Authority chooses.

All this assumes that tastes add up: two small pieces together are worth the sum of the two. If you only want the sugar rose whole, cutting it destroys its value, and the method no longer applies. {.take}

## How do three people share a cake? {#ch2}

::: strings
toc: A cake for three
:::

Give everyone the chance to trim the slice, and let the last person who trimmed it take it. Then everyone gets at least a third by their own measure. {.law}

A third child arrives, and cut and choose is no longer enough. If one cuts three pieces, the other two may want the same one.

During the Second World War the Polish mathematician Hugo Steinhaus found a method for three people, and asked what to do for more. Stefan Banach and Bronisław Knaster answered. Their method is now often called the **last diminisher**.

::: diagram dg-last keys=dg.last
cap: Fig. 2. One round of the last diminisher with three people (schematic, not to scale).
aria: Four rows. First, Ana cuts a slice that is a third by Ana’s measure. Second, Ben thinks it is too big and trims it, and the trimmings go back. Third, Cleo does not think it is too big and passes. Fourth, Ben trimmed last and takes the slice, and the other two cut and choose.
a: Ana cuts a third, by Ana’s measure
b: Ben finds it too big and trims it
c: Cleo finds it no more than a third
d: Ben trimmed last and takes it
:::

The reason is short. Whoever takes the slice made it exactly a third by their own measure. Everyone else thinks it is worth no more than a third, so for them at least two thirds are left. Two people now share that, and each gets at least a third of the whole. With more people, the rounds just go on.

::: lab ch2-model
model.title: Lab 2. Three people, step by step
model.how: Press “Next step” until the cake is shared, then read the table. Each row is one person’s measure, each column one person’s cake. Start with the last diminisher. Chapter 3 will send you back here to try the other method. All three sets of tastes are invented.
ctl.m: Method
m.last: Last diminisher
m.sc: Selfridge–Conway
ctl.t: Tastes
t.mixed: mixed
t.same: all the same
t.apart: each loves one part
btn.next: Next step
btn.reset: Start again
btn.end: Go to the end
cv.cake: Cake
cv.aria: Three bands show how much each person likes each part of the cake, higher meaning better. The lowest band is the cake itself, coloured by who has received each part.
tb.cap: Each share as a percentage of the whole cake, measured by the person on the left
tb.of: {p}’s share
read.cuts: Cuts made
read.low: Smallest share (by its owner’s measure)
read.envy: Who would swap with whom
envy.none: nobody
envy.one: {a} → {b}
wait: finish first
st.start: Nobody has touched the cake yet.
st.cut: {a} cuts a slice from the left that is exactly a third by {a}’s measure.
st.trim: {a} thinks the slice is more than a third, trims it to exactly a third and puts the trimmings back.
st.pass: {a} thinks the slice is no more than a third, and passes.
st.take: {a} was the last to cut, and takes the slice.
st.halve: {a} cuts the rest into two halves, equally good by {a}’s measure.
st.choose: {a} picks first. {b} gets the other half.
st.three: {a} cuts three pieces, equally good by {a}’s measure.
st.level: {a} trims the best piece until it only matches the second best. The trimmings are set aside.
st.tie: {a} already sees a tie for the best piece, and trims nothing.
st.pick: Cleo picks first. Ben picks next, and must take the trimmed piece if it is still there. Ana gets the last one.
st.crumbs: {a} did not get the trimmed piece, so {a} cuts the trimmings into three parts of equal worth to the cutter.
st.last: {a}, then Ana, then {b} each take a part of the trimmings. The cake is shared.
say.wait: The cake isn’t shared yet. When it is, this line says whether everyone has enough and whether anyone would swap.
say.enough: Done. Everyone has at least a third by their own measure, but <em>someone is still envious</em>.
say.free: Done. Everyone has at least a third by their own measure, <em>and nobody would swap</em>.
:::

Run it with “mixed” tastes and everyone has a third. By their own measures, Ana and Cleo get {=ch2.a}% and {=ch2.c}%, and Ben gets {=ch2.b}%. But look at Ben’s row. By Ben’s measure, Ana’s share is worth {=ch2.e}%. Ben took a slice early and left, and had no say in what happened to the rest.

That is not a fluke. I had a program try every cake of one small kind: three parts, each scored from 0 to 3 by each person. Scores in the same proportion, such as 1, 1, 1 and 2, 2, 2, are the same taste and count once. That makes {=ch2.n} combinations of tastes in all. **Nobody ever got less than a third**, but in {=ch2.envy} of them somebody was envious. That proportion belongs to this kind of small cake only. It is not how often it happens in life.

The knife falls exactly where each taste says it should. Real people can’t cut that precisely, and may not be able to say where “a third” is. {.take}

## Proportional vs envy-free: is enough the same as no envy? {#ch3}

::: strings
toc: Enough or no envy?
:::

For two people, yes. From three people on, no. A division without envy always gives everyone enough, but everyone can have enough and still be envious. {.law}

A family of three shares a pizza. You have your third and are quite content, until you notice that half of the sausage has landed on your sister’s piece. Your share hasn’t shrunk, but now you want to swap.

Let’s fix the two words:

- **Enough** (the technical word is proportional): with n people, everyone gets at least one nth of the whole by their own measure. {#d1}
- **No envy** (envy-free): by their own measure, nobody thinks anyone else’s share is better than their own. {#d2}

Why does no envy imply enough? If the whole cake is handed out, the three shares add up to 100% by your measure. If none is better than yours, yours is the largest or tied for it, and the largest of three numbers can’t be below a third. The reverse fails. If you have 34% and your sister has 60%, you have enough and are envious as well. With two people, having at least half means that the other has at most half, so the two ideas become one.

Can three people share without envy? Around 1960 John Selfridge found a way, and John Conway later found it independently. Neither published it. Colleagues passed it on by word of mouth.

::: diagram dg-sc keys=dg.sc
cap: Fig. 3. The Selfridge–Conway method (schematic). The key is step 2: level the best pieces first, then deal with the trimmings separately.
aria: Five steps from top to bottom. One, Ana cuts three pieces, equally good to Ana. Two, Ben trims the best to match the second best and sets the trimmings aside. Three, Cleo picks, then Ben, then Ana. Four, whoever of Ben and Cleo lacks the trimmed piece cuts the trimmings in three. Five, the holder of the trimmed piece picks first, then Ana, then the person who cut.
a: Ana cuts three, equal to Ana
b: Ben trims the best to match the next
c: Cleo picks, then Ben, then Ana
d: No trimmed piece? Cut the trimmings
e: Its holder picks, Ana, then the cutter
:::

Cleo picks first, so Cleo envies no one. Ben has two pieces tied for best, and Cleo can take only one of them. Ana finds the three original pieces equally good, and always gets one that wasn’t trimmed. The trimmings are the hard part. Ana can never envy the person with the trimmed piece, because even with all the trimmings that person would only have one whole original piece again. That slack is what makes it possible to share out the trimmings.

**Go back to Lab 2**, switch the method to Selfridge–Conway, and run the same tastes again. In every row of the table, the largest number is now that person’s own. Over the same {=ch2.n} combinations, my program found no envy at all, and never more than {=ch3.cuts} cuts.

::: diagram dg-table keys=dg.table
cap: Fig. 4. Two methods, the same “mixed” tastes. Each row is one person’s measure, and the framed box is that person’s own share. Computed by the page’s model, in per cent.
aria: Two tables of three by three. Above, the last diminisher: in Ben’s row, Ana’s share at {=ch3.e} is larger than Ben’s own at {=ch3.own}. Below, Selfridge–Conway: in each row the person’s own share is the largest.
t1: Last diminisher
t2: Selfridge–Conway
r0: Ana sees
r1: Ben sees
r2: Cleo sees
c0: Ana’s
c1: Ben’s
c2: Cleo’s
n1: Ben would swap
n2: nobody would swap
:::

And four people or more? In 1995 Steven Brams and Alan Taylor gave a method for any number, but no limit on its steps can be stated in advance. Finding such a limit took twenty more years. Chapter 10 picks up the story.

The price of no envy is crumbs. If everyone must get a single unbroken piece, then for three people or more no method with finitely many steps can guarantee it, as Walter Stromquist proved in 2008. Such divisions exist. Finitely many steps just can’t be sure to hit them. {.take}

## Can you have all four kinds of fairness? What if things can’t be cut? {#ch4}

::: strings
toc: When kinds of fairness clash
:::

Sometimes yes, sometimes no. With things that can’t be cut, there may be no way to achieve any of them, except to avoid waste. {.law}

A grandmother moves house and leaves a bicycle, a lamp, a sofa and a piano for three grandchildren. You can’t saw a piano into three.

We have two kinds of fairness so far. Here are two more:

::: diagram dg-four keys=dg.four
cap: Fig. 5. Four demands, four different sentences. The first three compare people’s shares. The last asks only whether something good was thrown away.
aria: Four boxes. Enough: I have at least one nth by my own measure. No envy: I would not swap with anyone. Equally pleased: everyone has the same score by their own measure. No waste: no other division makes one person better off and nobody worse off.
a: Enough
a1: By my measure I have 1/n or more
b: No envy
b1: By my measure nobody has more
c: Equally pleased
c1: Own scores of own shares match
d: No waste
d1: Can’t help one and hurt no one
:::

**Equally pleased** (equitable) compares the scores people give to their own shares, not the sizes and not the number of things. “Everyone gets the same size” is yet another idea, and one that doesn’t ask about tastes at all. **No waste** is what economists call Pareto efficiency. It doesn’t care about balance: handing everything to one person who wants all of it wastes nothing.

Start with a cake. It can be cut, and still be wasted.

::: diagram dg-waste keys=dg.waste
cap: Fig. 6. A likes only strawberry, B only chocolate. Neither division causes envy, and both leave A and B equally pleased. But the first throws half of the pleasure away.
aria: Above, every part is cut in half, and A and B get 50 points each by their own measures. Below, all the strawberry goes to A and all the chocolate to B, and each gets 100 points.
s: strawberry
c: chocolate
t1: Every part cut in half
t2: Each gets the part they love
v1: A 50 points, B 50 points
v2: A 100 points, B 100 points
:::

Now for things that can’t be cut. Four things for three people can be handed out in just 3 × 3 × 3 × 3 = 81 ways, so we can check every single one.

::: lab ch4-model
model.title: Lab 3. Four things, 81 ways, none left out
model.how: Each square is one way to hand out the things. Tick the kinds of fairness you want, and the squares that meet them all stay lit. Tick one, then another, and see what is left. Click a lit square or press “Next one” to see who gets what. Try other families. Each person spreads 10 points over the four things. All the points are invented.
ctl.h: Family
h.h1: first
h.h2: second
h.h3: third
h.h4: fourth
h.h5: fifth
n.enough: enough
n.noenvy: no envy
n.equal: equally pleased
n.nowaste: no waste
btn.next: Next one
i.0: bicycle
i.1: lamp
i.2: sofa
i.3: piano
cv.aria: A grid of nine by nine squares, each one way to hand out the things. Lit squares meet every demand that is ticked. A white frame marks the one being shown.
tb.cap: Points each person gives to each thing. A frame marks what they receive here.
tb.sum: own score
read.n: Ways that meet your demands
read.now: This one achieves
now.none: none of them
say.nothing: Nothing is ticked, so all 81 are lit.
say.some: Of the 81 ways, <em>{n}</em> meet what you ticked.
say.zero: Of the 81 ways, <em>not one</em> does. It isn’t that nobody has found it: all of them were checked. This family has to relax a demand or even things out with money.
say.zero1: Of the 81 ways, <em>not one</em> does. It isn’t that nobody has found it: all of them were checked. With these four things alone, this family can’t have it.
:::

The first family can have all four. The second can avoid envy but can’t be equally pleased. The third can have either, but not in the same division. In the fourth everyone can have enough, but somebody always envies. In the fifth everyone wants the piano most, and the first three all fail.

I checked every family of this kind, with four whole numbers from 1 up that add to 10 for each person: {=ch4.homes} families, ignoring the order of the people. In {=ch4.none} of them no division gives everyone enough. In {=ch4.allfour} all four demands can be met at once. Again, that is a result about these small numbers, not a statistic about real families.

What do people do when it can’t be done?

- **Relax it a little.** Allow envy, as long as it would vanish if one thing were taken out of the other person’s pile. This is envy-freeness “up to one good”. For things that nobody minds having, it can **always** be achieved. A stricter version demands that removing **any** single thing would do. It is not fully settled to this day, as Chapter 10 explains. {#r1}
- **Even it out with money.** Whoever gets the piano pays the others. That is how rent works in the next chapter. {#r2}
- **Take turns or draw lots.** A month each, or toss a coin. Before the draw the chances are equal. After it there may still be envy. Those are two more kinds of fairness. {#r3}

Before you can work out what is fair, somebody has to settle who counts and whether everyone’s claim is the same size. This chapter assumes equal claims. If the grandchild who looked after her for ten years feels entitled to more, that is another question, and the table doesn’t contain it. {.take}

## How to split rent when the rooms are different {#ch5}

::: strings
toc: How to split rent
:::

Set a price for each room so that, at those prices, everyone’s favourite is a different room. Then nobody wants to swap. {.law}

Three people rent a flat. One room faces south and has a balcony, one is average, and one barely holds a bed. If they split the rent evenly, all three want the big room. By floor area, then? But one of them doesn’t care about size and only dreads the noisy street.

Take two people first. The rent is €1,000 for two rooms. Ana thinks the big room is worth 700 and the small one 300. Ben says 600 and 400. **At any price from 600 to 700 for the big room, neither wants to swap.** Ana takes the big room and thinks it worth the money. Ben takes the small one and thinks the big one isn’t.

::: diagram dg-band keys=dg.band
cap: Fig. 7. Prices for the big room, to scale. Below 600 both want it, above 700 neither does, and in between nobody would swap. At exactly 600 or 700 one of them likes both rooms equally.
aria: A horizontal axis from 400 to 900 euros. Below 600 both want the big room, from 600 to 700 nobody would swap, above 700 both want the small room.
a: both want it
b: no swap
c: neither does
x: rent of the big room (€)
v0: worth 600 to Ben
v1: worth 700 to Ana
:::

Notice that this is a whole range of prices, not one price. No envy only draws the range. Where to settle inside it needs another reason.

::: lab ch5-model
model.title: Lab 4. Three rooms, three people, €3,000 a month
model.how: Each point of the triangle is one way to split the rent. The nearer it is to a corner, the more that room costs. At the golden points nobody would swap. Move the two sliders until the white ring is among them. The third room costs whatever is left. The people and their values are invented, and each person’s values add up to 3,000.
ctl.f: Flat
f.differ: different tastes
f.big: all lean to the big room
f.alike: all think alike
ctl.a: Big room
ctl.b: Middle room
read.c: Small room (what is left)
read.map: Prices without envy here
map.n: {n} of {t} points
cv.big: big room costs most
cv.mid: middle
cv.small: small
cv.aria: A triangle in which each point is one set of rents. At the golden points nobody would swap. A white ring marks the current prices.
r.0: the big room
r.1: the middle room
r.2: the small room
tb.cap: What each room is worth to each person, minus its price now. A frame marks each person’s favourite.
say.ok: <em>Nobody would swap.</em> {list}.
say.pair: {p} takes {r}
say.clash: At these prices {list}. The favourites collide, and <em>somebody will always want to swap</em>.
say.want: {p} prefers {r}
say.or: " or "
say.empty: At these prices {list}. No arrangement suits all three, and <em>somebody will always want to swap</em>.
:::

With an even split of €1,000 each, all three people in the “lean to the big room” flat want the big room. Raise its price and fewer compete for it. When all three think alike, a single golden point remains: the values they share.

Can such prices always be found for three people or more? In 1999 Francis Su proved that under three fairly mild conditions **there always is** a set of prices at which everyone prefers a different room. The conditions: however the rent is split, each person finds some room acceptable; if a room is free, everyone prefers a free one to one that costs money; and a tiny change in price doesn’t make preferences jump. Su doesn’t ask people to say what a room is worth in money, only to point to their favourite at given prices. The lab uses a different and simpler assumption, that your benefit is the room’s value minus its price. The two shouldn’t be mixed up.

A study published in 2017 invited back people who had used the rent-splitting site Spliddit in 2015. Forty-six agreed to compare two envy-free divisions of a case based on their own. One does the most for whoever gains least, the other was arbitrary. They rated the first higher. It is a small group, and they volunteered.

**Splitting rent based on income** is a different idea. It starts from what each person can pay, not from what the rooms are worth. If the rent is €1,000 and Ana’s and Ben’s incomes are as 2 to 3, they pay 400 and 600, and each gives up the same proportion of income. But if Ana has the big room for 400 and Ben the small one for 600, then with the values above Ben would want to swap. Sharing by means and sharing by rooms answer two different questions. Which one to answer, or how to combine them, is something this page doesn’t rule on.

All of this assumes that people state their true values, and that a euro matters equally to everyone. Chapter 9 looks at what happens when somebody doesn’t tell the truth. {.take}

## How do you split a taxi fare with several stops? {#ch6}

::: strings
toc: Sharing a taxi
:::

Cut the route into legs, and let the people still in the car share the cost of each leg. {.law}

Three friends ride home late along the same road. Ana gets out first, and alone would have paid €10. Ben is next, and would have paid 20. Cleo lives farthest away, at 30. Sharing one taxi, the total is still 30. Who pays what?

- **Equal shares:** €10 each. But Ana could have gone alone for 10, and saves nothing by sharing. {#w1}
- **In proportion to the fare each would pay alone:** €5, €10 and €15. {#w2}
- **Leg by leg:** on the first leg there are three people, and each pays a third. On the second there are two, and each pays half. On the last there is only Cleo, who pays it all. {#w3}

::: diagram dg-leg keys=dg.leg
cap: Fig. 8. Sharing leg by leg, lengths to scale. Each leg costs €10, split among those in the car.
aria: Three legs of equal length. The first is shared by three people at 3.33 each, the second by two at 5 each, the third is paid by one, 10. Totals: Ana 3.33, Ben 8.33, Cleo 18.33.
a: three share
b: two share
c: one pays
t0: Ana 3.33
t1: Ben 8.33
t2: Cleo 18.33
:::

::: lab ch6-model
model.title: Lab 5. One road, three stops
model.how: Drag the cost of each leg and switch between ways of sharing. Watch for anyone who would be better off in a taxi of their own, and for any two who would be. The road is straight, nobody makes a detour, and the numbers are invented.
ctl.a: First leg
ctl.b: Second leg
ctl.c: Third leg
ctl.r: Way of sharing
r.even: equal shares
r.far: by fare alone
r.legs: leg by leg
cv.solo: riding alone
cv.pay: pays now
cv.aria: Two bars for each person, one for the fare of riding alone and one for what they pay under the chosen rule.
read.0: Ana pays
read.1: Ben pays
read.2: Cleo pays
read.sum: Together
say.ok: No one person, and no two people together, <em>pay more than a taxi of their own would cost</em>. Nobody would do better by getting out.
say.tie: " For {p}, sharing saves nothing."
say.one: {p} would pay more than riding alone. <em>Getting out and calling another taxi would be cheaper.</em>
say.pair: Nobody loses out when taken singly, but {p} together pay <em>more than one taxi for the two of them would cost</em>.
:::

Try equal shares first and shorten the first leg: Ana starts to lose out. Then try “by fare alone”, with the second leg at 0 and the third at 20. Ana and Ben pay €6 each, 12 together, and yet a taxi for just the two of them costs 10. **A good deal for each person taken singly, and a bad deal for two taken together.**

Leg by leg doesn’t have this flaw. On a single road, however long the legs, no group ever pays more than its own taxi would cost. The reason is that on each leg they pay only a part, while in a taxi of their own they would pay all of it.

The method has a famous name. In 1973 Littlechild and Owen studied charges for an airport runway (I have read only the abstract). Small aircraft need a short runway, large ones a long one, and the cost is set by the longest, just as with our three stops. They pointed out that a simple charging rule already proposed gives exactly the **Shapley value**.

Real routes bend, and the person who gets out first may have waited ten minutes for the others. Write the cost down differently and the bill comes out differently. {.take}

## Shapley values explained: how do you share out credit? {#ch7}

::: strings
toc: Shapley values
:::

Let people join one by one, in every possible order. Note how much each adds on joining, and take the average. {.law}

One person says: “Without me this could never have been done.” Another says: “Nor without me.” Both can be right. And if each is paid what would be lost without them, the same money may be paid out twice.

Lloyd Shapley’s idea of 1953 gets round this. There is no good reason to put any one person first, so count every order.

::: diagram dg-orders keys=dg.orders
cap: Fig. 9. The fares of Chapter 6 again, this time over six orders. Each box shows how much the fare rises when that person joins. The averages in the last row are exactly the leg-by-leg shares.
aria: A table with six rows, one for each order in which three people can join, and three columns with what each adds to the fare. The averages are 3.33, 8.33 and 18.33.
h: order
a: Ana
b: Ben
c: Cleo
o0: A → B → C
o1: A → C → B
o2: B → A → C
o3: B → C → A
o4: C → A → B
o5: C → B → A
avg: average
:::

Now for credit. Ana can cook and Ben owns a food truck. Without either of them nothing gets sold, and together they make €120 a night. Cleo helps out and adds another 30. Cleo brings in that 30 only when joining last, which happens in two of the six orders, so Cleo’s average is {=ch7.helper}. Ana and Ben get {=ch7.key} each. The three shares add up to exactly 150.

Why this average and no other? Because it is the **only** division that meets all four of these conditions:

- **All of it:** everyone’s shares add up to the total. {#x1}
- **Symmetry:** two people who add the same to every group get the same. {#x2}
- **Nothing for nothing:** someone who adds nothing to any group gets 0. {#x3}
- **Additivity:** working out two accounts separately and adding them gives the same result as working out both together. {#x4}

(I haven’t read Shapley’s own paper. The conditions here follow a textbook by Shoham and Leyton-Brown and the encyclopedia MathWorld. Some books count only three, because they build “all of it” into what they call a division. The result is the same.)

So “the Shapley value is the fair answer” is only half a sentence. The whole of it is: **if you accept these four conditions, it is the only answer you can accept.** Drop any one of them, and other divisions meet the rest. The first three sound natural. The fourth looks more like a convenience, and it is the one most often questioned. [[how-negotiation-works#ch3|How Negotiation Works, Chapter 3]] reasons in the same way from Nash’s four conditions. The conditions differ, and so does the result: that one starts from what each person has to fall back on, this one from what each group can achieve.

There is a bigger assumption too. You have to know what **every possible group** would achieve. Three people form 7 groups, ten people form 1,023. For the food truck I made the numbers up. In a real team nobody knows what would have happened without Cleo. Using this to score your colleagues looks precise, but it is guesswork carried to two decimal places.

The name also turns up in machine learning. The method called SHAP divides a model’s prediction among its inputs, using the same formula. It describes how the model used those inputs, not what causes what in the world.

Write down “what each group is worth” differently and the Shapley value changes with it. The formula is objective. The numbers you feed it may not be. {.take}

## When there isn’t enough to go round: the Talmud’s three cases {#ch8}

::: strings
toc: Not enough to go round
:::

Split what is contested equally, and give what isn’t contested to the one person who still claims it. That one sentence explains three sets of ancient numbers that seem to contradict each other. {.law}

Two people are holding the same garment. One says, “It is all mine.” The other says, “Half of it is mine.” How should it be shared? The Mishnah, the text that the Talmud discusses, gives three quarters and one quarter. (Each also has to swear an oath, which I leave out.) Rashi’s commentary, from the eleventh century, gives the reason. The second person has already conceded one half. Nobody disputes that half, so it goes to the first. Both claim the other half, so it is split equally.

::: diagram dg-coat keys=dg.coat
cap: Fig. 10. The contested garment. Only the half in dispute is split.
aria: A bar in two halves. The left half is undisputed and goes to A. The right half is disputed and is split, a quarter each. In total A gets three quarters and B one quarter.
a: undisputed: to A
b: disputed: split
c: A says: all of it is mine
d: B says: half of it is mine
r1: A 3/4
r2: B 1/4
:::

Another passage of the Mishnah has a more famous set of numbers. A man dies leaving three wives. Their marriage contracts promise them 100, 200 and 300, and what he left is not enough to pay all three.

::: html ch8-table keys=ch8.tb
e: Left behind
a: Owed 100
b: Owed 200
c: Owed 300
:::

The first row is an equal split, the third looks proportional, and the second is neither. The Talmud’s own discussion explains the numbers by special circumstances, for example that one woman had given up part of her claim against another. It also records a sage who disagreed and held that the three share equally. People have argued over the passage ever since, and one modern scholar suggested that it had been copied wrongly. In 1985 Robert Aumann and Michael Maschler, who speak of three creditors, found that all three rows follow a single rule. **Take any two creditors, add up what the two received, and share that sum between them by the garment rule. You get exactly what each of them received.** They also proved that for any amount and any set of creditors there is one and only one division with this property.

::: lab ch8-model
model.title: Lab 6. Three rules for the same shortfall
model.how: Drag “left behind” and watch the three rules. The empty frame is what each creditor is owed, the filled part is what they receive. Look at what happens around 300, where the garment rule stops equalising gains and starts equalising losses.
ctl.e: Left behind
g.share: proportional
g.heads: equal, up to the claim
g.garment: garment rule
cv.aria: Three groups of bars, each with three creditors. The empty frame is what is owed, and the filled part is what this rule pays.
read.share: Proportional
read.heads: Equal, up to the claim
read.garment: Garment rule
say.low: There is very little, no more than 150. The garment rule and the equal split are <em>exactly the same</em>.
say.midlow: Less than half of all the debt. The garment rule first pays each person up to half of their claim. <em>The smallest creditor has reached that point</em>, and the rest goes to the others.
say.half: Exactly half of all the debt. Everyone receives half of their claim, and the garment rule and the proportional rule are <em>exactly the same</em>.
say.midhigh: More than half. The garment rule now looks at <em>what each person loses</em>: the smallest creditor loses no more than half of the claim.
say.high: Nearly enough. Under the garment rule everyone <em>loses the same amount</em>, {l}.
say.full: There is enough for everyone, and the three rules agree.
say.zero: There is nothing at all, and the three rules agree.
:::

Each rule has its own one-line reason. Proportional: treat **every euro of debt** alike. Equal up to the claim: treat **every person** alike, but pay nobody more than they are owed. The garment rule: treat **every dispute** alike.

The authors were careful themselves. They wrote that the sages of the Mishnah are unlikely to have known modern game theory, and offered three reasons that people of the time could have thought of. They also stated that the article should on no account be used as a source for Talmudic law.

Bankruptcy law today has its own detailed rules and orders of priority. None of the three rules here can be read straight into it. {.take}

## Who makes the rules, and who has a reason to lie? {#ch9}

::: strings
toc: Who has a reason to lie?
:::

A rule can guarantee that honest people don’t lose out. That is not the same as guaranteeing that liars don’t gain. {.law}

In the flat’s group chat, everyone is asked what the big room is worth to them. To Ana it is worth 700, but Ana guesses that Ben will say about 600. Is it tempting to say a little less?

Go back to the two rooms of Chapter 5. Suppose that the rule takes the middle: the big room costs the average of the two stated values and goes to whoever stated more. If both are honest, it costs {=ch9.honest}. Now let Ana lie, while Ben truthfully says 600.

::: diagram dg-lie keys=dg.lie
cap: Fig. 11. What Ana gains by lying, to scale. The true value is 700, and Ben says 600. Saying less saves money, until Ana says less than Ben and the big room is gone.
aria: The horizontal axis is the value Ana states, from 500 to 800. The vertical axis is the gain over telling the truth. Going left from 700 to 600, the gain rises from 0 to 50, and just below 600 it drops to minus 150. To the right of 700 it turns negative.
x: value Ana states for the big room
y: gain over telling the truth (€)
a: the truth
b: just above Ben
c: big room lost
:::

If Ana says {=ch9.say}, the big room costs only {=ch9.price}, which is €{=ch9.gain} less than with the truth. Ben won’t be envious either. Judged by the stated numbers, all is well. But a wrong guess is costly. If Ana says 590, for example, the big room goes to Ben, and Ana ends up €{=ch9.lose} worse off than by being honest. **To gain from a lie, you have to know what the others will say.** It is just the same for the cutter in Lab 1.

Some rules do make honesty the best choice every time, such as the second-price auction in the lesson on [[mechanism-design|mechanism design]]. The middle-price rule above doesn’t. Could some other rent rule make honesty best and leave no envy as well?

**No, not if the payments must add up to exactly the rent.** Our two rooms show why. If the price moved with what Ana says, Ana would have a reason to shade the number. So it has to stay put however far above Ben’s number Ana goes, and the only price that never leaves envy is then Ben’s own number, 600. The same argument for Ben says that it has to be Ana’s number, 700. It can’t be both. For any number of rooms, two papers on rent derive this from a theorem by Green and Laffont of 1979, which I haven’t read myself. It holds for rules that don’t draw lots, with benefit counted as value minus price. If the payments don’t have to add up to a fixed total, there are rules that manage both.

What do real people do? Kyropoulou, Ortega and Segal-Halevi had people divide cakes on a computer, {=ch9.people} of them in two experiments. With every method, at least 40% of cases involved someone who didn’t play it straight. So even “envy-free” methods left envy behind: 16 to 28% of cases for Selfridge–Conway. That was still less than with methods that only promise enough. In the two-person methods, 70 to 76% of people made moves that were plainly bad for themselves.

It also matters who proposes the rule. Cutter and chooser are in different positions, those who leave early can’t see how the rest is shared, and whoever suggests “by floor area” may be happy with a small room. One simple safeguard is to **settle the rule before settling who is who**: agree how to cut, then toss a coin for the knife. [[veil-of-ignorance#step0|The Veil of Ignorance]] takes this to its limit, where you choose the rules without even knowing who you will be.

People in these experiments shared a bar on a screen and a small sum of money. It wasn’t a real flat, and they weren’t a family. {.take}

## What is still unsolved, as of December 2026? {#ch10}

::: strings
toc: Still unsolved (2026)
:::

A preprint of November 2026 announces a solution to the best-known cake problem. For things that can’t be cut, nobody can yet prove or refute the guarantee people would like most. {.law}

::: diagram dg-time keys=dg.time
cap: Fig. 12. Eighty years of cutting cake without envy. Hollow dots are preprints of 2026.
aria: A vertical timeline. About 1944, enough for any number of people. About 1960, no envy for three people. 1995, any number, finite but without a limit. 2016, a limit, but an astronomical one. October 2026, a method that uses chance, where the average number of questions grows as a power of the number of people. November 2026, a method without chance, with a smaller power.
y0: c. 1944
y1: c. 1960
y2: 1995
y3: 2016
y4: Oct 2026
y5: Nov 2026
a: any number: enough
b: three people: no envy
c: any number: no limit on steps
d: a limit, but astronomical
e: with chance: a power, on average
f: without chance: a smaller power
:::

**Cake, any number of people, no envy.** In 2016 Haris Aziz and Simon Mackenzie gave the first limit that depends only on the number of people. It was a tower of powers six storeys high, of no practical use. Preprints of 2023 and September 2026 brought it down a long way, but it still grew at least exponentially. In October 2026 Mackenzie and Suzuki presented a method that picks points at random. On average, its number of questions grows as a power of the number of people, though a high one, about the thirtieth. On 23 November 2026 Aziz posted a method without chance. Even in the worst case, its questions grow no faster than the seventh power times a logarithm, and a variant brings that down to the sixth.

**The October and November papers are preprints**, and I found no peer-reviewed version of either while writing. For the seventh power, Aziz has also published a proof written for proof-checking software, and reports that it passes. I read the statement it proves, and it matches the paper, but I did not run the software. The variant with the sixth power is not in that archive. Aziz also says that the work was done in close collaboration with AI programs, ChatGPT and Claude (Claude also wrote this page). And “a power” does not mean practical: for ten people, the machine-checked limit comes to about 170 billion questions. If both papers turned out to be wrong, the earlier limits would still stand.

The known lower limit is far below that. Ariel Procaccia proved in 2009 that the number of questions must grow at least as fast as the square of the number of people. If the new variant holds, the truth lies somewhere between the square and roughly the sixth power. Where exactly is unknown.

**Things that can’t be cut: no envy once any single thing is removed** (EFX for short). For three people it was proved in 2020 that this can always be done. For four or more people whose points simply add up, there is neither a proof nor a counterexample. For chores instead of goods, a paper of 2026 gives counterexamples, so with four people or more it is sometimes impossible. For three people sharing chores the question is open.

**Another guarantee:** everyone gets at least what they could secure by making n piles themselves and taking the worst one. That sounds modest, but it can’t always be done either. There are counterexamples from three people on. More than two thirds of that value can be guaranteed.

Preprints can be wrong, and can be improved. This chapter may need rewriting in a few months. {.take}

## What should you ask first, next time you split something? {#ch11}

::: strings
toc: What to ask first
:::

Don’t start with “What is fair?” Start with “Which kind of fair do we mean?” {.law}

An office moves, and three people argue for an afternoon over three desks (the example is invented). One says seniority, one says draw lots, one says first come, first served. They aren’t disagreeing about the result. They are answering three different questions.

{.qs}
- **Who counts, and is everyone’s claim the same size?** Every method here starts from this, and none of them answers it. (Chapter 4) {#q1}
- **Can it be cut? Can money even it out?** If either is possible, you have many more options. (Chapters 4 and 5) {#q2}
- **Do we all want the same thing?** It is good news if you don’t. The more tastes differ, the better the chance that everyone gets more than an average share. (Chapters 1 and 4) {#q3}
- **What could we least accept?** Someone getting too little, someone wanting to swap, someone paying more than going alone, or something good going to waste? (Chapters 3, 4 and 6) {#q4}
- **Where do the numbers come from, and does it pay to lie?** The best formula is only as reliable as what goes into it. (Chapters 7 and 9) {#q5}
- **Can we settle the rule before settling who is who?** (Chapter 9) {#q6}

Sometimes the answer is not to calculate at all. Between people who are close, one may be glad to give way and the other remember it, and that can matter more than a division without envy. For why such give and take can last, see [[why-strangers-cooperate#ch2|Why Strangers Cooperate, Chapter 2]]. Sharing out seats in a parliament has rules and paradoxes of its own, in [[same-votes-different-winner#ch7|Same Votes, Different Winner, Chapter 7]]. Whether it is enough that everyone counts equally is a question that [[what-is-the-trolley-problem#ch2|The Trolley Problem Explained, Chapter 2]] takes up from the other side. And for practice in saying plainly what is being given up, there is the lesson [[ethics-decisions|Ethical Decisions]].

Back to the question at the start. **“Fair” has several exact meanings: enough, no envy, equally pleased, no waste, each paying for the cost they bring. Each can be checked, and some can be guaranteed. Sometimes they go together. When they don’t, somebody has to say which one is being given up, and why.** No algorithm does that step. {#p.sum .sum}

If you take away one thing: before you split anything, let everyone say what they could least accept. It is often quicker than a formula. {.take}

::: footer
**Sources.** Cake: S. Brams and A. Taylor, *American Mathematical Monthly* 102 (1995, pages 9 to 13 and 16 read), from which the steps and dates of Steinhaus, Banach and Knaster, Selfridge and Conway are taken; A. Procaccia, IJCAI 2009 and the survey in *Communications of the ACM* (2013); W. Stromquist (2008); H. Aziz and S. Mackenzie (2016, arXiv 1508.05143 and 1604.03655); S. Mackenzie and M. Suzuki (2026, arXiv 2610.28535, preprint); H. Aziz (2026, arXiv 2611.30002, preprint, with the statement of the machine-checked theorem in its Lean archive). Seabed mining: UN Convention on the Law of the Sea, Annex III, article 8. Rent: F. E. Su, *American Mathematical Monthly* 106 (1999, full text); Y. Gal and others, *Journal of the ACM* 64 (2017); F. Frick and others (2017); L. Dufton and K. Larson, IJCAI 2011, on honesty and envy. Fares: S. Littlechild and G. Owen (1973, abstract only). Shapley value: Y. Shoham and K. Leyton-Brown, *Multiagent Systems* (section 12.2); lecture notes by S. Airiau (2012); MathWorld; S. Lundberg and S.-I. Lee (2017). Talmud: Bava Metzia 2a and Ketubot 93a in the Soncino English translation; R. Aumann and M. Maschler, *Journal of Economic Theory* 36 (1985). Things that can’t be cut: B. R. Chaudhury and others (2020); W. He and B. Tao (2026, arXiv 2606.08872); D. Kurokawa and others, *Journal of the ACM* 65 (2018). Experiments: M. Kyropoulou, J. Ortega and E. Segal-Halevi (arXiv 1810.08243). The list with links is in BRIEF.md in the page’s source folder.

**Models.** Labs 1 and 2: tastes add up, and the cake for three is computed in exact fractions, without rounding. Lab 3: all 81 divisions are checked one by one. Lab 4: benefit is value minus price, on a grid of 50 euros. Lab 5: one straight road with three stops. Lab 6: the exact solution of each rule. The people, tastes, values and fares are invented. The Talmud’s three sets of numbers are not. Wherever the text says that every case was checked, the test program that comes with the page does so again on each run.

Written by Claude Code (claude-opus-5-6) and checked against the sources above while writing. No human expert has reviewed it.
:::

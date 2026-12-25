---
lang: en
title: Cellular Respiration Explained: How Cells Turn Food into ATP
desc: Cellular respiration step by step: glycolysis, the Krebs cycle, electron transport and the spinning ATP synthase, and why books say 38, 32 or 30 ATP.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.mv: {v} mV
u.kj: {v} kJ/mol
u.kjg: {v} kJ/g
u.times: {v} times
:::

# Cellular Respiration Explained: How Cells Turn Food into ATP {#hero}

::: strings
kicker: Biology · Cells · A hands-on essay
:::

**This is popular science, not medical advice; an AI wrote it, and no doctor has checked it.** It explains how things work and cannot judge anyone's own case. {#nodoc .note}

You eat sugar.<br>Your muscles spend a different molecule. What happens in between? {.sub}

Cells take food apart in small steps and pull electrons out of it. The electrons are passed down from one stage to the next, and at the end oxygen takes them. The energy they give up on the way pushes protons across a membrane. The only easy way back for the protons is through a machine that spins, and every turn of it puts together three molecules of **ATP**, which is what muscles, nerves and protein-building run on. **So the oxygen you breathe in is there to catch electrons at the end, and the carbon in the carbon dioxide you breathe out comes from your food.** By today's textbook count, one glucose yields at most 30 to 32 ATP. {.lead}

You need no chemistry; names come only when they are useful. The figures come from sources that I opened, and where I read only an abstract or a second-hand report, the page says so. The models are simplified, and settings I chose myself are marked as mine. None of them asks for your own data, and there is no advice here on diet or supplements. {.note}

## Is cellular respiration the same as breathing? {#ch1}

::: strings
toc: What cellular respiration is
:::

No. Breathing moves gases: oxygen in, carbon dioxide out. Cellular respiration uses that oxygen to take food apart and make ATP, and it goes on in nearly every cell. {.law}

Run up five flights of stairs and you pant. The lungs do the panting, but it is the legs that want the oxygen. Blood carries it [[blood-circulation|from the lungs to the leg muscles]]. Inside each muscle cell are small structures called **mitochondria** ([[cell-structure#step2|where they sit in a cell]]), and most of the oxygen is used up there. That is **cellular respiration**. Its equation takes one line:

glucose + 6 oxygen → 6 carbon dioxide + 6 water + energy

Burning a spoonful of sugar has exactly the same equation. It gives only the beginning and the end. The interesting part is the middle, and it has five stages:

::: diagram dg-chain keys=dg.chain
cap: Figure 1. The thread of this essay. Each stage hands the energy on in a new form; the proper names come later. Schematic.
aria: Five boxes from top to bottom, joined by arrows: food, electrons, a proton difference, a turning machine, ATP
a1: Food
b1: electrons sit on its carbon chains
a2: Electrons
b2: taken off, passed down step by step
a3: Protons on one side of a membrane
b3: like water behind a dam
a4: A turning machine
b4: protons flow through and spin it
a5: ATP
b5: the small change that cells spend
:::

A **proton** is a hydrogen atom that has lost its electron. It is written H⁺ and carries one positive charge. Electrons and protons are the two main characters from here on.

**Plants respire too.** By day they use light to build sugar ([[photosynthesis#step1|photosynthesis]]), which is the same equation written backwards. But to live, they also have to take sugar apart and make ATP, and they do that [[photosynthesis#step3|day and night]]. The two processes run in opposite directions with related machinery: both rely on a proton difference across a membrane, and both make ATP with a machine that spins.

Opposite directions doesn't mean the same film run backwards. Photosynthesis gets its energy from light and has its own steps in between. Figure 1 also leaves out a side road: a small part of the ATP is made directly, without a membrane. Chapters 3 and 4 come to that. {.take}

## Why don't cells just burn sugar? And what does ATP really release? {#ch2}

::: strings
toc: What ATP is
:::

A flame gives only heat, and a cell can't do its work with heat. It needs energy in small amounts, delivered to the right place. ATP is one such amount, and its energy isn't “stored in a bond”. {.law}

A [[how-an-engine-moves-a-car#ch2|car engine]] burns petrol and lets hot gas push a piston, which takes a large difference in temperature. A cell has the same temperature all over, so [[carnot-cycle#step4|the heat engine's way]] is closed to it. Burnt in one go, a mole of glucose gives 2,805 kJ of heat, about {=ch2.mult} times what a cell gets from splitting a mole of ATP. Spend that much on one small job and nearly all of it is wasted. So cells take sugar apart in dozens of small steps, each run by its own [[enzymes#step0|enzyme]].

**ATP (adenosine triphosphate)** is a small molecule with three phosphates in its tail. Where energy is needed, water takes off the last one, leaving **ADP** and a loose phosphate. (Karl Lohmann discovered ATP in 1929. Fritz Lipmann showed around 1940 that it carries energy all over the cell, and he coined the phrase “energy-rich phosphate bonds”. The phrase stuck, and so did a misunderstanding.) You often read that energy is stored in the phosphate bond and set free when the bond breaks. That is the wrong way round. **Breaking a bond always costs energy.**

So where does the energy come from? From the balance of the whole reaction. New bonds form, and the products are more comfortable than ATP was:

{.ex}
- Several negative charges are crowded together on ATP's tail and push each other apart. After the split they are shared between two molecules. {#a1}
- A loose phosphate can spread its charge more evenly. {#a2}
- Water can surround the two pieces better than it could the one. {#a3}

More comes back than was paid, and the difference is what the cell can use. (The three reasons are from an open biochemistry textbook, which calls the term “high-energy bond” absolutely wrong. A 2025 study looked at pictures of this reaction in biology textbooks and found that 64 percent left out the water that takes part in it.)

::: diagram dg-atp keys=dg.atp
cap: Figure 2. Top: ATP and water become ADP and phosphate. The negative charges are less crowded, and water (blue dots) surrounds the products better. Bottom: first you pay, then more comes back; the green arrow is the gain. Schematic, heights not to scale.
aria: Above, ATP with three phosphates in a row, an arrow, then ADP and a separate phosphate. Below, an energy curve that climbs a hill and ends lower than it began
l: ATP + water
r: ADP + phosphate
y: energy
start: start
break: breaking: a cost
form: new bonds, more room,
form2: more water: paid back
net: the gain
end: end
:::

How big is the difference? Under standard conditions it is {=ch2.std} kJ per mole. In a cell it is larger, because cells keep far more ATP than ADP, a long way from balance. With ten ATP to each ADP (phosphate at 10 millimoles per litre, 37 °C) it comes to {=ch2.cell} kJ. [[which-way-reactions-go#ch8|The essay on which way reactions go]] works this out and shows how ATP drags other reactions along. So what a cell spends isn't something hidden inside the ATP molecule. It is **the distance from balance**: by rebuilding ATP all the time, the cell keeps the ratio of ATP to ADP at about a hundred million times what it would be at balance. If the two ever reached balance, splitting ATP would be worth nothing.

**How much do you get through in a day?** A body holds little ATP and rebuilds it as fast as it is spent, so the daily flow can be worked out from the energy. Take the example from [[why-weight-is-hard-to-lose#ch1|the essay on weight]]: a man of 90 kg who uses about 1,800 kcal a day at rest and about 2,900 in total.

{.ex}
- Suppose all the energy comes from glucose, and each glucose gives the highest count of chapter 7 ({=ch7.full} ATP), with nothing lost. That makes {=ch2.dayHi} kg of ATP for the whole day, or {=ch2.restHi} kg for the resting part alone. {#w1}
- Now take off two things. A tenth of the oxygen is used outside mitochondria, and about a fifth of what mitochondria use only makes up for protons that leak back (estimates from a 1997 review, of which I read the abstract). That leaves {=ch2.dayLo} kg for the day and {=ch2.restLo} kg at rest. {#w2}

So he makes about 60 to 80 percent of his own weight in ATP each day, or 40 to 50 percent counting rest alone. The Nobel press release of 1997 says about half the body's weight at rest, which fits. “You make your own body weight in ATP every day” is a popular line. It has the right size, and for someone light who uses a lot of energy it may be spot on, but it isn't a measurement that holds for everyone. The kilograms change from person to person, because they follow the energy used. The formula used in that essay, applied to a woman of 40 who is 1.65 m tall and weighs 60 kg, gives about 1,270 kcal at rest and 2,030 in all, which makes {=ch2.wLo} to {=ch2.wHi} kg of ATP a day. That is again some 60 to 85 percent of body weight.

These kilograms are worked out, not weighed. Fat gives slightly different ATP per unit of energy than sugar, and leakage differs between people and between tissues. The {=ch2.cell} kJ also shift with concentrations: one textbook gives 57 for a living cell. {.take}

## How can a cell split sugar without oxygen? {#ch3}

::: strings
toc: Glycolysis
:::

It lays out two ATP, cuts six-carbon glucose into two pieces of three carbons, and gets four back. That is a profit of two, and no oxygen is needed. {.law}

This stage happens outside the mitochondria, in the fluid of the cell. It is called **glycolysis**, which simply means splitting sugar. First, glucose has to get in. Cells of the gut and kidney [[membrane-transport#step10|pull it in with the help of a sodium difference]]; most others let it flow in from where there is more of it.

Fresh glucose is stable, and it could slip out again. So the cell attaches two phosphates to it, at a price of two ATP. Now it can't leave, and it is easier to cut.

::: diagram dg-half keys=dg.half
cap: Figure 3. Green balls are carbon atoms. A six-carbon sugar becomes two three-carbon pieces. The cell pays 2 ATP, gets 4, and loads two “carriers”. There are ten steps in between; only the two ends are drawn.
aria: Six linked green balls are cut into two groups of three. Beside them: first pay two ATP, then get four ATP and load two carriers; at the bottom, a net gain of two ATP
sugar: glucose: 6 carbons
pay: pay 2 ATP
pay2: phosphates go on
get: get 4 ATP
load: load 2 carriers
pyr: two pyruvates, 3 carbons each
net: Net: 2 ATP and 2 loaded carriers
:::

The **carriers** in the picture matter for everything that follows. A carrier is a small molecule that picks up electrons, takes them somewhere and comes back empty. Empty, it is called NAD⁺; loaded with two electrons, it is **NADH**. Think of handcarts. There are only so many of them. A full one has to be unloaded, and if it can't be, the work that fills it stops too. All of chapter 8 is about that.

What is left are two three-carbon pieces called **pyruvate**. Most of what the sugar has to give is still to come.

Nearly all living things have this route, with small variations. There are other ways to take glucose apart, which I leave out. {.take}

## Where does the carbon dioxide you breathe out come from? {#ch4}

::: strings
toc: The Krebs cycle
:::

The remaining carbon is taken off atom by atom and leaves as carbon dioxide, while its electrons go into carriers. This stage makes very little ATP directly. Its real product is cartloads of electrons. {.law}

Pyruvate enters the mitochondrion and at once loses a carbon, which leaves a piece of two. That piece is hard to take apart by itself, so the cell **attaches it to a helper with four carbons**. That makes six. Two carbons are then removed, the helper is back in its old form, and it takes the next piece. Since the helper isn't used up, the drawing is a circle.

::: diagram dg-wheel keys=dg.wheel
cap: Figure 4. Two carbons come in, two leave as carbon dioxide, and the four-carbon helper is back where it began. One glucose takes two rounds. The two carbons that leave aren't the same two that have just come in.
aria: A ring. At the top a two-carbon piece joins to make six carbons; on the right two carbon dioxide leave; on the left four carriers are loaded; at the bottom the four-carbon helper and one ATP
in: 2 carbons in
mid: join, cut
mid2: reuse helper
out: 2 CO₂
out2: exhaled
car: 4 loads
car2: 3 big, 1 small
atp: 1 ATP
atp2: (or its cousin GTP)
:::

This circle is the **Krebs cycle**, also called the citric acid cycle or TCA cycle. Hans Krebs put the whole of it together in 1937, working with the flight muscle of pigeons. Albert Szent-Györgyi had already found several of its important reactions.

Now you can count the loads. For one glucose, glycolysis gives 2, the first carbon lost from the two pyruvates gives 2, and two rounds of the cycle give 6. There are also 2 small loads on another carrier (FADH₂), which will bring in less. And there are 2 ATP made directly. All of the sugar's carbon has now gone, and not one electron has reached oxygen yet.

**So the carbon in the carbon dioxide you breathe out came from food. The oxygen you breathed in didn't turn into it.** That oxygen appears only in the next chapter, and it ends up as water.

What is worth remembering isn't the name of each molecule in the circle but what goes in and what comes out. The real cycle has many side roads: cells take building material from it and top it up elsewhere. “Round and round” is the bookkeeping, not the journey of each carbon atom. {.take}

## How does the electron transport chain push protons out? {#ch5}

::: strings
toc: Electrons and protons
:::

Electrons run downhill from the carriers to oxygen. The energy they give up pushes protons to the other side of a membrane, and that turns the membrane into a charged battery. {.law}

A mitochondrion has two membranes, and the inner one is folded many times. In it sit several pumps made of protein. A full carrier hands its electrons to the first pump, and they pass from one to the next. At each step down they give up a little energy, and the pump uses it to push protons from the inside to the outside. The last pump hands the electrons to **oxygen**, which also picks up protons and becomes water.

::: diagram dg-membrane keys=dg.membrane
cap: Figure 5. The inner membrane of a mitochondrion. Electrons (blue) move from left to right, protons (red) are pushed out, and at the end oxygen takes the electrons and becomes water. The protons come back through the machine on the right and make ATP. Schematic: real pumps aren't lined up this neatly, and one stage that pushes no protons is left out.
aria: A horizontal membrane with three pumps in it. A blue line passes through them from left to right, and red protons are pushed up. On the right, a machine lets protons back down and makes ATP
out: outside: more protons, positive
in: inside: fewer protons, negative
e: full carriers
o: oxygen
o2: becomes water
atp: ATP
pump: pumps
:::

Here you can see why oxygen can't be missing. With nothing to take its electrons, the last pump stays full, then so does the one before it, and the queue reaches all the way back, like traffic behind a closed toll gate.

Two forces pull the protons back in. There are more of them outside: that is the **concentration difference**. And the outside is more positive: that is the **voltage**. Together they can do work. The [[membrane-transport#step4|sodium pump]] also builds a difference across a membrane, but it pays for it with ATP, about 15 to 20 percent of the energy you use at rest. Mitochondria go the other way and use a difference to make ATP.

::: lab ch5-model
model.title: The proton battery: how much is enough for one ATP?
model.how: Lower the voltage first and find where it stops being enough. Then switch to the chloroplast, set the voltage to 0, and try to make ATP from the acidity difference alone.
ctl.v: Voltage across the membrane (mV)
ctl.h: Acidity difference (pH units)
m.l: Whose machine
m.mito: Animal mitochondrion
m.chloro: Plant chloroplast
cv.aria: Above, a membrane with protons and charges on both sides. Below, a bar made of a voltage part and an acidity part, with a line marking how much is enough
cv.out: side with more protons
cv.in: side with fewer
cv.v: voltage
cv.h: acidity
cv.need: enough: {n}
read.pmf: Combined force
read.each: Per mole of protons
read.per: Protons for one ATP
read.got: On offer / needed
say.back: Only {p} mV, which isn't enough. These protons offer {g} kJ, and ATP costs {c}. The machine would sooner <em>run backwards</em>, splitting ATP and pushing protons out.
say.even: {p} mV is <em>just about balance</em>. Making and splitting ATP are equally easy, so hardly any is gained.
say.make: {p} mV, above the {n} mV that are needed. The protons offer {g} kJ and ATP costs {c}, so <em>ATP can be made</em>.
say.high: {p} mV is more than enough. The highest value quoted below is about 230 mV, in rat-liver mitochondria at rest, and this is above it. Real membranes leak, so a force like this is <em>hard to keep up</em>.
say.bath: There is almost no voltage, and the acidity difference alone gives {p} mV. This is like Jagendorf's <em>acid bath</em>: ATP without any light.
:::

At 37 °C, one pH unit is worth about {=ch5.ph} mV. Mitochondria taken from rat liver had about 170 mV in all while they were busy making ATP, and about 220 to 230 when they weren't. At 170, a mole of protons gives {=ch5.each} kJ, and the protons needed for one ATP give {=ch5.got}, comfortably more than the {=ch2.cell} it costs.

**At first hardly anyone believed this.** In the 1950s researchers were hunting for a “high-energy intermediate”, a molecule that would hand the energy on to ATP. In 1961 the British biochemist Peter Mitchell proposed that there was no such molecule: the link was the proton difference across the membrane. The Nobel award speech later recalled that the idea was received with reservation, because it was unorthodox and rested on little experimental evidence. The plant biochemist André Jagendorf remembered hearing him for the first time:

“His words went into one of my ears and out the other, leaving me feeling annoyed [that] they had allowed such a ridiculous and incomprehensible speaker in.”

It was his colleague Geoffrey Hind who read the paper and asked whether it might explain their results. In 1966 Jagendorf and E. Uribe soaked chloroplasts in acid and then moved them, in the dark, into an alkaline liquid. ATP appeared, with no light and no flow of electrons, only a difference in acidity. Mitchell made his own key measurements mostly with Jennifer Moyle, and the two founded the Glynn research institute together. In 1974 Efraim Racker and Walther Stoeckenius made small bubbles from soybean lipids and put in a light-driven proton pump from a salt-loving microbe and the ATP machine of a cow. Under light, they made ATP. The parts came from three kinds of living things and had only the proton difference in common. In 1978 Mitchell was awarded the Nobel Prize in Chemistry, alone. He wasn't right about everything. The last pump does push protons out, as Mårten Wikström argued against him, and on how the machine makes ATP it was Paul Boyer who was right: see the next chapter.

### When the chain is blocked: cyanide and carbon monoxide {#poison .sub3}

Cyanide jams the last pump. Oxygen may be right there, but the electrons can't get to it. Carbon monoxide can jam the same place, but it does most of its harm earlier, in the blood: it takes the seats that oxygen should have in red blood cells, so oxygen doesn't arrive. Both can kill quickly, because the heart and brain can't do without fresh ATP.

**Carbon monoxide poisoning is an emergency.** The UK's National Health Service (NHS), on its <a href="https://www.nhs.uk/conditions/carbon-monoxide-poisoning/" rel="noopener">page about it</a> (reviewed 16 December 2025), says to “go outside” if you think you might have it, and “do not go back into the affected building until you have got advice”. It says to call 999 or go to A&E if you think you or someone else has been exposed and “are finding it hard to breathe”; “have suddenly become confused”; “have lost consciousness”; “are feeling weak”; or “have chest or muscle pain”. For symptoms that only might be carbon monoxide, it gives the UK advice line, 111. Emergency numbers: 911 in the US, 999 in the UK, 112 in the EU, 120 in mainland China. {#co}

Carbon monoxide has no colour and no smell. Charcoal, stoves, gas water heaters, generators and cars running in a garage all make it. The same page lists headache, dizziness, feeling sick and weakness among the symptoms, and says that they may get worse in the affected building and better outside. First on its list for prevention is a carbon monoxide alarm. {#co2}

(Based on safety pages of the UK's NHS, December 2025, the US Consumer Product Safety Commission, the US EPA, New York City's health department, the Beijing Municipal Health Commission, December 2024, and the EU's page on 112.)

The model tells you whether ATP can be made, not how fast, and it doesn't show how the protons were pushed out. It puts both machines at 37 °C and charges both the same price for ATP; that is my choice. Where the number of protons per ATP comes from is in the next chapter. The 170 mV were measured in mitochondria taken out of their cells. In living rat neurons at rest, the voltage part alone was about 139 mV on average (abstract only). And recent microscopy has found different voltages in different folds of the same mitochondrion. {.take}

## Does ATP synthase really spin? {#ch6}

::: strings
toc: ATP synthase, the spinning machine
:::

Yes, and it has been filmed. Protons push a ring in the membrane round, one after another. A shaft turns with the ring and stirs the head above it, and every turn releases three ATP. {.law}

The machine is called **ATP synthase**, and it is a [[why-atoms-stick-together#ch9|folded protein]] like the pumps. In the membrane it has a ring of identical units, each with a seat for one proton. A proton gets on at one side, rides almost all the way round and gets off on the other side. The ring carries a crooked shaft. The top of the shaft sticks into a head that stands still, and the head has three pockets.

With every third of a turn, each pocket changes shape. It loosely holds an ADP and a phosphate, then squeezes them, and they are ATP; then it opens and lets go. Paul Boyer worked this out by following marked atoms (isotopes) through the reaction, and he found something unexpected: **the energy isn't mainly needed for the moment of joining, but for getting a firm hold of the ingredients and for making the pocket let go of the finished ATP.**

::: lab ch6-model
model.title: Turn the ATP synthase
model.how: Go step by step first and watch what each third of a turn does. Then let it run, and finally reverse it. On screen a turn takes 6 seconds. The real machine makes about 100 turns a second, so this is slowed down about 600 times.
r.l: Units in the ring
r.8: 8 (cattle)
r.10: 10 (yeast)
r.14: 14 (spinach chloroplast)
d.l: Direction
d.make: Protons flow in, make ATP
d.split: Split ATP, push protons
btn.run: Keep turning
btn.pause: Pause
btn.step: One third of a turn
cv.aria: On the left, the ring in the membrane, made of small circles, most of them carrying a red proton. On the right, the head with three pockets, which in turn hold the ingredients, squeeze them into ATP, and open
cv.ring: ring in the membrane
cv.head: head, 3 pockets
cv.p: proton
cv.open: open
cv.loose: holding ingredients
cv.tight: squeezed: ATP
read.turns: Turns
read.protons: Protons through
read.atp: ATP
read.per: Protons per ATP
say.zero: Not moving yet. This ring has {n} units, so a full turn takes <em>{n} protons</em>. Whatever the ring size, a full turn makes 3 ATP.
say.make: Protons through so far: {p}. ATP released: <em>{a}</em>. On average each one takes {r} protons. (The number of units doesn't divide by 3, so the two counts match up only after whole turns.)
say.split: Running backwards. ATP split so far: <em>{a}</em>. Protons pushed out: {p}. This is how it turned in the film described below.
:::

The ring of cattle has 8 units. Walker's group counted them in 2010 and inferred that all animals with a backbone have the same. That makes 8 protons for 3 ATP, or {=ch6.h8} each. Rings in yeast, bacteria and chloroplasts mostly have 10 to 15. Spinach has 14, which makes {=ch6.h14} each. A larger ring gets by with a weaker push but needs more protons for each ATP, just like a low gear on a bicycle.

**How do we know that it spins?** In 1994 John Walker, with J. P. Abrahams, Andrew Leslie and R. Lutter, published the structure of the head. Its three pockets had three different shapes, as Boyer had said. In 1997 Hiroyuki Noji, Ryohei Yasuda, Masasuke Yoshida and Kazuhiko Kinosita Jr. fixed the head upside down on glass and attached a glowing thread to the shaft. When they added ATP, the thread went round under the microscope, always in the same direction, for more than 100 turns. Later they saw that it moves in steps of 120 degrees, exactly a third of a turn.

::: diagram dg-noji keys=dg.noji
cap: Figure 6. The experiment of 1997. The head is stuck upside down on glass with its shaft pointing up and a glowing thread on top. Fed with ATP, it swings the thread round. Schematic and not to scale: the real thread is far longer than the machine.
aria: A head of three lobes stuck to a glass plate, a shaft rising from its middle, and a green thread on top of the shaft with a curved arrow showing that it turns
glass: glass
fil: glowing thread
head: head
head2: held still
atp: ATP in
cam: seen from above
:::

In that film the machine ran backwards: it split ATP and drove the shaft. In 2004 Hiroyasu Itoh and colleagues put a tiny magnetic bead on the shaft and dragged it the other way with magnets. ATP really did appear. Turned in the right direction, a plain mechanical push becomes chemistry.

Boyer and Walker shared one half of the 1997 Nobel Prize in Chemistry. The other half went to Jens Skou, who discovered the sodium pump.

The drawing makes a ring of 14 as wide as a ring of 8, which it isn't. The model also assumes that no proton slips through for nothing, and leaves out the constant jostling of molecules. Of the papers on the 120-degree steps and the magnets I read only the abstracts. {.take}

## How many ATP does one glucose make: 38, 36, 32 or 30? {#ch7}

::: strings
toc: How many ATP per glucose
:::

Today's textbooks mostly say 30 or 32. Older ones say 38 or 36, because people assumed that each load of electrons must buy a whole number of ATP. The food hasn't changed; what we know about the machine has. {.law}

Take three free textbooks from the same publisher. The one on microbiology says up to 38, the one on anatomy says 36, and the one on biology says that it varies. It looks as if somebody had made a mistake. In fact, they count in different ways.

First, the part nobody disputes, which you counted in chapters 3 and 4. Four ATP are made directly, 2 net in glycolysis and 2 in the cycle. There are 10 big loads of electrons and 2 small ones. The only question is **how many ATP one load buys**.

{.ex}
- **The old way: 3 for a big load, 2 for a small one.** People thought that the energy was handed over in packets, so the numbers had to be whole. 4 + 10 × 3 + 2 × 2 = 38. {#r1}
- **Today's textbooks: 2.5 and 1.5.** A big load pushes out 10 protons, a small one 6, and each ATP takes about 4. 10 ÷ 4 = 2.5 and 6 ÷ 4 = 1.5. The total is 32. {#r2}
- **Counting with the ring of 8:** a turn takes 8 protons for 3 ATP, plus 3 more to bring the ingredients in and the product out. That is {=ch6.all} per ATP. A 2017 paper followed every step in this way and arrived at a maximum of about {=ch7.full}. {#r3}

There is one more difference, and it concerns the 2 loads from glycolysis. They are filled outside the mitochondrion and can't get in; they can only pass their electrons on. One route loses almost nothing (the malate–aspartate shuttle). The other is cheaper, and the load then counts as a small one (the glycerol phosphate shuttle). That turns 38 into 36, 32 into 30, and {=ch7.full} into {=ch7.cheap}.

::: lab ch7-model
model.title: The account of one glucose
model.how: Switch between the three ways of counting and see which bars change and which don't. Then change the route for the outside loads, and finally let some protons leak back.
r.l: Which account
r.old: Old books (3 and 2)
r.book: Today's textbooks (2.5 and 1.5)
r.ring8: Ring of 8, every step
s.l: Route for the 2 outside loads
s.full: Full value
s.cheap: Cheaper
ctl.leak: Protons that leak back
route.full: the full-value route
route.cheap: the cheaper route
cv.aria: Six horizontal bars: ATP made directly in glycolysis, directly in the cycle, and ATP from four groups of carriers
cv.glyc2: glycolysis, direct
cv.cycle2: cycle, direct
cv.eGlyc: 2 loads from glycolysis
cv.eLink: 2 loads from pyruvate's first carbon
cv.eCycle: 6 loads from the cycle
cv.eLow: 2 small loads from the cycle
read.total: ATP in all
read.direct: Made directly
read.el: Made with protons
read.rate: Per big / small load
say.old: The old count, by {s}: <em>{t} ATP</em>. Every load buys a whole number.
say.book: Today's textbook count, by {s}: <em>{t} ATP</em>.
say.ring8: Every step counted, by {s}: <em>{t} ATP</em>. The cycle's 2 direct ATP are made inside, and moving them out costs protons too, so they count as 1.45.
say.leak: With {k} leaking back, <em>{t} ATP</em> are left out of {m}. The ones made directly aren't affected.
:::

So the numbers answer different questions. In an exam, use the one in your own textbook. If somebody wants the truth, the best answer is **“a little over thirty at most, and fewer in practice”**. Fewer, because membranes leak. At rest, about a fifth of the oxygen that mitochondria use only makes up for protons that have leaked back. With a leak of a fifth, {=ch7.full} becomes {=ch7.leak}.

**Is that efficient?** Take 32 ATP. Valued at the standard {=ch2.std} kJ, they are worth about {=ch7.effStd} percent of the heat that glucose gives when it burns. Valued at the {=ch2.cell} kJ of a real cell, it is about {=ch7.effCell} percent. You will meet both figures, and they differ only in the price put on ATP. The rest becomes heat, which is one reason why you are warm.

**Sometimes the leak is on purpose.** Babies and hibernating animals have **brown fat**. Its mitochondria carry an extra protein (UCP1) that lets protons straight back in, past the machine. That makes no ATP, only heat. For a long time adults were thought to have hardly any. In 2009 several groups found it in some adults with medical scanners. One looked at five healthy volunteers, in whom it took up about 15 times as much glucose in the cold. Another went through a large number of hospital scans and saw it in 7.5 percent of the women and 3.1 percent of the men. (I read all of these as abstracts.) How much it does in adults is still being studied, and it isn't a way to lose weight.

This account is an upper limit. It assumes that glucose is taken apart completely, that no material is borrowed on the way, and that all protons use the front door. In cells that is rare. One item is also in dispute: whether the first pump pushes 4 protons per load or 3. If it is 3, all the totals based on protons go down. {.take}

## What do cells do without oxygen? Is lactic acid bad? {#ch8}

::: strings
toc: Life without oxygen
:::

Without oxygen the full carriers can't unload, and then even glycolysis stops. Fermentation is a way to unload them: it puts the electrons back on to pyruvate, so that empty carriers can go on earning those two ATP. {.law}

You sprint for a bus. Your leg muscles suddenly need a lot of ATP, more than their mitochondria can deliver. Glycolysis steps in, but every glucose it splits fills two carts, and there are only so many carts.

::: diagram dg-loop keys=dg.loop
cap: Figure 7. Fermentation is about the carriers, not about its product. Full carriers give their electrons back to pyruvate, and the empty ones are used again. No new ATP is made here.
aria: Glycolysis above, fermentation below, pyruvate between them. On the right an arrow takes full carriers down; on the left a dashed arrow brings empty ones back up
top: Glycolysis: a gain of 2 ATP
top2: needs empty carriers
pyr: pyruvate
bot: Fermentation: electrons go back
bot2: lactate, or alcohol and carbon dioxide
full: full
empty: empty
no: This stage makes no ATP itself
no2: it keeps the stage above running
:::

Yeast breaks a carbon off pyruvate and puts the electrons on what is left, which gives alcohol and carbon dioxide. [[how-bread-rises#ch4|That is what makes dough rise]]. Muscle puts them straight on to pyruvate and gets **lactic acid**, which in the body exists as lactate.

::: lab ch8-model
model.title: At minute 1, the oxygen drops
model.how: Oxygen is plentiful at the start. Take it down to 0 with “no fermentation” and watch both lines fall. Then choose lactate or alcohol. Finally, bring the oxygen back bit by bit.
ctl.o: Oxygen left after minute 1
f.l: How carriers unload
f.none: No fermentation
f.lac: Makes lactate
f.alc: Makes alcohol
cv.aria: Line chart over six minutes with two lines, ATP supply as a percentage of what is needed and the percentage of empty carriers; a dashed line at one minute marks the drop in oxygen
cv.x: minutes
cv.y: %
cv.atp: ATP supply
cv.free: empty carriers
cv.off: oxygen drops
read.atp: ATP, share of the need
read.per: ATP per glucose
read.use: Sugar use, against normal
read.free: Carriers still empty
w.none: nothing
w.lac: lactate
w.alc: alcohol and carbon dioxide
say.full: There is enough oxygen. The mitochondria unload most of the carriers, the ATP supply keeps up, and sugar is used at <em>{g} times</em> the normal rate.
say.mixed: Both routes are open. Mitochondria unload some of the carriers and fermentation the rest. ATP supply is at {a}, but sugar goes at <em>{g} times</em> the normal rate, with only {p} ATP from each. By-product: {w}.
say.ferm: Sugar is being split at <em>{g} times</em> the normal rate, with only {p} ATP from each, and the supply is at <em>{a}</em> of what is needed. By-product: {w}.
say.short: There is no other way out, so full carriers have to wait for the mitochondria. The ATP supply is at <em>{a}</em> of what is needed.
say.stuck: The empty carriers have run out, and <em>everything stops</em>. There is still sugar, but it can't be split.
:::

Taken all the way, a glucose gives about thirty ATP; fermentation gives two. But glycolysis can run fast, so for a short time it copes. One kind of cell in you lives on it all its life: red blood cells have no mitochondria. They carry oxygen and use none of it.

**Lactate isn't waste, and it doesn't make you sore.** It rises in hard exercise mostly because glycolysis outruns the mitochondria, and it is back to normal about an hour after you stop. An experiment from 1983 makes the point. Running on the flat raised lactate, and nobody was sore afterwards; running downhill didn't raise it, and they were. Soreness the next day fits better with [[what-exercise-changes#ch6|small injuries in the muscle]].

Lactate also gets used. The heart and other muscles burn it, and the liver turns it back into glucose. That second route is the Cori cycle, described in 1929 by Carl and Gerty Cori, who were married. In 1947 Gerty Cori became the first American woman to win a Nobel Prize in science. And when researchers traced carbon through fasting mice in 2017, they found that, except in the brain, most of the sugar carbon entering the Krebs cycle had first travelled through the blood as lactate.

The model is one imaginary cell, not an athlete. I chose the top speed of glycolysis (8 times normal), the number of carriers and how fast everything reacts; only the 32 and the 2 ATP per glucose come from earlier chapters. Even with plenty of oxygen, a little sugar is fermented in the model, so it shows slightly less than 32. Real muscle has other reserves and is rarely without any oxygen. I read the papers of 1983 and 2017 as abstracts. {.take}

## Why does fat hold more energy than sugar? What about protein and alcohol? {#ch9}

::: strings
toc: Fat, protein and alcohol
:::

What a fuel is worth depends on how many electrons it still has to give. Fat is almost all carbon and hydrogen, so it has plenty. Sugar already contains a lot of oxygen, as if it were half burnt. {.law}

The three kinds of food come in by different doors and then share one road:

::: diagram dg-entry keys=dg.entry
cap: Figure 8. Sugar, fat and protein come in at different places, and in the end all of them give up electrons. Protein has several doors (the dashed line shows just one).
aria: Three boxes at the top, sugar, fat and protein, with arrows to a two-carbon piece, then to the cycle, to electrons and to ATP
s: Sugar
s1: cut in two,
s2: lose a carbon
f: Fat
f1: snipped off
f2: 2 by 2
p: Protein
p1: nitrogen off,
p2: several doors
two: a piece of 2 carbons
wheel: cycle
e: electrons → protons → ATP
same: from here on, the road is the same
:::

To compare fuels you don't need a calorie table; you can count atoms. Each carbon can give 4 electrons and each hydrogen 1, while each oxygen has already taken 2. Glucose (C₆H₁₂O₆) has {=ch9.eS} left. Palmitic acid, a common fatty acid (C₁₆H₃₂O₂), has {=ch9.eF}, and alcohol (C₂H₆O) has {=ch9.eA}.

::: lab ch9-model
model.title: Build your own fuel
model.how: Tap glucose, then the fatty acid, and compare the electrons. Now add oxygen atoms one at a time and watch the heat fall. With enough oxygen, there is nothing left to burn.
btn.s: Glucose
btn.f: Palmitic acid (fat)
btn.a: Alcohol
ctl.c: Carbon atoms
ctl.h: Hydrogen atoms
ctl.o: Oxygen atoms
cv.aria: Four horizontal bars. The first is the estimated heat per gram of the molecule you built; the others are measured values for palmitic acid, alcohol and glucose
cv.yours: yours (estimate)
cv.fat: palmitic acid (measured)
cv.alcohol: alcohol (measured)
cv.sugar: glucose (measured)
read.e: Electrons left to give
read.g: Per gram (moles of electrons)
read.est: Estimated heat
read.ox: O₂ needed
say.sugar: This is glucose. Estimate: {x} kJ per gram; measured: {m}.
say.fat: This is palmitic acid. Estimate: {x} kJ per gram; measured: {m}, <em>about two and a half times glucose</em>.
say.alcohol: This is alcohol. Estimate: {x} kJ per gram; measured: {m}, between sugar and fat.
say.rich: Plenty of electrons, like a fat: about <em>{x} kJ</em> per gram.
say.mid: Between sugar and fat: about <em>{x} kJ</em> per gram.
say.poor: Oxygen has already taken many places. Electrons left: {e}. That gives about <em>{x} kJ</em> per gram, about the same as sugar or less.
say.spent: No electrons left to give. Like carbon dioxide, this is <em>already burnt</em>.
say.none: There is more oxygen here than the carbon and hydrogen can supply. Nothing is left to burn.
:::

Measured per gram, glucose gives {=ch9.sugar} kJ, palmitic acid {=ch9.fat} and alcohol {=ch9.alc}. The 9 and 4 kcal per gram for fat and carbohydrate on food labels have their roots here. ATP follows the same pattern: a gram of the fatty acid can make about {=ch9.ratio} times as much as a gram of glucose. That is one reason why bodies keep their long-term reserves as fat. The same energy weighs less.

**Why does one number work for every fuel?** Because they all burn with the same partner. The bond between the two atoms of an oxygen molecule is a weak one for a double bond, so breaking it costs little. The bonds that oxygen then forms, in carbon dioxide and water, are strong. Most of the heat comes from this exchange, and it hardly matters what the fuel is. Each oxygen molecule takes four electrons, so the heat goes by the number of electrons. It also means that the energy isn't hidden in the food alone: **it belongs to food and oxygen as a pair.** {#o2}

Then why don't you sprint on fat? Because fat can only take the road that needs oxygen; it has no shortcut without it. And from the same amount of oxygen, sugar makes about {=ch9.ox} percent more ATP. When oxygen is short, sugar is the better buy.

**Protein** first has to lose the part that contains nitrogen, which mostly leaves the body as urea. The carbon skeletons that remain go in by several of the doors above. Normally the body uses protein as building material, not as its main fuel. **Alcohol** is broken down mainly in the liver, and it loads carriers as well ([[body-in-balance#ch3|how the body deals with alcohol]]). That it supplies energy doesn't make it good for you.

The estimate uses a rough rule: whatever the fuel, a mole of electrons gives about 113 kJ. That is the average of the three measured fuels, and it is within about 4 percent for each of them. The model doesn't check whether your molecule can exist. These are heats in a laboratory vessel, not dietary advice. How much of a food you absorb, and what your weight does, is [[why-weight-is-hard-to-lose#ch3|another matter]]. {.take}

## Where did mitochondria come from, and what is still open? (December 2026) {#ch10}

::: strings
toc: The frontier (December 2026)
:::

Mitochondria descend from bacteria that once lived on their own. That is settled. How they moved in, and into whom, is still being argued about. {.law}

### Settled {#h.set .sub3}

::: diagram dg-origin keys=dg.origin
cap: Figure 9. Two separate cells became one. Mitochondria still keep a small ring of DNA of their own. The drawing is too tidy: nobody knows who made the first move, or how long it took.
aria: Three panels: a large cell next to a small bacterium; the bacterium inside the large cell; a cell with a nucleus and several mitochondria
a: Two cells
a2: each on its own
b: Moved in
b2: how? disputed
c: Mitochondria
c2: with own DNA
note: schematic, not to scale
:::

- **Mitochondria were once bacteria.** In 1967 Lynn Margulis (then publishing as Lynn Sagan) brought this old idea together with what was then known about cells. By her account about fifteen journals had turned the paper down. Boris Kozo-Polyansky in Russia and Ivan Wallin in the United States had suggested similar things earlier. The evidence has grown since: mitochondria have their own DNA, in a ring like that of bacteria, and they divide by themselves. Another of her claims, that the cell's whip-like tails arose the same way, has not held up. The bacterial past also explains why [[how-bacteria-beat-antibiotics#ch2|some antibiotics can harm mitochondria]]. {#n1}
- Almost every living thing whose cells have a nucleus has mitochondria or a remnant of them. In 2016 an exception was reported: a single-celled organism from an animal's gut that has lost them completely. {#n2}

### Disputed {#h.dis .sub3}

- **Who was the host?** Many studies point to a group of microbes called Asgard archaea. Which branch of them is closest to us? Two papers in *Nature*, from 2023 and 2025, give different answers. In 2020 a Japanese team reported that, after more than ten years of work, they had grown one of these microbes in the laboratory. It grows extremely slowly and has long, branching arms. {#n3}
- **Who are the closest relatives of mitochondria?** A 2018 study placed their ancestor outside all known members of a group called Alphaproteobacteria. In 2022 another, with a finer model, also placed them next to that group and not inside it. The details aren't settled. {#n4}
- **Does it help when pumps cluster?** The pumps in the membrane often join up in large groups called supercomplexes. In 2024 researchers saw them clearly inside pig mitochondria. They were thought to speed the electrons up. But in 2023, mice changed so that they had very few of them were healthy. A 2022 study, on the other hand, linked a protein that helps to build them with physical fitness (one of its authors has ties to several companies). {#n5}

### Only a hypothesis {#h.new .sub3}

- **Did life begin at hot vents?** In 2001 Deborah Kelley and colleagues described “Lost City” on the floor of the Atlantic: alkaline springs at 40 to 75 °C that rise from pale stone towers. Where alkaline spring water met a more acidic early ocean across a thin mineral wall, there would have been a proton difference for free. Perhaps the first life ran on such a ready-made battery. In favour of this, almost all living things use proton differences, and reconstructions of our last common ancestor suggest that it lived on hydrogen and carbon dioxide (studies of 2016 and 2024). A critic answered in 2016 that the walls would have been too thick and that there was no machine yet to use the difference. It is a good idea because it can be tested, but it isn't something we know. {#n6}

I read most of the papers in this chapter only as abstracts. When new results come in, this chapter will be the first to go out of date. {.take}

## The whole picture in one go: can you “boost your metabolism”? {#ch11}

::: strings
toc: The whole map, and some popular claims
:::

Carbon becomes carbon dioxide, and oxygen becomes water. The energy that the electrons give up builds a proton difference, which is used to make ATP, and the rest is heat. Whatever claim you hear, ask which of these steps it would change. {.law}

::: diagram dg-map keys=dg.map
cap: Figure 10. Where everything goes, and in which chapter.
aria: Glucose and oxygen at the top; below them five rows saying where the carbon, the electrons, the protons, the oxygen and the ATP go
g: Glucose
o: 6 O₂
c1: Carbon → 6 carbon dioxide
c2: breathed out (chapter 4)
e1: Electrons → 12 carrier loads
e2: passed down (chapters 3 to 5)
h1: Protons → pushed out, flow back
h2: the store in the middle (chapter 5)
w1: Oxygen → water
w2: catches the electrons (chapter 5)
a1: 30 to 32 ATP, the rest is heat
a2: chapters 6 and 7
:::

Try the map on three questions. Think first, then read on. {#try}

{.ex}
- When somebody loses fat, where does it go?<br>→ All its carbon turns into carbon dioxide and is breathed out, and its hydrogen becomes water. The fat didn't “turn into energy”: the energy came from its electrons passing to oxygen. {#t1}
- Sprouting beans left overnight in a vacuum flask warm it up. Why?<br>→ They are respiring. Only part of the energy goes into ATP and the rest is heat straight away. When the ATP is spent, most of that ends up as heat as well. {#t2}
- A book says that one glucose gives 38 ATP. A misprint?<br>→ No, an old account, with 3 and 2 per load. Counted in protons, it is a little over thirty at most. {#t3}

### Some things you may have heard {#claims .sub3}

{.ex}
- **“Coenzyme Q10 gives your cells more energy.”** Coenzyme Q10 does ferry electrons in the membrane of chapter 5. But that the body needs it doesn't mean that more of it gives you more energy. The US National Center for Complementary and Integrative Health calls the evidence on heart disease inconclusive, and its page doesn't claim that healthy people feel more energetic. A 2025 analysis of 24 trials in healthy adults found small, inconsistent effects on exercise performance, with low certainty (abstract only). {#m1}
- **“Top up your NAD⁺ to rejuvenate your mitochondria.”** NAD⁺ is the empty cart. A 2024 review concluded that the basics have to be understood better before NAD⁺ can be raised safely in people. Its authors declare ties to companies that develop or sell such products. {#m2}
- **Products that “activate mitochondria”.** A 2022 review searched the databases for randomised trials in healthy older people and found 6, with 201 participants in all. Some measurements improved, but the authors themselves say that there are too few studies. {#m3}
- **“Fire up your metabolism.”** Your body makes ATP as it is needed; making more isn't better, and you can hardly store any. What does give muscles more mitochondria, with good evidence, is [[what-exercise-changes#ch4|exercise]]. {#m4}

No evidence doesn't mean that something has been shown not to work. It means that the people who say it works can't yet show it. **Tiredness that lasts and has no clear reason can have many causes, and this essay can't tell which.**

I picked just four claims and report what I found in December 2026. Nor does the map fit all living things: some bacteria hand their electrons to nitrate or sulfate in the end and use no oxygen. {.take}

In one sentence: food gives up electrons, electrons push out protons, protons turn a machine, and the machine makes ATP, while oxygen waits at the end to catch the electrons. {#sum .sum}

::: footer
**Sources.** Textbooks: OpenStax Biology 2e, 6.4 and 7.2 to 7.6; Microbiology, 8.3; Anatomy and Physiology 2e, 24.2. ATP hydrolysis: Jakubowski and Flatt, Fundamentals of Biochemistry, 12.2 (LibreTexts); the weak bond of oxygen: Schmidt-Rohr 2020 (PMC7016920); textbook figures: PMC12142379 (2025). ATP counts: Mookerjee et al. 2017 (PMC5409486), Hinkle 2005 (abstract), Wikström and Hummer 2012 (PMC3311377). Ring sizes: Watt et al. 2010 (PMC2947889). Where oxygen and ATP go: Rolfe and Brown 1997 (abstract). Voltages: Gerencser et al. 2012 (PMC3448152, abstract), Wolf et al. 2019 (abstract). Heats of combustion: NIST Chemistry WebBook. History: Nobel Prize website, pages for 1947, 1953, 1978 and 1997; obituary of Mitchell by Crofts, 1993; tribute to Jagendorf by Govindjee, 2017 (source of the quotation); Mitchell 1961; Mitchell and Moyle 1967; Jagendorf and Uribe 1966; Racker and Stoeckenius 1974, as reported in PMC3149375; Noji et al. 1997, Yasuda et al. 1998, Itoh et al. 2004 (abstracts); Rubin 2021 on the Coris (abstract). Lactate: Schwane et al. 1983, Hui et al. 2017, Brooks 2018 (abstracts). Brown fat: Cannon and Nedergaard 2004, Virtanen et al. 2009, Cypess et al. 2009 (abstracts). Cyanide and carbon monoxide: Cooper and Brown 2008 (abstract); NHS (reviewed 16 December 2025), US Consumer Product Safety Commission, US EPA, NYC Health, Beijing Municipal Health Commission (26 December 2024), the EU's page on 112. Origins: Sagan 1967 (abstract); Embryo Project Encyclopedia, Arizona State University; Understanding Science, UC Berkeley; Karnkowska et al. 2016, Martijn et al. 2018, Imachi et al. 2020, Muñoz-Gómez et al. 2022, Eme et al. 2023, Zhang et al. 2025 (abstracts). Supercomplexes: Benegiamo et al. 2022, Milenkovic et al. 2023, Zheng et al. 2024 (abstracts). Vents: Kelley et al. 2001, Weiss et al. 2016, Jackson 2016, Moody et al. 2024 (abstracts). Supplements: NCCIH on coenzyme Q10; Br J Nutr 2025, Migaud et al. 2024, Lippi et al. 2022 (abstracts). BRIEF.md gives the addresses and says how each was read.

**Models.** Chapter 5: voltage plus the pH difference at 37 °C, times the protons per ATP, against {=ch2.cell} kJ. Chapter 6: one proton per ring unit, one ATP per third of a turn. Chapter 7: a sum of all items, checked against the published 33.45 and 31.81 (the paper cut the second one off; rounded, it is 31.82). Chapter 8: one cell with a fixed number of carriers, followed through time. Chapter 9: electrons counted from the formula, 113 kJ per mole of electrons. Any setting without a stated source is this page's own.

Written with Claude Code (claude-opus-5-6); the same model wrote the Chinese and English editions. Nothing here is medical advice.
:::

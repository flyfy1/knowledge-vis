---
lang: en
---

::: strings
back: "← Knowledge Index"
navLabel: "Patterns steps"
pageTitle: "Number Patterns"
tagline: "Push square tables together in a row: 3 tables seat 8, so how many do 100 seat? Count a few, find how many more each time, then write a rule that gives the 100th without drawing it. Matchsticks, dot staircases and the common number patterns are here too."
foot: "Number Patterns · Built with Claude Code (written by claude-opus-5-5, merged and revised by claude-opus-5-6)"
docTitle: "Number Patterns: How to Find the Rule and the nth Term"
category: "Mathematical Foundations"
stage: "Primary"
langLabel: "Language"
sep: ", "
pair: "{n} → {s}"
c0: "Square tables in a row: {n}"
c1a: "Now there are {n} tables"
c1b: "Total people each time (across: number of tables)"
c2: "n = {n}: two long rows + two ends"
quizEmpty: "Type a number first."
quizRight: "Right! 2 × 25 + 2 = {s}."
quizWrong: "{v} is not it. Hint: first the two long rows, 2 per table; then add the 2 at the ends."
shape_triangle: "triangle"
shape_square: "square"
shape_hexagon: "hexagon"
c3a: "{shape} tables in a row: {n}"
c3b: "People in all (across: number of tables)"
c4: "Fewest tables for {S} guests: {n}"
c5a: "A {k} × {k} big square table"
c5b: "Small tables used (across: k)"
c5c: "People round the edge (across: k)"
r5one: "1 × 1: 1 small table, 4 people round the edge. Raise k to see the steps."
:::

## How do you start finding a pattern? Count a few {#step0 h2=h0t pre=1}

::: strings
nav0: "Count a few"
:::

::: html step0-1
k0: "Count a few"
:::

**First, count the first few and write them in a row. Second, subtract each number from the next to see how many more there are each time. Third, write the rule and test it on the next number.** Practise with a row of tables. {#x0p1 .explain}

Push n square tables together in a row. The rules are simple: a square table has four sides and one person sits at each side; where two tables touch, nobody can sit on either side of the join. Drag the slider to change the number of tables; the circles in the picture are the seats. Press “Count them one by one” and the seats get numbered one at a time. {#s0e .explain}

::: html step0-2
s0t: "Square tables in a row: how many people can sit?"
lgTable: "Square table"
lgSeat: "Seat (one on every free side)"
lgUncounted: "Grey = not counted yet"
nTables: "Number of tables n"
countOne: "Count them one by one"
:::

What to try: start with 1 table and press “Count them one by one” — you reach 4. Then try 2 tables, 3, 4… and count each time. The readout keeps every result; line them up and look: how does the number of people change? {#s0hint .hint i18n=text}

::: strings
s0progress: "Counting: {c}/{N}. "
s0readout: "Square tables in a row: {n}. People who can sit: {s}. Counted so far (tables → people): {hist}."
:::

## How many more each time, and why? {#step1 h2=h1t pre=1}

::: strings
nav1: "The difference"
:::

::: html step1-1
k1: "The difference"
:::

4, 6, 8, 10… Neighbours always differ by 2, so 12 comes next. Seeing it in the numbers is not enough: you also need to say **why it is 2 each time**, so you know it will not change later on. {#x1p1 .explain}

We call “the next number minus the one before” the **step**, also called the **difference**: how many more there are this time than last time. Press “Add a table” and a new table slides in from the right: green seats are the ones it brings, red ones are the seats on either side of the join that nobody can use any more. The bars below show the total each time; the “+” above them is the step. {#s1e .explain}

::: html step1-2
s1t: "Each extra table adds how many seats — and why?"
lgNew: "Newly added table"
lgNewSeat: "Green = seats the new table brings"
lgLost: "Red = seats lost at the join"
lgBars: "Bars = total people each time"
lgPlus: "“+” on the arcs = the step"
addOne: "Add a table"
restart: "Start again"
:::

What to try: keep pressing “Add a table” and watch the red seats: every time exactly 2 are squeezed out — one on the right of the old table, one on the left of the new one. Now look above the bars: the step is +2 every time, and the tops of the bars line up along a slanted straight line. “Start again” resets. {#s1hint .hint i18n=text}

::: strings
s1start: "Only 1 table so far: one person on each side, {s} people in all. Press “Add a table”."
s1readout: "Now {n} tables seat {s} people (last time {p}, so {d} more). The new table brings {own} seats of its own (green), but at the join with the table before, one seat on each side is lost (red crosses), {lost} in all: {own} − {lost} = {d}. Totals so far: {list}."
:::

## How do you find the 100th term without drawing it? {#step2 h2=h2t pre=1}

::: strings
nav2: "The 100th term"
:::

::: html step2-1
k2: "The 100th term"
:::

Each table adds 2, so n tables give n lots of 2. Then see what is missing: for 1 table, 2 × 1 = 2, but 4 people can sit, so add 2. The rule is **2 × n + 2**, and 100 tables seat 2 × 100 + 2 = **202 people**. {#x2p1 .explain}

Count the seats a different way: every table has one person on its **top side and bottom side** (cyan) — 2 per table, so n tables give 2 × n people — plus the 2 people at the **far left and far right** (orange). So n tables seat **2 × n + 2** people. A recipe like this, which gives the answer straight from n without drawing, is called a **formula**. {#s2e .explain}

::: html step2-2
s2t: "Can you tell how many sit at 100 tables without drawing them?"
lgPair: "Cyan = 2 per table, top and bottom"
lgEnds: "Orange = the 2 at the ends"
lgDots: "Three dots = tables left out of the picture"
bigN: "Or type a number of tables (1–1000)"
quizPrompt: "Your turn: 25 square tables in a row seat how many people?"
check: "Check"
:::

What to try: drag the slider to 5 and count the cyan and the orange seats — do they match the readout? Then type 100 in the box: the picture shows only the first three tables and the last, yet the readout still gives 202, and the computer’s seat-by-seat count is 202 too. Clear the box and the slider takes over again. {#s2hint .hint i18n=text}

::: strings
s2readout: "n = {n}: one person above and one below each table makes 2 × {n} = {a}; one at each end adds 2. Total 2 × {n} + 2 = {s}. The computer counted the seats in the picture one by one and also got {g}. {hidden}"
s2hiddenNote: "({m} tables in the middle are left out of the picture and shown as three dots.)"
:::

## Matchstick patterns: how many sticks for the nth shape? {#step7 h2=h7t pre=1}

::: strings
nav7: "Matchsticks"
:::

::: html step7-1
k7: "Matchsticks"
:::

A row of squares, with neighbours sharing one stick. Shape 1 takes 4 sticks, shape 2 takes 7, shape 3 takes 10: 3 more each time. {#x7p1 .explain}

::: html step7-4
c7: "A row of shapes made of matchsticks"
lgFirst: "the first stick on the far left"
lgEach: "same colour = the sticks one shape brings"
n7l: "Number of shapes n"
tot7l: "Backwards: how many sticks do I have?"
:::

::: strings
r7one: "n = 1: 1 stick on the far left, and the 1 shape brings {per}: 1 + {per} × 1 = {s} sticks."
r7: "n = {n}: 1 stick on the far left, and each of the {n} shapes brings {per}: 1 + {per} × {n} = {s} sticks."
r7ask: "Type a number of sticks to see how many shapes it makes."
r7fit: "{t} sticks: ({t} − 1) ÷ {per} = {n}. That makes exactly {n} in a row, with none left over."
r7left: "{t} sticks: at most {n} in a row, using {u}, with {l} left over."
r7few: "{t} sticks are not enough: the first shape alone takes {f}."
:::

What to try: drag n up from 1. Each new square needs only 3 sticks, because it shares one side with its neighbour. There is always just one white stick: it is the “+ 1” in the rule. Now switch to triangles and hexagons: the number added each time changes, the “+ 1” does not. Last, type a number of sticks and work backwards. {#x7p5 .hint i18n=text}

::: html step7-2
x7l2i0: "<strong>Write the rule:</strong> 3 more each time; 3 × 1 = 3, which is 1 less than 4, so shape n takes <strong>3 × n + 1</strong> sticks. The 1 is the stick on the far left."
x7l2i1: "<strong>Test it:</strong> for n = 3, 3 × 3 + 1 = 10. Correct."
x7l2i2: "<strong>The 100th:</strong> 3 × 100 + 1 = <strong>301 sticks</strong>."
x7l2i3: "<strong>Backwards:</strong> how many squares do 46 sticks make? (46 − 1) ÷ 3 = <strong>15</strong>. And 50 sticks? (50 − 1) ÷ 3 is not whole: 16 squares use 49, and 1 stick is left over."
:::

::: html step7-3
x7t3r0a: "Shapes in a row"
x7t3r0b: "First four"
x7t3r0c: "Added each time"
x7t3r0d: "nth shape"
x7t3r1a: "triangles"
x7t3r1b: "3, 5, 7, 9"
x7t3r2a: "squares"
x7t3r2b: "4, 7, 10, 13"
x7t3r3a: "hexagons"
x7t3r3b: "6, 11, 16, 21"
:::

## Does the pattern change with another shape? {#step3 h2=h3t pre=1}

::: strings
nav3: "Other shapes"
:::

::: html step3-1
k3: "Other shapes"
:::

It still grows by the same amount each time; what changes is **how much**. Each triangular table adds 1 person, a square one 2 and a hexagonal one 4, which is the number of sides minus 2. Plotted as dots, the results lie on a straight line. {#x3p1 .explain}

The seating rules stay the same: one person per free side; each new table touches the one before along one side, losing 2 seats at the join. Use the buttons to change the shape. In the line chart below, the number of tables runs across and the number of people runs up. {#s3e .explain}

::: html step3-2
s3t: "With triangle or hexagon tables, how many more each time?"
btn_triangle: "Triangle tables"
btn_square: "Square tables"
btn_hexagon: "Hexagon tables"
lgOthers: "Faint lines = the other two shapes"
:::

What to try: pick triangles and drag the number of tables from 1 to 8 — does the line climb the same amount each time? Then try squares and hexagons. All three are straight lines: hexagons are steepest, triangles flattest. The more sides a table has, the more people each extra table adds — exactly “number of sides − 2”. {#s3hint .hint i18n=text}

::: strings
s3readout: "{shape} tables: {n}. People who can sit: {s}. Each {shape} table brings {own} seats, and every join loses 2, so each extra table adds {own} − 2 = {d}. Formula: {d} × {n} + 2 = {f}."
:::

## How do you work backwards from the total? {#step6 h2=h6t pre=1}

::: strings
nav6: "Backwards"
:::

::: html step6-1
k6: "Backwards"
:::

Run the rule in reverse: **take away the extra number, then divide by the amount added each time**. For 15 guests, (15 − 2) ÷ 2 = 6.5; you cannot use half a table, so you need 7. {#x6p1 .explain}

The <a href="#step2">formula</a> says n square tables seat 2 × n + 2. Run it backwards: take away the 2 people at the ends; everyone else sits in the two long rows, 2 per table, so divide by 2. If it does not divide exactly, the guest left over still needs a seat, so you add one more table. {#s4e .explain}

::: html step6-2
s4t: "15 guests are coming: what is the fewest square tables you need?"
lgTaken: "Orange = a guest sits here"
lgEmpty: "Grey ring = empty seat"
guests: "Number of guests"
:::

What to try: drag “Number of guests” and watch the orange seats fill up one by one; grey rings are empty seats. With an even number of guests the tables fill exactly; with an odd number one seat is always left empty. Working back from the answer to the number you started with is what solving an equation is about. {#s4hint .hint i18n=text}

::: strings
s4exact: "a whole number, so "
s4up: "not a whole number — you cannot use half a table — so round up to "
s4readout: "{S} guests: n tables seat 2 × n + 2. To reach {S}, 2 × n must be at least {S} − 2, so n is at least ({S} − 2) ÷ 2 = {q}: {round}{n}. That gives {seats} seats, {empty} left empty; one table fewer seats only {less}, which is not enough."
:::

## What if the difference changes each time? {#step4 h2=h4t pre=1}

::: strings
nav4: "Changing differences"
:::

::: html step4-1
k4: "Changing differences"
:::

Subtract again and look at **the differences of the differences**. A staircase of dots goes 1, 3, 6, 10, 15: the differences are 2, 3, 4, 5, growing by 1. “Difference × n plus a number” no longer works, but two staircases make a rectangle, which gives **n × (n + 1) ÷ 2**. {#x4p1 .explain}

::: html step4-2
lgTwin: "upside-down copy"
lgDot: "earlier rows"
lgRow: "newest row"
n9: "Rows in the staircase n"
:::

Back to the tables. This time the square tables are pushed into one big square table: 1 × 1, 2 × 2, 3 × 3… Drag the slider to change k, the number of tables along each side. Two numbers change in the same picture: how many small tables are used, and how many people fit round the big table. The two sets of bars on the right (below, on narrow screens) track them, with the step above each pair of bars. {#s5e .explain}

::: html step4-3
s5t: "Does every pattern grow by the same amount each time?"
lgSmall: "Small square table"
lgTablesBar: "Orange bars = small tables used"
lgSeatsBar: "Cyan bars = people round the edge"
kSlider: "Tables along each side, k"
:::

What to try: drag k slowly from 1 to 6 and compare the steps above the two sets of bars. Seats go up by +4 every time, and the bar tops line up straight; tables go up by +3, +5, +7… — bigger and bigger, so the bars shoot up faster and faster. That is why you work out the steps first: only when the step stays the same can you write a formula like 2 × n + 2 straight away; when it changes, you need another idea (here, the number of tables is simply k × k). {#s5hint .hint i18n=text}

::: strings
c9: "A staircase of {n} rows and an upside-down copy"
r9: "Row {n} adds {n} to the dots, so the total goes from {a} to {s}. Rows: {n}. Dots: {sum}. With an upside-down copy (grey rings) you get a rectangle of {n} × {m} = {p} dots; half of that is {s}."
s5readout: "{k} × {k}: {T} small tables, {S} people round the edge. Tables: {tl}, steps {td} — bigger every time. Seats: {sl}, steps {sd} — the same every time."
:::

## What are the common number patterns? {#step8 h2=h8t pre=1}

::: strings
nav8: "Common patterns"
:::

::: html step8-1
k8: "Common patterns"
:::

::: html step8-2
x8t1r0a: "Pattern"
x8t1r0b: "Name"
x8t1r0c: "How it grows"
x8t1r0d: "nth term"
x8t1r1a: "2, 4, 6, 8"
x8t1r1b: "even numbers"
x8t1r2a: "1, 3, 5, 7"
x8t1r2b: "odd numbers"
x8t1r3a: "2, 5, 8, 11"
x8t1r3b: "add 3 each time"
x8t1r4a: "1, 4, 9, 16"
x8t1r4b: "square numbers"
x8t1r5a: "1, 3, 6, 10"
x8t1r5b: "triangular numbers"
x8t1r6a: "1, 2, 4, 8"
x8t1r6b: "doubling"
x8t1r6d: "n − 1 twos multiplied together (the 1st is 1)"
x8t1r7a: "1, 1, 2, 3, 5, 8"
x8t1r7b: "Fibonacci numbers"
x8t1r7c: "add the last two"
x8t1r7d: "no “difference × n” rule"
:::

Given a row of numbers, try these in order: is the difference constant? Is the difference of the differences constant? Is each number multiplied by the same amount? Does it come from the two before it? For more, see [[sequences-series#step0|sequences]]. {#x8p2 .explain}

## Common questions about number patterns {#step9 h2=h9t pre=1}

::: strings
nav9: "Q&A"
:::

::: html step9-1
k9: "Questions"
:::

If it goes up by 3, is the rule 3 × n? {#x9h1 .sub tag=h3 i18n=text}

Not always; check the first number. 2, 5, 8, 11 goes up by 3, but 3 × 1 = 3 is 1 more than 2, so the rule is 3 × n − 1. The number to add is the first number minus the difference. Here 2 is 1 less than 3, so you take 1 away instead of adding; as a negative number, 2 − 3 = −1. {#x9p2 .explain}

Can you trust a pattern seen in the first few numbers? {#x9h3 .sub tag=h3 i18n=text}

Not always. Put points on a circle and join every pair: the circle is cut into at most 1, 2, 4, 8, 16 regions. It looks like doubling, but the next number is 31 (<a class="xlink" href="https://en.wikipedia.org/wiki/Dividing_a_circle_into_areas" rel="noopener">Wikipedia</a>). That is why a reason matters. {#x9p4 .explain}

How do you handle a repeating pattern? {#x9h5 .sub tag=h3 i18n=text}

Find the group that repeats, divide, and look at the remainder. Red, yellow, blue, red, yellow, blue… The 20th: 20 ÷ 3 = 6 remainder 2, so it is the 2nd in the group, yellow. A remainder of 0 means the last one in the group. {#x9p6 .explain}

What does this lead to in later maths? {#x9h7 .sub tag=h3 i18n=text}

“Difference × n plus a number” is a [[linear-functions#step0|linear function]], and working back to n is [[equation-scale#step3|solving an equation]]. {#x9p8 .explain}

## Summary {#step5 h2=h5t pre=1}

::: strings
nav5: "Summary"
:::

::: html step5-1
k5: "Summary"
:::

::: html step5-2
s6fin: "Count a few and find the <strong>difference</strong> between neighbours. If it stays the same, the rule is <strong>difference × n plus a number</strong>: 2 × n + 2 for a row of square tables, 3 × n + 1 for a row of matchstick squares. Say <strong>why</strong> that many are added each time, and you can trust the rule. If the difference changes, look for another idea, such as k × k, or two staircases that make a rectangle. Knowing the result, you can also work back to its position."
formula: "A row of square tables: people = 2 × n + 2\nTables with s sides: people = (s − 2) × n + 2\nBackwards: tables = (people − 2) ÷ 2, rounded up\nA k × k big table: k × k small tables, 4 × k people"
boundary: "Scope: tables pushed together one after another in a row (or into a square), each pair touching along one whole side, with one person per free side. Arrange them another way — two rows side by side, for example — and you can get a different pattern that has to be counted afresh. A pattern spotted from the first few numbers is only a guess until you can say why it holds; the table patterns here all come with the reason (how many seats a new table brings, how many each join loses), and the computer has also counted every case from 1 to 1000 tables. Real tables also depend on chair size and whether anyone can sit at a corner; that is left out here."
linksTitle: "Where to go next"
lk1: "→ Linear functions: rise the same at every step and the points line up"
lk2: "→ Sequences: d more bricks on each layer — how many on layer n?"
lk3: "→ Balance & equations: get x on its own to work backwards"
:::

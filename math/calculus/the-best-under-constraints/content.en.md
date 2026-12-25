---
lang: en
title: The Best You Can Do Under Constraints · A Hands-on Essay
desc: Budgets, capacity and time all have limits. Where is the best point, and what is it worth to loosen a limit a little? Starting from bowls and hills: convex problems have a single valley, which is why they are easy; the optimum sits where a constraint touches a contour, and the Lagrange multiplier says what one more yuan buys; with inequality constraints only the ones you press against count; a linear program's answer is always at a corner, and every such problem has a shadow problem that prices the resources, whose solution is the clearing price of an electricity market; a small batch of data is enough to walk downhill, until a larger batch stops saving steps; and once answers must be whole numbers, the problem gets much harder. Then the frontier: solver scale, interior-point methods and learned heuristics. Eight hands-on models, one of them a four-plant power grid.
---

::: strings
nav.back: ← Index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.x: {v}×
u.none: —
u.cup: {v} cups
u.yuan: {v} yuan
u.h: {v} hours
u.gw: {v} GW
u.kt: {v} kt/h
u.price: {v} yuan/MWh
u.tco2: {v} yuan/t
u.wan: {v} × 10,000 yuan/hour
u.mil: {v} million yuan/hour
u.steps: {v} steps
u.ex: {v} data points
u.nodes: {v} nodes
btn.again: Run again
btn.reset: Reset
:::

# The Best You Can Do Under Constraints {#hero}

::: strings
kicker: Mathematics · Calculus · a long essay you can play with
:::

Budgets, capacity and time all have limits.<br>Where is "the best", and how much is it worth to loosen a limit a little? {.sub}

A coffee shop with 600 yuan to spend on staff and equipment wants to make as many cups of coffee as it can; a grid dispatcher must meet this moment's demand with the cheapest set of power plants; a neural network has billions of parameters, and we want the set that makes the fewest prediction errors; a warehouse must pick, from dozens of items, the most valuable set that fits in one truck. They are the same kind of problem: **there is a number you want as large (or small) as possible, a few lines you may not cross, and you look for the best point inside those lines.** This is called optimization. This essay tries to make three things clear: what makes a problem easy to solve, and why; what checkable features the best point has; and a by-product that is often overlooked but is among the most useful: **every constraint comes with a price**, which tells you how much you would gain by loosening it a little. Chapter 1 explains why "convex" problems are easy to solve; chapters 2 and 3 cover how constraints relate to the optimum, the Lagrange multiplier and the KKT conditions (named after Karush, Kuhn and Tucker); chapters 4 and 5 cover linear programming and its shadow problem, which is how electricity prices are calculated; chapter 6 explains how to walk downhill with a small batch of data, the method used to train neural networks; chapter 7 explains why requiring whole numbers makes the problem suddenly hard; chapter 8 is the research frontier. {.lead}

Prerequisites: derivatives are slopes, see [[derivative#step2|The Derivative, step 2]]; vectors, see [[eigenvectors#step1|Eigenvalues & Eigenvectors, step 1]]; an inequality stands for a whole range, see [[inequalities#step1|Inequalities, step 1]]; the intersection of two lines, see [[simultaneous-equations#step1|Simultaneous Equations, step 1]]. The basic method of gradient descent is covered in [[gradient-descent#step0|Gradient Descent]] and is not repeated here; this essay goes deeper. The essay is written by AI. Each model is a real textbook algorithm (simplex method, duality, log-barrier method, branch and bound), only at small scale; the last paragraph of each chapter says what it leaves out. The numbers about the models, and the parts of the diagrams drawn to scale, are computed by this page's model code and checked by tests; the numbers in chapter 8 come from the sources cited. The power plants, coffee shop and bakery in the text are fictional teaching examples, and the numbers are chosen to make the point clear. {.note}

## Bowls and hills: why convex problems are easy {#ch1}

::: strings
toc: Bowls and hills
:::

If you draw a line segment between any two points on a function's graph, and the segment always lies on or above the graph, the function is convex. A convex function has only one valley floor (or one connected flat bottom): at any point where every direction goes uphill, that point is the global minimum. A non-convex function can have many pits; going downhill can only guarantee that you reach some pit, not the deepest one. {.law}

Finding the lowest point in a dark hilly landscape, you have just one tool: the slope under your feet. [[gradient-descent#step0|Gradient descent]] takes, at each step, one step in the steepest downhill direction. What does this guarantee? It guarantees that you keep going lower, and that you stop where the slope is zero. Whether the stopping point is the global minimum depends on the terrain, not on the algorithm.

There is a clean test for whether terrain is good: convexity. A function f is convex if, for any two points on its graph, the segment connecting them never dips below the graph:

f(θa + (1−θ)b) ≤ θ f(a) + (1−θ) f(b),  for all a, b and 0 ≤ θ ≤ 1 {#eq .formula}

**How to read it.** f is the height; a and b are any two places. θ (theta) is a fraction between 0 and 1, and θa + (1−θ)b is a place between a and b: at a when θ = 1, at b when θ = 0, exactly in the middle when θ = 0.5. The left side is the height of the graph at that place, the right side the height of the chord there. So the line says: "the graph is never above the chord". {#read}

**Try it with f(x) = x².** Take a = 1 and b = 3, where the heights are 1 and 9: {#w1}

<span class="st">in the middle (θ = 0.5): place 2, graph 2² = 4, chord 0.5×1 + 0.5×9 = 5, and 4 ≤ 5</span> <span class="st">nearer to a (θ = 0.75): place 1.5, graph 1.5² = 2.25, chord 0.75×1 + 0.25×9 = 3, and 2.25 ≤ 3</span> {#w1calc .formula}

For x², chord minus graph is always θ(1−θ)(a − b)²: in the two cases above, 0.25 × 4 = 1 and 0.1875 × 4 = 0.75. None of these factors can be negative, so it holds for every pair of points. Turn the bowl upside down, f(x) = −x², and in the middle it is −4 against −5: the graph is above the chord, so the function is not convex. {#w1end}

::: diagram dg-chord keys=dg.chord
cap: Figure 1. Left: a convex function. Any chord between two points (dashed) lies above the graph, and there is only one valley. Right: a non-convex function. Some chords dip below the graph. It has a local minimum and a deeper global minimum, and the slope at one point cannot tell them apart (schematic).
aria: Schematic: on the left, a bowl-shaped curve with a chord lying above it; on the right, a curve with two pits, a chord passing below the curve, and the two pits labelled local minimum and global minimum
cvx: convex: chord above
ncv: non-convex: chord dips
loc: local min
glob: global min
:::

This definition gives the most useful sentence: **for a convex function, every local minimum is a global minimum.** The reason takes one line: suppose a is a local minimum but some other point b is lower. Along the segment from a to b, the function value stays below the chord, and the chord falls from f(a) to f(b), so right next to a there are points lower than f(a), which contradicts the claim that a is a local minimum. So for convex problems, "reaching a point where the slope is zero" means "having found the answer", and you can verify it with that single check. {#p3}

How do you tell whether a function is convex? For a function of one variable, look at the second derivative: if f″ ≥ 0 everywhere (it curves upward), the function is convex. For a function of several variables, look at the matrix of second derivatives (the Hessian): if both of its eigenvalues are at least zero, the surface curves upward in every direction at that point. This is exactly the "bowl" in a [[taylor-series#step7|Taylor expansion]] to second order: near a point, f(x + h) ≈ f(x) + ∇f·h + ½ hᵀHh, and if all eigenvalues of H are positive, the second-order term is a bowl. The saddle point in [[gradient-descent#step5|Gradient Descent, step 5]] is where the Hessian has one positive and one negative eigenvalue. {#p4}

**These symbols.** f″ is the slope of the slope, that is, how fast the steepness itself changes: the slope of x² is 2x, and the slope of that is 2, positive everywhere, so the curve bends upward everywhere. ∇f (read "del f" or "grad f", the gradient) is a pair of numbers: the slope in the x direction and the slope in the y direction. H is the Hessian matrix, which holds the second derivatives; hᵀHh multiplies the small step h with H into a single number that says how much extra height the bending adds on that step. For f = x² + 3y², H = [[2, 0], [0, 6]], and its eigenvalues 2 and 6 are how strongly the surface bends along x and along y. Take the step h = (1, 2) from the valley floor: ½(2×1² + 6×2²) = 13, and putting the numbers into f directly, 1 + 3×4, gives 13 too. For f = x² − y² the eigenvalues are 2 and −2: up in one direction, down in the other, a saddle point. {#hess}

::: lab ch1-model
model.title: Bowl or hills: where you start and where you stop
model.how: First choose the terrain. Click on the map or drag the white dot to set the starting point; the gold line is the path of gradient descent (step size chosen by backtracking at each step). "Scatter 100 starts" runs from a 10 × 10 grid of starting points, one run each, and colours each start by the pit where it ends up. Darker means lower.
srf.label: Terrain
srf.cvx: Bowl (convex)
srf.ncv: Hills (non-convex)
btn.scatter: Scatter 100 starts
cv.aria: Contour heat map of two-dimensional terrain, with a draggable starting point and the path taken by gradient descent
leg.path: Descent path
leg.min: Stopping point
leg.glob: Global minimum
read.f: Height at stop
read.it: Steps taken
read.eig: Smallest curvature at start
read.share: Share of starts landing in the deepest pit
say.cvx: Stopped at ({x}, {y}) after {n} steps, height {f}. This is a bowl: wherever you start, you stop at the same point.
say.loc: Stopped in a pit at height {f}, but this is not the deepest pit (the deepest is {g}). Every direction from here is uphill, so gradient descent has no reason to move.
say.glob: Stopped in the deepest pit, at height {f}. Lucky this time; try another starting point.
say.scat: The 100 starts ended in {k} different pits, and only {s} fell into the deepest one.
:::

The bowl uses a textbook example from convex optimization: f(x, y) = e^(x+3y−0.1) + e^(x−3y−0.1) + e^(−x−0.1). Its minimum can be computed by hand: setting the derivative with respect to y to zero gives y = 0, and setting the derivative with respect to x to zero gives e^(2x) = 1/2, so x = −ln 2 / 2 ≈ {=ch1.xs}, and the lowest height is 2√2·e^(−0.1) ≈ {=ch1.fs}. The model starts from 100 starting points, and all 100 stop at this one point. The hills are a shallow bowl with three pits of different depths dug into it. The same 100 starts end up in {=ch1.nmin} different places; only {=ch1.share} fall into the deepest pit, and the rest fall into the other two pits ({=ch1.share2} and {=ch1.share3}). At a random point on this landscape, the Hessian has a negative eigenvalue (the surface curves downward in some direction) in {=ch1.neg} of cases. {#p5}

**Where the two "derivative is zero" results come from.** e is about 2.718, and e to the power x is its own derivative ([[what-is-eulers-number#ch3|why]]), so differentiating only brings down the 3 and −3 that stand before y in the exponents. ln 2 ≈ 0.693 is the answer to "e to what power makes 2?" {#bowl}

<span class="st">for y: 3e^(x+3y−0.1) − 3e^(x−3y−0.1) = 0, so the two exponents must be equal, 3y = −3y, and y = 0</span> <span class="st">with y = 0: f = 2e^(x−0.1) + e^(−x−0.1)</span> <span class="st">for x: 2e^(x−0.1) − e^(−x−0.1) = 0, that is 2eˣ = e⁻ˣ; times eˣ: e^(2x) = 1/2, 2x = −0.693, x = −0.347</span> <span class="st">height: eˣ = 0.707, (2 × 0.707 + 1.414) × 0.905 = 2.828 × 0.905 = 2.559</span> {#bowlcalc .formula}

This is why the word "convex" is valuable. Many practical problems are convex, or can be rewritten as convex: least squares (fitting a straight line to a cloud of points, see [[regression-correlation#step1|Regression & Correlation]]; its geometric meaning is perpendicular projection, see [[how-much-is-in-a-table#ch4|chapter 4 of How Much Is Really in a Big Table?]]), mean–variance portfolio optimization ([[how-much-risk-is-worth-taking#ch2|How Much Risk Is Worth Taking, chapter 2]]), the logarithm of returns that the Kelly criterion maximizes ([[how-much-risk-is-worth-taking#ch9|chapter 9 of the same essay]]; the logarithm is concave, so maximizing it is the same as minimizing its negative), and then linear programming. For all of them, finding a point where the slope is zero is enough. Training neural networks is the counterexample: its terrain is not convex, yet people use gradient descent anyway and it works surprisingly well. Why it works is discussed in chapters 6 and 8. {#p6}

Limits of the model: the model has only two variables, so the whole landscape can be drawn and covered with starting points. Real problems have thousands or millions of variables; nobody can see the whole picture, and one must rely on structural knowledge, such as "is it convex?", to decide whether a local minimum can be trusted. The model's gradient descent uses backtracking to shrink the step automatically, so it does not diverge from steps that are too big; how to choose the step size is a separate question, see [[gradient-descent#step2|Gradient Descent, step 2]]. {.take}

## Contours and tangent constraints {#ch2}

::: strings
toc: Contours and tangent constraints
:::

To find the maximum of an objective along a constraint line, the optimum is where the objective's contour just touches the constraint line tangentially. There, the two gradients point in the same direction and differ in length by a factor λ. This factor is the Lagrange multiplier, and it is exactly how much the objective can rise if you loosen the constraint by one unit. {.law}

A small coffee shop has {=ch2.I} yuan per day to spend on two things: staff hours x (at {=ch2.px} yuan per hour) and coffee machine rental hours y (at {=ch2.py} yuan per hour). The number of cups it can make uses the Cobb–Douglas form common in economics: Q = 5·x^0.6·y^0.4. You need both; without one, you cannot make coffee; and with more of one but not the other, the extra effect shrinks. The budget constraint is a straight line: {=ch2.px}x + {=ch2.py}y = {=ch2.I}.

**What this output formula says.** x^0.6 is x to the power 0.6. The power is below 1, so each further unit adds less than the one before. With 12 staff hours and 12 machine hours: 5 × 12^0.6 × 12^0.4 = 5 × 12 = 60 cups (the two powers add up to exactly 1). Double both, 24 and 24, and you get 120 cups. Double only the staff hours and leave the machine alone, and you get 60 × 2^0.6 ≈ 60 × 1.516 ≈ 91 cups: twice the staff, only half as much coffee again. The two are multiplied rather than added because without one of them you multiply by 0 and make nothing. {#cobb}

Draw the contours of Q (all the combinations that make the same number of cups) on the x–y plane: they form a family of curves bulging outward (see [[contour-lines#step1|Contour Lines]]: the denser the contours, the steeper the slope, and the gradient is perpendicular to the contour). Walking along the budget line, each step crosses contours. As long as you are still crossing contours, moving along the line can take you higher. The point where the budget line just **touches** a contour without crossing it is where you can go no higher. That is the answer. {#p2}

::: diagram dg-tangent keys=dg.tangent
cap: Figure 2. The budget line (teal) and output contours (grey). At the optimum, the budget line is exactly tangent to one contour; the gradient of output ∇Q (gold arrow) and the gradient of the budget ∇g (teal arrow) point in the same direction, differing in length by a factor λ. Drawn from this page's model.
aria: Schematic: several curved contours and one sloped straight line on a coordinate plane; the line touches one curve tangentially, and two arrows pointing the same way are drawn at the point of contact
x: labor hours x →
y: ↑ machine y
bud: budget line
q: Q = 60 cups
:::

Writing "tangent" as an equation means the two gradients are parallel. The constraint is g(x, y) = {=ch2.px}x + {=ch2.py}y, whose gradient ∇g = ({=ch2.px}, {=ch2.py}) is perpendicular to the budget line; the gradient of Q is perpendicular to Q's contour. When two lines are tangent, their normals lie on the same line: {#p3}

∇Q = λ ∇g,  that is  (∂Q/∂x) / {=ch2.px} = (∂Q/∂y) / {=ch2.py} = λ {#eq .formula}

**The symbols.** ∂Q/∂x is read "partial Q by x": hold the machine time still, add a tiny bit of staff time, and this is how many cups per extra hour you gain. ∂Q/∂y is the reverse, moving only the machine time. ∇Q is these two numbers as a pair. Dividing by {=ch2.px} and {=ch2.py}, the prices per hour, turns "cups per hour" into "cups per yuan". λ (lambda) is the number both sides share, in cups per yuan. {#read}

That the two ratios are equal has a plain reading: **the last yuan spent on staff and the last yuan spent on the machine buy the same amount of coffee.** If they do not, moving a yuan from the option with the lower return to the one with the higher return raises total cups, so the point is not yet the best. This is the [[scarcity-moves#c2|marginal thinking]] of economics: a good allocation equalizes the marginal return across uses. The same first-order condition appears everywhere: a monopolist setting a price where marginal revenue equals marginal cost ([[why-a-few-firms-win#ch1|Why Do a Few Companies End Up Owning Whole Markets?, chapter 1]]), and the tangency condition for the optimal portfolio in portfolio theory ([[how-much-risk-is-worth-taking#ch3|How Much Risk Is Worth Taking, chapter 3]]). All of them say that the gradient of the objective is parallel to the gradient of the constraint. {#p4}

**With numbers.** The derivative of x to the power 0.6 is 0.6·x^(−0.4), which is the same as 0.6·x^0.6 divided by x, so ∂Q/∂x = 0.6·Q/x; in the same way ∂Q/∂y = 0.4·Q/y. Compare two ways to split the money: {#w1}

<span class="st">six tenths to staff: x = 360/30 = 12, y = 240/20 = 12, Q = 60</span> <span class="st">staff, per yuan: 0.6×60/12 ÷ 30 = 3 ÷ 30 = 0.1 cups; machine, per yuan: 0.4×60/12 ÷ 20 = 2 ÷ 20 = 0.1 cups; equal, so λ = 0.1</span> <span class="st">four tenths to staff: x = 240/30 = 8, y = 360/20 = 18, Q = 55.3</span> <span class="st">staff, per yuan: 0.6×55.3/8 ÷ 30 = 0.138 cups; machine, per yuan: 0.4×55.3/18 ÷ 20 = 0.061 cups; not equal</span> {#w1calc .formula}

In the second split, moving one yuan from the machine to staff loses 0.061 cups and gains 0.138, a net gain of about 0.077. So money should keep moving until the two sides are the same. {#w1end}

::: lab ch2-model
model.title: Splitting 600 yuan
model.how: Drag "share of spending on staff": the white dot slides along the budget line; the gold arrow is the gradient of output at this point, and the purple arrow is the gradient of the budget (both scaled for display). When the two arrows point in different directions, moving along the budget line can still raise output. You can also change the budget and the staff hourly wage to see how the optimum and λ move.
ctl.I: Budget
ctl.px: Staff wage
ctl.s: Share spent on staff
cv.aria: Coordinate plane of staff hours and machine time, with output contours, the budget line, the optimum and the current point, and two gradient arrows at the current point
leg.bud: Budget line
leg.cur: Current split
leg.opt: Optimum
leg.gq: ∇Q
leg.gg: ∇g
read.q: Current cups
read.qs: Max possible
read.lam: λ: extra cups per extra yuan
read.mc: Marginal cost per cup 1/λ
say.opt: Exactly at the tangent point: {a} of the money goes to staff. The two arrows point the same way; it does not matter which side the last yuan goes to, it buys {l} cups.
say.left: On the staff side, each yuan buys {r} times as much coffee as on the machine side, so money should move to staff (drag the share to the right).
say.right: On the machine side, each yuan buys {r} times as much coffee as on the staff side, so money should move to the machine (drag the share to the left).
:::

At the default numbers, the optimum is x = {=ch2.x} hours and y = {=ch2.y} hours, making {=ch2.Q} cups. The Cobb–Douglas form has a ready-made result: the exponent 0.6 is the share of money that should go to staff. If you break the six-tenths rule and give only four-tenths to staff, the same {=ch2.I} yuan makes only {=ch2.Q4} cups; then each yuan on the staff side buys {=ch2.r4} times as much coffee as on the machine side, so the money is in the wrong place. {#p5}

The multiplier λ here equals {=ch2.lam}: one more yuan of budget lets you make at most {=ch2.lam} more cups. Re-solving the optimum with a budget of {=ch2.I1} yuan, output really does rise by {=ch2.dQ} cups. This is not a coincidence but a general property of the Lagrange multiplier (the envelope theorem): **λ is the derivative of the optimal value with respect to the constraint's limit.** Conversely, 1/λ = {=ch2.mc} yuan is the least extra money needed to make one more cup, that is, the marginal cost. Putting a value on a constraint comes up again in chapter 4, where it is called the shadow price. (The term also appeared in chapter 8 of [[where-taxes-fall#ch8|Where Taxes and Price Caps Really Fall]], on price caps: for a good held down by a cap, the extra amount people would pay for it is its shadow price.) {#p6}

You can do this test yourself: split {=ch2.I1} yuan six to four, x = 360.6/30 = 12.02 and y = 240.4/20 = 12.02, so Q = 5 × 12.02 = 60.1, which is 0.1 more than 60. {#lamwork}

Lagrange used this method in his 1788 *Mécanique analytique* for mechanics problems with constraints: a bead is forced onto a curved wire, and the multiplier λ times the gradient of the constraint is the force the wire exerts on the bead. In economics the multiplier is the marginal value of one yuan; in mechanics it sets the size of a force. They are the same mathematical object: **the "push" the constraint must apply to keep you on the line.** {#p7}

Limits of the model: the output function is a textbook form, and a real coffee shop will not follow the 0.6 and 0.4 ratios exactly; what is needed here is only the shape of "two inputs, diminishing marginal returns". There is only one budget, and it is always fully spent (one more yuan always makes a little more), so the constraint is an equality. When constraints are inequalities and may not be fully used, see the next chapter. {.take}

## Inequality constraints: which ones bind {#ch3}

::: strings
toc: Which constraints bind
:::

When the constraints are inequalities, some of them are tight at the optimum and some are not. Only the tight ones have multipliers; a constraint with slack has multiplier zero, so loosening it is worth nothing. Multipliers cannot be negative, because loosening a "no more than" limit never makes things worse. Together these conditions are called the KKT conditions. {.law}

Real limits are usually "no more than" rather than "exactly equal". The coffee machine has only 8 hours free per day; staff together can work at most 20 hours a day; the budget is at most {=ch2.I} yuan. A problem like this has three inequalities, and the optimum will be tight on some and leave others with room. Which ones are tight is not known in advance.

In 1939 Karush, in a master's thesis, and in 1951 Kuhn and Tucker, in a conference paper, each wrote down the conditions for this situation; today they are called the KKT conditions together. For maximizing f under the constraints gᵢ(x) ≤ bᵢ, the optimum x* satisfies:

∇f(x*) = Σ μᵢ ∇gᵢ(x*),  μᵢ ≥ 0,  μᵢ · (bᵢ − gᵢ(x*)) = 0 {#eq .formula}

**The symbols.** f is what you want to be large (here the cups Q), and the star on x marks "the best point". gᵢ is the quantity that limit number i controls, such as the money spent; bᵢ is its upper limit; bᵢ − gᵢ is the slack that is left. μᵢ (mu) is the price of limit i, the same kind of thing as λ in the last chapter. ∇ is still the gradient, and Σ adds up the contributions of all the limits. {#read}

The first condition is as in the last chapter: the gradient of the objective is a combination of the constraint gradients, except that several constraints can now push together. The second says the multipliers cannot be negative: loosening a "no more than" constraint only enlarges the feasible set, so the optimal value cannot get worse. The third is complementary slackness, and it is the most interesting: **for each constraint, either it is tight or its multiplier is zero, and at least one of the two holds.** A constraint with slack is not even touched near the optimum, so loosening it a bit changes nothing, and its price is zero. {#p3}

::: diagram dg-kkt keys=dg.kkt
cap: Figure 3. Left: the optimum lies inside the constraint; the constraint is not tight, and its multiplier is zero. Right: the optimum is held at the edge of the constraint; the objective's gradient (gold) is pressed against by the constraint's gradient (teal), and the multiplier is positive (schematic).
aria: Schematic: two small figures side by side; on the left, concentric contours centred inside the feasible region; on the right, the centre lies outside the feasible region, the optimum is on the boundary, and two arrows pointing the same way are drawn on the boundary
in: not tight: μ = 0
on: tight: μ > 0
feas: feasible region
:::

::: lab ch3-model
model.title: The machine has only 8 hours
model.how: The same shop as the last chapter, with two added limits: the maximum hours the coffee machine can run per day, and the maximum hours of staff shifts. Grey is the set of options allowed (the area enclosed by the three lines), and the white dot is the optimum. Drag the three sliders to see which constraints are tight and what each multiplier is. Tight constraints are drawn as solid lines.
ctl.I: Budget
ctl.Y: Machine max hours
ctl.X: Staff max shift hours
cv.aria: Coordinate plane of staff hours and machine time, with the budget line, the feasible region enclosed by two limit lines, and the optimum
leg.feas: Allowed options
leg.act: Tight constraints
leg.opt: Optimum
read.q: Max cups
read.lam: λ budget: per extra yuan
read.my: μ machine: per extra hour
read.mx: μ staff: per extra hour
say.B: Neither limit is reached; only the budget is tight. As in the last chapter, λ = {l} cups/yuan, and both μ are zero.
say.BY: The machine limit is tight: the machine can run only {y} hours, and all the remaining money goes to staff. λ falls to {l} cups/yuan; each extra machine hour (still paying rent) makes about {m} more cups.
say.BX: The staff shift limit is tight: staff can work only {x} hours, and all the remaining money goes to machine rental. λ falls to {l} cups/yuan; each extra staff hour makes about {m} more cups.
say.XY: Both limits are tight, and money is left over ({s} yuan), so the budget multiplier is zero: more money would not help. The real bottlenecks are the machine and labor.
:::

By default the machine can run at most 8 hours, while the optimum from the last chapter runs it for 12 hours, so this limit is tight. The rest of the money goes to staff: x = {=ch3.x} hours, making {=ch3.Q} cups, which is {=ch3.loss} cups fewer than without the limit. The budget multiplier falls from {=ch2.lam} to {=ch3.lam}, and the marginal cost per cup rises from {=ch2.mc} yuan to {=ch3.mc} yuan: the money is still there, but it buys less. The multiplier on the machine limit is {=ch3.my}: with the budget unchanged, running the machine one more hour (still paying rent, with money moved over from staff) makes about {=ch3.my} more cups. The staff limit of 20 hours is not reached (only {=ch3.x} hours are used), so its multiplier is zero. {#p4}

**Check the three conditions one by one.** The machine is held at 8 hours, the remaining 600 − 8×20 = 440 yuan go to staff, x = 440/30 = 14.667 hours, and Q = 5 × 14.667^0.6 × 8^0.4 = 57.54 cups. The gradients of the three limits are (30, 20) for the budget 30x + 20y, (0, 1) for the machine y, and (1, 0) for staff x. Staff has slack, so set its multiplier to 0 for now. {#w1}

<span class="st">condition 1, staff direction: 0.6×57.54/14.667 = 2.354 = λ × 30, so λ = 0.07847 (the machine limit does not push in this direction)</span> <span class="st">condition 1, machine direction: 0.4×57.54/8 = 2.877 = λ × 20 + μ = 1.569 + μ, so μ = 1.308</span> <span class="st">condition 2: 0.07847, 1.308 and 0 are all at least zero</span> <span class="st">condition 3, multiplier × slack: budget 0.07847 × 0 = 0, machine 1.308 × 0 = 0, staff 0 × 5.33 = 0</span> {#w1calc .formula}

::: diagram dg-push keys=dg.push
cap: Small figure: three arrows at the optimum, as (staff direction, machine direction). The push of the budget, λ∇g (teal), and the push of the machine limit, μ (red), placed end to end, reach exactly the gradient of output ∇Q (gold). Without either push they would not meet. Drawn from this page's model.
aria: Diagram: a gold arrow from the origin to (2.354, 2.877); a teal arrow from the origin to (2.354, 1.569), and from there a red vertical arrow of length 1.308 up to the same point
gq: gradient of output ∇Q
bud: budget: λ × (30, 20)
mac: machine: μ × (0, 1)
x: staff direction →
:::

All three hold. Q nowhere curves upward (it is like the bowl of chapter 1 turned over) and the limits are straight lines, so a point that is best nearby is best of all: this is the optimum. Now a point that fails: 10 staff hours and 8 machine hours cost only 460 yuan. The budget has slack, so λ must be 0; staff has slack, so its multiplier must be 0 as well; and then nothing in the staff direction balances 0.6×45.7/10 = 2.74. Condition 1 fails, which says that more staff hours would still make more coffee. {#w1end}

A multiplier is the value of "a little more". Give the machine a whole extra hour and y = 9, x = 420/30 = 14, Q = 58.66, a gain of 1.12 cups. That is a little less than 1.31, because each further bit adds less. {#hour}

Now lower the staff limit to 10 hours: both limits are tight at once, x = 10 and y = 8, and the shop makes only {=ch3.Qxy} cups, with only part of the {=ch2.I} yuan spent and {=ch3.slack} yuan left over. The budget multiplier is zero now. A manager who looks only at whether money is enough would think the problem is small; the KKT multipliers tell him directly that money is not short. What is short is machine time and staff, and each extra hour of each is worth {=ch3.myxy} cups and {=ch3.mxxy} cups respectively. {#p5}

KKT conditions also appear directly in investing. If [[how-much-risk-is-worth-taking#ch2|mean–variance optimization]] adds "no short selling" (every asset's weight is at least zero), the optimal portfolio often pushes the weights of several assets to exactly zero: those are the tight constraints. Assets whose weights are not zero must have equal marginal "risk for return" trade-offs; assets pushed to zero have marginal returns below that level, and the multiplier makes up the difference. {#p6}

Limits of the model: the model has two variables and three constraints, so every combination of "which constraints are tight" can be tried, and the one that satisfies the KKT conditions picked out. With more variables and constraints the number of combinations explodes, and one needs a directed search such as the simplex method of chapter 4 or the interior-point method of chapter 8. A multiplier is the value of "a little more": when you loosen a limit by a whole hour, the marginal return falls, so the realized gain is slightly less than the multiplier. {.take}

## Linear programming: the answer is at a corner {#ch4}

::: strings
toc: The answer is at a corner
:::

When the objective and the constraints are all linear, the feasible region is a polygon (a polyhedron in higher dimensions), and the contours of the objective are a family of parallel lines. Push a line toward "better", and the last point it touches as it leaves the polygon is always a corner. So you only need to search the corners. The simplex method starts at one corner, walks along an edge to a neighboring, better corner, and keeps going until none is better. {.law}

Replace the coffee shop with a central kitchen with two products: x portions of bread and y portions of cake. Each portion of bread earns 30 yuan, and each cake 40 yuan. There are three constraints, all linear:

flour: 2x + y ≤ 100 kg  ·  oven: x + y ≤ 60 oven slots  ·  labor: x + 3y ≤ 150 labor hours  ·  x, y ≥ 0 {#eq .formula}

The objective 30x + 40y is also linear. A problem where the objective and the constraints are all linear is called linear programming. It is a special case of the convex problems in chapter 1, with an extra bonus: the answer is always at a corner of the feasible region.

Why? The objective 30x + 40y = constant is a family of parallel lines (with a fixed [[linear-functions#step2|slope]]). The feasible region is a pentagon enclosed by the three constraints and the two axes; each corner is the intersection of two boundary lines, found as in [[simultaneous-equations#step2|Simultaneous Equations]]. Push the profit line from the origin up and to the right, and profit rises; at the end, the line is about to leave the pentagon, and the last point it touches is either a corner or a whole edge (when the objective is parallel to an edge, every point on that edge is tied for best, including its two endpoints). So an answer can always be found at a corner.

::: diagram dg-vertex keys=dg.vertex
cap: Figure 4. The bakery's feasible region: a pentagon enclosed by the three constraints and the two axes. The profit at each of the five corners is labelled; the highest corner is the answer. Drawn from this page's model.
aria: Schematic: a pentagon on a coordinate plane, with a profit number labelled at each of its five corners, one corner highlighted
x: bread x →
y: ↑ cake y
fl: flour
ov: oven
ha: labor
best: best
:::

The profits at the five corners are 0, {=ch4.v1}, {=ch4.v2}, {=ch4.v3} and {=ch4.v4} yuan. The highest is at x = {=ch4.x}, y = {=ch4.y}, with daily profit {=ch4.obj} yuan. At this corner the oven and labor constraints are tight, and {=ch4.flour} kg of flour is left unused.

How this corner is found: a full oven means x + y = 60, and fully used labor means x + 3y = 150. Subtract the first from the second: 2y = 90, y = 45, x = 15. The profit is 30×15 + 40×45 = 450 + 1,800 = 2,250 yuan. Flour used is 2×15 + 45 = 75 kg, which leaves 25. {#corner}

With two variables you can check every corner. With hundreds of variables and hundreds of constraints the number of corners is astronomical, and they cannot be tried one by one. The simplex method, proposed by Dantzig in 1947, takes a different approach: start at a corner (say the origin, doing nothing), see along which edge the objective improves, and take it. Walk to the other end of that edge, which is a neighboring and better corner, and repeat until every edge would make the objective worse. Because the problem is convex, the local best is then the global best (chapter 1). {#p5}

::: lab ch4-model
model.title: The bakery's pentagon
model.how: Drag the two sliders to change the profit per portion of bread and cake; the slope of the profit line (gold dashed) changes accordingly. The white dot is the best corner; the teal arrows are the path the simplex method takes from the origin (each time choosing the edge that raises the objective fastest). The number beside each edge is the shadow price of that constraint, explained in the next chapter.
ctl.cx: Profit per bread
ctl.cy: Profit per cake
cv.aria: Coordinate plane of bread and cake output, with the pentagonal feasible region, profit lines, the best corner and the simplex path
leg.feas: Feasible region
leg.iso: Profit line
leg.path: Simplex path
leg.opt: Best corner
read.xy: Best output (bread, cake)
read.obj: Daily profit
read.piv: Edges walked by simplex
read.du: Shadow prices: flour / oven / labor
say.one: The best corner is ({x}, {y}), with the tight constraints {act}. The simplex method starts at the origin and reaches it after {p} edges.
say.tie: The profit line is exactly parallel to one edge: every point on this edge earns {v} yuan, and the two endpoints are tied for best. The shadow prices are not unique here; the model gives one set of them.
nm.fl: flour
nm.ov: oven
nm.ha: labor
nm.and: and
:::

Here the simplex method walks only {=ch4.piv} edges: from the origin, cake is more profitable, so it first goes up the y axis, filling cakes until labor runs out at the corner (0, 50), then slides along the labor edge to (15, 45). Raise the profit per bread to 60 yuan and the best corner moves to ({=ch4.hx}, {=ch4.hy}). The tight constraints become flour and oven, and labor now has slack. The same kitchen, with a different price: the scarce resource that holds you back changes. {#p6}

The simplex method has one odd property: in theory it can be very slow. In 1972 Klee and Minty built a family of problems on which the simplex method must visit all 2ⁿ corners. On real problems, though, the number of steps is usually only about the number of constraints. Why it is so fast in practice, and why bad examples are so rare, had a convincing explanation only thirty years later (chapter 8). There is also a small nuisance: when several constraints meet at the same corner, the algorithm can spin in place. The solver on this page switches to Bland's rule (1977) after about twenty consecutive steps without progress, and that rule provably does not cycle. {#p7}

Linear programming hides inside many problems that do not look like it. [[shortest-path#step1|Shortest path]] is one: give each road a "use or not" flow variable, and under the constraints "flow out of the start is 1, flow into the end is 1, and flow in equals flow out at every intermediate junction", minimize the total length; the optimal corner is exactly one complete route. The query optimizer in a database ([[how-postgresql-runs-a-query#ch2|PostgreSQL's cost-based optimizer]]) and register allocation in a compiler ([[how-llvm-compiles-your-code#ch8|LLVM's register allocation]]) also make "choices under limits". Their choices are discrete, though, and chapter 7 comes back to that. {#p8}

Limits of the model: two variables and three constraints, so the whole feasible region can be drawn. Real production planning, scheduling and logistics problems often have tens of thousands to millions of variables. The simplex method is still used there, but paired with sparse matrices, preprocessing and numerically stable techniques, none of which this page's small solver has. {.take}

## Every problem has a shadow problem {#ch5}

::: strings
toc: The shadow problem
:::

Every linear program has a paired "dual problem". The primal problem maximizes profit under resource limits; the dual puts a price on each resource so that the total value of the resources is as small as possible, while making sure that the resource cost of each product is at least its profit. The optimal values of the two are equal. The solution of the dual gives the shadow price of each constraint, and the market-clearing price in an electricity market is one such dual variable. {.law}

Imagine someone wants to buy out all of the bakery's resources: flour, oven slots and labor hours, each at a unit price p₁, p₂, p₃. He wants to spend as little as possible, so he minimizes the total 100p₁ + 60p₂ + 150p₃. But the bakery owner is no fool: one portion of bread uses 2 kg of flour, 1 oven slot and 1 labor hour. If those resources, at the buyout prices, add up to less than 30 yuan, the owner would rather make the bread himself. So the buyout prices must satisfy

2p₁ + p₂ + p₃ ≥ 30 (bread)  ·  p₁ + p₂ + 3p₃ ≥ 40 (cake)  ·  p₁, p₂, p₃ ≥ 0 {#eq .formula}

This is the dual of the primal problem. Its optimal solution is p₁ = {=ch5.y1}, p₂ = {=ch5.y2}, p₃ = {=ch5.y3}, with a total price of {=ch5.dobj} yuan, **exactly the same as the bakery's maximum daily profit.** This is the strong duality theorem. Von Neumann proposed it in 1947 in a conversation with Dantzig, and Gale, Kuhn and Tucker published the proof in 1951.

**A check.** Flour is left over, so set its price to 0 (the reason comes below). Both products are being made, so both constraints are tight: p₂ + p₃ = 30 and p₂ + 3p₃ = 40. Subtract: 2p₃ = 10, p₃ = 5, p₂ = 25. The total price is 100×0 + 60×25 + 150×5 = 1,500 + 750 = 2,250. {#dualwork}

::: diagram dg-dual keys=dg.dual
cap: Figure 5. Primal and dual correspond one to one: each constraint of the primal corresponds to one price in the dual, and each product of the primal corresponds to one "must not lose money" constraint in the dual. The two optimal values are equal (schematic).
aria: Schematic: two columns; the left column is the bakery choosing output to maximize profit, the right column is the buyer setting prices to minimize total cost, with lines joining each constraint to its price
pri: Primal: choose output
dua: Dual: price resources
max: max profit
min: min total price
c1: flour ≤ 100
c2: oven ≤ 60
c3: labor ≤ 150
p1: flour price p₁
p2: oven price p₂
p3: labor price p₃
eq: optimal values equal
:::

The three prices have concrete meanings. The flour price is zero, because {=ch4.flour} kg of flour is left over (complementary slackness from chapter 3: a constraint that is not tight has price zero). Each extra oven slot is worth {=ch5.y2} yuan, and each extra labor hour is worth {=ch5.y3} yuan: exactly how much the maximum profit would rise if each of these limits were loosened by one unit. They are the [[scarcity-moves#c1|opportunity cost]] of the resources in this shop. If someone wants to borrow an oven slot, they must pay at least {=ch5.y2} yuan to avoid a loss. The Lagrange multiplier of chapter 2 is called the dual price, or shadow price, in linear programming. {#p3}

### Electricity prices are a dual variable {#h.grid .sub3}

First the units. A gigawatt (GW) says how fast electricity is being made; 1 GW = 1,000 megawatts. A megawatt-hour (MWh) is an amount of electricity: 1 megawatt running for one hour, or 1,000 kilowatt-hours. One gigawatt running for an hour makes 1,000 MWh. Emissions are counted in tonnes; 1 kt is 1,000 tonnes. {#units}

The electricity market does the same calculation every few minutes to an hour. The grid operator has a table: how much each generating unit can produce at most, and what it costs to produce each extra megawatt-hour. The problem it solves is to **minimize total generation cost, with total output exactly matching demand and every unit staying within its capacity.** This is a linear program. In its dual, the price of the "output equals demand" constraint is the electricity price at this moment: how much the total cost rises with one more megawatt-hour of demand. [[how-electricity-is-priced#ch2|How Electricity Is Priced, chapter 2]] says that the price is set by the marginal cost of the last unit dispatched. That is what this dual variable looks like when only capacity constraints exist. {#p4}

::: lab ch5-model
model.title: A grid of four units
model.how: The four units are arranged as steps in order of marginal cost, from low to high (width is capacity, height is cost per megawatt-hour). Drag the demand slider: the vertical line is demand. The horizontal gold line is the electricity price, which is the dual variable of the "output equals demand" constraint in the linear program. Then drag the carbon cap: once the cap binds, the step heights become "fuel cost + carbon price × emission intensity", and the order can change.
ctl.D: Demand
ctl.E: Carbon cap
ctl.Eoff: No cap
cv.aria: Stepped generation cost curve, four steps for nuclear, coal, combined-cycle gas and peaking gas, with a vertical demand line and a horizontal price line
pl.nuc: Nuclear
pl.coal: Coal
pl.ccgt: Gas
pl.peak: Peaker
leg.gen: Running now
leg.idle: Idle
leg.dem: Demand
leg.price: Price (dual variable)
read.p: Electricity price
read.c: Carbon price (dual variable)
read.cost: Total cost
read.co2: Emissions
say.ok: The marginal unit is {m}, and the price is {p}: one more megawatt-hour of demand is met by that unit producing one more megawatt-hour.
say.tie: Demand falls exactly at the junction of two steps: any price between {lo} and {hi} satisfies the optimality conditions, so the dual variable is not unique. Real markets use a rule to choose one.
say.ctie: Emissions are exactly at the cap, and loosening it would not save money: any carbon price between {lo} and {hi} satisfies the optimality conditions, so the dual is not unique, and neither is the electricity price. The model gives one set (the upper end of the carbon price), and the steps and prices in the chart are drawn with that choice.
say.cap: The carbon cap is tight: the carbon price is {c}, coal costs {k} more per megawatt-hour, so part of the coal gives way to gas. The electricity price of {p} is no longer any single unit's fuel cost.
say.inf: No feasible dispatch exists for this demand and cap ({w}): the linear program has no solution. Real markets would shed load here, or let the price rise to its cap.
say.infD: Even with every unit running, it is not enough
say.infE: No matter how the units are swapped, emissions cannot fall below the cap
:::

The four units of the model (invented numbers): nuclear 8 GW, 40 yuan per MWh, no carbon; coal 20 GW, 300 yuan, 0.9 tonnes per MWh; combined-cycle gas 12 GW, 450 yuan, 0.4 tonnes; peaking gas 6 GW, 700 yuan, 0.55 tonnes. {#plants}

With demand of {=ch5.D} GW and no carbon cap, nuclear and coal run at full output, gas produces {=ch5.g3} GW, and gas is the marginal unit: the electricity price equals its cost of {=ch5.p0} yuan/MWh, and total cost is {=ch5.cost0} million yuan per hour. When demand is exactly 28 GW, nuclear plus coal just cover it. The next megawatt-hour must come from gas, and the one before it saved on coal: any price between {=ch5.lo28} and {=ch5.hi28} yuan is consistent with the optimum, the case of a non-unique dual variable. {#p5}

<span class="st">cost (thousand yuan per hour): 8×40 + 20×300 + 6×450 = 320 + 6,000 + 2,700 = 9,020, that is 9.02 million yuan</span> <span class="st">emissions (kt per hour): 20×0.9 + 6×0.4 = 18 + 2.4 = 20.4</span> {#gridcalc .formula}

Set the carbon cap to 18 kt per hour (the original emissions were {=ch5.co20} kt per hour), and the constraint binds. The optimal dispatch becomes coal at {=ch5.gc} GW and gas at {=ch5.gg} GW, and total cost rises by {=ch5.dcost} million yuan per hour. The linear program gives two prices at once: a carbon price of {=ch5.tau} yuan/t, and an electricity price of {=ch5.p1} yuan/MWh. The electricity price no longer equals any single unit's fuel cost. It equals coal's cost plus the carbon price times coal's emission intensity, and it also equals gas's cost plus the carbon price times gas's emission intensity. At this carbon price the two are equal, so both units are on the margin. The carbon price is not set by anyone's decision; it is computed from how much the last tonne of abatement costs. {#p6}

**How the carbon price comes out.** Emissions must fall by 20.4 − 18 = 2.4 kt. Moving one MWh from coal to gas saves 0.9 − 0.4 = 0.5 tonnes and costs 450 − 300 = 150 yuan more, so one tonne less costs 150 / 0.5 = 300 yuan. That is the carbon price. {#carbon}

<span class="st">how much to move: 2.4 / 0.5 = 4.8 GW; coal 20 − 4.8 = 15.2, gas 6 + 4.8 = 10.8</span> <span class="st">extra cost: 4.8 × 150 = 720 thousand yuan, that is 0.72 million</span> <span class="st">electricity price: coal 300 + 0.9×300 = 570, gas 450 + 0.4×300 = 570</span> {#carboncalc .formula}

This is more general than electricity. [[supply-demand#step0|Supply and demand equilibrium]] can be seen as an optimization problem: under the constraint that bought equals sold, maximize the buyers' satisfaction minus the sellers' costs, and the dual variable of the constraint is the market price. Auctions work the same way; see [[auction-basics#step1|Vickrey Auction]] and [[mechanism-design|Mechanism Design & Auctions]]. A good set of auction rules can be seen as using bids to gather each buyer's and seller's private information, solving a problem of allocating resources, with the clearing price as its dual. [[how-electricity-is-priced#ch4|Scarcity pricing]] is the jump in the dual variable when demand approaches total capacity. [[how-electricity-is-priced#ch7|Storage arbitrage]] links several hours into one linear program: the battery's charge and discharge decisions buy in low-price hours and sell in high-price hours. {#p7}

Limits of the model: four units, one period, no transmission lines. Real clearing models have thousands of nodes and line limits, and each node has its own dual variable, the nodal price. Integer decisions such as turning units on and off (chapter 7) make the dual prices no longer clean, so markets need extra rules to compensate. The carbon price and electricity price here are numbers from a toy system and represent no real market. {.take}

## Walking downhill with a small batch of data {#ch6}

::: strings
toc: Walking downhill with a small batch
:::

When training a model, the objective is the average error over all the data. Each step estimates the slope from a small batch of data. The direction is right on average but carries noise; the noise keeps the parameters from settling, so they jitter near the valley floor, with a jitter amplitude roughly proportional to the step size divided by the batch size. When the batch is small, doubling it nearly halves the number of steps. Once the batch passes a certain threshold, doubling it no longer saves steps and only adds computation. {.law}

Training a language model ([[how-a-chatbot-writes#ch7|How a Chatbot Writes a Sentence, chapter 7]]) is a huge optimization problem: billions of parameters, with the objective being the average cross-entropy over all training data (cross-entropy: the lower the probability the model gives to the right answer, the larger this number). Computing the full slope means passing over all the data each time, which is too expensive. [[gradient-descent#step4|Gradient Descent, step 4]] already demonstrated the fix: each step draws a small random batch and uses that batch's average slope in place of the full slope. This is stochastic gradient descent (SGD). The slope itself is computed by [[backpropagation#step2|backpropagation]]. This chapter asks two more questions: why the method reaches the answer in the end, and how large the batch should be.

Why does it arrive? The average slope of a small batch is an unbiased estimate of the full slope: on average the direction is exactly right, with random errors whose variance is inversely proportional to the batch size B. In 1951 Robbins and Monro proved that as long as the step size η shrinks over time and satisfies Σηₜ = ∞ (so you can go far enough) and Σηₜ² < ∞ (so the accumulated noise stays finite), this kind of random iteration converges to the true solution. With a fixed step size it does not stop completely; it jitters near the valley floor.

**What the two conditions say.** η (eta) is the step size, ηₜ the size of step number t, Σ adds up over all steps, and ∞ is infinity. Try ηₜ = 1/t. The sum 1 + 1/2 + 1/3 + 1/4 + ⋯ grows past any number, so even a distant valley floor can be reached. But 1 + 1/4 + 1/9 + 1/16 + ⋯ never passes about 1.645, so the noise cannot add up to much. Noise enters with squares because it is the variances of random errors that add. With a constant step size the second sum is infinite too, which is why the walk never settles. {#robbins}

::: diagram dg-noise keys=dg.noise
cap: Figure 6. At the same point, the slope over all the data (gold) and several slopes each estimated from one small batch (teal). With batch size 1 the teal arrows scatter widely; with batch 16 they cluster around the gold arrow. On average they all point the same way (schematic).
aria: Schematic: two small figures side by side, each with one thick gold arrow and a cluster of thin teal arrows; on the left the teal arrows spread widely, on the right they cluster tightly around the gold arrow
b1: batch 1
b16: batch 16
true: full-data slope
:::

The model uses the simplest possible problem: {=ch6.N} data points, each with two features, with two coefficients fitted by least squares. Its terrain is a bowl (convex), with curvature in the two directions differing by about {=ch6.kappa} times. The advantage: for this problem, the **expected** error of SGD can be computed exactly from the second-, third- and fourth-order moments of the data (averages of two, three or four data values multiplied together), without running the method many times and averaging. The gold line below is this exact expectation; the teal line is what one actual random run looks like. {#p3}

::: lab ch6-model
model.title: Batch and step size
model.how: Choose the batch and the step size. Top chart: the vertical axis is "excess error over the best fit" (log scale); the gold line is the expectation, the teal line is one actual random run, and the dashed line is the target ({=ch6.tgt}). Bottom chart: for each batch size, using its best step size, the number of steps needed to reach the target (gold) and the total data viewed (teal). "Run again" resamples.
ctl.B: Batch
ctl.eta: Step size η
cv.aria: Line chart: excess error falls with the number of steps; one line for the expectation, one for an actual random run, and a horizontal dashed line for the target
cv.x: steps →
cv.y: ↑ excess error (log)
cv2.aria: Line chart of the steps needed and the data viewed to reach the target for different batch sizes, both axes logarithmic
cv2.x: batch →
cv2.y: ↑ steps / data points (log)
leg.exp: Expectation
leg.run: One random run
leg.tgt: Target
leg.steps: Steps
leg.seen: Data viewed
read.steps: Steps to target
read.seen: Total data viewed
read.floor: Final jitter height
read.best: Best step size for this batch
say.ok: Batch {b}, step size {e}: reaches the target in {s}, after viewing {n} in total.
say.slow: Step size too small: the target is not reached within {m} steps. The direction is right; the progress is just too slow.
say.noisy: The jitter height ({f}) is above the target: the steps are too big or the batch too small, so it keeps wobbling above the target. Reduce the step size or increase the batch.
say.div: Step size too large: it diverges. Along the steepest direction, each step overshoots the valley floor, and it bounces farther and farther away.
:::

The result is clear in the chart below. As the batch grows from 1 to 32, each doubling roughly halves the steps needed (from {=ch6.s1} to {=ch6.s32} steps), while the total data viewed rises only from {=ch6.e1} to {=ch6.e32}: with a small batch, a step looks at two data points, which is like two steps each looking at one. Beyond that point the steps stop falling. A batch of 512 needs {=ch6.s512} steps and views {=ch6.e512} data points, which is {=ch6.ratio} times batch 1. Now the bottleneck is no longer noise but the terrain: the step size cannot exceed the limit set by the steepest direction (the condition number in [[gradient-descent#step2|Gradient Descent, step 2]]), and along the flat direction progress is slow. The bend in the curve is called the "critical batch size". {#p4}

The data viewed are the steps times the batch: 1,161 × 1 = 1,161, 48 × 32 = 1,536 and 14 × 512 = 7,168. {#seen}

The jitter height can be examined separately. With batch 8 and step size 0.1, the final expected error settles at {=ch6.f8a}. Doubling the step size to 0.2 makes the jitter {=ch6.f8b}, roughly twice as large. Raising the batch to 64 with the step size still at 0.1 lowers the jitter to {=ch6.f64}, roughly one-eighth. The jitter is roughly proportional to η/B, so in practice there are two common practices: gradually lower the learning rate late in training, or raise the learning rate in proportion when increasing the batch. The latter is called the linear scaling rule. In 2017 Goyal et al. used it to train ResNet-50 (an image-recognition network with fifty layers) on ImageNet (over a million sorted photos) with a batch of 8,192 across 256 GPUs (graphics processing units, chips that do many simple calculations at once) in one hour. In 2018 McCandlish et al. proposed using a measurable "gradient noise scale" to predict the critical batch size (sources in chapter 8). {#p5}

**Why η/B.** At each step the noise pushes the parameters off a little, and the square of that push is on average proportional to η²/B (twice the step, four times the square; twice the batch, half the variance). At the same time the slope pulls them back by a fraction proportional to η. Push and pull balance at η²/B ÷ η = η/B. In the three cases above η/B is 0.0125, 0.025 and 0.0015625: the second is 2 times the first and the third is 1/8 of it, and the actual jitter is 2.1 times and 1/8.1. {#jitter}

Neural network terrain is not convex. There, noise has a further benefit: it can shake the parameters out of saddle points and shallow pits ([[gradient-descent#step5|Gradient Descent, step 5]]). On the other hand, pushing the training error as low as possible is not the goal; what matters is the error on data the model has never seen ([[overfitting#step1|Overfitting]]). So in machine learning, "optimization" is only a means, and deciding when to stop is itself a judgment to make. {#p6}

Limits of the model: there are only two parameters, and the problem is convex, so the expected error can be computed exactly. Real networks have non-convex terrain and far more parameters, and the critical batch size also grows during training. The "best step size" for each batch is chosen from 16 candidate values, so the curves are slightly jagged. The target is set at {=ch6.tgt}; with a different target, the bend moves too. {.take}

## Once the answers must be integers, it gets hard {#ch7}

::: strings
toc: Once the answers must be integers, it gets hard
:::

Once some variables must be integers (switch a unit on or off, choose or not choose an item), the problem changes from convex to discrete: there is no slope to follow, and the number of options grows exponentially with the number of variables. Branch and bound uses the answer to a continuous relaxation to bound each group of combinations, and discards whole groups whose bound cannot beat the best known answer. It is often fast, but nobody knows how to guarantee that it will always be fast. {.law}

A truck can carry at most {=ch7.cap} kg, and the warehouse has {=ch7.n} items, each with a weight and a value. Which ones should be loaded to maximize total value? Each item is either loaded or not; this is the 0-1 knapsack problem. It looks much like the bakery: a linear objective and a linear constraint. The only difference is that each variable can only be 0 or 1.

That one difference disables the tools of chapters 1 to 5. The feasible "points" are no longer one connected region but a scatter of isolated points. The average of two feasible plans need not be feasible (half an item cannot be loaded). Convexity is gone, and the slope has no meaning. The most direct method is to try all 2ⁿ combinations: {=ch7.n} items means {=ch7.all} combinations. For how fast 2ⁿ grows, see [[sorting#step4|Sorting & Big O, step 4]]: each additional item doubles the work. Among the 21 NP-complete problems listed by Karp in 1972 are 0-1 integer programming and the knapsack problem. This means that if someone found an algorithm that solves them in polynomial time for all cases, they would simultaneously solve the most famous open problem in computer science.

"Polynomial time" means that the number of steps grows like a fixed power of the problem size n, such as its square or cube; 2ⁿ does not. At n = 20, n³ is 8,000 and 2ⁿ is over a million; at n = 40, n³ is 64,000 and 2ⁿ is over a trillion. An NP problem (nondeterministic polynomial time) is one where, if somebody hands you an answer, you can check it quickly. "Complete" means these are the hardest of that kind: a fast method for any one of them would give a fast method for all NP problems. The open problem is: can everything that is quick to check also be found quickly? {#np}

### Relax first, then branch {#h.bb .sub3}

The practical method is branch and bound (Land and Doig, 1960). The first step is "relaxation": temporarily allow half an item to be loaded. The problem is then linear again, and this linear program has a ready solution: load items in order of value per kilogram, from highest to lowest, and when the next item no longer fits, load a fraction of it. The relaxed answer is never worse than the true answer, so it gives an **upper bound**: no choice of items can exceed this number. {#p3}

The second step is branching: take one item and split into two cases, "load it" and "don't load it", each relaxed again and bounded again. If a branch's upper bound is no better than the best plan already found, the whole branch is discarded, no matter how many combinations lie below it. This step is called bounding, or pruning. {#p4}

**Three items, step by step.** The truck can carry 10 kg. A weighs 6 kg and is worth 60; B weighs 5 kg and is worth 45; C weighs 5 kg and is worth 44. Value per kilogram: 10, 9 and 8.8. {#w1}

<span class="st">relaxed: load all of A, 4 kg are left, load 4/5 of B: 60 + 36 = 96, the upper bound</span> <span class="st">branch "load A": the bound is still 96, so it cannot be cut; looking further, neither B nor C fits in the 4 kg left, which gives 60</span> <span class="st">branch "skip A": B and C are exactly 10 kg, 45 + 44 = 89</span> <span class="st">60 is less than 89, so the best is B plus C, 89, and it does not exceed 96</span> {#w1calc .formula}

A, the most valuable item per kilogram, should not be loaded at all: that is what makes integer problems awkward. Once 89 has been found, any branch whose upper bound is 89 or less can be cut without looking further. {#w1end}

::: diagram dg-bnb keys=dg.bnb
cap: Figure 7. Branch-and-bound tree for five items. Each dot is a case in which some earlier items have been decided; the left branch (gold) is "load" and the right branch (grey) is "skip". The numbers beside the three dots at the top are the relaxed upper bounds. Grey crosses mark places where the upper bound is no better than the best known plan, so the whole branch is cut. The small grey dots linked by dashed lines are "load" choices that do not fit and need not be considered. The gold dot is the best plan found. Drawn from this page's model.
aria: Schematic: a binary tree branching downward from a top node; some branches end in crosses marking that they were cut, and one leaf is highlighted
take: load
skip: skip
cut: cut
best: best
:::

::: lab ch7-model
model.title: How hard is the knapsack
model.how: Drag the number of items and choose the type. "Random" means items whose weights and values are unrelated. "Correlated" means items whose value is always 10 more than their weight, so their value per kilogram is similar, and the relaxed upper bound rarely cuts any branch. The vertical axis is logarithmic: the grey line is the number of all combinations, 2ⁿ; the gold and teal lines are how many cases branch and bound actually examined.
ctl.n: Number of items
kd.label: Item type
kd.unc: Random
kd.corr: Correlated
cv.aria: Line chart: horizontal axis is the number of items, vertical axis logarithmic; a grey line for all combinations and two lines for the cases examined by branch and bound
cv.x: items →
cv.y: ↑ cases examined (log)
leg.all: All combinations 2ⁿ
leg.unc: Branch and bound (random)
leg.corr: Branch and bound (correlated)
read.nodes: Branch and bound examined
read.all: All combinations
read.best: Best packing
read.lp: Relaxed upper bound
read.down: Relaxed, rounded down
say.ok: {n} items have {a} combinations in all, but branch and bound examined only {k} cases to settle the best packing (value {v}). The relaxed upper bound {u} is only slightly higher, so it cut very aggressively.
say.hard: {n} items, and branch and bound examined {k} cases. Items of this type all have similar value per kilogram, so the relaxed bound stays some distance from the true answer, and far fewer branches can be cut.
:::

With {=ch7.n} random items and a capacity of {=ch7.cap} kg, the best packing is worth {=ch7.best}. The relaxed upper bound is {=ch7.lp}, only a little higher. Branch and bound examined only {=ch7.nodes} cases to prove this is the best, while there are {=ch7.all} combinations in all. Rounding the relaxed answer straight down (dropping the half item) gives {=ch7.down}, which is feasible but not optimal: the answer to an integer problem cannot be obtained by rounding the continuous answer. {#p5}

With the "correlated" items, the same method struggles: with {=ch7.nc} items it has to examine {=ch7.nodesc} cases. In the worst case branch and bound cuts nothing and returns to 2ⁿ. Which instances are easy and which hard often becomes clear only by trying. {#p6}

Integer decisions are everywhere in practice. Whether to switch a power plant on (switching on costs a start-up fee, and output has a minimum), whether to assign an aircraft to a route, whether to build a warehouse: all are 0 or 1. If the electricity market of the last chapter wrote unit start-up and shutdown into the model, it would become a mixed-integer program, and the shadow prices would no longer be clean. Software has these problems too: [[how-postgresql-runs-a-query#ch2|PostgreSQL]]'s optimizer chooses the join order for several tables, and the possible orders grow very fast. Once 12 tables are involved (the default), it switches to a heuristic search, a genetic algorithm (GEQO, genetic query optimizer), which no longer guarantees the best order. [[how-llvm-compiles-your-code#ch8|LLVM]] assigns variables to a limited number of registers, which is essentially graph colouring, also NP-hard; the compiler uses greedy heuristics that aim for "good enough" rather than the best. {#p7}

Limits of the model: the knapsack has only one constraint, and its relaxed linear program can be solved directly by greedy ordering on value density. General integer programs must actually solve a linear program at every node, and modern solvers also add "cutting planes" to tighten the relaxation, use heuristics to find good plans early, and choose the branching variable intelligently. That is orders of magnitude faster than the naive version here. The weights and values of the items are drawn from a fixed random seed; with a different set of items, the numbers change. {.take}

## The frontier: solver scale, interior-point methods, learned heuristics (2026) {#ch8}

::: strings
toc: Where the frontier is
:::

In theory, linear programming has been solvable in polynomial time since 1979, and in practice both the simplex method and interior-point methods are fast. What has changed in recent years is the use of first-order methods that need only matrix–vector products. Google says it has used such methods to solve problems with more than ten billion nonzeros, and GPU implementations already match commercial solvers on standard test sets. Integer programming still has no algorithm guaranteed to be fast; solvers rely on decades of accumulated techniques and a growing number of "learned" heuristics. {.law}

### Walk along the corners, or pass through the middle {#h.ipm .sub3}

The simplex method walks along the edges of the polygon. The other path is the **interior-point method**. Karmarkar's 1984 algorithm made this family famous for linear programming; what is shown here is its most common form, the log-barrier method. It does not touch the boundary; it passes through the interior. The trick is to replace "do not cross the boundary" with a penalty: add Σ log(distance to each boundary) / t to the profit. The closer to a boundary, the more negative the log and the larger the penalty, so the point always stays inside. When t is small the penalty dominates, and the point sits at the "centre" of the region (the analytic centre). As t grows, the objective dominates, and the point slides along a smooth curve toward the best corner. This curve is the central path. The point at each t can be found by solving an unconstrained problem with [[newton-method#step2|Newton's method]], and the answer at the previous t is a good starting point for the next.

**One boundary, with numbers.** The "distance" is the slack of the constraint, for example 150 − x − 3y for labor; log is the natural logarithm here, and Σ adds one such term for each of the five boundaries. The term is added, not subtracted: close to a boundary the log is negative, so adding it lowers the total. 1/t is an amount in yuan that sets how heavily the penalty counts. Take t = 0.064. At a distance of 0.01 from a boundary, log 0.01 = −4.605, and divided by 0.064 that is −72 yuan; at a distance of 0.001 it is −108 yuan. Every time you get 10 times closer you lose another 36 yuan, so you never reach the boundary. Raise t to 0.64, and the same two places cost only 7.2 and 10.8 yuan: the point dares to go closer and listens more to the profit. A logarithm is used because it hardly changes far from the boundary, yet goes to minus infinity at the boundary itself. {#barrier}

::: lab ch8-model
model.title: Through the middle
model.how: Still the bakery of chapter 4. Drag t (log scale): the white dot is the point on the central path at this t, and the gold line is the path it has travelled; the teal dashed line is the path walked by the simplex method along the edges. The "duality gap" in the readout is m/t (m is the number of constraints): it guarantees that this point's profit is at most this much below the best.
ctl.t: Barrier parameter t
cv.aria: Pentagon of the bakery, with a gold curve bending from the interior centre to the best corner, and a teal dashed line walking along the edges to the same corner
leg.cp: Central path
leg.sx: Simplex path
leg.cur: Current point
read.gap: Duality gap m/t
read.obj: Profit at this point
read.miss: Gap to best
read.newt: Cumulative Newton steps
say.ok: At t = {t}, the point is at ({x}, {y}), with profit {v} yuan, {d} yuan short of the best, within the guaranteed {g} yuan. It took {n} Newton steps in total to get from the centre to here.
:::

This model has a checkable guarantee: on the central path, the "duality gap" is exactly m/t, where m is the number of constraints (here three resource constraints plus two non-negativity constraints, five in all). At t = {=ch8.t1}, the guaranteed gap is {=ch8.g1} yuan, while the point is actually {=ch8.d1} yuan short of the best; each doubling of t halves the gap. Doubling t all the way from t = {=ch8.t0} to t = {=ch8.tmax} took only {=ch8.newt} Newton steps in total. The number of iterations of interior-point methods grows very slowly with problem size, both in theory and in practice, which is why they often beat the simplex method on large problems. The cost is that each step solves a large linear system. {#p2}

**Why it is exactly m/t.** Complementary slackness in chapter 3 requires "multiplier × slack" to be 0 for every constraint. A point on the central path has not reached the boundary yet, and there this product is not 0 but exactly 1/t, for every constraint. The reason: the slope of log(slack)/t is 1/(t × slack). That is how hard this boundary pushes back, so it plays the part of the multiplier; times the slack, it leaves 1/t. Five constraints together make 5/t. This sum is the total price of the resources at these multipliers minus the profit (chapter 5), and the best profit lies between the two, so 5/t is the upper limit on the profit still missing. At t = 0.064 it is 5 / 0.064 = 78.1; double t to 0.128 and it is 39.1. Fourteen doublings from 0.001 give 0.001 × 2¹⁴ = 16.384, and the guaranteed gap is down to 0.3 yuan. {#gapwhy}

- <span class="tag h">Established</span>Some dates in the history of linear programming (from the Wikipedia entries "Linear programming" and "Simplex algorithm", consulted 2 December 2026): Dantzig invented the simplex method in 1947; Kantorovich and Koopmans shared the 1975 Nobel Prize in Economics for their work on the optimal allocation of resources; in 1972 Klee and Minty gave examples on which the simplex method takes exponentially many steps; in 1979 Khachiyan first proved that linear programs can be solved in polynomial time (the ellipsoid method); in 1984 Karmarkar proposed a new interior-point method. {#e1}
- <span class="tag h">Established</span>Spielman and Teng's 2001 "smoothed analysis" (*Smoothed analysis of algorithms: why the simplex algorithm usually takes polynomial time*) explains the odd fact from chapter 4: if you add a small random perturbation to the data of any linear program, the expected number of steps of the simplex method is polynomial. (They analysed a pivot rule called the "shadow vertex" rule.) Bad examples exist, but they are like a coin balanced on its edge: a light touch knocks them over. {#e2}

### Scale of solvers: first-order methods and GPUs {#h.scale .sub3}

The simplex method and interior-point methods must factorize a large matrix at every step, and memory and time grow quickly with scale. The other path uses only matrix–vector products, taking small steps as gradient descent does in chapter 6. Such operations are what GPUs do best. {#p3}

- <span class="tag m">Demonstrated</span>Applegate et al.'s PDLP (arXiv:2106.04756, first posted June 2021, presented at the machine learning conference NeurIPS 2021) is a first-order linear programming method based on primal–dual hybrid gradient; its core operation is only matrix–vector products. The paper reports that on 383 linear programs derived from MIPLIB 2017 (a public library of integer programming test problems), compared with another first-order solver, SCS (Splitting Conic Solver), the geometric mean of solving time fell to about one-sixth (a 6.3× speedup), and the number of problems not solved within an hour fell from 227 to 49. {#e3}
- <span class="tag m">Demonstrated</span>Google Research's blog post of 20 September 2024 says PDLP shared the Beale–Orchard-Hays Prize at the International Symposium on Mathematical Programming (ISMP) in July 2024. The commercial solver COPT (version 7.1, January 2024) and the open-source solver HiGHS (version 1.7.0, March 2024) both added PDLP. {#e4}
- <span class="tag l">Claimed by one party</span>The same blog post says Google used PDLP to solve a linear program giving a lower bound for the travelling salesman problem, with up to 12 billion nonzeros (cells of the constraint table that are not 0). This is Google's own claim; no independent reproduction was found for this page. {#e4b}
- <span class="tag m">Demonstrated</span>Haihao Lu and Jinwen Yang's cuPDLP.jl (arXiv:2311.12180, first posted November 2023) is an implementation of PDLP on GPUs. Its abstract says its numerical performance on standard linear programming test sets is comparable to Gurobi. This is "comparable", not "faster". {#e5}
- <span class="tag l">Claimed by one party</span>NVIDIA's open-source optimization library cuOpt says in its GitHub README that it can give "near real-time" solutions to "large-scale linear programs with millions of variables and constraints". Its mixed-integer part is marked as beta (consulted 2 December 2026). This is the vendor's own description. {#e6}

### Learned heuristics {#h.learn .sub3}

Integer programming solvers make many choices, such as "which variable to branch on first" or "which candidate plan to try first". For decades these were hand-written rules by experts. Recent work lets models learn these choices from large numbers of similar problems. {#p4}

- <span class="tag m">Demonstrated</span>Gasse et al. (arXiv:1906.01629, NeurIPS 2019) used a graph convolutional network to imitate a very accurate but slow branching rule (strong branching). Their abstract says that on larger problems it outperforms the expert-designed branching rule of a state-of-the-art solver. {#e7}
- <span class="tag m">Demonstrated</span>Nair et al. (arXiv:2012.13349, first posted December 2020) added two learned components to the open-source solver SCIP (Solving Constraint Integer Programs): "neural diving" to find good solutions, and "neural branching" to choose branching variables. Across six datasets, including two Google production datasets and MIPLIB, the authors report a 2 to 10 times improvement in the primal–dual gap (the distance between the best plan found and the proven bound) at longer time limits, on all but one dataset (on that one, about 100,000 times). {#e8}
- <span class="tag l">Claimed by one party</span>DeepMind's introduction of FunSearch on 14 December 2023 (the paper was published in *Nature*) says that by repeatedly rewriting and filtering programs with a large language model, it found a bin-packing heuristic that packs the same items into fewer bins than common heuristics. This is the authors' own claim, and the comparison is with classical heuristics, not with exact optimal solutions. {#e9}

The two sources for batch and step size: Goyal et al. (arXiv:1706.02677, first posted June 2017) give the linear scaling rule, "multiply the batch by k and the learning rate by k", and trained ResNet-50 on ImageNet with a batch of 8,192 in one hour on 256 GPUs. McCandlish et al. (arXiv:1812.06162, December 2018) say that an easily measured "gradient noise scale" predicts the largest useful batch in many domains. Both are <span class="tag m">Demonstrated</span>: they hold on the tasks the authors tested. {#p5}

### Open questions {#h.open .sub3}

- Is there a pivot rule for the simplex method that takes only polynomially many steps even in the worst case? This is one of the most famous open questions in linear programming theory. Smoothed analysis answers it for "typical" inputs, not the worst case. {#o1}
- The terrain of neural networks is not convex; why do gradient descent and its stochastic version still often find very good solutions? How much do over-parameterization, noise and the structure of the terrain each contribute? This is still being studied. {#o2}
- Do learned branching rules and heuristics still work on problems very different from their training data? Most reports so far cover scenarios where the same kind of problem recurs. {#o3}

The facts in this chapter are all marked with sources and will go out of date. For the conclusions of papers, the authors' own wording governs; for vendors' claims, the vendors' own wording governs. {.take}

::: footer
**Models and sources.** Convexity, gradient descent with backtracking step sizes, KKT conditions, the log-barrier method and the central path: Boyd & Vandenberghe, *Convex Optimization*, Cambridge University Press 2004 (freely available from the authors' website), chapters 3, 5, 9 and 11; the bowl-shaped function in chapter 1 is taken from the example in chapter 9 of that book. Lagrange multipliers: Lagrange, *Mécanique analytique*, 1788. KKT: Karush 1939 (University of Chicago master's thesis), Kuhn & Tucker 1951. Simplex method: Dantzig 1947; anti-cycling rule: Bland, *Mathematics of Operations Research*, 1977; duality: von Neumann 1947, Gale, Kuhn & Tucker 1951; introductory textbook: Matoušek & Gärtner, *Understanding and Using Linear Programming*, Springer 2007. Stochastic approximation: Robbins & Monro, *Annals of Mathematical Statistics*, 1951; review: Bottou, Curtis & Nocedal, "Optimization methods for large-scale machine learning", *SIAM Review*, 2018. Branch and bound: Land & Doig, *Econometrica*, 1960; relaxation bound for the knapsack: Dantzig 1957. NP-completeness: Karp, "Reducibility among combinatorial problems", 1972. The electricity clearing in chapter 5 is a teaching-style single-period economic dispatch; unit parameters are invented. {#sources}

**About this page.** This essay was written by AI. All models compute live in the browser; the numbers are computed by the page's model code and checked by tests. The electricity price and carbon price in chapter 5 are numbers from a toy system, do not represent any real market, and are not investment or business advice. {#ai}
:::

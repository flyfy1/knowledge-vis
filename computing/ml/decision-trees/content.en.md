---
lang: en
---

::: strings
back: "← Knowledge Index"
navLabel: "Decision tree steps"
pageTitle: "Decision Trees and Information Gain"
tagline: "A decision tree classifies by asking a chain of yes/no questions. Here it judges whether 80 (simulated) students pass an exam from their study and sleep. Ask one question by hand, work out information gain, watch the tree grow, and see why it should not grow too deep."
foot: "Decision Trees and Information Gain · Built with Claude Code (written by claude-opus-5-5, merged and revised by claude-opus-5-6)"
docTitle: "Decision Tree Algorithm: Entropy, Information Gain, Example"
category: "Computing & AI"
stage: "University"
langLabel: "Language"
pass: "pass"
fail: "fail"
c1groups: "Before the cut and after (cyan = pass, orange = fail)"
c1curve: "{m} vs pass share p; chord height at p = 0.7 = after"
gParent: "before {k}/{n}"
gLeft: "left {k}/{n}"
gRight: "right {k}/{n}"
c2scatter: "Current cut (horizontal: study h · vertical: sleep h)"
c2gain: "Information gain (bits) vs line position: {feat}"
treeTitle: "The tree (pie = class shares, numbers = passed/students)"
shortStudy: "study"
shortSleep: "sleep"
ruleQ: "{feat} below {thr}?"
ruleYes: "yes"
ruleNo: "no"
ruleLeaf: "guess “{c}” ({k}/{n} passed here)"
c5part: "80 points and the tree’s cuts (horizontal a · vertical b)"
c5gain: "Information gain of the first cut vs line position (all below 0.05 bits)"
:::

## What is a decision tree? {#step6 h2=h6t pre=1}

::: strings
nav6: "What it is"
:::

::: html step6-1
k6: "What it is"
:::

A decision tree is a machine learning model that **learns a series of if–then questions from examples with known answers**. A new case follows the questions down, and the end it reaches gives its class (<a class="xlink" href="https://scikit-learn.org/stable/modules/tree.html" rel="noopener">scikit-learn guide</a>). Each fork is a question; the ends are called leaves. {#x6p1 .explain}

Start with a single question, such as “Does this student study less than 5 hours a week?”. It splits the 80 students into two groups, and each group gets its larger class as the guess (its **majority class**). Each dot is one student: the horizontal axis is weekly study hours, the vertical axis nightly sleep hours; filled cyan dots passed, hollow orange rings failed. The data are **simulated**: generated from a hidden rule, and each label had an 8% chance of being flipped (2 of these 80 actually were) to mimic real-life surprises. The shading on each side of the line is that side’s guess. {#s0e .explain}

::: html step6-2
c0: "80 students (horizontal: weekly study h · vertical: nightly sleep h)"
lgPass: "pass"
lgFail: "fail"
lgGuessPass: "side guesses “pass”"
lgGuessFail: "side guesses “fail”"
featPick: "Feature to ask about"
study: "weekly study (h)"
sleep: "nightly sleep (h)"
thrSlider: "Dividing line"
:::

What to try: keep “study” and drag the line from 0 to 12; the number sorted wrongly first falls, then rises. Then switch to “sleep” and try again. The fewest mistakes you can find is the limit of a single question. A machine does not choose its question by counting mistakes. The section on entropy and Gini explains why. {#s0hint .hint i18n=text}

::: strings
s0side: "{n} {w} ({k} passed), guess “{g}”"
s0empty: "nobody"
student1: "student"
studentN: "students"
s0readout: "Question: “{feat} below {thr}?” Yes → {yes}; no → {no}. {e} sorted wrongly, accuracy {acc}%."
:::

## Entropy and Gini: how mixed is a group? {#step0 h2=h0t pre=1}

::: strings
nav0: "Entropy and Gini"
:::

::: html step0-1
k0: "Entropy and Gini"
:::

The two usual measures are both largest at half and half and 0 when only one class is left. **Entropy H = −Σ p·log₂p; Gini index G = 1 − Σ p²**, where p is the share of each class. The trees they grow are usually similar. {#x0p1 .explain}

::: html step0-2
x0t2r0a: "Share p of one class"
x0t2r0b: "Entropy (bits)"
x0t2r0c: "Gini index"
x0t2r0d: "Error rate"
:::

First define a group’s **impurity**: if a share p of the group passed, the closer the group is to half and half the more mixed it is, and a group of one class scores 0. Three common measures: the **error rate** min(p, 1 − p), the fraction wrong when the whole group gets the majority guess; the **Gini index** 2p(1 − p); and **entropy** −p·log₂p − (1 − p)·log₂(1 − p), measured in bits ([[entropy#step3|Entropy: why binary entropy peaks at half and half]]). With two classes the other share is 1 − p, so 1 − Σp² equals 2p(1 − p). A cut’s score = impurity before − the size-weighted average impurity of the two groups after. That difference is the **impurity decrease**; computed with entropy it is called **information gain**. Here a separate group of 40 (28 passed) is used: the sliders set how many go left and how many of those passed; the rest go right. {#s1e .explain}

::: html step0-3
s1t: "What number should measure how mixed a group is?"
s1lgCurve: "chosen measure"
s1lgOther: "the other two measures"
s1lgChild: "left and right groups"
s1lgAvg: "weighted average after the cut (on the chord)"
s1lgParent: "before the cut"
mError: "error rate"
mGini: "Gini index"
mEntropy: "entropy"
nlSlider: "Size of the left group"
klSlider: "Passes in the left group"
:::

What to try: keep the default (12 students on the left, all passed) and switch between the three measures. Watch the two group points on the curve, the chord joining them, and the chord’s point at p = 0.7. The error rate is a bent line: with both points right of 0.5 the chord lies on the line itself, so the decrease is 0. Gini and entropy bulge upwards, so the chord always runs below the curve and any change in the groups’ shares gives a decrease. Then set 20 on the left with 14 passed: all three drop to 0. Decision trees usually use entropy or Gini; the trees on this page use entropy. {#s1hint .hint i18n=text}

::: strings
s1readout: "Left group {kl}/{nl} passed, right group {kr}/{nr}. Impurity decrease: error rate {de}, Gini index {dg}, entropy (information gain) {dh} bits. {note}"
s1flat: "The error rate did not move at all: neither group has a fail majority, so guessing “pass” everywhere makes as many mistakes as before. Gini and entropy both dropped: {why}"
whyL: "they can tell that the left group became pure."
whyR: "they can tell that the right group became pure."
whyN: "they can tell that the two groups now have different pass shares."
s1allup: "All three measures decreased."
s1none: "Both groups have the same pass share as before (0.7), so no measure decreases: this cut carries no information."
:::

## How is information gain calculated? {#step1 h2=h1t pre=1}

::: strings
nav1: "Information gain"
:::

::: html step1-1
k1: "Information gain"
:::

**Information gain = entropy before the split − the weighted average entropy of the groups after it**, weighted by group size. The machine tries every feature and every dividing line and keeps the cut with the largest gain (<a class="xlink" href="https://en.wikipedia.org/wiki/Information_gain_(decision_tree)" rel="noopener">definition</a>). {#x1p1 .explain}

The lower plot records the gain at every position you have visited, in bits; larger is better. The groups only change when the line crosses a student’s value, so the gain curve is a staircase. {#s2e .explain}

::: html step1-2
s2t: "How does a machine pick the best cut out of all possible ones?"
s2lgGain: "gain at visited positions"
s2lgNow: "current position"
s2lgBest: "largest so far"
scan2: "Sweep automatically"
clear2: "Clear the curve"
:::

What to try: press “Sweep automatically” and watch the gain curve draw itself from left to right, with the white dot settling on the peak. Then switch to “sleep” and sweep again. Each feature has its own best position; the machine asks the one with the larger gain first. The line is placed halfway between two neighbouring data values. {#s2hint .hint i18n=text}

::: strings
s2readout: "“{feat} below {thr}?” Left {nl} ({kl} passed), right {nr} ({kr} passed). Entropy before {h0} bits, weighted after {h1} bits, information gain {g} bits. {best}"
s2best: "Largest gain among visited positions: {feat} below {thr}, {g} bits."
s2both: "Both features swept: the best cut is “{feat} below {thr}”, gain {g} bits."
:::

## Worked example: building a decision tree by hand (play tennis) {#step8 h2=h8t pre=1}

::: strings
nav8: "Worked example"
:::

::: html step8-1
k8: "Worked example"
:::

A classic data set: on 14 days, tennis was played on 9 and not on 5. Which of four features should the tree ask about first? (Entropies are in bits.) {#x8p1 .explain}

::: html step8-2
x8l2i0: "<strong>Before the split:</strong> H = −(9/14)·log₂(9/14) − (5/14)·log₂(5/14) = <strong>0.940</strong>."
x8l2i1: "<strong>Split by outlook:</strong> sunny 5 days (played 2), entropy 0.971; overcast 4 days (played all 4), entropy 0; rain 5 days (played 3), entropy 0.971. Weighted average = (5/14) × 0.971 + (4/14) × 0 + (5/14) × 0.971 = <strong>0.694</strong>."
x8l2i2: "<strong>Information gain:</strong> 0.940 − 0.694 ≈ <strong>0.247</strong> (from the unrounded values)."
:::

::: html step8-3
x8t3r0a: "Feature"
x8t3r0b: "Played / days in each group"
x8t3r0c: "Information gain"
x8t3r1a: "Outlook"
x8t3r1b: "sunny 2/5, overcast 4/4, rain 3/5"
x8t3r2a: "Humidity"
x8t3r2b: "high 3/7, normal 6/7"
x8t3r3a: "Wind"
x8t3r3b: "weak 6/8, strong 3/6"
x8t3r4a: "Temperature"
x8t3r4b: "hot 2/4, mild 4/6, cool 3/4"
:::

Outlook has the largest gain, so it becomes the first question. The overcast group is already all “play” and turns into a leaf; the sunny and rainy groups each repeat the same sum and split again. {#x8p4 .explain}

## How does a decision tree grow? {#step2 h2=h2t pre=1}

::: strings
nav2: "Growing a tree"
:::

::: html step2-1
k2: "Growing a tree"
:::

Make one cut to get two groups, then cut each group again, until a group has only one class or the depth limit is reached. Each step takes the best cut available and never goes back, because finding the best whole tree is computationally out of reach (<a class="xlink" href="https://scikit-learn.org/stable/modules/tree.html" rel="noopener">scikit-learn guide</a>). {#x2p1 .explain}

Never looking ahead or going back like this is called **greedy**. Below, the tree grows one cut at a time. Groups at the bottom that are not cut further are **leaves**, and a leaf guesses its majority class; the **depth** is the largest number of questions from the first one down to a leaf. When several groups could be cut, the one with the largest **weighted gain** goes first: the information gain inside the group × group size ÷ all students, which is the cut that helps the whole set most. In these data only one group is ever still mixed, so the number of cuts and the depth are the same. {#s3e .explain}

::: html step2-2
c3: "The tree’s rectangles (shade = leaf guess, red ring = wrong)"
s3lgWrong: "sorted wrongly"
lgShare: "Pie: cyan = share that passed, orange = share that failed"
lgSides: "Left branch = yes, right branch = no"
lgFresh: "White ring: group split by the latest cut"
cutSlider: "Cuts made"
grow3: "Grow cut by cut"
reset3: "Back to no cuts"
:::

What to try: press “Grow cut by cut” and watch the rectangles subdivide while the tree gains forks. Cut 1 lifts the accuracy from 55% to 87.5%. Cut 2 leaves it unchanged, but the “sleeps a lot” group is now all passes, and cut 3 reaches 97.5%. The last three cuts work inside groups of 12 students or fewer and together put only 2 more students right: the tree has started to draw boxes around the two points whose labels were flipped. {#s3hint .hint i18n=text}

::: strings
s3readout: "Cuts: {d}, depth: {real}, leaves: {leaves}. Sorted wrongly among the 80 students the tree is grown on: {e}, accuracy {acc}%. {last}{note}"
s3last: "The latest cut splits a group of {n}: “{feat} below {thr}?”, gain inside the group {g} bits, weighted gain {g} × {n} ÷ 80 = {w} bits. "
s3none: "No cut yet: everyone gets the guess “{c}”."
s3same: "This cut changes no guess, so accuracy stays put; but it splits off a group of one class only, which lets the next cut make progress. Entropy sees that; the error rate does not."
:::

## How does a decision tree classify new data? {#step4 h2=h4t pre=1}

::: strings
nav4: "A new case"
:::

::: html step4-1
k4: "A new case"
:::

Start at the top question, answer each one, and stop at a leaf: **the leaf’s majority class is the answer**. Move the sliders to describe a new student, or to use a deeper or shallower tree. The path this student takes lights up in the tree, and the readout lists the questions asked. {#x4p1 .explain}

::: html step4-2
c9: "Which rectangle the new student (white cross) falls in"
lgNew: "new student"
q9s: "New student: weekly study (h)"
q9z: "New student: nightly sleep (h)"
q9d: "Depth of the tree"
lgPath: "path taken and leaf reached"
:::

What to try: leave the student alone (8 h of study, 6 h of sleep) and drag the depth from 1 to 5. At depth 1 there is one question and the guess is “pass”: 36 of the 46 students in that leaf passed. At depth 3 there are three questions and the guess turns to “fail”: only 2 of the 12 in the leaf passed. At depth 5 there are five questions and just 7 students are left in the leaf. More questions give purer leaves with fewer students in them. Then set study to 4 h: however deep the tree, the first question already leads to a leaf. {#x4p3 .hint i18n=text}

The majority’s share in the leaf gives a rough idea of confidence, but it comes from a few dozen students at most and is not a reliable probability. {#x4p2 .explain}

::: strings
r9: "Depth {d}, questions asked: {q}. {path} → guess “{c}”. Of the students the tree was grown on, {n} are in this leaf and {k} of them passed."
r9q: "{feat} below {thr}? {a}"
:::

## Why do decision trees overfit, and how deep should they be? {#step3 h2=h3t pre=1}

::: strings
nav3: "Overfitting"
:::

::: html step3-1
k3: "Overfitting"
:::

A tree can keep cutting until every leaf holds a case or two. It is then 100% right on the training set, but it has memorised the noise. **No depth is best for every problem**: compare depths on data the tree has not seen and keep the best, or grow it large and prune it (pruning means removing branches that do not help on unseen data). [[overfitting#step1|Overfitting]] works the same way in other models. {#x3p1 .explain}

Accuracy on the **training set** (the 80 students the tree is grown on) rises with depth and can reach 100%. What matters, though, is **new data**: another 600 students simulated from the same rule, with the same chance of a flipped label, never seen while growing the tree. Accuracy on those 600 is the **test accuracy**. The dashed line is what “guess with the hidden rule itself” would score: nobody can predict a flipped label, so it is the ceiling for test accuracy. When a tree memorises accidents of the training set (such as flipped points) and gets worse on new data, that is **overfitting**. {#s4e .explain}

::: html step3-2
c4curve: "Accuracy vs maximum depth (training set vs new data)"
c4part: "Cuts at this depth (training set, 80 students)"
s4lgTrain: "training accuracy"
s4lgTest: "new-data (test) accuracy"
s4lgCeil: "accuracy of the hidden rule (ceiling)"
depth4: "Maximum depth"
noise4: "Share of flipped labels"
:::

What to try: keep 8% flipped and drag the depth from 0 to 10. The white line climbs to 100%, while the cyan line reaches 92% at depth 3 (touching the ceiling) and then falls to 84%; thin slivers that fence in single points appear in the cut map. Then set the flips to 0: the cyan line no longer falls, and extra depth does no harm. Raise the flips and the peak mostly gets lower. Growing too deep still loses accuracy on new data, by an amount that varies. {#s4hint .hint i18n=text}

::: strings
s4readout: "Flipped {nz}%, depth {d}: leaves {leaves}, training {tr}%, test {te}%. Test accuracy peaks at depth {bd} ({bt}%); ceiling {ceil}%."
:::

## What can a greedy decision tree miss? The XOR case {#step7 h2=h7t pre=1}

::: strings
nav7: "Greedy’s blind spot"
:::

::: html step7-1
k7: "Greedy’s blind spot"
:::

It can miss patterns where two features matter only together. **If no single cut has any gain, greedy has no idea where to start**; XOR is the standard example. {#x7p1 .explain}

A new simulated data set: two features a and b, both between 0 and 1, and the rule “cyan when exactly one of a, b is above 0.5”, like the four squares of a checkerboard (XOR). Any single cut along either feature leaves both sides about half and half, so a single cut gains almost nothing; yet cutting a = 0.5 first and then b = 0.5 on each side sorts everything. Two first cuts are compared: **greedy** (take the cut with the largest gain) and **forced** (the first cut is fixed at a = 0.5, everything after it is still greedy). New data are another 600 points from the same rule. {#s5e .explain}

::: html step7-2
s5t: "If every single cut looks useless and only two cuts together help, can greedy find them?"
lgWrong: "sorted wrongly"
s5lgPts: "class of each point"
s5lgA: "cut along a"
s5lgB: "cut along b"
s5lgPick: "the first cut used"
modeGreedy: "First cut: greedy"
modeForce: "First cut: forced a < 0.5"
depth5: "Maximum depth"
:::

What to try: look at the gain plot first: its scale ends at 0.05 bits, so every peak is tiny (the best first cut in the student data gains 0.558), and greedy picks the tallest little spike, near an edge. Keep “greedy” and drag the depth from 1 to 4: new-data accuracy stays between 47% and 58%, hardly better than guessing. Then press “forced a < 0.5”: at depth 2 every training point is right and new data reach 99%. Greedy is not wrong; it simply cannot see that “this cut is useless by itself but sets up the next one”. {#s5hint .hint i18n=text}

::: strings
s5readout: "First cut “{feat} below {thr}”, gain {g} bits. Depth {d}: leaves {leaves}, training accuracy {tr}%, new-data accuracy {te}%."
:::

## Common questions about decision trees {#step9 h2=h9t pre=1}

::: strings
nav9: "Q&A"
:::

::: html step9-1
k9: "Questions"
:::

What is the difference between ID3, C4.5 and CART? {#x9h1 .sub tag=h3 i18n=text}

::: html step9-2
x9t2r0a: "Algorithm"
x9t2r0b: "Splitting measure"
x9t2r0c: "Notes"
x9t2r1b: "information gain"
x9t2r1c: "categorical features; a split can have many branches"
x9t2r2b: "gain ratio"
x9t2r2c: "successor to ID3; handles numbers and prunes"
x9t2r3b: "usually Gini for classes"
x9t2r3c: "two branches per split; can also predict numbers"
:::

scikit-learn uses an optimised version of CART (<a class="xlink" href="https://scikit-learn.org/stable/modules/tree.html" rel="noopener">guide</a>). {#x9p3 .explain}

Should I use entropy or Gini? {#x9h4 .sub tag=h3 i18n=text}

Results are usually close. Gini needs no logarithm, so it is slightly faster. If unsure, keep the default and spend the effort on limiting the size of the tree. {#x9p5 .explain}

What is the drawback of information gain? {#x9h6 .sub tag=h3 i18n=text}

It favours features with many values. A membership number is different for everyone, so splitting on it looks perfect and says nothing about new members. C4.5 uses the gain ratio to reduce this bias (<a class="xlink" href="https://en.wikipedia.org/wiki/Information_gain_(decision_tree)" rel="noopener">Wikipedia</a>). {#x9p7 .explain}

What are the pros and cons of decision trees? {#x9h8 .sub tag=h3 i18n=text}

For: the rules can be read, the data need little preparation, and both numbers and categories work. Against: trees overfit easily and are unstable, so a small change in the data can give a completely different tree. Combining many trees (a random forest) helps with both. [[what-a-neural-network-is#ch3|Neural networks]] take a different route. {#x9p9 .explain}

Can a decision tree predict numbers? {#x9h10 .sub tag=h3 i18n=text}

Yes. A regression tree gives the average of each leaf, and it chooses cuts that make the squared error inside the groups small instead of using entropy. {#x9p11 .explain}

## Summary and formulas {#step5 h2=h5t pre=1}

::: strings
nav5: "Summary"
:::

::: html step5-1
k5: "Summary"
:::

::: html step5-2
s6fin: "A decision tree turns a chain of <strong>yes/no questions</strong> into an algorithm. Measure how mixed a group is with <strong>entropy or Gini</strong>, sweep every dividing line on every feature, take the cut with the largest <strong>information gain</strong>, and repeat inside each group. A new case follows the questions down to a leaf and gets that leaf’s majority class. Grown too deep, the tree memorises accidents and does worse on new data; and greedy growth cannot see patterns that need two cuts working together."
formula: "Entropy H(p) = −p·log₂p − (1−p)·log₂(1−p)\nInformation gain = H(before) − Σ (group size / total)·H(group)\nLeaf guess = majority class in the leaf"
boundary: "Scope: all data here are simulated, with two numeric features, and every cut runs along one feature (parallel to an axis). Real decision trees also handle categorical features and missing values, usually choose the depth by pruning or cross-validation (taking turns at which part of the data is used for testing), and are often combined into many-tree ensembles (random forests, gradient-boosted trees). The results on depth hold for this data set and these flip rates only; “depth 3 is best” is not a general law. The majority share in a leaf is not a calibrated probability either."
linksTitle: "Where to go next"
lk1: "→ Entropy: binary entropy and “twenty questions”"
lk2: "→ Overfitting: why training error and test error part ways"
lk3: "→ Binary search: every question halves the range"
lk4: "→ Bayesian updating: the class shares in a leaf behave like a prior (the estimate before new evidence)"
:::

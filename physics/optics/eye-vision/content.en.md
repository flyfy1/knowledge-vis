---
lang: en
---

::: strings
back: "← Knowledge Index"
navLabel: "Eye and glasses steps"
pageTitle: "The Eye and Glasses"
tagline: "You see sharply when light meets exactly on the retina. In a short-sighted eye it meets too early; in a long-sighted or ageing eye, too late. Move the object, stretch the eyeball, try on lenses, and watch concave and convex glasses put the focus back."
foot: "The Eye and Glasses · Built with Claude Code (written by claude-opus-5-5, merged and revised by claude-opus-5-6)"
docTitle: "Myopia, Hyperopia and Presbyopia: How Glasses Correct Sight"
category: "Physics & Circuits"
stage: "Junior High"
langLabel: "Language"
farLong: "far away"
atFar: "far away"
atDist: "at {d}"
cm: "{x} cm"
m: "{x} m"
inf: "at infinity"
lblLens: "lens"
lblRetina: "retina"
lblGlass: "glasses {P} D"
lblSrcFar: "A distant object: the light is almost parallel"
lblSrc: "Object {u} (outside the eye not to scale)"
sharp: "looks sharp"
blurry: "looks blurred"
c0plot: "How far behind the retina the image point lands, mm (object closer to the right)"
onRetina: "exactly on the retina"
behind: "{x} mm behind the retina"
ahead: "{x} mm in front of the retina"
c1plot: "Focal length needed to put the image on the retina, mm (object distance across)"
stOn: "the image point sits on the retina"
stBehind: "the image point is still {x} mm behind the retina"
stAhead: "you overdid it: the image point is {x} mm in front of the retina"
stOut: "the eye would need more than its 10 D maximum, so even full effort cannot focus"
c2plot: "Distances this eye can focus exactly (one row per length tried; closer to the right)"
kindNormal: "a normal eye"
kindMyopia: "short-sighted"
kindHyper: "long-sighted"
stAcc: "the eye adds {acc} D and focuses exactly"
stRelaxAhead: "even relaxed, the image point is {x} mm in front of the retina"
stMaxBehind: "even with all 10 D the image point is {x} mm behind the retina"
correct: "Right. This eye’s far point is about 31 cm. Light from anything further away meets in front of the retina, and effort only moves that point further forward."
wrong: "Look again: set the axial length to 18.0 mm and the object to 50 cm. Does the readout say sharp or blurred?"
c3plot: "Blur spot (mm, uneven scale) against glasses strength"
lensNone: "no glasses"
lensConcave: "concave, {deg} degrees"
lensConvex: "convex, {deg} degrees"
st3Ahead: "with the eye relaxed the image point is still {x} mm in front of the retina"
st3On: "the image point is on the retina and the eye is relaxed"
st3Near: "exact focus needs only {acc} D, so little that the view is sharp with the eye relaxed"
st3Short: "this eye is too short, so even for distance the ciliary muscle must add {acc} D to focus"
pickWeak: "the weakest lens that looks sharp is {D} D"
pickStrong: "the strongest convex lens that still leaves distant things sharp is {D} D"
st3Strain: "the lens is too strong, so the ciliary muscle must add {acc} D to focus"
st3Behind: "the image point is {x} mm behind the retina and even 10 D cannot fix it"
c4plot: "Near point distance against age (cm, log scale)"
st4Ok: "within the range"
st4Short: "{x} D more than the range, so not exactly in focus"
noLens: "none needed"
none: "none (the lens is too strong)"
st4Strong: "below 0: the lens is too strong, so even a fully relaxed eye cannot focus exactly"
:::

## What is the difference between myopia, hyperopia and presbyopia? {#step0 h2=h0t pre=1}

::: strings
nav0: "Three kinds of blur"
:::

::: html step0-1
k0: "Three kinds of blur"
:::

It comes down to where the light meets. **Myopia (short sight):** in front of the retina, so distant things blur; the glasses are concave. **Hyperopia (long sight):** behind the retina, so close work is hard; the glasses are convex. **Presbyopia:** the lens stiffens with age and cannot focus close up; convex again. {#x0p1 .explain}

::: html step0-2
x0t2r0a: "Compare"
x0t2r0b: "Myopia"
x0t2r0c: "Hyperopia"
x0t2r0d: "Presbyopia"
x0t2r1a: "Blurred"
x0t2r1b: "far away"
x0t2r1c: "close up; far too if strong"
x0t2r1d: "close up"
x0t2r2a: "Light meets"
x0t2r2b: "in front of the retina"
x0t2r2c: "behind the retina"
x0t2r2d: "behind it, for near objects"
x0t2r3a: "Usual cause"
x0t2r3b: "eyeball too long"
x0t2r3c: "eyeball too short"
x0t2r3d: "stiffer lens"
x0t2r4a: "Lens"
x0t2r4b: "concave, minus"
x0t2r4c: "convex, plus"
x0t2r4d: "convex, plus"
x0t2r5a: "Typical age"
x0t2r5b: "often starts at 6 to 14"
x0t2r5c: "usually from birth"
x0t2r5d: "usually after 45"
:::

Source: the US National Eye Institute on <a class="xlink" href="https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/nearsightedness-myopia" rel="noopener">nearsightedness</a>, <a class="xlink" href="https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/farsightedness-hyperopia" rel="noopener">farsightedness</a> and <a class="xlink" href="https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/presbyopia" rel="noopener">presbyopia</a>. The shape of the cornea or lens can also cause the first two. {#x0p3 .explain}

The normal eye: light meets on the retina {#x0h4 .sub tag=h3 i18n=text}

The cornea and the **lens** at the front of the eye act together like one convex lens, and the **retina** lining the back of the eye plays the part of a camera sensor: light entering the pupil from one point on an object has to meet again exactly on the retina for you to see that point sharply. The figure uses a “reduced eye”: a single lens with the retina 17 mm behind it and a 4 mm pupil. Light from far away arrives almost parallel, and a normal relaxed eye brings it to a point right on the retina ([[lens#step0|Lens: parallel light gathered to one point]]). If that meeting point, the **image point**, misses the retina, the light spreads into a small disc on the retina called the **blur spot**; the bigger the disc, the blurrier the view ([[pinhole-camera#step3|Pinhole camera: when every point becomes a disc, the image blurs]]). Here a blur spot up to 0.012 mm across counts as “looks sharp”, a teaching value. {#s0e .explain}

::: html step0-3
c0eye: "Cross-section of a relaxed eye (inside the eye enlarged to scale)"
viewCap: "What the eye sees (simulated from the blur spot)"
s0lgRay: "light rays"
s0lgImg: "image point (where the light meets)"
s0lgSpot: "blur spot on the retina"
s0lgTrail: "distances tried"
distLabel: "Distance from the object to the eye"
:::

What to try: start at “far away”, then drag one notch closer at a time while the eye stays relaxed. In the cross-section the white image point slides back past the retina, the orange blur spot widens and “What the eye sees” gets blurrier; the graph below keeps a dot for every distance you try. The closer the object, the further back the image point: the convex-lens rule “near object, far image”. Notice that at 6 m the spot is only 0.011 mm, still sharp, which is why eye tests treat anything beyond 6 m as “far away”. {#s0hint .hint i18n=text}

::: strings
s0readout: "Object {u}: the image point is {v} mm behind the lens, {where}; the blur spot on the retina is {b} mm across, so it {verdict}."
:::

## How does the eye focus on near things? {#step1 h2=h1t pre=1}

::: strings
nav1: "Accommodation"
:::

::: html step1-1
k1: "Accommodation"
:::

The ciliary muscle tightens, the lens bulges and bends light more strongly. This is **accommodation**, and the closer the object, the more it takes: 1 ÷ 0.25 = 4 dioptres (D, the unit of lens strength) for something 25 cm away. {#x1p1 .explain}

The closer an object, the further back its image point ([[lens#step2|Lens: bring the object closer and the image moves away]]). A bulging lens has a shorter **focal length** (the distance behind the lens where parallel light meets), and that pulls the image point forward onto the retina. Lens strength is measured in **dioptres**, D: strength = 1 ÷ focal length in metres, so a shorter focal length means more dioptres. (A Chinese prescription of “100 degrees” is 1 D.) The relaxed reduced eye has a 17 mm focal length, about 58.8 D; this eye, belonging to someone in their twenties, can add up to 10 D more, bringing the focal length down to about 14.53 mm. The closest point it can see sharply at full effort is its **near point**: for a normal eye, 1 ÷ the most dioptres it can add, so 1 ÷ 10 D = 0.1 m. {#s1e .explain}

::: html step1-2
c1eye: "Cross-section: drag the slider to thicken the lens"
s1lgNeed: "needed focal length for distances tried"
s1lgBand: "focal lengths this eye can reach"
s1lgNow: "current focal length"
s1lgOut: "out of reach (inside the near point)"
accLabel: "Ciliary effort: dioptres added to the lens"
autoFocus: "Focus automatically"
:::

What to try: pick 25 cm and leave the effort slider at 0: the blur spot is large. Drag it slowly right and watch the lens thicken and the white image point move forward until, at +4 D, it lands on the retina; go further and it overshoots in front. Press “Focus automatically” to let the eye do it, then try other distances: the closer the object, the shorter the focal length needed. The 7 cm dot falls below the green band, so no amount of effort helps: this eye’s near point is 10 cm. {#s1hint .hint i18n=text}

::: strings
s1readout: "Object {u}: the focal length must be {fneed} mm ({need} D more than relaxed). You have added {acc} D, so the focal length is {f} mm and {state}; blur spot {b} mm, so it {verdict}."
s1prog: "Focusing: {acc} D. "
:::

## What causes short sight, and why is only the distance blurred? {#step2 h2=h2t pre=1}

::: strings
nav2: "Short sight"
:::

::: html step2-1
k2: "Short sight"
:::

A short-sighted eye is usually too long. Light from far away meets before the retina and has spread out again by the time it arrives. Light from near objects meets further back, right on the retina, so **close things stay sharp**. {#x2p1 .explain}

The length of the eyeball from front to back is its **axial length**. In a short-sighted eye the relaxed lens still brings parallel light to a point 17 mm behind it, but the retina sits further back, so the image point lands **in front of** it. That is **short sight** (myopia). Effort from the ciliary muscle only moves the image point further forward, so it cannot help; only bringing the object closer moves the image point back onto the retina. The furthest distance seen sharply without effort is the **far point**; for a normal eye it is at infinity. The opposite case, an eyeball that is too short, puts the image point behind the retina: **long sight** (hyperopia). A young long-sighted eye can still see far away by accommodating, but it is working the whole time. The eye below focuses itself like a real one (adding 0 to 10 D), and the mismatch is given in dioptres, D (100 “degrees” = 1 D). Newborns see poorly too, but short sight isn’t the reason; see [[what-newborns-can-see#ch7|What Can Newborns See?, chapter 7]]. {#s2e .explain}

::: html step2-2
c2eye: "Cross-section: the eye focuses itself (adds 0–10 D)"
s2lgNow: "range for the current length"
s2lgOld: "other lengths tried"
s2lgObj: "where the object is"
lenLabel: "Axial length L (mm)"
quizPrompt: "A student with an 18 mm eye (about 3.3 D short-sighted) takes off their glasses to use a laptop 50 cm away. What happens?"
quizA: "It is sharp: short-sighted eyes see near things well"
quizB: "It is blurred: 50 cm is beyond their far point"
quizC: "It is blurred, but trying harder to focus will clear it"
check: "Check"
:::

What to try: put the object “far away” and drag the axial length from 17.0 to 18.0 mm. The white image point stays put while the retina moves back, so the image point ends up in front of it and the blur spot grows: just 1 mm extra is over 3 D of short sight. Keep 18.0 mm and bring the object closer one notch at a time: inside the far point (about 31 cm) it is sharp again. The graph below adds a row for every length you try: short-sighted rows lose their left end (far away), long-sighted rows lose their right end (very close). {#s2hint .hint i18n=text}

::: strings
s2readout: "Axial length {L} mm: {kind} (off by {R} D, about {deg} degrees). Far point {far}, near point {near}. Object {u}: {state}; blur spot {b} mm, so it {verdict}."
:::

## Why do short-sighted people need a concave lens? {#step3 h2=h3t pre=1}

::: strings
nav3: "Concave lens"
:::

::: html step3-1
k3: "Concave lens"
:::

**A concave lens spreads the light a little first**, so the eye brings it together further back, on the retina. A convex lens would bring it together even earlier and make a short-sighted eye worse. Long sight is the opposite: the light meets too far back, so the convex lens is the right one. {#x3p1 .explain}

A **concave lens** is thin in the middle and thick at the edges. Light bends once at each of its surfaces ([[reflection-refraction#step2|Reflection and refraction: why light bends entering glass]]) and comes out spreading slightly. When the eye’s lens gathers this spreading light, it needs more distance to bring it to a point, so the image point moves back. Concave lenses carry negative dioptres: −3 D is a “300-degree” pair of glasses for short sight. A convex lens, thick in the middle, carries positive dioptres and does the opposite. The glasses sit 12 mm in front of the eye’s lens; the object is far away, and the eye still focuses itself (adding 0 to 10 D). {#s3e .explain}

::: html step3-2
c3eye: "Cross-section: looking far away through glasses"
s3lgOk: "sharp, eye relaxed"
s3lgStrain: "sharp, but the ciliary muscle is working"
s3lgBlur: "blurred"
s3lgLine: "sharpness limit 0.012 mm"
glassLabel: "Glasses strength (negative = concave, positive = convex)"
:::

What to try: keep the axial length at 18.0 mm and drag the glasses from 0 towards negative values. In the cross-section the rays spread out after the glasses, the white image point moves back and the blur spot shrinks; at −3.25 D it drops inside the sharpness limit (a cyan dot). Keep going and it stays sharp, but the dots turn orange: the lens is too strong and the eye has to accommodate to cancel the excess, which is tiring over a day, so an optometrist prescribes the weakest lens that gives sharp vision. Drag to positive values (convex) and the image point moves further forward and blurs more. Then change the length: the longer the eye, the stronger the concave lens it needs. Now try a long-sighted eye: drag the length down to 16.0 mm with the glasses at 0. Distant things look sharp, but the ciliary muscle has to add 3.68 D all the time (orange dot). Raise the glasses to +3.50 D and the eye can relax (cyan); at +4.00 D it blurs. {#s3hint .hint i18n=text}

::: strings
s3readout: "Glasses {P} D ({kind}): {state}; blur spot {b} mm, so it {verdict}. For distance vision this eye is exactly corrected, eye relaxed, by {best} D; in 0.25 D steps, {pick}."
:::

## What is presbyopia, and why are reading glasses convex? {#step6 h2=h6t pre=1}

::: strings
nav6: "Presbyopia"
:::

::: html step6-1
k6: "Presbyopia"
:::

With age the lens stiffens and can no longer bulge enough for close work, so books move further away. That is **presbyopia**. It has nothing to do with how much you read, and it comes to short-sighted people too. A convex lens does part of the gathering for the eye. {#x6p1 .explain}

The most dioptres the eye can add, its **range of accommodation**, shrinks year by year. The graph uses a common average rule of thumb: range ≈ 18.5 − 0.3 × age (in D), never below 0.5 D; individuals vary a lot. As the range shrinks, the near point moves away. Reading at 33 cm takes about 3 D of extra power; when the eye cannot supply it, a **convex lens** gathers the light a little first and makes up the difference. Long sight works the same way: the image point lands behind the retina and a convex lens pulls it forward. In the figure the axial length is 17 mm, normal for this reduced eye, the object is a page 33 cm away, and the glasses sit 12 mm in front of the eye. The model lets the eye use its whole range; real eyes tire before that, so reading gets hard earlier than in the figure. A camera’s aperture does the same; see [[how-a-camera-makes-a-picture#ch3|How Does a Camera Make a Picture?, chapter 3]]. {#s4e .explain}

::: html step6-2
c4eye: "Cross-section: reading a page 33 cm away"
s4lgCurve: "near point without glasses (rule of thumb)"
s4lgTried: "ages tried"
s4lgGlass: "near point with the current glasses"
s4lgRead: "reading distance 33 cm"
ageLabel: "Age (years)"
readLabel: "Reading glasses (convex), dioptres"
:::

What to try: leave the reading glasses at 0 and drag the age right from 20. The dots left on the graph climb as the near point moves away. Once it passes the green 33 cm line (from 52) the eye can no longer focus the page exactly, and from 53 the blur spot exceeds the sharpness limit and the page looks blurred. Stop at 55 and raise the glasses to +1.00 D: the page is sharp again. Now check the far point in the readout: through reading glasses distant things go out of focus, which is why many people put them on to read and take them off to look up. {#s4hint .hint i18n=text}

::: strings
s4readout: "Age {age}: range of accommodation about {A} D, near point without glasses {near}. Reading at 33 cm needs {needR} D extra. With {P} D glasses it needs {needG} D, which is {state}; blur spot {b} mm, so it {verdict}. The weakest reading glasses that make the page sharp at this age: {min}. With the current glasses the near point is {nearG} and the far point {farG}."
:::

## Why do squinting and bright light make things sharper? {#step4 h2=h4t pre=1}

::: strings
nav4: "Pupil size"
:::

::: html step4-1
k4: "Pupil size"
:::

The smaller the opening, the smaller the patch that out-of-focus light makes on the retina. The light behind the lens is a cone whose base is the pupil, so half the pupil gives half the blur spot. Pupils shrink in bright light, and squinting narrows the opening too, so both sharpen the view. At night the pupil widens and the same error blurs more. A [[pinhole-camera#step3|pinhole camera]] works on the same idea. {#x4p1 .explain}

::: html step4-2
c9: "Green = distances that look sharp (closer to the right)"
lgP1: "range that looks sharp"
lgP2: "distance in exact focus"
q4p: "Pupil diameter"
q4u: "Distance the eye is focused on"
:::

Drag the pupil from 8 mm to 2 mm and the green bar becomes about four times as wide (when focused at 1 m). This range of distances that look sharp is called the **depth of field**: the smaller the pupil, the larger it is. A blur spot up to 0.012 mm still counts as sharp here. Squinting only shrinks the blur for a moment and changes nothing in the eye; if you often need to, have your eyes tested. {#x4p2 .explain}

::: strings
q4ro: "Pupil {p} mm, focused {u}: everything from {near} to {far} looks sharp."
q4inf: "infinity"
:::

## How are glasses prescriptions worked out? {#step7 h2=h7t pre=1}

::: strings
nav7: "Prescriptions"
:::

::: html step7-1
k7: "Prescriptions"
:::

Lens strength is measured in dioptres: **D = 1 ÷ focal length in metres**. Minus means concave, plus means convex. For a short-sighted eye the strength needed is about 1 ÷ the distance of the far point. {#x7p1 .explain}

::: html step7-2
x7l2i0: "<strong>From far point to strength:</strong> without glasses you see sharply only up to 50 cm. 1 ÷ 0.5 = 2, so you need about <strong>−2.00 D</strong>."
x7l2i1: "<strong>From strength to far point:</strong> with −4 D the far point is about 1 ÷ 4 = <strong>0.25 m</strong>. Without glasses everything beyond 25 cm is blurred."
x7l2i2: "<strong>Allowing for the gap:</strong> the far point is 30 cm and the lens sits 1.5 cm in front of the eye. It must form its image 28.5 cm away, and 1 ÷ 0.285 ≈ 3.51, so <strong>−3.51 D</strong>, a little stronger than the −3.33 D you get from 30 cm (<a class=\"xlink\" href=\"https://openstax.org/books/college-physics-2e/pages/26-2-vision-correction\" rel=\"noopener\">an OpenStax example</a>)."
:::

What can each eye see sharply, with and without glasses? {#x7h6 .sub tag=h3 i18n=text}

::: html step7-4
x7t6r0a: "Eye in this model"
x7t6r0b: "Without glasses"
x7t6r0c: "With glasses"
x7t6r1a: "Normal, can add 10 D"
x7t6r1b: "10 cm to far away"
x7t6r1c: "none needed"
x7t6r2a: "Short-sighted by 2.0 D, can add 8 D"
x7t6r2b: "10 cm to 50 cm"
x7t6r2c: "−2.00 D: 12 cm to far away"
x7t6r3a: "Long-sighted by 1.4 D, can add 6 D"
x7t6r3b: "22 cm to far away, never relaxed"
x7t6r3c: "+1.50 D: 17 cm to far away, relaxed for distance"
x7t6r4a: "Presbyopic, can add 1 D"
x7t6r4b: "1 m to far away"
x7t6r4c: "+2.25 D: 32 cm to 46 cm, for reading"
:::

Glasses move the range; the eye can add no more dioptres than before. That is why reading glasses blur the distance, and why someone short-sighted who puts on distance glasses loses a little close up. {#x7p6 .explain}

Reading a prescription {#x7h3 .sub tag=h3 i18n=text}

::: html step7-3
x7t4r0a: "Abbreviation"
x7t4r0b: "Meaning"
x7t4r1b: "right eye / left eye"
x7t4r2b: "sphere: minus for short sight, plus for long sight"
x7t4r3b: "cylinder: the strength for astigmatism"
x7t4r4b: "direction of the astigmatism, 1° to 180°"
x7t4r5b: "extra power for near vision (presbyopia)"
:::

Example: OD −2.50 / −0.75 × 180 means right eye, 2.50 D of short sight, 0.75 D of astigmatism, at 180° (<a class="xlink" href="https://en.wikipedia.org/wiki/Eyeglass_prescription" rel="noopener">abbreviations</a>). Use these sums to understand a prescription, not to replace an eye test. {#x7p5 .explain}

## Common questions about short sight and glasses {#step8 h2=h8t pre=1}

::: strings
nav8: "Q&A"
:::

::: html step8-1
k8: "Questions"
:::

Is a short-sighted person’s lens concave or convex? {#x8h1 .sub tag=h3 i18n=text}

Concave: thin in the middle, thick at the edge, with a minus number. Glasses for long sight and reading are convex. Hold a pair over some print: glasses for short sight make it look smaller, reading glasses make it larger. {#x8p2 .explain}

Does short sight cancel out presbyopia? {#x8h3 .sub tag=h3 i18n=text}

No, you have both. But a short-sighted eye is naturally focused close by, so many people can simply take their glasses off to read. With them on, close work is as hard as for anyone else. Progressive lenses put distance power at the top and reading power at the bottom. {#x8p4 .explain}

Can you slow short sight in children? {#x8h5 .sub tag=h3 i18n=text}

Children who spend more time outdoors are less likely to become short-sighted, though nobody is sure why (<a class="xlink" href="https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/nearsightedness-myopia" rel="noopener">NEI</a>). Specially designed glasses and contact lenses may slow it down; an optometrist can advise. If a child struggles to read from a distance or sits close to screens, book an eye test (<a class="xlink" href="https://www.nhs.uk/conditions/short-sightedness/" rel="noopener">NHS</a>). {#x8p6 .explain}

What is astigmatism? {#x8h7 .sub tag=h3 i18n=text}

The cornea curves more in one direction than another, so light does not meet at one point and things can blur at any distance. A cylindrical lens corrects it (<a class="xlink" href="https://openstax.org/books/college-physics-2e/pages/26-2-vision-correction" rel="noopener">OpenStax</a>). The simplified eye above leaves it out. {#x8p8 .explain}

Is the image on the retina upside down? {#x8h9 .sub tag=h3 i18n=text}

Yes. The [[lens#step3|real image]] of a convex lens is always inverted. The brain interprets it so that the world looks upright (<a class="xlink" href="https://openstax.org/books/college-physics-2e/pages/26-1-physics-of-the-eye" rel="noopener">OpenStax</a>). {#x8p10 .explain}

What does laser surgery change? {#x8h11 .sub tag=h3 i18n=text}

The curve of the cornea, which supplies about two thirds of the eye’s focusing power. For short sight it is flattened, which moves the focus back, like wearing a concave lens (<a class="xlink" href="https://openstax.org/books/college-physics-2e/pages/26-2-vision-correction" rel="noopener">OpenStax</a>). It does not prevent presbyopia later on. {#x8p12 .explain}

## Summary and formulas {#step5 h2=h5t pre=1}

::: strings
nav5: "Summary"
:::

::: html step5-1
k5: "Summary"
:::

::: html step5-2
s5fin: "Seeing sharply means light meets on the retina. <strong>Short sight: the image point lands in front of it; use a concave (minus) lens.</strong> In this reduced eye each extra millimetre of length adds about 3 D. <strong>Long sight: the image point lands behind it; use a convex (plus) lens.</strong> <strong>Presbyopia: the lens has stiffened and cannot adjust enough for close work;</strong> a convex lens makes up the difference here too."
formula: "1/v = 1/f − 1/u    (u object distance, v image distance)\nstrength = 1 ÷ focal length (m)    100 degrees = 1 D\nerror of an eye (D) = 1000 ÷ length (mm) − 58.8    minus = short-sighted, plus = long-sighted\nfar point of a short-sighted eye = 1 ÷ its error in D    e.g. 3.27 D → 0.31 m"
boundary: "Scope: a reduced eye (one thin lens and one retina) with rays close to the axis only; its 17 mm is the distance from lens to retina, while a real adult eyeball is about 24 mm long, so the two cannot be compared directly; no astigmatism, aberrations, diffraction or pupil changes with brightness. The 0.012 mm sharpness limit and the age rule are teaching averages. Real eye tests also account for the gap between glasses and eye, how the two eyes work together, and how the person uses their eyes. This explains the principle and is not medical advice; if your sight changes, see an optometrist or eye doctor."
linksTitle: "Where to go next"
lk1: "→ Lens: parallel light enters and is gathered to the focus"
lk2: "→ Lens: how the image moves and changes size as the object approaches"
lk3: "→ Pinhole camera: widen the hole, every point becomes a disc, the image blurs"
lk4: "→ Reflection and refraction: why light bends entering glass and water"
:::

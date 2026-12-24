---
lang: en
---

::: strings
back: "← Knowledge Index"
navLabel: "Convex lens steps"
pageTitle: "How a Convex Lens Forms Images"
tagline: "One convex lens can shrink a scene, enlarge a slide or work as a magnifier. It all depends on where the object stands. Drag a candle along the axis and see the two points, f and 2f, that decide whether the image is real or virtual, larger or smaller."
foot: "Convex Lens · Built with Claude Code (written by claude-opus-5-5, merged and revised by claude-opus-5-6)"
docTitle: "Convex Lens Images: Ray Diagrams, Table and Lens Formula"
category: "Physics & Circuits"
stage: "Junior High"
langLabel: "Language"
unitCm: " cm"
lbF: "F"
lb2F: "2F"
lbObj: "object"
lbImg: "image"
lbVirt: "virtual image"
lbEye: "eye"
lbScreen: "screen"
stretch: "(drawn {k}× taller than wide)"
c0title: "Side view: a convex lens and a beam"
c1title: "Three rays locate the image point (f = 10 cm)"
zBeyond: "u > 2f"
zBetween: "f < u < 2f"
zInside: "u < f"
offRight: "image {v} cm to the right (off the picture) →"
offLeft: "← virtual image {v} cm to the left (off the picture)"
zone_beyond2f: "beyond 2f"
zone_at2f: "exactly at 2f"
zone_between: "between f and 2f"
zone_atf: "exactly at f"
zone_inside: "inside f"
kReal: "real"
kVirtual: "virtual"
up: "upright"
down: "upside down"
larger: "enlarged"
smaller: "reduced"
same: "same size"
c3btitleEye: "What the eye sees"
c4title_camera: "Camera: scene → sensor"
c4title_projector: "Projector: slide → wall"
c4title_magnifier: "Magnifier: letter → eye"
note_camera: "The sensor sits just {v} cm behind the lens and the scene shrinks to {a} of its size."
note_projector: "The wall must be {v} cm away; the picture is {a} times larger and upside down."
note_magnifier: "The image is {v} cm away on the object’s side; an eye on the right sees it upright and {a} times larger."
fb1ok: "① Right: u = 20 cm > 2f = 16 cm, so v = {v} cm and M = {m}: an upside-down, reduced, real image."
fb1no: "① Not quite: 20 cm is beyond 2f = 16 cm. Is the image smaller or larger than the candle?"
fb2ok: "② Right: the image distance goes from {v0} cm to {v1} cm and the magnification from {m0} to {m1} — larger and further, still real and upside down."
fb2no: "② Not quite: 12 cm lies between f and 2f. Work out v = u·f ÷ (u − f) for both positions."
fb3ok: "③ Right: only a real image lands on a wall, so the object is outside the focus; to be enlarged it must be inside 2f, that is, between 8 and 16 cm."
fb3no: "③ Not quite: does a wall catch a real image or a virtual one? And for an enlarged image, is the object inside 2f or beyond it?"
fbNone: "Pick an option first."
:::

## What kind of image does a convex lens form? {#step6 h2=h6t pre=1}

::: strings
nav6: "Image table"
:::

::: html step6-1
k6: "Image table"
:::

It depends on the object distance u, from the object to the centre of the lens. **The focal length f divides real from virtual; twice the focal length divides reduced from enlarged.** (Focal length f: parallel light meets at one point after the lens, the focus; f is its distance from the centre of the lens. A real image is where light truly meets, so a screen can catch it. A virtual image cannot be caught on a screen; only an eye can see it.) Outside the focus the image is real and upside down; inside it, virtual, upright and enlarged. Beyond 2f the image is reduced; between f and 2f it is enlarged. {#x6p1 .explain}

::: html step6-2
x6t2r0a: "Object distance u"
x6t2r0b: "Image distance v"
x6t2r0c: "Way up"
x6t2r0d: "Size"
x6t2r0e: "Kind"
x6t2r0f: "Used in"
x6t2r1c: "inverted"
x6t2r1d: "reduced"
x6t2r1e: "real"
x6t2r1f: "camera, eye"
x6t2r2c: "inverted"
x6t2r2d: "same size"
x6t2r2e: "real"
x6t2r2f: "measuring f"
x6t2r3c: "inverted"
x6t2r3d: "enlarged"
x6t2r3e: "real"
x6t2r3f: "projector"
x6t2r4b: "no image"
x6t2r4f: "parallel beam, as in a searchlight"
x6t2r5b: "same side as object"
x6t2r5c: "upright"
x6t2r5d: "enlarged"
x6t2r5e: "virtual"
x6t2r5f: "magnifier"
:::

**Example:** a lens has f = 10 cm and a candle stands 30 cm away. Since 30 > 2 × 10, the image is on the far side, upside down and reduced, and a screen can catch it. Move the candle to 15 cm, between 10 and 20, and the image is still upside down but enlarged. {#x6p3 .explain}

**Measuring f:** move the candle and the screen until the image is exactly as tall as the candle. The candle is then 2f from the lens, so halve that distance. {#x6p4 .explain}

## What are the focus and focal length of a convex lens? {#step0 h2=h0t pre=1}

::: strings
nav0: "Focus"
:::

::: html step0-1
k0: "Focus"
:::

Light parallel to the axis meets at one point after a convex lens, the **focus**; its distance from the centre of the lens is the **focal length f** (<a class="xlink" href="https://openstax.org/books/university-physics-volume-3/pages/2-4-thin-lenses" rel="noopener">OpenStax</a>). Let sunlight through a magnifier: the distance from the lens to the smallest, brightest spot on the ground is roughly f. Keep the spot away from eyes, skin and anything that burns. {#x0p1 .explain}

A convex lens is a clear piece of glass, thicker in the middle than at the edge. Light refracts once at its front surface and once at its back ([[reflection-refraction#step2|Reflection and refraction: how slanted light turns entering water]]), and rays nearer the edge turn more. The line through the lens centre, perpendicular to the lens, is the **principal axis**; the centre point is the **optical centre**. The focus, written F, lies on the axis. There is a focus on each side, equally far away. The lens here is treated as ideally thin, with rays close to the axis (paraxial rays). {#s0e .explain}

::: html step0-2
s0t: "A parallel beam passes through a convex lens. What becomes of it?"
s0lgIn: "Light heading for the lens"
s0lgOut: "Light after the lens"
s0lgHist: "Focus positions for earlier f"
fSlider: "Focal length f"
mBeam: "Parallel beam from the left"
mPoint: "Point source at the left focus"
:::

What to try: with “Parallel beam from the left”, drag the focal-length slider and watch the point where the seven rays meet (the right-hand F) follow; old focus positions stay as small dots. Then press “Point source at the left focus” and watch light leaving the focus come out parallel. {#s0hint .hint i18n=text}

::: strings
s0beam: "All seven parallel rays cross the axis at x = {x} cm after the lens — exactly the focal length f = {f} cm. The shorter the focal length, the more sharply the beam is gathered."
s0point: "With a point source at the left focus ({f} cm from the centre), every ray leaves the lens parallel to the axis. It is the previous picture run backwards."
:::

## How do you draw a ray diagram for a convex lens? {#step1 h2=h1t pre=1}

::: strings
nav1: "Ray diagram"
:::

::: html step1-1
k1: "Ray diagram"
:::

Draw two special rays from the top of the object. Where they cross is the top of the image; the third ray is a check. {#x1p1 .explain}

If light from one point of an object meets again at one point after the lens, that point is its **image**. Three of the countless rays go where you can predict without any calculation: ① a ray **parallel to the axis** passes through <a href="#step0">the right focus F</a> afterwards; ② a ray **through the optical centre** carries straight on (the middle of the lens is like a thin flat plate); ③ a ray **through the left focus** leaves parallel to the axis (the same path run backwards). With the candle inside the focus, the rays spread out after the lens: extend them backwards as dashed lines, and where these cross is the top of the virtual image. To draw ③ here, take the line from the left focus through the tip of the candle, carry it on to the lens, and let it leave parallel. The numbers come from the lens formula 1/f = 1/u + 1/v, where u is the distance from candle to centre (the **object distance**) and v from image to centre (the **image distance**). {#s1e .explain}

::: html step1-2
s1t: "A candle flame sends out countless rays. How can three of them locate its image?"
s1lg1: "① parallel → through F"
s1lg2: "② through centre, straight"
s1lg3: "③ through left F → parallel"
uSlider: "Object distance u (candle to centre)"
hSlider: "Candle height"
ray1: "① Parallel to the axis"
ray2: "② Through the centre"
ray3: "③ Through the left focus"
:::

What to try: turn on only ① and ② and see them cross at one point on the right; then turn on ③ — it passes through the very same point. Now drag the object distance or the candle height: the three rays move together, always crossing at one point, matching the (v, image height) the formula gives in the readout. Last, bring the candle closer than 10 cm: on the right the rays spread out, and the dashed lines cross on the left. {#s1hint .hint i18n=text}

::: strings
s1virtual: "Formula: v = u·f ÷ (u − f) = {v} cm (negative: on the candle’s side), image height = {hi} cm (positive: upright). Where the drawn rays cross: {meets}."
s1readout: "Formula: v = u·f ÷ (u − f) = {v} cm, image height = {hi} cm (negative means below the axis, upside down). Where the drawn rays cross: {meets}."
s1meet: "{a} and {b} at ({x}, {y})"
s1meetV: "{a} and {b}, extended backwards, at ({x}, {y})"
s1inf: "u = f = 10 cm: ① and ② leave the lens parallel and never cross, so there is no image. ③ cannot be drawn: the line from the left focus to the tip of the candle is vertical and never reaches the lens."
offPic: "← virtual image off the picture"
s1one: "Only one ray is on; switch on another to get a crossing"
s1none: "All three rays are off"
:::

## How does the image change as the object moves closer? {#step2 h2=h2t pre=1}

::: strings
nav2: "Near and far"
:::

::: html step2-1
k2: "Near and far"
:::

Outside the focus, **the closer the object, the farther away and larger the image**. At the focus the image runs off to infinity. Inside it, the image jumps to the object’s side, upright and virtual. {#x2p1 .explain}

A real image is on the far side of the lens and upside down; a virtual image is on the candle’s side and upright. Image height ÷ object height is the **magnification** M = −v ÷ u (negative means upside down). Two points on the axis divide everything: the focus F (f from the centre) and the double focus 2F (2f away). They split object distances into three zones, coloured on the picture. Faded images are left behind as you move the candle; the chart plots image distance v against object distance u. {#s2e .explain}

::: html step2-2
c2title: "The candle and its image"
c2btitle: "Image distance v (up) vs object distance u (across), cm"
s2lgReal: "Real image (rays truly meet)"
s2lgVirt: "Virtual image (backward extensions meet)"
s2lgGhost: "Images left behind"
s2lgCurve: "v as u changes"
u2Slider: "Object distance u (f = 10 cm)"
at2F: "Put it at 2F"
atF: "Put it at F"
sweep2: "Move from 40 cm to 2 cm"
clear2: "Clear the trail"
:::

What to try: press “Move from 40 cm to 2 cm” and watch only the image. It starts on the right, upside down and smaller than the candle; once the candle passes 2F it is larger, and moving further out; at F it runs off to infinity; past F it jumps to the left as an upright, enlarged virtual image. The v–u curve breaks at u = f — that is the jump. The two buttons put the candle exactly at 2F (same size) or F (no image). {#s2hint .hint i18n=text}

::: strings
s2progress: "Visited {c}/{N} positions. "
s2readout: "{prog}u = {u} cm, {zone}: v = {v} cm, M = {m} — a {kind} image, {orient}, {size} ({cmp})."
s2as: "as tall as the candle"
s2times: "{a} times the candle’s height"
s2inf: "{prog}u = {u} cm, exactly the focal length. The rays leave the lens parallel and never meet, nor do their backward extensions: the image is at infinity and no screen can catch it. An eye looking into the lens from the right still sees an enlarged view, because a relaxed eye focuses parallel light on the retina."
:::

## How do you use the lens formula? {#step8 h2=h8t pre=1}

::: strings
nav8: "Formula"
:::

::: html step8-1
k8: "Formula"
:::

**1/f = 1/u + 1/v**, which rearranges to v = u · f ÷ (u − f). Keep all three lengths in the same unit. A positive v is a real image on the far side; a negative v is a virtual image on the object’s side. Image height ÷ object height has the size |v| ÷ u (<a class="xlink" href="https://openstax.org/books/university-physics-volume-3/pages/2-4-thin-lenses" rel="noopener">OpenStax</a>). {#x8p1 .explain}

::: html step8-2
x8l2i0: "<strong>Image distance:</strong> f = 10 cm, u = 30 cm. v = 30 × 10 ÷ (30 − 10) = <strong>15 cm</strong>, and 15 ÷ 30 = 0.5, so the image is half as tall as the object and upside down."
x8l2i1: "<strong>Magnifier:</strong> f = 10 cm, u = 6 cm. v = 60 ÷ (6 − 10) = <strong>−15 cm</strong>, and 15 ÷ 6 = 2.5, so you see an upright virtual image 2.5 times as tall."
x8l2i2: "<strong>Focal length:</strong> a candle at 24 cm gives a sharp image on a screen 12 cm behind the lens. 1/f = 1/24 + 1/12 = 3/24, so f = <strong>8 cm</strong>."
:::

Glasses are labelled in **dioptres**, D = 1 ÷ f with f in metres: a convex lens with f = 0.5 m is +2 D, a common strength for reading glasses. {#x8p3 .explain}

## What is the difference between a real and a virtual image? {#step3 h2=h3t pre=1}

::: strings
nav3: "Real or virtual"
:::

::: html step3-1
k3: "Real or virtual"
:::

A **real image** is where light actually meets, so a screen can catch it. No light meets at a **virtual image**; you see it only by looking back along the rays. For a convex lens, real images are always upside down and virtual ones upright. {#x3p1 .explain}

Put a white **screen** to the right of the lens. Light from the tip of the flame that passes through the whole lens (4 cm across) lights up a patch on the screen. With a real image, put the screen at the image distance and the patch shrinks to a point — a sharp upside-down flame; move it away and the patch widens and the image blurs. At a virtual image no light meets: to the right of the lens the light keeps spreading, so wherever the screen is, the patch is never narrower than the lens, and there is no image to catch. Yet an eye on the right, looking into the lens, extends the spreading rays backwards and sees an upright, enlarged virtual image. {#s3e .explain}

::: html step3-2
c3title: "What the screen intercepts"
c3btitle: "On the screen"
s3lgCone: "Light from the flame tip through the lens"
s3lgBack: "Backward extensions"
s3lgSpot: "Patch on the screen"
pSlider: "Screen distance from the centre"
sceneReal: "Candle at 1.5f (u = 15 cm)"
sceneMag: "Magnifier (u = 6 cm)"
eyeBtn: "Remove the screen, look with an eye"
:::

What to try: choose “Candle at 1.5f” and drag the screen: “On the screen” goes from a blur to a sharp upside-down flame and back to a blur, and the patch width in the readout drops to 0 at 30 cm. Then choose “Magnifier” and drag the screen through its whole range: the patch is always wider than the lens, so nothing is caught. Finally press “Remove the screen, look with an eye”. The blur in “On the screen” only illustrates the patch width; it is not a brightness calculation. {#s3hint .hint i18n=text}

::: strings
s3real: "The real image is at v = {v} cm. The screen is at {p} cm, {d} cm from it, and the light patch is {b} cm wide (closer to 0 = sharper). {sharp}"
s3sharp: "The patch has shrunk to a point: a sharp, upside-down flame on the screen."
s3mag: "The virtual image is {v} cm to the left, on the candle’s side. The screen is at {p} cm and the patch is {b} cm wide — wider than the {D} cm lens: the light keeps spreading, so no screen position catches an image."
s3eye: "An eye on the right extends the spreading rays backwards; they meet {v} cm to the left, and it sees an upright image enlarged {m} times. No light actually meets there."
:::

## Which zone do cameras, projectors and magnifiers use? {#step4 h2=h4t pre=1}

::: strings
nav4: "Three uses"
:::

::: html step4-1
k4: "Three uses"
:::

Camera: u > 2f, a reduced real image. Projector: f < u < 2f, an enlarged real image. Magnifier: u < f, an enlarged virtual image. {#x4p1 .explain}

The only difference between the three is which zone the object sits in. A camera shrinks a large scene onto its film or sensor. A projector enlarges a small slide on a wall; the image is upside down, so the slide goes in upside down. A magnifier’s image cannot be caught on a screen and is seen by eye. Each tool’s focal length and sizes are illustrative values. For how a camera’s aperture sets how blurred the background is, see [[how-a-camera-makes-a-picture#ch3|How Does a Camera Make a Picture?, chapter 3]]. {#s4e .explain}

::: html step4-2
s4t: "A camera, a projector, a magnifier: which zone does each put the object in?"
dCamera: "Camera f = 5 cm"
dProjector: "Projector f = 10 cm"
dMagnifier: "Magnifier f = 10 cm"
u4Slider: "Object distance u"
:::

What to try: press the three buttons in turn. Each tool’s slider only moves within the zone where that tool works. Look at where the image is (far side or same side), which way up, and how big. In the projector, slide the picture toward F: the wall has to move far back and the picture grows large. {#s4hint .hint i18n=text}

::: strings
s4readout: "{dev}: f = {f} cm, u = {u} cm ({zone}), v = {v} cm, M = {m} — {kind}, {orient}, {size}. {note}"
:::

## Common questions about convex lenses {#step7 h2=h7t pre=1}

::: strings
nav7: "Q&A"
:::

::: html step7-1
k7: "Questions"
:::

If you cover half the lens, do you lose half the image? {#x7h1 .sub tag=h3 i18n=text}

No. Light from every point of the object reaches the whole lens. The uncovered half still forms a complete image, only dimmer. {#x7p2 .explain}

How does a convex lens differ from a concave one? {#x7h3 .sub tag=h3 i18n=text}

A convex lens is thicker in the middle and brings light together; a concave one is thinner in the middle and spreads it. For a real object a concave lens gives only upright, reduced, virtual images. Glasses for short sight are concave; those for long sight and reading are convex. See [[eye-vision#step3|how glasses correct sight]]. {#x7p4 .explain}

If the image in a camera is upside down, why is the photo upright? {#x7h5 .sub tag=h3 i18n=text}

The image on the sensor really is upside down; the camera reads it out in a known direction and shows it the right way up. The image on your retina is upside down too, and your brain makes sense of it without your noticing. {#x7p6 .explain}

Why do some books write 1/v − 1/u = 1/f? {#x7h7 .sub tag=h3 i18n=text}

They use another sign rule. There, distances to the left of the lens count as negative, so u is negative for a real object; here u is positive. Both give the same image, as long as you do not mix them (<a class="xlink" href="https://en.wikipedia.org/wiki/Thin_lens" rel="noopener">Wikipedia</a>). {#x7p8 .explain}

Does a lens have to be glass? {#x7h9 .sub tag=h3 i18n=text}

No. A drop of water, plastic and the lens in your eye all work. The gravity of a galaxy bends light as well and makes a [[gravitational-lensing|gravitational lens]], though that has no single focus. {#x7p10 .explain}

## Quiz and summary {#step5 h2=h5t pre=1}

::: strings
nav5: "Quiz and summary"
:::

::: html step5-1
k5: "Quiz and summary"
:::

::: html step5-2
q1: "① A convex lens has f = 8 cm and the candle is 20 cm away. What image forms?"
q1a: "Upside down, reduced, real"
q1b: "Upside down, enlarged, real"
q1c: "Upright, enlarged, virtual"
q2: "② Same lens: the candle moves from 20 cm to 12 cm. How does the image change?"
q2a: "Larger, and further from the lens"
q2b: "Smaller, and closer to the lens"
q2c: "It turns from real to virtual"
q3: "③ You want this lens to throw an upside-down, enlarged image on a wall. Which zone must the object be in?"
q3a: "u > 2f"
q3b: "f < u < 2f"
q3c: "u < f"
check: "Check answers"
s5fin: "A convex lens gathers parallel light at its focus. Where the three special rays cross is the image point, and it agrees with the formula. <strong>The focus divides real from virtual; 2F divides reduced from enlarged.</strong> A screen catches a real image, while a virtual one can only be seen by an eye. Cameras, projectors and magnifiers use u &gt; 2f, f &lt; u &lt; 2f and u &lt; f."
formula: "1/f = 1/u + 1/v\nM = −v ÷ u\nu > 2f reduced real · f < u < 2f enlarged real · u < f enlarged virtual"
boundary: "Scope: an ideal thin lens with paraxial rays. A real lens has thickness, so rays near its edge focus in slightly different places (aberration), and different colours have slightly different focal lengths. For legibility the diagrams are stretched vertically by the factor shown; crossings and formula results are unaffected by that stretch. The blur in the screen figure illustrates the patch width only, not brightness."
linksTitle: "Where to go next"
lk1: "→ Reflection and refraction: how slanted light turns entering water"
lk2: "→ The eye and glasses: which lens puts the image back on the retina"
lk3: "→ Pinhole camera: with no lens, similar triangles set the image size"
:::

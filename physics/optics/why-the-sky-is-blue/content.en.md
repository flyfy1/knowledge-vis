---
lang: en
---

::: strings
doc.title: Why Is the Sky Blue? · a long essay you can play with
doc.desc: The sky is blue, sunsets are red, clouds are white and the Martian sky is butterscotch. Nine models you can push: photons crossing the air, 1/λ⁴, the skylight spectrum, why the eye doesn't see violet, sunset, the whole sky, particles from molecules to cloud drops, the sky of Mars, and multiple scattering and ozone.
nav.back: ← Knowledge index
nav.lang: Language
:::

::: prose hero
Physics · optics · a long essay you can play with {#hero.kicker .kicker tag=div i18n=text}
:::

# Why Is the Sky Blue? {#hero.title}

::: prose hero-2
And why is the sun red when it sets? {#hero.sub .sub}

Look up on a clear day and the sky is blue; at dusk the sun sinks into an orange-red western sky; clouds are white; and in photographs the sky on Mars is a yellowish brown. This essay asks just one question: **where does the colour of the sky actually come from?** Below are nine models you can drag: photons passing through air, electrons shaken by light, the spectrum of skylight, the eye, sunset, the whole sky, grains from molecules to cloud droplets, Mars, and a model that counts how many times a photon is deflected. By the end you will see that the answer uses only three things: how big the particles are, how far the light travels, and how the eye reads a jumble of light. {#hero.lead .lead}

This page was written by an AI. Each model is a simplification made to see one mechanism clearly, and the numbers in the text are computed by the page's own models. The real data used (the optical depth of the atmosphere, the pressure and dust on Mars, the size of cloud droplets) is labelled with its source, listed at the bottom of the page. Colours on screen are approximate: different screens and different eyes will see them slightly differently. {#hero.note .note}
:::

::: strings
toc.label: Contents
:::

## Contents {#toc.title}

::: strings
ch1.title: Where the sky's light comes from
ch2.title: Shorter waves scatter more
ch3.title: The spectrum of skylight
ch4.title: Why not violet?
ch5.title: Why the setting sun is red
ch6.title: Bluest overhead, white at the horizon
ch7.title: Why clouds are white
ch8.title: Another planet's sky
ch9.title: What the simple model leaves out
ch10.title: Next time you look up, ask three questions
:::

::: prose ch1
The sky does not glow on its own. The skylight you see is the part of sunlight that the air knocks sideways partway down and sends into your eye from another direction. {#ch1.law .law}

Sunlight comes through a gap in the curtains into a dusty room, and from the side you can see the beam: the dust scatters a little of the light toward your eye. Where there is no dust, the space beside the beam is dark. The sky is the same thing, except that the air molecules themselves do the scattering, and the beam is the whole atmosphere. {#ch1.p1}

The Moon has no air, so an astronaut standing there in daytime sees a black sky, with the Sun as one dazzling disc on black. So the question can be put another way: when air scatters sunlight aside, why does it prefer blue? {#ch1.p2}
:::

::: prose ch1-2
### A beam of sunlight passing through air {#ch1.model.title}

The sun is directly overhead, and photons fall from above in equal thirds of blue, green and red. Drag the amount of air (1 = the whole column above sea level on Earth, 0 = the Moon) to see which colour is more likely to be scattered aside on the way down. The first three readouts are exact solutions; the last is the number of photons the animation actually counted that were scattered and then reached the ground. {#ch1.model.how .how}
:::

::: strings
ch1.model.aria: Photons fall from above through a layer of air; some fall straight down, others are scattered aside
ch1.leg.b: Blue light 450 nm
ch1.leg.g: Green light 550 nm
ch1.leg.r: Red light 650 nm
ch1.ctl.air: Amount of air (Earth = 1)
ch1.btn.clear: Reset count
ch1.read.b: Blue light (450 nm) scattered out before reaching the ground
ch1.read.r: Red light (650 nm) scattered out before reaching the ground
ch1.read.ratio: Blue light is this many times as likely as red to be scattered out
ch1.read.sky: Photons scattered and then reaching the ground in the animation
:::

::: prose ch1-3
With Earth's air and the sun overhead by default, about 20% of blue light (450 nm) is scattered out before it reaches the ground, but only about 5% of red light (650 nm), so blue is 4.1 times as likely to be scattered out. A scattered photon can go in any direction; about half go back into space, which is why, seen from space, Earth's edge also carries a faint blue rim. The other half reach the ground and come into your eye from every direction in the sky: the blue of the sky is these scattered blue photons. {#ch1.p3}

This turning aside of light by air molecules is called **Rayleigh scattering**. How much gets scattered is set by one number: the **optical depth**. For the whole column of air, the optical depth at 450 nm is about 0.22 and at 650 nm about 0.049 (the formula of Bodhaine et al., 1999), and the fraction scattered out is 1 − e<sup>−optical depth</sup>. Make the air 4 times as thick and 59% of blue light is scattered out, 18% of red, and the ratio between them drops to just 3.3 times: the thicker the air, the closer blue comes to being "all scattered", and the smaller the difference in colour. Chapter 9 returns to this model. {#ch1.p4}

The model has only three wavelengths, the air is a uniform slab, the ground does not reflect, and the sun is straight overhead. It shows just one thing: with the same air, blue is far more likely than red to be scattered aside. Why it is so much more likely is the subject of the next chapter. {#ch1.limit .take}
:::

::: strings
ch1.unit.air: {v}×
ch1.unit.sky: blue {b} · green {g} · red {r}
ch1.cv.space: Space
ch1.cv.ground: Ground
ch1.cv.sun: Sunlight from directly above ↓
ch1.say.none: No air: every photon falls straight to the ground, no light arrives from other directions, and the sky overhead is black. That is what daytime on the Moon looks like.
ch1.say.some: <em>{b}%</em> of the blue light is scattered out before it reaches the ground, but only {r}% of the red light, so blue is {ratio} times as likely as red to be scattered out. About half of the scattered photons go back up into space; the other half come down from every direction and become the light of the sky.
ch1.say.thick: The air is {air} times Earth's: {b}% of the blue light is scattered out and {r}% of the red, and the ratio between them shrinks to {ratio} times. The share of blue being scattered out is approaching saturation while red keeps steadily catching up; the difference in colour shrinks, and the sky turns paler.
:::

::: prose ch2
A particle much smaller than a light wave scatters light in inverse proportion to the fourth power of the wavelength: halve the wavelength and the scattering becomes sixteen times as strong. {#ch2.law .law}

Air molecules are smaller than the wavelength of visible light by a factor of a thousand or more. When the electric field of light arrives, the electrons in a molecule are pushed up and down by it, and the shaking electrons re-emit light of the same colour in every direction. That is the real picture of "scattering": not bouncing off, but being forced to shake along with the light and then sending it out again. {#ch2.p1}

It is like shaking a rope by hand: shake it the same distance, and the faster the hand moves, the more forceful the wave it throws out. Blue light vibrates faster than red. The electrons swing about as far, but back and forth more rapidly, so the light they emit is much stronger. {#ch2.p2}
:::

::: prose ch2-2
### Electrons shaken by light {#ch2.model.title}

First picture: light comes in from the left; the gold dots are molecules, the blue dots are electrons pushed to sway, and the arcs spreading to the right are the light they re-emit, brighter where it is stronger. Second picture: how the scattering strength changes with wavelength (700 nm red = 1); the dashed line is pure 1/λ⁴, and the gold dot is the wavelength you chose. Drag the wavelength of the light, then drag the molecule's own resonance wavelength to see what happens as it moves closer to visible light. {#ch2.model.how .how}
:::

::: strings
ch2.model.aria1: Incident light drives the electrons in a molecule to vibrate, and the electrons then emit light outward
ch2.model.aria2: Curve of scattering strength against wavelength, with 700 nm as 1
ch2.ctl.l: Wavelength of light
ch2.ctl.res: Resonance wavelength of the molecule
ch2.read.rel: Scattering at this wavelength, relative to 700 nm
ch2.read.half: 450 nm blue ÷ 700 nm red
ch2.read.exp: Effective exponent n (scattering ∝ λ⁻ⁿ)
:::

::: prose ch2-3
By default, 450 nm blue light scatters 6.1 times as strongly as 700 nm red light. Pure 1/λ⁴ gives (700/450)⁴ ≈ 5.9 times; the small extra comes from the molecule's own resonance: the closer the light's frequency gets to it, the more easily the electrons are driven. The model treats air as an oscillator with a single resonance, placed near 83 nm in the far ultraviolet. That number comes from the Edlén formula for the refractive index of air, which fits the visible refractive index with one resonance term; it is an *effective* value, not a real absorption line of air, whose strong absorption is spread over a broad range below 200 nm. In this model the effective exponent between 450 and 700 nm is 4.09; the Rayleigh optical depth formula fitted to measured air data (Bodhaine et al., 1999) gives 4.08. {#ch2.p3}

This rule is called **Rayleigh's law of scattering**: scattering ∝ 1/λ⁴. Where does the fourth power come from? How strongly an electron emits light depends on the **acceleration** of its shaking. The acceleration is proportional to the square of the frequency, and the intensity is the square of that acceleration, so together you get the frequency to the fourth power, that is, the wavelength to the power minus four. It holds only when the particle is far smaller than the wavelength and the resonance lies well into the ultraviolet. Chapter 7 will show that once the particle grows, the rule breaks down. {#ch2.p4}

This is the classical model of a molecule as an electron on a spring, with a single effective resonance. It explains where 1/λ⁴ comes from, but it sets aside the shape and orientation of molecules, polarisation and quantum detail; real air scattering also needs a correction of about 1.05 (the King factor). {#ch2.limit .take}
:::

::: strings
ch2.cv.in: Incident light
ch2.cv.out: Re-emitted light
ch2.cv.mol: Molecule
ch2.cv.x: Wavelength (nm)
ch2.cv.y: Scattering strength (700 nm = 1)
ch2.say.base: This is the baseline: 700 nm red light has a scattering strength of 1.
ch2.say.far: Light at {l} nm scatters <em>{rel}</em> times as strongly as 700 nm red light. The molecule's resonance is at {lr} nm, far in the ultraviolet, so the curve is almost exactly 1/λ⁴ (effective exponent {exp}).
ch2.say.near: Light at {l} nm scatters <em>{rel}</em> times as strongly as 700 nm red light. With the resonance moved to {lr} nm, closer to visible light, the short-wavelength end rises more steeply than 1/λ⁴ (effective exponent {exp}).
:::

::: prose ch3
The spectrum of skylight is the spectrum of sunlight multiplied by 1/λ⁴. The strongest end of the product lies in the ultraviolet. {#ch3.law .law}

Sunlight is not one colour but a continuous range of wavelengths from ultraviolet to infrared. The Sun's surface is about 5772 K, and by the laws of blackbody radiation its light is strongest near 500 nm and gradually weakens on either side (the page on <a href="../../modern/blackbody-radiation/">Blackbody Radiation</a> explains where this curve comes from). {#ch3.p1}

The light of the sky is the scattered part of sunlight, so each wavelength of sunlight is multiplied by the 1/λ⁴ of the previous chapter: short wavelengths are boosted greatly and long wavelengths are pushed down. After multiplying, where is it brightest? {#ch3.p2}
:::

::: prose ch3-2
### Spectra of sunlight and skylight {#ch3.model.title}

The gold line is sunlight (the surface temperature of the star can be adjusted), and the blue line is skylight after multiplying by 1/λ⁴; each line is scaled so that its highest point is 1. The pale purple band is ultraviolet, which the eye cannot see. Drag the temperature to try a cooler or hotter star. {#ch3.model.how .how}
:::

::: strings
ch3.model.aria: Spectra of sunlight and skylight, with wavelength on the horizontal axis
ch3.leg.sun: Sunlight
ch3.leg.sky: Skylight (sunlight × 1/λ⁴)
ch3.leg.uv: Ultraviolet (not visible)
ch3.ctl.t: Surface temperature of the star
ch3.btn.sun: Back to the Sun (5772 K)
ch3.read.sunpk: Wavelength where sunlight is strongest
ch3.read.skypk: Wavelength where skylight is strongest
ch3.read.violet: Share of skylight energy (380–780 nm) in the violet band (380–450 nm)
ch3.read.blue: Share in the blue band (450–495 nm)
:::

::: prose ch3-3
In this model, the Sun's skylight peaks at 277 nm, in the ultraviolet. That peak exists only in the model: real sunlight below about 300 nm is almost all absorbed by ozone in the stratosphere and never reaches the ground, and the eye cannot see ultraviolet anyway. Looking only at the part the eye can see (380–780 nm), 44% of skylight's energy falls in the violet band (380–450 nm), and only 18% in the blue band (450–495 nm). Sunlight itself has only 18% in the violet band; scattering raises it to 44%. By energy alone, there is more violet than blue. So why is the sky not violet? The next chapter looks. {#ch3.p3}

The Sun is not an ideal blackbody: real sunlight is crowded with absorption lines, most densely at the violet and ultraviolet end, so real sunlight carries somewhat less violet than this blackbody curve; at the ground, ultraviolet below 300 nm has also been removed by ozone. This page has not checked the model against a measured solar spectrum, so figures such as 44% are the model's results, not measurements. {#ch3.limit .take}
:::

::: strings
ch3.unit.uv: {v} nm (ultraviolet)
ch3.unit.ir: {v} nm (infrared)
ch3.cv.uv: Ultraviolet
ch3.cv.x: Wavelength (nm)
ch3.cv.y: Relative intensity
ch3.say.uv: Star with a surface of {T} K: sunlight is strongest at {sp} nm; after multiplying by 1/λ⁴, the peak of skylight moves to <em>{kp} nm, in the ultraviolet</em>. Of the skylight's energy between 380 and 780 nm, {v}% is in the violet band and {bl}% in the blue band.
ch3.say.vis: Star with a surface of {T} K: the peak of skylight is at {kp} nm, already back in the visible range. Of the skylight's energy between 380 and 780 nm, {v}% is in the violet band and {bl}% in the blue band.
:::

::: prose ch4
The eye does not see a spectrum; it only sees how strongly each of its three kinds of colour-sensitive cell is excited. The mix of light from violet to red across the sky adds up to a proportion that looks most like pale blue. {#ch4.law .law}

The retina has three kinds of cone cell, each more sensitive to long, medium or short wavelengths. When light arrives, the eye reports only three numbers: how strongly each kind of cell is excited. Two beams with entirely different spectra look like the same colour as long as these three numbers match. {#ch4.p1}

Violet falls on the edge where the eye is least responsive: the closer to 400 nm, the weaker all three kinds of cell respond. Skylight carries plenty of violet energy, but once it is converted into excitation little of it is left; the blue, green, yellow and red bands also each carry some light, and together they pull the colour toward white. {#ch4.p2}
:::

::: prose ch4-2
### Handing skylight to the eye {#ch4.model.title}

First picture: the grey shows the spectrum entering the eye, and the three coloured lines show the share each of the eye's three response curves takes from it (CIE 1931 standard observer, converted from the responses of the three kinds of cone). The second picture is the chromaticity diagram: the coloured arc is single-wavelength colours, the white point is sunlight, the circled point is skylight, the dashed line points to its dominant wavelength, and the purple dot is 410 nm pure violet. Drag how strongly scattering favours short wavelengths (4 = air molecules), or remove all light below a chosen wavelength. {#ch4.model.how .how}
:::

::: strings
ch4.model.aria1: The spectrum entering the eye, and the share each of the eye's three response curves takes from it
ch4.model.aria2: Chromaticity diagram: the arc of single-wavelength colours, the white point of sunlight, and the position of skylight
ch4.leg.x: Red-leaning response (x̄)
ch4.leg.y: Green-leaning response (ȳ, also sets brightness)
ch4.leg.z: Blue-leaning response (z̄)
ch4.leg.spec: Spectrum entering the eye
ch4.ctl.n: Preference for short waves, n
ch4.ctl.cut: Remove light below this wavelength
ch4.sw.sky: Skylight as it appears on screen (sunlight as white, brightness equalised)
ch4.sw.violet: 410 nm pure violet (the closest colour a screen can show)
ch4.read.dom: Dominant wavelength
ch4.read.pur: Saturation (distance from white)
ch4.read.ve: Energy in the violet band (380–450)
ch4.read.vy: Brightness (Y) contributed by the violet band
:::

::: prose ch4-3
With the default settings (n = 4, nothing removed), the dominant wavelength of skylight is 476 nm and its saturation 41%: a blue with a lot of white mixed in, not violet. Of the energy between 380 and 780 nm, the violet band holds 44% but contributes only 1.3% of the brightness (here brightness is the colorimetric Y, weighted by the eye's daylight sensitivity ȳ). Three reasons are usually given: the Sun emits less violet than the blackbody curve suggests; some short-wavelength light is absorbed high in the atmosphere; and the eye is insensitive to violet, while the way its three kinds of cone combine their signals reads a broad spectrum as a whitish blue. The first two both amount to "less violet", and this model can weigh them: removing all light below 420 nm moves the dominant wavelength only from 476 to 477 nm; it takes a cut at 440 nm to shift the colour noticeably (to 484 nm). And ozone high up mainly absorbs ultraviolet below about 340 nm, hardly touching visible violet. So of the three, the eye does most of the work: the violet energy is there, but the eye barely registers it. Nor is it right to say that "the sky is really violet but we see it as blue": colour is what the eye makes of the light, and this spectrum, violet-heavy as it is, looks blue. {#ch4.p3}

"Dominant wavelength" and "saturation" are terms from **colorimetry**. On the chromaticity diagram, draw a line from the white point through a given colour; the single-wavelength colour it meets is the dominant wavelength, and how far the colour lies from white is its saturation. The sky's point lies on the 476 nm line, less than halfway from white: it is a blue with a lot of white in it. Drag n up to 8, so that scattering favours short wavelengths more strongly, and the dominant wavelength moves only to 470 nm, still blue. {#ch4.p4}

A common alternative explanation is that violet is absorbed by ozone high in the sky. According to calculations by Lange et al. (2023), who measure colour by its distance from the white point on the chromaticity diagram, ozone's contribution to the zenith colour is only about 3% when the sun is high; it becomes important only at dusk (Chapter 9). The eye on this page uses the average standard observer, and each person's cones differ slightly; colours on screen are also only approximate. {#ch4.limit .take}
:::

::: strings
ch4.unit.nocut: none
ch4.cv.x: Wavelength (nm)
ch4.cv.y: Relative intensity
ch4.cv.violet: 410 nm
ch4.cv.sun: Sunlight
ch4.cv.sky: Sky
ch4.say.white: Scattering hardly favours any colour (n = {n}): the scattered light is much like sunlight, and the eye sees something close to white (saturation {p}%).
ch4.say.full: The colour the eye sees: dominant wavelength <em>{d} nm</em>, saturation {p}%. It is blue, not violet. The violet band brings {ve}% of the energy but contributes only {vy}% of the brightness.
ch4.say.cutsmall: Removing light below {cut} nm barely changes the colour: dominant wavelength {d} nm (it was {d0} with nothing removed), saturation {p}%. What is removed is mostly light the eye hardly sees anyway.
ch4.say.cutbig: Removing light below {cut} nm moves the dominant wavelength from {d0} to {d} nm, and the saturation becomes {p}%. The higher the cut, the more it removes the part of the light the eye actually uses to see blue.
:::

::: prose ch5
The lower the sun, the longer the light's path through the air. The longer the path, the more blue light is scattered out, so by the time it reaches the horizon, what is left is mostly red and orange light. {#ch5.law .law}

Midday sunlight passes straight down through the air overhead. As the sun nears the horizon, its light has to graze through the atmosphere at a slant, and the path through the air becomes dozens of times longer. The longer the path, the more of every colour is scattered out, and blue, which is the most easily scattered, goes first. {#ch5.p1}

This is the same thing as thickening the air in Chapter 1, except that the air has not grown; the light itself has taken a longer route. {#ch5.p2}
:::

::: prose ch5-2
### Let the sun set {#ch5.model.title}

The first picture is schematic: the atmosphere is drawn far thicker than it really is. The line is the path of sunlight into your eye, and the dot in the top-left corner is the sun as you see it. The second picture shows the fraction of each wavelength left after passing along that path. Drag the height of the sun, or press "Let the sun set". {#ch5.model.how .how}
:::

::: strings
ch5.model.aria1: Schematic: sunlight slanting through the atmosphere to an observer, and the colour of the sun the observer sees
ch5.model.aria2: Fraction of each wavelength left after passing through the atmosphere
ch5.ctl.e: Height of the sun
ch5.btn.play: Let the sun set
ch5.read.m: Air the light travels through (sun overhead = 1)
ch5.read.b: Blue light (450 nm) left
ch5.read.r: Red light (650 nm) left
ch5.read.dom: Colour of the solar disc (dominant wavelength · saturation)
:::

::: prose ch5-3
With the sun overhead, the light crosses just one air mass: 80% of the blue is left and 95% of the red, and the solar disc is nearly white. At 30° above the horizon the path is 2.0 times as long, at 10° it is 5.6 times, at 5° it is 10.3 times, and on the horizon about 38 times. Blue is down to half when the sun has sunk to 18°; red does not reach half until 3.3°. On the horizon, 0.02% of the blue is left and 15% of the red, and the dominant wavelength of the disc is 594 nm, which is orange. {#ch5.p3}

The length of this path is called the **air mass**, a quantity used in astronomy and solar energy; this page uses the approximate formula of Kasten and Young (1989). The fraction left falls off as e<sup>−optical depth × air mass</sup>, which is the **Beer–Lambert law**. Note that in the model the sun on the horizon is orange, not blood red. Real sunsets often look redder because low in the sky there are dust, smoke and particles of condensed water vapour (Chapter 7), which weaken the light along the path by one more layer. {#ch5.p4}

The model ignores atmospheric refraction (which makes a sun near the horizon look higher and flatter) and does not calculate absorption by ozone or water vapour. The colour of the solar disc you see will also be altered by your eye's adaptation and the camera's white balance. {#ch5.limit .take}
:::

::: strings
ch5.btn.stop: Pause
ch5.cv.you: You
ch5.cv.air: Atmosphere (schematic, drawn thick)
ch5.cv.sun: The sun as you see it
ch5.cv.x: Wavelength (nm)
ch5.cv.y: Left after passing through
ch5.say.white: With the sun {e}° above the horizon, the light has passed through {m} times the air: {b}% of the blue is left and {r}% of the red. The solar disc still looks nearly white (saturation {p}%).
ch5.say.yellow: With the sun {e}° above the horizon, the light has passed through {m} times the air: {b}% of the blue is left and {r}% of the red. The solar disc starts to look yellow (dominant wavelength {d} nm, saturation {p}%).
ch5.say.orange: With the sun {e}° above the horizon, the light has passed through {m} times the air: only {b}% of the blue is left, and {r}% of the red remains. The solar disc has turned orange-yellow (dominant wavelength {d} nm, saturation {p}%).
ch5.say.deep: With the sun resting on the horizon ({e}°), the light has passed through {m} times the air: only <em>{b}%</em> of the blue is left, and {r}% of the red remains. The solar disc is a deep orange (dominant wavelength {d} nm). With clean air alone, the sun in this model cannot get any redder than this.
:::

::: prose ch6
When you look toward the horizon, your line of sight passes through a long stretch of air. Blue light is scattered into view all along the way and scattered out again all along the way, so what is left is close to the colour of the sunlight itself. {#ch6.law .law}

On a clear day, looking straight up shows the deepest blue; as your gaze drops, the sky grows paler, and near the horizon it is almost white. Distant mountains are also veiled in a faint bluish-white haze. {#ch6.p1}

Wherever you look, you are adding up all the light along that line of sight that gets scattered into your eye. Looking up, the line of sight leaves the atmosphere quickly; looking toward the horizon, it runs dozens of times as far. A longer path does not only bring in more light; it also lets the light that came in be scattered out again along the way. This model combines the scattering of Chapter 1 with the path length of Chapter 5. {#ch6.p2}
:::

::: prose ch6-2
### The whole sky, with each photon scattered only once {#ch6.model.title}

The picture is the whole sky unrolled: the middle faces the sun, the sides face away from it, the bottom edge is the horizon and the top edge is the zenith. The colour of every point is calculated by the model, and the brightness adjusts automatically, as a camera would. Drag the height of the sun. {#ch6.model.how .how}
:::

::: strings
ch6.model.aria: The colours of the whole sky, unrolled, with the direction of the sun in the middle
ch6.ctl.e: Height of the sun
ch6.read.zen: Zenith (dominant wavelength · saturation)
ch6.read.hor: Horizon (facing away from the sun)
ch6.read.k: How many times brighter the horizon is than the zenith
ch6.read.zy: Zenith brightness (sun at 60° = 100%)
:::

::: prose ch6-3
With the sun 30° high, the zenith in the model has a dominant wavelength of 478 nm and a saturation of 35%; the horizon facing away from the sun has a saturation of only 3%, almost white, yet its brightness is 12 times that of the zenith. The reason is path length: when you look far enough, each new bit of light scattered into the line of sight is partly scattered away again by the air between that point and you, and blue is scattered away the most. The final colour tends toward the sunlight that lights up that air. Distant mountains fade and turn bluish-white the farther away they are, for the same reason; painters call this **aerial perspective** (see <a href="../../../arts/visual/how-perspective-works/#ch8">How Does Perspective Work?, chapter 8</a>). {#ch6.p3}

Now drag the sun down to the horizon. The ring along the horizon turns yellow-orange, because the sunlight lighting the air there has travelled a long way (Chapter 5). But the zenith changes too: its saturation falls from 37% with the sun at 60° to 4%, nearly grey-white. A real dusk zenith is still deep blue. The model goes wrong here, and Chapter 9 explains where. {#ch6.p4}

This model treats the atmosphere as a uniform slab, scatters each photon only once, leaves out ozone, and assumes the ground does not reflect. The brightness of the picture is adjusted automatically: as the sun sets, the real sky becomes much darker, and the "zenith brightness" readout gives the real change. {#ch6.limit .take}
:::

::: strings
ch6.say.day: Zenith: dominant wavelength {zl} nm, saturation <em>{zp}%</em>. Horizon: saturation only {hp}%, yet its brightness is {k} times that of the zenith, and its colour is closer to that of the sunlight itself arriving now.
ch6.say.low: With the sun only {e}° high, the ring along the horizon takes on the colours of sunset (dominant wavelength {hl} nm), and the zenith's saturation drops to {zp}% (with the sun at 60° it was {np}%). The lower the sun, the more the ozone that the model leaves out matters (Chapter 9).
:::

::: prose ch7
When particles are much larger than light waves, all colours are scattered about equally, and the scattered light is white. Clouds are water droplets, and water droplets are much larger than light waves. {#ch7.law .law}

Hung in the same sky, clear air is blue but clouds are white; milk is white, fog is white, and smoke can sometimes look bluish. The difference is not in the material but in **the size of the particles**: particles much smaller than a light wave favour blue light, as Chapter 2 showed, while particles much larger than a light wave treat all colours almost alike. For what floats in milk, see [[how-cheese-is-made#ch1|How Is Cheese Made?, chapter 1]]. {#ch7.p1}

The most interesting cases lie in between. When particles are about the size of light waves, the paths by which light goes around them reinforce or cancel one another, the scattering rises and falls with wavelength, and it can even come to favour red. {#ch7.p2}
:::

::: prose ch7-2
### Scaling a water droplet from molecule size to cloud-droplet size {#ch7.model.title}

Drag the radius of the droplet (logarithmic scale, 0.01 to 20 µm). First picture: the scattering strength at each wavelength (550 nm = 1); the dashed line is 1/λ⁴. Second picture: how the extinction efficiency of blue and red light changes with droplet size; the gold line is the size you chose. The two colour patches below show the light these droplets scatter, and the sun seen through a layer of such droplets. {#ch7.model.how .how}
:::

::: strings
ch7.model.aria1: Scattering strength of a water droplet at each wavelength
ch7.model.aria2: Extinction efficiency of blue and red light against droplet radius
ch7.leg.b: Blue light 450 nm
ch7.leg.r: Red light 650 nm
ch7.leg.now: Size you chose
ch7.ctl.r: Droplet radius
ch7.sw.scat: Light scattered by the droplets
ch7.sw.sun: The sun seen through a layer of droplets (optical depth 1)
ch7.read.x: Size parameter (droplet circumference ÷ 550 nm)
ch7.read.ratio: Scattering of blue (450) relative to red (650)
ch7.read.q: Extinction efficiency (550 nm)
ch7.read.sun: The sun seen through the droplets (dominant wavelength · saturation)
:::

::: prose ch7-3
When the droplet is tiny (radius 0.01 µm), blue is scattered 4.35 times as strongly as red, exactly (650/450)⁴. When the droplet grows to about 0.6 µm, the relation reverses: blue is only 0.69 times red, and the sun seen through such droplets looks faintly blue. In reality this is rare: it needs a great many particles of almost the same size, with radii around half a micrometre. Blue suns and moons were seen after the eruption of Krakatoa in 1883, and in Europe in 1950 when smoke from huge Canadian forest fires drifted over (Wullenweber et al., 2021). At 10 µm, blue and red are scattered equally (1.00 times) and the extinction efficiency settles near 2 (2.07): a large droplet blocks twice the light that its shadow area would suggest. This is the **extinction paradox**; the extra share is diffraction around the edge. Satellite measurements show that the water droplets in liquid clouds over the ocean have monthly-mean effective radii mostly between 4 and 17 µm (Fu et al., 2019), all on the white side. {#ch7.p3}

The theory that describes how spherical particles of any size scatter light is called **Mie scattering**; the Rayleigh scattering of Chapter 2 is its limit for very small particles. So the blue of the sky and the white of clouds are not two different sets of physics; they are the two ends of one formula. The bumps in the middle come from the different paths light takes around a particle interfering with one another (<a href="../../waves/interference/">Interference</a>). {#ch7.p4}

The droplets in the model are perfect spheres in a narrow band of sizes (radius within about 15% either way), the refractive index of water is taken as 1.33, and no light is absorbed. Real clouds have a much wider spread of sizes, which smooths out those bumps; smoke and dust are not spheres, and they also absorb light. {#ch7.limit .take}
:::

::: strings
ch7.cv.x1: Wavelength (nm)
ch7.cv.y1: Scattering (550 nm = 1)
ch7.cv.x2: Droplet radius (µm, logarithmic scale)
ch7.cv.y2: Extinction efficiency
ch7.say.tiny: Radius {r} µm, much smaller than a light wave: it obeys 1/λ⁴, like air molecules; blue light is scattered <em>{ratio}</em> times as strongly as red, and the scattered light is sky blue.
ch7.say.mid: Radius {r} µm, beginning to match the size of a light wave: it still favours blue, but only {ratio} times as strongly as red, weaker than the 4.35 times of 1/λ⁴, so the blue it scatters is paler.
ch7.say.bluesun: Radius {r} µm, which falls in a special range: red is now scattered more than blue (blue is only {ratio} times red). Seen through a layer of droplets like this, the sun looks faintly blue (dominant wavelength {sd} nm).
ch7.say.white: Radius {r} µm, much larger than a light wave (size parameter {x}): blue and red are scattered almost equally ({ratio} times), and the scattered light is white. This is how clouds work.
ch7.say.wobble: Radius {r} µm, comparable to the wavelength of light: scattering rises and falls with wavelength (blue is {ratio} times red), the colour is pale, and it is hard to say which way it leans.
:::

::: prose ch8
Change planets and the recipe is still the same three things: how big the particles are, how long the path is, and how the eye reads it. Mars's air is too thin, so the colour of its sky is decided by suspended dust. {#ch8.law .law}

The air pressure at the surface of Mars is about 6 hPa, less than 1% of Earth's, and 95% of the air is carbon dioxide (NASA Mars data). Carbon dioxide molecules also scatter according to 1/λ⁴, but there is too little air: Lemmon et al. (2024) estimate the Rayleigh optical depth of the Martian air at only about 0.01 at 440 nm, too small for Curiosity's images of the Sun to measure, against 0.24 on Earth. {#ch8.p1}

Yet the Martian sky is constantly laced with fine dust larger than a light wave: the effective radius inferred from Curiosity's photographs lies between 0.8 and 1.5 µm (Chen-Chen et al., 2019). The optical depth of the dust is often a few tenths, and much higher during great dust storms (Lemmon et al., 2024). The rovers photograph a yellowish-brown sky, yet near the sun at sunset it looks blue (NASA/JPL). Can the pieces assembled so far account for both of these? {#ch8.p2}
:::

::: prose ch8-2
### The same model on another planet {#ch8.model.title}

As in Chapter 6, the whole sky is unrolled with the sun in the middle. Choose Mars or Earth, then drag the amount of dust (optical depth at 550 nm) and the height of the sun. Dust scattering is computed with the Mie scattering of Chapter 7 (radius about 1.5 µm, with a spread of sizes, refractive index 1.5). When 'Dust absorbs blue light' is ticked, the dust takes out part of the short wavelengths. **This absorption curve is invented for illustration, not measured**: the model shows trends only, and its readouts cannot be compared quantitatively with measurements on Mars. {#ch8.model.how .how}
:::

::: strings
ch8.model.aria: The whole sky unrolled: Mars or Earth, with dust optionally added
ch8.ctl.planet: Planet
ch8.planet.mars: Mars
ch8.planet.earth: Earth
ch8.ctl.abs: Dust absorbs blue light (illustrative)
ch8.ctl.dust: Amount of dust (optical depth)
ch8.ctl.e: Height of the sun
ch8.read.zen: Zenith (dominant wavelength · saturation)
ch8.read.near: 3° above the sun
ch8.read.y: Zenith brightness (under the same sunlight, clear Earth sky = 100%)
ch8.read.sun: Colour of the solar disc
:::

::: prose ch8-3
The default is Mars, a dust optical depth of 0.5, and the sun 30° high: the zenith has a dominant wavelength of 576 nm and a saturation of 14%, a yellowish-brown; yet 3° above the sun the sky is already faintly blue (dominant wavelength 483 nm, saturation 5%). Drag the dust to 0 and the Martian sky turns blue again, but at only 4.8% of the brightness of a clear Earth sky (compared under equally strong sunlight). Turn off 'Dust absorbs blue light' and the dust sky becomes nearly white (saturation 6%): in this model, the yellow-brown comes from the absorption we gave the dust, not from scattering. That agrees with the usual explanation: Martian dust is itself reddish-brown and absorbs blue light. {#ch8.p3}

Drag the sun down to 2°: the sky darkens, and the blue around the sun becomes more noticeable (dominant wavelength 484 nm, saturation 9%). NASA's explanation of Mars's blue sunsets is that fine dust lets blue light get through the atmosphere more effectively, so the blue stays close to the sun while the yellow and red are scattered further out; the model shows the same thing qualitatively, though its numbers are not a quantitative prediction for Mars. You can also choose Earth and add dust that absorbs blue light too: the blue of the clear sky almost disappears (saturation under 2%), which is what a dust-storm sky looks like. {#ch8.p4}

The dust absorption is illustrative: it only expresses 'short wavelengths are absorbed more', and its strength has not been fitted to Martian measurements. Real Martian dust is not spherical, has a spread of sizes, and multiple scattering in a dusty sky is stronger than shown here. The 'brightness' is compared under equally strong sunlight; Mars is farther from the Sun, so the sunlight it actually receives is only 43% of Earth's (NASA). {#ch8.limit .take}
:::

::: strings
ch8.say.marsclear: Mars without dust: carbon dioxide still colours the sky blue (dominant wavelength {zl} nm, saturation {zp}%), but its brightness is only <em>{y}%</em> of a clear Earth sky. The air is too thin to scatter much light, so the sky is a dim, deep blue.
ch8.say.earthclear: A clear Earth sky: zenith dominant wavelength {zl} nm, saturation {zp}%, as in Chapter 6.
ch8.say.blue: The zenith is still blue: dominant wavelength {zl} nm, saturation {zp}%, and brightness {y}% of a clear Earth sky.
ch8.say.tan: Dust has taken over from the gas: the zenith has turned yellowish-brown (dominant wavelength {zl} nm, saturation {zp}%), and its brightness is {y}% of a clear Earth sky. Dust is larger than a light wave, and scattering by it does not favour any colour much; what makes the scattered light yellow is that the dust absorbs part of the blue.
ch8.say.white: Dust has taken over from the gas: the zenith is close to white (saturation {zp}%), and its brightness is {y}% of a clear Earth sky. Dust is larger than a light wave, so scattering treats all colours about alike, as with the clouds of Chapter 7.
ch8.say.other: Zenith dominant wavelength {zl} nm, saturation {zp}%, brightness {y}% of a clear Earth sky.
ch8.say.nearblue: Yet near the sun it is blue (dominant wavelength {nl} nm): dust several times the size of a light wave scatters blue more tightly forward, so the blue gathers around the sun.
:::

::: prose ch9
Most of the conclusions so far come from the simplification that each photon is scattered only once. It captures where the blue comes from, but it makes the sky too dark and cannot explain the blue zenith at dusk. {#ch9.law .law}

In the sky model of Chapter 6, a photon counts only if it is scattered once; if it is scattered again, it is treated as lost. Real photons can be scattered twice or three times and reach your eye from other directions. The photon model of Chapter 1 already allows this, so it can be used to count: among the skylight reaching the ground, how much has been scattered more than once? {#ch9.p1}
:::

::: prose ch9-2
### How many times each photon was scattered {#ch9.model.title}

Using the photon model of Chapter 1, send 200,000 photons of each colour, and count what share of the scattered photons reaching the ground were scattered once, twice, or three or more times. Drag the height of the sun and the amount of air. {#ch9.model.how .how}
:::

::: strings
ch9.model.aria: Bar chart dividing the skylight reaching the ground into three groups by the number of times it was scattered
ch9.leg.k1: Scattered once
ch9.leg.k2: Scattered twice
ch9.leg.k3: Scattered 3 or more times
ch9.ctl.e: Height of the sun
ch9.ctl.air: Amount of air (Earth = 1)
ch9.read.b: Of the blue skylight, the share scattered more than once
ch9.read.r: Of the red skylight, the share scattered more than once
ch9.read.br: Skylight reaching the ground: blue ÷ red
:::

::: prose ch9-3
With the sun overhead and the air at Earth's amount, about 25% of the blue skylight has been scattered more than once, but only about 8% of the red. Drop the sun to 10°, and the share for blue climbs to about 30%. The thicker the air and the longer the path, the more multiple scattering matters; the dusty Martian sky is even more so. This kind of calculation is called **radiative transfer**, and professional models solve the multiple scattering together. {#ch9.p2}

The second thing left out is **ozone**. Ozone in the stratosphere has a weak absorption band between 400 and 650 nm, called the Chappuis band, which makes the light that gets through look bluer. When the sun is high it barely matters; when the sun sinks to the horizon, the light that lights the zenith has to cross a long stretch of the ozone layer at a slant, and this small absorption adds up. As reported by Lange et al. (2023), Hulburt estimated in 1953 that about two-thirds of the blue of the zenith at sunset comes from ozone and one-third from Rayleigh scattering (this page has not checked his original paper). Lange et al. recalculated with a modern radiative transfer model, measuring the "contribution" by how far the zenith colour lies from the white point on the chromaticity diagram: with the sun on the horizon, ozone contributes 66% (taking the total ozone column as 300 DU; 39% or 76% with 100 or 500 DU), and with the sun 60° to 80° high only about 3%. <span class="tag m">Fairly confident</span> This is the main reason the Chapter 6 model fails at dusk; the multiple scattering it leaves out also plays a part. {#ch9.p3}

A few other things are left out. **Polarisation**: skylight is partly polarised, so turning polarising sunglasses shows some directions of the sky dimming noticeably. **Earth is round**: a flat atmosphere goes wrong near the horizon. **Reflection from the ground**: the sky above snow is brighter. And there are **aerosols** in the air that are always changing. They alter the detail and the brightness but not the core idea: small particles scatter away more of the short wavelengths. {#ch9.p4}

The photon model of this chapter is still a flat atmosphere, three wavelengths and a non-reflecting ground; it counts proportions, not absolute brightness. The number of photons is finite, so the readings carry random noise of less than one percentage point; the random seed is fixed, so the page shows the same readings every time. {#ch9.limit .take}
:::

::: strings
ch9.cv.x: Skylight reaching the ground
ch9.cv.b: Blue 450
ch9.cv.g: Green 550
ch9.cv.r: Red 650
ch9.say: Sun {e}° high, air {a} times Earth's: of the skylight reaching the ground, <em>{mb}%</em> of the blue has been scattered more than once, but only {mr}% of the red. A model that counts only a single scattering misses this light, and it misses blue the most.
:::

::: prose ch10
Almost any colour in the sky can be taken apart with three questions: how big are the particles, how far has the light travelled, and what mix of light has reached the eye? {#ch10.law .law}

Looking back, the nine chapters used only three things. When you see a sky colour, you can ask these in order: {#ch10.p1}

{.plain .qs}
1. **Are the particles much smaller than a light wave, about the same size, or much larger?** Much smaller (air molecules) favours blue light by 1/λ⁴ (Chapters 1 and 2); much larger (cloud droplets) treats all colours about equally and looks white (Chapter 7); about the same size, the colour rises and falls and can even make the sun look blue. {#ch10.q1}
2. **How long a path has the light travelled?** A short path lets the blue that has been scattered in dominate; a long path scatters the blue away again along the way, so what remains leans yellow and red (Chapters 5 and 6). {#ch10.q2}
3. **What mix of light has reached the eye?** The eye counts only the responses of its three kinds of cone, so a broad spectrum is read as a colour with white mixed in; however much violet energy there is, the eye barely registers it (Chapters 3 and 4). {#ch10.q3}

With these three questions in hand, you can work out the following for yourself: {#ch10.p2}

- Stand on a high mountain and there is less air overhead, so the sky is somewhat darker and a little deeper blue. Using the model of Chapter 6: when the air overhead is halved (sun at 60°), the zenith brightness falls to 53% of its former value, and its saturation rises from 37% to 39%. {#ch10.c1}
- The smoke from a large wildfire holds huge numbers of tiny particles; they too favour scattering blue light (less steeply than air molecules), and there are far more of them, so the sun seen through the smoke is orange-red (the long path of Chapter 5, and the small particles of Chapter 7). {#ch10.c2}
- Distant mountains fade and turn bluish-white the farther away they are: the longer the line of sight, the more skylight is added along the way (Chapter 6). {#ch10.c3}
- As an aircraft climbs, the sky outside grows a darker blue, and in space it is black: the less air overhead, the less light gets scattered into your eye (Chapter 1, with the air dragged to 0). {#ch10.c4}
- The Martian daytime sky is yellowish-brown and its sunset is blue. Any planet with an atmosphere can be approached with the same three questions (Chapter 8). {#ch10.c5}

Put together, it comes to one sentence: the sky is the part of *sunlight* that *small particles* scatter into your eye. The small particles favour *short wavelengths*, a *long path* takes the short wavelengths away, and the *eye* reads the large spectrum left over as one colour: blue with white in it by day, orange-red at dusk. {#ch10.sum .sum tag=div}

Related pages on this site: <a href="../../modern/blackbody-radiation/">Blackbody Radiation</a> (the solar spectrum of Chapter 3), <a href="../eye-vision/">The Eye and Glasses</a> (how the eye forms an image), <a href="../../waves/interference/">Interference</a> (the bumps in the middle of Chapter 7), <a href="../../../earth/climate/climate-energy/">Climate Energy Ledger</a> (where sunlight goes once it enters the atmosphere). {#ch10.links style="margin-top:2em"}
:::

::: prose footer
Why Is the Sky Blue? · <a href="../../../">knowledge.integ.life</a><br>Models in this essay: photon Monte Carlo in a plane-parallel atmosphere (Rayleigh phase function), scattering by a driven oscillator (Lorentz), the Planck blackbody spectrum multiplied by λ⁻⁴, the CIE 1931 standard observer and chromaticity diagram (dominant wavelength, saturation), Kasten–Young air mass and Beer–Lambert attenuation, a single-scattering plane-parallel sky, and Mie scattering by spherical particles (Bohren–Huffman algorithm). All are simplifications for teaching.<br>Sources for data and formulas: Bodhaine et al. 1999, Journal of Atmospheric and Oceanic Technology (Rayleigh optical depth, Edlén dispersion formula); IAU 2015 Resolution B3 (effective solar temperature 5772 K); Wyman, Sloan and Shirley 2013, Journal of Computer Graphics Techniques (analytic fits to the CIE 1931 colour-matching functions); IEC 61966-2-1 (sRGB); Kasten and Young 1989, Applied Optics (air mass); Fu et al. 2019, Journal of Geophysical Research: Atmospheres (effective radius of cloud droplets); NASA Mars data (pressure, composition, sunlight intensity); Lemmon et al. 2024 (Curiosity's optical depth record); Chen-Chen et al. 2019, Icarus (size of Martian dust particles); NASA/JPL image PIA19400 (blue sunsets on Mars); Lange, Rozanov and von Savigny 2023, Atmospheric Chemistry and Physics (ozone and the dusk zenith); Wullenweber et al. 2021, Climate of the Past (blue suns). {#footer .wrap tag=div}
:::

::: strings
unit.nm: {v} nm
unit.times: {v}×
unit.deg: {v}°
unit.k: {v} K
unit.um: {v} µm
unit.col: {l} nm · {p}%
unit.colWhite: white · {p}%
unit.colPurple: magenta · {p}%
say.join: ""
pano.zenith: Zenith
pano.sun: Sun
pano.away: Away from sun
:::

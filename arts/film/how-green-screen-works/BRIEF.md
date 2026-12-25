# How green screen works (绿幕抠图的原理：为什么是绿色，头发丝怎么办)

Question: how does a computer tell a hair from the wall behind it, and why is the wall green?
Answer: a pixel is a blend; a known, unusual wall colour lets the foreground's share be estimated; hair, glass and blur are hard because their share lies between 0 and 1. Told as how pictures are combined. No instructions for cutting real people out of pictures.

## Chapters and labs

1 weather forecaster · 2 two things in one pixel (lab 1: mix and take apart, light against stored numbers) · 3 why green, when blue (lab 2: three walls, two subtractions, two hair colours) ·
4 hair, glass, shadows (lab 3: two thresholds, uneven light) · 5 spill (lab 4: four balls before a disc) · 6 compressed video (lab 5: colour kept per block) · 7 before computers ·
8 sodium light and two walls (lab 6: triangulation matting) · 9 LED walls · 10 frontier, December 2026 · 11 three fixes for your own video. Eleven static diagrams from tools/diagrams.cjs.

## Decisions

- All pictures are computed in models.js at 160 × 120 in linear light, so the true matte is known. No film still, no photograph, no upload, no camera; tests/models.cjs asserts it.
- "Why green" is sorted into two piles: calculated or looked up (skin, Bayer layout, BT.709 weights) and trade custom (film blue to digital green, plants, night scenes, blond hair). "The eye is most sensitive to green" is called half right: it acts through sensor and video design.
- Blond hair: "use blue" depends on the subtraction. Green minus blue keeps 40% of it; green minus the larger of red and blue keeps all, at a cost in the soft edges.
- "Less noise in green" is not claimed: no opened source and no model of it here.
- Butler and "The Thief of Bagdad": second-hand only, so no "first". Both Vlahos (patent) and Iwerks (Disney's account) are given for sodium light.
- CorridorKey's "physically accurate" is quoted as its own description. Its licence is not a standard open-source one, so the text says "published the code".
- Left out for want of an opened source: Méliès in his own words, Butler's own account, green being cheaper to light. The Academy's database refuses automated reading (403), so the three names of the 1964 award are marked as taken from Wikipedia.

## Settings that are mine

Wall, blond, jeans, leaf, red and dark colours (skin's ratio is from Smith and Blinn; jeans follow Vlahos 1977's relation); the doll, glass and ball; noise 0.006 in lab 3; the wall darkening from left to right; front light 0.15 + 0.85 × slope and the disc-shaped wall in lab 4; box averaging and plain copying of colour in lab 5; in lab 6 the second-shot control changes only the light on the doll, not the wall; "solid" means a share of at least 98%, "not cleared" more than 2%.

## Sources (claim → URL → what was read)

| Claim | Source | Read |
|---|---|---|
| Matting equation, infinitely many answers, skin ratio, bounds .78 and .87, two-wall theorem, needs still objects, more green screens in video; 1997 addendum (Hanna-Barbera, no distortion) | Smith and Blinn 1996, https://www.alvyray.com/Papers/CG/blusig96.pdf | in full |
| Travelling matte: black backing, silhouette, boy racing himself, train | Williams, US1273435, filed 1916, granted 1918, https://patents.google.com/patent/US1273435A/en | text (machine-read) |
| Yellow screen and blue-toned film | Dunning, US1613163, filed 1926, granted 1927, https://patents.google.com/patent/US1613163A/en | text (machine-read) |
| Sodium light: 589.6 nm, about 90% kept, 300 to 1, dip in film sensitivity | Vlahos, US3095304, filed 1958, granted 1963, https://patents.google.com/patent/US3095304A/en | text |
| Colour difference; synthetic blue record; glassware, smoke, hair, blurred edges | Vlahos, US3158477, filed 1959, granted 1964, https://patents.google.com/patent/US3158477A/en | text |
| Blue most practical, saturated blue rare in nature; electronic version | Vlahos, US3595987, filed 1969, granted 1971, https://patents.google.com/patent/US3595987A/en | text |
| Spill; pale blues allowed | Vlahos, US4007487, filed 1975, granted 1977, https://patents.google.com/patent/US4007487A/en | parts |
| Green possible, blue preferred; shadow controls | Vlahos, US4100569, filed 1977, granted 1978, https://patents.google.com/patent/US4100569A/en | parts |
| Half the filters green, because of the eye | Bayer, US3971065, 1976, https://patents.google.com/patent/US3971065A/en | parts |
| Weights .2126, .7152, .0722 | WCAG 2.2, https://www.w3.org/TR/WCAG22/ | definition |
| Vlahos: Oscar 1964, Emmy 1978 | SMPTE Journal, April 1994, https://journal.smpte.org/periodicals/SMPTE%20Journal/103/4/18/07270216.pdf | page |
| Méliès 1901, black background, double exposure | https://moviessilently.com/2022/08/22/the-man-with-the-rubber-head-1901-a-silent-film-review/ | second-hand |
| Méliès, same account | https://en.wikipedia.org/wiki/The_Man_with_the_Rubber_Head | second-hand |
| 1964 award: Vlahos, Pohl, Iwerks | https://en.wikipedia.org/wiki/Academy_Scientific_and_Technical_Award | second-hand |
| Light and dark skin patches #c29682, #735244 | https://en.wikipedia.org/wiki/ColorChecker | second-hand |
| "The Thief of Bagdad", Butler | https://filmsite.org/visualeffects6.html | second-hand |
| Iwerks, 1950s, three prisms, Mary Poppins | https://thewaltdisneycompany.com/news/sodium-vapor-process/ | page |
| Sodium process rebuilt | Debevec and Pueringer 2024, https://history.siggraph.org/?p=163304 | abstract |
| Monitors on both sides | https://au.news.yahoo.com/heres-weather-forecasters-know-where-060006906.html | page |
| Green clothes vanish | https://www.cbsnews.com/boston/news/why-you-cant-wear-green-on-the-green-screen | page |
| Trade reasons for green or blue | https://www.adobe.com/creativecloud/video/discover/blue-screen-vs-green-screen | page |
| LED wall 20 ft, 270 degrees, 75 ft; over 50% of season one | ILM, 20 February 2020, https://www.ilm.com/groundbreaking-led-stage-production-technology-created-for-hit-lucasfilm-series-the-mandalorian/ | page |
| Reflections, moiré, focus, 8 frames, larger patch, replaced in post | https://www.fxguide.com/fxfeatured/art-of-led-wall-virtual-production-part-one-lessons-from-the-mandalorian/ | text |
| Empty background, 4K at 30 a second | https://arxiv.org/abs/2012.07810 | abstract |
| Magenta Green Screen | https://arxiv.org/abs/2306.13702 | abstract |
| CorridorKey, repository created February 2026 | https://github.com/nikopueringer/CorridorKey | description |
| VideoMaMa, January 2026 | https://arxiv.org/abs/2601.14255 | abstract |
| SAM2Matting, June 2026 | https://arxiv.org/abs/2606.27339 | abstract |
| TokenMatte, November 2026 | https://arxiv.org/abs/2611.32675 | abstract |

## Model checks (tests/models.cjs)

The paper's bounds and its blue-and-black case; theorem 4 against an independent 4 × 4 least-squares solution and, without rounding, exact over the whole picture; grey and skin keyed exactly at every share; a disc's light against its closed form, an endless wall and random rays; YCbCr round trip; wrong pixels at an edge never more than one block; the blurred ball's total cover.

## Edges (proposed, with the chapter that gives the reason)

- alpha-compositing > chroma-key-matte (ch3 estimates the share that ch2 defines); alpha-compositing > triangulation-matting (ch8 solves ch2's equation)
- chroma-key-matte > green-spill (ch5); travelling-matte > chroma-key-matte (ch7: film mattes became the colour difference)
- montage-kuleshov > travelling-matte and stop-motion-and-other-kinds > travelling-matte (ch7, last paragraph)
- chroma-key-matte, triangulation-matting, computational-photography > keying-frontier (ch9 and ch10)

## Pages that should link back

how-a-camera-makes-a-picture (ch8 filters, ch9 portrait mode) · how-pixels-reach-a-screen (ch5 layers, ch7 4:2:0) · what-colour-is (ch5) · how-film-editing-works (ch8) · how-animation-works (ch9).
Not linked: convolution (the only live image-filter page); nothing here filters a picture by its neighbours, so a link would be forced.
Chapter 6 links to how-jpeg-shrinks-a-photo#ch5 (release 31): this page can only be registered with it or after it.

Status 2026-12-25 (writer): text, models, labs and tests written; models 2993/2993, browser 609/609, canvas sweep 798 states clean. Not registered.

Status 2026-12-25 (reviewer): READY, to be registered with or after how-jpeg-shrinks-a-photo (release 31).
- Corrected: skin is no longer said to have as much green as blue; two patches of a colour chart give a red wall 53% / 83% kept and "green minus blue" 17% / 6% lost. Lab 1 labels its colours as file numbers and its range now follows the chosen unit (23% in light, 28% in file numbers). The page says once which numbers are light and which are file values. 1964 award: three names. Dunning: no yellow or red on the actors. Alias "premultiplied alpha" dropped (not explained on the page).
- Labs 2, 3, 5 and 6 work each picture out once per setting. At 390 px with the CPU slowed 6 times every change took 88 ms or less; longest task at load 220 ms.
- All six labs and eleven diagrams kept: each lab answers a different question, the diagrams are 1 to 3 kB of SVG.
- Checks in a scratch copy with the JPEG page registered: --check OK; models 3006/3006; browser 625/625; canvas sweep 798 states clean.
- Not verified: the Academy's own record, BT.709 itself (the ITU file did not open; weights from WCAG), Butler first-hand; Safari and Firefox.

Verified-By: Claude Code (claude-opus-5-6), independent review of both editions, facts, models and browser tests

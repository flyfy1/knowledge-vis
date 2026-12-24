# How animation works: writing notes

Round 4, topic 21 (`.agent/kg-1222/round-4/BRIEFS-13-24.md`). Essay, zh and en, `arts/film/how-animation-works/`.

**Question.** One circle: why does one way of moving look like a rubber ball and another like an iron ball?

## Chapters, labs, diagrams

1. How can a circle look heavy? Lab 1 (one circle, how much speed each hit keeps), dg-weigh.
2. The 12 principles, and who came up with them. dg-twelve.
3. Same number of drawings, different movement. Lab 2 (place three drawings of a fall), dg-size, dg-head.
4. Why squash and stretch keep the volume. Lab 3 (area, volume, or neither).
5. Anticipation and exaggeration. dg-antic.
6. Follow through and overlap. Lab 4 (five pieces, each k pictures late).
7. Keyframes and in-betweens. Lab 5 (a cubic Hermite curve between two keys), dg-chain.
8. How many drawings. Lab 6 (ones, twos, threes; no frame-rate slider; nothing moves), dg-hold.
9. Stop motion, hand-drawn, 3D, motion capture. dg-ways.
10. AI in-betweens, December 2026. dg-ai.
11. Make a bouncing ball. dg-sheet, dg-flash.

## Decisions

- **Flicker.** Nothing moves before a press; one lab plays at a time; it stops off screen, in a hidden tab, or when another starts. Every picture is held until the next (no blanking). Only small plain shapes move, on a ground of constant brightness. Under reduced motion the Play button steps by hand. Flicker is explained with a static SVG (dg-flash). `tests/browser.cjs` reads the drawn canvas at every redraw and counts pixels that flash more than three times in a second, with Play pressed again as soon as it ends; the limit is a ninth of the WCAG 2.2 area. Where ch8 links to how-film-editing-works it says that page has a patch that can flicker, off by default.
- **Persistence of vision** gets one paragraph (ch1) that says it is wrong and links to how-film-editing-works#ch1, which owns the question and the search phrase. No alias for it in REGISTRY.json.
- **The list is craft, not law.** Lasseter lists 11 headings (counted in his paper: no solid drawing); the 1981 book, 12.
- **Lab 1** says "like a rubber ball" and "lands and stops", never "gravity looks right", because Vicovaro et al. found that no clip at 9.81 m/s² gave a clear impression of a bounce.
- **Lab 4** is a pure delay, not a spring; resonance#step1 owns damped vibration.
- **Left out for want of a source**: number of drawings in Ponyo, frame count of Toy Story (press figures disagree), Laika figures, how long Prince Achmed took (3 or 5 years), and drawing counts for Princess Iron Fan (the 150,000 drawings in Du 2017 belong to a film that was never finished).

## The page's own settings (marked in the text)

Drop from 1 m, no air, g = 9.8; bounce presets 0.75, 0, 1.1; contact lasts 1/6 s, stretch is half the squash; tail 40 pictures a swing, 28° each way; speeds 0 to 5×; 2,000 working hours a year; one character throughout.

## Sources

| Claim | Source (year) | Read |
|---|---|---|
| Principles named and taught at Disney, late 1920s to late 1930s; Don Graham; 11 headings; bouncing ball exercise; head turn with 0 to 10 in-betweens; zip-off in 3 or 4 frames; strobing and stretch; heavier parts drag; timing scale; spline dips through the floor in Luxo Jr. | Lasseter 1987, https://www.ics.uci.edu/~fowlkes/class/ics162/exercises/lasseter.pdf | in full |
| The twelve, in order; Thomas and Johnston, 1981 | Disney-supplied article 2016, https://abc7news.com/amp/post/the-12-principles-of-animation-as-illustrated-through-disney-and-disney-pixar-films/1437293/ | in full; book not read (said in text) |
| Nine Old Men | https://d23.com/get-to-know-nine-old-men/ | in full |
| Moore and Natwick among those who trained them | Don Hahn interview, waltdisney.org | passage |
| Mildred Rossi: Ink & Paint early 1939, then in-betweening | https://d23.com/wda-drawing-upon-history-a-look-at-the-career-of-mildred-rossi/ | in full |
| Persistence of vision is a myth; short-range apparent motion; Wertheimer 1912, beta against phi | Anderson and Anderson 1993, J. Film and Video 45(1), web archive copy | in full |
| Joint lights: jumble while seated, a person once walking | Galifret 2006, 10.1016/j.crvi.2006.03.008, describing Johansson | passage; second-hand (said in text) |
| 30 people; three bounces with C > 1 seen as self-moving; no clip at 9.81 m/s² clearly a bounce; distance as a possible reason; the disc fell 8.5 cm on the screen, so about 0.13 s at 9.81 m/s², and clips at a quarter or a sixteenth of that did give clear bounces | Vicovaro et al. 2023, 10.1371/journal.pone.0285448 | passages |
| 12 people, error 0.28 against 0.49 (generated data) | Dragicevic et al. 2011, https://cs.au.dk/~elm/pdf/timedistort.pdf | passages |
| Squash and stretch: better prediction, attention not confirmed, chosen almost twice as often | García et al. 2008, 10.1145/1394281.1394301 | abstract |
| Forethought and reaction on a robot, N = 273 | Takayama et al. 2011, 10.1145/1957656.1957674 | abstract |
| Cartoon Animation Filter | Wang et al. 2006, 10.1145/1141911.1142010 | abstract |
| Ones and twos | https://animationpodcast.com/2005/06/04/ones-and-twos/ (2005; itself repeats persistence of vision) | in full |
| 5 to 40 minutes an in-between; 8 professionals, 4.2×, five-minute explanation, little use in industry | Chen and Zwicker, ACCV 2024 (MIBA) | passages |
| Up to 30 people a shot by hand; 30 animators; Woody 712 controls, 212 in the face; first computer feature | Henne et al. 1996, The Making of Toy Story | passages |
| 60 animators, one minute a month, all by hand; Totoro 8 animators, 8 months | NME 2020, quoting Suzuki | in full |
| 4.2 s a week an animator; twos, 12 a second; Becher supervising animator | Post Magazine, Nov/Dec 2024 | in full |
| Reiniger 1926, crew of five, cut paper on stacked levels, oldest surviving | Sergeant 2019 (The Conversation, on Snopes) | in full |
| Wan brothers, dates, division of work, studio named 1957 | Du 2017, 10.1080/17508061.2017.1322783 | passages |
| Where Is Mama: no outlines, layers, special photography, people | Xinmin Weekly, 24 October 2022 (gives 1961 for its showing; other sources say 1960, so the text says "early 1960s") | in full |
| Gollum: body data cleaned, some shots keyframed, face all keyframed | Randall William Cook in Cartoon Brew, 2014 | in full; his account, attributed |
| 83 against 289 minutes, two outside animators, authors at the company | Raël et al. 2026, arXiv 2605.02742 | passages |
| Turning and studio standards | Maejima et al., SIGGRAPH 2026 Talks, 10.1145/3799818.3812070 | abstract |
| Models trained on real footage flatten exaggeration | AniMatrix, arXiv 2605.03652 (May 2026) | abstract |
| Flash limits | WCAG 2.2, https://www.w3.org/TR/WCAG22/ | definition |

## Model checks

Bounce against a step-by-step simulation; rebound ranges of a basketball and a table-tennis ball (rules as quoted in a reference work, used only in the test); all 35,937 settings of lab 2 against their sentence; area and volume by adding strips; the tip against the handle for every delay; the Hermite curve's end speeds by differences, its dip by calculus, and all 121 speed settings against their sentence; 129,600 and 64,800 by hand.

## Graph

New concepts: `twelve-animation-principles`, `timing-and-spacing`, `squash-stretch-volume`, `overlapping-action`, `keyframes-inbetweening`, `animation-frontier`. None of the ids or main aliases is in site-registry.json (checked 2026-12-24). Edges are in REGISTRY.json.

Pages that should link back: how-film-editing-works (ch1, on movement from stills), projectile-circular (step 0, falling), how-threejs-draws-a-scene (ch12, keyframes), resonance (step 1, damped swing against a drawn delay), how-perspective-works (ch9, size), how-pixels-reach-a-screen (ch9, blur and stretch).

## Status 2026-12-24 (writer)

Written, built and tested in a clone of the registry branch rel23; not registered (page.json has no "status").

- `build-pages.cjs --check`: OK, outputs match the sources.
- `tests/models.cjs`: 1584/1584 checks passed.
- `tests/browser.cjs` (zh and en; 1280, 390, 320 px; reduced motion at 390): 570/570 checks passed.
- `tests/canvas-text-overlap.cjs --sweep`: PASS, 920 canvas states.
- Flicker, the largest area found: 1,540 px (lab 1, the last quick bounces of the 0.75 ball, 1280 px wide), against 21,824 px in WCAG 2.2; most settings 0 to 512 px. Measured at 60 redraws a second in headless Chromium, on eleven settings of the five moving labs at two widths, not on every slider position.

For the reviewer: labs 1 and 4 first (4 is the tail, the brief's lab 3). Read only as abstracts: García 2008, Takayama 2011, Wang 2006, Maejima 2026, AniMatrix 2026.

## Status 2026-12-24 (reviewer)

Verdict: READY (draft, not registered). Built and tested in a clone of the registrar's main (8eac1d4a6), which contains rel23.

Corrected in both languages: the 2023 study (its fall was 8.5 cm on the screen; the lab's "real time" is not the study's real gravity); apparent motion named, beta against phi (as Anderson and Anderson describe Wertheimer); Moore was not older than all of the Nine, so "colleagues who had trained some of them"; the zip-off is from a short Lasseter helped to animate; the 2026 timing study covers about 70 seconds of animation; Maejima propose a method; AniMatrix speaks of a physics prior, not of training on real footage, and its authors build such a model. Chinese only: "3.5 倍" and "4.2 倍" are ratios of speed, not "faster by". Figure 6 now crowds the drawings at both ends, as its caption says.

Flicker, measured again with a separate meter on a stepped clock (201 settings of labs 1 to 5 at 60 redraws a second, a third of them again at 120; Play pressed again at every end; 320, 390 and 1280 px; the page has only a dark theme). Area that flashes more than three times in a second, largest value per lab: lab 1, 1,766 px (speed kept 80%); lab 2, 512 px; lab 3, 0; lab 4, 109 px; lab 5, 1,368 px. WCAG 2.3.1 allows 21,824 px. tests/browser.cjs now also measures 320 px and the worst setting of lab 1.

The patch on how-film-editing-works#ch2 (linked from ch8): 48 x 48 px (32 x 32 at 320 px); 2 flashes a second, or half the screen's redraw rate (about 30 at 60 Hz); luminance 0.195 to 0.246, a step of 0.052 where WCAG counts from 0.10. Two presses are needed, the warning stands above it, it stops after 8 seconds, and it is disabled under reduced motion. Within the limits, so the link stays.

Not verified: full texts of García 2008, Takayama 2011, Wang 2006, Maejima 2026 and AniMatrix 2026; the 273 viewers in Takayama 2011; Du 2017 and the Moore and Natwick interview were not opened again.

Verified-By: Claude Code (claude-opus-5-6), a separate session from the writer: independent review of claims, sources, models, flicker, both languages, graph names, browser tests and screenshots

# How film editing works (蒙太奇是什么：剪辑为什么看着不跳)

Question: the whole picture changes in an instant; why do viewers so often not notice?
Answer: they follow people and what those people do, not the picture. `arts/film` is a NEW subtopic: pages.config.js needs `{ id: "film", name: { zh: "电影", en: "Film" } }` under "arts".

## Chapters and labs

1 still pictures seem to move (lab 1: stepping dot) · 2 why no flicker (lab 2: flashes per picture, guarded patch) · 3 types of cuts (lab 3: order and length of three shots) ·
4 the 180-degree rule (lab 4: camera map) · 5 match on action (lab 5: slip in frames) · 6 where people look · 7 cuts you miss (lab 6: count cuts in the page's own 16-shot film) ·
8 montage and Kuleshov (goes back to lab 3) · 9 shot length (lab 7: lognormal by period) · 10 frontier · 11 count a scene. Eleven static diagrams from tools/diagrams.cjs.

## Decisions

- Titles: from keywords-261223. "Types of cuts" is chapter 3; "Kuleshov" and "montage" are chapter 8.
- Left out for want of an opened source: the 30-degree rule, Anderson and Anderson 1993, Levin and Simons 1997 itself, Smith and Santacreu 2016, Magliano and Zacks 2011, how viewers take vertical framing, any claim that fast cutting harms attention.
- The brief's "ever shorter for a hundred years" is wrong as stated: shots got longer with sound. The chapter says so.
- `how-a-camera-makes-a-picture` (shutter, motion blur) is a draft, so it is named in plain text. When it is live, link chapter 1 to its chapter 4.
- Blinking patch: a square of 48 px or a tenth of the window, whichever is smaller; two greys with relative luminance 0.195 and 0.246 (difference 0.05, half of the 10% that WCAG calls a flash); it rests at their mean, inside a darker frame. Off at load; needs the warning's own button, then a start button; Stop or Esc;
  ends after 8 s, when off screen, tab hidden, or another lab plays; cannot run under reduced motion, where a sentence explains it. Two speeds only: 2 blinks a second, and one change per redraw (30 on a 60 Hz screen).
- The drawn films cut at most twice a second (shortest settable shot 0.5 s; shortest in lab 6 is 1.4 s), between similarly dark pictures.
- Reduced motion: every Play button becomes "next still"; counting is off and the film names each cut instead.

## Settings that are mine

Light and dark halves equal in lab 2; the reading rules and default lengths in lab 3; camera distance and the "one behind the other" band in lab 4; the arm (still 1 s, then 100 degrees in 1.2 s, eased) in lab 5;
the film and the 0.15 to 1.5 s scoring window in lab 6; the fixed seed of the one-minute strip in lab 7; dots in Figure 6.

## Sources (claim → URL → what was read)

| Claim | Source | Read |
|---|---|---|
| Persistence does not explain motion; Wertheimer 30/60/200 ms; 24 pictures lit two or three times; Porter 1902 logarithm; later work on sampled motion | Galifret 2006, https://comptes-rendus.academie-sciences.fr/biologies/item/10.1016/j.crvi.2006.03.008.pdf | first half; Wertheimer and Porter second-hand from it |
| Fusion limits 50 to 90 a second, artefacts above 500 | Davis et al. 2015, https://www.nature.com/articles/srep07861 | abstract |
| Flash thresholds | WCAG 2.2, https://www.w3.org/TR/WCAG22/ | definition in full |
| About 99% of recent transitions are cuts; causes suggested | Cutting et al. 2011, https://pmc.ncbi.nlm.nih.gov/articles/PMC3485803/ | text; it takes the 99% from another paper by the same group |
| Establishing shot, shot/reverse, cross-cutting, jump cuts and the New Wave, montage in the Soviet sense | Yale Film Analysis Guide, https://filmanalysis.yale.edu/editing/ | page |
| Four kinds of cut; 7 viewers, 7 clips of 5 min; 15.8%, 9.4, 25.1, 32.4, 10.9%; blinks 1.2%; 489 ms; "<5%" when told | Smith and Henderson 2008, https://bop.unibe.ch/JEMR/article/download/2264/3460/8488 | text; "<5%" is their report of Levin and Simons 1997. Tests: within-scene and action cuts missed more than scene changes and eyeline matches; no reliable difference inside either pair; kinds counted only for cuts to medium shots or closer |
| Continuity put together in the late 1910s; Shop 2 shots, You've Got Mail 41; intensified continuity | Bordwell 2007, https://www.davidbordwell.net/blog/2007/05/27/intensified-continuity-revisited/ | text |
| Inexperienced viewers, 20, familiar activity | Schwan and Ildirar 2010, https://doi.org/10.1177/0956797610372632 | abstract and press release |
| 180-degree tests: 35 and 62 people, then 61 of 92 (the other 31 saw no violation); medians 42/8% and 8.3/6.3%, mean 51.9%; 12 acted comedy sketches, 30 s on average | Kachkovski et al. 2019, https://pure.hud.ac.uk/ws/files/16045791/Kachkovski_17_180Rule_OA.pdf | text |
| Ozu: multiples of 45 degrees, mostly 90 or 180, low camera; knew the Hollywood system; same direction | BFI, https://www.bfi.org.uk/sight-and-sound/ozu-yasujiro-master-time ; Bordwell, https://www.davidbordwell.net/blog/category/directors-ozu-yasujiro/page/3/ | text / excerpts |
| Up to 0.5 s repeated or omitted matters little | Zhu, Simons, Ding and Levin 2025, https://doi.org/10.1037/aca0000753 | full abstract, from the OpenAlex record of the DOI; the paper itself is closed |
| Pause/burst/pause; clear shots against flurries | Bordwell 2008, https://www.davidbordwell.net/blog/2008/12/28/a-glance-at-blows/ | text |
| 7, 13, 18, 62 frames | Bordwell 2011, https://www.davidbordwell.net/blog/2011/01/14/planet-hong-kong-the-dragon-dances/ | passage |
| 42 viewers, 26 videos, motion best predictor, clustering in first 533 ms, centre at 333 ms | Mital et al. 2011, https://homepages.inf.ed.ac.uk/rhill2/pubs/Mital_(2011)_Clustering_of_gaze_during_dynamic_scene_viewing.pdf | parts |
| "Attentional synchrony", faces | Smith's guest post, https://www.davidbordwell.net/blog/2011/02/14/watching-you-watch-there-will-be-blood/ | text |
| Task loosens it | Smith and Mital 2013, https://doi.org/10.1167/13.8.16 | abstract |
| Actor swapped across a cut, 33% of 40; door, 7 of 15 | Simons and Levin 1998, https://gwern.net/doc/psychology/cognitive-bias/illusion-of-depth/1998-simons.pdf | text; the 33% is its report of the 1997 paper |
| Kuleshov legend; 1992 repeat and its weakness | Calbi et al. 2017, https://www.frontiersin.org/articles/10.3389/fpsyg.2017.01684/full | parts; 1992 second-hand |
| 36 people, 24 sequences, "some sort of Kuleshov effect" | Barratt et al. 2016, https://doi.org/10.1177/0301006616638595 | abstract |
| First-time viewers 0 linked, 55% sad, none hungry; electricity poles, 1918 | Ildirar and Ewing 2018, https://ueaeprints.uea.ac.uk/id/document/30463 | manuscript |
| Metric montage | Eisenstein 1929, https://www.torch.ox.ac.uk/sitefiles/eisenstein-the-fourth-dimenson-in-cinema.pdf | parts, in translation |
| 7.5, 10.5, 7.0, 4.3 s; 210 films, ten per fifth year; dissolves, fades and wipes count as ends of shots too | Cutting 2016, "The evolution of pace in popular movies", https://pmc.ncbi.nlm.nih.gov/articles/PMC5256470/ | the passages themselves, in the saved page |
| 4.8 → 10.8 s with sound; France 13, US 8.7 | O'Brien 2005, https://cinemetrics.uchicago.edu/article/27adf18a-21ad-442b-b186-0c7f3b8cb2d1 | text, quoting Salt |
| Lognormal, median/mean 0.620 over 1,520 sound films, 0.711 over 186 silent ones, half fit | Salt, https://cinemetrics.uchicago.edu/article/616e7ecc-7915-4768-b84d-7dec79aa77c2 | text |
| 853 short videos, 39.5 s, 2.59 s; the four sets in Figure 10 | AutoShot 2023, https://openaccess.thecvf.com/content/CVPR2023W/NAS/papers/Zhu_AutoShot_A_Short_Video_Dataset_and_State-of-the-Art_Shot_Boundary_Detection_CVPRW_2023_paper.pdf | passages, table 1 of the supplement |
| Headset: 49 people, kinds of cut equally understood, misaligned targets | Serrano et al. 2017, https://webdiis.unizar.es/~aserrano/docs/Serrano_SIGG2017_VR-cine.pdf | abstract and passages |

## Model checks (tests/models.cjs)

- Pictures per redraw against exact integer arithmetic (4 screens × 59 rates). Flash rates against the published 48 and 72.
- Camera map: screen places recomputed from bearings; which side from the sign of the camera's position; 72 angles.
- Arm: the jump recomputed by adding up its speed. Scoring: worked cases, and in the browser presses sent 0.4 s late are read back.
- Shot lengths: area, mean and share under 2 s by numerical integration; Salt's pair (0.83 with spread/mean 1) and ratio 0.62.

## Graph (for the registrar)

Seven concepts (six plus the frontier), ten edges in REGISTRY.json. Reasons: sampling and motion-blur > apparent-motion-flicker (ch1); working-memory-attention > edit-change-blindness (ch7); the rest inside the essay.
`motion-blur` stays with how-pixels-reach-a-screen; no alias here repeats it.
Pages that could link back: how-pixels-reach-a-screen (ch9), sampling (step 7), memory-attention (step 0), signal-detection (step 3), how-perspective-works (ch6), what-switching-tasks-costs (ch8).

## Status 2026-12-24 (writer)

Built in a clone of reg-repo (the old registry in `repo` lacks newer pages). Final build:

- `OK arts/film/how-film-editing-works: outputs match the sources`
- `2128/2128 checks passed` (tests/models.cjs)
- `474/474 browser checks passed` (tests/browser.cjs)
- `PASS: 868 canvas states across 1 pages × 1280/390/320 × zh/en (with slider/button sweep) have no colliding or clipped text`

Every lab and diagram was looked at in screenshots at 320 px in both languages, and the film shot by shot. Not tested: real phones, a 120 Hz screen, the patch on a real display (headless browser only).
Not registered, not committed. Waiting for review.

## Status 2026-12-24 (reviewer)

Verdict: READY for registration. Read cold in zh, then en, before this file. Sources saved and searched for each cited figure.

- Corrected: ch4 third test (61 people and pairs of different sketches, not 92 people and two versions; medians named); ch5 rewritten from the full abstract; ch6 "of the features measured", and the task experiment as its abstract has it; ch7 the four kinds of cut fall into two groups, not a ranking of four; ch9 silent films have their own ratio (0.71), a wrong "most shots are short" message, "later 1930s", no claim that nobody has counted; ch2 no longer says that early projectors ran at 24 pictures a second (many silent films ran slower, with more flashes for each picture; seen only in search extracts, so left out); second-hand figures named where they are used; titles of linked pages.
- Patch: luminance step cut from 0.077 to 0.052, size tied to the window, Esc added, two loops after a quick stop and start fixed. In fast mode it passes WCAG 2.3.1 by size and by luminance, not by rate. Measured as rendered in tests/browser.cjs.
- Seven labs stay. Each answers its chapter's question by hand; lab 2 is the weakest (a drawing and one multiplication) but separates pictures from flashes, and chapter 8 depends on lab 3.
- Re-derived with a separate script: cadence, flash rates, sides of the axis, arm jumps, film length, medians and shares under 2 s.

- `OK arts/film/how-film-editing-works: outputs match the sources` (scratch clone of reg-repo with the film subtopic added)
- `2133/2133 checks passed`; `490/490 browser checks passed`; `PASS: 868 canvas states across 1 pages × 1280/390/320 × zh/en (with slider/button sweep) have no colliding or clipped text`
- `patch rendered at 1280: 48 x 48 px, luminance change 0.0516, 60 changes in 60 frames in 1 s` (30 blinks a second); 39 px at 390, 32 px at 320
- Not verified: Levin and Simons 1997, Prince and Hensley 1992, Wertheimer and Porter in the original (second-hand, and said so); the papers by Zhu and others (its OSF page holds only materials) and by Smith and Mital beyond their abstracts; the patch on a real display, a 120 Hz screen and real phones.

Verified-By: Claude Code (claude-opus-5-6), separate session, independent review of text, sources, models, the blinking patch as rendered, and labs at 320 px in zh and en

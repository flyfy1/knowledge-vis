# BRIEF · arts/visual/how-perspective-works

一张平的画，为什么看着有远近？ / How Does Perspective Work? Brief: L5 in gap-directions-261210.md, rules in kg-1222/WRITER.md.
Written by Claude Code (claude-opus-5-6). Sources were opened while writing; the log is below.

Question: how does a flat picture hold distance? Answer: it records where light on its way to one eye crosses a pane of glass, so
twice as far is half the size and parallel lines run to the point that marks their shared direction. One mature method among several.

## For the registrar

- **New subtopic** under `arts`: id `visual`, suggested zh `绘画与图像`, en `Pictures & Drawing`. Stage `senior`.
- `page.json` has no category, subtopic, stage, path, tags or status; take them from REGISTRY.json. `tests/models.cjs` asserts that
  `status` is absent: flip that check at registration.
- 6 concepts plus the frontier. Ids and aliases checked against site-registry.json, atlas/graph/aliases.json and atlas/data.js. 空气透视 / aerial perspective,
  透视投影矩阵, 焦距 / focal length and 相机 / camera already belong to other concepts, so they are not claimed here.
- `why-children-draw-that-way` was not live, so it is neither linked nor proposed.

### Proposed edges (from > to : type)

| Edge | Type | Chapter that justifies it |
|---|---|---|
| similarity-scaling > picture-plane-projection | foundation | ch1: similar triangles give the division |
| pinhole-ratio > picture-plane-projection | foundation | ch1: the same triangles, upright |
| picture-plane-projection > vanishing-point-horizon | foundation | ch2: the limit of the division |
| vanishing-point-horizon > one-two-three-point-perspective | foundation | ch3 |
| picture-plane-projection > parallel-projection-scroll | contrast | ch5: fixed eye against moving viewer |
| three-views > parallel-projection-scroll | application | ch5: drawings that can be measured |
| picture-plane-projection > camera-distance-perspective | foundation | ch6: focal length cancels |
| convex-lens > camera-distance-perspective | application | ch6: focal length, and where the pinhole model stops |
| picture-plane-projection > size-constancy-anamorphosis | foundation | ch9: chapter 1 run backwards |
| vanishing-point-horizon > picture-to-3d-frontier | application | ch10: checking generated images |

Page slugs for two of these ids: `pinhole-ratio` is on pinhole-camera, `convex-lens` is on lens.

### Pages that should link back here

- pinhole-camera (step 2, image size) → #ch1
- similarity-scaling (step 2) → #ch1
- linear-transform (step 0, what a matrix keeps) → #ch4
- how-threejs-draws-a-scene (ch4, perspective division) → #ch2
- three-views (step 2) → #ch5
- why-the-sky-is-blue (ch6, distant hills) → #ch8

## Labs and models (models.js, checked by tests/models.cjs)

| Ch | Lab | Model | Independent check |
|---|---|---|---|
| 1, 2 | Window | position = eye-to-picture distance × offset ÷ depth | ray meets plane, by dot products in world coordinates |
| 3 | Box | rotated cube, then the same division | cube rebuilt with a tilted camera; far points on a parallel line; picture centre is the orthocentre |
| 4 | Two floors | true floor against a fixed two-thirds ratio | Alberti's side construction; collinear corners; cross-ratio; strips summed one by one |
| 5 | Scroll | one viewpoint against oblique parallel drawing | house corners by rays; sight lines agree from the middle |
| 6, 7 | Camera | pinhole with a 36 × 24 mm sensor | rays; published angles of view; distance × tan(half angle) constant |
| 9 | Chalk | eye through an upright square to the ground | rays to the ground plane, then to a second eye |

Also checked: selfie ratio against the paper's 30%, 29% and 7%; ball at 45° by tracing its cone; two-eye angle from the two sight lines.
Ten diagrams from tools/diagrams.cjs, all original. No artwork or photo is copied or embedded.

## Inputs chosen, not sourced

Post heights and spacing; box size and distance; eye 3 high and 4 from the picture (picked so that the first two rows agree with
two-thirds); houses on the scroll, 40 cm viewing distance, 1 cm to 50 cm; friend 1.7 m, cottage 4 m, 20 m behind, camera at 0.85 m;
hills at 0.8, 4, 8 km; frame 1 m, eye 1.6 m, 2.5 m away; eyes 6.3 cm apart ("about 6 cm" in the text): the adult average in Dodgson 2004 is about 63 mm, taken from later papers that quote it.

## Source log

| Claim | Opened |
|---|---|
| ch1 open window; ch2 heads level, feet at knees; ch4 two-thirds shortcut criticised, diagonal test | https://it.wikisource.org/wiki/Della_pittura_(Alberti)/Libro_primo ; English excerpt https://www.oneonta.edu/faculty/farberas/arth/arth213/alberti_on_painting.html |
| ch1 Alberti 1435, Brunelleschi about 1415–1420 | https://en.wikipedia.org/wiki/Linear_perspective |
| ch1 peephole and mirror, panels lost, later biography | https://en.wikipedia.org/wiki/Filippo_Brunelleschi |
| ch1 Leonardo, pane of glass; ch8 his rules for air | https://www.gutenberg.org/cache/epub/5000/pg5000.txt |
| ch2 gauge 1.435 m | https://en.wikipedia.org/wiki/Standard_gauge |
| ch5 scroll 24.8 × 528 cm | https://www.dpm.org.cn/collection/paint/228226.html |
| ch5 handscroll viewing; mixed projection in the Qingming scroll | https://en.wikipedia.org/wiki/Handscroll ; https://en.wikipedia.org/wiki/Axonometric_projection |
| ch5 Zong Bing | zh.wikisource 《歷代名畫記》卷第六; dates https://en.wikipedia.org/wiki/Zong_Bing |
| ch5 Shen Kuo on Li Cheng | zh.wikisource 《夢溪筆談/卷17》 |
| ch5 Guo Xi, three distances, a mountain changes with each step; ch8 mist | zh.wikisource 《林泉高致集》 |
| ch5 roofless interiors, icons, uki-e about 1739 | https://en.wikipedia.org/wiki/Yamato-e ; https://en.wikipedia.org/wiki/Reverse_perspective ; https://en.wikipedia.org/wiki/Uki-e |
| ch6 36 × 24 mm; angles of view | https://en.wikipedia.org/wiki/35_mm_format ; https://en.wikipedia.org/wiki/Angle_of_view |
| ch6 selfie, 12 in and 5 ft; letters followed | https://pmc.ncbi.nlm.nih.gov/articles/PMC5876805/ |
| ch6 people do not adjust viewing distance (2012) | https://pubmed.ncbi.nlm.nih.gov/22637709/ (abstract) |
| ch7 Vertigo, Irmin Roberts | https://en.wikipedia.org/wiki/Dolly_zoom |
| ch8 2% contrast, 3.912 | https://en.wikipedia.org/wiki/Visibility |
| ch8 moving shadows (1997) | https://pubmed.ncbi.nlm.nih.gov/9274752/ (abstract) |
| ch9 Ponzo, both accounts | https://en.wikipedia.org/wiki/Ponzo_illusion ; https://pubmed.ncbi.nlm.nih.gov/11304020/ (abstract) |
| ch9 Ames room, patent filed 1940 | https://en.wikipedia.org/wiki/Ames_room |
| ch9 Holbein 1533, viewed from close to the right | https://www.nationalgallery.org.uk/paintings/hans-holbein-the-younger-the-ambassadors |
| ch9 slant is discounted (2005) | https://pubmed.ncbi.nlm.nih.gov/16172600/ (abstract) |
| ch10, abstracts only | arXiv 2003.08934, 2308.04079, 2503.11651, 2410.02073, 2206.14617, 2311.17138, 2512.07504 (https://arxiv.org/abs/…) |

## Reviewer: check these first

- ch5: paraphrases of Zong Bing, Shen Kuo and Guo Xi are the writer's own; Zong Bing is presented as size and distance, not
  vanishing points. "Some passages parallel, some converge" for the Qingming scroll rests on Wikipedia only.
- ch6 selfie: resolved in review, see below.
- ch7: why the dolly zoom unsettles is marked as the writer's own explanation. The Roberts credit rests on Wikipedia.
- ch8: "a picture looks deeper with one eye shut" is hedged; sources added in review.
- ch10: "no reason to trust it" on deceptive scenes is marked as inference.
- Lab 4: the slider's 0.67 stands for exactly two-thirds.

## Status 2026-12-23 (writer)

Draft complete in both languages: 11 chapters, 6 labs, 10 diagrams, 51 bound numbers. Not independently reviewed, not registered.

- `node scripts/build-pages.cjs arts/visual/how-perspective-works --check` → outputs match the sources (draft warning expected)
- `tests/models.cjs` → `273/273 model checks passed`
- `tests/browser.cjs --sweep` (port 18950; zh and en at 1280, 390, 320; reduced motion at 1280 en and 390 zh) →
  `271/271 browser checks passed`; canvas sweep `PASS: 1470 canvas states`
- Looked at in screenshots: all diagrams and default labs (desktop en, 390 zh, 320 en); switched lab states on desktop en only.

## Status 2026-12-23 (reviewer)

READY. Reviewed by a Claude Code agent that did not write the essay. Changes, zh and en together:

- ch6 selfie: the writer's 31% used the women's half head length (93.8 mm) and left out the nose protrusion. With Table 1 and 12 in
  counted from the tip of the nose, men 98.7 / (304.8 + 21.1) = 30.3%, women 93.8 / (304.8 + 19.8) = 28.9%, nostrils against tip
  21.1 / 304.8 = 6.9%: the paper prints 30%, 29% and 7%. Counting from the tip is inferred from that match. The 6% at 1.5 m is labelled as
  the page's arithmetic. PubMed lists two linked comments (Sept 2018).
- ch5: Zong Bing, Shen Kuo and Guo Xi checked against the Wikisource texts; the reading of 映 as "through the silk" is marked as one
  reading; 以大观小 is no longer rendered backwards in English; 散点透视 introduced as a modern label (used on the Palace Museum page); the
  switching between parallel and converging drawing is attributed to English Wikipedia; parallel drawing no longer described by what
  it lacks; the two-way exchange now has an example in each direction (Met, "Japonisme", seen through a search result only).
- ch1 distances are straight ahead; Brunelleschi made two panels. ch3 recovering the eye distance needs the picture centre too.
  ch4 zh lab message printed its unit twice. ch7 Roberts was a second-unit cameraman. ch8 sources for one-eyed viewing (abstracts),
  2% called a common convention. ch9 points to ch1. ch10 Farid's three checks confirmed in the paper. ch11 needs a level camera.
- Geometry recomputed with a separate script; 11 switched lab states looked at on phones (zh 390, en 320).

Not verified: Dodgson 2004 itself (63 mm comes from papers quoting it); the Qingming scroll section by section; why the dolly zoom
unsettles (marked as the writer's explanation); full texts of the ch10 papers other than part of Farid's.

Verified-By: Claude Code (claude-opus-5-6, thinking: on, effort unavailable); independent review of facts, models, both languages and phone states

## Status 2026-12-23 (registrar)

Registered as arts/visual (new subtopic 绘画与图像 / Pictures & Drawing), stage senior; the English kicker now uses that name. All 10 proposed
edges added after checking each against its chapter (contrast becomes the atlas type connection). Back-links added on pinhole-camera (step 2),
similarity-scaling (step 3, where the similar triangles are, not step 2), linear-transform (step 0), how-threejs-draws-a-scene (ch4), three-views (step 2)
and why-the-sky-is-blue (ch6).

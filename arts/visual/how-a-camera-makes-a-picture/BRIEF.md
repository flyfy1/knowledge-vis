# BRIEF · arts/visual/how-a-camera-makes-a-picture

相机是怎么拍出一张照片的？ / How Does a Camera Make a Picture? Brief: G25 in gap-directions-261223.md, rules in kg-1222/WRITER.md.
Written by Claude Code (claude-opus-5-6). Sources were opened while writing; the log is below.

Question: how does light become a picture, and what does each setting trade away? Answer: a camera sends light from each point to its own
place and counts it. Aperture and shutter set the count, ISO only how bright it looks, and what isn't counted has to be guessed.

## For the registrar

- `page.json` has **no `status`**; `tests/models.cjs` asserts that. Flip both at registration.
- 6 concepts plus the frontier. Ids and aliases checked against site-registry.json, atlas/graph/aliases.json and atlas/data.js. Already owned
  elsewhere and not claimed here: 相机 / camera, 焦距 / focal length, 运动模糊 / motion blur (screens), shot noise, night mode, lens compression.
- Built in a clone of reg-repo, because how-perspective-works is not in this repo's own registry.

### Proposed edges (from > to : type)

| Edge | Type | Chapter that justifies it |
|---|---|---|
| pinhole-ratio > aperture-depth-of-field | foundation | ch1–3: one spot per point, then a lens |
| convex-lens > aperture-depth-of-field | foundation | ch3: image distance changes with object distance |
| diffraction-limit-rayleigh > aperture-depth-of-field | foundation | ch1, ch3: why neither hole nor aperture can shrink forever |
| aperture-depth-of-field > exposure-stops | foundation | ch7: what the aperture dial costs |
| shutter-motion-blur > exposure-stops | foundation | ch7: what the shutter dial costs |
| iso-gain-noise > exposure-stops | foundation | ch7: what the ISO dial does |
| poisson-process > iso-gain-noise | foundation | ch5: counts vary by √N |
| photoelectric-effect > iso-gain-noise | foundation | ch5: photons free electrons |
| sampling > bayer-demosaicing | foundation | ch8: false colour is aliasing |
| colour-constancy > bayer-demosaicing | contrast | ch8: the eye does it unasked, the camera must estimate |
| shot-noise-frame-stacking > computational-photography | foundation | ch9: a burst adds photons |
| camera-distance-perspective > aperture-depth-of-field | contrast | ch2: distance sets perspective, the opening sets blur |
| generation-as-sampling > photography-frontier | application | ch10: detail from other pictures |

### Pages that should link back here

- pinhole-camera (step 3, hole size) → #ch1
- lens (camera use) → #ch3
- eye-vision (step 4, pupil and depth of field) → #ch3
- inside-a-phone (camera section) → #ch9
- how-perspective-works (ch6) → #ch2
- what-colour-is (ch6, white balance) → #ch8

## Labs and models (models.js, checked by tests/models.cjs)

| Ch | Lab | Model | Independent check |
|---|---|---|---|
| 1 | Pinhole | hole + 2λr ÷ hole | minimum found by scanning diameters |
| 3 | Six lanterns | thin lens; disc = opening × miss ÷ image distance | two edge rays traced; Zeiss's printed table (25 values); its 3.5 m example |
| 5 | Pixels | same Poisson photons in 1, 4 or 16 parts | simulated counts, mean and variance |
| 6 | ISO | Poisson photons + read noise fitted to one camera | Martinec's measured 4.8, 13.4 and 26.2 raw units; 24 and 4.2 electrons; about 11.7 stops |
| 7 | Three dials | ch3 + ch4 + ch6 in whole stops | light as time ÷ f-number²; sunny 16 |
| 8 | Mosaic | Bayer pattern; averaging or Malvar–He–Cutler | sloping fields rebuilt exactly; ordering of the methods |

Also checked: OpenStax image distances; blur conserves light; tungsten white against a matrix rebuilt from the sRGB primaries.
Eleven diagrams from tools/diagrams.cjs and every sample picture are original. No photo is embedded; the reader's camera is never opened.

## Inputs chosen, not sourced

Scenes, distances and sizes; walker at 5 m, lantern 1.5 m, houses 40 m; pinhole box 100 mm and screen 90 mm; green light 550 nm;
3 electrons of read noise in lab 5; lamp brightness 1.25 × white; white 90% and black 3% in ch9; test card; burst of 8 at 3 stops under;
f/1.8 at 2 m in ch9; the three layers in ch10; starting settings in ch11 (1/500 s, f/8). Limit for sharp: 1/1500 of the diagonal (Zeiss). Walking speed 1.4 m/s; grey card at 12.7% of full.

## Source log

| Claim | Opened |
|---|---|
| ch1 Mozi, feet and head | https://zh.wikisource.org/wiki/墨子/經說下 |
| ch1 best hole, two criteria | https://nvlpubs.nist.gov/nistpubs/jres/104/5/j45mie.pdf |
| ch1 Niépce 1827, several days | https://www.hrc.utexas.edu/niepce-heliograph/ |
| ch2 image distances, thin lens | https://openstax.org/books/university-physics-volume-3/pages/2-4-thin-lenses ; …/2-6-the-camera |
| ch2 T-number (secondary) | https://en.wikipedia.org/wiki/F-number |
| ch2 distance, not lens | the live page how-perspective-works#ch6 |
| ch3 1/1500, print and viewing distance, 1/3000, table, 3.5 m, diffraction in µm ≈ f-number (also ch5) | https://lenspire.zeiss.com/photo/app/uploads/2018/02/cln35_en_web_special_bokeh.pdf |
| ch3 formulas | the Zeiss article above; checked against its printed table (page 18, 0.03 mm, i.e. diagonal/1500) and by tracing rays |
| ch4 Boulevard du Temple: exposure times differ | https://smarthistory.org/daguerre-paris-boulevard ; Smithsonian magazine and History.com (all seen as search extracts only; pages refused the request) |
| ch4 hand-held rule, equivalent focal length, stabilisation | https://www.adorama.com/alc/how-effective-is-optical-image-stabilization |
| ch4 rolling shutter | https://whitepapers.axis.com/global-shutter-vs-rolling-shutter |
| ch4 outdoor walking speed, usual pace 1.31 m/s, 35 studies | https://pubmed.ncbi.nlm.nih.gov/33030707/ (abstract, seen as a search extract) |
| ch5 same shot noise for all cameras | https://www.emva.org/wp-content/uploads/EMVA1288Linear_4.0Release.pdf |
| ch5 photon noise per area; ch6 all sensor data and advice | https://homes.psd.uchicago.edu/~ejmartin/pix/20d/tests/noise/index.html ; noise-p2.html ; noise-p3.html ; noise-p3a.html |
| ch6 year of that camera | https://www.dxomark.com/Cameras/Canon/EOS-1D-Mark-III |
| ch6 pixels with two gains | https://www.photonstophotos.net/Aptina/DR-Pix_WhitePaper.pdf |
| ch6 intrinsic sensitivity can't change | https://www.dxomark.com/glossary/iso-speed/ |
| ch7 sunny 16; heavy overcast 3 stops down | Kodak data sheet E-28, https://125px.com/docs/unsorted/kodak/e28.pdf |
| ch7, ch9 lamplit home, EV 5 to 7 (secondary) | https://en.wikipedia.org/wiki/Exposure_value ; EV 6 is about 160 lux, plausible for a lit room |
| ch7 metering to a middle tone, white and black horse (secondary) | https://en.wikipedia.org/wiki/Exposure_compensation |
| ch8 Bayer patent | https://patents.google.com/patent/US3971065A/en |
| ch8 better filter, 5.5 dB | https://www.cs.toronto.edu/~lindell/teaching/2529/reading/Demosaicing_ICASSP04.pdf |
| ch8 low-pass filter | https://www.nikonusa.com/learn-and-explore/c/products-and-innovation/moire-false-color |
| ch8 illuminant A coordinates (secondary); sRGB | https://en.wikipedia.org/wiki/Standard_illuminant ; https://www.w3.org/Graphics/Color/sRGB.html |
| ch9 burst; night; blur | https://people.csail.mit.edu/hasinoff/pubs/HasinoffEtAl16-hdrplus.pdf ; https://arxiv.org/pdf/1910.11336 ; https://arxiv.org/pdf/1806.04171 |
| ch10 Bayard, about 18 October 1840 | https://www.getty.edu/news/hippolyte-bayard-19th-century-selfie-pioneer/ |
| ch10 Reuters' own report, 7 August 2006 | https://nzherald.co.nz/world/reuters-withdraws-all-photos-by-lebanese-freelancer/PGUU2FP7NNGCJ3MN3NMGQX63ZA ; https://pressgazette.co.uk/archive-content/reuters-says-second-lebanon-picture-was-faked/ |
| ch10 moon pictures | https://www.samsungmobilepress.com/feature-stories/how-samsung-galaxy-cameras-combine-super-resolution-technologies-with-ai-technology-to-produce-high-quality-images-of-the-moon |
| ch10 press photo rules, 2027 | https://www.worldpressphoto.org/contest/verification-process/what-counts-as-manipulation |
| ch10 China; EU | https://www.cac.gov.cn/2025-03/14/c_1743654684782215.htm ; https://artificialintelligenceact.eu/article/50/ ; https://lewissilkin.com/insights/2026/07/09/council-of-the-eu-gives-ai-omnibus-final-green-light-102nbb1 ; https://fpf.org/blog/the-ai-act-implementation-timeline-what-changes-under-the-ai-omnibus ; https://cdp.cooley.com/digital-ai-omnibus-delays-key-deadlines-introduces-new-rules/ (EUR-Lex returned an empty page) |
| ch10 C2PA; criticism (abstract) | https://c2pa.org/specifications/specifications/2.2/explainer/Explainer.html ; https://arxiv.org/abs/2604.24890 |
| ch10 refused prize | https://www.eldagsen.com/sony-world-photography-awards-2023/ |
| ch10 four lab cameras (abstracts) | https://arxiv.org/abs/2006.11840 ; 2102.11579 ; 1710.02134 ; 1904.08405 |

## Reviewer: check these first

- ch6: the correction must not become a new half-truth. The gain from high ISO is for one 2007 camera; the text says others differ.
- ch5: "noise depends on total light, not pixel count" ignores fill factor and assumes the same sensor area and lens.
- ch10: the three layers are the writer's own; EU and China dates come from pages opened in December 2026.
- ch11 is practical advice worked out from the models, not taken from a manual.

## Status 2026-12-24 (writer)

Draft complete in both languages: 11 chapters, 6 labs, 11 diagrams, 59 bound numbers. Not independently reviewed, not registered.

- `node scripts/build-pages.cjs arts/visual/how-a-camera-makes-a-picture --check` → outputs match the sources (draft warning expected)
- `tests/models.cjs` → `233/233 model checks passed`
- `tests/browser.cjs --sweep` (port 19027; zh and en at 1280, 390, 320; reduced motion at 1280 en and 390 zh) → `471/471 browser checks passed`; canvas sweep `PASS: 1807 canvas states`
- Looked at in screenshots: every lab at 320 px in zh and en, in its starting state and in nine changed states; all diagrams at 390 en and 320 zh.

## Status 2026-12-24 (reviewer)

Verdict: READY for registration. Reviewed cold in zh, then en; sources opened or, where marked "secondary" or "search extract" in the log above, not.

- Corrected: ch6 noise attributed to the amplifier itself and the circuits after it (was "after the amplifier"), measurements credited to the article's data, a stop at ISO 1600 on that camera, sensors with two gains, "ISO-invariant"; ch5 "same sensor size, same exposure" inside the claim; lab 5 measures a simulated full-frame card (2,400 large pixels) instead of 72; ch4 Daguerre exposure times differ, equivalent focal length, 1.4 m/s is a choice; ch10 Reuters in the agency's own terms, EU grace period in the past tense, visible labels in China, Samsung's conditions; ch11 labelled as derived from the models.
- Re-derived with a separate script: best pinhole, depth of field at f/1.4 and f/8, walker's smear, lab 5 formula, ch6 read noise and signal-to-noise. Zeiss's printed table read from the PDF page: all 25 values match the test.
- `build-pages.cjs --check` → outputs match the sources; `tests/models.cjs` → 251/251; `tests/browser.cjs --sweep` → 479/479, `PASS: 1807 canvas states`.
- Not verified at the source: Daguerre's exposure time, the lamplit-home exposure value, illuminant A coordinates and T-numbers (secondary); official text of Regulation (EU) 2026/1744 (law-firm notes only).

Verified-By: Claude Code (claude-opus-5-6), separate session, independent review of text, sources, models, labs at 320 px in zh and en

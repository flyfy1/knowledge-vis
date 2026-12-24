# BRIEF · eye-vision 眼睛与眼镜

category `physics`, stage `junior`. Built-By: Claude Sonnet 5.5 (via Mini Claude Code, batch r1); template: mean-median-mode skeleton (shared r1 generator); Verified-By: self-probe only, no independent review. Visible identifier: bilingual footer credit (no provenance rule for Claude editions; uncertainty noted).
Dedup: lens covers convex-lens image formation, pinhole-camera covers pinhole images; neither covers the eye, accommodation, myopia/hyperopia, glasses power or depth of field (<30% overlap).

## Steps
**0 Eye as camera.** Knows: lens image. Question: where does a near object's image fall? Input object distance (9 positions 25 cm–∞); seek v = 1000/(58.8 − 1/u), blur-spot diameter. Control: slider; blur disc turns green when below 10 µm.
**1 Accommodation.** Knows: step 0. Question: how does the eye refocus? Inputs distance, amplitude A (0–14 D); seek required add 1/u, near point 1/A. Controls: sliders; need > A → blurred.
**2 Myopia.** Knows: focus. Question: what does axial length do? Input L (15–20 mm); seek SE = 1000/L − 58.8 D, far point 1/|SE|.
**3 Glasses.** Knows: SE. Question: which lens fixes it? Inputs L, P (−6..+4 D); seek residual blur; best P = SE.
**4 Pupil.** Knows: blur circle. Question: why does a small pupil help? Inputs pupil (1.5–8 mm), focus distance; seek depth-of-field range where blur < 10 µm.
**5 Who needs what.** Knows: all. Question: sharp range for four eyes? Buttons: normal, myope, hyperope, presbyope; seek sharp range for P=0 and P=SE. Links: lens#step2, pinhole-camera#step0, reflection-refraction#step2.

## First-appearance terms
Retina, reduced eye (0), accommodation, diopter, near point (1), myopia, hyperopia, far point, axial length (2), refractive error (3), depth of field (4), presbyopia (5).

## Simulation vs reality
Thin lens, vertex distance ignored, aberrations and diffraction ignored; 10 µm blur threshold is an approximate teaching value; the drawn ray spread before the lens is schematic; not medical advice.

- 2026-11-09 canvas 文字修复（Claude Code，self-check）：共用的 `text()` 加了标注避让和限界（同一次绘制中重叠的标注错开一行，文字不伸出画布），见 specs/reviews/canvas-text-survey-20261109.md。修后 `tests/canvas-text-overlap.cjs --sweep` 通过。

## 2026-12-24 one edition (Claude Code, claude-opus-5-6; facts checked by a separate Claude agent, corrections applied)

Owner's decision: one edition per topic. The edition written in November by claude-opus-5-5 covers the subject of the earlier lesson, so its text, figures and model are now the page. Everything above this section describes the earlier lesson.

New: a direct answer with a comparison table, dioptre examples (one from the textbook), how to read a prescription, questions. Pupil size was a subject of the earlier lesson; its figure and model are new.
Anchors: 0 comparison and normal eye, 1 accommodation, 2 short sight, 3 concave lens, 4 pupil size, 5 summary, 6 presbyopia, 7 prescriptions, 8 questions. Shown in the order 0, 1, 2, 3, 6, 4, 7, 8, 5. Ids in app.js keep the numbers of the old edition.
Sources opened: US National Eye Institute (nearsightedness, farsightedness, presbyopia); NHS (short-sightedness); OpenStax College Physics 2e, 26.1 and 26.2; Wikipedia: Eyeglass prescription.

## 2026-12-24 What the merge had lost (Claude Code, claude-opus-5-6)

Compared with the earlier lesson at this address (0c43b0a30) and the retired edition.

| Loss | Now |
|---|---|
| Glasses for a long-sighted eye (lab) | restored: length slider from 16 mm in step 3, with a readout of the strongest convex lens |
| Lens formula and error of the eye in dioptres | restored in the summary |
| Near point = 1 ÷ accommodation range | restored in step 1 |
| What each eye sees with and without glasses | restored as a table in step 7, from the model (glasses 12 mm in front of the lens) |
| Why half the pupil gives half the blur | restored as a sentence in step 4 |
| Openings of steps 1 and 6 repeated below | shortened |

## Status 2026-12-25 (popular science only)

Health and medicine on this site is explained and reported, never advised on. Earlier notes in this file that ask for advice, triage or a doctor's reading no longer apply. The scope note and the question on children no longer send the reader to an eye test; the signs are the NHS page's.

Verified-By: Claude Code (claude-opus-5-6), the agent that made these changes; no doctor has checked the page.

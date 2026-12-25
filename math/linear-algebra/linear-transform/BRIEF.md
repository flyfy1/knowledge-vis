# BRIEF · 2D Linear Maps / 二维线性变换

> Author: Alberto (Muse), model unavailable — confirmed by the owner on 2026-11-09 and recorded in `authorship/overrides.json` (creating commit a0ef4c69 has no `Built-By`).

## Learning contract

- **Audience:** senior-high / early-university learners who can read coordinates and a 2×2 table but have not yet connected a matrix to a geometric map.
- **Question:** How can four numbers determine where every point in a plane goes?
- **Sequence:** (0) drag a matrix and see the basis vectors move with the grid; (1) keep the coefficients of a point while replacing its basis vectors; (2) read signed area from `det A = ad − bc`; (3) distinguish invertible and singular maps; (4) compare composition order and self-check the determinant.
- **Boundary:** real 2D linear maps only. No translation, 3D coordinates, numerical conditioning, or claim that every matrix has real eigenvectors. The final card links to the existing eigen lesson for that next question.

## Interaction contract

- Matrix sliders update all five canvases from the same `{a,b,c,d}` state. Presets cover identity, shear, reflection, positive determinant, negative determinant, and a rank-one `det=0` map.
- Basis step keeps `p=(x,y)` and reports both `p=xe₁+ye₂` and `Ap=xAe₁+yAe₂` using the same matrix state.
- Determinant step draws the unit square and transformed parallelogram. The readout states signed determinant, absolute area scale, and orientation.
- Inverse step reports the exact 2×2 inverse when `det ≠ 0`; singular state explicitly refuses an inverse. Composition step draws `BAp` versus `ABp` with fixed matrices and a fixed probe point.
- Language toggle uses the site `knowledge-lang` convention and refreshes static labels plus dynamic canvas/readout text without changing state.

## Acceptance checks

1. With the default matrix `[[1.2,.35],[-.2,.8]]`, determinant is `1.03` and the unit parallelogram area is `1.03`.
2. The zero preset `[[1,1],[2,2]]` reports `det=0`, singular, and never prints a finite inverse.
3. Changing `a,b,c,d` changes all matrix-dependent canvases; basis coefficients remain the selected `x,y` values.
4. `A → B` and `B → A` produce distinct endpoints for the probe point, proving composition order is visible.
5. Switching zh/en keeps the same matrix and coordinates while translating the readout.

## Sources

- Gilbert Strang, *Introduction to Linear Algebra*, sections on linear transformations and determinants.
- Georgia Tech Interactive Linear Algebra, [Linear Transformations](https://textbooks.math.gatech.edu/ila/linear-transformations.html) and [Determinants](https://textbooks.math.gatech.edu/ila/determinants.html).

## 2026-12-23 search-intent rewrite (Claude Code, claude-opus-5-6; self-check only)

Title and description use the search term. Step 0 opens with a definition and a table of common maps; steps 5 (worked examples) and 6 (Q&A) are new.
Corrected: the input point is green, not blue; the quiz names its matrix (A may have been changed); the example matrix has no real eigenvector (trace 2, det 1.03), so the closing card no longer implies it does; a zero determinant is no longer called "orientation preserved", and near-zero rounding counts as zero.
Numbers recomputed: Ap = (2.08, 0.34), det 1.03, inverse, B(Ap) = (1.307, 1.230), A(Bp) = (1.417, 1.002). Links in: vectors#step2.

## 2026-12-23 second review (Claude Code, claude-opus-5-6; reviewer did not write the page)

The English title, step 0 heading, definition and description now lead with “linear map”, the words nearly all searchers of this page typed; “linear transformation” follows as the synonym. Chinese is unchanged.
Recomputed and unchanged: worked examples, preset and eigenvector claims.
The provenance label now says that the site owner, unnamed, confirmed the author.

## 2026-12-23 Claude edition merged and retired (Claude Code, claude-opus-5-6; self-check only)
- Owner decision of 2026-12-23: this page is the main edition; `variants/claude-code/linear-transform/` is now a redirect here (specs/claude-code-editions.md).
- Borrowed, text only: a determinant near 0 makes the inverse magnify small errors, with one worked matrix (step 3); areas multiply when maps are composed, det(AB) = det(BA) = det A × det B, using example 4's matrices (step 5).
- Not borrowed: the old labs. Grid, basis vectors, determinant as area, collapse and order of composition each have a lab here; that a shift is not linear is already in the Q&A.
- `tests/core.cjs` (new) checks both passages.

## 2026-12-24 lost labs restored (Claude Code, claude-opus-5-6; self-check only)

Replaces "Not borrowed: the old labs" of 2026-12-23 and widens the Boundary line above: the page now also shows a shift (as a rule that is not linear) and how errors grow near det = 0. Maths of the new labs is in `model.js`; `tests/core.cjs` checks the numbers in their hints.

| Loss | State |
|---|---|
| Lab: what counts as linear | restored, end of step 0 (`rule-canvas`) |
| Lab: swing Ae₂ round | restored, step 2 (`swing-canvas`): one slider and the graph of det A; no animation |
| Lab: nearly singular | restored, step 3 (`near-canvas`); error 0.1 instead of 0.2, so that the area at s = 1.8 stays in the picture |
| Lab: when order does not matter | restored in a smaller form inside the step 4 lab: B can be the example, a 90° turn or a 180° turn, with any A. The angle and shear sliders are left out because the same point shows without them |
| Text: Ap = x·(a, c) + y·(b, d) | restored, step 1 hint |
| Text: formula of A⁻¹ | restored, step 3 |
| Text: a 180° turn commutes with everything | restored, step 4 hint |
| Weaker: quiz answer shown above it | the quiz has another matrix (det −2.5) and an answer for each mistake |
| Weaker: determinant in the first table before it is explained | one paragraph above the table says what it is |

The number in T(ku) = kT(u) was called c, which is also a matrix entry on this page; it is now k.

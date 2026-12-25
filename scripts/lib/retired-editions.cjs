'use strict';
/* Retired Claude Code editions: slug -> { old step: step on the page that replaced it }.
 *
 * Read by scripts/retire-edition.cjs, which writes the forwarding page variants/claude-code/<slug>/index.html.
 * The numbers follow the subject of a step, not its number: compare the old headings in git history
 * (git show <retiring commit>^:variants/claude-code/<slug>/i18n.js) with those of the page now.
 * An old step that is not listed has no counterpart: its link opens the top of the page. SAME means that
 * every step kept its number. A retired slug without an entry is an error.
 */
const SAME = 'same';
module.exports = {
  SAME,
  RETIRED: {
    'natural-selection': SAME,
    'resonance': SAME,
    'central-limit-theorem': SAME,
    'exponents-logarithms': SAME,
    'bayes-updating': SAME,
    'activation-energy': { 0: 0, 1: 1, 2: 6, 3: 2, 4: 3, 5: 4, 6: 5 },
    'atmospheric-circulation': { 0: 1, 1: 1, 2: 2, 3: 6, 4: 3, 5: 4 },
    'atomic-structure': { 0: 0, 1: 1, 2: 2, 3: 3, 4: 4, 5: 6 },
    'auction-basics': { 0: 0, 1: 0, 2: 1, 3: 2, 4: 3, 5: 5, 6: 6 },
    'blackbody-radiation': SAME,
    // 0 how fast it falls → the τ = √(L/g) section of step 1; 1 tilt only → 3 (P only); 2 add D → 4;
    // 3 delay → 6 (the real world, trap ①); 4 position → 7 (bring the cart home); 5 motor limit → 6 (trap ③
    // and the bound); 6 wrap-up → 6 (the finale).
    'inverted-pendulum': { 0: 1, 1: 3, 2: 4, 3: 6, 4: 7, 5: 6, 6: 6 },
    'buffer-capacity': { 0: 0, 1: 0, 2: 1, 3: 3, 4: 2, 5: 4 },
    'buoyancy-archimedes': { 0: 0, 1: 2, 2: 1, 3: 3, 4: 4, 5: 6, 6: 5 },
    'carbon-cycle': { 0: 0, 1: 4, 2: 2, 3: 3, 4: 4, 5: 7 },
    'carnot-cycle': { 0: 0, 1: 1, 2: 2, 3: 4, 4: 6, 5: 5 },
    'chemical-equilibrium': { 0: 0, 1: 1, 2: 2, 3: 3, 4: 4, 5: 5 },
    'circle-angles': { 0: 0, 1: 1, 2: 2, 3: 3, 4: 4, 5: 7, 6: 5 },
    'clock-angles': { 0: 0, 1: 1, 2: 2, 3: 3, 4: 4, 5: 5 },
    'combustion-triangle': { 0: 0, 1: 2, 2: 1, 3: 3, 4: 4, 5: 5 },
    'compound-interest': { 0: 0, 1: 2, 2: 1, 3: 3, 4: 4, 5: 5, 6: 6 },
    'conic-sections': { 0: 0, 1: 6, 2: 2, 3: 1, 4: 3, 5: 5 },
    // the merged lesson is this edition's seven steps in their own order, so every number still fits
    'cosmology-expansion': SAME,
    'contour-lines': { 0: 0, 1: 6, 2: 1, 3: 2, 4: 2, 5: 3, 6: 5 },
    'day-night-rotation': { 0: 1, 1: 2, 2: 3, 3: 7, 4: 6, 5: 5 },
    'decision-trees': { 0: 6, 1: 0, 2: 1, 3: 2, 4: 3, 5: 7, 6: 5 },
    density: { 0: 0, 1: 1, 2: 2, 3: 4, 4: 6, 5: 3, 6: 5 },
    'doppler-effect': { 0: 0, 1: 1, 2: 6, 3: 3, 4: 7, 5: 4, 6: 5 },
    enzymes: { 0: 0, 1: 0, 2: 1, 3: 2, 4: 3, 5: 4, 6: 5 },
    'equation-balancing': { 0: 0, 1: 6, 2: 1, 3: 2, 4: 3, 5: 4, 6: 5 },
    'eye-vision': { 0: 0, 1: 1, 2: 2, 3: 3, 4: 6, 5: 5 },
    'food-web': { 0: 0, 1: 6, 2: 1, 3: 3, 4: 2, 5: 4, 6: 5 },
    'frequency-response': { 0: 1, 1: 2, 2: 4, 3: 6, 4: 5, 5: 6 },
    // the merged lesson is this edition's seven steps in their own order, so every number still fits
    'statistical-inference': SAME,
    'frozen-bubble': { 0: 0, 1: 1, 2: 1, 3: 1, 4: 1, 5: 1 },
    'genetics-probability': { 0: 0, 1: 1, 2: 5, 3: 2, 4: 7, 5: 3, 6: 4 },
    'gravitational-lensing': { 0: 0, 1: 1, 2: 2, 3: 3, 4: 4, 5: 5 },
    'interest-rates-bonds': { 0: 0, 1: 1, 2: 2, 3: 3, 4: 4, 5: 4, 6: 5 },
    interference: { 0: 0, 1: 1, 2: 2, 3: 3, 4: 7, 5: 6, 6: 4 },
    'inverse-proportion': { 0: 0, 1: 1, 2: 2, 3: 6, 4: 3, 5: 6, 6: 5 },
    isomers: { 0: 0, 1: 2, 2: 1, 3: 6, 4: 3, 5: 4, 6: 5 },
    kalman: { 0: 0, 1: 1, 2: 2, 3: 3, 4: 5, 5: 7, 6: 6 },
    'kepler-orbits': SAME,
    'latitude-longitude': { 0: 0, 1: 6, 2: 1, 3: 2, 4: 3, 5: 4, 6: 5 },
    lens: SAME,
    'linear-transform': { 0: 0, 1: 1, 2: 1, 3: 2, 4: 3, 5: 4 },
    'logistic-growth': { 0: 0, 1: 1, 2: 2, 3: 6, 4: 3, 5: 7, 6: 4, 7: 5 },
    'magnetic-force': { 0: 0, 1: 6, 2: 1, 3: 2, 4: 3, 5: 7, 6: 5 },
    'markov-chains': { 0: 0, 1: 2, 2: 3, 3: 4, 4: 6, 5: 7, 6: 8 },
    'mass-conservation': SAME,
    meiosis: { 0: 0, 1: 1, 2: 2, 3: 3, 4: 6, 5: 7, 6: 5 },
    'membrane-transport': SAME,
    'molecular-shapes': SAME,
    'molecules-atoms': { 0: 0, 1: 6, 2: 1, 3: 2, 4: 3, 5: 4, 6: 5 },
    'moon-phases': { 0: 0, 1: 1, 2: 2, 3: 6, 4: 3, 5: 5, 6: 9 },
    'patterns-sequences': { 0: 0, 1: 1, 2: 2, 3: 3, 4: 6, 5: 4, 6: 5 },
    'periodic-trends': { 0: 0, 1: 2, 2: 6, 3: 3, 4: 4, 5: 5 },
    'photoelectric-effect': { 0: 0, 1: 1, 2: 3, 3: 2, 4: 4, 5: 5 },
    'plate-tectonics': { 0: 3, 1: 1, 2: 1, 3: 3, 4: 2, 5: 3 },
    'poisson-process': { 0: 0, 1: 2, 2: 1, 3: 3, 4: 7, 5: 4, 6: 5 },
    'polygon-angles': { 0: 0, 1: 6, 2: 2, 3: 3, 4: 4, 5: 7, 6: 9 },
    'reflection-refraction': { 0: 0, 1: 1, 2: 2, 3: 3, 4: 5, 5: 4 },
    relativity: { 0: 0, 1: 1, 2: 2, 3: 3, 4: 6, 5: 4, 6: 5, 7: 7 },
    sampling: SAME,
    'seasons-orbit': SAME,
    'seismic-waves': { 0: 0, 1: 1, 2: 2, 3: 3, 4: 6, 5: 7, 6: 8 },
    'solid-geometry': { 0: 0, 1: 2, 2: 3, 4: 4, 5: 4, 6: 5 },
    'sound-waves': { 0: 0, 1: 5, 2: 1, 3: 7, 4: 3, 5: 4, 6: 6 },
    'standing-wave': SAME,
    'taylor-series': { 0: 7, 1: 3, 2: 0, 3: 6, 4: 2, 5: 4, 6: 9 },
    'titration-curves': { 0: 0, 1: 1, 2: 2, 3: 6, 4: 3, 5: 5 },
    trigonometry: { 0: 8, 1: 1, 2: 2, 3: 4, 4: 9, 5: 5, 6: 6, 7: 7 },
    'velocity-vt': { 0: 7, 1: 0, 2: 1, 3: 6, 4: 2, 5: 3, 6: 4, 7: 5 },
    'water-cycle': { 0: 6, 1: 0, 2: 1, 3: 2, 4: 3, 5: 4, 6: 8 },
  },
};

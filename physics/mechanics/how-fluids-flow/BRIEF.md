# BRIEF: how-fluids-flow

Question: why does water run smoothly and then suddenly break up?
Answer: inertia and viscosity compete, and the Reynolds number says which is ahead. Bernoulli's principle is a separate statement, true along one streamline under four conditions, and most popular demonstrations break one of them.

## Chapters
1 viscosity (lab: four fluids on one clock) · 2 continuity · 3 Bernoulli with its conditions (lab: narrow pipe) · 4 three misuses: equal transit time, paper, shower curtain · 5 Poiseuille · 6 Reynolds number (lab: pipe friction) · 7 vortex shedding (lab: live flow solver) · 8 drag and falling (lab) · 9 boundary layer, golf ball, ships (lab) · 10 turbulence, known and unknown, the prize problem (December 2026) · 11 at home.
Six labs, nine diagrams.

## For the registrar
- Directory physics/mechanics: an existing subtopic, stage senior. Titles follow keywords-261223/REPORT.md.
- `why-planes-fly` and `how-ocean-currents-work` are live but not registered in this clone, so chapters 4, 9 and 10 link to them with raw relative links and the build warns three times. Change them to `[[...]]` once the clone has them.
- why-planes-fly owns lift, the equal-time story, flow separation and stall; this page states the equal-time error in one paragraph and links there.
- page.json has no status, and tests/models.cjs asserts that; flip the check at registration.
- Six concepts plus the frontier one. Ids and aliases were compared with the clone's and the live site-registry.json: no clash.

### Proposed edges (from > to : type)

| Edge | Type | Chapter |
|---|---|---|
| viscosity-shear-stress > hagen-poiseuille-law | foundation | ch1, ch5 |
| viscosity-shear-stress > reynolds-number | foundation | ch1, ch6: kinematic viscosity |
| reynolds-number > vortex-shedding | foundation | ch7 |
| reynolds-number > boundary-layer-drag | foundation | ch8, ch9 |
| viscosity-shear-stress > boundary-layer-drag | foundation | ch9 |
| bernoulli-principle > boundary-layer-drag | foundation | ch9: the flow outside the layer |
| boundary-layer-drag > stall-angle-of-attack | foundation | ch9: separation |
| bernoulli-principle > lift-momentum-pressure | foundation | ch4 |
| reynolds-number > turbulence-navier-stokes-frontier | foundation | ch10 |

### Pages that should link back here
- why-planes-fly (#ch1 Bernoulli, #ch4 separation) → #ch4, #ch9
- blood-circulation (steps 2 and 3) → #ch2, #ch5
- how-weather-is-forecast (#ch3) → #ch10
- similarity-scaling → #ch6
- how-ocean-currents-work → #ch10
- pressure → #ch3

## Sources (opened 2026-12-23)
Properties
- Water: NIST WebBook https://webbook.nist.gov/chemistry/fluid/ (20 °C: 1.002 mPa·s, 998.2 kg/m³, vapour pressure 2.34 kPa; 8.3 °C for Reynolds's tube)
- Air: OpenStax College Physics 2e, table 12.1 https://openstax.org/books/college-physics-2e/pages/12-4-viscosity-and-laminar-flow-poiseuilles-law ; densities, chapter 11.2. Olive oil is set to 84 mPa·s at 20 °C, the usual handbook figure (handbook not opened); measurements in https://arxiv.org/abs/2309.00414 give about 100 at 13 °C, so OpenStax's 138 "at 20 °C" cannot be right and is not used. Its honey figure (2,000 to 10,000 mPa·s) is lower than the FAO sample below; the page says honeys differ severalfold.
- Honey: FAO http://www.fao.org/4/w0076E/w0076e04.htm (sweet clover, 16.1% water, after Munro 1943, in poise: 13.7 °C 600, 20.6 °C 189.6, 48.1 °C 10.7)
Pipes
- Reynolds 1883 https://www.damtp.cam.ac.uk/user/tong/fluids/Reynolds.pdf ("beautiful straight line"; colour that "would all at once mix up"; spark; coil of wire, less than half the critical speed). The critical Reynolds number 12,200 is computed here from his table: tube 1, 1 March 1880, 26.8 mm, 0.6275 m/s, 8.3 °C. The often quoted 13,000 was not found in the paper and is not used.
- Avila et al. 2011, Science 333, 192, https://doi.org/10.1126/science.1203223 (abstract only); "around 2040" stated in https://arxiv.org/abs/1707.04819
- Colebrook and laminar friction https://me.psu.edu/cimbala/me320web_Fall_2012/pdf/Fully_developed_pipe_flow_equations.pdf
- Aorta: Stein and Sabbah 1976 https://pubmed.ncbi.nlm.nih.gov/776437/ (abstract: six normal people 5,700 to 8,900, highly disturbed; a seventh with high output, 10,000, turbulent; diseased valves turbulent)
Bernoulli
- Cambridge, Babinsky https://www.cam.ac.uk/research/news/how-wings-really-work . His article, Physics Education 38 (2003) 497, https://doi.org/10.1088/0031-9120/38/6/001 , was read by the reviewer (a course copy at materias.df.uba.ar): figure 5 is the hanging sheet, the text says the blown air is at the pressure of its surroundings and explains the lift by curved streamlines, exactly as chapter 4 does. Mungan 2016, https://www.usna.edu/Users/physics/mungan/_files/documents/Publications/EJP21.pdf , repeats both experiments.
- Shower: Schmidt https://www.scientificamerican.com/article/why-does-the-shower-curta/ (50,000 cells, 30 s, vortex, cold showers too); release naming Bernoulli https://www.sciencedaily.com/releases/2001/07/010710073918.htm
Cylinder
- DFG benchmark https://wwwold.mathematik.tu-dortmund.de/~featflow/en/benchmarks/cfdbenchmarking/flow/dfg_benchmark1_re20.html and .../dfg_benchmark2_re100.html
- Three-dimensional onset near 190: Barkley and Henderson 1996 https://wrap.warwick.ac.uk/18383 (from a search extract)
- NASA https://science.nasa.gov/earth/earth-observatory/two-views-of-von-karman-vortices-90734/ and .../atmospheric-vortices-near-guadalupe-island-987
Drag and boundary layer
- Sphere fits https://web2.clarkson.edu/projects/subramanian/ch330/notes/Drag%20on%20Spherical%20Particles%20and%20Steady%20Settling%20Velocities.pdf ; drag crisis also https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/drag-of-a-sphere/
- Raindrops, Gunn and Kinzer 1949, from a reprinted table (secondary) https://www.madsci.org/posts/archives/2000-07/962626446.Ph.r.html
- Purcell 1977 https://www.gwern.net/doc/science/1977-purcell.pdf
- Blasius https://web.mit.edu/13.021/demos/lectures/lecture16.pdf ; ITTC 1957 example https://web.itu.edu.tr/takinaci/dersler/NAME312/TUTORIAL-01.pdf
- Ships: MAN, Basic Principles of Ship Propulsion (a copy) https://www.wecanfigurethisout.org/ENERGY/Web_notes/Energy_Consumption/Transportation_Supporting_Files/Basic%20Principles%20of%20Ship%20Propulsion%20-%20ManDieselTurbo_com.pdf (friction often 70 to 90% for slow bulk carriers and tankers)
- Golf ball https://www.comsol.com/blogs/why-do-golf-balls-have-dimples/ (secondary); Choi, Jeon and Choi 2006 (read by the reviewer): dimples cut the drag by more than half above a Reynolds number of about 90,000
Turbulence
- https://arxiv.org/abs/2308.16723 (four-fifths law) ; https://blogs.ed.ac.uk/physics-of-turbulence/2020/04/09/the-kolmogorov-5-3-spectrum-and-why-it-is-important/ ; https://arxiv.org/abs/2010.15307 (9/4 power) ; https://www.olcf.ornl.gov/2026/02/09/the-new-frontier-of-fluid-turbulence-simulations-35-trillion-grid-points/
Prize problem
- Official text, Fefferman https://www.claymath.org/wp-content/uploads/2022/06/navierstokes.pdf ; list of problems, https://www.claymath.org/millennium-problems/ (24 December 2026: Navier-Stokes under "Active problems", with Riemann and Birch-Swinnerton-Dyer, apart from "Unsolved" and "Solved"; the word is not explained) ; statement of 11 September 2026, https://www.claymath.org/news/navier-stokes-announcement/ ("has apparently been settled", "deliberately unhurried") ; update of 21 December, https://www.claymath.org/news/millennium-prize-problems-update/ ; rules, https://www.claymath.org/millennium-problems/rules/ (publication, at least two years, general acceptance)
- https://openai.com/index/navier-stokes-solution/ (8 September 2026) ; https://arxiv.org/abs/2610.08144 ; https://arxiv.org/abs/2611.41379 ; https://github.com/tristanbuckmaster/navier-stokes ; https://arxiv.org/abs/2612.09131 (review by Newton, Gibbon and Sreenivasan, 5 December: "both claims await independent validation"; the certificate for the unforced claim is not public) ; Tao, 20 November, https://terrytao.wordpress.com/2026/11/20/unforced-euler-singularity-unforced-navier-stokes-singularity-and-the-generalized-riemann-hypothesis/ ; Alpöge's employer is given as in OpenAI's announcement
General knowledge, no source opened: kitchen effects, humming wires, murmurs coming partly from turbulence, Prandtl 1904, the date of Kolmogorov's law, cavitation damage, fouling raising fuel use.

## The writer's own settings, said on the page
Venturi: 25 mm pipe, 0.5 m long, 100 kPa gauge at the inlet. Laminar plate up to a Reynolds number of 300,000. Ship: 300 m, 7 m/s, fresh water at 20 °C. Beads in the narrow-pipe lab move slower than life.

## The solver (chapter 7)
D2Q9 lattice Boltzmann, two relaxation times, interpolated bounce-back, 20 cells across the cylinder, 300 × 82 cells, mean speed 1/15. Each frame computes for at most 8 ms, so a slow phone runs slower, not hotter.

- **Cause of the old errors (reviewer, 2026-12-24).** The inlet added only the wall speed on each link. That bent the incoming parabola by 1.3% of the mean speed at Re 20 and by 4.4% at Re 100, where the old test did not look, and raised the peak drag. The amount added is now taken from the scheme's own steady solution. An empty channel matches the parabola to 0.007% at both Reynolds numbers, and the test limit is 0.1% (it had been widened from 1% to 1.5%).
- **Against the benchmark.** Re 20: drag 5.572 (reference 5.580). Re 100: peak drag 3.269 (3.22, 1.5% high; it was 4.5%), Strouhal 0.2965 (0.3019), peak lift 0.978 (0.986). With 40 cells across the cylinder both peak drag and Strouhal number are closer; `--refine` checks it. A 22-diameter channel gives a peak drag of 3.275.
- **Against open water (reviewer's scratch run, with the same collision and cylinder code, uniform inflow, walls 24 diameters apart, 16 cells).** Strouhal 0.142, 0.159 and 0.171 at Re 60, 80 and 100, about 4% above Williamson's fit (0.136, 0.153, 0.164, from memory), and mean drag 1.40 at Re 100 against 1.33 to 1.35. The walls take up 4% of the width, which raises both.
- **Onset.** Sway dies at Re 45 and lasts at 50; an earlier version of the inlet gave the same with 30 cells.
- **Where it stops.** Stable up to Re 130 at this grid and speed, unstable at 150 with the first inlet. The slider ends at 100, the last benchmark case. Open-water cylinders become three-dimensional near 190.
- **Opening flow.** start.js holds the flow at 80 time units (every second cell, one byte per value) and the force curve up to 80.4, which covers the steps run unseen while the loaded flow settles, written by tools/start.cjs. The page and the how-to text say so. "Start again" runs from rest. Reduced motion: 14 more time units are computed and one picture is drawn. After any change to the solver run tools/start.cjs; tests/models.cjs fails if the file is stale.

## Tests
- `node physics/mechanics/how-fluids-flow/tests/models.cjs` (about a minute; `--refine` adds a finer grid)
- `NODE_PATH=... node physics/mechanics/how-fluids-flow/tests/browser.cjs` (no port)

## For the reviewer
(All four were looked at; results in the status below.)
- Chapter 10, the 2026 claims: dates, attribution and the disclosure that this page's writer is an Anthropic model and one claimant works there.
- Chapter 4, the paper argument and the shower paragraph.
- Friction between Re 2,000 and 4,000 is deliberately not drawn; the lab shows both possible values.
- Reynolds numbers of the aorta, pipe, plate and cylinder use different lengths; chapter 6 says they cannot be compared.

## Status 2026-12-23 (writer)
Written, built and tested by the writer. Not registered, not independently reviewed.

## Status 2026-12-24 (reviewer)
READY. Corrected: the solver's inlet (see "The solver"), the slow start of the chapter 7 lab, olive oil's viscosity, what the Clay Institute has said about the prize problem, and the sources for the paper experiment. page.json has a new script, start.js; keep it in the script list. Not opened by the reviewer: Avila et al. and Stein and Sabbah in full, Gunn and Kinzer 1949 itself, a handbook for olive oil.
Verified-By: Claude Code sub-agent (claude-opus-5-6), independent review of text in both languages, sources, models and browser checks

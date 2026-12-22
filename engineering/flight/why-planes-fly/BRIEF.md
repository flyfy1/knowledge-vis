# BRIEF · engineering/flight/why-planes-fly

飞机为什么能飞 / How Do Planes Fly? Brief: T1 in section 2.5 of gap-directions-261210.md, rules in kg-1222/WRITER.md.
Written by Claude Code (claude-opus-5-6) from model knowledge. No source was opened while writing.

Question: 几百吨的东西，靠什么被空气托住？ Answer: the wing pushes air down and the air pushes back; the surface pressure
difference and the downward momentum are two accounts of that one force.

## For the registrar

- **New subtopic** under `engineering`: id `flight`, zh `飞行`, en `Flight`. Stage `senior`.
- `page.json` has no category, subtopic, stage, path, tags or status; take them from REGISTRY.json. `tests/models.cjs` asserts
  that `status` is absent: flip that check at registration. The alias, id and anchor checks already allow a live page.
- 6 concepts plus the frontier. Ids and aliases checked against site-registry.json, atlas/graph/aliases.json and atlas/data.js.
- The slug stays `why-planes-fly`; the English title is "How Do Planes Fly?" to match searches ("why do planes fly" is an alias).
- `how-an-engine-moves-a-car` and `first-law-thermodynamics` are not live, so they are neither linked nor proposed.

### Proposed edges (from > to : type)

| Edge | Type | Chapter that justifies it |
|---|---|---|
| newton-laws > lift-momentum-pressure | foundation | ch2: reaction to air pushed down |
| pressure > lift-momentum-pressure | foundation | ch2: pressure account |
| momentum-collision > lift-momentum-pressure | foundation | ch2: force as momentum per second |
| lift-momentum-pressure > circulation-kutta-condition | foundation | ch3: what sets the size of the force |
| circulation-kutta-condition > stall-angle-of-attack | foundation | ch4: where the attached-flow model stops |
| similarity-scaling > stall-angle-of-attack | application | ch4: why larger aircraft fly faster |
| lift-momentum-pressure > induced-drag-wingspan | foundation | ch6: the tube of air, reused |
| induced-drag-wingspan > lift-to-drag-glide-ratio | foundation | ch5, ch6: the second kind of drag |
| mechanical-energy > lift-to-drag-glide-ratio | application | ch7: gliding spends height |
| square-cube-structural-scaling > induced-drag-wingspan | contrast | ch6: structure limits span (page why-bridges-stand#ch5) |
| lift-to-drag-glide-ratio > breguet-range | foundation | ch9 |
| carnot-cycle > breguet-range | application | ch8, ch9: ceiling on engine efficiency |
| exponents-logarithms > breguet-range | foundation | ch9: why a logarithm appears |
| breguet-range > flight-frontier | application | ch10: batteries, hydrogen, lower drag |
| induced-drag-wingspan > flight-frontier | application | ch10: truss-braced wings, formation flight |

### Pages that should link back here

- newton-laws (step 4, action and reaction) → #ch2
- pressure (step 3, the atmosphere) → #ch2
- mechanical-energy (step 2, friction) → #ch7
- similarity-scaling (step 5, giants) → #ch4
- why-bridges-stand (ch5, limit on span) → #ch6
- carnot-cycle (step 4) → #ch8

## Labs and models (models.js, checked by tests/models.cjs)

| Ch | Lab | Model | Independent check |
|---|---|---|---|
| 1 | Air race | Joukowski flow, parcels traced in the zeta-plane, clock started one chord ahead | step-size convergence; a symmetric wing at 0° gives a tie |
| 2 | Box | point vortex in a stream, momentum share (2/π)·atan(H/X) | quadrature over the four faces |
| 3 | Circulation | the same flow with free circulation | surface pressure and Blasius integral both give ρVΓ and zero drag; flat plate 2π sin α |
| 4 | Stall | finite-wing slope × Kirchhoff factor | **stall is a chosen fit, an input**; √2 at 60° bank |
| 5 (7) | Polar and glide | CD0 + CL²/(πARe), ISA atmosphere | fine speed sweep; tube of air = CL²/(πAR) |
| 9 | Range | Breguet, and a battery with constant mass | 400-step flight |

Validity stated in the text: ch3 says the Joukowski model is inviscid, incompressible and attached, gives zero drag, has the Kutta
condition put in by hand, and **cannot predict stall** (usable up to roughly ten degrees). ch4 repeats that the stall was put in.
ch5 says wave drag near Mach 0.8 is missing.

Nine diagrams: race (positions from the model), two, circ, stall, forces, vortex, glide, fan, wing. All but race are marked
schematic or not to scale.

## Inputs chosen, not sourced

Airliner 70 t, 125 m², AR 10, e 0.8, CD0 0.020; light aircraft 1.1 t, 16.2 m², AR 7.3, e 0.72, CD0 0.038; sailplane 400 kg,
10.5 m², AR 21, e 0.9, CD0 0.010; clean maximum lift coefficient 1.4; overall efficiency 34% (jet) and 72% (electric);
kerosene 43 MJ/kg; battery pack 250 Wh/kg; 80 and 400 kg/s of air in ch8.

## Reviewer: check these first (from memory)

- AF447 (2009): iced speed sensors, nose held up in the stall, engines normal; BEA final report 2012.
- Air Transat 236 (2001): A330, fuel leak, about 120 km glide, all survived. US Airways 1549 (2009): height below 1 km.
- ch8: bypass ratio about 10 on new engines; overall efficiency a third to four-tenths; blade gas hotter than the melting point.
- ch10: 2020 EASA certificate for a two-seat electric trainer; Airbus formation flight, about 5%; riblet film, about 1%;
  NASA/Boeing truss-braced project replanned; open-fan target about 20%; blended-wing savings; hydrogen 3× by mass, 4× by volume.
- ch11: wing static test to 1.5 times the largest expected load.
- Footer book titles and dates (Kutta 1902, Joukowski 1906, Lanchester 1907, Prandtl 1918–1919).

## Status 2026-12-22 (writer)

Draft complete in both languages: 11 chapters, 6 labs, 9 diagrams, 57 bound numbers. Not independently reviewed, not registered.

- `node scripts/build-pages.cjs engineering/flight/why-planes-fly --check` → `OK … outputs match the sources` (draft warning expected)
- `node engineering/flight/why-planes-fly/tests/models.cjs` → `185/185 model checks passed`
- `tests/browser.cjs` (port 18942; zh and en at 1280 and 390) → `70/70 browser checks passed`
- Every figure looked at in screenshots, desktop and phone. Not run: 320 px, reduced motion, the canvas `--sweep`.

## Status 2026-12-22 (reviewer)

Verdict: ready to register.

Verified-By: Claude Code reviewer (claude-opus-5-6, thinking unavailable), independent review. Scope: both editions read in full;
labs 1, 3, 4, 5, 9 and the ch2, ch6, ch8 numbers re-derived in a separate Python script; the box shares only through the existing
quadrature test; accident reports and programme status looked up; link targets and edge ids checked; desktop, phone and 320 px.

- Accidents, read in the reports: AF447 corrected (there were nose-down inputs; every valid angle of attack was above 35°; engines
  responded). Air Transat 236: 65 nm from Lajes at the second flameout. US Airways 1549: birds at 2,818 ft, peak about 3,060 ft.
- ch8: bypass ratio now "9 to 12" (GE9X about 10, LEAP-1A 11, PW1100G 12, Trent XWB 9.6). No source found for overall efficiency
  "a third to four-tenths"; kept as consistent with common knowledge.
- ch10, status as of December 2026: 777X still in certification, first delivery expected 2027 (Boeing, July 2026); X-66 shelved April 2025;
  CFM RISE target over 20% for the whole engine, flight test this decade; JetZero demonstrator 2027, savings 20–50% disputed; Airbus
  hydrogen pushed back 5–10 years in 2025; fello'fly 2021, over 5% for the follower; riblets about 1%; Velis Electro June 2020.
- ch11: the "fresh air through the slot" account of slats and flaps replaced. Links: momentum-collision → step1,
  atmospheric-circulation → step3. Labs 4, 5 and 9 now say their aircraft values are typical.
- Not opened: textbooks, the 1902–1919 papers.
- Checks: `187/187 model checks passed`, `70/70 browser checks passed`, 320 px overflow 0 in zh and en, build `--check` OK.

## Status 2026-12-22 (registrar)

Registered as engineering/flight, stage senior, atlas region systems. All 15 proposed edges added; `exponents-logarithms` became the
atlas id `exp-log`, and the bridge edge is a `connection` ("contrast" is not an atlas type). Back-links added on newton-laws, pressure,
mechanical-energy, similarity-scaling, why-bridges-stand and carnot-cycle (in its Q&A on raising the hot temperature, step 7).
Chapter 8 (jet engines) has no concept of its own, so the concept search has no entry for 喷气发动机 / "jet engine".

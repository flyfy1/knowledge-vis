# Knowledge atlas — development handoff

The atlas covers every region of the site (mathematics, physics, chemistry, life, the Earth,
computing, society…), not only mathematics and physics; older entries below keep their
historical wording.

Start with [WORKFLOW](../WORKFLOW.md), [UI/bilingual policy](../UI-I18N-SPEC.md) and [concept map](../CONCEPT-MAP.md). This is the entry point for audit → choose a gap → implement → independently review → hand off. Evidence stays in existing `specs/reviews/`; no new task system.

## Current state

- **Titles by region, map columns open on a click, index format v5 (Claude Code, 2026-12-23):** titles are
  `details/titles.<zh|en>.<region>.js`, loaded for the regions on screen; map columns start closed and show only the
  concepts in play. Up front 140,855 → 94,748 bytes in the worst case (71,353 on the default page) at 1,680 concepts.
  Contract: [specs/atlas-search-index.md](../specs/atlas-search-index.md) "Index format v5".

- **Titles by language, index format v4 (Claude Code, 2026-12-10; replaced by v5):** concept titles left
  `atlas-index.js` for `details/titles.zh.js` / `details/titles.en.js`; `atlas/index.html` loads
  only the reader's language with the index (inline loader, hashes written by the build and
  checked by `--check`), app.js loads the other on a switch, a search, `loadDetails()` or in
  idle time. Up front: 148,953 bytes → 104,884 (en) / 97,309 (zh) at 1,256 concepts / 2,531
  edges; the 160,000 limit now covers index + the larger title file, leaving room for ≈ 650–700
  more concepts. Test: `node atlas/tests/index-format.cjs`. Contract:
  [specs/atlas-search-index.md](../specs/atlas-search-index.md) "Index format v4".

- **Lazy question list (Claude Code, 2026-12-02, TASK-graph-r3 §5.1 E0):** the question titles
  (`Q`, 15,194 bytes) left `atlas-index.js` for `details/question-list.js`, which app.js requests
  on first render; the "Questions to start from" panel shows "Loading questions…" until it
  arrives. `atlas-index.js` 135,788 → 120,505 bytes (gzip 68,690 → 60,958) at 1,056 concepts /
  1,490 edges / 124 questions, measured in a scratch build; limit unchanged at 160,000.
  `ATLAS.loadDetails()` still yields the complete `ATLAS.questions`. Test:
  `node atlas/tests/index-format.cjs`. Contract: [specs/atlas-search-index.md](../specs/atlas-search-index.md)
  "Lazy question list".

- **Index format v3 (Claude Code, 2026-11-25):** `atlas-index.js` went from 152,887 to
  115,425 bytes (gzip 68,542 → 58,691) at 891 concepts / 1,029 edges / 124 questions, before the
  next economics/investment import. Readers see the same page: the index still expands to the
  same `ATLAS.nodes/edges/questions` objects (checked byte-identical, key order included). What
  changed: each region's concepts are one template string, a line per concept
  `id|title zh|title en[|lessons]`, with a bare stage digit line whenever the stage changes;
  a lesson that is the concept's own id is written `=` and no longer stored in `L` (other
  lessons are base-36 indexes into `L`, `~` = non-primary); edges and question chains are fixed
  two-character base-64 node indexes (`K`, room for 4,096 concepts — the build exits if
  exceeded); questions are one `|`-separated line each; `chunks` is rebuilt from a hash map.
  Route station tasks (16 KB, four routes) moved to `details/trails.js`, loaded with an active
  route; the index keeps `tasks` (their node ids) so the route can show "Loading the
  explanation…" in the task slot and `ATLAS.loadDetails()` still loads everything. Titles and
  ids must not contain `|` or line breaks (the build exits with the offending value). Budget:
  limit stays 160,000 bytes; one concept now costs ≈ 105 bytes up front (its row ≈ 96 —
  mostly the two titles — plus ≈ 5 for its edges and a lesson slug), so the limit leaves room
  for ≈ 420 more concepts at today's mix.
  Contract: [specs/atlas-search-index.md](../specs/atlas-search-index.md) "Index format v3".

- **Runtime split and concept search (Claude Code, 2026-11-11):** the atlas page loads
  `atlas-index.js` (56 KB then; limit now 160 KB, enforced by the build) and fetches descriptions,
  relations and questions per region from `details/` on demand; `data.js`/`questions.js` stay
  complete for tools and tests. Search (atlas and homepage) uses titles, aliases and
  descriptions in both languages via `concept-search.js`; the homepage loads
  `search-index.js` lazily. Essay pages add one concept per chapter with
  `scripts/atlas-import-registry.cjs`. [Contract](../specs/atlas-search-index.md).

- **Codex list-orientation iteration (2026-10-28):** the galaxy's complete list now shows a
  localized direct-connection count on every concept card and in its accessible name. The
  count is derived from the same valid graph edges used by the renderer, so low-power/WebGL
  fallback remains useful without implying importance, mastery, or prerequisite order.
  The follow-up fallback explanation iteration adds localized low-power and renderer-failure
  guidance, plus a shared Playwright loader and non-sensitive `.env.example` defaults.
  [Iteration log](../specs/reviews/atlas-galaxy-codex-iteration-20261028.md). Core/layout,
  static fallback, 80-check Chromium browser regression and read-only integration smoke pass;
  physical phone, Safari and screen-reader speech remain manual review.

- **Bayes measurement direction:** existing graph concept now opens its probability/measurement introduction rather than advanced odds; S1’s neutral card-reader evidence pool explains fixed likelihoods versus prior-dependent posterior. Counts38/50/14 unchanged. [Contract](../specs/atlas-bayes-measurement.md), [evidence](../specs/reviews/atlas-bayes-measurement-20261026/verification.md). PreviousMonteCarlofa0b7ee8 isorigin-installed; publicverificationremainsblocked.


- **Variance → Monte Carlo error:** existing relation/repeated-run model reused; one two-station uncertainty route and paused fixed-N comparisons repair deterministic/CI claims. Currentcounts38/50/14. [Contract](../specs/atlas-estimation-error.md), [evidence](../specs/reviews/atlas-estimation-error-20261026/verification.md). Publication is separately recorded; previousvolt-second3c576204 isinstalledat origin,notpubliclyverified.


- **Integral → inductor → Buck:** a signed voltage-area experiment links the existing steady current to positive/negative voltseconds through one new sourced relation. Current counts38/50/13. [Contract](../specs/atlas-volt-second.md), [evidence](../specs/reviews/atlas-volt-second-20261026/verification.md). Source/production status stays separate. Prior capacitor-rate releaseede2ef1d is origin-installed; public403/1010 remains unverified.


- **Derivative → capacitor rate:** one sourced application relation and a two-station `charge` route; the original capacitor pulse model drives an explicit latest-interval rise/run view. Counts38/49/12. [Contract](../specs/atlas-capacitor-rate.md), [evidence](../specs/reviews/atlas-capacitor-rate-20261026/verification.md). Publication is separate; consult visual-release.json. Previous signal/connector/reading package227f37b6 was installed at origin; public verification hit Cloudflare403/1010.


- **Reading one representation relationship:** existing sine→harmonic-motion relation now offers novice meaning, optional starting lesson and the existing free-projection experiment, preserving original graph/conditions/sources. [Contract](../specs/atlas-relation-reading.md). Included in installed origin release227f37b6; public verification remains blocked by Cloudflare403/1010.

- **Galaxy to signal tasks:** related concept cards keep their direct lessons and offer the matching existing signal-route station, with Galaxy/Atlas locale and Back context. [Connector contract](../specs/galaxy-signal-connector.md); Included in installed origin release227f37b6; public verification remains separate.

- **Current iteration (38concepts/48relations/11routes):** one signal-fingerprint route connects existing LTI, impulse, convolution and discrete frequency-response experiments with per-station tasks and a sourced representation relation. [Spec](../specs/atlas-signal-path.md). Included in origin release227f37b6; public manifest access from the verifier remains403/1010. Use `/visual-release.json` where accessible for actual published status.

- **Historical first production release:**accepted mathematics/physics and signal resources were published to https://knowledge.integ.life under `visual-20261026T000401Z-c960509c493a`. [Release record](../specs/reviews/visual-release-20261026.md). That historical release excluded unfinished power work; later accepted power/galaxy/LTI releases supersede it. This bullet is not the current production version.

- **Signal-domain short audit:**repairs the existing reachable moving-averageπ measurement/native-control mismatch, sampling bandlimit/interpolation claims and CT/DT/Hz/rad units across the existing lessons. No graph growth or new runtime/store. [Design](../specs/reviews/signal-domain-design-20261026.md) · [verification/limits](../specs/reviews/signal-domain-verification-20261026.md).

- **Integration acceptance:**cold-start discovery, current three-path UI checks, source/file attribution and historical-next clarifications are recorded in [the consolidation report](../specs/reviews/math-physics-integration-verification-20261026.md). This adds no new theme; the frozen-film continuation now reaches interface refraction rather than diffuse reflection.

- **Round13 tangent audit:**S1/S4/S6 reuse one domain/value classifier; canonical undefined poles stay distinct from finite offscreen values. Honest rounded angles/operands,actual-sign quadrants,whole-circle keyboard and reading-only paused recovery repair the existing course. No graph growth. [Design](../specs/reviews/tangent-domain-design-20261026.md) · [verification/handoff](../specs/reviews/tangent-domain-verification-20261026.md). The [morning index](../specs/reviews/nightly-math-physics-20261026.md) is intentionally limited to3experience paths.

- **Round12 thin-lens audit:**existing lens geometry now distinguishes finite near-focus images from exact infinity, signed M from size, and offscreen from absent images. Native fractional controls, principal-ray/screen corrections and reading-only Back recovery reuse the original lesson. No graph growth:38/47/10 unchanged. [Design](../specs/reviews/lens-focus-design-20261026.md) and [verification/handoff](../specs/reviews/lens-focus-verification-20261026.md).

- **Round11 normal→Snell:**repairs critical/zero/signed no-solution conditions in the existing refraction lesson; one canonical Snell concept,one application relation and one ordinary optics route reuse unit-circle and native ray controls. No new engine/clock/store. [Verification/handoff](../specs/reviews/refraction-normal-verification-20261026.md) distinguishes model checks,AI UI-first trial and real-device/learning gaps.

- **Round10 slope→pinhole:**two justified concepts,one sourced relation and ordinary geometry route reuse the existing linear/pinhole lessons. Pinhole S2 owns the single geometry; signed coordinates/size/magnification,full-view fixed scale and a bounded prediction are optional. Cross-lesson S2 reading context is restored without a learner profile. See [design](../specs/reviews/pinhole-geometry-design-20261026.md) and [verification/handoff](../specs/reviews/pinhole-geometry-verification-20261026.md).

- **Round9 accessible arbitrary coordinates:**native coordinate forms cover the five original draggable complex points in S1/S2/S4,sharing the original state/normalizers/renderers. Exact presets,dirty drafts,quiz/rotation state and atlas Back remain bounded by the existing contracts. See [verification/handoff](../specs/reviews/complex-keyboard-verification-20261026.md); no graph expansion or new tracking.

- **Round8 global audit:**45 core local catalogue entries (including this hub),3 adjacent lessons; two data repairs reuse the complex lesson and clarify free-motion restoring force. No graph expansion. New reproducible data/actual-anchor checks; selected legacy320px header repair. See [morning experience index](../specs/reviews/nightly-math-physics-20261026.md) and [coverage/verification](../specs/reviews/atlas-audit-verification-20261026.md) for the scoped results and remaining gaps.

- **Historical accepted milestone before this signal route:**38 concepts,47 sourced relations,10 editorial routes. One MotionBridge provides projection/rates/travel/work views of the same model; the existing ResponseBridge handles steady forcing. No third controller/model/clock/store was created. Latest atlas regression347 checks; motion/rates/response/travel, numerical boundary and independent implementation/science checks pass.
- Round7 adds a force–displacement work/energy task on the same free-spring clock and interval, with directed Fdx and intermediate net-work exchange plots. One combined concept closes the integral/net-force connection; all prior views remain integrated. Independent scientific/teaching review and cumulative acceptance passed.
- Round6 adds an optional starting-ideas disclosure using canonical node content, short symbol notes and a bounded free-spring prediction/reveal. Independent scientific/teaching acceptance and final cumulative checks passed with zero required findings. No new graph/model/learner profile.
- Round5 repairs first-visit route reveal/focus, return-to-current-experiment and explanation of an intentionally retained off-route concept. No new concepts, profiles or model state; counts unchanged. Independent repair acceptance passed with zero remaining must-fix findings, including24 visible-focus keyboard paths.
- Round4 adds signed integration and a return-trip task to the same oscillator, with analytic interval totals, explicit orientation and a bilingual integral-lesson repair.
- Round3 connects graphical derivatives, signed velocity vs speed, acceleration and net force, with four snapshots and full-cycle sign cases. BRIEF now explicitly distinguishes the historical navigation contract from current contracts.
- Earlier accepted local milestones: [motion](../specs/reviews/atlas-motion-verification-20261025.md),[response](../specs/reviews/atlas-response-verification-20261025.md),[frozen bubble](../specs/reviews/frozen-bubble-verification.md).
- Earlier iteration reports retain their original local-only acceptance status; the current production release is recorded above. Physical-phone performance, screen-reader speech, hardware measurements and learning gains remain unverified.

## Iteration index

- [Eigen-direction learning repair](../eigen/BRIEF.md): existing eigen concept now opens its definition experiment; one shared direction control links v, Av and transverse remainder, with signed/near-versus-numerical interpretation. [Current evidence](../specs/reviews/eigen-direction-20261026/verification.md). No graph nodes/routes or simulation clock added.


- [Signal-domain bounded correction](../specs/reviews/signal-domain-verification-20261026.md):known bandlimit vs display interpolation, MAπ boundary, discrete/continuous transform seam, source/negative findings and scoped final evidence.

- [Final-state integration / cold-start handoff](../specs/reviews/math-physics-integration-verification-20261026.md):three morning paths, risk-selected final-state evidence, cumulative file ledger and remaining limits.

- [Tangent domain/display/keyboard,round13](../specs/reviews/tangent-domain-verification-20261026.md):finitevsundefined/viewlimits,sharedvalues/approx,strict-grid/off-gridkeyboard,NaNgaps,readingstate and3-pathmorninghandoff.

- [Thin-lens focus,round12](../specs/reviews/lens-focus-verification-20261026.md):strictfinite/focus/2f,signedM,viewbounds,R3/screenprecision,existingcourse reciprocity and coherent readingstate.

- [Normal→Snell and total reflection,round11](../specs/reviews/refraction-normal-verification-20261026.md):shared scalar direction/formula,strict critical/no-real-angle branches,bounded existing-lesson navigation and keyboard/reading recovery.

- [Slope→pinhole geometry,round10](../specs/reviews/pinhole-geometry-verification-20261026.md):shared original S2,correct sign/units/scope,view and Back repairs,ordinary atlas integration.

- [Complex keyboard design,round9](../specs/reviews/complex-keyboard-design-20261026.md) and [verification/handoff](../specs/reviews/complex-keyboard-verification-20261026.md): arbitrary coordinate entry,finite/grid/disk boundaries,exact presets,local presentation and geometry→optics inventory only.

- [Global coverage/data-quality audit,round8](../specs/reviews/atlas-audit-verification-20261026.md) and [goal-based morning experience](../specs/reviews/nightly-math-physics-20261026.md): actual catalogue/DOM evidence, existing-course repair, reproducible graph checks and global next priorities.

- [Work–energy design,round7](../specs/reviews/atlas-work-design-20261026.md) and [verification/handoff](../specs/reviews/atlas-work-verification-20261026.md): signed Fdx,quarter-cycle work exchanges,system boundary,stable interval differences and full cumulative review.

- [Starting-ideas audit/design,round6](../specs/reviews/atlas-foundations-design-20261026.md) and [verification/handoff](../specs/reviews/atlas-foundations-verification-20261026.md): seven-route audit, canonical symbol/condition clarifications, presentation-only history state and a scoped prediction check.

- [First-visit continuity audit/design,round5](../specs/reviews/atlas-continuity-design-20261026.md) and [verification/handoff](../specs/reviews/atlas-continuity-verification-20261026.md): three measured navigation/teaching breaks, minimal repair, preserved state and work–energy inventory.

- [Signed travel audit/design,round4](../specs/reviews/atlas-travel-design-20261025.md) and [verification/handoff](../specs/reviews/atlas-travel-verification-20261025.md): same-clock interval selection, return cancellation, chronological distance and cumulative acceptance.

- [Rates/net-force design,audit round3](../specs/reviews/atlas-rates-design-20261025.md) and [verification/handoff](../specs/reviews/atlas-rates-verification-20261025.md): shared views, scientific distinctions, terminology repair and integration review.

- [Response-chain audit/design, round2](../specs/reviews/atlas-response-design-20261025.md) and [verification/handoff](../specs/reviews/atlas-response-verification-20261025.md): forced displacement, peak/pole counterexample and prioritized legacy repairs.
- [Motion design/audit, 2026-10-25](../specs/reviews/atlas-motion-design-20261025.md): ownership, gap choice, scope, assumptions and independent design adjudication.
- [Motion verification/handoff, 2026-10-25](../specs/reviews/atlas-motion-verification-20261025.md): files, commands, automated/independent outcomes and limits.
- [Original atlas design](../specs/reviews/math-physics-atlas-design-review.md) and [verification](../specs/reviews/math-physics-atlas-verification.md): historical acceptance/release; old counts do not describe current coverage.

## Run/check

Signal-domain repair (existing Chrome,serial):

```sh
node atlas/tests/signal-domain-core.cjs
NODE_PATH=/path/to/node_modules ATLAS_BASE_URL=http://127.0.0.1:18775 \
  SIGNAL_EVIDENCE=/tmp/signal-domain node atlas/tests/signal-domain-browser.cjs
```

Tangent acceptance (existing Chrome/Playwright,serial):

```sh
node trig/tests/tangent-core.cjs
NODE_PATH=/path/to/node_modules ATLAS_BASE_URL=http://127.0.0.1:18775 \
  TANGENT_EVIDENCE=/tmp/tangent-domain node trig/tests/tangent-browser.cjs
```

Thin-lens acceptance (existing Chrome/Playwright,serial):

```sh
node lens/tests/focus-core.cjs
NODE_PATH=/path/to/node_modules ATLAS_BASE_URL=http://127.0.0.1:18775 \
  LENS_EVIDENCE=/tmp/lens-focus node lens/tests/focus-browser.cjs
```

Refraction acceptance (same existing Playwright/Chrome setup,serial):

```sh
node reflection-refraction/tests/snell-core.cjs
NODE_PATH=/path/to/node_modules ATLAS_BASE_URL=http://127.0.0.1:18775 \
  REFRACTION_EVIDENCE=/tmp/refraction-normal node reflection-refraction/tests/snell-browser.cjs
```

Geometry acceptance (same installed Playwright/Chrome setup,serial browser runs):

```sh
node pinhole-camera/tests/geometry-core.cjs
NODE_PATH=/path/to/node_modules ATLAS_BASE_URL=http://127.0.0.1:18775 \
  GEOMETRY_EVIDENCE=/tmp/pinhole-geometry node pinhole-camera/tests/geometry-browser.cjs
```

Complex keyboard tests reuse the same installed Playwright/Chrome setup and run serially:

```sh
node complex-numbers/tests/keyboard-core.cjs
NODE_PATH=/path/to/node_modules ATLAS_BASE_URL=http://127.0.0.1:18775 \
  COMPLEX_EVIDENCE=/tmp/complex-keyboard node complex-numbers/tests/keyboard-browser.cjs
```

Global data/coverage checks (browser commands use the NODE_PATH setup below):

```sh
node atlas/tests/data-quality.cjs
node atlas/tests/data-quality-core.cjs
NODE_PATH=/path/to/node_modules ATLAS_BASE_URL=http://127.0.0.1:18775 \
  ATLAS_AUDIT_EVIDENCE=/tmp/atlas-audit node atlas/tests/data-quality-browser.cjs
NODE_PATH=/path/to/node_modules ATLAS_BASE_URL=http://127.0.0.1:18775 \
  ATLAS_AUDIT_EVIDENCE=/tmp/course-audit node atlas/tests/course-audit-browser.cjs
node atlas/tests/coverage.cjs /tmp/course-audit/course-runtime.json > /tmp/coverage.json
```

`foundation` is an explanatory relation, not an inferred prerequisite. General cycles and reverse route traversal remain valid. Only explicitly declared boolean `prerequisite:true` edges receive a cycle-review check; none currently exists. Actual generated anchors are checked in the browser, separately from file/schema checks. Coverage inventory is not a percentage of correctness or an accessibility certification.

Zero-dependency static site; no npm build, lint config or TypeScript step exists.

```sh
python3 -m http.server 18775 --bind 127.0.0.1
# http://127.0.0.1:18775/atlas/?trail=motion&node=unit-circle
node --check atlas/app.js
node --check atlas/data.js
node scripts/build-atlas-data.cjs --check
node tests/concept-search.cjs
node atlas/tests/registry-import.cjs
node atlas/tests/index-format.cjs
node --check atlas/motion-model.js
node --check atlas/motion-bridge.js
node atlas/tests/work-core.cjs
node atlas/tests/foundations-core.cjs
node atlas/tests/motion-core.cjs
node atlas/tests/response-core.cjs
node atlas/tests/rates-core.cjs
node atlas/tests/travel-core.cjs
node atlas/tests/legacy-signed-area.cjs
node laplace/tests/pole-boundaries.cjs
NODE_PATH=/path/to/node_modules ATLAS_BASE_URL=http://127.0.0.1:18775 \
  ATLAS_EVIDENCE=/tmp/atlas-regression node atlas/tests/browser.cjs
NODE_PATH=/path/to/node_modules ATLAS_BASE_URL=http://127.0.0.1:18775 \
  ATLAS_MOTION_EVIDENCE=/tmp/atlas-motion node atlas/tests/motion-browser.cjs
NODE_PATH=/path/to/node_modules ATLAS_BASE_URL=http://127.0.0.1:18775 \
  ATLAS_RESPONSE_EVIDENCE=/tmp/atlas-response node atlas/tests/response-browser.cjs
NODE_PATH=/path/to/node_modules ATLAS_BASE_URL=http://127.0.0.1:18775 \
  ATLAS_RATES_EVIDENCE=/tmp/atlas-rates node atlas/tests/rates-browser.cjs
```

This Mac used existing Playwright at `/Users/songyy/Documents/integ-life/integ-games/node_modules` and installed Chrome. No dependencies were installed or changed there.

NODE_PATH/browser details above apply to the new suite as well:

```sh
NODE_PATH=/path/to/node_modules ATLAS_BASE_URL=http://127.0.0.1:18775 \
  ATLAS_TRAVEL_EVIDENCE=/tmp/atlas-travel node atlas/tests/travel-browser.cjs
```

Continuity acceptance:

```sh
NODE_PATH=/path/to/node_modules ATLAS_BASE_URL=http://127.0.0.1:18775 \
  ATLAS_CONTINUITY_EVIDENCE=/tmp/atlas-continuity node atlas/tests/continuity-browser.cjs
```

Starting-ideas acceptance:

```sh
NODE_PATH=/path/to/node_modules ATLAS_BASE_URL=http://127.0.0.1:18775 \
  ATLAS_FOUNDATIONS_EVIDENCE=/tmp/atlas-foundations node atlas/tests/foundations-browser.cjs
```

Work–energy acceptance:

```sh
NODE_PATH=/path/to/node_modules ATLAS_BASE_URL=http://127.0.0.1:18775 \
  ATLAS_WORK_EVIDENCE=/tmp/atlas-work node atlas/tests/work-browser.cjs
```

Run these browser suites **one at a time** against the lightweight local server. Round5's stable-file probe saw0/6 serial failures but9/12 failures at six concurrent pages, with `ERR_CONNECTION_RESET` on scripts. See its diagnosis/evidence; this is not a production-load result. Keep error assertions enabled; do not treat missing scripts as passing tests.

## Implementation/recovery

`data.js` owns graph/trails. Motion reuses existing edges and is not a mandatory prerequisite sequence. `app.js` remains sole URL/node/locale owner; its adapter opens/closes via `trail=motion/kinematics/travel/work` and preserves source links. `motion-model.js` is an exact ideal Hookean solution; tests check Newton, quarter cycles, period ratios and energy. `motion-bridge.js` owns only phase/m/k/A/interval-a/playback; its scoped CSS reuses tokens. Stable host is outside rebuilt detail/trail; `data-motion-*` prevents dictionary collisions.

One phase drives all views. Time is phase/angular frequency. Parameter changes pause and recompute the whole same-phase hypothetical trajectory, not a real process of changing a moving mass. Unit-circle radius1 gives q=cosθ; multiply by A for displacement. Spring/displacement-plot axes stay±1m, so amplitude edits remain visible in those views. The rates velocity plot has a labelled parameter-dependent scale; compare its tick values when changing parameters. Leaving all motion/kinematics/travel/work routes or the page pauses; only m/k/A/phase/startCycles are saved in this tab's sessionStorage for Back/reload recovery, with memory fallback. Reset restores defaults/phase0/startCycles0 and clears elapsed history; the explicitly labeled dashed prediction remains.

## Next priorities

1. **Observe the existing math/physics tasks with real learners/devices/speech.** Agent prediction and browser checks do not establish comprehension or real accessibility. The slope→pinhole loop is now implemented,not just an inventory.
2. **Continue from tested optics conditions.** Both the normal→Snell/TIR connection and the existing thin-lens near-focus corrections are implemented. The existing trig/tangent domain/display/keyboard audit is now completed too. Reuse these bounded domain/approximation/reading contracts when selecting the next evidence-based gap; do not reopen them as unreviewed candidates.
3. **Keep remaining audits bounded.** The sampling/frequency-response/linked Z5 domain short audit is recorded above; it does not certify all Fourier/Z/modulation/audio paths. The eigen source-step/task mismatch has been reproduced and repaired in the bounded direction experiment above; it is no longer an untested candidate. Other untouched state/source gaps need actual evidence,not automatic bug labels or another framework.

## Concurrent-work guardrails

Read latest status/commits/hashes before each mutation. Round1 touched atlas/specs index; round2 narrowly repaired freqresp/laplace. Round3 extends the same motion runtime and graph, adjusts root atlas descriptions/handoff summary and derivative/velocity wording under target hash guards. For those original atlas rounds, root index/CONCEPT-MAP were excluded and pages.config changed only the atlas descriptive count wording. Later narrowly authorized course/map repairs are listed in their own records (including the current integration report); this is not permission for broad shared-file edits. All LeetCode files remain excluded from this lane. Prior frozen-bubble/bicycle/unrelated changes are not disposable. New HEAD/files may belong to the active campaign; do not reset, stage, commit or clean them. Record each iteration's actual scope/proof; these results are not whole-site certification.

## Round2 model/state seam

`response-model.js` evaluates positive-damping causal displacement/force response. `response-bridge.js/css` owns onlyζ/r and static charts; atlas app remains URL/locale owner. It reuses motion presentation but not its clock/model/storage key. Complex poles do not guarantee a nonzero-frequency displacement peak: distinguish natural, free-damped, drive and peak frequencies. Original bandpass and impulse lessons remain linked with explicit output/transient distinctions. Onlyζ/r are retained per tab for Back. No startup/physical hardware claim.

## Round3 shared-view seam (historical milestone)

`trail=motion` and `trail=kinematics` activate the same MotionBridge; atlas app owns the view enum (extended by round4 and round7; current values are projection/rates/travel/work). They share one phase,m/k/A,playback and session key. View/locale/node changes preserve play; leaving all shared motion routes pauses. MotionModel returns signedv,speed,a,net force and a sign case; only dimensionless trig residuals below1e-12 are snapped to consistent+0. Atv0 a separate turn branch avoids the speed-derivative rule; instantaneousa0 never implies future uniform motion. Tangents use physical seconds. Velocity-axis range depends only on parameters and has explicit ticks; x stays±1m. Run rates checks plus both earlier suites.

## Round4 shared interval seam (historical milestone)

`trail=travel` activates the same stable MotionBridge host. At this milestone, atlas app owned one projection/rates/travel enum; runtime mode flags derive from it. Existing `cycles` is bound b; the sole new state field `startCycles` is bound a, persisted in the same session key with missing/invalid-field fallback0. Entering travel preserves b. Presets/editing pause, view/locale changes retain playback, leaving those three routes paused. Round7 extends that same enum/host to work; the current four-view pause/recovery contract is in Implementation/recovery above. Replay restarts b only; reset restores both a/b0.

`MotionModel.interval(a,b,parameters)` returns exact signed velocity integral, chronological displacement, distance, positive P≥0 and negative N≤0 contributions, oriented speed integral, endpoints and orientation. Half-cycle velocity zeros split the integral into monotone pieces; stable cosine differences preserve tiny spans, including adjacent representable times near turns. P/N always use chronological[min,max]; C=P+N,D=P−N,I=sign(b−a)C. Swapped bounds reverse mathematical integrals, not physical time. Play moves b forward with a fixed; a shrinking interval can have decreasing D, which is not a playback-distance counter. Canvas sampling does not compute readouts. Primary interval sources and derivation are in round4 design; original Hookean sources remain.

Run the atlas graph suite, four lab suites, continuity suite and model/boundary suites for shared runtime changes. The existing homepage suite is read-only integration coverage; LeetCode answers remain outside this lane. For next edits, hash the shared targets again and compare the round4 concurrency report, preserving newer work. All acceptance remains local.

## Round5 navigation seam

`focusExperiment()` in atlas app dispatches to existing MotionBridge/ResponseBridge focus APIs. All shared views focus the dynamic H2, whose rectangle stays visible at320px/200%; original contextual openers use the same dispatcher. All inline experiment route cards reveal/focus the correct host; ordinary editorial routes keep their behavior. A detail `data-return-experiment` button returns to the current view without URL,history,node,filter,parameter,phase or playback changes. It replaces that active view's duplicate opener; other experiment openers and original source links stay. Course→Back→return is tested. Leaving a page still pauses; returning within the same page does not pause ongoing playback. Closing the route removes the return action.

Selected concept and experimental view remain independent by design. If the selected node is outside the current trail, app renders a safe bilingual explanation beside trail stops and in the active host intro; it does not auto-select another node. No completion status, prerequisite inference, learner profile or new storage is introduced. Round5 changes app/index/scoped style only plus tests/docs; data and all model/adapter/legacy-course files remain protected.

## Round6 starting-ideas seam

`data.js` trail `background` fields reference1–2 existing node IDs. Optional `node.help` owns the sine/phase and oscillator-prime explanations once; shared description/formula/source render through the same canonical lookup/translation as detail. The response-specific `backgroundNote` distinguishes its damped/driven model from free-spring background. Canonical buck/boost conditions and averages, discrete Bayes terms and Chinese free-vs-driven wording were narrowed; no model/lesson numerical change.

One native `#route-foundations` details node lives after the active inline intro or beside ordinary trail stops. It moves only when necessary; capture helper-owned focus before host changes and restore the equivalent visible control after rerender. Real language clicks keep their intended focus. `history.state.atlasStartingIdeas` holds only open/reveal booleans and a fixed question ID; schema validation, merged other fields and matching Back restore presentation. No new local/session key, answer,score,reading history,time,profile or mastery state exists. Inapplicable question reveal clears; native toggles replace history without adding URL entries.

Self-check appears only for motion/kinematics and states A>0,m/k>0,no damping/driving. Reveal is explanatory; its explicit verification button switches to slopes while keeping phase, and the learner chooses the old crossing snapshot. It never silently seeks or starts play. Keep sourceBack, history-field isolation, native focus, active-model invariants and both-language200% tests when editing this seam. Relative source course navigation still pauses by the established model policy.

## Round7 work seam

`trail=work` and view work join the same MotionBridge/phase/startCycles/session key; app's route/view/focus/return/starting-ideas adapters include it. One shared `motion-interval-controls` owns the existing a input for travel/work; b is still the original phase input. Entering work never auto-seeks. Work's a/b labels are state-selection time endpoints, not time-integral limits; travel retains its signed-time-integral wording. Play advances b with a fixed; view/locale preserve play,leaving all free-motion routes pauses,reset restores a/b0/defaults.

`workInterval` uses the existing interval validator/endpoints and the extracted reduced `cosChange` helper shared with distance. It returns oriented work/ΔK/ΔU inJ,chronological positive/negative/net work,and oriented quarter-cycle legs. Positive/negative fields in this API are work inJ; use `interval()` for its distance contributions inmetres. Quarter cuts occur at Fv zeros. ΔK uses the analytic identity,so independent endpoint-energy/high-precision and Fdx/Fvdt references are the verification,not equality of two assigned fields.

F–x highlights only the last a→b leg with displacement direction and Fdx-sign color; the work-versus-seconds graph shows the already-calculated work over the same clock,not Fdt area. Chronological ledger and reverse/equal notes separate orientation from physical time. Scope names block vs block+spring and preserves the general net-work theorem while limiting spring-alone/energy-conservation claims. Canonical work-node help owns K/U/J definitions for both inline view and starting ideas. Response remains a separate damped/driven static model.

Finite floating point is a model-display boundary: adjacent tiny spans pass independent precision checks,while near-symmetric long spans below~1e-16J may round to zero. No general solver/physical measurement claim. Before a fifth free-motion view,inspect all route-adapter lists and shared controls together; preserve the sole app URL owner and one physics clock rather than introducing parallel state.

## Bayes S3 evidence identity — 2026-10-26

[Contract](../specs/atlas-bayes-evidence-identity.md), [review/evidence](../specs/reviews/bayes-evidence-identity-20261026/README.md). Reuses S3 ledger/curve to distinguish same-record copies from new measurements; corrects the false general upper-bound claim. No graph changes. Current scoped results and publication boundaries belong to the linked record, not historical S1 evidence.

## Same-phase potential/force/energy connection — 2026-10-26

[Contract](../specs/atlas-spring-potential.md), [bounded verification](../specs/reviews/atlas-spring-potential-20261026/verification.md). Reuses original work view/model/clock; U–x point, negative slope/force and instantaneous energy gap share b. Adds existing oscillation concept to work trail, no graph growth. See linked evidence for publication and real-device limits.

## Phase difference and interference — 2026-10-26

[Contract](../specs/interference-phase.md), [verification](../specs/reviews/interference-phase-20261026/verification.md). Existing interference course gains a same-point paused phase comparison and strict cancellation correction; one canonical concept/application link, no new simulator or route.39/51/14 is the new bounded graph snapshot; previous snapshots remain historical. Publication and public-access limits are recorded separately.

## Standing-wave boundary correction — 2026-10-26

[Contract](../specs/standing-boundary.md), [verification](../specs/reviews/standing-boundary-20261026/verification.md). Repairs existing S2 strict-mode/near-trial distinction and off-grid snap synchronization without adding graph nodes/routes/models;39/51/14 unchanged. Publication and public-access evidence remain separate.

## Standing-wave spatial phase — 2026-10-26

[Contract](../specs/standing-phase.md), [verification](../specs/reviews/standing-phase-20261026/verification.md). Existing S1 compares fixed Q0 and P in the original figures/clock. Corrects same-interval/across-node phase and exact offgrid node selection; no graph changes. Final publication and real-device/public-access limits are separate from local acceptance.

## Sampling pair identity — 2026-10-26

[Contract](../specs/sampling-pair.md), [verification](../specs/reviews/sampling-pair-20261026/verification.md). Deepens existing S2 with one integer probe in the original scene; signedg versus magnitude, sample-spacing/whole-turn identity and explicit nonsample comparison. No graph growth or new route; original Nyquist/audio/other models retained. Source install and public browser acceptance remain separate.

## Convolution index alignment and support — 2026-10-26

[Contract](../specs/convolution-support.md), [verification](../specs/reviews/convolution-support-20261026/verification.md). Reuses existing S2 model/figure/phase clock to inspect a selected output and its k/j pairs. Explains partial-edge overlap, internal cancellation and zero extension; retains original continuous/image/audio/FFT code. No new graph node/route. Publication and public-browser acceptance are separate evidence.

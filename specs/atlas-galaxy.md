# Atlas galaxy — Codex edition contract

Feature route: `/atlas/galaxy.html`. Edition `codex-galaxy-20261026-v1`.
Base: `93346e21`. This is a presentation of the existing Mathematics & Physics atlas,
not a replacement curriculum, whole-site graph, separate service or new knowledge source.
Implementation lives in `atlas/galaxy/`; `atlas/graph/` remains the only source.

## Learning / discovery brief

- Known: the learner recognizes a topic, or can search for one in either language.
- Question: how does this concept connect to other concepts, and where can I learn why?
- Input: actual editorial nodes, directed relation statements, explanations and source URLs.
- Action: rotate to inspect the constellation, select a planet or list button; bright edges
  expose direct neighbors. Open a relation explanation, or open the real linked lesson.
- Path action: “Trace connections from here”, then select another concept. The amber dashed
  path and exact connection count show the shortest recorded connection chain.
- Conclusion: graph relationships provide ways to explore, not a mandatory learning order
  or an estimate of conceptual difficulty. The links remain the evidence for each claim.

Terminology is defined beside the scene: planet = concept, constellation color = editorial
region, line = documented relation, hop = one graph connection. Decorative background specks
are explicitly distinguished from concepts. No orbit, mass, size, speed or glow measures
importance, mastery, scientific similarity or physical motion.

## Staged loading (2026-12-23)

Owner's direction: load the big nebulae first and a subject's content after a click. This section replaces
every older statement below that assumes the whole graph is loaded, laid out or drawn at once.

**Why.** Until 2026-12-23 the page computed the layout in the browser: one breadth-first search for each of the
1.09 million concept pairs and then 360 passes over all pairs, in one task of 42 to 44 s on an M6 Mac (167 s with
4x CPU throttling). The task ran at the top of `app.mjs`, so the list, the picture, every click and the load
event all waited for it. The first view then needed 5,542 draw calls.

**Files**, written by `node scripts/build-atlas-data.cjs` (`scripts/lib/galaxy-data.cjs`), checked by its `--check`
and by `atlas/galaxy/tests/core.cjs`; both run in `deploy-pi.py`. All are in `atlas/galaxy/data/`:

| File | Loaded | Holds |
| --- | --- | --- |
| `overview.json` | with the page (preload) | subjects: name, concept/relation/page counts, place, radius; links between subjects with counts; content hashes of the other files; the signal-route stations |
| `<subject>.json` | when the subject is opened | its concepts (titles, places, page), relations inside it, relations to other subjects as stubs with the other concept's titles, its live pages |
| `map.json` | on a `?node=` link or a traced path | subject of every concept, every relation |
| `search.json` | on the first focus of the search field | titles and aliases of every concept |
| `../details/<subject>.nodes.js`, `.edges.js` | when a concept is read | explanations and reasons, shared with the atlas page |

- A subject is a region of `atlas/graph/groups.json`. A new essay's concepts appear after the usual
  `build-atlas-data.cjs` run; nothing is registered by hand. A subject file over 200 kB fails `core.cjs`: split it.
- The build also writes the `GENERATED:galaxy-files` block of `atlas/galaxy.html`: content hashes for the overview,
  the style and the modules (through the import map). Do not edit it or add `?v=` by hand; run the build after
  changing a file in `atlas/galaxy/`.
- `window.GalaxyDiagnostics.loaded()` lists the subjects in memory.

**Order.** The overview is drawn first as a flat SVG map with the same camera (`flat.mjs`), together with the subject
buttons; it is fully usable. Then Three.js loads and the 3D view replaces the flat map in place. Low-power mode,
Save-Data, two or fewer processors, no WebGL and context loss keep the flat map, in which subjects and concepts
open the same way; Three.js is not downloaded in the first three cases.

**Opening a subject** (click, tap, Enter on a button, the subject menu, a stub, a search result): the status line
and the panel say what is opening, the picture dims, and a failed file gives a message with a retry. "← All
subjects", Escape in the picture and Back return; focus goes to the subject's button. Files stay in memory, so a
second visit makes no request. Address: `?group=<subject>`, `?node=<concept>` (its subject wins over `group`).
A stub stands at the edge in the direction of its subject in the first view and shows the number of relations.

**Ahead of time.** On hover or focus, and in idle time for the most connected subject, a subject file is fetched
early; the site's worker then stores the remaining files so that a visited galaxy opens every subject offline.
None of this happens with Save-Data, on 2g or on a mobile network (the rule of `offline-sync.mjs`). The saved copy
of `/atlas/` holds the galaxy page, all its files and Three.js (`offline-files` meta, [offline.md](offline.md)).

**Budgets.** First view and an opened subject: at most 12 draw calls each (4 on 2026-12-23, including the subject
with 589 concepts): one instanced mesh, one point cloud, one line set, one path, a ring and the sky. Label sizes
are read once per scene, never per frame. No task over 200 ms at 4x CPU throttling.

## Layout semantics and determinism

Places are computed at build time from the sorted ids, a hash of each id and the relations; input order, reloads
and language do not change them, and they are rounded to 0.1.

- **Inside a subject:** stress layout over the relations of that subject, all types equal and undirected. Wanted
  distance `11 + 9 x (min(h, 6) - 1)` for h steps, weight `1/min(h, 6)^2`; unconnected pairs want 65 with weight .009;
  360 passes. Paths through other subjects do not count. All bodies have radius 1.25; a shade marks concepts of the
  same page.
- **Subjects:** strongly linked subjects sit closer (links divided by the geometric mean of their sizes); no two
  nebulae overlap seen from the front, and no two names either: a name that would cover another one is left out, so
  the placement keeps room for each (new relations move the subjects, on 25 December 2026 three names were lost that
  way). Radius grows with the cube root of the concept count, one speck per concept.
  Lines: the two strongest links of each subject and every pair with at least 20 relations; the panel of an opened
  subject lists all of them.
- Path tracing uses the whole graph (`map.json`) and is exact; steps in other subjects lead to their stub in the
  picture and are buttons in the panel.
- Distances are approximate. No importance, prerequisite order or physical meaning is claimed.

## Interaction and state

- Mouse drag rotates; right drag pans. Buttons and Ctrl/Meta+wheel zoom with bounded distance
  20–210. Normal wheel scroll propagates to the page.
- Keyboard on focused canvas: arrows rotate, +/− zoom, 0 resets. Every actual concept is also
  a native list button, with search and topic filtering; Enter selects and focuses details.
- On touch devices, default canvas behavior permits page scrolling. “Interact with 3D” explicitly
  enables one-finger rotation / two-finger zoom-pan; an always visible Done control restores scroll.
- Selected planet gets a ring; its neighbors and incident lines are emphasized. Amber dashed
  route lines are separately identified. Labels use projected overlap rejection, with selection
  and neighbors prioritized; source details and list remain complete when labels are culled.
- Focus selected keeps orientation while moving camera target. “Reset view” resets only the
  camera, ends rotation and exits touch interaction; it does not pretend to reset graph/filter data.
- Optional slow rotation is camera motion, off initially. Reduced motion disables it, including
  live preference changes. Language changes preserve node, path origin, query and view.
- Selection/path origin use history entries; filters use replaceState. Node, query, topic, path
  origin and low-power mode round-trip through URL. Camera persists in history state for Back.
  Linked sources retain their actual original URLs and section anchors. No replacement lessons.
- Details and URLs must handle empty graphs, singleton/isolated nodes, invalid node IDs and no
  search matches without a renderer failure or fabricated connection.

## Performance, lifecycle and fallback acceptance

Reuse the repository's vendored Three.js/OrbitControls from `earth/astronomy/day-night-rotation/vendor/three`.
No CDN, dependency installation, external API, key, remote request or runtime graph service.
The graph had 38 concepts when this was written; for its present size see "Staged loading".

- Render on demand; no perpetual frame loop while idle. Optional rotation stops rendering when
  document hidden or scene offscreen. Intersection/resize observers and event listeners are disposed.
- Mobile DPR ≤1.25; desktop DPR ≤1.7; 280/620 decorative points, shared sphere geometry,
  no postprocessing, no shadows, no textures. At most 12 draw calls per scene; GPU resources stay
  stable across remounts and opened subjects.
  Real hardware frame rate/battery behavior must not be inferred from emulated browser tests.
- Manual low-power mode fully unmounts WebGL, retains all list/detail/navigation functionality.
  Save-Data or ≤2 logical processors default to list; users can opt into 3D. No forced GPU loop.
- Renderer initialization/import failure and context loss show an explicit fallback with the list
  and existing 2D atlas still reachable. No endless automatic context-recovery loop.
- Pagehide tears down GPU geometries/materials/texture, controls, events, observers and RAF.
  Persisted pageshow remounts exactly once. Generation token invalidates late asynchronous imports.
- Native list, high contrast text, focus outlines, normal page scroll, two languages, ≤320px fit,
  reduced motion and forced colors are required. JS-disabled page retains static attribution and
  links to the existing atlas and a real lesson. Screen-reader speech remains a manual review item.

## Discoverability and provenance

The integrator must apply `atlas/galaxy/integration.patch`: a prominent bilingual entry directly
below the atlas header and a third entry beside Map/List, plus this spec in the spec index.
The feature is not complete as a published experience until this overview entry is reachable.
The patch only adds a scoped stylesheet and links; it does not change `app.js`, graph data,
existing routes, lesson controllers, or the shared page registry.

Header uses the existing static provenance disclosure contract. It identifies Codex, retains
prior graph contributors, states the edition and links the exact implementation revision.
`atlas/galaxy/provenance.json` records the feature source and limits. The integrator adds the
provided feature provenance record to the shared inventory; do not rewrite other pages' records.
A GitHub source link is not a runnable historical alternative. No Claude comparison URL is
invented. Future alternatives must keep this route and source intact.

## Regression findings / prevention (2026-10-26)

- Projected topic labels can overlap planet labels if only nodes participate in collision checks.
  Both label classes must share a collision list, actual text dimensions and viewport clipping.
  Inspect desktop/mobile scene screenshots, not only DOM counts.
- Narrow portrait framing must back the initial/reset camera out (155 vs 125 units) so the
  constellation overview is not clipped at the side. Camera orientation remains stable during
  normal interactions; every concept is also reachable from the list. Inspect 390px capture.
- Device-default low-power must encode an explicit `low=0` opt-in, so a reload does not silently
  override the user’s enabled 3D view. Test with two logical processors.
- Canvas keyboard `0` must reset both renderer rotation and the visible pause/rotation state,
  and leave touch control in page-scroll mode. A test exercises rotation → keyboard reset.
- Test lesson destinations must match actual source sections (convolution is `#step2`), not guessed
  chapter numbers. Browser navigation plus the target DOM anchor is checked before Back.
- Reduced-motion media events are asynchronous in browsers. Acceptance waits for the event's
  disabled control state, then checks the scene; a zero-delay assertion is not evidence of failure.

## Verification and handoff

Commands: see `atlas/galaxy/README.md`. Automated evidence and screenshot inspection:
`specs/reviews/atlas-galaxy-20261026/verification.md`. Code self-check is not independent acceptance.
Parent owns independent review, integration, main merge, publication and production verification.
No worker push/deploy. Original dirty checkout remains untouched.

## The words of a relation (2026-12-25)

The panel of a concept names and orders its relations as the atlas page does, and shows the sentence written for that
concept without a click; the reason stays under "Why this connection?". `overview.json` carries the words. See `links.md`.

## Codex iteration — relation-type line legend (2026-10-28)

The 3D scene now uses the existing relation types as a visual key: foundation, representation,
application and connection edges each keep a stable color in the renderer and the adjacent
legend. Selecting a concept still raises incident edges to a shared bright highlight, while the
amber dashed shortest-path trace remains distinct. The graph data, layout distances, path rules,
fallback list, and low-power allocation policy are unchanged. The colors explain what a line
means; they do not rank importance or claim a physical distance.

Acceptance: every source relation type appears in the legend in both locales, every rendered
edge receives its type color before selection, selected edges use the shared highlight, and the
full list remains available in low-power/WebGL fallback.

## Integrated test safety

Current concept-to-task navigation follows [Galaxy signal connector](galaxy-signal-connector.md).
It adds a contextual route entry over the real graph and preserves the direct lesson
link; it is not a new physics engine, prerequisite ranking or mastery signal.

Apply the supplied integration patch deliberately in an isolated integration checkout. Browser acceptance tests must only inspect the already-integrated runtime; they must not apply/revert patches or rewrite shared atlas/index/spec files. Preserve concurrent Eigen source corrections and spec-index additions when wiring entries.

Integration keyboard guard: Alt/Ctrl/Meta keyboard combinations retain browser shortcuts; only unmodified camera keys are handled. The explicitly documented Ctrl/Meta+wheel gesture remains a camera zoom action.

## Codex iteration — list orientation (2026-10-28)

The concept list exposes each node's **direct connection count** beside its editorial topic
and includes the same count in the button's accessible name. This is a graph-degree cue for
choosing a next concept when the 3D scene is unavailable, filtered, or still loading. It is
not a ranking, importance score, mastery signal, prerequisite count, or distance estimate.
Counts derive from the authoritative `data.js` edges after invalid endpoints have been
discarded by `graphModel`; each undirected edge contributes one to both endpoint counts.

Acceptance: both locales show the localized count for every real node, isolated nodes show
zero, search and topic filtering retain the count, and the low-power/WebGL fallback list
remains complete. The 3D renderer and graph layout remain unchanged. Verify the count from
the same data used for the rendered graph and keep the existing list, keyboard, focus,
source-link and no-JavaScript contracts intact.

## Codex iteration — fallback explanation and browser harness (2026-10-28)

When the device defaults to low-power mode, the fallback note must say that the lighter list
is deliberate for responsiveness and that the learner can opt into 3D. When WebGL setup or
context recovery fails, the note must say that the complete concept, relationship and source
list remains available. These are separate localized messages in English and Chinese; the
existing renderer status, list counts, graph data and 3D controls are unchanged.

The Galaxy browser checks use Playwright through `atlas/galaxy/tests/playwright.cjs`, which
prefers a project or caller-provided runtime and then the Mac mini's shared installation.
`.env.example` contains only non-sensitive base URL, evidence path, browser channel and
headless defaults. The browser readiness helper waits for the first rendered frame and GPU
resource allocation before asserting remount stability, avoiding a false pass/fail during the
dynamic renderer import.

Acceptance: the static fallback contract passes; the Chromium suite covers the low-power note
in both locales, the renderer-failure note, 80 desktop/mobile/lifecycle checks, and stable
55-geometry/1-texture resource counts across four remounts. Official Playwright Chromium is
installed in the Mac mini's user cache; no credentials, runtime network requests or security
settings are introduced. Physical phone, Safari and screen-reader speech remain manual review.

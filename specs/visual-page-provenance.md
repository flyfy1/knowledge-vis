# Visible Visual edition provenance

Read this spec **before generating or repairing a Visual page**. User requirement: each Codex-developed edition visibly identifies itself as **Codex 开发**, so a later Claude Code edition can be compared. Source trailers alone and URL suffixes alone do not satisfy this page-level rule.

## Failure and prevention

The earlier implementation104f82ca covers LeetCode `-codex/` URLs and explicitly excludes badges. It is not a site-wide page attribution feature. Do not infer that a commit trailer is visible to readers, that publication guarantees attribution, or that missing attribution is a cache problem. Verify the rendered page and actual published resources.

## Contract

- Each verified edition has one visible, non-sticky header disclosure labelled `<developer> 开发 · 改进版本` / `Developed with <developer> · Revised edition` (`kind: "revised"`), or `<developer> 开发 · 原创版本` / `Developed with <developer> · Original edition` (`kind: "original"`, a page that agent wrote from scratch). `<developer>` is the display name of an agent registered in [AUTHORSHIP.md](../AUTHORSHIP.md) §2 (currently `Codex`, `Claude Code`), and `data-developer` carries the same value. Identify the **edition**, not every historical contributor as Codex. A repair does not establish original authorship.
- Inside, show a stable edition ID, the exact **source revision** and its GitHub commit link, a concise scope of Codex changes, and retained original-contribution wording. A source link is not an executable historical version. Update metadata when worker commits are integrated; do not present the old SHA as encompassing new work.
- `page-provenance.json` is the explicit provenance inventory. Every registered page must match its static header attributes and source evidence. Unknown, mixed and awaiting-worker pages have explicit exceptions; never stamp a whole directory tree or infer identity from the current agent.
- Use native static `details/summary`, `page-provenance.css` and localized spans. No storage, polling, tracking, animation, script injection or new controller. CSS follows the existing `html[lang]`; the lesson owns language and state. The label remains visible if JavaScript is unavailable.
- Fit inside existing head-main; on atlas use the header. Do not alter lesson controls, routes, clocks or active-step ownership. Summary/source links have48px targets,3px visible focus, wrapping at320px and200% text, reduced-motion and forced-color support.
- Preserve existing LeetCode sources/campaign. Their shipped URL markers remain; adding page-level markers there needs coordination with its owner and truthful per-lesson provenance, not this batch's blanket write.

## Parallel editions without destructive routing

Keep current canonical routes unchanged. Before creating a Claude Code alternative, reserve an actual independent static directory such as `variants/claude-code/<slug>/`, preserve both source trees, identify its real developer/source revision and use this same disclosure contract with truthful text. Do not relabel the Codex edition as Claude or overwrite it. Register a comparison link only after both destinations exist, load independently and preserve relative resources/section links. No fake switch, empty page, SPA rewrite or automatic redirect is required now. The example path is a future convention, **not a currently available version**.

## Integration acceptance

1. Confirm source provenance and preserve uncommitted/concurrent changes. Read the page spec, this file and WORKFLOW before editing.
2. Update the corresponding page spec on **every repair** (create one if absent): cause, required behavior, model/teaching boundary, concrete recurrence checks. Update this index; a posthoc log alone is insufficient.
3. Confirm exactly one visible Codex label, truthful revised/original distinction and source revision; inspect an unregistered non-Codex page to ensure no automatic label.
4. Switch languages without changing selection/time/inputs, use keyboard to open/close and reach source link, and test320px,200% text, reduced motion, forced colors and JS-disabled visibility. View actual screenshots, not only DOM assertions.
5. Test affected navigation/Back/reload. For the three worker pages, remove duplicate local labels only after handover and preserve their accepted page behavior/specs.
6. Commit scoped files and record tested behavior/limits. Deploy only after worker integration, then verify the visible production identifier and actual version resources. A preparation commit is not a release.

## Current scope and exceptions

Initial evidence is1d90150cf9c1db194769dff92dc4178ce7779fb0 (`Built-By: Codex`, scope in commit). Its14 non-worker revised courses are enumerated in `page-provenance.json`. Atlas's initial ed48a98d has no tool attribution, so this edition is also labelled revised.

- photosynthesis (until 2026-11-17; since then the Claude Code edition, see "Promoting a parallel edition" below): integrated worker source3e1c2f43, revised-edition header and explicit mixed Codex/Alberto/Claude history. [Page spec](../photosynthesis/SCROLL-SPEC.md). The initial14-page preparation remains historical; inventory now includes this accepted handover.
- frozen-bubble: sourcee4b8772c teaching handover integrated with a single shared revised-edition disclosure. Its [teaching contract](../frozen-bubble/BRIEF.md#teaching-continuity-revision--2026-10-26-codex) and original quantitative-model limits remain authoritative.
- power-converters: source24a3d727 flow handover integrated; revised-edition disclosure preserves earlier contributors and the unchanged quantitative model. Original generator is not asserted.
- Other Visual pages/homepage: origin not verified by this batch. Do not stamp them. Future Codex modifications must adopt the contract with their exact evidence.
- LeetCode: separate concurrent owner and existing shipped `-codex/` URL policy; no files changed here.

Design and acceptance: [attribution review](reviews/visual-attribution-20261026/design.md), [verification](reviews/visual-attribution-20261026/verification.md).

All three worker handovers are now integrated locally. Inventory17 has14 earlier Codex revisions plus the three exact worker source revisions. Initial preparation reports remain historical; final batch/release evidence is recorded separately.

Eigen direction revision adds the18th evidenced edition, source5cd64dc2193d8e3b26cc433ecd4d597887f0ed13. Atlas shared header is reserved for the concurrent galaxy worker: its combined source metadata must be refreshed together after handover, before publishing either new atlas change. Do not overwrite that worker index to update it early.

## Mixed static page forms and current integration

Records may explicitly provide a safe repository-relative HTML `path` (Galaxy is atlas/galaxy.html;42 source is leetcode/42/index.html). `publicPath` records generated destinations without rewriting canonical source. Preview/validation follows the explicit file rather than assuming every concept has an index directory. No runtime data fetch or route framework is introduced. Current inventory20 adds Eigen, Galaxy and42. Galaxy keeps its original implementation revision and adds a distinct integration-fix revision; Atlas/42 point to the integrated code while retaining worker provenance in the worktree map. Immutable original sources are pushed to scoped source refs so GitHub commit links are reachable even when main uses equivalent cherry-picks.

LTI S2 audio refreshes its21st evidenced revised edition to source295e83496a6870dba4a388fc20515ba59a63f2f7. This credits the bounded audition/lifecycle and script-free fallback revision, not original course authorship. See [LTI spec](../lti/BRIEF.md) and its independent reviews.

Atlas signal-route revision refreshes the existing Atlas record to97c65af4a90e0dd86914f50750ec3bd44f8f40ba, retaining earlier atlas/3D/eigen contributions. The inventory stays21; no unrelated page is relabelled. [Route spec](atlas-signal-path.md) and its evidence identify this bounded revision.

The Galaxy→signal connector refreshes Atlas and Galaxy toaf4141a8d81f76e21c38ac9f5d9cc58e37ed9a78 with matching scoped editions. Original3D and integration links are retained; inventory remains21. Feature metadata directs publication checks to visual-release.json instead of retaining a stale worker deployment assertion. See [connector spec](galaxy-signal-connector.md).

The existing sine→harmonic-motion reading revision refreshes Atlas/Galaxy tob653f3e7d8b6c8a0fd3f368b5e820e5c41396a6b. Inventory remains21; previous count/status paragraphs are historical, while JSON/static headers and visual-release.json respectively govern current source/publication. [Reading contract](atlas-relation-reading.md). The frozen39905de2 release package is not modified or implicitly expanded by this revision.

## Inventory validation repair — 2026-10-28 Codex

The repository inventory now contains 26 registered revised pages. The old core check still
asserted a historical count of 23, so it stopped before validating the current records. The
core check now derives paths from `page-provenance.json`, rejects duplicate inventory paths,
recursively discovers every static HTML file carrying the provenance disclosure, and requires
the discovered set to equal the inventory set. This keeps unverified pages unlabelled while
making future additions fail with the actual missing or extra path.

That dynamic check also found five older scope strings that no longer matched the text visible
in their existing static headers (`sampling`, `bayes`, `interference`, `standing-wave`, and
`convolution`). Their inventory scope metadata was reconciled to the already-visible wording;
no page behavior, route, source revision, or unverified page was changed. See the detailed
[inventory repair record](reviews/page-provenance-inventory-20261028.md).

## Multi-agent generalisation — 2026-11-08 Claude Code

Per [AUTHORSHIP.md](../AUTHORSHIP.md) §7 the disclosure is no longer Codex-only. The core check
now takes `developer` from a small registry (`Codex`, `Claude Code`) whose `Built-By` pattern must
appear in the source revision (or the review evidence must name that developer), accepts
`kind: "original"` with its own bilingual label, and requires `data-developer` to match. The
source-change check follows the page file's rename history, because the topic reorganisation
moved every lesson to `<category>/<subtopic>/<slug>/` and older source revisions touched the old
paths. The browser check reads the expected label from each record. The rule that unverified
pages are never stamped is unchanged.

Known gap, not fixed here: `math/linear-algebra/linear-transform` and
`biology/ecology/population-ecology` carry static labels that are missing from the inventory
(already failing at 49272857, before the reorg). Their source evidence has to be verified before
they are registered or the labels removed.

## Inventory gap closed — 2026-11-09 Claude Code

- `biology/ecology/population-ecology`: the label was added by 07fec169832ff73a422c35a90a1520962890a1b0
  (`Built-By: Codex (gpt-6.1-sol)`), which really changed the page. It is now registered as a Codex
  revised edition with that full SHA. The old label used a non-contract summary ("相图增强") and named
  c21cdb49 as its "source baseline" — a commit that only added the momentum-collision lesson — so the
  label was rewritten to the contract format. The lesson itself was first added in 3820f26b without any
  agent declaration; original authorship stays unasserted.
- `math/linear-algebra/linear-transform`: its only commits (a0ef4c69, and 6ee84cd7 on `local/linear-algebra`)
  carry no `Built-By`, `authorship/overrides.json` has no entry, and the only "Codex" claim was the
  label text itself. Without evidence it is not registered; the label was removed and its learner note
  kept as a plain paragraph. It can be relabelled once the owner confirms the author in `overrides.json`.
- Details: [claude-pages-review-20261109](reviews/claude-pages-review-20261109.md).

## linear-transform relabelled — 2026-11-09 Claude Code

the owner confirmed that Muse wrote `math/linear-algebra/linear-transform`. The fact is recorded in
`authorship/overrides.json` against a0ef4c6954ea5d55a2b22db6dc575e99a7fd4283 (agent `alberto`, model
unavailable), and the page is registered as an `Alberto (Muse)` original edition with
`provenanceEvidence: "authorship/overrides.json"`. `tests/page-provenance-core.cjs` now accepts such an
override (matching agent, `impact: authored`, non-empty `source`) as proof when the source commit has
no `Built-By`. The removed label had claimed Codex; that claim had no evidence and is not restored.

## Revision fields — definitions (2026-11-09)

- `sourceRevision` — the commit whose content the label currently describes; repoint it after every
  change to the page directory.
- `originalSourceRevision` — the lesson source this edition builds on. For an original edition it is the
  creation commit; for a revised edition it is the earlier lesson source the edition retains, or the
  worker commit that was later integrated (e.g. `leetcode/42`). Once set, it is not overwritten.
- `previousSourceRevision` — the value `sourceRevision` held just before the latest repoint. Each repoint
  replaces it.
- Both optional fields must be full 40-character SHAs of existing commits that touched the page;
  `tests/page-provenance-core.cjs` checks this. They are not required to be ancestors of
  `sourceRevision`, because integrated worker commits are not.

## Inventory scan scope (2026-11-11)

`tests/page-provenance-core.cjs` walks the repository for static labels and skips `.git`, `node_modules`
and `.claude`. `.claude/` holds agent tooling, including git worktrees that are whole copies of the site;
their labels belong to those branches, not to this checkout, and made the test fail whenever a worktree
existed. No site page lives under `.claude/`.

## Cross-developer repoint — 2026-11-14 Claude Code

`why-nvme-is-fast` is an Antigravity original edition. The storage-series registrar (Claude Code) changed one
file in its directory (a search alias in `REGISTRY.json`, ee47aac908295e07b35b41d1fa6cb71fb5c00dbb), so the label
had to be repointed, but the new source revision carries `Built-By: Claude Code`, which does not prove the
`Antigravity` developer. The record therefore keeps `developer: "Antigravity"` and `kind: "original"`, sets
`originalSourceRevision` and `previousSourceRevision` to the creation commit fb63041c, and points
`provenanceEvidence` at `specs/reviews/why-nvme-is-fast-alias-move-20261114.md`, committed in the same commit, whose
heading names Antigravity and which states that the commit's own work is a mechanical alias move. This is the first
repoint where the repointing commit's builder differs from the edition's developer; later ones should do the same
(evidence note in the repointing commit) rather than relabel the edition or add a false `Built-By`.

## Promoting a parallel edition to the canonical URL — 2026-11-17 Claude Code

the owner (2026-11-17): where several agents wrote the same lesson, the canonical page is the better version. Four
Claude Code editions were promoted from `variants/claude-code/<slug>/` (kepler-orbits, acid-base-equilibrium,
bayes-diagnostics, photosynthesis; reasons in [reviews/lesson-version-choice-20261117.md](reviews/lesson-version-choice-20261117.md)).
How the lineage is recorded, so later promotions do the same:

- The variant directory and its `cc-<slug>` entry stay as they are (frozen audit trail).
  Exception: an edition retired by an explicit owner decision (2026-12-23) is replaced by a redirect page and its
  `cc-<slug>` entry is removed, since there is no labelled page left; see
  [claude-code-editions](claude-code-editions.md)「2026-12-23：退役」. Its files and record stay in git history.
- The canonical entry is keyed by the short slug and describes the promoted edition: `developer` and `kind` of the
  edition's author (here Claude Code · original), a new `edition` id, `sourceRevision` = the promotion commit, which
  carries that developer's `Built-By`. If the URL had a label (photosynthesis: Codex · revised), its `sourceRevision`
  becomes `previousSourceRevision` and the replaced edition is named in `originalAuthorship`; nothing else of it is
  kept in the record (the old page lives in git history).
- `originalSourceRevision` is not set: the edition's creation commit touched only `variants/`, and the core check
  requires a commit that touched the page and differs from `sourceRevision`. The creation commit goes into
  `originalAuthorship` instead. It is never overwritten once set, so a later agent should not fill it with a guess.
- The promotion commit is `authored` by the same agent and model as the variant's `Built-By`, because the paths already
  exist (AUTHORSHIP.md §4 allows `Derived-From` only for a file that first appears in the commit); a mechanical commit
  would keep the replaced page's authors as primary. If the variant's author is a different agent from the one doing
  the promotion, this does not work (a `Built-By` naming someone who did not make the commit is false): stop and ask
  the owner, as AUTHORSHIP.md §5 requires.
- The canonical page drops its "对照 Claude Code 版 →" link (it would compare the page with itself) and the label is
  written into the page in a separate mechanical commit once the promotion commit exists.
- power-converters was compared and kept as the Codex edition; its label and compare link are unchanged.

## Model and thinking depth fields — 2026-11-21

- Per [AUTHORSHIP.md](../AUTHORSHIP.md) §3 and §7, new and updated entries in `page-provenance.json` starting 2026-11-21
  also carry string fields `model` (exact model IDs / role split) and `thinking` (reasoning/thinking depth, or
  `thinking unavailable` / `on, effort unavailable` if the runtime exposes thinking presence without an explicit level).
- Legacy entries created before this update remain valid without `model` or `thinking`.
- When present on a template page's provenance record, `provenanceLabel()` emits `data-model="…"` /
  `data-thinking="…"` on `<details class="page-provenance">` and renders a localized summary paragraph
  (`模型：… · 思考深度：…` / `Model: … · Thinking: …`).
- A converted lesson with its own `legacyLayout.label` in `page.json` does not use `provenanceLabel()`. Before its record gets
  `model` / `thinking`, put `data-model="{{model}}"`, `data-thinking="{{thinking}}"` and the same summary paragraph in that
  label (example: `signal/systems/frequency-response/page.json`, 2026-12-23), or the core check stops every deploy.
- `tests/page-provenance-core.cjs` enforces that whenever `p.model` or `p.thinking` is present in `page-provenance.json`,
  the matching attribute and value appear in the page's static `<details class="page-provenance">` block.

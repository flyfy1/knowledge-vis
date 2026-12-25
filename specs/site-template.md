# Site template: pages from Markdown + components, one registry, generated links

- **Status: adopted 2026-11-16.** the owner approved the proposal with every recommended default (D1–D10), verbatim:
  「OK，就按照你的方案来吧。补设计图的话，你可以先通过 SVG 生成的方式去；如果需要画图的话，你可以通过我的 LLM proxy 去调用其他的 API 做图片生成」.
- Background, measurements and the prototype: [proposals/site-template.md](proposals/site-template.md).
  Where the two differ, this file wins.
- Phase 0 (tooling, no page converted) landed 2026-11-16. Phases 1–3 are below; the plan of record is in
  HANDOFF.md 「模板迁移与示意图补齐」. Phase 2 (the registry, §3b) landed 2026-11-16, not yet reviewed or deployed.

## 1. Decisions as taken

| # | Decision |
| --- | --- |
| D1 | One Markdown file per language (`content.zh.md`, `content.en.md`); the build checks parity mechanically. |
| D2 | Build-time rendering; outputs (`index.html`, `copy.zh.js`, `copy.en.js`, `refs.json`) are committed, so deploy stays `git archive \| rsync`. |
| D3 | Authorship follows content through a `Derived-From: <old> -> <new>` commit trailer (AUTHORSHIP.md §4, §9 entry 2026-11-16). |
| D4 | A mechanical migration does not repoint `sourceRevision`; the label credits the content. |
| D5 | Essays first, then lessons. `variants/claude-code/` is frozen; LeetCode keeps its pipeline and only gets chrome and registry rows. |
| D6 | Static `/en/` twins later, once essays are migrated. |
| D7 | Positional keys (`chN.pK`) plus explicit `{#key}` where a key is referenced or out of sequence. Renumbering shows as drift. |
| D8 | `KNOWLEDGE_PAGES` becomes generated (Phase 2); categories, subtopics, FEATURED and ESSAYS order stay hand-edited. |
| D9 | Prose references never become atlas edges. Missing edges are listed as a to-do. |
| D10 | The runtime 《title》 linker skips template pages (`site-nav.js`, `html[data-template]`); for them it is a build lint that suggests `[[slug]]`. |

## 2. Commands

```sh
node scripts/build-pages.cjs <page-dir>...      # write index.html, copy.zh.js, copy.en.js, refs.json
node scripts/build-pages.cjs --all              # every live page with a page.json
node scripts/build-pages.cjs --all --check      # in memory; exit 1 on drift, parity, refs, bindings, partials
                                                # also reruns each page.json generator in a scratch copy (§3a)
node scripts/build-pages.cjs --print-bindings <dir>   # each {=name}: its value and the keys that use it (exit 1 on build errors)
node scripts/build-pages.cjs --print-budgets <dir>    # inline-SVG diagram labels: room, zh / en share (§7)
node scripts/convert-essay.cjs <page-dir>       # migration: write sources next to a live essay and prove equivalence
node tests/site-template.cjs                    # fixture build, failure modes, converter round trip, site-nav skip
```

**Run `build-pages.cjs --all` a second time after the registry, navigation and atlas builds.** A page takes
facts from other pages — their titles, their section numbers and names, the anchors a back link may point at —
from data those builds write. When a change moves a section, the first pass builds some pages from the old
data, and `--all --check` then reports drift that is not in the sources at all. The second pass settles it.

- `--all` covers only registered live pages whose `page.json` has a `"layout"` (§3b). Untracked drafts and the
  fixture site are never included.
- An unregistered draft is built by naming its directory. Its page.json has no `"status"`, so the build reads
  slug, path, category, subtopic and stage from its `page.json` when that names `category` and `path`, else from its
  `REGISTRY.json` (and the title from there), and warns `draft: …`. The
  draft has no backlinks, related pages or provenance label, and no other page can `[[link]]` to it until it is
  registered. A `page.json` slug that differs from the slug registered for that directory is an error.
- `--no-chrome --no-prefill` rebuild the pre-template page byte for byte. They exist for equivalence checks;
  never commit their output.
- `--root <dir>` points every tool at another site root (the tests use `tests/fixtures/site-template/`).
- The Pages workflow runs `--all --check` before publishing and does not publish `templates/`.

## 3. Files of a migrated page

```
<category>/<subtopic>/<slug>/
  page.json         slug, kind, layout, scripts, version (the ?v= cache key), provenanceNote; optional prefill,
                    languages, dynamicKeys, generators, legacyLayout (§3a); once registered also category,
                    subtopic, stage, status, path, tags, order (§3b)
  content.zh.md     the Chinese text: front matter, chapters, directive blocks        (source, edit this)
  content.en.md     the same skeleton in English                                       (source, edit this)
  page.css          the page's own styles, inlined by the layout                       (source)
  figures/*.html    language-neutral partials: labs, diagrams, raw-HTML regions        (source, or generated:
                    a partial a page.json generator writes starts with <!-- GENERATED by <script> … -->)
  tools/*.cjs       optional: the page's own generators of partials (page.json generators)  (source)
  bindings.cjs      optional: prose numbers computed from models.js                   (source)
  models.js app.js  unchanged page code                                                (source)
  index.html copy.zh.js copy.en.js refs.json                                           (GENERATED, do not edit)
  REGISTRY.json BRIEF.md tests/                                                        (unchanged; §3b)
templates/layouts/essay.html   the essay layout (head, top bar, hero, TOC, sections, footer, scripts)
scripts/lib/template.cjs       registry, refs, inline Markdown, content parser, builder
```

### 3a. Optional page.json fields

| Field | Meaning |
| --- | --- |
| `"prefill": false` | no pre-fill (§8). |
| `"languages": {"en": "stub"}` | English is a structural stub while the translation is pending. The build warns, allows Chinese in `content.en.md`, and writes `data-lang-en="stub"` on `<html>`, so `app.js` can fall back to Chinese (§9a step 2). The default, `"native"`, makes Chinese text or `[EN pending]` in any English string a build error. |
| `"dynamicKeys": {"ch4.say": ["norm", "sub"]}` | keys a script builds at run time (`t('ch4.say.' + cls)`). Each `prefix.value` must be defined. Once a page declares any, every `t('x.' + …)` or ``t(`x.${…}`)`` prefix in its `scripts` must be declared too. |
| `"generators": [{"run": "tools/diagrams.cjs", "writes": ["figures/dg-*.html"]}]` | partials written by a script in the page directory. Each matching file must start with `<!-- GENERATED by tools/diagrams.cjs … -->` (the build strips that line when it inlines the partial). `--check` runs the generator in a scratch copy of the page directory and fails on any difference, so a hand edit to a generated partial is caught. A generator reads and writes only inside its page directory: `run` must be a relative `.cjs`/`.js` path with no `..` and `writes` globs under `figures/`, or the build fails and `--check` runs nothing (review 2026-11-16: a `run` of `../../…/x.cjs` reached the same absolute file from the page and from the scratch copy, and `--check` executed it). The rerun is not a sandbox: the generator is page code and must write through `__dirname`, as `tools/diagrams.cjs` does. |
| `"legacyLayout"` | whitespace of a converted hand-written page (§10). |

Every generated file says so in its first line (`<!-- GENERATED … -->`, `/* GENERATED … */`, refs.json
`"_generated"`). Category, subtopic, stage and status come from the registry fields of `page.json` (§3b); title and
desc from the content.

### 3b. The registry (Phase 2, 2026-11-16)

**One rule: a page is registered by a `page.json` with a `"status"`** (`"live"` or `"planned"`), in the page's own
directory. Everything else is generated from those files by `node scripts/build-registry.cjs` (`--check` in tests):

| Projection | What |
| --- | --- |
| `pages.config.js` `KNOWLEDGE_PAGES` | the block between `/* ===== GENERATED: KNOWLEDGE_PAGES …` and `/* ===== END GENERATED … */` (D8). The rest of the file (categories, stages, subtopics, FEATURED, ESSAYS order, the header) stays hand-edited. |
| `site-registry.json` | `pages` (place, kind, status, template flag, title, desc, `anchors`, owned `concepts`), `adapters.leetcode`, `concepts` (atlas nodes whose primary lesson is a registered page: page, anchor, title, merged aliases), `edges` (`ref`: every scanned link between live pages, `slug#chN` → `slug#anchor`; `seeAlso`: REGISTRY.json `relatedPages`), `backlinks` (what template pages render). One entry per line. |
| `CONCEPT-MAP.md` | the page → concept → anchor tables between `<!-- GENERATED:registry-concepts -->` markers, after the atlas appendix. Hand-written text elsewhere stays. |
| `specs/atlas-edge-todo.md` | D9: linked page pairs that no atlas edge covers (rule in its header). Never turned into edges. |

site-nav-data.js (build-site-nav.cjs) and the template build (build-pages.cjs) read the same registry through
`scripts/lib/template.cjs` `createSite`, which calls `scripts/lib/registry.cjs`.

**page.json kinds.**
- **Metadata-only** (no `"layout"`): a hand-written page. Fields: `slug`, `kind` (essay | lesson | demo | tool),
  `title` and `desc` `{zh, en}`, `tags`, optional `languages: ["zh"]`, `category`, `subtopic` (optional only for
  entrance pages such as `atlas/`), `stage`, `status`, `path`, optional `created` (`YYYY-MM-DD`, initial git creation
  date derived via `scripts/authorship.cjs` and projected into `pages.config.js` and `site-registry.json`), `order`.
  The seed commit wrote one for all 227 hand-written pages from their pages.config.js rows.
- **Template page** (`"layout"`): the fields of §3/§3a plus `category`, `subtopic`, `stage`, `status`, `path`, `tags`,
  optional `created` (`YYYY-MM-DD`), `order`. No `title` / `desc` (an error): they are the `# … {#hero}` heading
  (plain text; markup there is an error) and the front-matter `desc` of each `content.<lang>.md`.

**Checks** (each names the page.json): `path` equals its directory, and is `<category>/<subtopic>/<slug>/` when a
subtopic is given; category and subtopic exist in the hand-edited tables; stage, status and kind are known values;
`created` (when present) is a valid calendar date `YYYY-MM-DD`;
slugs and orders are unique; title, desc, tags are bilingual. Not scanned: `.git`, `node_modules`, `.claude`,
`.agent`, `.runs`, `tests/fixtures/`, `specs/`, `variants/`, `templates/`.

**Order.** The home page lists registered pages in block order (live first). It is page.json `"order"` (the seed
used 10 × the old position); a page without one goes after every ordered page, by path. So a new registration leaves
`order` out.

**Anchors are recorded.** A page that concepts, edges or atlas questions point into has its sections in
`atlas/graph/anchors.lock.json`. After registering a page, run `node tests/concept-anchors.cjs --add` (it records what is
new and changes nothing else) and commit the file; an unrecorded anchor fails the test (since 2026-12-25). When a recorded
section was renamed or moved, check by hand where each concept lands, then `--update <page>/`.

**Hand edits.** `--check` compares the block with what the page.json files give and says what happened: a row with
no page.json (pasted by hand: "write page.json, or run --adopt"), a field that differs from its page.json, a
page.json not yet in the block, or `KNOWLEDGE_PAGES` changed outside the fence. `--adopt` moves rows that have no
page.json into new ones (ordered last) and takes hand edits of existing rows into their page.json; on a template page
a title or desc that differs from the content is refused. The same command, on the unfenced file, made the seed commit.
- A plain run (no flag) refuses while the block holds a row that no page.json registers, and writes nothing: it used to
  drop such a row with only "wrote pages.config.js", and the `--check` hint pointed at the plain run (review
  2026-11-16). `--check` now says `--adopt` for that case. To unregister a page on purpose, delete its row from the block
  too. A hand edit of an existing row is still overwritten by a plain run (page.json is the source; `--check` names it).
- `--adopt` checks every row before it writes any page.json, and leaves a page.json alone when only its key order
  differs. An adopted row gets `max order + 10`, so it sorts before pages registered without `order` (by design: the
  seed order is kept; give it no special meaning).
- `build-pages.cjs <dir>` on a metadata-only page.json says so ("no layout … hand-written page") instead of failing on
  a missing `content.zh.md`.

**Two registrations at once (merge).** Each branch's run rewrites the same generated files, so a merge conflicts in
`pages.config.js`, `site-registry.json`, `site-nav-data.js` and `specs/atlas-edge-todo.md` (and `CONCEPT-MAP.md`,
`atlas/`, `search/` when both imported concepts). Resolve the hand-edited part of `pages.config.js` (KNOWLEDGE_ESSAYS,
subtopics) by hand, take either side of every generated block and file, then rerun `build-registry.cjs`,
`build-site-nav.cjs`, `build-pages.cjs --all` (and the atlas and search builds if concepts were imported) and commit.
Order needs no resolving: pages without `order` sort by path. A conflicted `pages.config.js` fails to parse, so the
scripts cannot run before the conflict markers are gone (simulated in the review: two drafts on two branches merge to
the same bytes as registering both on one branch).

**Commits (2026-11-16).** 75228954 tooling (inert until the fence exists); 71144070 the seed (`--adopt`: 227 new and 22
merged page.json files, the fenced block; pages.config.js window deep-equal to 356de782, regeneration byte-identical,
site-nav-data.js and all 22 template pages unchanged); c51930a1 concept refs through the search table and the stricter
language checks; 5de49541 the linked-from colon at 320 px (site-nav.css, include key sn-20261116b on all 249 pages).
- **Authorship gap (cannot be repaired by a commit):** 71144070's `Built-By` reads `script (…; run by Claude Code
  claude-opus-5-5)`, and the registry matches "Claude Code" in it, so `node scripts/authorship.cjs` shows the 227 new
  page.json files as `created: claude-code`, `primary: unattributed` (mechanical). They should read `created: script`;
  §10 warns about exactly this. Content is unaffected (no label credits a page.json). If the owner wants it corrected,
  227 `authorship/overrides.json` entries would be needed; only he may confirm them. Name the operating agent in
  the body or Verified-By next time.
- **Not in the Pages workflow:** `.github/workflows/pages.yml` runs `build-pages --all --check` but not
  `build-registry --check`; its sparse checkout leaves out `specs/` and `tests/`, so the check would see
  `specs/atlas-edge-todo.md` as missing. Adding it needs the check to skip that report there, or the sparse list to
  include it.

**Mode switch.** A `pages.config.js` without the fence is read the old way (rows from KNOWLEDGE_PAGES). The test
fixture site (`tests/fixtures/site-template/`) works like that; `tests/build-registry.cjs` covers both modes.

**LeetCode, variants, atlas, home, demos (D5).** Entrance pages (`atlas/`, `investment/atlas/`, `leetcode/`,
`demos/fable-flight/`, `demos/scarcity-moves/`) have metadata-only page.json files like any hand-written page; none is
converted. The 204 LeetCode lessons stay on their pipeline: `site-registry.json` `adapters.leetcode` lists them from
`leetcode/problems.config.js`, and they are not site pages for refs or backlinks. `variants/` is frozen and not in the
registry. The home page reads the generated block as before.

**Default edition (2026-11-19).** Each generated row carries `editions: {"claude-code": "variants/claude-code/<slug>/"}`
when that directory has an `index.html` (detected by `scripts/lib/editions.cjs`, never hand-written), and
`defaultEdition: "original"` when the page is pinned: an optional `page.json` field `"defaultEdition": "original"`
(the only allowed value), or automatically when `page-provenance.json` says the canonical page is itself by Claude Code.
`site-registry.json` adds `editions`, `pinnedBy` and `href` (where a page-level link goes now). The switch
`window.KNOWLEDGE_DEFAULT_EDITION` and the resolver `window.knowledgeEditionPath` are in the hand-edited part of
`pages.config.js`; page-level `[[slug]]` refs and related links in template pages follow it, anchored refs and backlinks
do not. Adding or removing a variant directory makes `--check` fail until the registry is regenerated. Rules, counts and
how to flip back: [claude-code-editions.md](claude-code-editions.md)「默认版本」.

**REGISTRY.json is not replaced yet (deferred).** The plan was "page.json replaces REGISTRY.json". It is not clean
now: REGISTRY.json carries the concepts (atlas import), essay tests read it, `scripts/test_index_pagination.cjs`
defines an essay as a live page with a REGISTRY.json, its `tags` differ from the card tags on 9 pages, and deleting
files is outside this phase. What landed: `atlas-import-registry.cjs <dir>` reads `page.json` `"concepts"` when
present, else `REGISTRY.json` (both is an error), and the registry reads concepts' `relatedPages` from either. Moving
concepts into page.json, page by page, and redefining "essay" as `kind: "essay"` is a later step.

### 3c. Lessons (Phase 3, 2026-11-16)

A lesson is a page whose strings live in an `i18n.js` table (`const STR = { zh: {…}, en: {…} }`) and whose body is
steps (`<section id="stepN">`) behind a step nav. `page.json` `"layout": "lesson"` makes it a template page; the same
`build-pages.cjs` builds it and `convert-essay.cjs` converts it (it recognises a lesson by an `i18n.js` and no
`copy.zh.js`, so conversion commits keep the one `Built-By` line of §10).

```
<category>/<subtopic>/<slug>/
  page.json        registry fields (title and desc stay here: a lesson's card title is not its <h1>), layout "lesson",
                   version (the ?v= of i18n.js), titleKey (the key <title> shows), enCjk, legacyLayout;
                   optional runtimeKeys, placeholderRepeats (below)                                     (source)
  content.zh.md    page-wide strings, then one "## <h2 text> {#stepN h2=<key>}" per step                   (source)
  content.en.md    the same skeleton in English                                                         (source)
  layout.html      a converted page's own frame: its head, header, nav, footer and scripts with {{slots}}  (source)
  figures/*.html   step markup that is not a plain keyed paragraph (stages, controls, cards)            (source)
  i18n.shell.js    the page's i18n runtime with /*@i18n-table@*/ where the table goes                   (source)
  style.css app.js unchanged page code                                                                  (source)
  index.html i18n.js refs.json                                                                          (GENERATED)
templates/layouts/lesson.html  the shared frame for a lesson written natively (no layout.html)
scripts/lib/lesson.cjs         compileLesson, buildLesson, convertLesson, splitI18n
```

**Content.** Keys are the table's own keys, flat and absolute (`s0e`, `nav0`, `docTitle`): app.js and the page tests
name them, so they survive unchanged. No positional keys.

```markdown
---
lang: zh
---

::: strings                                  ← page-wide keys (header, footer, <title>, app-only keys before step 0)
docTitle: 二维线性变换 · 一步一交互
:::

## 四个数，拖动整个平面 {#step0 h2=s0t}        ← <section id="step0">, its <h2 data-i18n="s0t">

::: strings
nav0: 0 网格变形                              ← the step-nav item of this step (nav=<key> when it is not nav<N>)
:::

第 0 步 · 钩子 {#s0k .step-kicker i18n=text}   ← <p class="step-kicker" data-i18n="s0k"> (rendered above the h2)

矩阵 **A** 不需要逐点…… {#s0e .explain}        ← <p class="explain" data-i18n-html="s0e">

::: html step0-1                             ← figures/step0-1.html and the keys it names
pIdentity: 单位矩阵
:::

::: strings                                  ← keys only app.js uses, with the step they belong to
s0say: 已运行 {n} 次
:::
```

- Heading attributes: `h2=<key>`; `h2id=<id>` (an `id` on the h2); `i18n=html` (`data-i18n-html`); `.class`;
  `nav=<key>`; `pre=N` (N blocks above the h2; the default is the leading `.step-kicker` paragraphs); `h2part=1` (the
  h2 is written in one of the step's partials, because its hand-written text was not its zh string, or because it sits
  inside a wrapper such as `<div class="finale">` that holds the whole step (15 lessons of batch B); the heading still
  defines the key).
- Paragraph attributes: `{#key}` always; `.class`; `tag=div|h3|h4`; `i18n=text` for `data-i18n` (default
  `data-i18n-html`). Inline Markdown and `[[refs]]` as in §4–5; the converter writes them only where they render back
  to the exact string.
- Anything else in a step (and every `<h2>` / paragraph whose value has a line break or edge spaces) is `::: html`.
  Lists, `:::` lab/diagram/footer, `###` and `---` are errors in a lesson.

**Frame.** `layout.html` (or `templates/layouts/lesson.html`) holds the page outside the steps. Slots: `{{generated}}`
and `{{htmlAttrs}}` (chrome), `{{title}}` (zh value of `titleKey`), `{{v}}` (`?v=<version>` on `i18n.js`), `{{up}}`,
`{{siteNavCss}}` / `{{siteNavJs}}` (from `build-site-nav.cjs`), `{{crumbs}}` (the static breadcrumb, where site-nav.js
mounted it: before the `<h1>`, or before an eyebrow/kicker line above it), `{{provenance}}`, `{{badges}}` (shared layout
only: the edition-compare link when `variants/claude-code/<slug>/` exists), `{{stepNav}}` (one item per step),
`{{steps}}` and `{{linkedFrom}}` (after `</main>`; its box is a `.step-inner`, centred like a step by
`section.site-xref` in `lesson-shell.css`, because the pages centre steps through their own `.step` rule). An unknown slot fails; a slot with
content to render but missing from the frame fails.

**legacyLayout** (converted pages; safe to delete, then the page shows drift until rebuilt):
- `section` (the step's open and close markup, `{id}` / `{n}` patterns or one string per step), `indent` and `leads`
  (whitespace before blocks), `mainGaps` (text between steps, including the hand-written `<!-- 步骤 N -->` comments),
  `stepNav` (`{item, end}` pattern, or `false` when the hand-written nav stays literal in `layout.html`);
- `filled`: the elements the hand-written page had pre-filled (`key`, `key#2`, `aria:key`). A build with
  `--no-prefill` fills exactly these, so the round trip is byte for byte; the normal build pre-fills every empty element
  (§8) anyway;
- `label`: the hand-written shape of the provenance label with `{{developer}}`, `{{edition}}`, `{{sourceRevision}}`,
  `{{short}}`, `{{scope.zh}}`, `{{scope.en}}`, `{{kind.zh}}`, `{{kind.en}}`, `{{model}}`, `{{thinking}}`; the values come
  from `page-provenance.json`,
  so a repoint is an edit there plus a rebuild. Without `label` the standard label (§8) renders.

**i18n.js.** Generated: a GENERATED comment, then `i18n.shell.js` with the table in place of the marker, written as
`{ zh: { key: "value", … }, en: {…} }` (identifier keys bare, so tests that look for `s0t:` or slice to `\n};` keep
working). The output name stays `i18n.js`, so `app.js`, `index.html` script tags and page tests are untouched. The
chrome's `site.*` strings are appended to both tables. `page.json` `version` is the `?v=` the layout's `{{v}}` fills
in; since 2026-12-24 that key no longer reaches the reader, because the build keys every own file by its content
(「缓存键」 below).

**缓存键 (cache keys).** Every script and stylesheet a page loads **from its own folder** carries
`?v=<first eight hex digits of the sha-256 of that file>`. `scripts/lib/template.cjs` `keyOwnFiles` writes them
while the page is built, for all three kinds of page, hashing a generated file (`i18n.js`, `copy.*.js`) from the
bytes the build is about to write. The same content always gives the same key, so a rebuild that changes nothing
changes no address and nothing is downloaded twice; a file that changes gets a new address by itself, and a key
cannot be forgotten or left stale, because nobody writes it by hand. `scripts/build-atlas-data.cjs
--bump-versions` writes the same kind of key for `atlas/index.html` (until 2026-12-24 it was an SGT date plus the
short sha of the last commit touching each file, which went stale when a file changed without a commit of its own).

`tests/cache-keys.cjs` walks every folder with an `index.html`, runs in the shared checks and in
`scripts/deploy-pi.py`, and distinguishes two cases. A folder with `content.zh.md` is built here: its key must be
exactly the one the content gives, so a stale key is an error. A folder built elsewhere — the old parallel
editions under `variants/claude-code/`, the LeetCode lane (whose own publisher writes twelve-hex content keys),
the two atlases, `demos/scarcity-moves/` and the unregistered drafts — must carry a key of some form, in whatever
form its builder uses; those keys were written once, from the files' content, on 2026-12-24, and their author
keeps them. Shared files (`../../../site-nav.js`, `search/concept-search.js`, …) keep the key their own builder
gives them. `page-provenance.css` sits at the repo root and every page links it with `../` steps, which the
own-file pattern skips, so 411 of the 425 pages that load it carried no key at all (measured 2026-12-24, on the
built pages and live). `keyRootShared` in `scripts/lib/template.cjs` now hashes it from the root file, and
`tests/cache-keys.cjs` checks that key exactly on the pages this build owns — 286 of them (measured 2026-12-24).
It checks nothing on the roughly 125 further pages that load the file without a key, because their folders are not
built here; they keep the unkeyed address until their own builder is taught the key. (An
earlier version of this paragraph named `i18n.shell.js` and `page.css` as the unkeyed files. That was wrong:
`i18n.shell.js` is a build source, named in the GENERATED comment of 184 pages and loaded by none, and no page
loads a `page.css` either — the layout inlines it.)

Why: an address without a key is kept by Cloudflare and by browsers for hours. On 2026-12-24 the live
`chemistry/matter/molecules-atoms/` threw `Cannot read properties of undefined` in Chinese, because the edge still
served an `app.js` from before a rebuild beside the new `i18n.js`, whose table no longer had a key that old code
asked for. The offline pack is unaffected: `scripts/build-offline-pack.cjs` stores each URL by its path without the
query, and `sw.mjs` falls back to a saved copy carrying another `?v=`, so a phone that already holds the site keeps
reading and refreshes in the background.

**Checks** (as §7, adapted): parity of skeleton, key set, `{v}` placeholders and link targets; every key a partial or
the frame names exists; an English string with Chinese fails unless `page.json` `enCjk` lists its key (the converter
records the keys that already do, such as a footer `二维线性变换 Linear Maps`); the D10 lint; raw-link warnings. No
registry-text check (the title stays in page.json). Warnings: `stale:` names keyed elements in `figures/` whose
hand-written text is not their zh string (the runtime replaces it; readers without JS see it).

**Batch B shapes (2026-11-16).** Each is recorded by the converter, so a conversion commit needs no hand edit:
- `<html lang="…">` stays as written in `layout.html` (79 lessons declare `en`, their language without JavaScript; the
  runtime sets it on load). No page.json field: the frame is the page's own. The build pre-fills the zh strings
  regardless, as for every lesson.
- `page.json` `runtimeKeys: ["stepWord", …]`: keys the markup names that a second `{zh, en}` table in `i18n.shell.js`
  defines (19 lessons merge a shared `COMMON` table into `STR` at run time: `back`, `stepWord`, `obsLab`, `foot`, …).
  They are not content: the build fails when content defines one, or when no other table in the shell defines it in
  both languages, and treats them as defined in the partial and frame checks. They are not pre-filled (the generated
  table does not hold them), as before conversion.
- **Step-0 pill at load (D1 for batch B).** These lessons do not load `lesson-shell.js`, so its first-step default
  (86e430f0) does not reach them. On the hand-written pages the deferred site-nav.js mounted the breadcrumb late, step 0
  sat inside the scroll spy's band for the first observation, and pill 0 was lit at load on some window sizes (in 102
  of 640 runs, 160 pages × zh 1280×800, 1280×950, 390×844 and en 1280×800, the hand-written copy lit it and the build
  did not; 336 runs lit nothing on either, 201 lit it on both, 1 lit it only on the build). `site-nav.js` now does the same as
  lesson-shell.js on `html[data-template="lesson"]` without a `lesson-shell.js` script: on a plain navigation at
  scroll 0 with no `#fragment` and nothing lit, it lights the first `.step-nav` link. Some of these pages have no
  working spy (nothing is ever lit live); there it withdraws the default once step 0 has left the window entirely
  while it is still the only lit item, and it stops as soon as anything else is lit
  (tests/site-nav-browser.cjs: cell-structure, binary-search). 67a0a991 withdrew it once step 0 was out of the upper
  40 % of the window. 84 of these pages have a spy band that ends at 40 % (`rootMargin` `-30% 0px -60%` or
  `-25% 0px -60%`), so the withdrawal ran in the scroll event just before the spy's IntersectionObserver callback lit
  step 1, and a wheel scroll showed no lit pill for a frame between 0 and 1 where the hand-written page went from 0
  straight to 1 (Phase 3b review: cell-structure and pid-control at 1280×800 and 390×844). Since every spy band lies
  inside the window, step 1 has crossed it by the time step 0 is gone.
- **Linked-from padding.** `site-nav.css` pads the block with the page's `--gutter` or 16px, but 55 of these pages
  narrow `.step` to 12px side padding in their own media query (640–760px), so at 390/320 the block's heading sat 4px
  further in than the steps' on 45 pages with a block. `site-nav.js` now copies the side padding of `#step1` (else the
  first `.step`) onto the block on load and resize (lessons without lesson-shell.css only; without JavaScript the
  4px stays). Measured on all 111 pages with a block at 1280/390/320: 0 off (was 0/45/45).
- `page.json` `placeholderRepeats: ["s5roImp"]`: keys whose zh and en strings use the same placeholders a different
  number of times (fractions zh 「读作 {q} 又 {d} 分之 {r}」 has no English counterpart). Parity then compares the set of
  placeholders instead of the multiset; a different set still fails (chicken-rabbit, fractions, polygon-angles).

**Pre-fill and aria.** Every empty keyed element is pre-filled as for essays. `aria-label` is pre-filled only when the
page's runtime (`i18n.shell.js` or `app.js`) translates `data-i18n-aria`; most lesson runtimes do not, and a Chinese
`aria-label` would then stay Chinese in English. The static breadcrumb's `aria-label` is therefore missing from those
pages' HTML. On the hand-written pages site-nav.js named the breadcrumb it mounted, but it skips `html[data-template]`,
so the converted lessons first shipped with an unnamed breadcrumb landmark (14 of 17; the Phase 3a review). Since
then site-nav.js, on a template page whose `nav.site-nav` has no `aria-label`, sets 页面位置 / Breadcrumb from
`<html lang>` and follows it on a language switch (tests/site-nav-browser.cjs, convolution zh and en). A pre-filled
label (runtime translates `data-i18n-aria`) is left alone.

**Backlinks.** A link in a lesson is credited to its step: the linked-from row on the target reads
`《课名》：该课第 N 步 → 本页第 M 章` / `Title: its step N → this page chapter M`, and a lesson's own linked-from block
names steps (`本页第 N 步` / `this page step N`).

A label has to name something the reader finds on the page it points into, so it says what that page prints beside
the section (`scripts/lib/sections.cjs`, read from the target's `content.<lang>.md`, or from its hand-written
`index.html` where there is none - never from a built page, so that a `--all` run does not depend on build order):

- the section's kicker prints a number (`第 6 步 · 小结`, `第 2 / 6 · 电容`, `STEP 2 · 平衡态`, `Step 2 · Capacitors`)
  and the label names that number. A lesson that prints its sections in another order than its anchors run declares
  the printed numbers in `page.json` (`"stepNumbers": {"6": 7}`);
- the section prints no number - most lessons print none, carrying a heading and a menu entry and nothing else -
  and the label quotes the menu entry instead: `该课「两波相加」`, `its “Adding two waves”`, `本页「小结」`. A long
  entry is cut at its first break (`1 Discounting: what future money is worth today` → `1 Discounting`) and then at
  a word boundary, so that a row of labels stays a row.

`tests/step-labels.cjs` fails on a label that names a number its target does not print, and on a quoted name the
target does not use. Before 2026-12-24 every label named a number: 2,936 of the 4,564 named one that was nowhere on
the page they point into, and 54 of those contradicted a number the menu does print (frozen-bubble's `#step1` is
`02 看冰晶移动`).

A link inside a step's `::: html` partial (`figures/<name>.html`) is
credited to the step that names the partial, like a keyed paragraph (`scanLinks`, template.cjs). Until the Phase 3a
review it was not: about 37 links in the 17 converted lessons' partials (mostly the step-6 "where next" cards) gave
source-less rows (`《课名》：→ 本页第 N 步`), next to a credited row for the same target in kalman ↔ eigenvectors.

### 3d. Framed pages (2026-12-23)

`page.json` `"layout": "framed"` is for a hand-written page whose text moved to Markdown while its HTML stayed its own:
its head, hero, sections, labs and footer differ from the shared layouts, and rebuilding it on one would have changed
titles, descriptions, links or visible blocks. New pages use `essay` or `lesson`, not this.

```
<page>/
  page.json        registry fields (title and desc stay here) plus "layout": "framed"                     (source)
  layout.html      the page's HTML without its text, with {{prose:NAME}} slots                          (source)
  content.zh.md    every string, in page order                                                          (source)
  content.en.md    the same skeleton in English                                                         (source)
  i18n.shell.js    lessons only: the i18n runtime with /*@i18n-table@*/ where the table goes            (source)
  index.html, copy.zh.js + copy.en.js (or i18n.js)                                                      (GENERATED)
```

A content file has three kinds of blocks:

```markdown
## 四种东西，三类微生物 {#ch1.title}          ← a string whose element is in layout.html

::: strings                                    ← strings for elements in layout.html or read only by app.js
toc.ch1: 时间线
ch3.data:= [1, 2]                              ← := a JSON value that is not a string
:::

::: prose ch1                                  ← fills {{prose:ch1}}: these lines make the elements
酱油要过三关…… {#ch1.law .law}

做法各地不同…… **第一步，制曲。**…… {#ch1.p1}

### 从制曲到装瓶 {#ch1.model.title}

- 第一条 {#ch1.c1}
:::
```

- To add a paragraph, list item or subheading inside a prose block, add a line with a new `{#key}` to both languages.
  Adding anything else (a section, a lab, a table) also needs `layout.html`.
- Line attributes: `.class`, `tag=div`, `style="…"`, `i18n=text` (`data-i18n`, the text as written; the default is
  `data-i18n-html`, with `**bold**`, `*em*`, `` `code` `` and `[[refs]]`). Headings default to `data-i18n`
  (`i18n=html` for the other). A `{.class}` line before a list sets the list's class.
- `{{provenance}}`, `{{siteNavCss}}` and `{{siteNavJs}}` render as on template pages.
- Where the page's HTML also holds a string from the table, it is filled from the content too: `fill=1` on a prose
  line (the element carries the Chinese string), or `{{zh:key}}` / `{{en:key}}` in `layout.html`.
- `page.json` `"table": {"type": "none"}`: no string table; `layout.html` takes every string by `{{zh:key}}` / `{{en:key}}`.
- `page.json.missingKeys` lists keys the hand-written page already named without defining (the reader sees the key).
- A lesson that kept its table inside `app.js` first has it moved to `i18n.js` by
  `node scripts/move-strings.cjs <page-dir>`; sentences built from live values stay in `app.js`.
- Never put an edit in the generated `index.html`, `copy.*.js` or `i18n.js`: the next build drops it. When a merge
  brings such an edit (a branch made before the page was converted), move it into `content.*.md` before building.
- No chrome, pre-fill or `data-template` is added, so `site-nav.js` treats the page as hand-written and link scans
  read the generated copy tables, as before conversion.
- Checks: the same prose structure and key set in both languages, every slot filled and every block placed, every
  key `index.html` names defined, and drift under `--all --check`.
- Conversion: `node scripts/convert-essay.cjs <page-dir> --framed` writes the sources and requires the rebuilt
  `index.html` to be byte-identical apart from the GENERATED line and both tables deep-equal; then
  `build-pages.cjs <page-dir>`. Copy-table comments are not carried over, except a file's opening comment.
- `tests/markdown-sources.cjs` fails when a registered lesson or essay has no content files.

## 4. Content format

```markdown
---
lang: zh
title: 硬盘里到底是什么 · 一篇可以动手的长文      ← doc.title (and <title>)
desc: 机械硬盘和固态硬盘里装的东西完全不同……       ← doc.desc (and meta description)
---

::: strings                                        ← page-wide strings, absolute keys
nav.back: ← 知识图谱
:::

# 硬盘里到底是什么 {#hero}

::: strings
kicker: 计算机 · 存储 · 一篇可以动手的长文
:::

一块机械硬盘和一块固态硬盘……<br>为什么…… {.sub}

## 盘片与磁头 {#ch2}

::: strings
toc: 盘片与磁头                                    ← toc.ch2
:::

机械硬盘读一小块数据，大部分时间不在读，而在等…… {.law}

想象从一张转着的黑胶唱片上找一句歌词……             ← ch2.p1

::: diagram dg-hdd keys=dg.hdd                     ← figures/dg-hdd.html + its strings (dg.hdd.cap, dg.hdd.arm…)
cap: 图 2　盘片、磁头和磁道（示意，不按比例）。
arm: 磁头臂
:::

::: lab ch2-model                                  ← figures/ch2-model.html + its strings (ch2.model.title…)
model.title: 一次 4 KB 随机读
say.full: 平均寻道 {s} 毫秒……                       ← {s}: filled by app.js at run time
:::

用 7,200 转……平均寻道 {=ch2.seek} 毫秒……             ← {=…}: bound at build time from models.js
[[why-nvme-is-fast#ch1|「NVMe 为什么这么快」第一章]]给机械硬盘……

### 已确立 {#h.est .sub3}                            ← ch2.h.est

- 第一条 {#e1}                                      ← ch2.e1 (list items always carry a key)

模型的边界：…… {.take}                              ← ch2.limit

::: footer
Markdown paragraphs, separated by blank lines.
:::
```

**Page-wide keys.** The layout names these keys, so every page defines them, or the build fails:
- front matter `title` and `desc`;
- in the first `::: strings` block (before `# … {#hero}`): `nav.back`, `nav.lang`, `toc.label` and `toc.title`;
- in the hero's `::: strings`: `kicker`;
- one `::: footer`.

**Keys.**
- A paragraph without a class gets the next positional key, `<chapter>.p1`, `p2`… The counter runs through the
  whole chapter, labs included.
- `.law` maps to `<chapter>.law`, `.take` to `<chapter>.limit`, and a hero paragraph to `hero.<first class>`.
- Anything else needs `{#key}`. Keys written inside a chapter are relative (`f.seagate` → `ch9.f.seagate`). A key
  whose first segment is a section id is absolute.
- `keys=<prefix>` on a block makes its entries relative to that prefix instead.
- Trailing attributes: `{#key .class tag=div style="…"}`. A line holding only `{.class …}` applies to the next
  list or paragraph.

**Inline.** `**bold**`, `*em*`, `[[ref]]`, `{=name}`, `{v}` (runtime, untouched), and raw inline HTML for
the rest (`<br>`, `<span class="tag m">`, external `<a href>`). Escapes `\*`, `\[`, `\{`, `\\` give the
literal character. A paragraph that would read as block syntax (`- `, `1. `, `#`, `:::`, `{#`, `<!--`) starts
with a backslash, which is dropped.

Inline code (2026-12-10): `` `text` `` becomes `<code>text</code>` (the page's own `code {…}` rule styles it) in
every key the page shows as HTML (`data-i18n-html`: paragraphs, list items, footer, lab/diagram HTML keys). In keys
shown as text (`data-i18n`: headings, TOC) the backticks are dropped; keys only app.js reads keep them as written.
The inside of a span is shielded from `*em*` / `**bold**` / `[[ref]]` (`` `KEYS *` ``), `{=name}` still fills in,
author-written entities (`&lt;`) stay and a bare `<` or `&` is escaped. Before this, the backticks were shown
literally (10 computing essays, fixed 2026-12-10).

**Directives.** Each `::: <type> <name> [keys=<prefix>]` block holds `key: value` lines (a value that starts
or ends with a space, contains a line break or starts with `"` is written as a JSON string).
- `strings`: labels, units, aria text, live sentences. `toc:` and the hero's `kicker:` are special.
- `lab`: an interactive figure. Its DOM is `figures/<name>.html`, owned with `app.js` because `app.js` binds
  to its ids. It renders inside `<div class="wide">`.
- `diagram`: a static schematic (STANDARD.md §4a). Its markup is `figures/<name>.html`, inside the prose
  column. It comes in two shapes, both with all labels in the block:
  - **(a)** the shell `app.js` fills (`<figure class="dia" data-dg="x"><div class="svg"></div><figcaption …>`),
    with every label `app.js` reads (`dg.x.*`) listed in the block even when the partial does not name it;
  - **(b)** an inline `<svg viewBox …>` whose `<text>` elements carry `data-i18n` keys.

  Numbers drawn on a diagram use `{=name}` like prose, or come from `models.js` in `app.js`.
  - `place=wide` (`::: diagram dg-d1 keys=d1 place=wide`) puts the diagram in its own `<div class="wide">` between
    prose columns, as a lab is (how-pcie-works).
- `html`: any other raw region inside the prose column (a table, a hand-built grid). Keys it names go in the
  block. The converter uses it wherever a region is not prose, a list, a lab or a diagram.
- `footer`: Markdown paragraphs, all under the one key `footer`. `::: footer wrap=none` is one paragraph without
  `<p>` (older pages). When every paragraph ends in `{#key}`, each is its own key `footer.<key>` and renders as
  `<p data-i18n-html="footer.<key>">` in the footer column (how-sas-works: `{#sources}`, `{#models}`, `{#ai}`).

**Prose columns.** A chapter's prose sits in `<div class="wrap">`; a lab or a `place=wide` diagram ends it, and the
prose after starts a new one. A line holding only `---` inside a chapter ends the column without a lab, so two
columns follow each other (how-sas-works ch7). A paragraph that is literally `---` starts with a backslash.

A partial is language-neutral. It holds no text, only `data-i18n` / `data-i18n-html` / `data-i18n-aria`
keys, and the build fails if it names a key no block defines.

## 5. Cross-references

| Syntax | Resolves to | Text |
| --- | --- | --- |
| `[[slug]]` | `../slug/`, relative to this page | the target's title in this language |
| `[[slug#ch7]]` | `../slug/#ch7` | target title |
| `[[slug#ch7\|text]]` | same | as written |
| `[[#ch3\|text]]` | `#ch3` on this page | as written |
| `[[concept:id-or-alias]]` | the concept's primary page and anchor in the atlas | the concept title |

- The build fails on an unknown slug, an anchor the target does not have, an unknown or ambiguous concept (an
  alias owned by two concepts is an error, never a guess), and a zh and en ref that point to different targets.
- Prefer `[[…]]` to a hand-written `<a href="../…">`. Raw links still work. The build warns when one points
  at no live page or a missing anchor, and compares targets between languages, in either quote style.
- The lint (D10) warns about a mention of another live page's title that is not a link. It matches what the
  runtime linker (`site-nav.js`) links on hand-written pages: zh 《title》, en “Title” with an optional `,` or `.`
  inside the closing quote and `'` / `’` interchangeable, and `<cite>Title</cite>`. It never rewrites prose; decide,
  then write `[[slug]]` or leave the quotation. When a hand-written page is converted, every lint line is a link
  readers have today; the Phase 1 batch A review found the first version missed `“Title.”` (2026-11-16).
- Concepts resolve through the table search uses (Phase 2): `atlas/data.js` node ids, titles and aliases (the aliases
  already merged from the node, `atlas/graph/aliases.json` and the essay fragments), each compared after
  `search/concept-search.js` `squash` (NFKC, lower case; spaces, hyphens, middle dots, apostrophes ignored), so
  `[[concept:Cache-Line]]` finds "cache line". It stays an exact match: search's prefix and contains scoring is not
  used, so `[[concept:写放大]]` does not resolve (the NVMe concepts are titled「写放大、垃圾回收与 Trim」and aliased
  「写放大 WAF」). A term two concepts own is an error naming both (40 such terms in atlas/data.js on 2026-11-16).

## 6. Numbers: bindings

```js
// bindings.cjs, language-neutral; translators never see it
module.exports = M => ({ 'ch2.seek': M.fmt(M.disk.random(7200, 1).seek, 1) /* … */ });
```

`{=ch2.seek}` in both files becomes the string at build time. An unknown name fails. A binding no paragraph uses
also fails, so typing a number over a binding is caught. Page tests keep pinning prose numbers. Bindings are added
chapter by chapter when the prose is next edited, not during migration.

## 7. The checks (`--check` and every build)

- **Drift:** each output equals a fresh build.
- **Parity:** the same block skeleton in zh and en (blocks, keys, figures), the same key set, the same `{v}`
  multiset per key, the same `{=…}` per key, and the same link targets per key.
- **Refs:** as in §5.
- **Bindings:** every name known, every binding used.
- **Partials:** each exists and names only defined keys.
- **Layout keys:** every `data-i18n*` key in the built page, including those the layout and chrome name, is
  defined (§4 「Page-wide keys」).
- **Languages:** unless `page.json` says `"languages": {"en": "stub"}`, no English string holds Chinese text (also inside
  an attribute, `<abbr title="目录">`) or `[EN pending]` in any case (§3a). A stub on a registered page is an error,
  on a draft a warning (follow-up review 2026-11-16 §5).
- **Registry text:** `REGISTRY.json` `title.<lang>` equals the `# … {#hero}` heading and `desc.<lang>` equals the
  front-matter `desc`; a registered page's `pages.config.js` title equals the heading too. Edit them together
  (they merge in Phase 2). The SIMD review found an English desc an order of magnitude off the registry's.
- **Dynamic keys:** as declared in `page.json` `dynamicKeys` (§3a).
- **Generated partials:** headers as declared in `page.json` `generators`; under `--check` the generator's fresh
  output equals the committed partials (§3a).
- **Label room** (inline-SVG diagrams, shape (b)): for every `<text>` with `x`, `y` and `font-size` attributes in a
  partial's `<svg viewBox>` (none inside a `transform`), the build estimates the width of its string in each
  language. It fails when the string is wider than the viewBox leaves for its `text-anchor`, or when two labels on
  the same baseline overlap. The estimate uses rough per-character widths (CJK 1 em, Latin lower case about
  0.52 em, capitals 0.64, monospace 0.6). `--print-budgets <dir>` lists each label's room, its zh and en share,
  and about how many Latin or CJK characters fit.
  - Calibration (2026-11-16, how-a-cpu-does-math): every shipped label is at most 85% of its room and none
    overlap. Of the seven English labels its review had to shorten, the check catches the five that left their
    room or hit a neighbour (`positive`, `remaining bits OR-ed together`, `fused multiply-add: one rounding`,
    `rounded product (24 bits)`, `separate: two roundings`).
  - It misses the two that crossed a line (`wait for previous result` on its arrow, `spacing 1/8` under a leader
    line). Text over a line, labels drawn on a canvas and overflow inside controls still need the browser test and
    a screenshot.
- **Warnings (do not fail):** lint suggestions and raw links to missing pages or anchors.

Backlinks are generated. When a page gains a link to a migrated page, the migrated page's `index.html` and
`refs.json` drift, and `--all --check` fails until someone runs `node scripts/build-pages.cjs --all`. Run it
after registering a page or adding cross-links.

A backlink is a link written in another page's sources. For an unmigrated page those are `copy.zh.js`,
`i18n.js` and `index.html`. For a migrated page they are `content.zh.md` (compiled, so it has no `site.*` keys),
plus `figures/*.html`. Its `index.html` is not scanned, because pre-fill copies the copy table into it, and the
`site.*` keys are themselves generated backlinks. Scanning either would make links echo between migrated pages,
and one `--all` pass would no longer be final (review 2026-11-16). The generated `copy.zh.js` is not scanned
either: `--all` builds pages in order, so a page built early would read a later page's copy table from before
this pass and miss a link just added to its Markdown (Phase 1 batch A review, 2026-11-16). A link in a key outside `chN.*` (a diagram caption `dg.x.cap`, a lab
string) is credited to the chapter the block sits in; before, it showed as a bare `→ 本页第 N 章` with no source
chapter (how-a-nic-moves-packets ← storage-over-a-network ch6).

## 8. Chrome (what the layout adds)

- `<html data-template="essay">` and a GENERATED comment.
- A static breadcrumb with the site-nav markup and styles (`nav.site-nav`, `site-nav.css`).
- A "被这些页面引用 / Linked from" block (backlinks with source and target chapters) and "相关页面" (REGISTRY
  `relatedPages` minus backlinks), styled by `.site-xref` in `site-nav.css`. A row reads
  `《来源》：该文第 3 章 → 本页第 2 章` / `Source: its chapter 3 → this page chapter 2`: the first chapter is the
  linking page's, the second this page's.
- Their strings are `site.*` keys added to the page's own copy tables, so the page's i18n swaps them and the
  English CJK sweep needs no exemption. Content may not define `site.*` keys; the build fails on one, because
  page tests skip `site.*` in their link and number scans.
- The site-nav include lines come from `scripts/build-site-nav.cjs` (`includeLines`), so its `sn-` cache key
  has one source. `build-site-nav.cjs` never writes into a template page. It reports a stale one with the
  build-pages command. `site-nav.js` does nothing on `html[data-template]`.
- The provenance label is rendered from `page-provenance.json` plus `page.json.provenanceNote` (the free-text
  first paragraph). To repoint a label, edit `page-provenance.json` and rebuild. The AGENTS.md rule about
  `data-source-revision` / link / short SHA is then satisfied by the build.
- **Pre-fill:** the zh text inside every empty `data-i18n*` element and `aria-label` from `data-i18n-aria`, so
  readers without JS see the essay. Values with `{v}` placeholders are left to `app.js`. `"prefill": false` in
  `page.json` turns it off. `scripts/lib/prefill.cjs` holds `prefill` and its exact inverse `unprefill`, which page
  tests use to read the markup without it (§10 step 3).

## 9. How agents edit a migrated page

1. Edit `content.zh.md` and `content.en.md` together, keeping the skeleton identical. Edit `figures/*.html`,
   `page.css`, `page.json`, `bindings.cjs`, `models.js` or `app.js` as needed.
2. Run `node scripts/build-pages.cjs <page-dir>`, then the page's own tests and `--all --check`.
3. **Never hand-edit `index.html`, `copy.zh.js`, `copy.en.js` or `refs.json`.** The next build overwrites them,
   and `--check` fails until then.
4. Cache keys: when a script file changes, set `page.json.version` (same rule as specs/essays.md step 7) and
   rebuild.
5. Commit sources and outputs together with normal trailers. `page-provenance.json` `sourceRevision` follows
   AGENTS.md as before; the label in the page updates on rebuild.
6. Haiku translation: give it the whole `content.zh.md` and the contract below; it returns `content.en.md`.
   Then build. Parity failures name the key.

**Translation contract.** Translate the text only. Copy verbatim:
- everything inside `{…}`;
- the target part of `[[target|text]]` (translate only `text`; a bare `[[target]]` stays as is);
- every `::: …` line, every `key:` prefix and every `{#key .class}`;
- the front-matter keys.

Do not merge or split paragraphs or list items. Keep each diagram label within the room
`node scripts/build-pages.cjs --print-budgets <dir>` lists (the build fails above 100%; aim lower, the estimate is
rough), and give the translator that listing with the Markdown.

## 9a. Writing a new essay directly in Markdown

Native template essays (the first: how-a-cpu-does-math, 2026-11-16) start here. Everything in specs/essays.md and
STANDARD.md still applies; only the files differ. Its BRIEF.md lists the friction the first one met; the items
below marked *(2026-11-16)* are template features added for them, so the next essay does not need page code.

1. **Files.** Create these in the essay's directory:
   - `REGISTRY.json` (essays.md「Files」), which the draft build reads. Its `title` must equal the
     `# … {#hero}` heading and its `desc` the front-matter `desc`, in both languages (the build checks, §7);
   - `page.json`: `{"slug", "kind": "essay", "layout": "essay", "scripts": ["models.js", "copy.zh.js",
     "copy.en.js", "app.js"], "version": "<date>"}`, plus the optional fields of §3a;
   - `content.zh.md` (§4, including the page-wide keys);
   - `page.css`, `figures/`, `models.js`, `app.js` and `tests/`.
2. **Runtime.** The template ships no i18n runtime. `app.js` must apply the copy itself:
   - `document.title` and the `data-i18n` / `data-i18n-html` / `data-i18n-aria` fill, with `{v}` placeholders;
   - the `#langToggle` buttons and the stored language;
   - **English pending** *(2026-11-16)*: until `content.en.md` is translated, write it as a structural stub
     (same skeleton, `[EN pending]` text) and set `"languages": {"en": "stub"}` in `page.json`. The build then
     allows it and writes `data-lang-en="stub"` on `<html>`; `app.js` treats English as absent while that attribute
     is there (`const enStub = document.documentElement.dataset.langEn === 'stub'`). Remove the field when the
     translation lands: from then on Chinese or `[EN pending]` left in English fails the build. Do not invent a
     page-wide `meta.en` string for this (how-a-cpu-does-math did before the field existed).

   Copy that head from `computing/systems/how-a-cpu-does-math/app.js` (the first 50 lines).
3. **Styles.** No shared theme exists yet. Start `page.css` from a recent essay's `<style>` block and keep only
   the classes the page uses. The layout's classes (`topbar`, `hero`, `kicker`, `toc`, `ch`, `num`, `wrap`,
   `wide`, `law`, `take`, `lab`, `dia`) must be styled. Set `overflow-wrap: anywhere` on prose that can hold very
   long numbers (a 55-digit exact value overflowed at 390 px).
4. **Diagrams.** Shape (b), an inline `<svg>` in `figures/<name>.html` with `data-i18n` labels, needs no `app.js`
   code. Shape (a) needs drawing code in `app.js`. A diagram that should span the wide column is
   `::: diagram … place=wide`.
   - **Label room** *(2026-11-16)*: give every SVG `<text>` explicit `x`, `y` and `font-size` attributes and no
     `transform`, so the build can check it (§7). Run `node scripts/build-pages.cjs --print-budgets <dir>` and hand
     the listing to the translator with the Markdown. Narrow variants (360 units) leave about 40 Latin characters
     for a centred full-width label.
   - **Generated partials** *(2026-11-16)*: when a script draws the diagrams or a table (how-a-cpu-does-math
     `tools/diagrams.cjs`), declare it in `page.json` `generators` and make it write
     `<!-- GENERATED by tools/<name>.cjs … -->` as the first line of every file. `--check` reruns it and fails
     on a hand edit. Workflow: edit the generator, run it, then `build-pages`.
   - Literal text in a partial must be language-neutral (digits, symbols, format names such as FP32); the build
     does not judge this, the page test should whitelist it.
5. **Keys.**
   - Two labs in one chapter each define `model.title`; give the second `keys=chN.x` (the build reports a
     duplicate key otherwise).
   - Only `.law` and `.take` paragraphs get implicit keys. Any other class (`{.sum}`) needs `{#key}`.
   - **Keys only a script uses** *(2026-11-16)*: list them in `page.json` `dynamicKeys`
     (`{"ch4.say": ["norm", "sub", "zero"]}`). The build checks each exists, and that every `t('x.' + …)` prefix
     in the scripts is declared.
   - A table of numbers is either one key per cell or a generated partial (above).
6. **Build and test.** Run `node scripts/build-pages.cjs <dir>`; the `draft:` warning is expected until
   registration. Write `content.en.md` (§9 translation contract) and rebuild until parity passes. Then run the
   page tests, the canvas sweep and the independent review on the built output.
   - `node scripts/build-pages.cjs --print-bindings <dir>` *(2026-11-16)* lists every `{=name}` with its value and
     the keys that use it, so a reviewer of the Markdown can read the numbers.
   - Pre-fill puts Chinese into `index.html`. A test that inspects the markup reads it through
     `unprefill(html, Z)` from `scripts/lib/prefill.cjs` (§10 step 3), or the page sets `"prefill": false`.
   - The build does not see overflow inside a control (a squeezed range label spilling onto the next control).
     Keep a browser check that each control's children stay inside it (how-a-cpu-does-math `tests/browser.cjs`).
   - `[[slug]]` resolves only to live pages; name an unregistered sibling draft in plain text and link it when it
     is registered.
7. **Commit.** Commit sources and outputs together, never the outputs alone.
8. **Registration.** Follow essays.md「Registering」:
   - add the registry fields to `page.json` (`category`, `subtopic`, `stage`, `"status": "live"`, `path`, `tags`; §3b),
     remove `"languages": {"en": "stub"}` (an error on a registered page) and run `node scripts/build-registry.cjs`;
   - add the `page-provenance.json` entry and rebuild the page (the label is rendered from it);
   - run `node scripts/build-pages.cjs --all`, which picks the page up and refreshes backlinks;
   - run `node scripts/build-site-nav.cjs` (it does not edit template pages) and `--all --check`.

## 10. Converting a page (Phase 1 procedure)

Only convert a page no one else holds. Drafts written in the old pattern are converted after they are
registered.

1. `node scripts/convert-essay.cjs <page-dir>` writes the sources. Then it rebuilds without chrome and pre-fill
   and requires `index.html` to be byte-identical and both copy tables key-for-key equal. If they are not, it
   exits 1 naming the first difference, and the sources stay for inspection. The old `index.html` and copy
   files are not touched.
   - The copy tables have the same keys and values, but key order may differ, so `copy.*.js` are not
     byte-identical.
   - The page's `page.json` is its registry row (§3b). The converter merges the template fields into it (keeping the
     registry fields, dropping title and desc, which the content now holds). A failed run puts the original
     `page.json` back (the attempted one is `page.json.converted`) and leaves `content.*.md`, `page.css` and
     `figures/`; delete those before you retry or commit anything else.
   - A page with more than one `<style>` block is refused. Merge them in `index.html` in a commit of its own,
     then convert. how-a-gpu-computes had two; they were merged in bb10f897.
2. Run the page's `tests/models.cjs` and `tests/browser.cjs` on a `--no-chrome --no-prefill` build. Its
   `index.html` is identical to the old page, and its copy tables are equal key for key.
3. **Decide on pre-fill before the full build.** Most 2026-11-15 computing essays have a `tests/models.cjs` check
   that forbids CJK in `index.html`, and some match regexes that expect empty elements (`<figcaption …></figcaption>`),
   so they fail on pre-filled text. Resolve it per page, either way:
   - in a separate authored commit, read `index.html` in the test through `unprefill(html, Z)` from
     `scripts/lib/prefill.cjs`. It is the exact inverse of pre-fill (same file, so they cannot drift): it removes a
     value only where it sits in the element whose key it is, and an `aria-label` only where it equals that key's
     value. A hand-typed string, or extra text next to a value, survives and still fails the check
     (tests/site-template.cjs pins this). On a page that is not yet converted it is a no-op. Checks that count links
     or literal numbers over the copy table skip the generated `site.*` keys. This is what batch A did;
   - or set `"prefill": false` in `page.json`.

   Do not loosen any other assertion.
4. Run the full build (`node scripts/build-pages.cjs <page-dir>`), the page tests again and the canvas sweep.
5. Commit the sources **and** the rebuilt outputs in one commit, so that `--all --check` passes on every commit.
   The moment `page.json` exists, `--all` picks the page up, and the old hand-written outputs count as drift.
   - Trailers: `Built-By: script (deterministic, no model: scripts/convert-essay.cjs)` and
     `Authorship-Impact: mechanical`, plus the `Derived-From:` lines the converter prints. Since 2026-11-16 these
     include `index.html -> page.json` (page.json carries the provenance note) when the converter creates page.json;
     since Phase 2 every registered page already has one, so the line is not printed (AUTHORSHIP.md §4 honours it only
     in the commit that creates the file); the batch A commits wrote it by
     hand, the how-sas-works and how-pcie-works conversions (0c3676fa, 50e7421e) left it out, so their
     `page.json` reads as created by the script (follow-up review 2026-11-16).
   - Name the operating agent in the body or Verified-By, not in Built-By. A registered agent name there would
     attribute the commit to that agent (`authorship/agents.json`, first match wins).
   - `sourceRevision` stays (D4).

**`legacyLayout` in page.json** records whitespace of the hand-written HTML so step 1 can compare byte for byte:
- `join`: blocks written on the same line as the previous one;
- `compactLists`: lists on one line;
- `gaps`: blank lines between head, sections, main and footer (`afterProvenanceCss`: a blank line before the
  site-nav stylesheet, how-sas-works and how-pcie-works);
- `compactSections`: every section written on one line, no whitespace inside it (how-pcie-works);
- `compactToc`: the table of contents on one line.

It is safe to delete. Only whitespace between block elements changes, and then the page shows drift until it
is rebuilt.

**What the converter handles.**
- **Heroes:** kicker, title, paragraphs, label.
- **Chapters:** a `.wrap` with `.num` and `h2`, then prose, labs and diagrams. Prose is `<p>` or `<div>` with
  `data-i18n-html`, plus `class` and `style`.
- **Lists and headings:** `h3` with `data-i18n`, and `ul` / `ol` with keyed `li`.
- **Diagrams:** `figure.dia`, either shape. A `figure.dia` or `figure.diag` alone in a `<div class="wide">`
  becomes `::: diagram … place=wide` (how-pcie-works).
- **Two prose columns in a row** become `---` between them (how-sas-works ch7).
- **A footer of keyed paragraphs** (`<p data-i18n-html="footer.sources">…`) becomes a `::: footer` whose
  paragraphs end in `{#sources}` (how-sas-works).
- **Everything else** becomes `::: html`.
- **Links:** double-quoted site links become `[[refs]]` when the round trip is exact. Single-quoted ones stay HTML
  (converting them would change the copy value).

Older essays with other hero or section shapes need converter variants. Where a region cannot be reproduced
exactly, keep it as `::: html`.

**Round trips run in Phase 0** (scratch mirror, HEAD copies, 2026-11-16):
- **what-a-drive-is-made-of:** 317 keys, 9 labs, no diagrams. A working-tree draft with 8 diagrams in shape (a)
  also round-tripped.
- **how-memory-talks:** 459 keys, 10 labs, 11 diagrams in shape (a), 1 table as `::: html`.
- **how-a-computer-boots:** 608 keys, 10 labs, 13 diagrams in shape (a).

All three were byte-identical with both copy tables equal, and their `models.cjs` and `browser.cjs` passed on
the rebuilt outputs. The full builds passed too, the memory and boot essays with pre-fill off. Shape (b) is
exercised only by the fixture: no live essay has inline SVG diagrams yet.

The independent review (specs/reviews/site-template-phase0-review-20261116.md) ran the same round trip on
how-a-gpu-computes after merging its two `<style>` blocks in a scratch copy. It had 447 keys, 10 labs, 11 diagrams and
one `::: html` partial. `index.html` was byte-identical, both copy tables were equal key for key, and `tests/models.cjs`
passed (4516 checks). The full build failed only the CJK-in-`index.html` check of step 3.

**Phase 1 batch A (2026-11-16, computing/systems, committed, not pushed or deployed until reviewed).**
- **Converted (19):** what-a-drive-is-made-of, how-sata-works, how-usb-drives-talk, storage-over-a-network,
  how-memory-talks, coherent-interconnects, how-a-cpu-runs-a-program, how-a-cpu-guesses-ahead, how-cpu-caches-work,
  how-a-computer-boots, how-the-os-talks-to-hardware, how-pixels-reach-a-screen, how-power-reaches-the-cpu,
  how-a-nic-moves-packets, how-cores-share-memory, how-virtual-memory-works, how-a-gpu-computes,
  how-a-computer-is-wired, how-thunderbolt-works, in commits fca24bb5 … 8b2dac73 (that order). One mechanical commit per page; each round-tripped byte for byte
  at 42fba818 before its `version` bump, and `--all --check` passes on every intermediate commit (checked in a
  `git archive` mirror, pages added in commit order).
- **Before them:** bb10f897 (whitespace in four pages, the missing `</head>` in how-a-computer-is-wired, the GPU
  `<style>` merge; no rendered change), 9a470caf (`unprefill`, page tests; authored), 42fba818 (labels repointed).
- **Pre-fill:** on for all 19. No converter change was needed.
- **Not converted in batch A:** how-sas-works (its footer is three keyed paragraphs, `footer.sources` / `.models` /
  `.ai`; the layout had one `footer` key) and how-pcie-works (whole sections on one line, diagrams as `figure.diag`
  in `.wide`). Both were converted in the template follow-up below. why-nvme-is-fast, why-compute-waits-for-memory
  and switches-that-compute are later batches.
- **Checked per page on the full build:** `tests/models.cjs`, `tests/browser.cjs` (zh+en 1280/390/320) and the
  canvas sweep all pass. Screenshots of hero, breadcrumb and linked-from block (memory, storage, wired; 1280 and
  320, zh and en) look right. One cosmetic point: at 320 px in English the breadcrumb wraps and its `›` separator
  starts the second line (site-nav.css). Fixed in the review: the separator now ends the first line (78c4ed90).
- **Lint:** the runtime 《title》 linker no longer runs on these pages (D10). The build listed 19 such mentions
  (for example 《NVMe 为什么这么快》 in storage-over-a-network ch5); the live pages had 20 runtime links (the lint
  missed `“Drives Across a Wire.”` in how-a-nic-moves-packets). The independent review
  (specs/reviews/site-template-phase1a-review-20261116.md) turned all of them into `[[slug#chN]]` refs in both
  languages, fixed the lint, and confirmed against the live pages that no link is lost. Two mentions the
  runtime never linked became links too, because parity needs the same targets in both languages: the zh
  「NVMe 为什么这么快」第五章 in what-a-drive-is-made-of ch6 (「」 quotes) and the unquoted English title in the
  how-virtual-memory-works footer.

**Template follow-up (2026-11-16, committed, not pushed or deployed until reviewed).**
- **Template:** d54606f9 added the layout and converter shapes the two pages needed, without touching their markup:
  keyed footer paragraphs, `---` between two prose columns, `::: diagram … place=wide`, and `legacyLayout`
  `compactSections`, `compactToc` and `gaps.afterProvenanceCss`. Every slot renders the old bytes when unused, so
  the 20 pages already migrated did not change. No normalisation commit was needed.
- **Order:** b44d5f06 (both `tests/models.cjs` read the markup through `unprefill` and skip `site.*`; authored),
  3259a4fd (labels repointed to it), 0c3676fa (how-sas-works converted), b5cdc9bd (its runtime links restored),
  then 50e7421e (how-pcie-works converted) and 21a4c2c8 (the how-sas-works label repointed to b5cdc9bd). Each conversion round-tripped byte for byte at its parent, with both copy
  tables equal, before its `version` bump; `--all --check` passes on every commit, and no other page drifted from
  either conversion.
- **how-sas-works:** 11 chapters, 469 keys, 7 labs, 10 diagrams, 2 `::: html` partials. Version 20261116c. Live
  `SiteNav.report()` showed three runtime links (zh ch1.p2, zh ch7.p1, en ch1.p2), the same three the lint listed;
  b5cdc9bd made them `[[what-a-drive-is-made-of#ch7|…]]` in both languages. In ch7.p1 the zh title and a separate
  `第 7 章` link became one link, like the English, so parity holds without an extra link. what-a-drive-is-made-of
  gained only a generated linked-from row (version 20261116c, label not repointed).
- **how-pcie-works:** 12 chapters, 555 keys, 10 labs, 12 diagrams (all `place=wide`), no `::: html`. Version
  20261116a. Live `SiteNav.report()` shows no runtime links in either language, and the lint lists none.
- **Checked on the full build:** `tests/models.cjs` (SAS 2152, PCIe 3993), `tests/browser.cjs` (zh+en
  1280/390/320, unchanged), canvas sweep (SAS 948, PCIe 1192 states), `--all --check` 22 pages,
  0 lint lines.

**Phase 3 batch A: lessons (2026-11-16, committed, not pushed or deployed until reviewed).**
- **Tooling** 8a781839 (authored), and e7e3b876 (authored: `lesson-shell.css` centres the linked-from block): `scripts/lib/lesson.cjs`, `templates/layouts/lesson.html`, the lesson path in
  `convert-essay.cjs`, step backlinks, `titleInContent` in the registry, tests/site-template.cjs §6 with
  `tests/fixtures/site-template/demo/basics/fixture-lesson/` (format in §3c).
- **Scope:** 19 pages load `lesson-shell.css/js` outside `variants/`. 17 converted, one mechanical commit each
  (`Built-By: script (deterministic, no model: scripts/convert-essay.cjs)`): linear-transform 9fadb994,
  central-limit-theorem 62914961, monte-carlo 4f942864, bayes-updating b3aaf0a3, eigenvectors b7befbf4,
  plate-tectonics 9d571f52, climate-energy 6a9dbed5, thermodynamics 496cd20d, frozen-bubble d24c5a8b, sampling
  49b20142, laplace 02911189, fourier b5630898, frequency-response 56539c21, lti-systems 1b1a645e, convolution
  ba3cd9e4, kalman 611830de, inverted-pendulum b5ce02fd. Each round-tripped at its parent (no chrome, no pre-fill:
  index.html byte-identical; both i18n.js tables equal key for key; the runtime around them identical), then
  `version` 20261116a and the full build. A commit also carries the regenerated `site-registry.json` /
  `specs/atlas-edge-todo.md` and the generated linked-from rows of already-converted pages it links to. `page.json`
  existed before (Phase 2), so there is no `index.html -> page.json` line; `content.zh.md` inherits the page's
  author through `Derived-From: i18n.js -> content.zh.md` (checked with `scripts/authorship.cjs`).
- **Skipped:** trigonometry (its zh table defines `s4bridge` twice; the second, English line wins, so zh shows English
  there, en lacks the key, and the page's own tangent-core test already fails on HEAD; the fix is the page owner's,
  as a separate authored change, then it converts like the rest); power-converters (no `i18n.js`: its steps are
  built by JS, nothing to convert).
- **Links:** live `SiteNav.report()` on all 19 lessons, zh and en, 1280, after scrolling through: 0 runtime
  auto-links, so no `[[ref]]` was added by hand. The converter itself turned inline links to registered pages into
  `[[refs]]` where they render back exactly (eigenvectors 5, kalman 2, frozen-bubble 2, linear-transform 1). The
  registry now credits lesson links to steps: ref edges 1084 -> 1093 (same pages, step anchors on the source side).
- **Checked on the full build** (scratch mirror identical to the commits except the `?v=` key): the pages' node
  tests and browser tests (same results as HEAD; lti-systems audio-browser times out on `#s2-audio-stop` on HEAD
  too, and sampling pair-core / convolution support-core read a pre-move commit with `git show` that is not in
  this clone, so they fail on HEAD too and pass with that read pointed at the current app.js), tests/lesson-shell.cjs,
  site-nav-browser (374), page-provenance-browser (272), home-concept-search (31), `--all --check` 39 pages with
  0 lint lines. Canvas sweep (1280/390/320, zh/en): 8 pages pass; 9 report findings, the same as the HEAD copy swept
  the same way (monte-carlo 612, bayes-updating 579, frequency-response 573, sampling 504, laplace 394, eigenvectors
  375, linear-transform 252, convolution 13, thermodynamics 2; the only differences are animation frames and a
  randomly dealt question), because the conversion does not touch app.js or the canvases. Those findings belong to
  the pages, not to this batch.
- **Visual check** against live (linear-transform, eigenvectors, frozen-bubble, convolution; 1280/390/320, zh/en,
  reduced motion): first-screen screenshots pixel-identical in 22 of 24. In the other two (convolution 1280, zh and
  en) the live page has step 0's nav pill lit at load and the build does not. Live, the pages' scroll spies light a
  step inside a band of the viewport (convolution: 40–50 % of its height); before the deferred site-nav.js inserts the
  breadcrumb, step 0 sits about 54 px higher, inside the band on some window heights, so the spy lights it, and it
  never clears a pill when a step leaves the band. The static breadcrumb puts step 0 at its final place from the first
  layout, below the band. The independent review measured it on all 17 (1280×800/950, 390×844): live lit step 0 at
  load where the build did not in 11 pages at some height (the af7030c6 copy served locally behaves like live; the
  final positions are identical). Since then `lesson-shell.js`, on a plain navigation at scroll 0 with no fragment,
  lights the first `.nav-step` when the spy has lit none; the spy's next match replaces it (all 16 pages that load
  it, plus reload and `#step3` deep links, checked). The three converted pages that do not load `lesson-shell.js`
  (linear-transform, climate-energy, plate-tectonics) never lit at load live either. The linked-from
  block first rendered flush left (the pages centre steps through their own `.step` rule, which the block does not
  carry); `lesson-shell.css` now centres it (see §3c), checked on all 17 pages at 1280/390/320 (left edge equal to
  the steps', no horizontal overflow).
- **Warnings left on purpose:** `stale:` hand-written text inside `figures/` that is not the zh string
  (eigenvectors 23, bayes-updating 4, sampling, fourier, lti-systems, frequency-response 1 each). Emptying them is
  a rendered change for no-JS readers, so it is a separate commit by the page owner. frequency-response links to
  `../../../atlas/?trail=…`, which the raw-link check reports as not a live page (resolveHref ignores query strings).

**Phase 3 batch B: lessons without lesson-shell (2026-11-16, committed, not pushed or deployed until reviewed).**
- **Reader fixes first** (authored, one commit per page; evidence note
  `specs/reviews/lesson-string-table-fixes-20261116.md` ffe4585a/df2524f1 for the Codex pages): the six tables that
  defined a `sNbridge` key twice, the second time in English, so zh readers saw English and en lacked the key
  (trigonometry 3a6596f3, parabola 1ae8d66f, circle-angles dcca0529, lever-pulley 1d15fdbe, pinhole-camera a2f3ce49,
  reflection-refraction cee87945); phonemes `next4` a253b912 and coordinate-plane `reset` 106ef3e8 (buttons read
  the raw key). Labels of the three labelled pages repointed in df2524f1 (old value to `previousSourceRevision`).
  particles-states 2a57bec4 turns its one live runtime auto-link (en step 4 “Molecules & Atoms”) into a real link
  in both languages (registry rebuilt in d9bebc9f; it was left out of 2a57bec4, so `build-registry --check` fails
  at that one commit).
- **Converter** 6f70a65a (authored; tests/site-template.cjs 216 -> 234 checks, the four new variant fixtures fail
  on the old converter): `<html lang="…">` kept literally in `layout.html`; a keyed `<h2>` wrapped inside a step's
  partial (`h2part=1`); `page.json` `runtimeKeys` for markup keys a shell table supplies (`stepWord` from a shared
  `COMMON` table); `placeholderRepeats` (format in §3c). bayes-diagnostics' `tests/static.cjs` skips `site.*` keys
  (c6dc52dc).
- **Chrome:** these pages centre steps with their own rules, so the generated linked-from block rendered flush left.
  `site-nav.css` c2905d2b centres and colours it on lessons that do not load `lesson-shell.css` (the commit message's
  “128 of 160 pages” is loose: the first measurement found 272 of 336 measurements off, 112 pages with a block × 3
  widths); include key `sn-20261116c` on all 249 pages in its own mechanical commit d150036e. Step-0 pill (D1):
  67a0a991 (§3c). trigonometry's lesson-shell includes moved to `?v=20261116` in 009c48b3 (aeeae125 pattern).
- **Conversions:** 160 pages, one mechanical commit each (`Built-By: script (deterministic, no model:
  scripts/convert-essay.cjs)`, one `Derived-From:` per new file), from blood-circulation 8ed4b909 to fractions e4ecbf56
  (`git log --grep 'Phase 3 batch B'`). Labelled authors: Codex 12, Claude Code 4, unlabelled 144. Each
  round-tripped at its parent (index.html byte-identical, both tables equal key for key, runtime identical), then
  `version` 20261116a and the full build; a commit also carries the regenerated registry files and the linked-from
  rows of other template pages it links to (their `version` gets one letter only when it still equals origin/main's).
  Before the real run, the whole sequence was rehearsed in a clone (all 160 ALL DONE). `content.zh.md` inherits the
  original author (checked with `scripts/authorship.cjs` on dna-replication, attention-mechanism, complex-numbers,
  particles-states).
- **Links:** live `SiteNav.report()` on the 161 candidates, zh and en: one runtime link (particles-states, fixed
  above), so no other `[[ref]]` was needed; `--all --check` reports 0 lint lines (199 pages).
- **Checked:** the 15 converted pages with node tests pass on the full build except interference phase-core and
  standing-wave boundary-core, which fail on HEAD too (they `git show` pre-move paths). Browser tests on the repo:
  complex-numbers keyboard, trigonometry tangent, lens focus, reflection snell, interference phase, standing-wave
  boundary and phase pass; pinhole-camera geometry-browser times out on the atlas page's hidden `pinhole-ratio`
  button on the pre-conversion copy too. tests/lesson-shell.cjs, site-nav-browser (384), page-provenance-browser
  (272), home-concept-search (31). Playwright on all 160 (HEAD copy vs build): breadcrumb count, aria-label, `lang`,
  h1, page errors equal in all 640 runs; lit pills as above, and after the D1 change equal after scrolling to step 3,
  a reload there and a `#step2` deep link on 159 pages, never more than one lit. Canvas sweep not run: the
  conversion does not touch app.js or any canvas.
- **Open at commit time, settled by the independent review** (specs/reviews/site-template-phase3b-review-20261116.md):
  the 4 px linked-from offset at 390/320 (45 pages) is fixed in `site-nav.js` (§3c "Linked-from padding"); the
  lever-pulley `#step2`/`#step3` "short landing" is not a defect: the page sets `html{scroll-behavior:smooth}` and the
  build fires `load` about 0.9 s earlier than the hand-written copy, so a reading taken a fixed time after `load`
  caught the smooth scroll still running (both land at 76 px after 4 s, and the hand-written copy also reads short when
  sampled early); the pill gap between step 0 and step 1 is fixed in `site-nav.js` (§3c D1). Still open, all
  pre-existing (same on the d150036e copy): overflow at 390/320 in rsa-encryption (27 px) and at 320 in fractions
  (23 px zh, 35 px en) and coordinate-plane en (2 px); 16 `stale:` warnings (hand-written text in `figures/`, page
  owners' call); integral and frequency-response link to `atlas/?trail=…` (reported as not a live page).

**Phase 3 batch C: the five lessons batch B skipped (2026-11-17, committed, not pushed or deployed until reviewed).**
- **Which version first.** Each of the five has a Claude Code twin in `variants/claude-code/<slug>/`. Per the owner
  (2026-11-17, "where more than one agent wrote the same lesson, use the better version") both were compared as a reader
  is served (science, depth, interaction, bilingual text, own tests, canvas sweep, screenshots, incoming links);
  comparison and reasons in specs/reviews/lesson-version-choice-20261117.md. The Claude Code edition replaced
  kepler-orbits (408201ac), acid-base-equilibrium (b383c6dc), bayes-diagnostics (a3a44e7d) and photosynthesis
  (5f94f8bc); power-converters stays the Codex edition (comparable quality, and the atlas circuits region is built on
  its steps). Promotion commits are authored by Claude Code (claude-opus-5-5), the variants' own author (Derived-From
  cannot apply to paths that already exist); labels in 1eec3614; lineage rules in specs/visual-page-provenance.md
  "Promoting a parallel edition". The skip reasons of batch B went with the replaced pages (`<noscript>` in `<main>`,
  no string table, a runtime without `data-i18n-html`, `step-*` ids).
- **Before converting:** bayes-diagnostics' old anchors moved in the promotion commit (atlas `#step-posterior` ->
  `#step3`, `#step-likelihood` -> `#step2`, numbers-lie `#step-prior` -> `#step1`); generated files in 81f8ff07;
  acid-base's 12 links built by a helper `a()` written into its table as plain strings (5ac069a2, tables deep-equal);
  `?v=20261117` on the promoted pages' app.js, model.js and style.css (2afe5d0c; same URLs, different code, and JS is
  cached 4 h); photosynthesis' link test drops query strings (2d6f3d5a, for the static breadcrumb); labels repointed
  each time (4a4db6ea, 167973f2, 58df5b17); registry rows after 5ac069a2 in d011a06c.
- **Conversions** (mechanical, `Built-By: script`, one `Derived-From:` per new file): kepler-orbits c95ef919 (7 steps,
  130 keys), acid-base-equilibrium 5ac22d79 (6 steps, 109 keys), bayes-diagnostics 0e474801 (7 steps, 119 keys),
  photosynthesis c95ff8f9 (7 steps, 139 keys). Each round-tripped at its parent with no converter change (index.html
  byte-identical, both tables equal key for key, runtime identical), then `version` 20261117a and the full build;
  photosynthesis was re-converted in a copy of its parent after the label repoint, with identical sources. Each commit
  carries the regenerated registry and the linked-from rows of the template pages it links to (versions 20261117a).
  The variants' runtimes translate `data-i18n-html` and `data-i18n-aria`, so the linked-from rows and the breadcrumb's
  aria-label switch language (English pages have no CJK outside the language button).
- **Checked on the full build:** each page's `tests/core.cjs`; canvas sweep (kepler 7776, acid-base 450, bayes 3276,
  photosynthesis 2006 states, all pass); Playwright text/overflow at 1280/390/320 zh/en; the shared checks and browser
  tests listed in HANDOFF 1f.

**Phase 3 batch D: power-converters (2026-11-17, committed, not pushed or deployed until reviewed).** The Codex
edition kept in batch C (the atlas links into its steps) built every step from 162 inline `tr(zh, en)` pairs, so it
first needed a rewrite into the standard lesson shape; then it converted like the rest.
- **Table first, as a mechanical move** (7b8811c4, `Derived-From: app.js -> i18n.js`): the 180 strings as
  `STR = { zh, en }`, checked by script against the parent's `app.js` (145 literal pairs, 32 compositions of them,
  3 template literals turned into `{placeholders}`). Doing this in a mechanical commit keeps `i18n.js`, and later
  `content.*.md`, credited to Codex (`scripts/authorship.cjs` gives primary codex); an authored commit creating it
  would have made Claude Code the author of Codex's wording.
- **Refactor** (6df26b96, authored, Claude Code): static steps, nav and footer with `data-i18n*` keys; `t()` /
  `applyLang()` in `i18n.js`; `app.js` keeps behaviour and takes strings from `t()`. Every id, `#step0`…`#step6`,
  class and initial value as before; `?v=20261117`. Equivalence against the parent: Playwright, zh/en × 1280/390/320,
  35 control states each: text, controls, SVGs, details and widths equal in 30,840 comparisons; body DOM equal except
  input value/checked attributes after a language switch; 52 of 54 full-page screenshots pixel-identical, 2 with an
  anti-aliasing flake the parent shows between its own runs. The step-0 formula is one key (`s0power`) because
  splitting its text run changed anti-aliasing; its English keeps U+3000, so it is in `enCjk`. The seven page tests
  pass unchanged. Record: specs/reviews/power-converters-i18n-refactor-20261117.md; BRIEF.md "Change 2026-11-17".
  7b8811c4 only adds the file (the page loads it from 6df26b96 on); at 6df26b96 the generator `--check`s report
  drift until 83ace1bd.
- **Generated files** (83ace1bd): static `id="stepN"` lets the atlas verify its seven power-converters concept
  anchors (no longer `legacyStepAnchors`); the registry now sees the two links that were built at run time
  (fourier #step5, inverted-pendulum #step2), so those two template pages gain a linked-from row (version
  20261117a, labels not repointed). Label repoint (8a08139f): Codex / revised unchanged, `sourceRevision` 6df26b96,
  `previousSourceRevision` 70d9f2e1, evidence the review note above (cross-developer repoint).
- **Conversion** (6e08c693, mechanical, `Built-By: script`, 24 `Derived-From:` lines): 7 steps, 180 keys, 35
  paragraphs, 20 partials. Round trip at the parent with no converter change: index.html byte-identical, 360 key
  pairs equal, runtime identical. Then `version` 20261117a and the full build; the two linked-from rows now name
  power-converters step 3 and step 6.
- **Checked on the full build:** against 8a08139f with the breadcrumb and linked-from block left out, body DOM equal
  in all 210 states, breadcrumb text and aria-label equal; 143 of 144 per-step viewport screenshots (zh/en ×
  1280/390/320, initial, after interaction, after a language switch) pixel-identical, 1 with an anti-aliasing speck
  on the 8a08139f side. The seven page tests, canvas sweep, atlas deep links (all seven anchors, zh and en, land on
  the same heading), shared checks and browser tests listed in HANDOFF 1g.
- **Test fix** (1ffbcfa5): atlas `capacitor-rate-browser` / `volt-second-browser` reopened the page with the same
  URL and fragment, a same-document navigation that kept the first pass's inline 200 % font sizes; the old page
  dropped them by rebuilding on a language switch. Each pass now starts from `about:blank`; the check is unchanged.
- **Independent review** (specs/reviews/site-template-phase3d-review-20261117.md): ready to deploy after
  352e8f3a and 3c20ff01.
  - 7b8811c4 as a mechanical commit is accepted: 145 + 32 + 3 values re-derived independently.
  - Old-against-new comparison: 84,420 comparisons with 0 differences; screenshot noise equals an old-against-old run.
  - The 14 deep-link landings match.
  - 352e8f3a: the English `s0power` uses two em spaces (U+2003) instead of the leaked U+3000, so `enCjk` is gone
    (version 20261117b). The sentence above about `enCjk` is superseded.
  - 3c20ff01: label repointed (Codex / revised, previous 6df26b96).

## 11. Authorship

- Conversion commits use `Derived-From:` (AUTHORSHIP.md §4) so `content.<lang>.md` inherits the history of
  `copy.<lang>.js`, and partials and `page.css` inherit the history of `index.html`.
- The old files stay committed as outputs and keep their own history.
- Later edits to the Markdown are attributed as usual.

## 12. Not yet

- **Phase 1:** the rest of the essays (batch A and the two leftovers are done, §10): why-nvme-is-fast,
  why-compute-waits-for-memory and switches-that-compute, then the older essays with other hero or section shapes.
- **Phase 2 leftovers** (the rest landed, §3b):
  - `page.json` replacing `REGISTRY.json` (deferred, §3b);
  - backlinks are computed for every page (`site-registry.json` `backlinks`) but rendered only on template pages; a
    hand-written page would need site-nav.js to show them;
  - the 335 pairs in `specs/atlas-edge-todo.md` need a human (or an agent with sources) to write edges where a
    reason holds.
- **Phase 3:** batches A–D are done (§10): 182 lessons are template pages. Left:
  - everything under `variants/` (frozen; the four promoted editions live at their canonical URLs now).
- **Later:**
  - the unbound-digit lint;
  - static `/en/` twins;
  - extracting a shared `essay-theme.css` from page CSS.

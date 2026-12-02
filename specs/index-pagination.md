# Knowledge index (root homepage)

The file name is historical. This spec now describes the whole root homepage,
`index.html`. Its source contract is pinned by `scripts/test_index_pagination.cjs`;
browser behaviour by `tests/leetcode-home-section.cjs`.

## Change note (2026-11-11): pagination and topic chips removed

The homepage used to render a topic chip row (one chip per tag, about 293 chips)
above the cards, a 12-per-page pager (18 pages, in registration order), a
"已上线 / Live" badge on every card (all 210 pages are live), tag chips and an
"打开 →" line on every card, and a footer written for maintainers.

An audit measured the effect: at every width and in both languages no card was
visible on first load. The first card started at 2,128 px on desktop and at
10,339 px on a 320 px phone in English. The owner asked for a page that is simple,
clear and leads with the best content. The pager, the topic chips, the live badge,
the card tags and the open line were removed. The redesigned page puts the first
featured card at 538 px (zh) / 621 px (en) on a 1280×800 screen and at about
470–525 px on 390 px and 320 px phones.

## Views

Views come from URL state; nothing is stored besides the language.

| URL | View |
| --- | --- |
| `/` | Home: **Featured**, then **Long Reads**, then **More entrances** |
| `?category=<id>` | All pages of the category on one page, grouped by subtopic |
| `?category=<id>&subtopic=<id>` | Only that subtopic of the category (2026-11-15, specs/site-navigation.md) |
| `?stage=<id>` | All pages of the stage, grouped by category (registry order) |
| `?category=<id>&stage=<id>` | Category view filtered by stage (AND); empty groups disappear |
| `?s=<words>` | Search results; combines with `category` / `stage` as a scope (AND) |
| `?category=leetcode[&q=]` | Dedicated LeetCode lesson search, unchanged |

### Home

1. **Featured**: the pages listed in `window.KNOWLEDGE_FEATURED` (in
   `pages.config.js`), in that order. It is an array of slugs; a slug that is not
   registered is skipped silently. The subtitle states how many were picked out of
   how many live pages. To change the selection, edit only that array.
2. **Long Reads** (长文 · 一篇讲透一个领域 / Long Reads · One Essay, One Field;
   added 2026-11-11): the long-form essays listed in `window.KNOWLEDGE_ESSAYS`, in
   that order by default, with a one-line subtitle, a bilingual sort toggle
   (`#essaySort`: 默认顺序 / 最新优先 · Default order / Newest first, added
   2026-11-21) that sorts by `created` descending while preserving registration
   order on same-date ties and keeping keyboard focus on the pressed button, and
   the same card component as Featured (category, stage, and date badges).
   Unregistered slugs are skipped silently. An essay
   whose entry has `languages: ["zh"]` (none today: `scarcity-moves` lost the
   flag on 2026-11-11 when its English edition landed in 8c6cff39) shows a
   "Chinese only" badge in English mode; there is no badge in Chinese mode. The
   section sits after Featured so the first featured card stays in the first desktop
   viewport. What counts as an essay and how to add one: specs/essays.md.
   The test does not pin the list (since 2026-11-15; the pinned copy had gone stale
   and failed every registration after 2026-11-13). It derives membership: every live
   page whose directory has a `REGISTRY.json` must be in `KNOWLEDGE_ESSAYS` and every
   entry must have one whose `slug` and `path` match; no duplicates. It pins order:
   the batches decided up to 2026-11-13 keep their relative order, the rows of the
   table in specs/essays.md § The essays appear in table order, and `scarcity-moves`
   comes last. Registering an essay (append the slug before `scarcity-moves`, add its
   table row) therefore needs no edit to the test.
3. **More entrances**: four link tiles: Knowledge Atlas (`atlas/`), LeetCode
   (`?category=leetcode`), Demos (`?category=demos`) and Claude Code Parallel
   Editions (`variants/claude-code/`). This is the homepage's link to the editions
   list required by `specs/claude-code-editions.md`. The LeetCode and Demos tiles
   switch the view in place on a plain click and move focus to the matching chip;
   modified clicks open the URL normally.

The first category chip ("精选 / Featured") is the home view. It keeps
`data-cat="all"`.

### Category view

All pages of the category, no paging. Groups follow the order of
`window.KNOWLEDGE_SUBTOPICS[category]`; each group heading shows the subtopic name
and a page count. Pages whose `subtopic` is missing or not registered go into a
trailing "其他 / Other" group. If the category as a whole has only one group (for
example Demos, Language, Engineering) the heading is omitted; a stage filter does
not change whether headings are shown.

### Subtopic view and breadcrumb (2026-11-15)

`?category=<id>&subtopic=<id>` lists only the pages of that registered subtopic, without a group heading.
In the category view every registered group heading is a link (48 px tall) to its subtopic view; the
「其他 / Other」 group has none. Category and subtopic views show a breadcrumb above the grid:
`全部 › <category> › <subtopic>` / `All › …` (two levels in a category view), each item a real link with a
48 × 48 target and `aria-current="page"` on the current level. Plain clicks on a crumb or a heading switch in
place with `pushState` (focus moves to the subtopic crumb after a heading click, to the Featured chip after
「全部」); modified clicks open the URL. Pressing the pressed category chip again leaves the subtopic view.
`/<category>/<subtopic>/` is a generated redirect stub to this view. Contract and tests:
specs/site-navigation.md, `tests/site-nav.cjs`, `tests/site-nav-browser.cjs`.

### Cards

A card shows a category badge, a stage badge, a creation-date pill
(`<time class="date-badge" datetime="YYYY-MM-DD">` from `pg.created`, added
2026-11-21), the title and the description.
A badge is left out when the current view already says it: no category badge in a
category view or under a category heading, no stage badge when a stage is
selected. A `status: "planned"` entry renders as a dimmed non-link card with the
"筹备中 / Planned" badge. Cards of the `leetcode` category link to the LeetCode
view and switch in place like the entrance tile.

Tests for dates and sorting: `scripts/test_index_pagination.cjs` and
`tests/home-dates-browser.cjs`.

### Search

The site search (`#siteSearch`) finds pages and atlas concepts in one list.

- Pages match title, description and tags in both languages. Input is
  NFKC-normalised and lowercased; space-separated words must all match.
- Concepts come from the standalone sharded search index (`search/manifest.js` +
  `search/chunks/*.js`) and are matched by the shared `search/concept-search.js`
  (titles, aliases and one-line summaries, both languages, spaces/hyphens ignored;
  ranking in specs/atlas-search-index.md).
  The matcher and manifest are loaded on the first focus of, or typing into, the
  search box, or at load when the URL has `?s=`, which then fetch the chunks in
  parallel; never on a plain first paint. If any file fails to load, page results
  still show and concepts are silently left out.
- Order: score (the same matcher scores pages); on ties a lesson page first, then
  concepts, then whole essays (pages listed in `KNOWLEDGE_ESSAYS`); then registry
  order. An essay covers ten or so ideas, so a word that names both the essay and
  one of its chapters (its tags often do) lands on the chapter's deep link. At most
  8 concept results.
- A concept card has a "概念 / Concept" badge, the concept name, its one-line
  description, and "在「页面」里 / In: page" naming the page it lives in. It links
  straight to the anchor (`…/#step5`, `…/#ch3`). A concept is dropped when its own
  page is also a result and the concept adds nothing: no anchor, or the same name as
  the page (also compared with the part of the page title before " · "). The page
  then takes the concept's score when higher, so a word only the concept's aliases
  know ("利息" → compound interest) still puts that page first.
- The count says how many pages and concepts were found.

While an IME composition is in progress the results and URL do not change.
Results replace the featured or grouped content. The query is
kept in `?s=` with `history.replaceState`. The site search is hidden in the
LeetCode view, which has its own search with `?q=`. A bare `q` outside the LeetCode
view is ignored.

Tests: `node scripts/test_index_pagination.cjs` (source contract, including the
essay list, the section order Featured < Long Reads < More entrances, and the
Chinese-only badge) and
`tests/home-concept-search.cjs` (browser: lazy load, ranking, deep link, dedupe,
390 px, fallback).

## URL contract

- `category`, `stage`: registered ids; unknown values fall back to the home view.
- `subtopic`: a subtopic id registered under the current category; otherwise it is ignored (category view)
  and dropped on the next URL write. Selecting another category drops it.
  Changing a chip uses `history.pushState`, so Back/Forward and reload restore it.
- `s`: site search, written with `replaceState`; dropped in the LeetCode view.
- `q`: LeetCode search only.
- `topic` and `page` (old design) are ignored when read and removed on the next
  URL write. They never cause an error or an empty state.
- Unrelated parameters and the `#hash` are preserved.

## Interaction contract

- Chip buttons are created once and only their text and `aria-pressed` change, so
  keyboard focus stays on the chip that was pressed.
- Every control is at least 48 px tall at 320/390/640/1280 in both languages, with
  a 3 px focus outline. There is no horizontal page overflow.
- Below 560 px each chip row is one horizontally scrolling line (bleeding to the
  screen edges), so the chips do not push the content down; the pressed chip is
  scrolled into view after load, language change and Back/Forward.
- Strings come from the dictionary in `index.html` (UI-I18N-SPEC.md); the language
  is shared through `knowledge-lang` with an in-memory fallback when storage is
  denied.
- The footer is a visitor-facing line with the number of live pages.
- The root page has no `page-provenance.json` entry and no provenance label.
- Layout stability (2026-12-02): the chips, cards and footer are rendered by script
  after the 300 KB `pages.config.js` loads, so the first paint has empty rows. Each
  `.chips` row reserves one row of chips (`min-height` 48 px; 58 px below 560 px,
  with the row padding) and the footer is `display:none` while empty. Lighthouse
  mobile CLS was 0.238 (the empty footer, then the chip rows, pushed the search box
  and the page down); measured after the fix 0.008 in English (the intro wraps to
  one more line once translated) and 0 in Chinese and at 1280 px.

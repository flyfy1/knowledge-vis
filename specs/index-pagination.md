# Knowledge index (root homepage)

The file name is historical. This spec now describes the whole root homepage,
`index.html`. Its source contract is pinned by `scripts/test_index_pagination.cjs`;
browser behaviour by `tests/leetcode-home-section.cjs`.

## Change note (2026-12-09): home is a lobby; Featured and Long Reads became list views

The owner found the home page too busy (「首先要有图。然后分类可以展示出来，但不用这么多 card，这么多字。」).
Measured before: 0 pictures, 120 cards with blurbs, 348 badge pills, 43 phone screens tall in Chinese and 58 in English,
growing about 310–420 px per new essay. Home now has five bands (header, the knowledge map as hero, ≤ 12 domain tiles
with real figure thumbnails, the 4 newest pages, one link row); its height no longer depends on the number of pages.
The 12 featured cards moved to `?view=featured`, the 104 long-read cards and their sort toggle to `?view=essays`.
The chip rows are hidden on home. Every list view uses compact rows with a thumbnail instead of cards. Contract of the
home page itself: [home.md](home.md).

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
| `/` | Home (specs/home.md): map, domain tiles, Latest, link row. No page cards, no chip rows |
| `?view=featured` | 入门精选 / Start Here: `KNOWLEDGE_FEATURED` in order (2026-12-09) |
| `?view=essays` | 全部长文 / Long Reads: `KNOWLEDGE_ESSAYS`, sort toggle (2026-12-09) |
| `?category=<id>` | All pages of the category on one page, grouped by subtopic |
| `?category=<id>&subtopic=<id>` | Only that subtopic of the category (2026-11-15, specs/site-navigation.md) |
| `?stage=<id>` | All pages of the stage, grouped by category (registry order) |
| `?category=<id>&stage=<id>` | Category view filtered by stage (AND); empty groups disappear |
| `?s=<words>` | Search results; combines with `category` / `stage` as a scope (AND) |
| `?category=leetcode[&q=]` | Dedicated LeetCode lesson search, unchanged |

### Home

Since 2026-12-09 the home view is specified in [home.md](home.md): header, hero (map, tagline, stats, search), domain
tiles and the "还有 / Also" line, Latest, the link row (入门精选, LeetCode, 演示, Claude Code 平行版本 — the link to the
editions list required by `specs/claude-code-editions.md` — and 离线阅读). Tiles, the "Also" links and the LeetCode /
Demos / list links switch the view in place on a plain click and move focus to the pressed chip; modified clicks open
the URL normally. The chip rows (`#filters`) are hidden on home.

### Featured view (`?view=featured`)

The pages listed in `window.KNOWLEDGE_FEATURED` (in `pages.config.js`), in that order. It is an array of slugs; a slug
that is not registered is skipped silently. The subtitle states how many were picked out of how many live pages. To
change the selection, edit only that array. A selected stage filters the list.

### Long Reads view (`?view=essays`)

The long-form essays listed in `window.KNOWLEDGE_ESSAYS`, in that order by default, with a one-line subtitle and a
bilingual sort toggle (`#essaySort`: 默认顺序 / 最新优先 · Default order / Newest first, added 2026-11-21) that sorts by
`created` descending while preserving registration order on same-date ties and keeping keyboard focus on the pressed
button. Unregistered slugs are skipped silently. An essay whose entry has `languages: ["zh"]` (none today) shows a
"Chinese only" note in English mode. What counts as an essay and how to add one: specs/essays.md. The test does not pin
the list (since 2026-11-15). It derives membership: every live page whose directory has a `REGISTRY.json` must be in
`KNOWLEDGE_ESSAYS` and every entry must have one whose `slug` and `path` match; no duplicates. It pins order: the
batches decided up to 2026-11-13 keep their relative order, the rows of the table in specs/essays.md § The essays appear
in table order, and `scarcity-moves` comes last. Registering an essay (append the slug before `scarcity-moves`, add its
table row) therefore needs no edit to the test.

The first category chip ("首页 / Home", `data-cat="all"`) returns to the home view from the featured, essays and
stage views.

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
place with `pushState` (focus moves to the subtopic crumb after a heading click; after 「全部」 to the tile of the
domain just left on home, or to the Home chip when a stage keeps the view a list); modified clicks open the URL. Pressing the pressed category chip again leaves the subtopic view.
`/<category>/<subtopic>/` is a generated redirect stub to this view. Contract and tests:
specs/site-navigation.md, `tests/site-nav.cjs`, `tests/site-nav-browser.cjs`.

### Rows (list views; called cards before 2026-12-09)

Every list view (category, subtopic, stage, featured, essays, search) shows compact rows, two columns from 900 px. A
row (`a.card.has-pic`) is a 96 × 60 thumbnail (80 × 50 below 600 px; `thumbs/<lang>/<slug>.jpg`, lazy, or the fallback
panel), the title (`h2`, 16 px, at most 2 lines), the description (`p`, 13 px, one line, full text in `title`) and one
plain-text meta line: category (`.cat-badge`), stage (`.stage-badge`), and the creation date
(`<time class="date-badge" datetime="YYYY-MM-DD">`, shown as 12月2日 / Dec 2, the year only when it is not the current
year). No pill outlines, no gradient rule. A part is left out when the current view already says it: no category in a
category view or under a category heading, no stage when a stage is selected. A `status: "planned"` entry renders as a
dimmed non-link row with the "筹备中 / Planned" badge. Rows of the `leetcode` category link to the LeetCode view and
switch in place. Concept and full-text search results use the same row without a thumbnail.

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
essay list, the home band order domains < Latest < link row, and the
Chinese-only badge) and
`tests/home-concept-search.cjs` (browser: lazy load, ranking, deep link, dedupe,
390 px, fallback).

## URL contract

- `category`, `stage`: registered ids; unknown values fall back to the home view.
- `view` (2026-12-09): `featured` or `essays`, only without `category`; any other value falls back to home. It
  combines with `stage` and `s`; choosing a category drops it.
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
- The domain chips are one horizontally scrolling line at every width (2026-12-09; they wrapped to three rows on
  desktop before), with the stage filter as one segmented control beside or under it; the pressed chip is scrolled
  into view after load, language change and Back/Forward. Neither is shown on home.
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

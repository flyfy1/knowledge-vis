# Home page (`/`, `/en/`)

Since 2026-12-09. Owner's direction: 「这个页面有点太乱了… 首先要有图。然后分类可以展示出来，但不用这么多 card，这么多字。」
The full design, with the critique and the before/after measurements, is the designer's spec of 2026-12-09
(kept in the work clone's `.agent/visual-home/spec.md`); this file is the contract that the code and the tests hold.
Views, URL state and the list views: [index-pagination.md](index-pagination.md).

## Bands

Home is a lobby, not the catalogue. Its height does not depend on the number of pages.

| # | Band | Content |
|---|---|---|
| 1 | Header | Wordmark (`<h1>`), language toggle `#langToggle` |
| 2 | Hero `div.hero` | Tagline; the knowledge map `a.hero-map > img[src=home-map.svg]` linking to `atlas/`; on ≥ 900 px the tile domains' names `a.map-label` (siblings of the map link, never inside it) opening that domain in place; the stats line `a.map-stats` (concepts · relations · open the map); the site search |
| 3 | Domains | `ul.domain-tiles > li > a.domain-tile`: picture, family dot, name, live page count. Then `p.more-domains`: the other domains as plain links |
| 4 | Latest | `ul.latest > li > a.latest-item`: the 4 newest live pages (picture, title, "domain · 12月2日"), and "全部长文 N →" to `?view=essays` |
| 5 | More | `nav.home-links`: 入门精选 N (`?view=featured`) · LeetCode N (`?category=leetcode`) · 演示 (`?category=demos`) · Claude Code 平行版本 (`variants/claude-code/`) · 离线阅读 (`offline/`); then the injected static index and the footer |

The chip rows (`#filters`: domain chips and the stage segments) are hidden on home and shown in every other view.
In list views the hero keeps only the search field.

## Rules

- **Tiles**: categories other than `leetcode` and `demos` with at least 5 live pages, by live page count
  (ties: registry order), at most 12. Every other domain with live pages is a link in "还有 / Also". A domain is
  promoted by the same rule automatically; nothing is hand-listed.
- **Latest**: live pages by `created`, newest first (ties: later registry position first). Hubs never appear.
- **Hubs** (`atlas/`, `investment/atlas/`, the LeetCode hub; rule: category `leetcode` or a path ending in `atlas/`)
  are never a cover and never in Latest.
- **Cover of a domain**: `thumbs/covers.json` `{ "<category>": "<slug>" }` if that page is live, in that domain, not a hub
  and has thumbnails in both languages; otherwise the newest such page; otherwise the fallback panel.
- **Pictures**: `thumbs/<lang>/<slug>.jpg` in the page language, else the other language, else the fallback panel
  (`.pic.pic-fallback`: `--panel2`, a 24 px dot grid, a glow in the family colour). Same 16:10 box either way, so a page
  without a thumbnail never changes the layout. At most 8 tile pictures load eagerly; the rest are `loading="lazy"`.
- **Colour** means one thing: the family of a domain (map dots and tile dots). Maths & signals `--cyan` (math,
  probability, signal); Nature `--green` (physics, chemistry, earth, biology, food); Machines `--violet` (computing,
  tech, engineering, leetcode); People `--amber` (economics, investment, society, psychology, language, arts,
  childhood — added 2026-12-10 with the child development series, history, philosophy — added 2026-12-23);
  any other category `--dim`. The table is `FAMILY` in `scripts/build-home.cjs`, exported to `home-data.js`.
- **Words**: a tile is a name and a number; no blurb, pill, date or gradient rule anywhere on home.
- **Strings**: every string is a key of the page dictionary in both languages. Strings with `{…}` placeholders are
  only written by the script into elements that are empty in the markup (`#mapStats`, the bands); the static ones
  (`tagline`, `mapOpen`) are prerendered per language by `build-lang-pages.cjs`.
- **Budgets**: `home-map.svg` ≤ 150 KB (over budget the generator draws every k-th line, never fewer dots); first load
  does not request `atlas/atlas-index.js`; every `<img>` has `width`/`height`.

## Generated files

`node scripts/build-home.cjs` (pure Node, deterministic; `--check` exits 1 when stale) reads `pages.config.js`,
`atlas/data.js` (the merged graph the atlas shows, so the stats equal the atlas header), `leetcode/problems.config.js`
and `thumbs/`, and writes:

- `home-map.svg`: one dot per concept (r 3.2, 0.85 opacity, family colour), one cluster per domain (the category of
  the concept's primary lesson; a concept without a lesson goes to the domain it has most relations with, else a
  neutral cluster), cross-domain relations only as quadratic curves bowed toward the centre (stroke 1, opacity 0.16),
  a radial glow per cluster (0.10). Cluster centres: a fixed-iteration force layout seeded by sorted ids (relation
  counts as springs, collision by radius, gravity weighted by cluster size), scaled to fill 1600 × 900 inside a
  60-unit margin. Cluster radius ∝ √concepts (min 22). Dots on a sunflower spiral in sorted-id order. No text.
- `home-data.js`: `window.KNOWLEDGE_HOME = { map: { concepts, relations, labels: [{ id, x, y }] }, family, thumbs: { v, zh, en }, covers, leetcode }`.
  Label anchors are percentages, nudged so no two overlap at 680 px.
- the two `?v=` content-hash cache keys in `index.html` (one line each).

Deploy (`deploy-pi.py`, `pages.yml`) runs `build-home.cjs --check` as a warning only: a registration that skipped it
still publishes, with the fallback picture for the new page.

## Thumbnails

`NODE_PATH=~/fast/integ-life/integ-games/node_modules node scripts/capture-thumbs.cjs` (dev time, Playwright, own local
server). Default: only missing files; `--slug <slug>`, `--category <id>`, `--lang zh|en`, `--all`.

- Opens the page's default edition (as `pageHref()`), 1200 × 900, language pinned with `localStorage['knowledge-lang']`.
- Hides floating chrome (site search, language pill, every fixed/sticky element).
- Candidates in document order: `.stage canvas, figure canvas, figure svg`, then `main canvas, main svg`; at least
  280 × 160; not fixed; not over 80% of the viewport; inside a figure/.stage when the page has any.
- Scrolls each into view, waits for fonts and 3 s, screenshots the element. Ink = share of pixels that differ from the
  corner colour; under 4% is rejected (blank or just-started charts), next candidate, up to 6. None passes: no file.
- Crops to 16:10 keeping the short side whole, at the window with the most ink (ties: centre); writes 480 × 300 JPEG q 0.72.
- Per-page overrides in `thumbs/overrides.json`: `{ "<slug>": { "selector": "css", "index": n, "focus": "left|center|right" } }`.
- Captures differ slightly between runs (figures animate): do not recapture without a reason.

Registering a page: after `build-registry`, run `capture-thumbs.cjs --slug <slug>` then `build-home.cjs`, and commit
`thumbs/`, `home-map.svg`, `home-data.js` and `index.html` with the registration. Skipping it is safe: fallback tile,
deploy warning.

## Tests

`tests/home-redesign.cjs` (browser): the acceptance numbers (pictures above the fold, picture area, first-picture top,
fold text, picture links, no `a.card`/`a p`/pills on home, link count, height ≤ 3.5 phone / 2.5 desktop viewports,
≤ 9 type styles, fold controls, no horizontal overflow at 320–1440), the scale test (100 fake essays and two new
categories: height unchanged within 48 px (one wrapped line in Latest plus the "Also" line), a 5-page category becomes a tile, a 4-page one goes to "Also"), missing thumbnails,
`?view=featured|essays`, unknown `view`, in-place tile links with Back, and the no-JS hero.
`scripts/test_index_pagination.cjs` pins the source contract (band order, hooks, no Chinese outside the dictionary).

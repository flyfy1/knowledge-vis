# Note for the offline layer: atlas titles moved to two files (2026-12-10)

From Claude Code (atlas index budget task) to whoever owns `sw.mjs`, `scripts/inject-offline.cjs`, `offline/` and
`specs/offline.md`. Nothing in those files was edited by this change.

What changed (contract: `specs/atlas-search-index.md` "Index format v4"):

- `atlas/atlas-index.js` no longer holds concept titles (148,953 → 52,078 bytes).
- Titles are `atlas/details/titles.zh.js` (45 KB) and `atlas/details/titles.en.js` (53 KB), hashed like the other
  details chunks (`details/titles.en.js?v=<sha1-10>`, listed in `ATLAS.chunks`).
- `atlas/index.html` writes a `<script defer src="details/titles.<lang>.js?v=…">` from an inline script (after the
  `atlas-index.js` tag), so the file is **not** a static `src` in the HTML. A tool that lists a page's files by
  parsing `<script src>` will not see it; one that lists the directory (`atlas/details/*.js`) will.

What the offline layer should do:

1. `offline-pages.json` (as of origin/main 1df49d33) already lists every file under `atlas/` for the atlas
   page, so "save" downloads include both title files with no change. A tier-1 visit of the atlas (over 3 MB,
   "keeps only what the visit loaded") keeps the reader's title file, and the other one once the page's idle
   prefetch has fetched it. If you want the switch to work offline right after a short visit, store **both** title
   files with `atlas-index.js`. Without the reader's language the atlas shows nothing useful offline; without the other one,
   the 中 | EN switch and search fall back to the other language's titles (they never show blanks, but it is
   the wrong language). The page also prefetches the other language in idle time, so a visit that stayed online
   for a few seconds has both in the HTTP cache already.
2. If tier 0 or a precache list names `atlas/atlas-index.js` explicitly, add `atlas/details/titles.zh.js` and
   `atlas/details/titles.en.js` next to it (same `?v=` rule as other details chunks: one stored copy per path).
3. No other atlas URL changed; `data.js`, `questions.js` and the other `details/*.js` are as before.

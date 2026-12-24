# The page renderer: Markdown in, the published page out

One generator makes every page, on the server and (later steps) on a reader's device. The same sources give the same
bytes, whoever runs it.

```
render(path, lang, sources, siteData, options) -> { files: { name: text }, single } or null
build(path, sources, siteData)        -> the committed files, as scripts/build-pages.cjs writes them
```

- `sources`: `page.json`, `content.zh.md`, `content.en.md`, `page.css`, `layout.html`, `i18n.shell.js`, `figures/*.html`
  of one page, as `{ name: text }`.
- `options.oneLanguage`: only `content.<lang>.md` is needed. The HTML is the same byte for byte. `i18n.js` keeps the other
  language's table as `{}`, `copy.*.js` of the other language and `refs.json` are left out.
- `siteData`: what a page takes from the rest of the site. Plain JSON, below.
- `files`: `index.html` in that language and the generated `copy.zh.js`, `copy.en.js` or `i18n.js`, and `refs.json`.
- `null`: the page has no English address.

## Files

| File | What it does |
|---|---|
| `scripts/lib/render.cjs` | the renderer: a page builder, then the publication functions in the deploy's order |
| `scripts/lib/{template,framed,lesson}.cjs` | the page builders. They read a page only through `sources` (`dirSources`) and the site only through `site` |
| `scripts/lib/publish-page.cjs` | what publication does to one page: site name, analytics tag, language, search data, head tags, family bar, offline block. The `inject-*` scripts walk the package and call it |
| `scripts/lib/render-data.cjs` | collects `siteData` from the repository. Uses files |
| `scripts/build-renderer.cjs` | packs the renderer into one file for a browser. Node's modules are absent there; using one throws |
| `scripts/build-offline-src.cjs` | writes the renderer, siteData and each page's sources per language into the package (`offline-src/`) |
| `tests/render-pages.cjs` | the proof, in every deploy |
| `tests/render-worker.cjs` | the same proof in a browser's service worker, run by hand |

## Rules for changes

- No file, clock, random number, locale function or network in anything a render reaches. Look the fact up in
  `render-data.cjs` (or in the script that walks the package) and pass it in. Sort by code unit, not `localeCompare`.
- In a page builder, read the page's folder with `S.text`, `S.has`, `S.figures`, never with `fs`. Checks that only warn or
  that read other pages go behind `CHECKS` (`opts.checks`): they run when the page is built, not when it is rendered.
- A new publication step for pages is a function in `publish-page.cjs`, called by its script and by `render.cjs`.

## siteData

| Field | From |
|---|---|
| `keys.nav`, `keys.root`, `keys.analytics` | cache keys of `site-nav`, `urgent-clear.js`, `page-provenance.css` and the analytics tag |
| `cats`, `subs`, `rows` | `pages.config.js` / `page.json`: names and places of all live pages |
| `layouts` | `templates/layouts/` |
| `concepts` | the pages that `[[concept:…]]` references name |
| `pages[path]` | per page: kind, dates, description, provenance entry, back-links, related pages, editions, the values of its bound numbers, cache keys of its own files, whether it has an English address (`single`), strings its `i18n.shell.js` adds, and for a parallel edition the registered page it belongs to (`canonical`) |

Bound numbers (`bindings.cjs` with `models.js`) and the string tables inside `i18n.shell.js` are evaluated here, so the
renderer never runs page code.

## The proof

`node tests/render-pages.cjs PACKAGE_DIR`, called by `scripts/deploy-pi.py` on the finished package. Every
registered page, and every parallel edition that has Markdown, in both languages: the renderer's files must equal the
package's. Three times: in a fresh renderer, in another in reverse order, and again in that one, so nothing may depend on what was rendered
before. It runs the browser file in a sandbox where `require`, `process`, `fetch` and `console` don't exist and `Date`,
`Math.random`, `Intl` and the locale functions throw.

What it can't notice, because `siteData` is read from the same place: a wrong analytics key or a missing English page (from
the package), a wrong cache key of a page's own file and wrong strings from `i18n.shell.js` (from the built page).
`scripts/build-pages.cjs --all --check` and the publication tests cover those.

It fails in the deploy, after the push. When a page or a builder changed, run it before: `python3 scripts/deploy-pi.py
--package DIR` makes the package and runs it.

Pages it can't make are named with a reason in `tests/render-exceptions.json`. The list may only shrink: a listed page that
renders fails the check (converting a page and removing its entry belong in one commit), and so does a listed page that is newer than the list. A new page must have Markdown sources.

## In a browser

`tests/render-worker.cjs PACKAGE_DIR` starts Chromium with a module service worker that imports the packed renderer,
gets siteData and one page's sources, and answers with the rendered page. Every page in both languages must have the
published bytes. `/rendered/` never reaches the server, so an answer can only come from the worker. Run it when
`scripts/build-renderer.cjs` or something the renderer reaches changes in more than wording:

```
python3 scripts/deploy-pi.py --package DIR
node tests/render-worker.cjs DIR --slow 6
```

# Site meta at publication: icons, share tags, cross-site footer

Added 2026-12-02 (site audit `site-audit-2026-12-02`: no favicon, no canonical / Open Graph / Twitter tags,
3 of 6 sampled explainers without a description, no links to other Integ Life sites).

`scripts/inject-site-meta.cjs` runs on the disposable publication package, never on source pages, in both
`scripts/deploy-pi.py` and the Pages workflow, after `inject-google-analytics.cjs` and before
`build-sitemap.cjs`. Local previews of source pages therefore do not show these tags. Test: `node tests/site-meta.cjs`
(also run by `deploy-pi.py` before publishing).

## What it adds

Everything goes inside `<!-- site-meta -->` … `<!-- /site-meta -->` before `</head>` (and the footer inside
`<!-- site-sisters -->` … `<!-- /site-sisters -->`), so a second run replaces the blocks instead of repeating them.

- **Icons** on every HTML page with a `<head>` (redirect-only pages skipped): `/favicon.ico` (32 and 48 px PNGs in
  an ICO), `/favicon.svg`, `/apple-touch-icon.png`. Placeholder icons (`<link rel="icon" href="data:…">`, about 290
  pages) are removed first; a page with its own real icon (e.g. some LeetCode lessons' `favicon.svg`) keeps it.
- **Canonical, description, Open Graph, Twitter** on every page except `layout.html`, `404.html`, `{{title}}`
  templates and `noindex` pages:
  - `canonical` / `og:url`: the page's own URL; for a registered page's alternate edition
    (`variants/claude-code/<slug>/`, from `site-registry.json` `href` / `editions`) the original `path`, matching
    `build-sitemap.cjs`, which lists only originals.
  - description: the page's own non-empty `<meta name="description">` is kept. If missing or empty, the registry
    `desc` (from `page.json`) in the language of the static `<html lang>` is used (zh for `zh*`, else en); LeetCode
    lessons use `leetcode/problems.config.js` (`LeetCode <id> <title>: <desc>`). An empty tag is filled in place.
    No description is invented: pages without data get none (2 of 508 sitemap URLs on 2026-12-02).
  - `og:title` / `twitter:title`: the page's `<title>`. `og:type` is `article` for registered pages, else
    `website`. `og:site_name` is `Knowledge Graph` (`知识图谱 · Knowledge Graph` on Chinese pages; site renamed 2026-12-10).
  - `og:image` / `twitter:image`: one site-wide card `https://knowledge.integ.life/og-image.png?v=kg-261210` (1200×630; bump `?v=` in `inject-site-meta.cjs` and `inject-seo.cjs` whenever the PNG changes, Cloudflare caches it 4 h; with
    `og:image:width/height`), `twitter:card=summary_large_image`. Per-topic images can replace it later.
  - Existing `rel=canonical` or `og:*` tags in a page are left alone (none existed on 2026-12-02).
- **Cross-site footer** ("More from Integ Life" / "Integ Life 的其他作品"): Lab (`https://lab.integ.life/?from=visual`),
  Elements, Tools, Games, before the last `</body>` of registered `lesson` and `essay` pages and their editions.
  Not on the index, demos or tools (atlas, LeetCode index): those are full-screen apps where a trailing footer
  overlaps the app. Both languages are in the markup; CSS shows the one matching `<html lang>`, which each page's
  language toggle already updates. Links are plain: the site's GA script has no event helper, and the GA setup
  (specs/google-analytics.md) is unchanged. The footer has 84 px bottom padding so the floating
  chapter and search buttons (site-nav.js) never cover a link. A 390 px sweep of all footer pages checks that the
  footer is the last thing on the page and that none of its four links is covered.

## Which directories the steps enter (2026-12-22)

Every step that walks the package (`build-lang-pages`, `build-sitemap`, `inject-google-analytics`, `inject-site-meta`,
`inject-family-bar`, `inject-offline`) asks `scripts/lib/publish-omit.cjs`. It skips internal directory names such as
`tests/` and `evidence/`, except the public subtopic `health/evidence/` and its English tree `en/health/evidence/`.
`scripts/publish_filter.py` decides what is published and carries the same exemption: change both together. Until
2026-12-22 five steps had their own list without it, so `how-to-read-a-medical-study` was live with no canonical,
GA tag, sitemap entry or offline entry. `tests/publish-package.py` now checks those four for every live page in
`site-registry.json`, and `deploy-pi.py` runs it before publishing.

**Descriptions cut at an apostrophe (fixed 2026-12-22).** No script in the repo writes `title` / `desc` into a new
`page.json`; the one-off parse behind the bulk registration 1cab9fb6 stopped at the escaped apostrophe in `i18n.js`.
Restored from each page's own `tagline` / `pageTitle`: the English `desc` of energy-pyramid, electromagnetic-induction
and photoelectric-effect, and the English `title` of molecular-shapes. A backslash in either field means such a cut.

## Assets

`favicon.svg` (a wave with a dot, index colours), `favicon.ico`, `apple-touch-icon.png` and `og-image.png` are
committed at the root. The PNG/ICO files were rendered from `favicon.svg` and an HTML card with headless Chromium;
re-render them if the mark changes.

## Crawlable content (2026-12-08, SEO/GEO audit P2-4)

The audit (`docs/261208-integ-life-seo-geo-audit.md` in the second-brain repo) found the home HTML had one `<a>`
(the list is rendered from `pages.config.js`), LeetCode lesson titles like `#329`, about 260 pages whose `<h1>` is
empty until i18n fills it, no JSON-LD, no `lastmod`, no `llms.txt`, no IndexNow. `scripts/inject-seo.cjs` runs on
the publication package after GA injection and **before** `inject-site-meta.cjs` (which copies `<title>` into
`og:title`), in `deploy-pi.py` and the Pages workflow. Test: `node tests/seo.cjs` (also a deploy pre-check).

- **Home**: a collapsed `<details class="static-index">` ("全部页面 · All pages (N)") just before the footer, outside
  `#grid`, with every live `KNOWLEDGE_PAGES` entry as a real link to its canonical `path` (not the `href` edition),
  grouped by category, zh title plus en title. It stays collapsed, so the runtime cards are not shown twice, and it is
  outside `#grid`, so links survive rendering (the default view only renders featured + essays). Only registered
  entries: drafts with no live `page.json` are never linked. The home `<title>` and `docTitle` carry the brand
  (`知识图谱 · 难懂的知识，做成能上手玩的图` / `Knowledge Graph · Hard ideas, made into pictures you can play with`); WebSite JSON-LD.
- **LeetCode hub**: `#problemList` gets a `<ul class="static-problems">` of all problems; `collection.js`
  replaces it with the cards (`replaceChildren`).
- **LeetCode lessons**: static `<title>` = `LeetCode <id> · <name in page lang> · <other-language name>` from
  `leetcode/problems.config.js` (the runtime `docTitle` from `copy.js` still applies after JS); an empty `<h1>` gets
  `#<id> · <name>`. Since 2026-12-09 (Search Console: 206 LeetCode URLs, none crawled; about 400 characters of
  static text per lesson, all of it code): every literally empty `data-i18n` / `data-i18n-html` element is filled
  from the lesson's `copy.js` in the static `<html lang>` (the runtime writes the same text, so nothing moves when
  it mounts; texts with `{placeholders}` stay with the runtime), and the lesson gets LearningResource + TechArticle
  and BreadcrumbList JSON-LD from `problems.config.js`. Since the same date registered lessons get
  Article + LearningResource JSON-LD, and essays and lessons a BreadcrumbList (home, category, page).
- **Registered pages** (`site-registry.json`, canonical path only): an `<h1>` that is literally empty gets the
  registry title in the static `<html lang>`; an `<h1>` with child markup is left alone and reported. Every page
  keeps exactly one `<h1>`. Essays get Article JSON-LD (headline, description, inLanguage, url, `created` as
  datePublished, dateModified from git, the site as author — no invented person — Integ Life as publisher).
  JSON-LD lives in `<!-- seo-ld -->` … `<!-- /seo-ld -->`; reruns replace it.
- **`llms.txt`**: generated from the registry (essays, lessons by category, tools/demos, LeetCode lessons) with
  their own titles and descriptions only.
- **Sitemap `lastmod`**: `deploy-pi.py` writes `{path: last commit date}` from one `git log` and passes
  `--dates` to `inject-seo.cjs` and `build-sitemap.cjs`. A route's lastmod is the latest commit of any file directly
  in its directory; omitted when unknown (the Pages workflow has a shallow clone and passes no dates).
- **IndexNow**: key in `scripts/indexnow.key` (public by design); `inject-seo.cjs` writes `/<key>.txt`. After rsync,
  `deploy-pi.py` posts to `api.indexnow.org` the sitemap URLs whose directory changed since the live revision
  (`/analytics-release.json`), or all of them with `--indexnow-all` or when the live revision is unknown. A failed
  submission is printed and never fails the deploy.
- **`robots.txt`** (source): `User-agent: *` Allow plus an explicit Allow group naming the search and AI crawlers
  (same list as lab.integ.life), and the `Sitemap:` line.

## One URL per language (2026-12-09, SEO audit P3-4)

Before: one URL per page; the page's own script rewrote it into Chinese or English from
`localStorage['knowledge-lang']` or `navigator.language`. Static HTML was Chinese on about 240 sitemap pages and
English on about 280, so a crawler saw one language per page and Googlebot's render saw the other. Search Console
on 2026-12-09: 518 URLs, none indexed. Design and reasons: second-brain `docs/261209-multilingual-urls.md`.

Now, in the publication package (`scripts/build-lang-pages.cjs`, after `inject-google-analytics.cjs`, before
`inject-seo.cjs`; nothing in a page directory changes):

| URL | Language | `<html>` |
|---|---|---|
| `/<path>` (every existing URL) | Chinese | `lang="zh-CN" data-lang-url="zh"` |
| `/en/<path>` | English | `lang="en" data-lang-url="en"` |

- **No redirects.** `http.server` on the Pi (and GitHub Pages later) cannot send a 301, so the existing URLs stay
  200 and are the Chinese version. `hreflang`: `zh-Hans` → `/<path>`, `en` and `x-default` → `/en/<path>`, the same
  three links on both pages. Each page's canonical is itself.
- **Static text from the page's own dictionary.** The step reads the dictionary (`i18n.js` `STR`, `copy.zh.js` +
  `copy.en.js`, LeetCode `copy.js`, a `COPY_ZH` / `COPY_EN` pair, or a `{zh, en}` / `[zh, en]` literal in an inline
  script or a local script) and writes each language into every `data-i18n` / `data-i18n-html` element,
  `data-i18n-aria` label, `<title>` and description. Values with `{placeholders}` stay with the runtime.
- **The URL pins the language.** The first script in `<head>` sets `localStorage['knowledge-lang']` to the URL's
  language, so the page's own script renders it whatever was stored before or the browser prefers. The 中 | EN
  buttons navigate to the other URL (capture-phase click handler); a plain `<a hreflang>` link to the other
  language sits at the end of `<body>` for readers without JS. A reader whose browser prefers the other language
  and who has not chosen one (`visual-lang-choice`) sees one dismissible link, a fixed overlay near the bottom so
  showing or closing it shifts nothing (CLS). Never a redirect. A `?lang=` parameter (the atlas reads one) is
  dropped from the address by the same script, so it cannot override the URL's language.
- **GA path.** The GA tag is injected before this step with `data-page="/<path>"`; the English page's tag is
  rewritten to `data-page="/en/<path>"`, so each URL reports its own path (and the family container derives
  `page_lang` from it).
- **Home links keep the language** (2026-12-23): on `/en/` pages a root-absolute `<a href="/">` becomes `/en/`. Some
  40 lessons sent English readers to the Chinese home. Links that carry `hreflang` are language switches and stay.
- **`/en/` is HTML plus symlinks.** Only the generated `index.html` files are real; every other entry is a relative
  symlink into the root tree, so relative URLs (`app.js`, `../../../site-nav.js`, links between lessons) work and
  stay inside `/en/`. `rsync -a` keeps the symlinks and `http.server` follows them. The Pages artifact would
  dereference them: count that in the size budget when Pages is switched on.
- **Redirect pages keep a real directory under `/en/`** (2026-12-23): a page with `http-equiv="refresh"` is not
  generated in two languages, but its directory is created and holds a symlink to the file. The deploy `rsync` has no
  `--delete`, so an address that used to be a real `/en/` page is a real directory on the server, which a symlink
  could not replace. The relative target makes the one file lead to `/en/<target>` there.
- **A page that cannot be done stays as it was**: one URL, both languages at runtime, no `hreflang`, no
  `data-lang-url`, reachable under `/en/` only as a symlink to the same file. Reasons: no dictionary found; no
  `data-i18n` elements; its scripts never read `knowledge-lang`; more than 2% of its elements lack text in one
  language; or an output fails the language check (English: more than 40 Han characters and over 2% of the
  letters; Chinese: under 30% Han). The step prints these pages. On 2026-12-09: 718 of 725 pages paired (516 of
  the 523 sitemap pages); not paired: `/atlas/galaxy.html`, `/biology/body/why-we-get-sleepy/` and
  `/tech/networks/how-a-web-page-arrives/` (no `copy.en.js` in the repo), `/biology/cells/membrane-transport/`,
  `/demos/fable-flight/`, `/investment/atlas/` and its `sources.html`. `noindex` pages (`/offline/`) are skipped.
  English pages that pass with more than 40 Han characters are printed as `residual`
  (`/en/signal/transforms/z-transform/`, `/en/signal/systems/lti-systems/`: a Chinese paragraph without `data-i18n`).
- **Later steps work on both trees.** `inject-seo.cjs`: titles, `<h1>`, JSON-LD (`inLanguage` is the URL's language,
  breadcrumbs stay in the tree), the home list in one language per tree with links into that tree, `llms.txt`
  linking the English URLs. `inject-site-meta.cjs`: `/en/<path>` is looked up in the registry as `<path>`, its
  canonical stays in `/en/` (an alternate edition under `/en/variants/…` points at `/en/<original>`), description
  and share tags in the page language, the cross-site footer in one language. `build-sitemap.cjs`: both URLs, each
  with the pair's `xhtml:link` alternates; the English URL shares the lesson's `lastmod`. `inject-offline.cjs`:
  English pages get the worker loader but are not in the save-all list (it would download every file twice).
- Not removed on deploy: `rsync` runs without `--delete`, so if a page later stops being paired its old
  `/en/<path>/index.html` stays on the Pi until removed by hand.

Tests: `node tests/lang-pages.cjs` (fixture package through all four steps; a deploy pre-check).

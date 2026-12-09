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
    `website`. `og:site_name` is `Integ Visual`.
  - `og:image` / `twitter:image`: one site-wide card `https://visual.integ.life/og-image.png` (1200×630, with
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
  (`知识索引 · Integ Visual` / `Knowledge Index · Integ Visual`); WebSite JSON-LD.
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

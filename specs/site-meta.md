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

# Integ Life family bar (@integ-life/ui 0.8.2)

Added 2026-12-10. the owner: "every app should have a top menu bar where you can switch between my apps. On the right,
if you're signed in it's an account dropdown, otherwise language switching and so on. All my apps should use the
same layout." knowledge.integ.life is product `knowledge` in the @integ-life/ui registry.

## Layout

`[logo ▾ | 知识图谱 / Knowledge Graph] ……… [language] [Log in]`, or the account menu once logged in

- Logo ▾ opens the product switcher; the wordmark links home (`/`, or `/en/` in the English tree). The package
  hides the wordmark at 400 px or less.
- Language: one select, 中文 / English (inside the account menu once logged in). Log in and the account menu are
  described in specs/reader-accounts.md. No appearance control (each page
  has one fixed look).
- The page's own 中 | EN buttons (`#langToggle`, `.lang-toggle`, `.lang` or a bare pair) are hidden once the bar is
  up (`html.kg-family-bar`); they stay in the markup, and come back if the bar's module fails to load.
- Below the bar everything is the page's own: back links, breadcrumbs, the chapter rail, the search button.
- The cross-site footer (`<!-- site-sisters -->`, specs/site-meta.md) is unchanged.

## How it is added

Publication step `scripts/inject-family-bar.cjs`, run by `scripts/deploy-pi.py` and the Pages workflow after
`inject-site-meta.cjs` and before `inject-offline.cjs`. Source pages are never edited; local previews of source pages
show no bar. Every real HTML file with `<head>` and `<body>` gets

- before `</head>`: `<!-- family-bar -->` the vendored `styles.css`, `/family-bar.css?v=…`, a modulepreload of
  `static.js` and `<script type="module" src="/family-bar.js?v=…">` `<!-- /family-bar -->`;
- right after `<body>`: `<!-- family-bar-el --><integ-family-bar product="knowledge" name home-href locale
  appearance="none">…<!-- /family-bar-el -->`.

Skipped: `figures/` fragments (shown in iframes), `layout.html` and `{{title}}` templates, redirect pages.
`demos/fable-flight/` (a full-screen show) gets `variant="floating"`: two pills over the page. The atlas, the
galaxy and the investment atlas scroll like any page and get the normal bar.

`family-bar.js`:

- Removes the bar when the page is inside an iframe.
- Language goes through the page's own (hidden) `[data-lang]` buttons, so published pages keep their behaviour:
  the build-lang-pages head script moves to the other URL (`/<path>` ↔ `/en/<path>`), unpinned pages re-render in
  place. A page without buttons moves to the other URL (pinned) or stores `knowledge-lang` and reloads. The bar's
  value and labels follow `<html lang>` / `data-lang-url`.
- Theme: `data-integ-theme="dark"` when the body (or html) background is dark; light pages keep the light bar.
- Full width even when `<body>` has a margin or padding (negative margin, `--kg-bar-pull`), re-measured when the
  chapter rail pads or unpads `<body>` (class change, resize, transition end).
- Many lessons pin their own top row (back link + 中 | EN) with `position:absolute/fixed; top:0` against the
  viewport. Such elements that overlap the bar are moved down by the bar's height: absolute ones once, fixed ones by
  the part of the bar still on screen (they reach `top:0` again once the bar has scrolled away). Fixed elements that
  start within 40 px below the bar's place move as well (the chapter rail at `top:68px`), so the page's own top row,
  now under the bar, does not run into them. Backgrounds
  (negative z-index, ≥ 90 % of the viewport tall) and elements inside a positioned container are left alone.

`family-bar.css` reserves the bar's height (`--integ-familybar-height`: 57 px, 48 px at ≤ 700 px) before the
element is defined, so the page does not jump.

Offline: `inject-offline.cjs` lists `family-bar.js/.css` and the vendored modules in the worker's app shell
(`static.js` imports `labels.js`, `logos.js`, `icons.js`, which no page references).

## Upgrading the package

Copy the release tarball's `package/` to `vendor/integ-ui-<version>/` (the README is not published: the Pages
workflow drops `*.md`), change `UI` in `scripts/lib/publish-page.cjs`, the import in `family-bar.js` and the
paths in `inject-offline.cjs` `SHARED`, run `node scripts/reader-key.cjs` when `family-bar.js/.css` change (it writes `FAMILY_BAR_VERSION` in `publish-page.cjs`).
`node tests/family-bar.cjs` checks that all of these agree.

## Checks

- `node tests/family-bar.cjs` (also run by `deploy-pi.py`).
- Browser, on a built package or live: the shared shell-check (bar 48 px at 390, 57 px at 1440, no horizontal
  overflow, switcher opens) and a sweep that the bar's controls are not covered by page elements.

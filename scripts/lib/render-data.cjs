'use strict';
/* siteData for the page renderer (scripts/lib/render.cjs, specs/page-renderer.md): everything a page takes from the rest of
 * the site, collected here from the repository, so that the renderer needs no files. Plain JSON.
 *
 *   renderData(root, { package, dates }) -> siteData
 *     package  the publication package: which pages got an address per language, and the analytics key
 *     dates    { repo path: ISO date } of the latest commits (deploy-pi.py page_dates)
 *   sourcesOf(root, path) -> { name: text }   the renderer's third argument
 *   problems(root) -> [[path, reason]]        registered pages the renderer can't make
 */
const fs = require('fs');
const path = require('path');
const T = require('./template.cjs');
const { VERSION } = require('../build-site-nav.cjs');
const { loadDict } = require('../build-lang-pages.cjs');
const { dirDate } = require('../inject-seo.cjs');
const { rename, two } = require('./publish-page.cjs');

const read = (...p) => fs.readFileSync(path.join(...p), 'utf8');
const slash = p => p.replace(/\/?$/, '/');
const layoutOf = (root, dir) => { try { return JSON.parse(read(root, dir, 'page.json')).layout || null; } catch (e) { return null; } };
const used = o => { for (const k of Object.keys(o)) if (o[k] == null || (typeof o[k] === 'object' && !Object.keys(o[k]).length)) delete o[k]; return o; };

const SOURCES = ['page.json', 'content.zh.md', 'content.en.md', 'page.css', 'layout.html', 'i18n.shell.js'];
function sourcesOf(root, dir) {
  const S = T.dirSources(path.join(root, dir)), out = {};
  for (const f of [...SOURCES, ...S.figures()]) if (S.has(f)) out[f] = S.text(f);
  return out;
}
const pagesWithSources = root => T.createSite(root).pages.filter(p => layoutOf(root, p.path));
// Parallel editions built from Markdown (variants/, page.json "standalone") aren't registered; [folder, registered page].
function editionsWithSources(root) {
  const site = T.createSite(root);
  return site.pages.flatMap(p => Object.values(p.editions || {}).map(e => [slash(e), p])).filter(([dir]) => layoutOf(root, dir));
}

function renderData(root, opts) {
  const site = T.createSite(root), registry = JSON.parse(read(root, 'site-registry.json')).pages;
  const byPath = new Map(Object.values(registry).filter(p => p.path).map(p => [slash(p.path), p]));
  const tag = read(opts.package, 'index.html').match(/\/google-analytics\.js\?v=(\w+)/);
  const data = {
    schema: 1,
    keys: { nav: VERSION, analytics: tag[1], root: { 'urgent-clear.js': site.rootKey('urgent-clear.js'), 'page-provenance.css': site.rootKey('page-provenance.css') } },
    cats: site.cats.map(c => ({ id: c.id, name: two(c.name) })),
    subs: Object.fromEntries(Object.entries(site.subs).map(([c, l]) => [c, l.map(s => ({ id: s.id, name: two(s.name) }))])),
    layouts: { essay: site.layout('essay'), lesson: site.layout('lesson') },
    rows: site.pages.map(p => used({ slug: p.slug, path: slash(p.path), title: two(p.title), category: p.category, subtopic: p.subtopic, stage: p.stage, stepNumbers: p.stepNumbers,
      editions: p.editions ? Object.fromEntries(Object.entries(p.editions).map(([k, e]) => [k, slash(e)])) : null, href: site.pageHref(p) === p.path ? null : site.pageHref(p) })),
    concepts: {}, pages: {}, sections: {},
  };
  const slugs = new Set(site.pages.map(p => p.slug));
  /* What the label of a link between sections may show: [num, nav, heading] per language, for the sections that
   * links actually name. Collected through site.sectionInfo, the same reader the build uses, so there is no
   * second reader to keep in step (scripts/lib/sections.cjs, specs/page-renderer.md). */
  const note = (p, anchor) => {
    if (!/^step\d+$/.test(anchor || '')) return;
    const at = data.sections[p.slug] || (data.sections[p.slug] = {});
    if (!at[anchor]) at[anchor] = Object.fromEntries(T.LANGS.map(l => { const i = site.sectionInfo(p, anchor, l); return [l, i ? [i.num, i.nav, i.heading] : null]; }));
  };
  // no page of its own under /en/: there is none, or it is a link to the Chinese file
  const noEnglish = dir => { const f = path.join(opts.package, 'en', dir, 'index.html'); return !fs.existsSync(f) || !/<html\b[^>]*\bdata-lang-url="en"/.test(read(f).slice(0, 4000)); };
  const all = [...pagesWithSources(root).map(p => [p, p]), ...editionsWithSources(root).map(([dir, p]) => [{ slug: p.slug, path: dir }, p])];
  for (const [page, main] of all) {
    const dir = path.join(root, page.path), S = T.dirSources(dir), reg = byPath.get(slash(main.path)) || {}, edition = page !== main;
    const html = S.text('index.html'), keys = {};
    for (const m of html.matchAll(T.OWN_FILE)) { const k = S.key(m[2]); if (k) keys[m[2]] = k; }
    // [[concept:…]] as written -> the page it names
    for (const l of T.LANGS) for (const m of S.text(`content.${l}.md`).matchAll(/\[\[concept:([^\]|]+)/g)) {
      const q = m[1].trim(), r = T.resolveRef('concept:' + q, { site, page, lang: 'zh', ownAnchors: new Set() });
      data.concepts[q] = [r.p.slug, r.anchor, { zh: r.text, en: T.resolveRef('concept:' + q, { site, page, lang: 'en', ownAnchors: new Set() }).text }];
    }
    const runtime = ['i18n.shell.js', 'app.js'].map(f => (S.has(f) ? S.text(f) : '')).join('\n');
    // the back links of this page, and the sections their labels name on both sides of each row
    const bl = edition ? [] : T.scanBacklinks(site, page);
    for (const r of bl) for (const x of r.links) { note(r.p, x.from); note(page, x.to); }
    const facts = {
      kind: reg.kind, created: reg.created, desc: reg.desc && two(reg.desc), modified: dirDate(opts.dates || {}, slash(page.path)).slice(0, 10) || null, single: noEnglish(page.path) || null, noEnglish: noEnglish(main.path) || null,
      canonical: edition ? slash(main.path) : null,
      provenance: edition ? null : site.provenanceOf(page), related: edition ? null : site.relatedOf(page, S).filter(s => slugs.has(s)), editions: edition ? null : site.editionsOf(page), keys, aria: /data-i18n-aria|i18nAria/.test(runtime) || null,
      backlinks: edition ? null : bl.map(r => [r.p.slug, r.links.map(x => [x.from, x.to])]),
      bindings: S.bindings([]),
    };
    data.pages[slash(page.path)] = used(facts);
  }
  return data;
}

/* Strings the language step finds in a page's scripts but not in its content files (a table of its own in i18n.shell.js).
   Needs the built page, so it is a second pass: made(path) -> { zh, en }, the page's own tables. */
function addStrings(root, data, made) {
  for (const [dir, facts] of Object.entries(data.pages)) {
    if (facts.single) continue;
    const at = path.join(root, dir), dict = loadDict(at, read(at, 'index.html'), path.resolve(root)), own = made(dir), extra = {};
    if (!dict) continue;
    for (const l of T.LANGS) for (const [k, v] of Object.entries(dict[l])) if (own[l][k] !== v) (extra[l] || (extra[l] = {}))[k] = rename(v);
    if (Object.keys(extra).length) facts.strings = extra;
  }
  return data;
}
const problems = root => T.createSite(root).pages.filter(p => !layoutOf(root, p.path)).map(p => slash(p.path));

module.exports = { renderData, addStrings, sourcesOf, problems };

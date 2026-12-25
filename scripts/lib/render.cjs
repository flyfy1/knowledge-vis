'use strict';
/* The page renderer (specs/page-renderer.md): Markdown sources in, the files the site publishes for one page out.
 *
 *   render(path, lang, sources, siteData, options) -> { files: { name: text }, single } or null
 *     path      the page's folder, "computing/systems/x/"
 *     lang      'zh' (the page at /path) or 'en' (at /en/path); null when the page has no English address
 *     sources   { name: text }: page.json, content.zh.md, content.en.md, page.css, layout.html, i18n.shell.js, figures/*.html
 *     options   { oneLanguage: true }: only that language's content file is needed. The page is the same; its string table holds
 *               that language alone (in i18n.js the other one is empty, copy.*.js of the other one is left out), no refs.json
 *     siteData  what the page takes from the rest of the site (scripts/lib/render-data.cjs), plain JSON
 *
 * It uses the page builders (template, framed, lesson) and the publication functions (publish-page.cjs) themselves, so there
 * is one code path for the site and for a copy on a device. No file system, clock, random numbers, locale or network: the
 * same arguments give the same bytes. scripts/build-renderer.cjs packs this file and what it needs into one module that runs
 * in a browser; tests/render-pages.cjs holds it to the published files.
 */
const T = require('./template.cjs');
const P = require('./publish-page.cjs');
const { navLines } = require('./nav-lines.cjs');

const missing = what => { throw new Error('siteData has no ' + what); };
const ALL = { has: () => true }; // anchors of other pages were checked when the page was built

const SITES = new WeakMap(); // siteData -> what is the same for all its pages
function siteOf(data) {
  if (SITES.has(data)) return SITES.get(data);
  const bySlug = new Map(), byPath = new Map(), byEditionPath = new Map(), nodes = new Map();
  for (const p of data.rows) {
    bySlug.set(p.slug, p); byPath.set(p.path, p);
    for (const e of Object.values(p.editions || {})) byEditionPath.set(e, p);
  }
  for (const [q, [slug, anchor, title]] of Object.entries(data.concepts)) nodes.set(q, { id: q, title, lessons: [{ slug, anchor, primary: true }] });
  const facts = page => data.pages[page.path] || missing('facts of ' + page.path);
  const site = {
    root: '', pages: data.rows, bySlug, byPath, byEditionPath, nodes, cats: data.cats, subs: data.subs,
    anchors: () => ALL,
    pageHref: p => p.href || p.path,
    provenanceOf: page => facts(page).provenance || null,
    relatedOf: page => facts(page).related || [],
    editionsOf: page => facts(page).editions || null,
    layout: name => data.layouts[name] || missing('layout ' + name),
    navLines: path => navLines(path, data.keys.nav),
    rootKey: f => data.keys.root[f] || missing('key of ' + f),
    backlinksOf: page => (facts(page).backlinks || []).map(([slug, links]) => ({ p: bySlug.get(slug), links: links.map(([from, to]) => ({ from, to })) })),
    /* What a link label may say about a section: the number the page prints there, that section's menu entry
     * and its heading, collected by scripts/lib/render-data.cjs. A section nobody collected throws, so a label
     * cannot go wrong quietly; "collected, but the page has no such section" comes back as undefined, which is
     * not the same as num === null (printed no number). */
    sectionInfo: (page, anchor, lang) => {
      const at = (data.sections || {})[page.slug] || missing(`section ${page.slug}#${anchor}`);
      const s = at[anchor] || missing(`section ${page.slug}#${anchor}`);
      return s[lang] ? { num: s[lang][0], nav: s[lang][1], heading: s[lang][2] } : undefined;
    },
  };
  SITES.set(data, site);
  return site;
}
function sourcesOf(files, facts) {
  const has = f => Object.prototype.hasOwnProperty.call(files, f);
  return {
    has, text: f => (has(f) ? files[f] : missing('source ' + f)),
    figures: () => Object.keys(files).filter(f => /^figures\/.*\.html$/.test(f)).sort(),
    keysGiven: true, key: f => (facts.keys || {})[f] || null,
    bindings: () => facts.bindings || null,
    aria: !!facts.aria,
  };
}

// The committed form: what scripts/build-pages.cjs writes into the page's folder.
function build(path, sources, siteData, only) {
  const facts = siteData.pages[path] || missing('facts of ' + path);
  const res = T.buildEssay('', { site: siteOf(siteData), sources: sourcesOf(sources, facts), sitePath: path, checks: false, only });
  if (res.errors.length) throw new Error(path + ': ' + res.errors.slice(0, 5).join('; '));
  return res;
}
// The published form of one language.
function render(path, lang, sources, siteData, options) {
  const facts = siteData.pages[path] || missing('facts of ' + path), tree = lang === 'en' ? 'en/' : '';
  if (facts.single && lang === 'en') return null;
  // a parallel edition stands in for the registered page it is an edition of (facts.canonical)
  const main = facts.canonical || path, own = main === path;
  const row = siteOf(siteData).byPath.get(main) || missing('row of ' + main), relative = path + 'index.html', home = 'https://knowledge.integ.life/';
  const only = options && options.oneLanguage ? lang : undefined, other = `copy.${lang === 'en' ? 'zh' : 'en'}.js`;
  const res = build(path, sources, siteData, only), files = {};
  for (const [name, text] of Object.entries(res.outputs)) if (!only || (name !== other && name !== 'refs.json')) files[name] = /\.(html|js)$/.test(name) ? P.rename(text) : text;
  const pg = { title: row.title, desc: facts.desc, kind: facts.kind, created: facts.created };
  let html = P.analytics(files['index.html'], relative, siteData.keys.analytics);
  if (!facts.single) {
    const strings = {};
    for (const [k, v] of Object.entries(res.copy[lang])) if (typeof v === 'string') strings[k] = P.rename(v);
    Object.assign(strings, (facts.strings || {})[lang]);
    const { made, reason } = P.languagePages(html, { [lang]: strings }, { route: '/' + path, canonicalPair: own, pg }, [lang]);
    if (reason) throw new Error(tree + path + ': ' + reason);
    html = made[lang];
  }
  if (own) html = P.searchData(html, { tree, path, pg, cat: siteData.cats.find(c => c.id === row.category), modified: facts.modified || '', home: home + tree });
  html = P.siteMeta(html, { relative: tree + relative, reg: { canonical: '/' + main, desc: pg.desc || {}, footer: pg.kind === 'lesson' || pg.kind === 'essay' }, hasEnglish: () => !facts.noEnglish });
  html = P.familyBar(html, tree + relative);
  files['index.html'] = P.offlineBlock(html, tree + relative);
  return { files, single: !!facts.single };
}
module.exports = { render, build };

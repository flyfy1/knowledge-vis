#!/usr/bin/env node
'use strict';
/* One edition per topic: the Claude Code edition of a lesson moves to the original's address.
 *
 *   node scripts/adopt-edition.cjs --maps <dir> <slug>...
 *
 * <dir> holds *.json anchor maps: { slug: { oldAnchor: { to: newAnchor | null, why } } } for the links written for the
 * original. *.meta.json: { slug: { title: 'keep' | 'edition', desc: 'keep' | 'edition', why } }, default keep: the
 * original's title and description are what search ranks, and they stay unless they don't fit the edition's text.
 * link-rules.json: { slug: { oldAnchor: [ { if: regex, to: newAnchor | null } ] } }: one old anchor covered two
 * things; the first rule whose regex matches the line that holds the link wins over the map.
 * { "keep": "original" } in *.meta.json: the original already reads as the Claude text; it stays as it is, the second
 * copy goes, the old address forwards. No map needed.
 * label-fixes.json: { slug: [[from, to], ...] }: sentences and link labels that no longer describe what they point
 * at, rewritten by hand; each `from` must be found. The script lists every label it sees pointing at a moved page.
 * For each slug: the original's files go, the edition's take their place as a registered lesson (title,
 * description and registry fields stay the original's, the frame gets the site chrome), variants/claude-code/<slug>/
 * becomes a forwarding page, and every link to either address is rewritten. Run it on a clean checkout of main; to
 * follow a newer main, start again from that main (the script refuses a page it has already moved). Afterwards rebuild:
 * build-pages --all, build-registry, build-atlas-data, build-search-index, build-pagefind-index.
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { execFileSync } = require('child_process');
const T = require('./lib/template.cjs');
const L = require('./lib/lesson.cjs');
const { includeLines } = require('./build-site-nav.cjs');

const root = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const mapsDir = args.includes('--maps') ? args.splice(args.indexOf('--maps'), 2)[1] : null;
const slugs = args;
if (!mapsDir || !slugs.length) { console.error('usage: adopt-edition.cjs --maps <dir> <slug>...'); process.exit(2); }
const maps = {}, metas = {};
const rulesFile = path.join(mapsDir, 'link-rules.json');
const rules = fs.existsSync(rulesFile) ? JSON.parse(fs.readFileSync(rulesFile, 'utf8')) : {};
for (const f of fs.readdirSync(mapsDir).filter(x => x.endsWith('.json') && x !== 'link-rules.json')) Object.assign(f.endsWith('.meta.json') ? metas : maps, JSON.parse(fs.readFileSync(path.join(mapsDir, f), 'utf8')));
// the edition's own description: the first sentences of its opening line
function opening(text, l) {
  const parts = String(text || '').replace(/<[^>]*>/g, '').split(l === 'zh' ? /(?<=[。？！])/ : /(?<=[.?!])\s+/);
  let out = '';
  for (const part of parts) {
    if (out && (out + part).length > (l === 'zh' ? 110 : 250)) break;
    out += (out && l === 'en' ? ' ' : '') + part;
  }
  return out;
}

const at = (...p) => path.join(root, ...p);
const read = p => fs.readFileSync(at(p), 'utf8');
const write = (p, s) => { fs.mkdirSync(path.dirname(at(p)), { recursive: true }); fs.writeFileSync(at(p), s); };
const git = (...a) => execFileSync('git', ['-C', root, ...a], { encoding: 'utf8', maxBuffer: 1 << 29 });
// A folder that goes is taken out of the index and moved out of the tree, not deleted.
const setAside = dir => {
  const files = git('ls-files', '-z', '--', dir).split('\0').filter(Boolean);
  if (files.length) git('update-index', '--force-remove', '--', ...files);
  if (fs.existsSync(at(dir))) fs.renameSync(at(dir), path.join(fs.mkdtempSync(path.join(require('os').tmpdir(), 'kg-aside-')), 'dir'));
};
const registry = JSON.parse(read('site-registry.json')).pages;
const moved = s => fs.existsSync(at('variants/claude-code', s, 'index.html')) && /http-equiv="refresh"/.test(read(`variants/claude-code/${s}/index.html`));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fail = m => { throw new Error(m); };

// inside the edition, "../other/" is a sibling edition; from the original's depth that needs the full way
const siblings = (text, self) => text.replace(/(["'(=]|^)\.\.\/([a-z0-9-]+)\/(?=["'#?)])/gm, (m, q, s) =>
  s === self || !fs.existsSync(at('variants/claude-code', s)) ? m : `${q}../../../${moved(s) ? registry[s].path : `variants/claude-code/${s}/`}`);

function adopt(slug) {
  const row = registry[slug] || fail(slug + ': not a registered page');
  const orig = row.path, ed = `variants/claude-code/${slug}/`;
  if (moved(slug)) fail(slug + ': already moved');
  if ((metas[slug] || {}).keep === 'original') return retire(slug, orig, ed);
  const map = maps[slug] || fail(slug + ': no anchor map');
  const old = JSON.parse(read(orig + 'page.json'));
  const edMeta = JSON.parse(read(ed + 'page.json'));
  if (!edMeta.standalone) fail(slug + ': the edition has no Markdown sources');

  /* ── the edition's page, as a hand-written page at the original's address ── */
  let html = read(ed + 'index.html').replace(/<!-- GENERATED [^\n]*-->\n/, '');
  const sandbox = { module: { exports: {} } };
  vm.runInNewContext(read(ed + 'i18n.js'), sandbox);
  const tables = JSON.parse(JSON.stringify(sandbox.module.exports.STRINGS || fail(slug + ': i18n.js exports no STRINGS')));

  // title and description stay what search knows, unless they don't fit the text
  for (const l of ['zh', 'en']) {
    if ((metas[slug] || {}).title === 'edition') old.title[l] = tables[l].pageTitle || fail(slug + ': the edition has no pageTitle');
    if ((metas[slug] || {}).desc === 'edition') old.desc[l] = opening(tables[l].tagline, l) || fail(slug + ': the edition has no tagline');
  }
  for (const l of ['zh', 'en']) for (const k of ['pageTitle', 'docTitle']) if (k in tables[l]) tables[l][k] = old.title[l];
  html = html.replace(/<title>[^<]*<\/title>/, () => `<title>${esc(old.title.zh)}</title>`);
  html = html.replace(/\s*<meta name="description"[^>]*>/, '');
  html = html.replace(/(<meta name="viewport"[^>]*>)/, (m) => `${m}\n  <meta name="description" content="${esc(old.desc.zh)}">`);

  // no comparison, no "parallel edition"
  html = html.replace(/\s*<p\b[^>]*>(?:(?!<\/p>)[\s\S])*?data-i18n="compare"(?:(?!<\/p>)[\s\S])*<\/p>/, '');
  for (const l of ['zh', 'en']) delete tables[l].compare;
  const foot = html.match(/\s*<footer class="site-foot" data-i18n="foot"><\/footer>/);
  if (foot) {
    if (!/平行版本|parallel edition/i.test(tables.zh.foot + tables.en.foot)) fail(slug + ': the footer says more than the edition label: ' + tables.zh.foot);
    html = html.replace(foot[0], '');
    for (const l of ['zh', 'en']) delete tables[l].foot;
  }

  // provenance: the registry entry names this work, the label is the original's template
  const ppf = JSON.parse(read('page-provenance.json'));
  const label = html.match(/<details class="page-provenance"[\s\S]*?<\/details>/) || fail(slug + ': no provenance label');
  const attr = n => (label[0].match(new RegExp(`data-${n}="([^"]*)"`)) || [])[1] || fail(slug + ': label lacks data-' + n);
  const entry = {
    path: orig + 'index.html', developer: attr('developer'), edition: attr('edition'), kind: 'original', sourceRevision: attr('source-revision'),
    scope: {
      zh: `整课由 Claude Code 从零编写，2026-12-25 起取代本地址上的原版`,
      en: `Whole lesson written from scratch by Claude Code; since 2026-12-25 it replaces the earlier lesson at this address`,
    },
  };
  entry.originalAuthorship = `written from scratch by Claude Code; at this address since 2026-12-25`;
  ppf.pages[slug] = entry;
  write('page-provenance.json', JSON.stringify(ppf, null, 2) + '\n');
  const scope = /<p><span class="provenance-zh" lang="zh-CN">(?:改进)?范围(?:(?!<\/p>)[\s\S])*<\/p>/;
  if (!scope.test(label[0])) fail(slug + ': the label has no scope paragraph');
  const fresh = label[0].replace(scope, () => `<p><span class="provenance-zh" lang="zh-CN">范围：${entry.scope.zh}。</span><span class="provenance-en" lang="en">Scope: ${entry.scope.en}.</span></p>`);
  html = html.replace(label[0], () => fresh);

  const nav = includeLines(orig);
  html = html.replace(/\s*<link rel="stylesheet" href="[^"]*site-nav\.css[^"]*">/g, '').replace(/\s*<script defer src="[^"]*site-nav\.js[^"]*"><\/script>/g, '');
  html = html.replace(/\n?<\/head>/, () => `\n  ${nav.link}\n</head>`).replace(/\n?<\/body>/, () => `\n  ${nav.script}\n</body>`);
  html = siblings(html, slug);

  /* ── files ── */
  const keep = {};
  for (const f of git('ls-files', '--', ed).split('\n').filter(Boolean)) {
    const rel = f.slice(ed.length);
    if (/^(page\.json|content\.(zh|en)\.md|layout\.html|i18n\.shell\.js|i18n\.js|index\.html)$|^figures\//.test(rel)) continue;
    keep[rel] = fs.readFileSync(at(f));
  }
  const shell = read(ed + 'i18n.shell.js');
  const literal = `{\n  zh: ${JSON.stringify(tables.zh, null, 2)},\n  en: ${JSON.stringify(tables.en, null, 2)}\n}`;
  setAside(orig);
  setAside(ed);
  // tests that pin the replaced original's own code to the commit that wrote it: that lesson is no longer here
  for (const f of ({ 'bayes-updating': ['atlas/tests/bayes-evidence-identity-core.cjs', 'atlas/tests/bayes-measurement-core.cjs'] })[slug] || []) setAside(f);
  for (const [rel, data] of Object.entries(keep)) {
    const text = /\.(js|cjs|mjs|html|css|md|json)$/.test(rel);
    let out = text ? data.toString('utf8') : data;
    if (text) {
      out = siblings(out, slug);
      // the edition's own tests read their files by the old place
      out = out.split(ed).join(orig).split(`'variants', 'claude-code', '${slug}'`).join(orig.split('/').filter(Boolean).map(s => `'${s}'`).join(', '));
      if (rel === 'tests/core.cjs') out = require('./lib/drop-foot-checks.cjs')(out);
    }
    write(orig + rel, out);
  }
  write(orig + 'i18n.js', siblings(shell.split('/*@i18n-table@*/').join(literal), slug));
  write(orig + 'index.html', html);
  const meta = { ...old };
  for (const k of ['layout', 'legacyLayout', 'version', 'titleKey', 'defaultEdition', 'keyOrder', 'runtimeKeys', 'missingKeys', 'enCjk', 'placeholderRepeats', 'placeholderDiffers', 'standalone']) delete meta[k];
  meta.adoptedFrom = ed;
  write(orig + 'page.json', JSON.stringify(meta, null, 2) + '\n');
  const conv = L.convertLesson(at(orig), { root });
  if (!conv.ok) fail(slug + ": not converted at its new address: " + conv.problems.slice(0, 4).join(" | ").slice(0, 900));

  /* ── links ── */
  rewriteLinks(slug, orig, map);
  tidyLabels(slug, orig);
  forward(slug, ed);
  console.log(`moved ${slug} -> ${orig}`);
}

function retire(slug, orig, ed) {
  const meta = JSON.parse(read(orig + 'page.json'));
  if (meta.defaultEdition) { delete meta.defaultEdition; write(orig + 'page.json', JSON.stringify(meta, null, 2) + '\n'); }
  setAside(ed);
  rewriteLinks(slug, orig, {});
  tidyLabels(slug, orig);
  forward(slug, ed);
  console.log(`retired the second copy of ${slug}; ${orig} stays`);
}

// "(Claude edition)" says nothing once there is one edition; labels sit in the link or in a figure's string table
function tidyLabels(slug, orig) {
  const plain = t => t.replace(/（Claude 版）| \(Claude edition\)|, Claude edition(?=,)/g, '').replace(/ ?Claude 版 ?/g, '');
  const fixFile = path.join(mapsDir, 'label-fixes.json');
  const fixes = ((fs.existsSync(fixFile) ? JSON.parse(fs.readFileSync(fixFile, 'utf8')) : {})[slug]) || [];
  const found = fixes.map(() => 0);
  const files = git('ls-files', '-co', '--exclude-standard').split('\n').filter(f => /\.(md|js|json|html)$/.test(f) &&
    !/^(pagefind|specs|tests|scripts)\//.test(f) && !/^(site-registry|page-provenance)\.json$/.test(f) && fs.existsSync(at(f)));
  const to = orig.replace(/\/$/, '');
  const keys = {};
  for (const f of files) {
    let s = read(f);
    const before = s;
    fixes.forEach(([a, b], n) => { if (s.includes(a)) { found[n]++; s = s.split(a).join(b); } });
    if (s.includes(to + '/')) {
      s = s.replace(/\[([^\]\n]*)\]\(([^)\s]*)\)/g, (m, label, url) => (url.includes(to + '/') ? `[${plain(label)}](${url})` : m));
      s = s.replace(/(href=\\?["']([^"'\n]*)\\?["'][^>\n]*>)([^<\n]*)/g, (m, open, url, label) => {
        if (!url.includes(to + '/')) return m;
        if (label.trim() && !f.endsWith('index.html') && !f.endsWith('i18n.js')) console.log(`  label ${f}: ${plain(label)}`);
        return open + plain(label);
      });
      for (const m of s.matchAll(/<a\b[^>\n]*>/g)) {
        const url = (m[0].match(/href="([^"]*)"/) || [])[1], key = (m[0].match(/data-i18n(?:-html)?="([^"]*)"/) || [])[1];
        if (url && key && url.includes(to + '/')) (keys[f.replace(/(figures\/[^/]*|layout\.html|index\.html)$/, '')] ||= new Set()).add(key);
      }
    }
    if (s !== before) write(f, s);
  }
  for (const [dir, set] of Object.entries(keys)) {
    for (const name of ['content.zh.md', 'content.en.md']) {
      if (!fs.existsSync(at(dir + name))) continue;
      const s = read(dir + name);
      const next = s.replace(/^([\w.-]+): (.*)$/gm, (m, key, text) => (set.has(key) ? `${key}: ${plain(text)}` : m));
      if (next !== s) write(dir + name, next);
    }
  }
  const missing = fixes.filter((x, n) => !found[n]);
  if (missing.length) fail(`${slug}: label fix not found: ${missing[0][0]}`);
}

function forward(slug, ed) {
  const list = 'variants/claude-code/editions.js';
  const text = read(list), start = text.indexOf('['), end = text.lastIndexOf(']') + 1;
  const left = JSON.parse(text.slice(start, end)).filter(e => e.slug !== slug);
  write(list, text.slice(0, start) + JSON.stringify(left, null, 1) + text.slice(end));
  const prov = JSON.parse(read('page-provenance.json'));
  delete prov.pages['cc-' + slug];
  write('page-provenance.json', JSON.stringify(prov, null, 2) + '\n');
  /* ── the old address forwards ── */
  const table = 'scripts/lib/retired-editions.cjs';
  write(table, read(table).replace(/  RETIRED: \{\n/, m => `${m}    '${slug}': SAME,\n`));
  fs.mkdirSync(at(ed), { recursive: true });
  execFileSync('node', [at('scripts/retire-edition.cjs'), slug], { stdio: 'pipe' });
}

// atlas/graph/links: "at" names a step of the page one end of a relation lives on, with no address beside it.
function relinkAt(orig, target) {
  const dir = 'atlas/graph/links';
  if (!fs.existsSync(at(dir))) return 0;
  const home = {}; // concept id -> the address its source names
  const walk = o => {
    if (!o || typeof o !== 'object') return;
    const id = o.conceptId || o.id;
    if (typeof id === 'string' && typeof o.source === 'string') home[id] = o.source.replace(/^\.\.\//, '').split('#')[0];
    Object.values(o).forEach(walk);
  };
  for (const f of ['atlas/graph/core.json', ...fs.readdirSync(at('atlas/graph/lessons')).map(x => 'atlas/graph/lessons/' + x)]) {
    if (f.endsWith('.json')) walk(JSON.parse(read(f)));
  }
  let changed = 0;
  for (const name of fs.readdirSync(at(dir)).filter(x => x.endsWith('.json'))) {
    let s = read(`${dir}/${name}`);
    const before = s;
    for (const link of JSON.parse(s).links || []) {
      if (link.ed === 'claude') continue; // written for the edition: its steps are the new page's already
      for (const [side, step] of Object.entries(link.at || {})) {
        const concept = link.edge.split(':')[side === 'from' ? 0 : 1];
        if (home[concept] === undefined) { console.log(`  AT unknown concept ${concept} (${name})`); continue; }
        if (home[concept] !== orig) continue;
        const next = target(step, JSON.stringify((link.say || {})[side] || ''));
        if (next === step) continue;
        if (!next) { console.log(`  AT names a step that is gone: ${name} ${link.edge} ${side} ${step}`); continue; }
        const from = s.indexOf(`"${link.edge}"`), i = s.indexOf('"at"', from), end = s.indexOf('}', i);
        if (from < 0 || i < 0 || end < 0) fail(`${name}: cannot find "at" of ${link.edge}`);
        s = s.slice(0, i) + s.slice(i, end).replace(new RegExp(`("${side}"\\s*:\\s*)"${step}"`), `$1"${next}"`) + s.slice(end);
      }
    }
    if (s !== before) { write(`${dir}/${name}`, s); changed++; console.log(`  "at" re-aimed in ${name}`); }
  }
  return changed;
}

function rewriteLinks(slug, orig, map) {
  const ed = `variants/claude-code/${slug}/`;
  const target = (a, line = '') => {
    const rule = (((rules[slug] || {})[a]) || []).find(r => new RegExp(r.if, 'i').test(line));
    return rule ? rule.to : map[a] ? map[a].to : a;
  };
  const oldLink = new RegExp(`(^|[^\\w-])(${slug}(?:/(?:index\\.html)?)?)#([A-Za-z][\\w-]*)`, 'gm');
  // the words around a link: its line in prose, a few lines in a data file
  const around = (all, i, len, f) => {
    let from = Math.max(0, i - 250), to = i + len + 120;
    if (!f.endsWith('.json')) {
      from = Math.max(i - 120, all.lastIndexOf('\n', i) + 1);
      const eol = all.indexOf('\n', i + len);
      to = Math.min(i + len + 120, eol < 0 ? all.length : eol);
    }
    return all.slice(from, to);
  };
  // a label that says "step 4" says the new number
  const relabel = (label, a, context, f) => {
    const n = (a.match(/^step(\d+)$/) || [])[1];
    const names = n !== undefined && new RegExp(`第\\s*${n}\\s*步|\\b[Ss]tep\\s*${n}\\b`).test(label);
    if (!names) return label;
    const to = target(a, context);
    if (to === a) return label;
    const m = to && to.match(/^step(\d+)$/);
    if (!m) { console.log(`  LABEL names a step that is gone: ${f}: ${label.slice(0, 80)}`); return label; }
    return label.replace(new RegExp(`(第\\s*)${n}(\\s*步)`, 'g'), `$1${m[1]}$2`).replace(new RegExp(`\\b([Ss]tep\\s*)${n}\\b`, 'g'), `$1${m[1]}`);
  };
  const files = git('ls-files', '-co', '--exclude-standard').split('\n').filter(f => /\.(md|js|json|html)$/.test(f) &&
    !/^(pagefind|specs|tests|scripts)\/|(^|\/)(BRIEF\.md|tests)(\/|$)|^site-registry\.json$|^page-provenance\.json$/.test(f) &&
    !f.startsWith(orig) && !f.startsWith(ed) && fs.existsSync(at(f)));
  let changed = 0;
  for (const f of files) {
    let s = read(f);
    if (!s.includes(slug)) continue;
    const before = s;
    const own = `${slug}(?:/(?:index\\.html)?)?#([A-Za-z]\\w*)`;
    const keeps = url => url.includes('claude-code/') || (f.startsWith('variants/') && new RegExp(`^\\.\\./${slug}/`).test(url));
    // 1. the labels of links written for the original's sections, then the links
    s = s.replace(new RegExp(`\\[\\[${slug}#([A-Za-z]\\w*)\\|([^\\]\\n]*)\\]\\]`, 'g'), (m, a, label, i, all) =>
      `[[${slug}#${a}|${relabel(label, a, around(all, i, m.length, f), f)}]]`);
    s = s.replace(new RegExp(`\\[([^\\]\\n]*)\\]\\(([^)\\s]*${own})\\)`, 'g'), (m, label, url, a, i, all) =>
      (keeps(url) ? m : `[${relabel(label, a, around(all, i, m.length, f), f)}](${url})`));
    s = s.replace(new RegExp(`(href=\\\\?["']([^"'\\n]*${own})\\\\?["'][^>\\n]*>)([^<\\n]*)`, 'g'), (m, open, url, a, label, i, all) =>
      (keeps(url) ? m : open + relabel(label, a, around(all, i, m.length, f), f)));
    s = s.replace(oldLink, (m, lead, to, anchor, i, all) => {
      if (/claude-code\/$/.test(all.slice(0, i + lead.length)) || (f.startsWith('variants/') && /\.\.\/$/.test(all.slice(0, i + lead.length)) && !/\.\.\/\.\.\/$/.test(all.slice(0, i + lead.length)))) return m;
      const a = target(anchor, around(all, i, m.length, f));
      return a ? `${lead}${to}#${a}` : `${lead}${to}`;
    });
    // 2. links to the edition: same sections, the original's address
    s = s.split(ed).join(orig);
    if (f.startsWith('variants/claude-code/')) s = s.replace(new RegExp(`(["'(=])\\.\\./${slug}/(?=["'#?)])`, 'g'), (m, q) => `${q}../../../${orig}`);
    // 3. concept rows that name the step by number
    if (f.startsWith('atlas/graph/') && f.endsWith('.json')) {
      s = s.replace(/("slug":\s*"([a-z0-9-]+)",\s*"step":\s*)(\d+)/g, (m, lead, of, n) => {
        if (of !== slug) return m;
        // an anchor inside a step (not stepN) keeps the number; no counterpart opens the first step
        const next = target('step' + n), to = String(next || '').match(/^step(\d+)$/);
        return lead + (to ? to[1] : next ? n : 0);
      });
    }
    if (s !== before) { write(f, s); changed++; }
  }
  changed += relinkAt(orig, target);
  // other pages' tests list the links they must keep ('slug#stepN'): the list follows the link
  for (const f of git('ls-files', '--', '*/tests/models.cjs').split('\n').filter(f => f && !f.startsWith(orig) && fs.existsSync(at(f)))) {
    const s = read(f);
    const out = s.replace(new RegExp(`(['"])${slug}#(step\\d+)\\1`, 'g'), (m, q, a) => (target(a) ? `${q}${slug}#${target(a)}${q}` : m));
    if (out !== s) { write(f, out); changed++; console.log(`  required link re-aimed in ${f}`); }
  }
  console.log(`  links rewritten in ${changed} files`);
}

for (const s of slugs) {
  try { adopt(s); } catch (e) { console.error(`ERROR ${s}: ${e.message}`); process.exit(1); }
}

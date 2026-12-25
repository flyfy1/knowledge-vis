#!/usr/bin/env node
'use strict';
/* Write the forwarding page of a retired Claude Code edition (specs/claude-code-editions.md「退役」).
 *
 *   node scripts/retire-edition.cjs <slug>...   write variants/claude-code/<slug>/index.html
 *   node scripts/retire-edition.cjs --all       every slug in scripts/lib/retired-editions.cjs
 *   node scripts/retire-edition.cjs --check     exit 1 when a forwarding page differs from what this would write
 *                                               (the page title in it may be older: a new title is not an error)
 *
 * Add the slug and its step map to scripts/lib/retired-editions.cjs first. Only index.html is written: the old
 * edition's other files are deleted in the same commit, by hand. One file serves both languages, because the target is
 * relative: under /en/variants/... it leads to /en/... . The query string and the #anchor are passed on; a step number
 * goes through the map. Readers without scripts get the plain redirect, which cannot carry an anchor.
 */
const fs = require('fs');
const path = require('path');
const REG = require('./lib/registry.cjs');
const { RETIRED, SAME } = require('./lib/retired-editions.cjs');

const root = path.resolve(__dirname, '..');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function hashScript(map) {
  if (map === SAME) return 'location.hash';
  // only the numbers that changed or disappeared matter, but the whole map is short and easier to read
  return `location.hash.replace(/^#step(\\d+)$/, function (h, n) { var m = ${JSON.stringify(map)}; return n in m ? "#step" + m[n] : ""; })`;
}
function forwardingPage(row, map) {
  const to = '../../../' + row.path, zh = esc(row.title.zh), en = esc(row.title.en);
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<script>location.replace("${to}" + location.search + ${hashScript(map)});</script>
<meta http-equiv="refresh" content="0; url=${to}">
<title>${zh} · ${en}</title>
</head>
<body style="background:#0a0e14;color:#e6edf6;font-family:sans-serif;text-align:center;padding-top:20vh;">
<p><a style="color:#67d7f9" href="${to}">${zh} / ${en}</a></p>
</body>
</html>
`;
}
const untitled = s => s.replace(/<title>[^<]*<\/title>/, '').replace(/(<a [^>]*>)[^<]*<\/a>/, '$1</a>');

// Problems of one slug (strings), or [] ; pages: slug -> registry row.
function problems(slug, pages, dir = root) {
  const row = pages[slug], map = RETIRED[slug], out = [];
  if (!map) return [slug + ': no step map in scripts/lib/retired-editions.cjs'];
  if (!row || row.status !== 'live') return [slug + ': not a live page'];
  const html = fs.readFileSync(path.join(dir, row.path, 'index.html'), 'utf8');
  for (const [a, b] of map === SAME ? [] : Object.entries(map)) if (!html.includes(`id="step${b}"`)) out.push(`${slug}: old step ${a} goes to #step${b}, which the page does not have`);
  const file = path.join(dir, 'variants', 'claude-code', slug, 'index.html');
  if (!fs.existsSync(file) || untitled(fs.readFileSync(file, 'utf8')) !== untitled(forwardingPage(row, map))) out.push(`${slug}: the forwarding page differs; run node scripts/retire-edition.cjs ${slug}`);
  return out;
}
const livePages = () => Object.fromEntries(REG.loadRegistry(root).entries.map(e => [e.row.slug, e.row]));

module.exports = { forwardingPage, problems, livePages };

if (require.main === module) {
  const args = process.argv.slice(2), pages = livePages();
  if (args.includes('--check')) {
    const bad = Object.keys(RETIRED).flatMap(s => problems(s, pages));
    if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
    console.log(`PASS: ${Object.keys(RETIRED).length} forwarding pages`);
  } else {
    const slugs = args.includes('--all') ? Object.keys(RETIRED) : args;
    if (!slugs.length) { console.error('usage: node scripts/retire-edition.cjs <slug>... | --all | --check'); process.exit(2); }
    for (const s of slugs) {
      if (!RETIRED[s] || !pages[s]) { console.error(`${s}: add it to scripts/lib/retired-editions.cjs, and check that it is a registered page`); process.exit(1); }
      fs.writeFileSync(path.join(root, 'variants', 'claude-code', s, 'index.html'), forwardingPage(pages[s], RETIRED[s]));
      // the edition's Markdown sources go with it: a build would write the lesson back over the forwarding page
      for (const f of ['page.json', 'content.zh.md', 'content.en.md', 'layout.html', 'i18n.shell.js', 'figures']) fs.rmSync(path.join(root, 'variants', 'claude-code', s, f), { recursive: true, force: true });
      const bad = problems(s, pages);
      if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
      console.log('wrote variants/claude-code/' + s + '/index.html');
    }
  }
}

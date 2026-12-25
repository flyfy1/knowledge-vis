'use strict';
/* node tests/cache-keys.cjs
 *
 * Every script and stylesheet that a page loads from its own folder must carry ?v=<key>, and that key must
 * be the first eight hex digits of the sha-256 of the file (scripts/lib/template.cjs 「cache keys」).
 *
 * Why: an address without a key is kept by the edge and by browsers for hours. On 2026-12-24 the live
 * chemistry/matter/molecules-atoms/ threw "Cannot read properties of undefined" in Chinese, because
 * Cloudflare was still serving an app.js from before a rebuild beside the new i18n.js, which no longer had
 * the key that old code asked for. A key taken from the content cannot be forgotten and cannot go stale:
 * the build writes it, and a file that did not change keeps its address, so nothing is downloaded twice.
 *
 * The build does this for every page it owns. A page it does not own (no content.zh.md) keeps its key by
 * hand, and this test is what tells its author that the key is out of date.
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const root = path.resolve(__dirname, '..');
// A path a script puts together at run time (src="details/titles.'+l+'.js") is not a reference this can key.
const OWN = /\b(?:src|href)="(?!https?:|data:|mailto:|\/|\.\.\/)([^"?#+'`${}]+\.(?:js|mjs|css))(\?[^"#]*)?"/g;
const key = body => crypto.createHash('sha256').update(body).digest('hex').slice(0, 8);

// Every folder with an index.html is a page a reader can open. A folder with content.zh.md is built by
// scripts/build-pages.cjs, which writes the key from the file's content: that key is checked exactly.
// The others — the old parallel editions, the LeetCode lane, the atlases, hand-written pages — keep their
// keys by hand or by their own builder, in whatever form that builder uses, so only the presence of a key
// is required there; a page that changes a file without touching its key fools nobody but itself.
const pages = [];
(function walk(dir) {
  for (const e of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) {
    if (['node_modules', '.git', 'pagefind', 'vendor', 'templates', 'scripts', 'tests', 'specs'].includes(e.name)) continue;
    const rel = dir ? dir + '/' + e.name : e.name;
    if (e.isDirectory()) walk(rel);
    else if (e.name === 'index.html') pages.push(dir);
  }
})('');

// page-provenance.css lives at the repo root, and a page links it with ../ steps, so OWN does not see it.
// A page this build owns must carry its content key too; a page built elsewhere is not required to.
const ROOT_SHARED = /\bhref="(?:\.\.\/)+(page-provenance\.css)(\?[^"#]*)?"/g;
const rootKey = f => fs.existsSync(path.join(root, f)) ? key(fs.readFileSync(path.join(root, f))) : null;

let exact = 0, present = 0, bad = 0, built = 0, shared = 0;
for (const p of pages) {
  const html = fs.readFileSync(path.join(root, p, 'index.html'), 'utf8');
  const ours = fs.existsSync(path.join(root, p, 'content.zh.md'));
  if (ours) built++;
  for (const m of html.matchAll(ROOT_SHARED)) {
    const [, file, query] = m;
    const want = rootKey(file);
    if (!want) continue;
    const got = query && (query.match(/[?&]v=([^&]*)/) || [])[1];
    if (ours && !got) { console.error(`FAIL ${p}: ${file} is loaded without a cache key (should be ?v=${want})`); bad++; }
    else if (ours && got !== want) { console.error(`FAIL ${p}: ${file} carries ?v=${got}, but its content gives ?v=${want}; rebuild the page`); bad++; }
    else if (ours) shared++;
  }
  for (const m of html.matchAll(OWN)) {
    const [, file, query] = m;
    const f = path.join(root, p, file);
    if (!fs.existsSync(f)) continue; // a file from somewhere else, or one a script writes at run time
    const want = key(fs.readFileSync(f));
    const got = query && (query.match(/[?&]v=([^&]*)/) || [])[1];
    if (!got) { console.error(`FAIL ${p}: ${file} is loaded without a cache key (should be ?v=${want})`); bad++; }
    else if (ours && got !== want) { console.error(`FAIL ${p}: ${file} carries ?v=${got}, but its content gives ?v=${want}; rebuild the page`); bad++; }
    else if (ours) exact++;
    else present++;
  }
}
if (bad) { console.error(`\n${bad} reference(s) on ${pages.length} pages have a missing or stale cache key`); process.exit(1); }
console.log(`PASS cache keys: ${exact} own files on ${built} built pages carry the key their content gives, and ${shared} of those pages key the shared page-provenance.css as well; ${present} files on the ${pages.length - built} pages built elsewhere carry a key of their own`);

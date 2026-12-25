#!/usr/bin/env node
'use strict';
/* Build migrated pages from their template sources (specs/site-template.md).
 *
 *   node scripts/build-pages.cjs <page-dir>...          write index.html, copy.zh.js, copy.en.js, refs.json
 *   node scripts/build-pages.cjs --all                  every live page that has a page.json
 *   node scripts/build-pages.cjs --all --check          build in memory; exit 1 on drift (outputs differ from a
 *                                                       fresh build), parity, refs, bindings or partial errors
 *                                                       (and reruns each page.json generator in a scratch copy)
 *   node scripts/build-pages.cjs --print-bindings <dir>  each {=name}: its value and the keys that use it
 *   node scripts/build-pages.cjs --print-budgets <dir>   each inline-SVG diagram label: the room it has and the
 *                                                       estimated width in zh and en (the build fails above 100%)
 *   options: --no-chrome --no-prefill (equivalence checks only; never commit such output), --root <site-root>,
 *            --threads N (--check of many pages, 1 to 4; default: by the load of the machine)
 *
 * Sources per page: page.json, content.zh.md, content.en.md, page.css, figures/*.html, optional bindings.cjs
 * (+ models.js). Outputs carry a GENERATED header: edit the sources and rebuild, never the outputs.
 * A lesson ("layout": "lesson", specs/site-template.md §3c) builds index.html, i18n.js and refs.json from page.json,
 * content.<lang>.md, figures/*.html, i18n.shell.js and its layout.html (or templates/layouts/lesson.html).
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { Worker, isMainThread, parentPort } = require('worker_threads');
const T = require('./lib/template.cjs');
const ED = require('./lib/editions.cjs');

const args = process.argv.slice(2);
const flag = f => args.includes(f);
const rootArg = args.includes('--root') ? args[args.indexOf('--root') + 1] : null;
const root = path.resolve(rootArg || T.REPO_ROOT);
const CHECK = flag('--check');
const PRINT = flag('--print-bindings') ? 'bindings' : flag('--print-budgets') ? 'budgets' : null;
const opts = { root, chrome: !flag('--no-chrome'), prefill: flag('--no-prefill') ? false : undefined, generators: CHECK };

// --threads N, or as many as the machine has cores free just now (one-minute load), 1 to 4. The output is the same with any number.
const threadsArg = args.includes('--threads') ? Number(args[args.indexOf('--threads') + 1]) : null;
if (threadsArg != null && !(Number.isInteger(threadsArg) && threadsArg >= 1 && threadsArg <= 4)) { console.error('--threads takes 1 to 4'); process.exit(2); }
const THREADS = threadsArg || Math.max(1, Math.min(4, Math.floor(os.availableParallelism() - os.loadavg()[0])));

let dirs = args.filter((a, i) => !a.startsWith('--') && !['--root', '--threads'].includes(args[i - 1])).map(d => path.resolve(d));
if (isMainThread && flag('--all')) dirs = dirs.concat(T.migratedPages(root).map(p => path.join(root, p.path)), T.standaloneDirs(root));
if (isMainThread && !dirs.length && !flag('--all')) {
  console.error('usage: node scripts/build-pages.cjs <page-dir>... | --all [--check] [--no-chrome] [--no-prefill] [--root <dir>]\n' +
    '       node scripts/build-pages.cjs --print-bindings|--print-budgets <page-dir>...');
  process.exit(2);
}
dirs = [...new Set(dirs)];

// Formulas without letters or origin (scripts/check-formulas.cjs): a hint on stderr, never an error.
function formulaHints(dir) {
  try { return require('./check-formulas.cjs').check(path.join(dir, 'content.zh.md')).rows.filter(x => x.level === 'WARN').map(x => `formula? ${x.text}`); }
  catch (e) { return [`formula check skipped: ${e.message}`]; }
}

/* One page: its lines for stdout and stderr, and whether it failed. */
function onePage(dir) {
  const lines = [], out = s => lines.push(['log', s]), err = s => lines.push(['error', s]), fail = s => { if (s != null) err(s); return { lines, failed: 1 }; };
  const rel = path.relative(root, dir) || '.';
  if (!fs.existsSync(path.join(dir, 'page.json'))) return fail(`ERROR ${rel}: no page.json (not a migrated page)`);
  // Phase 2: a page.json without "layout" only registers a hand-written page (specs/site-template.md §3b)
  if (!T.isTemplateDir(dir) && (() => { try { JSON.parse(fs.readFileSync(path.join(dir, 'page.json'), 'utf8')); return true; } catch (e) { return false; } })()) return fail(`ERROR ${rel}: page.json has no "layout": it is the registry row of a hand-written page, not a template page (nothing to build)`);
  // a retired edition forwards to its original: building its leftover sources would write the lesson back over that
  if (ED.redirectTarget(path.join(dir, 'index.html'))) return fail(`ERROR ${rel}: index.html forwards to another page: delete its page.json, content, layout, figures and i18n.shell.js`);
  let res;
  try { res = T.buildEssay(dir, opts); } catch (e) { return fail(`ERROR ${rel}: ${e.stack || e.message}`); }
  if (PRINT) { (PRINT === 'bindings' ? printBindings(rel, res) : printBudgets(rel, dir, res)); return { lines, failed: res.errors.length ? 1 : 0 }; }
  for (const w of res.warnings) lines.push(['warn', `WARN ${rel}: ${w}`]);
  if (res.errors.length) return fail(res.errors.map(e => `ERROR ${rel}: ${e}`).join('\n'));
  if (CHECK) {
    const drift = Object.keys(res.outputs).filter(f => !fs.existsSync(path.join(dir, f)) || fs.readFileSync(path.join(dir, f), 'utf8') !== res.outputs[f]);
    if (drift.length) return fail(`DRIFT ${rel}: ${drift.join(', ')} differ from a fresh build; edit the sources and run node scripts/build-pages.cjs ${rel}`);
    out(`OK ${rel}: outputs match the sources`);
  } else {
    for (const [f, s] of Object.entries(res.outputs)) fs.writeFileSync(path.join(dir, f), s);
    const st = res.stats;
    out(`built ${rel}: ${st.keys} keys/lang, ${st.chapters} chapters, ${st.refs} refs, ${st.backlinks} backlinking pages, ${st.related} related${st.bindings ? ', ' + st.bindings + ' bound numbers' : ''}`);
    if (!flag('--all')) for (const w of formulaHints(dir)) lines.push(['warn', w]);
  }
  return { lines, failed: 0 };
}
const print = r => { for (const [how, s] of r.lines) console[how](s); };

/* A check of many pages runs in up to four threads. It writes nothing, so the pages don't depend on each
   other; the lines come out in the order of the pages. A thread that dies fails the run. */
function inThreads(count) {
  const results = new Array(dirs.length);
  let next = 0, shown = 0;
  return Promise.all(Array.from({ length: count }, () => new Promise((resolve, reject) => {
    const w = new Worker(__filename, { argv: process.argv.slice(2) });
    let at = null;
    const give = () => { if (next < dirs.length) { at = next++; w.postMessage(dirs[at]); } else { at = null; w.postMessage(null); } };
    w.on('message', r => { results[at] = r; while (results[shown]) print(results[shown++]); give(); });
    w.on('error', reject);
    w.on('exit', code => (code || at != null ? reject(new Error(`a build thread stopped (exit ${code})${at != null ? ' at ' + path.relative(root, dirs[at]) : ''}`)) : resolve()));
    give();
  }))).then(() => { if (shown !== dirs.length) throw new Error(`only ${shown} of ${dirs.length} pages were checked`); return results.reduce((n, r) => n + r.failed, 0); });
}
let finished = false;
function finish(failed) {
  finished = true;
  if (flag('--all') && !failed) console.log(`${CHECK ? 'PASS' : 'done'}: ${dirs.length} migrated page(s)${CHECK ? ' match their sources' : ' built'}`);
  process.exit(failed ? 1 : 0);
}
function printBindings(rel, res) {
  const b = res.bindings || {};
  if (!Object.keys(b).length) { console.log(`${rel}: no bindings.cjs`); return; }
  const uses = name => Object.keys(res.src.zh).filter(k => String(res.src.zh[k]).includes('{=' + name + '}'));
  console.log(`${rel}: ${Object.keys(b).length} bound numbers ({=name} = value  <- keys that use it)`);
  // a per-language binding { zh, en } prints as zh "…" / en "…"
  const show = v => v !== null && typeof v === 'object' ? Object.entries(v).map(([l, x]) => `${l} ${JSON.stringify(String(x))}`).join(' / ') : JSON.stringify(String(v));
  for (const [k, v] of Object.entries(b)) console.log(`  {=${k}} = ${show(v)}  <- ${uses(k).join(', ') || '(unused)'}`);
  for (const e of res.errors) console.error(`ERROR ${rel}: ${e}`);
}
function printBudgets(rel, dir, res) {
  const figDir = path.join(dir, 'figures');
  const pct = (w, room) => (room > 0 ? Math.round(100 * w / room) + '%' : '-');
  console.log(`${rel}: inline-SVG diagram labels (room in viewBox units for the anchor; estimated width zh / en; ≈ Latin / CJK characters that fit)`);
  for (const f of fs.existsSync(figDir) ? fs.readdirSync(figDir).filter(x => x.endsWith('.html')).sort() : []) {
    const html = fs.readFileSync(path.join(figDir, f), 'utf8');
    const labels = T.svgLabels(html).filter(L => L.key);
    if (!labels.length) continue;
    console.log(`  figures/${f}`);
    for (const L of labels) {
      const room = T.labelRoom(L), w = l => T.emWidth(T.plainText(res.copy[l][L.key] || ''), L.mono) * L.fs;
      console.log(`    ${L.key.padEnd(22)} svg ${L.svg} room ${String(Math.round(room)).padStart(4)}  zh ${pct(w('zh'), room).padStart(4)}  en ${pct(w('en'), room).padStart(4)}  ≈${Math.floor(room / (0.52 * L.fs))} Latin / ${Math.floor(room / L.fs)} CJK`);
    }
  }
  for (const e of res.errors) console.error(`ERROR ${rel}: ${e}`);
}
// a page's own code that ends the process (process.exit in a model) must not look like a passed check
if (isMainThread) process.on('exit', code => { if (!finished) { console.error(`ERROR the build ended before its last page (exit ${code}): the code of a page may have called process.exit`); if (!code) process.exitCode = 1; } });
if (!isMainThread) parentPort.on('message', dir => { if (dir == null) parentPort.close(); else parentPort.postMessage(onePage(dir)); });
else if (CHECK && !PRINT && THREADS > 1 && dirs.length > 8) inThreads(THREADS).then(finish, e => { finished = true; console.error('ERROR ' + (e.stack || e.message)); process.exit(1); });
else finish(dirs.reduce((n, dir) => { const r = onePage(dir); print(r); return n + r.failed; }, 0));

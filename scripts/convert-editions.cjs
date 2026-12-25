#!/usr/bin/env node
'use strict';
/* Moves the text of parallel editions (variants/claude-code/<slug>/) into Markdown sources.
 *
 *   node scripts/convert-editions.cjs <slug>...       convert, rebuild, prove the string tables and the page equal
 *   node scripts/convert-editions.cjs --commit <slug>...   the same, then one commit with the Derived-From trailers
 *
 * A slug that forwards to another page, or that already has sources, is skipped. A slug that cannot be converted
 * byte for byte is left untouched and reported; the exit code is then 1. --commit reads the co-author line from
 * the environment variable CO_AUTHOR.
 */
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const T = require('./lib/template.cjs');
const L = require('./lib/lesson.cjs');
const ED = require('./lib/editions.cjs');

const args = process.argv.slice(2), COMMIT = args.includes('--commit');
const slugs = args.filter(a => !a.startsWith('--'));
if (!slugs.length) { console.error('usage: node scripts/convert-editions.cjs [--commit] <slug>...'); process.exit(2); }
const root = T.REPO_ROOT;
const git = (...a) => execFileSync('git', ['-C', root, ...a], { encoding: 'utf8', maxBuffer: 1 << 28 });
const done = [], derived = [], failed = [], skipped = [];

for (const slug of slugs) {
  const rel = `variants/claude-code/${slug}/`, dir = path.join(root, rel);
  if (!fs.existsSync(path.join(dir, 'index.html'))) { skipped.push(`${slug}: no index.html`); continue; }
  if (ED.redirectTarget(path.join(dir, 'index.html'))) { skipped.push(`${slug}: forwards to another page`); continue; }
  if (T.isTemplateDir(dir)) { skipped.push(`${slug}: already has sources`); continue; }
  const restore = () => { git('checkout', '-q', 'HEAD', '--', rel); git('clean', '-qfd', '--', rel); };
  try {
    const res = L.convertLesson(dir, { root });
    if (!res.ok) { restore(); failed.push(`${slug}: ${res.problems.join(' | ').slice(0, 600)}`); continue; }
    const built = T.buildEssay(dir, { root });
    if (built.errors.length) { restore(); failed.push(`${slug}: ${built.errors.join(' | ').slice(0, 600)}`); continue; }
    for (const [f, s] of Object.entries(built.outputs)) fs.writeFileSync(path.join(dir, f), s);
    console.log(`${slug}: ${res.summary}`);
    done.push(slug);
    derived.push(...res.derived);
  } catch (e) { restore(); failed.push(`${slug}: ${e.message}`); }
}
for (const s of skipped) console.log('skipped ' + s);
for (const s of failed) console.log('FAILED ' + s);
console.log(`converted ${done.length}, skipped ${skipped.length}, failed ${failed.length}`);

if (COMMIT && done.length) {
  const paths = done.map(s => `variants/claude-code/${s}/`);
  git('add', '--', ...paths);
  const msg = [
    `${done.length} parallel editions: page text moved to Markdown (format only)`, '',
    'content.zh.md and content.en.md are now the sources; layout.html keeps each page\'s own frame and',
    'figures/ its lab markup. The string tables are equal key for key, index.html gains a GENERATED line.', '',
    done.join(', '), '',
    'Built-By: script (deterministic, no model: scripts/convert-editions.cjs)',
    'Verified-By: converter equivalence check; build-pages --check',
    'Authorship-Impact: mechanical',
    ...derived.map(d => 'Derived-From: ' + d),
    ...(process.env.CO_AUTHOR ? ['Co-Authored-By: ' + process.env.CO_AUTHOR] : []),
  ].join('\n');
  execFileSync('git', ['-C', root, 'commit', '-q', '-F', '-'], { input: msg });
  console.log('committed ' + git('log', '--oneline', '-1').trim());
}
process.exit(failed.length ? 1 : 0);

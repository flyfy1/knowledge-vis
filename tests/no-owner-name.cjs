#!/usr/bin/env node
'use strict';
/* Docs, specs, briefs and authorship data name nobody.
 *
 *   node tests/no-owner-name.cjs
 *
 * The owner has asked that their name appear nowhere in this repository's text, and that machine paths be
 * written as ~/ rather than as somebody's account folder. A sentence about who decided something says "the
 * owner" or 站长; a verbatim quote keeps its wording, minus the name.
 *
 * The needles are read at run time from the git config and the environment, so this file spells out neither
 * the name nor the account. Where none is configured - a clean CI checkout, another person's machine - there
 * is nothing to compare against and the test passes with a note. Note that the account part of the git e-mail
 * address is a public project handle, not a name, and is deliberately not looked for: it stands in the
 * provenance link of every built page.
 *
 * Git history, commit identities and LICENSE are out of scope and must not be rewritten.
 */
const assert = require('node:assert/strict');
const fs = require('fs'), path = require('path'), cp = require('child_process');
const root = path.join(__dirname, '..');

function config(key) {
  try { return cp.execFileSync('git', ['-C', root, 'config', '--get', key], { encoding: 'utf8' }).trim(); } catch (e) { return ''; }
}
const fullName = config('user.name');
const email = config('user.email');
const home = process.env.HOME || '';
const account = home ? path.basename(home) : '';

const needles = [];
if (fullName) {
  needles.push({ what: 'the full name', text: fullName });
  const parts = fullName.split(/\s+/);
  if (parts.length > 1) needles.push({ what: 'the family name', text: parts.slice(1).join(' ') });
}
if (email) needles.push({ what: 'the e-mail address', text: email });
if (home) needles.push({ what: 'the account folder on this machine', text: home + '/' });
if (account) needles.push({ what: "the account folder on the Pi", text: '/home/' + account + '/' });

if (!needles.length) {
  console.log('SKIP owner name: no name, address or home directory configured here');
  process.exit(0);
}

// Text that is written for people: docs, specs, briefs, the top-level notes and the authorship data. Page
// content and generated files are not in the list because they carry no such text; vendor/ is a copy of
// another repository and is kept in step with it there.
const files = [];
function walk(d, inScope) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    const rel = path.relative(root, p);
    if (/(^|\/)(\.git|node_modules|pagefind|vendor)(\/|$)/.test(rel)) continue;
    if (e.isDirectory()) { walk(p, inScope || /^(specs|docs|authorship)$/.test(rel)); continue; }
    const name = e.name;
    const top = !rel.includes('/');
    if (inScope ? /\.(md|json)$/i.test(name) : (top && /\.md$/i.test(name)) || name === 'BRIEF.md' || name === 'build-report.md') files.push(p);
  }
}
walk(root, false);
assert.ok(files.length > 50, 'the scan found documents to read');

const bad = [];
for (const p of files) {
  let s = '';
  try { s = fs.readFileSync(p, 'utf8'); } catch (e) { continue; }
  for (const n of needles) {
    const i = s.indexOf(n.text);
    if (i < 0) continue;
    const line = s.slice(0, i).split('\n').length;
    bad.push(`${path.relative(root, p)}:${line} contains ${n.what}; write "the owner" / 站长, and ~/ for a home directory`);
  }
}

assert.deepEqual(bad.slice(0, 20), [], `documents that name the owner or an account folder (${bad.length} in all)`);
console.log(`PASS owner name: ${files.length} document(s) name nobody and write home directories as ~/ (${needles.length} needle(s) read from the environment)`);

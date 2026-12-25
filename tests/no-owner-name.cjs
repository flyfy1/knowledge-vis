#!/usr/bin/env node
'use strict';
/* No text file in this repository names the owner or an account folder.
 *
 *   node tests/no-owner-name.cjs
 *
 * The owner has asked that their name appear nowhere: not on the site, not in the repository's text. A sentence
 * about who decided something says "the owner" or 站长; a verbatim quote keeps its wording, minus the name. Paths
 * are written as ~/, worked out from the file's own place or taken from the environment (deploy-pi.py: deploy_host).
 *
 * Read: every text file git tracks or would add, whatever its type and folder, vendor/ included. Only files with a
 * zero byte (images, fonts, the compressed search index) are left out; what goes into the search index is page text,
 * which is read here in its source.
 *
 * Looked for, in any case: the full name in either order, joined or apart; its less common part alone; the e-mail
 * address; the account name of this machine. The other part of the name is also an everyday word (songs, a dynasty),
 * so it counts only where it is written as a person's: with a possessive, or doing what an owner does.
 * The forms are made at run time from the git config and the environment, so this file spells out none of them. Where
 * nothing is configured - a clean CI checkout - there is nothing to compare with, and the test says so and passes.
 *
 * The project's public GitHub handle is not a name and stands in the provenance link of every built page. Git history
 * and commit identities are out of scope.
 */
const assert = require('node:assert/strict');
const fs = require('fs'), os = require('os'), path = require('path'), cp = require('child_process');
const root = path.join(__dirname, '..');

// Words that only look like one of the forms: { file, line contains, reason }. None so far.
const LOOKALIKES = [];

const git = (dir, ...a) => cp.execFileSync('git', ['-C', dir, ...a], { encoding: 'utf8', maxBuffer: 1e9 });
function config(key) { try { return git(root, 'config', '--get', key).trim(); } catch (e) { return ''; } }
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function formsOf({ name, email, account }) {
  const forms = [], [first, ...rest] = name.split(/\s+/).filter(Boolean), last = rest.join(' ');
  if (first && last) {
    forms.push({ what: 'the full name', re: new RegExp(`${esc(first)}[\\s_.-]*${esc(last)}|${esc(last)}[\\s_.-]*${esc(first)}`, 'i'), sample: `${last}${first}`.toUpperCase() });
    forms.push({ what: 'one part of the name', re: new RegExp(esc(last), 'i'), sample: last.toLowerCase() });
    forms.push({ what: 'the short name, as a person', re: new RegExp(`\\b${esc(first)}(?:['’]s\\b| ?的| (?:asked|wants|wanted|said|says|decided|prefers|approved|要求|决定|说))`), sample: `${first} asked` });
  } else if (first) forms.push({ what: 'the name', re: new RegExp(esc(first), 'i'), sample: first });
  if (email) forms.push({ what: 'the e-mail address', re: new RegExp(esc(email), 'i'), sample: email.toUpperCase() });
  // A CI runner's or a container's account is a common word, not a person.
  if (account && !/^(root|runner|user|admin|ubuntu|build|node|home)$/i.test(account)) forms.push({ what: 'the account name', re: new RegExp(esc(account), 'i'), sample: `/Users/${account}/x` });
  return forms;
}

function scan(dir, forms) {
  const bad = [], types = new Set(); let read = 0;
  for (const f of new Set(git(dir, 'ls-files', '-z', '--cached', '--others', '--exclude-standard').split('\0').filter(Boolean))) {
    let buf;
    try { buf = fs.readFileSync(path.join(dir, f)); } catch (e) { continue; } // deleted in the working tree, or a link to a folder
    if (buf.includes(0)) continue;
    read++;
    types.add(path.extname(f) || path.basename(f));
    const s = buf.toString('utf8');
    for (const form of forms) {
      if (!form.re.test(s)) continue;
      s.split('\n').forEach((line, i) => {
        if (form.re.test(line) && !LOOKALIKES.some(x => x.file === f && line.includes(x.line))) bad.push(`${f}:${i + 1} contains ${form.what}`);
      });
    }
    if (forms.some(form => form.re.test(f))) bad.push(`${f}: the file name itself`);
  }
  return { bad, read, types };
}

const forms = formsOf({ name: config('user.name'), email: config('user.email'), account: path.basename(process.env.HOME || '') });
if (!forms.length) {
  console.log('SKIP owner name: no name, address or home directory configured here');
  process.exit(0);
}
const real = scan(root, forms);
assert.ok(real.read > 5000, 'the scan found files to read');

// The scan itself: an invented owner, one file of every type the repository holds, every form in each. All must be found.
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'owner-name-'));
let tried = 0;
try {
  git(tmp, 'init', '-q');
  const invented = formsOf({ name: 'Quill Zanterhof', email: 'q@zant.example', account: 'qzanter' });
  const types = [...new Set([...real.types, '.js', '.cjs', '.css', '.py', '.txt', '.log', '.md', '.json', '.html'])];
  const want = [];
  types.forEach((t, i) => invented.forEach((form, k) => {
    const f = `${i % 2 ? 'vendor/x' : 'a/tests'}/${i}-${k}${t.startsWith('.') ? t : '-' + t}`;
    fs.mkdirSync(path.dirname(path.join(tmp, f)), { recursive: true });
    fs.writeFileSync(path.join(tmp, f), `first line\n(${form.sample})\n`);
    want.push(`${f}:2 contains ${form.what}`); tried++;
  }));
  fs.writeFileSync(path.join(tmp, 'clean.md'), 'A quill and an inkwell; the quill asked for ink.\n');
  const got = scan(tmp, invented).bad;
  assert.deepEqual(want.filter(w => !got.includes(w)), [], 'planted names the scan did not find');
  assert.ok(!got.some(g => g.startsWith('clean.md')), 'an everyday word was taken for a name');
} finally { fs.rmSync(tmp, { recursive: true, force: true }); }

assert.deepEqual(real.bad.slice(0, 20), [], `text that names the owner or an account folder (${real.bad.length} in all): write "the owner" / 站长, and ~/ for a home directory`);
console.log(`PASS owner name: ${real.read} text file(s) of ${real.types.size} types name nobody (${forms.length} forms, any case; ${LOOKALIKES.length} listed look-alikes); ${tried} planted names all found`);

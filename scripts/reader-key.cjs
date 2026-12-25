#!/usr/bin/env node
'use strict';
/* Cache keys of the reader accounts code (specs/reader-accounts.md). READER in family-bar.js is a hash of reader/, and
   FAMILY_BAR_VERSION in lib/publish-page.cjs a hash of family-bar.js and family-bar.css, so a change can never go out under an
   old key.
     node scripts/reader-key.cjs           # write both
     node scripts/reader-key.cjs --check   # fail when either is stale (tests/reader-core.cjs) */
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const BAR = path.join(ROOT, 'family-bar.js'), INJECT = path.join(__dirname, 'lib', 'publish-page.cjs');
const hash = parts => crypto.createHash('sha256').update(parts.join('\0')).digest('hex').slice(0, 10);
const read = f => fs.readFileSync(f, 'utf8');
const swap = (text, re, value, name) => {
  if (!re.test(text)) throw new Error('No ' + name + ' line');
  return text.replace(re, (all, a, b, c) => a + value + c);
};

function keys() {
  const dir = path.join(ROOT, 'reader'), files = fs.readdirSync(dir).filter(f => f.endsWith('.mjs')).sort();
  const reader = 'rd-' + hash(files.flatMap(f => [f, read(path.join(dir, f))]));
  const bar = swap(read(BAR), /(const READER = ')([^']*)(')/, reader, 'READER');
  const version = 'fb-' + hash([bar, read(path.join(ROOT, 'family-bar.css'))]);
  return {reader, version, bar, inject: swap(read(INJECT), /(const FAMILY_BAR_VERSION = ')([^']*)(')/, version, 'FAMILY_BAR_VERSION')};
}
module.exports = {keys};

if (require.main === module) {
  const k = keys(), stale = [[BAR, k.bar], [INJECT, k.inject]].filter(([f, text]) => read(f) !== text);
  if (process.argv.includes('--check')) {
    if (stale.length) { console.error('Stale cache key in ' + stale.map(([f]) => path.relative(ROOT, f)).join(', ') + ': run node scripts/reader-key.cjs'); process.exit(1); }
  } else for (const [f, text] of stale) fs.writeFileSync(f, text);
  console.log(k.reader + ' ' + k.version);
}

'use strict';
// How do the seven rules of chapter 8 do on words that were not on the list when they were written?
// Run: node tools/heldout.cjs <word list, one a line> <cmudict.dict>     (used once, with macOS /usr/share/dict/words)
// Takes lower-case one-syllable words that CMUdict knows, leaves out the 966 and forms in -s and -ed (the list has headwords only); --all keeps them.
const fs = require('fs'), path = require('path'), M = require(path.join(__dirname, '../models.js'));
const have = new Set(M.D.map(e => e.w)), low = new Set(fs.readFileSync(process.argv[2], 'utf8').split('\n').filter(w => /^[a-z]{3,}$/.test(w))), m = new Map();
for (const line of fs.readFileSync(process.argv[3], 'utf8').split('\n')) {
  const a = line.split('#')[0].trim().split(/\s+/), w = a[0].replace(/\(\d+\)$/, ''), p = a.slice(1);
  if (!low.has(w) || have.has(w) || (!process.argv.includes('--all') && /[^s]s$|ed$/.test(w)) || p.filter(x => /\d/.test(x)).length !== 1) continue;
  if (!m.has(w)) m.set(w, []);
  m.get(w).push(p.map(x => x.replace(/\d/, '')).join(' ').replace('IY R', 'IH R').split(' '));
}
const all = process.argv.includes('--all');
const n = [...m].filter(([w, us]) => M.right({ w, us })).length;
console.log(`${n} of ${m.size} words outside the list read correctly${all ? ', with -s and -ed' : ''}, ${(100 * n / m.size).toFixed(1)}%`);

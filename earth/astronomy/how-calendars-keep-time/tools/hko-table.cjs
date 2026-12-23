'use strict';
// Packs the Hong Kong Observatory's yearly "Gregorian-Lunar Calendar Conversion Tables" into tests/hko.json (used by tests/models.cjs only; the page never loads it).
// Source: https://www.hko.gov.hk/en/gts/time/calendar/text/files/T<year>e.txt , 1928-2100, retrieved 2026-12-23. Free reuse with attribution: https://data.gov.hk/en/terms-and-conditions
// Run: node earth/astronomy/how-calendars-keep-time/tools/hko-table.cjs <directory holding the T<year>e.txt files>
const fs = require('fs'), path = require('path'), M = require('../models.js');
const dir = process.argv[2]; if (!dir) { console.error('give the directory with the downloaded tables'); process.exit(1); }
const out = { source: 'Hong Kong Observatory, Gregorian-Lunar Calendar Conversion Tables, https://www.hko.gov.hk/en/gts/time/conversion.htm, retrieved 2026-12-23', format: 'years[y] = { m: [[day of year, month number, 1 if leap], ...], t: [day of year of the 24 solar terms] }', years: {} };
let no = null;
for (let y = 1928; y <= 2100; y++) {
  const m = [], t = []; let n = 0, d = 0;
  for (const line of fs.readFileSync(path.join(dir, `T${y}e.txt`), 'latin1').split(/\r?\n/)) {
    const q = line.match(/^\s*(\d{4})\/(\d+)\/(\d+)\s+(?:(\d+)(?:st|nd|rd|th) Lunar Month|(\d+))\s+(\w+day)\s*(.*?)\s*$/i); if (!q) continue;
    n++; if (Number(q[1]) !== y || M.doy(M.jdnG(y, Number(q[2]), Number(q[3]))) !== n) throw new Error(`${y}: day out of order: ${line}`);
    if (q[4]) { const k = Number(q[4]); m.push([n, k, no === k ? 1 : 0]); no = k; d = 1; } else { d = d ? d + 1 : Number(q[5]); if (Number(q[5]) !== d) throw new Error(`${y}: lunar day out of order: ${line}`); }
    if (q[7]) t.push(n);
  }
  if (n !== (M.leapG(y) ? 366 : 365) || t.length !== 24) throw new Error(`${y}: ${n} days, ${t.length} terms`);
  out.years[y] = { m, t };
}
fs.writeFileSync(path.join(__dirname, '../tests/hko.json'), JSON.stringify(out).replace(/("\d{4}":)/g, '\n$1') + '\n');
console.log(`${Object.keys(out.years).length} years written`);

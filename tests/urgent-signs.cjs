'use strict';
/* Every block of a live essay that gives an emergency number is listed in page.json "urgent" (specs/site-navigation.md
   "Urgent signs"), or below when it only talks about
   such a call. node tests/urgent-signs.cjs */
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm'), assert = require('node:assert/strict');
const ROOT = path.resolve(__dirname, '..');

const ONLY_MENTIONS = {
  'psychology/social/why-we-go-along/': ['ch11.q5'], // how to ask a bystander for help
  'tech/networks/how-gps-finds-you/': ['ch9.v3'], // how such a call is located
  'engineering/structures/how-buildings-survive-earthquakes/': ['hero.lead'], // says that chapter 11 lists the numbers
};
function unmarked() {
  const number = /\b911\b[^]*\b(?:999|112)\b|\b988\b[^.]{0,20}(?:the US|text)|美国 988|(?:call|ring)[^.]{0,40}(?:ambulance|emergency (?:number|services))|(?:急救|报警|火警)电话|心理危机热线/i, out = [];
  for (const page of Object.values(JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')).pages)) {
    const dir = path.join(ROOT, page.path || '-'), file = l => path.join(dir, `copy.${l}.js`);
    if (page.status !== 'live' || !fs.existsSync(file('zh'))) continue;
    const {urgent = []} = JSON.parse(fs.readFileSync(path.join(dir, 'page.json'), 'utf8'));
    for (const l of ['zh', 'en']) {
      if (!fs.existsSync(file(l))) continue;
      const box = {window: {}}; vm.runInNewContext(fs.readFileSync(file(l), 'utf8'), box);
      const copy = Object.values(box.window)[0]; if (!copy) continue;
      for (const [key, value] of Object.entries(copy[l] || {})) if (typeof value === 'string' && !/^footer|^dg\./.test(key) && number.test(value.replace(/<[^>]*>/g, '')) && ![...urgent, ...(ONLY_MENTIONS[page.path] || [])].includes(key)) out.push(`${page.path} ${l} ${key}: ${value.replace(/<[^>]*>/g, '').match(number)[0].slice(0, 80)}`);
    }
  }
  return out;
}
module.exports = {unmarked};
if (require.main === module) { assert.deepEqual(unmarked(), []); console.log('urgent-signs: ok'); }

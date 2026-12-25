'use strict';
/* Written relations between concepts (specs/links.md): atlas/graph/links/<package>.json adds to an atlas relation what a
 * reader sees, one sentence for each end, or writes a new relation. One file per package, so that several people can write at
 * the same time.
 *
 *   { "edge": "<from>:<to>", "show": "first" | "used" | "uses" | "same" | "contrast",
 *     "say": { "from": { "zh", "en" }, "to": { "zh", "en" } },     read on the page of that end
 *     "at":  { "from": "step2", "to": "ch3" },                     optional: another chapter of the concept's own page
 *     "new": { "type", "label": { "zh", "en" } } }                 only when the atlas has no such relation yet
 *
 * first: `to` can't be followed without `from`. used: `from` is used in `to`. uses: `from` uses `to`, for a relation the atlas
 * stores the other way round. same / contrast: no direction for the reader.
 * A file may also hold "uses" or "used": ["<from>:<to>", …]: only the direction, no sentence yet (direction.json).
 */
const fs = require('node:fs'), path = require('node:path');

const SHOW = ['first', 'used', 'uses', 'same', 'contrast'];
// The word above a row, by what the row is and which end the reader stands on.
const WORDS = {
  'first.to': { zh: '先看懂这个', en: 'Start with this' },
  'used.to': { zh: '这里用到了', en: 'Used here' },
  same: { zh: '同一个道理', en: 'Same idea' },
  contrast: { zh: '对比着看', en: 'Compare with' },
  'first.from': { zh: '接着可以看', en: 'Where this leads' },
  'used.from': { zh: '用在哪里', en: 'Where it is used' },
  related: { zh: '也有关系', en: 'Also related' },
};
const ORDER = Object.keys(WORDS);
const TYPE_SHOW = { foundation: 'first', application: 'used', representation: 'same' };
// The key of WORDS for relation e seen from concept id.
function wordKey(e, id) {
  const show = e.show || TYPE_SHOW[e.type];
  if (!show) return 'related';
  if (show === 'uses') return e.from === id ? 'used.to' : 'used.from';
  return show === 'same' || show === 'contrast' ? show : show + (e.to === id ? '.to' : '.from');
}

const LIMIT = { zh: 60, en: 170 };
const HAN = /[\u3400-\u9fff]/;
const BARE = { zh: /^第 ?\d+ ?[章步]|(?:^|[^》」])第 ?\d+ ?[章步]/, en: /\b(?:chapter|step) \d+/i };

/* Reads every package. Returns { links, errors, pending }: pending = links left out because a sentence has no English yet. */
function loadLinks(root) {
  const dir = path.join(root, 'atlas/graph/links'), links = [], errors = [], pending = [], uses = [], seen = new Map();
  if (!fs.existsSync(dir)) return { links, errors, pending, uses };
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.json')).sort()) {
    let data;
    try { data = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')); } catch (e) { errors.push(`${f}: ${e.message}`); continue; }
    for (const show of ['uses', 'used']) for (const id of data[show] || []) uses.push({ edge: id, show, package: f });
    for (const l of data.links || []) {
      const bad = m => errors.push(`${f}: ${l.edge}: ${m}`);
      if (!/^[^:\s]+:[^:\s]+$/.test(l.edge || '')) { bad('edge must be "<from>:<to>"'); continue; }
      if (seen.has(l.edge)) { bad('also in ' + seen.get(l.edge)); continue; }
      seen.set(l.edge, f);
      const n = errors.length;
      let waits = false;
      if (!SHOW.includes(l.show)) bad('show must be one of ' + SHOW.join(', '));
      for (const end of ['from', 'to']) {
        const s = (l.say || {})[end];
        if (!s || !s.zh) { bad(`say.${end}.zh is missing`); continue; }
        if (!s.en) waits = true;
        if (s.en && HAN.test(s.en)) bad(`say.${end}.en holds Chinese text`);
        for (const g of ['zh', 'en']) if (s[g]) {
          if (s[g].length > LIMIT[g]) bad(`say.${end}.${g} has ${s[g].length} characters (at most ${LIMIT[g]})`);
          if (BARE[g].test(s[g])) bad(`say.${end}.${g} names a chapter by its number; the link leads there already`);
          if (/[<>[\]{}]/.test(s[g])) bad(`say.${end}.${g} is plain text, without markup`);
        }
      }
      if (l.new && !(l.new.type && l.new.label && l.new.label.zh)) bad('new needs type and label');
      if (l.new && l.new.label && !l.new.label.en) waits = true;
      if (errors.length > n) continue;
      if (waits) { pending.push(`${f}: ${l.edge}`); continue; }
      links.push({ ...l, package: f });
    }
  }
  return { links, errors, pending, uses };
}

/* "第 8 章：…" means chapter 8 of the page that gave the reason. Read from the other concept that is the wrong page, so the
 * reason gets that page's name in front. title: { zh, en } of the source page. */
const shortTitle = t => { const h = t.split(/\s[·|—–]\s|[：:？?（(]/)[0].trim(); return h.length >= 4 ? h : t; };
function placedReason(reason, title) {
  const zh = /^第 ?[\d、,–\-到和 ]+ ?[章步条]/.test(reason.zh), en = /^(?:Chapters?|Steps?|Lessons?) \d/.test(reason.en);
  return {
    zh: zh ? `《${shortTitle(title.zh)}》${reason.zh}` : reason.zh,
    en: en ? `“${shortTitle(title.en)}”, ${reason.en[0].toLowerCase()}${reason.en.slice(1)}` : reason.en,
  };
}

module.exports = { SHOW, WORDS, ORDER, TYPE_SHOW, wordKey, loadLinks, placedReason, shortTitle };

#!/usr/bin/env node
'use strict';
/* Does every formula say what its letters mean and where it comes from? It warns and never stops a build:
 * scripts/build-pages.cjs prints the WARN lines when single pages are built (not with --all or --check).
 *
 *   node scripts/check-formulas.cjs <page-dir | content.zh.md>...      one line per formula that is not marked
 *   options: --strict (exit 1 when a WARN is left), --all (also list the formulas in order)
 *
 * A formula is a line of its own in content.<lang>.md: a paragraph with class eq, formula, f or eg, or a paragraph
 * that begins with `…` or **…** holding = ≈ ∝ ≤ ≥. Marks are classes on a paragraph, or on the {…} line before a list:
 *   .fx-letters                                      this paragraph names the letters and their units
 *   .fx-derived .fx-measured .fx-defined .fx-taken   this paragraph says where the formula comes from
 *   .fx-skip     on the formula itself: a sum with numbers only, or a formula explained earlier on the page
 * A mark counts for a formula in the same chapter, at most 2 paragraphs before it or 6 after it (a list is one).
 * A key that ends in "calc" is skipped like .fx-skip.
 *
 *   ok     both marks are there
 *   MARK   a mark is missing, but nearby words look like it: read them, then mark them
 *   WARN   a mark is missing and nothing nearby looks like it
 * The script reads marks and words. It cannot tell whether the explanation is right.
 */
const fs = require('fs'), path = require('path');
const BEFORE = 2, AFTER = 6;
const REL = /[=＝≈∝≤≥]/;
const ORIGIN = /(推导|推出来|是这样来|怎么来|从哪里来|从哪来|由来|代进去就是|两边(都|各|同|乘|除)|相等|相减|消掉|约掉|量出来|测出来|拟合|经验公式|规定|约定|取自|derived|comes from|measured|fitted|defin|by agreement|taken from|both sides)/;
const LETTERS = /(^|[^A-Za-z])([A-Za-zα-ωΑ-Ω][₀-₉ₐ-ₜ°'′]?|[A-Za-z]<sub>[^<]*<\/sub>)\s*(\*\*|\*|<\/[a-z]+>)?\s*(（[^）]*）)?\s*(是|表示|叫|读作|指|为|说的是|代表|is|are|means|stands)/;
const attrs = s => { const m = s.match(/\{([^{}]*[#.][^{}]*)\}\s*$/); return m ? { cls: (m[1].match(/\.[\w-]+/g) || []).map(c => c.slice(1)), key: (m[1].match(/#([\w.-]+)/) || [])[1], text: s.slice(0, m.index) } : { cls: [], text: s }; };

function blocks(src) {                      // paragraphs and lists with chapter, line, classes
  const out = []; let ch = '', fence = 0, pend = [], list = null;
  src.split('\n').forEach((raw, i) => {
    const l = raw.trim();
    const sec = l.match(/^:::\s*\w[\w-]*\s+(ch\d+|step\d+)\b/); if (sec) ch = sec[1];
    if (/^:::\s*\S/.test(l)) { fence = /^:::\s*prose/.test(l) ? 0 : 1; list = null; return; }
    if (/^:::\s*$/.test(l)) { fence = 0; list = null; return; }
    if (fence || !l) { if (!l && list && !fence) list = null; return; }
    if (/^#{1,2}\s/.test(l)) { ch = attrs(l).key || l; list = null; return; }
    if (/^#/.test(l) || /^---$/.test(l)) return;
    if (/^\{[^{}]*\}$/.test(l)) { pend = attrs(l).cls; return; }
    const a = attrs(l), item = /^(-|\d+\.)\s/.test(l);
    if (item && list) { list.text += '\n' + a.text; list.cls.push(...a.cls); return; }
    const b = { ch, line: i + 1, key: a.key, cls: [...pend, ...a.cls], text: a.text.trim(), item }; pend = [];
    out.push(b); list = item ? b : null;
  });
  return out;
}
const isFormula = b => !b.item && (b.cls.some(c => ['eq', 'formula', 'f', 'eg'].includes(c)) && REL.test(b.text) ||
  (m => m && REL.test(m[1]) && !/[。；？]/.test(m[1]) && b.text.length < m[1].length + 60)(b.text.match(/^(?:`|\*\*)([^`*]+)(?:`|\*\*)/)));

// One page: { rows: [{ level, text }], total, ok, mark, warn, skip }
function check(file) {
  const B = blocks(fs.readFileSync(file, 'utf8')), rel = path.basename(path.dirname(path.resolve(file)));
  const out = { rows: [], total: 0, ok: 0, mark: 0, warn: 0, skip: 0 };
  B.forEach((b, i) => {
    if (!isFormula(b)) return;
    out.total++;
    if (b.cls.includes('fx-skip') || /calc$/.test(b.key || '')) { out.skip++; return; }
    const near = B.filter((x, j) => x.ch === b.ch && j >= i - BEFORE && j <= i + AFTER);
    const has = re => near.some(x => x.cls.some(c => re.test(c)));
    const words = re => near.some(x => x !== b && re.test(x.text.replace(/\*\*/g, '')));
    const L = has(/^fx-letters$/) ? 'ok' : words(LETTERS) ? 'mark' : 'warn';
    const O = has(/^fx-(derived|measured|defined|taken)$/) ? 'ok' : words(ORIGIN) ? 'mark' : 'warn';
    const level = L === 'warn' || O === 'warn' ? 'WARN' : L === 'mark' || O === 'mark' ? 'MARK' : 'ok';
    out[level.toLowerCase()]++;
    const say = { ok: 'marked', mark: 'found by words, not marked', warn: 'MISSING' };
    out.rows.push({ level, text: `${rel} ${b.ch}:${b.line} ${b.key || ''} «${b.text.replace(/<[^>]+>/g, '').slice(0, 46)}» letters ${say[L]}, origin ${say[O]}` });
  });
  return out;
}
module.exports = { check };

if (require.main === module) {
  const args = process.argv.slice(2), STRICT = args.includes('--strict'), ALL = args.includes('--all');
  const files = args.filter(a => !a.startsWith('--')).map(a => fs.statSync(a).isDirectory() ? path.join(a, 'content.zh.md') : a);
  if (!files.length) { console.error('usage: node scripts/check-formulas.cjs [--strict] [--all] <page-dir | content.zh.md>...'); process.exit(2); }
  const sum = { total: 0, ok: 0, mark: 0, warn: 0, skip: 0 };
  for (const f of files) {
    const r = check(f);
    for (const k of Object.keys(sum)) sum[k] += r[k];
    for (const x of r.rows) if (x.level !== 'ok' || ALL) console.log(`${x.level.padEnd(4)} ${x.text}`);
  }
  console.log(`${sum.total} formulas: ${sum.ok} ok, ${sum.mark} to mark, ${sum.warn} warnings, ${sum.skip} skipped`);
  process.exit(STRICT && sum.warn ? 1 : 0);
}

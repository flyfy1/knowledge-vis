/* Reader accounts: where a note belongs in the text (specs/reader-accounts.md "Anchors"). No DOM here: a text index is
   built from any list of objects with a `data` string, so tests/reader-anchor.cjs runs it on plain objects.

   All white space is left out of the index. Pages differ in it between browsers, languages and builds, and a note must
   not hang on it. Positions are therefore counted in visible characters. */
export const CONTEXT = 32;
const SPACE = /[\s\u200b-\u200d\u2060\ufeff\u00ad]/;
const SPACES = /[\s\u200b-\u200d\u2060\ufeff\u00ad]+/g;
export const squash = s => s.replace(SPACES, '');

export function buildIndex(nodes) {
  const starts = [], parts = [];
  let length = 0;
  for (const node of nodes) { starts.push(length); const s = squash(node.data); parts.push(s); length += s.length; }
  return {nodes, starts, text: parts.join(''), length};
}

// A place in the page (text node, offset) -> position in the index. -1 when the node is not indexed.
export function toPosition(index, node, offset) {
  const i = index.nodes.indexOf(node);
  return i < 0 ? -1 : index.starts[i] + squash(node.data.slice(0, offset)).length;
}
// Position -> {node, offset}. `end` asks for the place just after the character before it, so that a range never
// starts at the end of one paragraph or ends at the start of the next.
export function toPlace(index, position, end) {
  const at = end ? position - 1 : position;
  if (at < 0 || at >= index.length) return null;
  let lo = 0, hi = index.nodes.length - 1;
  while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (index.starts[mid] <= at) lo = mid; else hi = mid - 1; }
  const data = index.nodes[lo].data;
  let left = at - index.starts[lo];
  for (let i = 0; i < data.length; i++) {
    if (SPACE.test(data[i])) continue;
    if (left-- === 0) return {node: index.nodes[lo], offset: end ? i + 1 : i};
  }
  return null;
}

// What is stored for a selection. `quote` keeps its spaces, for showing; everything is compared without them.
export function describe(index, start, end, quote, section) {
  return {quote, prefix: index.text.slice(Math.max(0, start - CONTEXT), start), suffix: index.text.slice(end, end + CONTEXT), start, end, section: section || ''};
}

const sameEnd = (a, b) => { let n = 0; while (n < a.length && n < b.length && a[a.length - 1 - n] === b[b.length - 1 - n]) n++; return n; };
const sameStart = (a, b) => { let n = 0; while (n < a.length && n < b.length && a[n] === b[n]) n++; return n; };
// Long enough to be no accident: a Chinese character says about as much as three letters.
const weight = s => { let n = 0; for (const c of s) n += /[\u3400-\u9fff\u3040-\u30ff\uac00-\ud7af]/.test(c) ? 3 : 1; return n; };

/* Finds the text of a stored note: {start, end} or null. The words must be there exactly; there is no fuzzy matching,
   because a note on nearly the right words is a note on the wrong ones. Which of several places is meant is decided by
   the text around them. If that does not single one out, the note stays unattached. */
export function locate(index, sel) {
  const quote = squash(sel.quote), prefix = squash(sel.prefix || ''), suffix = squash(sel.suffix || '');
  if (!quote) return null;
  const found = [];
  for (let i = index.text.indexOf(quote); i >= 0 && found.length < 500; i = index.text.indexOf(quote, i + 1)) {
    const before = sameEnd(prefix, index.text.slice(Math.max(0, i - CONTEXT), i));
    const after = sameStart(suffix, index.text.slice(i + quote.length, i + quote.length + CONTEXT));
    // One whole side unchanged, or half of all of it.
    const whole = (prefix.length >= 8 && before === prefix.length) || (suffix.length >= 8 && after === suffix.length);
    found.push({start: i, score: before + after, strong: whole || before + after >= Math.max(8, (prefix.length + suffix.length) / 2)});
  }
  if (!found.length) return null;
  const at = f => ({start: f.start, end: f.start + quote.length});
  found.sort((a, b) => b.score - a.score);
  const [best, next] = found;
  if (best.strong) {
    if (!next || best.score - next.score >= 4) return at(best);
    // Several places look alike all around: only the unmoved one is safe.
    const same = found.find(f => f.start === sel.start && f.score === best.score);
    return same ? at(same) : null;
  }
  // The surroundings were rewritten. A long phrase that occurs once is still the same phrase.
  return !next && weight(quote) >= 24 ? at(best) : null;
}

/* Overlapping notes -> pieces that do not overlap: [{start, end, ids}], so each stretch is painted once, with a depth. */
export function pieces(spans) {
  const cuts = [...new Set(spans.flatMap(s => [s.start, s.end]))].sort((a, b) => a - b), out = [];
  for (let i = 0; i + 1 < cuts.length; i++) {
    const ids = spans.filter(s => s.start <= cuts[i] && s.end >= cuts[i + 1]).map(s => s.id);
    if (ids.length) out.push({start: cuts[i], end: cuts[i + 1], ids});
  }
  return out;
}

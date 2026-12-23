/* Reader accounts, pure part (specs/reader-accounts.md). No DOM, no network: also loaded by tests/reader-core.cjs. */

// The page an address belongs to, without its language: /en/a/b/ and /a/b/ are the same essay.
export function pageKey(pathname) {
  let p = pathname;
  try { p = decodeURIComponent(pathname); } catch (e) { /* keep as is */ }
  p = p.replace(/^\/en(?=\/)/, '').replace(/index\.html$/, '');
  return /\/$|\.html$/.test(p) ? p : p + '/';
}
export const pageHref = (page, lang) => (lang === 'en' ? '/en' : '') + page;
// Pages whose text can carry notes: all but the lists, the map and our own pages.
export const notesHere = path => !/^\/($|my-reading\/|reader-privacy\/|offline\/|atlas\/)/.test(pageKey(path));
export const slugOf = page => page.split('/').filter(Boolean).pop() || '';

// Progress of the same lesson read in its other edition (variants/<edition>/<slug>/) counts too, for marks and totals.
export function bySlug(records) {
  const out = new Map();
  for (const r of records) {
    const k = slugOf(r.page), old = out.get(k);
    if (!old || rank(r) > rank(old)) out.set(k, r);
  }
  return out;
}
const rank = r => (r.finished ? 1000 : 0) + r.pct;

/* ---------- progress ---------- */

// The same rule as the server's store.Merge: nothing read is ever taken back; the later position wins.
export function mergeProgress(old, add, now) {
  const out = {page: add.page, read: [], all: [], total: 0, pct: 0, finished: 0, pos: {section: '', frac: 0, lang: '', at: 0}, updated: 0, ...old};
  out.read = [...new Set([...(old ? old.read : []), ...(add.read || [])])];
  if (add.all && add.all.length) { out.all = add.all; out.total = add.all.length; }
  else if (add.total) out.total = Math.max(out.total, add.total);
  if (out.all && out.all.length) {
    const have = new Set(out.read);
    out.pct = Math.max(out.pct, Math.floor(100 * out.all.filter(id => have.has(id)).length / out.all.length));
  }
  out.pct = Math.max(out.pct, add.pct || 0);
  const done = [out.finished, add.finished].filter(Boolean);
  out.finished = done.length ? Math.min(...done) : (out.pct >= 100 ? now : 0);
  if (add.pos && add.pos.at > out.pos.at) out.pos = add.pos;
  out.updated = Math.max(out.updated || 0, add.updated || now);
  return out;
}

// Seconds a section must stay on screen before it counts as read: about a third of an ordinary reading time,
// between 3 and 20 seconds.
export function dwellSeconds(text) {
  const han = (text.match(/[\u3400-\u9fff]/g) || []).length;
  const words = (text.replace(/[\u3400-\u9fff]/g, ' ').match(/[\p{L}\p{N}]+/gu) || []).length;
  return Math.min(20, Math.max(3, (han / 6.5 + words / 4) / 3));
}

// One tick of the reading clock. sections: [{id, top, bottom, need, spent, end}] with viewport coordinates. A section
// gains time while it fills a third of the window or is nearly all visible; it is read once it has had its time and
// its end has been on screen.
export function readingTick(sections, height, seconds) {
  const read = [];
  for (const s of sections) {
    const h = s.bottom - s.top;
    if (h <= 0) continue;
    const seen = Math.min(s.bottom, height) - Math.max(s.top, 0);
    if (seen < Math.min(height / 3, h * 0.8)) continue;
    s.spent = (s.spent || 0) + seconds;
    if (s.bottom <= height + 60) s.end = true;
    if (s.end && s.spent >= s.need) read.push(s.id);
  }
  return read;
}

/* ---------- text ---------- */

// An address in a comment becomes a link only when it is plainly a web address. Returns [{text} | {text, href}].
export function linkParts(body) {
  const out = [];
  let at = 0;
  for (const m of body.matchAll(/https?:\/\/[^\s<>"'“”‘’「」《》（）()。，；：！？、…]+/g)) {
    const text = m[0].replace(/[.,;:!?]+$/, '');
    let href;
    try { const u = new URL(text); if (u.protocol === 'http:' || u.protocol === 'https:') href = u.href; } catch (e) { continue; }
    if (!href) continue;
    if (m.index > at) out.push({text: body.slice(at, m.index)});
    out.push({text, href});
    at = m.index + text.length;
  }
  if (at < body.length) out.push({text: body.slice(at)});
  return out;
}

export function newId() {
  if (globalThis.crypto && crypto.randomUUID) return crypto.randomUUID();
  return [...crypto.getRandomValues(new Uint8Array(16))].map(b => b.toString(16).padStart(2, '0')).join('');
}

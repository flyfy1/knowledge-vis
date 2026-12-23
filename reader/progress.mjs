/* Reader accounts: which sections of this page have been read, and where the reader is
   (specs/reader-accounts.md "What counts as read"). */
const v = new URL(import.meta.url).search;
const {dwellSeconds, readingTick, pageKey} = await import('./core.mjs' + v);
const {lang, t, toast} = await import('./ui.mjs' + v);

const LINE = 0.35;       // the reading line: this far down the window
const IDLE_MS = 120000;  // nobody touches anything for this long: the clock stops

// The page's sections, the same in both languages because they are element ids: the contents list, else the step
// bar, else steps, else sections with an id, else the second-level headings by number.
export function findSections(doc = document) {
  const fromLinks = sel => {
    const out = [], seen = new Set();
    for (const a of doc.querySelectorAll(sel)) {
      let id = (a.getAttribute('href') || '').slice(1);
      if (id && !doc.getElementById(id)) { try { id = decodeURIComponent(id); } catch (e) { /* not encoded */ } }
      const el = id && doc.getElementById(id);
      if (!el || seen.has(id)) continue;
      seen.add(id); out.push({id, el});
    }
    return out;
  };
  const withIds = sel => [...doc.querySelectorAll(sel)].filter(el => el.id && !el.closest('.site-xref')).map(el => ({id: el.id, el}));
  for (const find of [() => fromLinks('nav.toc a[href^="#"]'), () => fromLinks('nav.step-nav a[href^="#"]'), () => withIds('.step[id]'), () => withIds('main section[id]')]) {
    const list = find();
    if (list.length > 1) return list.sort((a, b) => a.el.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
  }
  const heads = [...doc.querySelectorAll('h2')].filter(el => !el.closest('.site-xref,integ-family-bar,footer'));
  return heads.length > 1 ? heads.map((el, i) => ({id: 'h-' + (i + 1), el})) : [];
}
export function sectionName(s) {
  const el = s.el.matches('h1,h2,h3') ? s.el : s.el.querySelector('h1,h2,h3');
  return el ? el.textContent.replace(/\s+/g, ' ').trim() : '';
}
function measure(sections) {
  const tops = sections.map(s => s.el.getBoundingClientRect());
  sections.forEach((s, i) => {
    const r = tops[i], next = tops[i + 1];
    s.top = r.top;
    // A section element covers its text; a bare heading covers what follows it, up to the next one.
    s.bottom = r.height > 200 ? (next && next.top > r.top ? Math.min(r.bottom, next.top) : r.bottom)
      : next ? next.top : (s.el.closest('main') || s.el.parentElement).getBoundingClientRect().bottom;
    if (!r.height && !r.width) s.bottom = s.top; // not shown at the moment
  });
}
function textOf(sections, i) {
  const s = sections[i];
  if (s.el.getBoundingClientRect().height > 200) return s.el.textContent;
  const range = document.createRange();
  range.setStartBefore(s.el);
  if (sections[i + 1]) range.setEndBefore(sections[i + 1].el); else range.setEndAfter(s.el.closest('main') ? s.el.closest('main').lastChild : s.el);
  return range.toString();
}
function where(sections) {
  const line = innerHeight * LINE;
  let at = -1;
  sections.forEach((s, i) => { if (s.top <= line && s.bottom > s.top) at = i; });
  if (at < 0) return {section: '', frac: 0};
  const s = sections[at];
  return {section: s.id, frac: Math.round(1000 * Math.min(1, Math.max(0, (line - s.top) / (s.bottom - s.top)))) / 1000};
}
export function goTo(pos) {
  const sections = findSections();
  measure(sections);
  const s = sections.find(x => x.id === pos.section);
  if (s) scrollTo({top: scrollY + s.top + pos.frac * (s.bottom - s.top) - innerHeight * LINE, behavior: 'instant'});
}

export async function track(store) {
  const page = pageKey(location.pathname);
  let sections = findSections();
  if (sections.length < 2) return null;
  const saved = await store.progress(page);
  const read = new Set(saved ? saved.read : []);
  offerResume(saved, sections);

  let active = Date.now(), moved = false, here = 0, last = Date.now(), savedPos = '';
  for (const type of ['scroll', 'pointermove', 'pointerdown', 'keydown', 'touchstart']) {
    addEventListener(type, () => { active = Date.now(); if (type !== 'pointermove') moved = true; }, {passive: true, capture: true});
  }
  const keep = async add => {
    try { await store.addProgress({page, all: sections.map(s => s.id), ...add}); } catch (e) { toast(t('storage')); }
  };
  const position = () => { measure(sections); return {...where(sections), lang: lang(), at: Date.now()}; };
  const tick = () => {
    const now = Date.now(), seconds = Math.min(2, (now - last) / 1000);
    last = now;
    if (document.visibilityState !== 'visible' || now - active > IDLE_MS || store.closed) return;
    if (!sections[0].el.isConnected) sections = findSections().map(s => ({...s, ...(sections.find(o => o.id === s.id) || {}), el: s.el}));
    if (!sections.length) return;
    measure(sections);
    sections.forEach((s, i) => { if (s.need == null && s.top < innerHeight && s.bottom > 0) s.need = dwellSeconds(textOf(sections, i)); });
    const fresh = readingTick(sections, innerHeight, seconds).filter(id => !read.has(id));
    here += seconds;
    if (fresh.length) {
      fresh.forEach(id => read.add(id));
      keep({read: fresh, pos: position()}).then(() => store.soon());
    } else if (moved && here > 5) {
      // The place is written every few seconds, once the reader has really stayed here.
      const pos = {...where(sections)}, key = pos.section + pos.frac.toFixed(2);
      if (pos.section && key !== savedPos && here - (tick.saved || 0) >= 5) { savedPos = key; tick.saved = here; keep({pos: {...pos, lang: lang(), at: now}}); }
    }
  };
  const timer = setInterval(tick, 1000);
  return {stop: () => clearInterval(timer), read, sections, page};
}

function offerResume(saved, sections) {
  if (!saved || !saved.pos.section || location.hash || scrollY > 200) return;
  const i = sections.findIndex(s => s.id === saved.pos.section);
  if (i < 0 || (i === 0 && saved.pos.frac < 0.5)) return;
  const name = sectionName(sections[i]);
  toast(name ? t('resume', name) : t('resumePlain'), {label: t('resumeGo'), go: () => goTo(saved.pos)}, 12000);
}

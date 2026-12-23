/* Reader accounts: quiet marks on the home and subject lists, and "continue reading" on the home page. */
const v = new URL(import.meta.url).search;
const {pageKey, pageHref, bySlug, slugOf} = await import('./core.mjs' + v);
const {lang, t, h} = await import('./ui.mjs' + v);

const STYLE = `
.kg-mark{display:inline-block;margin-inline-start:8px;font-size:12px;line-height:1.5;font-weight:500;color:var(--dim,#93a5bd);white-space:nowrap;vertical-align:middle}
.kg-mark[data-done]{color:var(--green,#4ade80)}
.kg-continue{margin:16px 0 0;padding:12px 16px;border:1px solid var(--line,#1f2c42);border-radius:14px;background:var(--panel,#111826)}
.kg-continue h2{margin:0;font-size:14px;font-weight:650;color:var(--dim,#93a5bd)}
.kg-continue .kg-head{display:flex;justify-content:space-between;align-items:center;gap:12px}
.kg-continue ul{list-style:none;margin:0;padding:0}
.kg-continue li a{display:flex;align-items:center;gap:12px;min-height:44px;color:var(--text,#e6edf6);text-decoration:none}
.kg-continue li a span:first-child{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1 1 auto}
.kg-continue a:hover{text-decoration:underline;text-underline-offset:3px}
.kg-continue .kg-all{display:inline-flex;align-items:center;min-height:44px;font-size:14px;color:var(--cyan,#67d7f9);text-decoration:none}
body.list .kg-continue{display:none}
`;
// The card may be put anywhere by the page's own script; titles come from its registry.
function titleOf(record) {
  const pg = (window.KNOWLEDGE_PAGES || []).find(p => p.slug === slugOf(record.page) || p.path === record.page.slice(1));
  const title = pg && pg.title;
  return title ? (typeof title === 'string' ? title : title[lang()] || title.zh || title.en) : '';
}
export const openAt = r => pageHref(r.page, lang()) + (r.pos.section && !/^h-\d+$/.test(r.pos.section) ? '#' + encodeURIComponent(r.pos.section) : '');
export const unfinished = list => list.filter(r => !r.finished && (r.pct > 0 || r.pos.section)).sort((a, b) => b.pos.at - a.pos.at);

export function listMarks(store) {
  const grid = document.getElementById('grid'), hero = document.querySelector('.hero');
  if (!grid || !hero || !/^\/(en\/)?(index\.html)?$/.test(location.pathname)) return;
  const sheet = new CSSStyleSheet(); sheet.replaceSync(STYLE);
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
  let known = new Map(), all = [];
  const markFor = a => {
    if (a.origin !== location.origin || a.pathname === '/' || a.closest('.kg-continue')) return null;
    return known.get(slugOf(pageKey(a.pathname))) || null;
  };
  const paint = () => {
    const links = document.querySelectorAll('#grid a.card[href], #grid a.lesson-link[href], .static-index li a[href]');
    for (const a of links) {
      const r = markFor(a), place = a.querySelector('h2') || a, old = a.querySelector('.kg-mark') || (a.parentElement.matches('li') && a.parentElement.querySelector('.kg-mark'));
      const text = !r || a.dataset.concept || a.dataset.fulltext ? '' : r.finished ? '✓ ' + t('readMark') : r.pct ? t('partMark', r.pct) : '';
      if (old && old.textContent === text) continue;
      if (old) old.remove();
      if (!text) continue;
      const mark = h('span', {class: 'kg-mark', 'data-done': !!r.finished}, text);
      if (place === a && a.parentElement.matches('li')) a.after(mark); else place.append(mark);
    }
  };
  const strip = () => {
    const old = document.querySelector('.kg-continue'), list = unfinished(all).map(r => [r, titleOf(r)]).filter(x => x[1]).slice(0, 3);
    if (!list.length) { if (old) old.remove(); return; }
    const box = h('section', {class: 'kg-continue', 'aria-label': t('cont')},
      h('div', {class: 'kg-head'}, h('h2', null, t('cont')), h('a', {class: 'kg-all', href: pageHref('/my-reading/', lang())}, t('myReading') + ' →')),
      h('ul', null, list.map(([r, title]) => h('li', null, h('a', {href: openAt(r)}, h('span', null, title), h('span', {class: 'kg-mark'}, t('partMark', r.pct)))))));
    if (old) old.replaceWith(box); else hero.after(box);
  };
  const refresh = async () => { all = await store.allProgress(); known = bySlug(all); paint(); strip(); };
  let queued = 0;
  new MutationObserver(() => { cancelAnimationFrame(queued); queued = requestAnimationFrame(paint); }).observe(grid, {childList: true, subtree: true});
  new MutationObserver(() => { paint(); strip(); }).observe(document.documentElement, {attributes: true, attributeFilter: ['lang']});
  store.addEventListener('change', refresh);
  return refresh();
}

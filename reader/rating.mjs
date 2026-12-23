/* Reader accounts: "was this helpful?" at the end of an essay (specs/reader-accounts.md "Ratings"). Loaded by main.mjs
   only for a logged-in reader and only when the server has ratings switched on. One rating per reader and essay; the
   written line goes to the site's administrator, never to other readers. */
const v = new URL(import.meta.url).search;
const {pageKey} = await import('./core.mjs' + v);
const {t, h, lang, toast, shadowBox, addStrings} = await import('./ui.mjs' + v);

addStrings({
  zh: {
    rateAsk: '这篇对你有帮助吗？', rateYes: '有帮助', rateNo: '没帮助', rateUndo: '撤回', rateLine: '哪里不清楚，或者写错了？（可以不写）',
    rateWho: '只有网站管理员会看到这句话，不带你的名字。想和别的读者讨论，请选中文字写批注。', rateSaved: '已记下，谢谢。', rateSend: '发送这句话', rateSent: '这句话已记下，谢谢。',
    rateCount: n => n + ' 位读者觉得有帮助', rateWaits: '等待发送'
  },
  en: {
    rateAsk: 'Was this helpful?', rateYes: 'Helpful', rateNo: 'Not helpful', rateUndo: 'Take back', rateLine: 'What was unclear or wrong? (optional)',
    rateWho: 'Only the site’s administrator sees this line, without your name. To discuss with other readers, select some text and comment on it.', rateSaved: 'Noted, thank you.', rateSend: 'Send this line', rateSent: 'Your line is noted, thank you.',
    rateCount: n => n + ' readers found this helpful', rateWaits: 'waiting to be sent'
  }
});

const CSS = `
:host{display:block;max-width:720px;margin:40px auto 8px;padding:0 16px;box-sizing:border-box}
.rate{border:1px solid var(--line);border-radius:14px;padding:16px;background:var(--bg)}
.rate h2{font-size:16px;margin:0}
.rate .row{margin-top:10px}
.rate button[aria-pressed=true]{border-color:var(--link);background:var(--link);color:var(--on);font-weight:650}
.rate label{display:block;margin:14px 0 4px;font-size:14px}
.rate input{width:100%;min-height:44px;font:inherit;font-size:16px;color:var(--ink);background:var(--bg);border:1px solid var(--dim);border-radius:10px;padding:8px 11px}
.rate p{margin:8px 0 0}
`;

// After the essay's last part and before the list of related pages.
function putAtEnd(el) {
  const xref = document.querySelector('.site-xref');
  if (xref) { xref.before(el); return; }
  const foot = [...document.querySelectorAll('footer')].filter(f => !f.closest('article article')).pop(), main = document.querySelector('main');
  if (main) main.append(el); else if (foot) foot.before(el); else document.body.append(el);
}

export async function startRating(store) {
  const page = pageKey(location.pathname), {host, root} = shadowBox('kg-rate', CSS);
  putAtEnd(host);
  let draft = null, said = '', shown = '';
  async function draw() {
    if (store.closed) return;
    const r = (await store.ratings())[page] || {value: 0, text: ''}, n = (await store.helpful())[page] || 0;
    // Each sync changes the state twice; only a visible change redraws, so that no press falls between.
    const waits = r.dirty && store.state !== 'syncing' && store.state !== 'idle', now = JSON.stringify([r.value, r.text, n, said, waits, lang()]);
    if (now === shown) return;
    shown = now;
    const focus = root.activeElement && root.activeElement.dataset.key;
    const set = patch => async () => { try { await store.rate(page, {...r, text: draft == null ? r.text : draft.trim(), ...patch}); said = patch.value === 0 ? '' : t('rateSaved'); draw(); } catch (e) { toast(t('storage')); } };
    const pick = (value, label) => h('button', {type: 'button', 'data-key': 'v' + value, 'aria-pressed': String(r.value === value), onclick: r.value === value ? null : set({value})}, label);
    const line = h('input', {type: 'text', id: 'kg-rate-line', 'data-key': 'line', maxlength: 300, 'aria-describedby': 'kg-rate-who', oninput: e => { draft = e.target.value; }});
    line.value = draft == null ? r.text || '' : draft;
    const caret = focus === 'line' ? root.activeElement.selectionStart : 0;
    root.replaceChildren(h('section', {class: 'rate', 'aria-labelledby': 'kg-rate-ask'}, h('h2', {id: 'kg-rate-ask'}, t('rateAsk')),
      h('div', {class: 'row'}, pick(1, t('rateYes')), pick(-1, t('rateNo')), r.value ? h('button', {type: 'button', class: 'bare', 'data-key': 'undo', onclick: () => { draft = null; set({value: 0, text: ''})(); }}, t('rateUndo')) : null),
      n ? h('p', {class: 'dim'}, t('rateCount', n)) : null,
      r.value ? h('form', {onsubmit: async e => { e.preventDefault(); await set({text: line.value.trim()})(); draft = null; said = t('rateSent'); draw(); }},
        h('label', {for: 'kg-rate-line'}, t('rateLine')), line, h('p', {class: 'dim', id: 'kg-rate-who'}, t('rateWho')),
        h('div', {class: 'row'}, h('button', {type: 'submit', 'data-key': 'send'}, t('rateSend')))) : null,
      h('p', {class: 'dim', role: 'status'}, [said, waits ? '⏳ ' + t('rateWaits') : ''].filter(Boolean).join(' · '))));
    if (focus) { const el = root.querySelector('[data-key="' + focus + '"]') || root.querySelector('[data-key="v1"]'); el.focus({preventScroll: true}); if (focus === 'line') el.setSelectionRange(caret, caret); }
  }
  store.addEventListener('change', draw);
  store.addEventListener('state', draw);
  new MutationObserver(draw).observe(document.documentElement, {attributes: true, attributeFilter: ['lang', 'data-lang-url']});
  // Keys typed here are not for the page's labs.
  host.addEventListener('keydown', e => e.stopPropagation());
  await draw();
}

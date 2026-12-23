/* Reader accounts: highlights and comments on a page (specs/reader-accounts.md "Notes"). main.mjs loads this only for a
   logged-in reader and only when the server has notes switched on. `store.mode`: own = everybody sees only their own
   notes, all saved as private; shared = notes can be public, with replies, reports and hiding. */
const v = new URL(import.meta.url).search;
const {locate, pieces} = await import('./anchor.mjs' + v);
const {readPage, readSelection, rangesOf, visibleRects, painter, inSkipped} = await import('./paint.mjs' + v);
const {pageKey, pageHref} = await import('./core.mjs' + v);
const {bodyNodes} = await import('./text.mjs' + v);
const {api} = await import('./store.mjs' + v);
const {t, h, lang, dialog, toast, layer, addCss, addStrings} = await import('./ui.mjs' + v);
const {findSections} = await import('./progress.mjs' + v);

addStrings({
  zh: {
    tools: '选中的文字', highlight: '高亮', comment: '批注', toolsHint: '已选中文字。按 H 高亮，按 C 写批注。', tooLong: '选得太长了，请少选一些。',
    notes: '笔记', notesOn: n => '本页笔记（' + n + '）', openNotes: n => '打开笔记，本页 ' + n + ' 条', refresh: '刷新', empty: '这一页还没有笔记。选中一段文字，就能高亮或写批注。',
    you: '我', nobody: '读者', onlyMe: '只有我能看到', toReaders: '登录的读者都能看到', willOnlyMe: '保存后只有你自己能看到。', willReaders: '保存后，登录的读者都能看到，会显示你的名字。没登录的人和搜索引擎看不到。',
    who: '谁能看到', readers: '登录的读者', me: '只有我', write: '写点什么（可以留空，只做高亮）', writeReply: '写一条回复', bodyLabel: '批注内容', send: '回复', edit: '编辑', reply: '回复', report: '举报', hide: '隐藏', unhide: '取消隐藏', hidden: '已被管理员隐藏，只有作者和管理员能看到',
    remove: '删除？', removeYes: '删除', edited: '改过', waitingOne: '等待发送', unattached: '原文改过，找不到对应的位置', unattachedHelp: '这些笔记还在，只是不再标在正文里。', elsewhere: n => '另有 ' + n + ' 条笔记写在英文版上', notShown: '这段文字现在没有显示（可能在收起的部分里）。',
    view: '显示谁的笔记', everyone: '所有人', mine: '只看我的', off: '关闭', offText: '笔记已关闭，正文里不显示高亮。',
    nameAsk: '先取一个名字', nameWhy: '别的读者会看到它，40 个字以内。请不要用邮箱。', stuckName: '还没有发出去：需要先取一个名字。', stuckGone: '没有发出去：它回复的那条笔记已经不在了。', stuckOther: '没有发出去：服务器不接受这条内容。', nameBad: '这个名字不能用（1 到 40 个字，不要用邮箱）。',
    other: '另一台设备上写的版本', otherUse: '改用这一版', otherDrop: '不要了', kept: '你在一台设备上删了它，但另一台设备上改过，所以还留着。', reportTitle: '举报这条笔记？', reportWhy: '有什么问题（可以不写）', reportSend: '举报', reported: '已经举报，管理员会看到。', needNet: '这一步需要网络。', failed: '没有成功，请稍后再试。',
    replyTo: s => '回复 ' + s, draft: '有一段写了一半的内容，要丢掉吗？', drop: '丢掉', keepWriting: '继续写', chars: n => '还能写 ' + n + ' 个字', noticeSaved: '已保存'
  },
  en: {
    tools: 'Selected text', highlight: 'Highlight', comment: 'Comment', toolsHint: 'Text selected. Press H to highlight or C to comment.', tooLong: 'That is too much text. Please select less.',
    notes: 'Notes', notesOn: n => 'Notes on this page (' + n + ')', openNotes: n => 'Open notes, ' + n + ' on this page', refresh: 'Refresh', empty: 'No notes on this page yet. Select some text to highlight it or to comment.',
    you: 'Me', nobody: 'Reader', onlyMe: 'Only I can see this', toReaders: 'Logged-in readers can see this', willOnlyMe: 'Only you will see this.', willReaders: 'Logged-in readers will see this, with your name. People who are not logged in and search engines will not.',
    who: 'Who can see it', readers: 'Logged-in readers', me: 'Only me', write: 'Write something (or leave it empty for a plain highlight)', writeReply: 'Write a reply', bodyLabel: 'Comment', send: 'Reply', edit: 'Edit', reply: 'Reply', report: 'Report', hide: 'Hide', unhide: 'Show again', hidden: 'Hidden by the administrator; only its author and administrators see it',
    remove: 'Delete?', removeYes: 'Delete', edited: 'edited', waitingOne: 'waiting to be sent', unattached: 'The text has changed; no safe place found', unattachedHelp: 'These notes are still here, but no longer marked in the text.', elsewhere: n => n + (n === 1 ? ' more note' : ' more notes') + ' on the Chinese version', notShown: 'That text is not shown right now (it may be in a closed part).',
    view: 'Whose notes to show', everyone: 'Everyone', mine: 'Only mine', off: 'Off', offText: 'Notes are off; nothing is highlighted in the text.',
    nameAsk: 'Choose a name first', nameWhy: 'Other readers see it. Up to 40 characters; please do not use your email address.', stuckName: 'Not sent yet: choose a name first.', stuckGone: 'Not sent: the note it replies to is gone.', stuckOther: 'Not sent: the server does not accept this content.', nameBad: 'That name cannot be used (1 to 40 characters, no email address).',
    other: 'Version written on another device', otherUse: 'Use this one', otherDrop: 'Drop it', kept: 'You deleted this on one device, but it had been changed on another, so it was kept.', reportTitle: 'Report this note?', reportWhy: 'What is wrong with it (optional)', reportSend: 'Report', reported: 'Reported. The administrator will see it.', needNet: 'This needs a connection.', failed: 'That did not work. Please try again later.',
    replyTo: s => 'Reply to ' + s, draft: 'You have started writing something. Drop it?', drop: 'Drop it', keepWriting: 'Keep writing', chars: n => n + ' characters left', noticeSaved: 'Saved'
  }
});

const CSS = `
.boxes{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;z-index:1}
.boxes i{position:absolute;box-sizing:border-box}
.tools{position:fixed;z-index:2147483200;display:flex;gap:2px;padding:4px;border:1px solid var(--line);border-radius:12px;background:var(--bg);box-shadow:0 10px 30px rgba(0,0,0,.45)}
.tools button{border:0;min-width:44px;padding:6px 14px;font-weight:600;white-space:nowrap}
.tools button:hover,.panel .icon:hover{background:var(--soft)}
.tools .see{font-weight:400;color:var(--dim);font-size:13px;border-left:1px solid var(--line);border-radius:0 8px 8px 0;padding:6px 10px}
.open{position:fixed;right:12px;bottom:calc(72px + env(safe-area-inset-bottom,0px));z-index:2147483000;display:inline-flex;align-items:center;justify-content:center;gap:5px;min-width:48px;min-height:48px;padding:0 12px;border-radius:999px;background:var(--bg);box-shadow:0 10px 28px rgba(0,0,0,.42);font-size:14px;font-variant-numeric:tabular-nums}
.panel{position:fixed;z-index:2147483100;top:0;right:0;bottom:0;width:min(380px,100vw);display:flex;flex-direction:column;border-left:1px solid var(--line);background:var(--bg);box-shadow:-10px 0 40px rgba(0,0,0,.35);overscroll-behavior:contain}
.panel header{display:flex;align-items:center;gap:4px;padding:8px 8px 8px 16px;border-bottom:1px solid var(--line)}
.panel header h2{flex:1 1 auto;margin:0;font-size:16px}
.panel .icon{border:0;min-width:44px;padding:6px}
.panel .icon svg,.open svg{display:block;width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.scroll{flex:1 1 auto;overflow:auto;overscroll-behavior:contain;padding:0 16px 28px}
.bar{padding:8px 16px;border-bottom:1px solid var(--line);font-size:14px;color:var(--dim)}
.seg{display:flex;gap:4px;border:0;margin:0;padding:8px 16px;border-bottom:1px solid var(--line)}
.seg label{flex:1 1 auto;text-align:center;font-size:14px;min-height:44px;display:flex;align-items:center;justify-content:center;border:1px solid var(--line);border-radius:10px;padding:0 8px;cursor:pointer}
.seg input{position:absolute;opacity:0;width:1px;height:1px}
.seg label:has(input:checked){border-color:var(--link);color:var(--link);font-weight:650}
.seg label:has(input:focus-visible){outline:2px solid var(--link);outline-offset:2px}
.scroll h3{font-size:14px;margin:22px 0 2px;color:var(--dim);font-weight:650}
.note{padding:14px 0 10px;border-bottom:1px solid var(--line)}
.note[aria-current=true]{box-shadow:-16px 0 0 var(--bg),-13px 0 0 -0px var(--mark)}
.quote{display:block;width:100%;min-height:0;padding:2px 0 2px 10px;border:0;border-left:3px solid var(--mark);border-radius:0;text-align:left;color:var(--dim);font-size:14px;line-height:1.5}
.note[data-who=other] .quote{border-left:3px dotted var(--link)}
.quote span{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden;overflow-wrap:anywhere}
.meta{display:flex;flex-wrap:wrap;gap:2px 8px;margin-top:8px;font-size:13px;color:var(--dim)}
.meta b{color:var(--ink);overflow-wrap:anywhere}
.body{margin:4px 0 0;white-space:pre-wrap;overflow-wrap:anywhere}
.acts{display:flex;flex-wrap:wrap;margin:2px 0 0 -10px}
.acts button{border:0;padding:4px 10px;font-size:14px;color:var(--link)}
.acts button.hot{color:var(--hot)}
.warn{margin:8px 0 0;padding:8px 10px;border-radius:8px;background:var(--soft);font-size:14px}
.replies{margin:6px 0 0 6px;padding-left:12px;border-left:1px solid var(--line)}
.replies .note{border:0;padding:8px 0 2px}
form.write{margin:14px 0;padding:12px;border:1px solid var(--line);border-radius:12px;background:var(--soft)}
form.write label{display:block;font-size:14px;margin:8px 0 4px}
textarea,input[type=text]{width:100%;font:inherit;font-size:16px;color:var(--ink);background:var(--bg);border:1px solid var(--dim);border-radius:10px;padding:9px 11px}
textarea{min-height:92px;resize:vertical;display:block}
.seg.in{padding:4px 0;border:0}
.write .seg label{display:flex;margin:0}
form.write p{font-size:13px;color:var(--dim);margin:6px 0 0}
form.write .row{margin-top:10px}
@media (max-width:700px){.panel{top:auto;left:0;width:100%;height:min(64dvh,560px);border-left:0;border-top:1px solid var(--line);border-radius:16px 16px 0 0;box-shadow:0 -10px 40px rgba(0,0,0,.45);padding-bottom:env(safe-area-inset-bottom,0px)}.panel.tall{height:min(92dvh,720px)}}
@media (prefers-reduced-motion:no-preference){.panel{animation:in .18s ease-out}@keyframes in{from{opacity:0;transform:translateX(16px)}}@media (max-width:700px){@keyframes in{from{opacity:0;transform:translateY(24px)}}}}
`;
const ICONS = {note: 'M5 4h14v11l-5 5H5zM14 20v-5h5M8 9h8M8 13h4', refresh: 'M20 11a8 8 0 1 0-2 6M20 5v6h-6', close: 'M6 6l12 12M18 6L6 18'};
const icon = name => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); p.setAttribute('d', ICONS[name]); s.append(p); return s; };
const MAX_QUOTE = 4000, MAX_BODY = 5000, VIEW = 'kg-reader-view';
const day = ms => new Intl.DateTimeFormat(lang() === 'zh' ? 'zh-CN' : 'en-GB', {dateStyle: 'medium', timeStyle: 'short'}).format(ms);


export async function startNotes(store) {
  const page = pageKey(location.pathname), touch = matchMedia('(pointer:coarse)').matches;
  const sections = findSections(), paint = painter();
  let index = readPage(), notes = [], placed = new Map(), view = 'everyone', focus = null, panel = null, tools = null, picked = null, writing = null, opener = null;
  try { view = localStorage.getItem(VIEW) || 'everyone'; } catch (e) { /* default */ }
  addCss(CSS);
  const shared = () => store.mode === 'shared';
  const shows = n => n.mine || (shared() && view === 'everyone');
  const isOff = () => view === 'off';
  const say = h('div', {class: 'sr', role: 'status'});
  const open = h('button', {type: 'button', class: 'open', onclick: () => (panel ? closePanel() : openPanel())});
  layer().append(say, open);

  // Our button stands above the search button, or higher where a page has something of its own in that corner.
  function place() {
    if (open.hidden) return;
    open.style.removeProperty('bottom');
    // At the end of the page nothing can be scrolled clear of it, so there it also makes way for links.
    const end = scrollY + innerHeight > document.documentElement.scrollHeight - 8, press = 'a,button,input,select,textarea,summary,[role=button],[role=slider]';
    const size = open.getBoundingClientRect(), taken = up => {
      for (const x of [size.left, (size.left + size.right) / 2, size.right - 1]) for (const y of [size.top - 4, (size.top + size.bottom) / 2, size.bottom + 3]) {
        for (let el = document.elementsFromPoint(x, y - up).find(e => e !== layer().host); el && el !== document.body; el = el.parentElement) {
          if (end && el.matches(press)) return true;
          if (/fixed|sticky/.test(getComputedStyle(el).position) && el.offsetHeight < innerHeight / 2) return true;
        }
      }
      return false;
    };
    let up = 0;
    while (up < innerHeight / 2 && taken(up)) up += 8;
    if (up && up < innerHeight / 2) open.style.bottom = innerHeight - size.bottom + up + 'px';
  }

  /* ---------- data to page ---------- */
  const roots = () => notes.filter(n => !n.parent && n.dirty !== 'del' && shows(n));
  const here = () => roots().filter(n => n.lang === lang());
  const repliesTo = id => notes.filter(n => n.parent === id && n.dirty !== 'del' && shows(n)).sort((a, b) => a.created - b.created);

  function attach() {
    placed = new Map();
    for (const n of notes) if (!n.parent && n.lang === lang() && n.sel) { const at = locate(index, n.sel); if (at) placed.set(n.id, at); }
  }
  function draw() {
    const spans = isOff() ? [] : here().filter(n => placed.has(n.id)).map(n => ({id: n.id, ...placed.get(n.id)})), mine = new Set(notes.filter(n => n.mine).map(n => n.id));
    const groups = pieces(spans).map(p => ({look: p.ids.some(id => mine.has(id)) ? 'mine' : 'other', depth: p.ids.length, ranges: rangesOf(index, p.start, p.end)}));
    const f = focus && !isOff() && placed.get(focus);
    if (f) groups.push({look: 'focus', depth: 1, ranges: rangesOf(index, f.start, f.end)});
    paint.paint(groups);
    const n = here().length;
    open.replaceChildren(icon('note'), ...(n ? [String(n)] : []));
    open.setAttribute('aria-label', t('openNotes', n));
    open.setAttribute('aria-expanded', String(!!panel));
    place();
  }
  async function refresh() {
    if (store.closed) return;
    notes = await store.notes(page);
    if (focus && !notes.some(n => n.id === focus)) focus = null;
    attach(); draw(); if (panel) fillPanel();
  }
  // Pages write text with scripts, and the site turns page names into links after loading. Look again when text has
  // changed, but at most every second and a half: some labs change without end.
  let due = 0, lastLook = 0;
  const look = () => {
    due = 0; lastLook = Date.now(); place();
    const next = readPage();
    const same = next.text === index.text && index.nodes.every(n => n.isConnected) && next.nodes.length === index.nodes.length;
    index = next;
    if (!same) { attach(); draw(); if (panel) fillPanel(); }
  };
  new MutationObserver(list => {
    if (due || !list.some(m => !inSkipped(m.target))) return;
    due = setTimeout(look, Math.max(250, 1500 - (Date.now() - lastLook)));
  }).observe(document.body, {childList: true, subtree: true, characterData: true});
  if (!paint.native) { new ResizeObserver(() => paint.repaint()).observe(document.body); document.addEventListener('toggle', () => paint.repaint(), true); }

  /* ---------- selecting ---------- */
  function hideTools() { if (tools) { tools.remove(); tools = null; } picked = null; }
  function showTools() {
    const sel = getSelection(), el = sel && sel.anchorNode && (sel.anchorNode.nodeType === 1 ? sel.anchorNode : sel.anchorNode.parentElement);
    if (!el || sel.isCollapsed || isOff() || el.closest('input,textarea,[contenteditable]')) return hideTools();
    if (due) { clearTimeout(due); look(); }
    const got = readSelection(index, sections);
    if (!got) return hideTools();
    const long = [...got.sel.quote].length > MAX_QUOTE;
    hideTools();
    picked = got;
    const keep = e => e.preventDefault(); // the selection must survive the press
    const button = (label, key, go) => h('button', {type: 'button', onpointerdown: keep, onmousedown: keep, onclick: go, 'aria-keyshortcuts': key}, label);
    tools = h('div', {class: 'tools', role: 'toolbar', 'aria-label': t('tools')}, long ? h('span', {class: 'see'}, t('tooLong')) : [button(t('highlight'), 'h', () => highlight()), button(t('comment'), 'c', () => compose()),
      shared() && h('button', {type: 'button', class: 'see', onpointerdown: keep, onmousedown: keep, 'aria-label': t('who') + ': ' + (choice() === 'public' ? t('readers') : t('me')), onclick: () => { choose(choice() === 'public' ? 'private' : 'public'); showTools(); }}, choice() === 'public' ? t('readers') : t('me'))]);
    layer().append(tools);
    const rects = got.range.getClientRects(), first = rects[0] || got.range.getBoundingClientRect(), last = rects[rects.length - 1] || first, w = tools.offsetWidth, hh = tools.offsetHeight;
    // Phones put their own menu above the selection, so ours goes below it.
    let top = touch ? last.bottom + 28 : first.top - hh - 10;
    if (!touch && top < 8) top = last.bottom + 10;
    if (top + hh > innerHeight - 8) top = touch ? Math.max(8, Math.min(first.top - hh - 64, innerHeight - hh - 128)) : innerHeight - hh - 8;
    tools.style.top = Math.max(8, top) + 'px';
    tools.style.left = Math.max(8, Math.min(innerWidth - w - 8, (touch ? (innerWidth - w) / 2 : last.right - w / 2))) + 'px';
    say.textContent = long ? t('tooLong') : t('toolsHint');
  }
  let soon = 0;
  document.addEventListener('selectionchange', () => {
    clearTimeout(soon);
    const sel = getSelection();
    if (!sel || sel.isCollapsed) { soon = setTimeout(() => { const s = getSelection(); if (!s || s.isCollapsed) hideTools(); }, 120); return; }
    soon = setTimeout(showTools, touch ? 450 : 220);
  });
  let still = 0;
  addEventListener('resize', place);
  addEventListener('scroll', () => { clearTimeout(still); still = setTimeout(place, 200); if (tools) { clearTimeout(soon); soon = setTimeout(showTools, 200); } }, {passive: true});
  addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (e.isComposing || e.composedPath().some(x => x.tagName === 'DIALOG')) return; // the input method's, or the dialog's
      if (tools) hideTools(); else if (panel) { e.preventDefault(); closePanel(); } // else the same press would cancel the question about a draft
      return;
    }
    if (!tools || !picked || e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
    const key = e.key.toLowerCase();
    const at = e.composedPath()[0]; // also inside our own shadow root
    if ((key !== 'h' && key !== 'c') || (at.closest && at.closest('input,textarea,select,dialog,[contenteditable]'))) return;
    if ([...picked.sel.quote].length > MAX_QUOTE) return;
    e.preventDefault(); e.stopImmediatePropagation();
    if (key === 'h') highlight(); else compose();
  }, true);

  const choice = () => (shared() ? store.reader.visibility || 'public' : 'private');
  const choose = visibility => { if (visibility !== store.reader.visibility) store.profile({visibility}); };
  const guard = fn => async (...a) => { try { return await fn(...a); } catch (e) { toast(t('storage')); } };
  const highlight = guard(async () => {
    if (!picked) return;
    if (choice() === 'public' && !store.reader.name) return compose();
    const {sel} = picked;
    hideTools(); getSelection().removeAllRanges();
    await store.addNote({page, lang: lang(), sel, body: '', visibility: choice()});
    say.textContent = t('noticeSaved');
  });
  function compose() {
    if (!picked) return;
    const {sel} = picked;
    hideTools(); getSelection().removeAllRanges();
    startWriting({kind: 'new', sel, visibility: choice(), body: ''});
  }

  // A press on a highlight opens its note. Links, buttons and labs keep their press.
  document.addEventListener('click', e => {
    if (e.defaultPrevented || isOff() || !getSelection().isCollapsed || e.composedPath().includes(layer().host) || (e.target.closest && e.target.closest('a,button,input,select,textarea,label,summary,canvas,svg,[role=button],[role=slider]'))) return;
    const hit = here().filter(n => placed.has(n.id)).filter(n => { const p = placed.get(n.id); return rangesOf(index, p.start, p.end).some(r => visibleRects(r).some(b => e.clientX >= b.left - 1 && e.clientX <= b.right + 1 && e.clientY >= b.top - 1 && e.clientY <= b.bottom + 1)); });
    if (!hit.length) return;
    // The shortest is the one on top; pressing again goes on to the next below it.
    hit.sort((a, b) => (placed.get(a.id).end - placed.get(a.id).start) - (placed.get(b.id).end - placed.get(b.id).start));
    const i = hit.findIndex(n => n.id === focus);
    show(hit[(i + 1) % hit.length].id);
  });
  function show(id) {
    focus = id; draw();
    if (panel) fillPanel(); else openPanel();
    const card = panel.querySelector('[data-id="' + CSS_escape(id) + '"]');
    if (card) { card.scrollIntoView({block: 'nearest'}); card.querySelector('.quote').focus({preventScroll: true}); }
  }
  const CSS_escape = s => globalThis.CSS.escape(s);
  function goTo(n) {
    const p = placed.get(n.id);
    focus = n.id; draw(); mark();
    if (!p) return;
    const ranges = rangesOf(index, p.start, p.end);
    for (let el = ranges[0].startContainer.parentElement; el; el = el.parentElement) if (el.tagName === 'DETAILS') el.open = true;
    const r = ranges.map(x => x.getBoundingClientRect()).find(x => x.width || x.height);
    if (!r) { toast(t('notShown')); return; }
    const room = panel && innerWidth <= 700 ? innerHeight - panel.offsetHeight : innerHeight;
    scrollTo({top: scrollY + r.top - Math.max(70, room * 0.4), behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'instant' : 'smooth'});
  }
  const mark = () => { for (const c of panel ? panel.querySelectorAll('.note') : []) c.setAttribute('aria-current', String(c.dataset.id === focus)); };

  /* ---------- the panel ---------- */
  function openPanel() {
    if (panel) return;
    opener = document.activeElement;
    panel = h('aside', {class: 'panel', 'aria-label': t('notes'), tabindex: '-1', onkeydown: e => e.stopPropagation()}); // keys pressed here are not for the page's labs
    layer().append(panel);
    open.hidden = true;
    fillPanel(); draw();
    (panel.querySelector('textarea') || panel).focus({preventScroll: true});
    store.sync();
  }
  async function closePanel() {
    if (!panel || !(await dropDraft()) || !panel) return;
    panel.remove(); panel = null; focus = null; open.hidden = false; draw();
    (opener && opener.isConnected && opener !== document.body ? opener : open).focus({preventScroll: true});
  }
  async function dropDraft() {
    if (!writing) return true;
    if (writing.body.trim() && writing.body !== writing.was) {
      const drop = await dialog(t('draft'), close => [h('div', {class: 'row'}, h('button', {type: 'button', class: 'hot', onclick: () => close(true)}, t('drop')), h('button', {type: 'button', class: 'main', autofocus: true, onclick: () => close()}, t('keepWriting')))]);
      if (!drop) return false;
    }
    writing = null;
    return true;
  }
  addEventListener('beforeunload', e => { if (writing && writing.body.trim() && writing.body !== writing.was) e.preventDefault(); });

  function statusLine() {
    const n = notes.filter(x => x.dirty).length;
    if (store.state === 'expired' || store.state === 'other') return t(store.state) + (n ? ' · ' + t('waiting', n) : '');
    if (store.state === 'offline') return t('offlineNow') + (n ? ' · ' + t('waiting', n) : '');
    return n && store.state !== 'syncing' ? t('waiting', n) : '';
  }
  function choices(name, legend, options, value, pick, inside) {
    return h('fieldset', {class: 'seg' + (inside ? ' in' : '')}, h('legend', {class: 'sr'}, legend), options.map(([val, label]) => { const i = h('input', {type: 'radio', name, value: val, onchange: () => pick(val)}); i.checked = val === value; return h('label', null, i, label); }));
  }
  function fillPanel() {
    const active = layer().activeElement, back = active && panel.contains(active) && active.dataset.key, scroller = panel.querySelector('.scroll'), y = scroller ? scroller.scrollTop : 0;
    const form = panel.querySelector('form.write'), caret = active && active.tagName === 'TEXTAREA' ? [active.selectionStart, active.selectionEnd] : null;
    const list = here(), at = list.filter(n => placed.has(n.id)).sort((a, b) => placed.get(a.id).start - placed.get(b.id).start || a.created - b.created), lost = list.filter(n => !placed.has(n.id)), far = roots().filter(n => n.lang !== lang()).length;
    const line = statusLine();
    // The form being written in stays the same element, so typing is never interrupted by a refresh.
    const writer = writing ? (form && form.writing === writing ? form : writeForm()) : null;
    const put = (n, extra) => card(n, writer, extra);
    panel.classList.toggle('tall', !!writing);
    panel.replaceChildren(...[
      h('header', null, h('h2', null, t('notesOn', list.length)), h('button', {type: 'button', class: 'icon', 'aria-label': t('refresh'), title: t('refresh'), 'data-key': 'refresh', onclick: () => store.sync()}, icon('refresh')), h('button', {type: 'button', class: 'icon', 'aria-label': t('close'), title: t('close'), 'data-key': 'close', onclick: closePanel}, icon('close'))),
      choices('kg-view', t('view'), shared() ? [['everyone', t('everyone')], ['mine', t('mine')], ['off', t('off')]] : [['everyone', t('mine')], ['off', t('off')]], shared() || view === 'off' ? view : 'everyone', val => { view = val; try { localStorage.setItem(VIEW, val); } catch (e) { /* this page only */ } draw(); fillPanel(); }),
      line ? h('div', {class: 'bar', role: 'status'}, line) : null,
      h('div', {class: 'scroll'}, writing && writing.kind === 'new' ? writer : null,
        isOff() ? h('p', {class: 'dim', style: 'margin-top:16px'}, t('offText')) : [
          !list.length && !writing ? h('p', {class: 'dim', style: 'margin-top:16px'}, t('empty')) : null,
          at.map(n => put(n)),
          lost.length ? [h('h3', null, t('unattached')), h('p', {class: 'dim'}, t('unattachedHelp')), lost.map(n => put(n))] : null,
          far ? h('p', {style: 'margin-top:18px'}, h('a', {href: pageHref(page, lang() === 'zh' ? 'en' : 'zh')}, t('elsewhere', far))) : null].flat(2))].filter(Boolean));
    panel.querySelector('.scroll').scrollTop = y;
    if (back) { const el = panel.querySelector('[data-key="' + CSS_escape(back) + '"]'); if (el) { el.focus({preventScroll: true}); if (caret && el.tagName === 'TEXTAREA') el.setSelectionRange(...caret); } }
  }

  function card(n, writer, isReply) {
    const answers = isReply ? [] : repliesTo(n.id), key = k => k + ':' + n.id;
    const act = (label, k, go, hot) => h('button', {type: 'button', class: hot && 'hot', 'data-key': key(k), onclick: guard(go)}, label);
    if (writing && writing.kind === 'edit' && writing.id === n.id) return h('div', {class: 'note', 'data-id': n.id}, writer);
    const name = n.mine ? t('you') : n.author || t('nobody');
    const box = h('div', {class: 'note', 'data-id': n.id, 'data-who': n.mine ? 'mine' : 'other', 'aria-current': String(focus === n.id), role: 'group', 'aria-label': name + ': ' + (n.body || (n.sel && n.sel.quote) || '').slice(0, 80)},
      n.sel && !isReply ? h('button', {type: 'button', class: 'quote', 'data-key': key('quote'), onclick: () => goTo(n)}, h('span', null, n.sel.quote)) : null,
      h('div', {class: 'meta'}, h('b', null, name), h('time', {datetime: new Date(n.created).toISOString()}, day(n.created)), n.edited - n.created > 60000 ? h('span', null, t('edited')) : null,
        n.mine && !isReply && shared() ? h('span', null, n.visibility === 'public' ? t('toReaders') : t('onlyMe')) : null, n.dirty ? h('span', null, '⏳ ' + t('waitingOne')) : null),
      n.body ? h('p', {class: 'body'}, bodyNodes(n.body)) : null,
      n.hidden ? h('p', {class: 'warn'}, t('hidden')) : null,
      n.kept ? h('p', {class: 'warn'}, t('kept')) : null,
      n.stuck ? h('p', {class: 'warn'}, n.stuck === 'name_required' ? t('stuckName') : n.stuck === 'parent_gone' ? t('stuckGone') : t('stuckOther')) : null,
      (n.other || []).filter(o => o.body !== n.body).map(o => h('div', {class: 'warn'}, h('div', {class: 'dim'}, t('other') + ' · ' + day(o.edited)), h('p', {class: 'body'}, bodyNodes(o.body)),
        h('div', {class: 'acts'}, act(t('otherUse'), 'use', async () => { await store.editNote(n.id, {body: o.body}); await store.sync(); await store.settle(n.id); }), act(t('otherDrop'), 'drop', () => store.settle(n.id))))),
      h('div', {class: 'acts'},
        n.stuck === 'name_required' ? act(t('nameAsk'), 'name', askName) : null,
        shared() && !isReply && (n.visibility === 'public') && !n.hidden ? act(t('reply'), 'reply', () => startWriting({kind: 'reply', parent: n.id, body: '', to: name})) : null,
        n.mine ? act(t('edit'), 'edit', () => startWriting({kind: 'edit', id: n.id, body: n.body || '', was: n.body || '', visibility: n.visibility, isReply})) : null,
        n.mine ? act(t('del'), 'del', async () => { if (await dialog(t('remove'), close => [n.body ? h('p', {class: 'dim body'}, n.body.slice(0, 200)) : h('p', {class: 'dim'}, n.sel ? n.sel.quote.slice(0, 200) : ''), h('div', {class: 'row'}, h('button', {type: 'button', class: 'hot', onclick: () => close(true)}, t('removeYes')), h('button', {type: 'button', autofocus: true, onclick: () => close()}, t('cancel')))])) await store.deleteNote(n.id); }, true) : null,
        !n.mine ? act(t('report'), 'report', () => report(n)) : null,
        store.reader.admin && shared() && n.visibility === 'public' && !n.dirty ? act(n.hidden ? t('unhide') : t('hide'), 'hide', () => online(async () => { await api('POST', '/v1/admin/notes/' + n.id, {hidden: !n.hidden}); await store.sync(); }), !n.hidden) : null),
      answers.length || (writing && writing.kind === 'reply' && writing.parent === n.id) ? h('div', {class: 'replies'}, answers.map(a => card(a, writer, true)), writing && writing.kind === 'reply' && writing.parent === n.id ? writer : null) : null);
    return box;
  }
  async function online(fn) { try { await fn(); } catch (e) { toast(e.status === 0 ? t('needNet') : e.status === 401 ? t('expired') : t('failed')); } }
  async function report(n) {
    let reason = '';
    const go = await dialog(t('reportTitle'), close => [h('label', {for: 'kg-reason'}, t('reportWhy')), h('textarea', {id: 'kg-reason', maxlength: 500, oninput: e => { reason = e.target.value; }}), h('div', {class: 'row'}, h('button', {type: 'button', class: 'main', onclick: () => close(true)}, t('reportSend')), h('button', {type: 'button', onclick: () => close()}, t('cancel')))]);
    if (go) await online(async () => { await api('POST', '/v1/notes/' + n.id + '/report', {reason}); toast(t('reported')); });
  }
  const goodName = s => { const n = [...s.trim()].length; return n > 0 && n <= 40 && !/\S@\S+\.\S/.test(s); };
  async function askName() {
    let name = '';
    const go = await dialog(t('nameAsk'), close => [h('p', {class: 'dim', id: 'kg-name-help'}, t('nameWhy')), h('input', {type: 'text', maxlength: 40, autofocus: true, 'aria-label': t('nameAsk'), 'aria-describedby': 'kg-name-help', oninput: e => { name = e.target.value; }}), h('div', {class: 'row'}, h('button', {type: 'button', class: 'main', onclick: () => { if (goodName(name)) close(true); else toast(t('nameBad')); }}, t('save')), h('button', {type: 'button', onclick: () => close()}, t('cancel')))]);
    if (go) await store.profile({name: name.trim()});
  }

  async function startWriting(next) {
    if (!(await dropDraft())) return;
    writing = next;
    if (!panel) openPanel(); else fillPanel();
    const area = panel.querySelector('form.write textarea');
    if (area) { area.focus(); area.setSelectionRange(area.value.length, area.value.length); area.closest('form').scrollIntoView({block: 'nearest'}); }
  }
  function writeForm() {
    const w = writing, root = w.kind === 'new' || (w.kind === 'edit' && !w.isReply), needsName = () => shared() && !store.reader.name && (w.kind === 'reply' || w.visibility === 'public');
    const tell = h('p'), left = h('p', {role: 'status'}), nameBox = h('div'), nameInput = h('input', {type: 'text', id: 'kg-name', maxlength: 40, autocomplete: 'nickname', 'data-key': 'name-input'});
    nameBox.append(h('label', {for: 'kg-name'}, t('nameAsk')), nameInput, h('p', null, t('nameWhy')));
    const update = () => { tell.textContent = w.kind === 'reply' || w.isReply ? t('willReaders') : w.visibility === 'public' ? t('willReaders') : t('willOnlyMe'); nameBox.hidden = !needsName(); };
    const area = h('textarea', {id: 'kg-body', 'data-key': 'body', maxlength: MAX_BODY, 'aria-label': w.kind === 'reply' ? t('replyTo', w.to) : t('bodyLabel'), placeholder: w.kind === 'reply' ? t('writeReply') : t('write'), oninput: () => { w.body = area.value; const n = MAX_BODY - area.value.length; left.textContent = n < 200 ? t('chars', n) : ''; }});
    area.value = w.body;
    const save = guard(async e => {
      e.preventDefault();
      const body = w.body.trim();
      if (!body && (w.kind === 'reply' || w.isReply)) { area.focus(); return; }
      if (needsName()) { if (!goodName(nameInput.value)) { toast(t('nameBad')); nameInput.focus(); return; } await store.profile({name: nameInput.value.trim()}); }
      if (w.kind === 'new') { if (shared()) choose(w.visibility); const n = await store.addNote({page, lang: lang(), sel: w.sel, body, visibility: w.visibility}); focus = n.id; }
      else if (w.kind === 'reply') { const root = notes.find(n => n.id === w.parent); await store.addNote({page, lang: root ? root.lang : lang(), parent: w.parent, body, visibility: 'public'}); }
      else await store.editNote(w.id, {body, visibility: w.visibility, kept: 0});
      writing = null;
      await refresh();
      const done = panel && focus && panel.querySelector('[data-id="' + CSS_escape(focus) + '"] .quote');
      (done || panel).focus({preventScroll: true});
      say.textContent = t('noticeSaved');
    });
    const form = h('form', {class: 'write', onsubmit: save, onkeydown: e => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) save(e); }},
      w.kind === 'new' ? h('div', {class: 'quote', style: 'margin-bottom:10px'}, h('span', null, w.sel.quote)) : null, area, left,
      root && shared() ? choices('kg-see', t('who'), [['public', t('readers')], ['private', t('me')]], w.visibility, val => { w.visibility = val; update(); }, true) : null,
      shared() || root ? tell : null, nameBox,
      h('div', {class: 'row'}, h('button', {type: 'submit', class: 'main', 'data-key': 'save'}, w.kind === 'reply' ? t('send') : t('save')), h('button', {type: 'button', 'data-key': 'cancel', onclick: async () => { if (await dropDraft()) { fillPanel(); panel.focus({preventScroll: true}); } }}, t('cancel'))));
    form.writing = w;
    update();
    return form;
  }

  /* ---------- keeping up ---------- */
  store.addEventListener('change', refresh);
  store.addEventListener('state', () => { if (panel) fillPanel(); });
  store.addEventListener('badname', () => toast(t('nameBad')));
  new MutationObserver(() => { index = readPage(); refresh(); }).observe(document.documentElement, {attributes: true, attributeFilter: ['lang']});
  await refresh();
  // From "my reading": /page/#kg-note=<id>
  const wanted = /^#kg-note=([\w-]{16,64})$/.exec(location.hash);
  if (wanted) {
    const id = wanted[1];
    const visit = () => { const n = notes.find(x => x.id === id); if (n) { show(id); goTo(n); return true; } return false; };
    history.replaceState(history.state, '', location.pathname + location.search);
    setTimeout(async () => { if (!visit()) { await store.sync(); visit(); } }, 400);
  }
  // For tests.
  const rects = id => { const p = placed.get(id); return p ? rangesOf(index, p.start, p.end).flatMap(visibleRects) : []; };
  return {refresh, native: paint.native, placed: () => placed, text: () => index.text, rects};
}

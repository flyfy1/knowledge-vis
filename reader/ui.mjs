/* Reader accounts: strings, look, dialogs and short messages. Everything visible lives in one shadow root, so the
   pages' own styles (which differ on every page) cannot reach it and ours cannot reach them. User text only ever
   goes in through text nodes (h() below never takes HTML). */
const root = document.documentElement;
export function lang() {
  const l = root.getAttribute('data-lang-url') || root.lang || '';
  return /^zh/i.test(l) ? 'zh' : 'en';
}
export const isDark = () => root.dataset.integTheme === 'dark';

const STR = {
  zh: {
    close: '关闭', cancel: '取消', save: '保存', del: '删除',
    loginTitle: '登录后可以做什么', login: '登录', loginLater: '以后再说',
    login1: '看到自己读到哪里、读完了哪些，换一台设备也接得上。',
    login2: '不登录也能阅读全部内容。', loginNotes: '在正文的任何一段文字上高亮、写批注，也能看到别的读者写的。',
    loginHow: '登录在 auth.integ.life 完成，之后回到你现在读的地方。',
    privacy: '存了什么、谁能看到、怎么删除', offlineLogin: '登录需要网络，现在没有连接。',
    loginFailed: '登录没有完成。你可以再试一次。', welcome: '已登录。读过的章节会记下来。',
    myReading: '我的阅读', offline: '离线阅读', manage: '管理登录账户', reader: '读者',
    waiting: n => n + ' 项改动等待发送', expired: '登录已过期，重新登录后继续同步', other: '这个浏览器里现在登录的是另一个账户',
    loginAgain: '重新登录', offlineNow: '现在没有网络，改动先存在这台设备上',
    outTitle: '退出登录？', outText: '这台设备上的阅读进度和笔记会被清除，服务器上的保留。',
    outWaiting: n => '有 ' + n + ' 项改动还没有发送，退出后就没有了。', outAnyway: '仍然退出', out: '退出',
    resume: s => '上次读到「' + s + '」', resumePlain: '接着上次的位置读', resumeGo: '跳过去',
    readMark: '已读', partMark: p => '读了 ' + p + '%', cont: '继续阅读', allMine: '全部',
    left: n => '这台设备上还有另一个账户的 ' + n + ' 项改动没有发送。登录那个账户就会发出去，也可以丢弃。', leftDrop: '丢弃',
    storage: '这台设备没有空间了，刚才的改动没有存下来。', noStore: '浏览器不允许本站在这台设备上存数据（可能是无痕模式），登录功能用不了。'
  },
  en: {
    close: 'Close', cancel: 'Cancel', save: 'Save', del: 'Delete',
    loginTitle: 'What logging in gives you', login: 'Log in', loginLater: 'Not now',
    login1: 'See how far you have read and what you have finished, and pick up on another device.',
    login2: 'You can read everything without logging in.', loginNotes: 'Highlight any text, comment on it, and see what other readers wrote.',
    loginHow: 'You log in at auth.integ.life and come back to where you are now.',
    privacy: 'What is stored, who sees it, how to delete it', offlineLogin: 'Logging in needs a connection, and there is none right now.',
    loginFailed: 'The login did not finish. You can try again.', welcome: 'You are logged in. The sections you read are now recorded.',
    myReading: 'My reading', offline: 'Offline reading', manage: 'Manage login account', reader: 'Reader',
    waiting: n => n + (n === 1 ? ' change' : ' changes') + ' waiting to be sent', expired: 'Your login has expired; log in again to sync', other: 'Another account is logged in in this browser',
    loginAgain: 'Log in again', offlineNow: 'No connection: changes are kept on this device for now',
    outTitle: 'Log out?', outText: 'Your reading progress and notes are removed from this device. They stay on the server.',
    outWaiting: n => n + (n === 1 ? ' change has' : ' changes have') + ' not been sent yet and will be lost.', outAnyway: 'Log out anyway', out: 'Log out',
    resume: s => 'You stopped at “' + s + '”', resumePlain: 'Continue where you stopped', resumeGo: 'Go there',
    readMark: 'Read', partMark: p => p + '% read', cont: 'Continue reading', allMine: 'All',
    left: n => 'This device still holds ' + n + (n === 1 ? ' unsent change' : ' unsent changes') + ' of another account. Log in to that account to send them, or discard them.', leftDrop: 'Discard',
    storage: 'This device is out of space; your last change was not saved.', noStore: 'The browser does not let this site store data on this device (private window?), so logging in cannot work.'
  }
};
export function addStrings(more) { for (const l of ['zh', 'en']) Object.assign(STR[l], more[l]); }
export function t(key, ...args) { const s = STR[lang()][key]; return typeof s === 'function' ? s(...args) : s; }

// h('button', {class, onclick, 'aria-label': …}, child, …): strings become text nodes.
export function h(tag, props, ...children) {
  const el = document.createElement(tag);
  for (const [k, val] of Object.entries(props || {})) {
    if (val == null || val === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), val);
    else el.setAttribute(k, val === true ? '' : val);
  }
  el.append(...children.flat().filter(c => c != null && c !== false));
  return el;
}

const CSS = `
:host{all:initial;--bg:#fff;--soft:#f3f5f8;--line:#cfd6e0;--ink:#17202c;--dim:#526072;--link:#0b6aa8;--on:#fff;--hot:#a33a12;--mark:#f7d774}
:host([data-dark]){--bg:#111826;--soft:#1a2436;--line:#2b3a52;--ink:#e6edf6;--dim:#a5b4c8;--link:#67d7f9;--on:#08131a;--hot:#f7a072;--mark:#f5b04c}
:host{font:15px/1.55 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;color:var(--ink)}
@media print{:host{display:none!important}}
*{box-sizing:border-box}
[hidden]{display:none!important}
button{font:inherit;color:inherit;min-height:44px;padding:6px 16px;border:1px solid var(--line);border-radius:10px;background:transparent;cursor:pointer}
button.main{background:var(--link);border-color:var(--link);color:var(--on);font-weight:650}
button.bare{border-color:transparent;padding:6px 10px}
button.hot{color:var(--hot)}
button:disabled{opacity:.55;cursor:default}
a{color:var(--link);text-underline-offset:3px}
:focus-visible{outline:2px solid var(--link);outline-offset:2px}
dialog{width:min(440px,calc(100vw - 24px));max-height:calc(100dvh - 32px);overflow:auto;border:1px solid var(--line);border-radius:16px;padding:20px;background:var(--bg);color:var(--ink);box-shadow:0 20px 60px rgba(0,0,0,.45);overscroll-behavior:contain}
dialog::backdrop{background:rgba(4,8,14,.55)}
h2{font-size:18px;line-height:1.35;margin:0 0 10px}
p{margin:0 0 10px}
.dim{color:var(--dim);font-size:14px}
.row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:16px}
.toast{position:fixed;left:50%;bottom:calc(76px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:2147483100;display:flex;align-items:center;gap:6px;max-width:calc(100vw - 24px);width:max-content;padding:6px 8px 6px 16px;border:1px solid var(--line);border-radius:14px;background:var(--bg);box-shadow:0 10px 30px rgba(0,0,0,.4)}
@media (max-width:860px){.toast{bottom:calc(130px + env(safe-area-inset-bottom,0px))}} /* above the page buttons and the offline message */
.toast span{padding:6px 8px 6px 0;overflow-wrap:anywhere}
.toast button{flex:0 0 auto}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
@media (prefers-reduced-motion:no-preference){.toast{animation:up .18s ease-out}@keyframes up{from{opacity:0;transform:translate(-50%,8px)}}}
`;
// A box of ours inside the page: same look, own shadow root.
export function shadowBox(tag, css) {
  const el = document.createElement(tag), root = el.attachShadow({mode: 'open'});
  el.setAttribute('data-no-autolink', '');
  root.adoptedStyleSheets = [CSS, css].map(c => { const s = new CSSStyleSheet(); s.replaceSync(c); return s; });
  follow(el);
  return {host: el, root};
}
function follow(el) {
  const sync = () => { el.toggleAttribute('data-dark', isDark()); el.lang = lang() === 'zh' ? 'zh-CN' : 'en'; };
  sync();
  new MutationObserver(sync).observe(root, {attributes: true, attributeFilter: ['lang', 'data-integ-theme', 'data-lang-url']});
}
let shadow = null, host = null;
export function addCss(css) { const s = new CSSStyleSheet(); s.replaceSync(css); layer().adoptedStyleSheets = [...layer().adoptedStyleSheets, s]; }
export function layer() {
  if (shadow) return shadow;
  host = document.createElement('kg-reader');
  host.setAttribute('data-no-autolink', '');
  host.setAttribute('data-pagefind-ignore', '');
  shadow = host.attachShadow({mode: 'open'});
  const sheet = new CSSStyleSheet(); sheet.replaceSync(CSS);
  shadow.adoptedStyleSheets = [sheet];
  follow(host);
  document.body.append(host);
  return shadow;
}

export function dialog(title, build) {
  return new Promise(resolve => {
    const before = document.activeElement;
    const box = h('dialog', {'aria-label': title});
    let answer = null;
    const close = value => { answer = value === undefined ? null : value; box.close(); };
    box.append(h('h2', null, title), ...[].concat(build(close)));
    box.addEventListener('click', e => { if (e.target === box) { const r = box.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close(); } });
    box.addEventListener('close', () => { box.remove(); if (before && before.isConnected && before.focus) before.focus({preventScroll: true}); resolve(answer); });
    // Page shortcuts must not react to typing in our boxes.
    box.addEventListener('keydown', e => e.stopPropagation());
    layer().append(box);
    box.showModal();
  });
}

let toastTimer = 0, toastBox = null;
export function toast(text, action, ms = 6000) {
  hideToast();
  toastBox = h('div', {class: 'toast', role: 'status'}, h('span', null, text),
    action && h('button', {type: 'button', class: 'main', onclick: () => { hideToast(); action.go(); }}, action.label),
    h('button', {type: 'button', class: 'bare', 'aria-label': t('close'), onclick: hideToast}, '×'));
  layer().append(toastBox);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(hideToast, ms);
}
export function hideToast() { if (toastBox) { toastBox.remove(); toastBox = null; } }

/* Reader accounts: from the page to the text index and back to paint (specs/reader-accounts.md "Anchors", "Painting").
   The page's own text nodes are only read. Highlights are painted with the CSS Custom Highlight API; where it is
   missing, boxes are laid over the text without taking the pointer. */
const v = new URL(import.meta.url).search;
const {buildIndex, toPosition, toPlace, describe, squash} = await import('./anchor.mjs' + v);
const {layer, h} = await import('./ui.mjs' + v);

// Not text of the page: controls and what they write, drawings, the site's own furniture, and us.
const SKIP = 'script,style,noscript,template,textarea,input,select,button,canvas,svg,math,output,[aria-live]:not([aria-live=off]),[role=status],[role=alert],[role=slider],[role=button],[contenteditable],' +
  'integ-family-bar,kg-reader,kg-rate,.site-chapter-rail,.site-chapter-fab,.site-chapter-backdrop,.site-search-fab,.site-search-modal,.kg-offline-pill,.kg-lang-hidden,.kg-continue,.kg-mark';
export const inSkipped = node => { const el = node && (node.nodeType === 1 ? node : node.parentElement); return !el || !!el.closest(SKIP); };

function textNodes() {
  const nodes = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, node =>
    node.nodeType === 1 ? (node.matches(SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP) : NodeFilter.FILTER_ACCEPT);
  while (walker.nextNode()) nodes.push(walker.currentNode);
  return nodes;
}
export const readPage = () => buildIndex(textNodes().filter(n => squash(n.data)));

// The parts of the text between two positions, node by node. What lies between but is not text of the page (a button in
// the middle of a sentence) is left out.
export function rangesOf(index, start, end) {
  const from = toPlace(index, start), to = toPlace(index, end, true), out = [];
  if (!from || !to) return out;
  const a = index.nodes.indexOf(from.node), b = index.nodes.indexOf(to.node);
  for (let i = a; i <= b; i++) {
    const node = index.nodes[i];
    if (!node.isConnected) return [];
    const range = document.createRange();
    range.setStart(node, i === a ? from.offset : 0);
    range.setEnd(node, i === b ? to.offset : node.data.length);
    out.push(range);
  }
  return out;
}

const blockOf = (node, seen) => {
  let el = node.parentElement;
  while (el && el !== document.body) {
    if (!seen.has(el)) seen.set(el, !/^(inline|contents)/.test(getComputedStyle(el).display));
    if (seen.get(el)) return el;
    el = el.parentElement;
  }
  return el;
};
// The selection as a note's place, or null when it holds no text of the page.
export function readSelection(index, sections) {
  const sel = getSelection();
  if (!sel || !sel.rangeCount || sel.isCollapsed) return null;
  const range = sel.getRangeAt(0);
  const hit = index.nodes.filter(n => n.isConnected && range.intersectsNode(n));
  if (!hit.length) return null;
  const first = hit[0], last = hit[hit.length - 1];
  const start = toPosition(index, first, first === range.startContainer ? range.startOffset : 0);
  const end = toPosition(index, last, last === range.endContainer ? range.endOffset : last.data.length);
  if (end <= start) return null;
  let quote = '', block = null;
  // The words as they are read: with the spaces between inline elements, and one between blocks.
  const seen = new Map(), from = toPlace(index, start), to = toPlace(index, end, true), all = textNodes();
  for (let i = all.indexOf(from.node), z = all.indexOf(to.node); i >= 0 && i <= z; i++) {
    const n = all[i], b = blockOf(n, seen);
    quote += (block && b !== block ? ' ' : '') + n.data.slice(n === from.node ? from.offset : 0, n === to.node ? to.offset : undefined);
    block = b;
  }
  quote = quote.replace(/\s+/g, ' ').trim();
  const bare = index.text.slice(start, end);
  if (squash(quote) !== bare) quote = bare;
  let section = '';
  for (const s of sections) if (s.el.compareDocumentPosition(first) & (Node.DOCUMENT_POSITION_FOLLOWING | Node.DOCUMENT_POSITION_CONTAINED_BY)) section = s.id;
  return {sel: describe(index, start, end, quote, section), range, start, end};
}

/* ---------- painting ---------- */
// Own notes are amber with a solid line, others' blue with a dotted one, so colour is never the only difference.
// The more notes lie on a stretch, the stronger it is. One highlight per look; stretches never overlap.
const LOOK = {mine: ['255,176,32', 'solid', '#c27803', '#f5b04c'], other: ['56,170,240', 'dotted', '#0b6aa8', '#67d7f9']};
const DEPTH = [0.2, 0.34, 0.48];
export const nativeHighlights = () => typeof Highlight === 'function' && !!(globalThis.CSS && CSS.highlights);

export function painter() {
  const native = nativeHighlights();
  if (native) {
    let css = '@media not print{';
    for (const [who, [rgb, line, light, dark]] of Object.entries(LOOK)) DEPTH.forEach((a, i) => {
      css += `::highlight(kg-${who}-${i + 1}){background-color:rgba(${rgb},${a});text-decoration:underline ${line} ${light} 2px}` +
        `html[data-integ-theme=dark] ::highlight(kg-${who}-${i + 1}){background-color:rgba(${rgb},${a});text-decoration:underline ${line} ${dark} 2px}`;
    });
    css += '::highlight(kg-focus){background-color:rgba(255,140,0,.6);color:#000}}@media (forced-colors:active){::highlight(kg-focus){background-color:Highlight;color:HighlightText}}';
    const sheet = new CSSStyleSheet(); sheet.replaceSync(css);
    document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
  }
  let box = null, last = [];
  const clear = () => { if (native) for (const k of [...CSS.highlights.keys()]) if (k.startsWith('kg-')) CSS.highlights.delete(k); if (box) box.replaceChildren(); };

  // groups: [{look: 'mine'|'other'|'focus', depth, ranges}]
  function paint(groups) {
    last = groups;
    clear();
    if (native) {
      const sets = new Map();
      for (const g of groups) { const k = g.look === 'focus' ? 'kg-focus' : 'kg-' + g.look + '-' + Math.min(3, g.depth); if (!sets.has(k)) sets.set(k, []); sets.get(k).push(...g.ranges); }
      for (const [k, ranges] of sets) { const hl = new Highlight(...ranges); if (k === 'kg-focus') hl.priority = 1; CSS.highlights.set(k, hl); }
      return;
    }
    if (!box) { box = h('div', {class: 'boxes', 'aria-hidden': 'true'}); layer().prepend(box); addEventListener('resize', later); addEventListener('load', later); document.addEventListener('scroll', e => { if (e.target !== document) later(); }, {capture: true, passive: true}); }
    const zero = box.getBoundingClientRect(), dark = document.documentElement.dataset.integTheme === 'dark', all = document.createDocumentFragment();
    for (const g of groups) for (const range of g.ranges) for (const r of visibleRects(range)) {
      const el = h('i'), [rgb, line, light, night] = LOOK[g.look] || ['255,140,0', 'solid', '#000', '#fff'];
      Object.assign(el.style, {left: r.left - zero.left + 'px', top: r.top - zero.top + 'px', width: r.width + 'px', height: r.height + 'px', background: `rgba(${rgb},${g.look === 'focus' ? 0.5 : DEPTH[Math.min(3, g.depth) - 1]})`, borderBottom: `2px ${line} ${dark ? night : light}`});
      all.append(el);
    }
    box.append(all);
  }
  let queued = 0;
  function later() { cancelAnimationFrame(queued); queued = requestAnimationFrame(() => paint(last)); }
  return {paint, native, repaint: () => { if (!native) later(); }};
}
// Rectangles of a range, cut to what a scrolling table or box around it shows.
export function visibleRects(range) {
  const out = [];
  let clip = null;
  for (let el = range.startContainer.parentElement; el && el !== document.body; el = el.parentElement) {
    if (/visible/.test(getComputedStyle(el).overflowX)) continue;
    const c = el.getBoundingClientRect();
    clip = clip ? {left: Math.max(clip.left, c.left), right: Math.min(clip.right, c.right), top: Math.max(clip.top, c.top), bottom: Math.min(clip.bottom, c.bottom)} : {left: c.left, right: c.right, top: c.top, bottom: c.bottom};
  }
  for (const r of range.getClientRects()) {
    const left = clip ? Math.max(r.left, clip.left) : r.left, right = clip ? Math.min(r.right, clip.right) : r.right;
    const top = clip ? Math.max(r.top, clip.top) : r.top, bottom = clip ? Math.min(r.bottom, clip.bottom) : r.bottom;
    if (right - left > 0.5 && bottom - top > 0.5) out.push({left, right, top, bottom, width: right - left, height: bottom - top});
  }
  return out;
}

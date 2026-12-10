#!/usr/bin/env node
'use strict';
/* Writes the static diagrams figures/dg-*.html (site-template shape (b)).
   Edit the drawings here, run `node tools/diagrams.cjs`, then `node scripts/build-pages.cjs <page-dir>`.
   Do not hand-edit figures/dg-*.html. Every <text> has x, y and font-size >= 14 and no transform.
   Drawing helpers adapted from computing/software/how-redis-answers-in-microseconds/tools/diagrams.cjs. */
const fs = require('fs');
const path = require('path');
const OUT = path.join(__dirname, '..', 'figures');

const C = { ink: '#ebe8e0', mute: '#a3aab8', line: '#2b3242', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb', dim: '#3a4254', bg: '#0f1219' };
const tint = (col, a) => { const n = parseInt(col.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
const FS = 14;
const r1 = x => Math.round(x * 10) / 10;

function drawing(name) {
  const parts = [], used = new Set();
  const g = {
    box(x, y, w, h, col, o = {}) { parts.push(`<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="${o.rx == null ? 6 : o.rx}" fill="${o.fill || tint(col, o.a == null ? 0.14 : o.a)}" stroke="${col}" stroke-width="${o.sw || 1.3}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`); },
    line(x1, y1, x2, y2, col = C.mute, o = {}) { if (o.arrow) used.add(col); parts.push(`<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" stroke="${col}" stroke-width="${o.sw || 1.5}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}${o.arrow ? ` marker-end="url(#ar-${name}-${col.slice(1)})"` : ''}/>`); },
    path(d, col = C.mute, o = {}) { if (o.arrow) used.add(col); parts.push(`<path d="${d}" fill="none" stroke="${col}" stroke-width="${o.sw || 1.5}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}${o.arrow ? ` marker-end="url(#ar-${name}-${col.slice(1)})"` : ''}/>`); },
    t(x, y, key, o = {}) {
      const cls = [o.c || '', o.mono ? 'mono' : ''].filter(Boolean).join(' ');
      parts.push(`<text x="${r1(x)}" y="${r1(y)}" font-size="${o.fs || FS}" text-anchor="${o.a || 'start'}" dominant-baseline="central"${cls ? ` class="${cls}"` : ''}${o.weight ? ` font-weight="${o.weight}"` : ''} data-i18n="dg.${name}.${key}"></text>`);
    }
  };
  g.finish = (W, H) => {
    const defs = used.size ? '<defs>' + [...used].map(col => `<marker id="ar-${name}-${col.slice(1)}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${col}"/></marker>`).join('') + '</defs>' : '';
    return `<svg viewBox="0 0 ${W} ${H}" role="img" data-i18n-aria="dg.${name}.aria">${defs}${parts.join('')}</svg>`;
  };
  return g;
}
const D = {};
function figure(name, draw) {
  const g = drawing(name), [W, H] = draw(g);
  D[name] = `<figure class="dia" id="dg-${name}" data-dg="${name}">${g.finish(W, H)}<figcaption data-i18n-html="dg.${name}.cap"></figcaption></figure>`;
}
// A vertical stack of two-line boxes joined by arrows; rows: [key, colour, mono?]. Returns the y after the last box.
function stack(g, rows, o = {}) {
  const x = o.x == null ? 20 : o.x, w = o.w || 320, h = o.h || 54, gap = o.gap || 16;
  let y = o.y || 14;
  rows.forEach(([k, col, mono], i) => {
    g.box(x, y, w, h, col);
    g.t(x + 14, y + 16, k, { weight: 600, mono });
    g.t(x + 14, y + 39, k + 's', { c: 'm' });
    if (i < rows.length - 1) g.line(x + w / 2, y + h + 2, x + w / 2, y + h + gap - 2, C.mute, { arrow: true });
    y += h + gap;
  });
  return y - gap;
}

/* ch1: one object = metadata + spec + status */
figure('object', g => {
  g.box(20, 14, 320, 66, C.mute);
  g.t(34, 32, 'md', { weight: 600, mono: true }); g.t(34, 58, 'mdd', { c: 'm', mono: true });
  g.box(20, 94, 320, 84, C.gold);
  g.t(34, 112, 'sp', { weight: 600, mono: true }); g.t(34, 136, 'spd', { c: 'm', mono: true }); g.t(34, 158, 'spw', { c: 'g' });
  g.box(20, 192, 320, 84, C.cyan);
  g.t(34, 210, 'st', { weight: 600, mono: true }); g.t(34, 234, 'std', { c: 'm', mono: true }); g.t(34, 256, 'stw', { c: 'c' });
  g.line(20, 296, 340, 296, C.line, { sw: 1 });
  g.t(20, 314, 'gap', { c: 'g' });
  return [360, 330];
});

/* ch2: the path of one write through the API server */
figure('apiserver', g => {
  const y = stack(g, [['a1', C.mute], ['a2', C.violet], ['a3', C.gold], ['a4', C.green, true], ['a5', C.cyan]], { h: 50, gap: 14 });
  g.t(20, y + 22, 'foot', { c: 'g' });
  return [360, y + 34];
});

/* ch3: the relay; nobody calls anybody, everybody talks to the API server */
figure('relay', g => {
  const rows = [['r1', C.mute], ['r2', C.gold], ['r3', C.gold], ['r4', C.violet], ['r5', C.green], ['r6', C.cyan]];
  let y = 14;
  rows.forEach(([k, col], i) => {
    g.box(20, y, 270, 50, col);
    g.t(32, y + 15, k, { weight: 600 });
    g.t(32, y + 36, k + 's', { c: 'm' });
    g.line(292, y + 25, 316, y + 25, col, { arrow: true });
    y += 60;
  });
  g.box(318, 14, 28, y - 24, C.ink, { a: 0.08 });
  g.t(20, y + 8, 'api', { c: 'g' });
  return [360, y + 22];
});

/* ch4: inside one controller */
figure('informer', g => {
  const y = stack(g, [['i1', C.mute], ['i2', C.violet, true], ['i3', C.cyan], ['i4', C.gold, true], ['i5', C.green]], { h: 50, gap: 14 });
  g.path(`M340,${y - 25} L352,${y - 25} L352,39 L342,39`, C.gold, { arrow: true, dash: '4 3' });
  g.t(20, y + 22, 'foot', { c: 'g' });
  return [360, y + 34];
});

/* ch5: one scheduling cycle */
figure('sched', g => {
  const y = stack(g, [['s1', C.mute], ['s2', C.red], ['s3', C.gold], ['s4', C.violet], ['s5', C.green]], { h: 50, gap: 14 });
  g.t(20, y + 22, 'foot', { c: 'g' });
  return [360, y + 34];
});

/* ch6: kubelet's syncLoop and what is under it */
figure('kubelet', g => {
  const ins = ['k1', 'k2', 'k3', 'k4'];
  ins.forEach((k, i) => { const x = 20 + (i % 2) * 164, y = 14 + Math.floor(i / 2) * 58; g.box(x, y, 156, 48, C.mute); g.t(x + 10, y + 14, k, { weight: 600 }); g.t(x + 10, y + 34, k + 's', { c: 'm' }); });
  g.line(180, 132, 180, 146, C.mute, { arrow: true });
  const y = stack(g, [['k5', C.gold, true], ['k6', C.violet], ['k7', C.cyan]], { y: 148, h: 50, gap: 14 });
  g.t(20, y + 22, 'foot', { c: 'g' });
  return [360, y + 34];
});

/* ch6: QoS classes */
figure('qos', g => {
  const rows = [['q1', C.green], ['q2', C.gold], ['q3', C.red]];
  let y = 14;
  rows.forEach(([k, col]) => {
    g.box(20, y, 320, 62, col);
    g.t(34, y + 16, k, { weight: 600 }); g.t(326, y + 16, k + 'n', { a: 'end', mono: true, c: 'm' });
    g.t(34, y + 42, k + 's', { c: 'm' });
    y += 74;
  });
  g.line(20, y + 4, 340, y + 4, C.line, { sw: 1 });
  g.t(20, y + 22, 'foot', { c: 'g' });
  return [360, y + 34];
});

/* ch8: one packet to a ClusterIP */
figure('service', g => {
  const y = stack(g, [['v1', C.mute], ['v2', C.gold, true], ['v3', C.violet, true], ['v4', C.cyan, true], ['v5', C.green]], { h: 50, gap: 14 });
  g.t(20, y + 22, 'foot', { c: 'g' });
  return [360, y + 34];
});

/* ch9: an operator is one more loop */
figure('operator', g => {
  const y = stack(g, [['o1', C.violet, true], ['o2', C.gold], ['o3', C.cyan], ['o4', C.green, true]], { h: 50, gap: 14 });
  g.path(`M340,${y - 25} L352,${y - 25} L352,39 L342,39`, C.gold, { arrow: true, dash: '4 3' });
  g.t(20, y + 22, 'foot', { c: 'g' });
  return [360, y + 34];
});

fs.mkdirSync(OUT, { recursive: true });
for (const [name, html] of Object.entries(D)) fs.writeFileSync(path.join(OUT, `dg-${name}.html`), `<!-- GENERATED by tools/diagrams.cjs (page.json generators); edit tools/diagrams.cjs and rerun, do not edit this file. -->\n${html}\n`);
console.log(`wrote ${Object.keys(D).length} diagrams`);

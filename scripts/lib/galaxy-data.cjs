'use strict';
// Files of the 3D galaxy (atlas/galaxy.html), built from the complete graph by scripts/build-atlas-data.cjs.
// Contract: specs/atlas-galaxy.md "Staged loading (2026-12-23)". Positions are computed here, never in the browser.
//   overview.json    subjects (the regions of groups.json): name, size, place, the links between them, file hashes
//   <subject>.json   one subject: its concepts with places, the relations inside it, its links to other subjects, its pages
//   map.json         which subject holds a concept, plus every relation (direct links, path tracing)
//   search.json      titles and aliases of every concept (loaded on the first search)
const crypto = require('node:crypto');
const { WORDS } = require('./links.cjs');

const hash32 = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; };
const round = v => { const r = Math.round(v * 10) / 10; return r === 0 ? 0 : r; };
const byText = (a, b) => (a < b ? -1 : a > b ? 1 : 0);

// Stress layout: the wanted distance of a pair grows with its shortest path (11 for one relation, +9 per further
// step, capped at six), weight 1/h²; unconnected pairs want 65 with weight .009. 360 bounded steps, no random input.
// Only + - * / and sqrt are used after the seed, so every machine gets the same numbers.
function stressLayout(ids, edges) {
  const order = [...ids].sort(byText), n = order.length, at = new Map(order.map((id, i) => [id, i]));
  const next = order.map(() => new Set());
  for (const [a, b] of edges) { const i = at.get(a), j = at.get(b); if (i !== undefined && j !== undefined && i !== j) { next[i].add(j); next[j].add(i); } }
  const adjacency = next.map(s => [...s]);
  const p = new Float64Array(n * 3), f = new Float64Array(n * 3);
  order.forEach((id, i) => { const h = hash32(id); for (let k = 0; k < 3; k++) p[i * 3 + k] = (((h >>> (k * 8)) & 255) / 255 - .5) * 44; });
  const pairs = n * (n - 1) / 2, target = new Float32Array(pairs), weight = new Float32Array(pairs);
  const hops = new Int32Array(n), queue = new Int32Array(n);
  for (let i = 0, k = 0; i < n; i++) { // one breadth-first search per concept
    hops.fill(-1); hops[i] = 0; queue[0] = i;
    for (let head = 0, tail = 1; head < tail; head++) for (const j of adjacency[queue[head]]) if (hops[j] < 0) { hops[j] = hops[queue[head]] + 1; queue[tail++] = j; }
    for (let j = i + 1; j < n; j++, k++) { const d = Math.min(hops[j], 6); target[k] = d < 0 ? 65 : 11 + 9 * (d - 1); weight[k] = d < 0 ? .009 : 1 / (d * d); }
  }
  // The pull per step shrinks with the number of concepts; without that a subject of 600 concepts never settles.
  const gain = Math.min(.055, 6 / Math.max(1, n));
  for (let step = 0; step < 360; step++) {
    f.fill(0);
    for (let i = 0, k = 0; i < n; i++) for (let j = i + 1; j < n; j++, k++) {
      const x = p[j * 3] - p[i * 3], y = p[j * 3 + 1] - p[i * 3 + 1], z = p[j * 3 + 2] - p[i * 3 + 2];
      const len = Math.sqrt(x * x + y * y + z * z) || .001, s = (len - target[k]) * weight[k] * gain / len;
      f[i * 3] += x * s; f[i * 3 + 1] += y * s; f[i * 3 + 2] += z * s; f[j * 3] -= x * s; f[j * 3 + 1] -= y * s; f[j * 3 + 2] -= z * s;
    }
    for (let i = 0; i < n * 3; i++) p[i] += Math.max(-1, Math.min(1, f[i] - p[i] * .002));
  }
  // No two bodies (radius 1.25) may touch, however large the subject grows.
  for (let round = 0, moved = true; round < 300 && moved; round++) { moved = false;
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
      let x = p[j * 3] - p[i * 3]; const y = p[j * 3 + 1] - p[i * 3 + 1], z = p[j * 3 + 2] - p[i * 3 + 2];
      if (x * x + y * y + z * z >= 9) continue;
      if (x === 0 && y === 0 && z === 0) x = .01;
      const len = Math.sqrt(x * x + y * y + z * z), s = (3.02 - len) / len / 2; moved = true;
      p[i * 3] -= x * s; p[i * 3 + 1] -= y * s; p[i * 3 + 2] -= z * s; p[j * 3] += x * s; p[j * 3 + 1] += y * s; p[j * 3 + 2] += z * s;
    }
  }
  const centre = [0, 1, 2].map(k => { let s = 0; for (let i = 0; i < n; i++) s += p[i * 3 + k]; return s / (n || 1); });
  return new Map(order.map((id, i) => [id, [0, 1, 2].map(k => p[i * 3 + k] - centre[k])]));
}

// Subjects sit on a wide, shallow field: strongly linked subjects closer, and no two nebulae overlap when seen
// from the first camera position (which looks along z).
function overviewLayout(subjects, links) {
  const n = subjects.length, p = subjects.map((s, i) => { const row = i % 2 ? 1 : -1; return [(i - (n - 1) / 2) * 9, row * 15 + ((hash32(s.id) & 255) / 255 - .5) * 10, ((hash32(s.id) >>> 8 & 255) / 255 - .5) * 16]; });
  const strength = new Map(links.map(([a, b, c]) => [a + ':' + b, c / Math.sqrt(subjects[a].n * subjects[b].n)]));
  const top = Math.max(1e-9, ...strength.values());
  for (let step = 0; step < 600; step++) {
    const f = p.map(() => [0, 0]);
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
      const s = (strength.get(i + ':' + j) || 0) / top, room = subjects[i].r + subjects[j].r;
      const x = p[j][0] - p[i][0], y = (p[j][1] - p[i][1]) * 1.6, len = Math.sqrt(x * x + y * y) || .001;
      let pull = (len - (room + 9 + 48 * (1 - Math.sqrt(s)))) * (.004 + .02 * s);
      if (len < room + 9) pull = (len - room - 9) * .25;
      const fx = x / len * pull, fy = y / len * pull;
      f[i][0] += fx; f[i][1] += fy; f[j][0] -= fx; f[j][1] -= fy;
    }
    p.forEach((q, i) => { q[0] += Math.max(-2, Math.min(2, f[i][0] - q[0] * .004)); q[1] += Math.max(-2, Math.min(2, f[i][1] - q[1] * .012)); });
  }
  // Last word to the picture: push apart whatever still touches, clouds and names. A name stands on the middle of its
  // cloud and is left out when it would cover another one, so two middles need NAME_W beside or NAME_H above each other
  // (the widest name in two lines, at the scale of a 1280 px window).
  const NAME_W = 30, NAME_H = 14;
  for (let round = 0; round < 1200; round++) for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
    const x = p[j][0] - p[i][0], y = p[j][1] - p[i][1], len = Math.sqrt(x * x + y * y) || .001, miss = subjects[i].r + subjects[j].r + 7 - len;
    if (miss > 0) for (const [q, sign] of [[p[i], -1], [p[j], 1]]) { q[0] += sign * x / len * miss * .5; q[1] += sign * y / len * miss * .5; }
    const dx = p[j][0] - p[i][0], dy = p[j][1] - p[i][1], mx = NAME_W - Math.abs(dx), my = NAME_H - Math.abs(dy);
    if (mx > 0 && my > 0) { const k = mx < my ? 0 : 1, by = (k ? my : mx) * .5 * ((k ? dy : dx) < 0 ? -1 : 1); p[i][k] -= by; p[j][k] += by; }
  }
  const mid = [0, 1].map(k => (Math.min(...p.map(q => q[k])) + Math.max(...p.map(q => q[k]))) / 2);
  return p.map(q => [q[0] - mid[0], q[1] - mid[1], q[2]].map(round));
}

// pageOf(path) → {zh, en} title of a live page, or null.
function buildGalaxy({ groups, types, nodes, edges, trails, detailHashes, pageOf }) {
  const typeIds = Object.keys(types), typeIndex = new Map(typeIds.map((t, i) => [t, i]));
  const used = groups.filter(g => nodes.some(n => n.group === g.id));
  const groupIndex = new Map(used.map((g, i) => [g.id, i])), byId = new Map(nodes.map(n => [n.id, n]));
  const files = new Map(), put = (name, value) => files.set(name, JSON.stringify(value) + '\n');
  const pagePath = n => { const m = /^\.\.\/([^?#]+\/)(?:[?#]|$)/.exec(n.source || ''); return m && pageOf(m[1]) ? m[1] : null; };
  const pairCount = new Map(), subjects = [];
  for (const e of edges) {
    const a = groupIndex.get(byId.get(e.from).group), b = groupIndex.get(byId.get(e.to).group);
    if (a !== b) { const k = Math.min(a, b) + ':' + Math.max(a, b); pairCount.set(k, (pairCount.get(k) || 0) + 1); }
  }
  for (const g of used) {
    const own = nodes.filter(n => n.group === g.id), local = new Map(own.map((n, i) => [n.id, i]));
    const inside = edges.filter(e => local.has(e.from) && local.has(e.to));
    const place = stressLayout(own.map(n => n.id), inside.map(e => [e.from, e.to]));
    const pages = new Map();
    for (const n of own) { const path = pagePath(n); if (path) pages.set(path, (pages.get(path) || 0) + 1); }
    const pageList = [...pages].sort((a, b) => byText(a[0], b[0])), pageAt = new Map(pageList.map(([path], i) => [path, i]));
    const out = {};
    // [own concept index, other concept id, relation type, 1 when the relation starts here, zh title, en title]
    for (const e of edges) {
      const from = local.has(e.from), to = local.has(e.to);
      if (from === to) continue;
      const other = byId.get(from ? e.to : e.from);
      (out[other.group] = out[other.group] || []).push([local.get(from ? e.from : e.to), other.id, typeIndex.get(e.type), from ? 1 : 0, other.title.zh, other.title.en]);
    }
    // nodes: [id, zh title, en title, x, y, z, page index or -1, place on that page (or the whole source link)]
    put(g.id, {
      id: g.id,
      nodes: own.map(n => [n.id, n.title.zh, n.title.en, ...place.get(n.id).map(round), ...(pageAt.has(pagePath(n)) ? [pageAt.get(pagePath(n)), n.source.slice(3 + pagePath(n).length)] : [-1, n.source])]),
      edges: inside.map(e => [local.get(e.from), local.get(e.to), typeIndex.get(e.type)]),
      out,
      pages: pageList.map(([path, count]) => [path, pageOf(path).zh, pageOf(path).en, count]),
    });
    subjects.push({ id: g.id, label: { zh: g.label.zh, en: g.label.en }, n: own.length, e: inside.length, pages: pages.size, r: round(1.55 * Math.cbrt(own.length)) });
  }
  const links = [...pairCount].map(([k, c]) => [...k.split(':').map(Number), c]).sort((a, b) => b[2] - a[2] || a[0] - b[0] || a[1] - b[1]);
  overviewLayout(subjects, links).forEach((p, i) => { subjects[i].p = p; });
  const global = new Map(); let count = 0;
  const grouped = used.map(g => nodes.filter(n => n.group === g.id));
  for (const own of grouped) for (const n of own) global.set(n.id, count++);
  put('map', { ids: grouped.map(own => own.map(n => n.id).join(' ')), edges: edges.map(e => global.get(e.from).toString(36) + ' ' + global.get(e.to).toString(36)).join(' ') });
  // An alias that a title already contains finds nothing new.
  const extra = n => { const title = (n.title.zh + '\n' + n.title.en).toLowerCase(); return [...new Set([...(n.aliases?.zh || []), ...(n.aliases?.en || [])])].filter(a => !title.includes(a.toLowerCase())).join('\n'); };
  put('search', grouped.map(own => own.map(n => [n.id, n.title.zh, n.title.en, extra(n)])));
  const sha = text => crypto.createHash('sha1').update(text).digest('hex').slice(0, 10);
  const signal = trails.find(t => t.id === 'signal' && Array.isArray(t.stationTasks));
  put('overview', {
    counts: { nodes: nodes.length, edges: edges.length }, types, words: WORDS, subjects, links,
    files: Object.fromEntries([...files].map(([name, text]) => [name, sha(text)])),
    details: Object.fromEntries(Object.entries(detailHashes).filter(([k]) => /\.(nodes|edges)$/.test(k))),
    signal: signal ? { title: signal.title, nodes: signal.stationTasks.map(t => t.node).filter(id => signal.nodes.includes(id)) } : null,
  });
  return { files, sha };
}
module.exports = { buildGalaxy, stressLayout, overviewLayout };

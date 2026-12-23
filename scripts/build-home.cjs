#!/usr/bin/env node
/* Home page generator (specs/home.md). Pure Node, deterministic: same inputs, byte-identical outputs.

   Inputs:  pages.config.js            categories and live pages (tiles, covers)
            atlas/data.js              the merged concept graph the atlas shows (written by build-atlas-data.cjs)
            leetcode/problems.config.js  LeetCode lesson count
            thumbs/zh/*.jpg, thumbs/en/*.jpg, thumbs/covers.json (optional)
   Outputs: home-map.svg               the hero picture: one dot per concept, one cluster per domain,
                                       cross-domain relations as faint curves. No text, so one file for both languages.
            home-data.js               window.KNOWLEDGE_HOME = { map, family, thumbs, covers, leetcode }
            index.html                 only the ?v= cache keys of the two files above

   node scripts/build-home.cjs           write both files
   node scripts/build-home.cjs --check   exit 1 (and list what is stale) when the outputs differ from what it would write */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');

const ROOT = path.resolve(__dirname, '..');
const W = 1600, H = 900, MARGIN = 60;
const DOT_R = 3.2, DOT_STEP = 8.6, MIN_CLUSTER_R = 22, GLOW_SCALE = 1.55;
const SVG_BUDGET = 150000;
// Colour = family of a domain (specs/home.md "Colour"). A category not listed here is drawn in --dim.
const FAMILY = {
  math: 'cyan', probability: 'cyan', signal: 'cyan',
  physics: 'green', chemistry: 'green', earth: 'green', biology: 'green', food: 'green', health: 'green',
  computing: 'violet', tech: 'violet', engineering: 'violet', leetcode: 'violet',
  economics: 'amber', investment: 'amber', society: 'amber', psychology: 'amber', language: 'amber', arts: 'amber',
  childhood: 'amber', history: 'amber', philosophy: 'amber',
};
const COLOR = { cyan: '#67d7f9', green: '#4ade80', violet: '#b29cff', amber: '#f5b04c', dim: '#93a5bd' };
// Hubs (the atlases, the LeetCode hub) have no figure of their own: never a cover, never in Latest.
const HUB = p => p.category === 'leetcode' || /(^|\/)atlas\/$/.test(p.path || '');
// Tiles: categories other than these, with at least TILE_MIN live pages, by count, at most TILE_MAX.
const NOT_DOMAINS = new Set(['leetcode', 'demos']);
const TILE_MIN = 5, TILE_MAX = 12;

const read = rel => fs.readFileSync(path.join(ROOT, rel), 'utf8');
function runWindow(rel) {
  const win = {};
  vm.runInNewContext(read(rel), { window: win, console }, { filename: rel });
  return win;
}
const r1 = x => Math.round(x * 10) / 10;
const fmt = x => String(r1(x));

/* ---------- inputs ---------- */
function loadInputs() {
  const cfg = runWindow('pages.config.js');
  const atlas = runWindow('atlas/data.js').ATLAS;
  if (!atlas || !Array.isArray(atlas.nodes) || !Array.isArray(atlas.edges)) throw new Error('atlas/data.js: window.ATLAS.nodes/edges missing');
  let leetcode = 0;
  try { leetcode = (runWindow('leetcode/problems.config.js').LEETCODE_PROBLEMS || []).length; } catch (_) { leetcode = 0; }
  const thumbs = {};
  for (const lang of ['zh', 'en']) {
    const dir = path.join(ROOT, 'thumbs', lang);
    thumbs[lang] = fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => /\.jpg$/.test(f)).map(f => f.slice(0, -4)).sort() : [];
  }
  let covers = {};
  const coversFile = path.join(ROOT, 'thumbs', 'covers.json');
  if (fs.existsSync(coversFile)) covers = JSON.parse(fs.readFileSync(coversFile, 'utf8'));
  return { cfg, atlas, leetcode, thumbs, covers };
}

/* ---------- clusters ---------- */
function clusterOf(atlas, pageCat) {
  const cat = {};
  for (const n of atlas.nodes) {
    const ls = n.lessons || [];
    const l = ls.find(x => x.primary) || ls[0];
    cat[n.id] = l ? (l.category || pageCat[l.slug] || null) : null;
  }
  // A concept with no lesson: the domain it has the most relations with; none → neutral cluster.
  for (const n of atlas.nodes) {
    if (cat[n.id]) continue;
    const votes = {};
    for (const e of atlas.edges) {
      const other = e.from === n.id ? e.to : e.to === n.id ? e.from : null;
      if (other && cat[other]) votes[cat[other]] = (votes[cat[other]] || 0) + 1;
    }
    const best = Object.keys(votes).sort((a, b) => votes[b] - votes[a] || (a < b ? -1 : 1))[0];
    cat[n.id] = best || '_other';
  }
  return cat;
}

/* ---------- domain layout: fixed-iteration force layout, no randomness ---------- */
function layout(ids, size, weight) {
  const n = ids.length;
  const R = ids.map(id => Math.max(MIN_CLUSTER_R, DOT_STEP * Math.sqrt(size[id])));
  // Start on an ellipse in sorted-id order.
  const P = ids.map((id, i) => {
    const a = 2 * Math.PI * i / n;
    return [W / 2 + 520 * Math.cos(a), H / 2 + 280 * Math.sin(a)];
  });
  const maxW = Math.max(1, ...Object.values(weight));
  for (let it = 0; it < 900; it++) {
    const cool = 1 - it / 900;
    const F = ids.map(() => [0, 0]);
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
      const dx = P[j][0] - P[i][0], dy = P[j][1] - P[i][1];
      const d = Math.max(1, Math.hypot(dx, dy)), ux = dx / d, uy = dy / d;
      const want = R[i] + R[j] + 34;
      // collision / spacing
      let f = 0;
      if (d < want) f -= (want - d) * 0.5;
      // mild long-range repulsion keeps unrelated clusters apart
      f -= 9000 / (d * d);
      // springs along shared relations
      const w = weight[ids[i] + '|' + ids[j]] || 0;
      if (w) f += 0.012 * (w / maxW + 0.15) * Math.max(0, d - want);
      F[i][0] += f * ux; F[i][1] += f * uy;
      F[j][0] -= f * ux; F[j][1] -= f * uy;
    }
    for (let i = 0; i < n; i++) {
      // gravity, weaker on x so the picture spreads to 16:9; big clusters pulled harder, so they sit near the
      // middle and small ones orbit them
      const mass = R[i] / MIN_CLUSTER_R;
      F[i][0] += (W / 2 - P[i][0]) * 0.003 * mass;
      F[i][1] += (H / 2 - P[i][1]) * 0.009 * mass;
      const step = Math.min(30, Math.hypot(F[i][0], F[i][1])) * cool;
      const len = Math.hypot(F[i][0], F[i][1]) || 1;
      P[i][0] += F[i][0] / len * step; P[i][1] += F[i][1] / len * step;
    }
  }
  // Scale centres (not radii) so the circles fill the canvas inside the margin.
  const minX = Math.min(...P.map((p, i) => p[0] - R[i])), maxX = Math.max(...P.map((p, i) => p[0] + R[i]));
  const minY = Math.min(...P.map((p, i) => p[1] - R[i])), maxY = Math.max(...P.map((p, i) => p[1] + R[i]));
  const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
  // Solve per axis: half-extent of centres s*(c - cx) + R ≤ (W/2 - MARGIN).
  const fit = (axis, half) => {
    let s = Infinity;
    P.forEach((p, i) => { const d = Math.abs(p[axis] - (axis ? cy : cx)); if (d > 1e-6) s = Math.min(s, (half - R[i]) / d); });
    return Number.isFinite(s) ? s : 1;
  };
  let sx = fit(0, W / 2 - MARGIN), sy = fit(1, H / 2 - MARGIN);
  // Never squeeze clusters into each other.
  sx = Math.max(1, sx); sy = Math.max(1, sy);
  const out = {};
  ids.forEach((id, i) => { out[id] = { x: W / 2 + (P[i][0] - cx) * sx, y: H / 2 + (P[i][1] - cy) * sy, r: R[i] }; });
  // If stretching pushed a circle past the margin (it cannot shrink), shrink the whole picture uniformly.
  const over = Math.max(1,
    ...ids.map(id => (Math.abs(out[id].x - W / 2) + out[id].r) / (W / 2 - MARGIN)),
    ...ids.map(id => (Math.abs(out[id].y - H / 2) + out[id].r) / (H / 2 - MARGIN)));
  if (over > 1) for (const id of ids) { const o = out[id]; o.x = W / 2 + (o.x - W / 2) / over; o.y = H / 2 + (o.y - H / 2) / over; o.r /= over; o.k = 1 / over; }
  return out;
}

/* ---------- labels: percentage anchors, nudged so no two overlap at 680 px ---------- */
function textWidth(s, px) {
  let w = 0;
  for (const ch of s) w += /[⺀-鿿＀-￯]/.test(ch) ? px : /[A-Z&]/.test(ch) ? px * 0.66 : px * 0.55;
  return w;
}
function labelAnchors(tileIds, pos, names) {
  const SCALE = 680 / W, PX = 12, LH = 18;
  const boxes = [];
  const out = [];
  for (const id of tileIds) {
    const p = pos[id];
    if (!p) continue;
    const w = Math.max(textWidth(names[id].zh, PX), textWidth(names[id].en, PX)) + 8;
    let x = p.x * SCALE, y = p.y * SCALE;
    // Clamp inside the picture.
    x = Math.min(680 - w / 2 - 4, Math.max(w / 2 + 4, x));
    y = Math.min(383 - LH / 2 - 2, Math.max(LH / 2 + 2, y));
    const tries = [0, 1, -1, 2, -2, 3, -3, 4, -4, 5, -5];
    let placed = null;
    for (const k of tries) {
      const yy = Math.min(383 - LH / 2 - 2, Math.max(LH / 2 + 2, y + k * LH));
      const b = { l: x - w / 2, r: x + w / 2, t: yy - LH / 2, b: yy + LH / 2 };
      if (!boxes.some(o => b.l < o.r && b.r > o.l && b.t < o.b && b.b > o.t)) { placed = { x, y: yy, b }; break; }
    }
    if (!placed) { const b = { l: x - w / 2, r: x + w / 2, t: y - LH / 2, b: y + LH / 2 }; placed = { x, y, b }; }
    boxes.push(placed.b);
    out.push({ id, x: r1(placed.x / 680 * 100), y: r1(placed.y / 383 * 100) });
  }
  return out;
}

/* ---------- build ---------- */
function build() {
  const { cfg, atlas, leetcode, thumbs, covers: coverOverrides } = loadInputs();
  const categories = cfg.KNOWLEDGE_CATEGORIES || [];
  const regOrder = Object.fromEntries(categories.map((c, i) => [c.id, i]));
  const all = (cfg.KNOWLEDGE_PAGES || []);
  const live = all.filter(p => p.status === 'live');
  const pageCat = Object.fromEntries(all.map(p => [p.slug, p.category]));
  const cat = clusterOf(atlas, pageCat);

  // Cluster sizes and cross-domain weights.
  const size = {};
  for (const n of atlas.nodes) size[cat[n.id]] = (size[cat[n.id]] || 0) + 1;
  const ids = Object.keys(size).sort();
  const weight = {};
  const cross = [];
  for (const e of atlas.edges) {
    const a = cat[e.from], b = cat[e.to];
    if (!a || !b || a === b) continue;
    const k = a < b ? a + '|' + b : b + '|' + a;
    weight[k] = (weight[k] || 0) + 1;
    cross.push(e);
  }
  const pos = layout(ids, size, weight);

  // Dots: sunflower spiral in sorted-id order inside each cluster.
  const dot = {};
  const members = {};
  for (const n of atlas.nodes.slice().sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0))) (members[cat[n.id]] = members[cat[n.id]] || []).push(n.id);
  const GOLDEN = Math.PI * (3 - Math.sqrt(5));
  for (const id of ids) {
    const c = pos[id], k = c.k || 1;
    const step = DOT_STEP * k;
    members[id].forEach((nid, i) => {
      const rr = step * Math.sqrt(i + 0.5), a = i * GOLDEN;
      dot[nid] = [c.x + rr * Math.cos(a), c.y + rr * Math.sin(a)];
    });
  }
  const fam = id => FAMILY[id] || 'dim';

  // Lines: cross-domain only, quadratic curve bowed toward the canvas centre. Every k-th if over budget.
  const linePaths = k => {
    const byFam = {};
    cross.forEach((e, i) => {
      if (i % k) return;
      const a = dot[e.from], b = dot[e.to];
      const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
      const qx = mx + (W / 2 - mx) * 0.35, qy = my + (H / 2 - my) * 0.35;
      (byFam[fam(cat[e.from])] = byFam[fam(cat[e.from])] || []).push('M' + fmt(a[0]) + ' ' + fmt(a[1]) + 'Q' + fmt(qx) + ' ' + fmt(qy) + ' ' + fmt(b[0]) + ' ' + fmt(b[1]));
    });
    return Object.keys(byFam).sort().map(f => '<path stroke="' + COLOR[f] + '" d="' + byFam[f].join('') + '"/>').join('\n');
  };
  const families = [...new Set(ids.map(fam))].sort();
  const defs = families.map(f => '<radialGradient id="g-' + f + '"><stop offset="0" stop-color="' + COLOR[f] + '" stop-opacity="1"/><stop offset="1" stop-color="' + COLOR[f] + '" stop-opacity="0"/></radialGradient>').join('');
  const glows = ids.map(id => '<circle cx="' + fmt(pos[id].x) + '" cy="' + fmt(pos[id].y) + '" r="' + fmt(pos[id].r * GLOW_SCALE) + '" fill="url(#g-' + fam(id) + ')"/>').join('');
  const dotsSvg = families.map(f => {
    const cs = ids.filter(id => fam(id) === f).flatMap(id => members[id].map(nid => '<circle cx="' + fmt(dot[nid][0]) + '" cy="' + fmt(dot[nid][1]) + '" r="' + DOT_R + '"/>'));
    return '<g fill="' + COLOR[f] + '">' + cs.join('') + '</g>';
  }).join('\n');
  let svg, k = 1;
  do {
    svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '">\n' +
      '<!-- GENERATED by scripts/build-home.cjs from atlas/data.js and pages.config.js; do not hand-edit. ' +
      atlas.nodes.length + ' concepts, ' + atlas.edges.length + ' relations, ' + cross.length + ' cross-domain' + (k > 1 ? ' (every ' + k + 'th drawn)' : '') + '. -->\n' +
      '<defs>' + defs + '</defs>\n' +
      '<g opacity="0.10">' + glows + '</g>\n' +
      '<g fill="none" stroke-width="1" opacity="0.16">\n' + linePaths(k) + '\n</g>\n' +
      '<g opacity="0.85">\n' + dotsSvg + '\n</g>\n</svg>\n';
    k++;
  } while (Buffer.byteLength(svg) > SVG_BUDGET && k < 20);

  // Tiles (same rule as the page script, so labels match).
  const count = {};
  for (const p of live) count[p.category] = (count[p.category] || 0) + 1;
  const tileIds = categories.filter(c => !NOT_DOMAINS.has(c.id) && (count[c.id] || 0) >= TILE_MIN)
    .sort((a, b) => count[b.id] - count[a.id] || regOrder[a.id] - regOrder[b.id]).slice(0, TILE_MAX).map(c => c.id);
  const names = Object.fromEntries(categories.map(c => [c.id, { zh: typeof c.name === 'string' ? c.name : c.name.zh, en: typeof c.name === 'string' ? c.name : c.name.en }]));
  const labels = labelAnchors(tileIds, pos, names);

  // Covers: thumbs/covers.json when its page is live, not a hub and has a thumbnail in both languages; otherwise the
  // newest such page of the domain (created, ties: later registry position). Domains without one are left out (fallback panel).
  const has = { zh: new Set(thumbs.zh), en: new Set(thumbs.en) };
  const both = slug => has.zh.has(slug) && has.en.has(slug);
  const liveBySlug = Object.fromEntries(live.map(p => [p.slug, p]));
  const covers = {};
  for (const c of categories) {
    const pick = coverOverrides[c.id];
    const ok = s => s && liveBySlug[s] && liveBySlug[s].category === c.id && !HUB(liveBySlug[s]) && both(s);
    if (ok(pick)) { covers[c.id] = pick; continue; }
    const cands = live.map((p, i) => ({ p, i })).filter(x => x.p.category === c.id && !HUB(x.p) && both(x.p.slug))
      .sort((a, b) => (b.p.created || '').localeCompare(a.p.created || '') || b.i - a.i);
    if (cands.length) covers[c.id] = cands[0].p.slug;
  }

  const hash = crypto.createHash('sha1');
  for (const lang of ['zh', 'en']) for (const s of thumbs[lang]) { hash.update(lang + '/' + s + '\n'); hash.update(fs.readFileSync(path.join(ROOT, 'thumbs', lang, s + '.jpg'))); }
  const family = {};
  for (const id of Object.keys(FAMILY).sort()) family[id] = FAMILY[id];
  const data = {
    map: { concepts: atlas.nodes.length, relations: atlas.edges.length, labels },
    family,
    thumbs: { v: hash.digest('hex').slice(0, 10), zh: thumbs.zh, en: thumbs.en },
    covers,
    leetcode,
  };
  const js = '/* GENERATED by scripts/build-home.cjs from pages.config.js, atlas/data.js, leetcode/problems.config.js and thumbs/ — do not hand-edit.\n' +
    '   Read by index.html (home page). Re-run `node scripts/build-home.cjs` after registering a page or capturing thumbnails. */\n' +
    'window.KNOWLEDGE_HOME = ' + JSON.stringify(data) + ';\n';
  return { svg, js, stats: { concepts: atlas.nodes.length, relations: atlas.edges.length, cross: cross.length, clusters: ids.length, svgBytes: Buffer.byteLength(svg), lineEvery: k - 1, tiles: tileIds, covers } };
}

// index.html loads both files with a content-hash cache key (one line each, so a registration that bumps the
// pages.config.js key never conflicts with it).
function withKeys(html, svg, js) {
  const h = s => crypto.createHash('sha1').update(s).digest('hex').slice(0, 10);
  return html.replace(/(src="home-map\.svg\?v=)[^"]*"/, '$1' + h(svg) + '"').replace(/(src="home-data\.js\?v=)[^"]*"/, '$1' + h(js) + '"');
}

if (require.main === module) {
  const { svg, js, stats } = build();
  const outputs = [['home-map.svg', svg], ['home-data.js', js], ['index.html', withKeys(read('index.html'), svg, js)]];
  if (process.argv.includes('--check')) {
    const stale = outputs.filter(([f, s]) => !fs.existsSync(path.join(ROOT, f)) || fs.readFileSync(path.join(ROOT, f), 'utf8') !== s).map(([f]) => f);
    if (stale.length) { console.error('STALE: ' + stale.join(', ') + ' (run node scripts/build-home.cjs)'); process.exit(1); }
    console.log('PASS: home-map.svg (' + stats.svgBytes + ' bytes), home-data.js and their index.html cache keys are current; ' + stats.concepts + ' concepts, ' + stats.relations + ' relations');
  } else {
    for (const [f, s] of outputs) fs.writeFileSync(path.join(ROOT, f), s);
    console.log(JSON.stringify(stats));
  }
}
module.exports = { build, withKeys, FAMILY, HUB };

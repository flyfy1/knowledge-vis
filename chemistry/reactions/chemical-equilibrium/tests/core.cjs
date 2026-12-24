'use strict';
// node chemistry/reactions/chemical-equilibrium/tests/core.cjs : worked example 3, and how it differs from the step 3 lab
const assert = require('assert'), fs = require('fs'), path = require('path');
const near = (a, b, tol, m) => assert(Math.abs(a - b) <= tol, `${m}: ${a} should be ${b}`);
const faster = E => Math.exp(E * 1000 / 8.314 * (1 / 300 - 1 / 340)), share = K => K / (1 + K), K0 = 0.02 / 0.03;
near(faster(30), 4.12, .005, 'forward'); near(faster(20), 2.57, .005, 'reverse');
const K = K0 * faster(30) / faster(20); near(K, 1.07, .005, 'K at 340 K'); near(share(K0), .40, 1e-9, 'share at 300 K'); near(share(K), .52, .005, 'share at 340 K');
const src = fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8'), c = k => +src.match(new RegExp('\\b' + k + ':([.\\d]+)'))[1];
const warm = share(c('pForward') * (1 + c('tempForward')) / (c('pReverse') * (1 + c('tempReverse'))));
near(warm, .471, .001, 'step 3, Warm'); assert(warm < share(K), 'step 3 moves less far than example 3, as the text says');
// labs.js: Q against K, and the measured balance
const L = require('../labs.js');
{ const a = L.push(L.start(), 'A'); near(a.q1, .55, .005, 'Q after adding 30 A'); near(a.end.a, 162, .5, 'A'); near(a.end.b, 108, .5, 'B'); const b = L.push(L.start(), 'B'); assert(b.q1 > L.K0 && b.path.every((q, i) => !i || q <= b.path[i - 1] + 1e-12) && a.path.every((q, i) => !i || q >= a.path[i - 1] - 1e-12)); let s = L.start(); for (let i = 0; i < 28; i++) { const p = L.push(s, i % 3 ? 'A' : 'B'); assert(p.q1 > .4 && p.q1 < 1); s = p.end; near(L.Q(s), L.K0, .005, 'back at K'); } }
near(L.share(340), share(K), 1e-9, 'line'); for (let T = 260; T <= 340; T += 10) near(L.measure(T), L.share(T), .02, 'measured at ' + T);
console.log('chemical-equilibrium core: PASS');

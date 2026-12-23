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
console.log('chemical-equilibrium core: PASS');

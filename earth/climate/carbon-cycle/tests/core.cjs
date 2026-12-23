'use strict';
// node earth/climate/carbon-cycle/tests/core.cjs : the numbers quoted in the text, recomputed from the model
const assert = require('assert'), M = require('../app.js');
const near = (a, b, tol, m) => assert(Math.abs(a - b) <= tol, `${m}: ${a} should be ${b}`);
const last = M.simulate(M.constE(10), 100)[100];
near(M.toPpm(last.A), 498, 1, 'step 2, 10 GtC a year for 100 years');
near((last.A - 590) + (last.L - 2300) + (last.S - 900) + (last.D - 37000), 1000, 1e-6, 'carbon is conserved');
const p = M.pulseRun(100, 200);
p.slice(1).forEach(q => { near(q.sum, 1, 1e-9, 'marked atoms are conserved, year ' + q.t); assert(q.tag < q.ex, 'marked atoms leave faster than the excess, year ' + q.t); });
near(p[10].tag, .17, .01, 'marked atoms at year 10'); near(p[10].ex, .66, .01, 'excess at year 10');
near(p[100].tag, .06, .005, 'marked atoms at year 100'); near(p[100].ex, .33, .005, 'excess at year 100');
const h = M.holdRun(450, 200);
near(h.held, 72, 1, '450 ppm reached'); near(h.at(0), 6.2, .05, 'allowed at once'); near(h.at(50), 3.2, .05, 'after 50 years'); near(h.at(200), 2.4, .05, 'after 200 years');
console.log('carbon-cycle core: PASS');

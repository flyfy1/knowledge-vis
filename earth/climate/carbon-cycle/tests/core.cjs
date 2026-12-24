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
// residence times: this page's flows, and the pre-industrial ones of IPCC AR5 WG1 figure 6.1 (GPP 108.9, sea uptake 60, deep-ocean outflow 101)
near(M.P.A0 / (M.P.phot + M.P.ocUp), 2.8, .05, 'air, page'); near(M.P.D0 / M.P.ds, 617, 1, 'deep ocean, page');
near(589 / (108.9 + 60), 3.5, .05, 'air, AR5'); near(37100 / 101, 370, 5, 'deep ocean, AR5');
// the two labs on limits and targets
near(M.sinks(10, .15).a, (last.A - 590) / 1000, 1e-9, 'usual model'); assert(M.sinks(1, .15).a < .2 && M.sinks(15, .15).a > M.sinks(10, .15).a && M.sinks(10, 0).a > M.sinks(10, .15).a && M.sinks(10, .6).a < M.sinks(10, .15).a);
for (let r = 1; r <= 15; r++) for (let b = 0; b <= .601; b += .05) { const s = M.sinks(r, b); near(s.a + s.l + s.o, 1, 1e-9, 'shares'); assert(s.a > 0 && s.l > -1e-9 && s.o > 0); }
for (let q = 350; q <= 600; q += 10) { const g = M.holdRun(q, 200); assert(g.held > 0 && g.held + 200 <= 400, 'on the chart'); for (let y = 1; y <= 200; y++) assert(g.at(y) < g.at(y - 1) + 1e-9 && g.at(y) > 0, 'always falling'); }
console.log('carbon-cycle core: PASS');

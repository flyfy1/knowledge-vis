'use strict';
// Model tests for "How Does Radar Work?". Run: node signal/systems/how-radar-works/tests/models.cjs
const path = require('path'), D = path.join(__dirname, '..'), M = require(path.join(D, 'models.js')), Q = require(path.join(D, 'data.js'));
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const near = (a, b, d, m) => ok(Math.abs(a - b) <= d, `${m}: ${a} is not ${b} ± ${d}`);

// ch1: clock, against the US National Weather Service's figures (1.57 µs, about 1,300 a second, "just over 7 seconds" an hour)
near(M.range(1e-6), 150, 0.2, 'one microsecond'); near(M.delay(1e5) * 1e6, 667, 0.5, '100 km'); near(1.57e-6 * 1300 * 3600, 7.35, 0.02, 'sending per hour');
near(1 / (1.57e-6 * 1300), 490, 1, 'one five-hundredth of the time');
// ch2: MIT Lincoln Laboratory worked example: 1.3 dB per pulse at 111 km, 14.5 dB for 21 pulses
near(M.dB(M.snr1()), 1.3, 0.05, 'one pulse'); near(M.dB(21 * M.snr1()), 14.5, 0.1, '21 pulses');
near(M.echo({ km: 60 }).s / M.echo({ km: 120 }).s, 16, 1e-6, 'fourth power'); near(M.echo({ km: 60, rain: true }).s / M.echo({ km: 120, rain: true }).s, 4, 1e-6, 'second power');
near(M.echo({ times: 16 }).reach / M.echo({}).reach, 2, 1e-6, 'sixteen times the power'); near(M.echo({ km: 50 }).s, M.echo({ km: 50, rain: true }).s, 1e-6, 'lines meet at 50 km'); near(M.echo({ km: M.echo({}).reach }).s, M.NEED, 1e-6, 'reach');
// ch3: textbook point (13.2 dB, 1e-6 gives about 0.9), and the drawn rounds against the formula
near(M.pd(M.un(13.2), 1e-6), 0.9, 0.01, 'detection');
for (const n of [16, 64, 128]) { let hit = 0, any = 0; const N = 1500; for (let s = 1; s <= N; s++) { const q = M.listen({ n, db: -8, pfa: 1e-3, seed: s }); hit += q.hit; any += q.wrong > 0; } const q = M.listen({ n, db: -8, pfa: 1e-3, seed: 1 }); near(hit / N, q.p, 0.045, `found, ${n} pulses`); near(any / N, q.falseAll, 0.035, `false alarms, ${n} pulses`); }
ok(M.listen({ n: 64, db: -8, pfa: 1e-4, seed: 5 }).out.join() === M.listen({ n: 64, db: -8, pfa: 1e-4, seed: 5 }).out.join(), 'same seed, same round');
// ch4: c τ / 2 and c / 2B; first side lobe of a flat sweep -13.3 dB
near(M.resolve('short', 1e6), 149.9, 0.1, 'short'); near(M.resolve('long', 1e6), 1499, 1, 'long'); near(M.resolve('sweep', 5e6), 29.98, 0.05, '5 MHz');
let lobe = 0; for (let x = 34; x < 80; x += 0.1) lobe = Math.max(lobe, M.envelope('sweep', x, 5e6)); near(20 * Math.log10(lobe), -13.4, 0.4, 'first side lobe');
near(M.split('short', 1e6, 150), 0.707, 0.02, 'plain pulses at the limit'); near(M.split('sweep', 5e6, 30), 0.9, 0.03, 'sweep at the limit');
// ch5: National Weather Service: 320/s 467 km and 29 km/h, 1,300/s 116 km and 114 km/h; constant product
const a = M.fold({ prf: 320 }), b = M.fold({ prf: 1300 }); near(a.rmax, 467, 3, 'far'); near(a.vmax * 3.6, 29, 1, 'slow'); near(b.rmax, 116, 1.5, 'near'); near(b.vmax * 3.6, 114, 4, 'fast');
near(a.rmax * a.vmax, b.rmax * b.vmax, 1e-6, 'constant product'); near(a.rmax * 1e3 * a.vmax, M.CL * 0.1 / 8, 1, 'c λ / 8');
for (let v = -50; v <= 50; v++) for (const prf of [300, 1300, 2400]) { const q = M.fold({ prf, v, km: 200 }); ok(Math.abs(q.v) <= q.vmax + 1e-9 && q.r >= 0 && q.r <= q.rmax + 1e-9 && q.fastOk === (Math.abs(q.v - v) < 1e-9) && q.farOk === (Math.abs(q.r - 200) < 1e-9), `folding at ${v}, ${prf}`); }
// ch6: National Weather Service table (30, 40, 50, 60 dBZ: 3, 12, 47, 205 mm/h); one drop of 2 mm = 64 of 1 mm
for (const [z, r, d] of [[30, 3, 0.4], [40, 12, 0.6], [50, 47, 2], [60, 205, 2]]) near(M.rain(z, 'mp'), r, d, `${z} dBZ`);
near(Math.pow(2, 6), 64, 0, 'sixth power'); near(M.rain(50, 'conv') / M.rain(40, 'conv'), 5.18, 0.01, '10 dB of melting snow');
// beam: heights published for 0.5 degrees, distances read as nautical miles
for (const [nm, ft, d] of [[20, 1300, 40], [98, 11600, 100], [100, 12000, 120]]) near(M.beam(nm * 1.852) * 3280.84, ft, d, `beam at ${nm}`);
// the radar centre's own height table (WSR-88D, tilt 0.48 degrees, 60 km): 739.7 m; the page says about 25 m apart
near(739.7 - 1000 * M.beam(60, 0.48), 25, 3, 'height table at 60 km');
// ch7: Texas Instruments: 3.75 cm, v = λ / 4Tc
near(100 * M.CL / (2 * M.CAR.B), 3.75, 0.01, 'car resolution'); near(M.tone(50) / 1e6, 33.36, 0.02, 'difference tone'); near(M.carV, M.carLam / (4 * 40e-6), 1e-9, 'car speed limit');
// ch8: wavelength 5.55 cm; real data
near(M.S1.lam * 100, 5.55, 0.01, 'C-band'); const G = M.decode(Q); ok(G.length === Q.nx * Q.ny, 'grid');
const got = [...G].filter(v => v !== Q.none); near(got.length / G.length, 0.964, 0.002, 'share with data'); near(Math.max(...got), 691, 1, 'largest'); near(Math.min(...got), -493, 1, 'smallest');
near(M.walk(Q, G, 60).mm, 623, 1, 'walk to the rings'); ok(M.walk(Q, G, 66).none, 'gap'); ok(M.walk(Q, G, 90).gap && !M.walk(Q, G, 90).none, 'across');
near((690 - 58) / 10, M.walk(Q, G, 60).mm / 10, 1.5, 'UC San Diego, nearest points at both ends of the walk, mm: 58 and 690');
near(Q.nx * M.kmx(Q), 81.3, 0.3, 'width'); near(Q.ny * M.kmy(Q), 77.8, 0.3, 'height');
if (fails.length) { console.error(fails.map(f => 'FAIL ' + f).join('\n')); console.log(`${checks - fails.length}/${checks} model checks passed`); process.exit(1); }
console.log(`${checks}/${checks} model checks passed`);

// Run with: node tests/science.test.js
const a = require('node:assert/strict'), S = require('../js/science.js'), near = (x, y, e = 1e-6) => a.ok(Math.abs(x - y) < e, `${x} is not ${y}`);
for (let i = 1; i < 15; i++) near(S.particles(2, i) / S.particles(2, i - 1), .1);
a.ok(S.particles(2, 0) > 1e20 && S.particles(2, 0) < 3e20); a.ok(S.particles(2, 14) > 1e6);
for (let i = 1; i < 15; i++) a.ok(S.colour(i)[1] >= S.colour(i - 1)[1]);
a.deepEqual(S.colour(14), S.WATER); a.equal(S.colourName(2), 'Pink'); a.deepEqual(S.sci(9.96e5), ['1.0', 6]);
near(S.capacity(100), 36); near(S.capacity(10), 3.6); near(S.dissolved(45, 100), 36); a.equal(S.dissolved(20, 100), 20);
a.ok(S.rise(36) < S.crystalMl(36)); a.equal(S.ions(1), 12); a.equal(S.ions(.5), 6);
a.equal(S.ions(.97), 11); a.equal(S.ions(.01), 1); a.equal(S.ions(0), 0);
const f = S.waterField(), d = (p, q) => Math.hypot(p.x - q.x, p.y - q.y); a.equal(f.water.length, 51); a.equal(new Set(f.sites).size, 12);
// salt places never touch each other, and every place in the packed picture is either water or a salt place
for (const s of f.sites) { for (const t of f.sites) if (s !== t) a.ok(d(s, t) > S.FIELD.P * 1.5, 'two salt places touch'); for (const m of f.water) a.ok(d(s, m) > S.FIELD.P * .99); }
console.log('All science checks passed');

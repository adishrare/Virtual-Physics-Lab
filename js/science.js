/* The numbers behind the experiments. No drawing here, so tests/science.test.js can check it in Node. */
(function (root) {
  const S = {};
  // --- Potassium permanganate dilution (class 6, experiment 1) ---
  S.MAX_BEAKERS = 15; S.BEAKER_ML = 100; S.TRANSFER_ML = 10; S.WATER_ML = 90;
  S.CRYSTAL_MG = 25;                       // one small crystal, about 25 mg
  const KMNO4 = 158.03, AVOGADRO = 6.022e23;
  S.letter = i => String.fromCharCode(65 + i);
  S.dilution = i => 10 ** i;               // each beaker is ten times weaker than the one before
  S.particles = (crystals, i) => crystals * S.CRYSTAL_MG / 1000 / KMNO4 * AVOGADRO / S.dilution(i);
  S.WATER = [236, 246, 253];
  const ANCHOR = [[74, 10, 107], [123, 31, 162], [190, 80, 178], [232, 160, 222], [246, 220, 242], [248, 236, 248], [236, 246, 253]];
  S.colour = (i, crystals = 2) => {
    const x = Math.min(6, Math.max(0, i - Math.log10(crystals / 2))), lo = Math.min(5, Math.floor(x));
    const fade = Math.min(1, Math.max(0, 6.8 - i) / .8);
    return ANCHOR[lo].map((c, k) => { const v = c + (ANCHOR[lo + 1][k] - c) * (x - lo); return Math.round(S.WATER[k] + (v - S.WATER[k]) * fade); });
  };
  S.colourName = (i, crystals = 2) => {
    const x = i - Math.log10(crystals / 2);
    return x < .4 ? 'Deep purple' : x < 1.4 ? 'Purple' : x < 2.4 ? 'Pink' : x < 3.4 ? 'Light pink' : x < 4.6 ? 'Very light pink' : x < 5.6 ? 'Faint pink' : 'Too faint to see';
  };
  S.sci = n => { let e = Math.floor(Math.log10(n)), m = n / 10 ** e; if (Math.round(m * 10) >= 100) { m /= 10; e++; } return [m.toFixed(1), e]; };
  // --- Salt in water (class 6, experiment 2) ---
  S.WATER_CHOICES = [10, 50, 100]; S.SCOOPS = [1, 2, 5, 10]; S.MAX_SALT = 120;
  S.capacity = ml => .36 * ml;             // about 36 g of NaCl in 100 ml at room temperature
  S.dissolved = (g, ml) => Math.min(g, S.capacity(ml));
  S.rise = g => g / 58.44 * 17;            // dissolved salt adds about 17 ml per mole
  S.crystalMl = g => g / 2.165;            // the room the same salt takes as solid crystals
  S.filled = (g, ml) => Math.min(1, g / S.capacity(ml));
  S.IONS = 12;
  /* 12 only when the water is really saturated, so a full picture always means "no more salt". */
  S.ions = f => f >= 1 - 1e-9 ? S.IONS : f <= 0 ? 0 : Math.min(S.IONS - 1, Math.max(1, Math.round(f * S.IONS)));
  /* Closely packed picture: 63 places, 51 with a water molecule and 12 empty ones that salt can fill.
     That is close to the real ratio in saturated salt water (about 9 water molecules for each Na and Cl pair).
     Neighbours touch, so once the 12 places are filled there is no other space of that size. */
  S.FIELD = { W: 400, H: 269.4, P: 400 / 9, R: 200 / 9 };
  S.waterField = () => {
    let a = 2026;
    const rand = () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const P = S.FIELD.P, cells = [];
    for (let r = 0; r < 7; r++) for (let c = 0; c < 9; c++) cells.push({ x: P * (c + (r % 2 ? 1 : .5)), y: P * .866 * (r + .5), edge: r % 2 === 1 && c === 8 });
    // [row, column] in the order they fill: chlorine, sodium, chlorine, sodium...
    const sites = [[3, 4], [5, 5], [2, 2], [0, 1], [0, 7], [2, 6], [6, 0], [5, 2], [4, 7], [6, 8], [0, 4], [3, 0]].map(([r, c]) => cells[r * 9 + c]);
    return { water: cells.filter(p => !sites.includes(p)).map(p => ({ ...p, rot: rand() * 6.283, ph: rand() * 6.283 })), sites };
  };
  root.S = S;
  if (typeof module !== 'undefined') module.exports = S;
})(typeof window === 'undefined' ? globalThis : window);

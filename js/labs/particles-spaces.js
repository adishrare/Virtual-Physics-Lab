{
const still = () => matchMedia('(prefers-reduced-motion:reduce)').matches, f1 = v => String(Math.round(v * 10) / 10);
const F = S.waterField();
const ZOOM = [['Our eyes', '1×', 'With our eyes, salty water looks smooth and clear. We cannot see any salt in it.'], ['Microscope', '1 000×', 'Even a school microscope shows only a smooth liquid. The particles are far too small for it.'], ['Particle view', '100 000 000×', '']];
const px = ml => 140 * ml / 150;
/* One water molecule, drawn to fill its own round place. */
const H2O = [[-11, 7.5, 8.6, '#fff', '#7f93a3'], [11, 7.5, 8.6, '#fff', '#7f93a3'], [0, -3.6, 18, '#e5484d', '#a82a30']];
const NA = ['Na⁺', '#7a27a8', 19.5], CL = ['Cl⁻', '#0f7a4f', 21.2];
/* Draws the particle picture. ions = how far each salt particle has arrived (0 to 1). */
function field(c, z, ions, gaps, t) {
  const { W, H, R } = S.FIELD, k = c.canvas.width / W, s = z <= 1 ? .1 : 10 ** (z - 2);
  c.setTransform(k, 0, 0, k, 0, 0); c.fillStyle = '#b8e4f9'; c.fillRect(0, 0, W, H);
  if (z <= 1.02) return;
  const al = Math.min(1, (z - 1) * 1.6), dot = (x, y, r, f, b) => { c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = f; c.fill(); if (b) { c.strokeStyle = b; c.stroke(); } };
  c.globalAlpha = al; c.fillStyle = '#7fc4e6'; c.fillRect(0, 0, W, H);
  const m = Math.ceil((1 / s - 1) / 2);
  for (let a = -m; a <= m; a++) for (let b = -m; b <= m; b++) {
    c.setTransform(k * s, 0, 0, k * s, k * (W / 2 * (1 - s) + a * W * s), k * (H / 2 * (1 - s) + b * H * s)); c.lineWidth = 1;
    F.water.forEach(p => { const r = p.rot + .22 * Math.sin(t * 1.4 + p.ph), C = Math.cos(r), N = Math.sin(r), j = .5 * Math.sin(t * 2 + p.ph);
      for (const x of p.edge ? [p.x, p.x - W] : [p.x]) { dot(x + j, p.y, R - .3, '#cfeefb'); H2O.forEach(q => dot(x + j + q[0] * C - q[1] * N, p.y + q[0] * N + q[1] * C, q[2], q[3], q[4])); } });
    F.sites.forEach((p, i) => { const g = ions[i] || 0;
      if (g < 1) { dot(p.x, p.y, R - .3, gaps ? '#ffd23f' : '#1d5f86'); if (gaps) { c.setLineDash([5, 4]); c.lineWidth = 2; dot(p.x, p.y, R - 2, 'transparent', '#6b4a00'); c.setLineDash([]); c.lineWidth = 1; } }
      if (g > 0) { const q = i % 2 ? NA : CL, y = p.y - 150 * (1 - g) ** 2; c.globalAlpha = al * Math.min(1, g * 3); dot(p.x, y, R - .3, q[1]); dot(p.x, y, q[2], q[1], '#fff'); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '700 14px system-ui'; c.fillText(q[0], p.x, y + 5); c.globalAlpha = al; } });
  }
  c.globalAlpha = 1;
}
/* Solid salt: sodium and chlorine packed in neat rows. */
const crystal = () => `<svg viewBox="0 0 400 62" aria-hidden="true">${[0, 1, 2].flatMap(r => Array.from({ length: 20 }, (_, i) => `<circle cx="${10 + i * 20}" cy="${11 + r * 20}" r="${(i + r) % 2 ? 9 : 10.4}" fill="${(i + r) % 2 ? NA[1] : CL[1]}" stroke="#fff"/>`)).join('')}</svg>`;
VL.labs['particles-spaces'] = {
  aim: 'To see that the particles of water have empty spaces between them, and that salt particles can fit into those spaces.',
  picture: () => `<svg viewBox="0 58 400 187" aria-hidden="true"><path d="M0 0H400V270H0z" fill="#7fc4e6"/>${F.water.flatMap(p => (p.edge ? [p.x, p.x - 400] : [p.x]).map(x => `<g transform="translate(${x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${Math.round(p.rot * 57)})"><circle r="22" fill="#cfeefb"/>${H2O.map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="${q[2]}" fill="${q[3]}" stroke="${q[4]}"/>`).join('')}</g>`)).join('')}${F.sites.map((p, i) => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="21.5" fill="${i > 7 ? '#1d5f86' : i % 2 ? NA[1] : CL[1]}"/>`).join('')}</svg>`,
  needs: ['Common salt', 'Beaker with ml marks', 'Water: 10, 50 or 100 ml', 'Spoon and a weighing scale'],
  html: `<p class="note" id="note" role="status"></p><div class="cols half"><div>
<svg id="stage" viewBox="0 -34 260 250" style="max-height:340px" role="img" aria-label="A beaker of water with a salt shaker">
<defs><clipPath id="glass"><path d="M50 30H150L145 176Q145 182 139 182H61Q55 182 55 176z"/></clipPath></defs>
<path d="M10 188H250" stroke="#9a7450" stroke-width="9"/><path d="M50 30H150L145 176Q145 182 139 182H61Q55 182 55 176z" fill="#fff" opacity=".5"/>
<g clip-path="url(#glass)"><rect id="liq" x="40" width="120" height="190" fill="#49b6e8" style="transition:y 1s"/><path id="pile" fill="#fff" stroke="#93a6b3" stroke-width="1.5"/><g id="grains"></g></g>
<path d="M50 30L55 176Q55 182 61 182H139Q145 182 145 176L150 30M44 30H156" fill="none" stroke="#4d6472" stroke-width="3.5" stroke-linecap="round"/>
<g stroke="#4d6472" stroke-width="1.6"><path d="M130 ${180 - px(50)}H147M130 ${180 - px(100)}H148M130 ${180 - px(150)}H149"/></g><g font-size="12" font-weight="600" fill="currentColor"><text x="156" y="${184 - px(50)}">50 ml</text><text x="156" y="${184 - px(100)}">100 ml</text><text x="156" y="${184 - px(150)}">150 ml</text><text id="stx" x="4">start</text></g>
<path id="stl" stroke="#d1451d" stroke-width="2" stroke-dasharray="4 3"/>
<g id="shaker" style="transform-box:fill-box;transform-origin:center;transition:transform .45s"><rect x="205" y="-2" width="32" height="38" rx="6" fill="#5a1178"/><rect x="208" y="-11" width="26" height="11" rx="4" fill="#c9d2d8"/><path d="M212 12H230V26H212z" fill="#fff"/><text x="221" y="23" text-anchor="middle" font-size="8" font-weight="700" fill="#5a1178">Salt</text></g></svg>
<p class="lab-l">Water in the beaker</p><div class="row" id="ml">${S.WATER_CHOICES.map(v => `<button data-v="${v}">${v} ml</button>`).join('')}</div>
<p class="lab-l">Salt in one spoon</p><div class="row" id="sc">${S.SCOOPS.map(v => `<button data-v="${v}">${v} g</button>`).join('')}</div>
<div class="row"><button class="go" id="add"></button><button id="undo">Take out last spoon</button><button id="again">Start again</button></div></div>
<div><canvas id="cv" role="img"></canvas><div id="left" hidden style="margin-top:8px">${crystal()}<p style="margin:4px 0 0"><b>Salt left at the bottom.</b> There is no space for these particles, so they stay together as a solid crystal.</p></div>
<div class="row" id="zm" style="margin:10px 0">${ZOOM.map((z, i) => `<button data-i="${i}">${z[0]}</button>`).join('')}<button id="gaps">Highlight empty spaces</button></div>
<p style="min-height:6.2em"><b id="times"></b> <span id="ztxt"></span></p>
<div class="key">${[['#e5484d', 'Oxygen in water'], ['#fff', 'Hydrogen in water'], ['#7a27a8', 'Sodium, from salt'], ['#0f7a4f', 'Chlorine, from salt']].map(k => `<span><i class="sw" style="background:${k[0]}"></i>${k[1]}</span>`).join('')}</div>
<p class="lab-l" style="margin-top:14px">Room left for salt</p><div class="meter"><i id="mt"></i></div><p id="mtx"></p></div></div>`,
  tableTitle: 'Observation table',
  table: `<table><thead><tr><th>Water</th><th>Salt added</th><th>Dissolved</th><th>At the bottom</th><th>New level</th></tr></thead><tbody id="obs"></tbody></table>
<div class="row" style="margin-top:12px"><button id="clr">Clear the table</button></div><p id="where" class="big"></p>`,
  learn: 'The particles of matter have spaces between them. When salt dissolves, its particles spread into the spaces between the water particles.',
  quiz: [
    ['Salt disappears when you stir it into water. Where does it go?', ['It turns into water', 'Its particles spread between the water particles', 'It flies into the air'], 1, 'The salt is still there. That is why the water tastes salty.'],
    ['You dissolve 20 g of salt in 100 ml of water. What does the water level do?', ['Rises less than the salt’s own size', 'Rises by the full size of the salt', 'Falls'], 0, 'The salt crystals would fill about 9 ml, but the level rises by only about 6 ml.'],
    ['You keep adding salt to 100 ml of water. What happens after about 36 g?', ['All of it still dissolves', 'The extra salt stays at the bottom'], 1, 'The water is now saturated. It cannot dissolve any more salt.']],
  teacher: ['Let students try 10, 50 and 100 ml. The table keeps every reading, so they can find that more water takes more salt.', 'The picture is a model: the sizes are not to scale. It shows 51 water molecules and 12 spaces, close to the real mix in saturated salt water, which has about 9 water molecules for each pair of salt particles.', 'If a student asks about the thin slits: there is always a little space between particles, but these slits are too small for a salt particle.', '“The spaces are full” is a simple way to explain saturation for this class. Real water molecules keep moving, and the spaces are not fixed. The real limit comes from the pull between salt and water particles, which students meet in higher classes.'],
  mount() {
    const $ = i => document.getElementById(i), c = $('cv').getContext('2d'), START = 'Choose the water and the spoon size, then add salt. Press Particle view to look inside the water.';
    let ml = 100, sp = 5, spoons = [], pour = false, zs = 0, z = 0, gaps = false, ions = Array(S.IONS).fill(0), rows = [], timer = 0, raf = 0, last = 0, t = 0;
    const added = () => spoons.reduce((a, b) => a + b, 0), say = x => $('note').textContent = x;
    const size = () => { const w = $('cv').clientWidth * Math.min(2, devicePixelRatio || 1); $('cv').width = w; $('cv').height = w * S.FIELD.H / S.FIELD.W; paint(); };
    const paint = () => field(c, z, ions, gaps, t);
    function ui() {
      const g = added(), d = S.dissolved(g, ml), ex = g - d, fl = S.filled(g, ml), n = S.ions(fl), lv = ml + S.rise(d), h = ex > .01 ? Math.min(34, 7 + ex * 1.3) : 0;
      const press = (id, k, v) => document.querySelectorAll(`#${id} button[data-${k}]`).forEach(b => b.setAttribute('aria-pressed', +b.dataset[k] == v));
      press('ml', 'v', ml); press('sc', 'v', sp); press('zm', 'i', zs);
      document.querySelectorAll('#ml button').forEach(b => b.disabled = (g > 0 || pour) && +b.dataset.v != ml);
      $('add').textContent = `Add ${sp} g of salt`; $('add').disabled = pour || g + sp > S.MAX_SALT; $('undo').disabled = pour || !g;
      $('gaps').setAttribute('aria-pressed', gaps && n < S.IONS); $('times').textContent = ZOOM[zs][1]; $('ztxt').textContent = zs < 2 ? ZOOM[zs][2] : n == 0 ? 'Water is made of tiny H₂O molecules. In this picture there are 12 empty spaces between them, where salt particles can fit.' : n < S.IONS ? `Salt particles have filled ${n} of the 12 spaces. ${S.IONS - n} ${n == 11 ? 'space is' : 'spaces are'} still empty, so more salt can dissolve.` : 'All 12 spaces are filled. Only thin slits are left between the particles, and a salt particle is too big for them. So no more salt can dissolve.';
      $('gaps').disabled = n == S.IONS; $('gaps').textContent = n == S.IONS ? 'No empty spaces left' : 'Highlight empty spaces'; $('left').hidden = !(zs == 2 && ex > .01);
      $('liq').setAttribute('y', 180 - px(lv)); const y0 = 180 - px(ml); $('stl').setAttribute('d', `M36 ${y0}H128`); $('stx').setAttribute('y', y0 + 4);
      $('pile').setAttribute('d', h ? `M52 183Q75 ${183 - h} 100 ${181 - h}Q125 ${183 - h} 148 183z` : '');
      $('shaker').style.transform = pour ? 'translate(-122px,-10px) rotate(-165deg)' : '';
      $('grains').innerHTML = pour ? `<g class="pour">${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${84 + i * 4.5}" y="32" width="4.5" height="4.5" fill="#fff" stroke="#7f93a3" style="transform-box:fill-box;animation-delay:${i * .11}s"/>`).join('')}</g>` : '';
      $('mt').style.width = fl * 100 + '%'; $('mtx').innerHTML = `<b>${Math.round(fl * 100)}% used.</b> ${fl >= 1 ? 'The water is saturated: it can take no more salt.' : `${ml} ml of water can take about ${f1(S.capacity(ml))} g of salt.`}`;
      $('cv').setAttribute('aria-label', zs < 2 ? 'Smooth blue water, no particles visible' : `Closely packed water molecules. ${n} of the 12 spaces between them hold a salt particle`);
      $('obs').innerHTML = rows.length ? rows.map((r, i) => `<tr class="${i == rows.length - 1 ? 'on' : ''}"><td>${r[0]} ml</td>${r.slice(1, 4).map(v => `<td>${f1(v)} g</td>`).join('')}<td>${f1(r[4])} ml</td></tr>`).join('') : '<tr><td colspan="5">Add salt to fill in the first row.</td></tr>';
      $('clr').disabled = !rows.length;
      $('where').textContent = d ? `As crystals, ${f1(d)} g of salt would fill about ${f1(S.crystalMl(d))} ml. In the water, the level rose by only about ${f1(S.rise(d))} ml.` : '';
      if (still()) { ions = ions.map((_, i) => +(i < n)); z = zs; paint(); }
    }
    function tick(now) { const dt = Math.min(.05, (now - last) / 1000); last = now; if (!still()) { t += dt; z += Math.max(-dt * 1.1, Math.min(dt * 1.1, zs - z)); const n = S.ions(S.filled(added(), ml)); ions = ions.map((v, i) => i < n ? (i && ions[i - 1] < .15 ? v : Math.min(1, v + dt * .9)) : Math.max(0, v - dt * 2)); if (z > 1 || zs > 1) paint(); } raf = requestAnimationFrame(tick); }
    $('add').onclick = () => { pour = true; say(`Pouring ${sp} g of salt into the water…`); ui();
      timer = setTimeout(() => { const was = added(), d0 = S.dissolved(was, ml); spoons.push(sp); pour = false; const g = added(), d = S.dissolved(g, ml); rows.push([ml, g, d, g - d, ml + S.rise(d)]); ui();
        say(g - d < .01 ? `All ${sp} g dissolved, and the salt cannot be seen. The level rose only a little. ${zs < 2 ? 'Press Particle view to find the salt.' : 'Look for the salt particles in the spaces.'}` : d - d0 < .01 ? `The water is saturated. This ${sp} g stays at the bottom.` : `Saturated! Only ${f1(d - d0)} g of this spoon could dissolve. The other ${f1(g - d)} g stays at the bottom.`); }, still() ? 0 : 1500); };
    $('undo').onclick = () => { spoons.pop(); rows.pop(); ui(); say('The last spoon was taken out.'); };
    $('again').onclick = () => { clearTimeout(timer); pour = false; spoons = []; ui(); say('Clean water again. Your earlier readings are still in the table, so try a different amount of water.'); };
    $('clr').onclick = () => { rows = []; ui(); };
    $('ml').onclick = e => { const b = e.target.closest('button'); if (b) { ml = +b.dataset.v; ui(); } };
    $('sc').onclick = e => { const b = e.target.closest('button'); if (b) { sp = +b.dataset.v; ui(); } };
    $('zm').onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.id == 'gaps') { gaps = !gaps; if (gaps) zs = 2; } else zs = +b.dataset.i; ui(); };
    const ro = new ResizeObserver(size); ro.observe($('cv')); say(START); ui(); raf = requestAnimationFrame(n => { last = n; tick(n); });
    return () => { cancelAnimationFrame(raf); clearTimeout(timer); ro.disconnect(); };
  }
};
}

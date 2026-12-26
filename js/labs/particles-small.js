{
const rgb = c => `rgb(${c.join()})`, mixc = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
const ease = t => (t = Math.min(1, Math.max(0, t)), t * t * (3 - 2 * t)), seg = (t, a, b) => ease((t - a) / (b - a));
const still = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
const GLASS = 'M8 0L16 178Q17 190 28 190H142Q153 190 154 178L162 0';
const beaker = id => `<g id="${id}"><ellipse cx="85" cy="194" rx="82" ry="7" fill="#000" opacity=".16"/><path d="${GLASS}Z" fill="#fff" opacity=".45"/>
<g clip-path="url(#glass)"><rect class="liq" x="0" width="170" height="190"/><g class="in"></g><ellipse class="top" cx="85" rx="80" ry="6" fill="#fff" opacity=".35"/></g>
<path d="M24 14L31 170" stroke="#fff" stroke-width="7" opacity=".55" stroke-linecap="round"/>
<path d="${GLASS}" fill="none" stroke="#4d6472" stroke-width="4"/><path d="M0 0H170" stroke="#4d6472" stroke-width="5" stroke-linecap="round"/>
<g stroke="#4d6472" stroke-width="2"><path d="M136 38H153M138 74H152M140 110H150M142 146H150"/></g>
<text class="nm" x="85" y="226" text-anchor="middle" font-size="24" font-weight="700" fill="currentColor"></text></g>`;
const mini = c => `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M6 10L8 34Q8 37 12 37H28Q32 37 32 34L34 10z" fill="${rgb(c)}"/><path d="M5 4L8 34Q8 37 12 37H28Q32 37 32 34L35 4M3 4H37" fill="none" stroke="#6d8490" stroke-width="2.5"/></svg>`;

VL.labs['particles-small'] = {
  aim: 'To see that a tiny crystal is made of a huge number of very, very small particles.',
  picture: () => `<svg viewBox="0 0 320 150" aria-hidden="true">${[0, 1, 2, 3, 4].map(i => `<g transform="translate(${14 + i * 60} 42)"><path d="M4 18L8 82Q9 88 14 88H40Q45 88 46 82L50 18z" fill="${rgb(S.colour(i))}"/><path d="M2 0L8 82Q9 88 14 88H40Q45 88 46 82L52 0M-2 0H56" fill="none" stroke="#6d8490" stroke-width="3"/></g>`).join('')}</svg>`,
  needs: ['Potassium permanganate, 2 or 3 small crystals', '100 ml beakers, up to 15', 'Dropper or pipette for 10 ml', 'Clean water'],
  html: `<div class="cols"><div>
<svg id="stage" viewBox="0 0 560 330" role="img" aria-label="Two beakers and a pipette"><defs><clipPath id="glass"><path d="${GLASS}Z"/></clipPath></defs>
<path d="M0 292H560" stroke="#9a7450" stroke-width="10"/><g id="slide">${beaker('bl')}${beaker('br')}</g>
<g id="pip"><path d="M-9 -150H9V-20L3 0H-3L-9 -20z" fill="#fff" opacity=".75"/><clipPath id="pc"><path d="M-9 -150H9V-20L3 0H-3L-9 -20z"/></clipPath><rect id="pl" clip-path="url(#pc)" x="-9" width="18" height="150"/><path d="M-9 -150H9V-20L3 0H-3L-9 -20z" fill="none" stroke="#4d6472" stroke-width="2.5"/><path d="M-11 -150Q-16 -190 0 -192Q16 -190 11 -150z" fill="#e2553f"/><text x="22" y="-128" font-size="21" font-weight="700" fill="currentColor">10 ml</text></g>
</svg></div>
<div><p class="note" id="note" role="status"></p>
<div id="crb"><p class="lab-l">Crystals to add</p><div class="row" id="cr"><button data-n="2">2 crystals</button><button data-n="3">3 crystals</button></div></div>
<div class="row"><button class="go" id="act"></button></div>
<div class="row"><button id="undo">Remove last beaker</button><button id="again">Start again</button></div></div></div>
<p class="lab-l" style="margin-top:6px">Your beakers <span class="small">(tap one to find it in the table)</span></p><div class="minis" id="minis"></div>`,
  tableTitle: 'Observation table',
  table: `<table><thead><tr><th>Beaker</th><th>Times weaker</th><th>Colour</th><th>Particles in 100 ml</th></tr></thead><tbody id="obs"></tbody></table>
<p class="small" style="margin-top:10px">Particle numbers are estimates for crystals of about 25 mg each. On screen the colour lasts for more beakers than it would in a real laboratory, so that you can follow it.</p>`,
  learn: 'The particles of matter are very small. A few crystals hold so many of them that they can colour a very large amount of water.',
  quiz: [
    ['You move from beaker B to beaker C. How many particles does C have?', ['The same as B', 'Ten times fewer than B', 'None'], 1, 'Only 10 ml out of 100 ml is carried over, so one tenth of the particles go into C.'],
    ['The last beaker looks like plain water. Is the potassium permanganate gone?', ['Yes, it is all gone', 'No, some particles are still there'], 1, 'There are too few particles to see the colour, but millions of them are still in the water.'],
    ['Why can one small crystal colour so much water?', ['It has a huge number of tiny particles', 'It grows bigger in water'], 0, 'The crystal breaks up into a huge number of tiny particles, which spread through the water.']],
  teacher: ['Ask the class to guess how many beakers will still look coloured before you start.', 'In a real beaker, the pink is usually gone to the eye after about 3 or 4 tenfold dilutions. The screen shows a slower fade.', 'If you do it for real: potassium permanganate stains skin and clothes and is a strong oxidiser. A teacher should handle the crystals, with gloves and eye protection.'],
  mount() {
    const $ = i => document.getElementById(i), L = [70, 96], R = [320, 96];
    let n = 2, stage = 0, count = 1, sel = 0, busy = false, raf = 0, dead = false;
    const put = (id, x, name, col, ml, inside = '') => { const g = $(id), y = 190 - 1.68 * ml; g.setAttribute('transform', `translate(${x} ${L[1]})`); g.querySelector('.liq').setAttribute('y', y); g.querySelector('.liq').setAttribute('fill', rgb(col)); g.querySelector('.top').setAttribute('cy', y); g.querySelector('.nm').textContent = name; g.querySelector('.in').innerHTML = inside; };
    const pip = (x, y, fill, col, o = 1) => { $('pip').setAttribute('transform', `translate(${x} ${y})`); $('pip').style.opacity = o; $('pl').setAttribute('y', -110 * fill); $('pl').setAttribute('fill', rgb(col)); };
    const col = i => i || stage == 2 ? S.colour(i, n) : S.WATER;
    const run = (ms, f, end) => { busy = true; ui(); if (still()) { f(1); busy = false; end(); return; } const t0 = performance.now(); const go = now => { if (dead) return; const t = Math.min(1, (now - t0) / ms); f(t); if (t < 1) raf = requestAnimationFrame(go); else { busy = false; end(); } }; raf = requestAnimationFrame(go); };
    function rest() {
      if (count == 1) { put('bl', L[0], 'Beaker A', col(0), 100); put('br', R[0], 'Water, 90 ml', S.WATER, 90); }
      else { put('bl', L[0], 'Beaker ' + S.letter(count - 2), col(count - 2), 90); put('br', R[0], 'Beaker ' + S.letter(count - 1), col(count - 1), 100); }
      pip(280, 190, 0, S.WATER, 1);
    }
    function ui() {
      const full = count >= S.MAX_BEAKERS;
      $('act').disabled = busy || full;
      $('act').textContent = stage == 0 ? `Add ${n} crystals to beaker A` : full ? 'All 15 beakers are used' : stage == 1 ? 'Dissolving…' : `Make beaker ${S.letter(count)}`;
      document.querySelectorAll('#cr button').forEach(b => { b.setAttribute('aria-pressed', +b.dataset.n == n); b.disabled = stage > 0; });
      $('undo').disabled = busy || count < 2; $('crb').hidden = stage > 0;
      $('minis').innerHTML = Array.from({ length: count }, (_, i) => `<button data-i="${i}" aria-pressed="${i == sel}" aria-label="Beaker ${S.letter(i)}, ${stage == 2 ? S.colourName(i, n) : 'plain water'}">${mini(col(i))}${S.letter(i)}</button>`).join('');
      $('obs').innerHTML = stage < 2 ? '<tr><td colspan="4">Add the crystals to fill in the first row.</td></tr>' : Array.from({ length: count }, (_, i) => { const [m, e] = S.sci(S.particles(n, i)); return `<tr class="${i == sel ? 'on' : ''}"><td>${S.letter(i)}</td><td>${i == 0 ? 'Not diluted' : i < 4 ? S.dilution(i).toLocaleString('en-IN') : `10<sup>${i}</sup>`}</td><td><i class="sw" style="background:${rgb(col(i))}"></i>${S.colourName(i, n)}</td><td>${m} × 10<sup>${e}</sup></td></tr>`; }).join('');
    }
    const say = t => $('note').textContent = t;
    const START = 'Beaker A holds 100 ml of water. Choose 2 or 3 crystals and add them.';
    function crystals() {
      stage = 1; say('The crystals sink and start to dissolve. Look at the purple streaks.');
      run(4200, t => {
        const f = seg(t, 0, .22), d = seg(t, .25, 1), c = mixc(S.WATER, S.colour(0, n), seg(t, .35, 1));
        let g = '';
        for (let i = 0; i < n; i++) {
          const x = 85 + (i - (n - 1) / 2) * 30, y = -20 + 196 * f, s = 11 * (1 - seg(t, .3, .95));
          if (t > .22) g += [0, 1, 2].map(k => { const h = 150 * seg(t, .22 + k * .06, .85), w = 14 * Math.sin(i * 2 + k * 2.1); return `<path d="M${x} 178C${x + w} ${178 - h * .35} ${x - w * 1.6} ${178 - h * .7} ${x + w * 2} ${178 - h}" fill="none" stroke="${rgb(S.colour(0, n))}" stroke-width="${6 + 26 * d}" stroke-linecap="round" opacity="${.4 * (1 - seg(t, .75, 1))}"/>`; }).join('');
          g += `<rect x="${x - s / 2}" y="${y - s / 2}" width="${s}" height="${s}" fill="#2f0545" transform="rotate(${20 + i * 25} ${x} ${y})"/>`;
        }
        put('bl', L[0], 'Beaker A', c, 100, g);
      }, () => { stage = 2; rest(); ui(); say('The crystals have dissolved and the water is deep purple. Now carry 10 ml of it into 90 ml of clean water.'); });
    }
    function dilute() {
      const a = count - 1, b = count, first = count == 1, A = S.letter(a), B = S.letter(b), ca = col(a), cb = S.colour(b, n);
      say(`Taking 10 ml from beaker ${A} and mixing it with 90 ml of water…`);
      run(3400, t => {
        const m = first ? 1 : seg(t, 0, .16), up = seg(t, .3, .42), mv = seg(t, .4, .6), down = seg(t, .58, .68), sq = seg(t, .68, .82), dip = seg(t, .14, .24);
        const suck = seg(t, .24, .32), mix = seg(t, .72, 1);
        put('bl', R[0] + (L[0] - R[0]) * m, 'Beaker ' + A, ca, 100 - 10 * suck);
        const cloud = sq > 0 ? `<ellipse cx="85" cy="${40 + 70 * mix}" rx="${8 + 90 * mix}" ry="${12 + 90 * mix}" fill="${rgb(ca)}" opacity="${.5 * sq * (1 - mix)}"/>` : '';
        put('br', 600 + (R[0] - 600) * m, sq > .5 ? 'Beaker ' + B : 'Water, 90 ml', mixc(S.WATER, cb, mix), 90 + 10 * sq, cloud);
        pip(155 + 250 * mv + (1 - dip) * 125 * (mv ? 0 : 1), 170 + 40 * (dip - up + down * .4) - 85 * (up - down), suck - sq, ca);
      }, () => { count++; sel = b; rest(); ui(); const nm = S.colourName(b, n); say(nm == 'Too faint to see' ? `Beaker ${B} looks like plain water. But the table shows that many particles are still in it!` : `Beaker ${B} is ready. Its colour is ${nm.toLowerCase()}. It has ten times fewer particles than beaker ${A}.`); });
    }
    $('act').onclick = () => stage == 0 ? crystals() : dilute();
    $('cr').onclick = e => { const b = e.target.closest('button'); if (b) { n = +b.dataset.n; ui(); } };
    $('undo').onclick = () => { count--; sel = Math.min(sel, count - 1); rest(); ui(); say(`Beaker ${S.letter(count)} was removed.`); };
    $('again').onclick = () => { cancelAnimationFrame(raf); busy = false; stage = 0; count = 1; sel = 0; rest(); ui(); say(START); };
    $('minis').onclick = e => { const b = e.target.closest('button'); if (b) { sel = +b.dataset.i; ui(); document.querySelector(`#minis [data-i="${sel}"]`).focus(); } };
    rest(); ui(); say(START);
    return () => { dead = true; cancelAnimationFrame(raf); };
  }
};
}

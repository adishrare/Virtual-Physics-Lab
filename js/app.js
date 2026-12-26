{
const app = document.getElementById('app'); let stop = null;
const tag = e => `Class ${e.cls} · ${e.subject}`;
const of = e => VL.experiments.filter(x => x.cls == e.cls && x.unit == e.unit).length;
const panel = document.getElementById('panel'), menu = document.getElementById('menu'), shade = document.getElementById('shade');
/* Left panel: Lab for class > unit > experiments. */
panel.innerHTML = VL.classes.map(c => {
  const list = VL.experiments.filter(e => e.cls == c);
  return `<details data-c="${c}"><summary>Lab for class ${c}</summary>${[...new Set(list.map(e => e.unit))].map(u => `<h2><a href="#class-${c}">${u}</a></h2><ol>${list.filter(e => e.unit == u).map(e => `<li>${e.soon ? `<span><b>${e.no}</b><span>${e.title}<small>Coming soon</small></span></span>` : `<a href="#${e.id}"><b>${e.no}</b><span>${e.title}</span></a>`}</li>`).join('')}</ol>`).join('') || '<p>No experiments yet.</p>'}</details>`;
}).join('');
function drawer(on) { panel.classList.toggle('show', on); shade.hidden = !on; menu.setAttribute('aria-expanded', on); }
menu.onclick = () => drawer(!panel.classList.contains('show'));
shade.onclick = () => drawer(false);
panel.addEventListener('click', e => { if (e.target.closest('a')) drawer(false); });
addEventListener('keydown', e => { if (e.key == 'Escape' && panel.classList.contains('show')) { drawer(false); menu.focus(); } });
function mark(cls, id) {
  panel.querySelectorAll('details').forEach(d => { if (+d.dataset.c == cls) d.open = true; else if (id || !d.matches(':focus-within')) d.open = false; });
  panel.querySelectorAll('li a').forEach(a => a.hash == '#' + id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
}
function hero() {
  return `<svg viewBox="0 0 900 190" aria-hidden="true">${Array.from({ length: 7 }, (_, i) => `<g transform="translate(${20 + i * 126} 24)"><path d="M6 34L13 146Q14 156 24 156H80Q90 156 91 146L98 34z" fill="rgb(${S.colour(i)})"/><path d="M6 34H98" stroke="#fff" stroke-width="3" opacity=".6"/><path d="M4 0L13 146Q14 156 24 156H80Q90 156 91 146L100 0M-3 0H107" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M20 14L27 138" stroke="#fff" stroke-width="5" opacity=".35" stroke-linecap="round"/></g>`).join('')}<path d="M0 184H900" stroke="#ffd23f" stroke-width="12"/></svg>`;
}
function home(cls) {
  const list = VL.experiments.filter(e => e.cls == cls), units = [...new Set(list.map(e => e.unit))];
  app.innerHTML = `<section class="hero"><div class="in"><h1>Do the experiment yourself</h1><p>Choose your class, open an experiment, change the amounts and see what happens.</p>${hero()}</div></section>
<nav class="classes" aria-label="Choose a class"><div class="in">${VL.classes.map(c => `<a href="#class-${c}" ${c == cls ? 'aria-current="page"' : ''}><span><small>Class</small>${c}</span></a>`).join('')}</div></nav>
<section class="list"><div class="in"><h2 style="font-size:28px">Lab for class ${cls}</h2>
${list.length ? units.map(u => { const l = list.filter(e => e.unit == u); return `<p>${l[0].subject}: ${u}</p><ul class="exps">${l.map(e => `<li class="${e.soon ? 'soon' : ''}">${e.soon ? '' : `<div class="pic">${VL.labs[e.id].picture()}</div>`}<div class="txt"><span class="tag">${tag(e)} · Experiment ${e.no}</span><h3>${e.title}</h3>${e.soon ? '<b>Coming soon</b>' : `<p>${e.text}</p><a class="open" href="#${e.id}" aria-label="Open: ${e.title}">Open experiment</a>`}</div></li>`).join('')}</ul>`; }).join('') : `<div class="empty"><h3>No experiments for class ${cls} yet</h3><p style="margin:6px 0 0">They will appear here as they are added. <a href="#class-6">See the class 6 experiments</a>.</p></div>`}</div></section>`;
  document.title = 'Virtual Physics';
}
function experiment(e) {
  const l = VL.labs[e.id], li = a => a.map(x => `<li>${x}</li>`).join('');
  app.innerHTML = `<div class="in head"><a href="#class-${e.cls}">Lab for class ${e.cls}</a><br><span class="tag">For class ${e.cls} · ${e.unit} · Experiment ${e.no} of ${of(e)}</span><h1>${e.title}</h1><p><b>Aim:</b> ${l.aim}</p></div>
<section class="bench" aria-label="Experiment"><div class="in">${l.html}</div></section>
<div class="in"><section class="sec"><h2>${l.tableTitle}</h2>${l.table}</section></div>
<section class="learn"><div class="in"><h2>What we learn</h2><p class="big">${l.learn}</p></div></section>
<div class="in"><section class="sec quiz"><h2>Quick check</h2>${l.quiz.map(([q, o], i) => `<fieldset data-q="${i}"><legend>${i + 1}. ${q}</legend><div class="row">${o.map((x, k) => `<button data-k="${k}">${x}</button>`).join('')}</div><p role="status"></p></fieldset>`).join('')}</section>
<section><h2>What you need for the real experiment</h2><ul>${li(l.needs)}</ul></section>
<details><summary>Notes for the teacher</summary><ul>${li(l.teacher)}</ul></details></div>`;
  app.querySelector('.quiz').onclick = ev => { const b = ev.target.closest('button'); if (!b) return; const f = b.closest('fieldset'), q = l.quiz[f.dataset.q], ok = +b.dataset.k == q[2]; f.querySelectorAll('button').forEach(x => x.className = ''); b.className = ok ? 'yes' : 'no'; f.querySelector('p').textContent = (ok ? 'Correct. ' : 'Not quite. Try again after another look at the experiment. ') + (ok ? q[3] : ''); };
  document.title = e.title + ' | Virtual Physics'; stop = l.mount();
}
function route() {
  if (stop) { stop(); stop = null; }
  const h = location.hash.slice(1), e = VL.experiments.find(x => x.id == h && !x.soon), m = h.match(/^class-(\d+)$/);
  const cls = e ? e.cls : m && VL.classes.includes(+m[1]) ? +m[1] : 6;
  if (e) experiment(e); else home(cls);
  mark(cls, e ? e.id : '');
  if (e || !m) scrollTo(0, 0);
}
addEventListener('hashchange', route); route();
}

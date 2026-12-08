{
const $ = (s, r = document) => r.querySelector(s);
const g = 10;
const f = (n, d = 2) => (Math.round(n * 10 ** d) / 10 ** d).toString().replace('.', ',');
const probe = document.createElement('span'); probe.hidden = true; document.body.appendChild(probe);
const C = v => { probe.style.color = `var(${v})`; return getComputedStyle(probe).color; };
const pal = () => ({ bg: C('--bg'), ink: C('--ink'), mut: C('--mut'), line: C('--line'), blu: C('--blu'), red: C('--red'), grn: C('--grn'), tint: C('--tint'), paper: C('--paper') });
const fit = c => {
  const r = c.getBoundingClientRect(), d = window.devicePixelRatio || 1;
  const w = Math.max(1, Math.round(r.width * d)), h = Math.max(1, Math.round(r.height * d));
  if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
  const x = c.getContext('2d'); x.setTransform(d, 0, 0, d, 0, 0);
  return { x, W: r.width, H: r.height };
};
const rng = (id, label, min, max, step, val) => `<div class="rng"><label for="${id}">${label}<output id="${id}-o"></output></label><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}"></div>`;
const bindR = (id, unit, d, cb) => {
  const el = $('#' + id), o = $('#' + id + '-o');
  const up = () => { o.textContent = f(+el.value, d) + ' ' + unit; };
  el.addEventListener('input', () => { up(); cb && cb(); }); up(); return () => +el.value;
};
const circle = (x, cx, cy, r, fill, stroke, lw = 2.5) => { x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2); if (fill) { x.fillStyle = fill; x.fill(); } if (stroke) { x.strokeStyle = stroke; x.lineWidth = lw; x.stroke(); } };
const label = (x, s, px, py, col, size = 14, align = 'left', bg) => {
  x.font = `800 ${size}px Nunito, sans-serif`; x.textAlign = align; x.textBaseline = 'middle';
  if (bg) { x.lineWidth = 4; x.strokeStyle = bg; x.strokeText(s, px, py); }
  x.fillStyle = col; x.fillText(s, px, py);
};
const token = (x, cx, cy, r, fill, ch) => { circle(x, cx, cy, r, fill, '#111', 2.5); label(x, ch, cx, cy + 1, '#fff', r * 1.05, 'center'); };
const makeLoop = () => { let id = 0; return { run(fn) { cancelAnimationFrame(id); let last = performance.now(); const st = now => { const dt = Math.min(.05, (now - last) / 1000); last = now; fn(dt); id = requestAnimationFrame(st); }; id = requestAnimationFrame(st); }, stop() { cancelAnimationFrame(id); } }; };
window.PC = { $, f, fit, pal, rng, bindR, circle, label, token, makeLoop };

const shell = (canvas, title, about, body) => `<div class="lab panel"><div class="stage">${canvas}</div><div class="ctrl"><h3>${title}</h3><p>${about}</p>${body}</div></div>`;

const SIMS = [
/* ---------- 1. Meeting on the equator ---------- */
{ id: 'meet', name: 'Экватордағы кездесу',
  html: shell('<canvas id="mc"></canvas>', 'Экватордағы кездесу', 'Жарқыл (қызыл) мен Құйын (көк) экватор бойымен қарама-қарсы жүгіреді. Анимация 50 есе баяулатылған.',
    rng('mT1', 'Жарқылдың бір айналымы', .1, 1, .05, .3) + rng('mT2', 'Құйынның бір айналымы', .1, 1, .05, .2) +
    `<label class="rng" for="mmode"><b>Бастау нүктесі</b></label><select id="mmode"><option value="1">Бір нүктеден бастайды</option><option value="0.5">Экватордың қарама-қарсы нүктелерінен</option></select>
    <div class="row"><button class="btn r" id="mplay">Бастау</button><button class="btn g" id="mreset">Басынан</button></div>
    <div class="read"><div>Уақыт<b id="mt">0 с</b></div><div>Формула бойынша<b id="mtm">–</b></div></div><div class="res" id="mres">Бастау батырмасын бас.</div>`),
  init(loop) {
    let t = 0, run = false, met = [];
    const T1 = bindR('mT1', 'с', 2, reset), T2 = bindR('mT2', 'с', 2, reset);
    $('#mmode').addEventListener('change', reset);
    function per() { return 1 / (1 / T1() + 1 / T2()); }
    function first() { return +$('#mmode').value * per(); }
    function reset() { t = 0; run = false; met = []; $('#mplay').textContent = 'Бастау'; $('#mtm').textContent = f(first(), 3) + ' с'; $('#mres').textContent = 'Бастау батырмасын бас.'; }
    $('#mplay').onclick = () => { run = !run; $('#mplay').textContent = run ? 'Тоқтату' : 'Жалғастыру'; };
    $('#mreset').onclick = reset; reset();
    const cv = $('#mc');
    loop.run(dt => {
      if (run) {
        const next = first() + met.length * per();
        t += dt / 50;
        if (t >= next) { t = next; run = false; met.push(t); $('#mplay').textContent = 'Жалғастыру'; $('#mres').textContent = `Кездесті! ${met.length}-кездесу: t = ${f(t, 3)} с`; }
      }
      $('#mt').textContent = f(t, 3) + ' с';
      const { x, W, H } = fit(cv), p = pal(), cx = W / 2, cy = H / 2, R = Math.min(W, H) * .36, s0 = +$('#mmode').value;
      x.clearRect(0, 0, W, H);
      const gr = x.createRadialGradient(cx - R * .3, cy - R * .3, R * .1, cx, cy, R);
      gr.addColorStop(0, '#5fb6ff'); gr.addColorStop(1, '#173f9c');
      circle(x, cx, cy, R * .82, gr, '#111', 3);
      x.fillStyle = '#4caf50';
      [[-.3, -.25, .22, .14], [.25, .1, .18, .26], [-.1, .35, .14, .1], [.35, -.35, .12, .08]].forEach(([a, b, rx, ry]) => { x.beginPath(); x.ellipse(cx + a * R, cy + b * R, rx * R, ry * R, .4, 0, 7); x.fill(); });
      circle(x, cx, cy, R, null, '#ffd23f', 7);
      const a0 = -Math.PI / 2, a1 = a0 + 2 * Math.PI * t / T1(), b0 = a0 + (s0 < 1 ? Math.PI : 0), a2 = b0 - 2 * Math.PI * t / T2();
      x.lineCap = 'round';
      x.strokeStyle = 'rgba(230,57,70,.85)'; x.lineWidth = 7; x.beginPath(); x.arc(cx, cy, R, Math.max(a0, a1 - 2 * Math.PI), a1); x.stroke();
      x.strokeStyle = 'rgba(80,140,255,.9)'; x.beginPath(); x.arc(cx, cy, R, a2, Math.min(b0, a2 + 2 * Math.PI)); x.stroke();
      met.forEach(m => { const a = a0 + 2 * Math.PI * m / T1(); label(x, '★', cx + Math.cos(a) * (R + 26), cy + Math.sin(a) * (R + 26), '#f5b301', 24, 'center'); });
      token(x, cx + Math.cos(a1) * R, cy + Math.sin(a1) * R, 15, '#e63946', 'Ж');
      token(x, cx + Math.cos(a2) * R, cy + Math.sin(a2) * R, 15, '#1d4ed8', 'Қ');
      label(x, 'Экватор', cx, cy + R * .55, '#fff', 14, 'center');
    });
  } },

/* ---------- 2. Free fall: Aaron ---------- */
{ id: 'fall', name: 'Аэрон: еркін түсу',
  html: shell('<canvas id="fc"></canvas>', 'Аэрон: еркін түсу', 'Джессика (жасыл) еркін құлайды. τ секундтан кейін Аэрон (көк) бастапқы жылдамдықпен секіреді. Ол үлгере ме?',
    rng('fH', 'Ғимарат биіктігі H', 60, 320, 10, 180) + rng('fT', 'Кешігу τ', 0, 4, .5, 2) + rng('fV', 'Аэронның бастапқы жылдамдығы ϑ₀', 0, 80, 1, 20) +
    `<div class="row"><button class="btn r" id="fplay">Секіру!</button><button class="btn g" id="freset">Басынан</button><button class="btn b" id="fneed">Қажетті ϑ₀</button></div>
    <div class="read"><div>Уақыт<b id="ft">0 с</b></div><div>Джессика құлайды<b id="ftj">–</b></div><div>ϑ Джессика<b id="fvj">0 м/с</b></div><div>ϑ Аэрон<b id="fva">0 м/с</b></div></div><div class="res" id="fres">ϑ₀-ді таңдап, «Секіру!» бас.</div>`),
  init(loop) {
    let t = 0, run = false, done = false;
    const Hh = bindR('fH', 'м', 0, reset), tau = bindR('fT', 'с', 1, reset), v0 = bindR('fV', 'м/с', 0, reset);
    const Tj = () => Math.sqrt(2 * Hh() / g);
    const need = () => { const s = Tj() - tau(); return s > 0 ? (Hh() - g * s * s / 2) / s : NaN; };
    const meet = () => { const T = tau(), v = v0(); if (T === 0) return 0; if (v <= g * T) return Infinity; return T + g * T * T / (2 * (v - g * T)); };
    function reset() { t = 0; run = false; done = false; $('#fplay').textContent = 'Секіру!'; $('#ftj').textContent = f(Tj(), 2) + ' с'; $('#fres').textContent = 'ϑ₀-ді таңдап, «Секіру!» бас.'; }
    $('#fplay').onclick = () => { if (done) reset(); run = !run; $('#fplay').textContent = run ? 'Тоқтату' : 'Жалғастыру'; };
    $('#freset').onclick = reset;
    $('#fneed').onclick = () => { const n = need(); if (isNaN(n)) { $('#fres').textContent = 'Аэрон тым кешікті: Джессика τ-ға дейін-ақ Жерге жетеді.'; return; } $('#fV').value = Math.round(n); $('#fV').dispatchEvent(new Event('input')); $('#fres').textContent = `Қажетті жылдамдық: ϑ₀ = (H − g(t−τ)²/2)/(t−τ) = ${f(n, 1)} м/с`; };
    reset();
    const cv = $('#fc');
    loop.run(dt => {
      const H0 = Hh(), T = tau(), tm = meet(), tj = Tj(), caught = tm <= tj + 1e-6, tend = caught ? tm : tj;
      if (run) { t += dt; if (t >= tend) { t = tend; run = false; done = true; $('#fplay').textContent = 'Қайта'; const h = H0 - g * t * t / 2;
        $('#fres').textContent = caught ? (h < 1 ? 'Дәл уақытында! Аэрон қызын Жерге жеткенде ұстап алды.' : `Ұстап алды! Жерден ${f(h, 0)} м биіктікте, t = ${f(t, 2)} с.`) : 'Үлгермеді: Джессика Жерге бірінші жетті. ϑ₀-ді арттыр.'; } }
      const yj = Math.min(H0, g * t * t / 2), s = Math.max(0, t - T), ya = Math.min(H0, v0() * s + g * s * s / 2);
      $('#ft').textContent = f(t, 2) + ' с'; $('#fvj').textContent = f(g * t, 1) + ' м/с'; $('#fva').textContent = f(t > T ? v0() + g * s : 0, 1) + ' м/с';
      const { x, W, H } = fit(cv), top = 34, gy = H - 40, k = (gy - top) / H0;
      const sky = x.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#6cc1ff'); sky.addColorStop(1, '#dff3ff'); x.fillStyle = sky; x.fillRect(0, 0, W, H);
      const bx = W * .12, bw = Math.min(150, W * .26);
      x.fillStyle = '#26356e'; x.fillRect(bx, top, bw, gy - top); x.strokeStyle = '#111'; x.lineWidth = 3; x.strokeRect(bx, top, bw, gy - top);
      x.fillStyle = '#9fd3ff'; for (let yy = top + 12; yy < gy - 14; yy += 22) for (let xx = bx + 10; xx < bx + bw - 14; xx += 22) x.fillRect(xx, yy, 12, 12);
      x.fillStyle = '#5aa83e'; x.fillRect(0, gy, W, H - gy); x.fillStyle = '#3d7d2a'; x.fillRect(0, gy, W, 5);
      const step = H0 > 200 ? 60 : 30;
      for (let m = 0; m <= H0; m += step) { const yy = gy - m * k; x.strokeStyle = 'rgba(0,0,0,.35)'; x.lineWidth = 1; x.beginPath(); x.moveTo(W - 64, yy); x.lineTo(W - 50, yy); x.stroke(); label(x, m + ' м', W - 46, yy, '#111', 13, 'left', 'rgba(255,255,255,.8)'); }
      const xj = bx + bw + Math.max(36, W * .12), xa = xj + Math.max(42, W * .1);
      if (done && caught) { token(x, (xj + xa) / 2, top + yj * k, 15, '#178a4c', 'Д'); token(x, (xj + xa) / 2 + 14, top + ya * k - 4, 15, '#1d4ed8', 'А'); label(x, '♥', (xj + xa) / 2 + 6, top + yj * k - 26, '#e63946', 20, 'center'); }
      else { token(x, xj, top + yj * k, 15, '#178a4c', 'Д'); token(x, xa, top + ya * k, 15, '#1d4ed8', 'А'); }
      if (t < T) label(x, `секіруге ${f(T - t, 1)} с`, xa + 22, top, '#111', 13, 'left', 'rgba(255,255,255,.85)');
    });
  } },

/* ---------- 3. Newton's second law: tractor ---------- */
{ id: 'newton', name: 'Трактор: F = ma',
  html: shell('<canvas id="nc"></canvas>', 'Еңбекқор трактор: a = F/m', 'Тарту күші тұрақты. Арбаларды тіркеп, үдеудің қалай өзгеретінін бақыла. Трактордың өз массасы ескерілмейді, комикстегідей.',
    rng('nF', 'Тарту күші F', 2000, 12000, 500, 6000) +
    `<label class="chk"><input type="checkbox" id="n0" checked>Бос арба (300 кг)</label><label class="chk"><input type="checkbox" id="n1" checked>Жылқысы бар арба (300 + 100 кг)</label><label class="chk"><input type="checkbox" id="n2" checked>Қойлары бар арба (300 + 200 кг)</label>
    <div class="row"><button class="btn r" id="nplay">Жүргізу</button><button class="btn g" id="nreset">Басынан</button></div>
    <div class="read"><div>Масса<b id="nm">–</b></div><div>Үдеу<b id="na">–</b></div><div>Уақыт<b id="nt">0 с</b></div><div>Жылдамдық<b id="nv">0 м/с</b></div></div><div class="res" id="nres"></div>`),
  init(loop) {
    let t = 0, run = false;
    const F = bindR('nF', 'Н', 0, reset);
    const carts = () => [['', 300], ['horse', 400], ['sheep', 500]].filter((c, i) => $('#n' + i).checked);
    [0, 1, 2].forEach(i => $('#n' + i).addEventListener('change', reset));
    const M = () => carts().reduce((s, c) => s + c[1], 0);
    function reset() { t = 0; run = false; $('#nplay').textContent = 'Жүргізу'; const m = M();
      $('#nm').textContent = m + ' кг'; $('#na').textContent = m ? f(F() / m, 2) + ' м/с²' : '–';
      $('#nres').textContent = m ? `a = F/m = ${F()} Н / ${m} кг = ${f(F() / m, 2)} м/с²` : 'Кем дегенде бір арба таңда.'; }
    $('#nplay').onclick = () => { if (!M()) return; if (F() / M() * t * t / 2 >= 99.9) t = 0; run = !run; $('#nplay').textContent = run ? 'Тоқтату' : 'Жалғастыру'; };
    $('#nreset').onclick = reset; reset();
    const cv = $('#nc');
    loop.run(dt => {
      const m = M(), a = m ? F() / m : 0;
      if (run) { t += dt; if (a * t * t / 2 >= 100) { t = Math.sqrt(200 / a); run = false; $('#nplay').textContent = 'Қайта'; $('#nres').textContent = `Мәре! 100 м жолды ${f(t, 2)} с-та жүрді. a = ${f(a, 2)} м/с²`; } }
      const xm = a * t * t / 2;
      $('#nt').textContent = f(t, 2) + ' с'; $('#nv').textContent = f(a * t, 1) + ' м/с';
      const { x, W, H } = fit(cv), s = Math.min(1, W / 760), gy = H * .68;
      const sky = x.createLinearGradient(0, 0, 0, gy); sky.addColorStop(0, '#7cc8ff'); sky.addColorStop(1, '#e6f6ff'); x.fillStyle = sky; x.fillRect(0, 0, W, gy);
      x.fillStyle = '#9ccc65'; x.beginPath(); x.moveTo(0, gy - 30); x.quadraticCurveTo(W * .3, gy - 80, W * .6, gy - 30); x.quadraticCurveTo(W * .8, gy - 60, W, gy - 34); x.lineTo(W, gy); x.lineTo(0, gy); x.fill();
      x.fillStyle = '#7cb342'; x.fillRect(0, gy, W, H - gy); x.fillStyle = '#d7b37a'; x.fillRect(0, gy + 6, W, 30 * s + 14);
      const cw = 78 * s, tw = 92 * s, train = tw + carts().length * (cw + 8 * s), left = 14, k = (W - left - train - 16) / 100;
      const lstep = 10 * k > 44 ? 10 : 20 * k > 44 ? 20 : 50;
      for (let d = 0; d <= 100; d += 10) { const px = left + train + d * k; x.fillStyle = '#111'; x.fillRect(px - 1, gy + 40 * s + 14, 2, 10); if (d % lstep === 0) label(x, d + ' м', px, gy + 40 * s + 34, '#111', 12, 'center', 'rgba(255,255,255,.7)'); }
      x.fillStyle = '#111'; x.fillRect(left + train + 100 * k - 3, gy - 70 * s, 6, 70 * s + 20);
      x.fillStyle = '#e63946'; x.fillRect(left + train + 100 * k + 3, gy - 70 * s, 26, 16);
      let fx = left + train + xm * k; const by = gy + 20 * s, rot = xm / 1.2;
      const wheel = (cx, cy, r) => { circle(x, cx, cy, r, '#222', '#111'); circle(x, cx, cy, r * .45, '#ffd23f'); x.strokeStyle = '#111'; x.lineWidth = 2; for (let i = 0; i < 3; i++) { const an = rot + i * 2.09; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(an) * r * .8, cy + Math.sin(an) * r * .8); x.stroke(); } };
      x.lineWidth = 2.5; x.strokeStyle = '#111';
      x.fillStyle = '#1d4ed8'; x.fillRect(fx - tw, by - 38 * s, tw, 26 * s); x.strokeRect(fx - tw, by - 38 * s, tw, 26 * s);
      x.fillStyle = '#2a5ee8'; x.fillRect(fx - tw * .85, by - 74 * s, tw * .45, 38 * s); x.strokeRect(fx - tw * .85, by - 74 * s, tw * .45, 38 * s);
      x.fillStyle = '#bfe6ff'; x.fillRect(fx - tw * .8, by - 68 * s, tw * .35, 20 * s);
      x.fillStyle = '#555'; x.fillRect(fx - tw * .22, by - 58 * s, 6 * s, 22 * s);
      wheel(fx - tw * .7, by - 8 * s, 22 * s); wheel(fx - tw * .15, by - 2 * s, 14 * s);
      fx -= tw;
      carts().forEach(([kind]) => {
        x.strokeStyle = '#111'; x.lineWidth = 3; x.beginPath(); x.moveTo(fx, by - 16 * s); x.lineTo(fx - 8 * s, by - 16 * s); x.stroke(); fx -= 8 * s;
        if (kind === 'horse') { x.fillStyle = '#8b4513'; x.beginPath(); x.ellipse(fx - cw * .5, by - 44 * s, 22 * s, 12 * s, 0, 0, 7); x.fill(); x.stroke(); x.beginPath(); x.ellipse(fx - cw * .22, by - 62 * s, 7 * s, 14 * s, .5, 0, 7); x.fill(); x.stroke(); }
        if (kind === 'sheep') for (let i = 0; i < 5; i++) circle(x, fx - cw * (.18 + i * .16), by - 40 * s - (i % 2) * 6 * s, 10 * s, '#fafafa', '#111', 2);
        x.fillStyle = '#a0522d'; x.fillRect(fx - cw, by - 34 * s, cw, 22 * s); x.strokeRect(fx - cw, by - 34 * s, cw, 22 * s);
        wheel(fx - cw * .25, by - 4 * s, 10 * s); wheel(fx - cw * .75, by - 4 * s, 10 * s);
        fx -= cw;
      });
    });
  } },

/* ---------- 4. Archimedes: float or sink ---------- */
{ id: 'float', name: 'Батады ма, қалқиды ма?',
  html: shell('<canvas id="ac"></canvas>', 'Архимед күші: батады ма, қалқиды ма?', 'Көлемі 1 дм³ кубикті сұйыққа таста. Дененің тығыздығын сұйықтың тығыздығымен салыстыр.',
    `<label class="rng" for="amat"><b>Дене</b></label><select id="amat"></select><label class="rng" for="aliq"><b>Сұйық</b></label><select id="aliq"></select>
    <div class="row"><button class="btn r" id="adrop">Қайта тастау</button></div>
    <div class="read"><div>Ауырлық күші mg<b id="amg">–</b></div><div>Архимед күші F<sub>A</sub><b id="afa">–</b></div><div>ρ дене<b id="arb">–</b></div><div>ρ сұйық<b id="arl">–</b></div></div><div class="res" id="ares"></div>`),
  init(loop) {
    const MAT = [['Пробка', 240, '#c8a165'], ['Қарағай', 400, '#e2b56b'], ['Мұз', 900, '#cdefff'], ['Алюминий', 2700, '#c0c6cf'], ['Темір', 7800, '#6b7280'], ['Алтын', 19300, '#f5b301']];
    const LIQ = [['Бензин', 710, 'rgba(255,224,130,.65)'], ['Керосин', 800, 'rgba(200,205,255,.6)'], ['Өсімдік майы', 930, 'rgba(240,190,40,.62)'], ['Су', 1000, 'rgba(60,160,240,.55)'], ['Теңіз суы', 1030, 'rgba(20,120,160,.62)'], ['Сынап', 13600, 'rgba(175,180,192,.95)']];
    $('#amat').innerHTML = MAT.map((m, i) => `<option value="${i}"${i === 2 ? ' selected' : ''}>${m[0]} — ${m[1]} кг/м³</option>`).join('');
    $('#aliq').innerHTML = LIQ.map((m, i) => `<option value="${i}"${i === 3 ? ' selected' : ''}>${m[0]} — ${m[1]} кг/м³</option>`).join('');
    let y = -.6, v = 0; const D = 3;
    const mat = () => MAT[+$('#amat').value], liq = () => LIQ[+$('#aliq').value];
    function drop() { y = -.6; v = 0; const rb = mat()[1], rl = liq()[1];
      $('#arb').textContent = rb + ' кг/м³'; $('#arl').textContent = rl + ' кг/м³';
      $('#ares').textContent = rb < rl ? `Қалқиды: ρ дене < ρ сұйық. Дененің ${f(rb / rl * 100, 0)} %-ы батады.` : rb === rl ? 'Сұйық ішінде жүзеді: тығыздықтары тең.' : 'Батады: ρ дене > ρ сұйық. Архимед күші ауырлық күшінен аз.'; }
    $('#amat').onchange = drop; $('#aliq').onchange = drop; $('#adrop').onclick = drop; drop();
    const cv = $('#ac');
    loop.run(dt => {
      const rb = mat()[1], rl = liq()[1], target = rb < rl ? rb / rl : D;
      const acc = (rb - rl * Math.max(0, Math.min(1, y))) / rb * 9 - v * (y > 0 ? 3.2 : .2);
      v += acc * dt; y += v * dt; if (y >= D) { y = D; v = 0; } if (rb < rl && Math.abs(y - target) < .002 && Math.abs(v) < .01) { y = target; v = 0; }
      const sub = Math.max(0, Math.min(1, y));
      $('#amg').textContent = f(rb * .001 * g, 2) + ' Н'; $('#afa').textContent = f(rl * .001 * g * sub, 2) + ' Н';
      const { x, W, H } = fit(cv), p = pal(), a = Math.min(70, H / 6.2), vw = Math.min(W * .7, 380), vx = (W - vw) / 2, surf = H * .3, bot = surf + a * D;
      x.clearRect(0, 0, W, H);
      x.fillStyle = liq()[2]; x.fillRect(vx, surf, vw, bot - surf);
      x.strokeStyle = p.ink; x.lineWidth = 4; x.beginPath(); x.moveTo(vx, surf - a * 1.6); x.lineTo(vx, bot); x.lineTo(vx + vw, bot); x.lineTo(vx + vw, surf - a * 1.6); x.stroke();
      const bx = W / 2 - a / 2, by = surf + (y - 1) * a;
      x.fillStyle = mat()[2]; x.fillRect(bx, by, a, a); x.strokeStyle = '#111'; x.lineWidth = 3; x.strokeRect(bx, by, a, a);
      x.fillStyle = 'rgba(255,255,255,.35)'; x.fillRect(bx + 4, by + 4, a * .25, a - 8);
      if (sub > 0) { x.fillStyle = liq()[2]; x.fillRect(bx, Math.max(by, surf), a, a * sub); }
      const mg = rb * .001 * g, fa = rl * .001 * g * sub, ks = Math.min(H * .3, 120) / Math.max(mg, rl * .001 * g), mgL = mg * ks, faL = fa * ks;
      const arrow = (x0, y0, len, col, up) => { if (len < 4) return; const y1 = up ? y0 - len : y0 + len; x.strokeStyle = col; x.fillStyle = col; x.lineWidth = 5; x.beginPath(); x.moveTo(x0, y0); x.lineTo(x0, y1); x.stroke(); x.beginPath(); x.moveTo(x0 - 9, y1 + (up ? 10 : -10)); x.lineTo(x0 + 9, y1 + (up ? 10 : -10)); x.lineTo(x0, y1); x.fill(); };
      arrow(bx + a * .3, by + a / 2, mgL, p.red, false); arrow(bx + a * .7, by + a / 2, faL, p.blu, true);
      label(x, 'mg', bx + a * .3 - 12, by + a / 2 + mgL, p.red, 15, 'right', p.bg);
      if (faL > 4) label(x, 'Fₐ', bx + a * .7 + 12, by + a / 2 - faL, p.blu, 15, 'left', p.bg);
      label(x, liq()[0], vx + 10, bot - 14, '#111', 14, 'left', 'rgba(255,255,255,.75)');
    });
  } },

/* ---------- 5. Ohm's law ---------- */
{ id: 'ohm', name: 'Ом заңы',
  html: shell('<div class="split" style="position:absolute;inset:0"><div><canvas id="oc"></canvas></div><div style="border:0"><canvas id="og"></canvas></div></div>', 'Ом заңы: I = U/R', 'Кернеу мен кедергіні өзгерт. Шамның жарықтығына, электрондардың жылдамдығына және I(U) графигіне қара.',
    rng('oU', 'Кернеу U', 0, 12, .5, 6) + rng('oR', 'Кедергі R', 2, 48, 1, 12) +
    `<div class="read"><div>Ток күші I<b id="oI">–</b></div><div>Қуат P = UI<b id="oP">–</b></div></div><div class="res" id="ores"></div>`),
  init(loop) {
    let ph = 0;
    const U = bindR('oU', 'В', 1, upd), R = bindR('oR', 'Ом', 0, upd);
    function upd() { const I = U() / R(); $('#oI').textContent = f(I, 2) + ' А'; $('#oP').textContent = f(U() * I, 1) + ' Вт'; $('#ores').textContent = `I = U/R = ${f(U(), 1)} В / ${R()} Ом = ${f(I, 2)} А`; }
    upd();
    const c1 = $('#oc'), c2 = $('#og');
    loop.run(dt => {
      const I = U() / R(), P = U() * I; ph += I * dt * 40;
      let { x, W, H } = fit(c1); const p = pal();
      x.clearRect(0, 0, W, H);
      const x0 = 40, y0 = 34, x1 = W - 40, y1 = H - 30, per = 2 * (x1 - x0 + y1 - y0);
      x.strokeStyle = p.ink; x.lineWidth = 3; x.strokeRect(x0, y0, x1 - x0, y1 - y0);
      x.fillStyle = p.blu;
      for (let d = (ph % 24 + 24) % 24; d < per; d += 24) { let q = per - d, px, py; const w = x1 - x0, h = y1 - y0;
        if (q < w) { px = x0 + q; py = y0; } else if ((q -= w) < h) { px = x1; py = y0 + q; } else if ((q -= h) < w) { px = x1 - q; py = y1; } else { q -= w; px = x0; py = y1 - q; }
        x.beginPath(); x.arc(px, py, 3.2, 0, 7); x.fill(); }
      const my = (y0 + y1) / 2;
      x.fillStyle = p.bg; x.fillRect(x0 - 14, my - 10, 28, 20);
      x.strokeStyle = p.ink; x.lineWidth = 3; x.beginPath(); x.moveTo(x0 - 16, my - 6); x.lineTo(x0 + 16, my - 6); x.stroke(); x.lineWidth = 6; x.beginPath(); x.moveTo(x0 - 8, my + 6); x.lineTo(x0 + 8, my + 6); x.stroke();
      label(x, `U = ${f(U(), 1)} В`, x0 + 22, my, p.ink, 14, 'left', p.bg);
      const bx = (x0 + x1) / 2, br = Math.min(26, H * .14), glow = Math.min(1, P / 24);
      const gr = x.createRadialGradient(bx, y0, 2, bx, y0, br * 3.5); gr.addColorStop(0, `rgba(255,214,63,${.9 * glow})`); gr.addColorStop(1, 'rgba(255,214,63,0)');
      x.fillStyle = gr; x.beginPath(); x.arc(bx, y0, br * 3.5, 0, 7); x.fill();
      circle(x, bx, y0, br, `rgba(255,${Math.round(247 - 40 * (1 - glow))},${Math.round(194 * glow + 60)},1)`, p.ink, 3);
      x.strokeStyle = glow > .05 ? '#f59e0b' : '#888'; x.lineWidth = 2.5; x.beginPath(); x.moveTo(bx - br * .7, y0 + br * .7); x.lineTo(bx + br * .7, y0 - br * .7); x.moveTo(bx - br * .7, y0 - br * .7); x.lineTo(bx + br * .7, y0 + br * .7); x.stroke();
      label(x, `R = ${R()} Ом`, bx + br + 10, y0 + br + 10, p.ink, 14, 'left', p.bg);
      circle(x, bx, y1, 17, p.paper, p.ink, 3); label(x, 'A', bx, y1 + 1, p.ink, 16, 'center');
      label(x, `${f(I, 2)} А`, bx + 26, y1 - 14, p.red, 15, 'left', p.bg);
      ({ x, W, H } = fit(c2));
      x.clearRect(0, 0, W, H);
      const L = 48, B = H - 30, Tp = 16, Rr = W - 20, sx = v => L + v / 12 * (Rr - L), sy = v => B - v / 6 * (B - Tp);
      x.strokeStyle = p.mut; x.lineWidth = 1; x.globalAlpha = .35;
      for (let u = 0; u <= 12; u += 2) { x.beginPath(); x.moveTo(sx(u), Tp); x.lineTo(sx(u), B); x.stroke(); }
      for (let i = 0; i <= 6; i++) { x.beginPath(); x.moveTo(L, sy(i)); x.lineTo(Rr, sy(i)); x.stroke(); }
      x.globalAlpha = 1;
      for (let u = 0; u <= 12; u += W < 420 ? 4 : 2) label(x, u, sx(u), B + 14, p.mut, 13, 'center');
      for (let i = 0; i <= 6; i += 2) label(x, i, L - 8, sy(i), p.mut, 13, 'right');
      label(x, 'U, В', Rr, B - 12, p.ink, 13, 'right', p.bg); label(x, 'I, А', L + 6, Tp + 4, p.ink, 13, 'left', p.bg);
      const uMax = Math.min(12, 6 * R());
      x.strokeStyle = p.red; x.lineWidth = 3.5; x.beginPath(); x.moveTo(sx(0), sy(0)); x.lineTo(sx(uMax), sy(uMax / R())); x.stroke();
      circle(x, sx(U()), sy(I), 7, p.red, p.ink, 2.5);
    });
  } },

/* ---------- 6. Heating curve ---------- */
{ id: 'heat', name: 'Мұз → су → бу',
  html: shell('<div class="split" style="position:absolute;inset:0"><div><canvas id="hc"></canvas></div><div style="border:0"><canvas id="hg"></canvas></div></div>', 'Мұздан буға дейін: жылу графигі', '−20 °C мұзды тұрақты қуатты қыздырғышпен қыздырамыз. Балқу мен қайнау кезінде температура неге өзгермейді?',
    rng('hm', 'Мұздың массасы m', .5, 3, .5, 1) + rng('hp', 'Қыздырғыш қуаты P', 500, 3000, 250, 2000) +
    `<div class="row"><button class="btn r" id="hplay">Қыздыру</button><button class="btn g" id="hreset">Басынан</button></div>
    <div class="read"><div>Температура<b id="htc">−20 °C</b></div><div>Уақыт<b id="htt">0 мин</b></div><div>Кезең<b id="hst" style="font-size:15px">Мұзды қыздыру</b></div><div>Берілген жылу<b id="hq">0 кДж</b></div></div><div class="res" id="hres"></div>`),
  init(loop) {
    let tau = 0, run = false;
    const m = bindR('hm', 'кг', 1, reset), P = bindR('hp', 'Вт', 0, reset);
    const NAMES = ['Мұзды қыздыру', 'Мұздың балқуы', 'Суды қыздыру', 'Судың қайнауы', 'Бәрі буға айналды'];
    const Qs = () => [2100 * m() * 20, 340000 * m(), 4200 * m() * 100, 2300000 * m()];
    function reset() { tau = 0; run = false; $('#hplay').textContent = 'Қыздыру'; const q = Qs();
      $('#hres').innerHTML = `Q₁ = cmΔt = ${f(q[0] / 1000, 0)} кДж · Q₂ = λm = ${f(q[1] / 1000, 0)} кДж<br>Q₃ = cmΔt = ${f(q[2] / 1000, 0)} кДж · Q₄ = Lm = ${f(q[3] / 1000, 0)} кДж`; }
    $('#hplay').onclick = () => { run = !run; $('#hplay').textContent = run ? 'Тоқтату' : 'Жалғастыру'; };
    $('#hreset').onclick = reset; reset();
    const state = tt => { const q = Qs(), ts = q.map(v => v / P()); let acc = 0;
      for (let i = 0; i < 4; i++) { if (tt < acc + ts[i]) { const pr = (tt - acc) / ts[i]; return { i, pr, T: i === 0 ? -20 + 20 * pr : i === 1 ? 0 : i === 2 ? 100 * pr : 100 }; } acc += ts[i]; }
      return { i: 4, pr: 1, T: 100 }; };
    const c1 = $('#hc'), c2 = $('#hg'); let bub = [];
    loop.run(dt => {
      const q = Qs(), Tot = q.reduce((a, b) => a + b) / P();
      if (run) { tau += dt * Tot / 26; if (tau >= Tot) { tau = Tot; run = false; $('#hplay').textContent = 'Дайын'; } }
      const s = state(tau);
      $('#htc').textContent = f(s.T, 0) + ' °C'; $('#htt').textContent = f(tau / 60, 1) + ' мин'; $('#hst').textContent = NAMES[s.i]; $('#hq').textContent = f(P() * tau / 1000, 0) + ' кДж';
      let { x, W, H } = fit(c1); const p = pal();
      x.clearRect(0, 0, W, H);
      const bw = Math.min(170, W * .4), bh = Math.min(H - 60, 150), bx = W / 2 - bw / 2, by = 16, base = by + bh;
      const iceF = s.i === 0 ? 1 : s.i === 1 ? 1 - s.pr : 0, watF = s.i === 1 ? s.pr : s.i === 2 ? 1 : s.i === 3 ? 1 - s.pr : 0;
      const lvl = bh * .62 * watF;
      x.fillStyle = s.T > 60 ? 'rgba(90,150,240,.65)' : 'rgba(80,170,245,.55)'; x.fillRect(bx, base - lvl, bw, lvl);
      const n = Math.ceil(6 * iceF);
      for (let i = 0; i < n; i++) { const sz = 28 * Math.max(.45, iceF); const ix = bx + 14 + (i % 3) * (bw - 28) / 3, iy = base - sz - 4 - Math.floor(i / 3) * sz * 1.05; x.fillStyle = 'rgba(220,245,255,.95)'; x.fillRect(ix, iy, sz, sz); x.strokeStyle = '#6cb7da'; x.lineWidth = 2; x.strokeRect(ix, iy, sz, sz); }
      if (s.i === 3 || (s.i === 2 && s.pr > .8)) { if (Math.random() < .5) bub.push([bx + 10 + Math.random() * (bw - 20), base - 4]); }
      bub = bub.filter(b => (b[1] -= 60 * dt) > base - lvl);
      x.fillStyle = 'rgba(255,255,255,.85)'; bub.forEach(b => { x.beginPath(); x.arc(b[0], b[1], 3.5, 0, 7); x.fill(); });
      if (s.i >= 3) { x.strokeStyle = 'rgba(150,160,180,.7)'; x.lineWidth = 4; for (let i = 0; i < 3; i++) { const sx = bx + bw * (.3 + i * .2), t0 = performance.now() / 300 + i; x.beginPath(); x.moveTo(sx, by + 6); x.quadraticCurveTo(sx + 10 * Math.sin(t0), by - 4, sx, by - 12); x.stroke(); } }
      x.strokeStyle = p.ink; x.lineWidth = 4; x.beginPath(); x.moveTo(bx, by); x.lineTo(bx, base); x.lineTo(bx + bw, base); x.lineTo(bx + bw, by); x.stroke();
      x.fillStyle = '#555'; x.fillRect(bx - 10, base + 4, bw + 20, 10);
      if (run || s.i < 4 && tau > 0) for (let i = 0; i < 5; i++) { const fx = bx + bw * (.15 + i * .175), fl = 14 + 6 * Math.sin(performance.now() / 90 + i); x.fillStyle = '#ff8c1a'; x.beginPath(); x.moveTo(fx - 7, base + 30); x.quadraticCurveTo(fx, base + 30 - fl * 1.6, fx + 7, base + 30); x.fill(); }
      label(x, `${f(s.T, 0)} °C`, bx + bw + 14, base - bh / 2, p.red, 18, 'left', p.bg);
      ({ x, W, H } = fit(c2));
      x.clearRect(0, 0, W, H);
      const L = 44, B = H - 28, Tp = 14, Rr = W - 16, sx = v => L + v / Tot * (Rr - L), sy = v => B - (v + 20) / 130 * (B - Tp);
      x.strokeStyle = p.mut; x.globalAlpha = .35; x.lineWidth = 1;
      [-20, 0, 50, 100].forEach(v => { x.beginPath(); x.moveTo(L, sy(v)); x.lineTo(Rr, sy(v)); x.stroke(); });
      x.globalAlpha = 1; [-20, 0, 50, 100].forEach(v => label(x, v, L - 6, sy(v), p.mut, 13, 'right'));
      label(x, 't, °C', L + 6, Tp, p.ink, 13, 'left', p.bg); label(x, `τ, мин (барлығы ${f(Tot / 60, 1)})`, Rr, B + 16, p.mut, 13, 'right');
      const pts = []; for (let i = 0; i <= 200; i++) { const tt = Tot * i / 200; pts.push([sx(tt), sy(state(tt).T)]); }
      x.strokeStyle = p.mut; x.setLineDash([5, 5]); x.lineWidth = 2; x.beginPath(); pts.forEach((pt, i) => i ? x.lineTo(...pt) : x.moveTo(...pt)); x.stroke(); x.setLineDash([]);
      x.strokeStyle = p.red; x.lineWidth = 4; x.beginPath(); for (let i = 0; i <= 200; i++) { const tt = Math.min(tau, Tot * i / 200); const pt = [sx(tt), sy(state(tt).T)]; i ? x.lineTo(...pt) : x.moveTo(...pt); if (Tot * i / 200 > tau) break; } x.stroke();
      circle(x, sx(tau), sy(s.T), 6, p.red, p.ink, 2);
      const ts = q.map(v => v / P());
      label(x, 'балқу', sx(ts[0] + ts[1] / 2), sy(0) - 14, p.blu, 13, 'center', p.bg);
      label(x, 'қайнау', sx(ts[0] + ts[1] + ts[2] + ts[3] / 2), sy(100) + 16, p.blu, 13, 'center', p.bg);
    });
  } }
];

/* ---------- tabs + hash routing (shared with games) ---------- */
const loop = makeLoop();
const tabs = $('#simtabs'), box = $('#simbox');
tabs.innerHTML = SIMS.map(s => `<button class="tab" role="tab" id="t-sim-${s.id}" aria-selected="false" data-s="${s.id}">${s.name}</button>`).join('');
function openSim(id) {
  const s = SIMS.find(x => x.id === id) || SIMS[0];
  tabs.querySelectorAll('.tab').forEach(b => b.setAttribute('aria-selected', String(b.dataset.s === s.id)));
  box.innerHTML = s.html; loop.stop(); s.init(loop);
}
tabs.addEventListener('click', e => { const b = e.target.closest('.tab'); if (b) openSim(b.dataset.s); });
openSim('meet');
window.PC.openSim = openSim;
const route = () => {
  const h = location.hash.slice(1);
  if (h.startsWith('sim-')) { openSim(h.slice(4)); $('#sims').scrollIntoView(); }
  if (h.startsWith('game-') && window.PC.openGame) { window.PC.openGame(h.slice(5)); $('#games').scrollIntoView(); }
};
window.addEventListener('hashchange', route);
window.PC.route = route;
}

{
const { $ } = window.PC;
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const RABBIT = `<svg viewBox="0 0 72 64" width="72" height="64" aria-label="Желаяқ"><ellipse cx="34" cy="44" rx="20" ry="13" fill="#fff" stroke="#111" stroke-width="2.5"/><circle cx="16" cy="42" r="5" fill="#fff" stroke="#111" stroke-width="2"/><ellipse cx="52" cy="32" rx="11" ry="10" fill="#fff" stroke="#111" stroke-width="2.5"/><ellipse cx="48" cy="12" rx="4" ry="13" transform="rotate(-15 48 12)" fill="#fff" stroke="#111" stroke-width="2.5"/><ellipse cx="56" cy="13" rx="4" ry="12" transform="rotate(12 56 13)" fill="#ffc9d6" stroke="#111" stroke-width="2.5"/><rect x="42" y="25" width="21" height="6" rx="3" fill="#1d4ed8"/><circle cx="56" cy="34" r="2" fill="#111"/><circle cx="62" cy="36" r="2" fill="#e88"/><path d="M24 54l-6 6M42 54l6 6" stroke="#111" stroke-width="3" stroke-linecap="round"/></svg>`;
const TURTLE = `<svg viewBox="0 0 72 64" width="72" height="64" aria-label="Тасбақа"><path d="M12 46q4-26 26-26t24 26z" fill="#2e8b57" stroke="#111" stroke-width="2.5"/><path d="M22 44q2-12 10-16M38 28q8 4 10 16M30 32h10" stroke="#1b5e3a" stroke-width="2" fill="none"/><ellipse cx="64" cy="40" rx="8" ry="7" fill="#8bc34a" stroke="#111" stroke-width="2.5"/><circle cx="66" cy="38" r="1.8" fill="#111"/><path d="M18 46v8M50 46v8" stroke="#8bc34a" stroke-width="6" stroke-linecap="round"/><path d="M18 46v8M50 46v8" stroke="#111" stroke-width="1" fill="none"/></svg>`;

const QS = [
['Күштің өлшем бірлігі қандай?', ['Ньютон', 'Джоуль', 'Ватт', 'Паскаль']],
['72 км/сағ неше м/с болады?', ['20 м/с', '72 м/с', '7,2 м/с', '36 м/с']],
['Тығыздығы судан аз дене суда…', ['қалқиды', 'батады', 'ериді', 'ішінде жүзеді']],
['Қысымның формуласы:', ['p = F/S', 'p = F·S', 'p = m/V', 'p = A/t']],
['Иінтіректің тепе-теңдік шарты:', ['F₁l₁ = F₂l₂', 'F₁l₂ = F₂l₁', 'F₁ + F₂ = 0', 'F₁/l₁ = F₂/l₂']],
['Судың меншікті жылусыйымдылығы:', ['4200 Дж/(кг·°C)', '2100 Дж/(кг·°C)', '340 кДж/кг', '1000 кг/м³']],
['Мұз балқып жатқанда оның температурасы…', ['өзгермейді', 'артады', 'кемиді', 'тербеледі']],
['Ом заңы:', ['I = U/R', 'I = R/U', 'U = I/R', 'R = U·I']],
['Кернеуді қандай құралмен өлшейді?', ['вольтметр', 'амперметр', 'динамометр', 'барометр']],
['Түсу бұрышы 40° болса, шағылу бұрышы:', ['40°', '50°', '80°', '140°']],
['1 кПа неше паскаль?', ['1000 Па', '100 Па', '10 Па', '1 000 000 Па']],
['Массасы 2 кг дененің ауырлық күші (g = 10 Н/кг):', ['20 Н', '2 Н', '0,2 Н', '200 Н']],
['Вакуумда жылу берілудің қай түрі жүреді?', ['сәуле шығару', 'жылуөткізгіштік', 'конвекция', 'ешқайсысы']],
['Қуаттың өлшем бірлігі:', ['Ватт', 'Вольт', 'Ампер', 'Джоуль']],
['Тізбектей қосылған өткізгіштерде қандай шама бірдей?', ['ток күші', 'кернеу', 'кедергі', 'қуат']],
['Архимед күші неге тәуелді ЕМЕС?', ['дененің тығыздығына', 'сұйықтың тығыздығына', 'батқан бөлігінің көлеміне', 'g-ге']],
['Диффузия қай күйде ең жылдам жүреді?', ['газдарда', 'сұйықтарда', 'қатты денелерде', 'бәрінде бірдей']],
['Жұмыстың формуласы:', ['A = F·s', 'A = F/s', 'A = m·g', 'A = P/t']]
];

const GAMES = [
{ id: 'race', name: 'Желаяқ пен Тасбақа',
  html: `<div class="lab panel"><div class="gstage"><div class="track">
    <div class="lane"><div class="runner" id="rr" style="left:7%">${RABBIT}<span class="zz" id="zz" hidden>Zzz</span></div><div class="finish"></div></div>
    <div class="lane"><div class="runner" id="rt" style="left:7%">${TURTLE}</div><div class="finish"></div></div></div>
    <div class="q" id="rq"><h4>Дайынсың ба? «Жарысты бастау» батырмасын бас.</h4></div></div>
    <div class="ctrl"><h3>Желаяқ пен Тасбақа</h3><p>Әр дұрыс жауап Желаяқты алға жылжытады: 8 дұрыс жауап мәреге жеткізеді. Қате жауап берсең, Желаяқ 3 секунд ұйықтап қалады. Тасбақа 75 секундта баяу, бірақ тоқтамай жетеді.</p>
    <div class="read"><div>Дұрыс жауап<b id="rc">0 / 8</b></div><div>Уақыт<b id="rtm">0 с</b></div></div>
    <button class="btn r" id="rgo">Жарысты бастау</button><div class="res" id="rres">Ертегідегідей болмасын: Желаяқ ұйықтамасын!</div></div></div>`,
  init() {
    let ok = 0, t0 = 0, timer = 0, sleep = false, pool = [], on = false;
    const pos = (el, p) => { el.style.left = (7 + 78 * Math.min(1, p)) + '%'; };
    const end = win => { on = false; clearInterval(timer); $('#rq').innerHTML = `<h4>${win ? 'Желаяқ жеңді! Нағыз физик!' : 'Тасбақа жеңді… Қайта байқап көр!'}</h4>`; $('#rres').textContent = win ? `${((performance.now() - t0) / 1000).toFixed(1).replace('.', ',')} с-та мәреге жетті.` : 'Кеңес: формулалар мен бірліктерді қайталап ал.'; $('#rgo').textContent = 'Қайта ойнау'; };
    const ask = () => {
      if (!on) return; if (!pool.length) pool = shuffle(QS.slice());
      const [q, opts] = pool.pop(), right = opts[0];
      $('#rq').innerHTML = `<h4>${q}</h4><div class="opts">${shuffle(opts.slice()).map(o => `<button>${o}</button>`).join('')}</div>`;
      $('#rq').querySelectorAll('button').forEach(b => b.onclick = () => {
        if (sleep || !on) return;
        if (b.textContent === right) { b.classList.add('ok'); ok++; $('#rc').textContent = ok + ' / 8'; pos($('#rr'), ok / 8); if (ok >= 8) return end(true); setTimeout(ask, 350); }
        else { b.classList.add('no'); [...$('#rq').querySelectorAll('button')].find(x => x.textContent === right).classList.add('ok'); sleep = true; $('#zz').hidden = false;
          setTimeout(() => { sleep = false; $('#zz').hidden = true; ask(); }, 3000); }
      });
    };
    $('#rgo').onclick = () => {
      ok = 0; sleep = false; on = true; pool = shuffle(QS.slice()); t0 = performance.now(); $('#rc').textContent = '0 / 8'; $('#zz').hidden = true;
      pos($('#rr'), 0); pos($('#rt'), 0); $('#rgo').textContent = 'Басынан'; $('#rres').textContent = 'Алға, Желаяқ!';
      clearInterval(timer); timer = setInterval(() => { const s = (performance.now() - t0) / 1000; $('#rtm').textContent = Math.floor(s) + ' с'; pos($('#rt'), s / 75); if (s >= 75) end(false); }, 200);
      ask();
    };
    return () => { on = false; clearInterval(timer); };
  } },

{ id: 'memory', name: 'Шама мен бірлік',
  html: `<div class="lab panel"><div class="gstage"><div class="mem" id="mem"></div></div>
    <div class="ctrl"><h3>Шама мен бірлік</h3><p>Карталарды аударып, физикалық шаманы оның өлшем бірлігімен жұпта. Мысалы: «Күш» және «Н».</p>
    <div class="read"><div>Жүрістер<b id="mmv">0</b></div><div>Табылған жұп<b id="mpr">0 / 8</b></div></div>
    <button class="btn r" id="mgo">Жаңа ойын</button><div class="res" id="mres">Аз жүріспен бәрін тауып көр!</div></div></div>`,
  init() {
    const PAIRS = [['Күш', 'Н'], ['Қысым', 'Па'], ['Тығыздық', 'кг/м³'], ['Жұмыс', 'Дж'], ['Қуат', 'Вт'], ['Ток күші', 'А'], ['Кернеу', 'В'], ['Кедергі', 'Ом']];
    let open = [], moves = 0, found = 0, lock = false;
    const start = () => {
      open = []; moves = 0; found = 0; lock = false; $('#mmv').textContent = '0'; $('#mpr').textContent = '0 / 8'; $('#mres').textContent = 'Аз жүріспен бәрін тауып көр!';
      const cards = shuffle(PAIRS.flatMap((p, i) => [[p[0], i], [p[1], i]]));
      $('#mem').innerHTML = cards.map(([t, i]) => `<button class="mc" data-k="${i}" data-t="${t}" aria-label="Жабық карта">${t}</button>`).join('');
    };
    $('#mem').addEventListener('click', e => {
      const c = e.target.closest('.mc'); if (!c || lock || c.classList.contains('open') || c.classList.contains('done')) return;
      c.classList.add('open'); c.setAttribute('aria-label', c.dataset.t); open.push(c);
      if (open.length === 2) {
        moves++; $('#mmv').textContent = moves; lock = true;
        const [a, b] = open;
        setTimeout(() => {
          if (a.dataset.k === b.dataset.k) { a.className = b.className = 'mc done'; found++; $('#mpr').textContent = found + ' / 8'; if (found === 8) $('#mres').textContent = `Жарайсың! ${moves} жүрісте бәрін таптың.`; }
          else { a.classList.remove('open'); b.classList.remove('open'); a.setAttribute('aria-label', 'Жабық карта'); b.setAttribute('aria-label', 'Жабық карта'); }
          open = []; lock = false;
        }, a.dataset.k === b.dataset.k ? 250 : 800);
      }
    });
    $('#mgo').onclick = start; start();
  } },

{ id: 'lever', name: 'Иінтіректі теңестір',
  html: `<div class="lab panel"><div class="gstage lever"><svg viewBox="40 40 560 260" id="lsv" role="img" aria-label="Иінтірек"></svg>
    <p style="margin:10px 0 6px;font-weight:800">Жүкті таңда, сосын оң жақтағы ілгекті бас:</p><div class="row" id="lpeg"></div></div>
    <div class="ctrl"><h3>Иінтіректі теңестір</h3><p>Сол жақтағы қызыл жүктер бекітілген. Көк жүктерді оң жақтағы ілгектерге қойып, иінтіректі теңестір: F₁l₁ = F₂l₂. Қойылған жүкті басып, қайта алуға болады.</p>
    <div class="read"><div>Деңгей<b id="llv">1 / 5</b></div><div>Сол : Оң<b id="lmo">–</b></div></div>
    <div><b>Жүктерің:</b><div class="row" id="linv" style="margin-top:8px"></div></div>
    <div class="row"><button class="btn g" id="lclr">Тазалау</button><button class="btn r" id="lnext" hidden>Келесі деңгей →</button></div><div class="res" id="lres"></div></div></div>`,
  init() {
    const LV = [{ L: [[3, 2]], inv: [2] }, { L: [[4, 3]], inv: [3] }, { L: [[5, 2], [2, 5]], inv: [4, 2] }, { L: [[6, 4]], inv: [5, 1] }, { L: [[3, 6], [4, 1]], inv: [3, 2, 1] }];
    let lv = 0, placed = [], sel = null;
    const inv = () => { const left = LV[lv].inv.map((m, i) => ({ m, i })); return left.filter(w => !placed.some(p => p.i === w.i)); };
    const mom = arr => arr.reduce((s, [m, d]) => s + m * d, 0);
    const draw = () => {
      const L = LV[lv].L, Rm = mom(placed.map(p => [p.m, p.d])), Lm = mom(L), ang = Math.max(-12, Math.min(12, (Rm - Lm) * 1.2));
      const box = (m, d, side, stack, id) => { const s = 24 + m * 4, x = 320 + side * d * 40 - s / 2, y = 150 - s - stack; const col = side < 0 ? '#e63946' : '#1d4ed8';
        return `<g ${id !== undefined ? `data-rm="${id}" style="cursor:pointer"` : ''}><rect x="${x}" y="${y}" width="${s}" height="${s}" rx="4" fill="${col}" stroke="#111" stroke-width="2.5"/><text x="${x + s / 2}" y="${y + s / 2 + 5}" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="14" fill="#fff">${m}</text></g>`; };
      const stacks = {}; const put = (k, s) => { const v = stacks[k] || 0; stacks[k] = v + s; return v; };
      let items = L.map(([m, d]) => box(m, d, -1, put('L' + d, 24 + m * 4))).join('');
      items += placed.map(p => box(p.m, p.d, 1, put('R' + p.d, 24 + p.m * 4), p.i)).join('');
      const pegs = [1, 2, 3, 4, 5, 6].map(d => `<g><circle cx="${320 - d * 40}" cy="160" r="5" fill="#111"/><circle class="peg" data-peg="${d}" cx="${320 + d * 40}" cy="160" r="9" fill="${sel !== null ? '#ffd23f' : '#fff'}" stroke="#111" stroke-width="2.5"/><text x="${320 + d * 40}" y="186" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="13" fill="#111">${d}</text><text x="${320 - d * 40}" y="186" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="13" fill="#111">${d}</text></g>`).join('');
      $('#lsv').innerHTML = `<rect width="640" height="300" fill="#dff3ff"/><rect y="262" width="640" height="38" fill="#7cb342"/>
        <path d="M290 262h60l-30-92z" fill="#6d6d6d" stroke="#111" stroke-width="3"/>
        <g style="transform:rotate(${ang}deg);transform-origin:320px 160px;transition:transform .5s"><rect x="62" y="150" width="516" height="16" rx="6" fill="#c9934f" stroke="#111" stroke-width="3"/>${pegs}${items}</g>
        <circle cx="320" cy="160" r="7" fill="#ffd23f" stroke="#111" stroke-width="2.5"/>`;
      $('#lmo').textContent = `${Lm} : ${Rm}`;
      $('#llv').textContent = `${lv + 1} / ${LV.length}`;
      $('#linv').innerHTML = inv().map(w => `<button class="btn ${sel === w.i ? 'r' : 'b'}" data-w="${w.i}">${w.m} кг</button>`).join('') || '<span>Бәрі қойылды</span>';
      $('#lpeg').innerHTML = [1, 2, 3, 4, 5, 6].map(d => `<button class="btn g" data-pg="${d}" ${sel === null ? 'disabled' : ''}>${d}</button>`).join('');
      const bal = placed.length && Rm === Lm;
      $('#lres').textContent = bal ? `Тепе-теңдік! ${L.map(([m, d]) => m + '·' + d).join(' + ')} = ${placed.map(p => p.m + '·' + p.d).join(' + ')} = ${Lm}` : Rm > Lm ? 'Оң жақ ауыр: жүкті тіреуге жақындат.' : placed.length ? 'Сол жақ ауыр: жүкті тіреуден алыстат немесе тағы жүк қос.' : `Сол жақ моменті: ${L.map(([m, d]) => m + '·' + d).join(' + ')} = ${Lm}`;
      $('#lnext').hidden = !bal || lv === LV.length - 1;
      if (bal && lv === LV.length - 1) $('#lres').textContent += '. Барлық деңгейден өттің!';
    };
    const place = d => { if (sel === null) return; placed.push({ i: sel, m: LV[lv].inv[sel], d }); sel = null; draw(); };
    $('#lsv').addEventListener('click', e => { const pg = e.target.closest('[data-peg]'); if (pg) return place(+pg.dataset.peg); const rm = e.target.closest('[data-rm]'); if (rm) { placed = placed.filter(p => p.i !== +rm.dataset.rm); draw(); } });
    $('#lpeg').addEventListener('click', e => { const b = e.target.closest('[data-pg]'); if (b) place(+b.dataset.pg); });
    $('#linv').addEventListener('click', e => { const b = e.target.closest('[data-w]'); if (b) { sel = +b.dataset.w; draw(); } });
    $('#lclr').onclick = () => { placed = []; sel = null; draw(); };
    $('#lnext').onclick = () => { lv++; placed = []; sel = null; draw(); };
    draw();
  } }
];

const tabs = $('#gametabs'), box = $('#gamebox'); let stop = null;
tabs.innerHTML = GAMES.map(s => `<button class="tab" role="tab" aria-selected="false" data-s="${s.id}">${s.name}</button>`).join('');
const openGame = id => {
  const s = GAMES.find(x => x.id === id) || GAMES[0];
  tabs.querySelectorAll('.tab').forEach(b => b.setAttribute('aria-selected', String(b.dataset.s === s.id)));
  if (stop) stop(); box.innerHTML = s.html; stop = s.init() || null;
};
tabs.addEventListener('click', e => { const b = e.target.closest('.tab'); if (b) openGame(b.dataset.s); });
window.PC.openGame = openGame;
openGame('race');
window.PC.route();
}

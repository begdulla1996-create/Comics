{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const P = window.PROBLEMS, TP = window.TOPICS, TF = window.TF;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const fmt = n => (Math.round(n * 1000) / 1000).toString().replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const LV = { A: 'A · базалық', B: 'B · орта', C: 'C · жоғары' };
const idx = slug => P.findIndex(p => p.slug === slug);

/* ---------------- store: local accounts ---------------- */
const KEY = 'pc-comics-v2';
let DB = { users: {}, cur: null };
try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && s.users) DB = s; } catch (e) {}
const GUEST = { name: 'Қонақ', cls: '', res: {}, tf: {}, watched: {}, games: {} };
const API = 'https://script.google.com/macros/s/AKfycbwu3e56YFp7zLysy45YXyvyMbU27HAUY6kVqF2Cs2eBtNx_zI4nmH-8R9w4XaA32Znihg/exec', SITE = 'comics';
const cloud = { ok: null, rows: null, at: '' };
const api = body => fetch(API, { method: 'POST', body: JSON.stringify(Object.assign({ site: SITE }, body)) }).then(r => r.json());
let pushT = 0;
const push = () => { const u = DB.users[DB.cur]; if (!u || !u.pin) return; clearTimeout(pushT); pushT = setTimeout(() => { const all = score(u), tf = Object.values(u.tf || {}).reduce((a, b) => a + b.length, 0); api({ action: 'save', name: u.name, pin: u.pin, score: { all, p: all - tf, t: tf, f: 0, n: solvedN(u) }, data: { res: u.res, tf: u.tf, watched: u.watched, games: u.games, r: u.r || null } }).then(r => { cloud.ok = !!r.ok; loadBoard(); }).catch(() => { cloud.ok = false; renderBoard(); }); }, 1200); };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(DB)); } catch (e) {} push(); };
function loadBoard() { fetch(API + '?site=' + SITE).then(r => r.json()).then(j => { if (j.ok) { cloud.rows = j.board; cloud.ok = true; const d = new Date(); cloud.at = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); renderBoard(); } }).catch(() => { cloud.ok = false; renderBoard(); }); }
const U = () => DB.users[DB.cur] || GUEST;
const logged = () => !!DB.users[DB.cur];
const res = slug => { const u = U(); return u.res[slug] || (u.res[slug] = { tries: 0, solved: false, pts: 0, hint: false, sol: false, parts: {}, at: null }); };
const score = (u = U()) => Object.values(u.res).reduce((s, r) => s + (r.pts || 0), 0) + Object.values(u.tf || {}).reduce((s, a) => s + a.length, 0);
const solvedN = (u = U()) => Object.values(u.res).filter(r => r.solved).length;
const today = () => { const d = new Date(); return `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };
function head() { $('#mename').textContent = logged() ? U().name : 'Кіру / Тіркелу'; $('#mepts').textContent = score() + ' ұпай'; }
function toast(t) { const el = $('#toast'); el.textContent = t; el.hidden = false; clearTimeout(toast.h); toast.h = setTimeout(() => el.hidden = true, 2200); }

window.APP = {
  tfHit(topic, i) { const u = U(); u.tf = u.tf || {}; const a = u.tf[topic] || (u.tf[topic] = []); if (a.includes(i)) return false; a.push(i); save(); head(); return true; },
  tfDone(topic) { return (U().tf || {})[topic] || []; },
  gameRec(k, v, better) { const u = U(); u.games = u.games || {}; if (u.games[k] == null || better(v, u.games[k])) { u.games[k] = v; save(); return true; } return false; },
  logged
};

/* ---------------- auth dialog ---------------- */
function auth(msg) {
  const d = $('#auth');
  $('#authbox').innerHTML = `<h3>Кіру / Тіркелу</h3>${msg ? `<p class="think" style="margin:0">${msg}</p>` : ''}<p style="margin:0;color:var(--mut);font-size:15px">Бірінші рет кірсең, аккаунт өзі ашылады. Келесі жолы кез келген телефоннан не компьютерден осы аты-жөніңмен және PIN-іңмен кір.</p>
  <label for="au-name">Аты-жөнің</label><input id="au-name" maxlength="40" autocomplete="off" placeholder="Мысалы, Әлихан Серікұлы">
  <label for="au-cls">Сынып</label><input id="au-cls" maxlength="8" autocomplete="off" placeholder="7Ә">
  <label for="au-pin">4 таңбалы PIN</label><input id="au-pin" inputmode="numeric" maxlength="4" autocomplete="off">
  <p class="err" id="au-err"></p><div class="rowb"><button class="btn r" id="au-go" type="button">Кіру</button><button class="btn g" id="au-x" type="button">Жабу</button></div>`;
  const err = t => $('#au-err').textContent = t, btn = $('#au-go');
  $('#au-x').onclick = () => d.close();
  const pick = x => ({ res: x.res || {}, tf: x.tf || {}, watched: x.watched || {}, games: x.games || {}, r: x.r || null });
  const finish = (name, cls, pin, data, created, offline) => {
    const id = 'u:' + name.toLowerCase(), old = DB.users[id];
    const cand = [data, old && old.pin === pin ? old : null].filter(Boolean).map(pick);
    const u = { name, cls, pin, created: (old && old.created) || today(), res: {}, tf: {}, watched: {}, games: {} };
    if (cand.length) Object.assign(u, cand.sort((a, b) => score(b) - score(a))[0]);
    else if (created) { Object.assign(u, pick(GUEST)); GUEST.res = {}; GUEST.tf = {}; GUEST.watched = {}; GUEST.games = {}; GUEST.r = null; }
    DB.users[id] = u; DB.cur = id; save(); d.close(); head(); route(); loadBoard();
    toast(offline ? 'Сервер қолжетімсіз: нәтиже әзірге осы құрылғыда' : created ? 'Аккаунт ашылды!' : 'Қош келдің, ' + name + '!');
  };
  btn.onclick = () => {
    const name = $('#au-name').value.trim().replace(/\s+/g, ' '), cls = $('#au-cls').value.trim(), pin = $('#au-pin').value.trim();
    if (name.length < 2) return err('Аты-жөніңді жаз.'); if (!/^\d{4}$/.test(pin)) return err('PIN 4 саннан тұруы керек.');
    btn.disabled = true; btn.textContent = 'Күте тұр…'; err('');
    api({ action: 'login', name, cls, pin }).then(r => {
      if (!r.ok) { btn.disabled = false; btn.textContent = 'Кіру'; return err(r.err === 'PIN қате' ? 'PIN қате. Бұл есім бұрын тіркелген: өз PIN-іңді жаз. Басқа оқушы болсаң, тегіңді қосып жаз.' : r.err || 'Қате'); }
      finish(name, r.cls || cls, pin, r.data, r.created, false);
    }).catch(() => { const old = DB.users['u:' + name.toLowerCase()]; if (old && old.pin !== pin) { btn.disabled = false; btn.textContent = 'Кіру'; return err('PIN қате.'); } finish(name, cls, pin, null, !old, true); });
  };
  try { d.showModal(); } catch (e) { d.setAttribute('open', ''); }
}
$('#mebtn').onclick = () => logged() ? (location.hash = '#me') : auth();

/* ---------------- theory figures ---------------- */
const tx = (x, y, s, c = 'var(--ink)', z = 15, a = 'middle') => `<text x="${x}" y="${y}" font-family="Nunito,sans-serif" font-weight="800" font-size="${z}" fill="${c}" text-anchor="${a}">${s}</text>`;
const ar = (x1, y1, x2, y2, c = 'var(--red)', w = 4) => { const a = Math.atan2(y2 - y1, x2 - x1), h = 12; return `<line x1="${x1}" y1="${y1}" x2="${x2 - Math.cos(a) * 6}" y2="${y2 - Math.sin(a) * 6}" stroke="${c}" stroke-width="${w}"/><polygon points="${x2},${y2} ${x2 - h * Math.cos(a - .45)},${y2 - h * Math.sin(a - .45)} ${x2 - h * Math.cos(a + .45)},${y2 - h * Math.sin(a + .45)}" fill="${c}"/>`; };
const axes = (xl, yl) => `${ar(50, 220, 400, 220, 'var(--ink)', 2.5)}${ar(50, 220, 50, 18, 'var(--ink)', 2.5)}${tx(396, 244, xl, 'var(--ink)', 15, 'end')}${tx(58, 26, yl, 'var(--ink)', 15, 'start')}`;
const pl = (pts, c = 'var(--red)', w = 4, d = '') => `<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" ${d ? `stroke-dasharray="${d}"` : ''}/>`;
const FIG = {
  avg: () => axes('t, с', 's, м') + pl([[50, 220], [290, 100], [370, 34]]) + pl([[50, 220], [370, 34]], 'var(--blu)', 3, '7 6') + tx(170, 150, 's₁ = ϑ₁t₁', 'var(--red)') + tx(355, 90, 's₂', 'var(--red)') + tx(250, 196, 'ϑорт = s/t', 'var(--blu)'),
  acc: () => axes('t', 'ϑ') + `<polygon points="50,220 300,60 300,220" fill="var(--yel)" opacity=".7"/>` + pl([[50, 220], [300, 60]]) + tx(215, 190, 's = ϑt/2', '#111', 16) + tx(320, 64, 'ϑmax', 'var(--red)', 15, 'start') + `<line x1="300" y1="60" x2="300" y2="220" stroke="var(--ink)" stroke-dasharray="5 5"/>`,
  rel: () => `<rect x="10" y="40" width="400" height="180" rx="14" fill="#4fb3f2" opacity=".35"/>${[80, 130, 180].map(y => `<path d="M30 ${y}q20-8 40 0t40 0" stroke="#1d5fa8" stroke-width="3" fill="none"/>`).join('')}` + ar(90, 100, 250, 100, 'var(--blu)') + ar(250, 100, 330, 100, 'var(--red)') + ar(90, 140, 330, 140, 'var(--grn)') + tx(170, 90, 'ϑ', 'var(--blu)', 18) + tx(290, 90, 'u', 'var(--red)', 18) + tx(210, 166, 'ϑ + u (ағыспен)', 'var(--grn)', 16) + ar(330, 190, 170, 190, 'var(--blu)') + ar(170, 196, 250, 196, 'var(--red)') + tx(250, 222, 'ϑ − u (қарсы)', 'var(--ink)', 15),
  fall: () => axes('t, с', 'h, м') + pl(Array.from({ length: 21 }, (_, i) => [50 + i * 16, 220 - (i / 20) ** 2 * 190])) + tx(250, 120, 'h = gt²/2', 'var(--red)', 17) + pl([[50, 220], [370, 60]], 'var(--blu)', 3, '7 6') + tx(330, 52, 'ϑ = gt', 'var(--blu)', 15),
  newton: () => `<rect x="0" y="190" width="420" height="16" fill="var(--mut)" opacity=".4"/><rect x="150" y="120" width="110" height="70" rx="6" fill="var(--tint)" stroke="var(--line)" stroke-width="3"/>` + ar(260, 150, 370, 90) + tx(380, 84, 'F', 'var(--red)', 18, 'start') + tx(300, 140, 'α', 'var(--ink)', 16) + ar(150, 180, 70, 180, 'var(--blu)') + tx(80, 170, 'Fүйк', 'var(--blu)', 15) + ar(205, 120, 205, 40, 'var(--grn)') + tx(220, 46, 'N', 'var(--grn)', 18, 'start') + ar(205, 160, 205, 250, 'var(--ink)') + tx(220, 248, 'mg', 'var(--ink)', 17, 'start'),
  moment: () => `<polygon points="190,200 230,200 210,150" fill="var(--mut)"/><rect x="40" y="140" width="340" height="12" rx="4" fill="#c9934f" stroke="var(--line)" stroke-width="2"/>` + ar(70, 152, 70, 230, 'var(--red)') + ar(340, 152, 340, 210, 'var(--blu)') + `<line x1="70" y1="120" x2="210" y2="120" stroke="var(--ink)" stroke-width="2"/><line x1="210" y1="120" x2="340" y2="120" stroke="var(--ink)" stroke-width="2"/>` + tx(140, 112, 'l₁', 'var(--ink)', 17) + tx(275, 112, 'l₂', 'var(--ink)', 17) + tx(70, 250, 'F₁', 'var(--red)', 17) + tx(340, 232, 'F₂', 'var(--blu)', 17) + tx(210, 36, 'F₁l₁ = F₂l₂', 'var(--ink)', 19),
  impulse: () => `${tx(60, 40, 'дейін', 'var(--mut)', 15, 'start')}<rect x="40" y="56" width="80" height="44" rx="6" fill="var(--red)"/><rect x="250" y="56" width="80" height="44" rx="6" fill="var(--blu)"/>` + ar(120, 78, 200, 78) + tx(80, 84, 'm₁', '#fff', 16) + tx(290, 84, 'm₂', '#fff', 16) + tx(160, 70, 'ϑ', 'var(--red)', 16) + `${tx(60, 150, 'кейін', 'var(--mut)', 15, 'start')}<rect x="150" y="166" width="80" height="44" rx="6" fill="var(--red)"/><rect x="230" y="166" width="80" height="44" rx="6" fill="var(--blu)"/>` + ar(310, 188, 390, 188, 'var(--grn)') + tx(350, 178, 'u', 'var(--grn)', 17) + tx(210, 246, '(m₁ + m₂)u = m₁ϑ', 'var(--ink)', 16),
  energy: () => axes('', 'E, МДж') + [['Ep', 210, 'var(--blu)'], ['Ek₁', 62.5, 'var(--yel)'], ['Ek₂', 22.5, 'var(--yel)'], ['|A|', 250, 'var(--red)']].map(([n, v, c], i) => `<rect x="${80 + i * 80}" y="${220 - v * .75}" width="52" height="${v * .75}" fill="${c}" stroke="var(--line)" stroke-width="2"/>${tx(106 + i * 80, 240, n)}${tx(106 + i * 80, 212 - v * .75, String(v).replace('.', ','), 'var(--ink)', 14)}`).join(''),
  osc: () => axes('t', 'x') + pl(Array.from({ length: 61 }, (_, i) => [50 + i * 5.5, 120 - 70 * Math.sin(i / 60 * 4 * Math.PI)]), 'var(--red)', 4) + `<line x1="50" y1="40" x2="215" y2="40" stroke="var(--blu)" stroke-width="3"/>` + tx(132, 32, 'T', 'var(--blu)', 18) + tx(300, 36, 'T = 2π√(m/k)', 'var(--ink)', 16),
  sound: () => tx(20, 40, 'Ауа · 340 м/с', 'var(--ink)', 15, 'start') + pl(Array.from({ length: 81 }, (_, i) => [20 + i * 4.8, 80 - 22 * Math.sin(i / 80 * 12 * Math.PI)]), 'var(--yel)', 4) + tx(20, 146, 'Су · 1480 м/с', 'var(--ink)', 15, 'start') + pl(Array.from({ length: 81 }, (_, i) => [20 + i * 4.8, 190 - 22 * Math.sin(i / 80 * 3 * Math.PI)]), 'var(--blu)', 4) + tx(210, 246, 'жиілік бірдей, λ әртүрлі', 'var(--mut)', 14),
  arch: () => `<rect x="90" y="110" width="240" height="120" fill="#4fb3f2" opacity=".5"/><path d="M90 50V230H330V50" fill="none" stroke="var(--line)" stroke-width="4"/><rect x="175" y="80" width="70" height="70" fill="#c8a165" stroke="var(--line)" stroke-width="3"/>` + ar(195, 115, 195, 30, 'var(--blu)') + ar(225, 115, 225, 200, 'var(--red)') + tx(180, 36, 'Fₐ', 'var(--blu)', 18, 'end') + tx(240, 200, 'mg', 'var(--red)', 18, 'start') + tx(210, 250, 'Fₐ = ρgVбат', 'var(--ink)', 16),
  press: () => axes('h, м', 'p, кПа') + pl([[50, 170], [380, 40]]) + tx(60, 182, 'p₀', 'var(--blu)', 16, 'start') + tx(250, 92, 'p = p₀ + ρgh', 'var(--red)', 17) + `<line x1="50" y1="170" x2="380" y2="170" stroke="var(--blu)" stroke-dasharray="6 6" stroke-width="2"/>`,
  heat: () => axes('τ', 't, °C') + pl([[50, 200], [110, 160], [210, 160], [300, 60], [380, 60]]) + tx(160, 150, 'балқу', 'var(--blu)', 15) + tx(340, 50, 'қайнау', 'var(--blu)', 15) + tx(230, 120, 'Q = cmΔt', 'var(--ink)', 15, 'start'),
  gas: () => axes('T, К', 'ρ') + pl(Array.from({ length: 31 }, (_, i) => { const T = 240 + i * 4; return [50 + i * 11, 220 - (1 / T - 1 / 370) * 52000]; })) + `<circle cx="${50 + 10 * 11}" cy="${220 - (1 / 280 - 1 / 370) * 52000}" r="7" fill="var(--blu)"/><circle cx="${50 + 15 * 11}" cy="${220 - (1 / 300 - 1 / 370) * 52000}" r="7" fill="var(--red)"/>` + tx(150, 70, 'ρ = pM/(RT)', 'var(--ink)', 17) + tx(160, 140, '280 К', 'var(--blu)', 14, 'start') + tx(220, 168, '300 К', 'var(--red)', 14, 'start'),
  light: () => `<rect x="340" y="30" width="10" height="190" fill="var(--mut)"/><circle cx="345" cy="28" r="12" fill="var(--yel)" stroke="var(--line)" stroke-width="2"/><line x1="0" y1="220" x2="420" y2="220" stroke="var(--ink)" stroke-width="3"/><rect x="200" y="160" width="10" height="60" fill="var(--blu)"/><circle cx="205" cy="152" r="9" fill="var(--blu)"/>` + pl([[345, 28], [100, 220]], 'var(--red)', 3, '8 6') + `<line x1="100" y1="222" x2="205" y2="222" stroke="#111" stroke-width="8"/>` + tx(152, 244, 'ℓ', 'var(--ink)', 18) + tx(275, 244, 'x', 'var(--ink)', 18) + tx(360, 120, 'H', 'var(--ink)', 18, 'start') + tx(220, 196, 'h', 'var(--ink)', 17, 'start')
};
const fig = k => `<svg viewBox="0 0 420 260" role="img" aria-label="Тақырыптың сызбасы">${FIG[k] ? FIG[k]() : ''}</svg>`;
const theoryHTML = k => { const t = TP[k]; return `<div class="th"><div class="panel"><span class="chip">${t.sec}</span><h3 style="margin:10px 0 8px">${t.name}</h3><p style="margin:0">${t.def}</p>
  <div class="fl">${t.f.map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join('')}</div><div class="tip">Есте сақта: ${t.tip}</div></div>
  <div class="panel fig">${fig(t.svg)}<p style="margin:10px 0 0;font-size:15px;color:var(--mut)">Осы тақырыптағы есептер: ${P.filter(p => p.topic === k).map(p => `<a href="#p-${p.slug}">${esc(p.title)}</a>`).join(', ')}</p></div></div>`; };

/* ---------------- views ---------------- */
const app = $('#app');
function card(p, i) {
  const r = U().res[p.slug];
  return `<a class="cc panel" href="#p-${p.slug}" data-sec="${TP[p.topic].sec}"><img src="t-${p.slug}.jpg" alt="${esc(p.title)} комиксі" loading="lazy"><span class="n">${i + 1}</span><span class="play" aria-hidden="true"></span>${r && r.solved ? `<span class="ok">✓ ${r.pts}</span>` : ''}
  <div class="bd"><h3>${esc(p.title)}</h3><div class="row"><span class="chip">${TP[p.topic].name}</span><span class="chip lv${p.lv}">${p.lv}</span></div></div></a>`;
}
function vHome() {
  const secs = [...new Set(P.map(p => TP[p.topic].sec))];
  app.innerHTML = `<section class="hero band dots"><div class="wrap"><div class="mast"><h1>PHYSICS<br>COMICS</h1><div class="fan" aria-hidden="true">${['maks', 'skyhouse', 'baqa'].map(s => `<img src="t-${s}.jpg" alt="">`).join('')}<div class="issue">Шығарылым<big>№2</big>20 видео-есеп</div></div></div>
  <p class="sub">Визуалды тапсырмалар арқылы оқушылардың физикалық ойлауын дамыту</p>
  <div class="how"><div class="panel"><b>1</b>Комиксті таңдап, видеоны соңына дейін көр</div><div class="panel"><b>2</b>Есепті шығарып, жауабыңды жаз</div><div class="panel"><b>3</b>Тексер: дұрыс болса, ұпай жинайсың</div><div class="panel"><b>4</b>Шығару жолын, теорияны, симуляцияны қара</div></div></div></section>
  <section class="band"><div class="wrap"><h2>Комикс-есептер</h2><p class="lead">Әр комиксті бас: алдымен видео ашылады. ${logged() ? `Сен ${esc(U().name)} ретінде кірдің: ${solvedN()} / ${P.length} есеп шешілді.` : 'Ұпайың сақталуы үшін жоғарыдағы «Кіру / Тіркелу» батырмасын бас.'}</p>
  <div class="filters" role="group" aria-label="Бөлім бойынша сүзгі"><button class="btn s" data-f="" aria-pressed="true">Барлығы</button>${secs.map(s => `<button class="btn s" data-f="${s}" aria-pressed="false">${s}</button>`).join('')}</div>
  <div class="wall" id="wall">${P.map(card).join('')}</div></div></section>`;
  $$('[data-f]').forEach(b => b.onclick = () => { $$('[data-f]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); $$('#wall .cc').forEach(c => c.hidden = !!b.dataset.f && c.dataset.sec !== b.dataset.f); });
}

function partHTML(p, q, i, r) {
  const done = r.parts[i];
  const inp = q.choices ? `<select id="a-${i}" ${done ? 'disabled' : ''}><option value="">— таңда —</option>${q.choices.map(c => `<option${done && c === q.ans ? ' selected' : ''}>${c}</option>`).join('')}</select>`
    : `<input id="a-${i}" inputmode="decimal" autocomplete="off" ${done ? `value="${fmt(q.ans)}" disabled` : ''}><span class="unit">${q.unit || ''}</span>`;
  return `<div class="part"><label for="a-${i}">${p.parts.length > 1 ? (i + 1) + '. ' : ''}${q.q}</label>${inp}<span class="mark" id="m-${i}">${done ? '✓' : ''}</span><p class="fb" id="f-${i}" style="width:100%"></p></div>`;
}
function vProblem(slug) {
  const i = idx(slug); if (i < 0) return vHome();
  const p = P[i], t = TP[p.topic], r = res(slug), u = U(), seen = !!(u.watched || {})[slug];
  const prev = P[(i + P.length - 1) % P.length], next = P[(i + 1) % P.length];
  app.innerHTML = `<section class="band dots"><div class="wrap">
  <div class="crumbs"><a class="btn g s" href="#home">← Барлық есептер</a><span>№${i + 1} / ${P.length}</span><a class="btn g s" href="#p-${prev.slug}">‹ Алдыңғы</a><a class="btn g s" href="#p-${next.slug}">Келесі ›</a></div>
  <div class="ptop">
    <div class="panel vbox"><video id="vid" controls playsinline preload="metadata" poster="c-${slug}.jpg" src="v-${slug}.mp4"></video>
      <div class="vnote" id="vnote">${seen ? '✓ Видео көрілді. Енді есепті шығар!' : '▶ Видеоны соңына дейін көр, сосын есеп ашылады'}</div></div>
    <div class="panel task">
      <div class="meta"><span class="chip">${t.sec}</span><span class="chip">${t.name}</span><span class="chip lv${p.lv}">${LV[p.lv]}</span></div>
      <h2>${esc(p.title)}</h2>
      <div id="taskbody"></div>
    </div>
  </div>
  <div class="tabs" role="tablist"><button class="tab" role="tab" data-t="th">Теория мен формулалар</button><button class="tab" role="tab" data-t="sim">Симуляция</button><button class="tab" role="tab" data-t="tf">Ойын: Рас па, жалған ба?</button><button class="tab" role="tab" data-t="qr">QR код</button></div>
  <div id="tabbox"></div></div></section>`;
  const body = $('#taskbody');
  const drawTask = () => {
    const unlocked = !!(U().watched || {})[slug];
    if (!unlocked) { body.innerHTML = `<div class="lock"><big>?</big>Есеп видеоны көргеннен кейін ашылады.<br><button class="btn g s" id="skip" type="button" style="margin-top:12px">Видео ашылмай тұр ма? Есепке өту</button></div>`; $('#skip').onclick = unlock; return; }
    const rr = res(slug);
    body.innerHTML = `<div class="withimg"><img class="cimg" src="c-${slug}.jpg" alt="${esc(p.title)} комиксі" id="cimg"><p>${p.text}</p></div>
      ${p.think ? `<p class="think">Ойлан: ${p.think}</p>` : ''}
      <form id="ans" novalidate>${p.parts.map((q, k) => partHTML(p, q, k, rr)).join('')}
      <div class="tools"><button class="btn r" type="submit" ${rr.solved ? 'disabled' : ''}>Тексеру</button><button class="btn g" type="button" id="hintb">Кеңес</button>
      <button class="btn b" type="button" id="solb" ${rr.tries || rr.solved ? '' : 'hidden'}>${rr.solved || rr.sol ? 'Шығару жолы мен жауабы' : 'Шығару жолы мен жауабы (ұпай берілмейді)'}</button></div></form>
      <p class="fb ${rr.solved ? 'ok' : ''}" id="tot">${rr.solved ? `Шешілді! +${rr.pts} ұпай` : rr.tries ? `Талпыныс: ${rr.tries}` : ''}</p>
      <div class="box" id="hintbox" ${rr.hint ? '' : 'hidden'}>${p.hint}</div>
      <div class="box" id="solbox" ${rr.sol || rr.solved ? '' : 'hidden'}><b>Шығару жолы:</b><ol>${p.sol.map(s => `<li>${s}</li>`).join('')}</ol></div>`;
    if (rr.solved) $('#solbox').hidden = true;
    $('#cimg').onclick = () => { $('#lbimg').src = `c-${slug}.jpg`; try { $('#lb').showModal(); } catch (e) {} };
    $('#hintb').onclick = () => { const b = $('#hintbox'); b.hidden = !b.hidden; if (!rr.solved && !rr.hint) { rr.hint = true; save(); } };
    $('#solb').onclick = () => { $('#solbox').hidden = false; if (!rr.solved && !rr.sol) { rr.sol = true; save(); $('#solb').textContent = 'Шығару жолы мен жауабы'; } $('#solbox').scrollIntoView({ block: 'nearest' }); };
    $('#ans').onsubmit = e => { e.preventDefault(); check(p, rr); };
  };
  function unlock() { const u = U(); u.watched = u.watched || {}; if (!u.watched[slug]) { u.watched[slug] = true; save(); } $('#vnote').textContent = '✓ Видео көрілді. Енді есепті шығар!'; drawTask(); }
  const v = $('#vid');
  v.addEventListener('ended', unlock);
  v.addEventListener('timeupdate', () => { if (v.duration && v.currentTime / v.duration > .9 && !(U().watched || {})[slug]) unlock(); });
  drawTask();
  const tb = $('#tabbox');
  const openTab = k => { $$('.tab').forEach(b => b.setAttribute('aria-selected', String(b.dataset.t === k))); window.SIMLIB.stop();
    if (k === 'th') tb.innerHTML = theoryHTML(p.topic);
    if (k === 'sim') window.SIMLIB.mount(tb, p.sim);
    if (k === 'tf') window.GAMELIB.tf(tb, p.topic);
    if (k === 'qr') tb.innerHTML = `<div class="panel" style="padding:20px;display:grid;grid-template-columns:minmax(0,300px) minmax(0,1fr);gap:22px;align-items:center"><img src="q-${slug}.png" alt="${esc(p.title)} QR коды" style="width:100%;image-rendering:pixelated"><div><h3>Тұрақты QR код</h3><p>Бұл кодты сканерлеген оқушы бірден осы есептің видеосына түседі. Кодты басып шығарып, сыныпқа, кітапқа не жұмыс парағына жапсыруға болады.</p><p style="overflow-wrap:anywhere"><b>Сілтеме:</b> ${window.SITE_URL}#p-${slug}</p><div class="rowb"><a class="btn b" href="q-${slug}.png" download>QR кодты жүктеу</a><a class="btn g" href="#qr">Барлық QR кодтар</a></div></div></div>`;
  };
  $$('.tab').forEach(b => b.onclick = () => openTab(b.dataset.t));
  openTab('th');
}
function close(v, a, tol) { return Math.abs(v - a) <= Math.max(Math.abs(a) * tol, 1e-9); }
function check(p, r) {
  if (!logged() && !check.warned) { check.warned = true; auth('Ұпайың сақталуы үшін кір немесе тіркел. Қонақ ретінде жалғастыруға да болады: ол үшін «Жабу» бас.'); return; }
  let all = true, any = false;
  p.parts.forEach((q, i) => {
    if (r.parts[i]) return;
    const el = $('#a-' + i), fb = $('#f-' + i), mk = $('#m-' + i), raw = el.value.trim();
    if (!raw) { all = false; fb.className = 'fb no'; fb.textContent = 'Жауапты жаз.'; return; }
    any = true; let ok = false, msg = '';
    if (q.choices) ok = raw === q.ans;
    else {
      const v = parseFloat(raw.replace(/\s/g, '').replace(',', '.')), tol = q.tol || .02;
      if (isNaN(v)) { all = false; fb.className = 'fb no'; fb.textContent = 'Сан жаз.'; return; }
      ok = close(v, q.ans, tol) || (q.alt || []).some(a => close(v, a, tol));
      if (ok && q.note) { const k = Object.keys(q.note).find(k => close(v, +k, tol)); if (k) msg = q.note[k]; }
      if (!ok && q.traps) { const k = Object.keys(q.traps).find(k => close(v, +k, .01)); if (k) msg = q.traps[k]; }
    }
    if (ok) { r.parts[i] = true; el.disabled = true; mk.textContent = '✓'; mk.style.color = 'var(--grn)'; fb.className = 'fb ok'; fb.textContent = msg || REFLEX.praise(); }
    else { all = false; mk.textContent = '✗'; mk.style.color = 'var(--red)'; fb.className = 'fb no'; fb.textContent = msg ? msg + ' ' + REFLEX.cheer() : REFLEX.cheer(); }
  });
  if (!any) return;
  r.tries++; r.at = today();
  if (p.parts.every((q, i) => r.parts[i])) {
    r.solved = true; r.pts = r.sol ? 0 : r.hint ? 7 : 10;
    $('#tot').className = 'fb ok'; $('#tot').textContent = r.pts ? `Шешілді! +${r.pts} ұпай` : 'Шешілді! Шешімді көргендіктен ұпай берілмеді.';
    $('#ans button[type=submit]').disabled = true; $('#solb').textContent = 'Шығару жолы мен жауабы'; const nn = solvedN(); if ([1, 5, 10, 15, 20].includes(nn)) REFLEX.milestone(nn, P.length); else if (r.pts) toast(`+${r.pts} ұпай!`);
  } else $('#tot').textContent = `Талпыныс: ${r.tries}`;
  $('#solb').hidden = false; save(); head();
}

function vTheory() {
  const secs = [...new Set(Object.values(TP).map(t => t.sec))];
  app.innerHTML = `<section class="band"><div class="wrap"><h2>Анықтамалық: теория, формулалар, графиктер</h2><p class="lead">Әр тақырыптың қысқаша теориясы, негізгі формулалары және сызбасы. Тақырып астында сол тақырыптағы комикс-есептердің сілтемелері бар.</p>
  <div class="filters">${Object.entries(TP).map(([k, t]) => `<a class="btn g s" href="#t-${k}">${t.name}</a>`).join('')}</div>
  ${secs.map(s => `<h3 style="margin:34px 0 14px;font-size:24px">${s}</h3>${Object.entries(TP).filter(([, t]) => t.sec === s).map(([k]) => `<div id="t-${k}" style="margin-bottom:22px">${theoryHTML(k)}</div>`).join('')}`).join('')}</div></section>`;
}
function vQR() {
  app.innerHTML = `<section class="band"><div class="wrap"><div class="noprint"><h2>Тұрақты QR кодтар</h2><p class="lead">Әр код есептің бетіне апарады: оқушы сканерлеп, видеоны көріп, есепті шығарады. Барлығын бір парақта басып шығаруға болады.</p>
  <div class="rowb" style="margin:16px 0 22px"><button class="btn r" id="pr" type="button">Басып шығару</button></div></div>
  <div class="qrgrid">${P.map((p, i) => `<figure class="panel"><img src="q-${p.slug}.png" alt="${esc(p.title)} QR коды" loading="lazy"><figcaption>№${i + 1} ${esc(p.title)}</figcaption></figure>`).join('')}</div></div></section>`;
  $('#pr').onclick = () => { try { window.print(); } catch (e) {} };
}
function vTeacher() {
  const topics = [...new Set(P.map(p => p.topic))];
  app.innerHTML = `<section class="band"><div class="wrap"><h2>Мұғалімге: есептердің жіктелуі</h2><p class="lead">20 комикс-есеп төрт өлшеммен жіктелген: тақырып (бөлім), күрделілік деңгейі (A, B, C), тапсырманың түрі және суреттегі жасырын шарт.</p>
  <h3 style="margin:26px 0 12px">Матрица: тақырып × деңгей</h3><div class="scroll panel"><table><thead><tr><th>Бөлім</th><th>Тақырып</th><th>A · базалық</th><th>B · орта</th><th>C · жоғары</th></tr></thead><tbody>
  ${topics.map(k => `<tr><td>${TP[k].sec}</td><td><b>${TP[k].name}</b></td>${['A', 'B', 'C'].map(l => `<td>${P.map((p, i) => p.topic === k && p.lv === l ? `<a href="#p-${p.slug}">№${i + 1} ${esc(p.title)}</a>` : '').filter(Boolean).join('<br>')}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
  <h3 style="margin:30px 0 12px">Есептер паспорты</h3><div class="scroll panel"><table><thead><tr><th>№</th><th>Комикс</th><th>Тақырып</th><th>Деңгей</th><th>Тапсырма түрі</th><th>Жасырын шарт / ерекшелік</th><th>Жауабы</th></tr></thead><tbody>
  ${P.map((p, i) => `<tr><td class="num">${i + 1}</td><td><a href="#p-${p.slug}">${esc(p.title)}</a></td><td>${TP[p.topic].name}</td><td>${p.lv}</td><td>${p.type}</td><td>${p.hidden}</td><td>${p.parts.map(q => q.choices ? q.ans : `${fmt(q.ans)} ${q.unit}`).join('; ')}</td></tr>`).join('')}</tbody></table></div>
  <h3 style="margin:30px 0 12px">«Қатені тап» тапсырмасына жарайтын комикстер</h3>
  <div class="panel" style="padding:18px 22px"><ul style="margin:0;padding-left:1.2em">
  <li><b>Жарқыл мен Құйын:</b> бастау нүктесі айтылмаған, суретте кейіпкерлер Жердің екі жағында тұр (0,12 с не 0,06 с).</li>
  <li><b>Томми мен Мэрри:</b> 3-кадр мен 4-кадрдың реті ауысқан: алдымен соқтығыс, содан соң бірге сырғанау.</li>
  <li><b>Алтын монеталар:</b> «кішкене бөлігі шығып тұр» дегенді «толық батқан» деп жуықтаймыз.</li>
  <li><b>Аэрон:</b> 60 м/с және 65 м/с жылдамдықпен «ұстап алу» шындықта мүмкін емес.</li>
  <li><b>Air Astana, Гигатрон:</b> g-нің мәні комиксте берілмеген, ал Гигатронда бұрыш пен масса жоқ, бірақ олар қысқарады.</li>
  <li><b>Sky House:</b> жіптердің керілу күшінің рөлін талқылау керек.</li>
  <li><b>Бобби:</b> 600 см³ — артық дерек.</li></ul></div>
  <h3 style="margin:30px 0 12px">Сабақта қолдану</h3><div class="panel" style="padding:18px 22px"><ol style="margin:0;padding-left:1.3em">
  <li>Оқушы QR кодты сканерлеп не комиксті басып, видеоны көреді.</li><li>Комикстен берілгенді жазып, жасырын шартты іздейді.</li><li>Жауабын сайтта тексереді. Кеңес ашса 7 ұпай, кеңессіз 10 ұпай алады. Шешімді алдын ала көрсе, ұпай берілмейді.</li>
  <li>Симуляцияда шамаларды өзгертіп, жауабын көзбен тексереді.</li><li>«Рас па, жалған ба?» ойынымен теорияны бекітеді.</li><li>Мұғалім «Менің нәтижем» бетіндегі оқушылар кестесінен нәтижені көреді.</li></ol></div></div></section>`;
}
function vMe() {
  if (!logged()) { app.innerHTML = `<section class="band"><div class="wrap"><div class="panel" style="padding:26px;max-width:640px"><h2>Менің нәтижем</h2><p class="lead">Нәтижеңді көру үшін аккаунтыңа кір немесе тіркел.</p><div class="rowb" style="margin-top:14px"><button class="btn r" id="lg" type="button">Кіру / Тіркелу</button></div></div>${board()}</div></section>`; $('#lg').onclick = () => auth(); return; }
  const u = U(), tfN = Object.values(u.tf || {}).reduce((s, a) => s + a.length, 0);
  app.innerHTML = `<section class="band dots"><div class="wrap"><h2>${esc(u.name)}${u.cls ? ' · ' + esc(u.cls) : ''}</h2><p class="lead">Аккаунт ашылған күн: ${u.created}</p>
  <div class="how" style="margin-top:18px"><div class="panel"><b>${score()}</b>жалпы ұпай</div><div class="panel"><b>${solvedN()} / ${P.length}</b>шешілген есеп</div><div class="panel"><b>${tfN}</b>«Рас па, жалған ба?» ұпайы</div><div class="panel"><b>${Object.keys(u.watched || {}).length}</b>көрілген видео</div></div>
  <h3 style="margin:28px 0 12px">Есептер бойынша</h3><div class="scroll panel"><table><thead><tr><th>№</th><th>Есеп</th><th>Күйі</th><th>Ұпай</th><th>Талпыныс</th><th>Соңғы әрекет</th></tr></thead><tbody>
  ${P.map((p, i) => { const r = u.res[p.slug]; return `<tr><td class="num">${i + 1}</td><td><a href="#p-${p.slug}">${esc(p.title)}</a></td><td>${r && r.solved ? '✓ шешілді' : r && r.tries ? 'шешілмеді' : '—'}</td><td class="num">${r ? r.pts : 0}</td><td class="num">${r ? r.tries : 0}</td><td>${r && r.at ? r.at : ''}</td></tr>`; }).join('')}</tbody></table></div>
  <div class="rowb" style="margin-top:18px"><button class="btn b" id="cp" type="button">Нәтижені көшіру (мұғалімге жіберу)</button><button class="btn g" id="out" type="button">Шығу</button><button class="btn g" id="sw" type="button">Басқа оқушы</button></div><p class="fb ok" id="cpm"></p>
  ${board()}</div></section>`;
  $('#cp').onclick = () => { const txt = `PHYSICS COMICS — ${u.name} ${u.cls}\nЖалпы ұпай: ${score()}\nШешілген: ${solvedN()}/${P.length}\n` + P.map((p, i) => { const r = u.res[p.slug]; return `${i + 1}. ${p.title}: ${r && r.solved ? '✓ ' + r.pts + ' ұпай' : '—'}`; }).join('\n');
    try { navigator.clipboard.writeText(txt).then(() => $('#cpm').textContent = 'Көшірілді! WhatsApp не Telegram-ға қойып, мұғаліміңе жібер.', () => $('#cpm').textContent = 'Көшіру мүмкін болмады.'); } catch (e) { $('#cpm').textContent = 'Көшіру мүмкін болмады.'; } };
  $('#out').onclick = () => { DB.cur = null; save(); head(); location.hash = '#home'; };
  $('#sw').onclick = () => { DB.cur = null; save(); head(); auth(); };
}
function board() { return `<h3 style="margin:30px 0 12px">Оқушылар рейтингі</h3><div class="panel" style="padding:14px" id="boardbox"></div>`; }
function renderBoard() {
  const el = document.getElementById('boardbox'); if (!el) return;
  const me = logged() ? U().name.toLowerCase() : '';
  const rows = (cloud.rows ? cloud.rows.map(r => ({ name: String(r.name), cls: String(r.cls || ''), all: +r.all || 0, n: +r.n || 0 })) : Object.values(DB.users).map(u => ({ name: u.name, cls: u.cls || '', all: score(u), n: solvedN(u) }))).sort((a, b) => b.all - a.all);
  const st = cloud.ok ? `🟢 Ортақ рейтинг: барлық құрылғы · ${cloud.at}` : cloud.ok === false ? '🔴 Сервер қолжетімсіз: осы құрылғыдағы рейтинг' : 'Рейтинг жүктелуде…';
  el.innerHTML = `<div class="rowb" style="justify-content:space-between;margin-bottom:10px"><span style="font-weight:800;font-size:14px">${st}</span><button class="btn g s" id="brf" type="button">Жаңарту</button></div>` + (rows.length ? `<div class="scroll"><table><thead><tr><th>Орын</th><th>Оқушы</th><th>Сынып</th><th>Ұпай</th><th>Шешілді</th></tr></thead><tbody>${rows.map((x, i) => `<tr${x.name.toLowerCase() === me ? ' style="font-weight:800;background:var(--tint)"' : ''}><td class="num">${i < 3 ? ['🥇', '🥈', '🥉'][i] : i + 1}</td><td>${esc(x.name)}</td><td>${esc(x.cls)}</td><td class="num">${x.all}</td><td class="num">${x.n} / ${P.length}</td></tr>`).join('')}</tbody></table></div>` : '<p style="margin:0">Әзірге ешкім тіркелмеген. Бірінші болып тіркел!</p>');
  document.getElementById('brf').onclick = loadBoard;
}

function vReflex() {
  const MAXC = P.length * 10 + Object.values(TF).reduce((a, b) => a + b.length, 0);
  app.innerHTML = `<section class="band dots"><div class="wrap"><h2>Рефлексия: менің суперқаһарман сапарым</h2><p class="lead">Сабақты қорытындыла: бүгін қандай кейіпкер болдың, не үйрендің, кімге алғыс айтасың? Соңында жеке куәлігіңді аласың!</p><div id="rxbox"></div></div></section>`;
  REFLEX.mount($('#rxbox'), { moodTitle: 'Бүгінгі сабақтан кейін сен қандай кейіпкерсің?', certTitle: 'Суперқаһарман куәлігі', moods: [['a', '💥', 'БАМ! Бәрін түсіндім'], ['b', '⭐', 'Көбін түсіндім'], ['c', '💭', 'Сұрақтарым бар'], ['d', '🆘', 'Көмек керек']],
    get: () => U().r, set: r => { U().r = r; save(); head(); }, who: () => ({ name: logged() ? U().name : 'Қонақ', cls: U().cls || '' }),
    summary: () => ({ pc: Math.round(score() / MAXC * 100), line: `${score()} / ${MAXC} ұпай · ${solvedN()} / ${P.length} комикс-есеп шешілді` }) });
}

/* ---------------- router ---------------- */
function route() {
  window.SIMLIB && window.SIMLIB.stop(); window.GAMELIB && window.GAMELIB.stop();
  const h = location.hash.slice(1) || 'home';
  let r = h;
  if (h.startsWith('p-')) { r = 'p'; vProblem(h.slice(2)); }
  else if (h.startsWith('t-')) { r = 'theory'; vTheory(); const el = document.getElementById(h); if (el) setTimeout(() => el.scrollIntoView(), 30); }
  else if (h === 'theory') vTheory();
  else if (h === 'games') { app.innerHTML = '<section class="band"><div class="wrap" id="gw"></div></section>'; window.GAMELIB.page($('#gw')); }
  else if (h === 'qr') vQR();
  else if (h === 'teacher') vTeacher();
  else if (h === 'reflex') vReflex();
  else if (h === 'me') { vMe(); renderBoard(); loadBoard(); }
  else { r = 'home'; vHome(); }
  $$('.nav a').forEach(a => a.classList.toggle('on', a.dataset.r === r));
  if (!h.startsWith('t-')) window.scrollTo(0, 0);
  head();
}
window.addEventListener('hashchange', route);
setInterval(() => { if (document.getElementById('boardbox')) loadBoard(); }, 60000);
$('#lbx').onclick = () => $('#lb').close();
$('#lb').addEventListener('click', e => { if (e.target.id === 'lb') e.target.close(); });
route();
}

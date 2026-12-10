/* PHYSICS COMICS — мадақтау, конфетти және креативті рефлексия */
(function () {
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const pick = a => a[Math.floor(Math.random() * a.length)];
const PRAISE = ['Керемет! Сен — нағыз физиксің! 🚀', 'Дәл таптың! Ньютон да мақтанар еді! 🍎', 'Жарайсың! Орбитаға шықтың! 🛰️', 'Тамаша! Физика заңдары сенің досың! ⭐', 'Бәрекелді! Тағы бір қадам жұлдыздарға! ✨', 'Ғажап! Ойың ғарыштық жылдамдықпен жұмыс істейді! ⚡', 'Мықтысың! Бұл есепті жеңдің! 💪', 'Өте жақсы! Ғалымдар дәл осылай ойлайды! 🔭', 'Супер! Миың — нағыз зымыран қозғалтқышы! 🔥', 'Дұрыс! Сенің логикаң мінсіз! 🎯'];
const CHEER = ['Қателік — үйренудің бір қадамы. Тағы байқап көр! 🌱', 'Ғарышкерлер де бірден ұшпаған. Кеңесті ашып көр! 🚀', 'Жақындап қалдың! Бірліктер мен формуланы тексер. 🔍', 'Берілме! Әр қате сені мықтырақ етеді. 💪', 'Тоқта, ойлан, қайта есепте — сен міндетті түрде табасың! 🧠', 'Ньютон да көп рет қателескен. Тағы бір талпыныс! 🍎'];
function css() {
  if (document.getElementById('rx-css')) return;
  const st = document.createElement('style'); st.id = 'rx-css';
  st.textContent = `.rx-conf{position:fixed;inset:0;pointer-events:none;z-index:80;overflow:hidden}.rx-conf i{position:absolute;top:-20px;width:10px;height:14px;border-radius:2px;animation:rxfall 2.6s linear forwards}@keyframes rxfall{to{transform:translate(var(--dx),110vh) rotate(720deg)}}
.rx-big{position:fixed;left:50%;top:22%;transform:translate(-50%,-50%) scale(.6);z-index:81;background:var(--yel);color:#111;border:4px solid #111;border-radius:16px;box-shadow:8px 8px 0 #111;padding:18px 26px;text-align:center;font:900 clamp(20px,3vw,30px)/1.2 Unbounded,sans-serif;max-width:90vw;animation:rxpop .45s cubic-bezier(.2,1.6,.4,1) forwards}.rx-big small{display:block;font:800 16px Nunito,sans-serif;margin-top:6px}@keyframes rxpop{to{transform:translate(-50%,-50%) scale(1)}}
.rx{display:grid;gap:22px;margin-top:22px}.rx .panel{padding:20px 22px}.rx h3{margin-bottom:12px}
.rx-moods{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}.rx-mood{border:3px solid var(--line);border-radius:12px;background:var(--bg);color:var(--ink);padding:14px 10px;text-align:center;cursor:pointer;font-weight:800;font-size:15px;min-height:44px}.rx-mood span{display:block;font-size:40px;line-height:1.2}.rx-mood[aria-pressed=true]{background:var(--yel);color:#111;box-shadow:4px 4px 0 var(--line);transform:translateY(-3px)}
.rx-q{display:flex;flex-direction:column;gap:6px;margin-bottom:12px}.rx-q label{font-weight:800}.rx textarea,.rx select{width:100%;min-height:46px;padding:10px 12px;border:3px solid var(--line);border-radius:10px;background:var(--bg);color:var(--ink);font:16px Nunito,sans-serif}.rx textarea{min-height:70px;resize:vertical}
.rx-stars{display:flex;gap:6px}.rx-stars button{font-size:34px;background:none;border:0;cursor:pointer;color:#c7c9d1;min-width:44px;min-height:44px;line-height:1}.rx-stars button.on{color:#f5b301}
.rx-chips{display:flex;flex-wrap:wrap;gap:8px;margin:4px 0 10px}.rx-chips button{border:2px solid var(--line);border-radius:999px;background:var(--paper);color:var(--ink);padding:6px 12px;font-weight:700;cursor:pointer;font-size:14px}
.rx-cert{position:relative;border:6px double #111;border-radius:14px;background:linear-gradient(135deg,#fff7cc,#ffe27a);color:#111;padding:26px 28px;text-align:center;overflow:hidden}.rx-cert h3{font:900 clamp(20px,3vw,30px) Unbounded,sans-serif;color:#d62839;margin:4px 0 6px}.rx-cert .nm{font:900 clamp(22px,3.4vw,34px) Unbounded,sans-serif;margin:8px 0}.rx-cert .pc{font:900 46px Unbounded,sans-serif;color:#1d4ed8}.rx-cert p{margin:8px auto;max-width:60ch}.rx-cert .emo{font-size:54px}.rx-cert .note{background:#fff;border:2px dashed #111;border-radius:10px;padding:10px 14px;margin:12px auto 0;max-width:56ch;text-align:left;font-size:15px}
@media(max-width:600px){.rx-moods{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (prefers-reduced-motion:reduce){.rx-conf{display:none}.rx-big{animation:none;transform:translate(-50%,-50%)}}`;
  document.head.appendChild(st);
}
function confetti(n = 90) {
  css(); const box = document.createElement('div'); box.className = 'rx-conf'; const cols = ['#ffd23f', '#d62839', '#1d4ed8', '#178a4c', '#f472b6', '#fff'];
  for (let i = 0; i < n; i++) { const c = document.createElement('i'); c.style.left = Math.random() * 100 + 'vw'; c.style.background = pick(cols); c.style.setProperty('--dx', (Math.random() * 200 - 100) + 'px'); c.style.animationDelay = Math.random() * .6 + 's'; c.style.animationDuration = 2 + Math.random() * 1.5 + 's'; box.appendChild(c); }
  document.body.appendChild(box); setTimeout(() => box.remove(), 4200);
}
function celebrate(title, sub) {
  css(); confetti(); const el = document.createElement('div'); el.className = 'rx-big'; el.setAttribute('role', 'status'); el.innerHTML = esc(title) + (sub ? `<small>${esc(sub)}</small>` : ''); document.body.appendChild(el); setTimeout(() => el.remove(), 2800);
}
function milestone(n, total) {
  const M = { 1: ['Алғашқы жеңіс! 🎉', 'Бірінші есеп шешілді. Жолың ашық болсын!'], 5: ['5 есеп! 🔥', 'Сен қызып алдың, тоқтама!'], 10: ['10 есеп! 🚀', 'Жартысынан астың — нағыз ғарышкерсің!'], 15: ['15 есеп! ⭐', 'Мәреге аз қалды!'] };
  if (n === total) return celebrate('БАРЛЫҒЫ ШЕШІЛДІ! 🏆', 'Сен — чемпионсың! Мақтанышпен рефлексия жаса.');
  if (M[n]) celebrate(M[n][0], M[n][1]);
}
function verdict(pc) {
  return pc >= 85 ? 'Сен — нағыз командирсің! Білімің биік орбитада: енді сені ештеңе тоқтата алмайды.' : pc >= 65 ? 'Сен орбитадасың! Тағы аздап еңбек — және жұлдыздарға жетесің.' : pc >= 40 ? 'Ұшу басталды! Конспектті қайталап, тағы бір рет байқап көр — сен міндетті түрде жетесің.' : 'Әр ұлы жол бірінші қадамнан басталады. Қиын жерлерді белгіле, оларды бірге шешеміз!';
}
const TO = ['Мұғаліміме', 'Сыныптасыма', 'Ата-анама', 'Өзіме'];
const THX = ['Түсінікті түсіндіргеніңіз үшін рахмет!', 'Көмектескенің үшін алғысым шексіз!', 'Маған сенгендеріңіз үшін рахмет!', 'Берілмегенім үшін өзіме рақмет!', 'Бірге шешкен есептер үшін рахмет, досым!'];
function mount(el, o) {
  css(); const r = Object.assign({ mood: '', s1: '', s2: '', s3: '', stars: 0, diff: '', to: TO[0], thanks: '', at: '' }, o.get() || {});
  const draw = () => {
    const me = o.who(), sm = o.summary(), mood = o.moods.find(m => m[0] === r.mood);
    el.innerHTML = `<div class="rx">
    <div class="panel"><h3>1. ${o.moodTitle}</h3><div class="rx-moods">${o.moods.map(([k, e, t]) => `<button type="button" class="rx-mood" data-m="${k}" aria-pressed="${r.mood === k}"><span>${e}</span>${t}</button>`).join('')}</div></div>
    <div class="panel"><h3>2. Аяқталмаған сөйлемдер</h3>
      <div class="rx-q"><label for="rx1">Бүгін мен үйрендім…</label><textarea id="rx1" maxlength="300">${esc(r.s1)}</textarea></div>
      <div class="rx-q"><label for="rx2">Маған қиын болғаны…</label><textarea id="rx2" maxlength="300">${esc(r.s2)}</textarea></div>
      <div class="rx-q"><label for="rx3">Келесі жолы мен…</label><textarea id="rx3" maxlength="300">${esc(r.s3)}</textarea></div></div>
    <div class="panel"><h3>3. Бағала</h3><p style="margin:0 0 6px;font-weight:700">Тапсырмалар саған қаншалықты ұнады?</p>
      <div class="rx-stars" role="group" aria-label="Бағалау">${[1, 2, 3, 4, 5].map(n => `<button type="button" data-s="${n}" class="${n <= r.stars ? 'on' : ''}" aria-label="${n} жұлдыз">★</button>`).join('')}</div>
      <div class="rx-q" style="margin-top:10px"><label for="rxd">Тапсырмалардың қиындығы</label><select id="rxd"><option value="">— таңда —</option>${['Оңай болды', 'Дәл өзіме лайық', 'Қиын болды'].map(t => `<option${r.diff === t ? ' selected' : ''}>${t}</option>`).join('')}</select></div></div>
    <div class="panel"><h3>4. Алғыс жұлдызы ⭐</h3><p style="margin:0 0 8px">Бүгін кімге алғыс айтқың келеді?</p>
      <div class="rx-q"><label for="rxt">Кімге</label><select id="rxt">${TO.map(t => `<option${r.to === t ? ' selected' : ''}>${t}</option>`).join('')}</select></div>
      <div class="rx-chips">${THX.map(t => `<button type="button" data-c="${esc(t)}">${t}</button>`).join('')}</div>
      <div class="rx-q"><label for="rxx">Алғыс сөзің</label><textarea id="rxx" maxlength="300">${esc(r.thanks)}</textarea></div>
      <div class="rowb"><button type="button" class="btn r" id="rxgo">Рефлексияны сақтау</button><span class="fb" id="rxm"></span></div></div>
    ${r.at ? `<div class="rx-cert"><div class="emo">${mood ? mood[1] : '🏅'}</div><div style="font-weight:800">PHYSICS COMICS</div><h3>${o.certTitle}</h3><div>Осы куәлік берілді:</div><div class="nm">${esc(me.name)}${me.cls ? ' · ' + esc(me.cls) : ''}</div>
      <div class="pc">${sm.pc} %</div><p><b>${verdict(sm.pc)}</b></p><p>${esc(sm.line)}</p>
      ${r.s1 ? `<div class="note"><b>Бүгін үйрендім:</b> ${esc(r.s1)}</div>` : ''}${r.thanks ? `<div class="note">⭐ <b>${esc(r.to)}:</b> ${esc(r.thanks)}</div>` : ''}
      <p style="font-size:14px">${'★'.repeat(r.stars)}${'☆'.repeat(5 - r.stars)} · ${esc(r.at)}</p>
      <div class="rowb" style="justify-content:center"><button type="button" class="btn b s" id="rxcp">Мұғалімге көшіру</button></div><p class="fb" id="rxcm"></p></div>` : ''}</div>`;
    const keep = () => { r.s1 = el.querySelector('#rx1').value.trim(); r.s2 = el.querySelector('#rx2').value.trim(); r.s3 = el.querySelector('#rx3').value.trim(); r.diff = el.querySelector('#rxd').value; r.to = el.querySelector('#rxt').value; r.thanks = el.querySelector('#rxx').value.trim(); };
    el.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { keep(); r.mood = b.dataset.m; draw(); });
    el.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { keep(); r.stars = +b.dataset.s; draw(); });
    el.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { const t = el.querySelector('#rxx'); t.value = b.dataset.c; });
    el.querySelector('#rxgo').onclick = () => {
      keep(); if (!r.mood) { el.querySelector('#rxm').textContent = 'Алдымен көңіл-күйіңді таңда (1-қадам).'; el.querySelector('#rxm').className = 'fb no'; return; }
      const d = new Date(); r.at = `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()}`; o.set(Object.assign({}, r));
      celebrate('Рахмет! 💛', 'Сенің пікірің бізге өте маңызды'); draw(); const c = el.querySelector('.rx-cert'); if (c) c.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
    const cp = el.querySelector('#rxcp'); if (cp) cp.onclick = () => { const mm = o.moods.find(m => m[0] === r.mood); const t = `${o.certTitle} — ${me.name} ${me.cls || ''}\nНәтиже: ${sm.pc} % (${sm.line})\nКөңіл-күй: ${mm ? mm[1] + ' ' + mm[2] : ''}\nБүгін үйрендім: ${r.s1}\nҚиын болғаны: ${r.s2}\nКелесі жолы: ${r.s3}\nБағасы: ${r.stars}/5, ${r.diff}\nАлғыс (${r.to}): ${r.thanks}`;
      try { navigator.clipboard.writeText(t).then(() => el.querySelector('#rxcm').textContent = 'Көшірілді! Мұғаліміңе жібер.', () => el.querySelector('#rxcm').textContent = 'Көшіру мүмкін болмады.'); } catch (e) {} };
  };
  draw();
}
window.REFLEX = { praise: () => pick(PRAISE), cheer: () => pick(CHEER), celebrate, confetti, milestone, verdict, mount };
})();

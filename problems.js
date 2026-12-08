{
const H = (id, inner, bg) => `<svg viewBox="0 0 400 240" role="img" aria-hidden="true"><defs>
<pattern id="h${id}" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="1.3" fill="#000" opacity=".12"/></pattern>
<marker id="a${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#d62839"/></marker>
${bg}</defs>${inner}</svg>`;
const T = (x, y, s, c = '#111', sz = 15) => `<text x="${x}" y="${y}" font-family="Nunito,sans-serif" font-weight="800" font-size="${sz}" fill="${c}" stroke="#fff" stroke-width="4" paint-order="stroke">${s}</text>`;

const SCENES = {
crown: id => H(id, `<rect width="400" height="240" fill="url(#g${id})"/><rect width="400" height="240" fill="url(#h${id})"/>
<path d="M20 190V70q40-40 80 0v120M300 190V80q35-35 70 0v110" fill="#f3c86a" stroke="#111" stroke-width="2" opacity=".55"/>
<rect y="190" width="400" height="50" fill="#8d5524"/><rect y="190" width="400" height="6" fill="#6b3d17"/>
<rect x="212" y="58" width="80" height="132" rx="6" fill="#eef9ff" stroke="#111" stroke-width="3"/>
<rect x="215" y="104" width="74" height="83" fill="#4fb3f2" opacity=".85"/>
${[80,96,112,128,144,160,176].map(y=>`<line x1="272" x2="289" y1="${y}" y2="${y}" stroke="#111" stroke-width="2"/>`).join('')}
<path d="M230 176l4-28 10 14 10-22 10 22 10-14 4 28z" fill="#f5b301" stroke="#111" stroke-width="2.5"/>
<circle cx="254" cy="166" r="4" fill="#d62839"/><circle cx="240" cy="168" r="3" fill="#1d4ed8"/><circle cx="268" cy="168" r="3" fill="#1d4ed8"/>
<line x1="302" y1="132" x2="302" y2="108" stroke="#d62839" stroke-width="4" marker-end="url(#a${id})"/>
<rect x="318" y="160" width="70" height="30" rx="4" fill="#424a5c" stroke="#111" stroke-width="2.5"/><rect x="326" y="166" width="54" height="17" fill="#c9f7c1"/>
${T(328,180,'1158 г','#111',13)}`, `<linearGradient id="g${id}" x2="0" y2="1"><stop offset="0" stop-color="#ffe7a3"/><stop offset="1" stop-color="#ffd27a"/></linearGradient>`),

baige: id => H(id, `<rect width="400" height="240" fill="url(#g${id})"/>
<circle cx="345" cy="50" r="24" fill="#fff3b0"/>
<path d="M0 160q60-40 120-10t140-20 140 10v100H0z" fill="#a5d46a" stroke="#111" stroke-width="2"/>
<rect y="178" width="400" height="62" fill="#7cb342"/><rect y="188" width="400" height="22" fill="#d7b37a"/>
<rect width="400" height="240" fill="url(#h${id})"/>
<circle cx="180" cy="196" r="12" fill="#efdfbf"/><circle cx="160" cy="200" r="9" fill="#efdfbf"/><circle cx="196" cy="202" r="8" fill="#efdfbf"/>
<path d="M214 150q-30 6-40 26" stroke="#3b1f0b" stroke-width="7" fill="none" stroke-linecap="round"/>
${[[226,170,210,198],[240,172,246,200],[268,172,282,197],[282,168,302,188]].map(l=>`<line x1="${l[0]}" y1="${l[1]}" x2="${l[2]}" y2="${l[3]}" stroke="#5a2d0c" stroke-width="7" stroke-linecap="round"/>`).join('')}
<ellipse cx="252" cy="156" rx="44" ry="21" fill="#8b4513" stroke="#111" stroke-width="2.5"/>
<path d="M282 146l20-34 14 8-22 38z" fill="#8b4513" stroke="#111" stroke-width="2.5"/>
<ellipse cx="318" cy="118" rx="17" ry="9" transform="rotate(25 318 118)" fill="#8b4513" stroke="#111" stroke-width="2.5"/>
<path d="M286 130l14-24" stroke="#3b1f0b" stroke-width="5"/><circle cx="320" cy="114" r="2" fill="#111"/>
<path d="M248 140l10-30 14 4-8 30z" fill="#d62839" stroke="#111" stroke-width="2"/>
<circle cx="268" cy="102" r="9" fill="#f1c27d" stroke="#111" stroke-width="2"/><path d="M259 99q9-12 18 0z" fill="#1d4ed8" stroke="#111" stroke-width="1.5"/>
<line x1="40" y1="120" x2="40" y2="200" stroke="#111" stroke-width="3"/><path d="M40 120h28l-6 9 6 9H40z" fill="#ffd23f" stroke="#111" stroke-width="2"/>
<line x1="372" y1="120" x2="372" y2="200" stroke="#111" stroke-width="3"/><path d="M372 120h-28l6 9-6 9h28z" fill="#d62839" stroke="#111" stroke-width="2"/>
${T(20,228,'10 км: 40 км/сағ',"#111",13)}${T(250,228,'10 км: 24 км/сағ','#111',13)}`, `<linearGradient id="g${id}" x2="0" y2="1"><stop offset="0" stop-color="#6cc1ff"/><stop offset="1" stop-color="#e6f6ff"/></linearGradient>`),

camel: id => H(id, `<rect width="400" height="240" fill="url(#g${id})"/><circle cx="345" cy="52" r="28" fill="#fff3b0"/>
<path d="M0 150q90-40 180 0t220-10v100H0z" fill="#f0b55a" stroke="#111" stroke-width="2"/>
<path d="M0 195q120-30 240 0t160 0v45H0z" fill="#e39a3b"/><rect width="400" height="240" fill="url(#h${id})"/>
${[70,100,130,160].map((x,i)=>`<ellipse cx="${x}" cy="${214+(i%2)*8}" rx="9" ry="4" fill="#b8742a"/>`).join('')}
${[198,214,250,266].map(x=>`<rect x="${x}" y="150" width="10" height="56" rx="4" fill="#d2a05a" stroke="#111" stroke-width="2"/><ellipse cx="${x+5}" cy="207" rx="12" ry="5" fill="#b5813f" stroke="#111" stroke-width="2"/>`).join('')}
<circle cx="214" cy="116" r="22" fill="#d2a05a" stroke="#111" stroke-width="2.5"/><circle cx="254" cy="116" r="22" fill="#d2a05a" stroke="#111" stroke-width="2.5"/>
<ellipse cx="234" cy="142" rx="58" ry="28" fill="#d2a05a" stroke="#111" stroke-width="2.5"/>
<path d="M284 136q14-20 20-46" stroke="#111" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M284 136q14-20 20-46" stroke="#d2a05a" stroke-width="13" fill="none" stroke-linecap="round"/>
<ellipse cx="316" cy="88" rx="20" ry="11" fill="#d2a05a" stroke="#111" stroke-width="2.5"/><circle cx="318" cy="84" r="2.2" fill="#111"/>
${T(150,62,'600 кг','#111',16)}`, `<linearGradient id="g${id}" x2="0" y2="1"><stop offset="0" stop-color="#ff9f43"/><stop offset="1" stop-color="#ffe3a3"/></linearGradient>`),

raft: id => H(id, `<rect width="400" height="240" fill="#bfe6ff"/><rect width="400" height="240" fill="url(#h${id})"/>
<path d="M0 140q100-20 200 0t200 0v20H0z" fill="#6fbf4a" stroke="#111" stroke-width="2"/>
<rect x="190" y="88" width="44" height="40" fill="#c58b4e" stroke="#111" stroke-width="2.5"/><rect x="238" y="98" width="40" height="30" fill="#e0a96d" stroke="#111" stroke-width="2.5"/><rect x="212" y="58" width="38" height="30" fill="#d79a5a" stroke="#111" stroke-width="2.5"/>
${T(205,114,'?','#d62839',20)}${T(250,120,'?','#d62839',18)}${T(224,80,'?','#d62839',16)}
<rect x="140" y="128" width="200" height="20" rx="10" fill="#a0522d" stroke="#111" stroke-width="2.5"/>
<rect x="150" y="146" width="186" height="20" rx="10" fill="#8b4513" stroke="#111" stroke-width="2.5"/>
<rect y="152" width="400" height="88" fill="url(#g${id})" opacity=".82"/>
<path d="M0 152q20-6 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0" stroke="#fff" stroke-width="3" fill="none"/>
<path d="M30 190q20-6 40 0M270 210q20-6 40 0M120 222q20-6 40 0" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/>
${T(300,72,'V = 0,6 м³','#111',14)}${T(300,92,'m = 240 кг','#111',14)}`, `<linearGradient id="g${id}" x2="0" y2="1"><stop offset="0" stop-color="#3aa0e8"/><stop offset="1" stop-color="#1d5fa8"/></linearGradient>`),

lever: id => H(id, `<rect width="400" height="240" fill="#d7f0ff"/><rect width="400" height="240" fill="url(#h${id})"/>
<rect y="190" width="400" height="50" fill="#8bc34a"/><rect y="204" width="400" height="36" fill="#7a5230"/>
<path d="M135 190h30l-15-32z" fill="#6d6d6d" stroke="#111" stroke-width="2.5"/>
<path d="M40 168q-6-30 22-40 26-8 44 6 14 14 4 36-30 10-70-2z" fill="#9e9e9e" stroke="#111" stroke-width="2.5"/><path d="M58 140q12-6 22 0" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/>
<line x1="62" y1="177" x2="360" y2="110" stroke="#111" stroke-width="11" stroke-linecap="round"/><line x1="62" y1="177" x2="360" y2="110" stroke="#c9934f" stroke-width="7" stroke-linecap="round"/>
<line x1="364" y1="150" x2="354" y2="190" stroke="#111" stroke-width="6" stroke-linecap="round"/><line x1="372" y1="150" x2="380" y2="190" stroke="#111" stroke-width="6" stroke-linecap="round"/>
<path d="M354 106h28l4 48h-36z" fill="#2e7d32" stroke="#111" stroke-width="2.5"/>
<path d="M360 118l-6 -4-4-2" stroke="#f1c27d" stroke-width="6" stroke-linecap="round" fill="none"/>
<circle cx="368" cy="92" r="12" fill="#f1c27d" stroke="#111" stroke-width="2.5"/>
<path d="M354 84h28l-7-24h-14z" fill="#c62828" stroke="#111" stroke-width="2.5"/><rect x="352" y="81" width="32" height="6" fill="#fff" stroke="#111" stroke-width="1.5"/>
${T(80,206,'0,5 м','#111',14)}${T(232,166,'2 м','#111',16)}${T(56,120,'600 Н','#d62839',15)}`, ''),

kettle: id => H(id, `<rect width="400" height="240" fill="#fde2b8"/><rect width="400" height="240" fill="url(#h${id})"/>
<rect y="195" width="400" height="45" fill="#8d5524"/><rect y="195" width="400" height="6" fill="#6b3d17"/>
<path d="M180 195h60l-10-16h-40z" fill="#c98a10" stroke="#111" stroke-width="2.5"/>
<rect x="166" y="96" width="88" height="86" rx="30" fill="url(#g${id})" stroke="#111" stroke-width="3"/>
<path d="M166 120q-18 0-18 20t18 20M254 120q18 0 18 20t-18 20" stroke="#111" stroke-width="4" fill="none"/>
<rect x="192" y="80" width="36" height="18" fill="#e0a526" stroke="#111" stroke-width="2.5"/>
<ellipse cx="210" cy="66" rx="24" ry="15" fill="#fff" stroke="#111" stroke-width="2.5"/><path d="M196 66q14 8 28 0" stroke="#1d4ed8" stroke-width="3" fill="none"/>
<rect x="250" y="148" width="24" height="7" fill="#c98a10" stroke="#111" stroke-width="2"/>
<path d="M200 46q-10-12 0-22t0-20M216 44q-10-12 0-22" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="92" cy="190" rx="26" ry="8" fill="#fff" stroke="#111" stroke-width="2"/><path d="M68 178q24 22 48 0z" fill="#fff" stroke="#111" stroke-width="2"/>
<rect x="318" y="50" width="16" height="132" rx="8" fill="#fff" stroke="#111" stroke-width="2.5"/>
<rect x="322" y="80" width="8" height="104" fill="#d62839"/><circle cx="326" cy="192" r="13" fill="#d62839" stroke="#111" stroke-width="2.5"/>
${T(340,86,'100°C','#d62839',13)}${T(340,164,'20°C','#1d4ed8',13)}${T(178,140,'2 кг','#111',16)}`, `<linearGradient id="g${id}" x1="0" x2="1"><stop offset="0" stop-color="#f7c948"/><stop offset=".5" stop-color="#ffe48a"/><stop offset="1" stop-color="#c98a10"/></linearGradient>`),

ice: id => H(id, `<rect width="400" height="240" fill="url(#g${id})"/><rect width="400" height="240" fill="url(#h${id})"/>
<circle cx="350" cy="50" r="26" fill="#ffd23f" stroke="#111" stroke-width="2.5"/>
${[0,45,90,135,180,225,270,315].map(a=>{const r=a*Math.PI/180;return `<line x1="${350+34*Math.cos(r)}" y1="${50+34*Math.sin(r)}" x2="${350+44*Math.cos(r)}" y2="${50+44*Math.sin(r)}" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>`}).join('')}
<rect y="196" width="400" height="44" fill="#f2fbff"/><ellipse cx="205" cy="204" rx="120" ry="10" fill="#8fd3ff" opacity=".7"/>
<rect x="138" y="120" width="134" height="78" fill="#bdeeff" stroke="#111" stroke-width="2.5"/>
${[[126,86],[256,86]].map(([x,y])=>`<rect x="${x}" y="${y}" width="30" height="112" fill="#d6f5ff" stroke="#111" stroke-width="2.5"/><path d="M${x} ${y}v-10h8v6h7v-6h7v6h8v-6" fill="none" stroke="#111" stroke-width="2.5"/>`).join('')}
${[138,160,182,204,226,248].map((x,i)=>`<rect x="${x}" y="${i%2?120:142}" width="22" height="20" fill="none" stroke="#7cc8ea" stroke-width="1.5"/>`).join('')}
<path d="M190 198v-30q15-18 30 0v30z" fill="#2d6fb8" stroke="#111" stroke-width="2.5"/>
${[[150,206],[270,212],[164,224]].map(([x,y])=>`<path d="M${x} ${y}q-6 9 0 12q6-3 0-12z" fill="#3aa0e8"/>`).join('')}
<path d="M140 120q-4 10 2 14M262 90q-3 9 2 12" stroke="#3aa0e8" stroke-width="3" fill="none"/>
${T(330,150,'0 °C','#1d4ed8',16)}${T(196,112,'3 кг','#111',16)}`, `<linearGradient id="g${id}" x2="0" y2="1"><stop offset="0" stop-color="#bfe8ff"/><stop offset="1" stop-color="#ffffff"/></linearGradient>`),

bulb: id => H(id, `<rect width="400" height="240" fill="#1a1f4a"/><rect width="400" height="240" fill="url(#h${id})" opacity=".4"/>
<circle cx="220" cy="96" r="96" fill="url(#g${id})"/>
${[0,40,80,140,180,220,260,300,330].map(a=>{const r=a*Math.PI/180;return `<line x1="${220+50*Math.cos(r)}" y1="${92+50*Math.sin(r)}" x2="${220+64*Math.cos(r)}" y2="${92+64*Math.sin(r)}" stroke="#ffd23f" stroke-width="4" stroke-linecap="round"/>`}).join('')}
<circle cx="220" cy="92" r="38" fill="#fff7c2" stroke="#111" stroke-width="3"/>
<path d="M208 118v-24l6-10 6 10 6-10 6 10v24" stroke="#f59e0b" stroke-width="3" fill="none"/>
<rect x="204" y="126" width="32" height="26" rx="3" fill="#9aa4b2" stroke="#111" stroke-width="2.5"/><path d="M204 134h32M204 142h32" stroke="#111" stroke-width="2"/>
<path d="M212 152v36H120M228 152v40h120" stroke="#ffd23f" stroke-width="4" fill="none"/>
<rect x="320" y="176" width="60" height="44" rx="6" fill="#fff" stroke="#111" stroke-width="3"/><circle cx="338" cy="198" r="5" fill="#111"/><circle cx="362" cy="198" r="5" fill="#111"/>
${T(300,168,'220 В','#111',16)}${T(84,184,'R = 440 Ом','#111',15)}`, `<radialGradient id="g${id}"><stop offset="0" stop-color="#ffe66d" stop-opacity=".85"/><stop offset="1" stop-color="#ffe66d" stop-opacity="0"/></radialGradient>`),

mirror: id => H(id, `<rect width="400" height="240" fill="#e3f4ff"/><rect width="400" height="240" fill="url(#h${id})"/>
<circle cx="40" cy="98" r="22" fill="#ffd23f" stroke="#111" stroke-width="2.5"/>
<rect x="30" y="190" width="340" height="12" fill="url(#g${id})" stroke="#111" stroke-width="2.5"/>
${Array.from({length:17},(_,i)=>`<line x1="${40+i*20}" y1="202" x2="${30+i*20}" y2="214" stroke="#111" stroke-width="2"/>`).join('')}
<line x1="200" y1="190" x2="200" y2="58" stroke="#111" stroke-width="2" stroke-dasharray="6 6"/>
<line x1="60" y1="109" x2="196" y2="188" stroke="#d62839" stroke-width="4" marker-end="url(#a${id})"/>
<line x1="200" y1="190" x2="350" y2="103" stroke="#d62839" stroke-width="4" marker-end="url(#a${id})"/>
<path d="M150 190A50 50 0 0 1 156.7 165" stroke="#1d4ed8" stroke-width="3" fill="none"/>
<path d="M170.6 173A34 34 0 0 1 229.4 173" stroke="#d62839" stroke-width="3" fill="none"/>
${T(108,182,'30°','#1d4ed8',16)}${T(193,150,'?','#d62839',22)}${T(206,72,'перпендикуляр','#111',13)}${T(290,228,'айна','#111',14)}`, `<linearGradient id="g${id}" x1="0" x2="1"><stop offset="0" stop-color="#eef3f8"/><stop offset=".5" stop-color="#b9c8d8"/><stop offset="1" stop-color="#eef3f8"/></linearGradient>`)
};

const P = [
{id:'zhel',g:'7',topic:'Механикалық қозғалыс',st:2,title:'Желаяқтың қозғалысы',img:'img/zhelayaq.jpg',
 text:'Желаяқ тыныштық күйінен бастап көшенің соңына дейін теңүдемелі жүгіріп, ϑ<sub>max</sub> жылдамдыққа жетеді. Қайтарда осы ϑ<sub>max</sub> жылдамдықпен бірқалыпты жүгіреді. Барып-қайтуға жалпы 0,6 с жұмсады. Баруға кеткен уақыт қанша?',
 ans:0.4,unit:'с',hint:'Теңүдемелі қозғалыста тыныштықтан бастағанда орташа жылдамдық ϑ<sub>max</sub>/2 болады. Барған және қайтқан жолдар бірдей екенін ұмытпа.',
 sol:['Бару: s = (ϑ<sub>max</sub>/2)·t<sub>1</sub>, бұдан t<sub>1</sub> = 2s/ϑ<sub>max</sub>','Қайту: s = ϑ<sub>max</sub>·t<sub>2</sub>, бұдан t<sub>2</sub> = s/ϑ<sub>max</sub>','Демек t<sub>1</sub> = 2t<sub>2</sub>, ал t<sub>1</sub> + t<sub>2</sub> = 3t<sub>2</sub> = 0,6 с','t<sub>2</sub> = 0,2 с, <b>t<sub>1</sub> = 0,4 с</b>'],
 traps:{0.3:'0,3 с — уақытты жай екіге бөлгенсің. Барғанда жылдамдық орташа есеппен екі есе аз!',0.2:'0,2 с — бұл қайтуға кеткен уақыт. Сұрақ баруға кеткен уақыт туралы.'}},
{id:'zhar',g:'7',topic:'Жылдамдық, кездесу',st:2,title:'Жарқыл мен Құйынның жарысы',img:'img/zharqyl.jpg',sim:'meet',
 text:'Жарқыл Жерді экватор бойымен 0,3 с-та, Құйын 0,2 с-та бір айналып шығады. Олар бір нүктеден қарама-қарсы бағытта жүгіреді. Қанша уақыттан кейін кездеседі?',
 ans:0.12,unit:'с',hint:'Қарама-қарсы қозғалғанда жақындасу жылдамдығы ϑ<sub>1</sub> + ϑ<sub>2</sub>. Кездескенше екеуі бірге бір толық айналымды (L) жүгіреді.',
 sol:['ϑ<sub>1</sub> = L/0,3, ϑ<sub>2</sub> = L/0,2','(ϑ<sub>1</sub> + ϑ<sub>2</sub>)·t = L','t = 1 / (1/0,3 + 1/0,2) = 1 / (10/3 + 5) = 3/25','<b>t = 0,12 с</b>'],
 think:'Ойлан: суретте кейіпкерлер Жердің екі жағында тұр. Егер олар экватордың қарама-қарсы нүктелерінен бастаса, жауап қандай болар еді? Симуляцияда тексер.',
 traps:{0.06:'0,06 с — бұл қарама-қарсы нүктелерден бастаған жағдай. Біз бір нүктеден бастадық деп алдық.',0.5:'0,5 с — уақыттарды қосуға болмайды. Жақындасу жылдамдығын ойла.'}},
{id:'trak',g:'7',topic:'Күш және масса',st:3,title:'Еңбекқор трактор',img:'img/traktor.jpg',sim:'newton',
 text:'Трактор бос арбаны 20 м/с², жылқысы бар арбаны 15 м/с², қойлары бар арбаны 12 м/с² үдеумен тартады. Тарту күші барлық жағдайда бірдей. Суреттегі барлық арбаларды тізбектей жалғаса, ол қандай үдеумен тартады?',
 ans:5,unit:'м/с²',hint:'Үдеу массаға кері пропорционал: m = F/a. Төртінші кадрдағы арбаларды санап шық, әр арбаның өз массасы бар.',
 sol:['Бос арба: m<sub>0</sub> = F/20','Жылқы: m<sub>ж</sub> = F/15 − F/20 = F/60','Қойлар: m<sub>қ</sub> = F/12 − F/20 = F/30','Суретте 3 арба: M = 3m<sub>0</sub> + m<sub>ж</sub> + m<sub>қ</sub> = 9F/60 + F/60 + 2F/60 = F/5','<b>a<sub>4</sub> = F/M = 5 м/с²</b>'],
 traps:{6:'6 м/с² — сен 2 арбамен есептегенсің (жылқы мен қойлар). Суретте тағы бос арба бар!',5.45:'Арбалардың өз массасын ескердің бе? Суретті қайта санап шық.'}},
{id:'aeron',g:'7',topic:'Еркін түсу',st:3,title:'Аэрон',img:'img/aeron.jpg',sim:'fall',
 text:'Джессика 180 м биіктіктен еркін құлайды. 2 с-тан кейін Аэрон сол биіктіктен бастапқы жылдамдықпен тік төмен секіріп, қызын Жерге жеткенде дер кезінде ұстап алады. Аэрон қандай жылдамдықпен секірген? (g ≈ 10 м/с²)',
 ans:25,unit:'м/с',hint:'Алдымен Джессиканың құлау уақытын тап: H = gt²/2. Аэронның қолында сонда (t − 2) секунд қана қалады.',
 sol:['Джессика: t = √(2H/g) = √(2·180/10) = 6 с','Аэронның уақыты: 6 − 2 = 4 с','H = ϑ<sub>0</sub>·4 + 10·4²/2 = 4ϑ<sub>0</sub> + 80','180 = 4ϑ<sub>0</sub> + 80, <b>ϑ<sub>0</sub> = 25 м/с</b>'],
 think:'Ойлан: Жерге жеткенде Джессиканың жылдамдығы 60 м/с, Аэронның жылдамдығы 65 м/с. Шындықта «ұстап алу» мүмкін бе? Неге?',
 traps:{45:'45 м/с — үдеуді ескермегенсің (180/4). Аэрон да еркін түсу үдеуімен қозғалады.'}},
{id:'crown',g:'7',topic:'Тығыздық',st:1,title:'Ханның алтын тәжі',scene:'crown',sim:'float',
 cap:'Хан зергерге алтын тәж соқтырды. Бірақ ол тәжге күміс қосылды ма деп күдіктенеді.',bub:'<b>Ақбота:</b> Тәжді таразыға қойып, сосын мензуркадағы суға батырайық!',
 text:'Тәждің массасы 1158 г. Тәжді батырғанда мензуркадағы су 200 см³-тен 260 см³-ке көтерілді. Тәж затының тығыздығы қандай? Тәж таза алтын ба? (ρ<sub>алтын</sub> = 19,3 г/см³)',
 ans:19.3,alt:[19300],unit:'г/см³',hint:'Тәждің көлемі ығыстырылған судың көлеміне тең: V = 260 − 200. Тығыздық ρ = m/V.',
 sol:['V = 260 см³ − 200 см³ = 60 см³','ρ = m/V = 1158 г / 60 см³','<b>ρ = 19,3 г/см³ = 19 300 кг/м³</b>','Бұл алтынның тығыздығы, тәж таза алтын!'],q:'Тәж затының тығыздығы қандай?',
 traps:{19.3e-3:'Бірліктерді тексер: г/см³ сұралып тұр.',4.45:'Көлемді 260 см³ деп алдың. Тәждің көлемі — судың өсімі ғана.'}},
{id:'baige',g:'7',topic:'Орташа жылдамдық',st:2,title:'Тұлпардың бәйгесі',scene:'baige',
 cap:'Бәйге 20 км. Тұлпар алғашқы жартысында қатты шауып, екінші жартысында шаршады.',bub:'<b>Сәкен:</b> 40 мен 24-тің ортасы 32 ғой! Орташа жылдамдық 32 км/сағ!',
 text:'Тұлпар алғашқы 10 км-ді 40 км/сағ, келесі 10 км-ді 24 км/сағ жылдамдықпен шапты. Бүкіл жолдағы орташа жылдамдық қандай? Сәкен дұрыс айтты ма?',
 ans:30,unit:'км/сағ',hint:'Орташа жылдамдық — бүкіл жолды бүкіл уақытқа бөлу: ϑ<sub>орт</sub> = s/t. Әр бөліктің уақытын бөлек тап.',
 sol:['t<sub>1</sub> = 10/40 = 0,25 сағ','t<sub>2</sub> = 10/24 ≈ 0,417 сағ','t = 0,25 + 0,417 = 0,667 сағ','<b>ϑ<sub>орт</sub> = 20 / 0,667 = 30 км/сағ</b>. Сәкен қателесті: баяу бөлікте тұлпар көбірек уақыт жүрді.'],q:'Орташа жылдамдық қандай?',
 traps:{32:'32 — Сәкеннің қатесі! Бұл арифметикалық орта. Тұлпар баяу бөлікте көбірек уақыт жүрді.'}},
{id:'camel',g:'7',topic:'Қысым',st:2,title:'Шөл даланың кемесі',scene:'camel',
 cap:'Түйе құмға батпайды, ал адам батып кетеді. Неге?',bub:'<b>Ақбота:</b> Түйенің табаны жалпақ! Әр табанының ауданы 150 см².',
 text:'Массасы 600 кг түйе төрт аяғымен құмда тұр. Бір табанының ауданы 150 см². Түйе құмға қандай қысым түсіреді? Жауапты кПа-мен жаз. (g = 10 Н/кг)',
 ans:100,unit:'кПа',hint:'p = F/S. Күш F = mg. Аудан — төрт табанның қосындысы, оны м²-ге айналдыр: 1 см² = 0,0001 м².',
 sol:['F = mg = 600 · 10 = 6000 Н','S = 4 · 150 см² = 600 см² = 0,06 м²','p = F/S = 6000 / 0,06 = 100 000 Па','<b>p = 100 кПа</b>'],q:'Түйе құмға қандай қысым түсіреді?',
 traps:{400:'400 кПа — бір табанмен есептегенсің. Түйе төрт аяғымен тұр.',10:'Бірліктерді тексер: см²-ді м²-ге дұрыс айналдырдың ба?'}},
{id:'raft',g:'7',topic:'Архимед күші',st:3,title:'Өзендегі сал',scene:'raft',sim:'float',
 cap:'Достар өзеннен жүк тасымақ. Салдың көлемі 0,6 м³, массасы 240 кг.',bub:'<b>Ерлан:</b> Жүкті көбірек салайық! Сал бәрібір батпайды.',
 text:'Көлемі 0,6 м³, массасы 240 кг сал суда жүзіп жүр. Сал толық батып кетпеуі үшін оған ең көбі қанша жүк салуға болады? (ρ<sub>су</sub> = 1000 кг/м³, g = 10 Н/кг)',
 ans:360,unit:'кг',hint:'Сал толық батқанда Архимед күші ең үлкен: F<sub>A</sub> = ρgV. Бұл күш салдың да, жүктің де салмағын көтеруі керек.',
 sol:['F<sub>A max</sub> = ρgV = 1000 · 10 · 0,6 = 6000 Н','(m<sub>сал</sub> + m<sub>жүк</sub>)·g = 6000 Н','240 + m<sub>жүк</sub> = 600 кг','<b>m<sub>жүк</sub> = 360 кг</b>'],q:'Ең көбі қанша жүк салуға болады?',
 traps:{600:'600 кг — салдың өз массасын (240 кг) ұмыттың.'}},
{id:'lever',g:'7',topic:'Иінтірек',st:1,title:'Алдар Көсе және тас',scene:'lever',game:'lever',
 cap:'Алдар Көсе жол үстіндегі ауыр тасты жылжытпақ. Қолында ұзын сырық бар.',bub:'<b>Алдар:</b> Маған күштің керегі жоқ, ақыл керек!',
 text:'Тастың салмағы 600 Н. Тіреуден тасқа дейін 0,5 м, тіреуден Алдардың қолына дейін 2 м. Тасты көтеру үшін Алдар ең кемі қандай күш жұмсауы керек?',
 ans:150,unit:'Н',hint:'Иінтіректің тепе-теңдік шарты: F<sub>1</sub>·l<sub>1</sub> = F<sub>2</sub>·l<sub>2</sub>. Иіні ұзын жаққа аз күш керек.',
 sol:['F<sub>1</sub>·l<sub>1</sub> = F<sub>2</sub>·l<sub>2</sub>','F · 2 = 600 · 0,5','<b>F = 150 Н</b>','Күштен 4 есе ұтыс, бірақ Алдардың қолы 4 есе ұзақ жол жүреді.'],q:'Алдар ең кемі қандай күш жұмсауы керек?',
 traps:{2400:'2400 Н — иіндерді шатастырдың. Ұзын иінге аз күш керек.'}},
{id:'kettle',g:'8',topic:'Жылу мөлшері',st:1,title:'Әженің самауыры',scene:'kettle',sim:'heat',
 cap:'Қонақтар келе жатыр! Әже самауырға 2 кг су құйып, қайнатуға қойды.',bub:'<b>Әже:</b> Шәй қайнағанша қанша жылу кетеді екен, балам?',
 text:'Самауырдағы 2 кг суды 20 °C-тан 100 °C-қа дейін қыздыру үшін қанша жылу мөлшері қажет? Жауапты кДж-мен жаз. (c<sub>су</sub> = 4200 Дж/(кг·°C))',
 ans:672,unit:'кДж',hint:'Q = cmΔt. Температура өзгерісі Δt = 100 − 20.',
 sol:['Δt = 100 − 20 = 80 °C','Q = cmΔt = 4200 · 2 · 80','Q = 672 000 Дж','<b>Q = 672 кДж</b>'],q:'Қанша жылу мөлшері қажет?',
 traps:{840:'840 кДж — Δt-ны 100 °C деп алдың. Су 20 °C-тан бастап қызады.',336:'336 кДж — массаны 2 кг деп алуды ұмыттың.'}},
{id:'ice',g:'8',topic:'Балқу',st:2,title:'Мұз қамал',scene:'ice',sim:'heat',
 cap:'Қыста балалар мұздан қамал тұрғызды. Көктем келіп, күн жылыды.',bub:'<b>Ақбота:</b> Қараңдар, термометр 0 °C, ал мұз еріп жатыр, бірақ суымаған да, жылымаған да!',
 text:'0 °C температурадағы 3 кг мұзды толық ерітуге қанша жылу мөлшері қажет? Жауапты кДж-мен жаз. (λ = 340 кДж/кг)',
 ans:1020,unit:'кДж',hint:'Балқу кезінде температура өзгермейді, сондықтан Q = λm формуласын қолдан.',
 sol:['Q = λm','Q = 340 кДж/кг · 3 кг','<b>Q = 1020 кДж</b>','Балқу кезінде бүкіл жылу кристалдық торды бұзуға жұмсалады, сондықтан температура 0 °C-та тұрады.'],q:'Мұзды ерітуге қанша жылу қажет?',
 traps:{113.3:'Массаға бөлуге емес, көбейтуге болады: Q = λm.'}},
{id:'bulb',g:'8',topic:'Ом заңы',st:1,title:'Шамшырақ',scene:'bulb',sim:'ohm',
 cap:'Түн. Ерлан бөлмедегі шамды желіге қосты. Қыздыру қылы жарқ етті!',bub:'<b>Ерлан:</b> Шам арқылы қанша ток өтіп жатыр екен?',
 text:'Шам 220 В кернеуге қосылған, қыздыру қылының кедергісі 440 Ом. Шам арқылы өтетін ток күші қандай?',
 ans:0.5,unit:'А',hint:'Тізбек бөлігі үшін Ом заңы: I = U/R.',
 sol:['I = U/R','I = 220 В / 440 Ом','<b>I = 0,5 А</b>'],q:'Шам арқылы қандай ток өтеді?',
 traps:{2:'2 А — бөлшекті төңкеріп алдың. I = U/R, R/U емес.',96800:'Көбейтпейміз, бөлеміз: I = U/R.'}},
{id:'mirror',g:'8',topic:'Жарықтың шағылуы',st:2,title:'Күн шуағы және айна',scene:'mirror',
 cap:'Ақбота айнамен күн шуағын қабырғаға түсіріп ойнап отыр.',bub:'<b>Ақбота:</b> Сәуле айна бетімен 30° бұрыш жасап түсті. Шағылған сәуле қайда кетеді?',
 text:'Күн сәулесі айнаға айна бетімен 30° бұрыш жасап түседі. Түскен сәуле мен шағылған сәуленің арасындағы бұрыш қандай?',
 ans:120,unit:'°',hint:'Түсу бұрышы айна бетінен емес, перпендикулярдан (нормальдан) өлшенеді. Шағылу бұрышы түсу бұрышына тең.',
 sol:['Түсу бұрышы: α = 90° − 30° = 60°','Шағылу бұрышы: β = α = 60°','Сәулелер арасындағы бұрыш: α + β','<b>60° + 60° = 120°</b>'],q:'Сәулелер арасындағы бұрыш қандай?',
 traps:{60:'60° — бұл түсу бұрышы ғана. Сұрақ түскен және шағылған сәулелер арасындағы бұрыш туралы.',30:'30° — түсу бұрышы перпендикулярдан өлшенетінін ескер.'}}
];
window.PROBLEMS = P;

const SIMNAME = {meet:'Кездесу симуляциясы',fall:'Еркін түсу симуляциясы',newton:'Ньютон заңы симуляциясы',float:'Архимед симуляциясы',ohm:'Ом заңы симуляциясы',heat:'Жылу симуляциясы'};
let solved = new Set();
try { solved = new Set(JSON.parse(localStorage.getItem('pc-solved') || '[]')); } catch (e) {}
const save = () => { try { localStorage.setItem('pc-solved', JSON.stringify([...solved])); } catch (e) {} };
const prog = () => { document.getElementById('prog').textContent = `Шешілді: ${solved.size} / ${P.length}`; };
const fmt = n => String(n).replace('.', ',');

const art = p => p.img
  ? `<div class="art"><img src="${p.img}" alt="${p.title} комиксі" loading="lazy"><button class="btn g full" data-full="${p.img}">Толық көру</button></div>`
  : `<div class="art"><div class="comic"><div class="scene">${SCENES[p.scene](p.id)}<div class="cap">${p.cap}</div></div>
     <div><div class="bub">${p.bub}</div><div class="qp"><div class="burst">?</div><p>${p.q}</p></div></div></div></div>`;

const card = p => `<article class="card panel${p.img ? '' : ' wide'}${solved.has(p.id) ? ' solved' : ''}" id="p-${p.id}" data-g="${p.g}">
${art(p)}
<div class="task">
  <div class="chips"><span class="chip g${p.g}">${p.g} сынып</span><span class="chip">${p.topic}</span><span class="stars" aria-label="Қиындығы ${p.st} / 3">${'★'.repeat(p.st)}${'☆'.repeat(3 - p.st)}</span></div>
  <h3>${p.title}</h3>
  <p>${p.text}</p>
  ${p.think ? `<p class="think">${p.think}</p>` : ''}
  <form class="ans" data-id="${p.id}">
    <label for="in-${p.id}">Жауабың</label>
    <input id="in-${p.id}" inputmode="decimal" autocomplete="off" placeholder="мысалы, ${fmt(p.ans > 50 ? 100 : 1.5)}">
    <span class="unit">${p.unit}</span>
    <button class="btn r" type="submit">Тексеру</button>
  </form>
  <p class="fb" id="fb-${p.id}" aria-live="polite"></p>
  <div class="tools">
    <button class="btn g" data-tg="h-${p.id}" aria-expanded="false">Кеңес</button>
    <button class="btn g" data-tg="s-${p.id}" aria-expanded="false">Шешімі</button>
    ${p.sim ? `<a class="btn b" href="#sim-${p.sim}">${SIMNAME[p.sim]} →</a>` : ''}
    ${p.game ? `<a class="btn b" href="#game-lever">Иінтірек ойыны →</a>` : ''}
  </div>
  <div class="box" id="h-${p.id}" hidden>${p.hint}</div>
  <div class="box" id="s-${p.id}" hidden><ol>${p.sol.map(s => `<li>${s}</li>`).join('')}</ol></div>
</div></article>`;

const box = document.getElementById('cards');
box.innerHTML = P.map(card).join('');
prog();

const close = (a, b) => Math.abs(a - b) <= Math.max(Math.abs(b) * 0.02, 1e-6);
box.addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target, p = P.find(x => x.id === f.dataset.id), fb = document.getElementById('fb-' + p.id);
  const raw = f.querySelector('input').value.trim().replace(/\s/g, '').replace(',', '.');
  const v = parseFloat(raw);
  if (!raw || isNaN(v)) { fb.className = 'fb no'; fb.textContent = 'Алдымен сан жаз.'; return; }
  if (close(v, p.ans) || (p.alt || []).some(a => close(v, a))) {
    fb.className = 'fb ok';
    fb.textContent = ['Дұрыс! Жарайсың!', 'Тамаша! Нағыз физик!', 'Дәл таптың!'][solved.size % 3] + ` ${fmt(p.ans)} ${p.unit}`;
    solved.add(p.id); save(); prog();
    f.closest('.card').classList.add('solved');
    return;
  }
  const trap = Object.keys(p.traps || {}).find(k => close(v, +k));
  fb.className = 'fb no';
  fb.textContent = trap ? p.traps[trap] : 'Әзірге дұрыс емес. Суретті қайта қара немесе кеңесті аш.';
});
box.addEventListener('click', e => {
  const t = e.target.closest('[data-tg]');
  if (t) { const el = document.getElementById(t.dataset.tg); el.hidden = !el.hidden; t.setAttribute('aria-expanded', String(!el.hidden)); }
  const f = e.target.closest('[data-full]');
  if (f) { const d = document.getElementById('lb'); document.getElementById('lbimg').src = f.dataset.full; try { d.showModal(); } catch (er) { d.setAttribute('open', ''); } }
});
document.getElementById('lbx').addEventListener('click', () => document.getElementById('lb').close());
document.getElementById('lb').addEventListener('click', e => { if (e.target.id === 'lb') e.target.close(); });

document.querySelectorAll('[data-f]').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('[data-f]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  const f = b.dataset.f;
  box.querySelectorAll('.card').forEach(c => { c.hidden = f !== 'all' && c.dataset.g !== f; });
}));
}

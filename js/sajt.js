(() => {
const U = p => (window.FAJL || {})[p] || p; // ugrađeni fajlovi u verziji od jednog fajla
const $ = (s, k = document) => k.querySelector(s), $$ = (s, k = document) => [...k.querySelectorAll(s)], koren = document.documentElement;
let J = 0; try { J = Math.max(0, ['sr', 'en', 'zh'].indexOf(localStorage.getItem('jezik'))); } catch (e) {}
const KOD = ['sr-Latn', 'en', 'zh-CN'], t = a => Array.isArray(a) ? a[J] : a, tiho = matchMedia('(prefers-reduced-motion:reduce)').matches;
const F = { ime: ['Ime i prezime', 'Full name', '姓名'], opc: [' (nije obavezno)', ' (optional)', '（选填）'], mejl: ['Imejl', 'Email', '电子邮箱'], posao: ['Koji posao vas zanima', 'Which job interests you', '应聘岗位'], por: ['Poruka', 'Message', '留言'], isk: ['Ukratko o vašem iskustvu', 'Briefly about your experience', '工作经验简介'], sal: ['Pošaljite', 'Send', '提交'],
  str: ['Strana', 'Page', '第'], pret: ['Prethodna strana', 'Previous page', '上一页'], sled: ['Sledeća strana', 'Next page', '下一页'], uvec: ['Uvećajte stranu', 'Enlarge page', '放大页面'], svi: ['Sve', 'All', '全部'], faze: ['Put bakra', 'The path of copper', '铜的旅程'], karta: ['Gde se nalaze', 'Where they are', '地理位置'], kartaP: ['Od Majdanpeka do Bora ima oko 40 kilometara vazdušne linije. Bor je središte: tu su Jama, topionica i rafinacija, a Veliki Krivelj i Cerovo su nadomak grada.', 'Majdanpek and Bor are about 40 kilometres apart in a straight line. Bor is the centre, with Jama, the smelter and the refinery. Veliki Krivelj and Cerovo are close to the town.', '马伊丹佩克与博尔直线距离约40公里。Jama矿、冶炼厂和精炼厂位于博尔，大克里韦利和采罗沃矿就在城市近郊。'], kartaN: ['Šematski prikaz, položaji su približni.', 'Schematic view, positions are approximate.', '示意图，位置为近似值。'], firma: ['Kompanija', 'Company', '公司'], mreze: ['Društvene mreže', 'Social media', '社交媒体'] };
const izv = k => k ? `<p class="sit">${t(k === 1 ? ['Januar–oktobar 2026.', 'January–October 2026.', '2026年1月至10月。']: '')} ${t(UI.izvor)}: ${t(k === 1 ? IZV_K : IZV_S)}</p>` : '';
const ime = id => t(STR[id].n), kaBroj = v => J ? v : String(v).replace('.', ',');
const slika = (s, a = '') => `<img src="${U(`slike/${s}.jpg`)}" alt="${a}" loading="lazy">`;
// prva vest je velika, ostale su kartice; fotografije su iz „Kolektiva“
const kartica = (v, g) => { const n = VESTI.indexOf(v) + 1; return `<a class="${g ? 'gl' : 'ka'}" href="#vest-${n}"><div class="ok">${slika('vesti/' + n)}</div><div><span class="sit">${t(VK[v.k])}</span><strong>${t(v.h)}</strong>${g ? `<p>${t(v.p[0])}</p>` : ''}</div></a>`; };
const vesti = (L, g = true) => `<div class="vl">${L.map((v, i) => kartica(v, g && !i)).join('')}</div>`;

/* 3D mapa: mesta redom kao u sceni */
const MESTA = [...RUDNICI, TIR], MFOTO = ['kop', 'vesti/13', 'vesti/cerovo', 'vesti/3', 'vesti/livenje'], kratko = id => id === 'tir' ? 'TIR' : ime(id).split(/[（(]/)[0];
const mkarta = () => { if (rud < 0) return `<p class="uv">${t(MAPA_UI.p)}</p>`; const m = MESTA[rud], b = m.b || [m.v, MAPA_UI.ruda]; return `<div class="mk"><div class="ok">${slika(MFOTO[rud])}</div><div><h3>${ime(m.id)}</h3><p class="br1"><b>${m.b ? t(b[0]) : kaBroj(b[0])}</b> ${t(b[1])}<br><span class="sit">${t(MAPA_UI.per)}</span></p><p>${t(m.t)}</p><a class="dug" href="#${m.id}">${t(MAPA_UI.o)}</a></div></div>`; };
const mapa = () => { rud = -1; Scena.put = false; return `<section class="rud"><div class="ozn">${MESTA.map((m, i) => `<button data-r="${i}" tabindex="-1" aria-hidden="true">${kratko(m.id)}</button>`).join('')}</div><div class="u"><h2>${t(MAPA_UI.h)}</h2><div class="cip2" role="group" aria-label="${t(F.karta)}">${[-1, 0, 1, 2, 3, 4].map(i => `<button data-r="${i}" aria-pressed="${i < 0}">${i < 0 ? t(MAPA_UI.sve) : kratko(MESTA[i].id)}</button>`).join('')}</div><button class="putb" data-put aria-pressed="false">${t(MAPA_UI.put)}</button><p class="sit nap">${t(MAPA_UI.n)}</p><div id="mk" aria-live="polite">${mkarta()}</div></div></section>`; };
const bezKv = x => x.toLowerCase().replace(/đ/g, 'dj').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const pit = l => `<div class="pit">${l.map(p => `<details data-g="${p[0]}"><summary>${t(p[1])}</summary><div><p>${t(p[2])}</p><a href="#${p[3]}">${ime(p[3])}</a></div></details>`).join('')}</div>`;
const B = {
  G: () => mapa(),
  P: l => l ? `<section class="d"><h2>${t(PIT_UI.h)}</h2>${pit(l.map(i => PITANJA[i]))}<p class="svap"><a href="#pitanja">${t(PIT_UI.sva)}</a></p></section>` : `<section class="d"><label for="f-pit" class="trz">${t(PIT_UI.t)}<input id="f-pit" type="search" autocomplete="off"></label><div class="filt" role="group"><button data-pg="" aria-pressed="true">${t(F.svi)}</button>${Object.keys(PIT_UI.g).map(k => `<button data-pg="${k}" aria-pressed="false">${t(PIT_UI.g[k])}</button>`).join('')}</div>${pit(PITANJA)}<p class="uv nemap" role="status" hidden>${t(PIT_UI.nema)}</p></section>`,
  T: (h, p, s) => s ? `<section class="d"><div class="dvo"><div><h2>${t(h)}</h2>${p.map(x => `<p class="uv">${t(x)}</p>`).join('')}</div><div>${slika(s)}</div></div></section>` : `<section class="d"><div class="tk"><h2>${t(h)}</h2><div>${p.map(x => `<p>${t(x)}</p>`).join('')}</div></div></section>`,
  N: (n, k) => `<section class="d met"><div class="br">${n.map(x => `<div><b>${t(x[0])}</b>${t(x[1])}</div>`).join('')}</div>${izv(k || 2)}</section>`,
  F: (s, c) => `<section class="d"><figure>${slika(s, t(c))}<figcaption class="sit">${t(c)}</figcaption></figure></section>`,
  S: (s, h, p, o) => `<section class="d"><div class="dvo ${o ? 'obr' : ''}"><div class="sl">${slika(s)}</div><div><h2>${t(h)}</h2><p class="uv">${t(p)}</p></div></div></section>`,
  R: (h, l, s) => `<section class="d">${s ? `<div class="dvo gla"><h2>${t(h)}</h2>${slika(s)}</div>` : `<h2>${t(h)}</h2>`}<ul class="red">${l.map(x => { const [n, p, v] = x.length === 1 ? [STR[x[0]].n, STR[x[0]].l, x[0]] : x, van = v && /:/.test(v); const s = `<strong>${t(n)}</strong><span>${t(p)}</span>`; return `<li>${v ? `<a class="r" href="${van ? v : '#' + v}"${/^http/.test(v) ? ' target="_blank" rel="noopener"' : ''}>${s}</a>` : `<div class="r">${s}</div>`}</li>`; }).join('')}</ul></section>`,
  L: l => `<section class="d"><ol class="lin">${l.map(x => `<li><b>${x[0]}</b><div><h3>${t(x[1])}</h3><p>${t(x[2])}</p></div></li>`).join('')}</ol></section>`,
  Q: (q, a) => `<section class="d tam"><blockquote><p>${J === 0 ? '„' + t(q) + '“' : '“' + t(q) + '”'}</p><p class="sit">${t(a)}</p></blockquote></section>`,
  C: (p, v, l) => `<section class="d tam"><div class="cta"><h2>${t(p)}</h2><a class="dug" href="#${v}">${t(l)}</a></div></section>`,
  V: (h, l) => `<section class="d"><h2>${t(h)}</h2><div class="vlas" aria-hidden="true">${l.map(x => `<i style="flex:${x[0]}"></i>`).join('')}</div><div class="vlt">${l.map(x => `<div><b>${x[0]}%</b>${t(x[1])}</div>`).join('')}</div></section>`,
  B: (h, p) => `<section class="d"><h2>${t(h)}</h2><p class="uv">${t(p)}</p><div class="stu">${RUDNICI.map(r => `<a href="#${r.id}"><span>${ime(r.id)}</span><i style="width:${r.v / 20.3 * 100}%"></i><b>${kaBroj(r.v)}</b></a>`).join('')}</div><p class="sit" style="margin-top:28px">${t(UI.izvor)}: ${t(IZV_K)}</p></section>`,
  M: (h, p) => `<section class="zel">${video()}<div><h2>${t(h)}</h2><p>${t(p)}</p></div></section>`,
  W: () => `<section class="d"><div class="filt" role="group"><button data-k="" aria-pressed="true">${t(F.svi)}</button>${Object.keys(VK).map(k => `<button data-k="${k}" aria-pressed="false">${t(VK[k])}</button>`).join('')}</div><div id="vl">${vesti(VESTI)}</div><p class="sit" style="margin-top:28px">${t(UI.izvor)}: ${t(IZV_K)}</p></section>`,
  K: () => `<section class="d"><div class="kom"><button data-s="-1" aria-label="${t(F.pret)}">←</button><span aria-live="polite">1 / 16</span><button data-s="1" aria-label="${t(F.sled)}">→</button></div><div class="cit" tabindex="0" role="group" aria-label="Kolektiv 2395">${Array.from({ length: 16 }, (_, i) => `<button data-p="${i + 1}" aria-label="${t(F.uvec)} ${i + 1}"><img src="${U(`kolektiv/p${String(i + 1).padStart(2, '0')}.webp`)}" alt="" loading="${i ? 'lazy' : 'eager'}"></button>`).join('')}</div></section>`,
  O: (v, h, m) => {
    const posao = v === 'posao', zalba = v === 'zalba', op = ` <small>${t(FORME.ops)}</small>`, izb = (n, l, naslov) => `<fieldset><legend>${t(naslov)}</legend><div class="cip">${l.map((x, i) => `<label for="f-${n}-${i}"><input type="radio" id="f-${n}-${i}" name="${n}" value="${t(x)}"${i ? '' : ' checked'}><span>${t(x)}</span></label>`).join('')}</div></fieldset>`;
    return `<section class="d top fo"><div class="fl"><div><h2>${t(h)}</h2><p class="uv">${t(FORME.nota)}</p>${zalba ? `<p class="uv">${t(FORME.anon)} <a href="https://zijinbor.com" target="_blank" rel="noopener">zijinbor.com</a></p>` : ''}${posao ? `<div class="kart" aria-hidden="true"><div><img src="${U('slike/emblem.svg')}" alt=""><span>${t(FORME.kart)}<small>${t(UI.oznaka)}</small></span></div><b data-ime>${t(FORME.kartI)}</b><p data-posao></p><p data-isk></p><p data-cv>CV: -</p></div>` : ''}</div>
    <form data-m="${m}" data-v="${v}">${posao ? izb('posao', STR.poslovi.d[0][2].map(x => x[0]), F.posao) : izb('tema', zalba ? FORME.temaZ : FORME.temaK, FORME.tema)}
    <div class="dva"><label for="f-ime"><span>${t(F.ime)}${zalba ? op : ''}</span><input id="f-ime" name="ime" autocomplete="name"${zalba ? '' : ' required'}></label><label for="f-tel"><span>${t(FORME.tel)}${op}</span><input id="f-tel" name="tel" type="tel" autocomplete="tel"></label></div>
    ${posao ? izb('isk', FORME.iskO, FORME.isk) : ''}<label for="f-poruka">${t(posao ? F.isk : F.por)}<textarea id="f-poruka" name="poruka" required></textarea></label>
    ${posao ? `<div class="cv"><span id="cvl">${t(FORME.cv)}${op}</span><label for="f-cv" class="spust"><input type="file" id="f-cv" aria-describedby="cvl" accept=".pdf,.doc,.docx"><span class="dug">${t(FORME.cvB)}</span><span class="cvp">${t(FORME.cvP)}</span></label><div class="izab" hidden><strong></strong><button type="button" data-cvx>${t(FORME.cvX)}</button></div><p class="gre" role="alert"></p></div>` : ''}
    <button class="dug vel">${t(posao ? FORME.spremiP : FORME.spremi)}</button><div class="got" tabindex="-1" hidden></div></form></div></section>`; },
  X: () => `<section class="d"><div class="map">${MENI.map(m => `<div><h2>${t(m[0])}</h2>${m[1].map(x => `<a href="#${x}">${ime(x)}</a>`).join('')}</div>`).join('')}</div></section>`
};
const PUSTI = ['Pustite video', 'Play video', '播放视频'], PAUZA = ['Zaustavite video', 'Pause video', '暂停视频'], video = () => `<video src="${U('slike/priroda.mp4')}" poster="${U('slike/priroda.jpg')}" muted loop playsinline preload="metadata"></video><img alt="" hidden><button class="pusti" type="button"></button>`;

let ruta = '', rud = -1, koraci = [], rudEl = null, vis = 0;
const redosled = MENI.flatMap(m => m[1]);
function pocetna() {
  return `<div id="prica">${PRICA.map((p, i) => { const h = i ? 'h2' : 'h1'; return `<section class="korak"><div class="lep" style="--ki:${p.i}"><div><${h}>${t(p.h)}</${h}><p>${t(p.p)}</p></div></div></section>`; }).join('')}</div>
  ${mapa()}
  <section class="kam"><div><div><h2>${t(KAMEN.h)}</h2><p>${t(KAMEN.p)}</p><p class="sit">${t(UI.izvor)}: ${t(IZV_K)}</p></div><div class="pl"><canvas aria-hidden="true"></canvas><em>${t(KAMEN.k)}</em></div></div></section>
  <section class="d met"><h2>${t(POC.metH)}</h2><p class="uv">${t(POC.metP)}</p><div class="brm">${METALI.map(m => `<div><b>${t(m[0])}</b>${t(m[1])}</div>`).join('')}</div><p class="sit">${t(UI.izvor)}: ${t(IZV_K)}</p></section>
  <section class="zel">${video()}<div><h2>${t(POC.zelH)}</h2><p>${t(POC.zelP)}</p><a class="dug" href="#zivotna-sredina">${ime('zivotna-sredina')}</a></div></section>
  <section class="d"><h2>${t(POC.vesH)}</h2>${vesti([VESTI[0], VESTI[1], VESTI[5], VESTI[7]])}<a class="dug" href="#vesti">${t(UI.nazad)}</a></section>
  <section class="d top"><div class="dvo"><div><h2>${t(POC.kolH)}</h2><p class="uv">${t(POC.kolP)}</p><a class="dug" href="#kolektiv">${t(POC.kolB)}</a></div><div class="lep3"><a href="#kolektiv" aria-label="${t(POC.kolB)}"><img src="${U('kolektiv/p01.webp')}" alt="" width="1100" height="1539" loading="lazy"><img src="${U('kolektiv/p02.webp')}" alt="" loading="lazy"><img src="${U('kolektiv/p03.webp')}" alt="" loading="lazy"></a></div></div></section>
  <section class="d tam"><div class="cta"><div><h2>${t(POC.karH)}</h2><p class="uv">${t(POC.karP)}</p></div><a class="dug" href="#poslovi">${t(POC.karB)}</a></div></section>`;
}
function strana(id) {
  const s = STR[id], g = MENI.find(m => m[1].includes(id)), n = redosled[(redosled.indexOf(id) + 1) % redosled.length];
  return `<div class="str"><section class="nas"><div>${g ? `<span class="gr">${t(g[0])}</span>` : ''}<h1>${t(s.n)}</h1><p>${t(s.l)}</p></div></section>${s.d.map(([k, ...a]) => B[k](...a)).join('')}<section class="d top" style="padding-block:60px"><a class="dalje" href="#${n}">${t(UI.dalje)}<strong>${ime(n)}</strong></a></section></div>`;
}
function vest(i) {
  const v = VESTI[i];
  return `<article class="d vrh"><a href="#vesti">${t(UI.nazad)}</a><h1>${t(v.h)}</h1><div class="cla"><div class="ok">${slika('vesti/' + (i + 1))}</div><div>${v.p.map(x => `<p>${t(x)}</p>`).join('')}<p class="sit">${t(VD)} · ${t(UI.izvor)}: ${t(IZV_K).replace(/\.$/, '')}${J === 1 ? ', page ' + v.s : J ? '，第' + v.s + '版' : ', strana ' + v.s}</p></div></div></article><section class="d"><h2>${t(['Još vesti', 'More news', '更多新闻'])}</h2>${vesti([1, 2, 3].map(j => VESTI[(i + j) % VESTI.length]), false)}</section>`;
}
function okvir() {
  koren.lang = KOD[J]; const jez = `<div class="jez" role="group" aria-label="${t(UI.jezik)}">${['SR', 'EN', '中文'].map((x, i) => `<button data-j="${i}" lang="${KOD[i]}" aria-pressed="${i === J}">${x}</button>`).join('')}</div>`;
  const li = m => m[1].map(x => `<a href="#${x}">${ime(x)}</a>`).join('');
  $('.skok').textContent = t(UI.preskoci);
  $('header').innerHTML = `<a class="logo" href="#pocetna" aria-label="Serbia Zijin Copper, ${t(UI.pocetna)}"><img src="${U('slike/emblem.svg')}" alt=""><span>Serbia Zijin Copper<small>${t(UI.oznaka)}</small></span></a><nav>${MENI.map(m => `<div class="g"><button aria-expanded="false">${t(m[0])}</button><div class="pad">${li(m)}</div></div>`).join('')}</nav>${jez}<button id="ham" aria-expanded="false" aria-controls="pun">${t(UI.meni)}</button>`;
  $('#pun').innerHTML = MENI.map(m => `<h2>${t(m[0])}</h2>${li(m)}`).join('') + jez;
  $('#hud').innerHTML = `<ol aria-label="${t(F.faze)}">${PRICA.map((p, i) => p.n ? `<li data-i="${i}"><button data-kor="${i}" data-n="${t(p.n)}" aria-label="${t(p.n)}">${t(p.n)}</button></li>` : '').join('')}</ol><div id="cu"><b></b><span>${t(UI.udeo)}</span></div>`;
  $('footer').innerHTML = `<div class="f"><div><div class="l"><img src="${U('slike/emblem.svg')}" alt="">Serbia Zijin Copper</div><p>Đorđa Vajferta 29, 19210 Bor<br>${TEL}<br>${ME}</p></div><div>${['ko-smo', 'poslovanje', 'odrzivost', 'vesti', 'karijera', 'kontakt'].map(x => `<a href="#${x}">${ime(x)}</a>`).join('')}</div><div><p>${t(F.mreze)}</p>${[['Facebook', 'https://facebook.com/share/19fUSpEAPD'], ['Instagram', 'https://instagram.com/serbiazijincopperbor'], ['LinkedIn', 'https://rs.linkedin.com/company/serbia-zijin-copper-bor'], ['YouTube', 'https://youtube.com/@serbiazijincopper3578'], ['X', 'https://x.com/ZijinCopperBor']].map(x => `<a href="${x[1]}" target="_blank" rel="noopener">${x[0]}</a>`).join('')}</div></div><div class="n"><strong>${t(UI.predlog)} <a href="https://zijinbor.com" target="_blank" rel="noopener">${t(UI.zvanicni)}</a></strong><p>${t(UI.prava)}</p><p class="pl2">${['privatnost', 'uslovi', 'mapa-sajta'].map(x => `<a href="#${x}">${ime(x)}</a>`).join('')}</p></div>`;
}
function prikazi(naVrh = true) {
  const h = location.hash.slice(1), v = /^vest-(\d+)$/.exec(h); ruta = STR[h] ? h : v && VESTI[v[1] - 1] ? h : 'pocetna';
  $('main').innerHTML = ruta === 'pocetna' ? pocetna() : STR[ruta] ? strana(ruta) : vest(v[1] - 1);
  document.title = ruta === 'pocetna' ? 'Serbia Zijin Copper: ' + t(UI.oznaka) : (STR[ruta] ? ime(ruta) : t(VESTI[v[1] - 1].h)) + ' | Serbia Zijin Copper';
  koraci = $$('.korak'); rudEl = $('.rud'); zatvori(); if (naVrh) scrollTo(0, 0); cv = null; ozivi(); videi(); meri(); if (ruta === 'kolektiv') citac(); kartaPrijave();
}
const zatvori = () => { $$('.g').forEach(g => { g.classList.remove('o'); $('button', g).setAttribute('aria-expanded', false); }); $('#pun').classList.remove('o'); document.body.style.overflow = ''; const b = $('#ham'); b.setAttribute('aria-expanded', false); b.textContent = t(UI.meni); };

/* boje, faze i 3D stanje prema skrolu */
const hex = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)), mesaj = (a, b, m) => { a = hex(a); b = hex(b); return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * m))})`; };
let zelja = { a: 0, b: 0, m: 0, skrol: true }, sakrij = false, visKor = 1;
function meri() { vis = innerHeight; visKor = koraci[0] ? koraci[0].offsetHeight : 1; skrol(); }
function skrol() {
  const y = scrollY; let b, i, hud = false; kamenje();
  if (ruta === 'pocetna') {
    const kraj = rudEl.offsetTop, x = Math.max(0, y / visKor), k = Math.min(PRICA.length - 1, Math.floor(x)), f = x - k, z = 1 - vis / visKor, m = k < PRICA.length - 1 ? Math.min(1, Math.max(0, (f - z) / (.94 - z))) : 0, A = PRICA[k], N = PRICA[Math.min(k + 1, PRICA.length - 1)];
    b = mesaj(A.b, N.b, m); i = m > .5 ? N.i : A.i; const s = m > .5 ? k + 1 : k;
    koraci.forEach((e, j) => { const o = j === k ? 1 - Math.min(1, m * 2.6) : j === k + 1 ? Math.max(0, m * 2.6 - 1.6) : 0; e.firstElementChild.firstElementChild.style.opacity = o; });
    hud = PRICA[s].cu != null && y < kraj - vis; const uR = y > kraj - vis * .55;
    if (hud) { $$('#hud li').forEach(l => l.classList.toggle('a', +l.dataset.i === s)); const p = A.cu ?? N.cu, q = N.cu ?? A.cu, v = p + (q - p) * m; $('#cu b').textContent = kaBroj(v.toFixed(v < 1 || v > 99 ? 2 : v < 10 ? 1 : 0)) + '%'; }
    zelja = uR ? { f: 12 } : { a: A.f, b: N.f, m, r: Math.sin(x * 2.1) * .24, skrol: true };
    if (uR) { b = '#dfe0db'; i = '#17201e'; } sakrij = y > rudEl.offsetTop + rudEl.offsetHeight;
  } else if (STR[ruta]) { const s = STR[ruta]; [b, i] = s.c; zelja = { f: s.o }; sakrij = y > vis * 1.1; }
  else { b = '#f4f3ef'; i = '#17201e'; sakrij = true; }
  if (ruta !== 'pocetna' && rudEl) { const q = rudEl.getBoundingClientRect(); if (q.top < vis && q.bottom > 0) { sakrij = false; zelja = { f: 12 }; b = '#dfe0db'; i = '#17201e'; } }
  if (zelja.f === 12) zelja.f = rud < 0 ? 12 : 13 + rud;
  if (sakrij) { b = '#f4f3ef'; i = '#17201e'; }
  koren.style.setProperty('--b', b); koren.style.setProperty('--i', i); $('#hud').classList.toggle('x', !hud);
}
let an = { a: 0, b: 0, t: -1e9 }, uvod = false; let TR = tiho ? 1 : 1500;
Scena.koji = now => {
  if (sakrij) return { sakrij: true };
  const cilj = zelja.skrol ? (zelja.m > .5 ? zelja.b : zelja.a) : zelja.f, gotovo = now - an.t > TR;
  if (!uvod) { uvod = true; if (!tiho) { TR = 2600; an = { a: cilj === 5 ? 10 : 5, b: cilj, t: now }; setTimeout(() => TR = 1500, 2700); } return { a: an.a, b: an.b, m: 0 }; } // uvod: znak se raspada u prvi prizor
  if (zelja.skrol && gotovo && (an.b === zelja.a || an.b === zelja.b)) { an.b = cilj; an.a = cilj; return zelja; }
  if (cilj > 11 && an.b > 11) an = { ...an, a: gotovo ? cilj : an.a, b: cilj };
  else if (cilj !== an.b && (gotovo || !zelja.skrol)) an = { a: gotovo || (now - an.t) / TR > .5 ? an.b : an.a, b: cilj, t: now };
  return { a: an.a, b: an.b, m: Math.min(1, (now - an.t) / TR), r: zelja.r || 0 };
};
/* video kreće sam čim uđe u ekran; ako ga telefon blokira (štednja baterije), menja ga pokretna slika. Pauza je uvek u uglu. */
let vidp = null;
function videi() {
  if (vidp) vidp.disconnect(); const z = $('.zel'); if (!z) return; const v = $('video', z), i = $('img', z), d = $('.pusti', z); let stoji = false, blok = false, vidi = false;
  const dugme = () => { d.textContent = stoji ? '▶' : '❚❚'; d.setAttribute('aria-label', t(stoji ? PUSTI : PAUZA)); };
  const kreni = () => {
    if (stoji || !vidi) return; if (blok) { i.hidden = false; if (!/webp/.test(i.src)) i.src = U('slike/priroda.webp'); return; }
    v.muted = v.defaultMuted = true; const p = v.play(); if (p) p.catch(e => { if (e.name !== 'AbortError') { blok = true; kreni(); } });
  };
  d.onclick = () => { stoji = !stoji; dugme(); if (!stoji) kreni(); else if (blok) i.src = U('slike/priroda.jpg'); else v.pause(); }; dugme();
  vidp = new IntersectionObserver(([x]) => { vidi = x.isIntersecting; if (vidi) kreni(); else if (!blok) v.pause(); }, { rootMargin: '150px 0px' }); vidp.observe(z);
}
Scena.oznake = p => { const o = $('.ozn'); if (!o) return; const q = rudEl.getBoundingClientRect(), uz = innerWidth < 760, v = !!p && (uz ? q.top > -90 && q.top < innerHeight * .3 : q.top < innerHeight * .3 && q.bottom > innerHeight * .75); o.classList.toggle('v', v); if (v) [...o.children].forEach((e, i) => { e.style.transform = `translate(${p[i][0].toFixed(1)}px,${p[i][1].toFixed(1)}px)`; e.classList.toggle('iz', i === rud); e.hidden = p[i][1] < (uz ? 118 : 134) || p[i][1] > innerHeight * (uz ? .56 : .97) || p[i][0] < (uz ? 10 : 520) || p[i][0] > innerWidth - 20; }); };
function pretraga() { const z = bezKv($('#f-pit').value.trim()), g = $('[data-pg][aria-pressed=true]').dataset.pg; let n = 0; $$('.pit details').forEach(d => { d.hidden = (g && d.dataset.g !== g) || !bezKv(d.textContent).includes(z); if (!d.hidden) n++; }); $('.nemap').hidden = !!n; }
document.addEventListener('input', e => { if (e.target.id === 'f-pit') pretraga(); });
function citac() {
  const c = $('.cit'), [l, d] = $$('.kom button'), s = $('.kom span'), sir = () => c.children[1].offsetLeft - c.children[0].offsetLeft; let n = 0;
  const stanje = () => { n = c.scrollLeft + c.clientWidth >= c.scrollWidth - 4 ? 15 : Math.min(15, Math.round(c.scrollLeft / sir())); s.textContent = `${n + 1} / 16`; l.disabled = !n; d.disabled = n === 15; };
  const idi = k => c.scrollTo({ left: (n + k) * sir(), behavior: tiho ? 'auto' : 'smooth' });
  l.onclick = () => idi(-1); d.onclick = () => idi(1); c.onscroll = stanje; c.onkeydown = e => { if (/Arrow(Left|Right)/.test(e.key)) { e.preventDefault(); idi(e.key === 'ArrowLeft' ? -1 : 1); } }; stanje();
}
document.addEventListener('click', e => {
  const q = s => e.target.closest(s), g = q('.g>button'); let b;
  if (g) { const p = g.parentNode, o = p.classList.contains('o'); zatvori(); if (!o) { p.classList.add('o'); g.setAttribute('aria-expanded', true); } return; }
  if (!q('.pad') && !q('#pun') && !q('#ham')) $$('.g.o').length && zatvori();
  if (b = q('#ham')) { const o = $('#pun').classList.contains('o'); zatvori(); if (!o) { $('#pun').classList.add('o'); document.body.style.overflow = 'hidden'; b.setAttribute('aria-expanded', true); b.textContent = t(UI.zatvori); } }
  else if (b = q('[data-j]')) { J = +b.dataset.j; try { localStorage.setItem('jezik', ['sr', 'en', 'zh'][J]); } catch (x) {} const y = scrollY; okvir(); prikazi(false); scrollTo(0, y); }
  else if (b = q('[data-kor]')) scrollTo({ top: b.dataset.kor * visKor + 2, behavior: tiho ? 'auto' : 'smooth' });
  else if (b = q('[data-r]')) { rud = +b.dataset.r; $$('.cip2 [data-r]').forEach(x => x.setAttribute('aria-pressed', +x.dataset.r === rud)); $('#mk').innerHTML = mkarta(); if (innerWidth < 760 && rudEl.getBoundingClientRect().top < -40) scrollTo({ top: rudEl.offsetTop, behavior: tiho ? 'auto' : 'smooth' }); skrol(); }
  else if (b = q('[data-put]')) { Scena.put = !Scena.put; b.setAttribute('aria-pressed', Scena.put); b.textContent = t(Scena.put ? MAPA_UI.putS : MAPA_UI.put); if (Scena.put) $('.cip2 [data-r="-1"]').click(); }
  else if (b = q('[data-pg]')) { $$('[data-pg]').forEach(x => x.setAttribute('aria-pressed', x === b)); pretraga(); }
  else if (b = q('[data-k]')) { $$('[data-k]').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#vl').innerHTML = vesti(VESTI.filter(v => !b.dataset.k || v.k === b.dataset.k)); }
  else if (b = q('[data-p]')) { const d = $('dialog'); d.innerHTML = `<button class="zat">${t(UI.zatvori)}</button><img src="${U(`kolektiv/p${b.dataset.p.padStart(2, '0')}.webp`)}" alt="Kolektiv 2395, ${b.dataset.p}">`; d.showModal(); }
  else if (q('.zat')) $('dialog').close();
  else if (q('[data-cvx]')) { uzmiCv(null); $('#f-cv').focus(); }
  else if (b = q('[data-kop]')) { const k = b, ne = () => { k.textContent = t(FORME.kopN); getSelection().selectAllChildren($('.got pre')); }; try { navigator.clipboard.writeText($('.got pre').textContent).then(() => k.textContent = t(FORME.kopD), ne); } catch (x) { ne(); } }
  else if ((b = q('a[href^="#"]')) && b.getAttribute('href') === location.hash) { zatvori(); scrollTo({ top: 0, behavior: 'smooth' }); }
  else if (q('.skok')) { e.preventDefault(); $('main').focus(); }
});
/* forme: pripremaju poruku koju posetilac sam šalje iz svog imejla */
let cv = null;
const kartaPrijave = () => { const f = $('form[data-v=posao]'); if (!f) return; $('[data-ime]').textContent = f.ime.value || t(FORME.kartI); $('[data-posao]').textContent = f.posao.value; $('[data-isk]').textContent = t(FORME.kartM) + ', ' + f.isk.value.toLowerCase(); $('[data-cv]').textContent = 'CV: ' + (cv ? cv.name : '-'); };
const uzmiCv = d => { const ok = d && /\.(pdf|docx?)$/i.test(d.name) && d.size <= 10485760; $('.gre').textContent = d && !ok ? t(FORME.cvG) : ''; cv = ok ? d : null; $('.spust').hidden = !!cv; $('.izab').hidden = !cv; if (cv) $('.izab strong').textContent = `${cv.name} (${cv.size < 1e6 ? Math.max(1, Math.round(cv.size / 1024)) + ' KB' : kaBroj((cv.size / 1048576).toFixed(1)) + ' MB'})`; else $('#f-cv').value = ''; kartaPrijave(); };
document.addEventListener('submit', e => {
  e.preventDefault(); const f = e.target, red = [], p = f.dataset.v === 'posao', d = (n, v) => v && red.push(`${t(n)}: ${v}`), tema = (p ? f.posao : f.tema).value;
  d(p ? F.posao : FORME.tema, tema); d(F.ime, f.ime.value.trim()); d(FORME.tel, f.tel.value.trim()); if (p) d(FORME.isk, f.isk.value); const x = red.join('\n') + '\n\n' + f.poruka.value.trim(), g = $('.got', f);
  g.innerHTML = `<h3>${t(FORME.got)}</h3><p>${t(FORME.ka)}: <strong>${f.dataset.m}</strong></p><pre tabindex="0"></pre><p class="pril"></p><div class="dugm"><a class="dug">${t(FORME.otv)}</a><button type="button" data-kop>${t(FORME.kop)}</button></div>`;
  $('pre', g).textContent = x; if (p && cv) $('.pril', g).textContent = t(FORME.pril) + cv.name; $('a', g).href = `mailto:${f.dataset.m}?subject=${encodeURIComponent((p ? t(FORME.kart) + ': ' : '') + tema)}&body=${encodeURIComponent(x)}`;
  g.hidden = false; g.focus({ preventScroll: true }); g.scrollIntoView({ block: 'center', behavior: tiho ? 'auto' : 'smooth' });
});
document.addEventListener('input', e => { if (e.target.form && e.target.type !== 'file') { kartaPrijave(); $('.got').hidden = true; } });
document.addEventListener('change', e => { if (e.target.id === 'f-cv' && e.target.files[0]) uzmiCv(e.target.files[0]); });
for (const n of ['dragover', 'dragleave', 'drop']) document.addEventListener(n, e => { const z = $('.spust'); if (!z) return; e.preventDefault(); z.classList.toggle('nad', n === 'dragover' && z.contains(e.target)); if (n === 'drop' && z.contains(e.target) && e.dataTransfer.files[0]) uzmiCv(e.dataTransfer.files[0]); });
document.addEventListener('pointermove', e => { const k = $('.kart'); if (k && !tiho && e.pointerType === 'mouse') { const q = k.getBoundingClientRect(); k.style.transform = `rotateY(${Math.max(-16, Math.min(16, (e.clientX - q.left - q.width / 2) / 36))}deg) rotateX(${Math.max(-12, Math.min(12, -(e.clientY - q.top - q.height / 2) / 36))}deg)`; } }, { passive: true });

/* 350 kamenova: skrol ih ruši dok ne ostane bakar */
const KAM = Array.from({ length: 350 }, (_, i) => { const n = Math.sin(i * 91.7) * 43758.5, q = n - Math.floor(n), m = Math.sin(i * 47.3) * 9631.3; return { q, o: m - Math.floor(m) }; }), CUI = 162;
const metal = (g, a) => { const m = g.createLinearGradient(-a / 2, -a / 2, a / 2, a / 2); m.addColorStop(0, '#d8763f'); m.addColorStop(.45, '#a3481d'); m.addColorStop(1, '#cf6b36'); return m; };
function kamenje() {
  const s = $('.kam'); if (!s) return; const q = s.getBoundingClientRect(); if (q.bottom < 0 || q.top > innerHeight) return;
  const c = $('canvas', s), w = c.clientWidth, h = c.clientHeight, D = Math.min(2, devicePixelRatio || 1); if (c.width !== Math.round(w * D)) { c.width = Math.round(w * D); c.height = Math.round(h * D); }
  const g = c.getContext('2d'), p = tiho ? 1 : Math.min(1, Math.max(0, -q.top / (q.height - innerHeight))), u = Math.min(w / 25, h / 14.5), x0 = (w - u * 25) / 2, y0 = (h - u * 14) / 2, crt = (x, y, a, ug, b, sv, al) => { g.save(); g.globalAlpha = al; g.translate(x, y); g.rotate(ug); g.fillStyle = b; g.fillRect(-a / 2, -a / 2, a, a); g.fillStyle = sv; g.fillRect(-a / 2, -a / 2, a, Math.min(a * .2, 12)); g.restore(); };
  g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, w, h);
  KAM.forEach((k, i) => { if (i === CUI) return; const e = Math.max(0, (p - .06 - k.q * .56) / .2); if (e >= 1) return; const b = 108 + k.o * 72; crt(x0 + (i % 25 + .5) * u + (k.o - .5) * e * 90, y0 + ((i / 25 | 0) + .5) * u + e * e * h * .9, u * .9, (k.o - .5) * e * 5, `rgb(${b},${b - 3},${b - 12})`, `rgb(${b + 26},${b + 23},${b + 13})`, 1 - e * e); });
  const z = Math.min(1, Math.max(0, (p - .66) / .24)), e = z * z * (3 - 2 * z), cx = x0 + (CUI % 25 + .5) * u, cy = y0 + ((CUI / 25 | 0) + .5) * u; crt(cx + (w / 2 - cx) * e, cy + (h / 2 - cy) * e, u * .9 + (Math.min(w, h) * .5 - u) * e, e * Math.PI * 2, metal(g, u * .9 + (Math.min(w, h) * .5 - u) * e), '#f7b68c', 1);
  $('.kam em').style.opacity = Math.max(0, (e - .7) / .3);
}
/* pojavljivanje delova i odbrojavanje brojki */
const posm = 'IntersectionObserver' in window && !tiho ? new IntersectionObserver(l => l.forEach(x => { if (!x.isIntersecting) return; const e = x.target; posm.unobserve(e); e.classList.add('v'); $$('.br b,.brm b', e.parentNode).filter(b => e.contains(b)).forEach(broji); }), { rootMargin: '0px 0px -7% 0px' }) : null;
function broji(b) {
  const c = b.textContent, m = /\d[\d.,]*\d|\d/.exec(c); if (!m) return; const o = m[0], cif = o.replace(/\D/g, ''), mali = cif.length < 5, t0 = performance.now(); b.setAttribute('aria-label', c); b.style.minWidth = b.offsetWidth + 'px';
  const kor = n => { const k = Math.min(1, (n - t0) / 1500), v = String(Math.round(+cif * (1 - Math.pow(1 - k, 4)))).padStart(mali ? cif.length : 1, '0'); let r = '', i = v.length - 1; for (let j = o.length - 1; j >= 0 && i >= 0; j--) r = (/\d/.test(o[j]) ? v[i--] : o[j]) + r; b.textContent = k < 1 ? c.replace(o, r) : c; if (k < 1 && b.isConnected) requestAnimationFrame(kor); }; requestAnimationFrame(kor);
}
function ozivi() { if (!posm) return; posm.disconnect(); $$('.d>h2,.d>.uv,.vl>a,.red>li,.lin>li,.br>div,.brm>div,.dvo>*,.tk>*,.cta>*,.stu>a,.vlas,figure,blockquote,.zel>div,.pit>details,.kart').forEach((e, i) => { e.classList.add('x'); const r = [...e.parentNode.children].indexOf(e) % 4; e.style.transitionDelay = r * 80 + 'ms'; posm.observe(e); }); }
addEventListener('keydown', e => { if (e.key === 'Escape') zatvori(); });
addEventListener('hashchange', () => { if (location.hash !== '#sadrzaj') { prikazi(); $('main').focus({ preventScroll: true }); } });
addEventListener('scroll', skrol, { passive: true }); addEventListener('resize', () => { if (Math.abs(innerHeight - vis) > 130 || !koraci[0] || koraci[0].offsetHeight !== visKor) meri(); });
okvir(); prikazi(!location.hash);
requestAnimationFrame(() => setTimeout(() => { if (!Scena.start($('#platno'), tiho)) document.body.classList.add('bez3d'); }, 30));
})();

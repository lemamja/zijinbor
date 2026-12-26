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
const vesti = L => `<div class="vl">${L.map(v => `<a href="#vest-${VESTI.indexOf(v) + 1}"><span class="sit">${t(VK[v.k])}</span><strong>${t(v.h)}</strong></a>`).join('')}</div>`;

function karta() {
  const M = [['majdanpek', 21.94, 44.42, 1], ['cerovo', 22.02, 44.165, 0], ['veliki-krivelj', 22.1, 44.13, 1], ['jama', 22.085, 44.085, 0], ['tir', 22.115, 44.07, 1]];
  const X = l => 120 + (l - 21.88) * 80 * 13, Y = s => 60 + (44.44 - s) * 111 * 13;
  return `<svg viewBox="0 0 560 640" role="group" aria-label="${t(F.karta)}">${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M-20 ${80 + i * 80}C120 ${30 + i * 84} 190 ${150 + i * 70} 330 ${70 + i * 82}S500 ${120 + i * 76} 600 ${60 + i * 84}" fill="none" stroke="#17201e" stroke-opacity=".1"/>`).join('')}
  ${M.map(([id, l, s, d]) => `<a href="#${id}"><circle cx="${X(l)}" cy="${Y(s)}" r="22" fill="transparent"/><circle cx="${X(l)}" cy="${Y(s)}" r="9" fill="#a8451c" stroke="#fff" stroke-width="2"/><text x="${X(l) + (d ? 18 : -18)}" y="${Y(s) + 5}" text-anchor="${d ? 'start' : 'end'}">${id === 'tir' ? 'TIR' : ime(id).split(/[（(]/)[0]}</text></a>`).join('')}
  <path d="M30 604h130" stroke="#17201e" stroke-width="3"/><text x="30" y="594">10 km</text></svg>`;
}
const B = {
  T: (h, p) => `<section class="d"><div class="tk"><h2>${t(h)}</h2><div>${p.map(x => `<p>${t(x)}</p>`).join('')}</div></div></section>`,
  N: (n, k) => `<section class="d met"><div class="br">${n.map(x => `<div><b>${t(x[0])}</b>${t(x[1])}</div>`).join('')}</div>${izv(k || 2)}</section>`,
  F: (s, c) => `<section class="d"><figure>${slika(s, t(c))}<figcaption class="sit">${t(c)}</figcaption></figure></section>`,
  S: (s, h, p, o) => `<section class="d"><div class="dvo ${o ? 'obr' : ''}"><div class="sl">${slika(s)}</div><div><h2>${t(h)}</h2><p class="uv">${t(p)}</p></div></div></section>`,
  R: (h, l) => `<section class="d"><h2>${t(h)}</h2><ul class="red">${l.map(x => { const [n, p, v] = x.length === 1 ? [STR[x[0]].n, STR[x[0]].l, x[0]] : x, van = v && /:/.test(v); const s = `<strong>${t(n)}</strong><span>${t(p)}</span>`; return `<li>${v ? `<a class="r" href="${van ? v : '#' + v}"${/^http/.test(v) ? ' target="_blank" rel="noopener"' : ''}>${s}</a>` : `<div class="r">${s}</div>`}</li>`; }).join('')}</ul></section>`,
  L: l => `<section class="d"><ol class="lin">${l.map(x => `<li><b>${x[0]}</b><div><h3>${t(x[1])}</h3><p>${t(x[2])}</p></div></li>`).join('')}</ol></section>`,
  Q: (q, a) => `<section class="d tam"><blockquote><p>${J === 0 ? '„' + t(q) + '“' : '“' + t(q) + '”'}</p><p class="sit">${t(a)}</p></blockquote></section>`,
  C: (p, v, l) => `<section class="d tam"><div class="cta"><h2>${t(p)}</h2><a class="dug" href="#${v}">${t(l)}</a></div></section>`,
  V: (h, l) => `<section class="d"><h2>${t(h)}</h2><div class="vlas" aria-hidden="true">${l.map(x => `<i style="flex:${x[0]}"></i>`).join('')}</div><div class="vlt">${l.map(x => `<div><b>${x[0]}%</b>${t(x[1])}</div>`).join('')}</div></section>`,
  B: (h, p) => `<section class="d"><h2>${t(h)}</h2><p class="uv">${t(p)}</p><div class="stu">${RUDNICI.map(r => `<a href="#${r.id}"><span>${ime(r.id)}</span><i style="width:${r.v / 20.3 * 100}%"></i><b>${kaBroj(r.v)}</b></a>`).join('')}</div><p class="sit" style="margin-top:28px">${t(UI.izvor)}: ${t(IZV_K)}</p></section><section class="d"><div class="karta"><div><h2>${t(F.karta)}</h2><p class="uv">${t(F.kartaP)}</p><p class="sit" style="margin-top:20px">${t(F.kartaN)}</p></div>${karta()}</div></section>`,
  M: (h, p) => `<section class="zel">${video()}<div><h2>${t(h)}</h2><p>${t(p)}</p></div></section>`,
  W: () => `<section class="d"><div class="filt" role="group"><button data-k="" aria-pressed="true">${t(F.svi)}</button>${Object.keys(VK).map(k => `<button data-k="${k}" aria-pressed="false">${t(VK[k])}</button>`).join('')}</div><div id="vl">${vesti(VESTI)}</div><p class="sit" style="margin-top:28px">${t(UI.izvor)}: ${t(IZV_K)}</p></section>`,
  K: () => `<section class="d"><div class="kom"><button data-s="-1" aria-label="${t(F.pret)}">←</button><span aria-live="polite">1 / 16</span><button data-s="1" aria-label="${t(F.sled)}">→</button></div><div class="cit" tabindex="0" role="group" aria-label="Kolektiv 2395">${Array.from({ length: 16 }, (_, i) => `<button data-p="${i + 1}" aria-label="${t(F.uvec)} ${i + 1}"><img src="${U(`kolektiv/p${String(i + 1).padStart(2, '0')}.webp`)}" alt="" loading="${i ? 'lazy' : 'eager'}"></button>`).join('')}</div></section>`,
  O: (v, h, m) => { const n = v === 'zalba'; return `<section class="d"><h2>${t(h)}</h2><p class="uv">${t(UI.forma)}</p><form data-m="${m}"><label for="f-ime">${t(F.ime)}${n ? t(F.opc) : ''}<input id="f-ime" name="ime" autocomplete="name"${n ? '' : ' required'}></label><label for="f-mejl">${t(F.mejl)}${n ? t(F.opc) : ''}<input id="f-mejl" name="mejl" type="email" autocomplete="email"${n ? '' : ' required'}></label>${v === 'posao' ? `<label for="f-posao">${t(F.posao)}<select id="f-posao" name="posao">${STR.poslovi.d[0][2].map(x => `<option>${t(x[0])}</option>`).join('')}</select></label>` : ''}<label for="f-poruka">${t(v === 'posao' ? F.isk : F.por)}<textarea id="f-poruka" name="poruka" required></textarea></label><button class="dug">${t(F.sal)}</button><output aria-live="polite"></output></form></section>`; },
  X: () => `<section class="d"><div class="map">${MENI.map(m => `<div><h2>${t(m[0])}</h2>${m[1].map(x => `<a href="#${x}">${ime(x)}</a>`).join('')}</div>`).join('')}</div></section>`
};
const video = () => tiho ? `<img src="${U('slike/priroda.jpg')}" alt="">` : `<video src="${U('slike/priroda.mp4')}" poster="${U('slike/priroda.jpg')}" muted loop playsinline autoplay preload="none"></video>`;

let ruta = '', rud = 0, koraci = [], rudEl = null, vis = 0;
const redosled = MENI.flatMap(m => m[1]);
function pocetna() {
  return `<div id="prica">${PRICA.map((p, i) => { const h = i ? 'h2' : 'h1'; return `<section class="korak"><div class="lep" style="--ki:${p.i}"><div><${h}>${t(p.h)}</${h}><p>${t(p.p)}</p></div></div></section>`; }).join('')}</div>
  <section class="rud"><div class="u"><h2>${t(RUD_UI.h)}</h2><div class="izb">${RUDNICI.map((r, i) => `<button data-r="${i}" aria-pressed="${i === rud}"><strong>${ime(r.id)}</strong><em>${kaBroj(r.v)}</em><span>${t(r.t)}</span><i style="width:${r.v / 20.3 * 100}%"></i></button>`).join('')}</div><p class="sit">${t(RUD_UI.j)}</p><a class="dug" id="rl" href="#${RUDNICI[rud].id}">${t(RUD_UI.o)}</a></div></section>
  <section class="d met"><h2>${t(POC.metH)}</h2><p class="uv">${t(POC.metP)}</p><div class="brm">${METALI.map(m => `<div><b>${t(m[0])}</b>${t(m[1])}</div>`).join('')}</div><p class="sit">${t(UI.izvor)}: ${t(IZV_K)}</p></section>
  <section class="zel">${video()}<div><h2>${t(POC.zelH)}</h2><p>${t(POC.zelP)}</p><a class="dug" href="#zivotna-sredina">${ime('zivotna-sredina')}</a></div></section>
  <section class="d"><h2>${t(POC.vesH)}</h2>${vesti([VESTI[0], VESTI[2], VESTI[5], VESTI[8]])}<a class="dug" href="#vesti">${t(UI.nazad)}</a></section>
  <section class="d top"><div class="dvo"><div><h2>${t(POC.kolH)}</h2><p class="uv">${t(POC.kolP)}</p><a class="dug" href="#kolektiv">${t(POC.kolB)}</a></div><div class="lep3"><a href="#kolektiv" aria-label="${t(POC.kolB)}"><img src="${U('kolektiv/p01.webp')}" alt="" width="1100" height="1539" loading="lazy"><img src="${U('kolektiv/p02.webp')}" alt="" loading="lazy"><img src="${U('kolektiv/p03.webp')}" alt="" loading="lazy"></a></div></div></section>
  <section class="d tam"><div class="cta"><div><h2>${t(POC.karH)}</h2><p class="uv">${t(POC.karP)}</p></div><a class="dug" href="#poslovi">${t(POC.karB)}</a></div></section>`;
}
function strana(id) {
  const s = STR[id], g = MENI.find(m => m[1].includes(id)), n = redosled[(redosled.indexOf(id) + 1) % redosled.length];
  return `<div class="str"><section class="nas"><div>${g ? `<span class="gr">${t(g[0])}</span>` : ''}<h1>${t(s.n)}</h1><p>${t(s.l)}</p></div></section>${s.d.map(([k, ...a]) => B[k](...a)).join('')}<section class="d top" style="padding-block:60px"><a class="dalje" href="#${n}">${t(UI.dalje)}<strong>${ime(n)}</strong></a></section></div>`;
}
function vest(i) {
  const v = VESTI[i];
  return `<article class="d vrh"><div class="cla"><a href="#vesti">${t(UI.nazad)}</a><h1>${t(v.h)}</h1>${v.p.map(x => `<p>${t(x)}</p>`).join('')}<p class="sit">${t(VD)} · ${t(UI.izvor)}: ${t(IZV_K)}${J === 1 ? ', page ' + v.s : J ? '，第' + v.s + '版' : ' strana ' + v.s}</p></div></article><section class="d"><h2>${t(UI.sve)}</h2>${vesti(VESTI.filter((_, j) => j !== i).slice(0, 4))}</section>`;
}
function okvir() {
  koren.lang = KOD[J]; const jez = `<div class="jez" role="group" aria-label="${t(UI.jezik)}">${['SR', 'EN', '中文'].map((x, i) => `<button data-j="${i}" lang="${KOD[i]}" aria-pressed="${i === J}">${x}</button>`).join('')}</div>`;
  const li = m => m[1].map(x => `<a href="#${x}">${ime(x)}</a>`).join('');
  $('.skok').textContent = t(UI.preskoci);
  $('header').innerHTML = `<a class="logo" href="#pocetna" aria-label="Serbia Zijin Copper, ${t(UI.pocetna)}"><img src="${U('slike/emblem.svg')}" alt=""><span>Serbia Zijin Copper<small>${t(UI.oznaka)}</small></span></a><nav>${MENI.map(m => `<div class="g"><button aria-expanded="false">${t(m[0])}</button><div class="pad">${li(m)}</div></div>`).join('')}</nav>${jez}<button id="ham" aria-expanded="false" aria-controls="pun">${t(UI.meni)}</button>`;
  $('#pun').innerHTML = MENI.map(m => `<h2>${t(m[0])}</h2>${li(m)}`).join('') + jez;
  $('#hud').innerHTML = `<ol aria-label="${t(F.faze)}">${PRICA.map((p, i) => p.n ? `<li data-i="${i}"><button data-kor="${i}" data-n="${t(p.n)}" aria-label="${t(p.n)}">${t(p.n)}</button></li>` : '').join('')}</ol><div id="cu"><b></b><span>${t(UI.udeo)}</span></div>`;
  $('footer').innerHTML = `<div class="f"><div><div class="l"><img src="${U('slike/emblem.svg')}" alt="">Serbia Zijin Copper</div><p>Đorđa Vajferta 29, 19210 Bor<br>${TEL}<br>${ME}</p></div><div>${['ko-smo', 'poslovanje', 'odrzivost', 'vesti', 'karijera', 'kontakt'].map(x => `<a href="#${x}">${ime(x)}</a>`).join('')}</div><div><p>${t(F.mreze)}</p>${[['Facebook', 'https://facebook.com/share/19fUSpEAPD'], ['Instagram', 'https://instagram.com/serbiazijincopperbor'], ['LinkedIn', 'https://rs.linkedin.com/company/serbia-zijin-copper-bor'], ['YouTube', 'https://youtube.com/@serbiazijincopper3578'], ['X', 'https://x.com/ZijinCopperBor']].map(x => `<a href="${x[1]}" target="_blank" rel="noopener">${x[0]}</a>`).join('')}</div></div><div class="n"><strong>${t(UI.predlog)} <a href="https://zijinbor.com" target="_blank" rel="noopener">${t(UI.zvanicni)}</a></strong><p>${t(UI.prava)}</p><p>${['privatnost', 'uslovi', 'mapa-sajta'].map(x => `<a href="#${x}">${ime(x)}</a>`).join(' &nbsp; ')}</p></div>`;
}
function prikazi(naVrh = true) {
  const h = location.hash.slice(1), v = /^vest-(\d+)$/.exec(h); ruta = STR[h] ? h : v && VESTI[v[1] - 1] ? h : 'pocetna';
  $('main').innerHTML = ruta === 'pocetna' ? pocetna() : STR[ruta] ? strana(ruta) : vest(v[1] - 1);
  document.title = ruta === 'pocetna' ? 'Serbia Zijin Copper: ' + t(UI.oznaka) : (STR[ruta] ? ime(ruta) : t(VESTI[v[1] - 1].h)) + ' | Serbia Zijin Copper';
  koraci = $$('.korak'); rudEl = $('.rud'); zatvori(); if (naVrh) scrollTo(0, 0); meri(); if (ruta === 'kolektiv') citac();
}
const zatvori = () => { $$('.g').forEach(g => { g.classList.remove('o'); $('button', g).setAttribute('aria-expanded', false); }); $('#pun').classList.remove('o'); document.body.style.overflow = ''; const b = $('#ham'); b.setAttribute('aria-expanded', false); b.textContent = t(UI.meni); };

/* boje, faze i 3D stanje prema skrolu */
const hex = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)), mesaj = (a, b, m) => { a = hex(a); b = hex(b); return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * m))})`; };
let zelja = { a: 0, b: 0, m: 0, skrol: true }, sakrij = false, visKor = 1;
function meri() { vis = innerHeight; visKor = koraci[0] ? koraci[0].offsetHeight : 1; skrol(); }
function skrol() {
  const y = scrollY; let b, i, hud = false;
  if (ruta === 'pocetna') {
    const kraj = rudEl.offsetTop, x = Math.max(0, y / visKor), k = Math.min(PRICA.length - 1, Math.floor(x)), f = x - k, z = 1 - vis / visKor, m = k < PRICA.length - 1 ? Math.min(1, Math.max(0, (f - z) / (.94 - z))) : 0, A = PRICA[k], N = PRICA[Math.min(k + 1, PRICA.length - 1)];
    b = mesaj(A.b, N.b, m); i = m > .5 ? N.i : A.i; const s = m > .5 ? k + 1 : k;
    koraci.forEach((e, j) => { const o = j === k ? 1 - Math.min(1, m * 2.6) : j === k + 1 ? Math.max(0, m * 2.6 - 1.6) : 0; e.firstElementChild.firstElementChild.style.opacity = o; });
    hud = PRICA[s].cu != null && y < kraj - vis; const uR = y > kraj - vis * .55;
    if (hud) { $$('#hud li').forEach(l => l.classList.toggle('a', +l.dataset.i === s)); const p = A.cu ?? N.cu, q = N.cu ?? A.cu, v = p + (q - p) * m; $('#cu b').textContent = kaBroj(v.toFixed(v < 1 || v > 99 ? 2 : v < 10 ? 1 : 0)) + '%'; }
    zelja = uR ? { f: RUDNICI[rud].f } : { a: A.f, b: N.f, m, skrol: true };
    if (uR) { b = '#dfe0db'; i = '#17201e'; } sakrij = y > rudEl.offsetTop + rudEl.offsetHeight;
  } else if (STR[ruta]) { const s = STR[ruta]; [b, i] = s.c; zelja = { f: s.o }; sakrij = y > vis * 1.1; }
  else { b = '#f4f3ef'; i = '#17201e'; sakrij = true; }
  if (sakrij) { b = '#f4f3ef'; i = '#17201e'; }
  koren.style.setProperty('--b', b); koren.style.setProperty('--i', i); $('#hud').classList.toggle('x', !hud);
}
let an = { a: 0, b: 0, t: -1e9 }; const TR = tiho ? 1 : 1500;
Scena.koji = now => {
  if (sakrij) return { sakrij: true };
  const cilj = zelja.skrol ? (zelja.m > .5 ? zelja.b : zelja.a) : zelja.f, gotovo = now - an.t > TR;
  if (zelja.skrol && gotovo && (an.b === zelja.a || an.b === zelja.b)) { an.b = cilj; an.a = cilj; return zelja; }
  if (cilj !== an.b && (gotovo || !zelja.skrol)) an = { a: gotovo || (now - an.t) / TR > .5 ? an.b : an.a, b: cilj, t: now };
  return { a: an.a, b: an.b, m: Math.min(1, (now - an.t) / TR) };
};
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
  else if (b = q('[data-r]')) { rud = +b.dataset.r; $$('[data-r]').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#rl').href = '#' + RUDNICI[rud].id; if (innerWidth < 760 && rudEl.getBoundingClientRect().top < -40) scrollTo({ top: rudEl.offsetTop, behavior: tiho ? 'auto' : 'smooth' }); skrol(); }
  else if (b = q('[data-k]')) { $$('[data-k]').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#vl').innerHTML = vesti(VESTI.filter(v => !b.dataset.k || v.k === b.dataset.k)); }
  else if (b = q('[data-p]')) { const d = $('dialog'); d.innerHTML = `<button class="zat">${t(UI.zatvori)}</button><img src="${U(`kolektiv/p${b.dataset.p.padStart(2, '0')}.webp`)}" alt="Kolektiv 2395, ${b.dataset.p}">`; d.showModal(); }
  else if (q('.zat')) $('dialog').close();
  else if ((b = q('a[href^="#"]')) && b.getAttribute('href') === location.hash) { zatvori(); scrollTo({ top: 0, behavior: 'smooth' }); }
  else if (q('.skok')) { e.preventDefault(); $('main').focus(); }
});
document.addEventListener('submit', e => { e.preventDefault(); $('output', e.target).textContent = t(UI.demo) + e.target.dataset.m; });
addEventListener('keydown', e => { if (e.key === 'Escape') zatvori(); });
addEventListener('hashchange', () => { if (location.hash !== '#sadrzaj') { prikazi(); $('main').focus({ preventScroll: true }); } });
addEventListener('scroll', skrol, { passive: true }); addEventListener('resize', () => { if (Math.abs(innerHeight - vis) > 130 || !koraci[0] || koraci[0].offsetHeight !== visKor) meri(); });
okvir(); prikazi(!location.hash);
requestAnimationFrame(() => setTimeout(() => { if (!Scena.start($('#platno'), tiho)) document.body.classList.add('bez3d'); }, 30));
})();

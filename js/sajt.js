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
// prva vest je velika, ostale su kratke; tekst i slike su sa zvaničnog sajta kompanije
const dan = d => new Intl.DateTimeFormat(['sr-Latn-RS', 'en-GB', 'zh-CN'][J], { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(+d.slice(0, 4), d.slice(4, 6) - 1, +d.slice(6)));
const kartica = (v, g) => { const n = VESTI.indexOf(v) + 1; return `<a class="${g ? 'gl' : 'ka'}" href="#vest-${n}"><div class="ok">${slika(`v/${v.s}${g ? '' : 'm'}`)}</div><div><span class="sit">${t(VK[v.k])}<i>${dan(v.d)}</i></span><strong>${t(v.h)}</strong>${g ? `<p>${t(v.uv)}</p>` : ''}</div></a>`; };
const vesti = (L, g = true) => `<div class="vl">${L.map((v, i) => kartica(v, g && !i)).join('')}</div>`;

/* 3D mapa: mesta redom kao u sceni */
const MESTA = [...RUDNICI, TIR], MFOTO = ['kop', 'vesti/13', 'vesti/cerovo', 'vesti/3', 'vesti/livenje'], kratko = id => id === 'tir' ? 'TIR' : ime(id).split(/[（(]/)[0];
const mkarta = () => { if (rud < 0) return `<p class="uv">${t(MAPA_UI.p)}</p>`; const m = MESTA[rud], b = m.b || [m.v, MAPA_UI.ruda]; return `<div class="mk"><div class="ok">${slika(MFOTO[rud])}</div><div><h3>${ime(m.id)}</h3><p class="br1"><b>${m.b ? t(b[0]) : kaBroj(b[0])}</b> ${t(b[1])}<br><span class="sit">${t(MAPA_UI.per)}</span></p><p>${t(m.t)}</p><a class="dug" href="#${m.id}">${t(MAPA_UI.o)}</a></div></div>`; };
const mapa = () => { rud = -1; Scena.put = false; return `<section class="rud"><div class="ozn">${MESTA.map((m, i) => `<button data-r="${i}" tabindex="-1" aria-hidden="true">${kratko(m.id)}</button>`).join('')}</div><div class="u"><h2>${t(MAPA_UI.h)}</h2><div class="cip2" role="group" aria-label="${t(F.karta)}">${[-1, 0, 1, 2, 3, 4].map(i => `<button data-r="${i}" aria-pressed="${i < 0}">${i < 0 ? t(MAPA_UI.sve) : kratko(MESTA[i].id)}</button>`).join('')}</div><button class="putb" data-put aria-pressed="false">${t(MAPA_UI.put)}</button><p class="sit nap">${t(MAPA_UI.n)}</p><div id="mk" aria-live="polite">${mkarta()}</div></div></section>`; };
const bezKv = x => x.toLowerCase().replace(/đ/g, 'dj').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const pit = l => `<div class="pit">${l.map(p => `<details data-g="${p[0]}"><summary>${t(p[1])}</summary><div><p>${t(p[2])}</p><a href="#${p[3]}">${ime(p[3])}</a></div></details>`).join('')}</div>`;
/* pun sadržaj sa zvaničnog sajta */
const PV = ['Pre', 'Before', '治理前'], PO = ['Posle', 'After', '治理后'], PPT = ['Visoki planiri', 'Visoki planiri, odlagalište kopovske raskrivke', 'Ulazna kapija ogranka TIR', 'Brana 3A jalovišta Veliki Krivelj', 'Oštreljska brana jalovišta Veliki Krivelj', 'Brana 1 jalovišta Veliki Krivelj', 'Jezero Robule', 'Brana Valja fundata, sektor 4, Majdanpek', 'Brana Vančev potok, Valja fundata, Majdanpek', 'Drobljenje i mlevenje, Novo Cerovo'].map((x, i) => [x, ['Visoki planiri', 'Visoki planiri, overburden dump', 'TIR entrance gate', 'Veliki Krivelj tailings facility, Dam 3A', 'Veliki Krivelj tailings facility, Oštrelj dam', 'Veliki Krivelj tailings facility, Dam 1', 'Lake Robule', 'Valja fundata dam, Sector 4, Majdanpek', 'Vančev potok dam, Valja fundata, Majdanpek', 'Crushing and milling, Novo Cerovo'][i], ['Visoki planiri', 'Visoki planiri剥离物排土场', 'TIR分部入口', 'Veliki Krivelj尾矿库3A坝', 'Veliki Krivelj尾矿库Oštrelj坝', 'Veliki Krivelj尾矿库1号坝', 'Robule湖', '马伊丹佩克Valja fundata尾矿库4区坝', '马伊丹佩克Valja fundata尾矿库Vančev potok坝', 'Novo Cerovo矿破碎与磨矿区'][i]]);
const blokP = ([k, x]) => k === 'p' ? `<p>${t(x)}</p>` : k === 'l' ? `<ul class="tac">${x.map(y => `<li>${t(y)}</li>`).join('')}</ul>` : `<dl class="tab">${x.map(y => `<div><dt>${t(y[0])}</dt><dd>${t(y[1])}</dd></div>`).join('')}</dl>`;
const puno = id => (id === 'zivotna-sredina' ? prePosle(0) : '') + (id === 'izvestaji' ? doku() : '') + (PUN[id] ? `<section class="d puno">${PUN[id].map(x => `<div class="tk"><h2>${t(x[0])}</h2><div>${x[1].map(blokP).join('')}</div></div>`).join('')}</section>` : '') + (id === 'zajednica' ? donacije() : '');
const prePosle = n => `<section class="d pps"><h2>${t(['Pre i posle ozelenjavanja', 'Before and after greening', '复绿前后对比'])}</h2><p class="uv">${t(['Prevucite preko slike.', 'Drag across the photo.', '拖动照片进行对比。'])}</p><div class="pp"><img class="pa" src="${U(`slike/pp/${n + 1}-a.jpg`)}" alt="${t(PO)}: ${t(PPT[n])}"><img class="pb" src="${U(`slike/pp/${n + 1}-b.jpg`)}" alt="${t(PV)}: ${t(PPT[n])}"><span class="l1">${t(PV)}</span><span class="l2">${t(PO)}</span><i></i><input type="range" min="0" max="100" value="50" aria-label="${t(['Uporedite pre i posle', 'Compare before and after', '对比治理前后'])}"></div><div class="ppc"><p aria-live="polite">${t(PPT[n])}</p><div class="ppm">${PPT.map((x, i) => `<button data-pp="${i}" aria-pressed="${i === n}" aria-label="${t(x)}"><img src="${U(`slike/pp/${i + 1}-a.jpg`)}" alt="" loading="lazy"></button>`).join('')}</div></div></section>`;
const doku = () => `<section class="d"><h2>${t(['Svi objavljeni dokumenti', 'All published documents', '全部公开文件'])}</h2><p class="uv">${t(['Otvaraju se kao PDF sa zvaničnog sajta kompanije.', 'They open as PDFs from the official company website.', '以PDF形式从公司官方网站打开。'])}</p><div class="pit dok">${DOK.map((g, i) => `<details${i ? '' : ' open'}><summary>${t(g[0])} <small>${g[1].length}</small></summary><div>${g[1].map(x => `<a href="https://zijinbor.com/Security_file/szj/${x[2]}" target="_blank" rel="noopener"><span>${t(x[1])}</span><time>${dan(x[0])}</time></a>`).join('')}</div></details>`).join('')}</div></section>`;
let donG = '2024', donSve = false, arhS = '', arhN = 15;
const PRIK = ['Prikaži još', 'Show more', '显示更多'];
const rsd = x => x ? new Intl.NumberFormat(['sr-Latn', 'en', 'zh'][J]).format(x) + (J === 2 ? ' 第纳尔' : ' RSD') : t(['iznos nije objavljen', 'amount not published', '金额未公布']);
const donL = () => { const l = DON[donG], m = donSve ? l : l.slice(0, 10); return `<ul class="don">${m.map(x => `<li><strong>${t(x[0])}</strong><span>${t(x[1])}</span><b${x[2] ? '' : ' class="nb"'}>${rsd(x[2])}</b></li>`).join('')}</ul>${donSve ? '' : `<button class="dug" data-dons>${t(['Prikaži sve', 'Show all', '显示全部'])} (${l.length})</button>`}`; };
const donacije = () => `<section class="d"><h2>${t(['Donacije po godinama', 'Donations by year', '历年捐赠'])}</h2><div class="filt" role="group">${['2024', '2023', '2022'].map(g => `<button data-don="${g}" aria-pressed="${g === donG}">${g}${J === 0 ? '.' : ''}</button>`).join('')}</div><div id="don">${donL()}</div></section>`;
const arhL = () => { const z = bezKv(arhS.trim()), l = ARH.map((x, i) => [x, i + 1]).filter(([x]) => !z || bezKv(x[1].join(' ') + ' ' + dan(x[0])).includes(z)); let g = ''; return (l.slice(0, arhN).map(([x, n]) => { const y = x[0].slice(0, 4), h = y === g ? '' : `<h3>${y}${J === 0 ? '.' : ''}</h3>`; g = y; return `${h}<a href="#clanak-${n}"><time>${dan(x[0])}</time><strong>${t(x[1])}</strong></a>`; }).join('') || `<p class="uv">${t(['Nema vesti za taj pojam.', 'No news matches that term.', '没有找到相关新闻。'])}</p>`) + (l.length > arhN ? `<button class="dug" data-arh>${t(PRIK)} (${l.length - arhN})</button>` : ''); };
const arhiva = () => `<section class="d"><h2>${t(['Arhiva vesti', 'News archive', '新闻存档'])}</h2><label for="f-arh" class="trz">${t(['Pretražite vesti od 2024.', 'Search news since 2024', '搜索2024年以来的新闻'])}<input id="f-arh" type="search" autocomplete="off" value="${arhS.replace(/"/g, '&quot;')}"></label><div id="arh">${arhL()}</div></section>`;
const kesA = {};
function clanak(n) {
  const x = ARH[n - 1], g = J === 0 && x[2][0] ? 0 : x[2][1] ? 1 : 0, nap = J === 2 ? ['', '', `中文仅提供标题，正文为${g ? '英文' : '塞尔维亚文'}原文。`] : g !== J ? ['Kompanija je ovu vest objavila samo na engleskom.', 'The company published this item in Serbian only.', ''] : null;
  const L = ['sr', 'en'][g], u = kesA[L] || (kesA[L] = fetch(`js/arhiva-${L}.json?v=12`).then(r => r.ok ? r.json() : Promise.reject()).catch(() => { delete kesA[L]; return null; }));
  const e = y => y.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  u.then(d => { const m = $('#clt'); if (!m || +m.dataset.n !== n || m.dataset.l !== L) return; m.innerHTML = d ? (d[n][0] ? `<p class="uv">${e(d[n][0])}</p>` : '') + d[n][1].map(y => y[0] === 'h' ? `<h2>${e(y[1])}</h2>` : `<p>${e(y[1])}</p>`).join('') : `<p>${t(['Tekst se nije učitao. Osvežite stranicu.', 'The text did not load. Please refresh the page.', '正文加载失败，请刷新页面。'])}</p>`; });
  return `<article class="d vrh cl"><a href="#vesti">${t(UI.nazad)}</a><h1>${t(x[1])}</h1><p class="sit">${dan(x[0])}</p><div class="tx">${nap ? `<p class="sit nap">${t(nap)}</p>` : ''}<div id="clt" data-n="${n}" data-l="${L}"${J === g ? '' : ` lang="${g ? 'en' : 'sr-Latn'}"`}></div><p class="sit">${t(UI.izvor)}: Serbia Zijin Copper, ${t(IZV_V)}. <a href="https://zijinbor.com/#/detail?key=${x[2][g]}" target="_blank" rel="noopener">${t(['Pogledajte na zvaničnom sajtu', 'View on the official website', '在官方网站查看'])}</a></p></div></article><section class="d"><h2>${t(['Još iz arhive', 'More from the archive', '更多存档新闻'])}</h2><div class="arl">${[1, 2, 3].map(j => { const k = (n - 1 + j) % ARH.length; return `<a href="#clanak-${k + 1}"><time>${dan(ARH[k][0])}</time><strong>${t(ARH[k][1])}</strong></a>`; }).join('')}</div></section>`;
}
/* 3D mapa adrese: natpisi, prvi je najvažniji */
const BOR_M = [[0, 0, 15, ['Đorđa Vajferta 29', 'Đorđa Vajferta 29', 'Đorđa Vajferta街29号'], 1], [880, -365, 22, ['Topionica i rafinacija', 'Smelter and refinery', '冶炼厂和精炼厂']], [10, -282, 13, ['Hotel Srbija', 'Hotel Srbija', '塞尔维亚酒店']], [77, -375, 4, ['Spomenik Đorđu Vajfertu', 'Đorđe Vajfert monument', 'Đorđe Vajfert纪念碑']], [-3, -179, 11, ['Dom omladine', 'Youth centre', '青年中心']], [-195, 57, 13, ['Tehnički fakultet', 'Technical Faculty', '技术学院']], [-357, -50, 20, ['Crkva Svetog Đorđa', 'Church of St George', '圣乔治教堂']]];
const adresa = () => `<section class="d adr"><div class="adg"><div><h2>${t(['Gde se nalazimo', 'Where to find us', '我们的位置'])}</h2><p class="uv">${t(['Uprava kompanije je u centru Bora, u ulici Đorđa Vajferta 29. Topionica i rafinacija su oko jedan kilometar istočno.', 'The head office is in the centre of Bor, at Đorđa Vajferta 29. The smelter and refinery are about one kilometre to the east.', '公司总部位于博尔市中心Đorđa Vajferta街29号，冶炼厂和精炼厂在其以东约一公里处。'])}</p></div><a class="dug" href="https://www.google.com/maps/dir/?api=1&destination=44.081085%2C22.098331" target="_blank" rel="noopener">${t(['Kako do nas', 'Get directions', '路线导航'])}</a></div>
  <div id="bor" tabindex="0" role="group" aria-label="${t(['3D mapa centra Bora sa obeleženom adresom. Okreće se strelicama levo i desno.', '3D map of central Bor with the address marked. Use the left and right arrow keys to rotate.', '博尔市中心3D地图，已标出地址。可用左右方向键旋转。'])}"><canvas aria-hidden="true"></canvas>${BOR_M.map(m => `<div class="bm${m[4] ? ' gla2' : ''}" data-x="${m[0]}" data-y="${m[1]}" data-z="${m[2]}"><span>${m[4] ? `<b>${t(m[3])}</b>Serbia Zijin Copper` : t(m[3])}</span><i></i></div>`).join('')}</div>
  <p class="sit">${t(['Prevucite levo ili desno da okrenete mapu. Zgrade i ulice su prave, a visine su većinom procenjene.', 'Drag left or right to rotate the map. Buildings and streets are real, most heights are estimated.', '左右拖动可旋转地图。建筑和街道为真实数据，高度多为估算。'])} © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>, Overture Maps</p></section>`;
let borU = null;
const borMapa = () => { const e = $('#bor'); if (!e) return window.Bor?.start(null); borU = borU || new Promise((r, x) => { const s = document.createElement('script'); s.src = U('js/bor.js') + '?v=13'; s.onload = r; s.onerror = x; document.head.append(s); }); borU.then(() => e.isConnected && Bor.start(e, tiho), () => { borU = null; e.hidden = true; }); };
const B = {
  A: () => adresa(),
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
  W: () => `<section class="d"><div class="filt" role="group"><button data-k="" aria-pressed="true">${t(F.svi)}</button>${Object.keys(VK).map(k => `<button data-k="${k}" aria-pressed="false">${t(VK[k])}</button>`).join('')}</div><div id="vl">${vesti(VESTI)}</div><p class="sit" style="margin-top:28px">${t(UI.izvor)}: ${t(IZV_V)}</p></section>${arhiva()}`,
  K: () => `<section class="d"><div class="kom"><button data-s="-1" aria-label="${t(F.pret)}">←</button><span aria-live="polite">1 / 16</span><button data-s="1" aria-label="${t(F.sled)}">→</button></div><div class="cit" tabindex="0" role="group" aria-label="Kolektiv 2395">${Array.from({ length: 16 }, (_, i) => `<button data-p="${i + 1}" aria-label="${t(F.uvec)} ${i + 1}"><img src="${U(`kolektiv/p${String(i + 1).padStart(2, '0')}.webp`)}" alt="" loading="${i ? 'lazy' : 'eager'}"></button>`).join('')}</div></section>`,
  O: (v, h, m) => {
    const posao = v === 'posao', zalba = v === 'zalba', op = ` <small>${t(FORME.ops)}</small>`, izb = (n, l, naslov) => `<fieldset><legend>${t(naslov)}</legend><div class="cip">${l.map((x, i) => `<label for="f-${n}-${i}"><input type="radio" id="f-${n}-${i}" name="${n}" value="${t(x)}"${i ? '' : ' checked'}><span>${t(x)}</span></label>`).join('')}</div></fieldset>`;
    return `<section class="d top fo"><div class="fl"><div><h2>${t(h)}</h2><p class="uv">${t(FORME.nota)}</p>${zalba ? `<p class="uv">${t(FORME.anon)} <a href="https://zijinbor.com" target="_blank" rel="noopener">zijinbor.com</a></p>` : ''}</div>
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
  <section class="d"><h2>${t(POC.vesH)}</h2>${vesti(VESTI.slice(0, 4))}<a class="dug" href="#vesti">${t(UI.nazad)}</a></section>
  <section class="d top"><div class="dvo"><div><h2>${t(POC.kolH)}</h2><p class="uv">${t(POC.kolP)}</p><a class="dug" href="#kolektiv">${t(POC.kolB)}</a></div><div class="lep3"><a href="#kolektiv" aria-label="${t(POC.kolB)}"><img src="${U('kolektiv/p01.webp')}" alt="" width="1100" height="1539" loading="lazy"><img src="${U('kolektiv/p02.webp')}" alt="" loading="lazy"><img src="${U('kolektiv/p03.webp')}" alt="" loading="lazy"></a></div></div></section>
  <section class="d tam"><div class="cta"><div><h2>${t(POC.karH)}</h2><p class="uv">${t(POC.karP)}</p></div><a class="dug" href="#poslovi">${t(POC.karB)}</a></div></section>`;
}
function strana(id) {
  const s = STR[id], g = MENI.find(m => m[1].includes(id)), n = redosled[(redosled.indexOf(id) + 1) % redosled.length];
  return `<div class="str"><section class="nas${id === 'vesti' ? ' niz' : ''}"><div>${g ? `<span class="gr">${t(g[0])}</span>` : ''}<h1>${t(s.n)}</h1><p>${t(s.l)}</p></div></section>${(() => { const c = s.d.map(([k, ...a]) => B[k](...a)), kr = s.d[s.d.length - 1][0] === 'C' ? c.pop() : ''; return c.join('') + puno(id) + kr; })()}<section class="d top" style="padding-block:60px"><a class="dalje" href="#${n}">${t(UI.dalje)}<strong>${ime(n)}</strong></a></section></div>`;
}
function vest(i) {
  const v = VESTI[i];
  const e = J ? 1 : 0, deo = x => x[0] === 'h' ? `<h2>${x[1]}</h2>` : x[0] === 'q' ? `<blockquote><p>${x[1]}</p></blockquote>` : x[0] === 's' ? `<img src="${U(`slike/v/${v.s}-${x[1]}.jpg`)}" alt="" loading="lazy" style="aspect-ratio:${x[2]}"${x[2] < 1 ? ' class="us"' : ''}>` : `<p>${x[1]}</p>`;
  return `<article class="d vrh cl"><a href="#vesti">${t(UI.nazad)}</a><h1>${t(v.h)}</h1><p class="sit">${t(VK[v.k])} · ${dan(v.d)}</p><div class="ok">${slika('v/' + v.s)}</div><div class="tx"><p class="uv">${t(v.uv)}</p><div>${v.b[J].map(deo).join('')}</div><p class="sit">${t(UI.izvor)}: Serbia Zijin Copper, ${t(IZV_V)}. <a href="https://zijinbor.com/#/detail?key=${v.id[e]}" target="_blank" rel="noopener">${t(VPUN)}</a></p></div></article><section class="d"><h2>${t(['Još vesti', 'More news', '更多新闻'])}</h2>${vesti([1, 2, 3].map(j => VESTI[(i + j) % VESTI.length]), false)}</section>`;
}
function okvir() {
  koren.lang = KOD[J]; const jez = `<div class="jez" role="group" aria-label="${t(UI.jezik)}">${['SR', 'EN', '中文'].map((x, i) => `<button data-j="${i}" lang="${KOD[i]}" aria-pressed="${i === J}">${x}</button>`).join('')}</div>`;
  const li = m => m[1].map(x => `<a href="#${x}">${ime(x)}</a>`).join('');
  $('.skok').textContent = t(UI.preskoci);
  $('header').innerHTML = `<a class="logo" href="#pocetna" aria-label="Serbia Zijin Copper, ${t(UI.pocetna)}"><img src="${U('slike/emblem.svg')}" alt=""><span>Serbia Zijin Copper<small>${t(UI.oznaka)}</small></span></a><nav>${MENI.map(m => `<div class="g"><button aria-expanded="false">${t(m[0])}</button><div class="pad">${li(m)}</div></div>`).join('')}</nav>${jez}<button id="ham" aria-expanded="false" aria-controls="pun">${t(UI.meni)}</button>`;
  $('#pun').innerHTML = MENI.map(m => `<details name="meni"><summary>${t(m[0])}</summary><div>${li(m)}</div></details>`).join('') + jez;
  $('#hud').innerHTML = `<ol aria-label="${t(F.faze)}">${PRICA.map((p, i) => p.n ? `<li data-i="${i}"><button data-kor="${i}" data-n="${t(p.n)}" aria-label="${t(p.n)}">${t(p.n)}</button></li>` : '').join('')}</ol><div id="cu"><b></b><span>${t(UI.udeo)}</span></div>`;
  $('footer').innerHTML = `<div class="f"><div><div class="l"><img src="${U('slike/emblem.svg')}" alt="">Serbia Zijin Copper</div><p>Đorđa Vajferta 29, 19210 Bor<br>${TEL}<br>${ME}</p></div><div>${['ko-smo', 'poslovanje', 'odrzivost', 'vesti', 'karijera', 'kontakt'].map(x => `<a href="#${x}">${ime(x)}</a>`).join('')}</div><div><p>${t(F.mreze)}</p><div class="mr">${[['Facebook', 'https://facebook.com/share/19fUSpEAPD', 'M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z'], ['Instagram', 'https://instagram.com/serbiazijincopperbor', 'M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077'], ['LinkedIn', 'https://rs.linkedin.com/company/serbia-zijin-copper-bor', 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z'], ['YouTube', 'https://youtube.com/@serbiazijincopper3578', 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z'], ['X', 'https://x.com/ZijinCopperBor', 'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z']].map(x => `<a href="${x[1]}" target="_blank" rel="noopener" aria-label="${x[0]}" title="${x[0]}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${x[2]}"/></svg></a>`).join('')}</div></div></div><div class="n"><strong>${t(UI.predlog)} <a href="https://zijinbor.com" target="_blank" rel="noopener">${t(UI.zvanicni)}</a></strong><p>${t(UI.prava)}</p><p class="pl2">${['privatnost', 'uslovi', 'mapa-sajta'].map(x => `<a href="#${x}">${ime(x)}</a>`).join('')}</p></div>`;
}
function prikazi(naVrh = true) {
  const h = location.hash.slice(1), v = /^vest-(\d+)$/.exec(h); a = /^clanak-(\d+)$/.exec(h); ruta = STR[h] ? h : v && VESTI[v[1] - 1] || a && ARH[a[1] - 1] ? h : 'pocetna';
  $('main').innerHTML = ruta === 'pocetna' ? pocetna() : STR[ruta] ? strana(ruta) : a ? clanak(+a[1]) : vest(v[1] - 1);
  document.title = ruta === 'pocetna' ? 'Serbia Zijin Copper: ' + t(UI.oznaka) : (STR[ruta] ? ime(ruta) : t(a ? ARH[a[1] - 1][1] : VESTI[v[1] - 1].h)) + ' | Serbia Zijin Copper';
  koraci = $$('.korak'); rudEl = $('.rud'); zatvori(); if (naVrh) scrollTo(0, 0); cv = null; ozivi(); videi(); meri(); borMapa(); if (ruta === 'kolektiv') citac();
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
Scena.oznake = p => { const o = $('.ozn'); if (!o) return; const q = rudEl.getBoundingClientRect(), uz = innerWidth < 760, ivica = uz ? $('.u', rudEl).getBoundingClientRect().top : 0, v = !!p && (uz ? ivica > 150 && q.top < 84 : q.top < innerHeight * .3 && q.bottom > innerHeight * .75); o.classList.toggle('v', v); if (v) [...o.children].forEach((e, i) => { e.style.transform = `translate(${p[i][0].toFixed(1)}px,${p[i][1].toFixed(1)}px)`; e.classList.toggle('iz', i === rud); e.hidden = p[i][1] < (uz ? 118 : 134) || p[i][1] > (uz ? ivica + 62 : innerHeight * .97) || p[i][0] < (uz ? 10 : 520) || p[i][0] > innerWidth - 20; }); };
function pretraga() { const z = bezKv($('#f-pit').value.trim()), g = $('[data-pg][aria-pressed=true]').dataset.pg; let n = 0; $$('.pit details').forEach(d => { d.hidden = (g && d.dataset.g !== g) || !bezKv(d.textContent).includes(z); if (!d.hidden) n++; }); $('.nemap').hidden = !!n; }
document.addEventListener('input', e => { if (e.target.id === 'f-pit') pretraga(); else if (e.target.id === 'f-arh') { arhS = e.target.value; arhN = 15; $('#arh').innerHTML = arhL(); } else if (e.target.closest('.pp')) e.target.parentNode.style.setProperty('--x', e.target.value + '%'); });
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
  if (b = q('#ham')) { const o = $('#pun').classList.contains('o'); zatvori(); if (!o) { $('#pun').classList.add('o'); $('#pun').scrollTop = 0; $$('#pun details').forEach(d => d.open = false); $$('#pun a').forEach(l => l.getAttribute('href') === '#' + ruta ? l.setAttribute('aria-current', 'page') : l.removeAttribute('aria-current')); document.body.style.overflow = 'hidden'; b.setAttribute('aria-expanded', true); b.textContent = t(UI.zatvori); } }
  else if (b = q('[data-j]')) { J = +b.dataset.j; try { localStorage.setItem('jezik', ['sr', 'en', 'zh'][J]); } catch (x) {} const y = scrollY; okvir(); prikazi(false); scrollTo(0, y); }
  else if (b = q('[data-kor]')) scrollTo({ top: b.dataset.kor * visKor + 2, behavior: tiho ? 'auto' : 'smooth' });
  else if (b = q('[data-r]')) { rud = +b.dataset.r; $$('.cip2 [data-r]').forEach(x => x.setAttribute('aria-pressed', +x.dataset.r === rud)); $('#mk').innerHTML = mkarta(); if (innerWidth < 760 && rudEl.getBoundingClientRect().top < -40) scrollTo({ top: rudEl.offsetTop, behavior: tiho ? 'auto' : 'smooth' }); skrol(); }
  else if (b = q('[data-put]')) { Scena.put = !Scena.put; b.setAttribute('aria-pressed', Scena.put); b.textContent = t(Scena.put ? MAPA_UI.putS : MAPA_UI.put); if (Scena.put) $('.cip2 [data-r="-1"]').click(); }
  else if (b = q('[data-pg]')) { $$('[data-pg]').forEach(x => x.setAttribute('aria-pressed', x === b)); pretraga(); }
  else if (b = q('[data-k]')) { $$('[data-k]').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#vl').innerHTML = vesti(VESTI.filter(v => !b.dataset.k || v.k === b.dataset.k)); }
  else if (b = q('[data-pp]')) { const n = +b.dataset.pp, p = $('.pp'); $$('[data-pp]').forEach(x => x.setAttribute('aria-pressed', x === b)); $('.pa').src = U(`slike/pp/${n + 1}-a.jpg`); $('.pb').src = U(`slike/pp/${n + 1}-b.jpg`); $('.pa').alt = `${t(PO)}: ${t(PPT[n])}`; $('.pb').alt = `${t(PV)}: ${t(PPT[n])}`; $('.ppc p').textContent = t(PPT[n]); $('input', p).value = 50; p.style.setProperty('--x', '50%'); }
  else if (b = q('[data-don]')) { donG = b.dataset.don; donSve = false; $$('[data-don]').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#don').innerHTML = donL(); }
  else if (q('[data-dons]')) { donSve = true; $('#don').innerHTML = donL(); }
  else if (q('[data-arh]')) { const o = arhN; arhN += 30; $('#arh').innerHTML = arhL(); $$('#arh a')[o]?.focus({ preventScroll: true }); }
  else if (b = q('[data-p]')) { const d = $('dialog'); d.innerHTML = `<button class="zat">${t(UI.zatvori)}</button><img src="${U(`kolektiv/p${b.dataset.p.padStart(2, '0')}.webp`)}" alt="Kolektiv 2395, ${b.dataset.p}">`; d.showModal(); }
  else if (q('.zat')) $('dialog').close();
  else if (q('[data-cvx]')) { uzmiCv(null); $('#f-cv').focus(); }
  else if (b = q('[data-kop]')) { const k = b, ne = () => { k.textContent = t(FORME.kopN); getSelection().selectAllChildren($('.got pre')); }; try { navigator.clipboard.writeText($('.got pre').textContent).then(() => k.textContent = t(FORME.kopD), ne); } catch (x) { ne(); } }
  else if ((b = q('a[href^="#"]')) && b.getAttribute('href') === location.hash) { zatvori(); scrollTo({ top: 0, behavior: 'smooth' }); }
  else if (q('.skok')) { e.preventDefault(); $('main').focus(); }
});
/* forme: pripremaju poruku koju posetilac sam šalje iz svog imejla */
let cv = null;
const uzmiCv = d => { const ok = d && /\.(pdf|docx?)$/i.test(d.name) && d.size <= 10485760; $('.gre').textContent = d && !ok ? t(FORME.cvG) : ''; cv = ok ? d : null; $('.spust').hidden = !!cv; $('.izab').hidden = !cv; if (cv) $('.izab strong').textContent = `${cv.name} (${cv.size < 1e6 ? Math.max(1, Math.round(cv.size / 1024)) + ' KB' : kaBroj((cv.size / 1048576).toFixed(1)) + ' MB'})`; else $('#f-cv').value = ''; };
document.addEventListener('submit', e => {
  e.preventDefault(); const f = e.target, red = [], p = f.dataset.v === 'posao', d = (n, v) => v && red.push(`${t(n)}: ${v}`), tema = (p ? f.posao : f.tema).value;
  d(p ? F.posao : FORME.tema, tema); d(F.ime, f.ime.value.trim()); d(FORME.tel, f.tel.value.trim()); if (p) d(FORME.isk, f.isk.value); const x = red.join('\n') + '\n\n' + f.poruka.value.trim(), g = $('.got', f);
  g.innerHTML = `<h3>${t(FORME.got)}</h3><p>${t(FORME.ka)}: <strong>${f.dataset.m}</strong></p><pre tabindex="0"></pre><p class="pril"></p><div class="dugm"><a class="dug">${t(FORME.otv)}</a><button type="button" data-kop>${t(FORME.kop)}</button></div>`;
  $('pre', g).textContent = x; if (p && cv) $('.pril', g).textContent = t(FORME.pril) + cv.name; $('a', g).href = `mailto:${f.dataset.m}?subject=${encodeURIComponent((p ? t(FORME.kart) + ': ' : '') + tema)}&body=${encodeURIComponent(x)}`;
  g.hidden = false; g.focus({ preventScroll: true }); g.scrollIntoView({ block: 'center', behavior: tiho ? 'auto' : 'smooth' });
});
document.addEventListener('input', e => { if (e.target.form && e.target.type !== 'file') $('.got').hidden = true; });
document.addEventListener('change', e => { if (e.target.id === 'f-cv' && e.target.files[0]) uzmiCv(e.target.files[0]); });
for (const n of ['dragover', 'dragleave', 'drop']) document.addEventListener(n, e => { const z = $('.spust'); if (!z) return; e.preventDefault(); z.classList.toggle('nad', n === 'dragover' && z.contains(e.target)); if (n === 'drop' && z.contains(e.target) && e.dataTransfer.files[0]) uzmiCv(e.dataTransfer.files[0]); });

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
function ozivi() { if (!posm) return; posm.disconnect(); $$('.d>h2,.d>.uv,.vl>a,.red>li,.lin>li,.br>div,.brm>div,.dvo>*,.d:not(.puno)>.tk>*,.cta>*,.stu>a,.vlas,figure,blockquote,.zel>div,.pit>details').forEach((e, i) => { e.classList.add('x'); const r = [...e.parentNode.children].indexOf(e) % 4; e.style.transitionDelay = r * 80 + 'ms'; posm.observe(e); }); }
addEventListener('keydown', e => { if (e.key === 'Escape') zatvori(); });
addEventListener('hashchange', () => { if (location.hash !== '#sadrzaj') { prikazi(); $('main').focus({ preventScroll: true }); } });
addEventListener('scroll', skrol, { passive: true }); addEventListener('resize', () => { if (Math.abs(innerHeight - vis) > 130 || !koraci[0] || koraci[0].offsetHeight !== visKor) meri(); });
okvir(); prikazi(!location.hash);
requestAnimationFrame(() => setTimeout(() => { if (!Scena.start($('#platno'), tiho)) document.body.classList.add('bez3d'); }, 30));
})();

/* 3D scena: isti skup blokova prelazi iz jednog oblika u drugi.
   Oblici: 0 kop, 1 model ležišta, 2 flotacija, 3 topljenje, 4 katode, 5 znak,
   6 Majdanpek, 7 Cerovo, 8 Jama, 9 ozelenjeni kop, 10 reljef, 11 mapa Bor-Majdanpek (šematska). */
(() => {
const S = innerWidth < 760 ? 64 : 96, N = S * S, F = 12, H = S / 2, W = 24, u = W / S;
const h2 = (x, y) => { const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); };
const ns = (x, y) => { const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, a = f * f * (3 - 2 * f), b = g * g * (3 - 2 * g);
  return (h2(i, j) * (1 - a) + h2(i + 1, j) * a) * (1 - b) + (h2(i, j + 1) * (1 - a) + h2(i + 1, j + 1) * a) * b; };
const fb = (x, y) => ns(x, y) * .55 + ns(x * 2.1, y * 2.1) * .3 + ns(x * 4.3, y * 4.3) * .15;
const lerp = (a, b, t) => a + (b - a) * t, mix = (a, b, t) => a.map((v, i) => lerp(v, b[i], t)), clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const glatko = t => t * t * (3 - 2 * t);

/* Kamere: d = široki ekran, m = telefon; e = jačina okoline, s = sunce, l = dopunsko svetlo, k = podizanje pod mišem */
const KAM = [
  { d: [2, 17.5, 20], m: [1, 29, 27], c: [0, -2.2, 0], e: .5, s: 3.4, l: .8, k: 1 },
  { d: [16, 9, 21], m: [28, 15.7, 39], c: [0, 0, 0], e: .7, s: 3, l: .8, k: 0 },
  { d: [0, 3, 23], m: [0, 3, 45], c: [0, 0, 0], e: .9, s: 2.4, l: .8, k: 0 },
  { d: [0, 6, 21], m: [0, 9.5, 37], c: [0, .4, 0], e: .12, s: .3, l: .1, k: 0 },
  { d: [17, 6, 16], m: [30, 11, 30], c: [0, 0, 0], e: 1.9, s: 2.6, l: 1, k: 0 },
  { d: [0, 33, 25], m: [0, 59, 43], c: [0, 0, 0], e: .8, s: 3, l: .8, k: .6 },
  { d: [-2, 19, 21], m: [-3, 44, 38], c: [0, -2, 0], e: .5, s: 3.4, l: .8, k: 1 },
  { d: [9, 13, 20], m: [12, 23, 30], c: [0, -1.4, 0], e: .5, s: 3.4, l: .8, k: 1 },
  { d: [17, 9, 21], m: [29, 15.6, 38], c: [0, -.4, 0], e: .7, s: 3, l: .9, k: 0 },
  { d: [4, 16, 20], m: [3, 28, 28], c: [0, -2, 0], e: .6, s: 3.3, l: .9, k: 1 },
  { d: [6, 11, 22], m: [6, 21, 32], c: [0, -1, 0], e: .55, s: 3.3, l: .8, k: 1 },
  { d: [-3.4, 5.4, 11.5], m: [-3, 11, 17], c: [.6, -4.6, 0], e: .5, s: 3.4, l: .8, k: 1 },  // 11: isti kop, kamera u njemu
  { d: [2, 23, 25], m: [1, 46, 35], c: [0, -1.4, -1.1], e: .55, s: 3.3, l: .8, k: .7 }  // 12: cela mapa, 13+ pojedinačna mesta
];
// Veliki Krivelj, Majdanpek, Cerovo, Jama, TIR
const MESTO = [[3.4, 1.4], [-5.2, -6], [-3.4, .8], [-2, 7], [4.8, 7.6]];
for (const [x, z] of MESTO) KAM.push({ d: [x + 3, 9.5, z + 12], m: [x + 2, 18, z + 19], c: [x, z > 5 ? .9 : -.4, z], e: .55, s: 3.4, l: .8, k: .3 });
const oblik = i => i === 11 ? 0 : i > 11 ? 11 : i, PUT = MESTO.slice(0, 4).map(([x, z], j) => { const [X, Z] = MESTO[4], [cx, cz] = [[6.4, 4.6], [1.4, -2.4], [-.6, 4.4], [1.4, 8.6]][j]; return Array.from({ length: 90 }, (_, i) => { const t = i / 89, r = 1 - t; return [r * r * x + 2 * r * t * cx + t * t * X, r * r * z + 2 * r * t * cz + t * t * Z, t]; }); });

function podaci() {
  const P = new Float32Array(N * F * 4), Z = new Float32Array(N * F * 4), C = new Float32Array(N * F * 4);
  const set = (f, i, p, r, z, e, c, m) => { const k = (f * N + i) * 4; P[k] = p[0]; P[k + 1] = p[1]; P[k + 2] = p[2]; P[k + 3] = r; Z[k] = z[0]; Z[k + 1] = z[1]; Z[k + 2] = z[2]; Z[k + 3] = e; C[k] = c[0]; C[k + 1] = c[1]; C[k + 2] = c[2]; C[k + 3] = m; };
  const lin = h => { const c = new T3.Color(h); return [c.r, c.g, c.b]; };
  const st = lin('#8f8f88'), tam = lin('#5c6260'), svet = lin('#b9b3a6'), put = lin('#d8cfbd'), cu = lin('#d2683a'), cu2 = lin('#f0a070'),
    pat = lin('#3f8f84'), zl = lin('#dda300'), cr = lin('#9c0009'), z1 = lin('#4f7a3c'), z2 = lin('#8fae5a'), voda = lin('#2f7f86'), celik = lin('#25302e');
  const kamen = (x, z) => mix(mix(tam, svet, fb(x * .8, z * .8)), st, .3);
  // znak kompanije, iscrtan iz putanja logotipa
  const cv = document.createElement('canvas'); cv.width = cv.height = S; const g = cv.getContext('2d', { willReadFrequently: true });
  const o = S * .06; g.translate(o, o); g.scale((S - 2 * o) / 1548, (S - 2 * o) / 1548);
  g.fillStyle = '#dda300'; g.fill(new Path2D('M519.9,506.7c-25,23.8-47.2,51.3-65.4,82.7-42.6,74-57,157-45.7,235.9,36.7,257.5,319.9,367.4,550.6,348.9,198.6-16.2,387.1-125.3,493.9-310.3,43.5-75.9,69.5-157.1,79.3-238.7,35.1,177.5,9.1,368.5-88,538.1-212.9,368.1-688,492.3-1056.1,279.4-25.73-14.6-50.17-30.47-73.3-47.6-190.3-155.2-243.6-430.1-117.4-647.9,72.5-125.4,191-208.8,322.1-240.5h0ZM1033,1037.9c23.1-22.6,43.8-49.1,60.8-78.5,45-80.4,57.1-171.1,40.8-255.2-41.9-214.5-255.6-327.8-458.4-338.3-232.6-12.5-464.5,103-588.3,317.5-39.7,68.3-65,140.8-77.1,214.4-27.9-170.2.8-350.3,93.7-510.8C317.5,18.9,792.1-109.9,1160.7,103.1c11.07,6.53,22,13.33,32.8,20.4-.73.73-1.47,1.47-2.2,2.2,217.8,147.7,289.2,442.5,155.5,676.2-70.9,122.7-186.1,203.9-313.8,236h0Z'));
  g.fillStyle = '#cf000e'; g.fill(new Path2D('M561,650.5c67.6-117,218.7-158.2,336.1-90.2,117.1,67.6,157.8,218.6,90.3,337.2-67.6,117.4-218.7,156.7-336.1,89.1-118.6-68-158.2-219-90.3-336.1h0Z'));
  const px = g.getImageData(0, 0, S, S).data;
  // površinski kop: terase sa spiralnim putem
  const kop = (f, i, X, Zz, q, rupe, zelen) => {
    let y = 9, t = 0, fr = 1, road = false, maxT = 7;
    for (const r of rupe) { const ang = Math.atan2((Zz - r.z) * 1.12, X - r.x), R = Math.hypot(X - r.x, (Zz - r.z) * 1.12) + (fb(X * .35 + 9 + r.x, Zz * .35 + 4) - .5) * 2.6, sp = ang / (Math.PI * 2) + .5, d = (r.r - R) / r.k;
      const tt = clamp(Math.floor(d + sp), 0, r.t), f1 = d + sp - Math.floor(d + sp); if (-tt * .62 < y && tt > 0) { y = -tt * .62; t = tt; fr = f1; maxT = r.t; road = tt < r.t && f1 < .2; } }
    if (!t) { const b = Math.min(...rupe.map(r => Math.hypot(X - r.x, (Zz - r.z) * 1.12) - r.r)); y = fb(X * .22 + f, Zz * .22) * 1.7 * clamp((b + .4) / 3); }
    y += q * .05;
    let c = kamen(X, Zz), m = 0; if (t % 2) c = mix(c, svet, .25);
    const ore = f === 11 ? t > 1 && fb(X * .9 + 3, Zz * .9) > .36 : t >= maxT * .43 && fb(X * .55 + 30 + f, Zz * .55 + 11) > .53 + (maxT - t) * .02;
    if (zelen) { if (t >= maxT - 1) { c = mix(voda, pat, q * .4); y = -(maxT - 1) * .62; m = .55; } else { c = mix(z1, z2, clamp(fb(X * .9, Zz * .9) * 1.3 - .15 + q * .2)); if (road) c = put; if (!t && fb(X * .5 + 3, Zz * .5) > .55 && q > .45) y += .5 + q * .5; } }
    else { if (road) c = mix(c, put, .6); if (ore) { c = mix(cu, cu2, q * .5); m = 1; } }
    if (t && !(zelen && t >= maxT - 1)) c = c.map(v => v * (.62 + .38 * Math.min(1, fr * 2.2 + .2)));
    set(f, i, [X, y - 3, Zz], 0, [u * .97, 6, u * .97], 0, c, m);
  };
  const G = S / 4, L = 16, a1 = 8.64 / G, PL = S === 96 ? 12 : 8, PX = S / 4, PY = N / PL / PX, nm = N * .34;
  for (let i = 0; i < N; i++) {
    const a = i % S, b = i / S | 0, X = (a - H + .5) * u, Zz = (b - H + .5) * u, q = h2(a, b), q2 = h2(b + 7, a + 3);
    kop(0, i, X, Zz, q, [{ x: 0, z: 0, r: 8.6, k: 1.05, t: 7 }]);
    kop(6, i, X, Zz, q, [{ x: -4.6, z: 2.6, r: 5.6, k: .92, t: 5 }, { x: 5.4, z: -3.6, r: 5, k: .95, t: 4 }]);
    kop(7, i, X, Zz, q, [{ x: .6, z: .4, r: 5.2, k: 1.1, t: 4 }]);
    kop(9, i, X, Zz, q, [{ x: 0, z: 0, r: 8.4, k: 1.15, t: 6 }], true);
    // model ležišta
    const ix = i % G, iz = (i / G | 0) % G, iy = i / (G * G) | 0, x = (ix - G / 2 + .5) * a1, z = (iz - G / 2 + .5) * a1, sl = iy / 4 | 0;
    { const v = Math.abs(Math.sin(x * .7 + iy * .33) * 1.5 + z * .8 - iy * .12 + .6) + (fb(x * .9 + iy * .4, z * .9) - .5) * 1.6, ore = v < .62;
      let c = mix(mix(tam, svet, (sl % 2) * .55 + .15), st, .25).map(k => k * (.8 + .2 * q)); if (ore) c = mix(cu, cu2, q * .6);
      set(1, i, [x, (iy - 7.5) * .27 + (sl - 1.5) * .95, z], 0, [a1 * .96, .255, a1 * .96], 0, c, ore ? 1 : 0); }
    // Jama: isečen teren, rudno telo u dubini i okno
    { const y = (iy - 7.5) * .5, telo = ((x + .2) / 3.1) ** 2 + ((y + 1.7) / 1.75) ** 2 + ((z + .1) / 2.7) ** 2 + (fb(x + 5, z + iy * .5) - .5) * .7 < 1;
      const okno = Math.abs(x - 2.55) < a1 * .55 && Math.abs(z - 2.55) < a1 * .55 && y > -2.2, hod = Math.abs(z - 2.55) < a1 * .55 && x > .6 && x < 2.7 && (iy === 3 || iy === 6);
      const isecak = x > 0 && z > -.6 && !telo && !okno && !hod; let c = mix(mix(tam, svet, .2 + .5 * fb(y * 1.6 + x * .2, z * .2 + 8)), st, .2).map(k => k * (.82 + .18 * q)); let m = 0;
      if (iy === 15) c = mix(z1, z2, q).map(k => k * .9); if (telo) { c = mix(cu, cu2, q * .6); m = 1; } if (okno || hod) { c = celik; m = .6; }
      const v = isecak ? .001 : 1; set(8, i, [x, y, z], 0, [a1 * .96 * v, .47 * v, a1 * .96 * v], 0, c, m); }
    // flotacija: ugao, visina 0-1 i udaljenost, a kretanje računa šejder
    { const cop = h2(a + 5, b + 1) > .6, s = (S === 96 ? 1 : 1.4) * (.05 + .24 * Math.pow(h2(a + 2, b + 8), 3.2));
      set(2, i, [q2 * 6.283, q, .55 + .6 * h2(a + .3, b + .9)], 1, [s, s, s], 0, cop ? mix(cu, cu2, .4) : mix(pat, [.75, .93, .9], .55), cop ? 1 : .15); }
    // topljenje: mlaz (oznaka 2) i kupka
    const k3 = S === 96 ? 1 : 1.5;
    if (i < nm) { const t = i / nm; set(3, i, [q * 6.283, t, Math.sqrt(q2)], 2, [.24 * k3, .38 * k3, .24 * k3], (.95 + .75 * q2) * (1.25 - .35 * t), [1, .2 + .1 * q, .015], 0); }
    else { const t = (i - nm) / (N - nm), an = i * 2.39996, rr = 4.7 * Math.sqrt(t), cx = Math.cos(an) * rr, cz = Math.sin(an) * rr, w = (fb(cx * .9 + 5, cz * .9) - .5) * .55, kora = fb(cx * .8 + 20, cz * .8 + 7) > .5 + (4 - rr) * .09;
      set(3, i, [cx, -2.8 + w, cz], 1, [.27 * k3, .2 * k3, .27 * k3], kora ? .1 : (.75 + .7 * q2) * (1.35 - rr * .17), kora ? [.16, .05, .03] : [1, .17 + .1 * q, .012], kora ? .4 : 0); }
    // katode
    { const pl = i / (PX * PY) | 0, j = i % (PX * PY), jx = j % PX, jy = j / PX | 0, w = 4.8 / PX, h = 6.08 / PY;
      set(4, i, [(pl - (PL - 1) / 2) * 9.84 / PL, (jy - PY / 2 + .5) * h, (jx - PX / 2 + .5) * w], 0, [.12, h * 1.01, w * 1.01], 0, mix(cu, cu2, .35 + .25 * fb(jx * w + pl * 3, jy * h)), 1); }
    // znak
    { const k = i * 4, A = px[k + 3] > 120, red = px[k] > 150 && px[k + 1] < 90; set(5, i, [X * .8, A ? (red ? .55 : .32) : -.1, Zz * .8], 0, A ? [u * .79, 1.1, u * .79] : [.001, .001, .001], 0, red ? cr : zl, A ? (red ? .25 : 1) : 0); }
    // reljef
    { const y = fb(X * .2 + 2, Zz * .2 + 5) * 4.4 - 2.2, r = Math.abs(fb(X * .16 + 40, Zz * .16) - .5) < .022; set(10, i, [X, y - 3, Zz], 0, [u * .97, 6, u * .97], 0, r ? mix(cu, cu2, q * .5) : mix(kamen(X, Zz), svet, clamp(y * .25 + .3)), r ? 1 : 0); }
  }
  // mapa: tri kopa, okno Jame, topionica i putevi koncentrata do Bora
  for (let i = 0; i < N; i++) {
    const X = (i % S - H + .5) * u, Zz = ((i / S | 0) - H + .5) * u, q = h2(i % S + 3, (i / S | 0) + 9), k = (11 * N + i) * 4;
    kop(11, i, X, Zz, q, [{ x: 3.4, z: 1.4, r: 2.9, k: .56, t: 4 }, { x: -6.9, z: -5, r: 2.5, k: .5, t: 3 }, { x: -3.6, z: -7, r: 2.4, k: .5, t: 3 }, { x: -3.4, z: .8, r: 2, k: .55, t: 3 }]);
    let y = P[k + 1] + 3; const jama = y < -.4; if (jama) continue;
    let bl = 9, tt = 0; for (const L of PUT) for (const a of L) { const d = Math.hypot(X - a[0], Zz - a[1]); if (d < bl) { bl = d; tt = a[2]; } }
    const [jx, jz] = [X + 2, Zz - 7], [tx2, tz2] = [X - 4.8, Zz - 7.6], uz = clamp((Math.min(bl, Math.hypot(jx, jz) - .9, Math.hypot(tx2, tz2) - 1.7) - .1) / 1.8);
    y = y * (.35 + .65 * uz) + fb(X * .3 + 50, Zz * .3 + 8) * 2.1 * uz; let c = mix(mix(z1, z2, clamp(fb(X * .8, Zz * .8) * 1.3 - .15 + q * .2)), kamen(X, Zz), .42), e = 0, m = 0;
    if (bl < u * .62) { c = mix(cu, cu2, q * .4); e = -1 - tt; m = .8; y += .06; }
    if (Math.abs(jx) < .75 && Math.abs(jz) < .6) { const w = Math.abs(jx) < u * .8 && Math.abs(jz) < u * .8; y = w ? 2.5 : .55 + .25 * h2(Math.floor(jx * 2), Math.floor(jz * 2)); c = w ? cr : mix(svet, st, q); m = w ? .3 : 0; e = 0; }
    if (Math.abs(tx2) < 1.35 && Math.abs(tz2) < 1) { const b = h2(Math.floor(tx2 * 1.7) + 4, Math.floor(tz2 * 1.7) + 2), dim = Math.hypot(tx2 - .95, tz2 + .6) < u * .9; y = dim ? 3.6 : .6 + 1.1 * b; c = dim ? svet : b > .55 ? lin('#35608f') : mix(svet, celik, .25 * q); m = dim ? 0 : .35; e = 0; if (!dim && b < .22) { c = [1, .28, .03]; e = .9; m = 0; y = .7; } }
    set(11, i, [X, y - 3, Zz], 0, [u * .97, 6, u * .97], e, c, m);
  }
  return { P, Z, C };
}

const GLSL = `attribute float iid;uniform highp sampler2D tP,tZ,tC;uniform float uA,uB,uM,uT,uLA,uLB,uR,uPut;uniform vec2 uMis;varying vec4 vC;varying float vE;
vec3 mesto(float f,vec4 p,float n){vec3 q=p.xyz;
 if(f==2.){float t=fract(p.y+uT*.035*(.6+n)),r=(1.+3.6*t*sqrt(t))*p.z,a=p.x+t*9.+uT*.22;q=vec3(cos(a)*r,(t-.5)*9.,sin(a)*r);}
 else if(f==3.){if(p.w>1.5){float t=fract(p.y+uT*.28),r=(.16+.2*t*t)*p.z*1.5;q=vec3(-1.9+1.92*sqrt(t)+cos(p.x)*r,5.6-8.1*t,sin(p.x)*r);}else{float r=length(q.xz);q.y+=sin(r*3.2-uT*3.)*.13*exp(-r*.35);}}
 else if(f==10.){q.y+=sin(q.x*.35+uT*.5)*cos(q.z*.3+uT*.35)*.35;}
 else if(f==1.){q.y+=sin(uT*.6+floor(p.y/2.03+2.)*.9)*.1;}
 return q;}
`;

window.Scena = {
  radi: false,
  start(platno, tiho) {
    let r; try { r = new T3.WebGLRenderer({ canvas: platno, antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch (e) { return false; }
    r.toneMapping = T3.ACESFilmicToneMapping; r.outputColorSpace = T3.SRGBColorSpace;
    const sc = new T3.Scene(), cam = new T3.PerspectiveCamera(32, 1, .1, 200), pm = new T3.PMREMGenerator(r);
    sc.environment = pm.fromScene(new T3.RoomEnvironment(), .03).texture;
    const D = podaci(), tx = d => { const t = new T3.DataTexture(d, S, S * F, T3.RGBAFormat, T3.FloatType); t.needsUpdate = true; return t; };
    const U = { tP: { value: tx(D.P) }, tZ: { value: tx(D.Z) }, tC: { value: tx(D.C) }, uA: { value: 0 }, uB: { value: 0 }, uM: { value: 0 }, uT: { value: 0 }, uLA: { value: 0 }, uLB: { value: 0 }, uR: { value: tiho ? 0 : 1 }, uPut: { value: 0 }, uMis: { value: new T3.Vector2(99, 99) } };
    const seg = S === 96 ? 3 : 2, g = new T3.BoxGeometry(1, 1, 1, seg, seg, seg); g.setAttribute('iid', new T3.InstancedBufferAttribute(new Float32Array(N).map((_, i) => i), 1));
    const m = new T3.MeshStandardMaterial({ roughness: .5, metalness: 1 });
    m.onBeforeCompile = s => { Object.assign(s.uniforms, U);
      s.vertexShader = GLSL + s.vertexShader.replace('#include <beginnormal_vertex>', `int id=int(iid+.5),kx=id%${S},ky=id/${S};ivec2 ca=ivec2(kx,ky+int(uA+.5)*${S}),cb=ivec2(kx,ky+int(uB+.5)*${S});
        vec4 pa=texelFetch(tP,ca,0),pb=texelFetch(tP,cb,0),za=texelFetch(tZ,ca,0),zb=texelFetch(tZ,cb,0);float rn=fract(sin(iid*12.9898)*43758.5453),e=smoothstep(rn*.45,.55+rn*.45,uM);
        vec3 A=mesto(uA,pa,rn),B=mesto(uB,pb,rn);A.y+=uLA*.9*exp(-dot(A.xz-uMis,A.xz-uMis)*.45);B.y+=uLB*.9*exp(-dot(B.xz-uMis,B.xz-uMis)*.45);
        float put=0.;if(uA==11.&&uB==11.&&pa.w<.5&&za.w<-.5){float f=fract((-za.w-1.)*2.-uT*.35),v=f>.72?(f-.72)/.28:0.;v*=v;put=.25+v*(1.+uPut*2.4);A.y+=v*uPut*.75;B.y=A.y;}
        vec3 pp=mix(A,B,e);vec4 zz=mix(za,zb,e);float ob=mix(min(pa.w,1.),min(pb.w,1.),e);vC=mix(texelFetch(tC,ca,0),texelFetch(tC,cb,0),e);vE=max(zz.w,0.);if(put>0.)vE=put;
        if(uA!=uB){pp+=uR*sin(e*3.14159)*vec3(sin(rn*40.),1.4*cos(rn*70.),cos(rn*40.))*1.1;zz.y=mix(zz.y,min(zz.y,.5),sin(e*3.14159));}
        vec3 loc=mix(position,normalize(position)*.62,ob);vec3 objectNormal=normalize(mix(normal,normalize(position),ob));`)
        .replace('#include <begin_vertex>', 'vec3 transformed=loc*zz.xyz+pp;');
      s.fragmentShader = 'varying vec4 vC;varying float vE;\n' + s.fragmentShader.replace('#include <color_fragment>', 'diffuseColor.rgb=vC.rgb;').replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(.92,.3,vC.a);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=vC.a;').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance=vC.rgb*vE;'); };
    const me = new T3.InstancedMesh(g, m, N), I = new T3.Matrix4(); for (let i = 0; i < N; i++) me.setMatrixAt(i, I); me.frustumCulled = false; sc.add(me);
    const L1 = new T3.DirectionalLight('#fff1dd', 3); L1.position.set(-8, 9, 5); sc.add(L1); const L2 = new T3.DirectionalLight('#9fd6d0', .8); L2.position.set(7, 4, -6); sc.add(L2);
    let dpr = Math.min(devicePixelRatio || 1, S === 96 ? 1.6 : 1.75), w = 0, h = 0, spor = 0, kadr = 0;
    const vel = () => { const nw = platno.clientWidth, nh = platno.clientHeight; if (nw === w && nh === h) return; w = nw; h = nh; r.setPixelRatio(dpr); r.setSize(w, h, false); cam.aspect = w / h; };
    const mis = { x: 0, y: 0, tx: 0, ty: 0, ima: false }, ray = new T3.Vector3(), cilj = new T3.Vector2(99, 99);
    addEventListener('pointermove', e => { mis.tx = e.clientX / innerWidth * 2 - 1; mis.ty = e.clientY / innerHeight * 2 - 1; mis.ima = true; }, { passive: true });
    document.addEventListener('pointerleave', () => { mis.ima = false; });
    addEventListener('touchend', () => { mis.ima = false; }, { passive: true });
    const Sc = this, stara = new T3.Vector3(), meta = new T3.Vector3(), pt = new T3.Vector3(); let mapom = false, stanje = { a: 0, b: 0, m: 0 }, prosli = 0, vreme = 0;
    const crtaj = now => {
      requestAnimationFrame(crtaj); const dt = Math.min(50, now - prosli); prosli = now; const s = Sc.koji && Sc.koji(now); if (!s || s.sakrij || document.hidden) return; stanje = s; vel(); if (!w) return;
      if (!tiho) vreme += dt / 1000; if (dt > 34) spor++; if (++kadr === 60) { if (spor > 34 && dpr > 1) { dpr = Math.max(1, dpr - .4); w = 0; vel(); } spor = kadr = 0; }
      const A = KAM[s.a], B = KAM[s.b], e = glatko(clamp(s.m)), k = clamp((w / h - .55) / .9);
      U.uA.value = oblik(s.a); U.uB.value = oblik(s.b); U.uM.value = clamp(s.m); U.uT.value = vreme + 20;
      const na = mis.ima && !tiho ? 1 : 0; U.uLA.value = lerp(U.uLA.value, A.k * na, .08); U.uLB.value = lerp(U.uLB.value, B.k * na, .08);
      mis.x = lerp(mis.x, mis.tx, .05); mis.y = lerp(mis.y, mis.ty, .05);
      const poz = j => lerp(lerp(A.m[j], A.d[j], k), lerp(B.m[j], B.d[j], k), e), ci = j => lerp(A.c[j], B.c[j], e);
      const px = poz(0), py = poz(1), pz = poz(2), sw = tiho ? 0 : Math.sin(vreme * .16) * .07 + mis.x * .07 + (s.r || 0), cs = Math.cos(sw), sn = Math.sin(sw);
      cam.position.set(px * cs + pz * sn, py + (tiho ? 0 : -mis.y * .5), pz * cs - px * sn); 
      const naMapi = s.a > 11 && s.b > 11, ub = tiho ? 1 : 1 - Math.pow(.955, dt / 16.7); if (naMapi && mapom) { cam.position.lerpVectors(stara, cam.position, ub); meta.lerp(pt.set(ci(0), ci(1), ci(2)), ub); } else meta.set(ci(0), ci(1), ci(2)); mapom = naMapi; stara.copy(cam.position); cam.lookAt(meta);
      U.uPut.value = lerp(U.uPut.value, Sc.put ? 1 : 0, .06);
      const ox = lerp(0, -.2, k), oy = lerp(.17, .02, k); cam.setViewOffset(w, h, ox * w, oy * h, w, h);
      if (Sc.oznake) { cam.updateMatrixWorld(); Sc.oznake(naMapi || (s.b > 11 && s.m > .8) ? MESTO.map(([x, z], j) => { pt.set(x, j === 4 ? 1.9 : j === 3 ? 2.7 : .7, z).project(cam); return [(pt.x + 1) / 2 * w, (1 - pt.y) / 2 * h]; }) : null); }
      sc.environmentIntensity = lerp(A.e, B.e, e); L1.intensity = lerp(A.s, B.s, e); L2.intensity = lerp(A.l, B.l, e);
      if (na) { cam.updateMatrixWorld(); ray.set(mis.tx, -mis.ty, .5).unproject(cam).sub(cam.position); const t = (-2 - cam.position.y) / ray.y; if (t > 0) { cilj.set(cam.position.x + ray.x * t, cam.position.z + ray.z * t); if (U.uMis.value.x > 90) U.uMis.value.copy(cilj); } }
      U.uMis.value.lerp(cilj, .12); if (Sc.pauza) return; r.render(sc, cam); Sc.brojKadrova = (Sc.brojKadrova || 0) + 1;
    };
    this.radi = true; requestAnimationFrame(crtaj); return true;
  }
};
})();

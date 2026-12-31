// Town generator. Pure data, no DOM: the 3D view, the plans, the moodboard and the tests all read this.
// Plan space is a straight grid; W() bends it so the streets are not ruler-straight.
export const CFG = { households: 571, pop: 2604, areaHa: 515.66, half: Math.sqrt(5156600) / 2, lpcd: 135, peak: 3 };

export function rng(seed) {
  let a = seed >>> 0;
  const f = () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  f.r = (a, b) => a + (b - a) * f(); f.i = (a, b) => Math.floor(f.r(a, b + 1)); f.pick = a => a[Math.floor(f() * a.length)];
  return f;
}
// Ground level in metres. The west is high (tank), the east is low (pond, treatment plant). Same formula in the shaders.
export const H = (x, z) => -x * .0045 + 1.2 * Math.sin(x * .006 + .7) * Math.cos(z * .0055) + .5 * Math.sin(x * .013 + z * .01);
export const H_GLSL = 'float H(vec2 p){return -p.x*.0045+1.2*sin(p.x*.006+.7)*cos(p.y*.0055)+.5*sin(p.x*.013+p.y*.01);}';
export const W = (x, z) => {
  const k = Math.max(0, 1 - Math.max(0, Math.hypot(x, z) - 420) / 500);
  return [x + k * (8 * Math.sin(z * .011 + .5) + 4 * Math.sin(x * .017 + z * .02)), z + k * (7 * Math.sin(x * .010 + 1.2) + 3.5 * Math.sin(z * .019 - x * .013))];
};
const frame = (x, z) => { const a = W(x, z), b = W(x + 1, z), c = W(x, z + 1); const r = Math.atan2(-(b[1] - a[1]), b[0] - a[0]) * .5 + Math.atan2(c[0] - a[0], c[1] - a[1]) * .5; return { cx: a[0], cz: a[1], rot: r }; };

const XS = [-300, -225, -150, -75, 0, 75, 150, 225, 300], ZS = [-240, -120, 0, 120, 240];
const ROW_X = [12, 6, 9, 6, 15, 6, 9, 6, 12], ROW_Z = [12, 9, 18, 9, 12];
const NAME_X = ['पश्चिम मंगलवीथी', 'नीम गली', 'गौशाला मार्ग', 'कुम्हार गली', 'ब्रह्मपथ', 'मंदिर गली', 'तालाब मार्ग', 'बुनकर गली', 'पूर्व मंगलवीथी'];
const NAME_Z = ['उत्तर मंगलवीथी', 'विद्यालय मार्ग', 'राजपथ', 'आरोग्य मार्ग', 'दक्षिण मंगलवीथी'];

const SURN = ['साहू', 'वर्मा', 'यादव', 'ठाकुर', 'देवांगन', 'पटेल', 'निषाद', 'सिन्हा', 'साहू', 'नेताम'];
const FIRST = ['रामलाल', 'सावित्री', 'दुर्गेश', 'मीना', 'हेमंत', 'कमला', 'गणेश', 'पुष्पा', 'संतोष', 'गायत्री', 'बिसाहू', 'फूलबाई', 'ईश्वर', 'सरिता', 'मोहन', 'लता'];
export const SHOPS = [
  { k: 'kirana', n: 'किराना भंडार', g: ['1', '2', '3'] }, { k: 'bhojan', n: 'भोजनालय', g: [] }, { k: 'mithai', n: 'मिष्ठान्न भंडार', g: ['1'] }, { k: 'pustak', n: 'पुस्तक भंडार', g: ['6'] },
  { k: 'vastra', n: 'वस्त्र भंडार', g: ['5'] }, { k: 'dava', n: 'औषधि भंडार', g: ['8', '4'] }, { k: 'bartan', n: 'बर्तन भंडार', g: ['3'] }, { k: 'bijli', n: 'विद्युत सामग्री', g: ['5'] },
  { k: 'chai', n: 'चाय नाश्ता', g: ['1', '3'] }, { k: 'darzi', n: 'सिलाई केंद्र', g: ['5'] }, { k: 'cycle', n: 'साइकिल मरम्मत', g: ['5'] }, { k: 'shringar', n: 'शृंगार सदन', g: ['4'] },
  { k: 'beej', n: 'बीज एवं खाद', g: ['2'] }, { k: 'nai', n: 'केश कर्तनालय', g: ['4'] }, { k: 'phal', n: 'फल एवं सब्ज़ी', g: ['2'] }, { k: 'mitti', n: 'मिट्टी के बर्तन', g: ['3'] },
];
const WALLS = [[232, 222, 200], [236, 214, 170], [120, 168, 196], [226, 180, 140], [198, 214, 186], [214, 150, 120], [240, 232, 214], [150, 190, 196], [222, 196, 150], [206, 178, 190], [176, 104, 74], [228, 226, 218]];

export function makeTown(seed = 571) {
  const R = rng(seed), roads = [], nodes = [], edges = [], B = [], sites = [], trees = [], lots = [];
  const node = (x, z, k = 'x') => { let i = nodes.findIndex(n => Math.abs(n.px - x) < .5 && Math.abs(n.pz - z) < .5); if (i < 0) { const [a, b] = W(x, z); i = nodes.push({ id: nodes.length, px: x, pz: z, x: a, z: b, y: H(a, b), k }) - 1; } return i; };
  const line = (x0, z0, x1, z1) => { const n = Math.max(2, Math.ceil(Math.hypot(x1 - x0, z1 - z0) / 12)), p = []; for (let i = 0; i <= n; i++) p.push(W(x0 + (x1 - x0) * i / n, z0 + (z1 - z0) * i / n)); return p; };
  const len = p => p.reduce((s, q, i) => i ? s + Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1]) : 0, 0);
  const edge = (x0, z0, x1, z1, w, name, cls) => { const pts = line(x0, z0, x1, z1), a = node(x0, z0), b = node(x1, z1); edges.push({ id: edges.length, a, b, w, name, cls, pts, len: len(pts) }); };
  for (let i = 0; i < 9; i++) for (let j = 0; j < 4; j++) edge(XS[i], ZS[j], XS[i], ZS[j + 1], ROW_X[i], NAME_X[i], i % 2 ? 'gali' : i == 4 ? 'mukhya' : i % 8 ? 'sahayak' : 'vithi');
  for (let j = 0; j < 5; j++) for (let i = 0; i < 8; i++) edge(XS[i], ZS[j], XS[i + 1], ZS[j], ROW_Z[j], NAME_Z[j], j == 2 ? 'mukhya' : j % 4 ? 'sahayak' : 'vithi');
  const E = CFG.half;
  edge(0, 240, 0, 336, 15, 'ब्रह्मपथ', 'mukhya');
  for (const [a, b] of [[-E, -210], [-210, 0], [0, 150], [150, 330], [330, E]]) edge(a, 336, b, 336, 24, 'राज्य मार्ग', 'rajmarg');
  edge(300, 0, 372, 0, 9, 'पूर्व मार्ग', 'sahayak'); edge(372, 0, E, 40, 6, 'खेत मार्ग', 'khet'); edge(-300, 0, -372, 0, 9, 'पश्चिम मार्ग', 'sahayak'); edge(-372, 0, -E, -60, 6, 'खेत मार्ग', 'khet'); edge(0, -240, -40, -E, 6, 'खेत मार्ग', 'khet');
  edge(300, 240, 330, 336, 9, 'विद्युत मार्ग', 'sahayak');

  // Civic sites in plan space: x, z are the centre, w and d the site size, f the side the gate faces.
  const S = (k, n, x, z, w, d, f, o = {}) => { const fr = frame(x, z); const turn = { s: 0, e: Math.PI / 2, n: Math.PI, w: -Math.PI / 2 }[f]; const s = { id: 'S' + sites.length, k, name: n, px: x, pz: z, ...fr, rot: fr.rot + turn, face: f, w: f == 'e' || f == 'w' ? d : w, d: f == 'e' || f == 'w' ? w : d, ...o }; sites.push(s); return s; };
  const CIVIC = new Set();
  const cell = (c, r) => { CIVIC.add(c + ',' + r); return [(XS[c] + XS[c + 1]) / 2 + (ROW_X[c] - ROW_X[c + 1]) / 4, (ZS[r] + ZS[r + 1]) / 2 + (ROW_Z[r] - ROW_Z[r + 1]) / 4, 75 - (ROW_X[c] + ROW_X[c + 1]) / 2, 120 - (ROW_Z[r] + ROW_Z[r + 1]) / 2]; };
  let c;
  c = cell(4, 1); S('mandir', 'शिव मंदिर', c[0], c[1], c[2], c[3], 'e');
  c = cell(3, 1); S('nagar', 'नगर भवन', c[0], c[1] - 24, c[2], c[3] - 50, 's'); S('thana', 'पुलिस चौकी', c[0] - 20, c[1] + 33, 26, 40, 's'); S('dak', 'डाकघर एवं बैंक', c[0] + 13, c[1] + 33, 34, 40, 's');
  c = cell(3, 2); S('haat', 'साप्ताहिक हाट', c[0], c[1], c[2], c[3], 'n');
  c = cell(1, 0); S('school', 'उच्चतर माध्यमिक विद्यालय', c[0], c[1], c[2], c[3], 's');
  c = cell(6, 2); S('phc', 'प्राथमिक स्वास्थ्य केंद्र', c[0], c[1], c[2], c[3], 's');
  c = cell(1, 2); S('udyan', 'योग उद्यान एवं अखाड़ा', c[0], c[1], c[2], c[3], 'n');
  c = cell(5, 0); S('pustakalay', 'पुस्तकालय एवं मंगल भवन', c[0], c[1], c[2], c[3], 's');
  S('mall', 'प्रस्तर मॉल', 78, 285, 64, 56, 's'); S('bus', 'बस अड्डा', -72, 287, 84, 58, 's'); S('petrol', 'पेट्रोल पंप', 205, 296, 40, 40, 's'); S('mandi', 'कृषि उपज मंडी', -205, 285, 76, 58, 's');
  S('tanki', 'पानी की टंकी', -345, -30, 34, 36, 'e'); S('stp', 'मल-जल शोधन संयंत्र', 372, 62, 60, 60, 'w'); S('bijli', 'विद्युत उपकेंद्र', 362, 268, 46, 50, 'w');
  S('talab', 'बड़ा तालाब', 372, -170, 110, 150, 'w'); S('gaushala', 'गौशाला', -356, -190, 66, 70, 'e'); S('mukti', 'मुक्तिधाम', 250, 420, 40, 40, 'n');

  // Building plots round every remaining cell.
  const place = (x, z, side, w, d, shop) => {
    const turn = { s: 0, e: Math.PI / 2, n: Math.PI, w: -Math.PI / 2 }[side], fr = frame(x, z);
    lots.push({ px: x, pz: z, cx: fr.cx, cz: fr.cz, rot: fr.rot + turn, w, d, shop, side });
  };
  for (let c = 0; c < 8; c++) for (let r = 0; r < 4; r++) {
    if (CIVIC.has(c + ',' + r)) continue;
    const x0 = XS[c] + ROW_X[c] / 2, x1 = XS[c + 1] - ROW_X[c + 1] / 2, z0 = ZS[r] + ROW_Z[r] / 2, z1 = ZS[r + 1] - ROW_Z[r + 1] / 2, D = 17;
    const run = (a, b, fn, shop) => { let p = a; while (b - p > (shop ? 5 : 8)) { let w = shop ? R.r(5, 7.2) : R.r(8.6, 12.6); if (b - p - w < (shop ? 5 : 8.4)) w = Math.min(b - p, shop ? 8 : 15); fn(p + w / 2, w); p += w; } };
    const bazaar = z => z === 0 && Math.abs((x0 + x1) / 2) < 200;
    run(x0, x1, (x, w) => place(x, z0 + D / 2, 'n', w, D, bazaar(ZS[r])), bazaar(ZS[r]));
    run(x0, x1, (x, w) => place(x, z1 - D / 2, 's', w, D, bazaar(ZS[r + 1])), bazaar(ZS[r + 1]));
    const mainW = XS[c] === 0, mainE = XS[c + 1] === 0;
    run(z0 + D, z1 - D, (z, w) => place(x0 + D / 2, z, 'w', w, D, mainW && Math.abs(z) < 60), mainW && Math.abs(z0 + z1) / 2 < 70);
    run(z0 + D, z1 - D, (z, w) => place(x1 - D / 2, z, 'e', w, D, mainE && Math.abs(z) < 60), mainE && Math.abs(z0 + z1) / 2 < 70);
  }
  const shopLots = lots.filter(l => l.shop), homeLots = lots.filter(l => !l.shop);
  let si = 0;
  const add = (l, o) => { const b = { id: 'B' + String(B.length + 1).padStart(3, '0'), cx: l.cx, cz: l.cz, rot: l.rot, plotW: l.w, plotD: l.d, seed: R.i(1, 1e9), side: l.side, px: l.px, pz: l.pz, ...o }; B.push(b); return b; };
  for (const l of shopLots) {
    const s = SHOPS[si++ % SHOPS.length], fl = R() < .55 ? 2 : 1;
    add(l, { kind: 'shop', shop: s.k, name: `${R.pick(SURN)} ${s.n}`, w: l.w - .15, d: 11, off: 2.2, floors: fl, h: fl * 3.3, roof: 'flat', color: R.pick(WALLS), type: 'dukan', hh: fl > 1 ? 1 : 0 });
  }
  homeLots.sort((a, b) => R() - .5);
  const spare = Math.max(0, homeLots.length - (CFG.households - B.reduce((s, b) => s + b.hh, 0)));
  homeLots.forEach((l, i) => {
    if (i < spare) { lots.empty = (lots.empty || 0) + 1; trees.push([l.cx, l.cz, R.i(0, 2), R.r(.7, 1.1)]); return; }
    const u = R(), type = u < .3 ? 'parchhi' : u < .52 ? 'angan' : u < .8 ? 'pakka' : 'domanzila', fl = type == 'domanzila' ? 2 : 1;
    const w = l.w - R.r(.2, type == 'pakka' ? 1.6 : .9), d = Math.min(l.d - 3.4, type == 'angan' ? 13 : R.r(9.5, 12));
    add(l, { kind: 'house', type, name: `${R.pick(FIRST)} ${R.pick(SURN)}`, w, d, off: R.r(1.2, 2.4), floors: fl, h: fl * 3.1, roof: type == 'parchhi' || (type == 'angan' && R() < .7) ? 'khaprail' : R() < .12 ? 'tin' : 'flat', color: R.pick(WALLS), hh: 1 });
  });
  // Households and people add up to the census exactly.
  let left = CFG.households - B.reduce((s, b) => s + b.hh, 0);
  const two = B.filter(b => b.floors > 1 && b.kind == 'house'); for (let i = 0; left > 0; i++) { (two[i % two.length] || B[i % B.length]).hh++; left--; }
  let ppl = CFG.pop; const hhB = B.filter(b => b.hh); hhB.forEach(b => { b.pop = b.hh * 2; ppl -= b.pop; }); while (ppl > 0) { const b = hhB[Math.floor(R() * hhB.length)]; if (b.pop < b.hh * 8) { b.pop++; ppl--; } }
  // The building sits behind its front setback; cx, cz become the building centre.
  for (const b of B) { const s = b.plotD / 2 - b.off - b.d / 2; b.lotx = b.cx; b.lotz = b.cz; b.cx += Math.sin(b.rot) * s; b.cz += Math.cos(b.rot) * s; b.lpd = (b.pop || 0) * CFG.lpcd + (b.kind == 'shop' ? 450 : 0); b.kw = b.hh * 2.2 + (b.kind == 'shop' ? 3 : 0); }
  // The bend can push neighbours together by a few centimetres; trim those until every wall is clear.
  for (let k = 0; k < 6; k++) { let n = 0; for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) if (Math.hypot(B[i].cx - B[j].cx, B[i].cz - B[j].cz) < 24 && obbHit(B[i], B[j])) { n++; for (const b of [B[i], B[j]]) { b.w *= .94; b.d *= .96; } } if (!n) break; }
  const LOAD = { mandir: [4000, 12], nagar: [1800, 20], thana: [800, 8], dak: [700, 10], haat: [3000, 8], school: [14000, 30], phc: [9000, 45], udyan: [2500, 6], pustakalay: [3500, 25], mall: [22000, 240], bus: [6000, 22], petrol: [1200, 25], mandi: [5000, 40], tanki: [0, 45], stp: [0, 38], bijli: [200, 5], gaushala: [16000, 8], talab: [0, 0], mukti: [800, 2] };
  for (const s of sites) [s.lpd, s.kw] = LOAD[s.k];

  // Trees: ring avenue, back gardens, park, pond bank, field bunds. Species 0 neem, 1 peepal, 2 mango, 3 coconut palm.
  for (const e of edges) if (e.cls == 'vithi' || e.cls == 'rajmarg') for (let i = 1; i < e.pts.length - 1; i++) { if (Math.abs(e.pts[i][0]) > 700 && i % 2) continue; const [x, z] = e.pts[i], [x2, z2] = e.pts[i + 1], l = Math.hypot(x2 - x, z2 - z), s = i % 2 ? 1 : -1; trees.push([x - (z2 - z) / l * (e.w / 2 - 1.6) * s, z + (x2 - x) / l * (e.w / 2 - 1.6) * s, R() < .7 ? 0 : 1, R.r(.75, 1.15)]); }
  for (let c = 0; c < 8; c++) for (let r = 0; r < 4; r++) if (!CIVIC.has(c + ',' + r)) for (let k = 0; k < 5; k++) { const p = W((XS[c] + XS[c + 1]) / 2 + R.r(-11, 11), ZS[r] + 60 + R.r(-28, 28)); trees.push([p[0], p[1], R.pick([0, 2, 2, 3, 3]), R.r(.6, 1)]); }
  const inSite = (k, x, z) => { const s = sites.find(s => s.k == k), dx = x - s.cx, dz = z - s.cz, c = Math.cos(s.rot), q = Math.sin(s.rot); return [dx * c - dz * q, dx * q + dz * c, s]; };
  const put = (k, lx, lz, sp, sc) => { const s = sites.find(s => s.k == k), c = Math.cos(s.rot), q = Math.sin(s.rot); trees.push([s.cx + lx * c + lz * q, s.cz - lx * q + lz * c, sp, sc]); };
  for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283; put('talab', Math.cos(a) * 82, Math.sin(a) * 62, R.pick([0, 1, 3]), R.r(.8, 1.2)); }
  for (const [x, z] of [[-26, -44], [26, -44], [-26, -20], [26, -8], [-27, 14], [25, 30], [-26, 44], [10, -46], [-10, -46]]) put('udyan', x, z, R.i(0, 2), R.r(.8, 1.15));
  put('mandir', -38, -20, 1, 1.35); put('mandir', 40, 22, 0, 1); put('mandir', -40, 22, 2, .9);
  for (const [x, z] of [[-26, 40], [26, 40], [-26, 8], [26, 10]]) put('school', x, z, 0, 1); put('haat', 0, 0, 1, 1.4); put('haat', 0, 34, 0, 1); put('phc', -24, 40, 0, 1); put('phc', 24, 40, 2, .9);
  for (let i = 0; i < 40; i++) put('gaushala', R.r(-60, 20), -46 - R.r(0, 50), 2, R.r(.7, 1));
  const inTown = (x, z) => Math.abs(x) < 330 && Math.abs(z) < 262 || Math.abs(z - 336) < 22 || Math.abs(x - 372) < 70 && Math.abs(z + 170) < 95 || Math.hypot(x - 372, z - 62) < 48 || Math.hypot(x - 362, z - 268) < 44 || Math.hypot(x + 356, z + 190) < 58 || Math.hypot(x + 345, z + 30) < 36 || z > 240 && z < 350 && Math.abs(x) < 260 || Math.hypot(x - 250, z - 420) < 34;

  // Fields: the rest of the land, split again and again into small holdings.
  const fields = [], CROPS = ['dhan', 'dhan', 'dhan', 'pakadhan', 'pakadhan', 'katadhan', 'paani', 'sarson', 'sabzi', 'chana'];
  (function cut(x, z, w, d, n) {
    const cx = x + w / 2, cz = z + d / 2, near = inTown(cx, cz);
    if (near && Math.max(w, d) < 60) return;
    if (Math.max(w, d) < 62 + R() * 26 && !near || Math.max(w, d) < 26) { if ([[x, z], [x + w, z], [x, z + d], [x + w, z + d]].some(p => inTown(...p))) return; fields.push({ x, z, w, d, crop: R.pick(CROPS), s: R() }); if (R() < .16) trees.push([x, z, R.pick([0, 2, 3]), R.r(.7, 1.1)]); return; }
    const t = R.r(.4, .6); if (w > d) { cut(x, z, w * t, d, n + 1); cut(x + w * t, z, w * (1 - t), d, n + 1); } else { cut(x, z, w, d * t, n + 1); cut(x, z + d * t, w, d * (1 - t), n + 1); }
  })(-E, -E, 2 * E, 2 * E, 0);

  const T = { seed, cfg: CFG, nodes, edges, buildings: B, sites, trees, fields, lots, XS, ZS, inTown };
  T.net = networks(T); T.land = landUse(T);
  return T;
}

export const corners = b => { const c = Math.cos(b.rot), s = Math.sin(b.rot); return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => { const x = i * b.w / 2, z = j * b.d / 2; return [b.cx + x * c + z * s, b.cz - x * s + z * c]; }); };
export function obbHit(a, b, gap = 0) { const P = [corners(a), corners(b)]; for (const p of P) for (let i = 0; i < 2; i++) { const ax = [p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]], l = Math.hypot(...ax), [A, B] = P.map(q => q.map(v => (v[0] * ax[0] + v[1] * ax[1]) / l)); if (Math.max(...A) + gap < Math.min(...B) || Math.max(...B) + gap < Math.min(...A)) return false; } return true; }

function dijkstra(T, starts, use, cost = e => e.len) {
  const n = T.nodes.length, dist = Array(n).fill(Infinity), via = Array(n).fill(null), src = Array(n).fill(-1), Q = new Set(starts);
  starts.forEach(s => { dist[s] = 0; src[s] = s; });
  const adj = Array.from({ length: n }, () => []); T.edges.filter(use).forEach(e => { adj[e.a].push([e.b, e]); adj[e.b].push([e.a, e]); });
  while (Q.size) { let u = -1; for (const q of Q) if (u < 0 || dist[q] < dist[u]) u = q; Q.delete(u); for (const [v, e] of adj[u]) { const d = dist[u] + cost(e, u, v); if (d < dist[v] - 1e-9) { dist[v] = d; via[v] = { e, from: u }; src[v] = src[u]; Q.add(v); } } }
  return { dist, via, src };
}

function networks(T) {
  const { nodes, edges, buildings, sites } = T, town = e => e.cls != 'khet' && !(e.cls == 'rajmarg' && Math.max(...e.pts.map(p => Math.abs(p[0]))) > 400);
  const E = edges.filter(town), used = [...new Set(E.flatMap(e => [e.a, e.b]))];
  const nearest = (x, z) => used.reduce((m, i) => { const d = Math.hypot(nodes[i].x - x, nodes[i].z - z); return d < m[1] ? [i, d] : m; }, [-1, 1e9])[0];
  const loads = [...buildings.map(b => ({ x: b.lotx, z: b.lotz, lpd: b.lpd, kw: b.kw, ref: b })), ...sites.map(s => ({ x: s.cx, z: s.cz, lpd: s.lpd, kw: s.kw, ref: s }))];
  const q = Array(nodes.length).fill(0), kw = Array(nodes.length).fill(0);
  for (const l of loads) { l.node = nearest(l.x, l.z); l.ref.node = l.node; q[l.node] += l.lpd; if (l.ref.k != 'mall') kw[l.node] += l.kw; }
  const total = q.reduce((a, b) => a + b, 0);

  // Water: overhead tank in the west. 100 mm start; EPANET sizes it (see water.js).
  const tank = nodes.findIndex(n => n.px == -372 && n.pz == 0), site = k => sites.find(s => s.k == k);
  const water = { tank, floor: H(site('tanki').cx, site('tanki').cz), staging: 16, kl: Math.ceil(total / 1000 / 3 / 10) * 10, lpd: total, nodes: used.map(i => ({ i, lps: q[i] * 1.15 / 86400 })), pipes: E.map(e => ({ e: e.id, a: e.a, b: e.b, len: e.len, dia: 100 })) };

  // Sewer: everything runs to the lowest road node, then to the treatment plant. Uphill travel costs more.
  const out = nodes.findIndex(n => n.px == 372 && n.pz == 0), sd = dijkstra(T, [out], town, (e, u, v) => e.len + Math.max(0, nodes[u].y - nodes[v].y) * 60);
  const flow = q.map(x => x * .8 / 86400), order = used.filter(i => i != out).sort((a, b) => sd.dist[b] - sd.dist[a]), sew = [];
  const inv = {}, SL = [[150, 1 / 170], [200, 1 / 250], [250, 1 / 360], [300, 1 / 450]];
  for (const i of order) {
    const v = sd.via[i]; flow[v.from] += flow[i];
    const qp = flow[i] * 3 + .3; let dia, sl; // L/s at peak, plus a little infiltration
    for ([dia, sl] of SL) { const D = dia / 1000, cap = .312 / .013 * D ** (8 / 3) * Math.sqrt(sl) * 1000; if (cap * .8 > qp) break; }
    const up = Math.min(inv[i] ?? 1e9, nodes[i].y - 1), g = (nodes[i].y - nodes[v.from].y) / v.e.len, s = Math.max(sl, Math.min(g, .02)), dn = Math.min(up - s * v.e.len, nodes[v.from].y - 1);
    inv[v.from] = Math.min(inv[v.from] ?? 1e9, dn); sew.push({ e: v.e.id, from: i, to: v.from, dia, slope: (up - dn) / v.e.len, up, dn, lps: qp, len: v.e.len });
  }
  const manholes = []; for (const p of sew) { const e = edges[p.e], n = Math.max(1, Math.round(e.len / 30)), rev = e.a != p.from; for (let k = 0; k < n; k++) { const t = k / n, s = along(e, rev ? 1 - t : t); manholes.push({ x: s[0], z: s[1], depth: H(s[0], s[1]) - (p.up + (p.dn - p.up) * t), dia: p.dia }); } }

  // Storm drains on both sides, rational formula: Q = C i A / 360, i = 60 mm/h.
  const drains = E.map(e => { const area = (e.len * (e.w + 34)) / 1e4, Q = .7 * 60 * area / 360 * 1000; return { e: e.id, lps: Q, w: Q > 90 ? 600 : Q > 45 ? 450 : 300 }; });

  // Power: 33/11 kV yard in the south-east, 11 kV ring, a transformer for every 70 kVA or so, then low tension along the streets.
  const need = kw.reduce((a, b) => a + b, 0) * .5 / .9, nDT = Math.ceil(need / 70), dts = [];
  const cand = used.filter(i => edges.some(e => (e.a == i || e.b == i) && (e.cls == 'vithi' || e.cls == 'mukhya')));
  { let best = [...cand].sort((a, b) => kw[b] - kw[a])[0]; dts.push(best); while (dts.length < nDT) { const d = dijkstra(T, dts, town).dist; dts.push([...cand].filter(i => !dts.includes(i)).sort((a, b) => d[b] * (kw[b] + 8) - d[a] * (kw[a] + 8))[0]); } }
  const lt = dijkstra(T, dts, town), lts = [], kva = {}; const acc = [...kw]; used.filter(i => lt.via[i]).sort((a, b) => lt.dist[b] - lt.dist[a]).forEach(i => { const v = lt.via[i]; lts.push({ e: v.e.id, from: v.from, to: i, kw: acc[i] * .5, dt: lt.src[i] }); acc[v.from] += acc[i]; });
  dts.forEach(i => kva[i] = acc[i] * .5 / .9);
  const size = k => [63, 100, 160, 200, 250, 315].find(s => s * .8 >= k) || 400;
  const sub = nearest(site('bijli').cx, site('bijli').cz), ht = dijkstra(T, [sub], town, e => e.len * (e.cls == 'gali' ? 4 : 1)), hts = new Set(); for (const d of [...dts, nearest(site('mall').cx, site('mall').cz)]) { let i = d; while (ht.via[i]) { hts.add(ht.via[i].e.id); i = ht.via[i].from; } }
  const power = { sub, dts: dts.map((i, k) => ({ i, id: 'DT-' + (k + 1), load: kva[i], kva: size(kva[i]) })), ht: [...hts], lt: lts, demand: need + 240 * .7 / .9, mall: { kw: 240, kva: 315 } };
  power.sizeMVA = [1.6, 3.15, 5].find(m => m * 1000 * .7 > power.demand);
  const poles = []; for (const e of E) { const n = Math.max(1, Math.round(e.len / 28)); for (let k = 0; k < n; k++) { const t = (k + .5) / n, s = along(e, t), side = e.cls == 'rajmarg' && k % 2 ? -1 : 1; poles.push({ x: s[0] - s[3] * (e.w / 2 - .5) * side, z: s[1] + s[2] * (e.w / 2 - .5) * side, rot: Math.atan2(s[3] * side, -s[2] * side), e: e.id, ht: hts.has(e.id), y: H(s[0], s[1]) }); } }
  return { water, sewer: { out, pipes: sew, manholes, mld: total * .8 / 1e6 }, drains, power, poles, used };
}
/** Point and unit direction at fraction t of an edge: [x, z, dx, dz]. */
export function along(e, t) { let d = t * e.len; const p = e.pts; for (let i = 1; i < p.length; i++) { const dx = p[i][0] - p[i - 1][0], dz = p[i][1] - p[i - 1][1], l = Math.hypot(dx, dz); if (d <= l || i == p.length - 1) { const k = Math.min(1, d / l); return [p[i - 1][0] + dx * k, p[i - 1][1] + dz * k, dx / l, dz / l]; } d -= l; } }

function landUse(T) {
  const ha = x => x / 1e4, G = { mandir: 'dharmik', nagar: 'sarvajanik', thana: 'sarvajanik', dak: 'sarvajanik', school: 'sarvajanik', phc: 'sarvajanik', pustakalay: 'sarvajanik', haat: 'vyapar', mall: 'vyapar', petrol: 'vyapar', mandi: 'vyapar', bus: 'yatayat', tanki: 'suvidha', stp: 'suvidha', bijli: 'suvidha', mukti: 'suvidha', udyan: 'hariyali', talab: 'jal', gaushala: 'krishi' }, a = {};
  const add = (k, v) => a[k] = (a[k] || 0) + ha(v);
  T.sites.forEach(s => add(G[s.k], s.w * s.d)); T.buildings.forEach(b => add(b.kind == 'shop' ? 'vyapar' : 'awas', b.plotW * b.plotD)); T.edges.forEach(e => add('sadak', e.len * e.w));
  a.krishi = CFG.areaHa - Object.entries(a).filter(([k]) => k != 'krishi').reduce((s, [, v]) => s + v, 0); T.siteUse = G; return a;
}

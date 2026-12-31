// Floor plans by search: hundreds of slicing layouts are tried for each building and scored on room size,
// shape, a front living room, and the traditional direction for each room. Local frame: +z is the street front.
import { rng } from './town.js';
const D = { N: [0, -1], S: [0, 1], E: [1, 0], W: [-1, 0], NE: [.7, -.7], NW: [-.7, -.7], SE: [.7, .7], SW: [-.7, .7] };
// key: [Hindi name, area weight, least side, wanted direction, kind]
export const ROOM = { parchhi: ['परछी', 0, 1.6, 0, 'hub'], angan: ['आँगन', 0, 2, 0, 'hub'], galiyara: ['गलियारा', 0, 1.2, 0, 'hub'], baithak: ['बैठक', 14, 2.8, 'E', 'hub'], shayan: ['शयन कक्ष', 12, 2.6, 'SW', 'nij'], shayan2: ['शयन कक्ष 2', 10, 2.5, 'S', 'nij'], rasoi: ['रसोई', 8, 2, 'SE', 'kam'], puja: ['पूजा', 2.6, 1.2, 'NE', 'puja'], kothi: ['अन्न कोठी', 5, 1.6, 'NW', 'kam'], snan: ['स्नान', 3, 1.2, 'NW', 'geela'], shauch: ['शौचालय', 2.2, 1, 'NW', 'geela'], seedhi: ['सीढ़ी', 5, 1.8, 'SW', 'hub'], adhyayan: ['अध्ययन', 7, 2.1, 'NE', 'nij'], chhat: ['खुली छत', 16, 2.5, 'NE', 'hub'], dukan: ['दुकान', 0, 2.6, 0, 'hub'], godam: ['गोदाम', 9, 1.8, 'SW', 'kam'] };
const PROG = { parchhi: ['baithak', 'shayan', 'shayan2', 'rasoi', 'kothi', 'puja'], angan: ['baithak', 'shayan', 'shayan2', 'rasoi', 'kothi', 'puja', 'snan', 'shauch'], pakka: ['baithak', 'shayan', 'shayan2', 'rasoi', 'puja', 'snan', 'shauch', 'seedhi'], domanzila: ['baithak', 'shayan', 'rasoi', 'puja', 'snan', 'shauch', 'seedhi', 'kothi'], upar: ['shayan', 'shayan2', 'adhyayan', 'snan', 'seedhi', 'chhat'], dukanpeechhe: ['godam', 'seedhi', 'shauch'], dukanupar: ['baithak', 'shayan', 'rasoi', 'snan', 'seedhi'] };
const CIV = {
  nagar: ['जन सुविधा', 'जल विभाग', 'नक्शा कक्ष', 'सभाकक्ष*2', 'अध्यक्ष', 'अभिलेख', 'लेखा', 'शौचालय*.5'], thana: ['स्वागत', 'प्रभारी', 'अभिलेख', 'महिला सहायता'], dak: ['डाकघर*1.4', 'बैंक*1.4', 'लॉकर*.7', 'एटीएम*.5'],
  school: ['कक्षा 6', 'कक्षा 7', 'कक्षा 8', 'कक्षा 9', 'कक्षा 10', 'प्रयोगशाला*1.4', 'पुस्तकालय*1.2', 'प्राचार्य*.7', 'शिक्षक कक्ष', 'शौचालय*.6'], phc: ['पंजीयन', 'जाँच कक्ष', 'प्रसूति*1.3', 'महिला वार्ड*1.5', 'पुरुष वार्ड*1.5', 'दवा वितरण*.8', 'टीकाकरण*.8', 'पैथोलॉजी*.8', 'शौचालय*.6'],
  pustakalay: ['वाचनालय*2', 'ग्रंथ कक्ष*1.5', 'बाल कक्ष', 'पांडुलिपि*.7', 'मंगल भवन*2.5', 'रसोई', 'शौचालय*.5'], mall: ['वस्त्र', 'किराना*1.6', 'पुस्तक', 'भोजनालय*1.6', 'शिल्प', 'बर्तन', 'सिनेमा*1.8', 'खेल', 'औषधि', 'मिष्ठान्न', 'सेवा*.6', 'शौचालय*.5'], bus: ['टिकट', 'प्रतीक्षालय*2', 'जलपान', 'अमानती*.7', 'शौचालय*.6'],
};
export const BLOCK = { nagar: [44, 15, 2], thana: [17, 11, 1], dak: [24, 11, 1], school: [48, 15, 2], phc: [46, 16, 1], pustakalay: [46, 18, 1], mall: [56, 34, 3], bus: [40, 11, 1] };

function slice(list, x, z, w, d, R, out) {
  if (list.length == 1) { out.push({ k: list[0], x: x + w / 2, z: z + d / 2, w, d }); return; }
  const n = R.i(1, list.length - 1), a = list.slice(0, n), b = list.slice(n), s = l => l.reduce((t, k) => t + ROOM[k][1], 0), t = s(a) / (s(a) + s(b));
  if (w / d > R.r(.75, 1.33)) { slice(a, x, z, w * t, d, R, out); slice(b, x + w * t, z, w * (1 - t), d, R, out); } else { slice(a, x, z, w, d * t, R, out); slice(b, x, z + d * t, w, d * (1 - t), R, out); }
}
const shuffle = (a, R) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
function search(keys, x, z, w, d, rot, R, tries, W, DD) {
  let best = null, bs = 1e9; const c = Math.cos(rot), s = Math.sin(rot);
  for (let i = 0; i < tries; i++) {
    const o = []; slice(shuffle(keys, R), x, z, w, d, R, o); let p = 0;
    for (const r of o) {
      const q = ROOM[r.k], lo = Math.min(r.w, r.d), hi = Math.max(r.w, r.d); if (lo < q[2]) p += (q[2] - lo) * 9; if (hi / lo > 1.7) p += (hi / lo - 1.7) * 5; const ar = r.w * r.d; if (q[4] == 'geela' && ar > 6.5) p += (ar - 6.5) * 2.5; if (q[4] == 'puja' && ar > 8) p += (ar - 8) * 1.2;
      if (q[3]) { const v = D[q[3]], lx = r.x / (W / 2), lz = r.z / (DD / 2); p -= (v[0] * (lx * c + lz * s) + v[1] * (-lx * s + lz * c)) * 2.2; }
      if (r.k == 'baithak') p += (z + d - r.z - r.d / 2) * 5; if (r.k == 'puja' && r.z + r.d / 2 > z + d - .1) p += .5;
    }
    if (p < bs) { bs = p; best = o; }
  }
  return [best, bs];
}
/** Doors by the cheapest tree from the entrance; nobody walks through a bathroom or the prayer room. */
function openings(rooms, W, DD, o) {
  const doors = [], wins = [], done = new Set([0]), kind = r => ROOM[r.k]?.[4] || r.kind || 'nij', cost = { hub: 1, kam: 3, nij: 5, puja: 40, geela: 60 };
  const touch = (a, b) => { const ox = Math.min(a.x + a.w / 2, b.x + b.w / 2) - Math.max(a.x - a.w / 2, b.x - b.w / 2), oz = Math.min(a.z + a.d / 2, b.z + b.d / 2) - Math.max(a.z - a.d / 2, b.z - b.d / 2); if (Math.abs(oz) < .02 && ox > .85) return { ax: 'x', x: Math.max(a.x - a.w / 2, b.x - b.w / 2) + (ox > 1.5 ? .7 : ox / 2), z: a.z < b.z ? a.z + a.d / 2 : a.z - a.d / 2, l: ox }; if (Math.abs(ox) < .02 && oz > .85) return { ax: 'z', z: Math.max(a.z - a.d / 2, b.z - b.d / 2) + (oz > 1.5 ? .7 : oz / 2), x: a.x < b.x ? a.x + a.w / 2 : a.x - a.w / 2, l: oz }; };
  while (done.size < rooms.length) { let m = null; for (const i of done) for (let j = 0; j < rooms.length; j++) if (!done.has(j)) { const t = touch(rooms[i], rooms[j]); if (!t) continue; const c = cost[kind(rooms[i])] + (kind(rooms[j]) == 'geela' && kind(rooms[i]) == 'kam' ? 2 : 0); if (!m || c < m.c) m = { c, i, j, t }; } if (!m) break; done.add(m.j); const w = kind(rooms[m.j]) == 'geela' || kind(rooms[m.j]) == 'puja' ? .75 : .95; doors.push({ ...m.t, w: Math.min(w, m.t.l - .1), a: m.i, b: m.j }); }
  const e = o.entry ?? rooms.reduce((b, r, i) => r.z + r.d / 2 > DD / 2 - .05 && (b < 0 || cost[kind(r)] < cost[kind(rooms[b])]) ? i : b, -1);
  if (e >= 0 && !o.open) doors.push({ ax: 'x', x: rooms[e].x + (rooms[e].w > 3.4 ? rooms[e].w * .2 : 0), z: rooms[e].z + rooms[e].d / 2, w: 1.1, main: 1 });
  for (const r of rooms) { const k = kind(r), ww = k == 'geela' ? .55 : k == 'puja' ? .5 : Math.min(1.25, r.w * .4), front = r.z + r.d / 2 > DD / 2 - .05 && !o.open, md = doors.find(d => d.main); if (r.k == 'angan' || r.k == 'chhat' || r.k == 'parchhi') continue;
    if (front || (o.front != null && Math.abs(r.z + r.d / 2 - o.front) < .05)) { let x = r.x; if (md && Math.abs(md.x - x) < (md.w + ww) / 2 + .3 && Math.abs(md.z - r.z - r.d / 2) < .1) x = md.x - r.x > 0 ? r.x - r.w * .25 : r.x + r.w * .25; if (r.w > 1.1) wins.push({ ax: 'x', x, z: r.z + r.d / 2, w: Math.min(ww, r.w * .45), s: 1, vent: k == 'geela' }); }
    if (r.z - r.d / 2 < -DD / 2 + .05) wins.push({ ax: 'x', x: r.x, z: -DD / 2, w: ww, s: -1, vent: k == 'geela' });
    if (o.side) for (const s of [-1, 1]) if (Math.abs(r.x + s * r.w / 2 - s * W / 2) < .05 && r.d > 1.4) wins.push({ ax: 'z', z: r.z, x: s * W / 2, w: Math.min(ww, r.d * .4), s, vent: k == 'geela' }); }
  return { rooms, doors, wins };
}
const cache = new Map();
export function plan(b) {
  const key = b.id + b.floors; if (cache.has(key)) return cache.get(key);
  const R = rng(b.seed || 1), { w, d, rot } = b, X = -w / 2, Z = -d / 2, side = b.plotW - w > 1.2, F = [];
  if (b.kind == 'shop') { const sd = d * .55, r = [{ k: 'dukan', x: 0, z: d / 2 - sd / 2, w, d: sd }, ...search(PROG.dukanpeechhe, X, Z, w, d - sd, rot, R, 40, w, d)[0]]; F.push({ ...openings(r, w, d, { entry: 0, open: 1 }), shopD: sd }); if (b.floors > 1) F.push(openings(search(PROG.dukanupar, X, Z, w, d, rot, R, 90, w, d)[0], w, d, { entry: -1 })); }
  else if (b.type == 'angan') {
    const fd = 3.1, bd = 3, ad = d - fd - bd, vd = 0, aw = Math.max(2.6, w * .42); let best, bs = 1e9; const keys = PROG.angan;
    for (let i = 0; i < 90; i++) { const q = shuffle(keys.slice(1), R), o = []; let p = 0; const A = q.slice(0, 1), B = q.slice(1, 4), L = q.slice(4, 6), E = q.slice(6); for (const [l, x, z, ww, dd] of [[['baithak', ...A], X, d / 2 - fd, w, fd], [B, X, Z, w, bd], [L, X, Z + bd, (w - aw) / 2, ad], [E, w / 2 - (w - aw) / 2, Z + bd, (w - aw) / 2, ad]]) if (l.length) { const [r, s] = search(l, x, z, ww, dd, rot, R, 5, w, d); o.push(...r); p += s; } if (p < bs) { bs = p; best = o; } }
    F.push(openings([{ k: 'angan', x: 0, z: Z + bd + ad / 2, w: aw, d: ad }, ...best], w, d, { side })); F[0].rooms.court = 1;
  } else {
    const vd = b.type == 'parchhi' ? 2 : 1.5, keys = b.type == 'pakka' && w * d < 88 ? PROG.pakka.filter(k => k != 'seedhi') : PROG[b.type], r = [{ k: 'parchhi', x: 0, z: d / 2 - vd / 2, w, d: vd }, ...search(keys, X, Z, w, d - vd, rot, R, 110, w, d)[0]]; F.push({ ...openings(r, w, d, { side, entry: 0, open: 1, front: d / 2 - vd }), vd });
    if (b.floors > 1) F.push(openings(search(PROG.upar, X, Z, w, d, rot, R, 90, w, d)[0], w, d, { entry: -1, side }));
  }
  for (let i = 2; i < b.floors; i++) F.push(F[1]);
  cache.set(key, F); return F;
}
export function civicPlan(k) {
  if (cache.has(k)) return cache.get(k); const [w, d, n] = BLOCK[k], c = k == 'mall' ? 10 : 2.4, rd = (d - c) / 2, L = CIV[k].map(s => { const [n, f] = s.split('*'); return { n, f: +(f || 1) }; }), rooms = [{ n: k == 'mall' ? 'मध्य प्रांगण' : 'गलियारा', kind: 'hub', x: 0, z: 0, w, d: c }];
  const rows = [[], []]; let s = [0, 0]; for (const r of [...L].sort((a, b) => b.f - a.f)) { const i = s[0] <= s[1] ? 0 : 1; rows[i].push(r); s[i] += r.f; }
  rows.forEach((row, i) => { let x = -w / 2; row.sort((a, b) => a.n.localeCompare(b.n)); if (!i) row.splice(Math.floor(row.length / 2), 0, { n: 'प्रवेश', f: .5, kind: 'hub' }); const t = row.reduce((a, r) => a + r.f, 0); for (const r of row) { const rw = w * r.f / t; rooms.push({ n: r.n, kind: r.kind || (r.n[0] == 'श' && r.n[1] == 'ौ' ? 'geela' : 'nij'), x: x + rw / 2, z: i ? -(c + rd) / 2 : (c + rd) / 2, w: rw, d: rd }); x += rw; } });
  const F = Array(n).fill(openings(rooms, w, d, { side: 1, entry: rooms.findIndex(r => r.n == 'प्रवेश') })); F.civic = 1; cache.set(k, F); return F;
}
export const roomName = r => r.n || ROOM[r.k][0];

// ---------- Temple, from Brihat Samhita ch. 56 (Prasada-lakshana) ----------
export function mandirMaap(B = 8) { return { B, H: 2 * B, kati: 2 * B / 3, garbha: B / 2, deewar: B / 4, dwarW: B / 8, dwarH: B / 4, pad: 8 }; }
// One face of the five-projection (pancharatha) wall, as [along, out] in half-breadths.
const FACE = [[-1, 1], [-.64, 1], [-.64, 1.06], [-.32, 1.06], [-.32, 1.13], [.32, 1.13], [.32, 1.06], [.64, 1.06], [.64, 1]];
export const ratha = a => [0, 1, 2, 3].flatMap(k => FACE.map(([u, v]) => { const c = [1, 0, -1, 0][k], s = [0, 1, 0, -1][k]; return [(u * c + v * s) * a, (-u * s + v * c) * a]; }));
export const shikhar = t => 1 - .47 * Math.pow(t, 2.15); // latina curve; workshop convention, not from the text

// Runs the WebAssembly light solver away from the page: fills the voxel town, then sends better and better probe grids.
let ex, mem, job = 0, S;
const VX = 384, VY = 18;
onmessage = async ({ data: m }) => {
  if (m.wasm) { const { instance } = await WebAssembly.instantiate(m.wasm, {}); ex = instance.exports; mem = ex.memory.buffer; fill(m); postMessage({ ready: 1 }); return; }
  if (m.sun) { S = m; run(++job); }
};
function fill({ boxes, pal, ground, trees }) {
  const v = new Uint8Array(mem, ex.vx(), VX * VY * VX), P = new Float32Array(mem, ex.palette(), 256 * 8); v.fill(0); pal.forEach((c, i) => P.set(c, i * 8)); v.set(ground, 0);
  for (const [cx, cz, r, w, d, y0, y1, p] of boxes) { const c = Math.cos(r), s = Math.sin(r), R = Math.hypot(w, d) / 2, a = Math.max(0, Math.floor((cx - R + 384) / 2)), b = Math.min(VX - 1, Math.ceil((cx + R + 384) / 2)), e = Math.max(0, Math.floor((cz - R + 384) / 2)), f = Math.min(VX - 1, Math.ceil((cz + R + 384) / 2)), u = Math.max(1, Math.round(y0 / 2) + 1), t = Math.min(VY - 1, Math.max(u, Math.round(y1 / 2)));
    const hw = Math.max(w / 2, 1.05), hd = Math.max(d / 2, 1.05); for (let z = e; z <= f; z++) for (let x = a; x <= b; x++) { const X = x * 2 + 1 - 384 - cx, Z = z * 2 + 1 - 384 - cz; if (Math.abs(X * c - Z * s) > hw || Math.abs(X * s + Z * c) > hd) continue; for (let y = u; y <= t; y++) v[(y * VX + z) * VX + x] = p; } }
  for (const [x, z, y, r, p] of trees) { const R = Math.ceil(r / 2), X = (x + 384) / 2, Z = (z + 384) / 2, Y = y / 2 + 1; for (let k = -R; k <= R; k++) for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) { const a = Math.floor(X + i), b = Math.floor(Y + j), c = Math.floor(Z + k); if (a < 0 || c < 0 || a >= VX || c >= VX || b < 2 || b >= VY || (a * 7 + b * 13 + c * 5) % 5 > 2) continue; if (Math.hypot(a + .5 - X, (b + .5 - Y) * 1.25, c + .5 - Z) * 2 > r) continue; const q = (b * VX + c) * VX + a; if (!v[q]) v[q] = p; } }
}
const rest = () => new Promise(r => setTimeout(r, 0));
async function run(id) {
  const p = new Float32Array(mem, ex.param(), 32), L = new Float32Array(mem, ex.lampBuf(), 1024 * 8); p.set(S.sun); L.set(S.lamps); const t0 = performance.now(); ex.direct(S.lamps.length / 8);
  if (id != job) return; for (let k = 0; k < S.passes; k++) { for (let z = 0; z < 192; z += 12) { ex.pass(z, z + 12, k ? 32 : 14); await rest(); if (id != job) return; } ex.resolve();
    const a = new Uint16Array(mem, ex.o0(), 192 * 192 * 8 * 4).slice(), b = new Uint8Array(mem, ex.o1(), 192 * 192 * 8 * 4).slice(), c = k ? null : new Uint8Array(mem, ex.osun(), 384 * 384 * 16).slice(); postMessage({ a, b, c, pass: k + 1, ms: performance.now() - t0 }, c ? [a.buffer, b.buffer, c.buffer] : [a.buffer, b.buffer]); }
}

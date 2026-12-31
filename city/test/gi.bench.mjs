import fs from 'node:fs';
const { instance: { exports: e } } = await WebAssembly.instantiate(fs.readFileSync(new URL('../src/gi.wasm', import.meta.url)));
const V = 384, m = e.memory.buffer, v = new Uint8Array(m, e.vx(), V * V * 18), p = new Float32Array(m, e.palette(), 2048), q = new Float32Array(m, e.param(), 32);
let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647, now = () => performance.now();
v.fill(1, 0, V * V); for (let i = 0; i < 650; i++) { const x = 40 + r() * 300 | 0, z = 40 + r() * 300 | 0, h = 2 + r() * 3 | 0; for (let y = 1; y <= h; y++) for (let a = 0; a < 5; a++) for (let b = 0; b < 6; b++) v[(y * V + z + b) * V + x + a] = 2; }
p.set([.25, .2, .15], 8); p.set([.7, .6, .5], 16); q.set([.5, .7, .51, 8, 7, 5.5, .5, .8, 1.4, .9, .9, .9, .15, .18, .08, .5, .4, .3]);
console.log('memory', m.byteLength / 1048576, 'MB'); let t = now(); e.direct(0); console.log('direct', now() - t | 0, 'ms');
const o = new Uint16Array(m, e.o0(), 4 * 192 * 192 * 8), h = x => (x >> 10 ? 2 ** ((x >> 10) - 15) * (1 + (x & 1023) / 1024) : 0);
for (let k = 0; k < 4; k++) { t = now(); e.pass(0, 192, 32); e.resolve(); const i = (96 * 192 + 96) * 4; console.log('pass', k + 1, now() - t | 0, 'ms, probe', [...o.slice(i, i + 3)].map(x => h(x).toFixed(3)).join(' ')); }
// Furnace check: white sky, no sun, empty land. Upward-facing light must equal the sky, so colour stays near .5 x sky + ground.

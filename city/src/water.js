// Water network on EPANET 2.2 (US EPA engine, compiled to WebAssembly by epanet-js).
import { Project, Workspace } from 'epanet-js';
import { CFG } from './town.js';
export const SIZES = [100, 150, 200, 250, 300], MIN_P = 12; // 12 m: enough for a two-storey house

export async function engine() { const ws = new Workspace(); await ws.loadModule(); return ws; }

/** Junctions with no open path to the tank. */
export function cutOff(T, closed) {
  const w = T.net.water, seen = new Set([w.tank]), st = [w.tank], adj = {}; for (const p of w.pipes) if (!closed?.has(p.e)) { (adj[p.a] ||= []).push(p.b); (adj[p.b] ||= []).push(p.a); }
  while (st.length) for (const j of adj[st.pop()] || []) if (!seen.has(j)) { seen.add(j); st.push(j); } return new Set(w.nodes.map(n => n.i).filter(i => !seen.has(i)));
}
export function inp(T, closed = new Set(), mult = CFG.peak) {
  const w = T.net.water, head = w.floor + w.staging + 1.5, dry = cutOff(T, closed), L = ['[JUNCTIONS]'];
  for (const n of w.nodes) if (n.i != w.tank) L.push(`N${n.i} ${T.nodes[n.i].y.toFixed(3)} ${(dry.has(n.i) ? 0 : n.lps).toFixed(5)}`);
  L.push('[RESERVOIRS]', `N${w.tank} ${head.toFixed(3)}`, '[PIPES]');
  for (const p of w.pipes) L.push(`P${p.e} N${p.a} N${p.b} ${p.len.toFixed(2)} ${p.dia} 130 0.5 ${closed.has(p.e) ? 'Closed' : 'Open'}`);
  L.push('[OPTIONS]', 'Units LPS', 'Headloss H-W', `Demand Multiplier ${mult}`, 'Trials 200', 'Accuracy 0.001', 'Unbalanced Continue 10', '[TIMES]', 'Duration 0', '[REPORT]', 'Status No', 'Summary No', 'Messages No', '[END]');
  return L.join('\n');
}
/** Solve one steady state. Pressures in metres, flows in L/s, velocity in m/s. */
export function solve(ws, T, closed, mult) {
  ws.writeFile('t.inp', inp(T, closed, mult)); const M = new Project(ws); M.open('t.inp', 't.rpt', 't.bin');
  const P = {}, Q = {}; let warn = 0;
  try { M.solveH(); } catch (e) { warn = 1; }
  for (const n of T.net.water.nodes) P[n.i] = M.getNodeValue(M.getNodeIndex('N' + n.i), 11);
  for (const p of T.net.water.pipes) { const i = M.getLinkIndex('P' + p.e); Q[p.e] = { q: M.getLinkValue(i, 8), v: M.getLinkValue(i, 9), h: M.getLinkValue(i, 10) }; }
  M.close(); P[T.net.water.tank] = T.net.water.floor + T.net.water.staging + 1.5 - T.nodes[T.net.water.tank].y;
  const dry = cutOff(T, closed); for (const i of dry) P[i] = 0;
  const js = T.net.water.nodes.filter(n => n.i != T.net.water.tank); return { P, Q, warn, dry: dry.size, min: Math.min(...js.map(n => P[n.i])), low: js.filter(n => P[n.i] < MIN_P).length };
}
/** Raise the pipe that loses the most head until the worst tap has MIN_P at peak hour. */
export function sizePipes(ws, T) {
  let r = solve(ws, T), n = 0;
  while (n < 160 && (r.min < MIN_P || Object.values(r.Q).some(q => q.v > 1.5))) {
    const c = T.net.water.pipes.filter(p => p.dia < 300).sort((a, b) => r.Q[b.e].h - r.Q[a.e].h)[0]; if (!c) break;
    c.dia = SIZES[SIZES.indexOf(c.dia) + 1]; r = solve(ws, T); n++;
  }
  return { ...r, steps: n };
}

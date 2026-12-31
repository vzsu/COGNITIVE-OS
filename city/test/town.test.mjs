import assert from 'node:assert/strict';
import { makeTown, CFG, obbHit } from '../src/town.js';
const T = makeTown(), sum = (a, f) => a.reduce((s, x) => s + f(x), 0);
assert.equal(sum(T.buildings, b => b.hh), CFG.households); assert.equal(sum(T.buildings, b => b.pop || 0), CFG.pop);
assert.ok(Math.abs(Object.values(T.land).reduce((a, b) => a + b) - CFG.areaHa) < .01);
// No two buildings overlap (separating axis test).
let bad = []; for (let i = 0; i < T.buildings.length; i++) for (let j = i + 1; j < T.buildings.length; j++) if (obbHit(T.buildings[i], T.buildings[j])) bad.push([T.buildings[i].id, T.buildings[j].id]);
console.log('buildings', T.buildings.length, 'shops', T.buildings.filter(b => b.kind == 'shop').length, 'empty lots', T.lots.empty || 0, 'overlaps', bad.length, 'trees', T.trees.length, 'fields', T.fields.length);
assert.equal(bad.length, 0);
// Sewer always falls and reaches the outfall; every home has a node on every network.
for (const p of T.net.sewer.pipes) assert.ok(p.up > p.dn && p.slope >= 1 / 451, 'sewer ' + p.e);
assert.ok(T.buildings.every(b => T.net.used.includes(b.node)));
const dep = T.net.sewer.manholes.map(m => m.depth); console.log('manholes', dep.length, 'depth', Math.min(...dep).toFixed(2), Math.max(...dep).toFixed(2));
console.log('water kL/d', (T.net.water.lpd / 1000).toFixed(0), 'tank kL', T.net.water.kl, 'demand kVA', T.net.power.demand.toFixed(0), 'DT', T.net.power.dts.map(d => `${d.kva}(${d.load.toFixed(0)})`).join(' '), 'MVA', T.net.power.sizeMVA, 'poles', T.net.poles.length);
console.log(Object.fromEntries(Object.entries(T.land).map(([k, v]) => [k, +v.toFixed(2)])));
import { engine, solve, sizePipes, MIN_P } from '../src/water.js';
{
  const ws = await engine(), a = solve(ws, T), r = sizePipes(ws, T), dia = {}; T.net.water.pipes.forEach(p => dia[p.dia] = (dia[p.dia] || 0) + Math.round(p.len));
  console.log('EPANET', ws.version, 'all 100 mm: min', a.min.toFixed(1), 'm -> sized: min', r.min.toFixed(1), 'm in', r.steps, 'steps', dia);
  assert.ok(r.min >= MIN_P); const t = T.net.water, inn = t.pipes.filter(p => p.a == t.tank || p.b == t.tank).reduce((s, p) => s + Math.abs(r.Q[p.e].q), 0), use = t.nodes.reduce((s, n) => s + n.lps, 0) * 3;
  assert.ok(Math.abs(inn - use) < .05, `mass balance ${inn} ${use}`);
  const cut = solve(ws, T, new Set([T.edges.find(e => T.nodes[e.a].px == -150 && T.nodes[e.a].pz == 0 && T.nodes[e.b].px == -75).id])); console.log('one main closed: min', cut.min.toFixed(1), 'low nodes', cut.low);
}
import { plan, civicPlan, BLOCK, ROOM } from '../src/plans.js';
{
  const t0 = performance.now(); let small = 0, rooms = 0, cut = 0;
  for (const b of T.buildings) for (const f of plan(b)) { const a = sum(f.rooms, r => r.w * r.d); assert.ok(Math.abs(a - b.w * b.d) < .05, b.id + ' area'); rooms += f.rooms.length; for (const r of f.rooms) if (Math.min(r.w, r.d) < ROOM[r.k][2] * .8) small++; if (f == plan(b)[0] && f.doors.filter(d => !d.main).length < f.rooms.length - 1) cut++; }
  for (const k in BLOCK) assert.ok(civicPlan(k)[0].doors.length >= civicPlan(k)[0].rooms.length - 1, k);
  console.log('plans', T.buildings.length, 'rooms', rooms, 'tight rooms', small, 'unreachable', cut, (performance.now() - t0 | 0) + ' ms');
}

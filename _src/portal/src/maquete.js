// Maquete de uma sala → peças do mapa de luz. A descrição da sala (que o Claude tira das fotos) é em metros:
// { nome, altura, espessura, cantos: [[x, y], …], aberta: [índices de paredes que não existem],
//   aberturas: [{ parede, tipo: 'janela' | 'porta' | 'vao', a, largura, base, altura }],
//   moveis: [{ tipo, nome, x, y, rot, largura, fundo, altura, base, cor, material }], cor, material, chao, corChao } — materiais: os de MATS em setgeo.js
// Os cantos são os interiores, seguidos à volta da sala; a parede i vai do canto i ao seguinte; "a" é a distância do
// canto i ao centro do vão. x cresce para a direita e y para baixo na planta.
import { PIECE_H, OPENING } from './setgeo.js';

const r2 = (v) => Math.round(v * 1000) / 1000;
const deg = (a) => (a * 180) / Math.PI;
const fin = (v) => typeof v === 'number' && Number.isFinite(v);
export const area = (c) => c.reduce((s, p, i) => { const q = c[(i + 1) % c.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) / 2;

export function checkRoom(s) {
  const e = [], c = s?.cantos;
  if (!Array.isArray(c) || c.length < 3 || c.length > 40 || !c.every((p) => Array.isArray(p) && fin(p[0]) && fin(p[1]))) return ['Faltam os cantos da sala (3 a 40 pontos [x, y] em metros).'];
  if (Math.abs(area(c)) < 0.5) e.push('Os cantos não fecham uma sala (área quase nula).');
  if (!(s.altura >= 1.8 && s.altura <= 20)) e.push('A altura da sala tem de estar entre 1,8 e 20 m.');
  (s.aberturas || []).forEach((o, i) => {
    const n = `Abertura ${i + 1}`; const p = c[o.parede], q = c[(o.parede + 1) % c.length];
    if (!p || !OPENING.includes(o.tipo) || !(o.largura > 0) || !(o.altura > 0) || !fin(o.a)) { e.push(`${n}: falta a parede, o tipo ou as medidas.`); return; }
    const L = Math.hypot(q[0] - p[0], q[1] - p[1]);
    if (o.a - o.largura / 2 < -0.02 || o.a + o.largura / 2 > L + 0.02) e.push(`${n}: não cabe na parede ${o.parede} (${L.toFixed(2)} m).`);
    if ((o.base || 0) + o.altura > s.altura + 0.02) e.push(`${n}: passa do teto.`);
  });
  (s.moveis || []).forEach((m, i) => { if (!fin(m.x) || !fin(m.y) || !(m.largura > 0) || !(m.fundo > 0)) e.push(`Móvel ${i + 1} (${m.nome || m.tipo || '?'}): faltam posição ou medidas.`); });
  return e;
}

export function roomItems(s, { id = (i) => `mq${i}`, at = [0, 0] } = {}) {
  const err = checkRoom(s); if (err.length) throw new Error(err.join(' '));
  const c = s.cantos, n = c.length, th = s.espessura || 0.12, sg = area(c) > 0 ? 1 : -1; const open = new Set(s.aberta || []);
  let k = 0; const out = []; const add = (o) => out.push({ id: id(k++), kind: 'set', ...o, x: r2(o.x + at[0]), y: r2(o.y + at[1]), rot: Math.round(o.rot * 100) / 100, w: r2(o.w), h: r2(o.h), mq: true });
  const wall = (i) => { const p = c[i], q = c[(i + 1) % n], L = Math.hypot(q[0] - p[0], q[1] - p[1]); const u = [(q[0] - p[0]) / L, (q[1] - p[1]) / L]; return { p, u, L, out: [u[1] * sg, -u[0] * sg] }; };
  // num canto que sai para fora da sala, a parede cresce a espessura para o canto ficar fechado
  const convex = (i) => { const a = wall((i - 1 + n) % n).u, b = wall(i).u; return (a[0] * b[1] - a[1] * b[0]) * sg > 0.05; };
  const first = c.findIndex((_, i) => !open.has(i));
  for (let i = 0; i < n; i++) {
    if (open.has(i)) continue;
    const { p, u, L, out: o } = wall(i); const e0 = convex(i) ? th : 0, e1 = convex((i + 1) % n) ? th : 0; const m = (L + e1 - e0) / 2;
    add({ piece: 'parede', x: p[0] + u[0] * m + (o[0] * th) / 2, y: p[1] + u[1] * m + (o[1] * th) / 2, rot: deg(Math.atan2(u[1], u[0])), w: L + e0 + e1, h: th, ht: s.altura, ...(s.cor ? { col: s.cor } : {}), ...(s.material ? { mat: s.material } : {}), ...(i === first && /^#[0-9a-f]{6}$/i.test(s.teto || '') ? { teto: s.teto } : {}), ...(i === first && s.chao ? { chao: s.chao, ...(s.corChao ? { chaoCol: s.corChao } : {}) } : {}) });
  }
  for (const a of s.aberturas || []) {
    const { p, u, out: o } = wall(a.parede);
    add({ piece: a.tipo, x: p[0] + u[0] * a.a + (o[0] * th) / 2, y: p[1] + u[1] * a.a + (o[1] * th) / 2, rot: deg(Math.atan2(u[1], u[0])), w: a.largura, h: th, ht: r2(a.altura), base: r2(a.base || 0), ...(a.cor ? { col: a.cor } : {}), ...(a.material ? { mat: a.material } : {}) });
  }
  for (const m of s.moveis || []) {
    const piece = PIECE_H[m.tipo] && !OPENING.includes(m.tipo) ? m.tipo : 'movel';
    add({ piece, x: m.x, y: m.y, rot: m.rot || 0, w: m.largura, h: m.fundo, ht: r2(m.altura || PIECE_H[piece]), base: r2(m.base || 0), ...(m.nome ? { name: String(m.nome).slice(0, 60) } : {}), ...((q) => (Array.isArray(q) && q.length ? { parts: q, pd: [r2(m.largura), r2(m.fundo), r2(m.altura || PIECE_H[piece])] } : {}))(m.partes || s.modelos?.[m.modelo]), ...(m.cor ? { col: m.cor } : {}), ...(m.material ? { mat: m.material } : {}) });
  }
  // luzes da casa: as que já lá estão acesas (candeeiros, focos), pelos lúmenes de cada lâmpada
  (s.luzes || []).forEach((l) => out.push({ id: id(k++), kind: 'light', name: String(l.nome || 'Luz da casa').slice(0, 60), x: r2(l.x + at[0]), y: r2(l.y + at[1]), rot: 90, height: r2(l.z), tilt: 0, intensity: 100, cct: Math.round(l.kelvin || 2900), lm: Math.round(l.lumens || 450), mq: true }));
  return out;
}

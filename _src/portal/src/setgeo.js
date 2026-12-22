// Altura das peças de décor do mapa de luz (partilhado pela planta, vista da câmara, 3D e fotometria).
// Cada peça pode ter medidas próprias — ht (altura), base (distância ao chão), col (cor) e name — e, se não tiver,
// usa as do tipo. É o que permite pôr no mapa uma sala real (ver maquete.js).
export const PIECE_H = { parede: 2.6, porta: 2.1, vao: 2.1, janela: 1.4, mesa: 0.75, sofa: 0.85, cama: 0.55, cadeira: 0.9, balcao: 1.05, armario: 2, estante: 1.8, tapete: 0.02, movel: 0.8, carro: 1.45, barco: 1.2 };
const PIECE_Z = { janela: 0.75 };
const num = (v, d) => (v === '' || v == null || !Number.isFinite(+v) ? d : +v);
export const OPENING = ['janela', 'porta', 'vao'];
export function setZ(it) {
  const z0 = Math.max(0, num(it.base, PIECE_Z[it.piece] ?? 0));
  return [z0, z0 + Math.max(0.01, num(it.ht, PIECE_H[it.piece] ?? 1))];
}
export const setCol = (it) => (/^#[0-9a-f]{6}$/i.test(it.col || '') ? it.col : null);
export function setModel(q) {
  const [z0, z1] = setZ(q);
  return { id: q.id, piece: q.piece, x: q.x, y: q.y, rot: q.rot || 0, w: +q.w || 1, d: +q.h || 0.2, z0, z1, col: setCol(q), ...(MATS[q.mat] ? { mat: q.mat } : {}), ...(MATS[q.chao] ? { chao: q.chao, chaoCol: /^#[0-9a-f]{6}$/i.test(q.chaoCol || '') ? q.chaoCol : null } : {}) };
}
export const roomH = (sets) => Math.max(0, ...sets.filter((q) => q.piece === 'parede').map((q) => q.z1)) || 2.6;
// Materiais (o desenho de cada um está em materials3d.js): nome, cor de origem, rugosidade, metal
export const MATS = {
  tinta: { l: 'Tinta', col: '#d9d4c8', r: 0.92 }, lacado: { l: 'Lacado', col: '#eceae4', r: 0.32 }, madeira: { l: 'Madeira', col: '#b98a57', r: 0.55 }, soalho: { l: 'Soalho', col: '#a8753f', r: 0.5 },
  azulejo: { l: 'Azulejo metro', col: '#efebe2', r: 0.16 }, ceramica: { l: 'Tijoleira / mosaico', col: '#8a4a30', r: 0.42 }, tijolo: { l: 'Tijolo à vista', col: '#a5583c', r: 0.9 }, betao: { l: 'Betão', col: '#9a9a97', r: 0.88 }, pedra: { l: 'Pedra / mármore', col: '#e9e6e0', r: 0.22 },
  tecido: { l: 'Tecido', col: '#8d8578', r: 1 }, metal: { l: 'Metal / inox', col: '#b9b9b6', r: 0.34, m: 0.75 }, plastico: { l: 'Plástico', col: '#2a2a2c', r: 0.48 }, vidro: { l: 'Vidro preto / lacado', col: '#131315', r: 0.08 },
};
export const FLOORS = ['ceramica', 'soalho', 'madeira', 'betao', 'pedra', 'tecido', 'tinta'];
// Contorno interior da sala, a partir das paredes seguidas umas às outras; null se não fecharem
export function floorPoly(sets) {
  const W = sets.filter((s) => s.piece === 'parede').map((s) => { const a = ((s.rot || 0) * Math.PI) / 180, c = Math.cos(a), n = Math.sin(a), l = s.w / 2; return { p: [s.x - c * l, s.y - n * l], q: [s.x + c * l, s.y + n * l], u: [c, n], s }; });
  if (W.length < 3 || W.length > 60) return null;
  const D = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]); const left = W.slice(1), seq = [W[0]]; let end = W[0].q;
  while (left.length) { let b = null; left.forEach((w, i) => { for (const r of [0, 1]) { const d = D(end, r ? w.q : w.p); if (!b || d < b.d) b = { d, i, r }; } }); if (b.d > 0.7) return null; const w = left.splice(b.i, 1)[0]; seq.push(w); end = b.r ? w.p : w.q; }
  if (D(end, W[0].p) > 0.7) return null;
  const pts = seq.map((a, i) => { const b = seq[(i + 1) % seq.length]; const k = a.u[0] * b.u[1] - a.u[1] * b.u[0]; if (Math.abs(k) < 0.05) return [(a.q[0] + b.p[0]) / 2, (a.q[1] + b.p[1]) / 2]; const t = ((b.s.x - a.s.x) * b.u[1] - (b.s.y - a.s.y) * b.u[0]) / k; return [a.s.x + a.u[0] * t, a.s.y + a.u[1] * t]; });
  return pts;
}
export const inPoly = (P, x, y) => { let r = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [a, b] = P[i], [c, d] = P[j]; if (b > y !== d > y && x < a + ((y - b) * (c - a)) / (d - b)) r = !r; } return r; };

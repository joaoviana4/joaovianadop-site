// Fotometria do mapa de luz: quanta luz chega a cada sítio (lux), que diafragma isso pede e se uma fonte em campo queima.
// · Cada luz tem uma intensidade no eixo (candelas = lux a 1 m). Para aparelhos comuns vem da ficha técnica (o valor
//   a 3 m × 9, mais fiel às distâncias de rodagem do que o de 1 m); para os outros é estimada pelo consumo e pelo tipo.
//   Na ficha do equipamento dá para escrever o valor certo ("Lux a 1 m").
// · O feixe cai do eixo para fora como cosⁿ (metade da luz no ângulo do feixe) e a luz cai com o quadrado da distância.
// · Modificadores, difusão e gelatinas tiram luz; bandeiras, frames com tela e paredes cortam ou filtram pelo caminho;
//   rebatedores devolvem luz (superfície difusa: ρ·E/π por m²).
// · Exposição pela fórmula da ASC (fc = 25·T²/(ISO·t)): lux = 269·T²/(ISO·t), mais o ND da câmara.
// Tudo aproximado — serve para planear e comparar, não substitui o fotómetro no décor.

import { setZ, clothOf } from './setgeo.js';
import { modImpact, fresnelStops, fab, SURF, fixtureFocus, focusCd, spotAngle } from './modifiers.js';

const rad = (d) => (d * Math.PI) / 180;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const FACE_H = 1.6; // altura da cara (m)
const ASC = 269;
const MIN_R = 0.3;
const BLOCKS = new Set(['parede', 'porta', 'janela', 'vao', 'armario', 'estante']); // o que faz sombra na conta da luz
export const WIN_Z = [0.75, 2.15]; // vão das janelas: peitoril e padieira (m)

// ficha técnica: [marca e modelo, lux a 1 m com a ótica de origem, feixe dessa ótica]
const SHEET = [
  ['aputure storm 700x', 168000, 35], ['aputure storm 400x', 45800, 35], ['aputure storm 80c', 17500, 35],
  ['aputure ls 600d pro', 76500, 55], ['aputure ls 600d', 76500, 55], ['aputure ls 600x pro', 50500, 55], ['aputure ls 300x', 15300, 55],
  ['nanlite forza 150b', 21000, 55], ['nanlite forza 150', 25400, 55],
  ['arri skypanel s60-c', 11100, 105], ['arri 650 plus fresnel', 10750, 54], ['arri 300 plus fresnel', 4500, 55], ['arri 150 fresnel', 1500, 44],
];
const norm = (s) => String(s || '').toLowerCase().replace(/\s+/g, ' ').trim();
export function sheetOf(g) {
  if (!g) return null;
  const key = ` ${norm(`${g.brand || ''} ${g.name || ''}`)} `;
  return SHEET.find(([k]) => key.includes(` ${k} `)) || null;
}
// candelas por watt de consumo, com a ótica de origem, quando não há ficha
const PER_W = { 'COB / LED pontual': { day: 110, bicolor: 75, rgb: 65, tungsten: 75 }, Fresnel: { tungsten: 17, day: 50, bicolor: 45, rgb: 45 }, HMI: 50, 'Painel LED': 25, Softlight: 10, 'Tubo LED': 10, 'Prático': 6, 'Tungsténio': 20 };
const REF_BEAM = { 'COB / LED pontual': 55, Fresnel: 45, HMI: 50, 'Tungsténio': 60 };
const perW = (s) => { const v = PER_W[s.type]; if (v == null) return 30; return typeof v === 'number' ? v : v[s.color] || v.day; };
// luz de origem do aparelho: { cd, beam, from: 'ficha' | 'estimado' }
export function native(g, s = g?.specs || {}) {
  if (+s.lux1m > 0) return { cd: +s.lux1m, beam: +s.beam || 50, from: 'ficha' };
  const sh = sheetOf(g); if (sh) return { cd: sh[1], beam: sh[2], from: 'ficha' };
  const beam = +s.beam || 50, ref = REF_BEAM[s.type];
  const focus = ref ? clamp(Math.pow(ref / beam, 1.1), 0.3, 8) : 1;
  return { cd: (+s.watts || 150) * perW(s) * focus, beam, from: 'estimado' };
}
// expoente do feixe: cosⁿ(metade do feixe) = ½. 0 = igual para todos os lados (lanterna, lâmpada nua)
export const nOf = (beam) => (beam >= 300 ? 0 : beam >= 170 ? 0.4 : Math.log(0.5) / Math.log(Math.cos(rad(Math.min(beam, 169) / 2))));

// o que as gelatinas de cor tiram à luz (transmissão)
const GEL_T = { 'Full CTO': 0.63, '3/4 CTO': 0.7, '1/2 CTO': 0.8, '1/4 CTO': 0.89, '1/8 CTO': 0.94, 'Full CTB': 0.36, '1/2 CTB': 0.6, '1/4 CTB': 0.8, '1/8 CTB': 0.9, 'Plus Green': 0.9, 'Minus Green': 0.85 };
// área que brilha (m²): para a luminância de uma fonte em campo e para não exagerar ao pé de fontes grandes
const AREA = { 'COB / LED pontual': 0.03, Fresnel: 0.03, HMI: 0.05, 'Tungsténio': 0.03, 'Painel LED': 0.2, Softlight: 0.5, 'Prático': 0.01 };

// ---------- a cena: fontes, obstáculos e rebatedores ----------
// info(it) → { g, s, mod, beam, level } (lightInfo do mapa)
export function buildScene(items, { info, G }) {
  const src = [], occ = [], bounces = [];
  for (const it of items) {
    const r = rad(it.rot || 0), c = Math.cos(r), sn = Math.sin(r);
    if (it.off) continue; // desligada nas camadas
    if (it.kind === 'light') {
      // aparelho → modificador (modifiers.js) → acessório (grelha, snoot, abas) → difusão na luz → gelatina → intensidade
      const L = info(it); const s = L.s || {}; const nat = native(L.g, s);
      const m = modImpact(L.mod), acc = modImpact(L.acc);
      const cd55 = nat.cd * Math.min(1, Math.pow(nat.beam / 55, 1.1)); // o mesmo fluxo num refletor de 55°
      const F = fixtureFocus(L.g); // spot/flood do próprio aparelho
      let I = F && !m ? focusCd(F, nat, spotAngle(it, F, nat.beam)) : nat.cd, area = s.type === 'Tubo LED' ? (+s.length_m || 1.2) * 0.04 : AREA[s.type] || 0.05;
      let shape = s.type === 'Tubo LED' ? { w: +s.length_m || 1.2, h: 0.04 } : s.type === 'Painel LED' ? { w: 0.65, h: 0.3 } : s.type === 'Softlight' ? { w: 1.2, h: 0.4 } : { w: 0.18, h: 0.18, circ: true };
      if (m) {
        if (m.kind === 'fresnel') I = nat.cd * 2 ** fresnelStops(m, spotAngle(it, m, 25));
        else I = (m.diffusing ? cd55 : nat.cd) * 2 ** m.stops;
        if (m.diffusing) { area = m.round ? Math.PI * (m.w / 2) ** 2 : m.w * m.h; shape = { w: m.w, h: m.h, circ: m.round, sphere: m.kind === 'lantern' }; }
        else { area = Math.max(0.02, Math.PI * (m.w / 2) ** 2); shape = { w: m.w, h: m.w, circ: true }; }
      }
      if (acc) I *= 2 ** acc.stops;
      const df = it.diff && fab(it.diff);
      if (df) { I *= df.T; if (df.d >= 0.5 && area < 0.25) { area = 0.25; shape = { w: 0.5, h: 0.5 }; } }
      I *= (GEL_T[it.gel] ?? 1) * L.level;
      const t = rad(+it.tilt || 0), ct = Math.cos(t);
      src.push({ id: it.id, kind: 'light', ...(it.lm > 0 && !it.gear_id ? { casa: true } : {}), x: it.x, y: it.y, z: it.height == null || it.height === '' ? 2.2 : +it.height, d: [c * ct, sn * ct, Math.sin(t)], I, n: nOf(L.beam), tube: s.type === 'Tubo LED' && !m, axis: [-sn, c, 0], area, cap: area >= 0.15, from: F?.cdS && !m ? 'ficha' : nat.from, shape, cct: L.k || 5600, rgb: s.color === 'rgb' && it.rgb ? it.rgb : null, mod: m?.kind || null, acc: acc?.kind || null, beam: L.beam });
    }
    if (it.kind === 'natural') {
      const lev = clamp(it.intensity == null || it.intensity === '' ? 100 : +it.intensity, 0, 100) / 100;
      if (it.type === 'sol') { const el = rad(it.elev == null || it.elev === '' ? 35 : +it.elev); src.push({ id: it.id, kind: 'sun', indoor: !!it.indoor, E: (+it.lux > 0 ? +it.lux : 100000) * lev, r: [c * Math.cos(el), sn * Math.cos(el), -Math.sin(el)], cct: +it.cct || 5600 }); }
      else if (it.type === 'janela') src.push({ id: it.id, kind: 'light', x: it.x, y: it.y, z: 1.5, d: [c, sn, 0], I: 4000 * lev * 1.96, n: 1, area: 1.96, cap: true, from: 'estimado', shape: { w: 1.4, h: 1.4 }, cct: +it.cct || 6000, window: true });
      else src.push({ id: it.id, kind: 'sky', x: it.x, y: it.y, E: 10000 * lev, cct: +it.cct || 7000 });
    }
    if (it.kind === 'mod') {
      // bandeiras cortam; nets só tiram luz; frames com tela tiram e espalham (a tela vira uma fonte suave do outro lado);
      // rebatedores devolvem a luz do lado de onde vem
      const g = G(it.gear_id); const m = modImpact(g) || { kind: 'frame', w: 1.2, h: 1.2 }; const W = m.w, H = m.h;
      const cloth = it.fabric ?? g?.specs?.fabric ?? '';
      const seg = (t) => occ.push({ id: it.id, type: 'seg', x: it.x, y: it.y, ux: -sn, uy: c, half: W / 2, z0: Math.max(0.2, FACE_H - H / 2), z1: FACE_H + H / 2, t });
      const panel = (kind, extra) => bounces.push({ id: it.id, kind, x: it.x, y: it.y, z: FACE_H, nrm: [c, sn, 0], A: W * H, w: W, h: H, ...extra });
      if (m.kind === 'bounce' || /ultrabounce/i.test(cloth)) { const sf = SURF[cloth] || SURF.Branco; seg(0.05); panel('bounce', { rho: sf[0], tint: sf[1] || null }); }
      else if (m.kind === 'flag' || /negativo|duvetyne/i.test(cloth)) seg(0.02);
      else {
        const f = fab(cloth || (m.kind === 'net' ? 'Single Net' : '')); if (!f) continue;
        seg(f.T * (1 - f.d) + 1e-4);
        if (f.d > 0) panel('frame', { T: f.T * f.d });
      }
    }
    if (it.kind === 'set' && BLOCKS.has(it.piece)) occ.push({ id: it.id, type: 'rect', piece: it.piece, x: it.x, y: it.y, c, s: sn, hw: (+it.w || 1) / 2, hh: (+it.h || 0.2) / 2, zTop: it.piece === 'janela' && it.ht == null ? 2.6 : setZ(it)[1], z: setZ(it), t: it.piece === 'janela' ? 0.85 : it.piece === 'vao' ? 1 : 0 });
  }
  // cortinas: cortam a luz direta e devolvem-na espalhada do outro lado, ponto a ponto (field: lux de cada fonte, de um lado e do outro)
  for (const it of items) {
    if (it.kind !== 'set' || it.off) continue; const f = clothOf(it); if (!f) continue;
    const W = +it.w || 1, D = +it.h || 0.1, a = rad(it.rot || 0) + (W >= D ? 0 : Math.PI / 2), c = Math.cos(a), sn = Math.sin(a), w = Math.max(W, D), [z0, z1] = setZ(it);
    occ.push({ id: it.id, type: 'seg', x: it.x, y: it.y, ux: c, uy: sn, half: w / 2, z0, z1, t: f.T * f.d + 1e-4 });
    bounces.push({ id: it.id, kind: 'cortina', x: it.x, y: it.y, z: (z0 + z1) / 2, nrm: [-sn, c, 0], u: [c, sn], z0, z1, A: w * (z1 - z0), w, h: z1 - z0, dp: Math.min(W, D), T: f.T * (1 - f.d), col: f.col });
  }
  // janelas desenhadas por cima de uma parede: a parede fica com um buraco (vidro do peitoril à padieira) em vez de a tapar
  const openings = [];
  for (const wn of occ.filter((o) => o.piece === 'janela' || o.piece === 'vao')) {
    const wall = occ.find((o) => o.piece === 'parede' && Math.abs(o.c * wn.s - o.s * wn.c) < 0.17 && Math.abs(-(wn.x - o.x) * o.s + (wn.y - o.y) * o.c) < Math.max(0.3, o.hh + wn.hh) && Math.abs((wn.x - o.x) * o.c + (wn.y - o.y) * o.s) < o.hw + 0.05);
    const op = { x: wn.x, y: wn.y, c: wn.c, s: wn.s, half: wn.hw, z0: wn.z[0], z1: wn.z[1], t: wn.t };
    openings.push(op);
    if (wall) { (wall.holes ||= []).push({ u: (wn.x - wall.x) * wall.c + (wn.y - wall.y) * wall.s, half: wn.hw, z0: wn.z[0], z1: wn.z[1], t: wn.t }); wn.merged = true; }
  }
  const scene = { src, occ: occ.filter((o) => !o.merged), bounces, openings };
  // luminância de cada lado de cada rebatedor e frame com tela: o rebatedor devolve a luz para o lado de onde vem (ρ·E/π);
  // a tela deixa sair do outro lado a parte espalhada (T·E/π)
  for (const b of bounces) {
    if (b.kind === 'cortina') {
      const nx = clamp(Math.round(b.w / 0.12), 4, 24), ny = 16, by = new Map(), E = [0, 0], n = nx * ny;
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const u = ((i + 0.5) / nx - 0.5) * b.w, P = { x: b.x + b.u[0] * u, y: b.y + b.u[1] * u, z: b.z0 + ((j + 0.5) / ny) * b.h }; for (const k of [0, 1]) { const sg = k ? -1 : 1, d = direct(scene, P, null, { skip: b.id, near: 0.02, surface: [b.nrm[0] * sg, b.nrm[1] * sg, 0] }); E[k] += d.E / n; for (const p of d.parts) { let v = by.get(p.id); if (!v) by.set(p.id, (v = [new Float32Array(n), new Float32Array(n)])); v[k][j * nx + i] = p.E; } } }
      b.E = E; b.L = [(b.T * E[1]) / Math.PI, (b.T * E[0]) / Math.PI]; Object.defineProperty(b, 'field', { value: { nx, ny, by } }); continue;
    }
    const E = [1, -1].map((sg) => direct(scene, b, null, { skip: b.id, surface: [b.nrm[0] * sg, b.nrm[1] * sg, 0] }).E);
    b.E = E;
    b.L = b.kind === 'bounce' ? [(b.rho * E[0]) / Math.PI, (b.rho * E[1]) / Math.PI] : [(b.T * E[1]) / Math.PI, (b.T * E[0]) / Math.PI];
  }
  return scene;
}

// ---------- obstáculos pelo caminho ----------
function crossRect(o, ax, ay, az, bx, by, bz) {
  const tx = (px, py) => { const dx = px - o.x, dy = py - o.y; return [dx * o.c + dy * o.s, -dx * o.s + dy * o.c]; };
  const [u0, v0] = tx(ax, ay), [u1, v1] = tx(bx, by); const du = u1 - u0, dv = v1 - v0;
  let t0 = 0, t1 = 1;
  for (const [p, q] of [[-du, u0 + o.hw], [du, o.hw - u0], [-dv, v0 + o.hh], [dv, o.hh - v0]]) {
    if (p === 0) { if (q < 0) return -1; continue; }
    const r = q / p; if (p < 0) { if (r > t1) return -1; if (r > t0) t0 = r; } else { if (r < t0) return -1; if (r < t1) t1 = r; }
  }
  const tm = (t0 + t1) / 2; if (az + (bz - az) * tm >= o.zTop) return -1;
  o._u = u0 + du * tm; o._z = az + (bz - az) * tm; return tm;
}
// passa por uma janela (vão vertical)? (para o sol num interior: só entra por janelas)
function crossOpening(op, ax, ay, az, bx, by, bz) {
  const rx = bx - ax, ry = by - ay; const ux = op.c, uy = op.s; const den = rx * uy - ry * ux; if (Math.abs(den) < 1e-9) return false;
  const qx = op.x - ax, qy = op.y - ay, t = (qx * uy - qy * ux) / den, sU = (qx * ry - qy * rx) / den;
  if (t <= 0 || t >= 1 || Math.abs(sU) > op.half) return false;
  const z = az + (bz - az) * t; return z >= op.z0 && z <= op.z1;
}
function crossSeg(o, ax, ay, az, bx, by, bz) {
  const rx = bx - ax, ry = by - ay, den = rx * o.uy - ry * o.ux; if (Math.abs(den) < 1e-9) return -1;
  const qx = o.x - ax, qy = o.y - ay, t = (qx * o.uy - qy * o.ux) / den, s = (qx * ry - qy * rx) / den;
  if (t <= 0 || t >= 1 || Math.abs(s) > o.half) return -1;
  const z = az + (bz - az) * t; return z >= o.z0 && z <= o.z1 ? t : -1;
}
// quanto passa de A para B (1 = tudo). Não conta o que está a menos de 20 cm de A (a luz encostada à parede)
export function passes(scene, ax, ay, az, bx, by, bz, skip, near = 0.2) {
  const len = Math.hypot(bx - ax, by - ay, bz - az) || 1; let k = 1;
  for (const o of scene.occ) {
    if (o.id === skip) continue;
    const t = o.type === 'rect' ? crossRect(o, ax, ay, az, bx, by, bz) : crossSeg(o, ax, ay, az, bx, by, bz);
    if (t > 0 && t * len > near) { const h = o.holes?.find((q) => Math.abs(o._u - q.u) <= q.half && o._z >= q.z0 && o._z <= q.z1); k *= h ? h.t : o.t; if (k < 0.005) return 0; }
  }
  return k;
}

// ---------- luz num ponto ----------
// P = {x, y, z}. f = para onde está virado o fotómetro (vetor unitário, ou null = soma de tudo).
// surface = normal de uma superfície (para rebatedores: conta o cosseno de incidência e só a frente).
function direct(scene, P, f, { skip, surface, near } = {}) {
  const parts = []; let E = 0;
  const add = (id, e, w) => {
    if (!(e > 0)) return;
    let k = 1;
    if (surface) { k = w[0] * surface[0] + w[1] * surface[1] + w[2] * surface[2]; if (k <= 0) return; }
    else if (f) k = (1 + w[0] * f[0] + w[1] * f[1] + w[2] * f[2]) / 2;
    const v = e * k; if (v < 1e-6) return; E += v; parts.push({ id, E: v });
  };
  for (const s of scene.src) {
    if (s.id === skip) continue;
    if (s.kind === 'sun') {
      const w = [-s.r[0], -s.r[1], -s.r[2]];
      let k = passes(scene, P.x, P.y, P.z, P.x + w[0] * 60, P.y + w[1] * 60, P.z + w[2] * 60, skip, near);
      // interior: há teto, o sol só chega por uma janela
      if (k && s.indoor && !(scene.openings || []).some((op) => crossOpening(op, P.x, P.y, P.z, P.x + w[0] * 60, P.y + w[1] * 60, P.z + w[2] * 60))) k = 0;
      add(s.id, s.E * k, w); continue;
    }
    if (s.kind === 'sky') {
      const dx = s.x - P.x, dy = s.y - P.y, dz = 1.2, r = Math.hypot(dx, dy, dz) || 1;
      const k = passes(scene, P.x, P.y, P.z, s.x, s.y, P.z, skip);
      add(s.id, s.E * Math.max(near ? 0 : 0.15, k), [dx / r, dy / r, dz / r]); continue;
    }
    const vx = P.x - s.x, vy = P.y - s.y, vz = P.z - s.z, r = Math.hypot(vx, vy, vz) || 1e-6;
    const u = [vx / r, vy / r, vz / r];
    let I;
    if (s.tube) { const a = u[0] * s.axis[0] + u[1] * s.axis[1]; I = s.I * Math.sqrt(Math.max(0, 1 - a * a)); }
    else if (s.n === 0) I = s.I;
    else { const cth = u[0] * s.d[0] + u[1] * s.d[1] + u[2] * s.d[2]; I = cth > 0 ? s.I * Math.pow(cth, s.n) : 0; }
    if (!(I > 0)) continue;
    let e = I / Math.max(r, MIN_R) ** 2;
    if (s.cap) e = Math.min(e, 0.9 * Math.PI * (s.I / s.area));
    if (e < 1e-4) continue;
    const k = passes(scene, s.x, s.y, s.z, P.x, P.y, P.z, skip); if (!k) continue;
    add(s.id, e * k, [-u[0], -u[1], -u[2]]);
  }
  return { E, parts };
}
export function lightAt(scene, P, f = null) {
  const out = direct(scene, P, f);
  for (const b of scene.bounces) {
    const vx = P.x - b.x, vy = P.y - b.y, vz = P.z - b.z, r = Math.hypot(vx, vy, vz) || 1e-6;
    const cn = (vx * b.nrm[0] + vy * b.nrm[1]) / r; const side = cn >= 0 ? 0 : 1; const L = b.L[side]; const cth = Math.abs(cn);
    if (!(L > 0) || cth < 1e-3) continue;
    let e = Math.min((L * b.A * cth) / Math.max(r, MIN_R) ** 2, 0.9 * Math.PI * L);
    const k = passes(scene, b.x, b.y, b.z, P.x, P.y, P.z, b.id); e *= k;
    if (!(e > 1e-4)) continue;
    const w = [-vx / r, -vy / r, -vz / r];
    const v = f ? (e * (1 + w[0] * f[0] + w[1] * f[1] + w[2] * f[2])) / 2 : e;
    if (v > 1e-6) { out.E += v; out.parts.push({ id: b.id, E: v }); }
  }
  out.parts.sort((a, b) => b.E - a.E);
  return out;
}
// para onde fica virado um fotómetro na cara de alguém, apontado à câmara
export function facing(P, cam, camZ = 1.5) {
  if (!cam) return null; const dx = cam.x - P.x, dy = cam.y - P.y, dz = camZ - P.z, r = Math.hypot(dx, dy, dz);
  return r > 1e-3 ? [dx / r, dy / r, dz / r] : null;
}

// ---------- exposição ----------
export const DEF_EXPO = { iso: 800, fps: 25, shutter: 180, nd: 0, t: 2.8 };
export const T_STOPS = [1, 1.1, 1.3, 1.4, 1.6, 1.8, 2, 2.2, 2.5, 2.8, 3.2, 3.5, 4, 4.5, 5, 5.6, 6.3, 7.1, 8, 9, 10, 11, 13, 14, 16, 18, 20, 22];
export const shutterTime = (ex) => (clamp(+ex.shutter || 180, 1, 360) / 360) / (+ex.fps || 25);
// lux que a cara precisa para ficar no cinzento médio com este diafragma
export const luxFor = (N, ex) => ((ASC * N * N) / ((+ex.iso || 800) * shutterTime(ex))) * 2 ** (+ex.nd || 0);
// diafragma que estes lux pedem
export const stopFor = (E, ex) => Math.sqrt((Math.max(0, E) / 2 ** (+ex.nd || 0)) * (+ex.iso || 800) * shutterTime(ex) / ASC);
const FULL = [0.5, 0.7, 1, 1.4, 2, 2.8, 4, 5.6, 8, 11, 16, 22, 32, 45, 64];
const third = (k) => (k === 1 ? '⅓' : k === 2 ? '⅔' : '');
export function tLabel(N) {
  if (!(N > 0)) return '—';
  const k = Math.round(2 * Math.log2(N) * 3), full = Math.floor(k / 3), i = full + 2;
  if (i < 0) return 'abaixo de T0.5'; if (i >= FULL.length) return 'acima de T64';
  return `T${FULL[i]}${k - full * 3 ? ' ' + third(k - full * 3) : ''}`;
}
export function stopsLabel(x) {
  const k = Math.round(x * 3); if (!k) return '0';
  const a = Math.abs(k), full = Math.floor(a / 3); return `${k > 0 ? '+' : '−'}${full || ''}${third(a % 3)}`;
}
export const fmtLux = (E) => (E >= 100000 ? `${Math.round(E / 1000)} mil` : E >= 10000 ? `${(Math.round(E / 100) / 10).toLocaleString('pt-PT')} mil` : E >= 100 ? Math.round(E / 10) * 10 : E >= 10 ? Math.round(E) : (Math.round(E * 10) / 10).toLocaleString('pt-PT')) + ' lx';
// luminância de uma fonte vista de um sítio (cd/m²) e quantos stops fica acima do cinzento médio
export function sourceSeen(scene, id, from, ex) {
  const s = scene.src.find((x) => x.id === id); if (!s || s.kind !== 'light') return null;
  const vx = from.x - s.x, vy = from.y - s.y, vz = from.z - s.z, r = Math.hypot(vx, vy, vz) || 1;
  const u = [vx / r, vy / r, vz / r]; let I;
  if (s.tube) { const a = u[0] * s.axis[0] + u[1] * s.axis[1]; I = s.I * Math.sqrt(Math.max(0, 1 - a * a)); }
  else if (s.n === 0) I = s.I; else { const c = u[0] * s.d[0] + u[1] * s.d[1] + u[2] * s.d[2]; I = c > 0 ? s.I * Math.pow(c, s.n) : 0; }
  const L = I / s.area; const grey = (0.18 * luxFor(+ex.t || 2.8, ex)) / Math.PI;
  return { L, stops: L > 0 ? Math.log2(L / grey) : -Infinity };
}

// ---------- mapa de calor ----------
// faixas de 1 stop à volta do diafragma de trabalho (0 = a cara fica no cinzento médio)
export const BANDS = [[-4, '#5B3FD0'], [-3, '#3A55E0'], [-2, '#2D8EE8'], [-1, '#2BB9C4'], [0, '#3FC46F'], [1, '#E3D33F'], [2, '#F2993A'], [3, '#E5484D'], [4, '#F4F1E8']];
const RGB = Object.fromEntries(BANDS.map(([k, h]) => [k, [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))]));
export function heatImage(scene, { x0, y0, x1, y1, cells = 9000, cam = null, camZ = 1.5, Ereq }) {
  const area = Math.max(1, (x1 - x0) * (y1 - y0)), cell = Math.max(0.08, Math.sqrt(area / cells));
  const nx = Math.max(2, Math.ceil((x1 - x0) / cell) + 1), ny = Math.max(2, Math.ceil((y1 - y0) / cell) + 1);
  const V = new Float32Array(nx * ny);
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const P = { x: x0 + i * cell, y: y0 + j * cell, z: FACE_H };
    V[j * nx + i] = Math.log2(Math.max(1e-3, lightAt(scene, P, facing(P, cam, camZ)).E) / Ereq);
  }
  const sc = clamp(Math.floor(900 / nx), 2, 8), W = (nx - 1) * sc, H = (ny - 1) * sc;
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d'); const img = ctx.createImageData(W, H); const px = img.data;
  const band = new Int8Array(W * H);
  for (let y = 0; y < H; y++) {
    const gy = y / sc, j = Math.min(ny - 2, Math.floor(gy)), fy = gy - j;
    for (let x = 0; x < W; x++) {
      const gx = x / sc, i = Math.min(nx - 2, Math.floor(gx)), fx = gx - i;
      const a = V[j * nx + i], b = V[j * nx + i + 1], c = V[(j + 1) * nx + i], d = V[(j + 1) * nx + i + 1];
      const v = (a * (1 - fx) + b * fx) * (1 - fy) + (c * (1 - fx) + d * fx) * fy;
      band[y * W + x] = v < -4.5 ? -9 : clamp(Math.round(v), -4, 4);
    }
  }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const k = band[y * W + x], o = (y * W + x) * 4; if (k === -9) continue;
    const edge = (x && band[y * W + x - 1] !== k) || (y && band[(y - 1) * W + x] !== k);
    const [r, g, b] = RGB[k]; const m = edge ? 0.55 : 1;
    px[o] = r * m; px[o + 1] = g * m; px[o + 2] = b * m; px[o + 3] = edge ? 200 : k === 4 ? 175 : 105;
  }
  ctx.putImageData(img, 0, 0);
  return { url: cv.toDataURL('image/png'), x: x0, y: y0, w: (nx - 1) * cell, h: (ny - 1) * cell };
}

// Materiais do 3D do mapa de luz, desenhados por código (sem ficheiros): cada um é uma textura que se repete à escala
// real (metros) e que multiplica a cor da peça. Os nomes estão em setgeo.js (MATS).
import * as THREE from 'three';
import { MATS } from './setgeo.js';

const N = 512;
let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
// ruído suave que se repete sem costura: gx × gy células
function noise(gx, gy) {
  const g = Array.from({ length: gx * gy }, rnd); const s = (t) => t * t * (3 - 2 * t);
  return (x, y) => { const u = (x / N) * gx, v = (y / N) * gy, i = Math.floor(u), j = Math.floor(v), a = s(u - i), b = s(v - j); const q = (m, n) => g[(((n % gy) + gy) % gy) * gx + (((m % gx) + gx) % gx)]; return (q(i, j) * (1 - a) + q(i + 1, j) * a) * (1 - b) + (q(i, j + 1) * (1 - a) + q(i + 1, j + 1) * a) * b; };
}
// grelha de peças (azulejo, tijolo, tábua) com junta: devolve [nº da peça, distância à borda em px]
const cells = (cols, rows, shift) => (x, y) => { const h = N / rows, w = N / cols, r = Math.floor(y / h); const xx = (x + (r % 2 ? shift * w : 0)) % N, c = Math.floor(xx / w); return [r * cols + c, Math.min(xx - c * w, w - (xx - c * w)), Math.min(y - r * h, h - (y - r * h))]; };
const tiled = (cols, rows, shift, j, grout, vary) => { const f = cells(cols, rows, shift), t = Array.from({ length: cols * rows }, () => 1 - rnd() * vary), n = noise(9, 9); return (x, y) => { const [c, dx, dy] = f(x, y); return dx < j[0] || dy < j[1] ? grout : t[c] - n(x, y) * vary * 0.5; }; };
// [largura e altura da textura em metros, desenho (0–1), segue o lado comprido da peça]
const DRAW = {
  madeira: [1.4, 0.5, () => { const a = noise(3, 46), b = noise(5, 150), c = noise(2, 7); return (x, y) => 0.98 - a(x, y) * 0.15 - b(x, y) * 0.07 - c(x, y) * 0.1; }, true],
  soalho: [2.4, 0.72, () => { const f = tiled(2, 6, 0.5, [0.6, 1.2], 0.35, 0.22), a = noise(4, 90); return (x, y) => { const v = f(x, y); return v < 0.4 ? v : v - a(x, y) * 0.18; }; }, true],
  azulejo: [0.4, 0.3, () => tiled(2, 4, 0.5, [2.2, 2.9], 0.66, 0.1)],
  ceramica: [1.98, 1.98, () => tiled(6, 6, 0, [1.4, 1.4], 0.62, 0.14)],
  tijolo: [0.5, 0.32, () => { const f = tiled(2, 4, 0.5, [5, 7], 1, 0.4), n = noise(60, 60); return (x, y) => { const v = f(x, y); return v === 1 ? 0.95 : v * 0.8 - n(x, y) * 0.12; }; }],
  betao: [2, 2, () => { const a = noise(4, 4), b = noise(14, 14), c = noise(120, 120); return (x, y) => 0.98 - a(x, y) * 0.16 - b(x, y) * 0.1 - c(x, y) * 0.08; }],
  pedra: [1.6, 1.6, () => { const a = noise(4, 4), b = noise(10, 10), c = noise(30, 30); return (x, y) => { const v = Math.abs(a(x, y) + b(x, y) * 0.45 - 0.72); return 1 - Math.max(0, 1 - v * 22) * 0.42 - c(x, y) * 0.05; }; }],
  tecido: [0.32, 0.32, () => { const n = noise(18, 18); return (x, y) => 0.9 + 0.05 * Math.sin((x / N) * Math.PI * 128) + 0.05 * Math.sin((y / N) * Math.PI * 128) - n(x, y) * 0.12; }],
};
const tex = new Map();
function texture(id) {
  if (!DRAW[id]) return null; if (tex.has(id)) return tex.get(id);
  seed = 7 + id.length * 131; const f = DRAW[id][2](); const c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'); const im = g.createImageData(N, N);
  for (let y = 0, o = 0; y < N; y++) for (let x = 0; x < N; x++, o += 4) { const v = Math.max(0, Math.min(1, f(x, y))) * 255; im.data[o] = im.data[o + 1] = im.data[o + 2] = v; im.data[o + 3] = 255; }
  g.putImageData(im, 0, 0);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; tex.set(id, t); return t;
}
export function setMaterial(id, col, fallback) {
  const m = MATS[id]; if (!m) { const q = fallback(); if (col) q.color.set(col); return q; }
  return new THREE.MeshStandardMaterial({ color: new THREE.Color(col || m.col), map: texture(id), roughness: m.r, metalness: m.m || 0 });
}
// UV em metros reais, contínuo entre os troços da mesma parede (off = centro do troço)
export function realUV(geo, id, off = [0, 0, 0]) {
  const d = DRAW[id]; if (!d) return geo; const p = geo.attributes.position, n = geo.attributes.normal, uv = geo.attributes.uv; if (!geo.boundingBox) geo.computeBoundingBox(); const s = geo.boundingBox.getSize(new THREE.Vector3());
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i) + off[0], y = p.getY(i) + off[1], z = p.getZ(i) + off[2], ax = Math.abs(n.getX(i)) > 0.5 ? 0 : Math.abs(n.getY(i)) > 0.5 ? 1 : 2;
    let [u, v, lu, lv] = ax === 0 ? [z, y, s.z, s.y] : ax === 1 ? [x, z, s.x, s.z] : [x, y, s.x, s.y]; if (d[3] && lv > lu) [u, v] = [v, u];
    uv.setXY(i, u / d[0], v / d[1]);
  }
  uv.needsUpdate = true; return geo;
}

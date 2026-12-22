// Scan da cara a partir de várias fotos (frente e lados), no próprio browser e sem custos: o MediaPipe Face Mesh dá 468 pontos
// por foto; a mesma leitura feita à pessoa base, na mesma posição, tira os enganos do próprio MediaPipe; a diferença entre as
// duas deforma a cabeça da pessoa (malha do MakeHuman) e as fotos são projetadas na textura da pele, cada zona a partir da
// foto que a vê melhor. O cabelo mede-se nas fotos (cor, comprimento, volume, franja, apanhado) e escolhe-se o modelo mais
// parecido. As fotos não saem do computador; o resultado (deformação e textura) guarda-se só neste browser.
import * as THREE from 'three';
import { clone as cloneSkinned } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { loadMesh, loadImage, dropMesh, limit } from './facephoto.js';

const NP = 468, OVAL = [10, 338, 297, 332, 284, 251, 389, 356, 454, 323, 361, 288, 397, 365, 379, 378, 400, 377, 152, 148, 176, 149, 150, 136, 172, 58, 132, 93, 234, 127, 162, 21, 54, 103, 67, 109];
const KEEP = [70, 63, 105, 66, 107, 55, 65, 52, 53, 46, 300, 293, 334, 296, 336, 285, 295, 282, 283, 276, 2, 98, 327, 97, 326, 1, 4, 129, 358, 33, 133, 159, 145, 263, 362, 386, 374, 130, 359, 23, 253, 27, 257]; // olhos, sobrancelhas, narinas
// à volta de cada olho: movem-se em bloco (uma foto a piscar não fecha os olhos à pessoa)
const EYES = [[33, 7, 163, 144, 145, 153, 154, 155, 133, 173, 157, 158, 159, 160, 161, 246, 130, 25, 110, 24, 23, 22, 26, 112, 243, 190, 56, 28, 27, 29, 30, 247], [263, 249, 390, 373, 374, 380, 381, 382, 362, 398, 384, 385, 386, 387, 388, 466, 359, 255, 339, 254, 253, 252, 256, 341, 463, 414, 286, 258, 257, 259, 260, 467]];
const SKINP = [50, 280, 101, 330, 205, 425, 117, 346, 151, 9, 108, 337, 36, 266]; // bochechas e testa: a cor da pele
// a cor da pele: dos pontos mais claros da testa e das maçãs do rosto, para uma barba ou uma franja não passarem por pele
const skinTone = (c) => { if (!c.length) return null; const l = (v) => 0.3 * v[0] + 0.59 * v[1] + 0.11 * v[2]; const s = [...c].sort((a, b) => l(b) - l(a)); const top = s.filter((v) => l(v) > 0.62 * l(s[Math.min(1, s.length - 1)])); const q = top.length >= 3 ? top : s.slice(0, 3); return [0, 1, 2].map((k) => med(q.map((v) => v[k]))); };
const med = (a) => { const s = [...a].sort((x, y) => x - y); return s.length ? s[s.length >> 1] : 0; };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// ---------- leitura de uma imagem ----------
export async function read(canvas) {
  const go = async () => { const fm = await loadMesh(); return limit(new Promise((res, no) => { fm.reset(); fm.onResults((r) => res(r.multiFaceLandmarks?.[0] || null)); fm.send({ image: canvas }).catch(no); }), 15000, 'parado'); };
  // parou a meio (quase sempre a placa gráfica ocupada com um 3D pesado): fecha-se o 3D da página, começa-se um leitor novo e tenta-se outra vez
  const lm = await go().catch(async () => { dropMesh(); window.dispatchEvent(new CustomEvent('portal-3d-pausa', { detail: true })); await new Promise((r) => setTimeout(r, 600)); return go().catch(() => { dropMesh(); throw new Error('O leitor de caras não respondeu. Fecha outros separadores com 3D aberto, recarrega a página e tenta outra vez.'); }); }); if (!lm) return null;
  const w = canvas.width, h = canvas.height; return lm.slice(0, NP).map((p) => [p.x * w, p.y * h, p.z * w]);
}
const P3 = (q) => [q[0], -q[1], -q[2]]; // direita, cima, para quem vê

// melhor rotação + escala + translação que leva A a B (Horn, com pesos)
export function align(A, B, W) {
  let sw = 0; const a = [0, 0, 0], b = [0, 0, 0]; A.forEach((p, i) => { const w = W[i]; sw += w; for (let k = 0; k < 3; k++) { a[k] += w * p[k]; b[k] += w * B[i][k]; } }); for (let k = 0; k < 3; k++) { a[k] /= sw; b[k] /= sw; }
  const S = [[0, 0, 0], [0, 0, 0], [0, 0, 0]]; let va = 0; A.forEach((p, i) => { const w = W[i]; if (!w) return; for (let r = 0; r < 3; r++) { va += w * (p[r] - a[r]) ** 2; for (let c = 0; c < 3; c++) S[r][c] += w * (p[r] - a[r]) * (B[i][c] - b[c]); } });
  const [[xx, xy, xz], [yx, yy, yz], [zx, zy, zz]] = S; let M = [[xx + yy + zz, yz - zy, zx - xz, xy - yx], [yz - zy, xx - yy - zz, xy + yx, zx + xz], [zx - xz, xy + yx, yy - xx - zz, yz + zy], [xy - yx, zx + xz, yz + zy, zz - xx - yy]];
  const sh = Math.max(...M.map((r) => r.reduce((s, v) => s + Math.abs(v), 0))); M = M.map((r, i) => r.map((v, j) => v + (i === j ? sh : 0))); let q = [1, 0.01, 0.02, 0.03]; for (let i = 0; i < 300; i++) { const n = M.map((r) => r.reduce((s, v, j) => s + v * q[j], 0)); const l = Math.hypot(...n) || 1; q = n.map((v) => v / l); }
  const [w, x, y, z] = q; const R = [[1 - 2 * (y * y + z * z), 2 * (x * y - w * z), 2 * (x * z + w * y)], [2 * (x * y + w * z), 1 - 2 * (x * x + z * z), 2 * (y * z - w * x)], [2 * (x * z - w * y), 2 * (y * z + w * x), 1 - 2 * (x * x + y * y)]];
  let num = 0; A.forEach((p, i) => { const d = R.map((r) => r[0] * (p[0] - a[0]) + r[1] * (p[1] - a[1]) + r[2] * (p[2] - a[2])); for (let k = 0; k < 3; k++) num += W[i] * d[k] * (B[i][k] - b[k]); }); const s = num / (va || 1);
  return { R, s, a, b, f: (p) => R.map((r, k) => s * (r[0] * (p[0] - a[0]) + r[1] * (p[1] - a[1]) + r[2] * (p[2] - a[2])) + b[k]) };
}

// triângulos da malha do MediaPipe (a lista de arestas dele vem de três em três)
let TRI = null; const tris = () => { if (!TRI) { const E = window.FACEMESH_TESSELATION; TRI = []; for (let i = 0; i + 2 < E.length; i += 3) TRI.push([E[i][0], E[i + 1][0], E[i + 2][0]]); } return TRI; };
// quanto cada ponto está virado para a câmara nesta foto (0–1)
function facing(P) { const n = P.map(() => [0, 0, 0]); for (const [a, b, c] of tris()) { const u = P[b].map((v, k) => v - P[a][k]), v = P[c].map((q, k) => q - P[a][k]); const x = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; [a, b, c].forEach((i) => x.forEach((q, k) => { n[i][k] += q; })); } const z = n.map((q) => q[2] / (Math.hypot(...q) || 1)); const sg = z[1] < 0 ? -1 : 1; return z.map((q) => clamp(q * sg, 0, 1)); }

// ---------- a pessoa base: os mesmos pontos em cima da malha ----------
const isSkin = (o) => o.isMesh && o.material?.name === 'Skin';
const part = (o) => o.material?.name || '';
let R0 = null; function lab() { if (R0?.getContext().isContextLost()) { R0.dispose(); R0 = null; } if (!R0) { const c = document.createElement('canvas'); c.width = c.height = 640; R0 = new THREE.WebGLRenderer({ canvas: c, antialias: true, preserveDrawingBuffer: true }); R0.setSize(640, 640, false); } return R0; }
export function headOf(scene) { scene.updateMatrixWorld(true); let h = null; scene.traverse((o) => { if (o.isBone && /^head$/i.test(o.name)) h = o; }); return h.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 0.02, 0.02)); }
function shoot(scene, c, R) { // fotografa a base com a cara na posição R (direita, cima, frente)
  const r = lab(); const S = new THREE.Scene(); S.background = new THREE.Color(0x8a8a8a); const g = new THREE.Group(); g.matrixAutoUpdate = false; g.matrix.set(R[0][0], R[0][1], R[0][2], 0, R[1][0], R[1][1], R[1][2], 0, R[2][0], R[2][1], R[2][2], 0, 0, 0, 0, 1); g.matrix.multiply(new THREE.Matrix4().makeTranslation(-c.x, -c.y, -c.z)); S.add(g); g.add(scene);
  const hid = []; scene.traverse((o) => { if (o.isMesh && part(o) === 'Hair') { hid.push(o); o.visible = false; } }); S.add(new THREE.AmbientLight(0xffffff, 1.6)); const k = new THREE.DirectionalLight(0xffffff, 1.8); k.position.set(0.3, 0.5, 2); S.add(k);
  const cam = new THREE.PerspectiveCamera(16, 1, 0.1, 10); cam.position.set(0, 0, 1.35); S.updateMatrixWorld(true); r.render(S, cam); const cv = document.createElement('canvas'); cv.width = cv.height = 640; cv.getContext('2d').drawImage(r.domElement, 0, 0); hid.forEach((o) => { o.visible = true; }); return { cv, cam, g, S };
}
const I3 = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
async function baseline(scene) {
  const c = headOf(scene); const { cv, cam, g } = shoot(scene, c, I3); const lm = await read(cv); if (!lm) throw new Error('Não consegui ler a pessoa base.');
  let skin = null; scene.traverse((o) => { if (isSkin(o)) skin = o; }); const rc = new THREE.Raycaster(), mid = lm[1]; const B = [], UV = [];
  for (const q of lm) { let hit = null; for (let t = 0; t < 12 && !hit; t++) { const x = q[0] + (mid[0] - q[0]) * t * 0.012, y = q[1] + (mid[1] - q[1]) * t * 0.012; rc.setFromCamera(new THREE.Vector2((x / 640) * 2 - 1, 1 - (y / 640) * 2), cam); hit = rc.intersectObject(skin, false)[0]; } if (hit) { B.push([hit.point.x, hit.point.y, hit.point.z]); UV.push([hit.uv.x, hit.uv.y]); } else { B.push(null); UV.push(null); } }
  g.remove(scene); scene.updateMatrixWorld(true);
  // pontos que passaram pelo buraco dos olhos ou da boca caem muito atrás: ficam de fora
  const A = align(lm.map(P3), B.map((p) => p || [0, 0, 0]), B.map((p) => (p ? 1 : 0))); const e = B.map((p, i) => (p ? Math.hypot(...A.f(P3(lm[i])).map((v, k) => v - p[k])) : 9)); const lim = Math.max(0.012, 3 * med(e)); e.forEach((v, i) => { if (v > lim) { B[i] = null; UV[i] = null; } });
  // e recebem a média dos vizinhos na malha, para não ficarem buracos
  const nb = lm.map(() => new Set()); for (const t of tris()) for (const i of t) for (const j of t) if (i !== j) nb[i].add(j);
  // pontos que caíram noutra zona da textura (interior da boca) também saem
  for (let t = 0; t < 2; t++) { const bad = UV.map((u, i) => { if (!u) return false; const k = [...nb[i]].filter((j) => UV[j]); return !k.length || Math.hypot(u[0] - med(k.map((j) => UV[j][0])), u[1] - med(k.map((j) => UV[j][1]))) > 0.035; }); bad.forEach((v, i) => { if (v) { UV[i] = null; B[i] = null; } }); }
  for (let t = 0; t < 6; t++) B.forEach((b, i) => { if (b) return; const k = [...nb[i]].filter((j) => B[j]); if (k.length < 3) return; const mean = (F) => F[k[0]].map((_, d) => k.reduce((q, j) => q + F[j][d], 0) / k.length); UV[i] = mean(UV); B[i] = mean(B); });
  return { c, B, UV, skin };
}

// ---------- fotos → deformação + textura ----------
export async function loadPhotos(files, onStep = () => {}) {
  const out = []; let i = 0;
  for (const f of files) {
    onStep(`A ler a foto ${++i} de ${files.length}…`); const im = await loadImage(f); const k = Math.min(1, 1400 / Math.max(im.naturalWidth, im.naturalHeight)); const cv = document.createElement('canvas'); cv.width = Math.round(im.naturalWidth * k); cv.height = Math.round(im.naturalHeight * k); cv.getContext('2d', { willReadFrequently: true }).drawImage(im, 0, 0, cv.width, cv.height); URL.revokeObjectURL(im.src);
    out.push(await photo(cv, f.name));
  }
  return out;
}
export async function photo(cv, name = '') {
  const lm = await read(cv); if (!lm) return { name, cv, lm: null }; const l = lm[234], r = lm[454], n = lm[1]; const yaw = (Math.atan2((r[2] - l[2]), r[0] - l[0]) * 180) / Math.PI; const size = Math.hypot(lm[10][0] - lm[152][0], lm[10][1] - lm[152][1], lm[10][2] - lm[152][2]); void n;
  return { name, cv, lm, yaw, size, F: facing(lm.map(P3)) };
}

// base = { scene } da pessoa sem cabelo escolhido; devolve o que é preciso para a vestir com esta cara
export async function buildScan(photos, scene, onStep = () => {}) {
  const ok = photos.filter((p) => p.lm && p.size > 60); if (!ok.length) throw new Error('Não encontrei nenhuma cara nas fotos.');
  onStep('A medir a cara…'); const base = await baseline(scene); const has = base.B.map((p) => (p ? 1 : 0)); const B0 = base.B.map((p) => p || [0, 0, 0]);
  // duas voltas: a segunda mede a pessoa já deformada e acrescenta o que ainda falta
  let d = base.B.map(() => [0, 0, 0]); const pack = () => base.B.map((p, i) => [...(p || [0, 0, 0]), ...d[i]]);
  for (let turn = 0; turn < 2; turn++) {
    const D = base.B.map(() => [0, 0, 0, 0]); const who = turn ? applyScan(cloneSkinned(scene), { pts: pack(), tex: null }) : scene; const B1 = B0.map((p, i) => p.map((v, k) => v + d[i][k]));
    for (const p of ok) {
      const A = align(p.lm.map(P3), B1, has.map((h, i) => h * (0.1 + p.F[i]))); // foto → base
      const Rt = [0, 1, 2].map((r) => [0, 1, 2].map((c) => A.R[c][r])); const { cv, g } = shoot(who, base.c, Rt); const lb = await read(cv); g.remove(who); who.updateMatrixWorld(true); if (!lb) continue;
      const Fb = facing(lb.map(P3)); const W = has.map((h, i) => h * (0.05 + Math.min(p.F[i], Fb[i]))); const Ap = align(p.lm.map(P3), B1, W), Ab = align(lb.map(P3), B1, W);
      p.lm.forEach((q, i) => { if (!has[i]) return; const w = (0.02 + Math.min(p.F[i], Fb[i])) ** 2; const u = Ap.f(P3(q)), v = Ab.f(P3(lb[i])); for (let k = 0; k < 3; k++) D[i][k] += w * (u[k] - v[k]); D[i][3] += w; });
    }
    d = d.map((q, i) => q.map((v, k) => clamp(v + (D[i][3] ? D[i][k] / D[i][3] : 0), -0.02, 0.02)));
    for (const E of EYES) for (const k of [1, 2]) { const m = E.reduce((q, i) => q + d[i][k], 0) / E.length; E.forEach((i) => { d[i][k] = m; }); }
  }
  // recorte da pessoa: o que está atrás dela nunca passa para a pele (sem o recorte, fica só a regra da cor)
  onStep('A separar a cara do fundo…'); for (const p of ok) { if (p.cut === undefined) p.cut = await cutOut(p).catch(() => null); }
  onStep('A montar a pele…'); const tex = bake(ok, base); const scan = { v: 1, pts: base.B.map((p, i) => (p ? [...p, ...d[i]].map((v) => Math.round(v * 1e5) / 1e5) : null)).filter(Boolean), tex: tex.canvas, tint: tex.tint };
  return scan;
}

// distância segura à silhueta: 1 dentro da pessoa, 0 no fundo e na borda
async function cutOut(p) {
  const seg = await limit(loadSeg(), 30000, 'recorte'), W = p.cv.width, H = p.cv.height, k = Math.min(1, 512 / Math.max(W, H)), w = Math.max(8, Math.round(W * k)), h = Math.max(8, Math.round(H * k)); const m = await limit(new Promise((res, no) => { seg.onResults((r) => res(r.segmentationMask)); seg.send({ image: p.cv }).catch(no); }), 15000, 'recorte');
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(m, 0, 0, w, h); const d = g.getImageData(0, 0, w, h).data, M = new Float32Array(w * h); let inn = 0; for (let i = 0; i < w * h; i++) { M[i] = d[i * 4 + 3] > 150 ? 1 : 0; }
  for (const i of SKINP) if (p.lm[i] && M[Math.min(h - 1, Math.round(p.lm[i][1] * k)) * w + Math.min(w - 1, Math.round(p.lm[i][0] * k))]) inn++; if (inn < SKINP.length * 0.6) return null; // recorte que falhou a cara
  const r = Math.max(2, Math.round(p.size * k * 0.035)); for (const [dx, dy, n, l] of [[1, 0, h, w], [0, 1, w, h]]) for (let a = 0; a < n; a++) { const o = []; for (let b = 0; b < l; b++) o.push(M[dx ? a * w + b : b * w + a]); let s = 0; const q = [0]; for (const v of o) q.push(s += v); for (let b = 0; b < l; b++) { const i0 = Math.max(0, b - r), i1 = Math.min(l, b + r + 1); M[dx ? a * w + b : b * w + a] = clamp(((q[i1] - q[i0]) / (i1 - i0) - 0.72) / 0.26, 0, 1); } }
  return (x, y) => M[clamp(Math.round(y * k), 0, h - 1) * w + clamp(Math.round(x * k), 0, w - 1)];
}

const srgb = (v) => v; // as contas de cor são feitas em sRGB: é só para misturar tons parecidos
function bake(ps, base) {
  const map = base.skin.material.map.image, S = 2048; const cv = document.createElement('canvas'); cv.width = cv.height = S; const g = cv.getContext('2d', { willReadFrequently: true }); g.drawImage(map, 0, 0, S, S);
  const fy = base.skin.material.map.flipY; const U = base.UV.map((u) => (u ? [u[0] * S, (fy ? 1 - u[1] : u[1]) * S] : null)); const on = U.filter(Boolean); const x0 = Math.max(0, Math.floor(Math.min(...on.map((u) => u[0])) - 4)), y0 = Math.max(0, Math.floor(Math.min(...on.map((u) => u[1])) - 4)), x1 = Math.min(S, Math.ceil(Math.max(...on.map((u) => u[0])) + 4)), y1 = Math.min(S, Math.ceil(Math.max(...on.map((u) => u[1])) + 4)); const w = x1 - x0, h = y1 - y0;
  const acc = new Float32Array(w * h * 5); const oval = new Set(OVAL); const best = ps.reduce((a, p) => (Math.abs(p.yaw) < Math.abs(a.yaw) ? p : a), ps[0]);
  const px = ps.map((p) => ({ d: p.cv.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, p.cv.width, p.cv.height).data, w: p.cv.width, h: p.cv.height }));
  const samp = (q, x, y) => { x = clamp(x, 0, q.w - 1.01); y = clamp(y, 0, q.h - 1.01); const i = x | 0, j = y | 0, a = x - i, b = y - j, o = (j * q.w + i) * 4, r = q.w * 4; return [0, 1, 2].map((k) => (q.d[o + k] * (1 - a) + q.d[o + 4 + k] * a) * (1 - b) + (q.d[o + r + k] * (1 - a) + q.d[o + r + 4 + k] * a) * b); };
  const skinOf = (p, q) => { const c = SKINP.filter((i) => p.F[i] > 0.45).map((i) => samp(q, p.lm[i][0], p.lm[i][1])); return skinTone(c); };
  // na testa, têmporas e faces (fora dos olhos, sobrancelhas e nariz) o que é muito mais escuro do que a pele, ou de outra cor, é cabelo: não conta.
  // Do nível da boca para baixo não se aplica, por causa da barba
  const Bq = base.B; const edge = Bq.map((b) => { if (!b || !Bq[61]) return 0; if (b[1] < Bq[61][1]) return 0; let m = 9; for (const i of KEEP) if (Bq[i]) m = Math.min(m, Math.hypot(b[0] - Bq[i][0], b[1] - Bq[i][1], b[2] - Bq[i][2])); return clamp((m - 0.004) / 0.008, 0, 1); });
  const eyes = Bq.map((b) => { if (!b) return 0; let m = 9; for (const E of EYES) for (const i of E) if (Bq[i]) m = Math.min(m, Math.hypot(b[0] - Bq[i][0], b[1] - Bq[i][1], b[2] - Bq[i][2])); return m < 0.012 ? 1 : 0; }); // a íris pode ser verde ou azul
  const ref = skinOf(best, px[ps.indexOf(best)]) || [180, 140, 120];
  ps.forEach((p, n) => {
    const q = px[n]; const s = skinOf(p, q) || ref; const gain = ref.map((v, k) => clamp(v / Math.max(8, s[k]), 0.5, 2)); const wv = p.F.map((f) => Math.max(0, f - 0.36) ** 2 + 1e-6);
    for (const [a, b, c] of tris()) {
      const A = U[a], B = U[b], C = U[c]; if (!A || !B || !C) continue; const den = (B[1] - C[1]) * (A[0] - C[0]) + (C[0] - B[0]) * (A[1] - C[1]); if (Math.abs(den) < 1e-6) continue; if (Math.max(Math.hypot(A[0] - B[0], A[1] - B[1]), Math.hypot(C[0] - B[0], C[1] - B[1])) > S * 0.09) continue;
      const la = p.lm[a], lb = p.lm[b], lc = p.lm[c]; const ea = oval.has(a) ? 0 : 1, eb = oval.has(b) ? 0 : 1, ec = oval.has(c) ? 0 : 1;
      for (let y = Math.max(y0, Math.floor(Math.min(A[1], B[1], C[1]))); y <= Math.min(y1 - 1, Math.ceil(Math.max(A[1], B[1], C[1]))); y++) for (let x = Math.max(x0, Math.floor(Math.min(A[0], B[0], C[0]))); x <= Math.min(x1 - 1, Math.ceil(Math.max(A[0], B[0], C[0]))); x++) {
        const u = ((B[1] - C[1]) * (x - C[0]) + (C[0] - B[0]) * (y - C[1])) / den, v = ((C[1] - A[1]) * (x - C[0]) + (A[0] - C[0]) * (y - C[1])) / den, t = 1 - u - v; if (u < -0.002 || v < -0.002 || t < -0.002) continue;
        let wt = u * wv[a] + v * wv[b] + t * wv[c]; if (!(wt > 0)) continue; const X = u * la[0] + v * lb[0] + t * lc[0], Y = u * la[1] + v * lb[1] + t * lc[1]; if (p.cut) { wt *= p.cut(X, Y) ** 2; if (wt < 1e-7) continue; } const col = samp(q, X, Y); if (!(eyes[a] || eyes[b] || eyes[c])) { const R = col[0] * gain[0], K = Math.max(col[1] * gain[1], col[2] * gain[2]) - 6; if (K > R) { wt *= clamp(1 - (K - R) / 14, 0, 1); if (wt < 1e-7) continue; } } const ed = u * edge[a] + v * edge[b] + t * edge[c]; if (ed > 0.02) { const L1 = Math.max(1, 0.3 * col[0] * gain[0] + 0.59 * col[1] * gain[1] + 0.11 * col[2] * gain[2]), L0 = 0.3 * ref[0] + 0.59 * ref[1] + 0.11 * ref[2]; const ch = Math.abs((col[0] * gain[0]) / L1 - ref[0] / L0) + Math.abs((col[2] * gain[2]) / L1 - ref[2] / L0); const sk = clamp((L1 / L0 - 0.5) / 0.22, 0, 1) * clamp((0.75 - ch) / 0.3, 0, 1); wt *= 1 - Math.min(1, ed * 2) * (1 - sk); if (wt < 1e-7) continue; }
        const o = ((y - y0) * w + x - x0) * 5; for (let k = 0; k < 3; k++) acc[o + k] += wt * srgb(col[k]) * gain[k]; acc[o + 3] += wt; acc[o + 4] = Math.max(acc[o + 4], u * ea + v * eb + t * ec);
      }
    }
  });
  const im = g.getImageData(x0, y0, w, h); const lum = (r, gg, b) => 0.3 * r + 0.59 * gg + 0.11 * b;
  // tirar a luz da foto: a parte larga do claro-escuro sai (a luz é a do mapa), o detalhe da pele fica
  const G = 40, L = new Float32Array(G * G), N = new Float32Array(G * G); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const o = (y * w + x) * 5; if (acc[o + 3] < 1e-4) continue; const i = Math.min(G - 1, ((y / h) * G) | 0) * G + Math.min(G - 1, ((x / w) * G) | 0); const v = lum(acc[o], acc[o + 1], acc[o + 2]) / acc[o + 3]; if (v < 0.45 * lum(...ref)) continue; L[i] += v; N[i]++; } // barba, sobrancelhas e cabelo não são sombra
  for (let t = 0; t < 14; t++) for (const F of [L, N]) { const c = F.slice(); for (let y = 0; y < G; y++) for (let x = 0; x < G; x++) { let s = 0, m = 0; for (const [i, j] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + i, Y = y + j; if (X >= 0 && Y >= 0 && X < G && Y < G) { s += c[Y * G + X]; m++; } } F[y * G + x] = s / m; } }
  const low = (x, y) => { const X = clamp((x / w) * G - 0.5, 0, G - 1.01), Y = clamp((y / h) * G - 0.5, 0, G - 1.01), i = X | 0, j = Y | 0, a = X - i, b = Y - j; const f = (F) => (F[j * G + i] * (1 - a) + F[j * G + i + 1] * a) * (1 - b) + (F[(j + 1) * G + i] * (1 - a) + F[(j + 1) * G + i + 1] * a) * b; const n = f(N); return n > 1e-3 ? f(L) / n : lref; }; const lref = lum(...ref);
  // o resto da pele (corpo, orelhas, pescoço) passa para o tom da pessoa
  const bs = SKINP.map((i) => U[i]).filter(Boolean).map((u) => { const o = (Math.round(u[1] - y0) * w + Math.round(u[0] - x0)) * 4; return [im.data[o], im.data[o + 1], im.data[o + 2]]; }); const bm = [0, 1, 2].map((k) => med(bs.map((v) => v[k]))); const tint = ref.map((v, k) => clamp(v / Math.max(20, bm[k]), 0.25, 1.6));
  // a borda da zona fotografada esbate-se para dentro (máscara encolhida e desfocada), para não se notar onde acaba
  const M = new Float32Array(w * h); for (let i = 0; i < w * h; i++) M[i] = acc[i * 5 + 3] > 0.004 ? 1 : 0; const rad = Math.max(4, Math.round(w * 0.05));
  for (let t = 0; t < 2; t++) { const c = new Float32Array(Math.max(w, h) + 1); for (let y = 0; y < h; y++) { for (let x = 0; x < w; x++) c[x + 1] = c[x] + M[y * w + x]; for (let x = 0; x < w; x++) M[y * w + x] = (c[Math.min(w, x + rad + 1)] - c[Math.max(0, x - rad)]) / (2 * rad + 1); } for (let x = 0; x < w; x++) { for (let y = 0; y < h; y++) c[y + 1] = c[y] + M[y * w + x]; for (let y = 0; y < h; y++) M[y * w + x] = (c[Math.min(h, y + rad + 1)] - c[Math.max(0, y - rad)]) / (2 * rad + 1); } }
  const all = g.getImageData(0, 0, S, S), a = all.data; for (let i = 0; i < a.length; i += 4) for (let k = 0; k < 3; k++) a[i + k] = Math.min(255, a[i + k] * tint[k]);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const o = (y * w + x) * 5; if (!acc[o + 3]) continue; const m0 = clamp((M[y * w + x] - 0.62) / 0.36, 0, 1); const m = m0 * m0 * (3 - 2 * m0); const f = clamp((lref / Math.max(12, low(x, y))) ** 0.9, 0.55, 2.2); const i = ((y + y0) * S + x + x0) * 4; for (let k = 0; k < 3; k++) a[i + k] = a[i + k] * (1 - m) + Math.min(255, (acc[o + k] / acc[o + 3]) * f) * m; }
  g.putImageData(all, 0, 0); return { canvas: cv, tint };
}

// ---------- vestir uma pessoa com o scan ----------
export function applyScan(scene, scan) {
  const P = scan.pts.map((q) => q.slice()); const tmp = new THREE.Vector3(); const sig = 0.0065, far = 0.045;
  // os pontos do scan estão medidos a partir do centro da cabeça
  scene.updateMatrixWorld(true); const head = headOf(scene);
  const disp0 = (x, y, z, out) => { let sw = 0, a = 0, b = 0, c = 0, dm = 9; for (const q of P) { const r2 = (q[0] - x) ** 2 + (q[1] - y) ** 2 + (q[2] - z) ** 2; if (r2 < dm) dm = r2; if (r2 > 0.014) continue; const w = Math.exp(-r2 / (2 * sig * sig)) + 1e-9 * Math.exp(-r2 / 0.002); sw += w; a += w * q[3]; b += w * q[4]; c += w * q[5]; } const f = sw ? Math.exp(-dm / (far * far)) / sw : 0, fx = sw ? Math.exp(-dm / (0.085 * 0.085)) / sw : 0; out.set(a * fx, b * f, c * f); }; // a largura das têmporas e do maxilar continua pela cabeça toda
  // a média suave amolece os cantos da boca, do nariz e dos olhos: corrige os pesos até passar pelos pontos medidos
  const disp = (x, y, z, out) => disp0(x - head.x, y - head.y, z - head.z, out);
  { const goal = P.map((q) => q.slice(3)); const o = new THREE.Vector3(); for (let t = 0; t < 7; t++) { const e = P.map((q, i) => { disp0(q[0], q[1], q[2], o); return [goal[i][0] - o.x, goal[i][1] - o.y, goal[i][2] - o.z]; }); P.forEach((q, i) => { for (let k = 0; k < 3; k++) q[3 + k] += 0.8 * e[i][k]; }); } }
  scene.traverse((o) => {
    if (!o.isMesh || !['Skin', 'Skin details', 'Eyes', 'Eyelashes', 'Eyebrows', 'Hair', 'Mouth', 'Beard'].includes(part(o))) return;
    if (part(o) === 'Eyebrows') { o.visible = false; return; } // as sobrancelhas vêm nas fotos
    o.geometry = o.geometry.clone(); const p = o.geometry.attributes.position; const mv = new THREE.Vector3(), M3 = new THREE.Matrix3(), ax = [0, 1, 2].map(() => new THREE.Vector3()), q0 = new THREE.Vector3();
    // onde está mesmo cada vértice (com o esqueleto) e como um desvio no mundo se escreve nas coordenadas da malha
    const at = (i, v) => { v.fromBufferAttribute(p, i); if (o.isSkinnedMesh) o.applyBoneTransform(i, v); return v.applyMatrix4(o.matrixWorld); };
    const toLocal = (i, v) => { at(i, q0); ax.forEach((a, k) => { a.fromBufferAttribute(p, i); a.setComponent(k, a.getComponent(k) + 1); if (o.isSkinnedMesh) o.applyBoneTransform(i, a); a.applyMatrix4(o.matrixWorld).sub(q0); }); M3.set(ax[0].x, ax[1].x, ax[2].x, ax[0].y, ax[1].y, ax[2].y, ax[0].z, ax[1].z, ax[2].z).invert(); return v.applyMatrix3(M3); };
    const eye = part(o) === 'Eyes'; const mean = [new THREE.Vector3(), new THREE.Vector3()]; const cen = [[0, 0, 0, 0], [0, 0, 0, 0]];
    if (eye) { for (let i = 0; i < p.count; i++) { at(i, tmp); const c = cen[tmp.x > head.x ? 0 : 1]; c[0] += tmp.x; c[1] += tmp.y; c[2] += tmp.z; c[3]++; } cen.forEach((c, k) => disp(c[0] / c[3], c[1] / c[3], c[2] / c[3] + 0.012, mean[k])); } // os olhos deslocam-se inteiros
    for (let i = 0; i < p.count; i++) { at(i, tmp); if (tmp.y < head.y - 0.2) continue; if (eye) mv.copy(mean[tmp.x > head.x ? 0 : 1]); else disp(tmp.x, tmp.y, tmp.z, mv); if (mv.lengthSq() < 1e-10) continue; toLocal(i, mv); p.setXYZ(i, p.getX(i) + mv.x, p.getY(i) + mv.y, p.getZ(i) + mv.z); }
    p.needsUpdate = true; o.geometry.computeVertexNormals(); weld(o.geometry);
    if (isSkin(o) && scan.tex) { const t = new THREE.CanvasTexture(scan.tex); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (o.material.map) { t.flipY = o.material.map.flipY; t.wrapS = o.material.map.wrapS; t.wrapT = o.material.map.wrapT; } o.material = o.material.clone(); o.material.map = t; o.material.color?.set(0xffffff); }
  });
  return scene;
}
// as normais nas costuras da textura (vértices repetidos) voltam a ser iguais dos dois lados
function weld(g) { const p = g.attributes.position, n = g.attributes.normal, m = new Map(); for (let i = 0; i < p.count; i++) { const k = `${Math.round(p.getX(i) * 2e4)},${Math.round(p.getY(i) * 2e4)},${Math.round(p.getZ(i) * 2e4)}`; const q = m.get(k); if (q) { q.i.push(i); q.v[0] += n.getX(i); q.v[1] += n.getY(i); q.v[2] += n.getZ(i); } else m.set(k, { i: [i], v: [n.getX(i), n.getY(i), n.getZ(i)] }); } for (const q of m.values()) if (q.i.length > 1) { const l = Math.hypot(...q.v) || 1; q.i.forEach((i) => n.setXYZ(i, q.v[0] / l, q.v[1] / l, q.v[2] / l)); } }

// ---------- cabelo ----------
// O MediaPipe Selfie Segmentation separa a pessoa do fundo. A silhueta à volta da cara (de cima até ao pescoço) diz o volume,
// se está apanhado e se cobre o pescoço, com qualquer cor de cabelo; a cor (do que nasce por cima da testa) dá o comprimento
// abaixo dos ombros, a franja e o tom, quando se distingue da pele. Tudo em alturas de cara; compara-se com as mesmas medidas dos modelos (HAIRCAL, medidas a fotografar cada penteado: test/cara/).
const SS_VER = '0.1.1675465747'; const ssBase = () => { try { return localStorage.getItem('selfie-base') || `https://cdn.jsdelivr.net/npm/@mediapipe/selfie_segmentation@${SS_VER}/`; } catch { return `https://cdn.jsdelivr.net/npm/@mediapipe/selfie_segmentation@${SS_VER}/`; } };
let segP = null; function loadSeg() { segP ||= new Promise((res, rej) => { const go = () => { const m = new window.SelfieSegmentation({ locateFile: (f) => ssBase() + f }); m.setOptions({ modelSelection: 0 }); m.initialize().then(() => res(m), rej); }; if (window.SelfieSegmentation) return go(); const e = document.createElement('script'); e.src = ssBase() + 'selfie_segmentation.js'; e.crossOrigin = 'anonymous'; e.onload = go; e.onerror = () => rej(new Error('Não foi possível carregar o recorte da pessoa.')); document.head.append(e); }); segP.catch(() => { segP = null; }); return segP; }
const SIL = [0.3, 0.12, -0.06, -0.24, -0.42, -0.6, -0.78, -0.96, -1.12, -1.26], CORL = [-0.4, -0.8, -1.2, -1.6, -2.1];
export async function hairOf(p) {
  // tudo à escala de uma cara com 100 px de altura
  const seg = await loadSeg(); const k = 100 / p.size, w = Math.max(8, Math.round(p.cv.width * k)), h = Math.max(8, Math.round(p.cv.height * k)); const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const g = cv.getContext('2d', { willReadFrequently: true }); g.drawImage(p.cv, 0, 0, w, h); const d = g.getImageData(0, 0, w, h).data;
  const m = await new Promise((res) => { seg.onResults((r) => res(r.segmentationMask)); seg.send({ image: p.cv }); }); const mc = document.createElement('canvas'); mc.width = w; mc.height = h; const mg = mc.getContext('2d', { willReadFrequently: true }); mg.drawImage(m, 0, 0, w, h); const md = mg.getImageData(0, 0, w, h).data;
  const q = p.lm.map((v) => [v[0] * k, v[1] * k]); const up = [q[10][0] - q[152][0], q[10][1] - q[152][1]], U = Math.hypot(...up) || 1; up[0] /= U; up[1] /= U; const rt = [-up[1], up[0]]; const o = q[10]; const at = (x, y) => { const X = Math.round(x), Y = Math.round(y); return X < 0 || Y < 0 || X >= w || Y >= h ? -1 : Y * w + X; }; const person = (i) => i >= 0 && md[i * 4 + 3] > 110;
  const col = (i) => [d[i * 4], d[i * 4 + 1], d[i * 4 + 2]]; const D = (a, b) => { const la = a[0] + a[1] + a[2], lb = b[0] + b[1] + b[2]; return Math.abs(la - lb) / 3 * 0.75 + 0.9 * (Math.abs(a[0] - la / 3 - b[0] + lb / 3) + Math.abs(a[2] - la / 3 - b[2] + lb / 3)); };
  const sk = SKINP.filter((i) => p.F[i] > 0.4).map((i) => at(...q[i])).filter((i) => i >= 0).map(col); const skin = skinTone(sk) || [180, 140, 120];
  // a cor do fundo ali perto: o recorte da pessoa falha às vezes por uns píxeis e não pode passar por cabelo
  const bgs = []; for (let i = 0; i < w * h; i += 7) if (md[i * 4 + 3] < 20) bgs.push(col(i)); const bg = bgs.length > 40 ? [0, 1, 2].map((c) => med(bgs.map((v) => v[c]))) : null;
  let seeds = []; let cap = 0; for (let t = 0; t < 120; t++) if (person(at(o[0] + up[0] * t, o[1] + up[1] * t))) cap = t;
  for (let t = 4; t <= Math.max(18, cap - 3); t += 1.2) for (let s = -22; s <= 22; s += 2) { const i = at(o[0] + up[0] * t + rt[0] * s, o[1] + up[1] * t + rt[1] * s); if (person(i)) seeds.push(i); } if (bg) { const f = seeds.filter((i) => D(col(i), bg) > 20); if (f.length > 25) seeds = f; } if (!skin[0]) return { ok: false };
  // o tom do cabelo é o que mais se afasta da pele nessa zona; se nada se afasta, não há cabelo
  const far = seeds.map((i) => [D(col(i), skin), i]).sort((a, b) => b[0] - a[0]); const top = far.slice(0, Math.max(12, far.length * 0.35 | 0)); const hc = [0, 1, 2].map((c) => med(top.map(([, i]) => col(i)[c]))); const dh = seeds.length > 25 ? D(hc, skin) : 0;
  const ov = OVAL.map((i) => q[i]); const inFace = (x, y) => { let r = false; for (let i = 0, j = ov.length - 1; i < ov.length; j = i++) if (ov[i][1] > y !== ov[j][1] > y && x < ov[i][0] + ((y - ov[i][1]) * (ov[j][0] - ov[i][0])) / (ov[j][1] - ov[i][1])) r = !r; return r; };
  const M = new Uint8Array(w * h); const st = seeds.filter((i) => D(col(i), hc) < Math.min(30, dh * 0.7)); st.forEach((i) => { M[i] = 1; }); while (st.length) { const i = st.pop(), x = i % w, y = (i / w) | 0; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + a, Y = y + b; if (X < 0 || Y < 0 || X >= w || Y >= h) continue; const j = Y * w + X; if (M[j] || !person(j)) continue; const c = col(j); const e = D(c, hc); if (e < 40 && e < D(c, skin) * 1.1) { M[j] = 1; st.push(j); } } }
  // larguras fora da cara, a cada altura (t: 0 = cimo da testa, −1 = queixo), à esquerda e à direita
  const sil = (t, sg) => { let n = 0; for (const dt of [-0.03, 0, 0.03]) for (let s = 0; s < 110; s++) { const x = o[0] + up[0] * (t + dt) * U + rt[0] * s * sg, y = o[1] + up[1] * (t + dt) * U + rt[1] * s * sg; const i = at(x, y); if (i < 0) break; if (person(i)) n = Math.max(n, 0) + 1; } return n / 3 / U; };
  const wid = (t, sg) => { let n = 0; for (const dt of [-0.04, 0, 0.04]) for (let s = 0; s < 150; s++) { const x = o[0] + up[0] * (t + dt) * U + rt[0] * s * sg, y = o[1] + up[1] * (t + dt) * U + rt[1] * s * sg; const i = at(x, y); if (i >= 0 && M[i] && !inFace(x, y)) n++; } return n / 3 / U; };
  let hi = 0; for (let t = 0; t < 120; t++) { const i = at(o[0] + up[0] * t, o[1] + up[1] * t); if (person(i)) hi = t / U; }
  let fr = 0, fn = 0; for (const [a, b] of [[107, 109], [336, 338], [9, 10], [105, 103], [334, 332]]) for (let t = 0.15; t < 0.9; t += 0.1) { const i = at(q[a][0] + (q[b][0] - q[a][0]) * t, q[a][1] + (q[b][1] - q[a][1]) * t); if (i < 0) continue; fn++; if (M[i] || D(col(i), hc) < D(col(i), skin)) fr++; }
  const known = dh > 34; const side = (sg) => [...SIL.map((t) => sil(t, sg)), ...CORL.map((t) => (known ? wid(t, sg) : null))]; const L = side(-1), R = side(1); return { ok: true, dh, hc: dh > 10 ? hc : null, skin, yaw: p.yaw, hi, fringe: known && fn ? fr / fn : null, L, R, mask: M, w, h };
}
// medida única por pessoa: de frente (média dos dois lados) e de lado (o lado de trás)
export async function hairStats(photos) {
  const F = [], S = [], hcs = [], sks = [], dhs = []; let bi = -1, bd = -1; // a cor vem da foto onde o cabelo melhor se distingue da pele
  for (const p of photos) { if (!p.lm) continue; const r = await hairOf(p); if (!r.ok) continue; if (r.hc) { hcs.push(r.hc); sks.push(r.skin); if (r.dh > bd) { bd = r.dh; bi = hcs.length - 1; } } dhs.push(r.dh); if (Math.abs(p.yaw) < 22) F.push([...r.L.map((v, i) => (v == null ? null : (v + r.R[i]) / 2)), r.hi, r.fringe]); else S.push([...(p.yaw > 0 ? r.L : r.R), r.hi, r.fringe]); }
  const mean = (a) => (a.length ? a[0].map((_, i) => { const q = a.map((v) => v[i]).filter((v) => v != null); return q.length ? q.reduce((x, v) => x + v, 0) / q.length : null; }) : null); return { dh: med(dhs), f: mean(F), s: mean(S), hc: hcs[bi] || null, skin: sks[bi] || null };
}
const lumOf = (c) => 0.3 * c[0] + 0.59 * c[1] + 0.11 * c[2]; export const tone = (hc, skin) => { const l = Math.max(4, lumOf(hc)); return [Math.log(l / Math.max(10, lumOf(skin))), (hc[0] - hc[2]) / l, (hc[0] - hc[1]) / l]; };
// medidas dos penteados (frente e lado, na ordem SIL, CORL, altura, franja) e dos tons; medidas a fotografar cada modelo (test/cara/scan.html)
export const HAIRCAL = {"hair":{"long01":{"f":[0.41,0.524,0.587,0.636,0.654,0.674,0.692,0.719,0.766,0.786,0.219,0.32,0.34,0,0,0.49,0],"s":[0.964,1.072,1.101,1.101,1.101,1.101,1.101,1.101,0.977,0.936,0.589,0.755,0.624,0.023,0,0.36,0.013]},"culturalibre_hair_01":{"f":[0.429,0.531,0.588,0.613,0.631,0.646,0.67,0.705,0.743,0.8,0.19,0.292,0.489,0.648,0.104,0.511,0],"s":[0.972,1.089,1.1,1.1,1.1,1.1,1.1,1.1,1.1,1.1,0.542,0.619,0.697,0.685,0.607,0.35,0.025]},"ponytail01":{"f":[0.363,0.466,0.501,0.502,0.561,0.489,0.373,0.308,0.342,0.569,0,0,0,0,0,0.472,0],"s":[0.866,1.015,1.054,1.091,1.104,1.104,1.104,1.104,0.928,0.939,0.219,0.408,0.244,0,0,0.321,0]},"rehmanpolanski_hair_bun_brown":{"f":[0.412,0.49,0.516,0.516,0.556,0.489,0.375,0.307,0.338,0.569,0,0,0,0,0,0.494,0.025],"s":[1.104,1.104,1.104,1.104,1.027,0.897,0.808,0.806,0.678,0.821,0.067,0,0,0,0,0.371,0]},"braid01":{"f":[0.493,0.577,0.628,0.655,0.657,0.613,0.467,0.327,0.352,0.545,0.175,0.052,0,0,0,0.54,0.6],"s":[0.964,1.087,1.101,1.101,1.101,1.091,1.076,1.064,0.895,0.909,0.472,0.364,0.145,0,0,0.38,0.637]},"elvs_double_mh_braid":{"f":[0.529,0.594,0.637,0.656,0.644,0.577,0.404,0.337,0.374,0.547,0.16,0,0,0,0,0.591,0.425],"s":[1.023,1.101,1.101,1.101,1.101,1.101,1.078,1.065,0.919,0.928,0.477,0.322,0.239,0,0,0.405,0.388]},"bob01":{"f":[0.612,0.715,0.754,0.752,0.712,0.63,0.484,0.335,0.36,0.559,null,null,null,null,null,0.62,null],"s":[1.102,1.102,1.102,1.102,1.102,1.032,0.951,0.841,0.764,0.908,0.467,0.25,0,0,0,0.571,0.75]},"toigo_blunt_bob_with_bangs":{"f":[0.559,0.619,0.656,0.682,0.697,0.697,0.694,0.662,0.525,0.574,0.248,0.309,0,0,0,0.652,0.225],"s":[1.004,1.061,1.088,1.098,1.096,1.091,1.083,1.069,0.842,0.854,0.371,0.496,0.012,0,0,0.516,0.4]},"short03":{"f":[0.498,0.58,0.608,0.583,0.585,0.488,0.389,0.322,0.352,0.573,0.002,0,0,0,0,0.511,0.8],"s":[0.948,1.061,1.088,1.068,1,0.888,0.844,0.837,0.71,0.883,0.049,0.003,0,0,0,0.433,0.712]},"short02":{"f":[0.457,0.574,0.591,0.557,0.567,0.489,0.382,0.313,0.346,0.576,0.002,0,0,0,0,0.542,0],"s":[0.956,1.075,1.095,1.09,1.063,0.971,0.83,0.817,0.68,0.809,0.101,0.003,0,0,0,0.392,0]},"culturalibre_hair_05":{"f":[0.515,0.6,0.645,0.615,0.562,0.464,0.38,0.313,0.345,0.574,0.082,0,0,0,0,0.53,0.2],"s":[0.875,1.007,1.079,1.091,1.067,0.971,0.821,0.805,0.69,0.854,0.253,0.012,0,0,0,0.507,0.263]},"culturalibre_hair_02":{"f":[0.384,0.463,0.488,0.508,0.555,0.476,0.374,0.308,0.344,0.58,0,0,0,0,0,0.483,0],"s":[0.886,1.03,1.078,1.072,1.018,0.918,0.821,0.821,0.687,0.829,0.072,0,0,0,0,0.451,0]},"afro01":{"f":[0.543,0.622,0.607,0.561,0.561,0.489,0.374,0.308,0.342,0.573,0,0,0,0,0,0.573,0],"s":[1.054,1.102,1.102,1.102,1.097,0.995,0.83,0.81,0.678,0.817,0.155,0.005,0,0,0,0.501,0]},"none":{"f":[0.347,0.448,0.478,0.51,0.559,0.486,0.377,0.307,0.34,0.572,0,0,0,0,0,0.423,0.2],"s":[0.796,0.963,1.007,1.012,0.97,0.874,0.796,0.796,0.672,0.823,0,0,0.173,0.031,0,0.288,0.625]}},"tone":{"#2a1d15":[-1.718,0.537,0.348],"#5b3a22":[-1.176,0.845,0.515],"#0f0c0b":[-2.112,0.278,0.139],"#9c7446":[-0.595,0.75,0.365],"#d6b47a":[-0.202,0.564,0.227],"#8a3a1c":[-0.929,1.336,0.995],"#8f8b86":[-0.471,0.144,0.063],"#e6e1d8":[0.142,0.151,0.063]}};
export function matchHair(st, CAL = HAIRCAL) {
  if (!st.f && !st.s) return null; const wt = [1, 1, 1, 1, 1, 1, 1.2, 1.5, 1.5, 1.2, 1.2, 1.5, 1.5, 1.5, 1.2, 1.5, 0.12]; const dist = (a, b) => { if (!a || !b) return null; let q = 0, n = 0; a.forEach((v, i) => { if (v == null || b[i] == null) return; q += wt[i] * (v - b[i]) ** 2; n += wt[i]; }); return Math.sqrt(q / n); };
  const list = Object.entries(CAL.hair).filter(([id]) => id !== 'none' || st.dh < 35).map(([id, c]) => { const a = dist(st.f, c.f), b = dist(st.s, c.s); return [id, a != null && b != null ? a * 0.55 + b * 0.45 : a ?? b]; }).sort((a, b) => a[1] - b[1]);
  let hc = null; if (st.hc) { const t = tone(st.hc, st.skin); hc = Object.entries(CAL.tone).map(([h, c]) => [h, (t[0] - c[0]) ** 2 + 0.8 * (t[1] - c[1]) ** 2 + 0.8 * (t[2] - c[2]) ** 2]).sort((a, b) => a[1] - b[1])[0][0]; }
  return { hair: list.slice(0, 4).map((x) => x[0]), hc: list[0][0] === 'none' ? null : hc, d: list.slice(0, 4).map((x) => x[1]) };
}

// pré-visualização: a pessoa de três ângulos, numa imagem
export function preview(scene, W = 260) {
  const c = headOf(scene); const r = lab(); const out = document.createElement('canvas'); out.width = W * 3; out.height = W; const g = out.getContext('2d'); const S = new THREE.Scene(); S.background = new THREE.Color(0x2a2a30); S.add(scene); S.add(new THREE.HemisphereLight(0xffffff, 0x777777, 1.6)); const k = new THREE.DirectionalLight(0xfff4e6, 2.2); k.position.set(c.x + 1.2, c.y + 1, c.z + 2); k.target.position.copy(c); S.add(k, k.target);
  const cam = new THREE.PerspectiveCamera(20, 1, 0.05, 10); [-0.7, 0, 0.7].forEach((a, i) => { cam.position.set(c.x + Math.sin(a) * 1.25, c.y, c.z + Math.cos(a) * 1.25); cam.lookAt(c.x, c.y - 0.015, c.z); S.updateMatrixWorld(true); r.render(S, cam); g.drawImage(r.domElement, i * W, 0, W, W); }); S.remove(scene); return out;
}
// ---------- guardar neste browser ----------
const idb = () => new Promise((res) => { try { const q = indexedDB.open('portal-scans', 1); q.onupgradeneeded = () => q.result.createObjectStore('scan'); q.onsuccess = () => res(q.result); q.onerror = () => res(null); } catch { res(null); } });
const cache = new Map();
export async function saveScan(id, scan) { cache.set(id, scan); const db = await idb(); if (!db) return false; const blob = await new Promise((res) => { scan.tex.toBlob(res, 'image/jpeg', 0.92); }); return new Promise((res) => { try { const t = db.transaction('scan', 'readwrite'); t.objectStore('scan').put({ pts: scan.pts, blob }, id); t.oncomplete = () => res(true); t.onerror = () => res(false); } catch { res(false); } }); }
export async function getScan(id, path = '') { if (cache.has(id)) return cache.get(id); const own = await localScan(id); return own || (path ? remoteScan(id, path) : null); }
async function localScan(id) { const db = await idb(); if (!db) return null; const v = await new Promise((res) => { try { const q = db.transaction('scan').objectStore('scan').get(id); q.onsuccess = () => res(q.result || null); q.onerror = () => res(null); } catch { res(null); } }); if (!v) return null; const im = await createImageBitmap(v.blob); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; c.getContext('2d').drawImage(im, 0, 0); const scan = { pts: v.pts, tex: c }; cache.set(id, scan); return scan; }
export async function dropScan(id) { cache.delete(id); const db = await idb(); if (db) try { db.transaction('scan', 'readwrite').objectStore('scan').delete(id); } catch { /* fica */ } }

// ---------- a cara de um ator, guardada no projeto (um só ficheiro: pontos + textura) ----------
export async function packFace(scan) { const blob = await new Promise((res) => { scan.tex.toBlob(res, 'image/jpeg', 0.9); }); const j = new TextEncoder().encode(JSON.stringify({ v: 1, pts: scan.pts })); const n = new Uint8Array(4); new DataView(n.buffer).setUint32(0, j.length); return new Blob([n, j, blob], { type: 'application/octet-stream' }); }
export async function unpackFace(buf) { const n = new DataView(buf).getUint32(0); const { pts } = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))); const im = await createImageBitmap(new Blob([new Uint8Array(buf, 4 + n)], { type: 'image/jpeg' })); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; c.getContext('2d').drawImage(im, 0, 0); return { pts, tex: c }; }
async function remoteScan(id, path) { try { const { signedUrl } = await import('./lib.js'); const u = await signedUrl(path); if (!u) return null; const q = await fetch(u); if (!q.ok) return null; const scan = await unpackFace(await q.arrayBuffer()); cache.set(id, scan); return scan; } catch { return null; } }
export const keepScan = (id, scan) => cache.set(id, scan);

// barba nas fotos: a pele do queixo, do maxilar e do buço comparada com as bochechas. É só uma sugestão
export function beardOf(photos) {
  const p = [...photos].filter((q) => q.lm).sort((a, b) => Math.abs(a.yaw) - Math.abs(b.yaw))[0]; if (!p || Math.abs(p.yaw) > 25) return ''; const g = p.cv.getContext('2d', { willReadFrequently: true });
  const L = (is, dy = 0) => med(is.map((i) => { const x = clamp(Math.round(p.lm[i][0]) - 2, 0, p.cv.width - 5), y = clamp(Math.round(p.lm[i][1] + dy * p.size) - 2, 0, p.cv.height - 5); const d = g.getImageData(x, y, 5, 5).data; const v = []; for (let k = 0; k < d.length; k += 4) v.push(0.3 * d[k] + 0.59 * d[k + 1] + 0.11 * d[k + 2]); return med(v); }));
  const ref = L([50, 280, 101, 330, 205, 425]) || 1; const chin = L([199, 200, 208, 428, 201, 421], 0.01) / ref, jaw = L([172, 397, 136, 365, 169, 394, 135, 364], -0.03) / ref, lip = L([164, 167, 393, 165, 391]) / ref;
  if (chin < 0.5 && jaw < 0.62) return 'short_beard'; if (chin < 0.5) return 'goatee'; if (lip < 0.5 && chin > 0.72) return 'mustache'; if (chin < 0.72 && jaw < 0.78) return 'stubble'; return '';
}
// retrato: três ângulos da cara e o corpo inteiro
export function portrait(scene, W = 240) {
  const c = headOf(scene), f = preview(scene, W); const out = document.createElement('canvas'); out.width = W * 3 + Math.round(W * 0.62); out.height = W; const g = out.getContext('2d'); g.fillStyle = '#2a2a30'; g.fillRect(0, 0, out.width, W); const bb = new THREE.Box3().setFromObject(scene), H = bb.max.y - bb.min.y; const r = lab(), S = new THREE.Scene(); S.background = new THREE.Color(0x2a2a30); S.add(scene); S.add(new THREE.HemisphereLight(0xffffff, 0x777777, 1.6)); const k = new THREE.DirectionalLight(0xfff4e6, 2.2); k.position.set(c.x + 1.2, c.y + 1, c.z + 2); S.add(k); const cam = new THREE.PerspectiveCamera(20, 1, 0.05, 20); const d = (H * 0.54) / Math.tan(Math.PI / 18); cam.position.set(c.x + d * 0.25, bb.min.y + H / 2, c.z + d); cam.lookAt(c.x, bb.min.y + H / 2, c.z); S.updateMatrixWorld(true); r.render(S, cam);
  g.drawImage(f, 0, 0); const cw = r.domElement.width; g.drawImage(r.domElement, cw * 0.19, 0, cw * 0.62, cw, W * 3, 0, Math.round(W * 0.62), W); S.remove(scene); return out;
}

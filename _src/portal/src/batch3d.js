// Desenhar menos vezes: as centenas de peças de um décor (cada uma com vários materiais) juntam-se em poucos blocos, um por
// material, com a cor em cada vértice. As peças verdadeiras continuam lá (para escolher, mexer e para o Render), mas noutra
// camada, que a câmara não vê. Quando uma peça muda, os blocos desfazem-se logo e voltam a fazer-se quando se pára.
import * as THREE from 'three';
import { solid, faded } from './materials3d.js';

export const HID = 7; // camada das peças que estão dentro de um bloco
const M = new THREE.Matrix4(), N = new THREE.Matrix3(), v = new THREE.Vector3();
function merge(list, uv = true) {
  let n = 0; for (const e of list) n += e.geo.index ? e.geo.index.count : e.geo.attributes.position.count;
  const P = new Float32Array(n * 3), Q = new Float32Array(n * 3), U = uv ? new Float32Array(n * 2) : null, C = new Uint16Array(n * 4); let o = 0;
  for (const { geo, mat, col } of list) {
    const p = geo.attributes.position, q = geo.attributes.normal, u = geo.attributes.uv, ix = geo.index, k = ix ? ix.count : p.count; N.getNormalMatrix(mat); const r = Math.round(Math.min(1, col.r) * 65535), g = Math.round(Math.min(1, col.g) * 65535), b = Math.round(Math.min(1, col.b) * 65535);
    for (let i = 0; i < k; i++, o++) { const j = ix ? ix.getX(i) : i; v.fromBufferAttribute(p, j).applyMatrix4(mat); P[o * 3] = v.x; P[o * 3 + 1] = v.y; P[o * 3 + 2] = v.z; v.fromBufferAttribute(q, j).applyMatrix3(N).normalize(); Q[o * 3] = v.x; Q[o * 3 + 1] = v.y; Q[o * 3 + 2] = v.z; if (U && u) { U[o * 2] = u.getX(j); U[o * 2 + 1] = u.getY(j); } C[o * 4] = r; C[o * 4 + 1] = g; C[o * 4 + 2] = b; C[o * 4 + 3] = 65535; }
  }
  const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.BufferAttribute(P, 3)); G.setAttribute('normal', new THREE.BufferAttribute(Q, 3)); if (U) G.setAttribute('uv', new THREE.BufferAttribute(U, 2)); G.setAttribute('color', new THREE.BufferAttribute(C, 4, true)); return G;
}

// objs: os grupos das peças. reclone(m): cópia de um material com o mesmo desenho e reflexos da sala
export function makeBatches(objs, reclone) {
  const by = new Map(), hidden = [], rough = [], root = new THREE.Group(); root.updateMatrixWorld();
  for (const o of objs) {
    o.updateMatrixWorld(true); const f = o.userData.fade, fk = f ? `${f.x.toFixed(2)},${f.y.toFixed(2)},${f.n.join()}` : o.userData.ghost ? 'x' : ''; const px = o.userData.px, tiny = o.userData.tiny;
    o.traverse((c) => {
      if (!c.isMesh || c === px || c.userData.refl) return; const m = c.material; if (m.userData.tr || m.userData.df || m.userData.glow || !m.color || !c.geometry.attributes.normal) return;
      const e = { geo: c.geometry, mat: c.matrixWorld.clone(), col: m.color }; if (!px && !tiny) rough.push(e); if (fk === 'x') return; // meio transparente por si: fica sozinha
      const k = `${m.userData.id || `r${m.roughness.toFixed(2)}`}|${m.side}|${c.castShadow ? 1 : 0}|${fk}`; (by.get(k) || by.set(k, { l: [], m, cast: c.castShadow, f }).get(k)).l.push(e); hidden.push(c);
    });
    if (px && !tiny && px.material.emissive.getHex() === 0) rough.push({ geo: px.geometry, mat: M.copy(px.matrix).premultiply(o.matrixWorld).clone(), col: px.material.color });
  }
  for (const { l, m, cast, f } of by.values()) {
    const q = reclone(m); q.color.setRGB(1, 1, 1); if (q.sheenColor) q.sheenColor.setRGB(0.62, 0.61, 0.6); q.vertexColors = true; if (f) faded(q); else solid(q); const b = new THREE.Mesh(merge(l), q); b.castShadow = cast; b.receiveShadow = true; b.frustumCulled = false; b.raycast = () => {}; b.userData.fade = f || null; root.add(b);
  }
  // versão grosseira de tudo, numa só peça: é a que as sondas da luz indireta veem
  let coarse = null; if (rough.length) { coarse = new THREE.Mesh(merge(rough, false), new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide })); coarse.visible = false; coarse.frustumCulled = false; coarse.raycast = () => {}; coarse.castShadow = false; root.add(coarse); }
  hidden.forEach((c) => { c.layers.set(HID); });
  return { root, coarse, parts: root.children.filter((c) => c !== coarse), count: by.size, free() { hidden.forEach((c) => { c.layers.set(0); }); root.removeFromParent(); root.children.forEach((c) => { c.geometry.dispose(); c.material.dispose(); }); } };
}
// número de cada lista de partes: serve de chave curta (o texto completo pesa e fazia-se a cada movimento do rato)
const ids = new WeakMap(), texts = new Map(); let next = 1;
export function partsId(l) {
  const now = performance.now(), e = ids.get(l); if (e && now - e.t < 1500) return e.id; const s = JSON.stringify(l); let id = texts.get(s); if (!id) { if (texts.size > 3000) texts.clear(); id = next++; texts.set(s, id); } ids.set(l, { t: now, id }); return id;
}

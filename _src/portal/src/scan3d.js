// Scans de décors (gaussian splats) dentro do 3D do Studio, com o Spark (World Labs, licença MIT) por cima do three.js.
// Só se carrega quando um mapa tem um scan. O ficheiro guarda-se já endireitado, à medida real e com o chão a zero.
import * as THREE from 'three';
import { SplatMesh, SparkRenderer, SplatEdit, SplatEditSdf, SplatEditSdfType, SplatEditRgbaBlendMode, transcodeSpz } from '@sparkjsdev/spark';

export const KINDS = /\.(spz|ply|splat|ksplat)$/i;
export async function openSplat(bytes, name) { const m = new SplatMesh({ fileBytes: bytes, fileName: name }); await m.initialized; return m; }
// os pontos que contam para medir: opacos e pequenos (os grandes são céu, vidros e nevoeiro do scan)
export function pointsOf(mesh, max = 400000) {
  const src = mesh.packedSplats || mesh.extSplats || mesh.splats; const n = src.getNumSplats ? src.getNumSplats() : src.numSplats; const st = Math.max(1, Math.floor(n / max)); const P = [], C = [], S = [];
  mesh.forEachSplat((i, c, s, q, o, col) => { if (i % st || o < 0.35) return; const v = [s.x, s.y, s.z].sort((a, b) => a - b)[1]; P.push(c.x, c.y, c.z); C.push(Math.round(col.r * 255), Math.round(col.g * 255), Math.round(col.b * 255)); S.push(v); });
  if (S.length > 1000) { const lim = Float32Array.from(S).sort()[Math.floor(S.length * 0.93)]; const P2 = [], C2 = []; S.forEach((v, i) => { if (v <= lim) for (let k = 0; k < 3; k++) { P2.push(P[i * 3 + k]); C2.push(C[i * 3 + k]); } }); return { P: Float32Array.from(P2), C: Uint8Array.from(C2.map((v) => Math.max(0, Math.min(255, v)))), n }; }
  return { P: Float32Array.from(P), C: Uint8Array.from(C), n };
}
// guarda o scan no lugar certo e mais leve (SPZ, sem o que está longe da sala)
export async function packScan(bytes, name, place, box) {
  const R = place.R; const q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().set(R[0][0], R[0][1], R[0][2], 0, R[1][0], R[1][1], R[1][2], 0, R[2][0], R[2][1], R[2][2], 0, 0, 0, 0, 1));
  const r = await transcodeSpz({ inputs: [{ fileBytes: bytes, pathOrUrl: name, transform: { translate: place.t, quaternion: [q.x, q.y, q.z, q.w], scale: place.s } }], maxSh: 0, clipXyz: { min: box[0], max: box[1] }, opacityThreshold: 0.02 });
  return new Uint8Array(r.fileBytes);
}

// ---------- no 3D ----------
export function splatLayer(renderer, scene, onDirty) {
  const spark = new SparkRenderer({ renderer, onDirty }); spark.raycast = () => {}; scene.add(spark); const cache = new Map(); let cur = null, edit = null, key = '';
  return {
    // url: ficheiro já endireitado; at: onde está a sala no mapa { x, y, rot }
    async show(url, at, onReady) { if (!url) { if (cur) cur.visible = false; onDirty(); return; } let m = cache.get(url); if (!m) { m = (async () => { const r = await fetch(url); if (!r.ok) throw new Error('Não consegui abrir o scan.'); const x = await openSplat(new Uint8Array(await r.arrayBuffer()), 'sala.spz'); x.raycast = () => {}; scene.add(x); return x; })(); cache.set(url, m); m.catch(() => cache.delete(url)); } const x = await m; if (cur && cur !== x) cur.visible = false; cur = x; x.visible = true; x.position.set(at.x || 0, 0, at.y || 0); x.rotation.y = -((at.rot || 0) * Math.PI) / 180; x.updateMatrixWorld(true); onReady?.(); onDirty(); },
    hide() { if (cur) cur.visible = false; },
    // visto de fora, o teto e as paredes do lado da câmara saem da frente
    cut(slabs) {
      const k = JSON.stringify(slabs); if (!cur || k === key) return; key = k; if (edit) { cur.remove(edit); edit = null; } if (!slabs.length) { cur.edits = null; onDirty(); return; }
      edit = new SplatEdit({ rgbaBlendMode: SplatEditRgbaBlendMode.MULTIPLY, softEdge: 0.03, sdfs: slabs.map((s) => { const b = new SplatEditSdf({ type: SplatEditSdfType.BOX, color: new THREE.Color(1, 1, 1), opacity: 0 }); b.position.set(...s.c); b.rotation.y = s.r || 0; b.scale.set(...s.h); return b; }) }); cur.add(edit); cur.edits = [edit]; onDirty();
    },
    get mesh() { return cur?.visible ? cur : null; },
    dispose() { for (const m of cache.values()) m.then((x) => { scene.remove(x); x.dispose(); }, () => {}); scene.remove(spark); spark.dispose?.(); },
  };
}

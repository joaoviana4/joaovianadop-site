// Pessoas realistas no 3D (mulher ou homem, idade, pele, cabelo, roupa), montadas no próprio browser pela biblioteca
// ara3d (código MIT) a partir dos dados do MakeHuman (domínio público, CC0). Os dados vêm de um CDN gratuito (jsDelivr);
// a pessoa montada fica guardada no browser (IndexedDB), por isso só a primeira vez demora. No mapa guarda-se só a
// "receita" (it.look), uns bytes. Sem custos e sem servidor nosso.

import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { clone as cloneSkinned } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { faceMods } from './facephoto.js';

export { KINDS, HAIRS, HAIR_COLORS, SKINS, OUTFITS, defaultLook } from './looks.js';
import { lookKey, PIECE_COL } from './looks.js';
export { lookKey };
const OUT = { f: { casual: 'female_casualsuit01', elegante: 'female_elegantsuit01', desporto: 'female_sportsuit01', vestido: 'toigo_halter_dress_midi' }, m: { casual: 'male_casualsuit02', elegante: 'male_elegantsuit01', desporto: 'male_casualsuit04', vestido: 'male_casualsuit02' } };
// pele: textura do MakeHuman por grupo e idade, com um tom por cima nas intermédias
const SKIN = { clara: ['caucasian', ''], media: ['caucasian', '#e3b993'], morena: ['caucasian', '#b98660'], escura: ['african', ''], asiatica: ['asian', ''] };
const ETH = { caucasian: { caucasian: 1, african: 0, asian: 0 }, african: { caucasian: 0, african: 1, asian: 0 }, asian: { caucasian: 0, african: 0, asian: 1 } };

// receita para a ara3d (HumanParams parcial)
function paramsOf(L) {
  const years = Math.max(1, Math.min(90, +L.age || 30)); const grp = years < 30 ? 'young' : years < 55 ? 'middleage' : 'old';
  const [eth, tint] = SKIN[L.skin] || SKIN.clara; const sex = L.k === 'f' ? 'female' : 'male';
  return {
    name: 'pessoa', gender: L.k === 'f' ? 0 : 1, ...ETH[eth],
    skin: `${grp}_${eth}_${sex}`, ...(tint ? { skinTint: tint } : {}),
    hair: L.hair || (L.k === 'f' ? 'long01' : 'short02'), hairTint: L.hc || '#2a1d15', hairColor: L.hc || '#2a1d15',
    ...(L.out === 'pecas' ? { outfit: 'none', top: L.top || 'oversized_tee', bottom: L.bot || 'baggy_jeans', jacket: L.jk || 'none', garmentStyles: Object.fromEntries([[L.top || 'oversized_tee', L.tc], [L.bot || 'baggy_jeans', L.oc], [L.jk, L.jc]].filter(([g]) => g).map(([g, c], i) => [g, { pattern: 'solid', color: c || PIECE_COL[i] }])) } : { outfit: (OUT[L.k] || OUT.f)[L.out || 'casual'] }), shoes: L.out === 'pecas' ? 'sneakers' : 'shoes01',
    ...(L.wt ? { weight: Math.max(0.15, Math.min(0.95, 0.5 + 0.45 * L.wt)) } : {}), eyes: 'brown', detail: 'medium',
    facialHair: L.bd || 'none', ...(L.bd ? { beardColor: L.bc || L.hc || '#2a1d15' } : {}), makeup: 0, faceShapes: false, speechShapes: false, animations: false, restPose: 'A',
    ...(faceMods(L) ? { modifiers: faceMods(L) } : {}),   // a cara a partir de uma foto (facephoto.js)
  };
}

// ---------- cache no browser (a pessoa montada, em GLB) ----------
const DB = 'portal-pessoas3d';
const idb = () => new Promise((res) => { try { const r = indexedDB.open(DB, 1); r.onupgradeneeded = () => r.result.createObjectStore('glb'); r.onsuccess = () => res(r.result); r.onerror = () => res(null); } catch { res(null); } });
async function cacheGet(key) { const db = await idb(); if (!db) return null; return new Promise((res) => { try { const q = db.transaction('glb').objectStore('glb').get(key); q.onsuccess = () => res(q.result || null); q.onerror = () => res(null); } catch { res(null); } }); }
async function cachePut(key, bytes) { const db = await idb(); if (!db) return; try { db.transaction('glb', 'readwrite').objectStore('glb').put(bytes, key); } catch { /* sem espaço: monta outra vez */ } }

const VERSION = 'ara3d-0.30'; // muda a chave quando a biblioteca muda
const built = new Map(); // key -> Promise<{ scene, height }>
const assetsUrl = () => { try { return localStorage.getItem('ara3d-assets') || undefined; } catch { return undefined; } };

async function fromGlb(bytes) {
  const g = await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength), '');
  const box = new THREE.Box3().setFromObject(g.scene); return { scene: g.scene, height: box.max.y - box.min.y };
}
// a pessoa (Object3D novo de cada vez, com o tamanho dela) — a primeira montagem leva uns segundos
// com óculos: põem-se por cima da pessoa já montada (glasses3d.js), à medida da cara
export async function buildPerson(L, onProgress) {
  const { gl, gc, ...rest } = L; const r = await buildFace(rest, onProgress); armsDown(r.scene); if (gl) (await import('./glasses3d.js')).wear(r.scene, gl, gc); return r;
}
// os modelos vêm de braços abertos: ficam descontraídos, ao lado do corpo
function armsDown(scene) {
  scene.updateMatrixWorld(true); const B = {}; scene.traverse((o) => { if (o.isBone) B[o.name.toLowerCase().replace(/[^a-z]/g, '')] ??= o; }); const get = (l) => l.map((n) => B[n]).find(Boolean);
  for (const [sd, S] of [['l', 'left'], ['r', 'right']]) {
    const up = get([`upperarm${sd}`, `${S}arm`, `${S}upperarm`, `mixamorig${S}arm`]), lo = get([`lowerarm${sd}`, `forearm${sd}`, `${S}forearm`, `${S}lowerarm`, `mixamorig${S}forearm`]); if (!up || !lo) continue;
    const a = up.getWorldPosition(new THREE.Vector3()), d = lo.getWorldPosition(new THREE.Vector3()).sub(a).normalize(); const want = new THREE.Vector3(Math.sign(d.x) * 0.2, -0.98, d.z * 0.35).normalize(); const q = new THREE.Quaternion().setFromUnitVectors(d, want), w = up.getWorldQuaternion(new THREE.Quaternion()), pw = up.parent.getWorldQuaternion(new THREE.Quaternion()); up.quaternion.copy(pw.invert().multiply(q.multiply(w))); up.updateMatrixWorld(true);
  }
}
function buildFace(L, onProgress) {
  // com scan guardado neste browser: a pessoa sem as proporções da foto (o scan já as traz) e o scan por cima. Quem não tem o
  // scan (outra pessoa da equipa) vê a cara pelas proporções
  if (L.scan) {
    const key = `scan|${lookKey(L)}`;
    if (!built.has(key)) { built.set(key, (async () => { const { getScan, applyScan } = await import('./facescan.js'); const scan = await getScan(L.scan, L.sp); if (!scan) return buildBase({ ...L, scan: '' }, onProgress); const { fp, fs, scan: id, sp, ...rest } = L; void fp; void fs; void id; void sp; const b = await buildBase(rest, onProgress); return { scene: applyScan(b.scene, scan), height: b.height }; })()); built.get(key).catch(() => built.delete(key)); }
    return built.get(key).then(({ scene, height }) => ({ scene: shadowed(cloneSkinned(scene)), height }));
  }
  return buildBase(L, onProgress);
}
const shadowed = (o) => { o.traverse((c) => { if (c.isMesh) { c.castShadow = true; c.receiveShadow = true; c.frustumCulled = false; } }); return o; };
export const forgetPerson = (L) => built.delete(`scan|${lookKey(L)}`);
function buildBase(L, onProgress) {
  const key = `${VERSION}|${lookKey(L)}`;
  if (!built.has(key)) {
    built.set(key, (async () => {
      const cached = await cacheGet(key);
      if (cached) { try { return await fromGlb(cached); } catch { /* cache estragada: monta outra vez */ } }
      const { createCharacter } = await import('ara3d');
      const hero = await createCharacter(paramsOf(L), { animations: 'none', detail: 'medium', assetsUrl: assetsUrl(), onProgress });
      if (hero.glb?.length) cachePut(key, hero.glb);
      const box = new THREE.Box3().setFromObject(hero.scene);
      return { scene: hero.scene, height: hero.height || box.max.y - box.min.y };
    })());
    built.get(key).catch(() => built.delete(key));
  }
  return built.get(key).then(({ scene, height }) => { const o = cloneSkinned(scene); o.traverse((c) => { if (c.isMesh) { c.castShadow = true; c.receiveShadow = true; c.frustumCulled = false; } }); return { scene: o, height }; });
}

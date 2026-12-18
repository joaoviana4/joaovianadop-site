// Pessoas realistas no 3D (mulher ou homem, idade, pele, cabelo, roupa), montadas no próprio browser pela biblioteca
// ara3d (código MIT) a partir dos dados do MakeHuman (domínio público, CC0). Os dados vêm de um CDN gratuito (jsDelivr);
// a pessoa montada fica guardada no browser (IndexedDB), por isso só a primeira vez demora. No mapa guarda-se só a
// "receita" (it.look), uns bytes. Sem custos e sem servidor nosso.

import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { clone as cloneSkinned } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { faceMods } from './facephoto.js';

export const KINDS = [['', 'Manequim (rápido)'], ['f', 'Mulher'], ['m', 'Homem']];
export const HAIRS = [
  ['long01', 'Comprido'], ['culturalibre_hair_01', 'Comprido liso'], ['ponytail01', 'Rabo-de-cavalo'], ['rehmanpolanski_hair_bun_brown', 'Carrapito'],
  ['braid01', 'Trança'], ['elvs_double_mh_braid', 'Duas tranças'], ['bob01', 'Bob'], ['toigo_blunt_bob_with_bangs', 'Bob com franja'], ['short03', 'Curto (pixie)'],
  ['short02', 'Curto'], ['culturalibre_hair_05', 'Curto despenteado'], ['culturalibre_hair_02', 'Curto puxado para trás'], ['afro01', 'Afro'], ['none', 'Sem cabelo'],
];
export const HAIR_COLORS = [['#2a1d15', 'Castanho escuro'], ['#5b3a22', 'Castanho'], ['#0f0c0b', 'Preto'], ['#9c7446', 'Loiro escuro'], ['#d6b47a', 'Loiro'], ['#8a3a1c', 'Ruivo'], ['#8f8b86', 'Grisalho'], ['#e6e1d8', 'Branco']];
export const SKINS = [['clara', 'Clara'], ['media', 'Média'], ['morena', 'Morena'], ['escura', 'Escura'], ['asiatica', 'Asiática']];
export const OUTFITS = [['casual', 'Casual'], ['elegante', 'Elegante'], ['desporto', 'Desporto'], ['vestido', 'Vestido (mulher)']];
const OUT = { f: { casual: 'female_casualsuit01', elegante: 'female_elegantsuit01', desporto: 'female_sportsuit01', vestido: 'toigo_halter_dress_midi' }, m: { casual: 'male_casualsuit02', elegante: 'male_elegantsuit01', desporto: 'male_casualsuit04', vestido: 'male_casualsuit02' } };
// pele: textura do MakeHuman por grupo e idade, com um tom por cima nas intermédias
const SKIN = { clara: ['caucasian', ''], media: ['caucasian', '#e3b993'], morena: ['caucasian', '#b98660'], escura: ['african', ''], asiatica: ['asian', ''] };
const ETH = { caucasian: { caucasian: 1, african: 0, asian: 0 }, african: { caucasian: 0, african: 1, asian: 0 }, asian: { caucasian: 0, african: 0, asian: 1 } };

export const lookKey = (L) => (L?.k ? [L.k, L.age || 30, L.skin || 'clara', L.hair || '', L.hc || '', L.out || 'casual', Array.isArray(L.fp) ? `${L.fp.join(',')}@${L.fs ?? 1}` : ''].join('|') : '');
export const defaultLook = (k) => ({ k, age: 30, skin: 'clara', hair: k === 'f' ? 'long01' : 'short02', hc: '#2a1d15', out: 'casual' });

// receita para a ara3d (HumanParams parcial)
function paramsOf(L) {
  const years = Math.max(1, Math.min(90, +L.age || 30)); const grp = years < 30 ? 'young' : years < 55 ? 'middleage' : 'old';
  const [eth, tint] = SKIN[L.skin] || SKIN.clara; const sex = L.k === 'f' ? 'female' : 'male';
  return {
    name: 'pessoa', gender: L.k === 'f' ? 0 : 1, ...ETH[eth],
    skin: `${grp}_${eth}_${sex}`, ...(tint ? { skinTint: tint } : {}),
    hair: L.hair || (L.k === 'f' ? 'long01' : 'short02'), hairTint: L.hc || '#2a1d15', hairColor: L.hc || '#2a1d15',
    outfit: (OUT[L.k] || OUT.f)[L.out || 'casual'], shoes: 'shoes01', eyes: 'brown', detail: 'medium',
    facialHair: 'none', makeup: 0, faceShapes: false, speechShapes: false, animations: false, restPose: 'A',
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
export function buildPerson(L, onProgress) {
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

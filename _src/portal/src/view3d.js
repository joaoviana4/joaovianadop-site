// Vista 3D de um plano: o mapa de luz em 3D, visto pela câmara do mapa, com caras de verdade.
// · Tempo real (WebGL, three.js): mexe-se com o mapa. As luzes estão nas unidades reais do Lux (candelas, nits, lux),
//   a câmara tem a focal e o sensor certos e a exposição sai do Lux (ISO, obturador, ND, diafragma): a imagem fica
//   clara ou escura como ficaria na câmara. Limites: sem sombras das fontes grandes (softbox, painel, janela) e sem
//   luz que ressalta nas paredes — os rebatedores entram como fontes suaves.
// · Render: path tracing no GPU (three-gpu-pathtracer). Sombras suaves de todas as fontes, a luz que ressalta nas
//   paredes, chão e rebatedores. Vai ficando mais limpo a cada passagem.
// Coordenadas: planta (x, y para baixo, z para cima) → three.js (X = x, Y = z, Z = y). Metros.
// Cabeça: "Infinite, 3D Head Scan" de Lee Perry-Smith (Infinite-Realities, ir-ltd.net), licença CC BY 3.0
// (assets3d/HEAD_LICENSE.txt). A pele muda de refletância (claro/médio/escuro, pelas amostras de pele do ColorChecker):
// é a mesma cabeça — serve para ver quanta luz a pele devolve, não representa outra pessoa.
import * as THREE from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { roomH, OPENING, floorPoly, inPoly } from './setgeo.js';
import { setMaterial, realUV, curvedUV, reflectRoom, roomBox, faded, throughCol, leaky, clothCap } from './materials3d.js';
import { buildParts } from './propgeo.js';
import { makeBatches, partsId, HID } from './batch3d.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { buildPerson, lookKey } from './people3d.js';
import { savePng } from './lib.js';
import { grids, probes, shadeOf, contact, proxy } from './gi.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import headUrl from './assets3d/head.glb?url';
import colUrl from './assets3d/head-col.jpg?url';
import nrmUrl from './assets3d/head-nrm.jpg?url';
import specUrl from './assets3d/head-spec.jpg?url';

const rad = (d) => (d * Math.PI) / 180;
export const SKIN = { clara: [1, 1, 1], media: [0.62, 0.56, 0.42], escura: [0.32, 0.26, 0.22] };
export const SKIN_LABEL = { clara: 'Clara', media: 'Média', escura: 'Escura' };
const HEAD_S = 0.045; // unidades do scan → metros
const EYE_Y = 1.5; // altura dos olhos no scan
const ALB = { parede: 0.5, porta: 0.22, janela: 0.5, mesa: 0.18, sofa: 0.12, cama: 0.35, cadeira: 0.15, balcao: 0.25, carro: 0.08, barco: 0.3 };

// temperatura de cor → RGB linear (Tanner Helland), normalizado à luminância 1, com o balanço de brancos da câmara
function kRGB(k) {
  const t = Math.min(400, Math.max(10, k / 100));
  const r = t <= 66 ? 255 : 329.698727446 * Math.pow(t - 60, -0.1332047592);
  const g = t <= 66 ? 99.4708025861 * Math.log(t) - 161.1195681661 : 288.1221695283 * Math.pow(t - 60, -0.0755148492);
  const b = t >= 66 ? 255 : t <= 19 ? 0 : 138.5177312231 * Math.log(t - 10) - 305.0447927307;
  return [r, g, b].map((v) => { const c = Math.min(255, Math.max(0, v)) / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
}
const hexLin = (h) => [1, 3, 5].map((i) => { const c = parseInt(h.slice(i, i + 2), 16) / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
function lightColor(src, wb) {
  const c = src.rgb ? hexLin(src.rgb) : kRGB(src.cct || 5600); const w = kRGB(wb);
  const v = c.map((x, i) => x / Math.max(1e-4, w[i])); const lum = 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2] || 1;
  return new THREE.Color().setRGB(v[0] / lum, v[1] / lum, v[2] / lum, THREE.LinearSRGBColorSpace);
}
const P3 = (x, y, z) => new THREE.Vector3(x, z, y); // planta → three

// edit = o mapa de luz em 3D, para mexer nas luzes: câmara livre (controlos à Blender), ícones das câmaras do mapa,
// feixes, rótulos com a altura, e pegas para mover, subir/descer, rodar e apontar (onPick, onMove, onEnd)
export async function create3d(host, { onStatus = () => {}, edit = false, lite = false, onPick = () => {}, onMove = () => {}, onEnd = () => {}, onView = () => {} } = {}) {
  let renderer;
  // o browser pode recusar a placa por instantes (muitos 3D abertos, ou acabou de a perder): tenta-se outra vez antes de desistir
  for (let i = 0; i < 4 && !renderer; i++) { try { renderer = new THREE.WebGLRenderer({ antialias: !lite, preserveDrawingBuffer: true, powerPreference: 'high-performance' }); } catch { await new Promise((r) => setTimeout(r, 500 * (i + 1))); } }
  if (!renderer) throw new Error('o browser não deu a placa gráfica ao 3D. Fecha outros separadores com 3D e tenta outra vez');
  let lost = false; renderer.domElement.addEventListener('webglcontextlost', (e) => { e.preventDefault(); if (lost || gone) return; lost = true; onStatus({ mode: 'lost' }); });
  let gone = false;
  // tempo real leve (para mexer à vontade); o Render (path tracing) é que faz todas as sombras, suaves, e a luz que ressalta
  renderer.setPixelRatio(Math.min(lite ? 1 : 1.5, window.devicePixelRatio || 1));
  renderer.toneMapping = THREE.AgXToneMapping;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.shadowMap.autoUpdate = false; // as sombras só se refazem quando a cena muda, não ao rodar a vista
  host.append(renderer.domElement);
  RectAreaLightUniformsLib.init();
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x050506);
  const camera = new THREE.PerspectiveCamera(40, 16 / 9, 0.05, 200);
  const world = new THREE.Group(); scene.add(world);
  const mat = (a, extra = {}) => new THREE.MeshStandardMaterial({ color: new THREE.Color().setRGB(a, a, a, THREE.LinearSRGBColorSpace), roughness: 0.85, ...extra });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), mat(0.18)); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);

  // cabeça (carrega uma vez)
  const tl = new THREE.TextureLoader();
  const [gltf, col, nrm, spec] = await Promise.all([new GLTFLoader().loadAsync(headUrl), tl.loadAsync(colUrl), tl.loadAsync(nrmUrl), tl.loadAsync(specUrl)]);
  col.colorSpace = THREE.SRGBColorSpace; spec.colorSpace = THREE.SRGBColorSpace; [col, nrm, spec].forEach((t) => { t.flipY = false; t.anisotropy = 4; });
  let headGeo = null; gltf.scene.traverse((o) => { if (o.isMesh && !headGeo) headGeo = o.geometry; });
  const skinMat = new THREE.MeshPhysicalMaterial({ map: col, normalMap: nrm, normalScale: new THREE.Vector2(0.9, 0.9), roughness: 0.48, specularColorMap: spec, specularIntensity: 0.6, sheen: 0.15, sheenRoughness: 0.6, sheenColor: new THREE.Color(0.9, 0.55, 0.45) });
  const clothMat = mat(0.12, { roughness: 0.95 });
  // córnea: bolha transparente e brilhante por cima do olho do scan — é aqui que aparecem os brilhos das luzes (catchlights)
  const eyeMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, transmission: 1, thickness: 0.001, ior: 1.376, roughness: 0.02, specularIntensity: 1, transparent: true });

  const objs = new Map(); // chave → objeto (lâmpadas e peças reaproveitam-se entre atualizações)
  const seen = new Set();
  const keep = (key, make) => { seen.add(key); let o = objs.get(key); if (!o) { o = make(); objs.set(key, o); world.add(o); if (o.target) world.add(o.target); } return o; };
  // espelhos a sério ao vivo: cada face plana de espelho com bom tamanho mostra a sala refletida (no máximo duas; em modo leve, nenhuma)
  const MIR = lite ? 0 : 2; let mirrors = [];
  const MSH = { ...Reflector.ReflectorShader, uniforms: { ...Reflector.ReflectorShader.uniforms }, fragmentShader: Reflector.ReflectorShader.fragmentShader.replace('blendOverlay( base.rgb, color )', 'base.rgb * color') };
  const mirrorFaces = (s, hh) => {
    if (!s.parts) return s.mat === 'espelho' ? (s.d <= s.w ? [[0, 0, s.w, hh, s.d / 2, 0], [0, 0, s.w, hh, s.d / 2, Math.PI]] : [[0, 0, s.d, hh, s.w / 2, Math.PI / 2], [0, 0, s.d, hh, s.w / 2, -Math.PI / 2]]) : [];
    const pd = Array.isArray(s.pd) ? s.pd : [s.w, s.d, hh], k = [s.w / (pd[0] || s.w), hh / (pd[2] || hh), s.d / (pd[1] || s.d)];
    return s.parts.filter((p) => (p.mat || s.mat) === 'espelho' && p.f === 'caixa' && !p.rot && !p.n && !p.m && p.d < 0.12 && p.w > 0.1).map((p) => [(p.x || 0) * k[0], ((p.z || 0) + p.h / 2) * k[1] - hh / 2, p.w * k[0], p.h * k[1], ((p.y || 0) + p.d / 2) * k[2], 0]);
  };
  function addMirrors(o, s, hh) {
    for (const [x, y, w1, h1, off, ry] of mirrorFaces(s, hh)) {
      if (mirrors.length >= MIR || w1 * h1 < 0.12) continue; const r = Math.min(1, 1400 / Math.max(w1, h1) / 700), q = new Reflector(new THREE.PlaneGeometry(Math.max(0.02, w1 - 0.012), Math.max(0.02, h1 - 0.012)), { textureWidth: Math.round(w1 * 700 * r), textureHeight: Math.round(h1 * 700 * r), clipBias: 0.001, multisample: 4, color: new THREE.Color(0.9, 0.92, 0.915).getHex(), shader: MSH });
      q.rotation.y = ry; q.position.set(x, y, 0).add(new THREE.Vector3(0, 0, off + 0.002).applyAxisAngle(new THREE.Vector3(0, 1, 0), ry)); q.userData.refl = true; q.raycast = () => {}; q.castShadow = false; o.add(q); mirrors.push(q);
    }
  }
  const showMirrors = (on) => { mirrors.forEach((q) => { q.visible = on; }); };
  const sweep = () => { mirrors = mirrors.filter((q) => { let p = q; while (p.parent && p.parent !== world) p = p.parent; const live = [...seen].some((k) => objs.get(k) === p); if (!live) q.dispose(); return live; }); for (const [k, o] of objs) if (!seen.has(k)) { world.remove(o); if (o.target) world.remove(o.target); o.traverse?.((c) => { if (c.geometry && c.geometry !== headGeo) c.geometry.dispose(); }); o.dispose?.(); o.shadow?.map?.dispose(); objs.delete(k); } seen.clear(); };
  let studio = null, workEnv = false, skyTex = null, model = null, mode = 'live', pt = null, raf = 0, ptRaf = 0, clean = null, target = 400, w = 0, h = 0, syncRaf = 0;

  function person(p) {
    const H = p.h || 1.75, eye = H * 0.93, g = new THREE.Group();
    const head = new THREE.Mesh(headGeo, skinMat); head.scale.setScalar(HEAD_S); head.position.set(0, eye - EYE_Y * HEAD_S, -0.3 * HEAD_S); head.castShadow = head.receiveShadow = true; g.add(head);
    [-1, 1].forEach((sx) => { const e = new THREE.Mesh(new THREE.SphereGeometry(0.0105, 24, 16), eyeMat); e.position.set(sx * 0.032, eye + 0.004, 0.067); e.castShadow = false; g.add(e); });
    // corpo simples (manequim): tronco torneado, braços e pernas; o scan já traz o pescoço e o cimo dos ombros
    const sh = eye - 0.2, hip = H * 0.52, T = sh - hip;
    const prof = [[0.001, 0], [0.165, 0], [0.17, 0.08], [0.152, 0.26], [0.168, 0.5], [0.19, 0.74], [0.2, 0.88], [0.185, 0.95], [0.13, 0.99], [0.06, 1.02], [0.001, 1.03]].map(([r, y]) => new THREE.Vector2(r, y * T));
    const torso = new THREE.Mesh(new THREE.LatheGeometry(prof, 32), clothMat); torso.scale.z = 0.6; torso.position.set(0, hip, -0.035); g.add(torso);
    [-1, 1].forEach((sx) => {
      const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.068, hip - 0.1, 6, 14), clothMat); leg.position.set(sx * 0.092, hip / 2 + 0.02, -0.035); g.add(leg);
      const aL = sh - H * 0.46; const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.043, aL - 0.07, 6, 12), clothMat); arm.position.set(sx * 0.215, sh - aL / 2 - 0.02, -0.04); arm.rotation.z = sx * 0.06; g.add(arm);
    });
    g.traverse((c) => { if (c.isMesh && c.material !== eyeMat) { c.castShadow = true; c.receiveShadow = true; } });
    g.userData.h = H;
    // pessoa realista (mulher/homem, idade, pele, cabelo): enquanto se monta fica o manequim
    if (p.look?.k) {
      g.userData.loading = true;
      buildPerson(p.look).then(({ scene: who, height }) => {
        if (!g.parent) return; // já saiu da cena
        g.children.slice().forEach((c) => { g.remove(c); if (c.geometry && c.geometry !== headGeo) c.geometry.dispose(); });
        who.scale.setScalar(H / Math.max(0.5, height)); g.add(who); g.traverse((c) => { c.userData.id = p.id; }); g.userData.loading = false; renderer.shadowMap.needsUpdate = true;
        if (mode === 'render') stopRender(true); prep(prepK.split('|').slice(0, 4).join('|')); draw();
      }).catch((err) => { g.userData.loading = false; console.warn('pessoa 3D:', err?.message || err); });
    }
    return g;
  }

  // scan do décor: carrega à parte e só quando se quer ver
  let layer = null, layerUrl = '';
  function syncScan(m) {
    const s = m.scan?.url ? m.scan : null; floor.position.y = s ? -0.12 : 0; if (!s) { layerUrl = ''; layer?.then((l) => { l.hide(); draw(); }); return; }
    const k = `${s.url}|${s.x}|${s.y}|${s.rot}`; if (k === layerUrl) return; layerUrl = k; host.classList.add('v3-scanload');
    layer ||= import('./scan3d.js').then((x) => x.splatLayer(renderer, scene, () => { if (mode === 'live') draw(); }));
    layer.then((l) => { cutter = l; return l.show(s.url, s); }).then(() => { if (layerUrl !== k) sync(); }).catch((e) => { onStatus({ mode: 'error', msg: e?.message || 'Não consegui abrir o scan.' }); }).finally(() => host.classList.remove('v3-scanload'));
  }
  let cutter = null;
  // vista de fora, o scan perde o teto e as paredes que tapam
  function cutScan() {
    const gr = objs.get('grid'); if (gr) gr.visible = !model?.scan?.url && mode === 'live';
    const s = model?.scan; if (!cutter?.mesh || !s?.url || !Array.isArray(s.c)) return; const a = rad(s.rot || 0), dx = camera.position.x - (s.x || 0), dz = camera.position.z - (s.y || 0); const cx = dx * Math.cos(a) + dz * Math.sin(a), cz = -dx * Math.sin(a) + dz * Math.cos(a), out = []; const xs = s.c.map((p) => p[0]), zs = s.c.map((p) => p[1]), W = Math.max(...xs) - Math.min(...xs), D = Math.max(...zs) - Math.min(...zs), mx = (Math.max(...xs) + Math.min(...xs)) / 2, mz = (Math.max(...zs) + Math.min(...zs)) / 2;
    if (camera.position.y > s.h - 0.15) out.push({ c: [mx, s.h + 0.35, mz], h: [W / 2 + 1, 0.5, D / 2 + 1] });
    s.c.forEach((p, i) => { const q = s.c[(i + 1) % s.c.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]); if (L < 0.3) return; const u = [(q[0] - p[0]) / L, (q[1] - p[1]) / L], n = [u[1], -u[0]]; if ((cx - p[0]) * n[0] + (cz - p[1]) * n[1] < 0.05) return; out.push({ c: [(p[0] + q[0]) / 2 + n[0] * 0.36, s.h / 2, (p[1] + q[1]) / 2 + n[1] * 0.36], h: [L / 2 + 0.7, s.h, 0.5], r: -Math.atan2(u[1], u[0]) }); });
    cutter.cut(out);
  }

  // lugares de luz vazios (não iluminam nada), para o total ficar sempre num número redondo
  const pads = { sc: [], s: [], pc: [], p: [], r: [] }, up = (n, k, min = 0) => Math.max(min, Math.ceil(n / k) * k) - n;
  function pad(want) {
    for (const [k, n] of Object.entries(want)) { const l = pads[k]; while (l.length < n) { const o = k[0] === 's' ? new THREE.SpotLight(0, 0) : k[0] === 'p' ? new THREE.PointLight(0, 0) : new THREE.RectAreaLight(0, 0, 0.1, 0.1); if (k[1] === 'c') { o.castShadow = true; o.shadow.autoUpdate = false; o.shadow.needsUpdate = false; } o.position.set(0, -50, 0); if (o.target) o.target.position.set(0, -51, 0); l.push(o); scene.add(o); } l.forEach((o, i) => { o.visible = i < n; o.userData.pad = i < n; }); }
  }
  const showPads = (on) => Object.values(pads).flat().forEach((o) => { o.visible = on && o.userData.pad; });
  // cor branca em cada vértice: as peças soltas e os blocos (batch3d.js) usam a mesma versão dos materiais
  const white = (c) => { const m = c.material; if (!c.isMesh || !m?.userData.id || m.userData.tr || c.geometry.attributes.color) return; c.geometry.setAttribute('color', new THREE.BufferAttribute(new Float32Array(c.geometry.attributes.position.count * 4).fill(1), 4)); m.vertexColors = true; };
  // Preparar os materiais de antemão e em paralelo: o ecrã não pára, e só se desenha quando estiver tudo pronto
  let busy = false, prepK = '', prepN = 0, shown1 = false, blk = null;
  const ready1 = () => { if (!shown1) { shown1 = true; onStatus({ mode: 'pronto' }); } };
  async function prep(tag) {
    const L = [], T = new Set(); scene.traverseVisible((c) => { if ((c.isMesh || c.isLine || c.isSprite) && c.layers.test(camera.layers) && !c.userData.refl) { L.push(c); const m = c.material; T.add(`${m.type}${m.userData?.id || ''}${m.side}${m.map ? 1 : 0}${m.vertexColors ? 1 : 0}${m.userData?.tr || ''}${c.isSkinnedMesh ? 's' : ''}${c.receiveShadow ? 1 : 0}`); } });
    const k = `${tag}|${[...T].sort().join()}`; if (k === prepK) return; prepK = k; const my = ++prepN; busy = true;
    const list = { traverse: (f) => L.forEach(f), traverseVisible() {} }, go = (rt) => { const t = renderer.getRenderTarget(); renderer.setRenderTarget(rt); try { return renderer.compileAsync(list, camera, scene); } finally { renderer.setRenderTarget(t); } };
    try { probeRT ||= new THREE.WebGLCubeRenderTarget(192, { type: THREE.HalfFloatType, generateMipmaps: false }); const all = (async () => { const two = gi.length || mirrors.length; if (two) go(probeRT); await go(null); if (two) { await go(probeRT); await go(null); } })(); await Promise.race([all, new Promise((r) => setTimeout(r, 30000))]); } catch (e) { console.warn('preparar materiais:', e?.message || e); }
    if (my !== prepN || gone) return; busy = false; ready1(); draw();
  }
  // ---------- planta → cena ----------
  function sync() {
    if (!model) return; syncScan(model);
    if (mode === 'render') { if (lastSig === renderSig) { pending = true; return; } stopRender(true); }
    const m = model, wb = m.wbK || 5600;
    // câmara (no modo de edição a câmara é livre)
    const C = m.cam;
    if (!edit) {
      camera.fov = C.fov; camera.aspect = C.aspect; camera.updateProjectionMatrix();
      const ct = Math.cos(rad(C.tilt || 0)), st = Math.sin(rad(C.tilt || 0));
      camera.position.copy(P3(C.x, C.y, C.z)); camera.lookAt(P3(C.x + Math.cos(rad(C.rot || 0)) * ct, C.y + Math.sin(rad(C.rot || 0)) * ct, C.z + st));
    }
    renderer.toneMappingExposure = Math.PI / Math.max(1e-3, m.Ereq);
    const tint = SKIN[m.skin] || SKIN.clara; skinMat.color.setRGB(tint[0], tint[1], tint[2], THREE.LinearSRGBColorSpace);
    // décor. Uma janela desenhada em cima de uma parede abre-lhe um vão (do peitoril à padieira): o sol e as luzes passam
    const holesOf = (wl) => { const a = -rad(wl.rot || 0), c = Math.cos(rad(wl.rot || 0)), sn = Math.sin(rad(wl.rot || 0)); void a; return m.sets.filter((q) => OPENING.includes(q.piece) && Math.abs(Math.sin(rad((q.rot || 0) - (wl.rot || 0)))) < 0.17 && Math.abs(-(q.x - wl.x) * sn + (q.y - wl.y) * c) < Math.max(0.3, (wl.d + q.d) / 2) && Math.abs((q.x - wl.x) * c + (q.y - wl.y) * sn) < wl.w / 2 + 0.05).map((q) => { const u = (q.x - wl.x) * c + (q.y - wl.y) * sn; return [Math.max(-wl.w / 2, u - q.w / 2), Math.min(wl.w / 2, u + q.w / 2), q.z0, q.z1]; }).sort((x, y) => x[0] - y[0]); };
    const poly = floorPoly(m.sets); const walls = m.sets.filter((q) => q.piece === 'parede');
    // de que lado da parede fica a sala: vista de fora, a parede (e o que é fino e está nela) quase desaparece
    const inward = (wl) => { if (!poly) return null; const a = rad(wl.rot || 0), n = [-Math.sin(a), Math.cos(a)], o = wl.d / 2 + 0.15; const A = inPoly(poly, wl.x + n[0] * o, wl.y + n[1] * o), B = inPoly(poly, wl.x - n[0] * o, wl.y - n[1] * o); return A === B ? null : { x: wl.x, y: wl.y, n: A ? n : [-n[0], -n[1]] }; };
    const fl = m.sets.find((q) => q.chao); if (poly && fl) {
      keep(`chao:${fl.chao}:${fl.chaoCol || ''}:${poly.flat().map((v) => v.toFixed(2)).join()}`, () => { const g = new THREE.ShapeGeometry(new THREE.Shape(poly.map(([x, y]) => new THREE.Vector2(x, -y)))).rotateX(-Math.PI / 2); g.computeVertexNormals(); const o = new THREE.Mesh(realUV(g, fl.chao), setMaterial(fl.chao, fl.chaoCol, () => mat(0.3))); o.position.y = 0.006; o.receiveShadow = true; o.raycast = () => {}; return o; });
    }
    // teto: só se vê de dentro (de cima, a sala continua aberta) e não tapa a luz de trabalho
    const tt = m.sets.find((q) => q.teto); if (poly && tt) keep(`teto:${tt.teto}:${tt.z1}:${poly.flat().map((v) => v.toFixed(2)).join()}`, () => { const g = new THREE.ShapeGeometry(new THREE.Shape(poly.map(([x, y]) => new THREE.Vector2(x, y)))).rotateX(Math.PI / 2); g.computeVertexNormals(); const o = new THREE.Mesh(g, setMaterial('tinta', tt.teto, () => mat(0.7))); realUV(g, 'tinta'); o.position.y = tt.z1 - 0.004; o.receiveShadow = true; o.castShadow = true; o.material.shadowSide = THREE.DoubleSide; o.raycast = () => {}; return o; });
    let si = 0;
    for (const s of m.sets) {
      if (s.piece === 'vao') continue; const hh = s.z1 - s.z0;
      // faces no mesmo sítio cintilam (o 3D não sabe qual fica à frente): cada peça encolhe um nadinha diferente (até 5 mm)
      const e = 0.0006 + (si++ % 13) * 0.0003; const holes = s.piece === 'parede' ? holesOf(s) : [];
      const paint = () => setMaterial(s.mat, s.col, () => mat(ALB[s.piece] ?? 0.3)); const shape = (w1, h1, d1, off) => realUV(new THREE.BoxGeometry(w1, h1, d1), s.mat, off);
      const key = `set:${s.id}:${s.w}:${s.d}:${hh.toFixed(3)}:${s.col || ''}:${s.mat || ''}:${e.toFixed(4)}:${s.piece}:${s.parts ? `${partsId(s.parts)}/${s.pd}` : ''}:${holes.map((h2) => h2.map((v) => v.toFixed(2)).join('-')).join('|')}`;
      const o = keep(key, () => {
        if (s.piece === 'janela') { const b = new THREE.Mesh(new THREE.BoxGeometry(s.w, hh, Math.min(0.04, s.d)), new THREE.MeshStandardMaterial({ color: new THREE.Color().setRGB(0.55, 0.7, 0.9, THREE.LinearSRGBColorSpace), roughness: 0.05, transparent: true, opacity: 0.22, depthWrite: false })); b.castShadow = false; b.receiveShadow = false; return b; }
        // peça modelada pelo Claude (propgeo.js): se a pessoa mudar as medidas, estica com elas
        if (s.parts) try { const g = new THREE.Group(), pd = Array.isArray(s.pd) ? s.pd : [s.w, s.d, hh]; for (const q of buildParts(THREE, s.parts, [s.w / (pd[0] || s.w), hh / (pd[2] || hh), s.d / (pd[1] || s.d)])) { const id = q.mat || s.mat, mt = setMaterial(id, q.col || (q.mat ? null : s.col), () => mat(ALB[s.piece] ?? 0.3)); if (q.thin) mt.side = THREE.DoubleSide; if (q.glow) { mt.emissive.copy(new THREE.Color(q.col || '#ffd9a0')); mt.userData.glow = true; mt.userData.glowK = 1.5 * q.glow; } const b = new THREE.Mesh(curvedUV(q.geo, id), mt); b.position.y = -hh / 2; b.castShadow = !mt.userData.tr && !q.glow; b.receiveShadow = true; if (mt.userData.df?.d > 0.1) leaky(b, mt.userData.df.T * mt.userData.df.d); g.add(b); } return g; } catch { /* partes estragadas: fica o bloco simples */ }
        if (!holes.length) { const b = new THREE.Mesh(shape(Math.max(0.004, s.w - 2 * e), Math.max(0.004, hh - e), Math.max(0.004, (s.piece === 'porta' ? Math.min(0.05, s.d) : s.d) - 2 * e), [0, s.z0 + hh / 2, 0]), paint()); b.castShadow = b.receiveShadow = true; const df = b.material.userData?.df; if (df?.d > 0.1) leaky(b, df.T * df.d); return b; }
        // parede aos bocados: troços cheios entre as janelas, e por baixo (peitoril) e por cima (padieira) de cada uma
        const g = new THREE.Group(); const mt = paint(); const box = (u0, u1, z0, z1) => { if (u1 - u0 < 0.005 || z1 - z0 < 0.005) return; const b = new THREE.Mesh(shape(u1 - u0, z1 - z0, s.d - 2 * e, [(u0 + u1) / 2, s.z0 + (z0 + z1) / 2, 0]), mt); b.position.set((u0 + u1) / 2, (z0 + z1) / 2 - hh / 2, 0); b.castShadow = b.receiveShadow = true; g.add(b); };
        let u = -s.w / 2; for (const [a0, a1, h0, h1] of holes) { box(u, a0, 0, hh); box(a0, a1, 0, Math.min(hh, h0 - s.z0)); box(a0, a1, Math.max(0, h1 - s.z0), hh); u = Math.max(u, a1); } box(u, s.w / 2, 0, hh);
        return g;
      });
      o.position.copy(P3(s.x, s.y, (s.z0 + s.z1) / 2)); o.rotation.set(0, -rad(s.rot || 0), 0); if (o.isGroup && s.parts && o.userData.px === undefined) { const q = proxy(o); o.userData.px = q; if (q) o.add(q); }
      if (!o.userData.vc) { o.userData.vc = true; o.traverse(white); }
      if (MIR && !o.userData.mir) { o.userData.mir = true; if (s.mat === 'espelho' || s.parts?.some((p) => p.mat === 'espelho')) addMirrors(o, s, hh); }
      o.userData.tiny = Math.max(s.w, s.d, s.z1 - s.z0) < 0.32; o.traverse((c2) => { c2.userData.id = s.id; if (c2.material?.userData.glow) c2.material.emissiveIntensity = (m.Ereq / Math.PI) * (c2.material.userData.glowK || 1.5); });
      if (edit && s.piece !== 'janela') {
        const thin = Math.min(s.w, s.d) < 0.12; const on = s.piece === 'parede' ? s : s.piece === 'porta' || thin ? walls.find((q) => { const a = rad(q.rot || 0), dx = s.x - q.x, dy = s.y - q.y; return Math.abs(-dx * Math.sin(a) + dy * Math.cos(a)) < q.d / 2 + 0.14 && Math.abs(dx * Math.cos(a) + dy * Math.sin(a)) < q.w / 2; }) : null;
        o.userData.fade = on ? inward(on) : null;
        if ((o.userData.fade || s.piece === 'parede') && !o.userData.ghost) { o.userData.ghost = []; o.traverse((c2) => { if (c2.isMesh) { const pt0 = c2.material.customProgramCacheKey?.() === 'sala'; c2.material = c2.material.clone(); if (pt0) reflectRoom(c2.material); faded(c2.material); o.userData.ghost.push(c2.material); } }); }
        if (o.userData.ghost && !o.userData.fade) o.userData.ghost.forEach((q) => { q.opacity = s.piece === 'parede' ? 0.45 : 1; q.depthWrite = s.piece !== 'parede'; });
      }
    }
    // interior (Sol → Interior): teto à altura das paredes, só visto de baixo — o sol só entra pelas janelas
    if (m.indoor) {
      // o teto cobre a sala: as paredes e tudo o que está dentro (pessoas, câmaras, luzes), com folga
      const pts = [...m.sets.filter((q) => q.piece === 'parede').flatMap((q) => { const c = Math.cos(rad(q.rot || 0)), sn = Math.sin(rad(q.rot || 0)); return [[q.x - c * q.w / 2, q.y - sn * q.w / 2], [q.x + c * q.w / 2, q.y + sn * q.w / 2]]; }), ...m.people.map((q) => [q.x, q.y]), ...(m.cams || []).map((q) => [q.x, q.y]), ...m.src.filter((q) => q.kind === 'light').map((q) => [q.x, q.y])];
      if (!pts.length) pts.push([0, 0]);
      const xs = pts.map((q) => q[0]), ys = pts.map((q) => q[1]); const x0 = Math.min(...xs) - 1.5, x1 = Math.max(...xs) + 1.5, y0 = Math.min(...ys) - 1.5, y1 = Math.max(...ys) + 1.5;
      const RH = roomH(m.sets); const bk = `${RH.toFixed(2)}:${x0.toFixed(1)}:${x1.toFixed(1)}:${y0.toFixed(1)}:${y1.toFixed(1)}`;
      const ce = keep(`ceil:${bk}`, () => { const pl = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, y1 - y0).rotateX(Math.PI / 2), mat(0.7)); pl.castShadow = true; pl.receiveShadow = true; pl.raycast = () => {}; return pl; });
      ce.position.copy(P3((x0 + x1) / 2, (y0 + y1) / 2, RH));
      // e fecha a sala à volta (onde não há parede desenhada o sol entrava por baixo do teto): paredes simples, quase
      // invisíveis no mapa 3D
      const encl = keep(`encl:${bk}:${edit ? 1 : 0}`, () => {
        const g = new THREE.Group(); const mt = mat(0.5); if (edit) { mt.transparent = true; mt.opacity = 0.12; mt.depthWrite = false; }
        const side = (cx, cy, len, rotY) => { const b = new THREE.Mesh(new THREE.BoxGeometry(len, RH, 0.05), mt); b.position.copy(P3(cx, cy, RH / 2)); b.rotation.y = rotY; b.castShadow = true; b.receiveShadow = true; b.raycast = () => {}; g.add(b); };
        side((x0 + x1) / 2, y0, x1 - x0, 0); side((x0 + x1) / 2, y1, x1 - x0, 0); side(x0, (y0 + y1) / 2, y1 - y0, Math.PI / 2); side(x1, (y0 + y1) / 2, y1 - y0, Math.PI / 2);
        return g;
      });
      void encl;
    }
    // pessoas
    for (const p of m.people) {
      const o = keep(`p:${p.id}:${(p.h || 1.75).toFixed(2)}:${lookKey(p.look)}`, () => person(p));
      o.position.copy(P3(p.x, p.y, 0)); o.rotation.set(0, Math.PI / 2 - rad(p.rot || 0), 0); if (o.userData.id !== p.id) o.traverse((c) => { c.userData.id = p.id; });
    }
    // bandeiras, nets, frames e rebatedores (tamanho real). Bandeiras e rebatedores fazem sombra; nets e telas leves deixam
    // passar; telas pesadas cortam a luz direta e passam a ser a fonte (luz de área do outro lado)
    for (const md of m.mods) {
      const o = keep(`m:${md.id}:${md.w}:${md.h}:${md.kind}:${md.cloth}`, () => {
        let mt;
        if (md.kind === 'flag') mt = mat(0.02, { side: THREE.DoubleSide });
        else if (md.kind === 'bounce') { const tint = /dourado/i.test(md.cloth) ? [0.7, 0.55, 0.32] : /prata/i.test(md.cloth) ? [0.8, 0.82, 0.85] : [0.8, 0.8, 0.8]; mt = new THREE.MeshStandardMaterial({ color: new THREE.Color().setRGB(...tint, THREE.LinearSRGBColorSpace), roughness: /prata|dourado/i.test(md.cloth) ? 0.45 : 0.9, metalness: /prata|dourado/i.test(md.cloth) ? 0.6 : 0, side: THREE.DoubleSide }); }
        else if (md.kind === 'net') mt = new THREE.MeshStandardMaterial({ color: 0x050505, transparent: true, opacity: 1 - md.T, roughness: 1, side: THREE.DoubleSide, depthWrite: false });
        else mt = new THREE.MeshPhysicalMaterial({ color: 0xf2f2f2, roughness: 1, transmission: Math.min(1, md.T * 1.4), thickness: 0, transparent: true, opacity: 0.55, side: THREE.DoubleSide });
        const pl = new THREE.Mesh(new THREE.PlaneGeometry(md.w, md.h), mt);
        pl.castShadow = md.kind === 'flag' || md.kind === 'bounce' || (md.kind === 'frame' && md.T * (1 - md.d) < 0.3); pl.receiveShadow = true;
        const fr = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(md.w, md.h)), new THREE.LineBasicMaterial({ color: 0x222222 })); pl.add(fr);
        return pl;
      });
      o.position.copy(P3(md.x, md.y, 1.6)); o.rotation.set(0, Math.PI / 2 - rad(md.rot || 0), 0); o.userData.id = md.id;
    }
    // rebatedores e telas: no tempo real entram como fontes suaves (no render a luz ressalta e atravessa sozinha)
    curtains(m, wb, poly);
    const byGi = poly && !lite && !(m.src.some((q) => q.kind === 'sky') && !tt);
    for (const b of m.bounces) {
      if (b.kind === 'cortina') { // no Render (e no modo leve) cada pano conta como fontes suaves; com luz indireta, ao vivo, é a própria cortina que ilumina a sala
        if (!b.tint) continue; const nc = lite ? 1 : Math.min(4, Math.ceil(b.w / 0.9)), nr = lite ? 1 : 2, { nx, ny, by } = b.field, off = b.dp / 2 + 0.012;
        for (const side of [0, 1]) { if (!(b.L[side] > 0.01)) continue; const n = side ? -1 : 1; for (let q = 0; q < nc; q++) for (let r = 0; r < nr; r++) {
          let e = 0, k = 0; for (let j = Math.floor((r * ny) / nr); j < ((r + 1) * ny) / nr; j++) for (let i = Math.floor((q * nx) / nc); i < ((q + 1) * nx) / nc; i++) { k++; for (const v of by.values()) e += v[side ? 0 : 1][j * nx + i]; }
          const W = b.w / nc, H = b.h / nr, l = keep(`cl:${b.id}:${side}:${q}:${r}:${W.toFixed(3)}:${H.toFixed(3)}`, () => { const a = new THREE.RectAreaLight(0xffffff, 1, W, H); a.userData.cort = true; return a; });
          l.intensity = ((e / k) * b.T) / Math.PI; l.color.setRGB(b.tint[0], b.tint[1], b.tint[2], THREE.LinearSRGBColorSpace); const u = ((q + 0.5) / nc - 0.5) * b.w, c = P3(b.x + b.u[0] * u + b.nrm[0] * off * n, b.y + b.u[1] * u + b.nrm[1] * off * n, b.z0 + ((r + 0.5) / nr) * b.h);
          l.position.copy(c); l.lookAt(c.clone().add(new THREE.Vector3(b.nrm[0] * n, 0, b.nrm[1] * n))); l.userData.live = !byGi; l.visible = mode === 'render' || !byGi;
        } } continue;
      }
      [0, 1].forEach((side) => {
        if (!(b.L[side] > 0.01)) return;
        const bw = b.w || Math.sqrt(b.A), bh = b.h || Math.sqrt(b.A), n = side ? -1 : 1;
        const l = keep(`bl:${b.id}:${side}:${bw}:${bh}`, () => { const r = new THREE.RectAreaLight(0xffffff, 1, bw, bh); r.userData.fake = true; return r; });
        l.intensity = b.L[side];
        if (b.tint) l.color.setRGB(b.tint[0], b.tint[1], b.tint[2], THREE.LinearSRGBColorSpace); else l.color.setRGB(1, 0.98, 0.95, THREE.LinearSRGBColorSpace);
        const c = P3(b.x, b.y, b.z).add(new THREE.Vector3(b.nrm[0] * 0.02 * n, 0, b.nrm[1] * 0.02 * n)); l.position.copy(c);
        l.lookAt(c.clone().add(new THREE.Vector3(b.nrm[0] * n, 0, b.nrm[1] * n))); l.visible = mode === 'live';
      });
    }
    // luzes: forma e tamanho do modificador (softbox, strip, octa → luz de área; lanterna → esfera; fresnel, projetor,
    // snoot → spot; grelha numa fonte grande → spot com o tamanho da fonte; abas → quatro folhas pretas à frente)
    let sky = null;
    for (const s of m.src) {
      if (s.kind === 'sky') { sky = s; continue; }
      const col = lightColor(s, wb);
      if (s.kind === 'sun') {
        const l = keep(`sun:${s.id}`, () => { const d = new THREE.DirectionalLight(); d.castShadow = true; d.shadow.mapSize.set(2048, 2048); Object.assign(d.shadow.camera, { left: -10, right: 10, top: 10, bottom: -10, near: 0.5, far: 80 }); d.shadow.bias = -0.0004; d.shadow.normalBias = 0.03; return d; });
        const ctr = C ? P3(C.x, C.y, 0) : new THREE.Vector3(); l.intensity = s.E; l.color.copy(col); l.target.position.copy(ctr); l.position.copy(ctr).add(new THREE.Vector3(-s.r[0] * 30, -s.r[2] * 30, -s.r[1] * 30)); continue;
      }
      const pos = P3(s.x, s.y, s.z), dir = new THREE.Vector3(s.d[0], s.d[2], s.d[1]);
      const sh = s.shape || { w: 0.2, h: 0.2, circ: true };
      const look = (o, back = 0) => { o.position.copy(pos).addScaledVector(dir, -back); o.lookAt(pos.clone().add(dir)); };
      if (sh.sphere || s.n === 0) { // lanterna / prático: para todos os lados
        const l = keep(`pt:${s.id}`, () => { const p = new THREE.PointLight(0xffffff, 1, 0, 2); p.castShadow = true; p.shadow.mapSize.set(512, 512); p.shadow.bias = -0.002; return p; });
        l.intensity = s.I; l.color.copy(col); l.position.copy(pos); l.radius = sh.sphere ? sh.w / 2 : 0.03; delete l.userData.full;
        // dentro de um abajur: a luz sai em leque por cima e por baixo, e o tecido deixa passar um resto (no render é o próprio abajur que tapa)
        const ab = s.casa && shadeOf(s, m.sets); if (ab) { l.userData.full = s.I; l.intensity = s.I * 0.16; for (const [k, ang, y] of [['b', ab.down, -1], ['c', ab.up, 1]]) { const f = keep(`ap:${s.id}:${k}`, () => { const p = new THREE.SpotLight(0xffffff, 1, 0, 1, 0.3, 2); p.castShadow = true; p.userData.fake = true; p.shadow.camera.near = 0.04; p.shadow.camera.far = 14; p.shadow.bias = -0.0006; p.shadow.normalBias = 0.02; return p; }); f.intensity = s.I; f.color.copy(col); f.angle = Math.min(1.45, ang * 1.06); f.position.copy(pos); f.target.position.copy(pos).add(new THREE.Vector3(0, y, 0)); f.visible = mode === 'live'; } }
        const r = sh.sphere ? sh.w / 2 : 0.03;
        const ball = keep(`pb:${s.id}:${r}`, () => { const b = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16), new THREE.MeshBasicMaterial({ color: 0xfff2d8, transparent: r > 0.05, opacity: r > 0.05 ? 0.55 : 1 })); b.castShadow = false; return b; }); ball.position.copy(pos); ball.visible = !s.casa; ball.material.color.set(0xfff2d8).multiplyScalar(Math.max(1, m.Ereq)); // na luz da casa já se vê o candeeiro
      } else if ((s.cap || s.tube || s.window) && s.acc !== 'grid' && s.acc !== 'snoot') { // fonte grande: luz de área (luminância = intensidade ÷ área)
        const l = keep(`a:${s.id}:${sh.w}:${sh.h}`, () => { const r = new THREE.RectAreaLight(0xffffff, 1, sh.w, sh.h); r.userData.circ = !!sh.circ; return r; });
        l.userData.I = s.I; l.intensity = s.I / (sh.w * sh.h); l.isCircular = false; l.color.copy(col); look(l);
        if (!s.window) { const body = keep(`ab:${s.id}:${sh.w}:${sh.h}:${sh.circ ? 1 : 0}`, () => (sh.circ ? new THREE.Mesh(new THREE.CylinderGeometry(sh.w / 2 * 1.04, sh.w / 6, 0.3, 24, 1, true).rotateX(Math.PI / 2).translate(0, 0, -0.15), mat(0.03, { side: THREE.DoubleSide })) : new THREE.Mesh(new THREE.BoxGeometry(sh.w * 1.05, sh.h * 1.05, 0.04), mat(0.03)))); look(body, 0.01); }
      } else { // spot (com raio: sombras suaves no render)
        const l = keep(`sp:${s.id}`, () => { const p = new THREE.SpotLight(0xffffff, 1, 0, Math.PI / 4, 0.7, 2); p.radius = 0; p.castShadow = true; p.shadow.mapSize.set(1024, 1024); p.shadow.camera.near = 0.1; p.shadow.camera.far = 40; p.shadow.bias = -0.0003; p.shadow.normalBias = 0.02; return p; });
        const half = Math.acos(Math.pow(0.5, 1 / Math.max(0.3, s.n)));
        // o 3D esbate do centro até à borda (smoothstep); com penumbra 1 e esta borda, a meia luz cai exatamente no ângulo do
        // feixe (o mesmo do mapa e do spot/flood). Snoot e projetor: borda dura logo a seguir ao feixe.
        const hard = s.acc === 'snoot' || s.mod === 'projector';
        l.intensity = s.I; l.color.copy(col); l.angle = hard ? Math.min(rad(80), half * 1.12) : Math.min(rad(89), Math.acos(Math.max(-1, 2 * Math.cos(half) - 1))); l.penumbra = hard ? 0.15 : 1; l.decay = 2; l.distance = 0;
        l.radius = s.cap ? Math.sqrt(s.area / Math.PI) : s.mod === 'projector' ? 0.02 : 0.08;
        l.position.copy(pos); l.target.position.copy(pos.clone().add(dir));
        const big = s.cap && sh.w > 0.3;
        const body = keep(`sb:${s.id}:${big ? sh.w : 0}`, () => (big ? new THREE.Mesh(new THREE.BoxGeometry(sh.w * 1.05, sh.h * 1.05, 0.12), mat(0.03)) : new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, s.acc === 'snoot' ? 0.45 : 0.26, 16).rotateX(Math.PI / 2), mat(0.04))));
        look(body, big ? 0.07 : s.acc === 'snoot' ? 0.24 : 0.16);
      }
      if (s.acc === 'barndoors') {
        const fw = Math.max(0.22, sh.w), fh = Math.max(0.22, sh.h);
        const doors = keep(`bd:${s.id}:${fw}:${fh}`, () => {
          const g = new THREE.Group(); const fm = mat(0.02, { side: THREE.DoubleSide });
          // cada folha presa à borda da frente e aberta ~45° para fora (o grupo olha na direção da luz: +Z)
          [[0, 1, fw], [0, -1, fw], [1, 0, fh], [-1, 0, fh]].forEach(([sx, sy, len]) => {
            const pivot = new THREE.Group(); pivot.position.set(sx * fw / 2, sy * fh / 2, 0);
            const pl = new THREE.Mesh(sy ? new THREE.PlaneGeometry(len, 0.2) : new THREE.PlaneGeometry(0.2, len), fm); pl.castShadow = true;
            if (sy) { pl.rotation.x = Math.PI / 2; pl.position.z = 0.1; pivot.rotation.x = -sy * 0.8; }
            else { pl.rotation.y = -Math.PI / 2; pl.position.z = 0.1; pivot.rotation.y = sx * 0.8; }
            pivot.add(pl); g.add(pivot);
          });
          return g;
        });
        look(doors, -0.02);
      }
    }
    // céu: ambiente vindo de cima (radiância = E / π)
    workEnv = false; if (sky) {
      if (!skyTex) { skyTex = new GradTex(); }
      const c = lightColor(sky, wb); skyTex.topColor.copy(c); skyTex.bottomColor.setRGB(0.12, 0.12, 0.12, THREE.LinearSRGBColorSpace); skyTex.update();
      scene.environment = skyTex; scene.environmentIntensity = sky.E / Math.PI;
    } else if (edit && m.work !== false) { // luz de trabalho: um estúdio neutro à volta, para os materiais brilharem
      if (!studio) { pmrem ||= new THREE.PMREMGenerator(renderer); studio = pmrem.fromScene(new RoomEnvironment(), 0.04, 0.1, 100, { size: 128 }).texture; }
      scene.environment = studio; scene.environmentIntensity = m.Ereq * 0.11; workEnv = true;
    } else { scene.environment = blackEnv(); scene.environmentIntensity = 1; }
    if (edit) editExtras(m);
    sweep();
    // escolher uma peça ou mudar um rótulo não mexe na luz: nem sombras, nem reflexos, nem luz indireta se refazem
    const ls = `${lastSig}|${m.work !== false}`; if (ls === lit1 && !rep) { if (probeTex) { scene.environment = probeTex.texture; scene.environmentIntensity = 1; } draw(); return; } lit1 = ls; rep = false;
    if (poly && !lite && !(sky && !tt)) giGrids(m, poly); batchSoon(m); probeSoon(m, poly, sky, !!tt);
    // no tempo real só fazem sombra as luzes que mais contam (cada sombra é mais uma passagem de desenho). O número de lugares
    // é sempre o mesmo: se mudasse com cada luz que se junta ou tira, o browser tinha de preparar outra vez todos os materiais
    const all = [...objs.values()].filter((o) => o.isLight && o.visible && !o.userData.work && !o.userData.cort), slots = Math.max(2, Math.min(4, 6 - Math.max(0, gi.length - 1)));
    const by = (t) => all.filter((o) => o[t]).sort((a, b) => b.intensity - a.intensity), sun = by('isDirectionalLight'), spots = by('isSpotLight'), pts = by('isPointLight');
    const nP = edit ? 1 : Math.min(1, pts.length), nS = Math.max(1, slots - nP - Math.min(1, sun.length)); const cast = (l, on) => { l.shadow.radius = 3; if (l.castShadow !== on) l.castShadow = on; if (l.isSpotLight && l.shadow.mapSize.x !== (edit ? 512 : 1024)) { l.shadow.mapSize.set(edit ? 512 : 1024, edit ? 512 : 1024); l.shadow.map?.dispose(); l.shadow.map = null; } };
    sun.forEach((l, i) => cast(l, i < 1)); spots.forEach((l, i) => cast(l, i < nS)); pts.forEach((l, i) => cast(l, i < nP)); if (edit && !lite) pad({ sc: nS - Math.min(nS, spots.length), s: up(Math.max(0, spots.length - nS), 4), pc: nP - Math.min(nP, pts.length), p: up(Math.max(0, pts.length - nP), 4), r: up(by('isRectAreaLight').length, 2, 2) });
    renderer.shadowMap.needsUpdate = true; prep(['isSpotLight', 'isPointLight', 'isRectAreaLight', 'isDirectionalLight', 'isHemisphereLight'].map((t) => { let n = 0, c = 0; scene.traverseVisible((o) => { if (o[t]) { n++; if (o.castShadow) c++; } }); return `${n}/${c}`; }).join() + `|${gi.length}|${sky ? 1 : 0}|${scene.environment ? 1 : 0}`); draw();
  }
  // Reflexos: uma fotografia à volta, tirada do meio da sala, que os materiais brilhantes refletem (e que dá a luz que
  // ressalta nas paredes, por alto). Faz-se quando se para de mexer. O Render calcula tudo isto a sério
  // peças juntas em blocos (batch3d.js)
  let lit1 = '', rep = false, bat = null, batKey = '', batT = 0, moved = 0;
  // cortinas translúcidas: a luz que chega a cada ponto, de cada lado, vai para uma imagem pequena que o material da cortina lê
  function curtains(m, wb, poly) {
    const by = new Map(m.bounces.filter((b) => b.kind === 'cortina').map((b) => [b.id, b])); if (!by.size) return; const cols = new Map(m.src.map((s) => [s.id, lightColor(s, wb)]));
    for (const [key, o] of objs) {
      if (!key.startsWith('set:')) continue; const ms = []; o.traverse((c) => { if (c.isMesh && c.material?.userData?.dfu) ms.push(c); }); if (!ms.length) continue; const b = by.get(ms[0].userData.id); if (!b?.field) continue;
      const { nx, ny, by: src } = b.field, px = new Uint16Array(nx * 2 * ny * 4), acc = new Float32Array(nx * 2 * ny * 3), t = throughCol(b.col), k = b.T / Math.PI, sum = [0, 0, 0];
      for (const [id, [A, B]] of src) { const c = cols.get(id); if (!c) continue; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) for (const side of [0, 1]) { const e = (side ? A : B)[j * nx + i] * k, q = (j * nx * 2 + side * nx + i) * 3; acc[q] += e * c.r * t.r; acc[q + 1] += e * c.g * t.g; acc[q + 2] += e * c.b * t.b; } }
      for (let i = 0, n = nx * 2 * ny; i < n; i++) { for (let q = 0; q < 3; q++) { px[i * 4 + q] = THREE.DataUtils.toHalfFloat(Math.min(65000, acc[i * 3 + q])); sum[q] += acc[i * 3 + q]; } px[i * 4 + 3] = 15360; }
      const mx = Math.max(...sum, 1e-9); b.tint = sum.map((v) => v / mx); o.userData.dfT?.dispose(); const T = new THREE.DataTexture(px, nx * 2, ny, THREE.RGBAFormat, THREE.HalfFloatType); T.minFilter = T.magFilter = THREE.LinearFilter; T.needsUpdate = true; o.userData.dfT = T;
      // junto a uma parede, o lado de lá não conta para a luz indireta: senão as sondas entre a cortina e a janela enchiam a sala de luz
      let out = 0; if (poly) { let near = 9, cx = 0, cy = 0; poly.forEach(([x0, y0], i) => { const [x1, y1] = poly[(i + 1) % poly.length], l = Math.hypot(x1 - x0, y1 - y0) || 1; cx += x0 / poly.length; cy += y0 / poly.length; const h = Math.max(0, Math.min(1, ((b.x - x0) * (x1 - x0) + (b.y - y0) * (y1 - y0)) / (l * l))); near = Math.min(near, Math.hypot(b.x - x0 - h * (x1 - x0), b.y - y0 - h * (y1 - y0))); }); if (near < 0.7) out = (cx - b.x) * b.nrm[0] + (cy - b.y) * b.nrm[1] > 0 ? -1 : 1; }
      for (const c of ms) { const u = c.material.userData.dfu; u.dfMap.value = T; u.dfOn.value = 1; u.dfOut.value = out; u.dfC.value.set(b.x, b.y, b.u[0], b.u[1]); u.dfS.value.set(b.w, b.z0, b.h, nx); }
    }
  }
  const batSig = (m) => m.sets.map((s) => `${s.id}${s.piece}${s.x},${s.y},${s.rot},${s.w},${s.d},${s.z0},${s.z1},${s.col}${s.mat}${s.parts ? partsId(s.parts) : ''}`).join('|');
  const unbatch = () => { clearTimeout(batT); bat?.free(); bat = null; batKey = ''; };
  function rebatch() { if (bat || gone || mode !== 'live' || drag || !model || model.sets.length < 12) return; const L = []; for (const [k, o] of objs) if (k.startsWith('set:')) L.push(o); try { bat = makeBatches(L, (m) => { const q = m.clone(); if (m.customProgramCacheKey?.().startsWith('sala')) reflectRoom(q); return q; }); batKey = batSig(model); scene.add(bat.root); if (edit) fadeWalls(); host.dataset.blocos = bat.count; } catch (e) { console.warn('blocos:', e?.message || e); unbatch(); } }
  function batchSoon(m) { const k = batSig(m); if (bat && k === batKey) return; unbatch(); if (!shown1) { rebatch(); return; } batT = setTimeout(() => { rebatch(); draw(); }, 240); }
  let probeT = 0, probeRT = null, probeCam = null, probeTex = null, pmrem = null; const lit0 = { env: null, k: 1 };
  // a luz que ressalta: faz-se aos bocados, uns poucos pontos de cada vez, para se poder continuar a mexer
  let gi = [], giKey = '', job = null, giArgs = null, jobRaf = 0;
  const giDrop = () => { gi.forEach((g) => { scene.remove(g); g.dispose(); }); gi = []; giKey = ''; };
  const blackEnv = () => { if (!blk) { pmrem ||= new THREE.PMREMGenerator(renderer); blk = pmrem.fromScene(new THREE.Scene(), 0, 0.1, 10, { size: 128 }).texture; } return blk; };
  function giGrids(m, poly) {
    const H = roomH(m.sets), k = JSON.stringify([poly.map((p) => p.map((v) => Math.round(v * 50))), H]); if (k !== giKey) { giDrop(); gi = grids(poly, H); gi.forEach((g) => { g._ensureTextures?.(); scene.add(g); }); giKey = k; }
  }
  function giStart() {
    giGrids(giArgs.m, giArgs.poly);
    job = { pass: 0, g: 0, at: 0, n: 1, sh: true }; cancelAnimationFrame(jobRaf); jobRaf = requestAnimationFrame(giStep);
  }
  function giStep() {
    if (!job) return; if (mode !== 'live') { job = null; giArgs.again = true; return; } if (drag || performance.now() - moved < 220) { jobRaf = requestAnimationFrame(giStep); return; }
    const g = gi[job.g], tot = probes(g), n = Math.min(job.n, tot - job.at), t = performance.now();
    // as sombras são as mesmas do princípio ao fim: só se desenham na primeira volta
    const sm = renderer.shadowMap, keepSh = !job.sh; if (keepSh) Object.defineProperty(sm, 'needsUpdate', { configurable: true, get: () => false, set() {} }); job.sh = false;
    try { capture(blackEnv(), 1, () => g.bake(renderer, scene, { cubemapSize: 8, near: 0.04, far: 40, start: job.at, count: n, pass: job.pass }), true); } catch (e) { console.warn('luz indireta:', e?.message || e); job = null; giDrop(); draw(); return; } finally { if (keepSh) Object.defineProperty(sm, 'needsUpdate', { configurable: true, writable: true, enumerable: true, value: false }); }
    renderer.getContext().finish?.(); const dt = performance.now() - t; job.n = Math.max(1, Math.min(16, Math.round(job.n * Math.max(0.5, Math.min(2, 24 / Math.max(2, dt)))))); job.at += n;
    if (job.at >= tot) { job.at = 0; job.g++; if (job.g >= gi.length) { job.g = 0; job.pass++; draw(); } }
    if (job.pass > 2) { job = null; try { takeProbe(giArgs.lo, giArgs.hi); } catch { draw(); } host.dataset.gi = 'ok'; return; } jobRaf = requestAnimationFrame(giStep);
  }
  function probeSoon(m, poly, sky, roof) {
    clearTimeout(probeT); job = null; giArgs = null; delete host.dataset.gi; if (sky && !roof) poly = null; if (!poly) giDrop(); lit0.env = scene.environment; lit0.k = scene.environmentIntensity; lit0.sky = sky ? [skyTex, scene.environmentIntensity] : null; roomBox.rbOn.value = 0; if (!poly) { probeTex?.dispose(); probeTex = null; return; }
    if (probeTex) { scene.environment = probeTex.texture; scene.environmentIntensity = 1; roomBox.rbOn.value = 1; } // o de antes serve enquanto não há outro
    const xs = poly.map((q) => q[0]), ys = poly.map((q) => q[1]); const lo = P3(Math.min(...xs), Math.min(...ys), 0), hi = P3(Math.max(...xs), Math.max(...ys), roomH(m.sets));
    probeT = setTimeout(() => { if (mode !== 'live' || drag || busy) { if (mode === 'live') probeSoon(m, poly, sky, roof); else giArgs = { m, poly, lo, hi, again: true }; return; } giArgs = { m, poly, lo, hi }; rebatch(); try { takeProbe(lo, hi); } catch { /* sem reflexos da sala: fica como estava */ } if (!lite) giStart(); }, 260);
  }
  function takeProbe(lo, hi) {
    probeRT ||= new THREE.WebGLCubeRenderTarget(192, { type: THREE.HalfFloatType, generateMipmaps: false }); probeCam ||= new THREE.CubeCamera(0.03, 60, probeRT); pmrem ||= new THREE.PMREMGenerator(renderer);
    const at = new THREE.Vector3().addVectors(lo, hi).multiplyScalar(0.5); at.y = Math.min(1.35, hi.y * 0.52); const ray = new THREE.Raycaster(); // se o meio calha dentro de um móvel, sobe
    void ray; for (const s of model.sets) if (s.piece !== 'parede' && s.z1 > at.y && Math.hypot(s.x - at.x, s.y - at.z) < Math.max(s.w, s.d) / 2 + 0.1) at.y = Math.min(hi.y - 0.25, Math.max(at.y, s.z1 + 0.2));
    capture(lit0.env, lit0.k, () => {
      const e0 = scene.environment, k0 = scene.environmentIntensity; roomBox.rbOn.value = 0; probeCam.position.copy(at); probeCam.updateMatrixWorld(true);
      try { probeCam.update(renderer, scene); const n = pmrem.fromCubemap(probeRT.texture); probeTex?.dispose(); probeTex = n; roomBox.rbMin.value.copy(lo); roomBox.rbMax.value.copy(hi); roomBox.rbPos.value.copy(at); } finally { scene.environment = e0; scene.environmentIntensity = k0; }
    });
    scene.environment = probeTex.texture; scene.environmentIntensity = 1; roomBox.rbOn.value = 1; draw();
  }
  // desenhar a cena para as sondas: sem ícones, com as paredes todas e com o céu lá fora
  function capture(env, k, fn, coarse) {
    const back = [() => showMirrors(true)]; showMirrors(false); const rough = coarse && bat?.coarse;
    if (rough) { rough.visible = true; const l = bat.parts; l.forEach((c) => { c.visible = false; }); back.push(() => { rough.visible = false; l.forEach((c) => { c.visible = true; }); }); }
    else if (bat) for (const c of bat.parts) if (c.userData.fade) { const q = c.material, a = q.opacity, w = q.depthWrite; q.opacity = 1; q.depthWrite = true; back.push(() => { q.opacity = a; q.depthWrite = w; }); } const hide = (o) => { if (o?.visible) { o.visible = false; back.push(() => { o.visible = true; }); } }; for (const [k, o] of objs) { if (/^(bc|grid|fr|pole|cam|cone|ico)/.test(k)) hide(o); if (coarse && o.userData?.tiny) hide(o); else if (rough && k.startsWith('set:')) { if (o.userData.px) { const px = o.userData.px; if (px.material.emissive.getHex()) { px.material.emissiveIntensity = (model.Ereq || 0) / Math.PI; px.visible = true; back.push(() => { px.visible = false; }); } } else o.children.forEach((c) => { if (c.isMesh && !c.material.userData.glow && !c.material.userData.df) hide(c); }); if (o.isMesh && !o.material.userData?.df) hide(o); } else if (coarse && o.userData?.px) { const px = o.userData.px, ks = o.children.filter((c) => c !== px && c.visible); px.material.emissiveIntensity = (model.Ereq || 0) / Math.PI; ks.forEach((c) => { c.visible = false; }); px.visible = true; back.push(() => { px.visible = false; ks.forEach((c) => { c.visible = true; }); }); } for (const g of o.userData?.ghost || []) { const a = g.opacity, w = g.depthWrite; g.opacity = 1; g.depthWrite = true; back.push(() => { g.opacity = a; g.depthWrite = w; }); } } hide(giz);
    const e0 = scene.environment, k0 = scene.environmentIntensity, b0 = scene.background, i0 = scene.backgroundIntensity, t = renderer.toneMapping; scene.environment = env; scene.environmentIntensity = k; renderer.toneMapping = THREE.NoToneMapping; if (lit0.sky) { [scene.background, scene.backgroundIntensity] = lit0.sky; }
    clothCap.value = coarse ? 1 : 0; try { fn(); } finally { clothCap.value = 0; scene.environment = e0; scene.environmentIntensity = k0; scene.background = b0; scene.backgroundIntensity = i0; renderer.toneMapping = t; back.forEach((f) => f()); }
  }
  // parada a imagem, junta-se a sombra de contacto (debaixo dos móveis, nos cantos)
  let ao = null, aoT = 0;
  const aoHide = () => { const b = [...mirrors]; showMirrors(false); for (const c of bat?.parts || []) if (c.userData.fade && c.material.opacity < 0.6) { c.visible = false; b.push(c); } for (const [k, o] of objs) { const g = o.userData?.ghost; if (o.visible && (/^(bc|grid|fr|pole|cam|pk|pb|cone|ico)/.test(k) || g?.some((q) => q.opacity < 0.6))) { o.visible = false; b.push(o); } else o.traverse?.((c) => { if (c.visible && c.isMesh && c.material?.userData?.tr) { c.visible = false; b.push(c); } }); } const gv = giz?.visible; if (giz) giz.visible = false; const fv = floor.visible; return () => { b.forEach((o) => { o.visible = true; }); if (giz) giz.visible = gv; floor.visible = fv; }; };
  function settle() { clearTimeout(aoT); if (!gi.length) { if (pr < PR) aoT = setTimeout(() => { if (mode === 'live' && !drag) { moved = 0; draw(); } }, 200); return; } aoT = setTimeout(() => { if (mode !== 'live' || drag || !gi.length) return; try { moved = 0; res(PR); ao ||= contact(renderer, scene, camera); renderer.render(scene, camera); ao.draw(aoHide); } catch (e) { console.warn('sombra de contacto:', e?.message || e); aoT = 0; ao = null; } }, 140); }
  // a rodar a vista, se a placa não acompanha, baixa a resolução; parada, volta à máxima
  const PR = renderer.getPixelRatio(); let pr = PR, tDraw = 0, slow = 16;
  const res = (v) => { if (Math.abs(v - pr) < 0.01) return; pr = v; renderer.setPixelRatio(v); };
  function pace() { const t = performance.now(), d = t - tDraw; tDraw = t; if (d < 400 && t - moved < 120) { slow = slow * 0.7 + d * 0.3; if (slow > 34 && pr > PR * 0.5) { res(Math.max(PR * 0.5, pr * 0.8)); slow = 22; } } else if (t - moved > 250) res(PR); }
  function draw() { cancelAnimationFrame(raf); if (busy) return; raf = requestAnimationFrame(() => { if (mode === 'live' && !busy) { pace(); if (edit) { fadeWalls(); cutScan(); } renderer.render(scene, camera); if (edit) placeLabels(); settle(); } }); }
  function fadeWalls() {
    for (const o of objs.values()) { const f = o.userData.fade; if (!f) continue; const t = Math.max(0, Math.min(1, ((camera.position.x - f.x) * f.n[0] + (camera.position.z - f.y) * f.n[1] + 0.4) / 1.4)); const v = 0.1 + 0.9 * t * t * (3 - 2 * t); o.userData.ghost.forEach((q) => { q.opacity = v; q.depthWrite = v > 0.6; }); }
    for (const c of bat?.parts || []) { const f = c.userData.fade; if (!f) continue; const t = Math.max(0, Math.min(1, ((camera.position.x - f.x) * f.n[0] + (camera.position.z - f.y) * f.n[1] + 0.4) / 1.4)), v = 0.1 + 0.9 * t * t * (3 - 2 * t); c.material.opacity = v; c.material.depthWrite = v > 0.6; }
  }
  function size() {
    const r = host.getBoundingClientRect(); const aspect = model?.cam?.aspect || 16 / 9;
    w = Math.max(160, Math.round(r.width)); h = edit ? Math.max(160, Math.round(r.height)) : Math.round(w / aspect);
    if (edit) { camera.aspect = w / h; camera.updateProjectionMatrix(); if (lock) applyLock(); }
    renderer.setSize(w, h); draw();
  }
  const ro = new ResizeObserver(size); ro.observe(host);

  // ---------- modo de edição: o mapa de luz em 3D ----------
  // Navegação à Blender: botão do meio (ou esquerdo no vazio) roda, Shift+meio (ou direito) desloca, roda aproxima para o
  // cursor; 7 de cima, 1 de frente, 3 de lado, 0 pela câmara. Clicar escolhe; arrastar a peça move-a no chão (as luzes
  // mantêm a altura); a seta azul sobe/desce, o anel amarelo roda, a bola laranja aponta. G move, R roda, Z (a mover)
  // passa a subir/descer, Esc cancela.
  let camLock = false, mvCam = null, mvT = 0; // prender a câmara do mapa à vista: quem mexe na vista, mexe na câmara
  let controls = null, giz = null, labelsBox = null, drag = null, lastPtr = null;
  const raycaster = new THREE.Raycaster(); raycaster.layers.enable(HID); const ndc = new THREE.Vector2();
  const dirOf = (rot, tilt) => { const ct = Math.cos(rad(tilt || 0)); return new THREE.Vector3(Math.cos(rad(rot || 0)) * ct, Math.sin(rad(tilt || 0)), Math.sin(rad(rot || 0)) * ct); };
  if (edit) {
    camera.fov = 45; camera.near = 0.05; camera.far = 300; scene.background = new THREE.Color(0x0c0c11);
    controls = new OrbitControls(camera, renderer.domElement);
    controls.mouseButtons = { LEFT: THREE.MOUSE.ROTATE, MIDDLE: THREE.MOUSE.ROTATE, RIGHT: THREE.MOUSE.PAN };
    controls.zoomToCursor = true; controls.screenSpacePanning = true; controls.maxPolarAngle = Math.PI * 0.495;
    controls.addEventListener('change', () => { if (mode === 'render') stopRender(true); if (lock && !progMove) { if (camLock && mode === 'live') { const d = new THREE.Vector3(); camera.getWorldDirection(d); const q = camera.position, r2 = (v) => Math.round(v * 100) / 100; mvCam = lock.id; onMove(lock.id, { x: r2(q.x), y: r2(q.z), height: r2(Math.max(0.05, q.y)), rot: Math.round((Math.atan2(d.z, d.x) * 1800) / Math.PI) / 10, tilt: Math.round((Math.asin(Math.max(-1, Math.min(1, d.y))) * 1800) / Math.PI) / 10 }); } else { lock = null; applyLock(); } } moved = performance.now(); draw(); onView(); });
    controls.addEventListener('end', () => { if (mvCam) { const id = mvCam; mvCam = null; clearTimeout(mvT); mvT = setTimeout(() => { if (!mvCam) onEnd(id, true); }, 350); } });
    giz = new THREE.Group(); scene.add(giz);
    labelsBox = document.createElement('div'); labelsBox.className = 'v3-labs'; host.append(labelsBox);
    host.tabIndex = 0;
    host.addEventListener('pointerdown', onDown, true);
    host.addEventListener('pointermove', (e) => { lastPtr = e; if (drag?.key) onDragMove(e); });
    host.addEventListener('keydown', onKey);
  }
  function fitView(m) {
    const pts = [...m.src.filter((x) => x.kind === 'light').map((x) => [x.x, x.y]), ...m.people.map((x) => [x.x, x.y]), ...m.sets.map((x) => [x.x, x.y]), ...(m.cams || []).map((x) => [x.x, x.y])];
    if (!pts.length) pts.push([0, 0]);
    const xs = pts.map((q) => q[0]), ys = pts.map((q) => q[1]); const cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2;
    const ext = Math.max(4, Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
    controls.target.copy(P3(cx, cy, 1)); camera.position.copy(P3(cx + ext * 0.45, cy + ext * 0.95, ext * 0.75 + 2)); controls.update();
  }
  // ver pela câmara do mapa: mesma posição, direção e objetiva; uma moldura com o formato da imagem (o resto escurece)
  let lock = null, progMove = false;
  const frameEl = edit ? Object.assign(document.createElement('div'), { className: 'v3-frame', hidden: true }) : null; if (frameEl) host.append(frameEl);
  function applyLock() {
    if (!frameEl) return;
    for (const [k, o] of objs) if (/^(cam|fr):/.test(k)) o.visible = !lock; // a ver pela câmara, as câmaras do mapa não se metem à frente
    if (!lock) { frameEl.hidden = true; if (camera.fov !== 45) { camera.fov = 45; camera.updateProjectionMatrix(); } return; }
    const A = lock.aspect || 16 / 9; let fw, fh;
    if (w / h > A) { fh = h; fw = h * A; camera.fov = lock.fov; } else { fw = w; fh = w / A; camera.fov = (2 * Math.atan(Math.tan(rad(lock.fov / 2)) * (h / fh)) * 180) / Math.PI; }
    camera.updateProjectionMatrix(); frameEl.hidden = false; frameEl.style.width = `${Math.round(fw)}px`; frameEl.style.height = `${Math.round(fh)}px`; frameEl.dataset.lab = lock.lab || '';
  }
  function viewCam(id) {
    if (!controls || !model) return; const C = (model.cams || []).find((c) => c.id === id) || (model.cams || []).find((c) => c.id === model.camId) || (model.cams || [])[0]; if (!C) return;
    const p0 = P3(C.x, C.y, C.z); camera.position.copy(p0); controls.target.copy(p0.clone().add(dirOf(C.rot, C.tilt).multiplyScalar(3)));
    lock = { id: C.id, aspect: C.aspect, fov: C.fov, lab: model.labels?.[C.id] || '' }; applyLock();
    progMove = true; controls.update(); progMove = false; draw();
  }
  function setView(k) {
    if (k === '0') { viewCam(null); return; }
    if (lock) { lock = null; applyLock(); }
    if (!controls) return; const t = controls.target, d = Math.max(3, camera.position.distanceTo(t));
    if (k === '7') camera.position.set(t.x, t.y + d, t.z + 0.001);
    if (k === '1') camera.position.set(t.x, t.y, t.z + d);
    if (k === '3') camera.position.set(t.x + d, t.y, t.z);
    if (camera.fov !== 45) { camera.fov = 45; camera.updateProjectionMatrix(); }
    controls.update(); draw();
  }
  function editExtras(m) {
    const wl = keep('work', () => new THREE.HemisphereLight(0xffffff, 0x303038, 1)); wl.intensity = m.work === false ? 0 : m.Ereq * 0.24; // luz de trabalho: ver tudo, ~1 stop abaixo
    const wd = keep('workdir', () => { const d = new THREE.DirectionalLight(0xffffff, 1); d.userData.work = true; d.castShadow = true; d.shadow.mapSize.set(2048, 2048); Object.assign(d.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 0.5, far: 60 }); d.shadow.bias = -0.0005; d.shadow.normalBias = 0.03; d.shadow.radius = 4; return d; });
    const wc = m.sets[0] ? P3(m.sets.reduce((a, q) => a + q.x, 0) / m.sets.length, m.sets.reduce((a, q) => a + q.y, 0) / m.sets.length, 0) : new THREE.Vector3(); wd.intensity = m.work === false ? 0 : m.Ereq * 0.3; wd.target.position.copy(wc); wd.position.copy(wc).add(new THREE.Vector3(5, 22, 8));
    keep('grid', () => { const g = new THREE.GridHelper(60, 60, 0x40404e, 0x24242c); g.position.y = 0.002; g.material.transparent = true; g.material.opacity = 0.45; g.raycast = () => {}; return g; });
    for (const [k, o] of objs) { const id = /^(sb|ab|pb|bd|pt|a|sp):/.test(k) ? k.split(':')[1] : null; if (id && o.userData.id !== id) o.traverse((c) => { c.userData.id = id; }); }
    for (const s of m.src) {
      if (s.kind !== 'light') continue;
      const pos = P3(s.x, s.y, s.z), dir = new THREE.Vector3(s.d[0], s.d[2], s.d[1]).normalize();
      const pk = keep(`pk:${s.id}`, () => { const c = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), new THREE.MeshBasicMaterial()); c.visible = false; return c; }); pk.position.copy(pos); pk.userData.id = s.id; // só para apanhar o clique
      if (s.n > 0 || s.tube) { const pole = keep(`pole:${s.id}`, () => { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1, 6), mat(0.3)); c.castShadow = false; return c; });
      pole.scale.y = Math.max(0.05, s.z); pole.position.set(pos.x, s.z / 2, pos.z); pole.userData.id = s.id; }
      if (s.n > 0 && s.beam < 170) { // feixe até onde chega para o diafragma da câmara
        const reach = Math.min(12, Math.max(0.6, Math.sqrt(s.I / Math.max(1, m.Ereq)))), r = reach * Math.tan(rad(s.beam / 2));
        const cone = keep(`bc:${s.id}:${reach.toFixed(1)}:${r.toFixed(2)}`, () => { const c = new THREE.Mesh(new THREE.ConeGeometry(r, reach, 32, 1, true).translate(0, -reach / 2, 0), new THREE.MeshBasicMaterial({ color: 0xffd9a0, transparent: true, opacity: 0.06, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending })); c.raycast = () => {}; return c; });
        cone.position.copy(pos); cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), dir); cone.material.color.copy(lightColor(s, m.wbK || 5600)).multiplyScalar(0.8);
      }
    }
    for (const c of m.cams || []) { // câmaras do mapa: corpo e o que enquadram
      const pos = P3(c.x, c.y, c.z), f = dirOf(c.rot, c.tilt);
      const body = keep(`cam:${c.id}`, () => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.18, 0.3), new THREE.MeshStandardMaterial({ color: 0x1e2ad4, roughness: 0.5 })); b.position.z = -0.12; const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.12, 16).rotateX(Math.PI / 2), mat(0.05)); lens.position.z = 0.08; g.add(b, lens); g.traverse((o) => { o.castShadow = false; }); return g; });
      body.position.copy(pos); body.lookAt(pos.clone().add(f)); body.visible = !lock; body.traverse((o) => { o.userData.id = c.id; });
      const fr = keep(`fr:${c.id}`, () => { const l = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0x8a95ff, transparent: true, opacity: 0.85 })); l.raycast = () => {}; return l; });
      const r = new THREE.Vector3().crossVectors(f, new THREE.Vector3(0, 1, 0)).normalize(), u = new THREE.Vector3().crossVectors(r, f).normalize();
      const L = 1.8, tv = Math.tan(rad(c.fov / 2)), th = tv * c.aspect;
      const cor = [[1, 1], [1, -1], [-1, -1], [-1, 1]].map(([a, b]) => pos.clone().addScaledVector(f, L).addScaledVector(r, a * th * L).addScaledVector(u, b * tv * L));
      const P = []; cor.forEach((q, i) => { P.push(pos, q, q, cor[(i + 1) % 4]); }); fr.geometry.setFromPoints(P); fr.visible = !lock;
    }
    // pegas da peça escolhida (sempre à vista, por cima de tudo)
    giz.children.slice().forEach((o) => { giz.remove(o); o.geometry?.dispose(); });
    const it = m.sel; if (!it) return;
    const lifted = it.kind === 'light' || it.kind === 'camera'; const pos = P3(it.x, it.y, lifted ? it.z || 0 : 0.03);
    const hm = (c) => new THREE.MeshBasicMaterial({ color: c, depthTest: false, transparent: true, opacity: 0.95 });
    const add = (o, handle) => { o.userData.handle = handle; o.renderOrder = 999; giz.add(o); };
    const ring = new THREE.Mesh(new THREE.TorusGeometry(lifted ? 0.55 : Math.max(0.55, (it.size || 0.6) * 0.75), 0.02, 8, 64), hm(0xffc94d)); ring.rotation.x = Math.PI / 2; ring.position.copy(pos); add(ring, 'rot');
    if (lifted) {
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.5, 8), hm(0x6f7bff)); shaft.position.copy(pos).add(new THREE.Vector3(0, 0.3, 0)); add(shaft, 'height');
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.15, 16), hm(0x6f7bff)); tip.position.copy(pos).add(new THREE.Vector3(0, 0.62, 0)); add(tip, 'height');
      const dir = dirOf(it.rot, it.tilt); const aim = new THREE.Mesh(new THREE.SphereGeometry(0.075, 16, 12), hm(0xff8a3d)); aim.position.copy(pos).addScaledVector(dir, 0.95); add(aim, 'aim');
      const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints([pos, aim.position.clone()]), new THREE.LineBasicMaterial({ color: 0xff8a3d, depthTest: false })); line.renderOrder = 999; line.raycast = () => {}; giz.add(line);
    }
  }
  function placeLabels() {
    const m = model; if (!m || !labelsBox) return; const html = []; const v = new THREE.Vector3();
    const put = (id, x, y, z, txt, cls) => { v.copy(P3(x, y, z)).project(camera); if (v.z > 1 || Math.abs(v.x) > 1.1 || Math.abs(v.y) > 1.1) return; html.push(`<span class="v3-lab ${cls}${id === m.sel?.id ? ' sel' : ''}" data-id="${id}" style="transform:translate(${((v.x + 1) / 2 * w).toFixed(0)}px,${((1 - v.y) / 2 * h).toFixed(0)}px) translate(-50%,-100%)">${txt}</span>`); };
    const f = (n) => n.toLocaleString('pt-PT', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    m.src.filter((s) => s.kind === 'light' && !s.window && !(m.locked && s.casa)).forEach((s) => put(s.id, s.x, s.y, s.z + 0.32, `${m.labels?.[s.id] || ''} · ${f(s.z)} m`, 'l'));
    (m.cams || []).forEach((c) => put(c.id, c.x, c.y, c.z + 0.3, `${m.labels?.[c.id] || ''} · ${f(c.z)} m`, 'c'));
    m.people.forEach((p) => put(p.id, p.x, p.y, (p.h || 1.75) + 0.18, p.name || '', 'p'));
    labelsBox.innerHTML = html.join('');
  }
  // ---------- arrastar no modo de edição ----------
  function rayAt(e) { const r = renderer.domElement.getBoundingClientRect(); ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); raycaster.setFromCamera(ndc, camera); return raycaster; }
  const hitPlane = (e, plane) => { const p = new THREE.Vector3(); return rayAt(e).ray.intersectPlane(plane, p) ? p : null; };
  const pickables = () => { const out = []; for (const o of objs.values()) if (!o.isLight && !o.isLineSegments) out.push(o); return out; };
  const isHouse = (id) => model.items.find((x) => x.id === id)?.kind === 'set' || model.src.some((s) => s.id === id && s.casa);
  const findId = (o) => { while (o) { if (o.userData?.id) return o.userData.id; o = o.parent; } return null; };
  let downAt = null;
  function onDown(e) {
    if (e.button !== 0) return;
    host.focus({ preventScroll: true });
    const lab = e.target.closest?.('.v3-lab[data-id]'); // os rótulos também se agarram: escolhe e arrasta
    if (lab) { e.preventDefault(); e.stopPropagation(); onPick(lab.dataset.id); startDrag('move', lab.dataset.id, e); return; }
    const rc = rayAt(e);
    const gh = model?.sel && rc.intersectObjects(giz.children, true).find((x) => x.object.userData.handle);
    if (gh) { startDrag(gh.object.userData.handle, model.sel.id, e); e.stopPropagation(); return; }
    const hits = rc.intersectObjects(pickables(), true).filter((x) => findId(x.object)); let hit = hits.find((x) => !(x.object.material?.opacity < 0.5 && x.object.material.visible)) || hits[0]; if (hit && model?.locked && isHouse(findId(hit.object))) hit = null; // décor trancado: é como clicar no vazio
    // décor: o primeiro clique escolhe e só depois se arrasta — senão, numa sala, rodar a vista mexia nos móveis e nas paredes
    if (hit && model.items.find((x) => x.id === findId(hit.object))?.kind === 'set' && findId(hit.object) !== model.sel?.id) { downAt = { x: e.clientX, y: e.clientY, id: findId(hit.object) }; window.addEventListener('pointerup', onEmptyUp, { once: true }); return; }
    if (hit) { const id = findId(hit.object); onPick(id); startDrag('move', id, e, hit.point); e.stopPropagation(); return; }
    downAt = { x: e.clientX, y: e.clientY }; window.addEventListener('pointerup', onEmptyUp, { once: true });
  }
  function onEmptyUp(e) { if (downAt && Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y) < 4) onPick(downAt.id || null); downAt = null; }
  function itemOf(id) { return model?.items?.find((x) => x.id === id); }
  function startDrag(kind, id, e, point, key = false) {
    const it = itemOf(id); if (!it) return;
    const lifted = it.kind === 'light' || it.kind === 'camera'; const z = lifted ? it.z || 0 : 0;
    drag = { kind, id, key, lifted, start: { x: it.x, y: it.y, height: it.z, rot: it.rot || 0, tilt: it.tilt || 0 }, z, moved: false };
    if (kind === 'move') { const p = point ? P3(0, 0, 0).copy(point) : hitPlane(e, new THREE.Plane(new THREE.Vector3(0, 1, 0), -z)); drag.plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -(point ? point.y : z)); const q = p || P3(it.x, it.y, z); drag.off = { x: it.x - q.x, y: it.y - q.z }; }
    if (kind === 'height' && lifted) { const p = heightHit(e, P3(it.x, it.y, z)); if (p) drag.hoff = z - p.y; }
    controls.enabled = false;
    if (!key) { window.addEventListener('pointermove', onDragMove); window.addEventListener('pointerup', onDragUp, { once: true }); }
    else window.addEventListener('pointerdown', onKeyDragClick, true);
  }
  // G/R: um clique em qualquer sítio confirma, o direito cancela
  function onKeyDragClick(e) {
    window.removeEventListener('pointerdown', onKeyDragClick, true);
    const d = drag; if (!d?.key) return; drag = null; controls.enabled = true;
    if (host.contains(e.target)) { e.preventDefault(); e.stopPropagation(); }
    if (e.button === 2) onMove(d.id, d.start);
    onEnd(d.id, d.moved && e.button !== 2);
  }
  // subir/descer é relativo ao sítio onde se agarrou (como no Blender), não salta para onde está o rato
  function heightHit(e, pos) { const n = new THREE.Vector3().subVectors(camera.position, pos).setY(0).normalize(); return hitPlane(e, new THREE.Plane().setFromNormalAndCoplanarPoint(n, pos)); }
  function onDragMove(e) {
    const d = drag; if (!d) return; const it = itemOf(d.id); if (!it) return;
    const pos = P3(it.x, it.y, d.lifted ? it.z || 0 : 0); const snap = (v, s) => Math.round(v / s) * s;
    if (d.kind === 'move') { const p = hitPlane(e, d.plane); if (!p) return; onMove(d.id, { x: snap(p.x + d.off.x, 0.05), y: snap(p.z + d.off.y, 0.05) }); }
    if (d.kind === 'height' && d.lifted) { const p = heightHit(e, pos); if (p) { if (d.hoff == null) d.hoff = (it.z || 0) - p.y; onMove(d.id, { height: Math.max(0.1, Math.min(9, snap(p.y + d.hoff, 0.05))) }); } }
    if (d.kind === 'rot') { const p = hitPlane(e, new THREE.Plane(new THREE.Vector3(0, 1, 0), -pos.y)); if (p) { let a = (Math.atan2(p.z - pos.z, p.x - pos.x) * 180) / Math.PI; if (!e.shiftKey) a = snap(a, 5); onMove(d.id, { rot: a }); } }
    if (d.kind === 'aim') { const n = new THREE.Vector3(); camera.getWorldDirection(n); const p = hitPlane(e, new THREE.Plane().setFromNormalAndCoplanarPoint(n, pos.clone().addScaledVector(dirOf(it.rot, it.tilt), 0.95))); if (p) { const v = p.sub(pos); onMove(d.id, { rot: Math.round((Math.atan2(v.z, v.x) * 180) / Math.PI), tilt: Math.max(-90, Math.min(90, Math.round((Math.atan2(v.y, Math.hypot(v.x, v.z)) * 180) / Math.PI))) }); } }
    d.moved = true;
  }
  function onDragUp() { window.removeEventListener('pointermove', onDragMove); const d = drag; drag = null; if (controls) controls.enabled = true; if (d) onEnd(d.id, d.moved); }
  function onKey(e) {
    if (e.target.closest?.('input, select, textarea')) return;
    const k = e.key.toLowerCase();
    if (['1', '3', '7', '0'].includes(k)) { e.preventDefault(); setView(k); return; }
    if (drag?.key && k === 'escape') { e.preventDefault(); e.stopPropagation(); window.removeEventListener('pointerdown', onKeyDragClick, true); const d = drag; drag = null; controls.enabled = true; onMove(d.id, d.start); onEnd(d.id); return; }
    if (drag?.key && k === 'z' && drag.lifted) { drag.kind = drag.kind === 'height' ? 'move' : 'height'; drag.hoff = null; if (drag.kind === 'height' && lastPtr) { const it = itemOf(drag.id); const p = heightHit(lastPtr, P3(it.x, it.y, it.z || 0)); if (p) drag.hoff = (it.z || 0) - p.y; } if (drag.kind === 'move') { const it = itemOf(drag.id); drag.plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -(it.z || 0)); const q = lastPtr && hitPlane(lastPtr, drag.plane); drag.off = q ? { x: it.x - q.x, y: it.y - q.z } : { x: 0, y: 0 }; } return; }
    if ((k === 'g' || k === 'r') && model?.sel && !drag && lastPtr) { e.preventDefault(); startDrag(k === 'g' ? 'move' : 'rot', model.sel.id, lastPtr, null, true); }
  }

  // ---------- render (path tracing) ----------
  let ptGeo = null, PT = null, lastSig = '', renderSig = null, pending = false;
  const sceneSig = (m) => JSON.stringify(m, (k, v) => (k === 'sel' || k === 'labels' || k === 'work' || k === 'locked' ? undefined : k === 'parts' && Array.isArray(v) ? partsId(v) : v));
  async function startRender() {
    if (!model) return;
    if (drag) { window.removeEventListener('pointerdown', onKeyDragClick, true); const d = drag; drag = null; controls.enabled = true; onEnd(d.id, d.moved); }
    onStatus({ mode: 'prep' });
    try { PT ||= await import('three-gpu-pathtracer'); } catch { onStatus({ mode: 'error', msg: 'Não deu para carregar o render.' }); return; }
    mode = 'render'; renderSig = lastSig;
    for (const [k, o] of objs) if (/^(sb|ab):/.test(k) || (edit && /^(bc|grid|fr|work):?/.test(k))) { o.userData.hid = true; o.visible = false; } if (edit) { giz.visible = false; labelsBox.hidden = true; } // o corpo dos projetores fica de fora: juntar ou mudar uma luz não obriga a preparar a sala outra vez
    // fontes grandes redondas e sem os rebatedores de mentira: no render a luz ressalta mesmo
    for (const o of objs.values()) { if (o.userData?.cort) o.visible = true; if (o.userData?.fake) o.visible = false; if (o.userData?.full) o.intensity = o.userData.full; if (o.isRectAreaLight && o.userData.circ) { o.isCircular = true; o.intensity = o.userData.I / (o.width * o.height * (Math.PI / 4)); } }
    if (!pt) { pt = new PT.WebGLPathTracer(renderer); pt.renderDelay = 0; pt.minSamples = 1; pt.fadeDuration = 0; pt.bounces = 5; pt.tiles.set(2, 2); pt.filterGlossyFactor = 0.5; clean = new PT.DenoiseMaterial();
      // pontos soltos, muito mais claros ou mais escuros do que tudo à volta, são ruído: puxam-se para os vizinhos antes de alisar
      { const A = 'centrPx.rgb *= centrPx.a;', f = clean.fragmentShader; if (f.includes(A)) clean.fragmentShader = f.replace(A, `${A}
        { vec2 px = 1.0 / vec2( textureSize( tex, 0 ) ); float hi = -1.0, h2 = -1.0, lo = 1e9, l2 = 1e9; vec3 k = vec3( 0.2126, 0.7152, 0.0722 );
          for ( float j = -1.0; j <= 1.0; j ++ ) for ( float i = -1.0; i <= 1.0; i ++ ) { if ( i == 0.0 && j == 0.0 ) continue; vec4 q = texture2D( tex, uv + vec2( i, j ) * px ); float v = dot( q.rgb * q.a, k ); if ( v > hi ) { h2 = hi; hi = v; } else if ( v > h2 ) h2 = v; if ( v < lo ) { l2 = lo; lo = v; } else if ( v < l2 ) l2 = v; }
          float c = dot( centrPx.rgb, k ); if ( c > h2 ) centrPx.rgb *= h2 / max( c, 1e-6 ); else if ( c < l2 ) centrPx.rgb = c > 1e-5 ? centrPx.rgb * ( l2 / c ) : vec3( l2 ); }`); } pt.renderToCanvasCallback = (tg, r, quad) => { const n = pt.samples, m0 = quad.material; if (n < 2) { const a = r.autoClear; r.autoClear = false; quad.render(r); r.autoClear = a; return; } clean.map = tg.texture; clean.sigma = Math.max(1.2, 5 - n / 60); clean.threshold = Math.max(0.02, Math.min(0.28, 0.9 / Math.sqrt(n)) * (model?.Ereq || 100) / Math.PI * 0.35); clean.kSigma = 1; quad.material = clean; quad.render(r); quad.material = m0; }; }
    if (!pt.cloth && (model.bounces || []).some((b) => b.kind === 'cortina')) { pt.cloth = true; scatterCloth(pt); } // só com cortinas: o resto das salas fica com o programa de sempre
    clearTimeout(probeT); if (scene.environment !== skyTex) scene.environment = null; // nem a luz de trabalho nem os reflexos por alto entram no render
    glass(true); showMirrors(false); showPads(false); if (bat) bat.root.visible = false;
    // só mudaram as luzes ou a câmara: a geometria que o Render já preparou continua a servir
    const gk = JSON.stringify([batSig(model), model.people, model.mods, model.scan?.url || 0, model.indoor, (model.src || []).filter((q) => q.acc === 'barndoors').map((q) => [q.id, q.x, q.y, q.z, q.d, q.shape])], (k, v) => (k === 'parts' && Array.isArray(v) ? partsId(v) : v));
    if (ptGeo === gk) { scene.updateMatrixWorld(true); pt.updateCamera(); pt.updateLights(); pt.updateEnvironment(); pt.updateMaterials(); pt.reset(); } else { pt.setScene(scene, camera); ptGeo = gk; }
    const t0 = performance.now(), gl = renderer.getContext(); let burst = 1, sync1 = null, tb = 0;
    // a placa é que manda no ritmo: enquanto responde depressa, leva mais trabalho em cada imagem do ecrã
    const step = () => {
      if (mode !== 'render') return;
      // enquanto o browser prepara o programa não se pede trabalho nenhum: senão juntava-se tudo e a placa ia abaixo quando ele ficasse pronto
      if (pt.isCompiling) { burst = 1; onStatus({ mode: 'prep' }); pt.renderSample(); ptRaf = requestAnimationFrame(step); return; }
      if (sync1) { const st = gl.clientWaitSync(sync1, 0, 0); if (st === gl.TIMEOUT_EXPIRED) { ptRaf = requestAnimationFrame(step); return; } gl.deleteSync(sync1); sync1 = null; const dt = performance.now() - tb; if (pt.samples >= 1) burst = Math.max(1, Math.min(16, Math.round(burst * Math.max(0.5, Math.min(1.5, 45 / Math.max(4, dt)))))); }
      tb = performance.now(); pt.renderToCanvas = false; for (let i = 1; i < burst && pt.samples < target; i++) pt.renderSample(); pt.renderToCanvas = true;
      pt.renderSample(); sync1 = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush();
      const n = Math.floor(pt.samples);
      onStatus({ mode: 'render', samples: n, target, secs: (performance.now() - t0) / 1000 });
      if (n < target) ptRaf = requestAnimationFrame(step); else onStatus({ mode: 'done', samples: n, secs: (performance.now() - t0) / 1000 });
    };
    ptRaf = requestAnimationFrame(step);
  }
  // o Render só conhece vidro; para as cortinas junta-se-lhe um tecido que espalha: a luz sai do outro lado em todas as direções
  function scatterCloth(p) {
    const m = p._pathTracer?.material; if (!m) return; let f = m.fragmentShader, ok = true; const sw = (a, b) => { if (f.split(a).length !== 2) { ok = false; console.warn('cortinas no Render:', a.slice(0, 60), f.split(a).length - 1); return; } f = f.replace(a, () => b); };
    const isC = 'surf.thinFilm && surf.transmission > 0.0 && surf.eta > 0.97';
    const T = 'vec3( pow( surf.color.r, 0.6 ), pow( surf.color.g, 0.6 ), pow( surf.color.b, 0.6 ) )';
    sw('// reverted to previous to transmission. The above was causing black pixels', `if ( ${isC} ) { vec3 tc = ${T}; tc /= max( max( tc.r, tc.g ), max( tc.b, 0.001 ) ); color = surf.transmission * tc * abs( wi.z ) / PI; return abs( wi.z ) / PI; }`);
    sw('vec3 halfVector = normalize( vec3( 0.0, 0.0, 1.0 ) + sampleSphere( rand2( 13 ) ) * roughness );', `if ( ${isC} ) { vec3 cd = sampleSphere( rand2( 13 ) ); cd.z -= 1.0; cd = normalize( cd ); cd.z = min( cd.z, -0.0001 ); return cd; }\nvec3 halfVector = normalize( vec3( 0.0, 0.0, 1.0 ) + sampleSphere( rand2( 13 ) ) * roughness );`);
    sw('// uniformly pick a light or environment map', `bool cloth = ${isC};`);
    f = f.replace(/(dot\( surf\.faceNormal, (?:lightRec\.direction|envDirection) \) < 0\.0);(\s+if \( isSampleBelowSurface) \)/g, '$1;$2 && ! cloth )');
    sw('lightRay.origin = rayOrigin;', 'lightRay.origin = rayOrigin + ( cloth ? surf.faceNormal * sign( dot( surf.faceNormal, lightRec.direction ) ) * 0.001 : vec3( 0.0 ) );');
    sw('envRay.origin = rayOrigin;', 'envRay.origin = rayOrigin + ( cloth ? surf.faceNormal * sign( dot( surf.faceNormal, envDirection ) ) * 0.001 : vec3( 0.0 ) );');
    // por onde a luz passa a direito: só a parte que o tecido não espalha
    sw('if ( ! material.castShadow && isShadowRay ) {', 'if ( material.thinFilm && material.transmission > 0.0 && material.ior < 1.03 ) { if ( surfaceHit.side == - 1.0 && material.side != 0.0 ) continue; if ( material.transparent && material.opacity < rand( 10 ) ) continue; result = true; break; }\nif ( ! material.castShadow && isShadowRay ) {');
    sw('bool isBelowSurface = ! surf.volumeParticle && dot( scatterRec.direction, surf.faceNormal ) < 0.0;', `bool isBelowSurface = ! surf.volumeParticle && dot( scatterRec.direction, surf.faceNormal ) < 0.0; if ( ${isC} ) state.transmissiveRay = false;`);
    // só a câmara vê a luz atravessar; para o resto da sala a cortina já conta como fonte (cl:), que converge muito mais depressa
    sw('scatterRec = bsdfSample( - ray.direction, surf );', `if ( clothOff && ${isC} ) { surf.color *= 1.0 - surf.transmission; surf.transmission = 0.0; } scatterRec = bsdfSample( - ray.direction, surf );`);
    sw('gl_FragColor.rgb += directLightContribution( - ray.direction, surf, state, hitPoint );', `gl_FragColor.rgb += directLightContribution( - ray.direction, surf, state, hitPoint ); if ( ! isBelowSurface || ( ${isC} ) ) clothOff = true;`);
    sw('RenderState state = initRenderState();', 'RenderState state = initRenderState(); bool clothOff = false;');
    if (ok) { m.fragmentShader = f; m.needsUpdate = true; } else console.warn('cortinas no Render: o programa mudou, ficam sem espalhar');
  }
  // o vidro transparente é a fingir ao vivo e a sério no render
  const glass = (on) => { for (const o of objs.values()) o.traverse?.((c) => { const q = c.material, f = q?.userData?.df; if (f) { // cortina: uma película que espalha (o Render reconhece-a pelo índice 1)
    q.transmission = on ? f.T * (1 - f.d) / (1 - f.T * f.d) : 0; q.ior = on ? 1 : 1.5; q.color.copy(q.userData.col0); if (!on) q.color.multiplyScalar(1 - f.T); q.opacity = on ? 1 - f.T * f.d : 1; q.transparent = on && f.d > 0; q.needsUpdate = true; return; } if (!q?.userData?.tr) return; q.transmission = on ? q.userData.tr : 0; q.opacity = on ? 1 : 0.22; q.transparent = !on; q.needsUpdate = true; }); };
  function stopRender(changed) {
    cancelAnimationFrame(ptRaf); if (mode !== 'render') return; mode = 'live'; glass(false); showMirrors(true); showPads(true); if (bat) bat.root.visible = true; rep = true; if (probeTex) { scene.environment = probeTex.texture; scene.environmentIntensity = 1; } else if (workEnv) scene.environment = studio;
    for (const o of objs.values()) if (o.userData.hid) { o.visible = true; delete o.userData.hid; } if (edit) { giz.visible = true; labelsBox.hidden = false; }
    for (const o of objs.values()) { if (o.userData?.cort) o.visible = o.userData.live; if (o.userData?.fake) o.visible = true; if (o.userData?.full) o.intensity = o.userData.full * 0.16; if (o.isRectAreaLight && o.userData.circ) { o.isCircular = false; o.intensity = o.userData.I / (o.width * o.height); } }
    onStatus({ mode: 'live', changed: !!changed });
    if (pending || giArgs?.again) { pending = false; sync(); } else draw();
  }
  // céu: textura equiretangular simples (em cima o céu, em baixo o chão); a linha 0 é a de baixo
  class GradTex extends THREE.DataTexture {
    constructor() { const W = 64, H = 32; super(new Float32Array(W * H * 4), W, H, THREE.RGBAFormat, THREE.FloatType); this.mapping = THREE.EquirectangularReflectionMapping; this.topColor = new THREE.Color(1, 1, 1); this.bottomColor = new THREE.Color(0, 0, 0); this.W = W; this.H = H; }
    update() {
      const { W, H } = this, c = new THREE.Color();
      for (let y = 0; y < H; y++) {
        const up = Math.sin(((y + 0.5) / H - 0.5) * Math.PI);
        if (up >= 0) c.lerpColors(this.bottomColor, this.topColor, 0.35 + 0.65 * up ** 0.6); else c.copy(this.bottomColor);
        for (let x = 0; x < W; x++) { const o = (y * W + x) * 4; this.image.data[o] = c.r; this.image.data[o + 1] = c.g; this.image.data[o + 2] = c.b; this.image.data[o + 3] = 1; }
      }
      this.needsUpdate = true;
    }
  }

  return {
    // várias atualizações no mesmo frame (arrastar) fazem uma só
    // o render só pára se a cena mudou mesmo (redesenhos do mapa que não mexem em nada não o interrompem)
    update(m) {
      const first = !model; const sig = sceneSig(m); const same = sig === lastSig; model = m; lastSig = sig;
      if (first) { size(); if (edit) fitView(m); sync(); return; }
      if (same && mode === 'render') { pending = true; return; }
      if (!syncRaf) syncRaf = requestAnimationFrame(() => { syncRaf = 0; sync(); });
    },
    view(k) { setView(k); },
    viewCam(id) { viewCam(id); },
    lockCam(on) { camLock = !!on; if (on && !lock) viewCam(null); if (controls) controls.zoomToCursor = !on; return !!lock; },
    // ângulo da vista (para voltar a abrir o mapa como estava)
    pose() { const r = (v) => Math.round(v * 1000) / 1000; return controls ? { p: camera.position.toArray().map(r), t: controls.target.toArray().map(r) } : null; },
    setPose(q) { if (!controls || !Array.isArray(q?.p) || !Array.isArray(q?.t)) return; camera.position.fromArray(q.p); controls.target.fromArray(q.t); progMove = true; controls.update(); progMove = false; draw(); },
    render() { if (mode === 'render') stopRender(); else startRender(); },
    get rendering() { return mode === 'render'; },
    setTarget(n) { target = n; },
    // miniatura da vista (para a página do décor)
    thumb(W = 480, H = 300) { if (mode !== 'live' || !w) return null; const cv = document.createElement('canvas'), s = renderer.domElement, k = Math.max(W / s.width, H / s.height); cv.width = W; cv.height = H; cv.getContext('2d').drawImage(s, (W - s.width * k) / 2, (H - s.height * k) / 2, s.width * k, s.height * k); return cv.toDataURL('image/jpeg', 0.62); },
    // confirma que o ficheiro é mesmo uma imagem antes de o descarregar
    async save(name) { const c = renderer.domElement; if (renderer.getContext().isContextLost() || !c.width) return false; const cv = document.createElement('canvas'); cv.width = c.width; cv.height = c.height; const g = cv.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, cv.width, cv.height); g.drawImage(c, 0, 0); return savePng(await new Promise((r) => cv.toBlob(r, 'image/png')), name || 'vista-3d'); },
    destroy() { gone = true; clearTimeout(probeT); clearTimeout(aoT); cancelAnimationFrame(jobRaf); job = null; giDrop(); unbatch(); ao?.dispose(); probeTex?.dispose(); probeRT?.dispose(); pmrem?.dispose(); layer?.then((l) => l.dispose()).catch(() => {}); cancelAnimationFrame(syncRaf); controls?.dispose(); window.removeEventListener('pointerdown', onKeyDragClick, true); window.removeEventListener('pointermove', onDragMove); window.removeEventListener('pointerup', onDragUp); cancelAnimationFrame(raf); cancelAnimationFrame(ptRaf); ro.disconnect(); pt?.dispose?.(); studio?.dispose(); blk?.dispose(); renderer.dispose(); renderer.forceContextLoss(); renderer.domElement.remove(); },
  };
}

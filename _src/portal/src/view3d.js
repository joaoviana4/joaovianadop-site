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
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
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
const SET_H = { parede: 2.6, porta: 2.1, janela: 2.6, mesa: 0.75, sofa: 0.85, cama: 0.55, cadeira: 0.9, balcao: 1.05, carro: 1.45, barco: 1.2 };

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

export async function create3d(host, { onStatus = () => {} } = {}) {
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); } catch { host.innerHTML = '<p class="v3-err">Este navegador não consegue desenhar 3D (WebGL).</p>'; return null; }
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.toneMapping = THREE.AgXToneMapping;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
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
  const sweep = () => { for (const [k, o] of objs) if (!seen.has(k)) { world.remove(o); if (o.target) world.remove(o.target); o.traverse?.((c) => { if (c.geometry && c.geometry !== headGeo) c.geometry.dispose(); }); o.dispose?.(); o.shadow?.map?.dispose(); objs.delete(k); } seen.clear(); };
  let skyTex = null, model = null, mode = 'live', pt = null, raf = 0, ptRaf = 0, target = 400, w = 0, h = 0;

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
    g.userData.h = H; return g;
  }

  // ---------- planta → cena ----------
  function sync() {
    if (!model) return;
    if (mode === 'render') stopRender(true);
    const m = model, wb = m.wbK || 5600;
    // câmara
    const C = m.cam; camera.fov = C.fov; camera.aspect = C.aspect; camera.updateProjectionMatrix();
    const ct = Math.cos(rad(C.tilt || 0)), st = Math.sin(rad(C.tilt || 0));
    camera.position.copy(P3(C.x, C.y, C.z)); camera.lookAt(P3(C.x + Math.cos(rad(C.rot || 0)) * ct, C.y + Math.sin(rad(C.rot || 0)) * ct, C.z + st));
    renderer.toneMappingExposure = Math.PI / Math.max(1e-3, m.Ereq);
    const tint = SKIN[m.skin] || SKIN.clara; skinMat.color.setRGB(tint[0], tint[1], tint[2], THREE.LinearSRGBColorSpace);
    // décor
    for (const s of m.sets) {
      const hh = SET_H[s.piece] ?? 1, key = `set:${s.id}:${s.w}:${s.d}:${s.piece}`;
      const o = keep(key, () => { const b = new THREE.Mesh(new THREE.BoxGeometry(s.w, s.piece === 'janela' ? hh * 0.55 : hh, s.d), s.piece === 'janela' ? mat(0.6, { color: new THREE.Color().setRGB(0.45, 0.6, 0.85, THREE.LinearSRGBColorSpace), roughness: 0.1 }) : mat(ALB[s.piece] ?? 0.3)); b.castShadow = b.receiveShadow = s.piece !== 'janela'; return b; });
      o.position.copy(P3(s.x, s.y, s.piece === 'janela' ? 1.45 : hh / 2)); if (s.piece === 'janela') o.position.add(new THREE.Vector3(0, 0, 0)); o.rotation.set(0, -rad(s.rot || 0), 0);
    }
    // pessoas
    for (const p of m.people) {
      const o = keep(`p:${p.id}:${(p.h || 1.75).toFixed(2)}`, () => person(p));
      o.position.copy(P3(p.x, p.y, 0)); o.rotation.set(0, Math.PI / 2 - rad(p.rot || 0), 0);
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
      o.position.copy(P3(md.x, md.y, 1.6)); o.rotation.set(0, Math.PI / 2 - rad(md.rot || 0), 0);
    }
    // rebatedores e telas: no tempo real entram como fontes suaves (no render a luz ressalta e atravessa sozinha)
    for (const b of m.bounces) {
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
        const l = keep(`sun:${s.id}`, () => { const d = new THREE.DirectionalLight(); d.castShadow = true; d.shadow.mapSize.set(2048, 2048); Object.assign(d.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 0.5, far: 80 }); d.shadow.bias = -0.0004; d.shadow.normalBias = 0.03; return d; });
        const ctr = P3(C.x, C.y, 0); l.intensity = s.E; l.color.copy(col); l.target.position.copy(ctr); l.position.copy(ctr).add(new THREE.Vector3(-s.r[0] * 30, -s.r[2] * 30, -s.r[1] * 30)); continue;
      }
      const pos = P3(s.x, s.y, s.z), dir = new THREE.Vector3(s.d[0], s.d[2], s.d[1]);
      const sh = s.shape || { w: 0.2, h: 0.2, circ: true };
      const look = (o, back = 0) => { o.position.copy(pos).addScaledVector(dir, -back); o.lookAt(pos.clone().add(dir)); };
      if (sh.sphere || s.n === 0) { // lanterna / prático: para todos os lados
        const l = keep(`pt:${s.id}`, () => { const p = new THREE.PointLight(0xffffff, 1, 0, 2); p.castShadow = true; p.shadow.mapSize.set(512, 512); p.shadow.bias = -0.002; return p; });
        l.intensity = s.I; l.color.copy(col); l.position.copy(pos); l.radius = sh.sphere ? sh.w / 2 : 0.03;
        const r = sh.sphere ? sh.w / 2 : 0.03;
        const ball = keep(`pb:${s.id}:${r}`, () => { const b = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16), new THREE.MeshBasicMaterial({ color: 0xfff2d8, transparent: r > 0.05, opacity: r > 0.05 ? 0.55 : 1 })); b.castShadow = false; return b; }); ball.position.copy(pos);
      } else if ((s.cap || s.tube || s.window) && s.acc !== 'grid' && s.acc !== 'snoot') { // fonte grande: luz de área (luminância = intensidade ÷ área)
        const l = keep(`a:${s.id}:${sh.w}:${sh.h}`, () => { const r = new THREE.RectAreaLight(0xffffff, 1, sh.w, sh.h); r.userData.circ = !!sh.circ; return r; });
        l.userData.I = s.I; l.intensity = s.I / (sh.w * sh.h); l.isCircular = false; l.color.copy(col); look(l);
        if (!s.window) { const body = keep(`ab:${s.id}:${sh.w}:${sh.h}:${sh.circ ? 1 : 0}`, () => (sh.circ ? new THREE.Mesh(new THREE.CylinderGeometry(sh.w / 2 * 1.04, sh.w / 6, 0.3, 24, 1, true).rotateX(Math.PI / 2).translate(0, 0, -0.15), mat(0.03, { side: THREE.DoubleSide })) : new THREE.Mesh(new THREE.BoxGeometry(sh.w * 1.05, sh.h * 1.05, 0.04), mat(0.03)))); look(body, 0.01); }
      } else { // spot (com raio: sombras suaves no render)
        const l = keep(`sp:${s.id}`, () => { const p = new THREE.SpotLight(0xffffff, 1, 0, Math.PI / 4, 0.7, 2); p.radius = 0; p.castShadow = true; p.shadow.mapSize.set(1024, 1024); p.shadow.camera.near = 0.1; p.shadow.camera.far = 40; p.shadow.bias = -0.0003; p.shadow.normalBias = 0.02; return p; });
        const half = Math.acos(Math.pow(0.5, 1 / Math.max(0.3, s.n)));
        l.intensity = s.I; l.color.copy(col); l.angle = Math.min(rad(80), half * 1.8); l.penumbra = s.acc === 'snoot' || s.mod === 'projector' ? 0.25 : 0.72; l.decay = 2; l.distance = 0;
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
    if (sky) {
      if (!skyTex) { skyTex = new GradTex(); }
      const c = lightColor(sky, wb); skyTex.topColor.copy(c); skyTex.bottomColor.setRGB(0.12, 0.12, 0.12, THREE.LinearSRGBColorSpace); skyTex.update();
      scene.environment = skyTex; scene.environmentIntensity = sky.E / Math.PI;
    } else { scene.environment = null; }
    sweep();
    draw();
  }
  function draw() { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { if (mode === 'live') renderer.render(scene, camera); }); }
  function size() {
    const r = host.getBoundingClientRect(); const aspect = model?.cam?.aspect || 16 / 9;
    w = Math.max(160, Math.round(r.width)); h = Math.round(w / aspect);
    renderer.setSize(w, h); draw();
  }
  const ro = new ResizeObserver(size); ro.observe(host);

  // ---------- render (path tracing) ----------
  let PT = null;
  async function startRender() {
    if (!model) return;
    onStatus({ mode: 'prep' });
    try { PT ||= await import('three-gpu-pathtracer'); } catch { onStatus({ mode: 'error', msg: 'Não deu para carregar o render.' }); return; }
    mode = 'render';
    // fontes grandes redondas e sem os rebatedores de mentira: no render a luz ressalta mesmo
    for (const o of objs.values()) { if (o.userData?.fake) o.visible = false; if (o.isRectAreaLight && o.userData.circ) { o.isCircular = true; o.intensity = o.userData.I / (o.width * o.height * (Math.PI / 4)); } }
    if (!pt) { pt = new PT.WebGLPathTracer(renderer); pt.renderDelay = 0; pt.minSamples = 1; pt.fadeDuration = 0; pt.bounces = 5; pt.tiles.set(2, 2); pt.filterGlossyFactor = 0.5; }
    pt.setScene(scene, camera);
    const t0 = performance.now();
    const step = () => {
      if (mode !== 'render') return;
      pt.renderSample();
      const n = Math.floor(pt.samples);
      onStatus({ mode: 'render', samples: n, target, secs: (performance.now() - t0) / 1000 });
      if (n < target) ptRaf = requestAnimationFrame(step); else onStatus({ mode: 'done', samples: n, secs: (performance.now() - t0) / 1000 });
    };
    ptRaf = requestAnimationFrame(step);
  }
  function stopRender(changed) {
    cancelAnimationFrame(ptRaf); if (mode !== 'render') return; mode = 'live';
    for (const o of objs.values()) { if (o.userData?.fake) o.visible = true; if (o.isRectAreaLight && o.userData.circ) { o.isCircular = false; o.intensity = o.userData.I / (o.width * o.height); } }
    onStatus({ mode: 'live', changed: !!changed }); draw();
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
    update(m) { const first = !model; model = m; if (first) size(); sync(); },
    render() { if (mode === 'render') stopRender(); else startRender(); },
    get rendering() { return mode === 'render'; },
    setTarget(n) { target = n; },
    save(name) { const a = document.createElement('a'); a.href = renderer.domElement.toDataURL('image/png'); a.download = `${(name || 'vista-3d').replace(/[^\w-]+/g, '-')}.png`; a.click(); },
    destroy() { cancelAnimationFrame(raf); cancelAnimationFrame(ptRaf); ro.disconnect(); pt?.dispose?.(); renderer.dispose(); renderer.domElement.remove(); },
  };
}

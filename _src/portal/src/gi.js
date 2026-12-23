// Luz indireta no 3D em tempo real: grelhas de sondas que guardam a luz que ressalta em cada ponto da sala (LightProbeGrid do
// three), sombra de contacto (GTAO) quando a imagem está parada, e abajures que deixam sair a luz por cima e por baixo.
import * as THREE from 'three';
import { LightProbeGridWebGL } from 'three/addons/lighting/LightProbeGridWebGL.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';

// com grelha, a luz difusa vem dela; o mapa de reflexos fica só para os brilhos (senão contava duas vezes)
{ const k = 'iblIrradiance += getIBLIrradiance( geometryNormal );', c = THREE.ShaderChunk.lights_fragment_maps; if (c.includes(k) && !c.includes('PROBE_GRIDS')) THREE.ShaderChunk.lights_fragment_maps = c.replace(k, `#if NUM_LIGHT_PROBE_GRIDS == 0\n${k}\n#endif`); }

const inside = (poly, x, y) => { let r = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [a, b] = poly[i], [c, d] = poly[j]; if ((b > y) !== (d > y) && x < ((c - a) * (y - b)) / (d - b) + a) r = !r; } return r; };
// a sala em retângulos (uma sala em L são dois), para não haver sondas fora das paredes
export function rects(poly, max = 2) {
  const u = (k) => [...new Set(poly.map((p) => Math.round(p[k] * 100) / 100))].sort((a, b) => a - b), X = u(0), Y = u(1); const box = [X[0], Y[0], X[X.length - 1], Y[Y.length - 1]];
  if (X.length > 14 || Y.length > 14) return [box]; const inn = X.slice(1).map((x, i) => Y.slice(1).map((y, j) => inside(poly, (x + X[i]) / 2, (y + Y[j]) / 2))), used = inn.map((r) => r.map(() => false)), out = [];
  while (out.length < max) {
    let best = null; for (let i = 0; i < inn.length; i++) for (let j = 0; j < Y.length - 1; j++) for (let a = i; a < inn.length; a++) for (let b = j; b < Y.length - 1; b++) { let ok = true, novo = 0; for (let p = i; p <= a && ok; p++) for (let q = j; q <= b; q++) { if (!inn[p][q]) { ok = false; break; } if (!used[p][q]) novo += (X[p + 1] - X[p]) * (Y[q + 1] - Y[q]); } if (ok && (!best || novo > best.n + 1e-6)) best = { n: novo, i, j, a, b }; }
    if (!best || best.n < 0.8) break; for (let p = best.i; p <= best.a; p++) for (let q = best.j; q <= best.b; q++) used[p][q] = true; out.push([X[best.i], Y[best.j], X[best.a + 1], Y[best.b + 1]]);
  }
  return out.length ? out : [box];
}
// uma grelha por retângulo: sondas a ~80 cm, três ou quatro alturas
export function grids(poly, H) {
  return rects(poly).map(([x0, y0, x1, y1], i) => { const n = (l, s, m) => Math.max(2, Math.min(m, Math.round(l / s))); const g = new LightProbeGridWebGL(x1 - x0, H, y1 - y0, n(x1 - x0, 0.8, 12), n(H, 0.8, 6), n(y1 - y0, 0.8, 12)); g.position.set((x0 + x1) / 2, H / 2, (y0 + y1) / 2); g.priority = -i; return g; });
}
export const probes = (g) => g.resolution.x * g.resolution.y * g.resolution.z;

// peça detalhada → uma caixa da mesma cor, só para as sondas: para a luz que ressalta chega, e pesa mil vezes menos
export function proxy(o) {
  if (o.children.some((m) => m.material?.userData?.df)) return null; // as cortinas ficam como são: é delas que sai a luz
  let tri = 0, A = 0; const c = new THREE.Color(0, 0, 0), e = new THREE.Color(0, 0, 0), t = new THREE.Color(), a = new THREE.Vector3(), b = new THREE.Vector3(), d = new THREE.Vector3(), box = new THREE.Box3(), M = new THREE.Matrix4();
  o.children.forEach((m) => { const p = m.geometry?.attributes.position; if (!p || m.material?.userData?.tr) return; m.updateMatrix(); M.copy(m.matrix); let s = 0; const st = Math.max(1, Math.floor(p.count / 3 / 400)) * 3; for (let i = 0; i + 2 < p.count; i += st) { a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1).sub(a); d.fromBufferAttribute(p, i + 2).sub(a); s += b.cross(d).length() * (st / 3); } tri += p.count / 3; A += s; c.add(t.copy(m.material.color).multiplyScalar(s * 0.92)); if (m.material.userData.glow) e.add(t.copy(m.material.emissive).multiplyScalar(s * (m.material.userData.glowK || 1))); m.geometry.computeBoundingBox(); box.union(m.geometry.boundingBox.clone().applyMatrix4(M)); });
  if (tri < 400 || !A) return null; const s = box.getSize(a).multiplyScalar(0.92), q = new THREE.Mesh(new THREE.BoxGeometry(Math.max(0.01, s.x), Math.max(0.01, s.y), Math.max(0.01, s.z)), new THREE.MeshLambertMaterial({ color: c.multiplyScalar(1 / A), emissive: e.multiplyScalar(1 / A) }));
  box.getCenter(q.position); q.visible = false; q.castShadow = false; q.receiveShadow = false; q.raycast = () => {}; return q;
}

// abajur à volta de uma luz da casa: a boca de cima e a de baixo
export function shadeOf(l, sets) {
  for (const s of sets) {
    if (!s.parts || Math.hypot(s.x - l.x, s.y - l.y) > 0.8) continue; const pd = Array.isArray(s.pd) ? s.pd : [s.w, s.d, s.z1 - s.z0], k = [s.w / (pd[0] || s.w), s.d / (pd[1] || s.d), (s.z1 - s.z0) / (pd[2] || 1)], a = ((s.rot || 0) * Math.PI) / 180;
    for (const p of s.parts) { if (p.f !== 'cilindro' || !p.o || p.r < 0.05 || p.rot || p.e) continue; const u = (p.x || 0) * k[0], v = (p.y || 0) * k[1], x = s.x + u * Math.cos(a) - v * Math.sin(a), y = s.y + u * Math.sin(a) + v * Math.cos(a), z0 = s.z0 + (p.z || 0) * k[2], z1 = z0 + p.h * k[2]; if (Math.hypot(x - l.x, y - l.y) < 0.2 && l.z > z0 - 0.05 && l.z < z1 + 0.05) return { down: Math.atan2(p.r * k[0], Math.max(0.03, l.z - z0)), up: Math.atan2((p.rt ?? p.r) * k[0], Math.max(0.03, z1 - l.z)) }; }
  }
  return null;
}

// sombra de contacto por cima da imagem já desenhada
export function contact(renderer, scene, camera) {
  const ao = new GTAOPass(scene, camera, 4, 4); ao.output = GTAOPass.OUTPUT.Denoise; ao.updateGtaoMaterial({ radius: 0.32, distanceExponent: 1.6, thickness: 0.6, scale: 1.1, samples: 24, distanceFallOff: 1, screenSpaceRadius: false }); ao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 14, radiusExponent: 1, rings: 3, samples: 24 });
  const out = new THREE.WebGLRenderTarget(4, 4), quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: { t: { value: out.texture }, k: { value: 0.55 } }, vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: 'uniform sampler2D t; uniform float k; varying vec2 v; void main(){ gl_FragColor = vec4(vec3(mix(1.0, texture2D(t, v).r, k)), 1.0); }', blending: THREE.CustomBlending, blendSrc: THREE.ZeroFactor, blendDst: THREE.SrcColorFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor, depthTest: false, depthWrite: false, toneMapped: false })), sc = new THREE.Scene(), cm = new THREE.Camera(); quad.frustumCulled = false; sc.add(quad); let W = 0, H = 0; const v = new THREE.Vector2();
  return {
    draw(hide) {
      renderer.getDrawingBufferSize(v); if (v.x !== W || v.y !== H) { W = v.x; H = v.y; ao.setSize(W, H); out.setSize(W, H); }
      const back = hide(), bg = scene.background, tm = renderer.toneMapping, ac = renderer.autoClear; scene.background = null; renderer.toneMapping = THREE.NoToneMapping; const su = renderer.shadowMap.needsUpdate;
      try { ao.camera = camera; ao.render(renderer, out, null); } finally { scene.background = bg; renderer.toneMapping = tm; back(); renderer.shadowMap.needsUpdate = su; }
      renderer.setRenderTarget(null); renderer.autoClear = false; renderer.render(sc, cm); renderer.autoClear = ac;
    },
    dispose() { ao.dispose(); out.dispose(); quad.geometry.dispose(); quad.material.dispose(); },
  };
}

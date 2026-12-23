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
  // tacos de 6 × 24 cm em espinha, com os bicos alinhados com as paredes
  espinha: [1.36, 1.36, () => { const M = 16, t = Array.from({ length: 4 * M }, () => 1 - rnd() * 0.3), a = noise(4, 60), b = noise(9, 9), md = (v, m) => ((v % m) + m) % m; return (x, y) => { const u = ((x + y) / N) * M, v = ((x - y) / N) * M + M, i = Math.floor(u), j = Math.floor(v), k = md(i - j, 8), h = k < 4, l = h ? k + u - i : md(j - i, 8) - 1 + v - j, w = h ? v - j : u - i, id = h ? md(j, M) + (md(i - k - j, 2 * M) ? M : 0) : 2 * M + md(i, M); if (w < 0.022 || w > 0.978 || Math.min(md(l, 4), 4 - md(l, 4)) < 0.022) return 0.5; return t[id] - a(l * 60 + id * 37, w * 90 + id * 53) * 0.2 - b(x, y) * 0.06; }; }],
  // tinta esponjada: manchas largas e suaves, umas mais claras outras mais carregadas
  estuque: [2.6, 2.6, () => { const a = noise(9, 9), b = noise(21, 21), c = noise(48, 48), d = noise(120, 120); return (x, y) => { const v = a(x, y) * 0.5 + b(x + 60, y) * 0.32 + c(x, y + 30) * 0.18; const q = Math.max(0, Math.min(1, (v - 0.36) / 0.3)); return 0.99 - q * q * (3 - 2 * q) * 0.09 - d(x, y) * 0.02; }; }],
  azulejo: [0.4, 0.3, () => tiled(2, 4, 0.5, [2.2, 2.9], 0.66, 0.1)],
  ceramica: [1.98, 1.98, () => tiled(6, 6, 0, [1.4, 1.4], 0.62, 0.14)],
  tijolo: [0.5, 0.32, () => { const f = tiled(2, 4, 0.5, [5, 7], 1, 0.4), n = noise(60, 60); return (x, y) => { const v = f(x, y); return v === 1 ? 0.95 : v * 0.8 - n(x, y) * 0.12; }; }],
  betao: [2, 2, () => { const a = noise(4, 4), b = noise(14, 14), c = noise(120, 120); return (x, y) => 0.98 - a(x, y) * 0.16 - b(x, y) * 0.1 - c(x, y) * 0.08; }],
  pedra: [1.3, 1.3, () => { const a = noise(5, 5), b = noise(13, 13), c = noise(34, 34), a2 = noise(9, 9), k = noise(4, 4), w = noise(7, 7), s = noise(3, 3); return (x, y) => { const X = x + (w(x, y) - 0.5) * 70, Y = y + (w(y + 90, x) - 0.5) * 70, j = (b(X, Y) - 0.5) * 0.34 + (c(X, Y) - 0.5) * 0.13; const v = Math.abs(a(X, Y) + j - 0.5), f = Math.abs(a2(X, Y) + j * 1.4 - 0.5), t = Math.max(0, k(x, y) * 1.7 - 0.45); return 0.99 - Math.exp(-v * 95) * 0.34 * t - Math.exp(-v * 14) * 0.13 * t - Math.exp(-f * 80) * 0.12 * (1 - s(x, y)) - s(x, y) * 0.06 - c(x, y) * 0.02; }; }],
  granito: [0.8, 0.8, () => { const a = noise(110, 110), b = noise(170, 170), c = noise(12, 12); return (x, y) => { const v = a(x, y), w = b(x, y); return Math.max(0.12, Math.min(1, 0.72 + (v > 0.72 ? 0.28 : v < 0.24 ? -0.5 : 0) + (w > 0.78 ? 0.2 : w < 0.2 ? -0.28 : 0) - c(x, y) * 0.12)); }; }],
  pedra_bruta: [1.5, 1.5, () => { const pt = Array.from({ length: 34 }, () => [rnd() * N, rnd() * N, 0.72 + rnd() * 0.28]), n = noise(40, 40), m = noise(9, 9); return (x, y) => { let a = 1e9, b = 1e9, t = 1; const X = x + (m(x, y) - 0.5) * 40, Y = y + (m(y, x) - 0.5) * 40; for (const p of pt) { let dx = Math.abs(X - p[0]), dy = Math.abs(Y - p[1]); dx = Math.min(dx, N - dx); dy = Math.min(dy, N - dy); const d = Math.hypot(dx, dy); if (d < a) { b = a; a = d; t = p[2]; } else if (d < b) b = d; } const e = Math.min(1, (b - a) / 13); return (0.45 + 0.55 * e) * t - n(x, y) * 0.14; }; }],
  madeira_crua: [1.4, 0.5, () => { const a = noise(3, 40), b = noise(6, 170), c = noise(2, 7); return (x, y) => 0.98 - a(x, y) * 0.2 - b(x, y) * 0.12 - c(x, y) * 0.08; }, true],
  couro: [0.3, 0.3, () => { const a = noise(70, 70), b = noise(34, 34), c = noise(5, 5); return (x, y) => 0.97 - Math.abs(a(x, y) - 0.5) * 0.18 - Math.abs(b(x, y) - 0.5) * 0.16 - c(x, y) * 0.08; }],
  palhinha: [0.12, 0.12, () => (x, y) => { const k = N / 8, i = Math.floor(x / k), j = Math.floor(y / k), u = (x % k) / k, v = (y % k) / k; return (i + j) % 2 ? 0.5 + 0.5 * Math.sin(u * Math.PI) ** 0.5 * (0.75 + 0.25 * Math.sin(v * Math.PI)) : 0.5 + 0.5 * Math.sin(v * Math.PI) ** 0.5 * (0.75 + 0.25 * Math.sin(u * Math.PI)); }],
  tinta: [1.2, 1.2, () => { const a = noise(150, 150), b = noise(60, 60); return (x, y) => 0.985 + (a(x, y) * 0.6 + b(x, y) * 0.4 - 0.5) * 0.02; }],
  metal: [0.5, 0.5, () => { const a = noise(2, 250), b = noise(3, 90); return (x, y) => 0.96 - a(x, y) * 0.09 - b(x, y) * 0.04; }, true],
  veludo: [0.6, 0.6, () => { const a = noise(7, 7), b = noise(90, 90); return (x, y) => 0.95 - a(x, y) * 0.12 - b(x, y) * 0.06; }],
  tecido: [0.32, 0.32, () => { const n = noise(18, 18); return (x, y) => 0.9 + 0.05 * Math.sin((x / N) * Math.PI * 128) + 0.05 * Math.sin((y / N) * Math.PI * 128) - n(x, y) * 0.12; }],
};
for (const k of ['voile', 'cortina_fina', 'cortina_densa', 'blackout']) DRAW[k] = DRAW.tecido;
const tex = new Map();
function texture(id) {
  if (!DRAW[id]) return null; if (tex.has(id)) return tex.get(id);
  seed = 7 + id.length * 131; const f = DRAW[id][2](); const c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'); const im = g.createImageData(N, N);
  for (let y = 0, o = 0; y < N; y++) for (let x = 0; x < N; x++, o += 4) { const v = Math.max(0, Math.min(1, f(x, y))) * 255; im.data[o] = im.data[o + 1] = im.data[o + 2] = v; im.data[o + 3] = 255; }
  g.putImageData(im, 0, 0);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; tex.set(id, t); return t;
}
// relevo (normais) e brilho desigual, tirados do mesmo desenho: juntas fundas, veios, trama. É o que faz a luz rasante mostrar a pedra
// reflexos da própria sala: a vista a partir do meio dela (view3d.js), corrigida para as paredes estarem no sítio certo
export const roomBox = { rbOn: { value: 0 }, rbMin: { value: new THREE.Vector3() }, rbMax: { value: new THREE.Vector3() }, rbPos: { value: new THREE.Vector3() } };
const CHUNK = THREE.ShaderChunk.envmap_physical_pars_fragment.replace(/(reflectVec = \w+\( reflectVec, viewMatrix \);)/, '$1\n reflectVec = rbFix( reflectVec );');
export const clothCap = { value: 0 }; // 1 enquanto as sondas da luz indireta olham para a sala
export function reflectRoom(m) {
  m.onBeforeCompile = (s) => { Object.assign(s.uniforms, roomBox); s.fragmentShader = s.fragmentShader.replace('#include <envmap_physical_pars_fragment>', `uniform float rbOn; uniform vec3 rbMin; uniform vec3 rbMax; uniform vec3 rbPos;
vec3 rbFix( vec3 d ) { if ( rbOn < 0.5 ) return d; vec3 p = ( inverse( viewMatrix ) * vec4( - vViewPosition, 1.0 ) ).xyz; if ( any( lessThan( p, rbMin - 0.3 ) ) || any( greaterThan( p, rbMax + 0.3 ) ) ) return d; p = clamp( p, rbMin + 0.01, rbMax - 0.01 ); vec3 t = max( ( rbMax - p ) / d, ( rbMin - p ) / d ); return normalize( p + d * min( min( t.x, t.y ), t.z ) - rbPos ); }
${CHUNK}`);
    if (m.userData.tr) s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', 'diffuseColor.a = mix( diffuseColor.a, 0.92, pow( 1.0 - abs( dot( normalize( normal ), normalize( vViewPosition ) ) ), 2.5 ) );\n#include <opaque_fragment>'); // o vidro vê-se pelas bordas
    // cortina translúcida: a luz que lhe bate de um lado sai espalhada do outro (o quanto, ponto a ponto, vem de photometry.js)
    if (m.userData.dfu) { Object.assign(s.uniforms, m.userData.dfu); s.fragmentShader = s.fragmentShader.replace('void main() {', 'uniform sampler2D dfMap; uniform float dfOn; uniform vec4 dfC; uniform vec4 dfS; uniform float dfCap; uniform float dfOut;\nvoid main() {').replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
if ( dfOn > 0.5 ) { vec3 dp = ( inverse( viewMatrix ) * vec4( - vViewPosition, 1.0 ) ).xyz; vec3 dn = inverseTransformDirection( normal, viewMatrix ); float ds = dot( dn, vec3( - dfC.w, 0.0, dfC.z ) );
 vec2 dq = clamp( vec2( ( ( dp.x - dfC.x ) * dfC.z + ( dp.z - dfC.y ) * dfC.w ) / dfS.x + 0.5, ( dp.y - dfS.y ) / dfS.z ), 0.5 / vec2( dfS.w, 16.0 ), 1.0 - 0.5 / vec2( dfS.w, 16.0 ) );
 dq.x = dq.x * 0.5 + ( ds >= 0.0 ? 0.0 : 0.5 ); totalEmissiveRadiance += texture2D( dfMap, dq ).rgb * ( 0.6 + 0.45 * abs( ds ) ); if ( dfCap > 0.5 && dfOut * ds > 0.0 ) { totalEmissiveRadiance = vec3( 0.0 ); reflectedLight.directDiffuse = reflectedLight.directSpecular = reflectedLight.indirectDiffuse = reflectedLight.indirectSpecular = vec3( 0.0 ); } }`); }
  }; m.customProgramCacheKey = () => (m.userData.tr ? 'sala-vidro' : m.userData.dfu ? 'sala-cortina' : 'sala'); return m;
}
const bumps = new Map();
function relief(id) {
  const m = MATS[id]; if (!DRAW[id] || !m.b) return null; if (bumps.has(id)) return bumps.get(id); texture(id); const src = tex.get(id).image.getContext('2d').getImageData(0, 0, N, N).data; const H = (x, y) => src[(((y + N) % N) * N + ((x + N) % N)) * 4] / 255; const [W, V] = DRAW[id], k = m.b / 1000;
  const mk = () => { const c = document.createElement('canvas'); c.width = c.height = N; return c; }; const cn = mk(), cr = mk(), gn = cn.getContext('2d'), gr = cr.getContext('2d'), a = gn.createImageData(N, N), r = gr.createImageData(N, N); let lo = 1, hi = 0; for (let i = 0; i < src.length; i += 4) { lo = Math.min(lo, src[i] / 255); hi = Math.max(hi, src[i] / 255); } const sp = hi - lo || 1;
  for (let y = 0, o = 0; y < N; y++) for (let x = 0; x < N; x++, o += 4) { const dx = ((H(x + 1, y) - H(x - 1, y)) / sp) * k / ((2 * W) / N), dy = ((H(x, y + 1) - H(x, y - 1)) / sp) * k / ((2 * V) / N); const l = Math.hypot(dx, dy, 1); a.data[o] = (0.5 - (0.5 * dx) / l) * 255; a.data[o + 1] = (0.5 + (0.5 * dy) / l) * 255; a.data[o + 2] = (0.5 + 0.5 / l) * 255; a.data[o + 3] = 255; const q = 1 - 0.28 * ((H(x, y) - lo) / sp); r.data[o] = r.data[o + 1] = r.data[o + 2] = q * 255; r.data[o + 3] = 255; }
  gn.putImageData(a, 0, 0); gr.putImageData(r, 0, 0); const t = [cn, cr].map((c) => { const q = new THREE.CanvasTexture(c); q.wrapS = q.wrapT = THREE.RepeatWrapping; q.anisotropy = 8; return q; }); bumps.set(id, t); return t;
}
// opaca, mas com a mesma versão do material que as paredes que se esbatem usam (menos versões para o browser preparar)
export const solid = (q) => Object.assign(q, { transparent: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.ZeroFactor });
export const faded = (q) => Object.assign(q, { transparent: true, blending: THREE.NormalBlending });
export function setMaterial(id, col, fallback) {
  const m = MATS[id]; if (!m) { const q = fallback(); if (col) q.color.set(col); return q; } const c = new THREE.Color(col || m.col), rl = relief(id);
  const q = new THREE.MeshPhysicalMaterial({ color: c, map: texture(id), roughness: m.r, metalness: m.m || 0, ...(rl ? { normalMap: rl[0], roughnessMap: rl[1] } : {}), ...(m.cc ? { clearcoat: m.cc[0], clearcoatRoughness: m.cc[1] } : {}), ...(m.sh ? { sheen: m.sh, sheenRoughness: 0.5, sheenColor: c.clone().lerp(new THREE.Color(1, 1, 1), 0.35) } : {}) });
  if (m.tr) Object.assign(q, { transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false }); else solid(q); q.userData.tr = m.tr || 0; q.userData.id = id;
  if (m.df) { q.userData.df = m.df; q.userData.col0 = c.clone(); q.color.multiplyScalar(1 - m.df.T); q.userData.dfu = { dfMap: { value: null }, dfOn: { value: 0 }, dfC: { value: new THREE.Vector4() }, dfS: { value: new THREE.Vector4(1, 0, 1, 1) }, dfCap: clothCap, dfOut: { value: 0 } }; } return reflectRoom(q);
}
// a cor com que a luz sai de uma cortina: a do tecido, mais suave
export const throughCol = (col) => { const c = new THREE.Color(col); c.r **= 0.6; c.g **= 0.6; c.b **= 0.6; return c.multiplyScalar(1 / Math.max(c.r, c.g, c.b, 1e-3)); };
// a sombra de um voile: deixa passar uma parte da luz direta (pontos soltos, que a sombra suave mistura)
export function leaky(mesh, d) {
  for (const [k, M] of [['customDepthMaterial', THREE.MeshDepthMaterial], ['customDistanceMaterial', THREE.MeshDistanceMaterial]]) { const q = new M(k === 'customDepthMaterial' ? { depthPacking: THREE.RGBADepthPacking } : {}); q.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('void main() {', `void main() { if ( fract( 52.9829189 * fract( dot( floor( gl_FragCoord.xy ), vec2( 0.06711056, 0.00583715 ) ) ) ) < ${d.toFixed(3)} ) discard;`); }; q.customProgramCacheKey = () => `voile${d.toFixed(3)}`; mesh[k] = q; }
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

// o mesmo para peças curvas: o lado escolhe-se por triângulo, para a textura não esticar
export function curvedUV(geo, id) {
  const rd = geo.attributes.rd; if (rd) geo.deleteAttribute('rd'); const d = DRAW[id]; if (!d) return geo; const p = geo.attributes.position, uv = geo.attributes.uv; geo.computeBoundingBox(); const s = geo.boundingBox.getSize(new THREE.Vector3()); const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  for (let i = 0; i < p.count; i += 3) {
    if (rd?.getW(i)) { for (let k = i; k < i + 3; k++) { if (rd.getW(k) === 2) uv.setXY(k, rd.getX(k) / d[0], rd.getY(k) / d[1]); else { const C = rd.getZ(k), t = rd.getX(k), h = rd.getY(k); if (d[3]) uv.setXY(k, h / d[0], t * Math.max(1, Math.round(C / d[1]))); else uv.setXY(k, t * Math.max(1, Math.round(C / d[0])), h / d[1]); } } continue; }
    a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1).sub(a); c.fromBufferAttribute(p, i + 2).sub(a); b.cross(c); const n = [Math.abs(b.x), Math.abs(b.y), Math.abs(b.z)], ax = n[1] >= n[0] && n[1] >= n[2] ? 1 : n[0] > n[2] ? 0 : 2; for (let k = i; k < i + 3; k++) { const x = p.getX(k), y = p.getY(k), z = p.getZ(k); let [u, v, lu, lv] = ax === 0 ? [z, y, s.z, s.y] : ax === 1 ? [x, z, s.x, s.z] : [x, y, s.x, s.y]; if (d[3] && lv > lu) [u, v] = [v, u]; uv.setXY(k, u / d[0], v / d[1]); } }
  uv.needsUpdate = true; return geo;
}

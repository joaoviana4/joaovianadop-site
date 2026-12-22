// Adereços modelados pelo Claude: uma peça é uma lista de partes simples, cada uma com o seu material. Este ficheiro valida a
// lista e faz a geometria; serve o Studio (3D) e o conector (imagem de controlo), por isso recebe o THREE de quem o chama.
// Referencial da peça, em metros: x ao longo da largura, y ao longo do fundo (a frente é y positivo), z para cima desde a base
// da peça; (0, 0) é o centro. A posição de uma parte é o centro em planta e a altura do ponto mais baixo (z).
export const SHAPES = ['caixa', 'cilindro', 'esfera', 'torneado', 'tubo', 'placa', 'almofada'];
export const MAX_PARTS = 80, MAX_COPIES = 400;
const fin = (v) => typeof v === 'number' && Number.isFinite(v), r4 = (v) => Math.round(v * 1e4) / 1e4;
const LIM = 30;

// devolve { parts, errors }: só ficam campos conhecidos e números com sentido
export function cleanParts(list, mats) {
  const errors = [], parts = []; if (!Array.isArray(list) || !list.length) return { parts, errors: ['Faltam as "partes" da peça.'] }; if (list.length > MAX_PARTS) return { parts, errors: [`No máximo ${MAX_PARTS} partes por peça (usa "repete" e "espelho").`] };
  let copies = 0;
  list.forEach((p, i) => {
    const n = `Parte ${i + 1}${p?.nome ? ` (${String(p.nome).slice(0, 40)})` : ''}`; const bad = (t) => errors.push(`${n}: ${t}`); if (!p || typeof p !== 'object' || !SHAPES.includes(p.forma)) return bad(`"forma" tem de ser uma de: ${SHAPES.join(', ')}.`);
    const o = { f: p.forma }; const num = (k, key, d, min = -LIM, max = LIM) => { const v = p[k] == null ? d : +p[k]; if (v === undefined) { bad(`falta "${k}".`); return; } if (!fin(v) || v < min || v > max) { bad(`"${k}" fora do razoável.`); return; } if (v || d === undefined) o[key] = r4(v); };
    const pts = (k, len, min, max) => { const a = p[k]; if (!Array.isArray(a) || a.length < min || a.length > max || !a.every((q) => Array.isArray(q) && q.length === len && q.every((v) => fin(+v) && Math.abs(+v) <= LIM))) { bad(`"${k}" tem de ser uma lista de ${min} a ${max} pontos com ${len} números.`); return null; } return a.map((q) => q.map((v) => r4(+v))); };
    num('x', 'x', 0); num('y', 'y', 0); num('z', 'z', 0);
    if (p.forma === 'caixa') { num('largura', 'w', undefined, 0.001); num('fundo', 'd', undefined, 0.001); num('altura', 'h', undefined, 0.001); num('raio', 'r', 0, 0, 2); }
    if (p.forma === 'cilindro') { num('raio', 'r', undefined, 0.001); num('altura', 'h', undefined, 0.001); if (p.raioTopo != null) { o.rt = 0; num('raioTopo', 'rt', undefined, 0); } if (p.oco) o.o = 1; if (['x', 'y'].includes(p.eixo)) o.e = p.eixo; }
    if (p.forma === 'esfera') { num('largura', 'w', undefined, 0.001); num('fundo', 'd', +p.largura, 0.001); num('altura', 'h', +p.largura, 0.001); }
    if (p.forma === 'almofada') { num('largura', 'w', undefined, 0.01); num('altura', 'h', undefined, 0.01); num('fundo', 'd', 0.15, 0.005); }
    if (p.forma === 'torneado') { const a = pts('perfil', 2, 2, 60); if (a) { if (a.some((q) => q[0] < 0)) bad('no "perfil", o raio não pode ser negativo.'); o.p = a; } if (p.curvo !== false) o.c = 1; }
    if (p.forma === 'tubo') { const a = pts('caminho', 3, 2, 40); if (a) o.p = a; num('raio', 'r', undefined, 0.0005, 3); if (p.curvo) o.c = 1; if (p.fechado) o.k = 1; }
    if (p.forma === 'placa') { const a = pts('contorno', 2, 3, 80); if (a) o.p = a; num('espessura', 't', undefined, 0.0005); o.pl = ['xy', 'xz', 'yz'].includes(p.plano) ? p.plano : 'xz'; if (p.curvo) o.c = 1; num('raio', 'r', 0, 0, 0.5); }
    if (p.roda != null) { if (Array.isArray(p.roda) && p.roda.length === 3 && p.roda.every((v) => fin(+v))) { if (p.roda.some((v) => +v)) o.rot = p.roda.map((v) => r4(+v % 360)); } else bad('"roda" tem de ser [x, y, z] em graus.'); }
    let k = 1; if (p.repete) { const q = Math.round(+p.repete.n); if (!(q >= 2 && q <= 60)) bad('"repete.n" tem de estar entre 2 e 60.'); else { o.n = q; if (+p.repete.volta) { o.a = r4(+p.repete.volta); } else o.s = ['dx', 'dy', 'dz'].map((c) => (fin(+p.repete[c]) ? r4(+p.repete[c]) : 0)); k = q; } }
    if (['x', 'y', 'xy'].includes(p.espelho)) { o.m = p.espelho; k *= p.espelho.length * 2; } copies += k;
    if (p.material != null) { if (mats[p.material]) o.mat = p.material; else bad(`o material "${p.material}" não existe.`); } if (p.cor != null) { if (/^#[0-9a-f]{6}$/i.test(p.cor)) o.col = p.cor; else bad('"cor" tem de ser #rrggbb.'); } if (p.aceso) o.g = +p.aceso > 0 && +p.aceso < 1 ? r4(+p.aceso) : 1; parts.push(o);
  });
  if (copies > MAX_COPIES) errors.push(`A peça tem ${copies} elementos com as repetições; o máximo é ${MAX_COPIES}.`); return { parts, errors };
}

// geometria de uma parte no referencial do 3D: x = x, y = z da peça, z = y da peça
// peças redondas: guarda, por vértice, [volta 0–1, altura ao longo da superfície, perímetro, 1 = lado | 2 = topo], para o desenho do
// material dar a volta sem emendas (materials3d.js, curvedUV); nas outras fica a zeros
function around(T, g) {
  const a = g.attributes.position, n = g.attributes.normal, o = new Float32Array(a.count * 4); let R = 0; for (let i = 0; i < a.count; i++) R = Math.max(R, Math.hypot(a.getX(i), a.getZ(i))); const P = Math.PI * 2;
  for (let i = 0; i < a.count; i += 3) { const ny = (n.getY(i) + n.getY(i + 1) + n.getY(i + 2)) / 3, th = [0, 1, 2].map((j) => (Math.hypot(a.getX(i + j), a.getZ(i + j)) < 1e-6 ? null : Math.atan2(a.getZ(i + j), a.getX(i + j)))), r = th.find((v) => v != null) ?? 0;
    for (let j = 0; j < 3; j++) { const k = i + j; let t = th[j]; if (t == null) { const q = th.filter((v) => v != null); t = q.length > 1 ? q[0] + Math.atan2(Math.sin(q[1] - q[0]), Math.cos(q[1] - q[0])) / 2 : r; } while (t - r > Math.PI) t -= P; while (t - r < -Math.PI) t += P; o.set(Math.abs(ny) > 0.93 ? [a.getX(k), a.getZ(k), 0, 2] : [t / P, a.getY(k), P * R, 1], k * 4); } }
  g.setAttribute('rd', new T.BufferAttribute(o, 4)); return g;
}
function shape(T, p) { const g = shape0(T, p); if (!g.attributes.rd) g.setAttribute('rd', new T.BufferAttribute(new Float32Array(g.attributes.position.count * 4), 4)); return g; }
function shape0(T, p) {
  let g;
  if (p.f === 'caixa') {
    const r = Math.min(p.r || 0, p.w / 2 - 1e-4, p.d / 2 - 1e-4, p.h / 2 - 1e-4);
    if (r > 0.0008) { const s = r > 0.02 ? 4 : 2; g = new T.BoxGeometry(1, 1, 1, 2 * s + 1, 2 * s + 1, 2 * s + 1).toNonIndexed(); const a = g.attributes.position, n = g.attributes.normal, H = [p.w / 2, p.h / 2, p.d / 2], N = 2 * s + 1, v = new T.Vector3(), c = new T.Vector3();
      const at = (u, h) => { const k = Math.round((u + 0.5) * N), i = k <= s ? k - s : k - s - 1; return [i < 0 || k <= s ? -h + r : h - r, Math.tan((i / s) * (Math.PI / 4))]; }; for (let i = 0; i < a.count; i++) { const q = [a.getX(i), a.getY(i), a.getZ(i)].map((u, j) => at(u, H[j])); c.set(q[0][0], q[1][0], q[2][0]); v.set(q[0][1], q[1][1], q[2][1]).normalize(); n.setXYZ(i, v.x, v.y, v.z); a.setXYZ(i, c.x + v.x * r, c.y + v.y * r, c.z + v.z * r); } }
    else g = new T.BoxGeometry(p.w, p.h, p.d);
    g.translate(0, p.h / 2, 0);
  } else if (p.f === 'cilindro') { const m = Math.max(p.r, p.rt || 0), s = m < 0.012 ? 12 : m < 0.05 ? 24 : 48; g = new T.CylinderGeometry(p.rt ?? p.r, p.r, p.h, s, 1, !!p.o).toNonIndexed(); around(T, g); if (p.e === 'x') g.rotateZ(-Math.PI / 2).translate(0, m, 0); else if (p.e === 'y') g.rotateX(Math.PI / 2).translate(0, m, 0); else g.translate(0, p.h / 2, 0); }
  else if (p.f === 'esfera') { g = new T.SphereGeometry(0.5, ...((m) => (m < 0.03 ? [8, 6] : m < 0.08 ? [14, 10] : m < 0.2 ? [22, 14] : [36, 24]))(Math.max(p.w, p.h, p.d))).toNonIndexed(); g.scale(p.w, p.h, p.d); around(T, g); g.translate(0, p.h / 2, 0); }
  else if (p.f === 'almofada') { // de pé, cheia no meio e com os cantos em bico
    const N = 12, q = [], pt = (i, j, s) => { const u = (i / N) * 2 - 1, v = (j / N) * 2 - 1, t = ((1 - u * u) * (1 - v * v)) ** 0.42; return [(u * (1 - 0.09 * (1 - v * v) * Math.abs(u)) * p.w) / 2, ((v * (1 - 0.09 * (1 - u * u) * Math.abs(v)) + 1) * p.h) / 2, (s * t * p.d) / 2]; };
    for (const s of [1, -1]) for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const a = pt(i, j, s), b = pt(i + 1, j, s), c = pt(i + 1, j + 1, s), e = pt(i, j + 1, s); q.push(...(s > 0 ? [a, b, c, a, c, e] : [a, c, b, a, e, c])); }
    g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q.flat(), 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Array(q.length * 2).fill(0), 2)); g.computeVertexNormals();
    const n = g.attributes.normal, by = new Map(), k = (i) => q[i].map((v) => Math.round(v * 1e5)).join(); q.forEach((_, i) => { const o = by.get(k(i)) || by.set(k(i), new T.Vector3()).get(k(i)); o.add(new T.Vector3().fromBufferAttribute(n, i)); }); q.forEach((_, i) => { const o = by.get(k(i)).clone(); if (o.length() < 0.05) o.set(q[i][0], q[i][1] - p.h / 2, 0); o.normalize(); n.setXYZ(i, o.x, o.y, o.z); }); }
  else if (p.f === 'torneado') { let q = p.p.map((v) => new T.Vector2(v[0], v[1])); if (p.c && q.length > 2) q = new T.SplineCurve(q).getPoints(Math.min(120, q.length * 6)).map((v) => new T.Vector2(Math.max(0, v.x), v.y)); if (q[0].y > q[q.length - 1].y) q.reverse(); g = around(T, new T.LatheGeometry(q, 48).toNonIndexed()); }
  else if (p.f === 'tubo') { const q = p.p.map((v) => new T.Vector3(v[0], v[2], v[1])); let c; if (p.c && q.length > 2) c = new T.CatmullRomCurve3(q, !!p.k); else { c = new T.CurvePath(); const l = p.k ? [...q, q[0]] : q; for (let i = 1; i < l.length; i++) c.add(new T.LineCurve3(l[i - 1], l[i])); } const len = q.reduce((n, v, i) => n + (i ? v.distanceTo(q[i - 1]) : 0), 0), s = p.c ? Math.min(160, q.length * (len / q.length < 0.06 ? 3 : len / q.length < 0.2 ? 6 : 12)) : q.length - (p.k ? 0 : 1), R = p.r < 0.006 ? 6 : p.r < 0.03 ? 10 : 16; g = new T.TubeGeometry(c, s, p.r, R, !!p.k);
    if (!p.k) { const parts = [g.toNonIndexed()]; for (const e of [q[0], q[q.length - 1]]) parts.push(new T.SphereGeometry(p.r, R, Math.max(4, R / 2)).translate(e.x, e.y, e.z).toNonIndexed()); g = join(T, parts); } }
  else { let q = p.p.map((v) => new T.Vector2(v[0], p.pl === 'xy' ? -v[1] : v[1])); if (p.c) q = new T.SplineCurve([...q, q[0]]).getPoints(q.length * 6).slice(0, -1); if (T.ShapeUtils.area(q) < 0) q.reverse(); const b = Math.min(p.r || 0, p.t / 2 - 1e-4); g = new T.ExtrudeGeometry(new T.Shape(q), { depth: p.t - 2 * Math.max(0, b), curveSegments: 1, bevelEnabled: b > 0.0004, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: 3 }); g.translate(0, 0, -p.t / 2 + Math.max(0, b)); if (p.pl === 'xy') g.rotateX(-Math.PI / 2).translate(0, p.t / 2, 0); else if (p.pl === 'yz') g.rotateY(-Math.PI / 2); }
  return g.index ? g.toNonIndexed() : g;
}
function join(T, list) { const g = new T.BufferGeometry(); for (const [k, s] of [['position', 3], ['normal', 3], ['uv', 2], ...(list.every((x) => x.attributes.rd) ? [['rd', 4]] : [])]) { const a = new Float32Array(list.reduce((n, x) => n + x.attributes[k].count * s, 0)); let o = 0; for (const x of list) { a.set(x.attributes[k].array.subarray(0, x.attributes[k].count * s), o); o += x.attributes[k].count * s; } g.setAttribute(k, new T.BufferAttribute(a, s)); } return g; }
function flip(g) { for (const k of ['position', 'normal', 'uv', 'rd']) { if (!g.attributes[k]) continue; const a = g.attributes[k], s = a.itemSize; for (let i = 0; i < a.count; i += 3) for (let j = 0; j < s; j++) { const u = a.array[(i + 1) * s + j]; a.array[(i + 1) * s + j] = a.array[(i + 2) * s + j]; a.array[(i + 2) * s + j] = u; } } return g; }

// partes limpas → [{ geo, mat, col, glow, thin }], uma por material e cor. scale: quando a pessoa muda as medidas da peça no Studio
export function buildParts(T, parts, scale = [1, 1, 1]) {
  const by = new Map(); const D = Math.PI / 180;
  for (const p of parts) {
    const base = shape(T, p); const M = new T.Matrix4(); if (p.rot) { const b = new T.Box3().setFromBufferAttribute(base.attributes.position), c = b.getCenter(new T.Vector3()); M.makeTranslation(c.x, c.y, c.z).multiply(new T.Matrix4().makeRotationFromEuler(new T.Euler(p.rot[0] * D, -p.rot[2] * D, p.rot[1] * D, 'YXZ'))).multiply(new T.Matrix4().makeTranslation(-c.x, -c.y, -c.z)); }
    M.premultiply(new T.Matrix4().makeTranslation(p.x || 0, p.z || 0, p.y || 0));
    for (let i = 0; i < (p.n || 1); i++) {
      const A = new T.Matrix4(); if (p.a) A.makeRotationY((-i * p.a * D) / (Math.abs(p.a) >= 360 ? p.n : p.n - 1)); else if (p.s) A.makeTranslation(p.s[0] * i, p.s[2] * i, p.s[1] * i); A.multiply(M);
      const ms = p.m === 'xy' ? [[1, 1], [-1, 1], [1, -1], [-1, -1]] : p.m === 'x' ? [[1, 1], [-1, 1]] : p.m === 'y' ? [[1, 1], [1, -1]] : [[1, 1]];
      for (const [a, b] of ms) { const g = base.clone().applyMatrix4(A); if (a * b < 0) { g.scale(a, 1, b); flip(g); } else if (a < 0) g.rotateY(Math.PI); if (scale.some((v) => v !== 1)) g.applyMatrix4(new T.Matrix4().makeScale(...scale)); const k = `${p.mat || ''}|${p.col || ''}|${p.g || ''}|${p.o || p.f === 'torneado' ? 1 : ''}`; (by.get(k) || by.set(k, { mat: p.mat || null, col: p.col || null, glow: p.g || 0, thin: !!(p.o || p.f === 'torneado'), l: [] }).get(k)).l.push(g); }
    }
  }
  const safe = (g) => { const n = g.attributes.normal.array; for (let i = 0; i < n.length; i += 3) if (!(n[i] * n[i] + n[i + 1] * n[i + 1] + n[i + 2] * n[i + 2] > 0.01)) { n[i] = 0; n[i + 1] = 1; n[i + 2] = 0; } return g; }; // uma normal a zero dá pontos pretos, que os reflexos espalham pela sala toda
  return [...by.values()].map(({ l, ...o }) => ({ ...o, geo: safe(join(T, l)) }));
}
export function bounds(T, meshes) { const b = new T.Box3(); for (const m of meshes) b.union(new T.Box3().setFromBufferAttribute(m.geo.attributes.position)); return { x: [b.min.x, b.max.x], y: [b.min.z, b.max.z], z: [b.min.y, b.max.y] }; }

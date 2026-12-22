// Medidas de uma sala a partir de fotografias, sem serviços pagos: ajuste conjunto (bundle adjustment) das medidas da
// sala e da posição, direção e lente de cada foto, a partir de pontos marcados nas fotos.
// Eixos: x para a direita e y para baixo na planta, z para cima. Metros. Píxeis de cada foto a contar do canto de cima
// à esquerda, na escala que se quiser (w e h dizem o tamanho).
const rad = (d) => (d * Math.PI) / 180;

// contas com variáveis: números, nomes, + - * / e parênteses (sem eval)
export function compile(e, names) {
  if (typeof e === 'number' && Number.isFinite(e)) return { f: () => e, deps: [] };
  const s = String(e ?? '').trim(); if (!s || s.length > 200) throw new Error(`Conta vazia ou demasiado comprida: "${s.slice(0, 40)}"`);
  const tk = s.match(/\d+\.?\d*|\.\d+|[A-Za-z_]\w*|[-+*/()]|\S/g); let i = 0; const deps = new Set();
  const bad = () => { throw new Error(`Conta que não percebo: "${s}" (usa números, variáveis, + - * / e parênteses)`); };
  const atom = () => {
    const t = tk[i++]; if (t === undefined) bad();
    if (t === '(') { const v = sum(); if (tk[i++] !== ')') bad(); return v; }
    if (t === '-') { const v = atom(); return (x) => -v(x); } if (t === '+') return atom();
    if (/^[\d.]/.test(t)) { const n = Number(t); if (!Number.isFinite(n)) bad(); return () => n; }
    if (/^[A-Za-z_]/.test(t)) { const k = names.indexOf(t); if (k < 0) throw new Error(`A variável "${t}" (em "${s}") não está em "variaveis".`); deps.add(k); return (x) => x[k]; }
    return bad();
  };
  const mul = () => { let a = atom(); while (tk[i] === '*' || tk[i] === '/') { const o = tk[i++], l = a, r = atom(); a = o === '*' ? (x) => l(x) * r(x) : (x) => l(x) / r(x); } return a; };
  const sum = () => { let a = mul(); while (tk[i] === '+' || tk[i] === '-') { const o = tk[i++], l = a, r = mul(); a = o === '+' ? (x) => l(x) + r(x) : (x) => l(x) - r(x); } return a; };
  const f = sum(); if (i !== tk.length) bad(); return { f, deps: [...deps] };
}

// câmara c = [x, y, z, direção, inclinação, rolo, ln(focal equivalente a 35 mm)]
function project(P, c, w, h, out) {
  const cy = Math.cos(c[3]), sy = Math.sin(c[3]), cp = Math.cos(c[4]), sp = Math.sin(c[4]), cr = Math.cos(c[5]), sr = Math.sin(c[5]);
  const dx = P[0] - c[0], dy = P[1] - c[1], dz = P[2] - c[2]; const z = Math.max(0.05, dx * cy * cp + dy * sy * cp + dz * sp);
  const a = -dx * sy + dy * cy, b = -dx * cy * sp - dy * sy * sp + dz * cp; const F = (Math.exp(c[6]) * Math.hypot(w, h)) / 43.267 / z;
  out[0] = w / 2 + F * (a * cr + b * sr); out[1] = h / 2 - F * (b * cr - a * sr); return out;
}

// A x = b, A simétrica positiva (Cholesky); inv = também a diagonal da inversa
function chol(A, n) { const L = new Float64Array(n * n); for (let i = 0; i < n; i++) for (let j = 0; j <= i; j++) { let s = A[i * n + j]; for (let k = 0; k < j; k++) s -= L[i * n + k] * L[j * n + k]; if (i === j) { if (!(s > 1e-14)) return null; L[i * n + i] = Math.sqrt(s); } else L[i * n + j] = s / L[j * n + j]; } return L; }
function solveL(L, b, n) { const x = Float64Array.from(b); for (let i = 0; i < n; i++) { let s = x[i]; for (let k = 0; k < i; k++) s -= L[i * n + k] * x[k]; x[i] = s / L[i * n + i]; } for (let i = n - 1; i >= 0; i--) { let s = x[i]; for (let k = i + 1; k < n; k++) s -= L[k * n + i] * x[k]; x[i] = s / L[i * n + i]; } return x; }

// Levenberg–Marquardt; rows(x, jac) devolve linhas [resíduo, índices, derivadas, robusta?]
function lm(rows, x0, iters) {
  const n = x0.length; let x = Float64Array.from(x0), mu = 1e-3; const rho = (r) => (r[3] ? 2 * (Math.sqrt(1 + r[0] * r[0]) - 1) : r[0] * r[0]); const total = (R) => { let c = 0; for (const r of R) c += rho(r); return c; };
  let cost = total(rows(x, false)), H = null, small = 0;
  for (let it = 0; it < iters; it++) {
    H = new Float64Array(n * n); const g = new Float64Array(n);
    for (const [r, id, d, rob] of rows(x, true)) { const w = rob ? 1 / Math.sqrt(1 + r * r) : 1; for (let a = 0; a < id.length; a++) { g[id[a]] -= w * d[a] * r; for (let b = 0; b < id.length; b++) H[id[a] * n + id[b]] += w * d[a] * d[b]; } }
    let ok = false;
    for (let t = 0; t < 9; t++) {
      const A = Float64Array.from(H); for (let i = 0; i < n; i++) A[i * n + i] += mu * (H[i * n + i] + 1e-6); const L = chol(A, n);
      if (L) { const s = solveL(L, g, n), y = x.map((v, i) => v + s[i]); const c = total(rows(y, false)); if (c < cost) { small = cost - c < 1e-6 * (1 + cost) ? small + 1 : 0; x = y; cost = c; mu = Math.max(1e-9, mu / 5); ok = true; break; } }
      mu *= 5;
    }
    if (!ok || small > 2) break;
  }
  return { x, cost, H };
}

export function solveRoom(spec) {
  const vars = spec.variaveis || {}, names = Object.keys(vars), nv = names.length;
  if (!nv) throw new Error('Faltam as "variaveis" (nome: palpite em metros).'); if (nv > 120) throw new Error('No máximo 120 variáveis.');
  names.forEach((n) => { if (!/^[A-Za-z_]\w*$/.test(n) || !Number.isFinite(+vars[n])) throw new Error(`Variável "${n}": o nome só pode ter letras, números e _, e o palpite tem de ser um número em metros.`); });
  const v0 = names.map((n) => +vars[n]); const pts = {};
  for (const [k, p] of Object.entries(spec.pontos || {})) { if (!Array.isArray(p) || p.length !== 3) throw new Error(`O ponto "${k}" precisa de [x, y, z].`); pts[k] = p.map((c) => compile(c, names)); }
  const med = (spec.medidas || []).map((m) => { const q = Array.isArray(m) ? { conta: m[0], metros: m[1], erro: m[2] } : m; if (!(+q.metros > 0)) throw new Error(`Medida "${q.conta}": faltam os metros.`); return { ...compile(q.conta, names), m: +q.metros, e: Math.max(0.002, +q.erro || 0.01), t: String(q.conta) }; });
  if (!med.length) throw new Error('Falta pelo menos uma medida conhecida: as fotos não dão a escala. Pede uma à pessoa, ou usa uma medida normalizada (eletrodoméstico de encastrar: 0.60 m, erro 0.01; porta interior: 2.02 m, erro 0.05).');
  const avisos = []; let all = (spec.fotos || []).slice(0, 41); if (all.length > 40) throw new Error('No máximo 40 fotos.');
  all = all.map((f, i) => {
    const nome = String(f.nome || `foto ${i + 1}`), w = +f.w, h = +f.h; if (!(w > 0 && h > 0)) throw new Error(`${nome}: faltam w e h (o tamanho da foto, na escala das marcas).`);
    const m = Object.entries(f.marcas || {}).map(([k, p]) => { if (!pts[k]) throw new Error(`${nome}: o ponto "${k}" não está em "pontos".`); if (!Array.isArray(p) || !Number.isFinite(+p[0]) || !Number.isFinite(+p[1])) throw new Error(`${nome}: a marca "${k}" precisa de [px, py].`); if (p[0] < -w * 0.02 || p[0] > w * 1.02 || p[1] < -h * 0.02 || p[1] > h * 1.02) throw new Error(`${nome}: a marca "${k}" está fora da foto (${p[0]}, ${p[1]}) para um tamanho de ${w}×${h}.`); return { k, p: [+p[0], +p[1]] }; });
    return { nome, w, h, m, f35: +f.f35 > 5 && +f.f35 < 400 ? +f.f35 : null, olho: Array.isArray(f.olho) && f.olho.length >= 2 ? [+f.olho[0], +f.olho[1], +f.olho[2] || 1.5] : null, sg: 0.0022 * Math.hypot(w, h) };
  });
  const fotos = all.filter((f) => { if (f.m.length >= 4) return true; avisos.push(`${f.nome}: só tem ${f.m.length} marcas; ficou de fora (são precisas 4 ou mais).`); return false; });
  if (fotos.length < 2) throw new Error('São precisas pelo menos 2 fotos com 4 ou mais marcas cada (o ideal são 8 a 15 fotos com 6 a 12 marcas).');
  const same = spec.mesma_lente !== false; const L0 = Math.log(fotos.find((f) => f.f35)?.f35 || 26); const il = nv, n = nv + 1 + fotos.length * 7; const ci = (i) => nv + 1 + i * 7;
  const xyz = (k, x) => pts[k].map((c) => c.f(x)); const u = [0, 0], q = [0, 0];

  function markRows(out, f, P, c, idc, sg, jac, x, comp) {
    project(P, c, f.w, f.h, u); const r0 = (u[0] - f.cur[0]) / sg, r1 = (u[1] - f.cur[1]) / sg; if (!jac) { out.push([r0, null, null, true], [r1, null, null, true]); return; }
    const id = [], d0 = [], d1 = []; const c2 = c.slice(), E = 1e-5; const bx = u[0], by = u[1];
    for (let j = 0; j < 7; j++) { c2[j] = c[j] + E; project(P, c2, f.w, f.h, q); c2[j] = c[j]; id.push(idc + j); d0.push((q[0] - bx) / E / sg); d1.push((q[1] - by) / E / sg); }
    if (comp) { const acc = new Map(); for (let a = 0; a < 3; a++) if (comp[a].deps.length) { const P2 = P.slice(); P2[a] += E; project(P2, c, f.w, f.h, q); const gx = (q[0] - bx) / E / sg, gy = (q[1] - by) / E / sg; for (const v of comp[a].deps) { const o = x[v]; x[v] = o + E; const k = (comp[a].f(x) - P[a]) / E; x[v] = o; const t = acc.get(v) || [0, 0]; t[0] += gx * k; t[1] += gy * k; acc.set(v, t); } } for (const [v, t] of acc) { id.push(v); d0.push(t[0]); d1.push(t[1]); } }
    out.push([r0, id, d0, true], [r1, id, d1, true]);
  }
  // ponto de partida de cada câmara: várias posições na sala, fica a que melhor explica as marcas
  function startCam(f, x) {
    const P = f.m.map((m) => xyz(m.k, x)); const A = Object.keys(pts).map((k) => xyz(k, x)); const lo = [0, 1].map((a) => Math.min(...A.map((p) => p[a]))), hi = [0, 1].map((a) => Math.max(...A.map((p) => p[a]))); const lf = f.f35 ? Math.log(f.f35) : same ? x[il] : L0;
    const mid = [0, 1, 2].map((a) => P.reduce((s, p) => s + p[a], 0) / P.length); const eyes = []; for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) eyes.push([lo[0] + ((hi[0] - lo[0]) * (i + 0.5)) / 5, lo[1] + ((hi[1] - lo[1]) * (j + 0.5)) / 5, 1.5]);
    if (f.olho) eyes.unshift(f.olho);
    const rows = (c, jac) => { const out = []; f.m.forEach((m, i) => { f.cur = m.p; markRows(out, f, P[i], c, 0, f.sg * 7, jac, x, null); }); out.push([c[5] * 10, [5], [10]], [(c[6] - lf) * 8, [6], [8]], [c[2] - 1.5, [2], [1]], [c[4], [4], [1]]); return out; };
    const quick = eyes.map((e) => { const dx = mid[0] - e[0], dy = mid[1] - e[1]; if (Math.hypot(dx, dy) < 0.15) return null; const c = [...e, Math.atan2(dy, dx), 0, 0, lf]; return lm(rows, c, 6); }).filter(Boolean).sort((a, b) => a.cost - b.cost).slice(0, 4);
    return quick.map((r) => lm(rows, r.x, 40)).sort((a, b) => a.cost - b.cost)[0];
  }
  const rowsAll = (x, jac) => {
    const out = []; x = Float64Array.from(x);
    fotos.forEach((f, i) => { const id = ci(i), c = Array.from(x.subarray(id, id + 7)); for (const m of f.m) { f.cur = m.p; markRows(out, f, xyz(m.k, x), c, id, f.sg, jac, x, pts[m.k]); }
      out.push([c[5] / rad(4), [id + 5], [1 / rad(4)]], [c[4] / rad(40), [id + 4], [1 / rad(40)]], [(c[2] - 1.5) / 0.6, [id + 2], [1 / 0.6]]);
      if (f.f35) out.push([(c[6] - Math.log(f.f35)) / 0.04, [id + 6], [25]]); else if (same) out.push([(c[6] - x[il]) / 0.015, [id + 6, il], [1 / 0.015, -1 / 0.015]]); else out.push([(c[6] - L0) / 0.35, [id + 6], [1 / 0.35]]); });
    out.push([(x[il] - L0) / 0.25, [il], [4]]);
    for (const m of med) { const r = (m.f(x) - m.m) / m.e; const d = jac ? m.deps.map((v) => { const o = x[v]; x[v] = o + 1e-5; const k = (m.f(x) - m.m) / m.e; x[v] = o; return (k - r) / 1e-5; }) : null; out.push([r, m.deps, d]); }
    for (let i = 0; i < nv; i++) { const s = 3 * Math.max(1, Math.abs(v0[i])); out.push([(x[i] - v0[i]) / s, [i], [1 / s]]); }
    return out;
  };
  let x = new Float64Array(n); v0.forEach((v, i) => { x[i] = v; }); x[il] = L0; fotos.forEach((f, i) => { x.set(startCam(f, x).x, ci(i)); });
  let r = lm(rowsAll, x, 60);
  const errs = (y) => fotos.map((f, i) => f.m.map((m) => { project(xyz(m.k, y), y.subarray(ci(i), ci(i) + 7), f.w, f.h, q); return { k: m.k, p: m.p, a: [q[0], q[1]], e: Math.hypot(q[0] - m.p[0], q[1] - m.p[1]) / Math.hypot(f.w, f.h) }; }));
  const med1 = (a) => { const s = [...a].sort((p, t) => p - t); return s.length ? s[Math.floor(s.length / 2)] : 0; };
  // segunda volta: as fotos que ficaram mal encaixadas tentam outra posição, já com a sala melhor
  for (let round = 0; round < 2; round++) {
    const E = errs(r.x), typ = Math.max(0.004, 2 * med1(E.map((e) => med1(e.map((m) => m.e))))); const y = Float64Array.from(r.x); let any = false;
    E.forEach((e, i) => { if (med1(e.map((m) => m.e)) > typ) { y.set(startCam(fotos[i], r.x).x, ci(i)); any = true; } }); if (!any) break; const r2 = lm(rowsAll, y, 60); if (r2.cost < r.cost) r = r2;
  }
  r = lm(rowsAll, r.x, 40);
  const E = errs(r.x), flat = E.flat(); const rms = Math.sqrt(flat.reduce((s, m) => s + Math.min(m.e, 0.05) ** 2, 0) / flat.length); const k = Math.max(0.35, rms / 0.0022);
  // margens (95 %) pela matriz de informação no ponto final
  const H = new Float64Array(n * n); for (const [res, id, d, rob] of rowsAll(r.x, true)) { const w = rob ? 1 / Math.sqrt(1 + res * res) : 1; for (let a = 0; a < id.length; a++) for (let b = 0; b < id.length; b++) H[id[a] * n + id[b]] += w * d[a] * d[b]; }
  for (let i = 0; i < n; i++) H[i * n + i] += 1e-9; const L = chol(H, n);
  const margem = names.map((_, i) => { if (!L) return NaN; const b = new Float64Array(n); b[i] = 1; return 1.96 * k * Math.sqrt(solveL(L, b, n)[i]); });
  const seenBy = {}; fotos.forEach((f) => f.m.forEach((m) => { seenBy[m.k] = (seenBy[m.k] || 0) + 1; })); const vs = {}; Object.entries(pts).forEach(([p, c]) => c.forEach((a) => a.deps.forEach((v) => { vs[v] = (vs[v] || 0) + (seenBy[p] || 0); })));
  // a mesma sala vista ao espelho também encaixa: denuncia-se por medidas que mudam de sinal ou por portas/janelas trocadas de lado
  const espelho = names.some((_, i) => Math.abs(v0[i]) > 0.3 && r.x[i] * v0[i] < 0 && Math.abs(r.x[i]) > 0.3); const longe = names.filter((_, i) => Math.abs(r.x[i] - v0[i]) > Math.max(1.2, Math.abs(v0[i]) * 0.6));
  return {
    espelho, longe, valores: Object.fromEntries(names.map((nm, i) => [nm, r.x[i]])), margens: Object.fromEntries(names.map((nm, i) => [nm, margem[i]])), rms, avisos, escala: med.map((m) => ({ t: m.t, dada: m.m, deu: m.f(r.x) })),
    semVer: names.filter((_, i) => !vs[i] && !med.some((m) => m.deps.includes(i))), pouco: names.filter((_, i) => vs[i] === 1),
    fotos: fotos.map((f, i) => { const c = r.x.subarray(ci(i), ci(i) + 7); const lim = Math.max(0.008, 2.5 * rms); return { nome: f.nome, x: c[0], y: c[1], z: c[2], rot: (((c[3] * 180) / Math.PI) % 360 + 360) % 360, tilt: (c[4] * 180) / Math.PI, mm: Math.exp(c[6]), erro: med1(E[i].map((m) => m.e)), rever: E[i].filter((m) => m.e > lim).map((m) => ({ ponto: m.k, marcado: m.p, esperado: m.a, erro: m.e })) }; }),
  };
}

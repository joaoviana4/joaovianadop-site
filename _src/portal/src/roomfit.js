// Medir uma sala a partir de uma nuvem de pontos (um scan do telemóvel ou fotos passadas pelo medidor): acha o chão, o teto,
// as paredes, os vãos e o volume dos móveis, e devolve a descrição que a maquete já usa (maquete.js) mais a transformação que
// põe o scan em cima dela. Contas simples, sem servidor: normais por cubinhos → direção de cima → paredes a 90° → contorno.
// Tudo no referencial do 3D do Studio: x para a direita, y para cima, z = y do mapa.
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
const pct = (a, q) => { const s = Float32Array.from(a).sort(); return s.length ? s[Math.min(s.length - 1, Math.max(0, Math.floor(q * s.length)))] : 0; };
const mul = (R, p) => R.map((r) => dot(r, p));
const mmul = (A, B) => A.map((r) => [0, 1, 2].map((c) => r[0] * B[0][c] + r[1] * B[1][c] + r[2] * B[2][c]));
const r2 = (v) => Math.round(v * 100) / 100;

// menor vetor próprio de uma covariância 3×3 (Jacobi)
function minEig(m) {
  const a = m.map((r) => r.slice()); let V = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  for (let it = 0; it < 12; it++) for (const [p, q] of [[0, 1], [0, 2], [1, 2]]) {
    if (Math.abs(a[p][q]) < 1e-14) continue; const th = (a[q][q] - a[p][p]) / (2 * a[p][q]); const t = Math.sign(th || 1) / (Math.abs(th) + Math.sqrt(th * th + 1)), c = 1 / Math.sqrt(t * t + 1), s = t * c;
    for (let k = 0; k < 3; k++) { const x = a[k][p], y = a[k][q]; a[k][p] = c * x - s * y; a[k][q] = s * x + c * y; }
    for (let k = 0; k < 3; k++) { const x = a[p][k], y = a[q][k]; a[p][k] = c * x - s * y; a[q][k] = s * x + c * y; }
    V = V.map((r) => { const o = r.slice(); o[p] = c * r[p] - s * r[q]; o[q] = s * r[p] + c * r[q]; return o; });
  }
  const e = [a[0][0], a[1][1], a[2][2]], i = e.indexOf(Math.min(...e)); const s = e.slice().sort((x, y) => x - y); return { n: V.map((r) => r[i]), flat: 1 - s[0] / (s[1] || 1e-12), wide: s[1] / (s[2] || 1e-12) };
}
// cubinhos com o plano que passa por cada um
function voxels(P, size) {
  const M = new Map(); const n = P.length / 3;
  for (let i = 0; i < n; i++) { const x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2]; const k = `${Math.floor(x / size)},${Math.floor(y / size)},${Math.floor(z / size)}`; let v = M.get(k); if (!v) M.set(k, v = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]); v[0]++; v[1] += x; v[2] += y; v[3] += z; v[4] += x * x; v[5] += y * y; v[6] += z * z; v[7] += x * y; v[8] += x * z; v[9] += y * z; }
  const out = []; for (const v of M.values()) { const N = v[0]; if (N < 6) continue; const c = [v[1] / N, v[2] / N, v[3] / N]; const xy = v[7] / N - c[0] * c[1], xz = v[8] / N - c[0] * c[2], yz = v[9] / N - c[1] * c[2]; const e = minEig([[v[4] / N - c[0] ** 2, xy, xz], [xy, v[5] / N - c[1] ** 2, yz], [xz, yz, v[6] / N - c[2] ** 2]]); if (e.flat > 0.75 && e.wide > 0.08) out.push({ c, n: e.n }); }
  return out;
}
const peaks = (vals, w, step, min) => { // picos de um histograma, do mais forte para o mais fraco
  if (!vals.length) return []; let lo = Infinity; for (const v of vals) if (v < lo) lo = v; const H = []; vals.forEach((v, i) => { const k = Math.floor((v - lo) / step); H[k] = (H[k] || 0) + (w ? w[i] : 1); }); const S = Array.from(H, (_, i) => (H[i - 1] || 0) + (H[i] || 0) + (H[i + 1] || 0));
  const out = []; S.forEach((s, i) => { if (s >= min && s >= (S[i - 1] || 0) && s > (S[i + 1] || 0)) { const a = lo + (i - 1) * step, b = lo + (i + 2) * step; let q = 0, t = 0; vals.forEach((v, j) => { if (v >= a && v < b) { const x = w ? w[j] : 1; q += v * x; t += x; } }); out.push({ v: q / t, s }); } }); return out.sort((a, b) => b.s - a.s);
};

// P: Float32Array [x, y, z, …]; C: Uint8Array [r, g, b, …] opcional; hint: { up: [x, y, z] } quando se sabe para onde é cima
export function fitRoom(P0, C0 = null, { up = null, scale = 0, upside = false } = {}) {
  const n0 = P0.length / 3; if (n0 < 3000) throw new Error('O scan tem poucos pontos para medir a sala.');
  // tira o que ficou muito longe (o que se vê pela janela, erros do scan) e reduz a 150 mil pontos
  const st = Math.max(1, Math.floor(n0 / 150000)); const lim = [0, 1, 2].map((k) => { const v = []; for (let i = 0; i < n0; i += st * 3) v.push(P0[i * 3 + k]); const a = pct(v, 0.02), b = pct(v, 0.98), g = (b - a) * 0.12; return [a - g, b + g]; });
  const idx = []; for (let i = 0; i < n0; i += st) { let ok = true; for (let k = 0; k < 3; k++) { const v = P0[i * 3 + k]; if (!(v >= lim[k][0] && v <= lim[k][1])) { ok = false; break; } } if (ok) idx.push(i); }
  const ext = Math.max(...lim.map(([a, b]) => b - a)); const P = new Float32Array(idx.length * 3); idx.forEach((i, j) => { for (let k = 0; k < 3; k++) P[j * 3 + k] = P0[i * 3 + k]; });
  let V = voxels(P, ext / 45); if (V.length < 60) V = voxels(P, ext / 25); if (V.length < 60) throw new Error('Não consegui ver superfícies direitas neste scan.');
  // 1) cima: a direção de normal com mais apoio, perto da que o ficheiro diz ser a vertical
  const U0 = norm(up || [0, 1, 0]); let best = null; for (let i = 0; i < V.length; i += Math.max(1, V.length >> 9)) { const n = V[i].n; const a = Math.abs(dot(n, U0)); if (a < 0.72) continue; let s = 0; for (const v of V) if (Math.abs(dot(v.n, n)) > 0.985) s++; s *= 0.6 + 0.4 * a; if (!best || s > best.s) best = { s, n }; }
  let u = best?.n || U0; for (let t = 0; t < 4; t++) { const a = [0, 0, 0]; for (const v of V) { const d = dot(v.n, u); if (Math.abs(d) > 0.98) for (let k = 0; k < 3; k++) a[k] += Math.sign(d) * v.n[k]; } if (Math.hypot(...a) > 0) u = norm(a); } if (dot(u, U0) < 0) u = u.map((x) => -x);
  const frame = (w) => { const h = Math.abs(w[0]) < 0.9 ? [1, 0, 0] : [0, 0, 1]; const x = norm(h.map((v, k) => v - dot(h, w) * w[k])); return [x, w, cross(x, w)]; };
  // 2) chão e teto: os dois planos horizontais das pontas; o chão é o que tem os móveis encostados
  const ends = (w) => { const F = V.filter((v) => Math.abs(dot(v.n, w)) > 0.96).map((v) => dot(v.c, w)); const pk = peaks(F, null, ext / 180, Math.max(4, F.length * 0.05)); if (!pk.length) return null; const top = pk[0].s; const v = pk.filter((q) => q.s > top * 0.12).map((q) => q.v).sort((a, b) => a - b); return [v[0], v[v.length - 1]]; };
  const e0 = ends(u); if (!e0) throw new Error('Não encontrei o chão neste scan.'); let [fy, cy] = e0; let sure = !!up; const Hs = cy - fy;
  if (Hs > ext * 0.12) { let a = 0, b = 0; for (let i = 0; i < P.length; i += 3) { const h = (P[i] * u[0] + P[i + 1] * u[1] + P[i + 2] * u[2] - fy) / Hs; if (h > 0.08 && h < 0.36) a++; if (h > 0.64 && h < 0.92) b++; } if (!up && b > a * 1.25) { u = u.map((x) => -x); [fy, cy] = [-cy, -fy]; } sure = sure || Math.max(a, b) > 1.25 * Math.min(a, b); }
  if (upside) { u = u.map((x) => -x); [fy, cy] = [-cy, -fy]; }
  let R = frame(u); const s = scale > 0 ? scale : 1; const hasTop = (cy - fy) * s > 1.7;
  // 3) paredes: as normais horizontais repetem-se de 90 em 90 graus
  const W = V.filter((v) => Math.abs(dot(v.n, u)) < 0.2).map((v) => ({ c: mul(R, v.c), n: mul(R, v.n) })); if (W.length < 20) throw new Error('Não encontrei paredes neste scan.');
  let sx = 0, sy = 0; for (let t = 0, a0 = null; t < 5; t++) { sx = sy = 0; for (const w of W) { const a = Math.atan2(w.n[2], w.n[0]) * 4; if (a0 != null && Math.cos(a - a0) < 0.6) continue; sx += Math.cos(a); sy += Math.sin(a); } a0 = Math.atan2(sy, sx); }
  const th = Math.atan2(sy, sx) / 4, c = Math.cos(th), sn = Math.sin(th); R = mmul([[c, 0, sn], [0, 1, 0], [-sn, 0, c]], R);
  const Q = new Float32Array(P.length); for (let i = 0; i < P.length; i += 3) { const q = mul(R, [P[i], P[i + 1], P[i + 2]]); Q[i] = q[0] * s; Q[i + 1] = (q[1] - fy) * s; Q[i + 2] = q[2] * s; }
  const H = hasTop ? (cy - fy) * s : pct(Array.from({ length: Q.length / 3 }, (_, i) => Q[i * 3 + 1]), 0.98);
  // 4) linhas das paredes em cada direção, medidas acima dos móveis
  const VW = V.filter((v) => Math.abs(dot(v.n, u)) < 0.25).map((v) => { const p = mul(R, v.c), n = mul(R, v.n); return { x: p[0] * s, y: (p[1] - fy) * s, z: p[2] * s, nx: Math.abs(n[0]), nz: Math.abs(n[2]) }; });
  const vs = (ext / 45) * s; const lines = (ax) => { const L = VW.filter((v) => (ax === 'x' ? v.nx : v.nz) > 0.94 && v.y > 0.05 * H && v.y < 0.98 * H); const k = L.map((v) => v[ax]), w = L.map((v) => (v.y > 0.5 * H ? 1.6 : 0.7)); const pk = peaks(k, w, 0.03, Math.max(5, (0.9 / vs) * ((0.4 * H) / vs))); const out = []; for (const q of pk) if (!out.some((o) => Math.abs(o.v - q.v) < 0.22)) out.push(q); return out.map((q) => q.v); };
  // as pontas do chão e do teto fecham a sala onde uma parede não foi filmada
  const flat = []; for (let i = 0; i < Q.length; i += 3) if (Math.abs(Q[i + 1]) < 0.09 || (hasTop && Math.abs(Q[i + 1] - H) < 0.09)) flat.push(i); const span = (k) => { const v = flat.map((i) => Q[i + k]); return [pct(v, 0.01), pct(v, 0.99)]; };
  const guess = []; const close = (L, [a, b], ax) => { if (!L.some((v) => Math.abs(v - a) < 0.4)) { L.push(a); guess.push(ax + '0'); } if (!L.some((v) => Math.abs(v - b) < 0.4)) { L.push(b); guess.push(ax + '1'); } return L.sort((p, q) => p - q); };
  const X = close(lines('x'), span(0), 'x'), Z = close(lines('z'), span(2), 'z');
  // 5) que quadrados entre linhas são sala: os que têm chão ou teto
  const g = 0.1; const occ = new Set(flat.map((i) => `${Math.floor(Q[i] / g)},${Math.floor(Q[i + 2] / g)}`)); const cov = (x0, x1, z0, z1) => { let a = 0, t = 0; for (let x = x0 + g; x < x1 - g / 2; x += g) for (let z = z0 + g; z < z1 - g / 2; z += g) { t++; if (occ.has(`${Math.floor(x / g)},${Math.floor(z / g)}`)) a++; } return t ? a / t : 0; };
  const nx = X.length - 1, nz = Z.length - 1; if (nx < 1 || nz < 1) throw new Error('Não consegui fechar as paredes da sala.'); const In = Array.from({ length: nx }, (_, i) => Array.from({ length: nz }, (_, j) => cov(X[i], X[i + 1], Z[j], Z[j + 1]) > 0.3));
  // uma linha só separa salas se houver mesmo parede entre os dois lados: fica o maior bocado ligado
  const wallAt = (ax, v, a, b) => { const cells = new Set(); let t = 0; for (const w of VW) if ((ax === 'x' ? w.nx : w.nz) > 0.9 && Math.abs(w[ax] - v) < 0.12 && w.y > 0.3 * H && w[ax === 'x' ? 'z' : 'x'] > a && w[ax === 'x' ? 'z' : 'x'] < b) cells.add(Math.floor(w[ax === 'x' ? 'z' : 'x'] / vs)); t = (b - a) / vs; return t > 0 ? cells.size / t : 0; };
  const id = In.map((r) => r.map(() => 0)); let bestC = null, k = 0; for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { if (!In[i][j] || id[i][j]) continue; k++; const stack = [[i, j]]; id[i][j] = k; let ar = 0; while (stack.length) { const [a, b] = stack.pop(); ar += (X[a + 1] - X[a]) * (Z[b + 1] - Z[b]); for (const [da, db] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const p = a + da, q = b + db; if (p < 0 || q < 0 || p >= nx || q >= nz || !In[p][q] || id[p][q]) continue; const w = da ? wallAt('x', X[Math.max(a, p)], Z[b], Z[b + 1]) : wallAt('z', Z[Math.max(b, q)], X[a], X[a + 1]); if (w > 0.75) continue; id[p][q] = k; stack.push([p, q]); } } if (!bestC || ar > bestC.ar) bestC = { k, ar }; }
  if (!bestC || bestC.ar < 1) throw new Error('Não consegui fechar as paredes da sala.'); const inn = (i, j) => i >= 0 && j >= 0 && i < nx && j < nz && id[i][j] === bestC.k;
  // contorno, à volta
  const E = new Map(); const ed = (a, b) => { const q = `${a}`; (E.get(q) || E.set(q, []).get(q)).push(b); }; for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) if (inn(i, j)) { if (!inn(i, j - 1)) ed([i, j], [i + 1, j]); if (!inn(i + 1, j)) ed([i + 1, j], [i + 1, j + 1]); if (!inn(i, j + 1)) ed([i + 1, j + 1], [i, j + 1]); if (!inn(i - 1, j)) ed([i, j + 1], [i, j]); }
  let loop = []; { let start = null, bz = 1e9; for (const q of E.keys()) { const [i, j] = q.split(',').map(Number); if (Z[j] * 1e3 + X[i] < bz) { bz = Z[j] * 1e3 + X[i]; start = [i, j]; } } let p = start; for (let t = 0; t < 400; t++) { loop.push(p); const nb = E.get(`${p}`); if (!nb?.length) break; p = nb.shift(); if (`${p}` === `${start}`) break; } }
  let poly = loop.map(([i, j]) => [X[i], Z[j]]); const clean = (L) => L.filter((p, i) => { const a = L[(i - 1 + L.length) % L.length], b = L[(i + 1) % L.length]; return Math.abs((p[0] - a[0]) * (b[1] - p[1]) - (p[1] - a[1]) * (b[0] - p[0])) > 1e-6; }); poly = clean(poly);
  // degraus de menos de 25 cm (armários embutidos, rodapés, erro) alisam-se
  for (let t = 0; t < 12 && poly.length > 4; t++) { const L = poly.length; let hit = -1; for (let i = 0; i < L; i++) { const a = poly[i], b = poly[(i + 1) % L]; if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 0.25) { hit = i; break; } } if (hit < 0) break; const a = poly[hit], b = poly[(hit + 1) % L], p = poly[(hit - 1 + L) % L], q = poly[(hit + 2) % L]; const ax = Math.abs(a[0] - b[0]) > Math.abs(a[1] - b[1]) ? 0 : 1; const big = Math.hypot(p[0] - a[0], p[1] - a[1]) > Math.hypot(q[0] - b[0], q[1] - b[1]) ? a[ax] : b[ax]; [a, b, p, q].forEach((z) => { if (Math.abs(z[ax] - a[ax]) < 0.25 || z === b || z === a) z[ax] = big; }); poly = clean(poly.filter((z, i) => { const w = poly[(i + 1) % poly.length]; return Math.hypot(z[0] - w[0], z[1] - w[1]) > 1e-6; })); }
  const xs = poly.map((p) => p[0]), zs = poly.map((p) => p[1]); const O = [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...zs) + Math.max(...zs)) / 2]; const cantos = poly.map(([x, z]) => [r2(x - O[0]), r2(z - O[1])]);
  const np = Q.length / 3; for (let i = 0; i < np; i++) { Q[i * 3] -= O[0]; Q[i * 3 + 2] -= O[1]; }
  const inside = (x, z) => { let q = false; for (let i = 0, j = cantos.length - 1; i < cantos.length; j = i++) { const [a, b] = cantos[i], [m, w] = cantos[j]; if ((b > z) !== (w > z) && x < a + ((z - b) * (m - a)) / (w - b)) q = !q; } return q; };
  const walls = cantos.map((p, i) => { const q = cantos[(i + 1) % cantos.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]); return { p, L, u: [(q[0] - p[0]) / L, (q[1] - p[1]) / L] }; }); const off = (w, x, z) => { const dx = x - w.p[0], dz = z - w.p[1]; return [dx * w.u[0] + dz * w.u[1], -(dx * -w.u[1] + dz * w.u[0])]; }; // ao longo da parede; para fora (+)
  const col = (list) => { if (!C0 || list.length < 30) return null; const m = [0, 1, 2].map((q) => pct(list.map((i) => C0[idx[i] * 3 + q]), 0.5)); return `#${m.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`; };
  // 6) vãos: buracos na parede por onde não há nada à frente a tapar
  const aberturas = []; const wallPts = []; walls.forEach((w, wi) => {
    if (w.L < 0.6) return; const cs = 0.06, nu = Math.ceil(w.L / cs), nh = Math.ceil(H / cs); const on = new Uint8Array(nu * nh), fr = new Uint8Array(nu * nh), beh = new Uint16Array(nu * nh);
    for (let i = 0; i < np; i++) { const y = Q[i * 3 + 1]; if (y < 0 || y >= H) continue; const [a, d] = off(w, Q[i * 3], Q[i * 3 + 2]); if (a < 0 || a >= w.L || d > 3 || d < -0.9) continue; const q = Math.floor(y / cs) * nu + Math.floor(a / cs); if (Math.abs(d) < 0.09) { on[q] = 1; if (y > 0.3 && y < H - 0.2) wallPts.push(i); } else if (d < 0) fr[q] = 1; else beh[q]++; }
    const cov1 = on.reduce((x, y) => x + y, 0) / on.length; if (cov1 < 0.35) return; // parede mal filmada: não se inventam vãos
    const full = (a, b) => { for (let da = -1; da <= 1; da++) for (let db = -1; db <= 1; db++) { const p = a + da, q = b + db; if (p >= 0 && q >= 0 && p < nu && q < nh && on[q * nu + p]) return true; } return false; };
    const E2 = new Uint8Array(nu * nh); for (let b = 0; b < nh; b++) for (let a = 0; a < nu; a++) E2[b * nu + a] = full(a, b) || fr[b * nu + a] ? 0 : 1; const seen = new Uint8Array(nu * nh);
    for (let q0 = 0; q0 < E2.length; q0++) { if (!E2[q0] || seen[q0]) continue; const S = [q0]; seen[q0] = 1; let a0 = 1e9, a1 = -1, b0 = 1e9, b1 = -1, m = 0, bh = 0; while (S.length) { const q = S.pop(), a = q % nu, b = (q / nu) | 0; m++; bh += beh[q] ? 1 : 0; a0 = Math.min(a0, a); a1 = Math.max(a1, a); b0 = Math.min(b0, b); b1 = Math.max(b1, b); for (const [da, db] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const p = a + da, z = b + db; if (p >= 0 && z >= 0 && p < nu && z < nh) { const n = z * nu + p; if (E2[n] && !seen[n]) { seen[n] = 1; S.push(n); } } } }
      const x0 = Math.max(0, (a0 - 1) * cs), x1 = Math.min(w.L, (a1 + 2) * cs), y0 = b0 <= 2 ? 0 : (b0 - 1) * cs, y1 = Math.min(H, (b1 + 2) * cs); const lw = x1 - x0, lh = y1 - y0; if (lw < 0.45 || lh < 0.45 || lw > w.L * 0.92 || m / ((a1 - a0 + 1) * (b1 - b0 + 1)) < 0.7 || y1 > H - 0.02) continue; const tipo = y0 < 0.2 && lh > 1.7 ? (bh / m > 0.25 ? 'vao' : 'porta') : 'janela'; if (tipo === 'janela' && y0 < 0.2 && lh < 1.2) continue;
      aberturas.push({ parede: wi, tipo, a: r2((x0 + x1) / 2), largura: r2(lw), base: r2(y0), altura: r2(lh) }); }
  });
  // 7) móveis: o que sobra dentro da sala, em blocos
  const cz = 0.08, G = new Map(); for (let i = 0; i < np; i++) { const x = Q[i * 3], y = Q[i * 3 + 1], z = Q[i * 3 + 2]; if (y < 0.14 || y > Math.min(2.3, H - 0.18) || !inside(x, z)) continue; if (walls.some((w) => { const [a, d] = off(w, x, z); return a > -0.1 && a < w.L + 0.1 && d > -0.1; })) continue; const q = `${Math.floor(x / cz)},${Math.floor(z / cz)}`; (G.get(q) || G.set(q, []).get(q)).push(i); }
  const need = Math.max(2, np / 60000); for (const [q, l] of G) if (l.length < need) G.delete(q); const moveis = []; const vis = new Set(); for (const q0 of G.keys()) { if (vis.has(q0)) continue; vis.add(q0); const S = [q0], L = []; while (S.length) { const q = S.pop(); L.push(q); const [a, b] = q.split(',').map(Number); for (let da = -1; da <= 1; da++) for (let db = -1; db <= 1; db++) { const n = `${a + da},${b + db}`; if (G.has(n) && !vis.has(n)) { vis.add(n); S.push(n); } } } if (L.length * cz * cz < 0.06) continue; const pts = L.flatMap((q) => G.get(q)); if (pts.length < np * 0.0006) continue; const f = (k, q) => pct(pts.map((i) => Q[i * 3 + k]), q); const x0 = f(0, 0.01), x1 = f(0, 0.99), z0 = f(2, 0.01), z1 = f(2, 0.99), top = f(1, 0.97), low = f(1, 0.02); const near = (v, w) => Math.min(...walls.filter((q) => Math.abs(q.u[w ? 0 : 1]) > 0.9).map((q) => Math.abs((w ? q.p[1] : q.p[0]) - v)), 9);
    // o bocado encostado à parede foi descontado acima: volta a crescer até lá
    const X0 = near(x0, 0) < 0.2 ? x0 - near(x0, 0) : x0, X1 = near(x1, 0) < 0.2 ? x1 + near(x1, 0) : x1, Z0 = near(z0, 1) < 0.2 ? z0 - near(z0, 1) : z0, Z1 = near(z1, 1) < 0.2 ? z1 + near(z1, 1) : z1; moveis.push({ tipo: 'movel', x: r2((X0 + X1) / 2), y: r2((Z0 + Z1) / 2), rot: 0, largura: r2(Math.max(0.1, X1 - X0)), fundo: r2(Math.max(0.1, Z1 - Z0)), altura: r2(low > 0.9 ? top - low : top), ...(low > 0.9 ? { base: r2(low) } : {}), ...(col(pts) ? { cor: col(pts) } : {}) }); }
  moveis.sort((a, b) => b.largura * b.fundo * b.altura - a.largura * a.fundo * a.altura); const floorPts = []; for (let i = 0; i < np; i++) if (Math.abs(Q[i * 3 + 1]) < 0.05 && inside(Q[i * 3], Q[i * 3 + 2])) floorPts.push(i); const wc = col(wallPts), fc = col(floorPts);
  return { room: { altura: r2(hasTop ? H : Math.max(H, 2.4)), cantos, aberturas, moveis: moveis.slice(0, 16), ...(wc ? { cor: wc } : {}), ...(fc ? { chao: 'madeira', corChao: fc } : {}) }, place: { R, s, t: [-O[0], -fy * s, -O[1]] }, info: { teto: hasTop, certo: sure, supostas: guess, largura: r2(Math.max(...xs) - Math.min(...xs)), fundo: r2(Math.max(...zs) - Math.min(...zs)) } };
}
// lugar do scan → posição de um ponto no 3D
export const placed = ({ R, s, t }, p) => mul(R, p).map((v, k) => v * s + t[k]);
// a mesma medida, multiplicada (quando se sabe quanto mede uma parede)
export function rescale(fit, k) {
  const m = (v) => r2(v * k), F = fit.room; return { ...fit, room: { ...F, altura: m(F.altura), cantos: F.cantos.map((p) => p.map(m)), aberturas: F.aberturas.map((o) => ({ ...o, a: m(o.a), largura: m(o.largura), base: m(o.base), altura: m(o.altura) })), moveis: F.moveis.map((o) => ({ ...o, x: m(o.x), y: m(o.y), largura: m(o.largura), fundo: m(o.fundo), altura: m(o.altura), ...(o.base ? { base: m(o.base) } : {}) })) }, place: { ...fit.place, s: fit.place.s * k, t: fit.place.t.map((v) => v * k) }, info: { ...fit.info, largura: m(fit.info.largura), fundo: m(fit.info.fundo) } };
}

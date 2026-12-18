// Leitura de imagens de referência (moodboard): paleta, forma de onda, parade RGB, vectorscópio, falsa cor
// e uma leitura em palavras (key, contraste, cor, saturação). Corre tudo no browser: entra uma <img> (ou
// <canvas>), saem números e desenhos em <canvas>. Sem servidor e sem bibliotecas.
// Cores em OKLab (distâncias parecidas com as que o olho vê); a luma é a Y' Rec.709 dos monitores (0–100 IRE).

const LIN = new Float32Array(256);
for (let i = 0; i < 256; i++) { const c = i / 255; LIN[i] = c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }
const dec = (x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4);
const enc = (x) => { x = Math.min(1, Math.max(0, x)); return x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055; };

// pixels de uma imagem, reduzida para o lado maior ter no máximo `max` px
export function pixels(src, max = 256) {
  const w0 = src.naturalWidth || src.videoWidth || src.width, h0 = src.naturalHeight || src.videoHeight || src.height;
  const s = Math.min(1, max / Math.max(w0, h0));
  const w = Math.max(1, Math.round(w0 * s)), h = Math.max(1, Math.round(h0 * s));
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d', { willReadFrequently: true });
  x.imageSmoothingQuality = 'high';
  x.drawImage(src, 0, 0, w, h);
  return x.getImageData(0, 0, w, h);
}

export function oklab(r8, g8, b8) {
  const r = LIN[r8], g = LIN[g8], b = LIN[b8];
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
}
export function labToRgb([L, a, b]) {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3, m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3, s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s].map((v) => Math.round(enc(v) * 255));
}
export const labToHex = (lab) => '#' + labToRgb(lab).map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();
export function hexToLab(hex) { const n = parseInt(String(hex).replace('#', ''), 16); return oklab((n >> 16) & 255, (n >> 8) & 255, n & 255); }
export const dE = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
export const chroma = (lab) => Math.hypot(lab[1], lab[2]);

// aleatório com semente: a mesma imagem dá sempre a mesma paleta
function rng(seed) { let a = seed >>> 0 || 1; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// k-means com pesos (k-means++ no arranque). pts: Float32Array [L,a,b,…]; w: peso de cada ponto para os centros;
// cnt: quanto cada ponto conta para a percentagem (por defeito 1). Devolve [{lab, share}].
function kmeans(pts, w, k, { cnt = null, iters = 12, seed = 1 } = {}) {
  const n = pts.length / 3; if (!n) return [];
  k = Math.min(k, n);
  const r = rng(seed), C = [], D = new Float64Array(n).fill(Infinity);
  const pick = (weights) => { let tot = 0; for (let i = 0; i < n; i++) tot += weights(i); let t = r() * tot; for (let i = 0; i < n; i++) { t -= weights(i); if (t <= 0) return i; } return n - 1; };
  let f = pick((i) => w[i]); C.push([pts[f * 3], pts[f * 3 + 1], pts[f * 3 + 2]]);
  while (C.length < k) {
    const c = C[C.length - 1];
    for (let i = 0; i < n; i++) { const d = (pts[i * 3] - c[0]) ** 2 + (pts[i * 3 + 1] - c[1]) ** 2 + (pts[i * 3 + 2] - c[2]) ** 2; if (d < D[i]) D[i] = d; }
    f = pick((i) => D[i] * w[i]); C.push([pts[f * 3], pts[f * 3 + 1], pts[f * 3 + 2]]);
  }
  const lab = new Int16Array(n);
  for (let it = 0; it < iters; it++) {
    const S = C.map(() => [0, 0, 0, 0]); let moved = 0;
    for (let i = 0; i < n; i++) {
      let best = 0, bd = Infinity;
      for (let j = 0; j < C.length; j++) { const c = C[j]; const d = (pts[i * 3] - c[0]) ** 2 + (pts[i * 3 + 1] - c[1]) ** 2 + (pts[i * 3 + 2] - c[2]) ** 2; if (d < bd) { bd = d; best = j; } }
      if (lab[i] !== best) moved++;
      lab[i] = best; const s = S[best], wi = w[i];
      s[0] += pts[i * 3] * wi; s[1] += pts[i * 3 + 1] * wi; s[2] += pts[i * 3 + 2] * wi; s[3] += wi;
    }
    S.forEach((s, j) => { if (s[3]) C[j] = [s[0] / s[3], s[1] / s[3], s[2] / s[3]]; });
    if (it > 2 && moved < n * 0.002) break;
  }
  const share = new Float64Array(C.length); let tot = 0;
  for (let i = 0; i < n; i++) { const c = cnt ? cnt[i] : 1; share[lab[i]] += c; tot += c; }
  return C.map((lab3, j) => ({ lab: lab3, share: share[j] / (tot || 1) })).filter((c) => c.share > 0);
}

// junta cores quase iguais e tira as que quase não aparecem (menos as de acento: pouca área mas muita cor)
function tidy(list, { join = 0.05, min = 0.012, accentMin = 0.004, max = 7 } = {}) {
  let L = list.map((c) => ({ ...c }));
  for (;;) {
    let bi = -1, bj = -1, bd = join;
    for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { const d = dE(L[i].lab, L[j].lab); if (d < bd) { bd = d; bi = i; bj = j; } }
    if (bi < 0) break;
    const a = L[bi], b = L[bj], s = a.share + b.share;
    L[bi] = { lab: a.lab.map((v, t) => (v * a.share + b.lab[t] * b.share) / s), share: s };
    L.splice(bj, 1);
  }
  L = L.filter((c) => c.share >= min || (chroma(c.lab) > 0.1 && c.share >= accentMin));
  L.sort((a, b) => b.share - a.share);
  L = L.slice(0, max);
  const tot = L.reduce((s, c) => s + c.share, 0) || 1;
  return L.map((c) => ({ hex: labToHex(c.lab), lab: c.lab.map((v) => +v.toFixed(4)), share: c.share / tot, accent: c.share < min }));
}

// paleta de uma imagem (ImageData pequena, ~200 px). As cores vivas puxam mais pelos centros, para os acentos
// (um néon, uma fogueira) não desaparecerem no meio dos tons escuros; a percentagem é a área real.
export function palette(id, k = 8) {
  const { data } = id, n = data.length / 4, pts = new Float32Array(n * 3), w = new Float32Array(n);
  let seed = n;
  for (let i = 0; i < n; i++) {
    const lab = oklab(data[i * 4], data[i * 4 + 1], data[i * 4 + 2]);
    pts[i * 3] = lab[0]; pts[i * 3 + 1] = lab[1]; pts[i * 3 + 2] = lab[2];
    w[i] = 1 + 5 * Math.hypot(lab[1], lab[2]);
    if (i % 97 === 0) seed = (seed * 31 + data[i * 4] + data[i * 4 + 1] * 7) >>> 0;
  }
  return tidy(kmeans(pts, w, k, { seed }));
}

// paleta conjunta de várias imagens (ex.: todas as referências de uma cena): cada imagem pesa o mesmo
export function mergePalettes(pals, k = 5) {
  const all = pals.filter((p) => p?.length); if (!all.length) return [];
  const flat = all.flatMap((p) => p.map((c) => ({ lab: c.lab, w: c.share / all.length })));
  const pts = new Float32Array(flat.length * 3), w = new Float32Array(flat.length), cnt = new Float32Array(flat.length);
  flat.forEach((c, i) => { pts.set(c.lab, i * 3); cnt[i] = c.w; w[i] = c.w * (1 + 3 * chroma(c.lab)); });
  return tidy(kmeans(pts, w, Math.min(k + 2, flat.length), { cnt, seed: flat.length * 7 + 3 }), { join: 0.06, min: 0.03, accentMin: 0.015, max: k });
}

// quão perto anda uma cor (lab) de uma paleta: a menor distância às cores com pelo menos 2% da imagem
export function colorDistance(pal, lab) {
  let best = Infinity;
  for (const c of pal || []) if (c.share >= 0.02 || c.accent) best = Math.min(best, dE(c.lab, lab));
  return best;
}

const luma = (r, g, b) => (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;

// leitura da imagem: exposição, contraste, key, cor dominante da luz, saturação, cortes
export function reading(id) {
  const { data } = id, n = data.length / 4, hist = new Uint32Array(101);
  let sum = 0, clip = 0, crush = 0, wa = 0, wb = 0, ww = 0, cs = 0;
  for (let i = 0; i < n; i++) {
    const r = data[i * 4], g = data[i * 4 + 1], b = data[i * 4 + 2], y = luma(r, g, b);
    hist[Math.round(y * 100)]++; sum += y;
    if (y >= 0.985) clip++; if (y <= 0.025) crush++;
    const lab = oklab(r, g, b), c = Math.hypot(lab[1], lab[2]); cs += c;
    const wt = y * y; wa += lab[1] * wt; wb += lab[2] * wt; ww += wt; // as zonas claras dizem mais sobre a cor da luz
  }
  const pct = (p) => { let acc = 0; const t = p * n; for (let i = 0; i <= 100; i++) { acc += hist[i]; if (acc >= t) return i / 100; } return 1; };
  const p2 = pct(0.02), p50 = pct(0.5), p98 = pct(0.98);
  const stops = Math.log2(Math.max(dec(p98), 1 / 1024) / Math.max(dec(p2), 1 / 1024));
  const a = ww ? wa / ww : 0, b = ww ? wb / ww : 0, sat = cs / n;
  return {
    ire: (sum / n) * 100, p2, p50, p98, stops, clip: clip / n, crush: crush / n, a, b, sat, hist: [...hist],
    key: p50 < 0.22 ? 'low' : p50 > 0.6 && p2 > 0.15 ? 'high' : 'mid',
    contrast: stops >= 6 ? 'alto' : stops <= 3.2 ? 'baixo' : 'médio',
    temp: b > 0.022 ? 'quente' : b < -0.018 ? 'fria' : 'neutra',
    tint: Math.abs(b) < 0.03 && a > 0.025 ? 'magenta' : Math.abs(b) < 0.03 && a < -0.02 ? 'verde' : '',
    satLabel: sat < 0.035 ? 'dessaturada' : sat > 0.085 ? 'saturada' : 'moderada',
  };
}

// etiquetas que a leitura sugere (a pessoa aceita ou não)
export function suggestTags(rd) {
  const t = [];
  if (rd.key === 'low') t.push('Low-key'); if (rd.key === 'high') t.push('High-key');
  if (rd.contrast === 'alto') t.push('Contraste alto'); if (rd.contrast === 'baixo') t.push('Contraste baixo');
  if (rd.temp === 'quente') t.push('Quente'); if (rd.temp === 'fria') t.push('Fria');
  if (rd.satLabel === 'dessaturada') t.push('Dessaturada'); if (rd.satLabel === 'saturada') t.push('Saturada');
  if (rd.crush > 0.28 && rd.p98 > 0.75) t.push('Silhueta');
  return t;
}

// ——— monitores ———
const GRID = 'rgba(255,255,255,.16)', TXT = 'rgba(255,255,255,.55)';
function setup(cv) {
  const dpr = Math.min(2, window.devicePixelRatio || 1), W = Math.max(1, Math.round(cv.clientWidth * dpr)), H = Math.max(1, Math.round(cv.clientHeight * dpr));
  cv.width = W; cv.height = H; const x = cv.getContext('2d'); x.fillStyle = '#0c0c0e'; x.fillRect(0, 0, W, H); return { x, W, H, dpr };
}
function normalize(acc) {
  const nz = []; for (let i = 0; i < acc.length; i += 7) if (acc[i]) nz.push(acc[i]);
  nz.sort((a, b) => a - b); return nz.length ? nz[Math.floor(nz.length * 0.985)] || 1 : 1;
}

// forma de onda: cada coluna da imagem, de baixo (0 IRE) para cima (100 IRE). mode 'luma' ou 'parade' (R, G, B lado a lado)
export function drawWaveform(cv, id, mode = 'luma') {
  const { x, W, H, dpr } = setup(cv), gl = Math.round(24 * dpr), pt = Math.round(6 * dpr), pb = Math.round(6 * dpr);
  const pw = W - gl - Math.round(4 * dpr), ph = H - pt - pb, { data, width, height } = id;
  const ch = mode === 'parade' ? 3 : 1, sw = Math.floor(pw / ch), acc = Array.from({ length: ch }, () => new Float32Array(sw * ph));
  // os valores são de 8 bits e a imagem tem menos colunas que o monitor: um pouco de ruído (±½ nível, ±½ coluna)
  // evita as riscas horizontais e verticais
  let seed = 12345; const jit = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return (seed / 4294967296 - 0.5) / 255; };
  const row = (v) => Math.min(ph - 1, Math.max(0, Math.round((1 - v - jit()) * (ph - 1))));
  for (let yy = 0; yy < height; yy++) for (let xx = 0; xx < width; xx++) {
    const i = (yy * width + xx) * 4, col = Math.min(sw - 1, Math.floor(((xx + 0.5 + jit() * 255) / width) * sw));
    if (ch === 1) acc[0][row(luma(data[i], data[i + 1], data[i + 2])) * sw + col]++;
    else for (let c = 0; c < 3; c++) acc[c][row(data[i + c] / 255) * sw + col]++;
  }
  const img = x.createImageData(sw * ch, ph), cols = ch === 1 ? [[170, 255, 190]] : [[255, 80, 80], [80, 235, 110], [90, 150, 255]];
  acc.forEach((A, c) => {
    const ref = normalize(A);
    for (let p = 0; p < A.length; p++) {
      if (!A[p]) continue; const v = Math.min(1, Math.sqrt(A[p] / ref)), o = ((Math.floor(p / sw)) * sw * ch + c * sw + (p % sw)) * 4;
      img.data[o] = cols[c][0] * v; img.data[o + 1] = cols[c][1] * v; img.data[o + 2] = cols[c][2] * v; img.data[o + 3] = 255;
    }
  });
  const tmp = document.createElement('canvas'); tmp.width = sw * ch; tmp.height = ph; tmp.getContext('2d').putImageData(img, 0, 0);
  x.globalCompositeOperation = 'lighter'; x.drawImage(tmp, gl, pt); x.globalCompositeOperation = 'source-over';
  x.font = `${Math.round(10 * dpr)}px system-ui, sans-serif`; x.textAlign = 'right'; x.textBaseline = 'middle';
  for (let v = 0; v <= 100; v += 10) {
    const y = pt + Math.round((1 - v / 100) * (ph - 1)) + 0.5;
    x.strokeStyle = GRID; x.lineWidth = v % 50 ? 1 : 1.5 * dpr; x.setLineDash(v % 50 ? [3 * dpr, 4 * dpr] : []);
    x.beginPath(); x.moveTo(gl, y); x.lineTo(W - 4 * dpr, y); x.stroke();
    if (v % 50 === 0 || v === 10 || v === 90) { x.fillStyle = TXT; x.fillText(String(v), gl - 5 * dpr, y); }
  }
  x.setLineDash([]);
  if (ch === 3) { x.strokeStyle = 'rgba(255,255,255,.22)'; for (let c = 1; c < 3; c++) { x.beginPath(); x.moveTo(gl + c * sw + 0.5, pt); x.lineTo(gl + c * sw + 0.5, pt + ph); x.stroke(); } }
}

const ycc = (r, g, b) => { const y = 0.2126 * r + 0.7152 * g + 0.0722 * b; return [(b - y) / 1.8556, (r - y) / 1.5748]; };

// vectorscópio: cor (ângulo) e saturação (distância ao centro); cada ponto pinta-se com a cor que tem
export function drawVectorscope(cv, id) {
  const { x, W, H, dpr } = setup(cv), S = Math.min(W, H) - Math.round(12 * dpr), cx = W / 2, cy = H / 2, R = S / 2;
  const N = Math.max(1, Math.round(S)), acc = new Float32Array(N * N), cr = new Float32Array(N * N), cg = new Float32Array(N * N), cb = new Float32Array(N * N), { data } = id;
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i] / 255, g = data[i + 1] / 255, b = data[i + 2] / 255, [u, v] = ycc(r, g, b);
    const px = Math.round(N / 2 + u * (N / 2) / 0.5 * 0.92), py = Math.round(N / 2 - v * (N / 2) / 0.5 * 0.92);
    if (px < 0 || py < 0 || px >= N || py >= N) continue; const p = py * N + px;
    acc[p]++; cr[p] += r; cg[p] += g; cb[p] += b;
  }
  const ref = normalize(acc), img = x.createImageData(N, N);
  for (let p = 0; p < acc.length; p++) {
    if (!acc[p]) continue; const v = Math.min(1, Math.sqrt(acc[p] / ref) * 1.2), n = acc[p];
    let r = cr[p] / n, g = cg[p] / n, b = cb[p] / n; const m = Math.max(r, g, b, 0.001); r = 0.35 + 0.65 * r / m; g = 0.35 + 0.65 * g / m; b = 0.35 + 0.65 * b / m;
    img.data[p * 4] = r * 255 * v; img.data[p * 4 + 1] = g * 255 * v; img.data[p * 4 + 2] = b * 255 * v; img.data[p * 4 + 3] = 255;
  }
  const tmp = document.createElement('canvas'); tmp.width = N; tmp.height = N; tmp.getContext('2d').putImageData(img, 0, 0);
  const ox = cx - N / 2, oy = cy - N / 2;
  x.strokeStyle = GRID; x.lineWidth = dpr;
  x.beginPath(); x.arc(cx, cy, R * 0.92, 0, Math.PI * 2); x.stroke();
  x.beginPath(); x.arc(cx, cy, R * 0.92 * 0.5, 0, Math.PI * 2); x.stroke();
  x.beginPath(); x.moveTo(cx - R, cy); x.lineTo(cx + R, cy); x.moveTo(cx, cy - R); x.lineTo(cx, cy + R); x.stroke();
  const at = (r, g, b) => { const [u, v] = ycc(r, g, b); return [cx + u / 0.5 * R * 0.92, cy - v / 0.5 * R * 0.92]; };
  // linha da pele
  const [sx, sy] = at(0.88, 0.67, 0.55), ang = Math.atan2(sy - cy, sx - cx);
  x.strokeStyle = 'rgba(255,200,170,.35)'; x.setLineDash([4 * dpr, 4 * dpr]); x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(ang) * R * 0.92, cy + Math.sin(ang) * R * 0.92); x.stroke(); x.setLineDash([]);
  x.font = `${Math.round(10 * dpr)}px system-ui, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillStyle = 'rgba(255,200,170,.6)'; x.fillText('pele', cx + Math.cos(ang) * R * 0.6, cy + Math.sin(ang) * R * 0.6 - 9 * dpr);
  [['R', 0.75, 0, 0], ['Mg', 0.75, 0, 0.75], ['B', 0, 0, 0.75], ['Cy', 0, 0.75, 0.75], ['G', 0, 0.75, 0], ['Yl', 0.75, 0.75, 0]].forEach(([t, r, g, b]) => {
    const [px, py] = at(r, g, b), s = 7 * dpr;
    x.strokeStyle = 'rgba(255,255,255,.35)'; x.strokeRect(px - s / 2, py - s / 2, s, s);
    x.fillStyle = TXT; const dx = px - cx, dy = py - cy, d = Math.hypot(dx, dy) || 1; x.fillText(t, px + dx / d * 13 * dpr, py + dy / d * 13 * dpr);
  });
  x.globalCompositeOperation = 'lighter'; x.drawImage(tmp, ox, oy); x.globalCompositeOperation = 'source-over';
}

// falsa cor (escala tipo ARRI): só as faixas que importam ganham cor, o resto fica em cinzento
export const FALSE_COLOR = [
  { from: 0, to: 2.5, rgb: [128, 40, 200], label: 'Preto cortado', range: '0–2,5' },
  { from: 2.5, to: 4, rgb: [40, 90, 255], label: 'Quase preto', range: '2,5–4' },
  { from: 38, to: 42, rgb: [30, 200, 80], label: 'Cinzento 18%', range: '38–42' },
  { from: 52, to: 56, rgb: [255, 120, 190], label: 'Pele (+1 stop)', range: '52–56' },
  { from: 97, to: 99, rgb: [255, 230, 40], label: 'Quase branco', range: '97–99' },
  { from: 99, to: 101, rgb: [240, 40, 40], label: 'Branco cortado', range: '99–100' },
];
const FC_LUT = (() => {
  const L = new Uint8ClampedArray(256 * 4);
  for (let i = 0; i < 256; i++) {
    const ire = (i / 255) * 100, band = FALSE_COLOR.find((b) => ire >= b.from && ire < b.to);
    const g = Math.round(i * 0.82 + 10), c = band ? band.rgb : [g, g, g];
    L.set([c[0], c[1], c[2], 255], i * 4);
  }
  return L;
})();
export function falseColor(id) {
  const out = new ImageData(id.width, id.height), s = id.data, d = out.data;
  for (let i = 0; i < s.length; i += 4) { const y = Math.round(luma(s[i], s[i + 1], s[i + 2]) * 255) * 4; d[i] = FC_LUT[y]; d[i + 1] = FC_LUT[y + 1]; d[i + 2] = FC_LUT[y + 2]; d[i + 3] = 255; }
  return out;
}

// fotómetro de ponto: IRE médio num quadrado de (2r+1)² px à volta de (x, y)
export function spot(id, x, y, r = 2) {
  const { data, width, height } = id; let s = 0, n = 0, R = 0, G = 0, B = 0;
  for (let yy = Math.max(0, y - r); yy <= Math.min(height - 1, y + r); yy++) for (let xx = Math.max(0, x - r); xx <= Math.min(width - 1, x + r); xx++) {
    const i = (yy * width + xx) * 4; s += luma(data[i], data[i + 1], data[i + 2]); R += data[i]; G += data[i + 1]; B += data[i + 2]; n++;
  }
  if (!n) return null;
  const ire = (s / n) * 100, rgb = [R / n, G / n, B / n].map(Math.round);
  // diferença em stops para o cinzento 18% (≈ 41 IRE no ecrã), em luz linear
  const stops = Math.log2(Math.max(dec(s / n), 1 / 4096) / dec(0.41));
  return { ire, stops, hex: '#' + rgb.map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase() };
}

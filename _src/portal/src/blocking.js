// Blocking no mapa de luz: marcas de movimento (pessoas e câmaras), a posição de cada coisa num instante da
// animação, e a "vista da câmara" — o que uma câmara do mapa vê, desenhado em perspetiva a partir da planta
// (pessoas como silhuetas, décor como caixas, luzes e outras câmaras que entram no plano), com o enquadramento
// estimado (plano geral… grande plano) para a shotlist.
// Unidades em metros. Planta: x para a direita, y para baixo; a rotação (graus) é para onde a coisa aponta.

import { setZ, setCol } from './setgeo.js';
const rad = (d) => (d * Math.PI) / 180;
const PERSON_H = 1.75;

// ---------- movimento ----------
const pathOf = (it) => [{ x: it.x, y: it.y }, ...(it.path || [])];
export const pathLen = (it) => { const p = pathOf(it); let s = 0; for (let i = 1; i < p.length; i++) s += Math.hypot(p[i].x - p[i - 1].x, p[i].y - p[i - 1].y); return s; };
// onde está uma coisa no instante t (0 = começo, 1 = fim): todas as marcas acontecem ao mesmo tempo, do início ao fim
export function posAt(it, t) {
  if (!it.path?.length || t <= 0) return it;
  const p = pathOf(it), L = pathLen(it); if (!L) return it;
  let want = Math.min(1, t) * L;
  for (let i = 1; i < p.length; i++) {
    const a = p[i - 1], b = p[i], seg = Math.hypot(b.x - a.x, b.y - a.y);
    if (want <= seg || i === p.length - 1) {
      const k = seg ? Math.min(1, want / seg) : 1;
      const out = { ...it, x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k };
      // as pessoas viram-se para onde andam; as câmaras mantêm a direção (travelling)
      if (it.kind === 'person' && seg) out.rot = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
      return out;
    }
    want -= seg;
  }
  return it;
}

// ---------- tempo: quem anda quando ----------
// Cada coisa com marcas anda à sua velocidade (m/s). Começa no início, ao mesmo tempo que outra ("start") ou depois
// de outra acabar ("end"), mais uma espera em segundos. it.after = { id, how }, it.wait, it.speed.
export const SPEED = { person: { slow: 0.7, normal: 1.2, fast: 2.2 }, camera: { slow: 0.5, normal: 0.9, fast: 1.6 } };
export const SPEED_LABEL = { slow: 'Devagar', normal: 'Normal', fast: 'Depressa' };
const durOf = (it) => Math.max(0.3, pathLen(it) / (SPEED[it.kind === 'camera' ? 'camera' : 'person'][it.speed] || SPEED[it.kind === 'camera' ? 'camera' : 'person'].normal));
export function schedule(items) {
  const movers = items.filter((it) => it.path?.length), map = new Map();
  const resolve = (it, seen) => {
    if (map.has(it.id)) return map.get(it.id);
    const dur = durOf(it);
    if (seen.has(it.id)) return { start: 0, dur, end: dur }; // voltas sem fim (A depois de B depois de A): começa no início
    seen.add(it.id);
    const ref = it.after?.id && movers.find((m) => m.id === it.after.id);
    let base = 0; if (ref) { const r = resolve(ref, seen); base = it.after.how === 'start' ? r.start : r.end; }
    const start = base + Math.max(0, +it.wait || 0), out = { start, dur, end: start + dur };
    map.set(it.id, out); return out;
  };
  movers.forEach((m) => resolve(m, new Set()));
  return { map, total: Math.max(0, ...[...map.values()].map((v) => v.end)) };
}
// tudo no segundo T: quem anda está no sítio certo do caminho; as câmaras que seguem alguém rodam para essa pessoa
export function stateAt(items, T, sch = schedule(items)) {
  const out = items.map((it) => { const s = sch.map.get(it.id); if (!s || T <= s.start) return it; return posAt(it, T >= s.end ? 1 : (T - s.start) / s.dur); });
  return out.map((it) => {
    if (it.kind !== 'camera' || !it.aim) return it;
    const tg = out.find((x) => x.id === it.aim); if (!tg || (tg.x === it.x && tg.y === it.y)) return it;
    return { ...it, rot: (Math.atan2(tg.y - it.y, tg.x - it.x) * 180) / Math.PI };
  });
}

// ---------- câmara ----------
// sensor e objetiva: largura do sensor (mm), compressão anamórfica e proporção do plano
export function lensInfo(cam, G, sensors = {}) {
  const body = G(cam.gear_id), lens = G(cam.lens_id);
  const sw = +body?.specs?.sensor_w || sensors[cam.sensor] || 24.89, sq = +lens?.specs?.squeeze || 1, f = +cam.focal || 35;
  const aspect = sq > 1 ? 2.39 : 16 / 9;
  const th = (sw * sq) / (2 * f); // tan(metade do campo horizontal)
  return { sw, sq, f, aspect, th, tv: th / aspect, hfov: (2 * Math.atan(th) * 180) / Math.PI };
}
function camera(cam, li) {
  const r = rad(cam.rot || 0), t = rad(+cam.tilt || 0);
  return { cx: cam.x, cy: cam.y, hc: cam.height == null || cam.height === '' ? 1.5 : +cam.height, fx: Math.cos(r), fy: Math.sin(r), rx: -Math.sin(r), ry: Math.cos(r), ct: Math.cos(t), st: Math.sin(t), ...li };
}
// ponto do mundo → espaço da câmara: lat (direita), up (cima), d (profundidade)
const toCam = (C, x, y, z) => {
  const dx = x - C.cx, dy = y - C.cy, dz = z - C.hc, depth = dx * C.fx + dy * C.fy, lat = dx * C.rx + dy * C.ry;
  return { lat, d: depth * C.ct + dz * C.st, up: -depth * C.st + dz * C.ct };
};
const NEAR = 0.15;
const proj = (C, W, H, q) => ({ x: W / 2 + (q.lat / q.d / C.th) * (W / 2), y: H / 2 - (q.up / q.d / C.tv) * (H / 2) });
// polígono (no espaço da câmara) cortado pelo plano da frente (Sutherland–Hodgman)
function clipNear(poly) {
  const out = [];
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length], ina = a.d >= NEAR, inb = b.d >= NEAR;
    if (ina) out.push(a);
    if (ina !== inb) { const k = (NEAR - a.d) / (b.d - a.d); out.push({ lat: a.lat + (b.lat - a.lat) * k, up: a.up + (b.up - a.up) * k, d: NEAR }); }
  }
  return out;
}
const pts = (arr) => arr.map((q) => `${q.x.toFixed(1)},${q.y.toFixed(1)}`).join(' ');
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// enquadramento de uma pessoa: até onde o fundo do plano corta o corpo
// (it.ph = altura da pessoa em metros, quando se sabe; os limites escalam com ela)
function framingOf(C, W, H, person) {
  const PH = person.ph || PERSON_H, k = PH / PERSON_H;
  const yAt = (z) => proj(C, W, H, toCam(C, person.x, person.y, z)).y;
  const top = yAt(PH + 0.03), foot = yAt(0);
  let cut = 0;
  if (foot > H) { let lo = 0, hi = PH; for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; if (yAt(m) > H) lo = m; else hi = m; } cut = hi / k; }
  const frac = (foot - top) / H;
  if (cut <= 0.05) return frac < 0.3 ? 'Plano geral' : 'Plano de conjunto';
  if (cut < 0.75) return 'Plano americano';
  if (cut < 1.08) return 'Plano médio';
  if (cut < 1.36) return 'Plano próximo';
  if (cut < 1.55 || top >= 0) return 'Grande plano';
  return 'Muito grande plano';
}

// o que a câmara vê. items já na posição do instante (posAt). labels: { id → 'L1' }.
export function camView(cam, items, { G, sensors, labels = {}, W = 380, srcs = null } = {}) {
  const li = lensInfo(cam, G, sensors), C = camera(cam, li), H = Math.round(W / li.aspect);
  const objs = []; // { d, svg }
  // chão: grelha de 1 m à volta da câmara
  const grid = [];
  const R = 14, x0 = Math.floor(C.cx - R), x1 = Math.ceil(C.cx + R), y0 = Math.floor(C.cy - R), y1 = Math.ceil(C.cy + R);
  const line = (ax, ay, bx, by) => {
    let a = toCam(C, ax, ay, 0), b = toCam(C, bx, by, 0);
    if (a.d < NEAR && b.d < NEAR) return;
    if (a.d < NEAR) { const k = (NEAR - a.d) / (b.d - a.d); a = { lat: a.lat + (b.lat - a.lat) * k, up: a.up + (b.up - a.up) * k, d: NEAR }; }
    if (b.d < NEAR) { const k = (NEAR - b.d) / (a.d - b.d); b = { lat: b.lat + (a.lat - b.lat) * k, up: b.up + (a.up - b.up) * k, d: NEAR }; }
    const p = proj(C, W, H, a), q = proj(C, W, H, b);
    grid.push(`<line x1="${p.x.toFixed(1)}" y1="${p.y.toFixed(1)}" x2="${q.x.toFixed(1)}" y2="${q.y.toFixed(1)}"/>`);
  };
  for (let x = x0; x <= x1; x++) line(x, y0, x, y1);
  for (let y = y0; y <= y1; y++) line(x0, y, x1, y);
  // horizonte (à altura da câmara, ao infinito)
  const hy = H / 2 + (Math.tan(rad(+cam.tilt || 0)) / C.tv) * (H / 2);
  const camPos = { x: C.cx, y: C.cy, z: C.hc };

  // décor: caixas (só as faces viradas para a câmara)
  for (const it of items) {
    if (it.kind !== 'set') continue;
    if (it.piece === 'vao') continue;
    const w = +it.w || 1, dpt = +it.h || 0.2, [z0, z1] = setZ(it), r = rad(it.rot || 0), c = Math.cos(r), s = Math.sin(r);
    const corner = (u, v) => ({ x: it.x + u * c - v * s, y: it.y + u * s + v * c });
    const base = [corner(-w / 2, -dpt / 2), corner(w / 2, -dpt / 2), corner(w / 2, dpt / 2), corner(-w / 2, dpt / 2)];
    const faces = [];
    for (let i = 0; i < 4; i++) {
      const a = base[i], b = base[(i + 1) % 4], mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      const nx = (b.y - a.y), ny = -(b.x - a.x); // normal para fora (cantos em sentido horário no ecrã)
      const vis = nx * (camPos.x - mx) + ny * (camPos.y - my) > 0;
      if (vis) faces.push({ poly: [[a.x, a.y, z0], [b.x, b.y, z0], [b.x, b.y, z1], [a.x, a.y, z1]], shade: 0.75 + 0.25 * Math.abs(nx / (Math.hypot(nx, ny) || 1)) });
    }
    if (C.hc > z1) faces.push({ poly: base.map((q) => [q.x, q.y, z1]), shade: 1.15 });
    const glass = it.piece === 'janela', door = it.piece === 'porta';
    const hex = setCol(it); const col = hex && !glass ? [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) : glass ? [120, 165, 235] : door ? [92, 80, 70] : it.piece === 'parede' ? [74, 74, 86] : [88, 86, 104];
    const svg = faces.map((f) => {
      const cp = clipNear(f.poly.map(([x, y, z]) => toCam(C, x, y, z))); if (cp.length < 3) return '';
      const [r1, g1, b1] = col.map((v) => Math.min(255, Math.round(v * f.shade)));
      return `<polygon points="${pts(cp.map((q) => proj(C, W, H, q)))}" fill="rgb(${r1},${g1},${b1})" fill-opacity="${glass ? 0.55 : 1}" stroke="rgba(0,0,0,.35)" stroke-width="0.6"/>`;
    }).join('');
    const dc = toCam(C, it.x, it.y, (z0 + z1) / 2).d;
    if (svg) objs.push({ d: dc, svg });
  }

  // pessoas: silhuetas sempre de frente para a câmara
  const BODY = [[-0.14, 0], [-0.17, 0.92], [-0.23, 1.42], [-0.06, 1.52], [0.06, 1.52], [0.23, 1.42], [0.17, 0.92], [0.14, 0]];
  const inFrame = [], seen = [];
  for (const it of items) {
    if (it.kind !== 'person') continue;
    const kh = (it.ph || PERSON_H) / PERSON_H, kw = 0.6 + 0.4 * kh; // altura da pessoa (crianças mais estreitas)
    const q0 = toCam(C, it.x, it.y, PERSON_H * kh * 0.6); if (q0.d < NEAR + 0.2) continue;
    const at = (o, z) => { const q = toCam(C, it.x + o * kw * C.rx, it.y + o * kw * C.ry, z * kh); return q.d < NEAR ? null : proj(C, W, H, q); };
    const body = BODY.map(([o, z]) => at(o, z)); if (body.some((q) => !q)) continue;
    const hc = at(0, 1.64), hr = at(0.11, 1.64), ht = at(0, 1.77); if (!hc || !hr || !ht) continue;
    const rx = Math.abs(hr.x - hc.x), ry = Math.abs(ht.y - hc.y);
    const minX = Math.min(...body.map((q) => q.x)), maxX = Math.max(...body.map((q) => q.x));
    const vis = maxX > 0 && minX < W && body[0].y > 0 && ht.y < H;
    const fog = Math.max(0.55, 1 - q0.d / 30);
    const name = it.name || 'Pessoa';
    if (vis) { inFrame.push(name); seen.push({ it, cx: Math.abs(hc.x - W / 2), d: q0.d }); }
    objs.push({ d: q0.d, svg: `<g opacity="${fog.toFixed(2)}"><polygon points="${pts(body)}" fill="#E5579B" stroke="#7a1f4d" stroke-width="0.8"/><ellipse cx="${hc.x.toFixed(1)}" cy="${hc.y.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="#E5579B" stroke="#7a1f4d" stroke-width="0.8"/>${ry > 4 ? `<text x="${hc.x.toFixed(1)}" y="${(ht.y - 4).toFixed(1)}" text-anchor="middle" font-size="${Math.max(9, Math.min(14, ry * 0.9)).toFixed(0)}" fill="#fff" font-weight="600" font-family="Archivo, sans-serif">${esc(name)}</text>` : ''}</g>` });
  }

  // luzes e outras câmaras que entram no plano
  const lights = [], lightIds = [], cams = [];
  for (const it of items) {
    if ((it.kind !== 'light' && it.kind !== 'camera' && it.kind !== 'stand') || it.id === cam.id) continue;
    const z = it.height == null || it.height === '' ? (it.kind === 'camera' ? 1.5 : 2.2) : +it.height;
    const q = toCam(C, it.x, it.y, z); if (q.d < NEAR + 0.1) continue;
    const s = proj(C, W, H, q); const inside = s.x > -6 && s.x < W + 6 && s.y > -6 && s.y < H + 6;
    if (!inside || it.kind === 'stand') continue;
    const lab = labels[it.id] || (it.kind === 'light' ? 'Luz' : 'Câmara');
    const size = Math.max(3, Math.min(16, 40 / q.d));
    if (it.kind === 'light') { lights.push(lab); lightIds.push(it.id); } else cams.push(lab);
    // a fonte com o tamanho real (softbox, lanterna, painel…) quando se sabe (srcs: fotometria do mapa)
    const sh = srcs?.[it.id]?.shape, ppm = (W / 2) / (C.th * q.d);
    const face = sh && sh.w * ppm > 3 ? (sh.circ || sh.sphere ? `<circle cx="${s.x.toFixed(1)}" cy="${s.y.toFixed(1)}" r="${Math.max(2, (sh.w / 2) * ppm).toFixed(1)}" fill="#fff6d8" stroke="rgba(0,0,0,.5)" stroke-width="0.8"/>` : `<rect x="${(s.x - (sh.w / 2) * ppm).toFixed(1)}" y="${(s.y - (sh.h / 2) * ppm).toFixed(1)}" width="${(sh.w * ppm).toFixed(1)}" height="${(sh.h * ppm).toFixed(1)}" fill="#fff6d8" stroke="rgba(0,0,0,.5)" stroke-width="0.8"/>`) : `<circle cx="${s.x.toFixed(1)}" cy="${s.y.toFixed(1)}" r="${(size * 0.6).toFixed(1)}" fill="#fff6d8"/>`;
    const glow = Math.max(size * 2.2, sh ? (sh.w / 2) * ppm * 1.6 : 0);
    objs.push({ d: q.d, svg: it.kind === 'light'
      ? `<circle cx="${s.x.toFixed(1)}" cy="${s.y.toFixed(1)}" r="${glow.toFixed(1)}" fill="url(#cvglow)"/>${face}<text x="${s.x.toFixed(1)}" y="${(s.y - size - 4).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#FFD27A" font-family="Archivo, sans-serif">${esc(lab)}</text>`
      : `<rect x="${(s.x - size).toFixed(1)}" y="${(s.y - size * 0.6).toFixed(1)}" width="${(size * 2).toFixed(1)}" height="${(size * 1.2).toFixed(1)}" rx="2" fill="#1E2AD4" stroke="#fff" stroke-width="0.8"/><text x="${s.x.toFixed(1)}" y="${(s.y - size - 4).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#9DB0FF" font-family="Archivo, sans-serif">${esc(lab)}</text>` });
  }
  objs.sort((a, b) => b.d - a.d);

  // enquadramento: a pessoa mais perto do centro do plano
  seen.sort((a, b) => a.cx - b.cx || a.d - b.d);
  const subject = seen[0]?.it || null;
  const framing = subject ? framingOf(C, W, H, subject) : '';
  const sky = Math.max(0, Math.min(H, hy));
  const svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vista da câmara">
    <defs><linearGradient id="cvsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d0f17"/><stop offset="1" stop-color="#1b1e2b"/></linearGradient>
    <radialGradient id="cvglow"><stop offset="0" stop-color="#FFE7A8" stop-opacity=".9"/><stop offset="1" stop-color="#FFB547" stop-opacity="0"/></radialGradient></defs>
    <rect width="${W}" height="${sky.toFixed(1)}" fill="url(#cvsky)"/><rect y="${sky.toFixed(1)}" width="${W}" height="${(H - sky).toFixed(1)}" fill="#24242e"/>
    <g stroke="rgba(255,255,255,.07)" stroke-width="0.8">${grid.join('')}</g>
    ${hy > 0 && hy < H ? `<line x1="0" y1="${hy.toFixed(1)}" x2="${W}" y2="${hy.toFixed(1)}" stroke="rgba(255,255,255,.18)" stroke-width="0.8" stroke-dasharray="4 4"/>` : ''}
    ${objs.map((o) => o.svg).join('')}
    <g stroke="rgba(255,255,255,.22)" stroke-width="0.6" fill="none"><line x1="${W / 3}" y1="0" x2="${W / 3}" y2="${H}"/><line x1="${(2 * W) / 3}" y1="0" x2="${(2 * W) / 3}" y2="${H}"/><line x1="0" y1="${H / 3}" x2="${W}" y2="${H / 3}"/><line x1="0" y1="${(2 * H) / 3}" x2="${W}" y2="${(2 * H) / 3}"/></g>
  </svg>`;
  return { svg, W, H, framing, subject: subject?.name || '', subjectId: subject?.id || null, inFrame, lights, lightIds, cams, li };
}

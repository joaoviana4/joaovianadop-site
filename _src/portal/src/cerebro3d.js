// O cérebro em 3D: uma nuvem de pixels que roda devagar. Cada pixel de cor é uma mensagem; as mensagens
// de uma conversa ficam juntas, e as conversas do mesmo projeto ocupam a mesma região do cérebro.
// Feito para ser leve: WebGL sem bibliotecas (a placa gráfica desenha tudo de uma vez), as posições
// calculam-se uma só vez, e cada imagem só muda a rotação. ~30 imagens por segundo a rodar sozinho,
// parado com o separador escondido, sem rotação automática se o sistema pedir menos movimento.
// Sem WebGL, desenha o mesmo em Canvas 2D (mais simples).

const TAU = Math.PI * 2;
const REDUCED = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const SPIN = 0.075; // rad/s: uma volta em ~85 s
const TILT = 0.2; // visto um pouco de cima
const CAM = 3.4; // distância da câmara (perspetiva leve)

// números pseudo-aleatórios com semente: o cérebro fica sempre igual de visita para visita
function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

// índice na curva de Hilbert 3D (Skilling): pontos seguidos na curva estão perto no espaço,
// por isso um troço da curva é uma região compacta da superfície do cérebro
function hilbert3(x, y, z, bits) {
  const X = [x, y, z];
  const M = 1 << (bits - 1);
  for (let Q = M; Q > 1; Q >>= 1) {
    const P = Q - 1;
    for (let i = 0; i < 3; i++) {
      if (X[i] & Q) X[0] ^= P;
      else { const t = (X[0] ^ X[i]) & P; X[0] ^= t; X[i] ^= t; }
    }
  }
  for (let i = 1; i < 3; i++) X[i] ^= X[i - 1];
  let t = 0;
  for (let Q = M; Q > 1; Q >>= 1) if (X[2] & Q) t ^= Q - 1;
  for (let i = 0; i < 3; i++) X[i] ^= t;
  let h = 0;
  for (let b = bits - 1; b >= 0; b--) for (let i = 0; i < 3; i++) h = h * 2 + ((X[i] >> b) & 1);
  return h;
}

// ---------- forma ----------
// x: esquerda-direita (dois hemisférios), y: para cima, z: frente (+) e trás (−)
const HEMI = { cx: 0.3, rx: 0.48, ry: 0.56, rz: 0.86 }; // cada hemisfério passa o meio e é achatado lá (parede plana)
function sulcus(ux, uy, uz) {
  // dobras do córtex: perto de 0 = sulco (mais fundo e mais escuro)
  return Math.sin(8.3 * uz + 2.3 * Math.sin(5.7 * uy + 1.1) + 1.7 * ux) * Math.cos(7.1 * uy + 2.1 * Math.sin(5.3 * uz + 2.0 * ux)) + 0.35 * Math.sin(13 * ux + 9 * uz + 4 * uy);
}
// pontos na superfície de um hemisfério (densidade uniforme: rejeição pelo fator de área do elipsoide)
function cortex(n, side, rand) {
  const out = [];
  const { cx, rx, ry, rz } = HEMI;
  const fmax = Math.max(ry * rz, rx * rz, rx * ry);
  let guard = 0;
  while (out.length < n && guard++ < n * 40) {
    // direção ao acaso na esfera
    const u = rand() * 2 - 1, th = rand() * TAU, s = Math.sqrt(1 - u * u);
    const nx = s * Math.cos(th), ny = u, nz = s * Math.sin(th);
    const f = Math.hypot(nx * ry * rz, ny * rx * rz, nz * rx * ry);
    if (rand() * fmax > f) continue;
    let g = sulcus(nx, ny, nz);
    const fold = 1 + 0.08 * (Math.min(1, Math.abs(g) * 1.6) - 0.6); // sulcos para dentro, giros para fora
    let x = nx * rx * fold, y = ny * ry * fold, z = nz * rz * fold;
    // mais estreito e mais baixo à frente, base achatada
    x *= 1 - 0.1 * (z / rz); y *= 1 - 0.07 * (z / rz);
    const floor = -0.26 + 0.1 * Math.max(0, -z / rz - 0.2); // atrás a base sobe: o cerebelo fica por baixo
    if (y < floor) y = floor + (y - floor) * 0.4;
    // lobo temporal: desce de lado, a meio e à frente
    if (ny < -0.05 && Math.abs(nx) > 0.25) y -= 0.13 * Math.exp(-(((z - 0.12) / 0.34) ** 2)) * Math.min(1, (-ny - 0.05) * 2.5);
    x = side * cx + x;
    // parede do meio (entre os hemisférios): plana e com poucos pontos (quase não se vê)
    if (side * x < 0.03) { if (rand() < 0.8) continue; x = side * (0.03 + rand() * 0.01); g = 0.5; }
    out.push({ x, y, z, g });
  }
  return out;
}
function cerebellum(n, rand) {
  const out = [];
  for (let i = 0; i < n; i++) {
    const u = rand() * 2 - 1, th = rand() * TAU, s = Math.sqrt(1 - u * u);
    const nx = s * Math.cos(th), ny = u, nz = s * Math.sin(th);
    if (ny > 0.55 || nz > 0.6) { i--; continue; } // a parte de cima e da frente ficam escondidas pelo córtex
    const y = -0.42 + ny * 0.17;
    const fol = 1 + 0.05 * Math.sin(y * 110); // folhas finas, na horizontal
    out.push({ x: nx * 0.46 * fol, y, z: -0.5 + nz * 0.27 * fol, a: Math.sin(y * 110) > 0 ? 1 : 0.35 });
  }
  return out;
}
function stem(n, rand) {
  const out = [];
  for (let i = 0; i < n; i++) {
    const h = rand(), th = rand() * TAU, r = 0.1 - h * 0.025;
    const y = -0.3 - h * 0.6;
    out.push({ x: Math.cos(th) * r, y, z: -0.2 - h * 0.1 + Math.sin(th) * r * 0.85, a: 0.7 });
  }
  return out;
}

// ---------- cores ----------
const hexRgb = (h) => { const n = parseInt(String(h).replace('#', ''), 16); return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]; };
const DECO = [0.62, 0.66, 0.86];

// ---------- o cérebro ----------
export function createBrain(canvas, { onHover = () => {}, onClick = () => {} } = {}) {
  const mobile = Math.min(screen.width, screen.height) < 700;
  const BUDGET = mobile ? 7000 : 13000; // pixels de mensagens no máximo (se houver mais, cada um vale várias)
  let W = 0, H = 0, DPR = 1;
  let yaw = -Math.PI / 2 + 0.5, tilt = TILT, zoom = 1, vYaw = 0, vTilt = 0;
  let inset = 0, insetNow = 0;
  let lastInput = -1e9, last = 0, raf = 0, dirty = true, t0 = performance.now();
  // dados
  let N = 0, ND = 0; // pontos todos; os primeiros ND são mensagens
  let pos = new Float32Array(0), col = new Float32Array(0), kind = new Float32Array(0), state = new Float32Array(0);
  let ranges = []; // por conversa: { c, start, n }
  let owner = new Int32Array(0); // ponto → conversa
  let filtering = false, hoverIdx = -1, MK = 0; // MK: primeiro ponto-marcador (um por conversa)
  let aim = null; // para onde rodar, para pôr a conversa aberta à frente

  // ---------- WebGL ----------
  let gl = null, prog, buf = {}, loc = {};
  const g2 = { ctx: null };
  try { gl = canvas.getContext('webgl', { antialias: false, alpha: true, premultipliedAlpha: true, powerPreference: 'low-power' }); } catch { gl = null; }
  const VS = `
    attribute vec3 p; attribute vec3 c; attribute vec2 k; attribute float s;
    uniform mat3 R; uniform vec2 sc; uniform vec2 off; uniform float cam, px, t, filt, tw;
    varying vec4 vc; varying float vg, vcore, vring;
    void main() {
      vec3 q = R * p;
      float w = cam / (cam - q.z);
      gl_Position = vec4(q.x * w * sc.x + off.x, q.y * w * sc.y + off.y, 0.0, 1.0);
      float d = clamp(q.z * 0.62 + 0.5, 0.0, 1.0);
      float size, a; vec3 cc = c; vg = 0.0; vcore = 0.5; vring = 0.0;
      if (k.x < 0.5) {
        // pixels decorativos (a forma do cérebro)
        a = mix(0.08, 0.52, d * d) * k.y * (1.0 - 0.4 * filt) * (1.0 - tw * 0.3 * (0.5 + 0.5 * sin(t * 0.8 + k.y * 40.0)));
        size = floor(px * (0.75 + 0.45 * d) * w + 0.5);
      } else if (k.x < 1.5) {
        // pixels de mensagens: nunca crescem nem brilham; ao pesquisar ou abrir, os outros apagam-se
        a = mix(0.16, 1.0, d * d);
        size = floor(px * (0.85 + 0.6 * d) * w + 0.5);
        if (filt > 0.5) {
          if (s > 1.5) a = max(a, 0.6);
          else if (s > 0.5) a *= 0.35;
          else { a *= 0.14; cc = mix(c, vec3(0.6), 0.65); }
        } else if (s > 1.5) a = max(a, 0.9);
      } else {
        // um ponto por conversa: só aparece quando bate com a pesquisa, está aberta ou com o rato por cima
        if (s < 0.5) { gl_Position = vec4(2.0, 2.0, 0.0, 1.0); gl_PointSize = 1.0; vc = vec4(0.0); return; }
        bool on = s > 1.5; // 2: com o rato por cima; 3: a conversa aberta (com anel)
        float core = max(2.0, floor(px * (on ? 3.0 : 2.1) * w + 0.5));
        size = min(64.0, floor(core / (on ? 0.2 : 0.34) + 0.5));
        vcore = core / (2.0 * size);
        a = on ? 1.0 : mix(0.5, 1.0, d);
        cc = mix(c, vec3(1.0), on ? 0.5 : 0.3);
        vg = on ? 0.8 : 0.5;
        if (s > 2.5) vring = 0.4 + tw * 0.05 * sin(t * 3.0);
      }
      gl_PointSize = max(1.0, size);
      vc = vec4(cc * a, a);
    }`;
  const FS = `
    precision mediump float;
    varying vec4 vc; varying float vg, vcore, vring;
    void main() {
      if (vg > 0.0) {
        vec2 pc = gl_PointCoord - 0.5; vec2 d = abs(pc);
        if (max(d.x, d.y) < vcore) { gl_FragColor = vc; return; }
        float r = length(pc);
        float h = 1.0 - smoothstep(0.0, 0.5, r);
        float ring = vring > 0.0 ? (1.0 - smoothstep(0.0, 0.04, abs(r - vring))) * 0.9 : 0.0;
        gl_FragColor = vc * max(h * h * vg, ring);
        return;
      }
      gl_FragColor = vc;
    }`;
  function initGL() {
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
    prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
    gl.useProgram(prog);
    for (const a of ['p', 'c', 'k', 's']) loc[a] = gl.getAttribLocation(prog, a);
    for (const u of ['R', 'sc', 'off', 'cam', 'px', 't', 'filt', 'tw']) loc[u] = gl.getUniformLocation(prog, u);
    for (const a of ['p', 'c', 'k', 's']) buf[a] = gl.createBuffer();
    gl.disable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); // somar a luz: sem ordenar por profundidade
    gl.clearColor(0, 0, 0, 0);
    upload();
  }
  function upload() {
    if (!gl || !prog) return;
    const put = (a, data, size, usage) => { gl.bindBuffer(gl.ARRAY_BUFFER, buf[a]); gl.bufferData(gl.ARRAY_BUFFER, data, usage); gl.enableVertexAttribArray(loc[a]); gl.vertexAttribPointer(loc[a], size, gl.FLOAT, false, 0, 0); };
    put('p', pos, 3, gl.STATIC_DRAW); put('c', col, 3, gl.STATIC_DRAW); put('k', kind, 2, gl.STATIC_DRAW); put('s', state, 1, gl.DYNAMIC_DRAW);
  }
  function uploadState() {
    if (!gl || !prog) return;
    gl.bindBuffer(gl.ARRAY_BUFFER, buf.s); gl.bufferSubData(gl.ARRAY_BUFFER, 0, state);
  }
  if (gl) {
    try { initGL(); } catch (e) { console.warn('cérebro: sem WebGL', e); gl = null; }
    canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); prog = null; });
    canvas.addEventListener('webglcontextrestored', () => { try { initGL(); dirty = true; } catch { /* fica sem desenho */ } });
  }
  if (!gl) g2.ctx = canvas.getContext('2d');

  // ---------- geometria e lugar de cada conversa ----------
  function setData(convs, colorOf) {
    const rand = rng(20261219);
    // pixels por conversa: um por mensagem (no mínimo 3, para se ver)
    const want = convs.map((c) => Math.max(3, Math.min(600, c.n_mensagens || 0)));
    const total = want.reduce((s, n) => s + n, 0);
    const f = total > BUDGET ? BUDGET / total : 1;
    const ks = want.map((n) => Math.max(2, Math.round(n * f)));
    ND = ks.reduce((s, n) => s + n, 0);
    // córtex: espaço para todos, mais folga entre conversas e entre projetos
    const M = Math.max(Math.ceil(ND * 1.5), mobile ? 7000 : 11000);
    const pts = [...cortex(Math.ceil(M / 2), -1, rand), ...cortex(Math.ceil(M / 2), 1, rand)];
    // ordenar pela curva de Hilbert: troços seguidos = regiões compactas
    const B = 6, Q = (1 << B) - 1, cell = (v, a, b) => Math.max(0, Math.min(Q, Math.round(((v - a) / (b - a)) * Q)));
    // a curva começa em cima (y invertido): os primeiros projetos, os maiores, ficam na parte que mais se vê
    for (const p of pts) p.h = hilbert3(cell(p.x, -0.85, 0.85), Q - cell(p.y, -0.6, 0.62), cell(p.z, -0.95, 0.95), B);
    pts.sort((a, b) => a.h - b.h);
    const deco = [...cerebellum(mobile ? 900 : 1500, rand), ...stem(mobile ? 220 : 360, rand)];
    // folgas: pequenas entre conversas, maiores entre projetos
    const free = Math.max(0, pts.length - ND);
    let wsum = 0; const gaps = convs.map((c, i) => { const w = i === 0 ? 0 : colorOf(c).group !== colorOf(convs[i - 1]).group ? 8 : 1; wsum += w; return w; });
    const unit = wsum ? free / wsum : 0;
    N = pts.length + deco.length + convs.length;
    pos = new Float32Array(N * 3); col = new Float32Array(N * 3); kind = new Float32Array(N * 2); state = new Float32Array(N);
    owner = new Int32Array(ND).fill(-1); ranges = [];
    const used = new Uint8Array(pts.length);
    let cursor = 0, acc = 0, w = 0;
    convs.forEach((c, i) => {
      acc += gaps[i] * unit; const skip = Math.floor(acc); acc -= skip; cursor += skip;
      const base = hexRgb(colorOf(c).color); const shade = 0.82 + 0.36 * rand(); // cada conversa um tom um pouco diferente
      const start = w;
      for (let j = 0; j < ks[i] && cursor < pts.length; j++, cursor++, w++) {
        const p = pts[cursor]; used[cursor] = 1;
        pos.set([p.x, p.y, p.z], w * 3);
        col.set([Math.min(1, base[0] * shade), Math.min(1, base[1] * shade), Math.min(1, base[2] * shade)], w * 3);
        kind.set([1, rand()], w * 2); owner[w] = i;
      }
      ranges.push({ c, start, n: w - start });
    });
    ND = w;
    // o resto do córtex, o cerebelo e o tronco: pixels decorativos
    for (let i = 0; i < pts.length; i++) {
      if (used[i]) continue;
      const p = pts[i]; const sul = Math.abs(p.g) < 0.24;
      if (sul && (i * 2654435761) % 100 < 60) continue; // sulcos: menos pontos e mais escuros, para se verem as dobras
      const dim = sul ? 0.14 : 0.5 + 0.5 * Math.min(1, Math.abs(p.g));
      pos.set([p.x, p.y, p.z], w * 3); col.set(DECO, w * 3); kind.set([0, dim], w * 2); w++;
    }
    for (const p of deco) { pos.set([p.x, p.y, p.z], w * 3); col.set(DECO, w * 3); kind.set([0, 0.75 * p.a], w * 2); w++; }
    // um ponto por conversa: o pixel dela mais perto do meio do aglomerado
    MK = w;
    for (const r of ranges) {
      r.mk = -1; if (!r.n) continue;
      let mx = 0, my = 0, mz = 0;
      for (let j = r.start; j < r.start + r.n; j++) { mx += pos[j * 3]; my += pos[j * 3 + 1]; mz += pos[j * 3 + 2]; }
      mx /= r.n; my /= r.n; mz /= r.n;
      let bj = r.start, bd = Infinity;
      for (let j = r.start; j < r.start + r.n; j++) { const dd = (pos[j * 3] - mx) ** 2 + (pos[j * 3 + 1] - my) ** 2 + (pos[j * 3 + 2] - mz) ** 2; if (dd < bd) { bd = dd; bj = j; } }
      pos.set(pos.subarray(bj * 3, bj * 3 + 3), w * 3); col.set(col.subarray(r.start * 3, r.start * 3 + 3), w * 3); kind.set([2, 0], w * 2);
      r.mk = w; w++;
    }
    N = w;
    // centrar (roda à volta do meio)
    let y0 = Infinity, y1 = -Infinity;
    for (let i = 0; i < N; i++) { const y = pos[i * 3 + 1]; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    const cy = (y0 + y1) / 2; for (let i = 0; i < N; i++) pos[i * 3 + 1] -= cy;
    pos = pos.subarray(0, N * 3); col = col.subarray(0, N * 3); kind = kind.subarray(0, N * 2); state = state.subarray(0, N);
    hoverIdx = -1;
    upload(); refresh();
  }

  // estado de cada conversa: 0 normal, 1 bate com a pesquisa, 2 com o rato por cima (no mapa ou na lista), 3 aberta.
  // Com uma conversa aberta, só ela fica acesa: as outras da pesquisa apagam-se
  let lastMatch = null, lastFocus = null, lastOpen = null;
  function update({ match = null, focus = null, open = null } = {}) {
    const opened = open && open !== lastOpen;
    lastMatch = match; lastFocus = focus; lastOpen = open;
    filtering = !!(match || open);
    for (let i = 0; i < ranges.length; i++) {
      const r = ranges[i];
      const s = r.c.id === open ? 3 : i === hoverIdx || r.c.id === focus ? 2 : !open && match && match(r.c) ? 1 : 0;
      state.fill(s, r.start, r.start + r.n); if (r.mk >= 0) state[r.mk] = s;
      if (opened && r.c.id === open && r.mk >= 0) aimAt(r.mk);
    }
    uploadState(); dirty = true; kick();
  }
  const refresh = () => update({ match: lastMatch, focus: lastFocus, open: lastOpen });
  // rodar o cérebro até a conversa aberta ficar à frente
  function aimAt(i) {
    const x = pos[i * 3], y = pos[i * 3 + 1], z = pos[i * 3 + 2];
    let ty = Math.atan2(-x, z);
    ty = yaw + ((((ty - yaw + Math.PI) % TAU) + TAU) % TAU) - Math.PI; // pelo caminho mais curto
    aim = { yaw: ty, tilt: Math.max(-0.5, Math.min(0.85, Math.atan2(y, Math.hypot(x, z)) * 0.6 + 0.12)) };
    vYaw = vTilt = 0;
    if (REDUCED) { yaw = aim.yaw; tilt = aim.tilt; aim = null; }
  }

  // ---------- câmara ----------
  function rot() {
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cx = Math.cos(tilt), sx = Math.sin(tilt);
    // R = Rx(tilt) · Ry(yaw), por colunas (WebGL)
    return [cy, sx * sy, -cx * sy, 0, cx, sx, sy, -sx * cy, cx * cy];
  }
  function view() {
    const s = Math.min((W - insetNow) / (W < 640 ? 2.05 : 2.25), (H - 170) / 1.75) * zoom;
    return { s: Math.max(40, s), ox: (W - insetNow) / 2, oy: H / 2 - 22 };
  }
  function fit() {
    DPR = Math.min(2, window.devicePixelRatio || 1);
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = Math.round(W * DPR); canvas.height = Math.round(H * DPR);
    dirty = true; kick();
  }
  new ResizeObserver(fit).observe(canvas);

  function render(t) {
    const v = view(); const R = rot();
    const pxBase = DPR * (mobile ? 1.5 : 1.6) * Math.sqrt(zoom);
    if (gl && prog) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniformMatrix3fv(loc.R, false, R);
      gl.uniform2f(loc.sc, (2 * v.s) / W, (2 * v.s) / H);
      gl.uniform2f(loc.off, (2 * v.ox) / W - 1, 1 - (2 * v.oy) / H);
      gl.uniform1f(loc.cam, CAM); gl.uniform1f(loc.px, pxBase); gl.uniform1f(loc.t, t / 1000);
      gl.uniform1f(loc.filt, filtering ? 1 : 0); gl.uniform1f(loc.tw, REDUCED ? 0 : 1);
      gl.drawArrays(gl.POINTS, 0, N);
      return;
    }
    // Canvas 2D (sem WebGL): o mesmo, mais simples
    const g = g2.ctx; if (!g) return;
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, canvas.width, canvas.height);
    g.globalCompositeOperation = 'lighter';
    for (let i = 0; i < N; i++) {
      const x = pos[i * 3], y = pos[i * 3 + 1], z = pos[i * 3 + 2];
      const qx = R[0] * x + R[3] * y + R[6] * z, qy = R[1] * x + R[4] * y + R[7] * z, qz = R[2] * x + R[5] * y + R[8] * z;
      const w = CAM / (CAM - qz); const d = Math.max(0, Math.min(1, qz * 0.62 + 0.5));
      const sx = (v.ox + qx * w * v.s) * DPR, sy = (v.oy - qy * w * v.s) * DPR;
      let a, size;
      if (i >= MK) { const s = state[i]; if (s < 0.5) continue; a = 1; size = Math.max(3, Math.round(pxBase * (s > 2.5 ? 5 : s > 1.5 ? 4 : 2.6) * w)); }
      else if (i >= ND) { a = (0.08 + 0.44 * d * d) * kind[i * 2 + 1] * (filtering ? 0.6 : 1); size = Math.max(1, Math.round(pxBase * (0.75 + 0.45 * d) * w)); }
      else { const s = state[i]; a = 0.16 + 0.84 * d * d; size = Math.max(1, Math.round(pxBase * (0.85 + 0.6 * d) * w)); if (filtering) { if (s > 1.5) a = Math.max(a, 0.6); else if (s > 0.5) a *= 0.35; else a *= 0.14; } else if (s > 1.5) a = Math.max(a, 0.9); }
      g.globalAlpha = a; g.fillStyle = `rgb(${(col[i * 3] * 255) | 0},${(col[i * 3 + 1] * 255) | 0},${(col[i * 3 + 2] * 255) | 0})`;
      g.fillRect(Math.round(sx - size / 2), Math.round(sy - size / 2), size, size);
    }
    g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  }

  // ---------- ciclo ----------
  function kick() { if (!raf) raf = requestAnimationFrame(frame); }
  function frame(now) {
    raf = 0;
    if (document.hidden) return; // volta com visibilitychange
    const dt = Math.min(0.1, (now - (last || now)) / 1000);
    const idle = now - lastInput > 2500 && !drag;
    const spinning = !REDUCED && idle && !lastOpen; // com uma conversa aberta, fica parado nela
    const anim = spinning || (!REDUCED && !!lastOpen); // o anel da conversa aberta pulsa
    const moving = Math.abs(vYaw) > 1e-4 || Math.abs(vTilt) > 1e-4 || Math.abs(inset - insetNow) > 0.5 || !!aim;
    // a rodar sozinho chega ~30 imagens por segundo; a arrastar, todas
    if (anim && !moving && !dirty && !drag && now - last < 32) { kick(); return; }
    last = now;
    if (spinning) { yaw += SPIN * dt; tilt += (TILT - tilt) * Math.min(1, dt * 0.6); }
    if (aim && !drag) {
      const k = Math.min(1, dt * 3.2); yaw += (aim.yaw - yaw) * k; tilt += (aim.tilt - tilt) * k;
      if (Math.abs(aim.yaw - yaw) < 0.002 && Math.abs(aim.tilt - tilt) < 0.002) aim = null;
    }
    if (!drag && (vYaw || vTilt)) { yaw += vYaw; tilt = clampTilt(tilt + vTilt); vYaw *= 0.92; vTilt *= 0.92; if (Math.abs(vYaw) < 1e-4) vYaw = 0; if (Math.abs(vTilt) < 1e-4) vTilt = 0; }
    insetNow += (inset - insetNow) * (REDUCED ? 1 : Math.min(1, dt * 7));
    render(now - t0); dirty = false;
    if (pendingPick) { pendingPick = false; doPick(); }
    if (anim || moving || drag) kick();
    // parado depois de mexer: volta a rodar sozinho daqui a pouco
    else if (!REDUCED && !idleTimer) idleTimer = setTimeout(() => { idleTimer = 0; kick(); }, Math.max(60, 2600 - (now - lastInput)));
  }
  let idleTimer = 0;
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { last = 0; kick(); } });
  const clampTilt = (v) => Math.max(-0.9, Math.min(1.3, v));

  // ---------- rato e toque ----------
  let drag = null; const ptrs = new Map(); let pinch = null; let pendingPick = false; let mouse = null;
  canvas.style.touchAction = 'none';
  canvas.addEventListener('pointerdown', (e) => {
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    try { canvas.setPointerCapture(e.pointerId); } catch { /* */ }
    if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), z: zoom }; drag = null; return; }
    drag = { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, moved: 0 };
    vYaw = vTilt = 0; aim = null; lastInput = performance.now(); kick();
  });
  canvas.addEventListener('pointermove', (e) => {
    if (ptrs.has(e.pointerId)) ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinch && ptrs.size === 2) { const [a, b] = [...ptrs.values()]; zoom = clampZoom(pinch.z * (Math.hypot(a.x - b.x, a.y - b.y) / Math.max(1, pinch.d))); lastInput = performance.now(); dirty = true; kick(); return; }
    if (drag) {
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.x = e.clientX; drag.y = e.clientY;
      drag.moved = Math.max(drag.moved, Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy));
      if (drag.moved > 4) { yaw += dx * 0.0065; tilt = clampTilt(tilt + dy * 0.005); vYaw = dx * 0.0065; vTilt = dy * 0.005; setHover(-1, e); }
      lastInput = performance.now(); dirty = true; kick(); return;
    }
    if (e.pointerType === 'mouse') { mouse = e; pendingPick = true; kick(); }
  });
  const end = (e) => {
    ptrs.delete(e.pointerId);
    if (pinch) { if (ptrs.size < 2) pinch = null; return; }
    if (!drag) return;
    const click = drag.moved <= 4; drag = null; lastInput = performance.now();
    if (click && e.type === 'pointerup') { const i = pickAt(e.clientX, e.clientY); if (i >= 0) onClick(ranges[i].c); vYaw = vTilt = 0; }
    kick();
  };
  canvas.addEventListener('pointerup', end);
  canvas.addEventListener('pointercancel', end);
  canvas.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse' && !drag) { mouse = null; setHover(-1, null); } });
  canvas.addEventListener('wheel', (e) => { e.preventDefault(); zoom = clampZoom(zoom * Math.exp(-e.deltaY * 0.0012)); lastInput = performance.now() - 1500; dirty = true; kick(); }, { passive: false });
  const clampZoom = (z) => Math.max(0.7, Math.min(2.8, z));

  // a conversa debaixo do rato (as da frente ganham). Ao pesquisar: o ponto de cada conversa encontrada;
  // senão: qualquer pixel de mensagem
  function pickAt(cx, cy) {
    const r = canvas.getBoundingClientRect(); const mx = cx - r.left, my = cy - r.top;
    const v = view(); const R = rot();
    const near = (i, lim) => {
      const x = pos[i * 3], y = pos[i * 3 + 1], z = pos[i * 3 + 2];
      const qz = R[2] * x + R[5] * y + R[8] * z; const w = CAM / (CAM - qz);
      const sx = v.ox + (R[0] * x + R[3] * y + R[6] * z) * w * v.s; if (Math.abs(sx - mx) > lim) return Infinity;
      const sy = v.oy - (R[1] * x + R[4] * y + R[7] * z) * w * v.s; if (Math.abs(sy - my) > lim) return Infinity;
      return Math.hypot(sx - mx, sy - my) - qz * 5;
    };
    let best = -1, bd = 9;
    if (lastMatch && !lastOpen) {
      bd = 14;
      ranges.forEach((rg, k) => { if (rg.mk < 0 || state[rg.mk] < 0.5) return; const d = near(rg.mk, 18); if (d < bd) { bd = d; best = k; } });
      return best;
    }
    for (let i = 0; i < ND; i++) { const d = near(i, 12); if (d < bd) { bd = d; best = i; } }
    return best >= 0 ? owner[best] : -1;
  }
  function doPick() { if (!mouse || drag) return; setHover(pickAt(mouse.clientX, mouse.clientY), mouse); }
  function setHover(i, e) {
    if (i !== hoverIdx) { hoverIdx = i; refresh(); }
    canvas.style.cursor = i >= 0 ? 'pointer' : 'grab';
    onHover(i >= 0 ? ranges[i].c : null, e);
  }
  canvas.style.cursor = 'grab';

  fit();
  return {
    setData, update,
    setInset(px) { if (px !== inset) { inset = px; kick(); } },
    get webgl() { return !!gl; },
    get count() { return { pontos: N, mensagens: ND }; },
  };
}

// O "cérebro" em 3D: o Peño, um gato preto sentado, feito de pixels, que roda devagar. Abana a cauda, pisca os
// olhos e tem mau feitio: se lhe mexem (arrastar, rodar, zoom), põe as orelhas para trás, semicerra os olhos e
// dá chicotadas com a cauda; acalma-se sozinho.
// Cada pixel de cor é uma mensagem; as mensagens de uma conversa ficam juntas, e as conversas do mesmo
// projeto ocupam a mesma região do gato.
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

// ---------- forma: um gato preto sentado, de frente (inspirado na foto do gato do João) ----------
// x: esquerda-direita, y: para cima, z: frente (+) e trás (−). O chão fica em y = FLOOR.
const FLOOR = -0.82;
// partes redondas (elipsoides): [cx, cy, cz, rx, ry, rz]
const BLOBS = [
  [0, -0.52, -0.1, 0.32, 0.3, 0.33], // ancas e coxas (elegante, não gordinho)
  [0, -0.12, 0.04, 0.25, 0.42, 0.25], // peito
  [0, 0.27, 0.06, 0.19, 0.18, 0.19], // pescoço
  [0, 0.5, 0.09, 0.26, 0.21, 0.23], // cabeça
  [0, 0.42, 0.28, 0.1, 0.068, 0.07], // focinho
  [-0.085, -0.79, 0.33, 0.064, 0.042, 0.085], [0.085, -0.79, 0.33, 0.064, 0.042, 0.085], // patas da frente
  [-0.24, -0.79, 0.1, 0.062, 0.04, 0.1], [0.24, -0.79, 0.1, 0.062, 0.04, 0.1], // patas de trás
];
const HEAD = BLOBS[3], CHEST = BLOBS[1];
const LEGS = [[[-0.09, -0.12, 0.2], [-0.085, -0.78, 0.3], 0.05], [[0.09, -0.12, 0.2], [0.085, -0.78, 0.3], 0.05]];
const TAIL = [[-0.08, -0.7, -0.38], [-0.56, -0.86, -0.52], [-0.86, -0.8, -0.18], [-0.9, -0.64, 0.12]]; // curva de Bézier, da base à ponta
const EARS = [-1, 1].map((sd) => ({ b: [sd * 0.145, 0.62, 0.07], t: [sd * 0.24, 0.93, 0.03], w: 0.118, d: 0.042 }));
const EYE_Y = 0.535;

const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const ellArea = (a, b, c) => 4 * Math.PI * (((a * b) ** 1.6 + (a * c) ** 1.6 + (b * c) ** 1.6) / 3) ** (1 / 1.6);
const bez = (t) => { const u = 1 - t; return [0, 1, 2].map((k) => u * u * u * TAIL[0][k] + 3 * u * u * t * TAIL[1][k] + 3 * u * t * t * TAIL[2][k] + t * t * t * TAIL[3][k]); };
const tailR = (t) => 0.05 - 0.024 * t;
// um ponto está dentro de outra parte? (então não se vê: fica só a pele de fora)
function inside(x, y, z, skip) {
  for (let i = 0; i < BLOBS.length; i++) {
    if (i === skip) continue;
    const [cx, cy, cz, rx, ry, rz] = BLOBS[i];
    if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 + ((z - cz) / rz) ** 2 < 0.93) return true;
  }
  for (let i = 0; i < LEGS.length; i++) {
    if (-1 - i === skip) continue;
    const [A, B, r] = LEGS[i]; const ab = sub(B, A), ap = [x - A[0], y - A[1], z - A[2]];
    const t = Math.max(0, Math.min(1, (ap[0] * ab[0] + ap[1] * ab[1] + ap[2] * ab[2]) / (ab[0] ** 2 + ab[1] ** 2 + ab[2] ** 2)));
    if (Math.hypot(ap[0] - ab[0] * t, ap[1] - ab[1] * t, ap[2] - ab[2] * t) < r * 0.93) return true;
  }
  return false;
}
// pontos na pele do gato, com a mesma densidade em todo o lado (cada parte recebe pontos pela sua área)
function catSurface(n, rand) {
  const tailSteps = []; let tailArea = 0;
  for (let i = 0; i < 120; i++) { const t0 = i / 120, t1 = (i + 1) / 120; const a = 2 * Math.PI * tailR((t0 + t1) / 2) * Math.hypot(...sub(bez(t1), bez(t0))); tailArea += a; tailSteps.push(tailArea); }
  const parts = [
    ...BLOBS.map((b, i) => ({ kind: 'blob', i, area: ellArea(b[3], b[4], b[5]) })),
    ...LEGS.map(([A, B, r], i) => ({ kind: 'leg', i, area: 2 * Math.PI * r * Math.hypot(...sub(B, A)) })),
    ...EARS.map((e, i) => ({ kind: 'ear', i, area: Math.PI * ((e.w + e.d) / 2) * Math.hypot(...sub(e.t, e.b)) })),
    { kind: 'tail', area: tailArea },
  ];
  const total = parts.reduce((s, p) => s + p.area, 0);
  const out = [];
  const push = (x, y, z, extra) => {
    // pelo: cada ponto um pouco fora do sítio (fofo), e o fundo achatado no chão
    x += (rand() - 0.5) * 0.012; y += (rand() - 0.5) * 0.012; z += (rand() - 0.5) * 0.012;
    if (y < FLOOR) y = FLOOR + (y - FLOOR) * 0.25;
    out.push({ x, y, z, g: rand(), tail: 0, ear: 0, ...extra });
  };
  for (const part of parts) {
    const m = Math.round((n * part.area * 1.12) / total);
    if (part.kind === 'blob') {
      const [cx, cy, cz, rx, ry, rz] = BLOBS[part.i]; const fmax = Math.max(ry * rz, rx * rz, rx * ry);
      for (let k = 0, guard = 0; k < m && guard < m * 30; guard++) {
        const u = rand() * 2 - 1, th = rand() * TAU, sn = Math.sqrt(1 - u * u);
        const nx = sn * Math.cos(th), ny = u, nz = sn * Math.sin(th);
        if (rand() * fmax > Math.hypot(nx * ry * rz, ny * rx * rz, nz * rx * ry)) continue;
        k++;
        const x = cx + nx * rx, y = cy + ny * ry, z = cz + nz * rz;
        if (inside(x, y, z, part.i)) continue;
        // o rosto (preto, como o gato): fica sem mensagens, para se verem os olhos
        const face = (part.i === 3 || part.i === 4) && z > 0.17 && Math.abs(x) < 0.21 && y > 0.34 && y < 0.66;
        push(x, y, z, { face });
      }
    } else if (part.kind === 'leg') {
      const [A, B, r] = LEGS[part.i]; const ax = unit(sub(B, A)); const e1 = unit(cross(ax, [0, 0, 1])); const e2 = cross(ax, e1);
      for (let k = 0; k < m; k++) {
        const t = rand(), th = rand() * TAU, c = Math.cos(th) * r, d = Math.sin(th) * r;
        const x = A[0] + (B[0] - A[0]) * t + e1[0] * c + e2[0] * d, y = A[1] + (B[1] - A[1]) * t + e1[1] * c + e2[1] * d, z = A[2] + (B[2] - A[2]) * t + e1[2] * c + e2[2] * d;
        if (!inside(x, y, z, -1 - part.i)) push(x, y, z);
      }
    } else if (part.kind === 'ear') {
      const e = EARS[part.i];
      for (let k = 0; k < m; k++) {
        const t = 1 - Math.sqrt(rand()), th = rand() * TAU; // mais pontos em baixo, onde a orelha é larga
        const x = e.b[0] + (e.t[0] - e.b[0]) * t + (1 - t) * Math.cos(th) * e.w, y = e.b[1] + (e.t[1] - e.b[1]) * t, z = e.b[2] + (e.t[2] - e.b[2]) * t + (1 - t) * Math.sin(th) * e.d;
        if (!inside(x, y, z, -99)) push(x, y, z, { ear: e.b[0] < 0 ? 2 : 3 });
      }
    } else {
      for (let k = 0; k < m; k++) {
        const target = rand() * tailArea; let i = 0; while (i < tailSteps.length - 1 && tailSteps[i] < target) i++;
        const t = (i + rand()) / 120; const P = bez(t); const T = unit(sub(bez(Math.min(1, t + 0.01)), bez(Math.max(0, t - 0.01))));
        const N1 = unit(cross(T, [0, 1, 0])); const N2 = cross(T, N1); const th = rand() * TAU, r = tailR(t);
        const x = P[0] + (N1[0] * Math.cos(th) + N2[0] * Math.sin(th)) * r, y = P[1] + (N1[1] * Math.cos(th) + N2[1] * Math.sin(th)) * r, z = P[2] + (N1[2] * Math.cos(th) + N2[2] * Math.sin(th)) * r;
        if (!inside(x, y, z, -99)) push(x, y, z, { tail: Math.max(0.001, t) });
      }
      // a ponta da cauda: redonda
      const P = bez(1), T = unit(sub(bez(1), bez(0.98))), r = tailR(1);
      for (let k = 0; k < Math.max(12, m * 0.06); k++) {
        const u = rand() * 2 - 1, th = rand() * TAU, sn = Math.sqrt(1 - u * u); let d = [sn * Math.cos(th), u, sn * Math.sin(th)];
        if (d[0] * T[0] + d[1] * T[1] + d[2] * T[2] < 0) d = d.map((v) => -v);
        push(P[0] + d[0] * r, P[1] + d[1] * r, P[2] + d[2] * r, { tail: 1 });
      }
    }
  }
  return out;
}
// pormenores: olhos amarelo-esverdeados (com a pupila escura), bigodes e a manchinha branca no peito
function catDetails(rand, few) {
  const out = []; const k = few ? 0.6 : 1;
  for (const sd of [-1, 1]) {
    const x = sd * 0.1, y = EYE_Y; const [cx, cy, cz, rx, ry, rz] = HEAD;
    const z = cz + rz * Math.sqrt(Math.max(0, 1 - ((x - cx) / rx) ** 2 - ((y - cy) / ry) ** 2));
    const nrm = unit([(x - cx) / rx ** 2, (y - cy) / ry ** 2, (z - cz) / rz ** 2]); const u = unit(cross([0, 1, 0], nrm)); const v = cross(nrm, u);
    for (let i = 0; i < 110 * k; i++) {
      const rr = Math.sqrt(0.27 + rand() * 0.73), th = rand() * TAU; // um anel: o meio fica escuro (pupila)
      const a = Math.cos(th) * rr * 0.05, b = Math.sin(th) * rr * 0.046;
      out.push({ x: x + u[0] * a + v[0] * b + nrm[0] * 0.008, y: y + u[1] * a + v[1] * b + nrm[1] * 0.008, z: z + u[2] * a + v[2] * b + nrm[2] * 0.008, a: 1.9, c: [0.8, 0.95, 0.4], eye: 1 });
    }
    for (let w = -1; w <= 1; w++) {
      const S = [sd * 0.075, 0.415 + w * 0.018, 0.335], E = [sd * 0.43, 0.41 + w * 0.06, 0.22];
      for (let i = 0; i < 20 * k; i++) {
        const t = (i + rand() * 0.6) / (20 * k);
        out.push({ x: S[0] + (E[0] - S[0]) * t, y: S[1] + (E[1] - S[1]) * t + 0.035 * Math.sin(Math.PI * t), z: S[2] + (E[2] - S[2]) * t, a: 0.6, c: [0.9, 0.92, 1] });
      }
    }
  }
  const [cx, cy, cz, rx, ry, rz] = CHEST;
  for (let i = 0; i < 34 * k; i++) {
    const x = 0.02 + (rand() - 0.5) * 0.05, y = 0.0 + (rand() - 0.5) * 0.08;
    const z = cz + rz * Math.sqrt(Math.max(0, 1 - ((x - cx) / rx) ** 2 - ((y - cy) / ry) ** 2)) + 0.006;
    out.push({ x, y, z, a: 0.9, c: [0.96, 0.96, 1] });
  }
  return out;
}

// ---------- cores ----------
const hexRgb = (h) => { const n = parseInt(String(h).replace('#', ''), 16); return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]; };
const DECO = [0.62, 0.66, 0.86];

// ---------- o cérebro ----------
export function createBrain(canvas, { onHover = () => {}, onClick = () => {}, onGrumpy = () => {} } = {}) {
  const mobile = Math.min(screen.width, screen.height) < 700;
  const BUDGET = mobile ? 7000 : 13000; // pixels de mensagens no máximo (se houver mais, cada um vale várias)
  let W = 0, H = 0, DPR = 1;
  let yaw = 0.45, tilt = TILT, zoom = 1, vYaw = 0, vTilt = 0;
  let inset = 0, insetNow = 0;
  let lastInput = -1e9, last = 0, raf = 0, dirty = true, t0 = performance.now();
  // dados
  let N = 0, ND = 0; // pontos todos; os primeiros ND são mensagens
  let pos = new Float32Array(0), col = new Float32Array(0), kind = new Float32Array(0), state = new Float32Array(0), an = new Float32Array(0);
  // animação (cauda e olhos): o mesmo no ecrã (shader) e ao escolher com o rato
  const A = { wag: 0, lift: 0, blink: 1, tb: [0, 0, 0], eyeY: 0, ear: 0, earL: [0, 0, 0], earR: [0, 0, 0], flick: 0 };
  let mood = 0, phase = 0, lastT = 0, grumpyTold = false; // mood: 0 calmo, 1 chateado (sobe quando lhe mexem)
  let ranges = []; // por conversa: { c, start, n }
  let owner = new Int32Array(0); // ponto → conversa
  let filtering = false, hoverIdx = -1, MK = 0; // MK: primeiro ponto-marcador (um por conversa)
  let aim = null; // para onde rodar, para pôr a conversa aberta à frente

  // ---------- WebGL ----------
  let gl = null, prog, buf = {}, loc = {};
  const g2 = { ctx: null };
  try { gl = canvas.getContext('webgl', { antialias: false, alpha: true, premultipliedAlpha: true, powerPreference: 'low-power' }); } catch { gl = null; }
  const VS = `
    attribute vec3 p; attribute vec3 c; attribute vec2 k; attribute float s; attribute vec2 an;
    uniform mat3 R; uniform vec2 sc; uniform vec2 off; uniform float cam, px, t, filt, tw;
    uniform float wag, lift, blink, eyeY, ear, flick; uniform vec3 tb, earL, earR;
    varying vec4 vc; varying float vg, vcore, vring;
    void main() {
      vec3 pp = p;
      if (an.x > 0.0) {
        // a cauda abana: roda à volta da base, mais na ponta, e a ponta levanta um pouco
        float g = an.x * an.x, ang = wag * g + flick * g * an.x;
        vec2 o = pp.xz - tb.xz; float cs = cos(ang), sn = sin(ang);
        pp.xz = tb.xz + vec2(o.x * cs - o.y * sn, o.x * sn + o.y * cs);
        pp.y += lift * g * an.x;
      }
      if (an.y > 0.5 && an.y < 1.5) pp.y = eyeY + (pp.y - eyeY) * blink; // os olhos piscam (e semicerram)
      if (an.y > 1.5 && ear > 0.001) {
        // chateado: as orelhas tombam para fora e para trás
        float sd = an.y > 2.5 ? 1.0 : -1.0; vec3 b = sd > 0.0 ? earR : earL; vec3 o = pp - b;
        float a1 = -sd * ear * 0.85, c1 = cos(a1), s1 = sin(a1); o.xy = vec2(o.x * c1 - o.y * s1, o.x * s1 + o.y * c1);
        float a2 = -ear * 0.55, c2 = cos(a2), s2 = sin(a2); o.yz = vec2(o.y * c2 - o.z * s2, o.y * s2 + o.z * c2);
        pp = b + o;
      }
      vec3 q = R * pp;
      float w = cam / (cam - q.z);
      gl_Position = vec4(q.x * w * sc.x + off.x, q.y * w * sc.y + off.y, 0.0, 1.0);
      float d = clamp(q.z * 0.62 + 0.5, 0.0, 1.0);
      float size, a; vec3 cc = c; vg = 0.0; vcore = 0.5; vring = 0.0;
      if (k.x < 0.5) {
        // pixels decorativos (a forma do gato, os olhos, os bigodes)
        a = mix(0.08, 0.52, d * d) * k.y * (1.0 - 0.4 * filt) * (1.0 - tw * 0.3 * (0.5 + 0.5 * sin(t * 0.8 + k.y * 40.0)));
        size = floor(px * (0.75 + 0.45 * d) * w + 0.5);
      } else if (k.x < 1.5) {
        // pixels de mensagens: nunca se acendem por zonas. Ao pesquisar ou abrir, apagam-se todos por igual
        // e só ficam os pontos (um por conversa)
        a = mix(0.16, 1.0, d * d);
        size = floor(px * (0.85 + 0.6 * d) * w + 0.5);
        if (filt > 0.5) { a *= 0.16; cc = mix(c, vec3(0.6), 0.65); }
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
    for (const a of ['p', 'c', 'k', 's', 'an']) loc[a] = gl.getAttribLocation(prog, a);
    for (const u of ['R', 'sc', 'off', 'cam', 'px', 't', 'filt', 'tw', 'wag', 'lift', 'blink', 'eyeY', 'tb', 'ear', 'flick', 'earL', 'earR']) loc[u] = gl.getUniformLocation(prog, u);
    for (const a of ['p', 'c', 'k', 's', 'an']) buf[a] = gl.createBuffer();
    gl.disable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); // somar a luz: sem ordenar por profundidade
    gl.clearColor(0, 0, 0, 0);
    upload();
  }
  function upload() {
    if (!gl || !prog) return;
    const put = (a, data, size, usage) => { gl.bindBuffer(gl.ARRAY_BUFFER, buf[a]); gl.bufferData(gl.ARRAY_BUFFER, data, usage); gl.enableVertexAttribArray(loc[a]); gl.vertexAttribPointer(loc[a], size, gl.FLOAT, false, 0, 0); };
    put('p', pos, 3, gl.STATIC_DRAW); put('c', col, 3, gl.STATIC_DRAW); put('k', kind, 2, gl.STATIC_DRAW); put('s', state, 1, gl.DYNAMIC_DRAW); put('an', an, 2, gl.STATIC_DRAW);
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
    // a pele do gato: espaço para todos, mais folga entre conversas e entre projetos
    const M = Math.max(Math.ceil(ND * 1.5), mobile ? 7000 : 11000);
    const skin = catSurface(M, rand);
    const pts = skin.filter((p) => !p.face), face = skin.filter((p) => p.face);
    // ordenar pela curva de Hilbert: troços seguidos = regiões compactas
    const B = 6, Q = (1 << B) - 1, cell = (v, a, b) => Math.max(0, Math.min(Q, Math.round(((v - a) / (b - a)) * Q)));
    const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
    for (const p of pts) [p.x, p.y, p.z].forEach((v, k) => { if (v < lo[k]) lo[k] = v; if (v > hi[k]) hi[k] = v; });
    // a curva começa em cima (y invertido): os primeiros projetos, os maiores, ficam na cabeça e nas orelhas
    for (const p of pts) p.h = hilbert3(cell(p.x, lo[0], hi[0]), Q - cell(p.y, lo[1], hi[1]), cell(p.z, lo[2], hi[2]), B);
    pts.sort((a, b) => a.h - b.h);
    const extra = catDetails(rand, mobile);
    // folgas: pequenas entre conversas, maiores entre projetos
    const free = Math.max(0, pts.length - ND);
    let wsum = 0; const gaps = convs.map((c, i) => { const w = i === 0 ? 0 : colorOf(c).group !== colorOf(convs[i - 1]).group ? 8 : 1; wsum += w; return w; });
    const step = wsum ? free / wsum : 0;
    N = pts.length + face.length + extra.length + convs.length;
    pos = new Float32Array(N * 3); col = new Float32Array(N * 3); kind = new Float32Array(N * 2); state = new Float32Array(N); an = new Float32Array(N * 2);
    owner = new Int32Array(ND).fill(-1); ranges = [];
    const used = new Uint8Array(pts.length);
    let cursor = 0, acc = 0, w = 0;
    convs.forEach((c, i) => {
      acc += gaps[i] * step; const skip = Math.floor(acc); acc -= skip; cursor += skip;
      const base = hexRgb(colorOf(c).color); const shade = 0.82 + 0.36 * rand(); // cada conversa um tom um pouco diferente
      const start = w;
      for (let j = 0; j < ks[i] && cursor < pts.length; j++, cursor++, w++) {
        const p = pts[cursor]; used[cursor] = 1;
        pos.set([p.x, p.y, p.z], w * 3);
        col.set([Math.min(1, base[0] * shade), Math.min(1, base[1] * shade), Math.min(1, base[2] * shade)], w * 3);
        kind.set([1, rand()], w * 2); an.set([p.tail, p.ear], w * 2); owner[w] = i;
      }
      ranges.push({ c, start, n: w - start });
    });
    ND = w;
    // o resto da pele (o rosto mais escuro, como o gato) e os pormenores: pixels decorativos
    for (let i = 0; i < pts.length; i++) {
      if (used[i]) continue;
      const p = pts[i];
      pos.set([p.x, p.y, p.z], w * 3); col.set(DECO, w * 3); kind.set([0, 0.4 + 0.45 * p.g], w * 2); an.set([p.tail, p.ear], w * 2); w++;
    }
    for (const p of face) { if (p.g < 0.35) continue; pos.set([p.x, p.y, p.z], w * 3); col.set(DECO, w * 3); kind.set([0, 0.3], w * 2); w++; }
    for (const p of extra) { pos.set([p.x, p.y, p.z], w * 3); col.set(p.c || DECO, w * 3); kind.set([0, p.a], w * 2); an.set([0, p.eye || 0], w * 2); w++; }
    // um ponto por conversa: o pixel dela mais perto do meio do aglomerado
    MK = w;
    for (const r of ranges) {
      r.mk = -1; if (!r.n) continue;
      let mx = 0, my = 0, mz = 0;
      for (let j = r.start; j < r.start + r.n; j++) { mx += pos[j * 3]; my += pos[j * 3 + 1]; mz += pos[j * 3 + 2]; }
      mx /= r.n; my /= r.n; mz /= r.n;
      let bj = r.start, bd = Infinity;
      for (let j = r.start; j < r.start + r.n; j++) { const dd = (pos[j * 3] - mx) ** 2 + (pos[j * 3 + 1] - my) ** 2 + (pos[j * 3 + 2] - mz) ** 2; if (dd < bd) { bd = dd; bj = j; } }
      pos.set(pos.subarray(bj * 3, bj * 3 + 3), w * 3); col.set(col.subarray(r.start * 3, r.start * 3 + 3), w * 3); kind.set([2, 0], w * 2); an.set(an.subarray(bj * 2, bj * 2 + 2), w * 2);
      r.mk = w; w++;
    }
    N = w;
    // centrar (roda à volta do meio)
    let y0 = Infinity, y1 = -Infinity;
    for (let i = 0; i < N; i++) { const y = pos[i * 3 + 1]; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    const cy = (y0 + y1) / 2; for (let i = 0; i < N; i++) pos[i * 3 + 1] -= cy;
    A.tb = [TAIL[0][0], TAIL[0][1] - cy, TAIL[0][2]]; A.eyeY = EYE_Y - cy; A.earL = [EARS[0].b[0], EARS[0].b[1] - cy, EARS[0].b[2]]; A.earR = [EARS[1].b[0], EARS[1].b[1] - cy, EARS[1].b[2]];
    pos = pos.subarray(0, N * 3); col = col.subarray(0, N * 3); kind = kind.subarray(0, N * 2); state = state.subarray(0, N); an = an.subarray(0, N * 2);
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
      if (r.mk >= 0) state[r.mk] = s; // só o ponto da conversa muda; os pixels dela ficam como os outros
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

  function at(i, out) {
    let x = pos[i * 3], y = pos[i * 3 + 1], z = pos[i * 3 + 2];
    const tp = an[i * 2];
    if (tp > 0) {
      const g = tp * tp, ang = A.wag * g + A.flick * g * tp, cs = Math.cos(ang), sn = Math.sin(ang), ox = x - A.tb[0], oz = z - A.tb[2];
      x = A.tb[0] + ox * cs - oz * sn; z = A.tb[2] + ox * sn + oz * cs; y += A.lift * g * tp;
    }
    const f = an[i * 2 + 1];
    if (f > 0.5 && f < 1.5) y = A.eyeY + (y - A.eyeY) * A.blink;
    if (f > 1.5 && A.ear > 0.001) {
      const sd = f > 2.5 ? 1 : -1, b = sd > 0 ? A.earR : A.earL; let ox = x - b[0], oy = y - b[1], oz = z - b[2];
      const a1 = -sd * A.ear * 0.85, c1 = Math.cos(a1), s1 = Math.sin(a1); [ox, oy] = [ox * c1 - oy * s1, ox * s1 + oy * c1];
      const a2 = -A.ear * 0.55, c2 = Math.cos(a2), s2 = Math.sin(a2); [oy, oz] = [oy * c2 - oz * s2, oy * s2 + oz * c2];
      x = b[0] + ox; y = b[1] + oy; z = b[2] + oz;
    }
    out[0] = x; out[1] = y; out[2] = z; return out;
  }
  // ---------- câmara ----------
  function rot() {
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cx = Math.cos(tilt), sx = Math.sin(tilt);
    // R = Rx(tilt) · Ry(yaw), por colunas (WebGL)
    return [cy, sx * sy, -cx * sy, 0, cx, sx, sy, -sx * cy, cx * cy];
  }
  function view() {
    const s = Math.min((W - insetNow) / (W < 640 ? 2.05 : 2.25), (H - 190) / 2.05) * zoom;
    return { s: Math.max(40, s), ox: (W - insetNow) / 2, oy: H / 2 - 38 };
  }
  function fit() {
    DPR = Math.min(2, window.devicePixelRatio || 1);
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = Math.round(W * DPR); canvas.height = Math.round(H * DPR);
    dirty = true; kick();
  }
  new ResizeObserver(fit).observe(canvas);

  // a cauda abana devagar e os olhos piscam de vez em quando (nada disto com "menos movimento").
  // O mau feitio do Peño: de vez em quando um olhar desconfiado e uma sacudidela seca na ponta da cauda;
  // se lhe mexem, orelhas para trás, olhos semicerrados e chicotadas com a cauda, até se acalmar
  function animate(t) {
    const sec = t / 1000; const dt = Math.min(0.1, Math.max(0, sec - lastT)); lastT = sec;
    if (REDUCED) { A.wag = 0; A.lift = 0; A.blink = 1; A.ear = 0; A.flick = 0; return; }
    mood *= Math.exp(-dt / 1.8);
    const m = mood * mood * (3 - 2 * mood); // suave
    phase += dt * (1.1 + 3.4 * m); // chateado: a cauda mexe-se mais depressa
    A.wag = (0.2 + 0.22 * m) * Math.sin(phase) + 0.06 * Math.sin(phase * 2.45 + 1);
    A.lift = 0.05 * (0.5 + 0.5 * Math.sin(sec * 1.7)) + 0.06 * m;
    // sacudidela seca da ponta, a cada ~6 s (e mais vezes se estiver chateado)
    const fp = (sec % (6.3 - 3 * m)) / 0.42; A.flick = fp < 1 ? 0.55 * Math.sin(fp * TAU) * (1 - fp) : 0;
    A.ear = m;
    const P = 4.6, ph = sec % P, dbl = Math.floor(sec / P) % 3 === 2; // a cada três, pisca duas vezes
    const one = (x) => (x >= 0 && x < 0.2 ? 1 - 0.95 * Math.sin((Math.PI * x) / 0.2) : 1);
    // olhar desconfiado: a cada ~17 s fecha os olhos a meio durante um bocado
    const sp = sec % 17.3; const squint = sp > 9 && sp < 10.6 ? 1 - 0.5 * Math.sin((Math.PI * (sp - 9)) / 1.6) : 1;
    A.blink = Math.min(one(ph), dbl ? one(ph - 0.32) : 1, squint, 1 - 0.55 * m);
  }
  // mexer no Peño chateia-o
  function annoy(k) {
    if (REDUCED) return;
    mood = Math.min(1, mood + k);
    if (mood > 0.9 && !grumpyTold) { grumpyTold = true; onGrumpy(); }
  }
  function render(t) {
    animate(t);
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
      gl.uniform1f(loc.wag, A.wag); gl.uniform1f(loc.lift, A.lift); gl.uniform1f(loc.blink, A.blink); gl.uniform1f(loc.eyeY, A.eyeY); gl.uniform3f(loc.tb, A.tb[0], A.tb[1], A.tb[2]);
      gl.uniform1f(loc.ear, A.ear); gl.uniform1f(loc.flick, A.flick); gl.uniform3f(loc.earL, ...A.earL); gl.uniform3f(loc.earR, ...A.earR);
      gl.drawArrays(gl.POINTS, 0, N);
      return;
    }
    // Canvas 2D (sem WebGL): o mesmo, mais simples
    const g = g2.ctx; if (!g) return;
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, canvas.width, canvas.height);
    g.globalCompositeOperation = 'lighter';
    const P3 = [0, 0, 0];
    for (let i = 0; i < N; i++) {
      const [x, y, z] = at(i, P3);
      const qx = R[0] * x + R[3] * y + R[6] * z, qy = R[1] * x + R[4] * y + R[7] * z, qz = R[2] * x + R[5] * y + R[8] * z;
      const w = CAM / (CAM - qz); const d = Math.max(0, Math.min(1, qz * 0.62 + 0.5));
      const sx = (v.ox + qx * w * v.s) * DPR, sy = (v.oy - qy * w * v.s) * DPR;
      let a, size;
      if (i >= MK) { const s = state[i]; if (s < 0.5) continue; a = 1; size = Math.max(3, Math.round(pxBase * (s > 2.5 ? 5 : s > 1.5 ? 4 : 2.6) * w)); }
      else if (i >= ND) { a = (0.08 + 0.44 * d * d) * kind[i * 2 + 1] * (filtering ? 0.6 : 1); size = Math.max(1, Math.round(pxBase * (0.75 + 0.45 * d) * w)); }
      else { a = (0.16 + 0.84 * d * d) * (filtering ? 0.16 : 1); size = Math.max(1, Math.round(pxBase * (0.85 + 0.6 * d) * w)); }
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
    const anim = !REDUCED; // o gato está sempre vivo: a cauda e os olhos mexem (e o anel da conversa aberta pulsa)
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
    if (pinch && ptrs.size === 2) { const [a, b] = [...ptrs.values()]; zoom = clampZoom(pinch.z * (Math.hypot(a.x - b.x, a.y - b.y) / Math.max(1, pinch.d))); annoy(0.02); lastInput = performance.now(); dirty = true; kick(); return; }
    if (drag) {
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.x = e.clientX; drag.y = e.clientY;
      drag.moved = Math.max(drag.moved, Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy));
      if (drag.moved > 4) { yaw += dx * 0.0065; tilt = clampTilt(tilt + dy * 0.005); vYaw = dx * 0.0065; vTilt = dy * 0.005; setHover(-1, e); annoy((Math.abs(dx) + Math.abs(dy)) * 0.0022); }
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
  canvas.addEventListener('wheel', (e) => { e.preventDefault(); zoom = clampZoom(zoom * Math.exp(-e.deltaY * 0.0012)); annoy(Math.min(0.2, Math.abs(e.deltaY) * 0.001)); lastInput = performance.now() - 1500; dirty = true; kick(); }, { passive: false });
  const clampZoom = (z) => Math.max(0.7, Math.min(2.8, z));

  // a conversa debaixo do rato (as da frente ganham). Ao pesquisar: o ponto de cada conversa encontrada;
  // senão: qualquer pixel de mensagem
  function pickAt(cx, cy) {
    const r = canvas.getBoundingClientRect(); const mx = cx - r.left, my = cy - r.top;
    const v = view(); const R = rot();
    const P3 = [0, 0, 0];
    const near = (i, lim) => {
      const [x, y, z] = at(i, P3);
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

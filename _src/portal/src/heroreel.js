// Colagem animada para o banner do início ("Bom dia, nome"): as fotografias de um projeto em painéis lado a lado
// que vão cortando e mudando de largura, a preto e branco, com grão, riscos, pó, a imagem a tremer na janela e a luz
// a oscilar — como uma cópia de película a passar no projetor. Desenha num <canvas> por trás do texto do banner.
// As fotos chegam aos poucos (sempre umas à frente do que está a passar) e só ficam em memória as que fazem falta.
// Pára quando o banner sai do ecrã, a página fica escondida ou o banner sai da página; com "reduzir movimento"
// fica uma imagem parada.

const FPS = 24;
const MAX_SLOTS = 4;
const MAX_PRINTS = 12;   // fotos preparadas guardadas ao mesmo tempo
const rnd = (a, b) => a + Math.random() * (b - a);
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// photos: [{ url, w, h }]
export function mountReel(host, photos, { still = matchMedia('(prefers-reduced-motion: reduce)').matches } = {}) {
  const cv = document.createElement('canvas'); cv.className = 'hero-reel'; cv.setAttribute('aria-hidden', 'true');
  const shade = document.createElement('div'); shade.className = 'hero-reel-shade'; shade.setAttribute('aria-hidden', 'true');
  host.prepend(cv, shade);
  const ctx = cv.getContext('2d', { alpha: false });
  const pool = shuffle(photos.filter((p) => p?.url)).map((p) => ({ url: p.url, ar: p.w && p.h ? p.w / p.h : 1.5, print: null, state: 'idle', used: 0 }));
  let W = 0, H = 0, dpr = 1, printMax = 900, nSlots = 0, dead = false;
  let grain = [], frame = 0;

  // ---------- fotos: carregar, passar a preto e branco com mais contraste, guardar só as que fazem falta ----------
  let inflight = 0;
  const onScreen = new Set();
  const readyFree = () => pool.filter((p) => p.state === 'ready' && !onScreen.has(p));
  function makePrint(img) {
    const k = Math.min(1, printMax / Math.max(img.naturalWidth, img.naturalHeight));
    const w = Math.max(1, Math.round(img.naturalWidth * k)), h = Math.max(1, Math.round(img.naturalHeight * k));
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const g = c.getContext('2d');
    g.drawImage(img, 0, 0, w, h);
    g.globalCompositeOperation = 'saturation'; g.fillStyle = '#808080'; g.fillRect(0, 0, w, h);   // sem cor
    const t = document.createElement('canvas'); t.width = w; t.height = h; t.getContext('2d').drawImage(c, 0, 0);
    g.globalCompositeOperation = 'overlay'; g.globalAlpha = 0.26; g.drawImage(t, 0, 0);   // contraste de cópia
    g.globalCompositeOperation = 'multiply'; g.globalAlpha = 1; const d = Math.round(rnd(222, 250)); g.fillStyle = `rgb(${d},${d},${d})`; g.fillRect(0, 0, w, h);   // cada cópia com a sua densidade
    t.width = t.height = 0;
    return c;
  }
  function feed() {
    if (dead) return;
    const ready = pool.filter((p) => p.state === 'ready');
    // tira da memória as que já passaram e não estão no ecrã (voltam a carregar se for preciso)
    if (ready.length > MAX_PRINTS) ready.filter((p) => !onScreen.has(p)).sort((a, b) => a.used - b.used).slice(0, ready.length - MAX_PRINTS).forEach((p) => { p.print.width = p.print.height = 0; p.print = null; p.state = 'idle'; });
    const want = Math.min(pool.length, nSlots + 3);
    while (inflight < 2 && readyFree().length + inflight < want) {
      const next = pool.filter((p) => p.state === 'idle').sort((a, b) => a.used - b.used)[0];
      if (!next) break;
      next.state = 'loading'; inflight++;
      const img = new Image(); img.decoding = 'async';
      img.onload = () => { inflight--; if (dead) return; try { next.print = makePrint(img); next.state = 'ready'; } catch { next.state = 'failed'; } fill(); feed(); if (still) draw(performance.now()); };
      img.onerror = () => { inflight--; next.state = 'failed'; feed(); };
      img.src = next.url;
    }
  }

  // ---------- painéis ----------
  // cada painel: largura atual (fração do banner), de onde para onde está a ir, e a foto que tem (cell)
  const slots = Array.from({ length: MAX_SLOTS }, () => ({ w: 0, from: 0, to: 0, cell: null }));
  let layT0 = 0, layDur = 1, full = false;
  function layout(n, wantFull) {
    const out = Array(MAX_SLOTS).fill(0);
    if (wantFull || n === 1) { out[Math.floor(Math.random() * n)] = 1; return out; }
    let idx = [...Array(n).keys()];
    if (n >= 3 && Math.random() < 0.3) idx.splice(Math.floor(Math.random() * n), 1);   // às vezes um painel a menos
    const min = 0.14;
    let ws = idx.map(() => rnd(0.6, 1.7)); const s = ws.reduce((a, b) => a + b, 0); ws = ws.map((x) => x / s);
    ws = ws.map((x) => Math.max(min, x)); const s2 = ws.reduce((a, b) => a + b, 0);
    idx.forEach((i, k) => { out[i] = ws[k] / s2; });
    return out;
  }
  function setLayout(target, now, dur = 1100) {
    slots.forEach((s, i) => { s.from = s.w; s.to = target[i]; });
    layT0 = now; layDur = dur;
    slots.forEach((s) => { if (s.to > 0 && !s.cell) s.cell = newCell(s.to * W / Math.max(1, H)); });
  }
  function newCell(aspect = 1.5) {
    const free = readyFree(); if (!free.length) return null;
    // as que passaram há mais tempo primeiro; entre as três primeiras, a que melhor encaixa no painel
    const cand = free.sort((a, b) => a.used - b.used).slice(0, 3);
    const ph = cand.sort((a, b) => Math.abs(Math.log(a.ar / aspect)) - Math.abs(Math.log(b.ar / aspect)))[0];
    onScreen.add(ph); ph.used = performance.now();
    const z0 = rnd(1.03, 1.08), z1 = z0 + rnd(0.05, 0.12), out = Math.random() < 0.35;
    queueMicrotask(feed);
    return { ph, t0: performance.now(), dur: rnd(13000, 19000), z0: out ? z1 : z0, z1: out ? z0 : z1,
      x0: rnd(-0.9, 0.9), y0: rnd(-0.7, 0.7), x1: rnd(-0.9, 0.9), y1: rnd(-0.7, 0.7),
      flash: Math.random() < 0.35 ? 2 : 0, slip: Math.random() < 0.14 ? 4 : 0 };
  }
  const drop = (cell) => { if (cell) { onScreen.delete(cell.ph); cell.ph.used = performance.now(); } };
  function fill() { slots.forEach((s) => { if ((s.to > 0 || s.w > 0) && !s.cell) s.cell = newCell(Math.max(s.to, s.w) * W / Math.max(1, H)); }); }

  // ritmo: um painel corta a cada 2–3,5 s; a cada 4–6 cortes a colagem muda de forma; às vezes uma foto ocupa tudo
  let nextCut = 0, cutsLeft = 5, fullUntil = 0, lastCut = -1;
  function tick(now) {
    if (now - layT0 < layDur) return;
    if (full && now >= fullUntil) { full = false; setLayout(layout(nSlots, false), now); nextCut = now + rnd(2200, 3400); return; }
    if (now < nextCut || full) return;
    if (--cutsLeft <= 0) {
      cutsLeft = Math.round(rnd(4, 6));
      full = nSlots > 1 && Math.random() < 0.22;
      if (full) fullUntil = now + rnd(3200, 4400);
      setLayout(layout(nSlots, full), now, full ? 900 : 1100);
      nextCut = now + rnd(2400, 3600);
      return;
    }
    const act = slots.map((s, i) => [s, i]).filter(([s]) => s.to > 0 && s.cell);
    if (act.length && readyFree().length) {
      // o que está há mais tempo, mas nunca o mesmo duas vezes seguidas
      const [s, i] = act.filter(([, k]) => k !== lastCut || act.length === 1).sort((a, b) => a[0].cell.t0 - b[0].cell.t0)[0];
      const c = newCell(s.to * W / Math.max(1, H));
      if (c) { drop(s.cell); s.cell = c; lastCut = i; }
    }
    nextCut = now + rnd(2000, 3500);
  }

  // ---------- grão, riscos, pó ----------
  function makeGrain() {
    // 4 placas de ruído que se repetem sem costura, um pouco maiores do que o píxel (grão de película, não digital)
    const n = 96, sc = Math.max(1.3, dpr * 1.35), S = Math.round(n * sc);
    grain = [];
    for (let t = 0; t < 4; t++) {
      const sm = document.createElement('canvas'); sm.width = sm.height = n;
      const sg = sm.getContext('2d'); const id = sg.createImageData(n, n); const d = id.data;
      for (let i = 0; i < d.length; i += 4) { const v = 128 + (Math.random() + Math.random() + Math.random() - 1.5) * 96; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; }
      sg.putImageData(id, 0, 0);
      const big = document.createElement('canvas'); big.width = big.height = S * 3;
      const bg = big.getContext('2d'); bg.imageSmoothingEnabled = true;
      for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) bg.drawImage(sm, x * S, y * S, S, S);
      const tile = document.createElement('canvas'); tile.width = tile.height = S;
      tile.getContext('2d').drawImage(big, S, S, S, S, 0, 0, S, S);
      grain.push(ctx.createPattern(tile, 'repeat'));
    }
  }
  const scratches = [], hairs = [];
  function scratchStep() {
    if (scratches.length < 3 && Math.random() < 0.06) {
      const long = Math.random() < 0.18;
      scratches.push({ x: Math.random(), life: long ? Math.round(rnd(50, 140)) : Math.round(rnd(3, 26)), w: rnd(0.5, 1.5), a: rnd(0.16, 0.5),
        light: Math.random() < 0.7, drift: rnd(-0.0012, 0.0012), bend: rnd(-6, 6), y0: Math.random() < 0.3 ? rnd(0, 0.6) : -0.05, y1: Math.random() < 0.3 ? rnd(0.4, 1) : 1.05,
        dash: Math.random() < 0.35 ? [rnd(20, 120), rnd(4, 40)] : null });
    }
    if (Math.random() < 0.03) hairs.push({ life: Math.round(rnd(1, 5)), x: Math.random(), y: Math.random(), len: rnd(14, 48), ang: rnd(0, Math.PI * 2), curl: rnd(-1.2, 1.2), light: Math.random() < 0.25 });
  }
  function drawDirt() {
    ctx.lineCap = 'round';
    for (let i = scratches.length - 1; i >= 0; i--) {
      const s = scratches[i];
      if (--s.life < 0) { scratches.splice(i, 1); continue; }
      s.x += s.drift + rnd(-0.0006, 0.0006);
      const x = s.x * W + rnd(-0.6, 0.6) * dpr;
      ctx.globalAlpha = s.a * rnd(0.55, 1);
      ctx.strokeStyle = s.light ? '#fff' : '#000'; ctx.lineWidth = s.w * dpr;
      ctx.setLineDash(s.dash ? s.dash.map((v) => v * dpr) : []);
      ctx.beginPath(); ctx.moveTo(x, s.y0 * H);
      ctx.bezierCurveTo(x + rnd(-1, 1) * dpr, H * 0.35, x + s.bend * 0.5 * dpr, H * 0.7, x + s.bend * dpr, s.y1 * H);
      ctx.stroke();
    }
    ctx.setLineDash([]);
    // pó: pontos e manchas pequenas que só ficam um fotograma
    const n = Math.random() < 0.5 ? 0 : Math.random() < 0.65 ? 1 : 2 + Math.floor(Math.random() * 3);
    for (let i = 0; i < n; i++) {
      const light = Math.random() < 0.28, r = rnd(0.5, 2.4) * dpr;
      ctx.globalAlpha = light ? rnd(0.35, 0.7) : rnd(0.45, 0.9); ctx.fillStyle = light ? '#fff' : '#000';
      ctx.beginPath(); ctx.ellipse(Math.random() * W, Math.random() * H, r, r * rnd(0.5, 1.3), Math.random() * 3, 0, Math.PI * 2); ctx.fill();
    }
    // cabelos e fios
    for (let i = hairs.length - 1; i >= 0; i--) {
      const h = hairs[i];
      if (--h.life < 0) { hairs.splice(i, 1); continue; }
      const x = h.x * W, y = h.y * H, L = h.len * dpr, ex = x + Math.cos(h.ang) * L, ey = y + Math.sin(h.ang) * L;
      ctx.globalAlpha = h.light ? 0.45 : 0.6; ctx.strokeStyle = h.light ? '#fff' : '#000'; ctx.lineWidth = 0.8 * dpr;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo((x + ex) / 2 + Math.sin(h.ang) * L * h.curl * 0.5, (y + ey) / 2 - Math.cos(h.ang) * L * h.curl * 0.5, ex, ey); ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  // ---------- desenhar um fotograma ----------
  let flick = 0, weaveY = 0, weaveX = 0;
  function drawCell(cell, rx, rw, now) {
    const p = cell.ph.print; if (!p) return;
    const k = Math.min(1, (now - cell.t0) / cell.dur);
    const z = cell.z0 + (cell.z1 - cell.z0) * k;
    const s = Math.max(rw / p.width, H / p.height) * z;
    const dw = p.width * s, dh = p.height * s, ex = dw - rw, ey = dh - H;
    const px = cell.x0 + (cell.x1 - cell.x0) * k, py = cell.y0 + (cell.y1 - cell.y0) * k;
    const dx = rx - ex / 2 + (px * ex) / 2, dy = -ey / 2 + (py * ey) / 2;
    ctx.save(); ctx.beginPath(); ctx.rect(rx, 0, rw, H); ctx.clip();
    if (cell.slip > 0) {
      // fotograma a escorregar na janela: a imagem desce e vê-se a linha preta entre fotogramas
      const off = [0, 0.1, 0.28, 0.55, 0.8][cell.slip] * H, bar = 5 * dpr;
      ctx.drawImage(p, dx, dy + off, dw, dh);
      ctx.drawImage(p, dx, dy + off - H - bar, dw, dh);
      ctx.fillStyle = '#000'; ctx.fillRect(rx, off - bar, rw, bar);
      cell.slip--;
    } else ctx.drawImage(p, dx, dy, dw, dh);
    if (cell.flash > 0) { ctx.globalAlpha = 0.22 * cell.flash; ctx.fillStyle = '#fff'; ctx.fillRect(rx, 0, rw, H); ctx.globalAlpha = 1; cell.flash--; }
    ctx.restore();
  }
  function draw(now) {
    if (!W || !H) return;
    // larguras dos painéis a meio da mudança de forma
    const k = Math.min(1, (now - layT0) / layDur), e = ease(k);
    slots.forEach((s) => { s.w = s.from + (s.to - s.from) * e; if (k >= 1 && s.to === 0 && s.cell) { drop(s.cell); s.cell = null; } });
    ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
    ctx.fillStyle = '#0a0a0b'; ctx.fillRect(0, 0, W, H);
    // a imagem treme na janela do projetor (e de vez em quando dá um salto)
    if (!still) {
      weaveY = weaveY * 0.6 + rnd(-0.9, 0.9) * dpr * 0.4 + (Math.random() < 0.012 ? rnd(-3, 3) * dpr : 0);
      weaveX = weaveX * 0.7 + rnd(-0.4, 0.4) * dpr * 0.3;
    }
    ctx.save(); ctx.translate(weaveX, weaveY);
    const gut = Math.max(2, Math.round(3 * dpr));
    let acc = 0;
    slots.forEach((s) => {
      const x0 = acc * W; acc += s.w; const x1 = acc * W;
      if (!s.cell || x1 - x0 < 2) return;
      const l = x0 < 1 ? x0 : x0 + gut / 2, r = x1 > W - 1 ? x1 : x1 - gut / 2;
      if (r - l > 1) drawCell(s.cell, l, r - l, now);
    });
    ctx.restore();
    // luz do projetor a oscilar
    if (!still) {
      flick = flick * 0.55 + rnd(-0.045, 0.04) + (Math.random() < 0.02 ? rnd(-0.09, 0.07) : 0);
      if (flick > 0) { ctx.globalAlpha = Math.min(0.12, flick); ctx.fillStyle = '#fff'; } else { ctx.globalAlpha = Math.min(0.16, -flick); ctx.fillStyle = '#000'; }
      ctx.fillRect(0, 0, W, H);
    }
    // muito grão
    if (grain.length) {
      const g = grain[frame % grain.length], ox = Math.random() * 300, oy = Math.random() * 300;
      ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = 0.6; ctx.fillStyle = g;
      ctx.save(); ctx.translate(-ox, -oy); ctx.fillRect(0, 0, W + ox, H + oy); ctx.restore();
      ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
    }
    if (!still) { scratchStep(); drawDirt(); }
  }

  // ---------- tamanho, arranque e paragem ----------
  function resize() {
    const cw = host.clientWidth, ch = host.clientHeight;
    if (!cw || !ch) return;
    const ndpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const nw = Math.round(cw * ndpr), nh = Math.round(ch * ndpr);
    if (nw === W && nh === H) return;
    const firstDpr = dpr !== ndpr || !grain.length;
    W = cv.width = nw; H = cv.height = nh; dpr = ndpr;
    printMax = Math.max(printMax, Math.min(1600, Math.ceil(Math.max(W * 0.75, H * 1.9))));
    if (firstDpr) makeGrain();
    const n = cw >= 1100 ? 4 : cw >= 720 ? 3 : cw >= 440 ? 2 : 1;
    if (n !== nSlots) {
      nSlots = n;
      slots.forEach((s, i) => { if (i >= n && s.cell) { drop(s.cell); s.cell = null; } });
      const l = layout(n, false); slots.forEach((s, i) => { s.w = s.from = s.to = l[i]; });
      layT0 = 0; layDur = 1; full = false; fill(); feed();
    }
    draw(performance.now());
  }
  let raf = 0, last = 0, visible = true;
  function loop(now) {
    raf = 0;
    if (!host.isConnected) { destroy(); return; }
    if (!visible || document.hidden) return;
    raf = requestAnimationFrame(loop);
    if (now - last < 1000 / FPS - 3) return;
    last = now; frame++;
    fill(); tick(now); draw(now);
  }
  const start = () => { if (!still && !raf && !dead) raf = requestAnimationFrame(loop); };
  const ro = new ResizeObserver(() => { if (!host.isConnected) { destroy(); return; } resize(); });
  ro.observe(host);
  const io = new IntersectionObserver((es) => { visible = es[es.length - 1].isIntersecting; if (visible) start(); });
  io.observe(host);
  const onVis = () => { if (!document.hidden) start(); };
  document.addEventListener('visibilitychange', onVis);
  resize(); feed(); start();

  function destroy() {
    if (dead) return; dead = true;
    if (raf) cancelAnimationFrame(raf); raf = 0;
    ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', onVis);
    pool.forEach((p) => { if (p.print) { p.print.width = p.print.height = 0; p.print = null; } });
    cv.remove(); shade.remove();
  }
  return { destroy, get count() { return pool.length; } };
}

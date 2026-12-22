// Captura guiada da cara: a câmara do telemóvel ou do computador mostra a pessoa e pede cinco posições. Cada foto tira-se
// sozinha quando a cabeça está na posição, quieta, focada e com luz. As imagens não saem do aparelho.
import { loadMesh } from './facephoto.js';

// yaw: graus lidos pelo MediaPipe (uma cabeça a 52° lê-se como 33 a 37), positivo quando a pessoa vira a cabeça para a esquerda dela
export const POSES = [['f', 'Olha em frente', -9, 9], ['e', 'Vira um pouco para a tua esquerda', 14, 30], ['d', 'Vira um pouco para a tua direita', -30, -14], ['pe', 'Agora mais, quase de perfil, para a esquerda', 31, 80], ['pd', 'E quase de perfil, para a direita', -80, -31]];
const med = (a) => { const s = [...a].sort((x, y) => x - y); return s[s.length >> 1] || 0; };
// o que está mal numa imagem: null quando dá para fotografar
export function judge({ lm, w, h, light, side, sharp, moved }, pose) {
  if (!lm) return 'Põe a cara no meio da imagem'; const size = Math.hypot(lm[10][0] - lm[152][0], lm[10][1] - lm[152][1]) / Math.min(w, h); const cx = lm[1][0] / w, cy = lm[1][1] / h;
  if (size < (pose[0] === 'f' ? 0.28 : 0.25)) return 'Chega mais perto'; if (size > 0.82) return 'Afasta um pouco'; if (cx < 0.2 || cx > 0.8 || cy < 0.2 || cy > 0.85) return 'Põe a cara no meio da imagem'; if (light < 62) return 'Está escuro: procura mais luz'; if (light > 236) return 'Tem luz a mais na cara'; if (pose[0] === 'f' && side > 2.1) return 'A luz vem muito de lado: vira-te para a janela';
  const y = yawOf(lm); if (y < pose[2]) return pose[0] === 'f' ? 'Olha em frente' : pose[3] < 0 ? 'Vira um pouco menos' : 'Vira um pouco mais'; if (y > pose[3]) return pose[0] === 'f' ? 'Olha em frente' : pose[3] < 0 ? 'Vira um pouco mais' : 'Vira um pouco menos'; if (moved > 0.012) return 'Fica quieto'; if (sharp < 3.2) return 'Está desfocado: fica quieto'; return null;
}
export const yawOf = (lm) => (Math.atan2(lm[454][2] - lm[234][2], lm[454][0] - lm[234][0]) * 180) / Math.PI;
export function measure(cv, lm, last) {
  const w = cv.width, h = cv.height; if (!lm) return { lm: null, w, h }; const g = cv.getContext('2d', { willReadFrequently: true }); const d = g.getImageData(0, 0, w, h).data; const L = (x, y) => { x = Math.max(1, Math.min(w - 2, Math.round(x))); y = Math.max(1, Math.min(h - 2, Math.round(y))); const i = (y * w + x) * 4; return 0.3 * d[i] + 0.59 * d[i + 1] + 0.11 * d[i + 2]; };
  const at = (l) => med(l.map((i) => L(lm[i][0], lm[i][1]))); const a = at([50, 101, 205, 117]), b = at([280, 330, 425, 346]); const light = Math.max(a, b);
  // nitidez: contraste fino à volta dos olhos, em relação à luz
  const s = Math.hypot(lm[10][0] - lm[152][0], lm[10][1] - lm[152][1]); let q = 0, n = 0; for (const e of [33, 133, 362, 263, 159, 386]) for (let y = -0.05; y <= 0.05; y += 0.0125) for (let x = -0.07; x <= 0.07; x += 0.0125) { const X = lm[e][0] + x * s, Y = lm[e][1] + y * s; q += Math.abs(4 * L(X, Y) - L(X - 1, Y) - L(X + 1, Y) - L(X, Y - 1) - L(X, Y + 1)); n++; }
  let moved = 1; if (last) { let m = 0; for (const i of [1, 33, 263, 152, 10]) m = Math.max(m, Math.hypot(lm[i][0] - last[i][0], lm[i][1] - last[i][1])); moved = m / s; }
  return { lm, w, h, light, side: Math.max(a, b) / Math.max(4, Math.min(a, b)), sharp: ((q / n) / Math.max(30, light)) * 100, moved };
}

export function capture(host, onDone, onCancel) {
  const shots = []; let k = 0, stream = null, face = 'user', live = true, last = null, good = 0, busy = false, dead = false, since = 0;
  host.innerHTML = `<div class="fc"><div class="fc-v"><video playsinline muted autoplay></video><div class="fc-oval" data-o></div><p class="fc-msg" data-m aria-live="polite">A ligar a câmara…</p></div>
    <div class="fc-dots">${POSES.map((p) => `<i data-d="${p[0]}"></i>`).join('')}</div>
    <div class="row between wrap-gap"><button type="button" class="btn ghost sm" data-x>Cancelar</button><div class="row wrap-gap"><button type="button" class="btn ghost sm" data-sw>Trocar câmara</button><button type="button" class="btn ghost sm" data-skip>Saltar</button><button type="button" class="btn primary sm" data-shot>Tirar já</button></div></div></div>`;
  const $ = (q) => host.querySelector(q); const v = $('video'), msg = (t, c = '') => { const e = $('[data-m]'); if (e) { e.textContent = t; e.dataset.c = c; } const o = $('[data-o]'); if (o) o.dataset.c = c; };
  const stop = () => { live = false; stream?.getTracks().forEach((t) => t.stop()); stream = null; };
  const close = () => { dead = true; stop(); };
  async function open() {
    stop(); live = true; try { stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: face, width: { ideal: 1920 }, height: { ideal: 1080 } } }); if (dead) return stop(); v.srcObject = stream; v.style.transform = face === 'user' ? 'scaleX(-1)' : ''; await v.play(); msg(POSES[k][1]); loop(); }
    catch { msg('Não consegui ligar a câmara. Confirma a autorização do browser, ou escolhe fotos.', 'bad'); }
  }
  const small = document.createElement('canvas'); let fm = null; const read = (cv) => new Promise((res) => { fm.onResults((r) => res(r.multiFaceLandmarks?.[0]?.slice(0, 468).map((p) => [p.x * cv.width, p.y * cv.height, p.z * cv.width]) || null)); fm.send({ image: cv }).catch(() => res(null)); });
  function snap() { const c = document.createElement('canvas'); c.width = v.videoWidth; c.height = v.videoHeight; c.getContext('2d', { willReadFrequently: true }).drawImage(v, 0, 0); return c; }
  function next(cv) { if (cv) shots.push(cv); $(`[data-d="${POSES[k][0]}"]`)?.classList.add(cv ? 'ok' : 'no'); k++; good = 0; if (k >= POSES.length) { close(); onDone(shots); return; } $('.fc-v')?.classList.add('flash'); setTimeout(() => $('.fc-v')?.classList.remove('flash'), 180); msg(POSES[k][1]); }
  async function loop() {
    try { fm ||= await loadMesh(); fm.reset(); } catch { msg('Não consegui carregar o leitor de caras.', 'bad'); return; }
    while (live && host.isConnected) {
      if (v.readyState >= 2 && !busy && v.videoWidth) { const s = 480 / Math.max(v.videoWidth, v.videoHeight); small.width = Math.round(v.videoWidth * s); small.height = Math.round(v.videoHeight * s); small.getContext('2d', { willReadFrequently: true }).drawImage(v, 0, 0, small.width, small.height); const lm = await read(small); if (!live || k >= POSES.length) break; const q = measure(small, lm, last), bad = judge(q, POSES[k]); last = lm; if (bad) { good = 0; msg(bad === 'Olha em frente' || bad.startsWith('Vira um pouco m') ? `${POSES[k][1]}${bad.startsWith('Vira') ? `. ${bad}` : ''}` : bad, 'wait'); } else { if (!good++) since = performance.now(); msg('Assim mesmo, fica quieto', 'ok'); if (good >= 2 && performance.now() - since > 450) { next(snap()); await new Promise((r) => setTimeout(r, 700)); last = null; } } }
      await new Promise((r) => setTimeout(r, 60));
    }
    if (!host.isConnected) stop();
  }
  $('[data-x]').onclick = () => { close(); onCancel?.(); }; $('[data-sw]').onclick = () => { face = face === 'user' ? 'environment' : 'user'; open(); }; $('[data-skip]').onclick = () => next(null); $('[data-shot]').onclick = () => { if (v.videoWidth) next(snap()); }; open(); return { stop: close };
}

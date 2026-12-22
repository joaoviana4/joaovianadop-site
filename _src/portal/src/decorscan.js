// Scan do décor: a pessoa filma a sala com o telemóvel (Scaniverse, gratuito) e larga aqui o ficheiro. O Studio endireita-o,
// mede a sala, faz a maquete e guarda o scan no projeto, para se ver o sítio verdadeiro dentro do 3D.
import { sb, esc, modal, toast, ICON, BUCKET } from './lib.js';
import { fitRoom, rescale } from './roomfit.js';
import { roomItems } from './maquete.js';

const fm = (v) => v.toLocaleString('pt-PT', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); const mb = (b) => `${(b / 1e6).toLocaleString('pt-PT', { maximumFractionDigits: 1 })} MB`;
const uid = () => Math.random().toString(36).slice(2, 10);
export function planSvg(room) {
  const c = room.cantos, xs = c.map((p) => p[0]), ys = c.map((p) => p[1]); const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), g = 0.62; const n = c.length; const mid = [(x0 + x1) / 2, (y0 + y1) / 2]; void mid;
  const wall = (i) => { const p = c[i], q = c[(i + 1) % n], L = Math.hypot(q[0] - p[0], q[1] - p[1]); return { p, q, L, u: [(q[0] - p[0]) / L, (q[1] - p[1]) / L] }; };
  return `<svg class="ds-plan" viewBox="${x0 - g} ${y0 - g} ${x1 - x0 + 2 * g} ${y1 - y0 + 2 * g}" role="img" aria-label="Planta da sala"><polygon points="${c.map((p) => p.join(',')).join(' ')}" class="ds-room"/>${room.moveis.map((m) => `<rect class="ds-mov" x="${m.x - m.largura / 2}" y="${m.y - m.fundo / 2}" width="${m.largura}" height="${m.fundo}"/>`).join('')}
    ${room.aberturas.map((o) => { const w = wall(o.parede); const a = [w.p[0] + w.u[0] * (o.a - o.largura / 2), w.p[1] + w.u[1] * (o.a - o.largura / 2)], b = [w.p[0] + w.u[0] * (o.a + o.largura / 2), w.p[1] + w.u[1] * (o.a + o.largura / 2)]; return `<line class="ds-ab ${o.tipo}" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`; }).join('')}
    ${c.map((_, i) => { const w = wall(i); if (w.L < 0.5) return ''; const m = [(w.p[0] + w.q[0]) / 2 + w.u[1] * 0.3, (w.p[1] + w.q[1]) / 2 - w.u[0] * 0.3]; const v = Math.abs(w.u[1]) > 0.7; return `<text x="${m[0]}" y="${m[1]}" ${v ? `transform="rotate(-90 ${m[0]} ${m[1]})"` : ''} text-anchor="middle" dominant-baseline="middle">${fm(w.L)}</text>`; }).join('')}</svg>`;
}

export function decorScanModal({ project, data, onUse }) {
  const m = modal(`<h2>Scan do décor</h2><div data-ds></div>`, { wide: true }); const box = m.el.querySelector('[data-ds]'); let bytes = null, name = '', pts = null, fit = null, engine = null, opt = {};
  const start = (msg = '') => {
    box.innerHTML = `${msg ? `<p class="lm-warn">${esc(msg)}</p>` : ''}<ol class="ds-steps"><li>No telemóvel, abre o <a href="https://scaniverse.com" target="_blank" rel="noopener">Scaniverse</a> (gratuito) e escolhe <b>Splat</b>.</li><li>Dá uma volta devagar à sala, com as luzes acesas. Apanha os cantos, o chão e o teto.</li><li>Exporta em <b>SPZ</b> e abre aqui o ficheiro.</li></ol>
      <label class="btn primary lm-fp-pick">${ICON.image || ''} Abrir o scan<input type="file" accept=".spz,.ply,.splat,.ksplat" data-dsf class="vh"></label>
      <details class="lm-more ds-pc"><summary>Só tenho fotos</summary><p class="small muted">O medidor corre no teu PC com placa NVIDIA e transforma 10 a 40 fotos da sala num ficheiro que se abre aqui. As fotos não saem do computador.</p><a class="btn ghost sm" href="${import.meta.env.BASE_URL}medidor/medidor-de-salas.zip" download>Descarregar o medidor (Windows)</a></details>`;
    box.querySelector('[data-dsf]').addEventListener('change', (e) => { const f = e.target.files?.[0]; if (f) read(f); });
  };
  async function read(f) {
    if (!/\.(spz|ply|splat|ksplat)$/i.test(f.name)) return start('Esse ficheiro não é um scan. Exporta em SPZ ou PLY.'); if (f.size > 6e8) return start('O ficheiro passa de 600 MB. Exporta em SPZ, que é muito mais leve.');
    box.innerHTML = '<p class="muted" data-dst>A abrir o scan…</p>'; const step = (t) => { const x = box.querySelector('[data-dst]'); if (x) x.textContent = t; return new Promise((r) => setTimeout(r, 30)); };
    try { bytes = new Uint8Array(await f.arrayBuffer()); name = f.name; engine = await import('./scan3d.js'); const mesh = await engine.openSplat(bytes.slice(), name); await step('A medir a sala…'); pts = engine.pointsOf(mesh); mesh.dispose(); opt = {}; measure(); } catch (e) { start(e?.message || 'Não consegui abrir este scan.'); }
  }
  function measure() { try { fit = fitRoom(pts.P, pts.C, opt); } catch (e) { return start(e.message); } result(); }
  function result() {
    const F = fit.room, had = data.items.some((x) => x.mq); const st = result.st ||= { maq: true };
    box.innerHTML = `<div class="ds-res">${planSvg(F)}<div><p class="sp-big"><b>${fm(fit.info.largura)} × ${fm(fit.info.fundo)} m</b></p><p class="muted">Altura ${fm(F.altura)} m${fit.info.teto ? '' : ' (o teto não aparece no scan)'} · ${F.aberturas.length} ${F.aberturas.length === 1 ? 'vão' : 'vãos'} · ${F.moveis.length} ${F.moveis.length === 1 ? 'volume' : 'volumes'}</p>
      ${fit.info.supostas.length ? '<p class="small lm-warn">Há uma parede que o scan não apanhou: confirma essa medida.</p>' : ''}
      <label class="mini">Medida real da parede maior (m)<input data-dsm inputmode="decimal" placeholder="${fm(Math.max(fit.info.largura, fit.info.fundo))}"></label>
      <label class="check"><input type="checkbox" data-dsq ${st.maq ? 'checked' : ''}> Fazer também a maquete${had ? ' (troca a sala que está no mapa)' : ''}</label>
      <button type="button" class="link-btn small" data-dsu>Está de pernas para o ar</button></div></div>
      <p class="small muted">O scan traz a luz do dia em que foi feito. Serve para ver o sítio e enquadrar; a luz do mapa estuda-se na maquete.</p>
      <div class="row end lm-fp-acts"><button type="button" class="btn ghost" data-dsb>Outro ficheiro</button><button type="button" class="btn primary" data-dsok>Usar</button></div>`;
    box.querySelector('[data-dsm]').addEventListener('change', (e) => { const v = parseFloat(String(e.target.value).replace(',', '.')); if (!(v > 0.5 && v < 60)) return; fit = rescale(fit, v / Math.max(fit.info.largura, fit.info.fundo)); result(); });
    box.querySelector('[data-dsq]').onchange = (e) => { st.maq = e.target.checked; }; box.querySelector('[data-dsu]').onclick = () => { opt = { upside: !opt.upside }; measure(); }; box.querySelector('[data-dsb]').onclick = () => start(); box.querySelector('[data-dsok]').onclick = () => use(st.maq);
  }
  async function use(maq) {
    const ok = box.querySelector('[data-dsok]'); ok.disabled = true; ok.textContent = 'A preparar…'; const F = fit.room, xs = F.cantos.map((p) => p[0]), zs = F.cantos.map((p) => p[1]); const g = 0.6;
    try {
      const out = await engine.packScan(bytes.slice(), name, fit.place, [[Math.min(...xs) - g, -0.4, Math.min(...zs) - g], [Math.max(...xs) + g, F.altura + 0.4, Math.max(...zs) + g]]);
      if (out.length > 5e7) throw new Error(`O scan ficou com ${mb(out.length)}; o máximo são 50 MB. Faz um scan mais curto.`);
      ok.textContent = `A guardar (${mb(out.length)})…`; const path = `${project.id}/scans/${uid()}${uid()}.spz`; const { error } = await sb.storage.from(BUCKET).upload(path, new Blob([out], { type: 'application/octet-stream' }), { cacheControl: '31536000', contentType: 'application/octet-stream', upsert: false }); if (error) throw error;
      const items = maq ? roomItems(F, { id: () => uid() }) : null; m.close(); onUse({ scan: { path, name: name.replace(/\.[^.]+$/, '').slice(0, 60), size: out.length, x: 0, y: 0, rot: 0, h: F.altura, c: F.cantos }, items }); toast('Scan guardado no projeto.');
    } catch (e) { ok.disabled = false; ok.textContent = 'Usar'; toast(e?.message || 'Não consegui guardar o scan.'); }
  }
  start(); return m;
}

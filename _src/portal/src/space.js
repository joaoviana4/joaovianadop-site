// Espaço e fotos: quanto ocupam os ficheiros da pessoa e uma limpeza que troca as fotos por versões mais leves. Corre tudo no
// browser, com a conta de quem a faz (só mexe no que pode editar). Os originais podem guardar-se antes num ZIP.
import { sb, esc, modal, toast } from './lib.js';

const DONE_KEY = 'portal-space-skip', MAX = 2400, Q = 0.82;
const mb = (b) => (b >= 1e6 ? `${(b / 1e6).toLocaleString('pt-PT', { maximumFractionDigits: b > 2e7 ? 0 : 1 })} MB` : `${Math.max(1, Math.round(b / 1e3))} KB`);
const isPhoto = (f) => /^image\/(jpeg|webp)$/.test(f.mime || ''); // os PNG podem ter transparência: ficam como estão
const key = (f) => `${f.bucket}/${f.name}`;
const skips = () => { try { return new Set(JSON.parse(localStorage.getItem(DONE_KEY) || '[]')); } catch { return new Set(); } };
const saveSkips = (s) => { try { localStorage.setItem(DONE_KEY, JSON.stringify([...s].slice(-4000))); } catch { /* sem armazenamento */ } };

export async function listFiles() { const { data, error } = await sb.rpc('my_files'); if (error) throw new Error(error.message); return data || []; }
export async function shrink(blob, mime) {
  const im = await createImageBitmap(blob); const k = Math.min(1, MAX / Math.max(im.width, im.height)); const cv = document.createElement('canvas'); cv.width = Math.round(im.width * k); cv.height = Math.round(im.height * k); const g = cv.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(im, 0, 0, cv.width, cv.height); im.close?.();
  const out = await new Promise((r) => cv.toBlob(r, mime, mime === 'image/jpeg' ? 0.84 : Q)); cv.width = cv.height = 0; return out && out.type === mime ? out : null;
}
const get = async (f) => { const { data, error } = await sb.storage.from(f.bucket).download(f.name); if (error) throw error; return data; };
async function pool(list, n, fn) { let i = 0; await Promise.all(Array.from({ length: n }, async () => { while (i < list.length) { const x = list[i++]; await fn(x); } })); }

export async function spaceModal() {
  const m = modal('<h2>Espaço e fotos</h2><div data-sp><p class="muted">A ver os ficheiros…</p></div>', { wide: true }); const box = m.el.querySelector('[data-sp]'); let stop = false, files;
  m.el.addEventListener('click', (e) => { if (e.target.closest('[data-close]')) stop = true; });
  try { files = await listFiles(); } catch (e) { box.innerHTML = `<p class="error">${esc(e.message)}</p>`; return; }
  const sum = (l) => l.reduce((a, f) => a + (+f.size || 0), 0); const photos = files.filter(isPhoto); const sk = skips(); const todo = photos.filter((f) => f.cache !== 'max-age=31536000' && +f.size > 25e3 && !sk.has(key(f)));
  // a confirmação faz-se nesta mesma janela (abrir outra fechava esta)
  const ask = (q, txt, okLabel) => new Promise((res) => { box.innerHTML = `<h3>${esc(q)}</h3><p>${esc(txt)}</p><div class="row end"><button type="button" class="btn ghost" data-no>Cancelar</button><button type="button" class="btn primary" data-yes>${esc(okLabel)}</button></div>`; box.querySelector('[data-no]').onclick = () => res(false); box.querySelector('[data-yes]').onclick = () => res(true); });
  const home = () => {
    box.innerHTML = `<p class="sp-big"><b>${mb(sum(files))}</b> <span class="muted">em ${files.length} ficheiros teus · ${mb(sum(photos))} são fotos</span></p>
      ${todo.length ? `<p>${todo.length} fotos (${mb(sum(todo))}) ainda se podem compactar.</p><div class="row end"><button type="button" class="btn primary" data-try>Ver quanto poupo</button></div>` : '<p class="muted">As fotos já estão compactadas. As novas entram logo leves.</p>'}`;
    box.querySelector('[data-try]')?.addEventListener('click', sample);
  };
  async function sample() {
    box.innerHTML = '<p class="muted" data-st>A experimentar em algumas fotos… nada é mudado.</p>'; const big = [...todo].sort((a, b) => b.size - a.size); const pick = [...big.slice(0, 3), ...Array.from({ length: Math.min(13, Math.max(0, big.length - 3)) }, (_, i) => big[3 + Math.floor((i * (big.length - 3)) / 13)])]; let a = 0, b = 0; const ex = [];
    await pool(pick, 4, async (f) => { try { const o = await get(f); const n = await shrink(o, f.mime); a += o.size; b += n && n.size < o.size * 0.85 ? n.size : o.size; if (n && n.size < o.size * 0.85 && ex.length < 3) ex.push([o, n]); } catch { /* fica de fora da conta */ } });
    if (!m.el.isConnected || stop) return; if (!a) { box.innerHTML = '<p class="error">Não consegui abrir as fotos.</p>'; return; } const save = sum(todo) * (1 - b / a);
    if (b > a * 0.95) { box.innerHTML = '<p>As fotos já estão quase no mínimo: não vale a pena compactar mais.</p>'; return; }
    box.innerHTML = `<p class="sp-big">Poupas cerca de <b>${mb(save)}</b> <span class="muted">(${Math.round(100 * (1 - b / a))}%)</span></p>
      ${ex.length ? `<p class="muted small">Três exemplos: antes à esquerda, depois à direita. Clica para ver em grande.</p><div class="sp-ex">${ex.map(([o, n], i) => `<figure><button type="button" data-ex="${i}:0"><img alt="Antes" src="${URL.createObjectURL(o)}"></button><button type="button" data-ex="${i}:1"><img alt="Depois" src="${URL.createObjectURL(n)}"></button><figcaption>${mb(o.size)} → ${mb(n.size)}</figcaption></figure>`).join('')}</div>` : ''}
      <label class="check"><input type="checkbox" data-zip checked> Guardar antes os originais num ZIP no meu computador (${mb(sum(todo))})</label>
      <p class="muted small">As fotos ficam no mesmo sítio, com o mesmo aspeto, até ${MAX} píxeis. Sem o ZIP não há forma de voltar aos originais.</p>
      <div class="row end"><button type="button" class="btn ghost" data-back>Voltar</button><button type="button" class="btn primary" data-go>Compactar ${todo.length} fotos</button></div>`;
    box.querySelectorAll('[data-ex]').forEach((x) => { x.onclick = () => window.open(x.querySelector('img').src, '_blank', 'noopener'); }); box.querySelector('[data-back]').onclick = home; box.querySelector('[data-go]').onclick = async () => { const zip = box.querySelector('[data-zip]').checked; if (await ask(`Trocar ${todo.length} fotos por versões mais leves?`, zip ? 'Os originais descarregam-se primeiro para o teu computador.' : 'Escolheste não guardar os originais: não dá para voltar atrás.', 'Compactar')) run(zip); else home(); };
  }
  async function run(zip) {
    const bar = (t, n) => { box.innerHTML = `<p data-st>${esc(t)}</p><progress max="${todo.length}" value="${n}" class="sp-bar"></progress><p class="muted small">Deixa esta janela aberta.</p>`; }; const keep = new Map(); let n = 0;
    if (zip) { // primeiro todos os originais, e só depois de o ZIP estar feito é que se muda alguma coisa
      const { zipSync } = await import('fflate'); let part = {}, size = 0, no = 1; const flush = () => { if (!size) return; const u = URL.createObjectURL(new Blob([zipSync(part, { level: 0 })], { type: 'application/zip' })); const a = document.createElement('a'); a.href = u; a.download = `portal-fotos-originais-${new Date().toISOString().slice(0, 10)}-${no++}.zip`; a.click(); setTimeout(() => URL.revokeObjectURL(u), 60000); part = {}; size = 0; };
      bar('A descarregar os originais…', 0); let bad = 0; await pool(todo, 5, async (f) => { if (stop) return; try { const o = await get(f); part[key(f)] = new Uint8Array(await o.arrayBuffer()); size += o.size; keep.set(key(f), o); if (size > 1.5e8) flush(); } catch { bad++; } n++; const p = box.querySelector('progress'); if (p) p.value = n; });
      if (stop) return; flush(); if (!(await ask(`${keep.size} originais descarregados`, `${bad ? `${bad} não abriram e ficam como estão. ` : ''}Confirma que o ZIP está na pasta das transferências antes de continuar.`, 'Está lá, continua'))) return home();
    }
    let a = 0, b = 0, ok = 0, fail = 0; n = 0; bar('A compactar…', 0); const list = zip ? todo.filter((f) => keep.has(key(f))) : todo;
    await pool(list, 3, async (f) => {
      if (stop) return; try { const o = keep.get(key(f)) || (await get(f)); keep.delete(key(f)); const s = await shrink(o, f.mime); if (!s || s.size > o.size * 0.85) sk.add(key(f)); else { const { error } = await sb.storage.from(f.bucket).update(f.name, s, { contentType: f.mime, cacheControl: '31536000', upsert: true }); if (error) throw error; a += o.size; b += s.size; ok++; f.size = s.size; f.cache = 'max-age=31536000'; } } catch { fail++; }
      n++; const p = box.querySelector('progress'); if (p) { p.value = n; box.querySelector('[data-st]').textContent = `A compactar… ${n} de ${list.length} · ${mb(a - b)} poupados`; }
    });
    saveSkips(sk); if (!m.el.isConnected) { if (ok) toast(`${ok} fotos compactadas: ${mb(a - b)} poupados.`); return; }
    box.innerHTML = `<p class="sp-big"><b>${mb(a - b)}</b> <span class="muted">poupados em ${ok} fotos</span></p>${list.length - ok - fail > 0 ? `<p class="muted small">${list.length - ok - fail} já estavam leves e ficaram iguais.</p>` : ''}${fail ? `<p class="muted small">${fail} não deu para mudar (podem ser de projetos onde só vês).</p>` : ''}`;
  }
  home();
}

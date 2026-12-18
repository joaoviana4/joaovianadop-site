// Filtro das imagens de um board (sobretudo moodboards): por etiqueta, por cor e por cena, e a "cor por cena"
// (a paleta de cada cena, tirada das imagens ligadas a ela). As imagens que não batem ficam esbatidas no sítio.
// As etiquetas e a cena põem-se no visualizador (duplo clique numa imagem → Análise).
import { esc, ICON } from './lib.js';

export function mountBoardFilter(host, board) {
  const btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'pv-flt'; btn.hidden = true;
  btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-haspopup', 'dialog'); btn.title = 'Filtrar as imagens por etiqueta, cor ou cena';
  const pop = document.createElement('div');
  pop.className = 'bf-pop'; pop.hidden = true; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', 'Filtrar as imagens do board');
  host.append(btn, pop);
  let an = null, cols = null, byScene = null, prog = null, scenes = [];
  const on = () => { const f = board.filter(); return !!(f.tags.length || f.color || f.scene); };

  function drawBtn() {
    const n = board.images().length, active = on();
    btn.hidden = n < 2 && !active;
    btn.classList.toggle('on', active);
    btn.innerHTML = `${ICON.sliders}<span>${active ? `${board.matches()} de ${n} imagens` : 'Filtrar imagens'}</span>`;
  }
  const chip = (attr, val, label, act, extra = '') => `<button type="button" class="bf-chip ${act ? 'on' : ''}" ${attr}="${esc(val)}" aria-pressed="${act}">${extra}${esc(label)}</button>`;
  function draw() {
    if (pop.hidden) return;
    const f = board.filter(), imgs = board.images(), n = board.matches();
    const counts = new Map(); imgs.forEach((it) => (it.data.tags || []).forEach((t) => counts.set(t, (counts.get(t) || 0) + 1)));
    const tags = an ? an.sortTags(counts.keys()) : [...counts.keys()];
    f.tags.forEach((t) => { if (!counts.has(t)) tags.push(t); });
    const tiles = (byScene || []).map((s) => `<button type="button" class="bf-sc ${f.scene === s.id ? 'on' : ''}" data-scene="${esc(s.id)}" aria-pressed="${f.scene === s.id}">
      <span class="bf-bands">${s.pal.map((c) => `<i style="background:${c.hex};width:${(c.share * 100).toFixed(2)}%"></i>`).join('')}</span>
      <span class="bf-st"><b>${esc(s.num)}</b><span>${esc(s.name)}</span><em>${s.n}</em></span></button>`).join('');
    pop.innerHTML = `<div class="bf-h"><b>Filtrar imagens</b><span class="bf-n">${on() ? `${n} de ${imgs.length}` : `${imgs.length} imagens`}</span>${on() ? '<button type="button" class="bf-clear" data-clear>Limpar</button>' : ''}<button type="button" class="bf-x" data-x aria-label="Fechar">${ICON.close}</button></div>
      <h4>Etiquetas</h4>
      ${tags.length ? `<div class="bf-chips">${tags.map((t) => chip('data-tag', t, `${t} ${counts.get(t) || 0}`, f.tags.includes(t))).join('')}</div>` : '<p class="bf-note">Ainda nenhuma imagem tem etiquetas. Abre uma imagem (duplo clique) e carrega em <b>Análise</b> para as pôr.</p>'}
      <h4>Cores do board</h4>
      ${cols ? `<div class="bf-dots">${cols.map((c) => `<button type="button" class="bf-dot ${f.color === c.hex ? 'on' : ''}" data-color="${c.hex}" style="background:${c.hex}" title="Mostrar as imagens com ${c.hex}" aria-label="Filtrar pela cor ${c.hex}"></button>`).join('')}<label class="bf-pick" title="Escolher outra cor">${ICON.plus}<input type="color" data-pick value="${(f.color || '#c8772f').toLowerCase()}" aria-label="Escolher uma cor para filtrar"></label></div>${f.color && !cols.some((c) => c.hex === f.color) ? `<p class="bf-note"><span class="bf-sw" style="background:${f.color}"></span>${f.color}</p>` : ''}`
        : `<p class="bf-note">${prog ? `A ler as cores das imagens… ${prog[0]} de ${prog[1]}` : 'A ler as cores das imagens…'}</p>`}
      ${tiles ? `<h4>Cor por cena</h4><div class="bf-scs">${tiles}</div>` : ''}
      <p class="bf-note">As imagens que não batem ficam esbatidas no sítio. As cores são lidas neste aparelho.</p>`;
  }
  async function prepare() {
    an ||= await import('./refan.js');
    scenes = await board.scenes();
    draw();
    const pals = await board.loadPals((a, b) => { prog = [a, b]; if (!cols) draw(); });
    const imgs = board.images();
    cols = an.mergePalettes(imgs.map((it) => pals.get(it.id)).filter(Boolean), 10);
    const groups = new Map(); imgs.forEach((it) => { if (it.data.scene) (groups.get(it.data.scene) || groups.set(it.data.scene, []).get(it.data.scene)).push(it); });
    byScene = [...groups.entries()].map(([id, list]) => {
      const s = scenes.find((x) => x.id === id);
      return { id, pos: s ? s.position ?? 0 : 1e9, num: s?.number ? String(s.number) : '–', name: s?.heading || 'Cena', n: list.length, pal: an.mergePalettes(list.map((it) => pals.get(it.id)).filter(Boolean), 5) };
    }).sort((a, b) => a.pos - b.pos);
    draw();
  }
  const open = () => { pop.hidden = false; btn.setAttribute('aria-expanded', 'true'); cols = null; byScene = null; prog = null; draw(); prepare(); };
  const close = () => { pop.hidden = true; btn.setAttribute('aria-expanded', 'false'); };
  btn.addEventListener('click', () => (pop.hidden ? open() : close()));
  pop.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    const f = board.filter(), d = b.dataset;
    if ('x' in d) return close();
    if ('clear' in d) return board.setFilter({ tags: [], color: null, scene: null });
    if (d.tag != null) { const t = new Set(f.tags); if (t.has(d.tag)) t.delete(d.tag); else t.add(d.tag); return board.setFilter({ tags: [...t] }); }
    if (d.color) return board.setFilter({ color: f.color === d.color ? null : d.color });
    if (d.scene) return board.setFilter({ scene: f.scene === d.scene ? null : d.scene });
  });
  pop.addEventListener('change', (e) => { if (e.target.matches('[data-pick]')) board.setFilter({ color: e.target.value }); });
  const outside = (e) => { if (!pop.hidden && !e.target.closest('.bf-pop, .pv-flt')) close(); };
  const esc2 = (e) => { if (e.key === 'Escape' && !pop.hidden) { e.stopPropagation(); close(); } };
  document.addEventListener('pointerdown', outside, true); document.addEventListener('keydown', esc2, true);
  const off = board.onFilter(() => { drawBtn(); draw(); });
  drawBtn();
  return () => { off(); document.removeEventListener('pointerdown', outside, true); document.removeEventListener('keydown', esc2, true); btn.remove(); pop.remove(); };
}

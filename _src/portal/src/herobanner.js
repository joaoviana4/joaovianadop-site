import { sb, esc, toast, ICON, state, signedUrls, knownUrl, greeting, compressImage, saveLater, modal } from './lib.js';
import { FLAVOR } from './flavor.js';
import { mountReel } from './heroreel.js';

// Banner do início ("Boa tarde, nome"): cada pessoa escolhe o seu. Fica no perfil (profiles.prefs.hero):
// { img: <caminho da imagem>, pos: 0–100 (enquadramento vertical), color, title, kicker,
//   size: 'compact' | 'normal' | 'tall', grain: true/false, reel: <id do projeto> | null }
// reel: a colagem animada das fotos de um projeto (studio.project_reels), que só aparece a quem está no projeto.
// A imagem vai para a pasta da própria pessoa (FLAVOR.ownDir: no Studio photos/<uid>/…, na byGrain files/u/<uid>/…),
// que só ela pode ver e mudar.
const DEF = { img: null, pos: 50, color: '', title: '', kicker: '', size: 'normal', grain: true, reel: null };
const COLORS = ['', '#111114', '#2B2B33', '#3A2E5C', '#1F4E3D', '#6B2B2B', '#8A5A12', '#0E4A6B'];
const cfg = () => ({ ...DEF, ...(state.profile?.prefs?.hero || {}) });
const first = () => (state.profile?.display_name || '').split(' ')[0];
const titleOf = (c) => (c.title ? c.title.replace(/\{nome\}/gi, first()).replace(/\{sauda[cç][aã]o\}/gi, greeting()) : `${greeting()}, ${first()}.`);
export const heroTitle = () => titleOf(cfg());

// colagens dos projetos: as fotos de cada uma (lidas uma vez por sessão)
const reelCache = new Map();
async function reelPhotos(pid) {
  if (reelCache.has(pid)) return reelCache.get(pid);
  const { data, error } = await sb.from('project_reels').select('photos').eq('project_id', pid).maybeSingle();
  if (error) throw error;
  const list = (Array.isArray(data?.photos) ? data.photos : []).filter((p) => p?.path);
  reelCache.set(pid, list);
  return list;
}
// liga, troca ou desliga a colagem animada do banner
function syncReel(el, pid) {
  if (el._reelId === pid) return;
  el._reel?.destroy(); el._reel = null; el._reelId = pid;
  if (!pid) return;
  reelPhotos(pid).then(async (list) => {
    if (el._reelId !== pid || !el.isConnected) return;
    if (!list.length) { el.classList.remove('hero-reel-on'); return; }
    const m = await signedUrls(list.map((p) => p.path));
    if (el._reelId !== pid || !el.isConnected) return;
    el._reel = mountReel(el, list.map((p) => ({ url: m[p.path], w: p.w, h: p.h })).filter((p) => p.url));
  }).catch(() => { if (el._reelId === pid) el.classList.remove('hero-reel-on'); });
}

// desenha o banner com a configuração (a guardada ou a que está a ser escolhida)
export function applyHero(el, c = cfg()) {
  if (!el) return;
  el.classList.toggle('hero-compact', c.size === 'compact');
  el.classList.toggle('hero-tall', c.size === 'tall');
  const gl = el.querySelector('.grain-layer'); if (gl) gl.hidden = c.grain === false || !!c.reel;
  el.style.backgroundColor = c.reel ? '' : c.color || '';   // com a colagem, a cor escolhida não pode espreitar nas bordas
  // texto claro em cima de imagem ou de cor escura; escuro em cima de cor clara
  const lum = (hex) => { const m = /^#?([0-9a-f]{6})$/i.exec(hex || ''); if (!m) return null; const n = parseInt(m[1], 16); return (0.2126 * (n >> 16 & 255) + 0.7152 * (n >> 8 & 255) + 0.0722 * (n & 255)) / 255; };
  const L = lum(c.color);
  el.classList.toggle('hero-on-dark', !!c.img || !!c.reel || (L != null && L < 0.55));
  el.classList.toggle('hero-on-light', !c.img && !c.reel && L != null && L >= 0.55);
  el.classList.toggle('hero-reel-on', !!c.reel);
  syncReel(el, c.reel || null);
  const set = (u) => {
    el.style.backgroundImage = u ? `linear-gradient(rgba(10,10,16,.12), rgba(10,10,16,.62)), url('${u}')` : '';
    el.style.backgroundPosition = `center ${c.pos ?? 50}%`;
    el.classList.toggle('hero-img', !!u);
  };
  if (c.img && !c.reel) { const k = knownUrl(c.img); if (k) set(k); else signedUrls([c.img]).then((m) => set(m[c.img])).catch(() => set(null)); } else set(null);
  const h = el.querySelector('[data-hero-title]'); if (h) h.textContent = titleOf(c);
  const k = el.querySelector('[data-hero-kicker]'); if (k) { k.textContent = c.kicker || ''; k.hidden = !c.kicker; }
}

const savePrefs = saveLater(async (hero) => {
  const prefs = { ...(state.profile.prefs || {}), hero };
  state.profile.prefs = prefs;
  const { error } = await sb.from('profiles').update({ prefs }).eq('id', state.profile.id);
  if (error) toast('Não foi possível guardar o banner: ' + error.message);
}, 500);

// botão "Personalizar" no banner: um painel ao lado, e o banner muda enquanto se escolhe
export function heroEditor(el) {
  const btn = el.querySelector('[data-hero-edit]'); if (!btn) return;
  let pop = null;
  btn.addEventListener('click', () => {
    if (pop) { pop.close(); return; }
    let c = cfg();
    let reels = null;   // colagens dos projetos onde a pessoa está
    const p = document.createElement('div'); p.className = 'pm-tpop hero-pop'; p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', 'Personalizar o banner');
    document.body.append(p);
    const commit = () => { applyHero(el, c); savePrefs({ ...c }); };
    const draw = () => {
      p.innerHTML = `<div class="row between"><strong>O teu banner</strong><button type="button" class="icon-btn sm" data-x aria-label="Fechar">${ICON.close}</button></div>
        <div class="hp-sec"><span class="label">Imagem de fundo</span>
          <div class="row wrap-gap"><button type="button" class="btn ghost sm" data-img>${ICON.image} ${c.img ? 'Mudar' : 'Escolher imagem'}</button>${c.img ? '<button type="button" class="btn ghost sm" data-noimg>Tirar</button>' : ''}</div>
          ${c.img ? `<label class="hp-range"><span class="muted small">Enquadramento</span><input type="range" min="0" max="100" value="${c.pos ?? 50}" data-pos aria-label="Enquadramento vertical"></label>` : ''}</div>
        ${reels?.length || c.reel ? `<div class="hp-sec"><span class="label">Colagem animada</span>
          <div class="hp-reels">${(reels || []).map((r) => `<button type="button" class="hp-reel ${c.reel === r.id ? 'on' : ''}" data-reel="${esc(r.id)}" aria-pressed="${c.reel === r.id}"><span class="hp-reel-th">${r.thu.map((u) => `<i style="background-image:url('${esc(u)}')"></i>`).join('')}</span><span class="hp-reel-t"><strong>${esc(r.name)}</strong><small>${r.n} fotos · preto e branco, grão e riscos</small></span></button>`).join('')}</div>
          ${c.reel ? `<div class="row wrap-gap"><button type="button" class="btn ghost sm" data-noreel>Tirar a colagem</button>${(reels || []).find((r) => r.id === c.reel)?.canEdit ? '<button type="button" class="btn ghost sm" data-reelpick>Escolher as fotos</button>' : ''}</div>` : ''}
          ${c.reel && c.img ? '<small class="muted">A colagem fica por cima da tua imagem; se a tirares, a imagem volta.</small>' : ''}</div>` : ''}
        <div class="hp-sec"><span class="label">Cor${c.img ? ' (por trás da imagem)' : ''}</span>
          <div class="look-sw">${COLORS.map((x) => `<button type="button" class="look-c ${(c.color || '') === x ? 'on' : ''}" style="--c:${x || 'var(--blue)'}" data-col="${x}" aria-label="${x || 'Igual ao tema'}" title="${x || 'Igual ao tema'}"></button>`).join('')}
            <label class="look-c custom ${c.color && !COLORS.includes(c.color) ? 'on' : ''}" title="Outra cor" style="--c:${esc(c.color || '#444')}"><input type="color" value="${esc(c.color || '#444444')}" data-colc aria-label="Outra cor">+</label></div></div>
        <div class="hp-sec"><label class="label" for="hp-t">Título</label><input id="hp-t" data-t value="${esc(c.title)}" placeholder="${esc(`${greeting()}, ${first()}.`)}" maxlength="80">
          <small class="muted">Vazio: a saudação do dia. Podes usar {nome} e {saudação}.</small></div>
        <div class="hp-sec"><label class="label" for="hp-k">Frase pequena por cima</label><input id="hp-k" data-k value="${esc(c.kicker)}" placeholder="Ex.: Temporada de videoclipes 2026" maxlength="90"></div>
        <div class="hp-sec"><span class="label">Altura</span><div class="seg dark" role="radiogroup" aria-label="Altura">${[['compact', 'Baixo'], ['normal', 'Normal'], ['tall', 'Alto']].map(([k, l]) => `<button type="button" role="radio" aria-checked="${c.size === k}" aria-selected="${c.size === k}" data-size="${k}">${l}</button>`).join('')}</div></div>
        <label class="check"><input type="checkbox" data-grain ${c.grain !== false ? 'checked' : ''}><span>Grão por cima</span></label>
        <div class="row between"><button type="button" class="link-btn small" data-reset>Voltar ao original</button><button type="button" class="btn primary sm" data-ok>Feito</button></div>`;
      p.querySelector('[data-x]').addEventListener('click', close);
      p.querySelector('[data-ok]').addEventListener('click', close);
      p.querySelector('[data-img]').addEventListener('click', pickImg);
      p.querySelector('[data-noimg]')?.addEventListener('click', () => { c.img = null; commit(); draw(); });
      p.querySelectorAll('[data-reel]').forEach((b) => b.addEventListener('click', () => { c.reel = c.reel === b.dataset.reel ? null : b.dataset.reel; commit(); draw(); }));
      p.querySelector('[data-noreel]')?.addEventListener('click', () => { c.reel = null; commit(); draw(); });
      p.querySelector('[data-reelpick]')?.addEventListener('click', () => {
        const pid = c.reel; close();
        pickReelPhotos(pid, () => { el._reel?.destroy(); el._reel = null; el._reelId = undefined; applyHero(el); });
      });
      p.querySelector('[data-pos]')?.addEventListener('input', (e) => { c.pos = +e.target.value; commit(); });
      p.querySelectorAll('[data-col]').forEach((b) => b.addEventListener('click', () => { c.color = b.dataset.col; commit(); draw(); }));
      p.querySelector('[data-colc]').addEventListener('input', (e) => { c.color = e.target.value; commit(); });
      p.querySelector('[data-colc]').addEventListener('change', () => draw());
      p.querySelector('[data-t]').addEventListener('input', (e) => { c.title = e.target.value; commit(); });
      p.querySelector('[data-k]').addEventListener('input', (e) => { c.kicker = e.target.value; commit(); });
      p.querySelectorAll('[data-size]').forEach((b) => b.addEventListener('click', () => { c.size = b.dataset.size; commit(); draw(); }));
      p.querySelector('[data-grain]').addEventListener('change', (e) => { c.grain = e.target.checked; commit(); });
      p.querySelector('[data-reset]').addEventListener('click', () => { c = { ...DEF }; commit(); draw(); });
      place();
    };
    const pickImg = () => {
      const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*';
      inp.onchange = async () => {
        const f = inp.files[0]; if (!f) return;
        try {
          toast('A enviar a imagem…');
          const { blob, ext } = await compressImage(f, 2400);
          const own = FLAVOR.ownDir(state.user.id);
          const path = `${own.dir}/${crypto.randomUUID()}.${ext}`;
          const { error } = await sb.storage.from(own.bucket).upload(path, blob, { cacheControl: '31536000', contentType: blob.type || 'image/webp', upsert: false });
          if (error) throw error;
          const old = c.img; c.img = `${own.prefix}${path}`; c.pos = 50; c.reel = null; commit(); draw();
          // a imagem anterior (da própria pessoa) já não faz falta
          if (old?.startsWith(`${own.prefix}${own.dir}/`)) sb.storage.from(own.bucket).remove([old.slice(own.prefix.length)]).catch(() => {});
        } catch (e) { toast('Não foi possível enviar: ' + (e.message || e)); }
      };
      inp.click();
    };
    const place = () => { const r = btn.getBoundingClientRect(); p.style.top = `${Math.min(window.innerHeight - p.offsetHeight - 12, r.bottom + 8)}px`; p.style.left = `${Math.max(12, r.right - p.offsetWidth)}px`; };
    const out = (e) => { if (!p.contains(e.target) && !btn.contains(e.target)) close(); };
    const key = (e) => { if (e.key === 'Escape') close(); };
    function close() { p.remove(); pop = null; document.removeEventListener('pointerdown', out, true); document.removeEventListener('keydown', key, true); savePrefs.now?.(); }
    draw();
    setTimeout(() => { document.addEventListener('pointerdown', out, true); document.addEventListener('keydown', key, true); });
    pop = { close };
    loadReels().then((list) => { reels = list; if (p.isConnected && list.length) draw(); });
  });
}

// as colagens que a pessoa pode pôr: as dos projetos que vê (a base de dados só devolve essas)
async function loadReels() {
  try {
    const { data, error } = await sb.from('project_reels').select('project_id, photos, projects(name)');
    if (error) throw error;
    const list = (data || []).filter((r) => Array.isArray(r.photos) && r.photos.some((x) => x?.path)).map((r) => {
      const photos = r.photos.filter((x) => x?.path);
      reelCache.set(r.project_id, photos);
      return { id: r.project_id, name: r.projects?.name || 'Projeto', n: photos.length, th: photos.slice(0, 3).map((x) => x.thumb || x.path), thu: [], canEdit: false };
    }).sort((a, b) => a.name.localeCompare(b.name, 'pt'));
    const [m] = await Promise.all([signedUrls(list.flatMap((r) => r.th)).catch(() => ({})),
      ...list.map(async (r) => { const { data: ok } = await sb.rpc('can_edit_project', { p: r.id }); r.canEdit = !!ok; })]);
    list.forEach((r) => { r.thu = r.th.map((t) => m[t]).filter(Boolean); });
    return list;
  } catch { return []; }
}

// quem edita o projeto escolhe as fotos da colagem, entre as que estão nos boards do projeto
async function pickReelPhotos(pid, done) {
  let boards, items, cur;
  try {
    const [b, it] = await Promise.all([
      sb.from('boards').select('id,title').eq('project_id', pid),
      sb.from('board_items').select('id,board_id,data,x,y').eq('project_id', pid).eq('kind', 'image'),
    ]);
    if (b.error) throw b.error; if (it.error) throw it.error;
    boards = b.data || [];
    items = (it.data || []).filter((x) => x.data?.path);
    cur = new Set((await reelPhotos(pid).catch(() => [])).map((x) => x.path));
  } catch (e) { toast('Não foi possível ler as fotos do projeto: ' + (e.message || e)); return; }
  const chosen = (g) => g.list.filter((x) => cur.has(x.data.path)).length;
  const groups = boards.map((bd) => ({ bd, list: items.filter((x) => x.board_id === bd.id).sort((a, b) => (Math.abs(a.y - b.y) > 40 ? a.y - b.y : a.x - b.x)) }))
    .filter((g) => g.list.length).sort((a, b) => chosen(b) - chosen(a) || (a.bd.title || '').localeCompare(b.bd.title || '', 'pt'));
  if (!groups.length) { toast('Este projeto ainda não tem fotos nos boards.'); return; }
  const u = await signedUrls(groups.flatMap((g) => g.list.map((x) => x.data.thumb || x.data.path))).catch(() => ({}));
  const one = (x) => `<label class="cs-pi"><input type="checkbox" value="${x.id}" ${cur.has(x.data.path) ? 'checked' : ''}><span class="cs-pimg"><img src="${esc(u[x.data.thumb || x.data.path] || '')}" alt="" loading="lazy"></span></label>`;
  const m = modal(`<h2>Fotos da colagem</h2><p class="muted small">As fotos que passam no banner de quem está no projeto e escolheu esta colagem. Ficam a preto e branco, com grão e riscos.</p>
    <div class="cs-pick is-grid">${groups.map((g) => `<fieldset><legend><label><input type="checkbox" data-all> ${esc(g.bd.title || 'Board')}</label></legend><div class="cs-pl">${g.list.map(one).join('')}</div></fieldset>`).join('')}</div>
    <div class="row between wrap-gap"><span class="muted small" data-count></span><span class="row"><button type="button" class="btn ghost" data-close>Cancelar</button><button type="button" class="btn primary" data-ok>Guardar</button></span></div>`, { wide: true });
  const count = () => { const n = m.el.querySelectorAll('input[value]:checked').length; m.el.querySelector('[data-count]').textContent = `${n} ${n === 1 ? 'foto escolhida' : 'fotos escolhidas'}${n > 60 ? ' (máximo 60)' : ''}`; };
  m.el.querySelectorAll('[data-all]').forEach((a) => a.addEventListener('change', () => { a.closest('fieldset').querySelectorAll('input[value]').forEach((x) => { x.checked = a.checked; }); count(); }));
  m.el.querySelectorAll('input[value]').forEach((x) => x.addEventListener('change', count));
  count();
  m.el.querySelector('[data-ok]').addEventListener('click', async () => {
    const byId = new Map(items.map((x) => [x.id, x]));
    const ids = [...m.el.querySelectorAll('input[value]:checked')].map((x) => x.value);
    if (ids.length < 2) { toast('Escolhe pelo menos 2 fotos.'); return; }
    if (ids.length > 60) { toast('No máximo 60 fotos.'); return; }
    const photos = ids.map((id) => byId.get(id)).filter(Boolean).map((x) => ({ path: x.data.path, thumb: x.data.thumb || null, w: x.data.w || null, h: x.data.h || null }));
    const { error } = await sb.from('project_reels').upsert({ project_id: pid, photos, updated_by: state.user.id, updated_at: new Date().toISOString() }, { onConflict: 'project_id' });
    if (error) { toast('Não foi possível guardar: ' + error.message); return; }
    reelCache.set(pid, photos);
    m.close(); toast('Colagem atualizada.');
    done && done();
  });
}

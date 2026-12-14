import { saveLater, sb, esc, toast, modal, confirmBox, ICON, signedUrls, uploadImage } from './lib.js';

// Brainstorm de cenas (ferramenta "estrutura", feita para a etapa Brainstorm).
// Cada cena é uma coluna, como no Milanote: título, descrição, quem está, e por baixo os planos (com imagem de
// referência) e as notas. Em cima há a "linha do filme": as cenas em quadradinhos, por ordem, que se arrastam
// para experimentar outra ordem. Tudo isto é um rascunho guardado em boards.data; o guião, a shotlist e o
// storyboard só mudam quando alguém carrega em "Aplicar ao filme".
// Os boards livres (ex.: "Personagem principal") são boards normais com parent_id = esta ferramenta e aparecem
// como separadores no topo.
//
// boards.data = { seeded, scenes: [{ id, ref, orig, title, desc, color, chars: [characterId], cards: [
//   { id, t: 'shot' | 'note', text, img, ref } ] }] }
//   ref = id da cena (ou do plano) real que lhe deu origem; orig = número que a cena tinha no guião.

const rid = () => (crypto.randomUUID ? crypto.randomUUID() : 'c' + Math.random().toString(36).slice(2, 12));
export const SCENE_COLORS = ['#8e8e93', '#4f6ef7', '#f97316', '#34d399', '#ec4899', '#a78bfa', '#facc15', '#38bdf8', '#f43f5e'];
const PH_BOARD = ['Personagem principal', 'Intenções', 'Mundo do filme', 'Referências'];

export async function estruturaTool(box, p, tool) {
  const canEdit = p.canEdit !== false;
  const base = location.hash.split('/f/')[0];
  const st = { data: { scenes: [], ...(tool.data || {}) }, chars: [], real: [], realShots: [], kids: [], urls: {}, dead: false, hover: null };
  if (!Array.isArray(st.data.scenes)) st.data.scenes = [];
  const S = () => st.data.scenes;

  const saveNow = async () => {
    tool.data = st.data;
    const { error } = await sb.from('boards').update({ data: st.data }).eq('id', tool.id);
    if (error) toast('Não foi possível guardar: ' + error.message);
  };
  const save = saveLater(saveNow, 700);

  async function load() {
    const [{ data: chars }, { data: real }, { data: shots }, { data: kids }] = await Promise.all([
      sb.from('characters').select('id, name').eq('project_id', p.id).order('position'),
      sb.from('scenes').select('id, number, heading, note, notes, character_ids, position').eq('project_id', p.id).order('position'),
      sb.from('shots').select('id, scene_id, code, description, framing, image_path, position').eq('project_id', p.id).order('position'),
      sb.from('boards').select('id, title, kind, position, created_at').eq('parent_id', tool.id).order('position').order('created_at'),
    ]);
    if (st.dead) return;
    st.chars = chars || []; st.real = real || []; st.realShots = shots || []; st.kids = kids || [];
    if (!st.data.seeded && canEdit) { // a primeira vez que se abre, começa com as cenas que já existem no guião
      st.data.seeded = true;
      if (!S().length && st.real.length) importReal(st.real);
      await saveNow();
    }
    await loadUrls();
    draw();
  }
  async function loadUrls() {
    const paths = S().flatMap((s) => s.cards.map((c) => c.img)).filter(Boolean);
    if (paths.length) Object.assign(st.urls, await signedUrls(paths));
  }
  function importReal(list) {
    list.forEach((r) => S().push({
      id: rid(), ref: r.id, orig: r.number || '', title: r.heading || '', desc: r.note || '', color: SCENE_COLORS[0],
      chars: Array.isArray(r.character_ids) ? r.character_ids.filter((x) => typeof x === 'string') : [],
      cards: st.realShots.filter((x) => x.scene_id === r.id).map((x) => ({ id: rid(), t: 'shot', ref: x.id, text: x.description || x.framing || '', img: x.image_path || null })),
    }));
  }

  // números: a cena é numerada pela ordem em que está agora; os planos são cena.1, cena.2…
  const num = (i) => String(i + 1);
  const moved = () => S().filter((s, i) => s.orig && s.orig !== num(i));
  const shotLabel = (s, c) => `${num(S().indexOf(s))}.${s.cards.filter((x) => x.t === 'shot').indexOf(c) + 1}`;
  const charName = (id) => st.chars.find((c) => c.id === id)?.name;
  const missingReal = () => st.real.filter((r) => !S().some((s) => s.ref === r.id));

  const card = (s, c) => c.t === 'note'
    ? `<article class="es-card es-note" data-card="${c.id}">${canEdit ? '<span class="es-grip" data-grip draggable="true" title="Arrasta para mudar de lugar ou de cena" aria-hidden="true"></span>' : ''}
        <textarea data-ctext rows="2" placeholder="Nota" aria-label="Nota da cena" ${canEdit ? '' : 'readonly'}>${esc(c.text || '')}</textarea>
        ${canEdit ? `<button type="button" class="es-x" data-cdel aria-label="Tirar esta nota">${ICON.close}</button>` : ''}</article>`
    : `<article class="es-card es-shot" data-card="${c.id}">
        <button type="button" class="es-img ${c.img ? 'has' : ''}" data-cimg aria-label="${c.img ? 'Ver a imagem de referência' : 'Pôr uma imagem de referência'}">${c.img && st.urls[c.img] ? `<img src="${esc(st.urls[c.img])}" alt="" loading="lazy" draggable="false">` : `<span>${ICON.image}<small>${canEdit ? 'Imagem de referência' : 'Sem imagem'}</small></span>`}</button>
        <div class="es-ct"><b class="es-lbl" ${canEdit ? 'data-grip draggable="true" title="Arrasta para mudar de lugar ou de cena"' : ''}>Plano ${shotLabel(s, c)}</b><textarea data-ctext rows="2" placeholder="O que se vê neste plano" aria-label="Descrição do plano ${shotLabel(s, c)}" ${canEdit ? '' : 'readonly'}>${esc(c.text || '')}</textarea></div>
        ${canEdit ? `<button type="button" class="es-x" data-cdel aria-label="Tirar este plano">${ICON.close}</button>` : ''}</article>`;

  const column = (s, i) => {
    const free = st.chars.filter((c) => !s.chars.includes(c.id));
    const nShots = s.cards.filter((c) => c.t === 'shot').length;
    return `<section class="es-col" data-sc="${s.id}" style="--sc:${esc(s.color || SCENE_COLORS[0])}">
      <header class="es-h">
        <span class="es-num" ${canEdit ? 'draggable="true" title="Arrasta para mudar a cena de lugar"' : ''}>${num(i)}</span>
        <input class="es-title" data-stitle value="${esc(s.title || '')}" placeholder="Cena sem título" aria-label="Título da cena ${num(i)}" ${canEdit ? '' : 'readonly'}>
        ${canEdit ? `<button type="button" class="es-more" data-smenu aria-label="Opções da cena ${num(i)}">${ICON.dots}</button>` : ''}
      </header>
      ${s.orig && s.orig !== num(i) ? `<p class="es-was">No guião era a cena ${esc(s.orig)}</p>` : !s.ref && st.real.length ? '<p class="es-was new">Cena nova, ainda não está no guião</p>' : ''}
      <textarea class="es-desc" data-sdesc rows="3" placeholder="Descrição geral da cena" aria-label="Descrição da cena ${num(i)}" ${canEdit ? '' : 'readonly'}>${esc(s.desc || '')}</textarea>
      <div class="es-chars">${s.chars.map((id) => charName(id) ? `<span class="es-chip-c">${esc(charName(id))}${canEdit ? `<button type="button" data-crm="${id}" aria-label="Tirar ${esc(charName(id))} desta cena">${ICON.close}</button>` : ''}</span>` : '').join('')}
        ${canEdit && free.length ? `<select data-cadd aria-label="Juntar uma personagem a esta cena"><option value="">+ Quem está</option>${free.map((c) => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select>` : ''}
        ${!st.chars.length && !s.chars.length ? '<span class="muted small">Sem personagens no projeto</span>' : ''}</div>
      <div class="es-cards" data-cards>${s.cards.map((c) => card(s, c)).join('')}</div>
      ${canEdit ? `<div class="es-add"><button type="button" data-add="shot">${ICON.plus} Plano</button><button type="button" data-add="note">${ICON.plus} Nota</button></div>` : ''}
      <footer class="es-foot muted small">${nShots} ${nShots === 1 ? 'plano' : 'planos'}</footer>
    </section>`;
  };

  function draw() {
    if (st.dead) return;
    const mv = moved(), miss = missingReal();
    const scroll = box.querySelector('.es-cols')?.scrollLeft || 0;
    box.innerHTML = `<div class="es">
      <nav class="es-tabs" aria-label="Boards deste brainstorm">
        <span class="es-tab on" aria-current="page">${ICON.columns}Cenas</span>
        ${st.kids.map((k) => `<a class="es-tab" href="${base}/b/${k.id}">${ICON.board}${esc(k.title)}</a>`).join('')}
        ${canEdit ? `<button type="button" class="es-tab add" data-esnewb>${ICON.plus}Board livre</button>` : ''}
      </nav>
      <div class="es-line">
        <div class="es-map" role="list" aria-label="Ordem das cenas">${S().map((s, i) => `<button type="button" role="listitem" class="es-sq ${s.orig && s.orig !== num(i) ? 'moved' : ''}" data-sq="${s.id}" style="--sc:${esc(s.color || SCENE_COLORS[0])}" ${canEdit ? 'draggable="true"' : ''} title="${esc(`${num(i)}. ${s.title || 'Cena sem título'}${s.orig && s.orig !== num(i) ? ` (era a ${s.orig})` : ''}`)}"><b>${num(i)}</b><span>${esc(s.title || '—')}</span></button>`).join('')}
          ${canEdit ? `<button type="button" class="es-sq add" data-addscene aria-label="Nova cena">${ICON.plus}</button>` : ''}</div>
        <div class="es-acts">
          ${mv.length ? `<span class="es-mv">${mv.length} ${mv.length === 1 ? 'cena mudou' : 'cenas mudaram'} de lugar</span>` : ''}
          ${canEdit && mv.length ? '<button type="button" class="btn ghost sm" data-reset>Repor a ordem do guião</button>' : ''}
          ${canEdit && miss.length ? `<button type="button" class="btn ghost sm" data-import>Trazer ${miss.length} ${miss.length === 1 ? 'cena' : 'cenas'} do guião</button>` : ''}
          ${canEdit && S().length ? '<button type="button" class="btn primary sm" data-apply>Aplicar ao filme</button>' : ''}
        </div>
      </div>
      ${S().length ? `<div class="es-cols">${S().map(column).join('')}${canEdit ? `<button type="button" class="es-newcol" data-addscene>${ICON.plus}<span>Nova cena</span></button>` : ''}</div>`
        : `<div class="empty-box"><p>Ainda não há cenas.</p><p class="muted small">Cada cena é uma coluna: escreve o que acontece, quem está e junta planos com imagens de referência. Depois arrasta as cenas para experimentar outra ordem.</p>${canEdit ? `<button type="button" class="btn primary" data-addscene>${ICON.plus} Primeira cena</button>` : ''}</div>`}
    </div>`;
    const cols = box.querySelector('.es-cols'); if (cols) cols.scrollLeft = scroll;
    bind();
  }

  const sceneOf = (el) => S().find((s) => s.id === el.closest('[data-sc]')?.dataset.sc);
  const cardOf = (s, el) => s?.cards.find((c) => c.id === el.closest('[data-card]')?.dataset.card);

  function addScene() {
    S().push({ id: rid(), ref: null, orig: '', title: '', desc: '', color: SCENE_COLORS[0], chars: [], cards: [] });
    draw(); save();
    const cols = box.querySelector('.es-cols'); if (cols) cols.scrollLeft = cols.scrollWidth;
    box.querySelector(`[data-sc="${S().at(-1).id}"] [data-stitle]`)?.focus();
  }

  function bind() {
    box.querySelectorAll('[data-addscene]').forEach((b) => b.addEventListener('click', addScene));
    box.querySelector('[data-esnewb]')?.addEventListener('click', newBoard);
    box.querySelector('[data-reset]')?.addEventListener('click', () => {
      const key = (s) => { const n = parseFloat(s.orig); return Number.isFinite(n) ? n : 1e9; };
      st.data.scenes = S().map((s, i) => [s, i]).sort((a, b) => key(a[0]) - key(b[0]) || a[1] - b[1]).map(([s]) => s);
      draw(); save();
    });
    box.querySelector('[data-import]')?.addEventListener('click', async () => { importReal(missingReal()); await loadUrls(); draw(); save(); });
    box.querySelector('[data-apply]')?.addEventListener('click', applyModal);
    // quadradinhos: clicar leva à coluna
    box.querySelectorAll('[data-sq]').forEach((b) => b.addEventListener('click', () => {
      const col = box.querySelector(`.es-col[data-sc="${b.dataset.sq}"]`); if (!col) return;
      col.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' }); col.classList.add('flash'); setTimeout(() => col.classList.remove('flash'), 900);
    }));
    if (!canEdit) return box.querySelectorAll('[data-cimg]').forEach((b) => b.addEventListener('click', () => { const s = sceneOf(b), c = cardOf(s, b); if (c?.img) viewImage(s, c); }));

    box.querySelectorAll('[data-stitle]').forEach((el) => el.addEventListener('input', () => {
      const s = sceneOf(el); s.title = el.value; save();
      const sq = box.querySelector(`[data-sq="${s.id}"] span`); if (sq) sq.textContent = s.title || '—';
    }));
    box.querySelectorAll('[data-sdesc]').forEach((el) => el.addEventListener('input', () => { sceneOf(el).desc = el.value; save(); }));
    box.querySelectorAll('[data-ctext]').forEach((el) => el.addEventListener('input', () => { const c = cardOf(sceneOf(el), el); if (c) { c.text = el.value; save(); } }));
    box.querySelectorAll('[data-cadd]').forEach((el) => el.addEventListener('change', () => { if (!el.value) return; sceneOf(el).chars.push(el.value); draw(); save(); }));
    box.querySelectorAll('[data-crm]').forEach((b) => b.addEventListener('click', () => { const s = sceneOf(b); s.chars = s.chars.filter((x) => x !== b.dataset.crm); draw(); save(); }));
    box.querySelectorAll('[data-add]').forEach((b) => b.addEventListener('click', () => {
      const s = sceneOf(b); const c = { id: rid(), t: b.dataset.add, text: '', img: null, ref: null }; s.cards.push(c); draw(); save();
      box.querySelector(`[data-card="${c.id}"] [data-ctext]`)?.focus();
    }));
    box.querySelectorAll('[data-cdel]').forEach((b) => b.addEventListener('click', async () => {
      const s = sceneOf(b), c = cardOf(s, b); if (!c) return;
      if ((c.text || c.img) && !(await confirmBox(c.t === 'note' ? 'Tirar esta nota?' : `Tirar o plano ${shotLabel(s, c)}?`, 'Tirar'))) return;
      s.cards = s.cards.filter((x) => x !== c); draw(); save();
    }));
    box.querySelectorAll('[data-smenu]').forEach((b) => b.addEventListener('click', () => sceneMenu(sceneOf(b))));
    box.querySelectorAll('[data-cimg]').forEach((b) => {
      b.addEventListener('click', () => { const s = sceneOf(b), c = cardOf(s, b); if (c.img) viewImage(s, c); else pickImage(c); });
      b.addEventListener('dragover', (e) => { if ([...(e.dataTransfer?.types || [])].includes('Files')) { e.preventDefault(); e.stopPropagation(); b.classList.add('drop-on'); } });
      b.addEventListener('dragleave', () => b.classList.remove('drop-on'));
      b.addEventListener('drop', (e) => { const f = [...(e.dataTransfer?.files || [])].find((x) => x.type.startsWith('image/')); if (!f) return; e.preventDefault(); e.stopPropagation(); b.classList.remove('drop-on'); setImage(cardOf(sceneOf(b), b), f); });
      b.addEventListener('mouseenter', () => (st.hover = b)); b.addEventListener('mouseleave', () => (st.hover = null));
    });
    bindDrag();
  }

  // ---------- arrastar: cenas (quadradinhos e cabeçalhos) e cartões entre cenas ----------
  let drag = null;
  function bindDrag() {
    const clear = () => box.querySelectorAll('.drop-before, .drop-after, .drop-on').forEach((x) => x.classList.remove('drop-before', 'drop-after', 'drop-on'));
    const startScene = (el, id) => el.addEventListener('dragstart', (e) => { drag = { kind: 'scene', id }; e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', 'cena'); const col = el.closest('.es-col'); if (col) try { e.dataTransfer.setDragImage(col, 30, 20); } catch {} (col || el).classList.add('dragging'); });
    box.querySelectorAll('[data-sq]').forEach((el) => startScene(el, el.dataset.sq));
    box.querySelectorAll('.es-num[draggable]').forEach((el) => startScene(el, el.closest('[data-sc]').dataset.sc));
    box.querySelectorAll('[data-grip]').forEach((g) => g.addEventListener('dragstart', (e) => {
      const el = g.closest('[data-card]'); e.stopPropagation();
      drag = { kind: 'card', id: el.dataset.card }; e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', 'plano');
      try { e.dataTransfer.setDragImage(el, 20, 20); } catch {} el.classList.add('dragging');
    }));
    box.querySelectorAll('[draggable]').forEach((el) => el.addEventListener('dragend', () => { drag = null; clear(); box.querySelectorAll('.dragging').forEach((x) => x.classList.remove('dragging')); }));

    // largar uma cena antes ou depois de outra (no quadradinho ou na coluna)
    box.querySelectorAll('[data-sq], .es-col').forEach((el) => {
      const id = el.dataset.sq || el.dataset.sc;
      el.addEventListener('dragover', (e) => {
        if (drag?.kind === 'scene' && drag.id !== id) {
          e.preventDefault(); const r = el.getBoundingClientRect(); const after = e.clientX > r.left + r.width / 2;
          clear(); el.classList.add(after ? 'drop-after' : 'drop-before');
        } else if (drag?.kind === 'card' && el.classList.contains('es-col')) {
          e.preventDefault(); clear(); el.classList.add('drop-on');
          const over = e.target.closest('[data-card]'); if (over && over.dataset.card !== drag.id) { const r = over.getBoundingClientRect(); over.classList.add(e.clientY > r.top + r.height / 2 ? 'drop-after' : 'drop-before'); }
        }
      });
      el.addEventListener('drop', (e) => {
        if (!drag) return; e.preventDefault();
        if (drag.kind === 'scene' && drag.id !== id) {
          const r = el.getBoundingClientRect(); const after = e.clientX > r.left + r.width / 2;
          const list = S(); const from = list.findIndex((s) => s.id === drag.id); const [s] = list.splice(from, 1);
          let to = list.findIndex((x) => x.id === id) + (after ? 1 : 0); list.splice(to, 0, s);
        } else if (drag.kind === 'card' && el.classList.contains('es-col')) {
          let c = null; S().forEach((s) => { const k = s.cards.findIndex((x) => x.id === drag.id); if (k >= 0) [c] = s.cards.splice(k, 1); });
          if (!c) return;
          const dest = S().find((s) => s.id === id); const over = e.target.closest('[data-card]');
          let at = dest.cards.length;
          if (over) { const k = dest.cards.findIndex((x) => x.id === over.dataset.card); if (k >= 0) { const r = over.getBoundingClientRect(); at = k + (e.clientY > r.top + r.height / 2 ? 1 : 0); } }
          dest.cards.splice(at, 0, c);
        } else return;
        drag = null; draw(); save();
      });
    });
  }

  // ---------- imagens dos planos ----------
  function pickImage(c) {
    const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*';
    inp.addEventListener('change', () => inp.files[0] && setImage(c, inp.files[0])); inp.click();
  }
  async function setImage(c, file) {
    if (!c) return;
    try {
      toast('A enviar a imagem…');
      const up = await uploadImage(p.id, 'brainstorm', file);
      c.img = up.path; Object.assign(st.urls, await signedUrls([up.path])); draw(); saveNow();
    } catch (e) { toast(e.message || String(e)); }
  }
  const onPaste = (e) => {
    if (!document.body.contains(box)) return document.removeEventListener('paste', onPaste);
    if (!canEdit || !st.hover || e.target.closest?.('input, textarea')) return;
    const f = [...(e.clipboardData?.files || [])].find((x) => x.type.startsWith('image/')); if (!f) return;
    e.preventDefault(); const b = st.hover; setImage(cardOf(sceneOf(b), b), f);
  };
  document.addEventListener('paste', onPaste);

  function viewImage(s, c) {
    const m = modal(`<div class="es-view"><img src="${esc(st.urls[c.img] || '')}" alt="Imagem de referência do plano ${shotLabel(s, c)}"></div>
      <div class="row between wrap-gap"><span class="muted small">Plano ${shotLabel(s, c)}${c.text ? ` · ${esc(c.text.slice(0, 80))}` : ''}</span>
      <div class="row">${canEdit ? `<button type="button" class="btn ghost" data-swap>Trocar</button><button type="button" class="btn ghost" data-rm>${ICON.trash} Tirar</button>` : ''}<button type="button" class="btn primary" data-close>Fechar</button></div></div>`, { wide: true });
    m.el.querySelector('[data-swap]')?.addEventListener('click', () => { m.close(); pickImage(c); });
    m.el.querySelector('[data-rm]')?.addEventListener('click', () => { c.img = null; m.close(); draw(); save(); });
  }

  // ---------- opções da cena ----------
  function sceneMenu(s) {
    const i = S().indexOf(s);
    const m = modal(`<h2>Cena ${num(i)}${s.title ? ` · ${esc(s.title)}` : ''}</h2>
      <div class="field"><label>Cor</label><div class="es-colors">${SCENE_COLORS.map((c) => `<button type="button" class="es-color ${c === s.color ? 'on' : ''}" data-col="${c}" style="--sc:${c}" aria-label="Cor ${c}"></button>`).join('')}</div></div>
      <div class="row wrap-gap"><button type="button" class="btn ghost" data-dup>${ICON.copy} Duplicar</button>${i > 0 ? `<button type="button" class="btn ghost" data-left>← Passar para antes</button>` : ''}${i < S().length - 1 ? '<button type="button" class="btn ghost" data-right>Passar para depois →</button>' : ''}</div>
      <p class="muted small">${s.ref ? 'Tirar a cena daqui não a apaga do guião: só sai deste brainstorm.' : 'Esta cena só existe neste brainstorm.'}</p>
      <div class="row between"><button type="button" class="btn ghost danger-text" data-del>${ICON.trash} Tirar a cena</button><button type="button" class="btn primary" data-close>Feito</button></div>`);
    const done = () => { m.close(); draw(); save(); };
    m.el.querySelectorAll('[data-col]').forEach((b) => b.addEventListener('click', () => { s.color = b.dataset.col; done(); }));
    m.el.querySelector('[data-dup]').addEventListener('click', () => { S().splice(i + 1, 0, { ...JSON.parse(JSON.stringify(s)), id: rid(), ref: null, orig: '', title: s.title ? `${s.title} (cópia)` : '', cards: s.cards.map((c) => ({ ...c, id: rid(), ref: null })) }); done(); });
    m.el.querySelector('[data-left]')?.addEventListener('click', () => { S().splice(i, 1); S().splice(i - 1, 0, s); done(); });
    m.el.querySelector('[data-right]')?.addEventListener('click', () => { S().splice(i, 1); S().splice(i + 1, 0, s); done(); });
    m.el.querySelector('[data-del]').addEventListener('click', async () => {
      m.close();
      if ((s.desc || s.cards.length) && !(await confirmBox(`Tirar a cena ${num(i)} e ${s.cards.length} ${s.cards.length === 1 ? 'cartão' : 'cartões'} deste brainstorm?`, 'Tirar'))) return;
      st.data.scenes = S().filter((x) => x !== s); draw(); save();
    });
  }

  // ---------- boards livres ----------
  function newBoard() {
    const used = new Set(st.kids.map((k) => k.title));
    const sug = PH_BOARD.find((t) => !used.has(t)) || 'Novo board';
    const m = modal(`<h2>Novo board livre</h2><form class="stack">
      <div class="field"><label for="esb">Nome</label><input id="esb" name="t" value="${esc(sug)}" required></div>
      <p class="muted small">Um board livre, como no Milanote, para pensar uma personagem, as intenções, o mundo do filme… Aparece como separador ao lado das cenas.</p>
      <div class="row end"><button type="button" class="btn ghost" data-close>Cancelar</button><button class="btn primary">Criar</button></div></form>`);
    m.el.querySelector('form').addEventListener('submit', async (e) => {
      e.preventDefault(); const title = e.target.t.value.trim(); if (!title) return;
      const { data: row, error } = await sb.from('boards').insert({ project_id: p.id, parent_id: tool.id, title, kind: 'board', position: st.kids.length, data: {} }).select().single();
      if (error) return toast(error.message);
      if (Array.isArray(p._boards)) p._boards.push(row); // o board abre logo, sem esperar que o projeto volte a carregar
      m.close(); location.hash = `${base}/b/${row.id}`;
    });
  }

  // ---------- aplicar ao filme ----------
  function applyModal() {
    const mv = moved().length, news = S().filter((s) => !s.ref).length;
    const newShots = S().reduce((n, s) => n + s.cards.filter((c) => c.t === 'shot' && !c.ref).length, 0);
    const gone = missingReal().length;
    const m = modal(`<h2>Aplicar ao filme?</h2>
      <p>A ordem deste brainstorm passa a ser a ordem das cenas no guião, na shotlist e no storyboard.</p>
      <ul class="es-sum">
        <li>${mv ? `${mv} ${mv === 1 ? 'cena muda' : 'cenas mudam'} de lugar` : 'Nenhuma cena muda de lugar'}</li>
        ${news ? `<li>${news} ${news === 1 ? 'cena nova entra' : 'cenas novas entram'} no filme</li>` : ''}
        ${newShots ? `<li>${newShots} ${newShots === 1 ? 'plano novo entra' : 'planos novos entram'} na shotlist</li>` : ''}
        <li>Os títulos, as descrições e as personagens de cada cena também passam para lá</li>
      </ul>
      ${gone ? `<p class="muted small">${gone} ${gone === 1 ? 'cena do guião não está' : 'cenas do guião não estão'} neste brainstorm: ${gone === 1 ? 'fica' : 'ficam'} como ${gone === 1 ? 'está' : 'estão'}, no fim.</p>` : ''}
      <label class="check"><input type="checkbox" data-renum checked> Renumerar as cenas pela ordem nova (1, 2, 3…)</label>
      <div class="row end"><button type="button" class="btn ghost" data-close>Cancelar</button><button type="button" class="btn primary" data-go>Aplicar</button></div>`);
    m.el.querySelector('[data-go]').addEventListener('click', async (e) => {
      e.target.disabled = true; e.target.textContent = 'A aplicar…';
      const ok = await apply(m.el.querySelector('[data-renum]').checked);
      m.close(); if (ok) { toast('Aplicado: o filme tem a ordem nova.'); await load(); }
    });
  }
  async function apply(renum) {
    try {
      const list = S();
      for (let i = 0; i < list.length; i++) {
        const s = list[i]; const r = s.ref && st.real.find((x) => x.id === s.ref);
        const number = renum || !r ? num(i) : r.number;
        const fields = { position: i, heading: s.title || '', note: s.desc || '', character_ids: s.chars, ...(renum || !r ? { number } : {}) };
        if (r) { const { error } = await sb.from('scenes').update(fields).eq('id', r.id); if (error) throw error; }
        else {
          const { data, error } = await sb.from('scenes').insert({ project_id: p.id, ...fields, number }).select('id').single(); if (error) throw error;
          s.ref = data.id;
        }
        s.orig = number;
        let k = 0;
        for (const c of s.cards) {
          if (c.t !== 'shot') continue; k++;
          const f = { scene_id: s.ref, position: k, description: c.text || '', image_path: c.img || null };
          if (c.ref && st.realShots.some((x) => x.id === c.ref)) { const { error } = await sb.from('shots').update({ ...f, ...(renum ? { code: `${number}.${k}` } : {}), updated_at: new Date().toISOString() }).eq('id', c.ref); if (error) throw error; }
          else { const { data, error } = await sb.from('shots').insert({ project_id: p.id, ...f, code: `${number}.${k}` }).select('id').single(); if (error) throw error; c.ref = data.id; }
        }
      }
      // as cenas do guião que não estão aqui vão para o fim, pela ordem que tinham
      const rest = missingReal();
      for (let j = 0; j < rest.length; j++) { const { error } = await sb.from('scenes').update({ position: list.length + j }).eq('id', rest[j].id); if (error) throw error; }
      await saveNow();
      return true;
    } catch (e) { toast('Não foi possível aplicar tudo: ' + (e.message || e)); await saveNow(); return false; }
  }

  box.innerHTML = '<p class="muted">A carregar…</p>';
  const obs = new MutationObserver(() => { if (!document.body.contains(box)) { st.dead = true; document.removeEventListener('paste', onPaste); obs.disconnect(); } });
  obs.observe(document.body, { childList: true, subtree: true });
  await load();
}

import { saveLater, sb, esc, toast, undoToast, modal, popover, ICON, signedUrls, uploadImage, dueInfo, isFolded, setFolded, DB_SCHEMA } from './lib.js';
import { collabDoc, redrawKeepingFocus, same } from './collab.js';
import { editTask, loadPeople } from './tasks.js';

// Brainstorm (ferramenta "estrutura", feita para a etapa Brainstorm).
// As cenas vivem num board normal do Studio (o "board das cenas", filho desta ferramenta, data.scenes_board = true):
// cada cena é uma coluna com data.scene = { order, ref, orig, chars }. No board pode juntar-se o que se quiser,
// dentro ou fora das cenas. A vista em colunas (aqui) filtra o board e mostra só as colunas das cenas, pela ordem.
//  - descrição, objetivo e informações importantes: notas dentro da coluna com data.role = 'desc' | 'goal' | 'info'
//  - planos: imagens dentro da coluna (legenda = descrição do plano) ou notas com data.shot = true (ainda sem imagem)
//  - notas: as outras notas da coluna; o resto (listas, ligações…) aparece como etiqueta
//  - questões: tarefas do projeto com entity_type 'bscene' e entity_id = id da coluna, com departamento
// O guião, a shotlist e o storyboard só mudam quando alguém carrega em "Aplicar ao filme".
// Os outros boards filhos (ex.: "Personagem principal") aparecem como separadores.

const PH_BOARD = ['Personagem principal', 'Intenções', 'Mundo do filme', 'Referências'];
const GRID = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="4" width="7.5" height="7" rx="1.6"/><rect x="13" y="4" width="7.5" height="7" rx="1.6"/><rect x="3.5" y="13" width="7.5" height="7" rx="1.6"/><rect x="13" y="13" width="7.5" height="7" rx="1.6"/></svg>';
const ROLES = [['desc', 'Descrição geral da cena'], ['goal', 'Objetivo da cena'], ['info', 'Informações importantes']];
const KIND_NAME = { palette: 'Paleta', list: 'Lista', board: 'Board', video: 'Vídeo', audio: 'Música', link: 'Ligação', title: 'Título', column: 'Coluna' };
const COL_W = 300;

const plain = (d) => {
  if (!d) return '';
  if (d.html) { const t = document.createElement('div'); t.innerHTML = d.html.replace(/<br\s*\/?>/gi, '\n').replace(/<\/(div|p|li)>/gi, '\n'); return (t.textContent || '').replace(/\n{3,}/g, '\n\n').trim(); }
  return d.text || '';
};

export async function estruturaTool(home, p, tool, opts = {}) {
  // em ecrã inteiro a ferramenta passa para uma camada por cima da página (fora do canvas da página)
  let box = home; let fsHost = null;
  const canEdit = p.canEdit !== false;
  const base = location.hash.split('/f/')[0];
  const ZKEY = `es-zoom:${tool.id}`;
  const st = { bid: tool.data?.board_id || null, items: [], chars: [], real: [], realShots: [], kids: [], tasks: [], urls: {}, dead: false, hover: null, openQ: {}, showRole: {}, fs: false, zoom: (() => { try { return Math.min(1.5, Math.max(0.3, parseFloat(localStorage.getItem(ZKEY)) || 1)); } catch { return 1; } })() };
  const depts = p.departments || [];
  // vista das cenas: colunas (tudo de cada cena) ou cartões (todas lado a lado, para ver o filme inteiro e reorganizar)
  const VKEY = `es-view:${tool.id}`;
  st.view = (() => { try { return localStorage.getItem(VKEY) === 'cards' ? 'cards' : 'cols'; } catch { return 'cols'; } })();
  // cada vista tem o seu zoom (colunas a 44% para ver muitas; os cartões precisam de outro)
  const zKey = () => (st.view === 'cards' ? `${ZKEY}:cards` : ZKEY);
  const readZoom = () => { try { const v = parseFloat(localStorage.getItem(zKey())); return Number.isFinite(v) ? Math.min(1.5, Math.max(0.3, v)) : 1; } catch { return 1; } };
  st.zoom = readZoom();

  // ---------- dados ----------
  const scenes = () => st.items.filter((c) => c.kind === 'column' && c.data?.scene).sort((a, b) => (a.data.scene.order ?? 0) - (b.data.scene.order ?? 0));
  const members = (col) => st.items.filter((i) => i.kind !== 'column' && i.data?.col === col.id).sort((a, b) => (a.data.ci ?? 0) - (b.data.ci ?? 0));
  const roleOf = (col, r) => members(col).find((m) => m.kind === 'note' && m.data?.role === r);
  // plano = nota ou imagem marcada com data.shot (ou ligada a um plano do filme); as outras imagens são fotos soltas da cena
  const isShot = (m) => (m.kind === 'image' || m.kind === 'note') && !!(m.data?.shot || m.data?.shot_ref);
  const cardsOf = (col) => members(col).filter((m) => !(m.kind === 'note' && m.data?.role));
  // cenas em standby: ficam no fim, sem número, e não entram no filme
  const isSb = (c) => !!c.data.scene.standby;
  const active = () => scenes().filter((c) => !isSb(c));
  const standby = () => scenes().filter(isSb);
  const ordered = () => [...active(), ...standby()];
  // secções (Introdução, Ato I…): guardadas na ferramenta, por ordem; cada cena diz a sua em data.scene.section.
  // A ordem das cenas segue sempre as secções, por isso a numeração (e o board) bate certo sem saber das secções.
  const secs = () => (Array.isArray(tool.data?.sections) ? tool.data.sections : []);
  const secOf = (c) => { const id = c.data.scene.section; return id && secs().some((x) => x.id === id) ? id : null; };
  const group = (arr) => [...arr.filter((c) => !secOf(c)), ...secs().flatMap((x) => arr.filter((c) => secOf(c) === x.id))];
  // secções e o resto da ferramenta: várias pessoas ao mesmo tempo, as mudanças juntam-se (collab.js)
  const cdoc = collabDoc({ id: tool.id, at: tool.updated_at || null, get: () => tool.data || (tool.data = {}), redraw: () => draw(), root: box });
  const saveTool = saveLater(() => cdoc.write(), 500);
  const setSecs = (list) => { tool.data = { ...(tool.data || {}), sections: list }; saveTool(); };
  const num = (col) => (isSb(col) ? '' : String(active().indexOf(col) + 1));
  const shotLabel = (col, m) => `${num(col)}.${cardsOf(col).filter(isShot).indexOf(m) + 1}`;
  const charName = (id) => st.chars.find((c) => c.id === id)?.name;
  const moved = () => active().filter((c) => c.data.scene.orig && c.data.scene.orig !== num(c));
  const missingReal = () => st.real.filter((r) => !scenes().some((c) => c.data.scene.ref === r.id));
  const byId = (id) => st.items.find((i) => i.id === id);

  const upd = async (it, fields) => { const patch = {}; fields.forEach((f) => (patch[f] = it[f])); const { error } = await sb.from('board_items').update(patch).eq('id', it.id); if (error) toast('Não foi possível guardar: ' + error.message); };
  // Desfazer: voltar a pôr os cartões que saíram (com o mesmo id, no mesmo sítio)
  const bringBack = async (rows) => {
    const clean = rows.map((x) => { const r = {}; ['id', 'board_id', 'project_id', 'kind', 'x', 'y', 'w', 'h', 'z', 'data', 'created_by', 'created_at'].forEach((k) => { if (x[k] !== undefined) r[k] = x[k]; }); return r; });
    const { error } = await sb.from('board_items').insert(clean); if (error) return toast(error.message);
    st.items.push(...rows.filter((x) => !st.items.some((y) => y.id === x.id))); if (box.isConnected) draw();
  };
  const savers = new Map();
  const saveData = (it) => { if (!savers.has(it.id)) savers.set(it.id, saveLater(() => upd(it, ['data']), 600)); savers.get(it.id)(); };
  const maxZ = () => Math.max(0, ...st.items.map((i) => i.z || 0));
  async function insert(rows) {
    const { data, error } = await sb.from('board_items').insert(rows.map((r) => ({ board_id: st.bid, project_id: p.id, x: 0, y: 0, w: 280, h: 120, z: maxZ() + 1, ...r }))).select();
    if (error) { toast('Não foi possível criar: ' + error.message); return []; }
    st.items.push(...data); return data;
  }
  // posição aproximada dentro da coluna; o board volta a arrumar a coluna quando abre
  const inCol = (col, ci, extra = {}) => ({ x: col.x + 10, y: col.y + 50 + members(col).length * 130, w: COL_W - 20, z: (col.z || 0) + 1 + members(col).length, ...extra, data: { col: col.id, ci, ...(extra.data || {}) } });
  const nextCi = (col) => Math.max(-1, ...members(col).map((m) => m.data.ci ?? 0)) + 1;

  async function ensureBoard() {
    if (st.bid) {
      const { data } = await sb.from('boards').select('id').eq('id', st.bid).maybeSingle();
      if (data) return true;
    }
    if (!canEdit) return false;
    const { data: row, error } = await sb.from('boards').insert({ project_id: p.id, parent_id: tool.id, title: 'Cenas', kind: 'board', position: 0, data: { scenes_board: true } }).select().single();
    if (error) { toast(error.message); return false; }
    if (Array.isArray(p._boards)) p._boards.push(row);
    st.bid = row.id;
    const old = Array.isArray(tool.data?.scenes) ? tool.data : null; // versão anterior: cenas guardadas na própria ferramenta
    tool.data = { ...(tool.data || {}), board_id: row.id }; delete tool.data.scenes; delete tool.data.free;
    await sb.from('boards').update({ data: tool.data }).eq('id', tool.id);
    if (old && (old.scenes.length || old.free?.length)) await migrate(old);
    return true;
  }
  async function migrate(old) {
    let x = 40;
    for (const [i, s] of old.scenes.entries()) {
      const [col] = await insert([{ kind: 'column', x: s.bx ?? x, y: s.by ?? 40, w: COL_W, h: 150, z: 1, data: { title: s.title || '', scene: { order: i, ref: s.ref || null, orig: s.orig || '', chars: s.chars || [] } } }]);
      x += COL_W + 40; if (!col) continue;
      const rows = [];
      if (s.desc) rows.push(inCol(col, -3, { kind: 'note', h: 110, data: { role: 'desc', text: s.desc } }));
      (s.cards || []).forEach((c, k) => rows.push(c.t === 'note' ? inCol(col, k, { kind: 'note', data: { text: c.text || '' } })
        : c.img ? inCol(col, k, { kind: 'image', h: 160, data: { path: c.img, shot: true, caption: c.text || '', ...(c.ref ? { shot_ref: c.ref } : {}) } })
          : inCol(col, k, { kind: 'note', data: { shot: true, text: c.text || '', ...(c.ref ? { shot_ref: c.ref } : {}) } })));
      if (rows.length) await insert(rows);
    }
    const free = (old.free || []).map((f) => (f.t === 'img' ? { kind: 'image', x: f.x, y: f.y + 600, w: f.w || 240, h: Math.round((f.w || 240) * 0.66), data: { path: f.img } } : { kind: 'note', x: f.x, y: f.y + 600, w: f.w || 220, h: 140, data: { text: f.text || '' } }));
    if (free.length) await insert(free);
  }

  async function load() {
    if (!(await ensureBoard())) { box.innerHTML = '<p class="muted">Este brainstorm ainda não tem cenas.</p>'; return; }
    const [{ data: items }, { data: chars }, { data: real }, { data: shots }, { data: kids }] = await Promise.all([
      sb.from('board_items').select('*').eq('board_id', st.bid),
      sb.from('characters').select('id, name').eq('project_id', p.id).order('position'),
      sb.from('scenes').select('id, number, heading, note, character_ids, position').eq('project_id', p.id).order('position'),
      sb.from('shots').select('id, scene_id, code, description, framing, image_path, position').eq('project_id', p.id).order('position'),
      sb.from('boards').select('id, title, kind, position, created_at, data').eq('parent_id', tool.id).order('position').order('created_at'),
    ]);
    if (st.dead) return;
    st.items = items || []; st.chars = chars || []; st.real = real || []; st.realShots = shots || []; st.kids = (kids || []).filter((k) => k.id !== st.bid);
    if (!tool.data?.seeded && canEdit) { // a primeira vez, começa com as cenas que já existem no guião
      tool.data = { ...(tool.data || {}), seeded: true }; saveTool();
      if (!scenes().length && st.real.length) await importReal(st.real);
    }
    await loadTasks();
    await loadUrls();
    st.loaded = true;
    draw();
    live();
  }
  // o que outras pessoas mudam nas cenas, cartões e questões aparece aqui sem recarregar
  // (as nossas próprias gravações também chegam pelo Realtime: essas ignoram-se, já cá estão)
  let rt = null, rtT = null, rtQ = null;
  const strip = (x) => { const r = { ...(x || {}) }; delete r.updated_at; delete r.created_at; return r; };
  function live() {
    if (rt || !st.bid) return;
    rt = sb.channel(`es-${st.bid}-${Math.random().toString(36).slice(2, 8)}`)
      .on('postgres_changes', { event: '*', schema: DB_SCHEMA, table: 'board_items', filter: `board_id=eq.${st.bid}` }, (pl) => {
        const row = pl.new && pl.new.id ? pl.new : pl.old; if (!row?.id) return;
        const mine = st.items.find((x) => x.id === row.id);
        if (pl.eventType === 'DELETE' ? !mine : mine && same(strip(mine), strip(pl.new))) return;
        clearTimeout(rtT); rtT = setTimeout(refreshItems, 500);
      })
      .on('postgres_changes', { event: '*', schema: DB_SCHEMA, table: 'tasks', filter: `project_id=eq.${p.id}` }, (pl) => {
        const row = pl.new && pl.new.id ? pl.new : pl.old; if (row?.entity_type && row.entity_type !== 'bscene') return;
        const mine = st.tasks.find((x) => x.id === row?.id);
        if (pl.eventType !== 'DELETE' && mine && same(strip(mine), strip(pl.new))) return;
        clearTimeout(rtQ); rtQ = setTimeout(async () => { if (st.dead) return; await loadTasks(); redrawKeepingFocus(box, draw); }, 500);
      })
      .subscribe();
  }
  async function refreshItems() {
    if (st.dead) return;
    const { data } = await sb.from('board_items').select('*').eq('board_id', st.bid); if (st.dead || !data) return;
    st.items = data; await loadUrls(); redrawKeepingFocus(box, draw);
  }
  async function loadTasks() {
    const ids = scenes().map((c) => c.id);
    const { data } = ids.length ? await sb.from('tasks').select('*').eq('project_id', p.id).eq('entity_type', 'bscene').in('entity_id', ids) : { data: [] };
    st.tasks = data || [];
  }
  async function loadUrls() {
    const paths = st.items.filter((i) => i.kind === 'image').map((i) => i.data?.thumb || i.data?.path).filter(Boolean);
    if (paths.length) Object.assign(st.urls, await signedUrls(paths));
  }
  const imgUrl = (m) => st.urls[m.data?.thumb] || st.urls[m.data?.path];

  async function importReal(list) {
    const sc = scenes(); let order = sc.length ? (sc.at(-1).data.scene.order ?? 0) + 1 : 0;
    let x = Math.max(40, ...sc.map((c) => c.x + c.w + 40)); const y = sc.length ? Math.min(...sc.map((c) => c.y)) : 40;
    for (const r of list) {
      const [col] = await insert([{ kind: 'column', x, y, w: COL_W, h: 150, z: 1, data: { title: r.heading || '', scene: { order: order++, ref: r.id, orig: r.number || '', chars: Array.isArray(r.character_ids) ? r.character_ids.filter((v) => typeof v === 'string') : [] } } }]);
      x += COL_W + 40; if (!col) continue;
      const rows = [];
      if (r.note) rows.push(inCol(col, -3, { kind: 'note', h: 110, data: { role: 'desc', text: r.note } }));
      st.realShots.filter((s) => s.scene_id === r.id).forEach((s, k) => rows.push(s.image_path
        ? inCol(col, k, { kind: 'image', h: 160, data: { path: s.image_path, shared: true, shot: true, caption: s.description || s.framing || '', shot_ref: s.id } })
        : inCol(col, k, { kind: 'note', data: { shot: true, text: s.description || s.framing || '', shot_ref: s.id } })));
      if (rows.length) await insert(rows);
    }
  }

  // ---------- desenhar ----------
  const cardH = (col, m) => {
    const del = canEdit ? `<button type="button" class="es-x" data-cdel aria-label="Tirar">${ICON.close}</button>` : '';
    const grip = canEdit ? 'data-grip draggable="true" title="Arrasta para mudar de lugar ou de cena"' : '';
    if (isShot(m)) {
      const u = m.kind === 'image' ? imgUrl(m) : null; const txt = m.kind === 'image' ? m.data.caption || '' : plain(m.data);
      return `<article class="es-card es-shot" data-card="${m.id}">
        <button type="button" class="es-img ${u ? 'has' : ''}" data-cimg aria-label="${u ? 'Ver a imagem' : 'Pôr uma imagem de referência'}">${u ? `<img src="${esc(u)}" alt="" loading="lazy" draggable="false">` : `<span>${ICON.image}<small>${canEdit ? 'Imagem de referência' : 'Sem imagem'}</small></span>`}</button>
        <div class="es-ct"><b class="es-lbl" ${grip}>Plano ${shotLabel(col, m)}</b><textarea data-ctext rows="2" placeholder="O que se vê neste plano" aria-label="Descrição do plano ${shotLabel(col, m)}" ${canEdit ? '' : 'readonly'}>${esc(txt)}</textarea></div>${del}</article>`;
    }
    if (m.kind === 'image') {
      const u = imgUrl(m);
      return `<article class="es-card es-photo" data-card="${m.id}">${canEdit ? `<span class="es-grip" ${grip} aria-hidden="true"></span>` : ''}
        <button type="button" class="es-pimg" data-cimg aria-label="Ver a foto">${u ? `<img src="${esc(u)}" alt="${esc(m.data.caption || '')}" loading="lazy" draggable="false">` : '<span class="muted small">A carregar…</span>'}</button>
        <div class="es-ct"><textarea data-ctext rows="1" placeholder="Legenda" aria-label="Legenda da foto" ${canEdit ? '' : 'readonly'}>${esc(m.data.caption || '')}</textarea>${canEdit ? '<button type="button" class="link-btn small" data-toshot title="Esta foto passa a ser um plano desta cena">Passar a plano</button>' : ''}</div>${del}</article>`;
    }
    if (m.kind === 'note') return `<article class="es-card es-note" data-card="${m.id}">${canEdit ? `<span class="es-grip" ${grip} aria-hidden="true"></span>` : ''}<textarea data-ctext rows="2" placeholder="Nota" aria-label="Nota" ${canEdit ? '' : 'readonly'}>${esc(plain(m.data))}</textarea>${del}</article>`;
    return `<article class="es-card es-other" data-card="${m.id}">${canEdit ? `<span class="es-grip" ${grip} aria-hidden="true"></span>` : ''}<span>${esc(KIND_NAME[m.kind] || 'Cartão')}${m.data?.title ? ` · ${esc(m.data.title)}` : ''}</span><a class="link-btn small" href="${base}/b/${st.bid}">Ver no board</a></article>`;
  };
  const taskRow = (t) => {
    const dep = depts.find((x) => x.id === t.department); const d = t.due ? dueInfo(t.due, t.status) : null;
    return `<li class="es-q ${t.status === 'done' ? 'done' : ''}" data-task="${t.id}"><button type="button" class="tp-cb" data-qtoggle aria-label="${t.status === 'done' ? 'Voltar a pôr por resolver' : 'Marcar como resolvida'}">${t.status === 'done' ? ICON.check : ''}</button>
      <button type="button" class="es-qtx" data-qedit>${esc(t.title)}${dep || d ? `<span class="tp-meta">${dep ? `<span class="dchip" style="--dc:${esc(dep.color || '#888')}">${esc(dep.name)}</span>` : ''}${d ? `<span class="due due-${d.tone}">${esc(d.label)}</span>` : ''}</span>` : ''}</button></li>`;
  };
  // resumo da cena fechada: descrição, personagens e contagens (refeito ao fechar, para mostrar o que se acabou de escrever)
  const peekHtml = (col) => {
    const n = num(col), sc = col.data.scene, cards = cardsOf(col), nShots = cards.filter(isShot).length, nNotes = cards.length - nShots;
    const open = st.tasks.filter((t) => t.entity_id === col.id && t.status !== 'done').length;
    const descTxt = plain(roleOf(col, 'desc')?.data).replace(/\s+/g, ' ').trim();
    const who = (sc.chars || []).map(charName).filter(Boolean);
    return `<button type="button" class="es-peek" data-fold aria-label="Abrir a cena ${n}">
        ${descTxt ? `<p>${esc(descTxt)}</p>` : '<p class="muted">Sem descrição</p>'}
        ${who.length ? `<span class="es-peek-c">${who.map(esc).join(' · ')}</span>` : ''}
        <span class="es-peek-n">${[`${nShots} ${nShots === 1 ? 'plano' : 'planos'}`, nNotes ? `${nNotes} ${nNotes === 1 ? 'nota' : 'notas'}` : '', open ? `${open} ${open === 1 ? 'questão' : 'questões'}` : ''].filter(Boolean).join(' · ')}</span></button>`;
  };
  const column = (col) => {
    const sc = col.data.scene; const n = num(col); const color = col.data.bg || '#8e8e93';
    const free = st.chars.filter((c) => !(sc.chars || []).includes(c.id));
    const cards = cardsOf(col); const nShots = cards.filter(isShot).length;
    const qs = st.tasks.filter((t) => t.entity_id === col.id); const open = qs.filter((t) => t.status !== 'done'), done = qs.filter((t) => t.status === 'done');
    const fold = isFolded(col.id);
    const peek = peekHtml(col);
    return `<section class="es-col ${isSb(col) ? 'is-sb' : ''} ${fold ? 'folded' : ''}" data-sc="${col.id}" style="--sc:${esc(color)}">
      <header class="es-h">${canEdit ? '<span class="es-hgrip" draggable="true" title="Arrasta para mudar a cena de lugar" aria-hidden="true"></span>' : ''}${canEdit ? `<button type="button" class="es-num ${n ? '' : 'sb'}" data-numpop draggable="true" title="${n ? 'Clica para pôr em standby · arrasta para mudar de lugar' : 'Em standby · clica para voltar a pôr no filme'}">${n || '—'}</button>` : `<span class="es-num ${n ? '' : 'sb'}">${n || '—'}</span>`}
        <input class="es-title" data-stitle value="${esc(col.data.title || '')}" placeholder="Cena sem título" aria-label="Título da cena ${n}" ${canEdit ? '' : 'readonly'}>
        <button type="button" class="es-fold" data-fold aria-expanded="${!fold}" title="${fold ? 'Abrir a cena' : 'Recolher a cena'}" aria-label="${fold ? 'Abrir' : 'Recolher'} a cena ${n}">${ICON.chev}</button>
        ${canEdit ? `<button type="button" class="es-more" data-smenu aria-label="Opções da cena ${n}">${ICON.dots}</button>` : ''}</header>
      <div class="es-peekw"><div class="es-foldin">${peek}</div></div>
      <div class="es-bodyw"><div class="es-foldin es-body">
      ${isSb(col) ? '<p class="es-was new">Em standby · sem número</p>' : sc.orig && sc.orig !== n ? `<p class="es-was">No guião era a cena ${esc(sc.orig)}</p>` : !sc.ref && st.real.length ? '<p class="es-was new">Cena nova, ainda não está no guião</p>' : ''}
      ${ROLES.map(([r, label]) => { const nt = roleOf(col, r); const v = plain(nt?.data); if (!v && !st.showRole[col.id + r]) return ''; return `<label class="es-role es-r-${r}"><span>${esc(label)}</span><textarea data-role="${r}" rows="${r === 'desc' ? 3 : 2}" placeholder="${r === 'desc' ? 'O que acontece nesta cena' : r === 'goal' ? 'O que esta cena tem de conseguir' : 'O que não pode falhar: hora, luz, autorizações…'}" ${canEdit ? '' : 'readonly'}>${esc(v)}</textarea></label>`; }).join('')}
      <div class="es-chars">${canEdit ? ROLES.filter(([r]) => !plain(roleOf(col, r)?.data) && !st.showRole[col.id + r]).map(([r, label]) => `<button type="button" class="es-pill" data-showrole="${r}">+ ${esc(r === 'desc' ? 'Descrição' : label)}</button>`).join('') : ''}${(sc.chars || []).map((id) => charName(id) ? `<span class="es-chip-c">${esc(charName(id))}${canEdit ? `<button type="button" data-crm="${id}" aria-label="Tirar ${esc(charName(id))} desta cena">${ICON.close}</button>` : ''}</span>` : '').join('')}
        ${canEdit && free.length ? `<select data-cadd aria-label="Juntar uma personagem a esta cena"><option value="">+ Personagens</option>${free.map((c) => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select>` : ''}</div>
      <div class="es-cards" data-cards>${cards.map((m) => cardH(col, m)).join('')}</div>
      ${canEdit ? `<div class="es-add"><button type="button" data-add="shot">${ICON.plus} Plano</button><button type="button" data-add="note">${ICON.plus} Nota</button><button type="button" data-addphoto>${ICON.plus} Foto</button></div>` : ''}
      <div class="es-qs"><div class="es-qh"><b>Questões</b>${open.length ? `<span class="tp-count">${open.length}</span>` : ''}</div>
        <ul class="es-ql">${open.map(taskRow).join('')}</ul>
        ${canEdit ? `<form class="es-qadd" data-qadd><input name="t" placeholder="Nova questão" aria-label="Nova questão da cena ${n}" autocomplete="off">${depts.length ? `<select name="d" aria-label="Departamento"><option value="">Departamento</option>${depts.map((d) => `<option value="${esc(d.id)}">${esc(d.name)}</option>`).join('')}</select>` : ''}<button class="btn ghost sm" aria-label="Juntar a questão">${ICON.plus}</button></form>` : ''}
        ${done.length ? `<button type="button" class="tp-donebtn" data-qdone aria-expanded="${!!st.openQ[col.id]}">${st.openQ[col.id] ? 'Esconder' : 'Ver'} as resolvidas (${done.length})</button>${st.openQ[col.id] ? `<ul class="es-ql">${done.map(taskRow).join('')}</ul>` : ''}` : ''}</div>
      <footer class="es-foot muted small">${nShots} ${nShots === 1 ? 'plano' : 'planos'}</footer>
      </div></div>
    </section>`;
  };

  const sq = (c) => { const n = num(c), o = c.data.scene.orig; return `<button type="button" role="listitem" class="es-sq ${isSb(c) ? 'sb' : o && o !== n ? 'moved' : ''}" data-sq="${c.id}" style="--sc:${esc(c.data.bg || '#8e8e93')}" ${canEdit ? 'draggable="true"' : ''} title="${esc(isSb(c) ? `Em standby: ${c.data.title || 'Cena sem título'}` : `${n}. ${c.data.title || 'Cena sem título'}${o && o !== n ? ` (era a ${o})` : ''}`)}"><b>${n || '—'}</b><span>${esc(c.data.title || '—')}</span></button>`; };
  // secção em que se está a trabalhar: aparece primeiro (à esquerda); as outras vêm a seguir, pela ordem
  const FOCUSKEY = `es-focus:${tool.id}`;
  const focusId = () => { let f = null; try { f = localStorage.getItem(FOCUSKEY); } catch { /* nada */ } return secs().some((x) => x.id === f) ? f : secs()[0]?.id || null; };
  const secsView = () => { const f = focusId(); const all = secs(); return f ? [all.find((x) => x.id === f), ...all.filter((x) => x.id !== f)] : all; };
  function focusSec(id, then) {
    try { localStorage.setItem(FOCUSKEY, id); } catch { /* nada */ }
    if (isFolded(`sec:${id}`)) setFolded(`sec:${id}`, false);
    draw();
    requestAnimationFrame(() => { const cols = box.querySelector('.es-cols'); if (cols) cols.scrollTo({ left: 0, behavior: 'smooth' }); then?.(); });
  }
  function draw() {
    if (st.dead) return;
    const sc = scenes(), mv = moved(), miss = missingReal();
    const scroll = box.querySelector('.es-cols')?.scrollLeft || 0; st.scrollTop = box.querySelector('.es-cols')?.scrollTop || 0;
    const cardTop = box.querySelector('.es-cards')?.scrollTop ?? st.cardTop ?? 0;
    box.innerHTML = `<div class="es ${st.fs ? 'fs' : ''}" style="--esz:${st.zoom}">
      <nav class="es-tabs" aria-label="Boards deste brainstorm">
        ${st.fs && opts.nav ? `<button type="button" class="es-tab es-pages" data-sideopen title="Páginas do projeto (ou encosta o rato à esquerda)" aria-label="Abrir as páginas do projeto">${ICON.list}</button>` : ''}<span class="es-tab on" aria-current="page">${ICON.columns}Cenas</span>
        ${st.kids.map((k) => `<a class="es-tab" href="${base}/b/${k.id}">${ICON.board}${esc(k.title)}</a>`).join('')}
        ${canEdit ? `<button type="button" class="es-tab add" data-esnewb>${ICON.plus}Board livre</button>` : ''}
      </nav>
      <div class="es-line">
        <div class="es-map es-mapc" aria-label="Secções">${secs().map((x) => `<div class="es-sgrp ${focusId() === x.id ? 'on' : ''}" data-secdrop="${x.id}"><button type="button" class="es-sgl" ${st.view === 'cards' ? `data-cardgo="${x.id}" title="Ir para esta secção"` : `data-secgo="${x.id}" title="Trabalhar nesta secção (fica à esquerda)"`}><span data-seclbl="${x.id}">${esc(x.title || 'Secção')}</span><b class="es-sgn">${active().filter((c) => secOf(c) === x.id).length}</b></button></div>`).join('')}
          ${standby().length ? `<div class="es-sb" data-sbzone title="Cenas em standby: sem número, ficam de fora do filme"><span class="es-sbl">Standby · ${standby().length}</span></div>` : ''}</div>
        <div class="es-acts">
          <div class="es-zoom" role="group" aria-label="Zoom"><button type="button" data-zoom="-1" aria-label="Afastar">${ICON.minus}</button><button type="button" data-zoom="0" class="es-zpct" title="Voltar a 100%">${Math.round(st.zoom * 100)}%</button><button type="button" data-zoom="1" aria-label="Aproximar">${ICON.plus}</button></div>
          <button type="button" class="btn ghost sm es-fsbtn" data-fs aria-pressed="${st.fs}" title="${st.fs ? 'Sair do ecrã inteiro (Esc)' : 'Ver em ecrã inteiro'}">${ICON.fit}${st.fs ? 'Sair do ecrã inteiro' : 'Ecrã inteiro'}</button>
          <div class="es-seg" role="group" aria-label="Ver as cenas"><button type="button" data-esview="cols" aria-pressed="${st.view === 'cols'}">${ICON.columns}Colunas</button><button type="button" data-esview="cards" aria-pressed="${st.view === 'cards'}" title="Todas as cenas em cartões, lado a lado: ver o filme inteiro e reorganizar">${GRID}Cartões</button><a href="${base}/b/${st.bid}" aria-pressed="false">${ICON.board}Board</a></div>
          ${mv.length ? `<span class="es-mv">${mv.length} ${mv.length === 1 ? 'cena mudou' : 'cenas mudaram'} de lugar</span>` : ''}
          ${canEdit && mv.length ? '<button type="button" class="btn ghost sm" data-reset>Repor a ordem do guião</button>' : ''}
          ${canEdit && miss.length ? `<button type="button" class="btn ghost sm" data-import>Trazer ${miss.length} ${miss.length === 1 ? 'cena' : 'cenas'} do guião</button>` : ''}
          ${sc.length && st.view === 'cols' ? `<button type="button" class="btn ghost sm es-foldall" data-foldall>${ICON.chev}${ordered().every((c) => isFolded(c.id)) ? 'Abrir todas' : 'Recolher todas'}</button>` : ''}
          ${canEdit ? `<button type="button" class="btn ghost sm es-addbtn" data-esadd aria-label="Juntar uma cena ou uma secção" title="Juntar uma cena ou uma secção">${ICON.plus}</button>` : ''}
          ${canEdit && sc.length ? '<button type="button" class="btn ghost sm" data-arrange title="Põe as colunas das cenas lado a lado, pela ordem, no board">Organizar</button>' : ''}
          ${canEdit && sc.length ? '<button type="button" class="btn primary sm" data-apply>Aplicar ao filme</button>' : ''}
        </div>
      </div>
      ${(sc.length || secs().length) && st.view === 'cards' ? cardsHtml() : sc.length || secs().length ? `<div class="es-cols"><div class="es-colsz">${active().filter((c) => !secOf(c)).map(column).join('')}${secsView().map((x) => `<div class="es-sec ${isFolded(`sec:${x.id}`) ? 'sfold' : ''} ${focusId() === x.id ? 'focus' : ''}" data-secdrop="${x.id}"><button type="button" class="es-secfold" data-secfold="${x.id}" aria-expanded="${!isFolded(`sec:${x.id}`)}" title="${isFolded(`sec:${x.id}`) ? 'Abrir a secção' : 'Fechar a secção'}" aria-label="${isFolded(`sec:${x.id}`) ? 'Abrir' : 'Fechar'} a secção ${esc(x.title || '')}">${ICON.chev}</button><input class="es-secname" data-secname="${x.id}" value="${esc(x.title || '')}" placeholder="Secção" aria-label="Nome da secção" ${canEdit ? '' : 'readonly'}>${canEdit ? `<button type="button" class="es-more" data-secmenu="${x.id}" aria-label="Opções da secção ${esc(x.title)}">${ICON.dots}</button>` : ''}<span class="es-secn">${active().filter((c) => secOf(c) === x.id).length} cenas</span><div class="es-secpeek">${active().filter((c) => secOf(c) === x.id).map((c) => `<button type="button" class="es-secq" data-secopen="${x.id}" data-secq="${c.id}" style="--sc:${esc(c.data.bg || '#8e8e93')}" title="Abrir a cena ${num(c)}${c.data.title ? ` · ${esc(c.data.title)}` : ''}">${num(c)}</button>`).join('')}</div>${canEdit ? `<button type="button" class="es-secadd" data-secaddscene="${x.id}">${ICON.plus} Cena</button>` : ''}</div>${(() => { const cs = active().filter((c) => secOf(c) === x.id); return `<div class="es-secb ${isFolded(`sec:${x.id}`) ? 'folded' : ''} ${focusId() === x.id ? 'focus' : ''}" data-secb="${x.id}" style="--n:${cs.length}"><div class="es-secbi">${cs.map(column).join('')}</div></div>`; })()}`).join('')}${standby().map(column).join('')}</div></div>`
        : `<div class="empty-box"><p>Ainda não há cenas.</p><p class="muted small">Cada cena é uma coluna: o que acontece, o objetivo, quem está, os planos com imagens de referência e as questões por resolver. No board vês as mesmas cenas e podes juntar tudo o que quiseres à volta.</p>${canEdit ? `<button type="button" class="btn primary" data-addscene>${ICON.plus} Primeira cena</button>` : ''}</div>`}
    </div>`;
    if (st.fs && opts.nav) sideNav();
    const cols = box.querySelector('.es-cols'); if (cols) { cols.scrollLeft = scroll; cols.scrollTop = st.scrollTop || 0; }
    const cds = box.querySelector('.es-cards'); if (cds) { cds.scrollTop = cardTop; st.cardTop = cardTop; }
    document.body.classList.toggle('es-fs-on', st.fs);
    box.querySelectorAll('.es textarea').forEach((t) => { grow(t); t.addEventListener('input', () => grow(t)); if (!t.readOnly) bullets(t); });
    bind();
  }

  const colOf = (el) => byId(el.closest('[data-sc]')?.dataset.sc);
  const cardOf = (el) => byId(el.closest('[data-card]')?.dataset.card);

  // tópicos: "- " (ou "* ") no início de uma linha passa a "• "; Enter continua o tópico; Enter num tópico vazio acaba a lista
  const BUL = '• ';
  function bullets(t) {
    const lineStart = () => t.value.lastIndexOf('\n', t.selectionStart - 1) + 1;
    const fire = () => t.dispatchEvent(new Event('input', { bubbles: true }));
    t.addEventListener('input', (e) => {
      if (e.inputType !== 'insertText' || e.data !== ' ') return;
      const ls = lineStart(), pos = t.selectionStart;
      if (pos - ls === 2 && /^[-*] $/.test(t.value.slice(ls, pos))) { t.setRangeText(BUL, ls, pos, 'end'); fire(); }
    });
    t.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' || e.shiftKey || e.isComposing || t.selectionStart !== t.selectionEnd) return;
      const ls = lineStart(); const line = t.value.slice(ls, t.value.indexOf('\n', ls) < 0 ? t.value.length : t.value.indexOf('\n', ls));
      if (!line.startsWith(BUL)) return;
      e.preventDefault();
      if (line.trim() === BUL.trim()) t.setRangeText('', ls, ls + line.length, 'end'); // tópico vazio: acaba a lista
      else t.setRangeText('\n' + BUL, t.selectionStart, t.selectionStart, 'end');
      fire();
    });
  }
  // as caixas de texto crescem com o texto (sem barra de deslocamento)
  function grow(t) { if (!t.isConnected) return; t.style.height = 'auto'; t.style.height = `${t.scrollHeight + 2}px`; }
  // zoom à volta de um ponto (o rato, ou o centro do que se vê): o que está debaixo dele fica no mesmo sítio
  function setZoom(z, at) {
    const old = st.zoom;
    st.zoom = Math.round(Math.min(1.5, Math.max(0.3, z)) * 100) / 100; try { localStorage.setItem(zKey(), String(st.zoom)); } catch { /* nada */ }
    const cols = box.querySelector('.es-cols') || box.querySelector('.es-cards'); const r = cols?.getBoundingClientRect();
    let pt = at; if (!pt && r) pt = { x: r.left + (Math.min(r.right, innerWidth) - r.left) / 2, y: (Math.max(r.top, 0) + Math.min(r.bottom, innerHeight)) / 2 };
    // a coluna (ou a barra da secção) debaixo do ponto, e onde o ponto está dentro dela
    let el = pt ? document.elementFromPoint(pt.x, pt.y) : null; el = el && cols?.contains(el) ? (el.closest('.es-col, .es-ic') || [...(cols.querySelector('.es-colsz, .es-cardsz') || cols).children].find((c) => c.contains(el))) : null;
    const r0 = el?.getBoundingClientRect(); const fx = r0 ? (pt.x - r0.left) / (r0.width || 1) : 0, fy = r0 ? (pt.y - r0.top) / (r0.height || 1) : 0;
    const es = box.querySelector('.es'); if (es) es.style.setProperty('--esz', st.zoom);
    if (el && old !== st.zoom) {
      const r1 = el.getBoundingClientRect();
      cols.scrollLeft += r1.left + fx * r1.width - pt.x;
      const dy = r1.top + fy * r1.height - pt.y;
      if (cols.scrollHeight > cols.clientHeight + 2) cols.scrollTop += dy; else if (!st.fs) window.scrollBy(0, dy);
    }
    const pc = box.querySelector('.es-zpct'); if (pc) pc.textContent = Math.round(st.zoom * 100) + '%';
  }
  const FKEY = `es-fs:${tool.id}`;
  function setFs(on) {
    st.fs = on; try { localStorage.setItem(FKEY, on ? '1' : '0'); } catch { /* nada */ }
    if (on) { if (!fsHost) fsHost = document.querySelector('.es-fshost'); if (!fsHost) { fsHost = document.createElement('div'); fsHost.className = 'es-fshost'; document.body.appendChild(fsHost); } home.innerHTML = '<p class="muted">Em ecrã inteiro.</p>'; box = fsHost; }
    else { fsHost?.remove(); fsHost = null; box = home; }
    if (st.loaded) draw(); else box.innerHTML = `<div class="es ${on ? 'fs' : ''}"><p class="muted">A carregar…</p></div>`;
  }
  const onKey = (e) => {
    if (e.key === 'Escape' && st.fs && !document.querySelector('#modal.open')) setFs(false);
    // em ecrã inteiro, Ctrl/⌘ + «+», «−» e «0» fazem zoom às cenas (e não à página)
    if (st.fs && (e.ctrlKey || e.metaKey) && !e.altKey && ['+', '=', '-', '_', '0'].includes(e.key)) { e.preventDefault(); setZoom(e.key === '0' ? 1 : st.zoom * (e.key === '-' || e.key === '_' ? 1 / 1.1 : 1.1)); }
  };
  document.addEventListener('keydown', onKey);

  // cena nova: no fim da secção indicada (ou da última secção, se houver)
  async function addScene(e, secId) {
    const sc = scenes(); const sec = secId !== undefined ? secId : secs().at(-1)?.id || null;
    const x = sc.length ? Math.max(...sc.map((c) => c.x + c.w)) + 40 : 40, y = sc.length ? Math.min(...sc.map((c) => c.y)) : 40;
    const [col] = await insert([{ kind: 'column', x, y, w: COL_W, h: 150, z: 1, data: { title: '', scene: { order: sc.length ? Math.max(...sc.map((c) => c.data.scene.order ?? 0)) + 1 : 0, chars: [], ...(sec ? { section: sec } : {}) } } }]);
    if (!col) return;
    await regroup();
    const el = box.querySelector(`[data-sc="${col.id}"]`); el?.scrollIntoView({ block: 'nearest', inline: 'center' });
    el?.querySelector('[data-stitle]')?.focus();
  }
  async function setOrder(list, sbChanged = null) { // nova ordem das cenas: grava só as que mudaram
    const ch = new Set(sbChanged ? [sbChanged] : []);
    list.forEach((c, i) => { if (c.data.scene.order !== i) { c.data = { ...c.data, scene: { ...c.data.scene, order: i } }; ch.add(c); } });
    draw(); await Promise.all([...ch].map((c) => upd(c, ['data'])));
  }
  // pôr uma cena antes/depois de outra, ou no fim do standby (target = null)
  // toSec: secção de destino (null = sem secção; undefined = a da cena de destino, ou a que já tinha)
  function placeScene(dragId, targetId, after, toSb, toSec) {
    const d = byId(dragId); if (!d) return;
    const a = active().filter((c) => c !== d), s = standby().filter((c) => c !== d);
    const scn = { ...d.data.scene }; if (toSb) scn.standby = true; else delete scn.standby;
    if (!toSb) { const sec = toSec !== undefined ? toSec : targetId ? secOf(byId(targetId)) : secOf(d); if (sec) scn.section = sec; else delete scn.section; }
    d.data = { ...d.data, scene: scn };
    const list = toSb ? s : a;
    const k = targetId ? list.findIndex((c) => c.id === targetId) : -1;
    list.splice(k < 0 ? list.length : k + (after ? 1 : 0), 0, d);
    return setOrder([...group(a), ...s], d);
  }
  const regroup = () => setOrder([...group(active()), ...standby()]);
  function addSection() {
    const n = secs().length + 1;
    const sec = { id: crypto.randomUUID ? crypto.randomUUID() : 's' + Date.now(), title: n === 1 ? 'Introdução' : `Ato ${['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'][n - 2] || n - 1}` };
    setSecs([...secs(), sec]); draw();
    const inp = box.querySelector(`[data-secname="${sec.id}"]`); if (inp) { inp.scrollIntoView({ block: 'nearest', inline: 'center' }); inp.focus(); inp.select(); }
  }
  function secMenu(btn, id) {
    document.querySelector('.es-pop')?.remove();
    const list = secs(); const i = list.findIndex((x) => x.id === id); const sec = list[i]; if (!sec) return;
    const n = active().filter((c) => secOf(c) === id).length;
    const pop = document.createElement('div'); pop.className = 'es-pop'; pop.setAttribute('role', 'menu');
    pop.innerHTML = `<label class="es-popf"><span>Nome da secção</span><input data-pn value="${esc(sec.title)}"></label>
      ${i > 0 ? '<button type="button" role="menuitem" data-mv="-1">← Passar para antes</button>' : ''}${i < list.length - 1 ? '<button type="button" role="menuitem" data-mv="1">Passar para depois →</button>' : ''}
      <button type="button" role="menuitem" class="danger-text" data-rm>Tirar a secção</button><p>${n ? `As ${n === 1 ? 'cena fica' : `${n} cenas ficam`} sem secção, no mesmo sítio.` : 'Está vazia.'}</p>`;
    document.body.appendChild(pop);
    const r = btn.getBoundingClientRect(); pop.style.left = `${Math.min(r.left, innerWidth - pop.offsetWidth - 10)}px`; pop.style.top = `${Math.min(r.bottom + 6, innerHeight - pop.offsetHeight - 10)}px`;
    const close = () => { pop.remove(); document.removeEventListener('pointerdown', out, true); document.removeEventListener('keydown', esc_); };
    const out = (e) => { if (!pop.contains(e.target)) close(); };
    const esc_ = (e) => { if (e.key === 'Escape' || (e.key === 'Enter' && e.target.matches?.('[data-pn]'))) { e.stopPropagation(); close(); } };
    document.addEventListener('pointerdown', out, true); document.addEventListener('keydown', esc_);
    const inp = pop.querySelector('[data-pn]'); inp.focus(); inp.select();
    inp.addEventListener('input', () => { sec.title = inp.value; setSecs([...list]); box.querySelectorAll(`[data-secname="${id}"]`).forEach((x) => { if (x !== inp) x.value = inp.value; }); box.querySelectorAll(`[data-seclbl="${id}"]`).forEach((x) => (x.textContent = inp.value || 'Secção')); });
    pop.querySelectorAll('[data-mv]').forEach((b) => b.addEventListener('click', () => { const l = [...list]; const [x] = l.splice(i, 1); l.splice(i + +b.dataset.mv, 0, x); setSecs(l); close(); regroup(); }));
    pop.querySelector('[data-rm]').addEventListener('click', async () => {
      close(); const mem = active().filter((c) => secOf(c) === id);
      setSecs(list.filter((x) => x.id !== id));
      mem.forEach((c) => { const scn = { ...c.data.scene }; delete scn.section; c.data = { ...c.data, scene: scn }; });
      draw(); await Promise.all(mem.map((c) => upd(c, ['data'])));
    });
  }

  // fechar e abrir uma secção inteira (as colunas das cenas recolhem para a barra da secção, como as cenas)
  function secFold(id, on) {
    setFolded(`sec:${id}`, on);
    const b = box.querySelector(`[data-secb="${id}"]`), s = box.querySelector(`.es-sec[data-secdrop="${id}"]`);
    b?.classList.toggle('folded', on); s?.classList.toggle('sfold', on);
    const fb = s?.querySelector('[data-secfold]'); if (fb) { fb.setAttribute('aria-expanded', String(!on)); fb.title = on ? 'Abrir a secção' : 'Fechar a secção'; }
    if (!on) setTimeout(() => b?.querySelectorAll('.es-body textarea').forEach(grow), 260);
  }
  function bind() {
    box.querySelectorAll('[data-addscene]').forEach((b) => b.addEventListener('click', () => addScene()));
    // clicar no nome de uma secção (em cima): passa a ser a secção de trabalho, à esquerda
    box.querySelectorAll('[data-secgo]').forEach((b) => b.addEventListener('click', () => focusSec(b.dataset.secgo)));
    box.querySelectorAll('[data-esview]').forEach((b) => b.addEventListener('click', () => { if (st.view === b.dataset.esview) return; st.view = b.dataset.esview; try { localStorage.setItem(VKEY, st.view); } catch { /* nada */ } st.zoom = readZoom(); st.cardTop = 0; draw(); }));
    box.querySelectorAll('[data-cardgo]').forEach((b) => b.addEventListener('click', () => box.querySelector(`[data-cardsec="${b.dataset.cardgo}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })));
    // + : juntar uma cena (na secção de trabalho) ou uma secção
    box.querySelector('[data-esadd]')?.addEventListener('click', (e) => {
      const po = popover(e.currentTarget, `<div class="tf-pick" role="menu"><button type="button" role="menuitem" data-esa="scene">${ICON.plus} Cena</button><button type="button" role="menuitem" data-esa="sec">${ICON.plus} Secção</button></div>`, { cls: 'tf-po' });
      po.el.querySelector('[data-esa="scene"]').addEventListener('click', () => { po.close(); const f = focusId(); addScene(null, f || undefined); });
      po.el.querySelector('[data-esa="sec"]').addEventListener('click', () => { po.close(); addSection(); });
    });
    box.querySelector('[data-fs]')?.addEventListener('click', () => setFs(!st.fs));
    box.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => setZoom(+b.dataset.zoom ? st.zoom + 0.1 * +b.dataset.zoom : 1)));
    // Ctrl/⌘ + roda (ou o gesto de aproximar do trackpad) em qualquer sítio da ferramenta: zoom às cenas, nunca à página
    const esEl = box.querySelector('.es');
    esEl?.addEventListener('wheel', (e) => { if (!e.ctrlKey && !e.metaKey) return; e.preventDefault(); setZoom(st.zoom * (e.deltaY < 0 ? 1.08 : 1 / 1.08), { x: e.clientX, y: e.clientY }); }, { passive: false });
    // Safari (gesto do trackpad)
    let gz = 1; esEl?.addEventListener('gesturestart', (e) => { e.preventDefault(); gz = st.zoom; });
    esEl?.addEventListener('gesturechange', (e) => { e.preventDefault(); setZoom(gz * e.scale, { x: e.clientX, y: e.clientY }); });
    box.querySelectorAll('[data-showrole]').forEach((b) => b.addEventListener('click', () => { const c = colOf(b); st.showRole[c.id + b.dataset.showrole] = true; draw(); box.querySelector(`[data-sc="${c.id}"] [data-role="${b.dataset.showrole}"]`)?.focus(); }));
    box.querySelector('[data-esnewb]')?.addEventListener('click', newBoard);
    box.querySelector('[data-reset]')?.addEventListener('click', () => {
      const key = (c) => { const n = parseFloat(c.data.scene.orig); return Number.isFinite(n) ? n : 1e9; };
      setOrder(scenes().map((c, i) => [c, i]).sort((a, b) => key(a[0]) - key(b[0]) || a[1] - b[1]).map(([c]) => c));
    });
    box.querySelector('[data-import]')?.addEventListener('click', async (e) => { e.target.disabled = true; await importReal(missingReal()); await loadUrls(); draw(); });
    box.querySelector('[data-arrange]')?.addEventListener('click', async () => {
      const sc = ordered(); const y = Math.min(...sc.map((c) => c.y)); const x0 = Math.min(...sc.map((c) => c.x));
      const ch = [];
      sc.forEach((c, i) => { const nx = x0 + i * (COL_W + 40); if (c.x !== nx || c.y !== y) { const dx = nx - c.x, dy = y - c.y; c.x = nx; c.y = y; ch.push(c); members(c).forEach((m) => { m.x += dx; m.y += dy; ch.push(m); }); } });
      await Promise.all(ch.map((it) => upd(it, ['x', 'y'])));
      toast('O board ficou com as cenas lado a lado, pela ordem.');
    });
    box.querySelector('[data-apply]')?.addEventListener('click', applyModal);
    box.querySelectorAll('[data-sq]').forEach((b) => b.addEventListener('click', () => {
      const c0 = byId(b.dataset.sq); const sid = c0 && secOf(c0);
      if (sid && sid !== focusId()) return focusSec(sid, () => { const el = box.querySelector(`.es-col[data-sc="${b.dataset.sq}"]`); el?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' }); el?.classList.add('flash'); setTimeout(() => el?.classList.remove('flash'), 900); });
      const col = box.querySelector(`.es-col[data-sc="${b.dataset.sq}"]`); if (!col) return;
      const sb = col.closest('[data-secb]'); const wait = sb?.classList.contains('folded') ? (secFold(sb.dataset.secb, false), 260) : 0;
      setTimeout(() => { col.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' }); col.classList.add('flash'); setTimeout(() => col.classList.remove('flash'), 900); }, wait);
    }));
    box.querySelectorAll('[data-cimg]').forEach((b) => b.addEventListener('click', () => { const m = cardOf(b); if (m?.kind === 'image') viewImage(colOf(b), m); else if (canEdit) pickImage(m); }));
    box.querySelectorAll('[data-qedit]').forEach((b) => b.addEventListener('click', async () => { const t = st.tasks.find((x) => x.id === b.closest('[data-task]').dataset.task); if (t) editTask(t, { tasks: st.tasks, people: await loadPeople(), projects: new Map([[p.id, p]]) }, async () => { await loadTasks(); draw(); }); }));
    box.querySelectorAll('[data-qdone]').forEach((b) => b.addEventListener('click', () => { const c = colOf(b); st.openQ[c.id] = !st.openQ[c.id]; draw(); }));
    if (!canEdit) return;

    box.querySelectorAll('[data-qtoggle]').forEach((b) => b.addEventListener('click', async () => {
      const t = st.tasks.find((x) => x.id === b.closest('[data-task]').dataset.task); if (!t) return;
      const status = t.status === 'done' ? 'todo' : 'done';
      const { error } = await sb.from('tasks').update({ status, done_at: status === 'done' ? new Date().toISOString() : null }).eq('id', t.id);
      if (error) return toast(error.message); t.status = status; draw();
    }));
    box.querySelectorAll('[data-qadd]').forEach((f) => f.addEventListener('submit', async (e) => {
      e.preventDefault(); const title = f.t.value.trim(); if (!title) return; const col = colOf(f);
      const { data, error } = await sb.from('tasks').insert({ project_id: p.id, title, status: 'todo', department: f.d?.value || null, entity_type: 'bscene', entity_id: col.id }).select().single();
      if (error) return toast(error.message);
      st.tasks.push(data); draw(); box.querySelector(`[data-sc="${col.id}"] [data-qadd] input`)?.focus();
    }));
    box.querySelectorAll('[data-stitle]').forEach((el) => el.addEventListener('input', () => {
      const c = colOf(el); c.data = { ...c.data, title: el.value }; saveData(c);
      const sq = box.querySelector(`[data-sq="${c.id}"] span`); if (sq) sq.textContent = el.value || '—';
    }));
    box.querySelectorAll('[data-role]').forEach((el) => el.addEventListener('input', async () => {
      const c = colOf(el); const r = el.dataset.role; let nt = roleOf(c, r);
      if (!nt) {
        if (el.dataset.busy) return; el.dataset.busy = '1';
        [nt] = await insert([inCol(c, { desc: -3, goal: -2, info: -1 }[r], { kind: 'note', h: 110, data: { role: r, text: el.value } })]);
        delete el.dataset.busy; if (nt && nt.data.text !== el.value) { nt.data = { ...nt.data, text: el.value }; saveData(nt); } return;
      }
      const d = { ...nt.data, text: el.value }; delete d.html; nt.data = d; saveData(nt);
    }));
    box.querySelectorAll('[data-ctext]').forEach((el) => el.addEventListener('input', () => {
      const m = cardOf(el); if (!m) return;
      if (m.kind === 'image') m.data = { ...m.data, caption: el.value }; else { const d = { ...m.data, text: el.value }; delete d.html; m.data = d; }
      saveData(m);
    }));
    box.querySelectorAll('[data-cadd]').forEach((el) => el.addEventListener('change', () => { if (!el.value) return; const c = colOf(el); c.data = { ...c.data, scene: { ...c.data.scene, chars: [...(c.data.scene.chars || []), el.value] } }; upd(c, ['data']); draw(); }));
    box.querySelectorAll('[data-crm]').forEach((b) => b.addEventListener('click', () => { const c = colOf(b); c.data = { ...c.data, scene: { ...c.data.scene, chars: (c.data.scene.chars || []).filter((x) => x !== b.dataset.crm) } }; upd(c, ['data']); draw(); }));
    box.querySelectorAll('[data-add]').forEach((b) => b.addEventListener('click', async () => {
      const c = colOf(b); const shot = b.dataset.add === 'shot';
      const [m] = await insert([inCol(c, nextCi(c), { kind: 'note', h: shot ? 120 : 140, data: shot ? { shot: true, text: '' } : { text: '' } })]);
      if (!m) return; draw(); box.querySelector(`[data-card="${m.id}"] [data-ctext]`)?.focus();
    }));
    box.querySelectorAll('[data-addphoto]').forEach((b) => b.addEventListener('click', () => {
      const c = colOf(b); const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*'; inp.multiple = true;
      inp.addEventListener('change', async () => { for (const f of inp.files) await addPhoto(c, f); }); inp.click();
    }));
    box.querySelectorAll('[data-toshot]').forEach((b) => b.addEventListener('click', () => { const m = cardOf(b); if (!m) return; m.data = { ...m.data, shot: true }; upd(m, ['data']); draw(); }));
    box.querySelectorAll('[data-cdel]').forEach((b) => b.addEventListener('click', async () => {
      const c = colOf(b), m = cardOf(b); if (!m) return;
      const has = m.kind === 'image' || plain(m.data) || m.data?.caption;
      const what = isShot(m) ? `Plano ${shotLabel(c, m)} tirado.` : m.kind === 'image' ? 'Foto tirada.' : 'Nota tirada.';
      const { error } = await sb.from('board_items').delete().eq('id', m.id); if (error) return toast(error.message);
      st.items = st.items.filter((x) => x !== m); draw();
      if (has) undoToast(`${what} Saiu também do board.`, () => bringBack([m]));
    }));
    box.querySelectorAll('[data-smenu]').forEach((b) => b.addEventListener('click', () => sceneMenu(colOf(b))));
    box.querySelector('[data-addsec]')?.addEventListener('click', addSection);
    const onFold = (b) => b.addEventListener('click', () => {
      const el = b.closest('.es-col'); const id = el.dataset.sc; const on = !el.classList.contains('folded');
      if (on) { const w = el.querySelector('.es-peekw .es-foldin'); w.innerHTML = peekHtml(byId(id)); onFold(w.querySelector('[data-fold]')); }
      setFolded(id, on); el.classList.toggle('folded', on);
      const fb = el.querySelector('.es-fold'); fb.setAttribute('aria-expanded', String(!on)); fb.title = on ? 'Abrir a cena' : 'Recolher a cena';
      if (!on) setTimeout(() => el.querySelectorAll('.es-body textarea').forEach(grow), 30);
    });
    box.querySelectorAll('[data-fold]').forEach(onFold);
    box.querySelector('[data-foldall]')?.addEventListener('click', () => {
      const all = ordered(); const on = !all.every((c) => isFolded(c.id));
      all.forEach((c) => setFolded(c.id, on));
      if (on) box.querySelectorAll('.es-col').forEach((el) => { const w = el.querySelector('.es-peekw .es-foldin'); if (w) { w.innerHTML = peekHtml(byId(el.dataset.sc)); onFold(w.querySelector('[data-fold]')); } });
      box.querySelectorAll('.es-col').forEach((el) => { el.classList.toggle('folded', on); el.querySelector('.es-fold')?.setAttribute('aria-expanded', String(!on)); });
      const fa = box.querySelector('[data-foldall]'); if (fa) fa.innerHTML = `${ICON.chev}${on ? 'Abrir todas' : 'Recolher todas'}`;
      if (!on) setTimeout(() => box.querySelectorAll('.es-body textarea').forEach(grow), 30);
    });
    box.querySelectorAll('[data-secaddscene]').forEach((b) => b.addEventListener('click', () => { setFolded(`sec:${b.dataset.secaddscene}`, false); addScene(null, b.dataset.secaddscene); }));
    box.querySelectorAll('[data-secfold]').forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); const id = b.dataset.secfold; secFold(id, !isFolded(`sec:${id}`)); }));
    box.querySelectorAll('[data-secopen]').forEach((b) => b.addEventListener('click', () => {
      secFold(b.dataset.secopen, false);
      setTimeout(() => { const col = box.querySelector(`.es-col[data-sc="${b.dataset.secq}"]`); if (!col) return; col.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' }); col.classList.add('flash'); setTimeout(() => col.classList.remove('flash'), 900); }, 260);
    }));
    box.querySelectorAll('[data-secmenu]').forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); secMenu(b, b.dataset.secmenu); }));
    box.querySelectorAll('[data-secname]').forEach((inp) => inp.addEventListener('input', () => { const x = secs().find((y) => y.id === inp.dataset.secname); if (!x) return; x.title = inp.value; setSecs([...secs()]); box.querySelectorAll(`[data-seclbl="${x.id}"]`).forEach((l) => (l.textContent = inp.value || 'Secção')); }));
    box.querySelectorAll('[data-numpop]').forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); numPop(b, colOf(b)); }));
    box.querySelectorAll('[data-cimg]').forEach((b) => {
      b.addEventListener('dragover', (e) => { if ([...(e.dataTransfer?.types || [])].includes('Files')) { e.preventDefault(); e.stopPropagation(); b.classList.add('drop-on'); } });
      b.addEventListener('dragleave', () => b.classList.remove('drop-on'));
      b.addEventListener('drop', (e) => { const f = [...(e.dataTransfer?.files || [])].find((x) => x.type.startsWith('image/')); if (!f) return; e.preventDefault(); e.stopPropagation(); b.classList.remove('drop-on'); setImage(cardOf(b), f); });
      b.addEventListener('mouseenter', () => (st.hover = b)); b.addEventListener('mouseleave', () => (st.hover = null));
    });
    bindDrag();
    bindPhotoDrop();
  }

  // ---------- vista de cartões: todas as cenas lado a lado (número, cabeçalho, o que acontece) ----------
  // Os cartões usam os mesmos campos das colunas (data-stitle, data-role="desc") e o mesmo arrastar (placeScene),
  // por isso o que se escreve ou muda de sítio aqui é o mesmo que nas colunas e no board.
  function icard(c) {
    const n = num(c); const desc = plain(roleOf(c, 'desc')?.data); const shots = cardsOf(c).filter(isShot).length;
    const who = (c.data.scene.chars || []).map(charName).filter(Boolean);
    return `<article class="es-ic ${isSb(c) ? 'sb' : ''}" data-sc="${c.id}" ${canEdit ? 'draggable="true"' : ''} style="--sc:${esc(c.data.bg || '#8e8e93')}">
      <div class="es-ic-top"><span class="es-ic-n" title="${n ? `Cena ${n}` : 'Em standby (sem número)'}">${n || '—'}</span>${shots ? `<span class="es-ic-m">${shots} ${shots === 1 ? 'plano' : 'planos'}</span>` : ''}</div>
      <input class="es-ic-h" data-stitle value="${esc(c.data.title || '')}" placeholder="INT. LOCAL - DIA" aria-label="Cabeçalho da cena ${n}" ${canEdit ? '' : 'readonly'}>
      <textarea class="es-ic-d" data-role="desc" rows="3" placeholder="O que acontece nesta cena?" aria-label="O que acontece na cena ${n}" ${canEdit ? '' : 'readonly'}>${esc(desc)}</textarea>
      ${who.length ? `<p class="es-ic-w">${who.map(esc).join(' · ')}</p>` : ''}
    </article>`;
  }
  function cardsHtml() {
    const grp = (head, list, attrs, add) => `<section class="es-icg" ${attrs}>${head}<div class="es-icgrid">${list.map(icard).join('')}${canEdit && add ? `<button type="button" class="es-ic-add" ${add}>${ICON.plus}Cena</button>` : ''}</div></section>`;
    const loose = active().filter((c) => !secOf(c));
    const nTxt = (k) => `${k} ${k === 1 ? 'cena' : 'cenas'}`;
    return `<div class="es-cards"><div class="es-cardsz">
      ${loose.length || !secs().length ? grp('', loose, '', 'data-addscene') : ''}
      ${secs().map((x) => { const list = active().filter((c) => secOf(c) === x.id); return grp(`<div class="es-ich" data-secdrop="${x.id}"><b>${esc(x.title || 'Secção')}</b><span>${nTxt(list.length)}</span></div>`, list, `data-cardsec="${x.id}"`, `data-secaddscene="${x.id}"`); }).join('')}
      ${standby().length ? grp(`<div class="es-ich sb" data-sbzone><b>Standby</b><span>sem número, fora do filme</span></div>`, standby(), '', '') : ''}
    </div></div>`;
  }

  // ---------- arrastar: cenas e cartões entre cenas ----------
  let drag = null;
  function bindDrag() {
    const clear = () => box.querySelectorAll('.drop-before, .drop-after, .drop-on').forEach((x) => x.classList.remove('drop-before', 'drop-after', 'drop-on'));
    const startScene = (el, id) => el.addEventListener('dragstart', (e) => { drag = { kind: 'scene', id }; e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', 'cena'); const col = el.closest('.es-col'); if (col) try { e.dataTransfer.setDragImage(col, 30, 20); } catch { /* nada */ } (col || el).classList.add('dragging'); });
    box.querySelectorAll('[data-sq]').forEach((el) => startScene(el, el.dataset.sq));
    box.querySelectorAll('.es-num[draggable], .es-hgrip').forEach((el) => startScene(el, el.closest('[data-sc]').dataset.sc));
    box.querySelectorAll('.es-ic[draggable]').forEach((el) => { startScene(el, el.dataset.sc); el.addEventListener('pointerdown', (e) => { el.draggable = !e.target.closest('input, textarea, button'); }); });
    box.querySelectorAll('[data-secdrop]').forEach((z) => {
      z.addEventListener('dragover', (e) => { if (drag?.kind !== 'scene' || e.target.closest('[data-sq]')) return; e.preventDefault(); clear(); z.classList.add('drop-on'); });
      z.addEventListener('dragleave', (e) => { if (!z.contains(e.relatedTarget)) z.classList.remove('drop-on'); });
      z.addEventListener('drop', (e) => { if (drag?.kind !== 'scene' || e.target.closest('[data-sq]')) return; e.preventDefault(); const id = drag.id; drag = null; placeScene(id, null, false, false, z.dataset.secdrop); });
    });
    box.querySelectorAll('[data-sbzone]').forEach((z) => {
      z.addEventListener('dragover', (e) => { if (drag?.kind !== 'scene' || e.target.closest('[data-sq], .es-col')) return; e.preventDefault(); clear(); z.classList.add('drop-on'); });
      z.addEventListener('dragleave', (e) => { if (!z.contains(e.relatedTarget)) z.classList.remove('drop-on'); });
      z.addEventListener('drop', (e) => { if (drag?.kind !== 'scene' || e.target.closest('[data-sq], .es-col')) return; e.preventDefault(); const id = drag.id; drag = null; placeScene(id, null, false, true); });
    });
    box.querySelectorAll('[data-grip]').forEach((g) => g.addEventListener('dragstart', (e) => {
      const el = g.closest('[data-card]'); e.stopPropagation();
      drag = { kind: 'card', id: el.dataset.card }; e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', 'plano');
      try { e.dataTransfer.setDragImage(el, 20, 20); } catch { /* nada */ } el.classList.add('dragging');
    }));
    box.querySelectorAll('[draggable]').forEach((el) => el.addEventListener('dragend', () => { drag = null; clear(); box.querySelectorAll('.dragging').forEach((x) => x.classList.remove('dragging')); }));
    box.querySelectorAll('[data-sq], .es-col, .es-ic').forEach((el) => {
      const id = el.dataset.sq || el.dataset.sc;
      el.addEventListener('dragover', (e) => {
        if (drag?.kind === 'scene' && drag.id !== id) { e.preventDefault(); const r = el.getBoundingClientRect(); clear(); el.classList.add(e.clientX > r.left + r.width / 2 ? 'drop-after' : 'drop-before'); }
        else if (drag?.kind === 'card' && el.classList.contains('es-col')) {
          e.preventDefault(); clear(); el.classList.add('drop-on');
          const over = e.target.closest('[data-card]'); if (over && over.dataset.card !== drag.id) { const r = over.getBoundingClientRect(); over.classList.add(e.clientY > r.top + r.height / 2 ? 'drop-after' : 'drop-before'); }
        }
      });
      el.addEventListener('drop', async (e) => {
        if (!drag) return; e.preventDefault(); const dg = drag; drag = null;
        if (dg.kind === 'scene' && dg.id !== id) {
          const r = el.getBoundingClientRect(); const after = e.clientX > r.left + r.width / 2;
          return placeScene(dg.id, id, after, isSb(byId(id)));
        }
        if (dg.kind === 'card' && el.classList.contains('es-col')) {
          const m = byId(dg.id); const dest = byId(id); if (!m || !dest) return;
          const list = cardsOf(dest).filter((x) => x.id !== m.id); const over = e.target.closest('[data-card]');
          let at = list.length;
          if (over && over.dataset.card !== m.id) { const k = list.findIndex((x) => x.id === over.dataset.card); if (k >= 0) { const r = over.getBoundingClientRect(); at = k + (e.clientY > r.top + r.height / 2 ? 1 : 0); } }
          list.splice(at, 0, m);
          const ch = new Set();
          list.forEach((x, i) => { if (x.data.col !== dest.id || x.data.ci !== i) { x.data = { ...x.data, col: dest.id, ci: i }; ch.add(x); } });
          if (ch.has(m)) { m.x = dest.x + 10; m.w = COL_W - 20; }
          draw(); await Promise.all([...ch].map((x) => upd(x, x === m ? ['data', 'x', 'w'] : ['data'])));
        }
      });
    });
  }

  // ---------- fotos da cena (não são planos) ----------
  async function addPhoto(col, file) {
    try {
      toast('A enviar a foto…');
      const up = await uploadImage(p.id, 'brainstorm', file);
      Object.assign(st.urls, await signedUrls([up.path]));
      await insert([inCol(col, nextCi(col), { kind: 'image', h: Math.round((COL_W - 20) * (up.h / up.w)) || 160, data: { path: up.path, w: up.w, h: up.h } })]);
      draw();
    } catch (e) { toast(e.message || String(e)); }
  }
  // fotos largadas numa coluna (fora de um plano) ficam como fotos da cena
  function bindPhotoDrop() {
    box.querySelectorAll('.es-col').forEach((colEl) => {
      colEl.addEventListener('dragover', (e) => { if (!drag && [...(e.dataTransfer?.types || [])].includes('Files')) { e.preventDefault(); colEl.classList.add('drop-on'); } });
      colEl.addEventListener('dragleave', (e) => { if (!colEl.contains(e.relatedTarget)) colEl.classList.remove('drop-on'); });
      colEl.addEventListener('drop', async (e) => {
        if (drag) return; const files = [...(e.dataTransfer?.files || [])].filter((x) => x.type.startsWith('image/')); if (!files.length) return;
        e.preventDefault(); colEl.classList.remove('drop-on'); const c = byId(colEl.dataset.sc); for (const f of files) await addPhoto(c, f);
      });
    });
  }

  // ---------- imagens dos planos ----------
  function pickImage(m) {
    const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*';
    inp.addEventListener('change', () => inp.files[0] && setImage(m, inp.files[0])); inp.click();
  }
  async function setImage(m, file) {
    if (!m) return;
    try {
      toast('A enviar a imagem…');
      const up = await uploadImage(p.id, 'brainstorm', file);
      const text = m.kind === 'image' ? m.data.caption || '' : plain(m.data);
      const d = { ...m.data, path: up.path, w: up.w, h: up.h, caption: text, ...(isShot(m) ? { shot: true } : {}) }; delete d.text; delete d.html; delete d.thumb; delete d.shared;
      m.kind = 'image'; m.data = d; m.h = Math.round((COL_W - 20) * (up.h / up.w)) || 160;
      Object.assign(st.urls, await signedUrls([up.path])); draw(); await upd(m, ['kind', 'data', 'h']);
    } catch (e) { toast(e.message || String(e)); }
  }
  const onPaste = (e) => {
    if (!document.body.contains(home)) return document.removeEventListener('paste', onPaste);
    if (!canEdit || !st.hover || e.target.closest?.('input, textarea')) return;
    const f = [...(e.clipboardData?.files || [])].find((x) => x.type.startsWith('image/')); if (!f) return;
    e.preventDefault(); setImage(cardOf(st.hover), f);
  };
  document.addEventListener('paste', onPaste);
  function viewImage(col, m) {
    const what = isShot(m) ? `Plano ${shotLabel(col, m)}` : 'Foto';
    const mm = modal(`<div class="es-view"><img src="${esc(st.urls[m.data.path] || imgUrl(m) || '')}" alt="${esc(what)}"></div>
      <div class="row between wrap-gap"><span class="muted small">${esc(what)}${m.data.caption ? ` · ${esc(m.data.caption.slice(0, 80))}` : ''}</span>
      <div class="row">${canEdit ? '<button type="button" class="btn ghost" data-swap>Trocar</button>' : ''}<button type="button" class="btn primary" data-close>Fechar</button></div></div>`, { wide: true });
    if (!st.urls[m.data.path]) signedUrls([m.data.path]).then((u) => { Object.assign(st.urls, u); const i = mm.el.querySelector('.es-view img'); if (i && u[m.data.path]) i.src = u[m.data.path]; });
    mm.el.querySelector('[data-swap]')?.addEventListener('click', () => { mm.close(); pickImage(m); });
  }

  // ---------- ecrã inteiro: as páginas do projeto aparecem ao encostar o rato à esquerda, como no board ----------
  function sideNav() {
    box.insertAdjacentHTML('beforeend', `<div class="pv-edge es-edge" data-edge aria-hidden="true"></div><nav class="pv-side es-side" data-sidebar aria-label="Páginas do projeto">${opts.nav.html()}</nav>`);
    const side = box.querySelector('[data-sidebar]'); opts.nav.bind?.(side);
    let hideT;
    const show = () => { clearTimeout(hideT); side.classList.add('open'); };
    const hide = () => { hideT = setTimeout(() => side.classList.remove('open'), 250); };
    const edge = box.querySelector('[data-edge]'); edge.addEventListener('mouseenter', show);
    // o rato passou pela beira e foi para o lado contrário (ou já lá estava quando o ecrã inteiro abriu): fecha
    edge.addEventListener('mouseleave', (e) => { if (!side.contains(e.relatedTarget)) hide(); });
    side.addEventListener('mouseenter', show); side.addEventListener('mouseleave', hide);
    box.querySelector('[data-sideopen]')?.addEventListener('click', show);
    side.addEventListener('click', (e) => { if (e.target.closest('a[href]')) setTimeout(() => setFsOffOnLeave(), 0); });
  }
  // sair da página pelo menu: a camada de ecrã inteiro sai com ela (a escolha fica guardada para a volta)
  function setFsOffOnLeave() { if (!document.body.contains(home)) { fsHost?.remove(); document.body.classList.remove('es-fs-on'); } }
  const onDocDown = (e) => { const side = box.querySelector?.('[data-sidebar]'); if (side?.classList.contains('open') && !e.target.closest('[data-sidebar], [data-sideopen], [data-edge], #modal')) side.classList.remove('open'); };
  document.addEventListener('pointerdown', onDocDown, true);

  // ---------- clicar no número: pôr em standby ou voltar ao filme ----------
  function numPop(btn, col) {
    document.querySelector('.es-pop')?.remove();
    const pop = document.createElement('div'); pop.className = 'es-pop'; pop.setAttribute('role', 'menu');
    pop.innerHTML = (isSb(col)
      ? `<button type="button" role="menuitem" data-go>Voltar a pôr no filme</button><p>Ganha número e fica no fim das cenas.</p>`
      : `<button type="button" role="menuitem" data-go>Pôr em standby</button><p>Fica sem número e de fora do filme por agora.</p>`)
      + (!isSb(col) && secs().length ? `<label class="es-popf"><span>Secção</span><select data-psec><option value="">Sem secção</option>${secs().map((x) => `<option value="${x.id}" ${secOf(col) === x.id ? 'selected' : ''}>${esc(x.title || 'Secção')}</option>`).join('')}</select></label>` : '');
    document.body.appendChild(pop);
    const r = btn.getBoundingClientRect(); pop.style.left = `${Math.min(r.left, innerWidth - pop.offsetWidth - 10)}px`; pop.style.top = `${r.bottom + 6}px`;
    const close = () => { pop.remove(); document.removeEventListener('pointerdown', out, true); document.removeEventListener('keydown', esc_); };
    const out = (e) => { if (!pop.contains(e.target)) close(); };
    const esc_ = (e) => { if (e.key === 'Escape') { e.stopPropagation(); close(); } };
    document.addEventListener('pointerdown', out, true); document.addEventListener('keydown', esc_);
    pop.querySelector('[data-go]').addEventListener('click', () => { close(); placeScene(col.id, null, false, !isSb(col)); });
    pop.querySelector('[data-psec]')?.addEventListener('change', (e) => { close(); placeScene(col.id, null, false, false, e.target.value || null); });
    pop.querySelector('[data-go]').focus();
  }

  // ---------- opções da cena ----------
  const COLORS = ['', '#4f6ef7', '#f97316', '#34d399', '#ec4899', '#a78bfa', '#facc15', '#38bdf8', '#f43f5e'];
  function sceneMenu(col) {
    const list = isSb(col) ? standby() : active(); const i = list.indexOf(col); const n = num(col);
    const m = modal(`<h2>${n ? `Cena ${n}` : 'Cena em standby'}${col.data.title ? ` · ${esc(col.data.title)}` : ''}</h2>
      <div class="field"><label>Cor</label><div class="es-colors">${COLORS.map((c) => `<button type="button" class="es-color ${(col.data.bg || '') === c ? 'on' : ''}" data-col="${c}" style="--sc:${c || '#8e8e93'}" aria-label="${c ? `Cor ${c}` : 'Sem cor'}"></button>`).join('')}</div></div>
      <div class="row wrap-gap">${i > 0 ? '<button type="button" class="btn ghost" data-left>← Passar para antes</button>' : ''}${i < list.length - 1 ? '<button type="button" class="btn ghost" data-right>Passar para depois →</button>' : ''}<button type="button" class="btn ghost" data-sbt>${isSb(col) ? 'Voltar a pôr no filme' : 'Pôr em standby'}</button><a class="btn ghost" href="${base}/b/${st.bid}">${ICON.board} Ver no board</a></div>
      <p class="muted small">${col.data.scene.ref ? 'Tirar a cena daqui não a apaga do guião: só sai deste brainstorm.' : 'Esta cena só existe neste brainstorm.'}</p>
      <div class="row between"><button type="button" class="btn ghost danger-text" data-del>${ICON.trash} Tirar a cena</button><button type="button" class="btn primary" data-close>Feito</button></div>`);
    m.el.querySelectorAll('[data-col]').forEach((b) => b.addEventListener('click', () => { const d = { ...col.data }; if (b.dataset.col) d.bg = b.dataset.col; else delete d.bg; col.data = d; upd(col, ['data']); m.close(); draw(); }));
    m.el.querySelector('[data-left]')?.addEventListener('click', () => { m.close(); placeScene(col.id, list[i - 1].id, false, isSb(col)); });
    m.el.querySelector('[data-right]')?.addEventListener('click', () => { m.close(); placeScene(col.id, list[i + 1].id, true, isSb(col)); });
    m.el.querySelector('[data-sbt]').addEventListener('click', () => { m.close(); placeScene(col.id, null, false, !isSb(col)); });
    m.el.querySelector('[data-del]').addEventListener('click', async () => {
      m.close(); const mem = members(col);
      const ids = [col.id, ...mem.map((x) => x.id)];
      const { error } = await sb.from('board_items').delete().in('id', ids); if (error) return toast(error.message);
      st.items = st.items.filter((x) => !ids.includes(x.id)); draw();
      undoToast(`Cena${n ? ` ${n}` : ''} tirada${mem.length ? `, com ${mem.length} ${mem.length === 1 ? 'cartão' : 'cartões'}` : ''}.`, () => bringBack([col, ...mem]));
    });
  }

  // ---------- boards livres ----------
  function newBoard() {
    const used = new Set(st.kids.map((k) => k.title));
    const sug = PH_BOARD.find((t) => !used.has(t)) || 'Novo board';
    const m = modal(`<h2>Novo board livre</h2><form class="stack">
      <div class="field"><label for="esb">Nome</label><input id="esb" name="t" value="${esc(sug)}" required></div>
      <p class="muted small">Um board livre, como no Milanote, para pensar uma personagem, as intenções, o mundo do filme… Aparece como separador ao lado das cenas.</p>
      <div class="row end"><button type="button" class="btn ghost" data-close>Cancelar</button><button class="btn primary">Criar</button></div></form>`, { anchor: 'auto' });
    m.el.querySelector('form').addEventListener('submit', async (e) => {
      e.preventDefault(); const title = e.target.t.value.trim(); if (!title) return;
      const { data: row, error } = await sb.from('boards').insert({ project_id: p.id, parent_id: tool.id, title, kind: 'board', position: st.kids.length + 1, data: {} }).select().single();
      if (error) return toast(error.message);
      if (Array.isArray(p._boards)) p._boards.push(row);
      m.close(); location.hash = `${base}/b/${row.id}`;
    });
  }

  // ---------- aplicar ao filme ----------
  function applyModal() {
    const sc = active(); const mv = moved().length, news = sc.filter((c) => !c.data.scene.ref).length; const nsb = standby().length;
    const newShots = sc.reduce((n, c) => n + cardsOf(c).filter((m) => isShot(m) && !m.data.shot_ref).length, 0);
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
      ${nsb ? `<p class="muted small">${nsb} ${nsb === 1 ? 'cena em standby fica' : 'cenas em standby ficam'} de fora.</p>` : ''}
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
      const list = active();
      for (let i = 0; i < list.length; i++) {
        const col = list[i]; const sc = col.data.scene; const r = sc.ref && st.real.find((x) => x.id === sc.ref);
        const number = renum || !r ? String(i + 1) : r.number;
        const fields = { position: i, heading: col.data.title || '', note: plain(roleOf(col, 'desc')?.data) || null, character_ids: sc.chars || [], ...(renum || !r ? { number } : {}) };
        let sid = r?.id;
        if (r) { const { error } = await sb.from('scenes').update(fields).eq('id', r.id); if (error) throw error; }
        else { const { data, error } = await sb.from('scenes').insert({ project_id: p.id, ...fields, number }).select('id').single(); if (error) throw error; sid = data.id; }
        col.data = { ...col.data, scene: { ...sc, ref: sid, orig: number } }; await upd(col, ['data']);
        let k = 0;
        for (const m of cardsOf(col).filter(isShot)) {
          k++;
          const f = { scene_id: sid, position: k, description: (m.kind === 'image' ? m.data.caption : plain(m.data)) || '', ...(m.kind === 'image' ? { image_path: m.data.path } : {}) };
          if (m.data.shot_ref && st.realShots.some((x) => x.id === m.data.shot_ref)) { const { error } = await sb.from('shots').update({ ...f, ...(renum ? { code: `${number}.${k}` } : {}), updated_at: new Date().toISOString() }).eq('id', m.data.shot_ref); if (error) throw error; }
          else {
            const { data, error } = await sb.from('shots').insert({ project_id: p.id, ...f, code: `${number}.${k}` }).select('id').single(); if (error) throw error;
            m.data = { ...m.data, shot_ref: data.id }; await upd(m, ['data']);
          }
        }
      }
      const rest = st.real.filter((x) => !list.some((c) => c.data.scene.ref === x.id)); // as do guião que não estão no filme deste brainstorm vão para o fim
      for (let j = 0; j < rest.length; j++) { const { error } = await sb.from('scenes').update({ position: list.length + j }).eq('id', rest[j].id); if (error) throw error; }
      return true;
    } catch (e) { toast('Não foi possível aplicar tudo: ' + (e.message || e)); return false; }
  }

  box.innerHTML = '<p class="muted">A carregar…</p>';
  // quem saiu em ecrã inteiro volta a encontrar o Brainstorm em ecrã inteiro, logo desde o início (sem piscar)
  // abre sempre em ecrã inteiro (é assim que se trabalha no Brainstorm); Esc ou «Sair do ecrã inteiro» sai só desta vez
  setFs(true);
  const obs = new MutationObserver(() => { if (!document.body.contains(home)) { st.dead = true; if (rt) sb.removeChannel(rt); fsHost?.remove(); document.removeEventListener('paste', onPaste); document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onDocDown, true); document.body.classList.remove('es-fs-on'); obs.disconnect(); } });
  obs.observe(document.body, { childList: true, subtree: true });
  await load();
}

// Barra das ferramentas do projeto: cada departamento abre e fecha, e dentro dele pode haver pastas
// (ex.: Produção → "Calendários") que também abrem e fecham.
// - As pastas são do projeto (studio.tool_folders; toda a equipa vê as mesmas). Uma ferramenta está numa pasta
//   por boards.folder_id. Apagar uma pasta não apaga nada: as ferramentas ficam soltas no departamento.
// - Aberto/fechado fica neste computador (como as cenas e as colunas): chaves pg:<projeto>:<dep> e pf:<pasta>.
// - Mover: arrastar a ferramenta para uma pasta ou para o nome de um departamento, ou ⋯ → Mover para pasta.
import { sb, esc, ICON, toast, undoToast, popover, modal, isFolded, setFolded } from './lib.js';

const FOLDER = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 7A1.5 1.5 0 0 1 5 5.5h4.2l2 2H19A1.5 1.5 0 0 1 20.5 9v8.5A1.5 1.5 0 0 1 19 19H5a1.5 1.5 0 0 1-1.5-1.5z"/></svg>';
const gKey = (p, gid) => `pg:${p.id}:${gid || '_'}`;
const fKey = (id) => `pf:${id}`;
const folders = (p) => (p._folders = p._folders || []);

// um departamento (g = { id, name, color, pages, boards }) com as suas pastas
export function groupHtml(p, g, { active, ph, edit, toolRow, pagesHtml }) {
  const gid = g.id || '';
  const shut = isFolded(gKey(p, gid));
  const fs = folders(p).filter((f) => (f.group_id || '') === gid).sort((a, b) => (a.position - b.position) || String(a.created_at).localeCompare(String(b.created_at)));
  const ids = new Set(fs.map((f) => f.id));
  const loose = g.boards.filter((b) => !b.folder_id || !ids.has(b.folder_id));
  const n = g.boards.length + (g.pages || []).length;
  const head = `<div class="pn-gh" ${edit ? `data-gdrop="${esc(gid)}" data-tgdrag="${esc(gid)}" draggable="true"` : ''}>
    <button type="button" class="pn-gt" data-gfold="${esc(gid)}" aria-expanded="${!shut}" title="${shut ? 'Abrir' : 'Fechar'} ${esc(g.name)}">${ICON.chev}<i></i><span>${esc(g.name)}</span>${shut && n ? `<b class="pn-n">${n}</b>` : ''}</button>
    ${g.id && edit ? `<button type="button" class="icon-btn sm" data-gadd="${esc(g.id)}" aria-label="Juntar em ${esc(g.name)}" title="Nova ferramenta ou pasta">${ICON.plus}</button>` : ''}
  </div>`;
  // fechado: fica só o que está aberto agora, para se saber onde se está
  if (shut) return `<div class="pn-group gshut" style="--g:${esc(g.color)}">${head}${pagesHtml((g.pages || []).filter((k) => k === active))}${g.boards.filter((b) => b.id === active).map((b) => toolRow(b)).join('')}</div>`;
  const folderHtml = (f) => {
    const list = g.boards.filter((b) => b.folder_id === f.id).sort(byPos);
    // numa etapa, uma pasta cujas ferramentas são todas de outra etapa não aparece; uma pasta vazia aparece sempre
    if (ph !== 'all' && !list.length && p._boards.some((b) => b.folder_id === f.id)) return '';
    const closed = isFolded(fKey(f.id));
    return `<div class="pn-folder ${closed ? 'fshut' : ''}">
      <div class="side-row pn-fh" ${edit ? `data-fdrop="${f.id}" data-tfdrag="${f.id}" draggable="true"` : ''}><button type="button" class="side-a sub pn-ft" data-ffold="${f.id}" aria-expanded="${!closed}" title="${closed ? 'Abrir' : 'Fechar'} a pasta">${ICON.chev}${FOLDER}<span>${esc(f.name)}</span><b class="pn-n">${list.length}</b></button>${edit ? `<button type="button" class="side-more" data-fmore="${f.id}" aria-label="Mais opções da pasta ${esc(f.name)}" title="Mudar o nome ou apagar a pasta">${ICON.dots}</button>` : ''}</div>
      ${(closed ? list.filter((b) => b.id === active) : list).map((b) => toolRow(b, true)).join('')}
      ${!closed && !list.length ? '<p class="pn-fempty">Arrasta ferramentas para aqui</p>' : ''}
    </div>`;
  };
  // pastas e ferramentas soltas misturadas, pela ordem que a equipa lhes deu (arrastar)
  const mixed = [...fs.map((f) => ({ f, position: f.position, created_at: f.created_at })), ...loose.map((b) => ({ b, position: b.position, created_at: b.created_at }))].sort(byPos);
  return `<div class="pn-group" style="--g:${esc(g.color)}">${head}${pagesHtml(g.pages || [])}${mixed.map((x) => (x.f ? folderHtml(x.f) : toolRow(x.b))).join('')}</div>`;
}
// O nível de cima da barra: departamentos e ferramentas sem departamento, misturados pela ordem que a equipa escolheu
// (arrastar). Guardado no projeto em layouts.navOrder = ['g:<departamento>', 't:<ferramenta>', ...].
// all = todos os grupos (o de id '' são as ferramentas sem departamento); shown = os mesmos, já filtrados pela etapa.
export function navHtml(p, all, shown, ctx) {
  const top = all.find((g) => g.id === '')?.boards || [];
  const keys = navKeys(p, all.filter((g) => g.id !== ''), top);
  p._navKeys = keys; p._navTop = new Set(top.map((b) => b.id));
  const sg = new Map(shown.filter((g) => g.id !== '').map((g) => [g.id, g]));
  const st = new Map((shown.find((g) => g.id === '')?.boards || []).map((b) => [b.id, b]));
  return keys.map((k) => {
    const id = k.slice(2);
    if (k[0] === 'g') return sg.has(id) ? groupHtml(p, sg.get(id), ctx) : '';
    return st.has(id) ? ctx.toolRow(st.get(id)).replace('class="side-row ', 'class="side-row tf-top ') : '';
  }).join('');
}
// a ordem guardada, com o que for novo posto a seguir ao que vinha antes dele na ordem de origem
function navKeys(p, groups, top) {
  const def = [...groups.map((g) => 'g:' + g.id), ...[...top].sort(byPos).map((b) => 't:' + b.id)];
  const have = new Set(def);
  const out = (p.layouts?.navOrder || []).filter((k) => have.has(k));
  const seen = new Set(out);
  def.forEach((k, i) => {
    if (seen.has(k)) return;
    const prev = def.slice(0, i).reverse().find((x) => seen.has(x));
    out.splice(prev ? out.indexOf(prev) + 1 : 0, 0, k); seen.add(k);
  });
  return out;
}
// pôr um departamento ou uma ferramenta no nível de cima, antes/depois de outro item desse nível
async function placeTop(p, drag, anchorKey, after, redraw) {
  const key = (drag.kind === 'g' ? 'g:' : 't:') + drag.id;
  if (key === anchorKey) return;
  const keys = (p._navKeys || []).filter((k) => k !== key);
  let at = anchorKey ? keys.indexOf(anchorKey) : -1;
  at = at < 0 ? keys.length : at + (after ? 1 : 0);
  keys.splice(at, 0, key);
  const oldLayouts = p.layouts; const layouts = { ...(p.layouts || {}), navOrder: keys };
  const b = drag.kind === 'b' ? p._boards.find((x) => x.id === drag.id) : null;
  const prevB = b && { group_id: b.group_id || null, folder_id: b.folder_id || null };
  const bPatch = b && (prevB.group_id || prevB.folder_id) ? { group_id: null, folder_id: null } : null;
  p.layouts = layouts; if (bPatch) Object.assign(b, bPatch);
  redraw();
  const res = await Promise.all([sb.from('projects').update({ layouts }).eq('id', p.id), bPatch ? sb.from('boards').update(bPatch).eq('id', b.id) : null]);
  const err = res.find((r) => r?.error)?.error;
  if (err) { p.layouts = oldLayouts; if (bPatch) Object.assign(b, prevB); redraw(); toast('Não foi possível mudar a ordem: ' + err.message); return; }
  if (bPatch) toast(`«${b.title}» está agora fora dos departamentos.`);
}

// ordem: posição; em empate, pastas antes de ferramentas e depois a data
function byPos(a, b) { return ((a.position ?? 0) - (b.position ?? 0)) || ((b.f ? 1 : 0) - (a.f ? 1 : 0)) || String(a.created_at).localeCompare(String(b.created_at)); }

// tudo o que está num sítio (as soltas de um departamento, ou dentro de uma pasta), já ordenado — inclui o que a etapa esconde
function slotItems(p, gid, folderId) {
  const fids = new Set(folders(p).filter((f) => (f.group_id || '') === gid).map((f) => f.id));
  const inGroup = (b) => (b.group_id || '') === gid;
  if (folderId) return p._boards.filter((b) => b.folder_id === folderId && !b.parent_id).map((b) => ({ b, position: b.position, created_at: b.created_at })).sort(byPos);
  return [
    ...folders(p).filter((f) => (f.group_id || '') === gid).map((f) => ({ f, position: f.position, created_at: f.created_at })),
    ...p._boards.filter((b) => inGroup(b) && !b.parent_id && (!b.folder_id || !fids.has(b.folder_id))).map((b) => ({ b, position: b.position, created_at: b.created_at })),
  ].sort(byPos);
}

// pôr uma ferramenta ou pasta antes/depois de outra (ou no fim de um sítio) e gravar a nova ordem
async function placeAt(p, drag, { gid, folderId, anchor, after }, redraw) {
  const isF = drag.kind === 'f';
  const obj = isF ? folders(p).find((x) => x.id === drag.id) : p._boards.find((x) => x.id === drag.id);
  if (!obj) return;
  if (isF && (folderId || (obj.group_id || '') !== gid)) { toast('As pastas só mudam de lugar dentro do seu departamento.'); return; }
  if (anchor && anchor.id === obj.id) return;
  const list = slotItems(p, gid, folderId).filter((x) => (x.f || x.b) !== obj);
  let at = anchor ? list.findIndex((x) => (x.f || x.b).id === anchor.id) : -1;
  at = at < 0 ? list.length : at + (after ? 1 : 0);
  list.splice(at, 0, isF ? { f: obj } : { b: obj });
  // guarda o antes, para voltar atrás se a gravação falhar
  const before = new Map(list.map((x) => { const o = x.f || x.b; return [o, { position: o.position, folder_id: o.folder_id, group_id: o.group_id }]; }));
  const prevFolder = isF ? null : (obj.folder_id || null);
  const ups = [];
  list.forEach((x, i) => {
    const o = x.f || x.b; const patch = {};
    if (o.position !== i) patch.position = i;
    if (o === obj && !isF) {
      if ((o.folder_id || null) !== (folderId || null)) patch.folder_id = folderId || null;
      if ((o.group_id || '') !== gid) patch.group_id = gid || null;
    }
    if (!Object.keys(patch).length) return;
    Object.assign(o, patch);
    ups.push(sb.from(x.f ? 'tool_folders' : 'boards').update(patch).eq('id', o.id));
  });
  if (!ups.length) return;
  redraw();
  const res = await Promise.all(ups);
  const err = res.find((r) => r.error)?.error;
  if (err) { before.forEach((v, o) => Object.assign(o, v)); redraw(); toast('Não foi possível mudar a ordem: ' + err.message); return; }
  if (!isF && prevFolder !== (folderId || null)) {
    const f = folders(p).find((x) => x.id === folderId);
    toast(f ? `«${obj.title}» está agora em ${f.name}.` : `«${obj.title}» saiu da pasta.`);
  }
}

function askName(title, value, onOk, okLabel) {
  const m = modal(`<h2>${esc(title)}</h2><form class="stack"><div class="field"><label for="tf-name">Nome da pasta</label><input id="tf-name" value="${esc(value || '')}" maxlength="60" required placeholder="Ex.: Calendários"></div>
    <div class="row end"><button type="button" class="btn ghost" data-close>Cancelar</button><button class="btn primary">${esc(okLabel || (value ? 'Guardar' : 'Criar pasta'))}</button></div></form>`, { anchor: 'auto' });
  setTimeout(() => { const i = m.el.querySelector('#tf-name'); i?.focus(); i?.select(); }, 30);
  m.el.querySelector('form').addEventListener('submit', (e) => { e.preventDefault(); const v = m.el.querySelector('#tf-name').value.trim(); if (!v) return; m.close(); onOk(v); });
}

async function createFolder(p, gid, name) {
  const pos = folders(p).filter((f) => (f.group_id || '') === (gid || '')).length;
  const { data, error } = await sb.from('tool_folders').insert({ project_id: p.id, group_id: gid || null, name, position: pos }).select('id, group_id, name, position, created_at').single();
  if (error) { toast('Não foi possível criar a pasta: ' + error.message); return null; }
  folders(p).push(data); setFolded(fKey(data.id), false); setFolded(gKey(p, gid), false);
  return data;
}

// mudar uma ferramenta de pasta (e de departamento, se a pasta ou o cabeçalho forem de outro)
export async function moveTool(p, b, { folder_id, group_id }, redraw) {
  const prev = { folder_id: b.folder_id || null, group_id: b.group_id || null };
  const patch = { folder_id: folder_id || null };
  if (group_id !== undefined && (group_id || null) !== prev.group_id) patch.group_id = group_id || null;
  if (patch.folder_id === prev.folder_id && !('group_id' in patch)) return;
  Object.assign(b, patch); redraw();
  const { error } = await sb.from('boards').update(patch).eq('id', b.id);
  if (error) { Object.assign(b, prev); redraw(); toast('Não foi possível mudar: ' + error.message); return; }
  const f = folders(p).find((x) => x.id === patch.folder_id);
  toast(f ? `«${b.title}» está agora em ${f.name}.` : `«${b.title}» saiu da pasta.`);
}

// ⋯ de uma ferramenta → Mover para pasta
export function folderPicker(p, b, anchor, redraw) {
  const gid = b.group_id || '';
  const fs = folders(p).filter((f) => (f.group_id || '') === gid);
  const po = popover(anchor, `<div class="tf-pick" role="menu">
    <p class="tf-h">Mover «${esc(b.title)}» para</p>
    ${fs.map((f) => `<button type="button" role="menuitem" data-tfto="${f.id}" ${b.folder_id === f.id ? 'aria-current="true"' : ''}>${FOLDER}${esc(f.name)}${b.folder_id === f.id ? ' <small>(está aqui)</small>' : ''}</button>`).join('')}
    <button type="button" role="menuitem" data-tfnew>${ICON.plus} Nova pasta…</button>
    ${b.folder_id ? `<button type="button" role="menuitem" data-tfout>${ICON.back} Tirar da pasta</button>` : ''}
  </div>`, { cls: 'tf-po' });
  po.el.querySelectorAll('[data-tfto]').forEach((x) => x.addEventListener('click', () => { po.close(); moveTool(p, b, { folder_id: x.dataset.tfto }, redraw); }));
  po.el.querySelector('[data-tfout]')?.addEventListener('click', () => { po.close(); moveTool(p, b, { folder_id: null }, redraw); });
  po.el.querySelector('[data-tfnew]').addEventListener('click', () => { po.close(); askName('Nova pasta', '', async (name) => { const f = await createFolder(p, gid, name); if (f) moveTool(p, b, { folder_id: f.id }, redraw); }, 'Criar e mover'); });
}

// liga os botões da barra (abrir/fechar, +, ⋯ das pastas, arrastar)
export function bindToolNav(root, p, { redraw, newBoard }) {
  root.querySelectorAll('[data-gfold]').forEach((b) => b.addEventListener('click', () => { const k = gKey(p, b.dataset.gfold); setFolded(k, !isFolded(k)); redraw(); }));
  root.querySelectorAll('[data-ffold]').forEach((b) => b.addEventListener('click', () => { const k = fKey(b.dataset.ffold); setFolded(k, !isFolded(k)); redraw(); }));
  root.querySelectorAll('[data-gadd]').forEach((btn) => btn.addEventListener('click', () => {
    const gid = btn.dataset.gadd;
    const po = popover(btn, `<div class="tf-pick" role="menu"><button type="button" role="menuitem" data-tfa="tool">${ICON.plus} Nova ferramenta</button><button type="button" role="menuitem" data-tfa="folder">${FOLDER} Nova pasta</button></div>`, { cls: 'tf-po' });
    po.el.querySelector('[data-tfa="tool"]').addEventListener('click', () => { po.close(); newBoard(p, gid); });
    po.el.querySelector('[data-tfa="folder"]').addEventListener('click', () => { po.close(); askName('Nova pasta', '', async (name) => { if (await createFolder(p, gid, name)) { redraw(); toast(`Pasta «${name}» criada. Arrasta ferramentas para lá, ou usa ⋯ → Mover para pasta.`); } }); });
  }));
  root.querySelectorAll('[data-fmore]').forEach((btn) => btn.addEventListener('click', (e) => {
    e.preventDefault(); e.stopPropagation();
    const f = folders(p).find((x) => x.id === btn.dataset.fmore); if (!f) return;
    const po = popover(btn, `<div class="tf-pick" role="menu"><button type="button" role="menuitem" data-tfa="ren">${ICON.edit} Mudar o nome</button><button type="button" role="menuitem" class="danger-text" data-tfa="del">${ICON.trash} Apagar a pasta</button><p class="tf-note">Apagar a pasta não apaga as ferramentas: ficam no departamento.</p></div>`, { cls: 'tf-po' });
    po.el.querySelector('[data-tfa="ren"]').addEventListener('click', () => { po.close(); askName('Mudar o nome da pasta', f.name, async (name) => {
      const old = f.name; f.name = name; redraw();
      const { error } = await sb.from('tool_folders').update({ name }).eq('id', f.id);
      if (error) { f.name = old; redraw(); toast(error.message); }
    }); });
    po.el.querySelector('[data-tfa="del"]').addEventListener('click', async () => {
      po.close();
      const inside = p._boards.filter((b) => b.folder_id === f.id);
      const at = folders(p).indexOf(f);
      p._folders = folders(p).filter((x) => x.id !== f.id); inside.forEach((b) => { b.folder_id = null; }); redraw();
      const { error } = await sb.from('tool_folders').delete().eq('id', f.id);
      if (error) { p._folders.splice(at, 0, f); inside.forEach((b) => { b.folder_id = f.id; }); redraw(); return toast(error.message); }
      undoToast(`Pasta «${f.name}» apagada${inside.length ? '. As ferramentas ficaram no departamento' : ''}.`, async () => {
        const { error: e1 } = await sb.from('tool_folders').insert({ id: f.id, project_id: p.id, group_id: f.group_id, name: f.name, position: f.position });
        if (e1) return toast(e1.message);
        if (inside.length) await sb.from('boards').update({ folder_id: f.id }).in('id', inside.map((b) => b.id));
        folders(p).splice(Math.min(at, folders(p).length), 0, f); inside.forEach((b) => { b.folder_id = f.id; }); redraw();
      });
    });
  }));
  // arrastar: ferramentas, pastas e departamentos. Por cima/por baixo de outro muda a ordem; para dentro de uma pasta
  // ou para o nome de um departamento muda de sítio. Ferramentas sem departamento ficam no nível dos departamentos.
  let drag = null; // { kind: 'b' | 'f' | 'g', id }
  const MARKS = ['drop-on', 'tf-insb', 'tf-insa'];
  const clear = () => root.querySelectorAll('.drop-on, .tf-insb, .tf-insa').forEach((x) => x.classList.remove(...MARKS));
  const start = (row, kind, id) => (e) => {
    e.stopPropagation();
    drag = { kind, id }; e.dataTransfer.effectAllowed = 'move';
    try { e.dataTransfer.setData('text/plain', row.textContent.trim()); } catch { /* nada */ }
    row.classList.add('dragging'); root.classList.add('tool-dragging');
  };
  const end = (row) => () => { drag = null; row.classList.remove('dragging'); root.classList.remove('tool-dragging'); clear(); };
  root.querySelectorAll('[data-stool][draggable="true"]').forEach((row) => { row.addEventListener('dragstart', start(row, 'b', row.dataset.stool)); row.addEventListener('dragend', end(row)); });
  root.querySelectorAll('[data-tfdrag][draggable="true"]').forEach((row) => { row.addEventListener('dragstart', start(row, 'f', row.dataset.tfdrag)); row.addEventListener('dragend', end(row)); });
  root.querySelectorAll('[data-tgdrag][draggable="true"]').forEach((row) => { row.addEventListener('dragstart', start(row, 'g', row.dataset.tgdrag)); row.addEventListener('dragend', end(row)); });
  const ins = (after) => (after ? 'tf-insa' : 'tf-insb');
  const isTop = (b) => p._navTop?.has(b.id) && !(b.folder_id && folders(p).some((f) => f.id === b.folder_id));
  // onde cai: { top: true, anchorKey, after } (nível de cima) ou { gid, folderId, anchor, after } (dentro de um departamento)
  const where = (t, e) => {
    const r = t.getBoundingClientRect(); const y = (e.clientY - r.top) / (r.height || 1); const after = y > 0.5;
    const groupOf = () => t.closest('.pn-group')?.querySelector('[data-tgdrag]')?.dataset.tgdrag;
    if (t.dataset.gdrop !== undefined) {
      const gid = t.dataset.gdrop || '';
      if (drag.kind === 'g') return { top: true, anchorKey: 'g:' + gid, after, mark: ins(after), markEl: t.closest('.pn-group') };
      if (drag.kind === 'b' && y < 0.3) return { top: true, anchorKey: 'g:' + gid, after: false, mark: 'tf-insb', markEl: t.closest('.pn-group') };
      return { gid, folderId: null, anchor: null, mark: 'drop-on' };
    }
    if (t.dataset.fdrop) {
      const f = folders(p).find((x) => x.id === t.dataset.fdrop); if (!f) return null;
      const gid = f.group_id || '';
      if (drag.kind === 'g') { const g = groupOf(); return g === undefined ? null : { top: true, anchorKey: 'g:' + g, after, mark: ins(after), markEl: t.closest('.pn-group') }; }
      if (drag.kind === 'f') return { gid, folderId: null, anchor: f, after, mark: ins(after) };
      if (y < 0.3) return { gid, folderId: null, anchor: f, after: false, mark: 'tf-insb' };
      return { gid, folderId: f.id, anchor: null, mark: 'drop-on' };
    }
    const b = p._boards.find((x) => x.id === t.dataset.stool); if (!b) return null;
    if (isTop(b)) {
      if (drag.kind === 'f') return null;
      return { top: true, anchorKey: 't:' + b.id, after, mark: ins(after) };
    }
    if (drag.kind === 'g') { const g = groupOf(); return g === undefined ? null : { top: true, anchorKey: 'g:' + g, after, mark: ins(after), markEl: t.closest('.pn-group') }; }
    const gid = b.group_id || '';
    const inF = t.classList.contains('in-f') && b.folder_id && folders(p).some((f) => f.id === b.folder_id);
    if (drag.kind === 'f') {
      // pasta largada sobre uma ferramenta de dentro de outra pasta: fica antes/depois dessa pasta
      if (inF) { const f = folders(p).find((x) => x.id === b.folder_id); return { gid, folderId: null, anchor: f, after, mark: ins(after) }; }
      return { gid, folderId: null, anchor: b, after, mark: ins(after) };
    }
    return { gid, folderId: inF ? b.folder_id : null, anchor: b, after, mark: ins(after) };
  };
  root.querySelectorAll('[data-stool], [data-fdrop], [data-gdrop]').forEach((t) => {
    t.addEventListener('dragover', (e) => {
      if (!drag) return; const w = where(t, e); if (!w) return;
      e.preventDefault(); e.stopPropagation(); e.dataTransfer.dropEffect = 'move';
      clear(); (w.markEl || t).classList.add(w.mark);
    });
    t.addEventListener('dragleave', (e) => { if (!t.contains(e.relatedTarget)) { t.classList.remove(...MARKS); t.closest('.pn-group')?.classList.remove('tf-insb', 'tf-insa'); } });
    t.addEventListener('drop', (e) => {
      if (!drag) return; const w = where(t, e); const d = drag; drag = null; clear();
      if (!w) return; e.preventDefault(); e.stopPropagation();
      if (w.top) placeTop(p, d, w.anchorKey, w.after, redraw); else placeAt(p, d, w, redraw);
    });
  });
}

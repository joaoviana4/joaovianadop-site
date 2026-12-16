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
  const head = `<div class="pn-gh" ${edit ? `data-gdrop="${esc(gid)}"` : ''}>
    <button type="button" class="pn-gt" data-gfold="${esc(gid)}" aria-expanded="${!shut}" title="${shut ? 'Abrir' : 'Fechar'} ${esc(g.name)}">${ICON.chev}<i></i><span>${esc(g.name)}</span>${shut && n ? `<b class="pn-n">${n}</b>` : ''}</button>
    ${g.id && edit ? `<button type="button" class="icon-btn sm" data-gadd="${esc(g.id)}" aria-label="Juntar em ${esc(g.name)}" title="Nova ferramenta ou pasta">${ICON.plus}</button>` : ''}
  </div>`;
  // fechado: fica só o que está aberto agora, para se saber onde se está
  if (shut) return `<div class="pn-group gshut" style="--g:${esc(g.color)}">${head}${pagesHtml((g.pages || []).filter((k) => k === active))}${g.boards.filter((b) => b.id === active).map((b) => toolRow(b)).join('')}</div>`;
  const folderHtml = (f) => {
    const list = g.boards.filter((b) => b.folder_id === f.id);
    // numa etapa, uma pasta cujas ferramentas são todas de outra etapa não aparece; uma pasta vazia aparece sempre
    if (ph !== 'all' && !list.length && p._boards.some((b) => b.folder_id === f.id)) return '';
    const closed = isFolded(fKey(f.id));
    return `<div class="pn-folder ${closed ? 'fshut' : ''}">
      <div class="side-row pn-fh" ${edit ? `data-fdrop="${f.id}"` : ''}><button type="button" class="side-a sub pn-ft" data-ffold="${f.id}" aria-expanded="${!closed}" title="${closed ? 'Abrir' : 'Fechar'} a pasta">${ICON.chev}${FOLDER}<span>${esc(f.name)}</span><b class="pn-n">${list.length}</b></button>${edit ? `<button type="button" class="side-more" data-fmore="${f.id}" aria-label="Mais opções da pasta ${esc(f.name)}" title="Mudar o nome ou apagar a pasta">${ICON.dots}</button>` : ''}</div>
      ${(closed ? list.filter((b) => b.id === active) : list).map((b) => toolRow(b, true)).join('')}
      ${!closed && !list.length ? '<p class="pn-fempty">Arrasta ferramentas para aqui</p>' : ''}
    </div>`;
  };
  return `<div class="pn-group" style="--g:${esc(g.color)}">${head}${pagesHtml(g.pages || [])}${fs.map(folderHtml).join('')}${loose.map((b) => toolRow(b)).join('')}</div>`;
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
  // arrastar uma ferramenta para uma pasta ou para o nome de um departamento
  let dragId = null;
  root.querySelectorAll('[data-stool][draggable="true"]').forEach((row) => {
    row.addEventListener('dragstart', (e) => { dragId = row.dataset.stool; e.dataTransfer.effectAllowed = 'move'; try { e.dataTransfer.setData('text/plain', row.textContent.trim()); } catch { /* nada */ } row.classList.add('dragging'); root.classList.add('tool-dragging'); });
    row.addEventListener('dragend', () => { dragId = null; row.classList.remove('dragging'); root.classList.remove('tool-dragging'); root.querySelectorAll('.drop-on').forEach((x) => x.classList.remove('drop-on')); });
  });
  root.querySelectorAll('[data-fdrop], [data-gdrop]').forEach((t) => {
    t.addEventListener('dragover', (e) => { if (!dragId) return; e.preventDefault(); e.dataTransfer.dropEffect = 'move'; t.classList.add('drop-on'); });
    t.addEventListener('dragleave', (e) => { if (!t.contains(e.relatedTarget)) t.classList.remove('drop-on'); });
    t.addEventListener('drop', (e) => {
      if (!dragId) return; e.preventDefault(); t.classList.remove('drop-on');
      const b = p._boards.find((x) => x.id === dragId); dragId = null; if (!b) return;
      if (t.dataset.fdrop) { const f = folders(p).find((x) => x.id === t.dataset.fdrop); if (f) moveTool(p, b, { folder_id: f.id, group_id: f.group_id || null }, redraw); } else moveTool(p, b, { folder_id: null, group_id: t.dataset.gdrop || null }, redraw);
    });
  });
}

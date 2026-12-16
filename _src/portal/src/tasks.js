import { DB_SCHEMA, sb, esc, state, dueInfo, fmtDate, STATUS, ICON, toast, undoToast, initials, todayISO, avImg, taskPeople, isMyTask, MINE_OR, whoChips, sidePanel, popover, growArea, bulletize } from './lib.js';

// Lista de tarefas reutilizada no projeto, na Central, na página "Tarefas" e no telemóvel.
// scope: { projectId } para um projeto, ou { mine: true } para as tarefas da pessoa em todos os projetos.

const NEXT = { todo: 'doing', doing: 'done', done: 'todo' };
const SICON = { todo: ICON.circle, doing: ICON.half, done: ICON.done };

// a lista de pessoas muda pouco: guarda-se 2 minutos (e pedidos em simultâneo partilham o mesmo pedido)
let peopleCache = null;
// Pessoas que contam para o sítio onde estou, com o papel que têm lá:
//  · numa comunidade: os membros dela (admin/member/guest) + convidados do projeto aberto (guest)
//  · num projeto pessoal: o dono (admin) + os convidados (guest)
//  · no início: todas as pessoas que consigo ver
const PCOLS = 'id, display_name, username, role, color, phone, email, avatar_url';
async function fetchPeople() {
  const c = state.ctx?.comm; const pr = state.ctx?.project;
  const projGuests = async (pid) => { if (!pid) return []; const { data } = await sb.from('project_members').select(`user_id, profiles!project_members_user_id_fkey(${PCOLS})`).eq('project_id', pid); return (data || []).map((m) => m.profiles).filter(Boolean); };
  if (c) {
    const [{ data }, guests] = await Promise.all([sb.from('community_members').select(`role, profiles!community_members_user_id_fkey(${PCOLS})`).eq('community_id', c.id), projGuests(pr?.id)]);
    const out = (data || []).filter((m) => m.profiles).map((m) => ({ ...m.profiles, role: m.role }));
    guests.forEach((g) => { if (!out.some((x) => x.id === g.id)) out.push({ ...g, role: 'guest' }); });
    return out.sort((a, b) => a.display_name.localeCompare(b.display_name, 'pt'));
  }
  if (pr) {
    const [{ data: owner }, guests] = await Promise.all([sb.from('profiles').select(PCOLS).eq('id', pr.created_by).maybeSingle(), projGuests(pr.id)]);
    const out = owner ? [{ ...owner, role: 'admin' }] : [];
    guests.forEach((g) => { if (!out.some((x) => x.id === g.id)) out.push({ ...g, role: 'guest' }); });
    return out.sort((a, b) => a.display_name.localeCompare(b.display_name, 'pt'));
  }
  const { data } = await sb.from('profiles').select(PCOLS).order('display_name');
  return data || [];
}
export async function loadPeople(fresh = false) {
  const key = `${state.ctx?.comm?.id || ''}:${state.ctx?.project?.id || ''}`;
  if (!fresh && peopleCache && peopleCache.key === key && Date.now() - peopleCache.t < 120000) return (await peopleCache.p).map((x) => ({ ...x }));
  const p = fetchPeople();
  peopleCache = { t: Date.now(), p, key };
  p.catch(() => { peopleCache = null; });
  return (await p).map((x) => ({ ...x }));
}
export const clearPeopleCache = () => { peopleCache = null; };

export function deptOf(project, id) {
  return (project?.departments || []).find((d) => d.id === id) || null;
}

function sortTasks(list, by) {
  const s = [...list];
  if (by === 'name') s.sort((a, b) => a.title.localeCompare(b.title, 'pt'));
  else if (by === 'status') s.sort((a, b) => ['doing', 'todo', 'done'].indexOf(a.status) - ['doing', 'todo', 'done'].indexOf(b.status) || (a.due || '9999').localeCompare(b.due || '9999'));
  else s.sort((a, b) => (a.due || '9999').localeCompare(b.due || '9999') || a.title.localeCompare(b.title, 'pt'));
  return s;
}

export function taskRow(t, { project, people, showProject }) {
  const due = dueInfo(t.due, t.status);
  const dept = deptOf(project, t.department);
  const whoH = whoChips(t, people, { names: false, size: 'sm' });
  return `<li class="task s-${t.status}" data-task="${t.id}" ${dept ? `style="--dept:${esc(dept.color)}"` : ''}>
    <button type="button" class="t-status" data-act="cycle" aria-label="Estado: ${STATUS[t.status]}. Mudar">${SICON[t.status]}</button>
    <button type="button" class="t-main" data-act="edit">
      <span class="t-title">${esc(t.title)}</span>
      <span class="t-meta">
        ${showProject && project ? `<span class="t-proj">${esc(project.name)}</span>` : ''}
        ${dept ? `<span class="t-dept"><i></i>${esc(dept.name)}</span>` : ''}
        ${t.status === 'done' && t.done_at ? `<span class="muted">Feita a ${fmtDate(t.done_at)}</span>` : ''}
      </span>
    </button>
    ${whoH || (dept ? '' : '<span class="avatar sm empty" title="Sem responsável"></span>')}
    ${t.status !== 'done' ? `<span class="due due-${due.tone}">${esc(due.label)}</span>` : ''}
  </li>`;
}

export function mountTasks(root, { projectId = null, mine = false, compact = false, entity = null } = {}) {
  const st = { tasks: [], projects: new Map(), people: [], status: 'open', who: mine ? 'me' : 'all', dept: 'all', sort: 'due', showDone: false, dead: false };

  const onAdded = (e) => { if (st.dead || !document.body.contains(root)) { window.removeEventListener('portal-task-added', onAdded); return; } const t = e.detail; if (t && (!projectId || t.project_id === projectId) && (!entity || t.entity_id === entity.id)) { st.tasks.push(t); draw(); } };
  window.addEventListener('portal-task-added', onAdded);
  async function load() {
    let q = sb.from('tasks').select('*').order('created_at');
    if (projectId) q = q.eq('project_id', projectId);
    if (mine) q = q.or(MINE_OR(state.user.id));
    if (entity) q = q.eq('entity_id', entity.id);
    const [{ data: tasks, error }, people, { data: projects }] = await Promise.all([
      q, loadPeople(),
      projectId ? sb.from('projects').select('id, name, departments, is_central').eq('id', projectId) : sb.from('projects').select('id, name, departments, is_central, status').is('deleted_at', null),
    ]);
    if (st.dead) return;
    if (error) { root.innerHTML = `<p class="muted">${esc(error.message)}</p>`; return; }
    st.tasks = tasks; st.people = people; st.projects = new Map((projects || []).map((p) => [p.id, p]));
    draw();
  }

  function filtered() {
    return st.tasks.filter((t) => {
      if (st.status === 'open' && t.status === 'done') return false;
      if (st.status === 'todo' && t.status !== 'todo') return false;
      if (st.status === 'doing' && t.status !== 'doing') return false;
      if (st.who === 'me' && !isMyTask(t)) return false;
      if (st.who === 'none' && (taskPeople(t).length || t.for_all)) return false;
      if (!['all', 'me', 'none'].includes(st.who) && !t.for_all && !taskPeople(t).includes(st.who)) return false;
      if (st.dept !== 'all' && t.department !== st.dept) return false;
      return true;
    });
  }

  function draw() {
    const project = projectId ? st.projects.get(projectId) : null;
    const depts = project ? project.departments || [] : [];
    const open = sortTasks(filtered(), st.sort);
    const done = st.tasks.filter((t) => t.status === 'done' && (st.who !== 'me' || isMyTask(t))).sort((a, b) => (b.done_at || '').localeCompare(a.done_at || ''));
    const row = (t) => taskRow(t, { project: st.projects.get(t.project_id), people: st.people, showProject: !projectId });
    root.innerHTML = `
      <div class="tasks-bar">
        <label class="sel"><span class="vh">Estado</span><select data-f="status">
          <option value="open">Abertas</option><option value="todo">Por fazer</option><option value="doing">Em curso</option></select></label>
        ${!mine ? `<label class="sel"><span class="vh">Responsável</span><select data-f="who">
          <option value="all">Todos</option><option value="me">As minhas</option><option value="none">Sem responsável</option>
          ${st.people.map((p) => `<option value="${p.id}">${esc(p.display_name)}</option>`).join('')}</select></label>` : ''}
        ${depts.length && !entity ? `<label class="sel"><span class="vh">Departamento</span><select data-f="dept"><option value="all">Todos os departamentos</option>${depts.map((d) => `<option value="${esc(d.id)}">${esc(d.name)}</option>`).join('')}</select></label>` : ''}
        <label class="sel"><span class="vh">Ordenar</span><select data-f="sort"><option value="due">Por urgência</option><option value="name">Por nome</option><option value="status">Por estado</option></select></label>
      </div>
      ${projectId ? `<form class="task-add" data-add>
        <input name="title" placeholder="${entity ? 'Nova tarefa para esta página…' : 'Nova tarefa…'}" aria-label="Nova tarefa" autocomplete="off">
        <select name="assignee" aria-label="Responsável"><option value="">Responsável</option><option value="__all">Toda a equipa</option>${st.people.map((p) => `<option value="${p.id}">${esc(p.display_name)}</option>`).join('')}</select>
        ${depts.length ? `<select name="department" aria-label="Departamento"><option value="">Departamento</option>${depts.map((d) => `<option value="${esc(d.id)}">${esc(d.name)}</option>`).join('')}</select>` : ''}
        <input name="due" type="date" aria-label="Prazo">
        <button class="btn primary" aria-label="Juntar tarefa">${ICON.plus}<span>Juntar</span></button>
      </form>` : ''}
      ${open.length ? `<ul class="task-list">${open.map(row).join('')}</ul>` : `<p class="empty-note">${st.tasks.length ? 'Nada por fazer com estes filtros.' : 'Ainda não há tarefas.'}</p>`}
      ${done.length && st.status === 'open' ? `<div class="done-block">
        <button type="button" class="link-btn" data-act="toggle-done" aria-expanded="${st.showDone}">${st.showDone ? 'Esconder' : 'Ver'} as tarefas feitas (${done.length})</button>
        ${st.showDone ? `<ul class="task-list done">${done.map(row).join('')}</ul>` : ''}
      </div>` : ''}`;
    root.querySelectorAll('[data-f]').forEach((s) => { s.value = st[s.dataset.f]; s.addEventListener('change', () => { st[s.dataset.f] = s.value; draw(); }); });
    const add = root.querySelector('[data-add]');
    add && add.addEventListener('submit', async (e) => {
      e.preventDefault();
      const f = Object.fromEntries(new FormData(add));
      if (!f.title.trim()) return;
      const row = { project_id: projectId, title: f.title.trim(), ...(f.assignee === '__all' ? { for_all: true } : { assignee_ids: f.assignee ? [f.assignee] : [] }), department: f.department || null, due: f.due || null, ...(entity ? { entity_type: entity.type, entity_id: entity.id } : {}) };
      const { data, error } = await sb.from('tasks').insert(row).select().single();
      if (error) return toast(error.message);
      st.tasks.push(data); draw();
      root.querySelector('[data-add] input[name=title]')?.focus();
    });
  }

  root.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    if (b.dataset.act === 'toggle-done') { st.showDone = !st.showDone; draw(); return; }
    const li = b.closest('[data-task]'); const t = st.tasks.find((x) => x.id === li?.dataset.task); if (!t) return;
    if (b.dataset.act === 'cycle') {
      const prev = t.status; t.status = NEXT[t.status];
      if (t.status === 'done') t.done_at = new Date().toISOString();
      draw();
      const { error } = await sb.from('tasks').update({ status: t.status }).eq('id', t.id);
      if (error) { t.status = prev; draw(); toast(error.message); }
      else if (t.status === 'done') toast('Feita. Está em "Ver as tarefas feitas".');
    }
    if (b.dataset.act === 'edit') editTask(t, st, draw);
  });

  if (entity) root.classList.add('tasks-compact');
  const ch = sb.channel('tasks-' + (projectId || 'mine') + Math.random().toString(36).slice(2))
    .on('postgres_changes', { event: '*', schema: DB_SCHEMA, table: 'tasks', ...(projectId ? { filter: `project_id=eq.${projectId}` } : {}) }, () => { clearTimeout(ch._t); ch._t = setTimeout(load, 400); })
    .subscribe();

  root.innerHTML = '<p class="muted">A carregar…</p>';
  load();
  return { reload: load, destroy() { st.dead = true; sb.removeChannel(ch); } };
}

// ---------- a tarefa num painel lateral: o título é o próprio texto, o resto são pílulas, e guarda sozinho ----------
const CAL = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>';
const CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const dueLabel = (iso) => { if (!iso) return ''; const d = new Date(iso + 'T00:00:00'); const dd = Math.round((d - new Date(todayISO() + 'T00:00:00')) / 864e5); if (dd === 0) return 'Hoje'; if (dd === 1) return 'Amanhã'; if (dd === -1) return 'Ontem'; return d.toLocaleDateString('pt-PT', { day: 'numeric', month: 'short', ...(d.getFullYear() !== new Date().getFullYear() ? { year: 'numeric' } : {}) }).replace('.', ''); };
const avatar = (x) => `<span class="avatar sm" style="--c:${esc(x.color || '#888')}${avImg(x)}">${esc(initials(x.display_name))}</span>`;
// as pílulas (estado, prazo, departamento, quem faz) — iguais na tarefa nova e na tarefa que já existe
function taskPills(v, { people, depts, withStatus = true }) {
  const d = depts.find((x) => x.id === v.department);
  const who = (v.assignee_ids || []).map((id) => people.find((p) => p.id === id)).filter(Boolean);
  const first = (x) => x.display_name.split(' ')[0];
  return `${withStatus ? `<button type="button" class="mtp-pill tk-st s-${v.status}" data-pst aria-expanded="false">${SICON[v.status]}<span>${STATUS[v.status]}</span></button>` : ''}
    <button type="button" class="mtp-pill ${v.due ? '' : 'empty'}" data-pdue aria-expanded="false">${CAL}<span>${v.due ? esc(dueLabel(v.due)) : 'Prazo'}</span></button>
    ${depts.length ? `<button type="button" class="mtp-pill ${d ? '' : 'empty'}" data-pdept aria-expanded="false">${d ? `<span class="po-dot" style="--dc:${esc(d.color || '#888')}"></span>${esc(d.name)}` : '<span>Departamento</span>'}</button>` : ''}
    <button type="button" class="mtp-pill ${who.length ? 'people' : v.for_all ? '' : 'empty'}" data-pwho aria-expanded="false" title="${esc(who.map((x) => x.display_name).join(', '))}">${v.for_all ? `${ICON.team}<span>Toda a equipa</span>` : who.length ? `<span class="av-stack">${who.slice(0, 4).map(avatar).join('')}</span>${esc(who.length === 1 ? first(who[0]) : `${who.length} pessoas`)}` : `${ICON.team}<span>Quem faz</span>`}</button>`;
}
// popovers das pílulas; set(patch) muda os valores e volta a desenhar as pílulas
function bindTaskPills(root, v, { people, depts, set }) {
  root.querySelector('[data-pst]')?.addEventListener('click', (e) => {
    const pv = popover(e.currentTarget, `<div role="menu" aria-label="Estado">${Object.entries(STATUS).map(([k, l]) => `<button type="button" class="po-it tk-st s-${k}" role="menuitemradio" data-v="${k}" aria-checked="${v.status === k}">${SICON[k]}${l}${v.status === k ? `<span class="po-ok">${CHECK}</span>` : ''}</button>`).join('')}</div>`, { width: 220 });
    pv.el.querySelectorAll('[data-v]').forEach((b) => b.addEventListener('click', () => { pv.close(); set({ status: b.dataset.v }); }));
  });
  root.querySelector('[data-pdue]')?.addEventListener('click', (e) => {
    const plus = (n) => { const d = new Date(todayISO() + 'T00:00:00'); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
    const pv = popover(e.currentTarget, `<div class="po-form"><label>Prazo<input type="date" data-d value="${esc(v.due || '')}"></label>
      <div class="po-quick"><button type="button" class="po-chip" data-q="0">Hoje</button><button type="button" class="po-chip" data-q="1">Amanhã</button><button type="button" class="po-chip" data-q="7">Daqui a uma semana</button></div>
      ${v.due ? '<button type="button" class="po-it" data-clear>Tirar o prazo</button>' : ''}</div>`, { width: 290 });
    const i = pv.el.querySelector('[data-d]');
    i.addEventListener('change', () => set({ due: i.value || null }));
    i.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') { ev.preventDefault(); set({ due: i.value || null }); pv.close(true); } });
    pv.el.querySelectorAll('[data-q]').forEach((b) => b.addEventListener('click', () => { pv.close(); set({ due: plus(+b.dataset.q) }); }));
    pv.el.querySelector('[data-clear]')?.addEventListener('click', () => { pv.close(); set({ due: null }); });
  });
  root.querySelector('[data-pdept]')?.addEventListener('click', (e) => {
    const pv = popover(e.currentTarget, `<div role="menu" aria-label="Departamento">${depts.map((d) => `<button type="button" class="po-it" role="menuitemradio" data-v="${esc(d.id)}" aria-checked="${v.department === d.id}"><span class="po-dot" style="--dc:${esc(d.color || '#888')}"></span>${esc(d.name)}${v.department === d.id ? `<span class="po-ok">${CHECK}</span>` : ''}</button>`).join('')}<div class="po-sep"></div><button type="button" class="po-it" role="menuitemradio" data-v="" aria-checked="${!v.department}">Sem departamento</button></div>`, { width: 240 });
    pv.el.querySelectorAll('[data-v]').forEach((b) => b.addEventListener('click', () => { pv.close(); set({ department: b.dataset.v || null }); }));
  });
  root.querySelector('[data-pwho]')?.addEventListener('click', (e) => {
    const sel = new Set(v.assignee_ids || []);
    const row = (p) => `<button type="button" class="po-it" role="menuitemcheckbox" data-p="${p.id}" aria-checked="${sel.has(p.id)}" ${v.for_all ? 'disabled' : ''}>${avatar(p)}<span>${esc(p.display_name)}</span><span class="po-ok" ${sel.has(p.id) ? '' : 'hidden'}>${CHECK}</span></button>`;
    const pv = popover(e.currentTarget, `<div role="menu" aria-label="Quem faz"><button type="button" class="po-it" role="menuitemcheckbox" data-all aria-checked="${!!v.for_all}">${ICON.team}<span>Toda a equipa</span><span class="po-ok" ${v.for_all ? '' : 'hidden'}>${CHECK}</span></button><div class="po-sep"></div>${people.map(row).join('') || '<p class="po-hint" style="padding:8px 12px">Sem pessoas no projeto.</p>'}</div>`, { width: 290 });
    const paint = () => { pv.el.querySelector('[data-all]').setAttribute('aria-checked', String(!!v.for_all)); pv.el.querySelector('[data-all] .po-ok').hidden = !v.for_all; pv.el.querySelectorAll('[data-p]').forEach((b) => { const on = !v.for_all && sel.has(b.dataset.p); b.disabled = !!v.for_all; b.setAttribute('aria-checked', String(on)); b.querySelector('.po-ok').hidden = !on; }); };
    pv.el.querySelector('[data-all]').addEventListener('click', () => { set({ for_all: !v.for_all, ...(v.for_all ? {} : { assignee_ids: [] }) }, true); if (!v.for_all) sel.clear(); paint(); });
    pv.el.querySelectorAll('[data-p]').forEach((b) => b.addEventListener('click', () => { const id = b.dataset.p; if (sel.has(id)) sel.delete(id); else sel.add(id); set({ assignee_ids: [...sel], for_all: false }, true); paint(); }));
  });
}
// desenha as pílulas; com only, troca só essa (para o popover que está aberto não ficar sem botão)
function paintPills(box, v, opts, set, only = null) {
  const tmp = document.createElement('div'); tmp.innerHTML = taskPills(v, opts); bindTaskPills(tmp, v, { ...opts, set });
  if (only) { const n = tmp.querySelector(only), o = box.querySelector(only); if (n && o) { o.replaceWith(n); return; } }
  box.replaceChildren(...tmp.childNodes);
}
const rowOnly = (t) => Object.fromEntries(Object.entries(t).filter(([k, x]) => !k.startsWith('_') && !(x && typeof x === 'object' && !Array.isArray(x))));

export function editTask(t, st, after) {
  const project = st.projects.get(t.project_id);
  const depts = project?.departments || [];
  const people = st.people || [];
  let changed = false; let pending = {};
  const flush = async () => {
    const patch = pending; pending = {}; if (!Object.keys(patch).length) return;
    const { error } = await sb.from('tasks').update(patch).eq('id', t.id);
    if (error) toast('Não foi possível guardar: ' + error.message);
  };
  let timer = null;
  // mode: 'all' volta a desenhar as pílulas; true (quem faz, com o popover aberto) só essa; 'none' nenhuma (texto)
  const set = (patch, mode = 'all') => {
    if ('assignee_ids' in patch) patch.assignee_id = patch.assignee_ids[0] || null;
    if ('status' in patch) patch.done_at = patch.status === 'done' ? new Date().toISOString() : null;
    Object.assign(t, patch); Object.assign(pending, patch); changed = true;
    clearTimeout(timer); timer = setTimeout(flush, 500);
    if (mode !== 'none') paintPills(sp.body.querySelector('[data-pills]'), t, { people, depts }, set, mode === true ? '[data-pwho]' : null);
    check();
  };
  const sp = sidePanel({ label: 'Tarefa', onClose: () => { clearTimeout(timer); flush(); if (changed) after(); } });
  sp.body.innerHTML = `<div class="mtp tkp">
    <header class="mtp-h">
      <div class="mtp-top"><span class="mtp-kick">Tarefa${project ? ` · ${esc(project.name)}` : ''}</span><div class="mtp-tools">
        <button type="button" class="icon-btn" data-more aria-label="Mais opções" aria-haspopup="menu" aria-expanded="false" title="Mais opções">${ICON.dots}</button>
        <button type="button" class="icon-btn mtp-x" data-x aria-label="Fechar" title="Fechar (Esc)">${ICON.close}</button></div></div>
      <div class="tkp-t"><button type="button" class="tkp-check" data-done aria-pressed="${t.status === 'done'}" aria-label="Marcar como feita" title="Marcar como feita">${CHECK}</button>
        <textarea class="mtp-name" data-title rows="1" aria-label="Tarefa" placeholder="O que é preciso fazer?">${esc(t.title)}</textarea></div>
      <div class="mtp-pills" data-pills></div>
    </header>
    <div class="mtp-body">
      <div class="mtp-sh"><h3><label for="tkp-n">Notas</label></h3></div>
      <textarea id="tkp-n" class="mtp-notes" data-notes rows="4" placeholder="Escreve aqui. Um - no início faz uma lista.">${esc(t.notes || '')}</textarea>
    </div>
    <footer class="mtp-f"><span class="mtp-saved">${CHECK}Guarda sozinho</span><span>${t.created_at ? `Criada a ${esc(fmtDate(t.created_at))}` : ''}</span></footer>
  </div>`;
  const B = sp.body;
  const pills = () => paintPills(B.querySelector('[data-pills]'), t, { people, depts }, set);
  const check = () => { const c = B.querySelector('[data-done]'); c.setAttribute('aria-pressed', String(t.status === 'done')); c.title = t.status === 'done' ? 'Voltar a pôr por fazer' : 'Marcar como feita'; };
  pills(); check();
  const title = B.querySelector('[data-title]'); growArea(title);
  title.addEventListener('input', () => { const v = title.value.replace(/\n/g, ' ').trim(); if (v) set({ title: v }, 'none'); });
  title.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); title.blur(); } });
  const notes = B.querySelector('[data-notes]'); growArea(notes); bulletize(notes);
  notes.addEventListener('input', () => set({ notes: notes.value }, 'none'));
  B.querySelector('[data-done]').addEventListener('click', () => set({ status: t.status === 'done' ? 'todo' : 'done' }));
  B.querySelector('[data-x]').addEventListener('click', () => sp.close());
  B.querySelector('[data-more]').addEventListener('click', (e) => {
    const pv = popover(e.currentTarget, `<div role="menu" aria-label="Mais opções"><button type="button" class="po-it danger" role="menuitem" data-del>${ICON.trash}Apagar a tarefa</button></div>`, { width: 220 });
    pv.el.querySelector('[data-del]').addEventListener('click', async () => {
      pv.close(); clearTimeout(timer); await flush();
      const { error } = await sb.from('tasks').delete().eq('id', t.id); if (error) return toast(error.message);
      const at = st.tasks.indexOf(t); if (at >= 0) st.tasks.splice(at, 1); changed = true; sp.close();
      undoToast('Tarefa apagada.', async () => { const { data, error: e2 } = await sb.from('tasks').insert(rowOnly(t)).select().single(); if (e2) return toast(e2.message); Object.assign(t, data); st.tasks.splice(Math.max(0, Math.min(at, st.tasks.length)), 0, t); after(); });
    });
  });
  setTimeout(() => B.querySelector('[data-x]')?.focus({ preventScroll: true }), 60);
}

export { todayISO };

// "Adicionar tarefa" (botão no canto de cada página): o mesmo painel, vazio; Enter ou o botão criam a tarefa, ligada à página
export async function addTaskModal({ projectId, departments = [], entity = null, where = '', projects = null, due = null }) {
  const people = await loadPeople();
  const v = { title: '', status: 'todo', due: due || null, department: null, assignee_ids: [], for_all: false, project_id: projectId || projects?.[0]?.id || null };
  const deptsNow = () => (projects ? projects.find((x) => x.id === v.project_id)?.departments || [] : departments);
  const sp = sidePanel({ label: 'Nova tarefa' });
  sp.body.innerHTML = `<div class="mtp tkp tkp-new">
    <header class="mtp-h">
      <div class="mtp-top"><span class="mtp-kick">Nova tarefa${where ? ` · ${esc(where)}` : ''}</span><div class="mtp-tools"><button type="button" class="icon-btn mtp-x" data-x aria-label="Fechar" title="Fechar (Esc)">${ICON.close}</button></div></div>
      ${projects ? `<button type="button" class="mtp-pill tkp-proj" data-pproj aria-expanded="false">${ICON.board}<span data-pname></span></button>` : ''}
      <textarea class="mtp-name" data-title rows="1" aria-label="O que é preciso fazer" placeholder="O que é preciso fazer?"></textarea>
      <div class="mtp-pills" data-pills></div>
    </header>
    <div class="mtp-body"><p class="mtp-hint tkp-hint">Enter cria a tarefa.${where ? ` Fica ligada a ${esc(where)}.` : ''}</p></div>
    <footer class="mtp-f"><span></span><button type="button" class="btn primary" data-go disabled>Adicionar tarefa</button></footer>
  </div>`;
  const B = sp.body;
  const set = (patch, mode = 'all') => { if ('assignee_ids' in patch) patch.assignee_id = patch.assignee_ids[0] || null; Object.assign(v, patch); paintPills(B.querySelector('[data-pills]'), v, { people, depts: deptsNow(), withStatus: false }, set, mode === true ? '[data-pwho]' : null); };
  const pills = () => paintPills(B.querySelector('[data-pills]'), v, { people, depts: deptsNow(), withStatus: false }, set);
  const pname = () => { const n = B.querySelector('[data-pname]'); if (n) n.textContent = projects.find((x) => x.id === v.project_id)?.name || 'Projeto'; };
  pills(); pname();
  B.querySelector('[data-pproj]')?.addEventListener('click', (e) => {
    const pv = popover(e.currentTarget, `<div role="menu" aria-label="Projeto">${projects.map((x) => `<button type="button" class="po-it" role="menuitemradio" data-v="${x.id}" aria-checked="${v.project_id === x.id}">${esc(x.name)}${v.project_id === x.id ? `<span class="po-ok">${CHECK}</span>` : ''}</button>`).join('')}</div>`, { width: 280 });
    pv.el.querySelectorAll('[data-v]').forEach((b) => b.addEventListener('click', () => { pv.close(); v.project_id = b.dataset.v; if (!deptsNow().some((d) => d.id === v.department)) v.department = null; pname(); pills(); }));
  });
  const title = B.querySelector('[data-title]'); growArea(title);
  const go = B.querySelector('[data-go]');
  title.addEventListener('input', () => { v.title = title.value.replace(/\n/g, ' ').trim(); go.disabled = !v.title; });
  const create = async () => {
    if (!v.title) return title.focus();
    if (!v.project_id) return toast('Escolhe o projeto.');
    go.disabled = true;
    const row = { project_id: v.project_id, title: v.title, status: v.status || 'todo', for_all: v.for_all, assignee_ids: v.for_all ? [] : v.assignee_ids, department: v.department || null, due: v.due || null, ...(entity ? { entity_type: entity.type, entity_id: entity.id || null } : {}) };
    const { data, error } = await sb.from('tasks').insert(row).select().single();
    if (error) { go.disabled = false; return toast(error.message); }
    sp.close(); toast('Tarefa adicionada.');
    window.dispatchEvent(new CustomEvent('portal-task-added', { detail: data }));
  };
  title.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); create(); } });
  go.addEventListener('click', create);
  B.querySelector('[data-x]').addEventListener('click', () => sp.close());
  setTimeout(() => title.focus(), 80);
}

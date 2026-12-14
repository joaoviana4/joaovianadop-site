import { DB_SCHEMA, sb, esc, state, dueInfo, fmtDate, STATUS, ICON, toast, initials, avImg, taskPeople, isMyTask, MINE_OR, whoChips } from './lib.js';
import { loadPeople, deptOf, editTask, addTaskModal } from './tasks.js';

// Central de tarefas, como no Studio, em três partes:
// 1. As minhas tarefas  2. Atribuir tarefas (com filtros)  3. Histórico das tarefas feitas.

const NEXT = { todo: 'doing', doing: 'done', done: 'todo' };
const SICON = { todo: ICON.circle, doing: ICON.half, done: ICON.done };
const ABOUT = { '': 'Geral', topic: 'Temas (brainstorm)', bscene: 'Cenas (brainstorm)', board: 'Ferramentas', scene: 'Cenas', character: 'Personagens', location: 'Décors', shot: 'Planos', prop: 'Adereços' };
const ABOUT_ONE = { topic: 'Tema', bscene: 'Cena', scene: 'Cena', character: 'Personagem', location: 'Décor', shot: 'Plano', prop: 'Adereço' };
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];

async function entityNames(tasks) {
  const by = {}; tasks.forEach((t) => t.entity_id && t.entity_type && (by[t.entity_type] ||= new Set()).add(t.entity_id));
  const conf = { scene: ['scenes', 'number'], character: ['characters', 'name'], location: ['locations', 'name'], shot: ['shots', 'code'], prop: ['props', 'name'] };
  const out = {};
  await Promise.all(Object.entries(by).map(async ([type, ids]) => {
    if (type === 'bscene') { const { data } = await sb.from('board_items').select('id, board_id, data').in('id', [...ids]); const nums = {}; const bids = [...new Set((data || []).map((r) => r.board_id))]; if (bids.length) { const { data: all } = await sb.from('board_items').select('id, board_id, data').in('board_id', bids).eq('kind', 'column'); const by = {}; (all || []).filter((c) => c.data?.scene).forEach((c) => (by[c.board_id] ||= []).push(c)); Object.values(by).forEach((l) => l.sort((a, b) => (a.data.scene.order ?? 0) - (b.data.scene.order ?? 0)).forEach((c, i) => (nums[c.id] = i + 1))); } (data || []).forEach((r) => (out[r.id] = `Cena ${nums[r.id] || ''}${r.data?.title ? ` · ${r.data.title}` : ''} (brainstorm)`)); return; }
    if (type === 'topic') { const { data } = await sb.from('boards').select('data').eq('kind', 'topics'); (data || []).forEach((b) => (b.data?.cols || []).forEach((c) => ids.has(c.id) && (out[c.id] = `Tema ${c.title}`))); return; }
    const [table, col] = conf[type] || []; if (!table) return;
    const { data } = await sb.from(table).select(`id, ${col}`).in('id', [...ids]);
    (data || []).forEach((r) => (out[r.id] = `${ABOUT_ONE[type]} ${r[col]}`));
  }));
  return out;
}

// bar: onde fica o botão "Histórico" (no topo da página, ao lado do título); o histórico abre num menu por cima
export function mountTaskCenter(root, { projectId = null, communityId = null, mine = false, bar = null } = {}) {
  let pop = null;
  const st = { tasks: [], people: [], projects: new Map(), names: {}, f: { status: 'open', who: 'all', about: 'all', dept: 'all', sort: 'due' }, q: '', histLimit: 60, dead: false };

  async function load() {
    let q = sb.from('tasks').select('*').order('created_at');
    if (projectId) q = q.eq('project_id', projectId);
    if (mine) q = q.or(MINE_OR(state.user.id));
    const pq = sb.from('projects').select('id, name, departments, is_central, kind, status, community_id').is('deleted_at', null).order('name');
    const [{ data: tasks0, error }, people, { data: projects }] = await Promise.all([
      q, loadPeople(), communityId ? pq.eq('community_id', communityId) : pq,
    ]);
    // numa comunidade: só as tarefas dos projetos dela
    const tasks = communityId ? (tasks0 || []).filter((t) => (projects || []).some((p) => p.id === t.project_id)) : tasks0;
    if (st.dead) return;
    if (error) { root.innerHTML = `<p class="muted">${esc(error.message)}</p>`; return; }
    st.tasks = tasks || []; st.people = people; st.projects = new Map((projects || []).map((p) => [p.id, p]));
    st.names = await entityNames(st.tasks);
    draw();
  }

  const proj = (t) => st.projects.get(t.project_id);
  const projName = (p) => (p?.is_central ? 'Central de Produção' : p?.name || '');
  const sortT = (list, by) => {
    const s = [...list];
    if (by === 'name') return s.sort((a, b) => a.title.localeCompare(b.title, 'pt'));
    if (by === 'status') return s.sort((a, b) => ['doing', 'todo'].indexOf(a.status) - ['doing', 'todo'].indexOf(b.status) || (a.due || '9999').localeCompare(b.due || '9999'));
    return s.sort((a, b) => (a.due || '9999').localeCompare(b.due || '9999') || a.title.localeCompare(b.title, 'pt'));
  };

  function row(t, { showWho = true } = {}) {
    const p = proj(t); const dept = deptOf(p, t.department); const due = dueInfo(t.due, t.status);
    const who = st.people.find((x) => x.id === t.assignee_id);
    const about = t.entity_id ? st.names[t.entity_id] : '';
    return `<li class="task s-${t.status}" data-task="${t.id}" ${dept ? `style="--dept:${esc(dept.color)}"` : ''}>
      <button type="button" class="t-status" data-act="cycle" aria-label="Estado: ${STATUS[t.status]}. Mudar">${SICON[t.status]}</button>
      <button type="button" class="t-main" data-act="edit"><span class="t-title">${esc(t.title)}</span>
        <span class="t-meta">${!projectId ? `<span class="t-proj">${esc(projName(p))}</span>` : ''}${about ? `<span>${esc(about)}</span>` : ''}${dept ? `<span class="t-dept"><i></i>${esc(dept.name)}</span>` : ''}${t.status === 'doing' ? '<span class="t-doing">Em curso</span>' : ''}${t.status === 'done' && t.done_at ? `<span>Feita a ${fmtDate(t.done_at)}</span>` : ''}</span></button>
      ${showWho ? (whoChips(t, st.people, { names: false, size: 'sm' }) || (dept ? `<span class="dept-badge" title="${esc(dept.name)}" style="--dept:${esc(dept.color)}">${esc(dept.name.slice(0, 3))}</span>` : '<span class="avatar sm empty" title="Sem responsável"></span>')) : ''}
      ${t.status !== 'done' ? `<span class="due due-${due.tone}">${esc(due.label)}</span>` : `<button type="button" class="link-btn" data-act="reopen">Reabrir</button>`}
    </li>`;
  }

  function filtered() {
    const f = st.f;
    return st.tasks.filter((t) => {
      if (t.status === 'done') return false;
      if (f.status !== 'open' && t.status !== f.status) return false;
      if (f.who === 'me' && !isMyTask(t)) return false;
      if (f.who === 'none' && (taskPeople(t).length || t.for_all || t.department)) return false;
      if (f.who.startsWith('p:') && !t.for_all && !taskPeople(t).includes(f.who.slice(2))) return false;
      if (f.who.startsWith('d:') && (taskPeople(t).length || t.for_all || t.department !== f.who.slice(2))) return false;
      if (f.about !== 'all' && (t.entity_type || '') !== f.about) return false;
      if (f.dept !== 'all' && t.department !== f.dept) return false;
      return true;
    });
  }

  function addForm() {
    const projs = [...st.projects.values()].filter((p) => p.status !== 'archived');
    const p = projectId ? st.projects.get(projectId) : projs[0];
    const depts = p?.departments || [];
    return `<form class="task-add big" data-add>
      <input name="title" placeholder="O que é preciso fazer?" aria-label="Nova tarefa" autocomplete="off" required>
      ${projectId ? '' : `<select name="project_id" aria-label="Projeto" data-proj>${projs.map((x) => `<option value="${x.id}">${esc(projName(x))}</option>`).join('')}</select>`}
      <select name="assignee" aria-label="Responsável"><option value="">Responsável</option><optgroup label="Pessoas">${st.people.map((x) => `<option value="p:${x.id}">${esc(x.display_name)}</option>`).join('')}</optgroup>${depts.length ? `<optgroup label="Departamentos">${depts.map((d) => `<option value="d:${esc(d.id)}">${esc(d.name)}</option>`).join('')}</optgroup>` : ''}</select>
      ${depts.length ? `<select name="department" aria-label="Departamento"><option value="">Departamento</option>${depts.map((d) => `<option value="${esc(d.id)}">${esc(d.name)}</option>`).join('')}</select>` : ''}
      <input name="due" type="date" aria-label="Prazo">
      <button class="btn primary">${ICON.plus}<span>Atribuir</span></button>
    </form>`;
  }

  function draw() {
    const me = state.user.id;
    const mine = sortT(st.tasks.filter((t) => t.status !== 'done' && isMyTask(t, me)), 'due');
    const lateMine = mine.filter((t) => dueInfo(t.due, t.status).tone === 'late').length;
    const list = sortT(filtered(), st.f.sort);
    const p = projectId ? st.projects.get(projectId) : null;
    const allDepts = p ? p.departments || [] : [];
    const aboutTypes = [...new Set(st.tasks.map((t) => t.entity_type || ''))];
    const sel = (k, opts) => `<label class="sel"><span class="vh">${k}</span><select data-f="${k}">${opts.map(([v, l]) => `<option value="${esc(v)}" ${st.f[k] === v ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select></label>`;
    root.innerHTML = `
      <section class="tc-sec">
        <div class="tc-h"><h2 class="h2">As minhas tarefas</h2><span class="muted small">${mine.length} ${mine.length === 1 ? 'aberta' : 'abertas'}${lateMine ? ` · <span class="late-txt2">${lateMine} ${lateMine === 1 ? 'atrasada' : 'atrasadas'}</span>` : ''}</span></div>
        <div class="panel">${mine.length ? `<ul class="task-list">${mine.map((t) => row(t, { showWho: false })).join('')}</ul>` : '<p class="empty-note">Não tens tarefas abertas.</p>'}</div>
      </section>
      <section class="tc-sec">
        <div class="tc-h"><h2 class="h2">Atribuir tarefas</h2><button type="button" class="btn primary sm" data-newtask>${ICON.plus} Adicionar tarefa</button></div>
        <div class="panel stack">
          <div class="tasks-bar">
            ${sel('status', [['open', 'Abertas'], ['todo', 'Por fazer'], ['doing', 'Em curso']])}
            ${sel('who', [['all', 'Todos os responsáveis'], ['me', 'As minhas'], ['none', 'Sem responsável'], ...st.people.map((x) => ['p:' + x.id, x.display_name]), ...allDepts.map((d) => ['d:' + d.id, `Departamento: ${d.name}`])])}
            ${aboutTypes.length > 1 || aboutTypes[0] ? sel('about', [['all', 'Diz respeito a: tudo'], ...aboutTypes.map((k) => [k, ABOUT[k] || k])]) : ''}
            ${allDepts.length ? sel('dept', [['all', 'Todos os departamentos'], ...allDepts.map((d) => [d.id, d.name])]) : ''}
            ${sel('sort', [['due', 'Por urgência'], ['name', 'Por nome'], ['status', 'Por estado']])}
          </div>
          ${list.length ? `<ul class="task-list">${list.map((t) => row(t)).join('')}</ul>` : `<p class="empty-note">${st.tasks.some((t) => t.status !== 'done') ? 'Nada com estes filtros.' : 'Ainda não há tarefas abertas.'}</p>`}
        </div>
      </section>`;
    root.querySelectorAll('[data-f]').forEach((s) => s.addEventListener('change', () => { st.f[s.dataset.f] = s.value; draw(); }));
    drawHist();
    root.querySelector('[data-newtask]')?.addEventListener('click', () => {
      const projs = [...st.projects.values()].filter((x) => x.status !== 'archived' && !x.deleted_at);
      const pr = projectId ? st.projects.get(projectId) : null;
      addTaskModal({ projectId: projectId || null, departments: pr?.departments || [], projects: projectId ? null : projs.map((x) => ({ id: x.id, name: projName(x), departments: x.departments || [] })) });
    });  }


  // ---------- histórico: botão no topo da página, com a lista num menu ----------
  const histBtn = document.createElement('button');
  histBtn.type = 'button'; histBtn.className = 'btn ghost tc-histbtn'; histBtn.setAttribute('aria-haspopup', 'dialog'); histBtn.setAttribute('aria-expanded', 'false');
  (bar || root).prepend(histBtn);
  const closeHist = () => { pop?.remove(); pop = null; histBtn.setAttribute('aria-expanded', 'false'); document.removeEventListener('pointerdown', outHist, true); document.removeEventListener('keydown', keyHist, true); window.removeEventListener('resize', placeHist); };
  const outHist = (e) => { if (pop && !pop.contains(e.target) && !histBtn.contains(e.target) && !e.target.closest('#modal')) closeHist(); };
  const keyHist = (e) => { if (e.key === 'Escape' && !document.querySelector('#modal.open')) closeHist(); };
  const placeHist = () => { if (!pop) return; const r = histBtn.getBoundingClientRect(); pop.style.top = `${r.bottom + 8}px`; pop.style.left = `${Math.max(12, Math.min(window.innerWidth - pop.offsetWidth - 12, r.right - pop.offsetWidth))}px`; };
  function drawHist() {
    const n = st.tasks.filter((t) => t.status === 'done').length;
    histBtn.innerHTML = `${ICON.history}<span>Histórico</span>${n ? `<em>${n}</em>` : ''}`;
    histBtn.title = `${n} ${n === 1 ? 'tarefa feita' : 'tarefas feitas'}`;
    if (!pop) return;
    const q = st.q.trim().toLowerCase();
    const done = st.tasks.filter((t) => t.status === 'done' && (!q || t.title.toLowerCase().includes(q) || projName(proj(t)).toLowerCase().includes(q))).sort((a, b) => (b.done_at || '').localeCompare(a.done_at || ''));
    const months = []; done.slice(0, st.histLimit).forEach((t) => { const k = (t.done_at || t.created_at).slice(0, 7); let g = months.find((m) => m.k === k); if (!g) months.push((g = { k, list: [] })); g.list.push(t); });
    const listHtml = `${months.length ? months.map((m) => `<div class="hist-m"><h3 class="hist-h">${MESES[+m.k.slice(5, 7) - 1]} ${m.k.slice(0, 4)} <span>${m.list.length}</span></h3><ul class="task-list done">${m.list.map((t) => row(t)).join('')}</ul></div>`).join('') : `<p class="empty-note">${q ? 'Nada encontrado.' : 'As tarefas feitas ficam aqui guardadas, com a data em que foram feitas.'}</p>`}
      ${done.length > st.histLimit ? `<button type="button" class="link-btn" data-more>Ver mais (${done.length - st.histLimit})</button>` : ''}`;
    const body = pop.querySelector('[data-hlist]');
    if (body) { body.innerHTML = listHtml; } else {
      pop.innerHTML = `<div class="row between"><strong>Histórico <span class="muted small">${n} ${n === 1 ? 'tarefa feita' : 'tarefas feitas'}</span></strong><button type="button" class="icon-btn sm" data-x aria-label="Fechar">${ICON.close}</button></div>
        <input type="search" data-q value="${esc(st.q)}" placeholder="Procurar no histórico…" aria-label="Procurar no histórico">
        <div class="tc-hlist" data-hlist>${listHtml}</div>`;
      pop.querySelector('[data-x]').addEventListener('click', closeHist);
      const qi = pop.querySelector('[data-q]');
      qi.addEventListener('input', () => { st.q = qi.value; drawHist(); });
    }
    pop.querySelector('strong .muted').textContent = `${n} ${n === 1 ? 'tarefa feita' : 'tarefas feitas'}`;
    pop.querySelector('[data-more]')?.addEventListener('click', () => { st.histLimit += 100; drawHist(); });
  }
  histBtn.addEventListener('click', () => {
    if (pop) return closeHist();
    document.querySelector('.pm-tpop')?.remove();
    pop = document.createElement('div'); pop.className = 'pm-tpop tc-hpop'; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', 'Histórico das tarefas');
    pop.addEventListener('click', onAct);
    document.body.append(pop); histBtn.setAttribute('aria-expanded', 'true'); drawHist(); placeHist();
    setTimeout(() => { document.addEventListener('pointerdown', outHist, true); document.addEventListener('keydown', keyHist, true); window.addEventListener('resize', placeHist); });
    pop.querySelector('[data-q]').focus();
  });
  drawHist();

  async function onAct(e) {
    const b = e.target.closest('[data-act]'); if (!b) return;
    const t = st.tasks.find((x) => x.id === b.closest('[data-task]')?.dataset.task); if (!t) return;
    if (b.dataset.act === 'edit') return editTask(t, st, draw);
    const prev = t.status;
    t.status = b.dataset.act === 'reopen' ? 'todo' : NEXT[t.status];
    t.done_at = t.status === 'done' ? new Date().toISOString() : null;
    draw();
    const { error } = await sb.from('tasks').update({ status: t.status }).eq('id', t.id);
    if (error) { t.status = prev; draw(); return toast(error.message); }
    if (t.status === 'done') toast('Feita. Fica guardada no Histórico (botão no topo da página).');
  }
  root.addEventListener('click', onAct);

  const ch = sb.channel('tc-' + (projectId || 'all') + Math.random().toString(36).slice(2))
    .on('postgres_changes', { event: '*', schema: DB_SCHEMA, table: 'tasks', ...(projectId ? { filter: `project_id=eq.${projectId}` } : {}) }, () => { clearTimeout(ch._t); ch._t = setTimeout(load, 500); })
    .subscribe();
  const onAdded = (e) => { if (st.dead) return; const t = e.detail; if (t && (!projectId || t.project_id === projectId) && st.projects.has(t.project_id) && !st.tasks.some((x) => x.id === t.id)) { st.tasks.push(t); draw(); } };
  window.addEventListener('portal-task-added', onAdded);
  root.innerHTML = '<p class="muted">A carregar…</p>';
  load();
  return { destroy() { st.dead = true; closeHist(); histBtn.remove(); sb.removeChannel(ch); window.removeEventListener('portal-task-added', onAdded); } };
}

import { DB_SCHEMA, sb, esc, state, dueInfo, fmtDate, STATUS, ICON, toast, initials, modal, confirmBox, avImg } from './lib.js';
import { loadPeople, editTask, addTaskModal } from './tasks.js';

// Menu da produtora (início de uma comunidade → separador "Produtora"): a visão da comunidade toda, além dos projetos.
// Três colunas: objetivos (para breve, gerais e cumpridos), tarefas internas (Central de Produção) e tarefas nos projetos.
// Os objetivos vivem em studio.community_goals; as tarefas são as de sempre (studio.tasks).

const NEXT = { todo: 'doing', doing: 'done', done: 'todo' };
const SICON = { todo: ICON.circle, doing: ICON.half, done: ICON.done };
// cores dos objetivos: cada novo objetivo leva a seguinte (dá para trocar no objetivo)
export const GOAL_COLORS = ['#e5579b', '#d9731f', '#b88a00', '#1f9a5c', '#14857f', '#0071e3', '#5e5ce6', '#bf5af2', '#d93a3a'];
const HEX = /^#[0-9a-f]{6}$/i;
// dois tipos de objetivo: para breve (o próximo passo) e gerais (o rumo da produtora)
const HOR = { breve: ['Para breve', 'Novo objetivo para breve…'], geral: ['Gerais', 'Novo objetivo geral…'] };
const horOf = (g) => (g.horizon === 'geral' ? 'geral' : 'breve');
const prefKey = (cid) => `portal-hub-mine-${cid}`;

export function mountCommHub(root, comm, { onSummary } = {}) {
  const st = { goals: [], tasks: [], people: [], projects: new Map(), central: null, dead: false, showDone: true, mine: false };
  try { st.mine = localStorage.getItem(prefKey(comm.id)) === '1'; } catch { /* nada */ }

  async function load() {
    const [{ data: goals, error: ge }, { data: projects }, people] = await Promise.all([
      sb.from('community_goals').select('*').eq('community_id', comm.id).order('position').order('created_at'),
      sb.from('projects').select('id, name, accent, is_central, status, departments, deleted_at').eq('community_id', comm.id).is('deleted_at', null),
      loadPeople(),
    ]);
    if (st.dead) return;
    const projs = (projects || []).filter((p) => p.is_central || p.status !== 'archived');
    st.projects = new Map(projs.map((p) => [p.id, p]));
    st.central = projs.find((p) => p.is_central) || null;
    const ids = projs.map((p) => p.id);
    const { data: tasks } = ids.length ? await sb.from('tasks').select('*').in('project_id', ids).neq('status', 'done') : { data: [] };
    if (st.dead) return;
    st.goals = ge ? [] : goals || []; st.goalsErr = ge?.message || null;
    st.tasks = tasks || []; st.people = people || [];
    draw();
  }

  const open = (g) => !g.done_at;
  const byUrgency = (a, b) => ['doing', 'todo'].indexOf(a.status) - ['doing', 'todo'].indexOf(b.status) || (a.due || '9999').localeCompare(b.due || '9999') || (a.created_at || '').localeCompare(b.created_at || '');
  const mineOnly = (t) => !st.mine || t.assignee_id === state.user.id;

  const goalCard = (g) => {
    const c = HEX.test(g.color || '') ? g.color : GOAL_COLORS[0];
    const d = g.due && !g.done_at ? dueInfo(g.due, 'todo') : null;
    return `<li class="goal ${g.done_at ? 'is-done' : ''}" style="--g:${esc(c)}" data-goal="${g.id}">
      <button type="button" class="g-check" data-gact="toggle" aria-label="${g.done_at ? 'Voltar a pôr por cumprir' : 'Marcar como cumprido'}" title="${g.done_at ? 'Voltar a pôr por cumprir' : 'Marcar como cumprido'}">${g.done_at ? ICON.check : ''}</button>
      <button type="button" class="g-main" data-gact="edit">
        <span class="g-title">${esc(g.title)}</span>
        ${g.notes ? `<span class="g-notes">${esc(g.notes)}</span>` : ''}
        <span class="g-meta">${g.done_at ? `<span class="g-when">Cumprido a ${esc(fmtDate(g.done_at))}</span><span class="g-hor">${horOf(g) === 'geral' ? 'Geral' : 'Para breve'}</span>` : d ? `<span class="due due-${d.tone}">${esc(d.label)}</span>` : ''}</span>
      </button>
    </li>`;
  };

  const taskRow = (t, showProject) => {
    const p = st.projects.get(t.project_id); const due = dueInfo(t.due, t.status);
    const who = st.people.find((x) => x.id === t.assignee_id);
    return `<li class="task hub-task s-${t.status}" data-task="${t.id}">
      <button type="button" class="t-status" data-act="cycle" aria-label="Estado: ${STATUS[t.status]}. Mudar">${SICON[t.status]}</button>
      <button type="button" class="t-main" data-act="edit">
        <span class="t-title">${esc(t.title)}</span>
        <span class="t-meta">${showProject && p ? `<span class="hub-proj" style="--pc:${esc(HEX.test(p.accent || '') ? p.accent : 'var(--muted)')}"><i></i>${esc(p.name)}</span>` : ''}${t.status === 'doing' ? '<span class="t-doing">Em curso</span>' : ''}</span>
      </button>
      ${who ? `<span class="avatar sm" title="${esc(who.display_name)}" style="--c:${esc(who.color)}${avImg(who)}">${esc(initials(who.display_name))}</span>` : '<span class="avatar sm empty" title="Sem responsável"></span>'}
      <span class="due due-${due.tone}">${esc(due.label)}</span>
    </li>`;
  };

  function draw() {
    if (st.dead) return;
    const todo = st.goals.filter(open), done = st.goals.filter((g) => !open(g)).sort((a, b) => (b.done_at || '').localeCompare(a.done_at || ''));
    const pct = st.goals.length ? Math.round((done.length / st.goals.length) * 100) : 0;
    const internal = st.central ? st.tasks.filter((t) => t.project_id === st.central.id && mineOnly(t)).sort(byUrgency) : [];
    const inProj = st.tasks.filter((t) => (!st.central || t.project_id !== st.central.id) && mineOnly(t)).sort(byUrgency);
    const late = [...internal, ...inProj].filter((t) => dueInfo(t.due, t.status).tone === 'late').length;
    const nProj = new Set(inProj.map((t) => t.project_id)).size;
    onSummary && onSummary({ goalsOpen: todo.length, goalsDone: done.length, tasksOpen: internal.length + inProj.length });
    root.innerHTML = `<div class="hub">
      <div class="hub-stats">
        <div class="hub-stat"><span class="hub-ring" style="--p:${pct}"><b>${pct}%</b></span><span><strong>${done.length} de ${st.goals.length}</strong><small>objetivos cumpridos</small></span></div>
        ${st.central ? `<div class="hub-stat"><span class="hub-num">${internal.length}</span><span><strong>Tarefas internas</strong><small>por fazer</small></span></div>` : ''}
        <div class="hub-stat"><span class="hub-num">${inProj.length}</span><span><strong>Nos projetos</strong><small>${nProj} ${nProj === 1 ? 'projeto' : 'projetos'}</small></span></div>
        ${late ? `<div class="hub-stat late"><span class="hub-num">${late}</span><span><strong>Atrasadas</strong><small>passaram do prazo</small></span></div>` : ''}
        <div class="seg hub-who" role="tablist" aria-label="De quem são as tarefas">${[[false, 'Todas as tarefas'], [true, 'Só as minhas']].map(([k, v]) => `<button type="button" role="tab" aria-selected="${st.mine === k}" data-mine="${k}">${v}</button>`).join('')}</div>
      </div>
      <div class="hub-cols ${st.central ? '' : 'two'}">
        <section class="hub-col hub-goals" aria-labelledby="hub-g">
          <header class="hub-h"><h2 id="hub-g">Objetivos</h2><span class="muted small">${todo.length} por cumprir</span></header>
          <div class="hub-prog" aria-hidden="true"><i style="width:${pct}%"></i></div>
          ${st.goalsErr ? `<p class="muted small">${esc(st.goalsErr)}</p>` : ''}
          ${Object.entries(HOR).map(([k, [label, ph]]) => { const list = todo.filter((g) => horOf(g) === k); return `<div class="hub-hor hor-${k}">
            <h3 class="hub-sub">${label} <b>${list.length}</b></h3>
            <form class="hub-add" data-gadd="${k}"><input name="t" placeholder="${esc(ph)}" aria-label="${esc(ph)}" autocomplete="off"><button class="btn primary sm" aria-label="Juntar objetivo ${k === 'geral' ? 'geral' : 'para breve'}">${ICON.plus}</button></form>
            ${list.length ? `<ul class="goal-list">${list.map(goalCard).join('')}</ul>` : `<p class="muted small hub-none">${k === 'geral' ? 'Sem objetivos gerais por cumprir: o rumo a longo prazo (ex.: ganhar um concurso, ter 5 clientes fixos).' : 'Sem objetivos para breve: o que querem cumprir nas próximas semanas.'}</p>`}
          </div>`; }).join('')}
          <button type="button" class="hub-sub hub-toggle" data-showdone aria-expanded="${st.showDone}">Cumpridos <b>${done.length}</b>${ICON.chev}</button>
          ${st.showDone ? (done.length ? `<ul class="goal-list done">${done.map(goalCard).join('')}</ul>` : '<p class="muted small">Ainda nenhum. Quando cumprirem um, carreguem no círculo.</p>') : ''}
        </section>
        ${st.central ? `<section class="hub-col hub-tcol" aria-labelledby="hub-ti">
          <header class="hub-h"><h2 id="hub-ti">Tarefas internas</h2><a class="small" href="#/c/${comm.id}/central/tarefas">Abrir</a></header>
          <p class="muted small hub-hint">Da Central de Produção: o que não pertence a um projeto.</p>
          <form class="hub-add" data-tadd><input name="t" placeholder="Nova tarefa interna…" aria-label="Nova tarefa interna" autocomplete="off"><button class="btn primary sm" aria-label="Juntar tarefa">${ICON.plus}</button><button type="button" class="btn ghost sm" data-tmore title="Com prazo e pessoa">Detalhes…</button></form>
          ${internal.length ? `<ul class="task-list hub-list">${internal.map((t) => taskRow(t, false)).join('')}</ul>` : `<p class="empty-note sm">${st.mine ? 'Não tens tarefas internas por fazer.' : 'Sem tarefas internas por fazer.'}</p>`}
        </section>` : ''}
        <section class="hub-col hub-tcol" aria-labelledby="hub-tp">
          <header class="hub-h"><h2 id="hub-tp">Tarefas nos projetos</h2><a class="small" href="#/c/${comm.id}/tarefas">Ver todas</a></header>
          <p class="muted small hub-hint">Tudo o que falta fazer nos projetos da ${esc(comm.name)}, do mais urgente para o menos.</p>
          ${inProj.length ? `<ul class="task-list hub-list">${inProj.map((t) => taskRow(t, true)).join('')}</ul>` : `<p class="empty-note sm">${st.mine ? 'Não tens tarefas por fazer nos projetos.' : 'Não há tarefas por fazer nos projetos.'}</p>`}
        </section>
      </div>
    </div>`;
  }

  // ---- objetivos ----
  async function addGoal(title, horizon = 'breve') {
    const color = GOAL_COLORS[st.goals.length % GOAL_COLORS.length];
    const position = st.goals.reduce((a, g) => Math.max(a, g.position || 0), 0) + 1;
    const { data, error } = await sb.from('community_goals').insert({ community_id: comm.id, title, color, position, horizon }).select().single();
    if (error) return toast(error.message);
    if (!st.goals.some((g) => g.id === data.id)) st.goals.push({ horizon, ...data });
    draw(); root.querySelector(`[data-gadd="${horizon}"] input`)?.focus();
  }
  async function toggleGoal(g) {
    const prev = g.done_at; g.done_at = prev ? null : new Date().toISOString(); draw();
    const { error } = await sb.from('community_goals').update({ done_at: g.done_at }).eq('id', g.id);
    if (error) { g.done_at = prev; draw(); return toast(error.message); }
    if (g.done_at) toast('Objetivo cumprido!');
  }
  function editGoal(g) {
    const cur = HEX.test(g.color || '') ? g.color.toLowerCase() : GOAL_COLORS[0];
    const m = modal(`<h2>Objetivo</h2>
      <form class="stack">
        <div class="field"><label for="gt">Objetivo</label><input id="gt" name="title" value="${esc(g.title)}" required></div>
        <div class="field"><label for="gn">Notas</label><textarea id="gn" name="notes" rows="3" placeholder="Como sabemos que está cumprido, passos, ideias…">${esc(g.notes || '')}</textarea></div>
        <div class="grid2">
          <div class="field"><label for="gd">Prazo</label><input id="gd" name="due" type="date" value="${esc(g.due || '')}"></div>
          <div class="field"><label for="gs">Estado</label><select id="gs" name="state"><option value="todo" ${g.done_at ? '' : 'selected'}>Por cumprir</option><option value="done" ${g.done_at ? 'selected' : ''}>Cumprido</option></select></div>
          <div class="field"><label for="gh">Tipo</label><select id="gh" name="horizon"><option value="breve" ${horOf(g) === 'breve' ? 'selected' : ''}>Para breve</option><option value="geral" ${horOf(g) === 'geral' ? 'selected' : ''}>Geral</option></select></div>
        </div>
        <div class="field"><span class="label">Cor</span><div class="look-sw">${GOAL_COLORS.map((c) => `<label class="look-c ${c === cur ? 'on' : ''}" style="--c:${c}"><input type="radio" name="color" value="${c}" ${c === cur ? 'checked' : ''} class="vh">&nbsp;</label>`).join('')}</div></div>
        <div class="row between">
          <button type="button" class="btn ghost danger-text" data-del>${ICON.trash} Apagar</button>
          <div class="row"><button type="button" class="btn ghost" data-close>Cancelar</button><button class="btn primary">Guardar</button></div>
        </div>
      </form>`);
    m.el.querySelectorAll('input[name=color]').forEach((r) => r.addEventListener('change', () => m.el.querySelectorAll('.look-c').forEach((l) => l.classList.toggle('on', l.contains(r) && r.checked))));
    m.el.querySelector('form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const f = Object.fromEntries(new FormData(e.target));
      const patch = { title: f.title.trim() || g.title, notes: f.notes || '', due: f.due || null, color: f.color || cur, horizon: f.horizon === 'geral' ? 'geral' : 'breve', done_at: f.state === 'done' ? g.done_at || new Date().toISOString() : null };
      const { data, error } = await sb.from('community_goals').update(patch).eq('id', g.id).select().single();
      if (error) return toast(error.message);
      Object.assign(g, data); m.close(); draw();
    });
    m.el.querySelector('[data-del]').addEventListener('click', async () => {
      m.close();
      if (!(await confirmBox(`Apagar o objetivo "${g.title}"?`, 'Apagar'))) return;
      const { error } = await sb.from('community_goals').delete().eq('id', g.id);
      if (error) return toast(error.message);
      st.goals = st.goals.filter((x) => x.id !== g.id); draw();
    });
  }

  // ---- tarefas ----
  async function addInternal(title) {
    if (!st.central) return;
    const { data, error } = await sb.from('tasks').insert({ project_id: st.central.id, title }).select().single();
    if (error) return toast(error.message);
    if (!st.tasks.some((t) => t.id === data.id)) st.tasks.push(data);
    draw(); root.querySelector('[data-tadd] input')?.focus();
  }
  async function cycle(t, to) {
    const prev = t.status;
    t.status = to || NEXT[t.status];
    t.done_at = t.status === 'done' ? new Date().toISOString() : null;
    if (t.status === 'done') st.tasks = st.tasks.filter((x) => x.id !== t.id);
    draw();
    const { error } = await sb.from('tasks').update({ status: t.status }).eq('id', t.id);
    if (error) { t.status = prev; if (!st.tasks.includes(t)) st.tasks.push(t); draw(); return toast(error.message); }
    if (t.status === 'done') toast('Feita!');
  }

  root.addEventListener('submit', (e) => {
    const f = e.target.closest('form'); if (!f) return;
    e.preventDefault();
    const v = String(f.querySelector('input')?.value || '').trim(); if (!v) return;
    if (f.matches('[data-gadd]')) addGoal(v, f.dataset.gadd === 'geral' ? 'geral' : 'breve');
    else if (f.matches('[data-tadd]')) addInternal(v);
  });
  root.addEventListener('click', (e) => {
    const gb = e.target.closest('[data-gact]');
    if (gb) { const g = st.goals.find((x) => x.id === gb.closest('[data-goal]')?.dataset.goal); if (!g) return; return gb.dataset.gact === 'toggle' ? toggleGoal(g) : editGoal(g); }
    const tb = e.target.closest('[data-act]');
    if (tb) {
      const t = st.tasks.find((x) => x.id === tb.closest('[data-task]')?.dataset.task); if (!t) return;
      if (tb.dataset.act === 'cycle') return cycle(t);
      return editTask(t, st, () => { if (t.status === 'done') st.tasks = st.tasks.filter((x) => x.id !== t.id); draw(); });
    }
    if (e.target.closest('[data-showdone]')) { st.showDone = !st.showDone; return draw(); }
    const mb = e.target.closest('[data-mine]');
    if (mb) { st.mine = mb.dataset.mine === 'true'; try { localStorage.setItem(prefKey(comm.id), st.mine ? '1' : '0'); } catch { /* nada */ } return draw(); }
    if (e.target.closest('[data-tmore]') && st.central) addTaskModal({ projectId: st.central.id, departments: st.central.departments || [], where: 'Central de Produção' });
  });

  // o resto da equipa a mexer: volta a carregar (sem atropelar quem está a escrever)
  const reload = () => { clearTimeout(ch._t); ch._t = setTimeout(() => { const a = document.activeElement; if (root.contains(a) && a.matches('input')) return; load(); }, 500); };
  const ch = sb.channel('hub-' + comm.id + Math.random().toString(36).slice(2))
    .on('postgres_changes', { event: '*', schema: DB_SCHEMA, table: 'community_goals', filter: `community_id=eq.${comm.id}` }, reload)
    .on('postgres_changes', { event: '*', schema: DB_SCHEMA, table: 'tasks' }, reload)
    .subscribe();
  const onAdded = (e) => { const t = e.detail; if (!st.dead && t && st.projects.has(t.project_id) && !st.tasks.some((x) => x.id === t.id)) { st.tasks.push(t); draw(); } };
  window.addEventListener('portal-task-added', onAdded);
  root.innerHTML = '<p class="muted">A carregar…</p>';
  load();
  return { destroy() { st.dead = true; sb.removeChannel(ch); window.removeEventListener('portal-task-added', onAdded); } };
}

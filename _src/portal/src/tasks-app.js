import './style.css';
import { DB_SCHEMA, sb, state, esc, $, loadProfile, toast, ICON, LOGO, dueInfo, daysUntil, fmtDate, initials, registerSW, STATUS, BASE, pushState, enablePush, disablePush, pushBlockedHelp, isIOS, avImg, taskPeople, isMyTask, whoChips, waitForNetwork, storedSession } from './lib.js';
import { renderAuth } from './auth.js';
import { loadPeople, deptOf, editTask, addTaskModal } from './tasks.js';
import { initCal, calView, calAdd, refreshCal } from './mcal.js';

// PØRTAL Tasks: a app do telemóvel. Cada conta vê as tarefas de todos os projetos a que tem acesso:
// as suas (Para mim), todas (Todas) e a análise projeto a projeto (Projetos).
const app = $('#app');
registerSW();

const NEXT = { todo: 'doing', doing: 'done', done: 'todo' };
const SICON = { todo: ICON.circle, doing: ICON.half, done: ICON.done };
let savedView = 'mine'; try { savedView = localStorage.getItem('portal-tasks-view') || 'mine'; } catch {}
const st = { tasks: [], projects: new Map(), people: [], showDone: false, ch: null, view: ['mine', 'all', 'projects', 'cal'].includes(savedView) ? savedView : 'mine' };

sb.auth.onAuthStateChange((ev) => {
  if (ev === 'PASSWORD_RECOVERY') renderAuth(app, { mobile: true, sub: 'tasks', onDone: boot }).show('newpw');
  if (ev === 'SIGNED_OUT') boot();
});

async function boot() {
  // o browser já sabe que está sem rede (computador a acordar, modo avião): nem tenta, espera pela ligação
  if (!navigator.onLine && storedSession()) { document.body.className = 'mobile is-auth'; waitForNetwork(app, boot, { mobile: true }); return; }
  // a abertura está a demorar (rede lenta a acordar) e há sessão guardada: mostra logo que está a ligar, em vez de uma página vazia
  const slow = setTimeout(() => { if (storedSession() && !app.querySelector('.topbar, .m-app')) { document.body.className = 'mobile is-auth'; waitForNetwork(app, () => {}, { passive: true, mobile: true }); } }, 2500);
  await loadProfile().finally(() => clearTimeout(slow));
  if (!state.user || !state.profile) {
    document.body.className = 'mobile is-auth';
    if (state.offline) { waitForNetwork(app, boot, { mobile: true }); return; }
    renderAuth(app, { mobile: true, sub: 'tasks', onDone: boot }).show('login');
    return;
  }
  document.body.className = 'mobile';
  shell();
  load();
  if (!st.ch) {
    const re = () => { clearTimeout(st.t); st.t = setTimeout(load, 500); };
    st.ch = sb.channel('my-tasks').on('postgres_changes', { event: '*', schema: DB_SCHEMA, table: 'tasks' }, re).on('postgres_changes', { event: '*', schema: DB_SCHEMA, table: 'project_questions' }, re).subscribe();
  }
}
boot();
document.addEventListener('visibilitychange', () => { if (!document.hidden && state.user) load(); });

function shell() {
  const p = state.profile;
  app.innerHTML = `<div class="m-app">
    <header class="m-head"><div class="grain-layer" aria-hidden="true"></div>
      <div class="m-head-in">
        ${LOGO('tasks')}
        <div class="row">
          <button type="button" class="icon-btn light" data-refresh aria-label="Atualizar">${ICON.refresh}</button>
          <button type="button" class="avatar" data-me style="--c:${esc(p.color)}${avImg(p)}" aria-label="Conta">${esc(initials(p.display_name))}</button>
        </div>
      </div>
      <div class="m-sum" data-sum>&nbsp;</div>
    </header>
    <nav class="m-tabs" role="tablist" aria-label="Vistas"><button type="button" role="tab" data-view="mine">Para mim</button><button type="button" role="tab" data-view="all">Todas</button><button type="button" role="tab" data-view="projects">Projetos</button><button type="button" role="tab" data-view="cal">Calendário</button></nav>
    <div data-push></div>
    <main class="m-body" data-body><p class="muted">A carregar…</p></main>
    <button type="button" class="m-fab" data-add aria-label="Adicionar tarefa">${ICON.plus}</button>
  </div>`;
  app.querySelectorAll('[data-view]').forEach((b) => b.addEventListener('click', () => setView(b.dataset.view)));
  app.querySelector('[data-add]').addEventListener('click', (e) => (st.view === 'cal' && !openProj() ? calAdd(e.currentTarget) : addTask()));
  drawPush();
  app.querySelector('[data-refresh]').addEventListener('click', () => { if (st.view === 'cal') refreshCal(); load(); toast('Atualizado.'); });
  app.querySelector('[data-me]').addEventListener('click', async () => {
    const { modal } = await import('./lib.js');
    const m = modal(`<div class="acct-card"><span class="avatar lg" style="--c:${esc(p.color)}${avImg(p)}">${esc(initials(p.display_name))}</span><div><strong>${esc(p.display_name)}</strong><div class="muted small">${esc(p.username ? '@' + p.username : p.email)}</div></div></div>
      <div class="menu-list"><button type="button" data-photo>${ICON.image} Foto de perfil</button><button type="button" data-pushtog>${ICON.bell || '🔔'} <span data-pushlbl>Avisos de novas tarefas…</span></button><button type="button" data-pushtest hidden>${ICON.bell || '🔔'} Enviar um aviso de teste</button><a href="${BASE}">${ICON.board} Abrir o Studio</a><button type="button" data-out>${ICON.logout} Sair</button></div>
      <div class="row end"><button class="btn ghost" data-close>Fechar</button></div>`);
    m.el.querySelector('[data-photo]').addEventListener('click', async () => { m.close(); (await import('./avatar.js')).avatarModal(() => { shell(); load(); }); });
    m.el.querySelector('[data-out]').addEventListener('click', async () => { m.close(); await disablePush().catch(() => {}); await sb.auth.signOut(); });
    const lbl = m.el.querySelector('[data-pushlbl]'); const ps = await pushState();
    lbl.textContent = ps === 'on' ? 'Desligar avisos de novas tarefas' : 'Ligar avisos de novas tarefas';
    // aviso de teste: os avisos normais não vão para quem cria a tarefa, por isso isto é a forma de testar o próprio telemóvel
    const tb = m.el.querySelector('[data-pushtest]'); tb.hidden = ps !== 'on';
    tb.addEventListener('click', async () => {
      tb.disabled = true; const { data, error } = await sb.rpc('send_test_push');
      m.close();
      if (error) return toast('Não foi possível pedir o aviso: ' + error.message);
      toast(data ? 'Pedido enviado: o aviso deve chegar a este telemóvel dentro de segundos.' : 'Este telemóvel ainda não tem os avisos ligados.');
    });
    m.el.querySelector('[data-pushtog]').addEventListener('click', async () => {
      lbl.textContent = 'A ligar…';
      try { if ((await pushState()) === 'on') { await disablePush(); toast('Avisos desligados neste telemóvel.'); } else { await enablePush(); toast('Avisos ligados. Vais ser avisado quando alguém adicionar uma tarefa nos teus projetos.'); } } catch (err) { m.close(); drawPush(err.html || esc(err.message || '')); window.scrollTo(0, 0); return; }
      m.close(); drawPush();
    });
  });
}

// cartão no topo para ligar os avisos (só aparece enquanto não estão ligados)
async function drawPush(problem = '') {
  const el = app.querySelector('[data-push]'); if (!el) return;
  const ps = await pushState();
  let dismissed = false; try { dismissed = localStorage.getItem('bg-push-hide') === '1'; } catch {}
  if (ps === 'on' || ps === 'unsupported' || (dismissed && !problem)) { el.innerHTML = ''; return; }
  const text = problem || (ps === 'install' ? 'No iPhone, primeiro adiciona esta app ao ecrã principal: <b>Partilhar → Adicionar ao ecrã principal</b>. Depois abre-a pelo ícone e liga os avisos aqui.' : ps === 'denied' ? pushBlockedHelp() : 'Recebe um aviso no telemóvel sempre que alguém adiciona uma tarefa num projeto teu.');
  el.innerHTML = `<div class="m-push ${problem ? 'has-problem' : ''}"><span class="m-push-ic">${ICON.bell || '🔔'}</span><div><b>Avisos de novas tarefas</b><p>${text}</p>
    <div class="row">${ps === 'off' || ps === 'denied' ? `<button type="button" class="btn primary sm" data-pon>${problem || ps === 'denied' ? 'Tentar outra vez' : 'Ligar avisos'}</button>` : ''}<button type="button" class="link-btn" data-phide>Agora não</button></div></div></div>`;
  el.querySelector('[data-pon]')?.addEventListener('click', async (e) => {
    const b = e.currentTarget; b.disabled = true; b.textContent = 'A ligar…';
    try { await enablePush(); toast('Avisos ligados.'); drawPush(); } catch (err) { drawPush(err.html || esc(err.message || 'Não foi possível ligar os avisos.')); }
  });
  el.querySelector('[data-phide]').addEventListener('click', () => { try { localStorage.setItem('bg-push-hide', '1'); } catch {} drawPush(); });
}

async function load() {
  const [{ data: tasks, error }, { data: projects }, people, { data: qs }] = await Promise.all([
    sb.from('tasks').select('*'),
    sb.from('projects').select('id, name, departments, is_central, community_id, kind, accent, updated_at, created_by').is('deleted_at', null),
    loadPeople(),
    sb.from('project_questions').select('id, project_id, text, department, created_at').eq('owner_id', state.user.id).is('resolved_at', null).order('created_at', { ascending: false }),
  ]);
  if (error) return toast(error.message);
  const qBefore = new Set((st.qs || []).map((q) => q.id));
  if (st.loaded) (qs || []).filter((q) => !qBefore.has(q.id)).forEach((q) => toast(`Nova questão: ${q.text}`));
  st.qs = qs || [];
  st.projects = new Map((projects || []).map((p) => [p.id, p]));
  const live = (tasks || []).filter((t) => st.projects.has(t.project_id));
  const before = new Set(st.tasks.map((t) => t.id));
  if (st.loaded) live.filter((t) => !before.has(t.id) && t.status !== 'done' && t.created_by !== state.user.id).forEach((t) => toast(`Nova tarefa · ${pname(st.projects.get(t.project_id))}: ${t.title}`));
  st.loaded = true;
  st.tasks = live; st.people = people;
  draw();
}

const pname = (p) => (p?.is_central ? 'Central de Produção' : p?.name || '');
const mine = () => st.tasks.filter((t) => isMyTask(t));

function group(t) {
  if (!t.due) return 'none';
  const n = daysUntil(t.due);
  if (n < 0) return 'late'; if (n === 0) return 'today'; if (n <= 7) return 'week'; return 'later';
}
const GROUPS = [['late', 'Atrasadas'], ['today', 'Hoje'], ['week', 'Próximos 7 dias'], ['later', 'Mais tarde'], ['none', 'Sem prazo']];
const byDue = (a, b) => (a.due || '9999').localeCompare(b.due || '9999') || (a.created_at || '').localeCompare(b.created_at || '');

function card(t, { showProj = true } = {}) {
  const p = st.projects.get(t.project_id);
  const dept = deptOf(p, t.department);
  const due = dueInfo(t.due, t.status);
  const others = !t.for_all && taskPeople(t).length === 1 && taskPeople(t)[0] === state.user.id ? '' : whoChips(t, st.people);
  return `<li class="m-task s-${t.status}" data-task="${t.id}" ${dept ? `style="--dept:${esc(dept.color)}"` : ''}>
    <button type="button" class="t-status" data-act="cycle" aria-label="Estado: ${STATUS[t.status]}. Mudar">${SICON[t.status]}</button>
    <button type="button" class="m-main" data-act="edit">
      <span class="t-title">${esc(t.title)}</span>
      <span class="t-meta">${showProj ? `<span class="t-proj">${esc(pname(p))}</span>` : ''}${dept ? `<span class="t-dept"><i></i>${esc(dept.name)}</span>` : ''}${others ? `<span class="t-who">${others}</span>` : !taskPeople(t).length && !t.for_all && !showProj ? '<span class="t-who muted">sem pessoa</span>' : ''}</span>
    </button>
    <span class="due due-${t.status === 'done' ? 'none' : due.tone}">${esc(t.status === 'done' ? (t.done_at ? fmtDate(t.done_at) : 'Feita') : due.label)}</span>
  </li>`;
}

// vista atual: 'mine' | 'all' | 'projects'; projeto aberto vem do endereço (#p=<id>)
const openProj = () => (location.hash.match(/p=([0-9a-f-]{36})/) || [])[1] || null;
window.addEventListener('hashchange', () => { if (st.loaded) draw(); });

function stats(list) {
  const open = list.filter((t) => t.status !== 'done');
  return { total: list.length, open: open.length, doing: list.filter((t) => t.status === 'doing').length, done: list.length - open.length,
    late: open.filter((t) => group(t) === 'late').length, noOne: open.filter((t) => !t.for_all && !taskPeople(t).length).length,
    pct: list.length ? Math.round(((list.length - open.length) / list.length) * 100) : 0 };
}

function draw() {
  const pid = openProj();
  const my = mine(); const myOpen = my.filter((t) => t.status !== 'done');
  const late = myOpen.filter((t) => group(t) === 'late').length; const nq = st.qs?.length || 0;
  const allOpen = st.tasks.filter((t) => t.status !== 'done').length;
  $('[data-sum]').innerHTML = `<strong>${myOpen.length}</strong> para ti${late ? ` · <span class="late-txt">${late} ${late === 1 ? 'atrasada' : 'atrasadas'}</span>` : ''} · ${allOpen} ${allOpen === 1 ? 'aberta' : 'abertas'} em ${st.projects.size} ${st.projects.size === 1 ? 'projeto' : 'projetos'}${nq ? ` · ${nq} para decidir` : ''}`;
  app.querySelectorAll('[data-view]').forEach((b) => b.setAttribute('aria-selected', String(!pid && b.dataset.view === st.view)));
  const body = $('[data-body]');
  app.querySelector('[data-add]')?.setAttribute('aria-label', 'Adicionar tarefa');
  if (pid && st.projects.has(pid)) body.innerHTML = projectHtml(st.projects.get(pid));
  else if (st.view === 'cal') { calView(body); app.querySelector('[data-add]')?.setAttribute('aria-label', 'Juntar evento ou tarefa'); return; }
  else if (st.view === 'all') body.innerHTML = allHtml();
  else if (st.view === 'projects') body.innerHTML = projectsHtml();
  else body.innerHTML = mineHtml();
  bindBody(body);
}

const doneBlock = (done, opts) => (done.length ? `<div class="done-block"><button type="button" class="link-btn" data-toggle aria-expanded="${st.showDone}">${st.showDone ? 'Esconder' : 'Ver'} as tarefas feitas (${done.length})</button>${st.showDone ? `<ul class="m-done">${done.sort((a, b) => (b.done_at || '').localeCompare(a.done_at || '')).map((t) => card(t, opts)).join('')}</ul>` : ''}</div>` : '');

function mineHtml() {
  const list = mine(); const open = list.filter((t) => t.status !== 'done').sort(byDue); const done = list.filter((t) => t.status === 'done');
  const qHtml = st.qs?.length ? `<section class="m-group m-qs"><h2>Para decidir <span>${st.qs.length}</span></h2><ul>${st.qs.map((q) => { const p = st.projects.get(q.project_id); const dept = deptOf(p, q.department); return `<li class="m-task m-q" data-q="${q.id}" ${dept ? `style="--dept:${esc(dept.color)}"` : ''}><span class="t-status q-ic" aria-hidden="true">?</span><button type="button" class="m-main" data-qopen="${q.id}"><span class="t-title">${esc(q.text)}</span><span class="t-meta"><span class="t-proj">${esc(pname(p))}</span>${dept ? `<span class="t-dept"><i></i>${esc(dept.name)}</span>` : ''}</span></button></li>`; }).join('')}</ul></section>` : '';
  return qHtml + (open.length ? GROUPS.map(([k, label]) => {
    const g = open.filter((t) => group(t) === k);
    return g.length ? `<section class="m-group"><h2>${label} <span>${g.length}</span></h2><ul>${g.map((t) => card(t)).join('')}</ul></section>` : '';
  }).join('') : '<p class="empty-note">Não tens tarefas abertas atribuídas a ti. Vê as <button type="button" class="link-btn" data-goview="all">tarefas de todos os projetos</button>.</p>') + doneBlock(done);
}

function projList() {
  return [...st.projects.values()].filter((p) => p.kind !== 'album').map((p) => ({ p, list: st.tasks.filter((t) => t.project_id === p.id) }))
    .sort((a, b) => stats(b.list).open - stats(a.list).open || (b.p.updated_at || '').localeCompare(a.p.updated_at || ''));
}

function allHtml() {
  const rows = projList().filter((x) => x.list.some((t) => t.status !== 'done'));
  if (!rows.length) return '<p class="empty-note">Não há tarefas abertas em nenhum projeto.</p>';
  return rows.map(({ p, list }) => {
    const open = list.filter((t) => t.status !== 'done').sort(byDue);
    return `<section class="m-group"><h2><button type="button" class="m-plink" data-proj="${p.id}">${esc(pname(p))} ${ICON.chev}</button> <span>${open.length}</span></h2><ul>${open.map((t) => card(t, { showProj: false })).join('')}</ul></section>`;
  }).join('');
}

const bar = (s) => `<div class="m-bar" role="img" aria-label="${s.pct}% feitas"><i class="b-done" style="width:${s.total ? (s.done / s.total) * 100 : 0}%"></i><i class="b-doing" style="width:${s.total ? (s.doing / s.total) * 100 : 0}%"></i></div>`;

function projectsHtml() {
  const rows = projList();
  if (!rows.length) return '<p class="empty-note">Ainda não tens acesso a nenhum projeto.</p>';
  return `<ul class="m-projs">${rows.map(({ p, list }) => { const s = stats(list); return `<li><button type="button" class="m-proj" data-proj="${p.id}" ${p.accent ? `style="--pa:${esc(p.accent)}"` : ''}>
      <span class="m-proj-top"><b>${esc(pname(p))}</b><span class="muted">${s.total ? `${s.pct}%` : 'sem tarefas'}</span></span>
      ${s.total ? bar(s) : ''}
      <span class="m-proj-nums">${s.open} ${s.open === 1 ? 'aberta' : 'abertas'}${s.doing ? ` · ${s.doing} em curso` : ''}${s.late ? ` · <span class="late-txt">${s.late} ${s.late === 1 ? 'atrasada' : 'atrasadas'}</span>` : ''}${s.noOne ? ` · ${s.noOne} sem pessoa` : ''} · ${s.done} ${s.done === 1 ? 'feita' : 'feitas'}</span>
    </button></li>`; }).join('')}</ul>`;
}

function projectHtml(p) {
  const list = st.tasks.filter((t) => t.project_id === p.id); const s = stats(list);
  const open = list.filter((t) => t.status !== 'done').sort(byDue); const done = list.filter((t) => t.status === 'done');
  const per = new Map(); list.forEach((t) => { const ks = t.for_all ? ['__all'] : taskPeople(t).length ? taskPeople(t) : ['']; ks.forEach((k) => { const r = per.get(k) || { open: 0, done: 0 }; t.status === 'done' ? r.done++ : r.open++; per.set(k, r); }); });
  const people = [...per.entries()].sort((a, b) => b[1].open - a[1].open).map(([id, r]) => { const who = st.people.find((x) => x.id === id);
    return `<li><span class="avatar xs" style="--c:${esc(who?.color || '#999')}${avImg(who)}">${esc(who ? initials(who.display_name) : id === '__all' ? '∀' : '–')}</span><span class="m-pp-n">${esc(who?.display_name || (id === '__all' ? 'Toda a equipa' : 'Sem pessoa'))}</span><span class="m-pp-b"><i style="width:${((r.done) / (r.open + r.done)) * 100}%"></i></span><span class="muted small">${r.open} / ${r.open + r.done}</span></li>`; }).join('');
  const cols = [['doing', 'Em curso'], ['todo', 'Por fazer']];
  return `<div class="m-pd">
    <button type="button" class="link-btn m-back" data-back>${ICON.back} Projetos</button>
    <h1 class="m-pd-h">${esc(pname(p))}</h1>
    <div class="m-kpis"><div><b>${s.open}</b><span>abertas</span></div><div><b>${s.doing}</b><span>em curso</span></div><div><b class="${s.late ? 'late-txt' : ''}">${s.late}</b><span>atrasadas</span></div><div><b>${s.pct}%</b><span>feitas</span></div></div>
    ${s.total ? bar(s) : ''}
    ${per.size ? `<section class="m-group"><h2>Por pessoa</h2><ul class="m-pp">${people}</ul></section>` : ''}
    ${cols.map(([k, label]) => { const g = open.filter((t) => t.status === k); return g.length ? `<section class="m-group"><h2>${label} <span>${g.length}</span></h2><ul>${g.map((t) => card(t, { showProj: false })).join('')}</ul></section>` : ''; }).join('')}
    ${!open.length ? '<p class="empty-note">Nenhuma tarefa aberta neste projeto.</p>' : ''}
    ${doneBlock(done, { showProj: false })}
    <p class="small muted m-open-studio"><a href="${BASE}#/p/${p.id}">Abrir o projeto no Studio</a></p>
  </div>`;
}

function bindBody(body) {
  body.querySelector('[data-toggle]')?.addEventListener('click', () => { st.showDone = !st.showDone; draw(); });
  body.querySelectorAll('[data-proj]').forEach((b) => b.addEventListener('click', () => { location.hash = 'p=' + b.dataset.proj; window.scrollTo(0, 0); }));
  body.querySelector('[data-back]')?.addEventListener('click', () => { st.view = 'projects'; history.pushState(null, '', location.pathname); draw(); });
  body.querySelectorAll('[data-goview]').forEach((b) => b.addEventListener('click', () => setView(b.dataset.goview)));
  body.querySelectorAll('[data-qopen]').forEach((b) => b.addEventListener('click', async () => {
    const q = st.qs.find((x) => x.id === b.dataset.qopen); const p = st.projects.get(q.project_id);
    const { modal } = await import('./lib.js');
    const m = modal(`<h2>${esc(q.text)}</h2><p class="muted small">${esc(p?.name || '')}</p><form class="stack"><div class="field"><label for="qa">Resposta ou decisão</label><textarea id="qa" rows="3" placeholder="O que ficou decidido (opcional)"></textarea></div><div class="row end"><button type="button" class="btn ghost" data-close>Fechar</button><button class="btn primary">Marcar como decidida</button></div></form>`);
    m.el.querySelector('form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const { error } = await sb.from('project_questions').update({ answer: m.el.querySelector('#qa').value.trim() || null, resolved_at: new Date().toISOString() }).eq('id', q.id);
      if (error) return toast(error.message);
      m.close(); st.qs = st.qs.filter((x) => x.id !== q.id); draw(); toast('Decidida.');
    });
  }));
}

function setView(v, { fromBack = false } = {}) {
  const prev = st.view;
  st.view = v; try { localStorage.setItem('portal-tasks-view', v); } catch {}
  // cada mudança de separador fica no histórico: o "voltar" do telemóvel volta ao separador anterior em vez de sair da app
  if (!fromBack && (prev !== v || openProj())) history.pushState({ mview: v }, '', location.pathname);
  draw(); window.scrollTo(0, 0);
}
// "voltar" do telemóvel: volta ao separador guardado nessa entrada do histórico (as janelas abertas fecham primeiro, em lib.js)
if (!history.state?.mview) { try { history.replaceState({ ...(history.state || {}), mview: st.view }, '', location.href); } catch { /* nada */ } }
window.addEventListener('popstate', (e) => { const v = e.state?.mview; if (v && v !== st.view && !openProj()) setView(v, { fromBack: true }); });

async function addTask({ due = null, projectId = null } = {}) {
  const pid = projectId || openProj();
  const projects = [...st.projects.values()].filter((p) => p.kind !== 'album').sort((a, b) => (pid ? (b.id === pid) - (a.id === pid) : 0) || (b.updated_at || '').localeCompare(a.updated_at || '')).map((p) => ({ ...p, name: pname(p) }));
  if (!projects.length) return toast('Ainda não tens nenhum projeto.');
  await addTaskModal({ projects, due });
}
window.addEventListener('portal-task-added', (e) => { if (e.detail && !st.tasks.some((t) => t.id === e.detail.id)) st.tasks.push(e.detail); draw(); });

app.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const t = st.tasks.find((x) => x.id === b.closest('[data-task]')?.dataset.task); if (!t) return;
  if (b.dataset.act === 'cycle') {
    const prev = t.status; t.status = NEXT[t.status]; if (t.status === 'done') t.done_at = new Date().toISOString();
    if (navigator.vibrate) navigator.vibrate(12);
    draw();
    const { error } = await sb.from('tasks').update({ status: t.status }).eq('id', t.id);
    if (error) { t.status = prev; draw(); toast(error.message); }
  } else if (b.dataset.act === 'edit') {
    editTask(t, st, () => draw());
  }
});

// separador Calendário (mcal.js)
initCal({ st, card, pname, redraw: () => { if (st.loaded) draw(); }, addTask });

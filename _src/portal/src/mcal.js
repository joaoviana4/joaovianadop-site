// Calendário no telemóvel (app de tarefas, separador "Calendário").
// Junta num só sítio, por projeto: os calendários do Studio (ex.: Disponibilidades, Mapa de rodagens — boards.data.events),
// os prazos das tarefas e os dias de rodagem (das folhas de serviço). Vista "Mês" (grelha + o dia escolhido) ou
// "Agenda" (lista dos próximos dias). O "+" junta um evento a um calendário ou uma tarefa com prazo nesse dia.
// As gravações dos calendários juntam-se com as de outras pessoas (collab.js), tal como no computador.
// Disponibilidades da equipa (avail.js): podem aparecer no calendário (botão "Disponibilidades"), marcam-se no "+" ou
// em "Indisponível", e ao juntar ou abrir um evento aparece quem está disponível nessas datas.
import { sb, esc, ICON, toast, undoToast, sidePanel, popover, growArea, todayISO, BASE, state } from './lib.js';
import { collabDoc } from './collab.js';
import { availBoard, colorTeam, freeHtml, isEpoca, epocaRange } from './avail.js';

const COLORS = ['#2B7FFF', '#E5484D', '#E3B341', '#2FB67C', '#9B6CFF', '#F08A24', '#E05FA8', '#8A8A99'];
const SHOOT = '#F08A24';
const MONTHS = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const WD = ['seg', 'ter', 'qua', 'qui', 'sex', 'sáb', 'dom'];
const WDL = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const dt = (s) => new Date(s + 'T12:00:00');
const add = (s, n) => { const d = dt(s); d.setDate(d.getDate() + n); return iso(d); };
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : 'e' + Math.random().toString(36).slice(2, 12));
const short = (s) => { const d = dt(s); return `${d.getDate()} ${MONTHS[d.getMonth()].slice(0, 3)}`; };
const range = (a, b) => (b && b > a ? (a.slice(0, 7) === b.slice(0, 7) ? `${+a.slice(8)}–${short(b)}` : `${short(a)} – ${short(b)}`) : '');
const dayTitle = (s) => { const d = dt(s); const t = todayISO(); const rel = s === t ? 'Hoje · ' : s === add(t, 1) ? 'Amanhã · ' : s === add(t, -1) ? 'Ontem · ' : ''; return `${rel}${WDL[d.getDay()]}, ${d.getDate()} de ${MONTHS[d.getMonth()]}`; };

// estado da vista (lembra-se do modo, do projeto e do que está escondido)
const saved = (() => { try { return JSON.parse(localStorage.getItem('portal-mcal') || '{}'); } catch { return {}; } })();
const cs = { month: todayISO().slice(0, 7), day: todayISO(), mode: saved.mode === 'agenda' ? 'agenda' : 'month', proj: saved.proj || 'all', hide: new Set(saved.hide || []), avOn: new Set(saved.avOn || []), cals: [], shoots: [], avs: new Map(), team: new Map(), edit: new Map(), docs: new Map(), loaded: false, loading: null };
const keep = () => { try { localStorage.setItem('portal-mcal', JSON.stringify({ mode: cs.mode, proj: cs.proj, hide: [...cs.hide], avOn: [...cs.avOn] })); } catch { /* nada */ } };

let env = null; // { st, card, pname, redraw, addTask }
export function initCal(e) { env = e; }
const isCal = () => env?.st.view === 'cal';
const redraw = () => { if (isCal()) env.redraw(); };

async function loadCal() {
  const [{ data: cals, error }, { data: sheets }, { data: avs }, { data: mem }] = await Promise.all([
    sb.from('boards').select('id, project_id, title, data, updated_at, position').eq('kind', 'calendar').order('position'),
    sb.from('boards').select('id, project_id, data').eq('kind', 'callsheet'),
    sb.from('boards').select('id, project_id, title, data, updated_at, created_at').eq('kind', 'avail').order('created_at'),
    sb.from('project_members').select('project_id, user_id'),
  ]);
  if (error) { toast('Não foi possível abrir os calendários: ' + error.message); return; }
  cs.docs.forEach((d) => d.destroy()); cs.docs.clear();
  cs.cals = (cals || []).filter((c) => env.st.projects.has(c.project_id)).map((c) => ({ ...c, data: { ...(c.data || {}), events: Array.isArray(c.data?.events) ? c.data.events : [] } }));
  cs.shoots = [];
  (sheets || []).forEach((b) => (b.data?.sheets || (b.data?.rows ? [b.data] : [])).forEach((sh, i) => { if (sh.date) cs.shoots.push({ id: `${b.id}:${i}`, project_id: b.project_id, board: b.id, day: sh.day || String(i + 1), date: sh.date, place: sh.place || '' }); }));
  // disponibilidades (uma por projeto) e a equipa de cada projeto, com as mesmas cores do computador
  cs.avs = new Map(); (avs || []).forEach((b) => { if (env.st.projects.has(b.project_id) && !cs.avs.has(b.project_id)) cs.avs.set(b.project_id, { ...b, data: { ...(b.data || {}), events: Array.isArray(b.data?.events) ? b.data.events : [] } }); });
  cs.team = new Map(); [...env.st.projects.values()].forEach((p) => { const ids = [...(mem || []).filter((m) => m.project_id === p.id).map((m) => m.user_id), p.created_by]; const t = colorTeam(env.st.people, ids); if (t.length > 1 || cs.avs.has(p.id)) cs.team.set(p.id, t); });
  // quem pode juntar eventos (as regras da base de dados decidem; aqui só para não mostrar botões que não funcionam)
  const pids = [...new Set([...cs.cals.map((c) => c.project_id), ...cs.team.keys()])];
  const res = await Promise.all(pids.map((p) => sb.rpc('can_edit_project', { p }).then((r) => r.data === true, () => false)));
  cs.edit = new Map(pids.map((p, i) => [p, res[i]]));
  cs.loaded = true;
}
const doc = (cal) => {
  if (!cs.docs.has(cal.id)) cs.docs.set(cal.id, collabDoc({ id: cal.id, at: cal.updated_at || null, get: () => cal.data, redraw, root: document.body }));
  return cs.docs.get(cal.id);
};
export function refreshCal() { cs.loaded = false; cs.loading = null; redraw(); }

// ---------- o que há em cada dia ----------
const inProj = (pid) => cs.proj === 'all' || cs.proj === pid;
const visibleCals = () => cs.cals.filter((c) => inProj(c.project_id) && !cs.hide.has('c:' + c.id));
function itemsBetween(from, to) {
  const by = new Map(); const put = (d, x) => { if (d < from || d > to) return; if (!by.has(d)) by.set(d, []); by.get(d).push(x); };
  visibleCals().forEach((cal) => cal.data.events.forEach((ev) => {
    if (isEpoca(ev)) return; // épocas (eventos longos) aparecem no topo, não nos dias
    const end = ev.end && ev.end > ev.start ? ev.end : ev.start; if (!ev.start || end < from || ev.start > to) return;
    for (let d = ev.start > from ? ev.start : from; d <= end && d <= to; d = add(d, 1)) put(d, { k: 'event', ev, cal, color: ev.color || COLORS[0], first: d === ev.start });
  }));
  if (!cs.hide.has('tasks')) env.st.tasks.forEach((t) => { if (t.due && inProj(t.project_id)) put(t.due, { k: 'task', t, color: t.status === 'done' ? null : 'var(--text)' }); });
  if (!cs.hide.has('shoot')) cs.shoots.forEach((s) => { if (inProj(s.project_id)) put(s.date, { k: 'shoot', s, color: SHOOT }); });
  cs.avs.forEach((b, pid) => { if (!inProj(pid) || !cs.avOn.has('a:' + pid)) return; const team = cs.team.get(pid) || [];
    b.data.events.forEach((ev) => { const m = team.find((x) => x.id === (ev.who || [])[0]); if (!m) return; const end = ev.end && ev.end > ev.start ? ev.end : ev.start; if (!ev.start || end < from || ev.start > to) return;
      for (let d = ev.start > from ? ev.start : from; d <= end && d <= to; d = add(d, 1)) put(d, { k: 'avail', ev, cal: b, m, color: m.color }); }); });
  const order = { shoot: 0, event: 1, avail: 2, task: 3 };
  by.forEach((list) => list.sort((a, b) => order[a.k] - order[b.k] || (a.k === 'task' ? (a.t.status === 'done') - (b.t.status === 'done') : 0)));
  return by;
}

// ---------- desenho ----------
function chipsHtml() {
  const projIds = new Set([...cs.cals.map((c) => c.project_id), ...cs.shoots.map((s) => s.project_id), ...env.st.tasks.filter((t) => t.due).map((t) => t.project_id)]);
  const projs = [...projIds].map((id) => env.st.projects.get(id)).filter(Boolean).sort((a, b) => (b.updated_at || '').localeCompare(a.updated_at || ''));
  if (cs.proj !== 'all' && !projIds.has(cs.proj)) cs.proj = 'all';
  const pRow = projs.length > 1 ? `<div class="mc-chips" role="group" aria-label="Projeto"><button type="button" class="mc-chip ${cs.proj === 'all' ? 'on' : ''}" data-mproj="all">Todos os projetos</button>${projs.map((p) => `<button type="button" class="mc-chip ${cs.proj === p.id ? 'on' : ''}" data-mproj="${p.id}">${esc(env.pname(p))}</button>`).join('')}</div>` : '';
  const cals = cs.cals.filter((c) => inProj(c.project_id));
  const many = new Set(cals.map((c) => c.project_id)).size > 1;
  const src = [...cals.map((c) => ({ k: 'c:' + c.id, label: c.title + (many ? ` · ${env.pname(env.st.projects.get(c.project_id))}` : ''), dot: `<i class="mc-sq" style="--c:${esc(calColor(c))}"></i>` })),
    ...[...cs.avs.keys()].filter((pid) => inProj(pid)).map((pid) => ({ k: 'a:' + pid, av: true, label: 'Disponibilidades' + (new Set([...cs.avs.keys()].filter(inProj)).size > 1 ? ` · ${env.pname(env.st.projects.get(pid))}` : ''), dot: '<i class="mc-ring mc-avring"></i>' })),
    { k: 'tasks', label: 'Tarefas', dot: '<i class="mc-ring"></i>' }, ...(cs.shoots.some((s) => inProj(s.project_id)) ? [{ k: 'shoot', label: 'Rodagem', dot: `<i class="mc-sq" style="--c:${SHOOT}"></i>` }] : [])];
  const isOn = (s) => (s.av ? cs.avOn.has(s.k) : !cs.hide.has(s.k)); // as disponibilidades começam escondidas
  return pRow + `<div class="mc-chips" role="group" aria-label="O que mostrar">${src.map((s) => `<button type="button" class="mc-chip src ${isOn(s) ? 'on' : ''}" data-msrc="${s.k}" aria-pressed="${isOn(s)}">${s.dot}${esc(s.label)}</button>`).join('')}</div>`;
}
// cor de um calendário: a mais usada nos seus eventos
function calColor(c) { const n = new Map(); c.data.events.forEach((e) => n.set(e.color || COLORS[0], (n.get(e.color || COLORS[0]) || 0) + 1)); return [...n].sort((a, b) => b[1] - a[1])[0]?.[0] || COLORS[0]; }

function itemHtml(x, day) {
  if (x.k === 'task') return env.card(x.t);
  if (x.k === 'shoot') return `<li class="mc-it mc-shoot" style="--c:${SHOOT}"><a class="mc-it-b" href="${BASE}#/p/${x.s.project_id}/f/${x.s.board}"><span class="mc-ic">${ICON.camera}</span><span class="mc-it-tx"><span class="mc-it-t">Dia de rodagem ${esc(x.s.day)}${x.s.place ? ` · ${esc(x.s.place)}` : ''}</span><span class="mc-it-m">${cs.proj === 'all' ? esc(env.pname(env.st.projects.get(x.s.project_id))) + ' · ' : ''}Folha de serviço</span></span></a></li>`;
  if (x.k === 'avail') { const r = range(x.ev.start, x.ev.end); return `<li class="mc-it mc-av ${x.ev.state === 'part' ? 'part' : ''}" style="--c:${esc(x.color)}"><button type="button" class="mc-it-b" data-mav="${esc(x.ev.id)}" data-mcal="${x.cal.id}"><span class="mc-bar"></span><span class="mc-it-tx"><span class="mc-it-t">${esc(x.m.name)} · ${x.ev.state === 'part' ? 'só parte do dia' : 'indisponível'}</span><span class="mc-it-m">${esc([x.ev.title, 'Disponibilidades', r].filter(Boolean).join(' · '))}</span></span></button></li>`; }
  const { ev, cal } = x; const r = range(ev.start, ev.end);
  const meta = [cal.title, cs.proj === 'all' && new Set(cs.cals.map((c) => c.project_id)).size > 1 ? env.pname(env.st.projects.get(cal.project_id)) : '', r ? (day && day !== ev.start ? `continua · ${r}` : r) : ''].filter(Boolean).join(' · ');
  return `<li class="mc-it" style="--c:${esc(x.color)}"><button type="button" class="mc-it-b" data-mev="${esc(ev.id)}" data-mcal="${cal.id}"><span class="mc-bar"></span><span class="mc-it-tx"><span class="mc-it-t">${esc(ev.title || 'Sem título')}</span><span class="mc-it-m">${esc(meta)}</span>${ev.notes ? `<span class="mc-it-n">${esc(ev.notes)}</span>` : ''}</span></button></li>`;
}
// épocas (ex.: ondas gigantes, época balnear) que cobrem um dia ou um intervalo: uma faixa em cima, não nos dias
function epocasHtml(from, to) {
  const list = []; visibleCals().forEach((cal) => cal.data.events.forEach((ev) => { if (isEpoca(ev) && ev.start && (ev.end || ev.start) >= from && ev.start <= to) list.push({ ev, cal }); }));
  if (!list.length) return '';
  const now = from <= todayISO() && to >= todayISO();
  return `<div class="mc-ep"><span class="mc-ep-h">${from === to ? (now ? 'Estamos em' : 'Neste dia') : 'Nestas semanas'}</span>${list.map(({ ev, cal }) => `<button type="button" class="mc-ep-i" style="--c:${esc(ev.color || COLORS[0])}" data-mev="${esc(ev.id)}" data-mcal="${cal.id}"><i></i><b>${esc(ev.title || 'Época')}</b><span>${esc(epocaRange(ev))}</span></button>`).join('')}</div>`;
}
const listHtml = (list, day) => `<ul class="mc-list">${list.map((x) => itemHtml(x, day)).join('')}</ul>`;

function monthHtml() {
  const first = dt(cs.month + '-01'); const lead = (first.getDay() + 6) % 7; const start = add(cs.month + '-01', -lead);
  const end = add(start, 41); const by = itemsBetween(start, end); const today = todayISO();
  let cells = '';
  for (let i = 0; i < 42; i++) {
    const d = add(start, i); const list = by.get(d) || []; const out = d.slice(0, 7) !== cs.month;
    if (i === 35 && out) break; // a 6.ª semana só quando é precisa
    const dots = list.filter((x) => x.color).slice(0, 3).map((x) => `<i style="--c:${x.color}"></i>`).join('') + (list.filter((x) => x.color).length > 3 ? '<b>+</b>' : '');
    cells += `<button type="button" class="mc-d${out ? ' out' : ''}${d === today ? ' today' : ''}${d === cs.day ? ' sel' : ''}" data-mday="${d}" aria-label="${esc(dayTitle(d))}${list.length ? `, ${list.length} ${list.length === 1 ? 'coisa' : 'coisas'}` : ''}" aria-pressed="${d === cs.day}"><span class="mc-n">${+d.slice(8)}</span><span class="mc-dots">${dots}</span></button>`;
  }
  const dayList = by.get(cs.day) || itemsBetween(cs.day, cs.day).get(cs.day) || [];
  return `${epocasHtml(cs.day, cs.day)}<div class="mc-grid" data-mgrid><div class="mc-wd">${WD.map((w) => `<span>${w}</span>`).join('')}</div><div class="mc-days">${cells}</div></div>
    <section class="mc-day"><div class="mc-day-h"><h2>${esc(dayTitle(cs.day))}</h2><div class="mc-quick"><button type="button" class="mc-q" data-madd="event">${ICON.calendar} Evento</button><button type="button" class="mc-q" data-madd="task">${ICON.task} Tarefa</button>${cs.team.size ? `<button type="button" class="mc-q" data-madd="avail">${ICON.team} Indisponível</button>` : ''}</div></div>
    ${dayList.length ? listHtml(dayList, cs.day) : '<p class="mc-empty">Nada marcado para este dia.</p>'}</section>`;
}

function agendaHtml() {
  const today = todayISO(); const from = cs.month === today.slice(0, 7) ? today : cs.month + '-01'; const to = add(from, 59);
  const by = itemsBetween(from, to); const days = [...by.keys()].sort();
  if (!days.length) return `${epocasHtml(from, to)}<p class="mc-empty big">Nada marcado de ${esc(short(from))} a ${esc(short(to))}.</p>`;
  let lastM = '';
  return `${epocasHtml(from, to)}<div class="mc-agenda">${days.map((d) => { const m = d.slice(0, 7); const mh = m !== lastM ? `<h3 class="mc-ag-m">${MONTHS[+m.slice(5) - 1]} ${m.slice(0, 4)}</h3>` : ''; lastM = m;
    const x = dt(d); return `${mh}<section class="mc-ag-d${d === today ? ' today' : ''}"><button type="button" class="mc-ag-date" data-mday="${d}" data-mgo aria-label="Ver ${esc(dayTitle(d))} no mês"><b>${x.getDate()}</b><span>${WD[(x.getDay() + 6) % 7]}</span></button>${listHtml(by.get(d), d)}</section>`; }).join('')}</div>`;
}

export function calView(body) {
  if (!cs.loaded) {
    body.innerHTML = '<p class="muted mc-loading">A abrir os calendários…</p>';
    if (!cs.loading) cs.loading = loadCal().finally(() => { cs.loading = null; redraw(); });
    return;
  }
  const [y, mo] = cs.month.split('-').map(Number);
  body.innerHTML = `<div class="mc">
    <div class="mc-top">
      <div class="mc-nav"><button type="button" class="icon-btn" data-mstep="-1" aria-label="Mês anterior">${ICON.back}</button>
        <button type="button" class="mc-title" data-mtoday title="Voltar a hoje">${MONTHS[mo - 1]} <span>${y}</span></button>
        <button type="button" class="icon-btn mc-next" data-mstep="1" aria-label="Mês seguinte">${ICON.back}</button></div>
      <div class="mc-mode" role="tablist" aria-label="Vista"><button type="button" role="tab" data-mmode="month" aria-selected="${cs.mode === 'month'}">Mês</button><button type="button" role="tab" data-mmode="agenda" aria-selected="${cs.mode === 'agenda'}">Agenda</button></div>
    </div>
    ${cs.month !== todayISO().slice(0, 7) || cs.day !== todayISO() ? '<button type="button" class="mc-hoje" data-mtoday>Hoje</button>' : ''}
    ${chipsHtml()}
    ${cs.mode === 'agenda' ? agendaHtml() : monthHtml()}
    <button type="button" class="mc-gcal" data-mgcal>${ICON.calendar}<span><b>Ver no Google Calendar ou no iPhone</b><small>Um calendário com estas datas, que muda sozinho</small></span>${ICON.chev}</button>
    ${!cs.cals.length ? `<p class="mc-empty">Ainda não há calendários nos teus projetos. Cria um no Studio (Nova ferramenta → Calendário) e aparece aqui.</p>` : ''}
  </div>`;
  bind(body);
}

function setMonth(m) { cs.month = m; const t = todayISO(); cs.day = t.slice(0, 7) === m ? t : m + '-01'; redraw(); }
function step(n) { const d = dt(cs.month + '-01'); d.setMonth(d.getMonth() + n); setMonth(iso(d).slice(0, 7)); }

function bind(body) {
  const q = (s) => body.querySelectorAll(s);
  q('[data-mstep]').forEach((b) => b.addEventListener('click', () => step(+b.dataset.mstep)));
  q('[data-mtoday]').forEach((b) => b.addEventListener('click', () => { cs.day = todayISO(); cs.month = cs.day.slice(0, 7); redraw(); }));
  q('[data-mmode]').forEach((b) => b.addEventListener('click', () => { cs.mode = b.dataset.mmode; keep(); redraw(); }));
  q('[data-mproj]').forEach((b) => b.addEventListener('click', () => { cs.proj = b.dataset.mproj; keep(); redraw(); }));
  q('[data-msrc]').forEach((b) => b.addEventListener('click', () => { const k = b.dataset.msrc; const set = k.startsWith('a:') ? cs.avOn : cs.hide; set.has(k) ? set.delete(k) : set.add(k); keep(); redraw(); }));
  q('[data-mday]').forEach((b) => b.addEventListener('click', () => {
    cs.day = b.dataset.mday; cs.month = cs.day.slice(0, 7); if (b.hasAttribute('data-mgo')) { cs.mode = 'month'; keep(); }
    if (navigator.vibrate) navigator.vibrate(6); redraw();
    if (b.hasAttribute('data-mgo')) requestAnimationFrame(() => body.querySelector('.mc-day')?.scrollIntoView({ block: 'start', behavior: 'smooth' }));
  }));
  q('[data-mev]').forEach((b) => b.addEventListener('click', () => { const cal = cs.cals.find((c) => c.id === b.dataset.mcal); const ev = cal?.data.events.find((e) => e.id === b.dataset.mev); if (ev) openEvent({ cal, ev }); }));
  q('[data-mav]').forEach((b) => b.addEventListener('click', () => { const bd = [...cs.avs.values()].find((c) => c.id === b.dataset.mcal); const ev = bd?.data.events.find((e) => e.id === b.dataset.mav); if (ev) openAvail({ pid: bd.project_id, ev }); }));
  q('[data-madd]').forEach((b) => b.addEventListener('click', () => (b.dataset.madd === 'event' ? openEvent({ day: cs.day }) : b.dataset.madd === 'avail' ? openAvail({ day: cs.day }) : env.addTask({ due: cs.day, projectId: cs.proj !== 'all' ? cs.proj : null }))));
  body.querySelector('[data-mgcal]')?.addEventListener('click', (e) => {
    const open = (p) => import('./gcal.js').then((g) => g.calendarLinkPanel(p, { name: env.pname(p) }));
    if (cs.proj !== 'all') return open(env.st.projects.get(cs.proj));
    const ids = [...new Set([...cs.cals.map((c) => c.project_id), ...cs.shoots.map((s) => s.project_id)])];
    const projs = (ids.length ? ids.map((id) => env.st.projects.get(id)) : [...env.st.projects.values()].filter((p) => p.kind !== 'album')).filter(Boolean);
    if (projs.length === 1) return open(projs[0]);
    if (!projs.length) return toast('Ainda não tens nenhum projeto.');
    const po = popover(e.currentTarget, `<div class="mc-pick" role="menu"><p class="mc-pick-h">De que projeto?</p>${projs.map((p) => `<button type="button" role="menuitem" data-gp="${p.id}">${ICON.board}<span><b>${esc(env.pname(p))}</b></span></button>`).join('')}</div>`, { cls: 'mc-po' });
    po.el.querySelectorAll('[data-gp]').forEach((b) => b.addEventListener('click', () => { po.close(); open(env.st.projects.get(b.dataset.gp)); }));
  });
  // deslizar na grelha muda de mês
  const g = body.querySelector('[data-mgrid]');
  if (g) {
    let x0 = null, y0 = 0;
    g.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    g.addEventListener('touchend', (e) => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null; if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1); }, { passive: true });
  }
}

// "+" na vista do calendário: evento ou tarefa
export function calAdd(anchor) {
  const po = popover(anchor, `<div class="mc-pick" role="menu"><button type="button" role="menuitem" data-pk="event">${ICON.calendar}<span><b>Evento</b><small>Num calendário do projeto</small></span></button><button type="button" role="menuitem" data-pk="task">${ICON.task}<span><b>Tarefa</b><small>Com prazo a ${esc(short(cs.day))}</small></span></button>${cs.team.size ? `<button type="button" role="menuitem" data-pk="avail">${ICON.team}<span><b>Indisponibilidade</b><small>Dias em que não estás disponível</small></span></button>` : ''}</div>`, { align: 'end', cls: 'mc-po' });
  po.el.querySelectorAll('[data-pk]').forEach((b) => b.addEventListener('click', () => { po.close(); b.dataset.pk === 'event' ? openEvent({ day: cs.day }) : b.dataset.pk === 'avail' ? openAvail({ day: cs.day }) : env.addTask({ due: cs.day, projectId: cs.proj !== 'all' ? cs.proj : null }); }));
}

// ---------- evento: novo ou abrir ----------
function openEvent({ cal = null, ev = null, day = todayISO() }) {
  const isNew = !ev;
  const editable = cs.cals.filter((c) => cs.edit.get(c.project_id));
  if (isNew && !editable.length) return toast(cs.cals.length ? 'Não podes juntar eventos aos calendários destes projetos (só ver).' : 'Ainda não há calendários. Cria um no Studio: Nova ferramenta → Calendário.');
  let last = null; try { last = localStorage.getItem('portal-mcal-last'); } catch { /* nada */ }
  const pref = editable.filter((c) => inProj(c.project_id) && !cs.hide.has('c:' + c.id));
  cal = cal || pref.find((c) => c.id === last) || pref[0] || editable.find((c) => c.id === last) || editable[0];
  const can = cs.edit.get(cal.project_id) === true;
  const v = ev ? { ...ev } : { id: uid(), title: '', start: day, end: day, color: calColor(cal), notes: '' };
  const many = new Set(editable.map((c) => c.project_id)).size > 1;
  const calLabel = (c) => c.title + (many ? ` · ${env.pname(env.st.projects.get(c.project_id))}` : '');
  let timer = 0, dirty = false;
  const write = () => { clearTimeout(timer); if (!dirty) return; dirty = false; const target = cal.data.events.find((e) => e.id === v.id); if (target) Object.assign(target, v); doc(cal).write(); };
  const sp = sidePanel({ label: isNew ? 'Novo evento' : 'Evento', cls: 'mc-sp', onClose: () => { if (!isNew) { write(); redraw(); } } });
  sp.body.innerHTML = `<div class="mtp mcp">
    <header class="mtp-h">
      <div class="mtp-top"><span class="mtp-kick">${isNew ? 'Novo evento' : 'Evento'}</span><div class="mtp-tools">
        ${!isNew && can ? `<button type="button" class="icon-btn" data-mdel aria-label="Apagar evento" title="Apagar evento">${ICON.trash}</button>` : ''}
        <button type="button" class="icon-btn mtp-x" data-x aria-label="Fechar">${ICON.close}</button></div></div>
      <textarea class="mtp-name" data-mt rows="1" aria-label="Título" placeholder="O quê? Ex.: Vasco fora, Repérage" ${can ? '' : 'readonly'}>${esc(v.title)}</textarea>
    </header>
    <div class="mtp-body mcp-b">
      <label class="mcp-f"><span>Calendário</span>${isNew ? `<select data-mcalsel>${editable.map((c) => `<option value="${c.id}" ${c.id === cal.id ? 'selected' : ''}>${esc(calLabel(c))}</option>`).join('')}</select>` : `<b class="mcp-ro">${esc(calLabel(cal))}</b>`}</label>
      <div class="mcp-row"><label class="mcp-f"><span>De</span><input type="date" data-ms value="${esc(v.start)}" ${can ? '' : 'disabled'}></label><label class="mcp-f"><span>Até</span><input type="date" data-me value="${esc(v.end || v.start)}" ${can ? '' : 'disabled'}></label></div>
      ${can ? `<div class="mcp-quick"><button type="button" class="mc-chip" data-mlen="0">Só um dia</button><button type="button" class="mc-chip" data-mlen="1">2 dias</button><button type="button" class="mc-chip" data-mlen="2">3 dias</button><button type="button" class="mc-chip" data-mlen="6">Uma semana</button></div>` : ''}
      <div class="mcp-f"><span>Cor</span><div class="mcp-sw" role="radiogroup" aria-label="Cor">${COLORS.map((c) => `<button type="button" role="radio" class="mcp-c" style="--c:${c}" data-mcol="${c}" aria-checked="${c === v.color}" aria-label="Cor ${c}" ${can ? '' : 'disabled'}></button>`).join('')}</div></div>
      <label class="mcp-ep"><input type="checkbox" data-mep ${!isNew && isEpoca(v) ? 'checked' : ''} ${can ? '' : 'disabled'}><span>É uma época (ex.: ondas gigantes): aparece no topo, não nos dias</span></label>
      <div class="mcp-f avw-box" data-mfree hidden></div>
      <label class="mcp-f"><span>Notas</span><textarea data-mn rows="2" placeholder="Detalhes, morada, quem vai…" ${can ? '' : 'readonly'}>${esc(v.notes || '')}</textarea></label>
      ${isNew ? '<button type="button" class="btn primary mcp-save" data-msave>Juntar ao calendário</button>' : can ? '<p class="mtp-hint">As mudanças ficam guardadas sozinhas.</p>' : '<p class="mtp-hint">Só podes ver este calendário.</p>'}
    </div></div>`;
  const $$ = (s) => sp.body.querySelector(s);
  const t = $$('[data-mt]'), s = $$('[data-ms]'), e = $$('[data-me]'), n = $$('[data-mn]');
  [t, n].forEach((x) => { growArea(x); x.addEventListener('input', () => growArea(x)); });
  // quem da equipa está disponível nestas datas (do calendário das disponibilidades do projeto)
  const free = $$('[data-mfree]');
  const showFree = () => { const team = cs.team.get(cal.project_id) || []; free.hidden = team.length < 1; if (!free.hidden) free.innerHTML = `<span>Quem está disponível</span>${freeHtml(cs.avs.get(cal.project_id)?.data.events || null, team, v.start, v.end && v.end > v.start ? v.end : v.start, `${BASE}#/p/${cal.project_id}`)}`; };
  showFree();
  const changed = () => { showFree(); if (isNew) return; dirty = true; clearTimeout(timer); timer = setTimeout(write, 500); };
  t.addEventListener('input', () => { v.title = t.value.trim(); changed(); });
  t.addEventListener('keydown', (x) => { if (x.key === 'Enter') { x.preventDefault(); if (isNew) save(); else t.blur(); } });
  n.addEventListener('input', () => { v.notes = n.value.trim(); changed(); });
  $$('[data-mep]')?.addEventListener('change', (x) => { v.epoca = x.target.checked; changed(); });
  s.addEventListener('change', () => { if (!s.value) return; const len = Math.round((dt(v.end || v.start) - dt(v.start)) / 864e5); v.start = s.value; v.end = add(s.value, Math.max(0, len)); e.value = v.end; changed(); });
  e.addEventListener('change', () => { v.end = e.value && e.value >= v.start ? e.value : v.start; e.value = v.end; changed(); });
  sp.body.querySelectorAll('[data-mlen]').forEach((b) => b.addEventListener('click', () => { v.end = add(v.start, +b.dataset.mlen); e.value = v.end; changed(); }));
  sp.body.querySelectorAll('[data-mcol]').forEach((b) => b.addEventListener('click', () => { v.color = b.dataset.mcol; sp.body.querySelectorAll('[data-mcol]').forEach((x) => x.setAttribute('aria-checked', String(x === b))); changed(); }));
  $$('[data-mcalsel]')?.addEventListener('change', (x) => { cal = cs.cals.find((c) => c.id === x.target.value) || cal; showFree(); });
  $$('[data-x]').addEventListener('click', () => sp.close());
  function save() {
    v.title = t.value.trim(); if (!v.title) { t.focus(); return toast('Escreve o que é.'); }
    cal.data.events.push({ ...v, end: v.end && v.end > v.start ? v.end : v.start });
    try { localStorage.setItem('portal-mcal-last', cal.id); } catch { /* nada */ }
    if (cs.hide.has('c:' + cal.id)) { cs.hide.delete('c:' + cal.id); keep(); }
    if (!inProj(cal.project_id)) cs.proj = 'all';
    cs.day = v.start; cs.month = v.start.slice(0, 7);
    doc(cal).write(); sp.close(); redraw(); toast(`Juntado a ${cal.title}.`);
  }
  $$('[data-msave]')?.addEventListener('click', save);
  $$('[data-mdel]')?.addEventListener('click', () => {
    const at = cal.data.events.findIndex((x) => x.id === v.id); if (at < 0) return sp.close();
    const gone = cal.data.events[at]; dirty = false; clearTimeout(timer);
    cal.data.events.splice(at, 1); doc(cal).write(); sp.close(); redraw();
    undoToast(`"${gone.title || 'Evento'}" apagado.`, () => { cal.data.events.splice(Math.min(at, cal.data.events.length), 0, gone); doc(cal).write(); redraw(); });
  });
  if (isNew) setTimeout(() => t.focus(), 60);
}

// ---------- indisponibilidade: marcar ou abrir (calendário das disponibilidades do projeto) ----------
function openAvail({ pid = null, ev = null, day = todayISO() }) {
  const isNew = !ev;
  const projs = [...cs.team.keys()].filter((id) => cs.edit.get(id));
  if (isNew && !projs.length) return toast('Ainda não estás em nenhum projeto onde possas marcar disponibilidades.');
  let last = null; try { last = localStorage.getItem('portal-mcal-lastav'); } catch { /* nada */ }
  pid = pid || (cs.proj !== 'all' && projs.includes(cs.proj) ? cs.proj : projs.includes(last) ? last : projs[0]);
  const can = cs.edit.get(pid) === true;
  const myId = state.user?.id;
  const v = ev ? { ...ev } : { id: uid(), who: [myId].filter(Boolean), state: 'out', title: '', start: day, end: day };
  const sp = sidePanel({ label: isNew ? 'Marcar indisponibilidade' : 'Indisponibilidade', cls: 'mc-sp' });
  const teamOpts = (id) => { const t = cs.team.get(id) || []; const cur = (v.who || [])[0]; return t.map((x) => `<option value="${x.id}" ${x.id === cur ? 'selected' : ''}>${esc(x.name)}</option>`).join(''); };
  sp.body.innerHTML = `<div class="mtp mcp">
    <header class="mtp-h"><div class="mtp-top"><span class="mtp-kick">${isNew ? 'Marcar indisponibilidade' : 'Indisponibilidade'}</span><div class="mtp-tools">
      ${!isNew && can ? `<button type="button" class="icon-btn" data-adel aria-label="Apagar" title="Apagar">${ICON.trash}</button>` : ''}
      <button type="button" class="icon-btn mtp-x" data-x aria-label="Fechar">${ICON.close}</button></div></div></header>
    <div class="mtp-body mcp-b">
      ${projs.length > 1 && isNew ? `<label class="mcp-f"><span>Projeto</span><select data-ap>${projs.map((id) => `<option value="${id}" ${id === pid ? 'selected' : ''}>${esc(env.pname(env.st.projects.get(id)))}</option>`).join('')}</select></label>` : ''}
      <label class="mcp-f"><span>Quem</span><select data-aw ${can ? '' : 'disabled'}>${teamOpts(pid)}</select></label>
      <div class="mcp-row"><label class="mcp-f"><span>De</span><input type="date" data-as value="${esc(v.start)}" ${can ? '' : 'disabled'}></label><label class="mcp-f"><span>Até</span><input type="date" data-ae value="${esc(v.end || v.start)}" ${can ? '' : 'disabled'}></label></div>
      <div class="mcp-f"><span>Como</span><div class="mcp-quick"><button type="button" class="mc-chip ${v.state !== 'part' ? 'on' : ''}" data-ast="out">Indisponível</button><button type="button" class="mc-chip ${v.state === 'part' ? 'on' : ''}" data-ast="part">Só parte do dia</button></div></div>
      <label class="mcp-f"><span>Nota</span><input data-at value="${esc(v.title || '')}" maxlength="80" placeholder="Ex.: viagem, outra rodagem, só de manhã" ${can ? '' : 'readonly'}></label>
      ${can ? `<button type="button" class="btn primary mcp-save" data-asave>${isNew ? 'Marcar' : 'Guardar'}</button>` : '<p class="mtp-hint">Só podes ver.</p>'}
    </div></div>`;
  const $$ = (q) => sp.body.querySelector(q);
  $$('[data-x]').addEventListener('click', () => sp.close());
  $$('[data-ap]')?.addEventListener('change', (x) => { pid = x.target.value; $$('[data-aw]').innerHTML = teamOpts(pid); });
  sp.body.querySelectorAll('[data-ast]').forEach((b) => b.addEventListener('click', () => { v.state = b.dataset.ast; sp.body.querySelectorAll('[data-ast]').forEach((x) => x.classList.toggle('on', x === b)); }));
  const s = $$('[data-as]'), e = $$('[data-ae]');
  s.addEventListener('change', () => { if (!e.value || e.value < s.value) e.value = s.value; });
  $$('[data-asave]')?.addEventListener('click', async () => {
    if (!s.value) return;
    const next = { ...v, who: $$('[data-aw]').value ? [$$('[data-aw]').value] : [], title: $$('[data-at]').value.trim(), start: s.value, end: e.value && e.value > s.value ? e.value : s.value };
    let b = cs.avs.get(pid);
    if (!b) { const row = await availBoard({ id: pid }, true); if (!row) return toast('Não foi possível guardar.'); b = { ...row, data: { ...(row.data || {}), events: Array.isArray(row.data?.events) ? row.data.events : [] } }; cs.avs.set(pid, b); }
    const i = b.data.events.findIndex((z) => z.id === next.id); if (i >= 0) b.data.events[i] = next; else b.data.events.push(next);
    try { localStorage.setItem('portal-mcal-lastav', pid); } catch { /* nada */ }
    cs.avOn.add('a:' + pid); keep(); cs.day = next.start; cs.month = next.start.slice(0, 7);
    doc(b).write(); sp.close(); redraw(); toast(isNew ? 'Indisponibilidade marcada.' : 'Guardado.');
  });
  $$('[data-adel]')?.addEventListener('click', () => {
    const b = cs.avs.get(pid); const at = b ? b.data.events.findIndex((x) => x.id === v.id) : -1; if (at < 0) return sp.close();
    const gone = b.data.events[at]; b.data.events.splice(at, 1); doc(b).write(); sp.close(); redraw();
    undoToast('Indisponibilidade apagada.', () => { b.data.events.splice(Math.min(at, b.data.events.length), 0, gone); doc(b).write(); redraw(); });
  });
}

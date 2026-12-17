import { sb, esc, toast, undoToast, modal, ICON, dueInfo, fmtDate, initials, daysUntil, todayISO, state, avImg, signedUrls, whoChips, taskPeople, isMyTask } from './lib.js';
import { loadPeople } from './tasks.js';
import { PROP_STATUS } from './propstatus.js';
import { trackHtml, musicStats } from './music.js';
import { mountLayout } from './layout.js';
import { hasMod } from './modules.js';
import { selPhase, currentPhase } from './phases.js';

// "Ponto de situação" do projeto: o que falta fazer e por quem, adereços em falta,
// questões de produção por decidir, departamentos e cronograma. Sem valores (esses ficam no Orçamento).

const READY = new Set(['pronto', 'comprado', 'alugado', 'emprestado', 'construido']);
const PH = [['pre', 'Pré-produção', '#7C5CFF'], ['prod', 'Rodagem', '#F08A24'], ['post', 'Pós-produção', '#2FB67C'], ['dist', 'Distribuição', '#1F8A8A']];
const plural = (n, a, b) => `${n} ${n === 1 ? a : b}`;
const av = (x) => (x ? `<span class="avatar sm" title="${esc(x.display_name)}" style="--c:${esc(x.color)}${avImg(x)}">${esc(initials(x.display_name))}</span>` : '<span class="avatar sm empty" title="Sem responsável"></span>');

function milestone(p, phases) {
  const t = todayISO();
  if (phases) {
    const [ps, pe] = phases.prod || [];
    if (ps && t < ps) return { big: `${daysUntil(ps)} dias`, label: `até à rodagem · ${fmtDate(ps)}` };
    if (ps && pe && t <= pe) return { big: 'Em rodagem', label: `até ${fmtDate(pe)}` };
    const end = phases.post?.[1];
    if (end && t <= end) return { big: `${daysUntil(end)} dias`, label: `até à entrega · ${fmtDate(end)}` };
  }
  if (p.ends_on) { const d = daysUntil(p.ends_on); return d >= 0 ? { big: `${d} dias`, label: `até à entrega · ${fmtDate(p.ends_on)}` } : { big: 'Prazo passado', label: fmtDate(p.ends_on), late: true }; }
  return { big: '—', label: 'Sem datas definidas' };
}

function timelineHtml(p, phases, items = []) {
  const s = phases?.pre?.[0] || p.starts_on, e = phases?.post?.[1] || p.ends_on;
  if (!s || !e || e <= s) return '<p class="muted small">Define as datas do projeto (ou cria um Cronograma) para veres as fases aqui.</p>';
  const T = (d) => new Date(d + 'T00:00:00').getTime();
  const pct = (d) => Math.max(0, Math.min(100, ((T(d) - T(s)) / (T(e) - T(s))) * 100));
  const today = todayISO();
  const bars = phases ? PH.map(([k, l, c]) => phases[k] ? `<div class="ov-ph" style="left:${pct(phases[k][0])}%;width:${Math.max(2, pct(phases[k][1]) - pct(phases[k][0]))}%;--g:${c}" title="${l}: ${fmtDate(phases[k][0])} – ${fmtDate(phases[k][1])}"><span>${l}</span></div>` : '').join('') : `<div class="ov-ph" style="left:0;width:100%;--g:#7C5CFF"><span>Projeto</span></div>`;
  const its = items.filter((x) => x.start).sort((a, b) => a.start.localeCompare(b.start));
  const marks = its.filter((x) => x.start >= s && x.start <= e).map((x) => `<i class="ov-ms" style="left:${pct(x.start)}%;--g:${esc(x.color || '#8A8A99')}" title="${esc(x.name || 'Data')}: ${fmtDate(x.start)}${x.end && x.end > x.start ? ' – ' + fmtDate(x.end) : ''}"></i>`).join('');
  return `<div class="ov-tl">${bars}${marks}${today >= s && today <= e ? `<i class="ov-today" style="left:${pct(today)}%"><span>Hoje</span></i>` : ''}</div>
    <div class="row between small muted"><span>${fmtDate(s)}</span><span>${fmtDate(e)}</span></div>
    ${phases || its.length ? `<ul class="ov-phl">${phases ? PH.map(([k, l, c]) => phases[k] ? `<li style="--g:${c}"><i></i><span>${l}</span><span class="muted">${fmtDate(phases[k][0])} – ${fmtDate(phases[k][1])}</span></li>` : '').join('') : ''}${its.map((x) => `<li class="ms" style="--g:${esc(x.color || '#8A8A99')}"><i></i><span>${esc(x.name || 'Data')}</span><span class="muted">${fmtDate(x.start)}${x.end && x.end > x.start ? ' – ' + fmtDate(x.end) : ''}</span></li>`).join('')}</ul>` : ''}`;
}

// ---------- mapa de rodagem: onde estamos (pré-rodagem, dia X de N, pausa, terminada) e os dias todos ----------
const dayLong = (iso) => { const d = new Date(iso + 'T00:00:00'); const s = d.toLocaleDateString('pt-PT', { weekday: 'long', day: 'numeric', month: 'long' }); return s.charAt(0).toUpperCase() + s.slice(1); };
const dayShort = (iso) => new Date(iso + 'T00:00:00').toLocaleDateString('pt-PT', { weekday: 'short', day: 'numeric', month: 'short' }).replace(/\./g, '');
export function shootStatus(shoot, today = todayISO()) {
  const L = shoot?.list || []; const n = L.length;
  if (!n) return { kind: 'none', big: 'Sem dias de rodagem', label: 'Os dias aparecem aqui quando houver folhas de serviço com planos.' };
  const lab = (d) => `Dia ${d.day || L.indexOf(d) + 1}`;
  const dated = L.filter((d) => d.date);
  const todayD = dated.find((d) => d.date === today);
  if (todayD) return { kind: 'today', cur: todayD, big: `${lab(todayD)} de ${n}`, label: `Hoje${todayD.place ? ` · ${todayD.place}` : ''}${todayD.call ? ` · call ${todayD.call}h` : ''}` };
  if (dated.length) {
    const first = dated[0], last = dated[dated.length - 1], next = dated.find((d) => d.date > today);
    const days = (iso) => Math.round((new Date(iso + 'T00:00:00') - new Date(today + 'T00:00:00')) / 86400000);
    if (today < first.date) { const k = days(first.date); return { kind: 'pre', cur: first, big: 'Pré-rodagem', label: `${k === 1 ? 'Falta 1 dia' : `Faltam ${k} dias`} para o ${lab(first).toLowerCase()} · ${dayLong(first.date)}${first.place ? ` · ${first.place}` : ''}` }; }
    if (today > last.date && !L.some((d) => !d.date)) { const left = (shoot.total || 0) - (shoot.filmed || 0); return { kind: 'end', big: 'Rodagem terminada', label: left > 0 ? `${left === 1 ? 'Ficou 1 plano' : `Ficaram ${left} planos`} por marcar como filmado` : `${n} ${n === 1 ? 'dia' : 'dias'} filmados` }; }
    if (next) { const k = days(next.date); return { kind: 'pause', cur: next, big: 'Pausa na rodagem', label: `O ${lab(next).toLowerCase()} é ${k === 1 ? 'amanhã' : `daqui a ${k} dias`} · ${dayLong(next.date)}${next.place ? ` · ${next.place}` : ''}` }; }
  }
  // sem datas: o primeiro dia que ainda tem planos por filmar
  const open = L.find((d) => d.total && d.done < d.total);
  if (!open) return { kind: 'end', big: 'Rodagem terminada', label: 'Todos os planos das folhas estão marcados como filmados.' };
  const started = L.some((d) => d.done > 0);
  return { kind: started ? 'today' : 'pre', cur: open, big: started ? `${lab(open)} de ${n}` : 'Pré-rodagem', label: started ? `${open.total - open.done} ${open.total - open.done === 1 ? 'plano' : 'planos'} por filmar neste dia (sem data na folha de serviço)` : 'Ainda nenhum plano foi marcado como filmado. Junta as datas às folhas de serviço para o mapa contar os dias.' };
}
function shootMap(shoot, base) {
  const s = shootStatus(shoot); const L = shoot?.list || []; const today = todayISO();
  return `<section class="panel ov-map">
    <div class="row between wrap-gap"><div class="ovm-now ovm-${s.kind}"><span class="small muted">Mapa de rodagem</span><strong>${esc(s.big)}</strong><span>${esc(s.label)}</span></div>
      <a class="btn ghost" href="${base}/rodagem">Abrir a rodagem</a></div>
    ${L.length ? `<ol class="ovm-days">${L.map((d) => { const st = d.date === today ? 'today' : d.total && d.done === d.total ? 'done' : d.done ? 'part' : d.date && d.date < today ? 'late' : 'next'; const isCur = s.cur === d;
      return `<li class="ovm-d ${st} ${isCur ? 'cur' : ''}"><a href="${base}/rodagem" data-rday="${L.indexOf(d)}">
        <b>Dia ${esc(d.day || L.indexOf(d) + 1)}</b><small>${d.date ? esc(dayShort(d.date)) : 'sem data'}</small><small class="muted ovm-place">${esc(d.place || '')}</small>
        <span class="rod-mini"><i style="width:${d.total ? Math.round((d.done / d.total) * 100) : 0}%"></i></span><small class="muted">${d.total ? `${d.done}/${d.total} planos` : 'sem planos'}</small>
        ${st === 'today' ? '<em>Hoje</em>' : isCur && s.kind !== 'today' ? '<em>A seguir</em>' : st === 'late' ? '<em class="late">Por fechar</em>' : ''}</a></li>`; }).join('')}</ol>` : ''}
  </section>`;
}

export function situationData(p, tasksP) {
  const isMusic = hasMod(p, 'seguimento');
  return Promise.all([
    tasksP || sb.from('tasks').select('*').eq('project_id', p.id),
    sb.from('props').select('id, name, status, removed').eq('project_id', p.id),
    sb.from('project_questions').select('*').eq('project_id', p.id).order('created_at'),
    loadPeople(),
    // as fases do cronograma já vieram com o projeto
    p._tlPhases !== undefined ? { data: p._tlPhases ? [{ data: { phases: p._tlPhases } }] : [] } : sb.from('boards').select('id, data').eq('project_id', p.id).eq('kind', 'timeline').limit(1),
    isMusic ? musicStats(p.id) : Promise.resolve(null),
    import('./rodagem.js').then((m) => m.shootProgress(p)).catch(() => null),
  ]);
}
// ---------- visão geral da etapa Brainstorm ----------
// Mostra o que é desta etapa: as questões por resolver (Tarefas por tema), os boards de ideias e de pesquisa,
// as últimas ideias que entraram e quem está com o quê — em vez dos números da pré-produção.
// Questões a resolver / Quem está com o quê: "Resumo" (uma linha compacta; tocar abre ali mesmo) ou "Lista" (tudo à vista).
// A escolha fica neste computador.
const ovMode = (k) => { try { return localStorage.getItem(`ov-mode:${k}`) === 'list' ? 'list' : 'sum'; } catch { return 'sum'; } };
const modeSeg = (k) => `<div class="ov-seg" role="radiogroup" aria-label="Como ver">${[['sum', 'Resumo'], ['list', 'Lista']].map(([m, l]) => `<button type="button" role="radio" data-ovmode="${k}:${m}" aria-checked="${ovMode(k) === m}">${l}</button>`).join('')}</div>`;
function bindOvModes(root) {
  root.querySelectorAll('[data-ovmode]').forEach((b) => b.addEventListener('click', () => {
    const [k, m] = b.dataset.ovmode.split(':'); try { localStorage.setItem(`ov-mode:${k}`, m); } catch { /* nada */ }
    const sec = b.closest('[data-mode]'); if (sec) sec.dataset.mode = m;
    b.parentElement.querySelectorAll('[data-ovmode]').forEach((x) => x.setAttribute('aria-checked', String(x === b)));
  }));
  // os blocos podem ser mudados de sítio pela vista geral: procura sempre dentro do próprio bloco
  const toggle = (from, id, on) => {
    const sec = from.closest('[data-mode]') || root;
    const panel = sec.querySelector(`[data-ovpanel="${CSS.escape(id)}"]`); const chip = sec.querySelector(`[data-ovopen="${CSS.escape(id)}"]`);
    if (!panel || !chip) return; on = on ?? panel.hidden; panel.hidden = !on; chip.setAttribute('aria-expanded', String(on));
  };
  root.querySelectorAll('[data-ovopen]').forEach((b) => b.addEventListener('click', () => toggle(b, b.dataset.ovopen)));
  root.querySelectorAll('[data-ovclose]').forEach((b) => b.addEventListener('click', () => toggle(b, b.dataset.ovclose, false)));
}
async function mountBrainstorm(box, p, base, { onBlocks } = {}) {
  box.innerHTML = '<p class="muted">A preparar o Brainstorm…</p>';
  const inBrain = (b) => (p.layouts?.phases?.[`tool:${b.id}`] || []).includes('brain');
  const tools = (p._boards || []).filter((b) => !b.parent_id && inBrain(b));
  const boardIds = tools.filter((b) => b.kind === 'board').map((b) => b.id);
  const [{ data: topics }, { data: tasks }, people, { data: cards }] = await Promise.all([
    sb.from('boards').select('id, title, data').eq('project_id', p.id).eq('kind', 'topics').order('position'),
    sb.from('tasks').select('id, title, status, due, assignee_id, assignee_ids, for_all, entity_type, entity_id, created_at').eq('project_id', p.id),
    loadPeople(),
    boardIds.length ? sb.from('board_items').select('id, board_id, kind, data, updated_at').in('board_id', boardIds).order('updated_at', { ascending: false }).limit(600) : { data: [] },
  ]);
  const T = topics || [], all = tasks || [], C = cards || [];
  const colOf = new Map(); T.forEach((b) => (b.data?.cols || []).forEach((c) => colOf.set(c.id, { ...c, board: b })));
  const topicTasks = all.filter((t) => t.entity_type === 'topic' && colOf.has(t.entity_id));
  const openT = topicTasks.filter((t) => t.status !== 'done');
  const doneT = topicTasks.length - openT.length;
  const imgs = C.filter((c) => c.kind === 'image' && c.data?.path);
  const thumbsBy = new Map(); boardIds.forEach((id) => thumbsBy.set(id, imgs.filter((c) => c.board_id === id).slice(0, 4)));
  const urls = await signedUrls([...new Set([...thumbsBy.values()].flat().map((c) => c.data.path))]).catch(() => ({}));
  const ideas = C.filter((c) => (c.kind === 'note' || c.kind === 'title') && (c.data?.text || '').trim().length > 2).slice(0, 8);
  const boardName = (id) => tools.find((b) => b.id === id)?.title || 'Board';
  const pct = topicTasks.length ? Math.round((doneT / topicTasks.length) * 100) : 0;
  box.innerHTML = `<div data-lay>
    <div data-blk="b-kpis"><div class="ov-kpis">
      <a class="ov-kpi ${openT.length ? '' : ''}" href="${T[0] ? `${base}/f/${T[0].id}` : `${base}/tarefas`}"><span class="k-ic">${ICON.task}</span><strong>${openT.length}</strong><span>${openT.length === 1 ? 'questão por resolver' : 'questões por resolver'}</span>${topicTasks.length ? `<em>${pct}% resolvidas</em>` : ''}</a>
      <div class="ov-kpi"><span class="k-ic">${ICON.board}</span><strong>${boardIds.length}</strong><span>${boardIds.length === 1 ? 'board de ideias' : 'boards de ideias e pesquisa'}</span><em>${plural(C.length, 'cartão', 'cartões')}</em></div>
      <div class="ov-kpi"><span class="k-ic">${ICON.image}</span><strong>${imgs.length}</strong><span>${imgs.length === 1 ? 'referência visual' : 'referências visuais'}</span></div>
      <div class="ov-kpi"><span class="k-ic">${ICON.list}</span><strong>${[...colOf.keys()].length}</strong><span>${[...colOf.keys()].length === 1 ? 'tema' : 'temas'}</span></div>
    </div></div>
    <div data-blk="b-topics"><section class="panel ov-bt" data-mode="${ovMode('bt')}">
      <div class="row between ov-hd"><h2 class="h3">Questões a resolver</h2><div class="row ov-hdr">${colOf.size ? modeSeg('bt') : ''}${T[0] ? `<a class="small" href="${base}/f/${T[0].id}">Abrir</a>` : ''}</div></div>
      ${colOf.size ? (() => { const cols = [...colOf.values()]; const tsOf = (c) => openT.filter((t) => t.entity_id === c.id).sort((x, y) => (x.due || '9999').localeCompare(y.due || '9999'));
        const withT = cols.filter((c) => tsOf(c).length); const empty = cols.filter((c) => !tsOf(c).length);
        const qList = (c, ts) => `<ul>${ts.map((t) => { const du = dueInfo(t.due, t.status); return `<li><a href="${base}/f/${c.board.id}"><i class="bt-dot"></i><span class="bt-t">${esc(t.title)}</span>${whoChips(t, people, { names: true, size: 'xs' })}${t.due ? `<span class="due due-${du.tone}">${esc(du.label)}</span>` : ''}</a></li>`; }).join('')}</ul>`;
        // resumo: uma linha com cada tema e quantas questões tem; tocar abre as questões desse tema ali mesmo
        const sum = withT.length ? `<div class="ov-sum">
            <div class="ov-chips">${withT.map((c) => `<button type="button" class="ov-chip" data-ovopen="bt:${c.id}" aria-expanded="false" style="--tc:${esc(c.color)}"><i></i><b>${esc(c.title)}</b><span>${plural(tsOf(c).length, 'por resolver', 'por resolver')}</span></button>`).join('')}${empty.map((c) => `<span class="ov-chip none" style="--tc:${esc(c.color)}"><i></i><b>${esc(c.title)}</b><span>nenhuma</span></span>`).join('')}</div>
            ${withT.map((c) => `<section class="bt-g ov-open" data-ovpanel="bt:${c.id}" hidden style="--tc:${esc(c.color)}"><div class="bt-gh"><i></i><b>${esc(c.title)}</b><span>${tsOf(c).length}</span><button type="button" class="link-btn ov-x" data-ovclose="bt:${c.id}">Fechar</button></div>${qList(c, tsOf(c))}</section>`).join('')}
          </div>` : '';
        const list = withT.length ? `<div class="bt-list">${withT.map((c) => `<section class="bt-g" style="--tc:${esc(c.color)}"><div class="bt-gh"><i></i><b>${esc(c.title)}</b><span>${tsOf(c).length}</span></div>${qList(c, tsOf(c))}</section>`).join('')}</div>
          ${empty.length ? `<p class="bt-empty muted small">Sem questões: ${empty.map((c) => `<span style="--tc:${esc(c.color)}"><i></i>${esc(c.title)}</span>`).join('')}</p>` : ''}` : '';
        return withT.length ? `<div class="ov-v-sum">${sum}</div><div class="ov-v-list">${list}</div>` : `<p class="muted small">${doneT ? `Tudo resolvido (${doneT}).` : 'Ainda não há questões.'}</p>`; })()
        : `<div class="empty-box sm"><p>Ainda não há um quadro de temas.</p></div>`}
    </section></div>
    <div data-blk="b-boards"><section class="panel ov-bb">
      <div class="row between"><h2 class="h3">Boards do Brainstorm</h2></div>
      ${boardIds.length ? `<ul class="bb-list">${boardIds.map((id) => { const n = C.filter((c) => c.board_id === id).length; const th = thumbsBy.get(id) || [];
        return `<li><a href="${base}/b/${id}"><span class="bb-th">${th.length ? th.map((c) => urls[c.data.path] ? `<img src="${esc(urls[c.data.path])}" alt="" loading="lazy">` : '<i></i>').join('') : `<span class="bb-ic">${ICON.board}</span>`}</span><span class="bb-t"><b>${esc(boardName(id))}</b><span class="muted small">${plural(n, 'cartão', 'cartões')}</span></span></a></li>`; }).join('')}</ul>`
        : '<p class="muted small">Ainda não há boards nesta etapa.</p>'}
    </section></div>
    <div data-blk="b-ideas"><section class="panel ov-bi">
      <div class="row between"><h2 class="h3">Últimas ideias</h2></div>
      ${ideas.length ? `<ul class="bi-list">${ideas.map((c) => { const [h, ...rest] = String(c.data.text).split('\n'); return `<li><a href="${base}/b/${c.board_id}"><b>${esc(h.slice(0, 90))}</b>${rest.join(' ').trim() ? `<span>${esc(rest.join(' ').trim().slice(0, 140))}</span>` : ''}<em>${esc(boardName(c.board_id))} · ${fmtDate(String(c.updated_at || '').slice(0, 10))}</em></a></li>`; }).join('')}</ul>` : '<p class="muted small">As notas que forem entrando nos boards aparecem aqui.</p>'}
    </section></div>
    <div data-blk="b-who"><section class="panel ov-who" data-mode="${ovMode('who')}">
      ${(() => { const by = new Map(); openT.forEach((t) => (t.for_all ? ['__all'] : taskPeople(t).length ? taskPeople(t) : ['']).forEach((k) => by.set(k, [...(by.get(k) || []), t])));
        const head = (seg) => `<div class="row between ov-hd"><h2 class="h3">Quem está com o quê</h2><div class="row ov-hdr">${seg ? modeSeg('who') : ''}<a class="small" href="${base}/tarefas">Todas as tarefas</a></div></div>`;
        if (!by.size) return `${head(false)}<p class="muted small">Ainda ninguém tem questões atribuídas. Atribui-as nas Tarefas por tema.</p>`;
        const rows = [...by.entries()].sort((a, b) => (a[0] === '') - (b[0] === '') || b[1].length - a[1].length);
        const nameOf = (k) => (k === '__all' ? 'Toda a equipa' : k ? people.find((x) => x.id === k)?.display_name || 'Alguém' : 'Sem pessoa');
        const avOf = (k) => (k === '__all' ? '<span class="avatar sm">∀</span>' : k ? av(people.find((x) => x.id === k)) : '<span class="avatar sm ov-nobody">?</span>');
        const href = T[0] ? `${base}/f/${T[0].id}` : `${base}/tarefas`;
        const item = (t) => `<li><a href="${href}"><i class="dot" style="--g:${esc(colOf.get(t.entity_id)?.color || '#888')}"></i><span>${esc(t.title)}</span></a></li>`;
        const sum = `<div class="ov-sum"><div class="ov-chips">${rows.map(([k, list]) => `<button type="button" class="ov-chip who ${k ? '' : 'nobody'}" data-ovopen="who:${k || '_'}" aria-expanded="false">${avOf(k)}<b>${esc(nameOf(k))}</b><span>${plural(list.length, 'questão', 'questões')}</span></button>`).join('')}</div>
          ${rows.map(([k, list]) => `<section class="ov-open ovp-open" data-ovpanel="who:${k || '_'}" hidden><div class="ovp-h">${avOf(k)}<strong>${esc(nameOf(k))}</strong><span class="muted small">${plural(list.length, 'questão', 'questões')}</span><button type="button" class="link-btn ov-x" data-ovclose="who:${k || '_'}">Fechar</button></div><ul class="ovp-t">${list.map(item).join('')}</ul></section>`).join('')}</div>`;
        const lst = `<ul class="ov-people">${rows.map(([k, list]) => `<li class="${k ? '' : 'nobody'}"><div class="ovp-h">${avOf(k)}<strong>${esc(nameOf(k))}</strong><span class="muted small">${plural(list.length, 'questão', 'questões')}</span></div>
            <ul class="ovp-t">${list.slice(0, 3).map(item).join('')}</ul></li>`).join('')}</ul>`;
        return `${head(true)}<div class="ov-v-sum">${sum}</div><div class="ov-v-list">${lst}</div>`; })()}
    </section></div>
  </div>`;
  const defs = [
    { id: 'b-kpis', label: 'Números do Brainstorm', w: 12, icon: ICON.list },
    { id: 'b-topics', label: 'Questões a resolver', w: 12, icon: ICON.task },
    { id: 'b-boards', label: 'Boards do Brainstorm', w: 7, icon: ICON.board },
    { id: 'b-ideas', label: 'Últimas ideias', w: 5, x: 7, icon: ICON.note },
    { id: 'b-who', label: 'Quem está com o quê', w: 7, icon: ICON.team },
  ];
  const root = box.querySelector('[data-lay]');
  bindOvModes(root);
  if (onBlocks) {
    const els = new Map([...root.querySelectorAll(':scope > [data-blk]')].map((e) => [e.dataset.blk, e]));
    onBlocks(defs.filter((d) => els.has(d.id)).map((d) => ({ ...d, el: els.get(d.id) })));
  } else mountLayout(root, { project: p, key: 'overview-brain', title: 'vista geral do Brainstorm', blocks: defs.map((d) => ({ id: d.id, label: d.label, pos: d.w === 12 ? 'full' : d.x ? 'right' : 'left' })) });
  return { reload: () => mountBrainstorm(box, p, base, { onBlocks }) };
}

export async function mountSituation(box, p, base, { onChange, onBlocks } = {}) {
  if (selPhase(p) === 'brain') return mountBrainstorm(box, p, base, { onBlocks });
  box.innerHTML = '<p class="muted">A preparar o ponto de situação…</p>';
  const isMusic = hasMod(p, 'seguimento'); const withProps = hasMod(p, 'aderecos');
  const pre = p._preSit; p._preSit = null; // os dados pedidos pela visão geral só servem a primeira vez
  const [{ data: tasks }, { data: props }, { data: questions }, people, { data: tl }, ms, shoot] = await (pre || situationData(p));
  const st = { showResolved: false, questions: questions || [] };
  const all = tasks || [];
  const open = all.filter((t) => t.status !== 'done');
  const late = open.filter((t) => t.due && t.due < todayISO());
  const P = (props || []).filter((x) => !x.removed);
  const missing = P.filter((x) => !READY.has(x.status));
  const phases = tl?.[0]?.data?.phases || null;
  const depts = p.departments || [];
  const deptOf = (id) => depts.find((d) => d.id === id);
  const staff = people.filter((x) => x.role !== 'guest');
  const mile = milestone(p, phases);

  const draw = () => {
    const qOpen = st.questions.filter((q) => !q.resolved_at);
    const qDone = st.questions.filter((q) => q.resolved_at);
    const doneN = all.length - open.length, sh = shoot && shoot.total ? shoot : null;
    // o resumo da rodagem é da etapa Produção (ou de "todas" quando o projeto já está a filmar)
    const ph = selPhase(p), inProd = ph === 'prod' || (ph === 'all' && currentPhase(p) === 'prod');
    box.innerHTML = `<div data-lay>
      ${inProd ? `<div data-blk="prog"><section class="panel ov-prog">
        <div class="ov-pg"><div class="row between"><a href="${base}/rodagem"><strong>Planos</strong></a><span class="muted small">${sh ? `${sh.total - sh.filmed === 1 ? 'falta 1 plano' : `faltam ${sh.total - sh.filmed} planos`} · ${sh.filmed} de ${sh.total} filmados` : 'Ainda não há planos'}</span></div>
          <div class="bar big ok"><i style="width:${sh ? Math.round((sh.filmed / sh.total) * 100) : 0}%"></i></div></div>
        <div class="ov-pg ov-film"><div class="row between"><strong>Filme</strong><span class="ov-pct">${sh ? Math.round((sh.filmed / sh.total) * 100) : 0}%</span></div>
          <div class="bar big film"><i style="width:${sh ? Math.round((sh.filmed / sh.total) * 100) : 0}%"></i></div>
          <span class="muted small">${sh ? `${shoot.daysDone} de ${shoot.days} ${shoot.days === 1 ? 'dia de rodagem fechado' : 'dias de rodagem fechados'}` : 'Os planos marcados como filmados na Rodagem contam aqui.'}</span></div>
      </section></div>` : ''}
      ${inProd ? `<div data-blk="mapa">${shootMap(shoot, base)}</div>` : ''}
      <div data-blk="kpis"><div class="ov-kpis">
        <a class="ov-kpi ${late.length ? 'warn' : ''}" href="${base}/tarefas"><span class="k-ic">${ICON.task}</span><strong>${open.length}</strong><span>${open.length === 1 ? 'tarefa por fazer' : 'tarefas por fazer'}</span>${late.length ? `<em>${plural(late.length, 'atrasada', 'atrasadas')}</em>` : all.length ? `<em class="ok">${all.length - open.length} de ${all.length} feitas</em>` : ''}</a>
        ${withProps ? `<a class="ov-kpi ${missing.length ? 'warn' : ''}" href="${base}/aderecos"><span class="k-ic">${ICON.prop}</span><strong>${missing.length}</strong><span>${missing.length === 1 ? 'adereço em falta' : 'adereços em falta'}</span>${P.length ? `<em class="${missing.length ? '' : 'ok'}">${P.length - missing.length} de ${P.length} prontos</em>` : '<em>sem lista ainda</em>'}</a>` : ''}
        <div class="ov-kpi ${mile.late ? 'warn' : ''}"><span class="k-ic">${ICON.calendar || ICON.clock || ICON.task}</span><strong>${esc(mile.big)}</strong><span>${esc(mile.label)}</span></div>
        ${ms ? `<a class="ov-kpi" href="${base}/seguimento"><span class="k-ic">${ICON.music}</span><strong>${ms.scenes.length}</strong><span>${ms.scenes.length === 1 ? 'secção no seguimento' : 'secções no seguimento'}</span><em>${plural(ms.shots, 'plano', 'planos')}</em></a>` : ''}
      </div></div>

      <div data-blk="music"><section class="panel ov-music"><div class="row between"><h2 class="h3">Seguimento</h2><a class="small" href="${base}/seguimento">Abrir</a></div>${ms && ms.scenes.length ? trackHtml(ms.scenes, p.music?.duration, { base, compact: true }) : '<p class="muted small">Ainda não há secções no seguimento.</p>'}</section></div>

        <div data-blk="who"><section class="panel ov-who">
          ${(() => {
            // só as minhas tarefas (as minhas e as de toda a equipa); o resto vê-se em "Todas as tarefas"
            const me = state.user?.id; const mine = open.filter((t) => isMyTask(t, me)).sort((a, b) => (a.due || '9999').localeCompare(b.due || '9999'));
            const lateMine = mine.filter((t) => late.includes(t)).length; const others = open.length - mine.length;
            return `<div class="row between"><div class="row ovm-h"><h2 class="h3">As minhas tarefas</h2>${mine.length ? `<b class="pn-n">${mine.length}</b>` : ''}${lateMine ? `<span class="due due-late">${plural(lateMine, 'atrasada', 'atrasadas')}</span>` : ''}</div><a class="small" href="${base}/tarefas">Todas as tarefas${others ? ` (+${others} da equipa)` : ''}</a></div>
            ${mine.length ? `<ul class="ovp-t ovm-t">${mine.slice(0, 6).map((t) => { const du = dueInfo(t.due, t.status); const d = deptOf(t.department); return `<li><a href="${base}/tarefas">${d ? `<i class="dot" style="--g:${esc(d.color)}"></i>` : '<i class="dot"></i>'}<span>${esc(t.title)}</span>${t.for_all ? '<span class="muted small">toda a equipa</span>' : ''}${t.due ? `<span class="due due-${du.tone}">${esc(du.label)}</span>` : ''}</a></li>`; }).join('')}${mine.length > 6 ? `<li><a class="muted small" href="${base}/tarefas">e mais ${mine.length - 6}…</a></li>` : ''}</ul>`
              : `<div class="empty-box sm"><p>${open.length ? 'Não tens tarefas abertas.' : all.length ? 'Está tudo feito.' : 'Ainda não há tarefas.'}</p><a class="btn ghost" href="${base}/tarefas">${open.length ? 'Ver as da equipa' : `${ICON.plus} Distribuir tarefas`}</a></div>`}`;
          })()}
        </section></div>

        <div data-blk="crono"><section class="panel"><h2 class="h3">Cronograma</h2>${timelineHtml(p, phases, tl?.[0]?.data?.items || [])}</section></div>
          ${depts.length ? `<div data-blk="depts"><section class="panel"><h2 class="h3">Por departamento</h2><ul class="ov-depts">${depts.map((d) => { const dt = all.filter((t) => t.department === d.id); const done = dt.filter((t) => t.status === 'done').length; const q = qOpen.filter((x) => x.department === d.id).length;
              return `<li style="--g:${esc(d.color)}"><div class="row between small"><span><i class="dot"></i>${esc(d.name)}</span><span class="muted">${dt.length ? `${done}/${dt.length}` : '—'}${q ? ` · ${plural(q, 'questão', 'questões')}` : ''}</span></div><div class="bar"><i style="width:${dt.length ? Math.round((done / dt.length) * 100) : 0}%"></i></div></li>`; }).join('')}</ul></section></div>` : ''}


        ${true ? `<div data-blk="props"><section class="panel ov-props" data-gscroll data-ovprops>
          <a class="ovp-mini ${missing.length ? 'ovp-late' : ''}" href="${base}/aderecos"><strong>${missing.length}</strong><span class="ovp-ml"><span>${missing.length === 1 ? 'adereço em falta' : 'adereços em falta'}</span>${P.length ? `<em>${P.length - missing.length} de ${P.length} prontos</em>` : '<em>sem lista ainda</em>'}</span></a>
          <div class="ovp-full">
          <div class="row between"><span class="ovp-t"><h2 class="h3">Adereços em falta</h2>${missing.length ? `<span class="ovp-n">${missing.length}</span>` : ''}</span><a class="small" href="${base}/aderecos">Todos os adereços</a></div>
          ${P.length ? `<div class="bar ok"><i style="width:${Math.round(((P.length - missing.length) / P.length) * 100)}%"></i></div>
            ${missing.length ? `<ul class="ov-pl">${missing.map((x) => { const s = PROP_STATUS.find((y) => y[0] === x.status) || PROP_STATUS[0]; return `<li><a href="${base}/aderecos/${x.id}"><span>${esc(x.name)}</span><span class="pstat" style="--c:${s[2]}">${esc(s[1])}</span></a></li>`; }).join('')}</ul>` : '<p class="muted small">Está tudo pronto.</p>'}`
          : `<p class="muted small">Ainda não há adereços.</p><a class="btn ghost" href="${base}/aderecos">${ICON.plus} Juntar adereços</a>`}
          </div>
        </section></div>` : ''}
      </div>`;
    // blocos da visão geral: no Studio cada um é um elemento da grelha (onBlocks); fora disso, arrumação por colunas
    const defsStd = [
      { id: 'prog', label: 'Progresso da rodagem', w: 12, icon: ICON.check }, { id: 'mapa', label: 'Mapa de rodagem', w: 12, icon: ICON.calendar },
      { id: 'kpis', label: 'Números do projeto', w: 12, icon: ICON.list }, { id: 'music', label: 'Seguimento', w: 12, icon: ICON.music, off: !(ms && ms.scenes.length) },
      { id: 'who', label: 'As minhas tarefas', w: 7, icon: ICON.team }, { id: 'crono', label: 'Cronograma', w: 5, x: 7, icon: ICON.calendar }, { id: 'depts', label: 'Por departamento', w: 5, x: 7, icon: ICON.board, off: !all.some((t) => t.department) },
      { id: 'props', label: 'Adereços em falta', w: 5, x: 7, icon: ICON.prop, off: !withProps },
    ];
    const root = box.querySelector('[data-lay]');
    // adereços em falta: pequeno mostra só o número; maior mostra a lista (com scroll quando não cabe)
    root.querySelectorAll('[data-ovprops]').forEach((sec) => {
      const fit = () => { const mini = sec.clientWidth < 230 || (sec.style.height && sec.clientHeight < 150); sec.classList.toggle('is-mini', !!mini); };
      fit(); new ResizeObserver(fit).observe(sec);
    });
    if (onBlocks) {
      const els = new Map([...root.querySelectorAll(':scope > [data-blk]')].map((e) => [e.dataset.blk, e]));
      onBlocks(defsStd.filter((d) => els.has(d.id)).map((d) => ({ ...d, el: els.get(d.id) })));
    } else {
      mountLayout(root, { project: p, key: 'overview', title: 'vista geral', blocks: defsStd.map((d) => ({ id: d.id, label: d.label, pos: d.w === 12 ? 'full' : d.x ? 'right' : 'left' })) });
    }
    bind();
  };

  const bind = () => {
    box.querySelectorAll('[data-rday]').forEach((a) => a.addEventListener('click', () => { try { localStorage.setItem(`bg-rod:${p.id}`, a.dataset.rday); } catch { /* nada */ } }));
    box.querySelector('[data-jump]')?.addEventListener('click', (e) => { e.preventDefault(); box.querySelector('#ov-q')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); box.querySelector('[data-qadd] input')?.focus({ preventScroll: true }); });
    box.querySelector('[data-qadd]')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const f = Object.fromEntries(new FormData(e.target));
      if (!f.text.trim()) return;
      const { data, error } = await sb.from('project_questions').insert({ project_id: p.id, text: f.text.trim(), department: f.department || null, owner_id: f.owner_id || null }).select().single();
      if (error) return toast(error.message);
      st.questions.push(data); draw(); box.querySelector('[data-qadd] input').focus();
    });
    box.querySelectorAll('[data-qact]').forEach((b) => b.addEventListener('click', async () => {
      const act = b.dataset.qact;
      if (act === 'toggle') { st.showResolved = !st.showResolved; return draw(); }
      const q = st.questions.find((x) => x.id === b.closest('[data-q]')?.dataset.q); if (!q) return;
      if (act === 'del') { const at = st.questions.indexOf(q); const { error } = await sb.from('project_questions').delete().eq('id', q.id); if (error) return toast(error.message); st.questions.splice(at, 1); draw(); undoToast('Questão apagada.', async () => { const { error: e2 } = await sb.from('project_questions').insert(q); if (e2) return toast(e2.message); st.questions.splice(Math.min(at, st.questions.length), 0, q); if (box.isConnected) draw(); }); return; }
      if (act === 'reopen') { const { error } = await sb.from('project_questions').update({ resolved_at: null }).eq('id', q.id); if (error) return toast(error.message); q.resolved_at = null; return draw(); }
      if (act === 'resolve') {
        const m = modal(`<h2>Resolvida</h2><p class="muted">${esc(q.text)}</p><form class="stack"><div class="field"><label for="qa">O que ficou decidido (opcional)</label><textarea id="qa" rows="3" placeholder="ex: Licença pedida à câmara, chega dia 20."></textarea></div><div class="row end"><button type="button" class="btn ghost" data-close>Cancelar</button><button class="btn primary">Marcar como resolvida</button></div></form>`);
        m.el.querySelector('form').addEventListener('submit', async (e) => {
          e.preventDefault();
          const patch = { resolved_at: new Date().toISOString(), answer: m.el.querySelector('#qa').value.trim() || null };
          const { error } = await sb.from('project_questions').update(patch).eq('id', q.id);
          if (error) return toast(error.message);
          Object.assign(q, patch); m.close(); draw(); toast('Resolvida. Fica em "Ver as resolvidas".');
        });
      }
    }));
  };
  draw();
  return { reload: () => mountSituation(box, p, base, { onChange }) };
}

export { state };

// ---------- questões do projeto: botão "?" no banner, com a lista num painel ----------
// o que ainda está por decidir (autorizações, décors por confirmar, dúvidas para o cliente…): qualquer pessoa pergunta,
// quem trata marca como resolvida e escreve o que ficou decidido.
export function questionsButton(btn, p) {
  let qs = [], people = [], showDone = false, pop = null;
  const depts = p.departments || [];
  const deptOf = (id) => depts.find((d) => d.id === id);
  const label = () => { const n = qs.filter((q) => !q.resolved_at).length; btn.querySelector('span').textContent = n ? `${n} ${n === 1 ? 'questão' : 'questões'}` : 'Questões'; btn.classList.toggle('has', n > 0); };
  const load = async () => { const [{ data }, pp] = await Promise.all([sb.from('project_questions').select('*').eq('project_id', p.id).order('created_at'), loadPeople()]); qs = data || []; people = pp; label(); if (pop) draw(); };
  const close = () => { pop?.remove(); pop = null; btn.setAttribute('aria-expanded', 'false'); document.removeEventListener('pointerdown', out, true); document.removeEventListener('keydown', key, true); };
  const out = (e) => { if (pop && !pop.contains(e.target) && !btn.contains(e.target) && !e.target.closest('#modal')) close(); };
  const key = (e) => { if (e.key === 'Escape' && !document.querySelector('#modal.open')) close(); };
  const place = () => { const r = btn.getBoundingClientRect(); pop.style.top = `${r.bottom + 8}px`; pop.style.left = `${Math.max(12, Math.min(window.innerWidth - pop.offsetWidth - 12, r.left))}px`; };
  const draw = () => {
    const open = qs.filter((q) => !q.resolved_at), done = qs.filter((q) => q.resolved_at);
    const staff = people.filter((x) => x.role !== 'guest');
    pop.innerHTML = `<div class="row between"><strong>Questões do projeto</strong><button type="button" class="icon-btn sm" data-x aria-label="Fechar">${ICON.close}</button></div>
      <form class="pq-add" data-add><input name="text" placeholder="Escreve uma questão e carrega Enter" aria-label="Nova questão" autocomplete="off" required>
        <div class="pq-meta">${depts.length ? `<select name="department" aria-label="Departamento"><option value="">Departamento</option>${depts.map((d) => `<option value="${esc(d.id)}">${esc(d.name)}</option>`).join('')}</select>` : ''}
        <select name="owner_id" aria-label="Quem trata"><option value="">Quem trata</option>${staff.map((x) => `<option value="${x.id}">${esc(x.display_name)}</option>`).join('')}</select><button class="btn primary sm">Juntar</button></div></form>
      ${open.length ? `<ul class="pq-list">${open.map((q) => { const d = deptOf(q.department); const o = people.find((x) => x.id === q.owner_id); return `<li data-q="${q.id}">
          <button type="button" class="q-check" data-qa="resolve" title="Marcar como resolvida" aria-label="Marcar como resolvida">${ICON.circle || ''}</button>
          <span class="pq-main"><span>${esc(q.text)}</span><small class="muted">${[d?.name, o?.display_name, fmtDate(q.created_at)].filter(Boolean).map(esc).join(' · ')}</small></span>
          <button type="button" class="icon-btn sm" data-qa="del" aria-label="Apagar questão">${ICON.trash}</button></li>`; }).join('')}</ul>`
        : `<p class="muted small">${done.length ? 'Nada por decidir.' : 'Ainda não há questões. Aponta aqui autorizações, décors por confirmar, transportes, dúvidas para o cliente…'}</p>`}
      ${done.length ? `<button type="button" class="link-btn small" data-qa="toggle">${showDone ? 'Esconder' : 'Ver'} as resolvidas (${done.length})</button>
        ${showDone ? `<ul class="pq-list done">${done.map((q) => `<li data-q="${q.id}"><button type="button" class="q-check on" data-qa="reopen" aria-label="Reabrir">${ICON.done || '✓'}</button><span class="pq-main"><span>${esc(q.text)}</span>${q.answer ? `<small>${esc(q.answer)}</small>` : ''}<small class="muted">Resolvida a ${fmtDate(q.resolved_at)}</small></span></li>`).join('')}</ul>` : ''}` : ''}`;
    place();
    pop.querySelector('[data-x]').addEventListener('click', close);
    const f = pop.querySelector('[data-add]');
    f.addEventListener('submit', async (e) => {
      e.preventDefault(); const v = Object.fromEntries(new FormData(f)); if (!v.text.trim()) return;
      const { data, error } = await sb.from('project_questions').insert({ project_id: p.id, text: v.text.trim(), department: v.department || null, owner_id: v.owner_id || null }).select().single();
      if (error) return toast(error.message);
      qs.push(data); label(); draw(); pop.querySelector('[data-add] input').focus();
    });
    pop.querySelectorAll('[data-qa]').forEach((b) => b.addEventListener('click', async () => {
      const act = b.dataset.qa;
      if (act === 'toggle') { showDone = !showDone; return draw(); }
      const q = qs.find((x) => x.id === b.closest('[data-q]')?.dataset.q); if (!q) return;
      if (act === 'del') { const at = qs.indexOf(q); const { error } = await sb.from('project_questions').delete().eq('id', q.id); if (error) return toast(error.message); qs.splice(at, 1); label(); draw(); undoToast('Questão apagada.', async () => { const { error: e2 } = await sb.from('project_questions').insert(q); if (e2) return toast(e2.message); qs.splice(Math.min(at, qs.length), 0, q); label(); if (pop?.isConnected) draw(); }); return; }
      if (act === 'reopen') { const { error } = await sb.from('project_questions').update({ resolved_at: null }).eq('id', q.id); if (error) return toast(error.message); q.resolved_at = null; label(); return draw(); }
      const m = modal(`<h2>Resolvida</h2><p class="muted">${esc(q.text)}</p><form class="stack"><div class="field"><label for="qa">O que ficou decidido (opcional)</label><textarea id="qa" rows="3" placeholder="ex: Licença pedida à câmara, chega dia 20."></textarea></div><div class="row end"><button type="button" class="btn ghost" data-close>Cancelar</button><button class="btn primary">Marcar como resolvida</button></div></form>`);
      m.el.querySelector('form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const patch = { resolved_at: new Date().toISOString(), answer: m.el.querySelector('#qa').value.trim() || null };
        const { error } = await sb.from('project_questions').update(patch).eq('id', q.id);
        if (error) return toast(error.message);
        Object.assign(q, patch); m.close(); label(); draw(); toast('Resolvida. Fica em "Ver as resolvidas".');
      });
    }));
  };
  btn.addEventListener('click', () => {
    if (pop) return close();
    document.querySelector('.pm-tpop')?.remove();
    pop = document.createElement('div'); pop.className = 'pm-tpop pq-pop'; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', 'Questões do projeto');
    document.body.append(pop); btn.setAttribute('aria-expanded', 'true'); draw();
    setTimeout(() => { document.addEventListener('pointerdown', out, true); document.addEventListener('keydown', key, true); });
    pop.querySelector('[data-add] input').focus();
  });
  load();
  return { close };
}

import { collabDoc } from './collab.js';
import { sb, esc, undoToast, modal, ICON, todayISO, DB_SCHEMA, whoChips } from './lib.js';
import { loadPeople, editTask } from './tasks.js';
import { shootDays } from './shootdays.js';
import { availBoard, teamOf, freeHtml, isEpoca, epocaRange } from './avail.js';

// Calendário do projeto: um mês de cada vez, com
// - os prazos das tarefas do projeto (clicar abre a tarefa),
// - os dias de rodagem (do plano de rodagem),
// - as etapas do cronograma (se o projeto tiver),
// - eventos e notas próprios, num dia ou num intervalo de dias (guardados em boards.data.events).
// Para criar: clicar num dia, ou arrastar por vários dias, ou "Novo evento".
// Ao juntar ou abrir um evento mostra quem da equipa está disponível nesses dias (avail.js).
// Com { mode: 'avail' } é o calendário das disponibilidades da equipa (página Equipa e disponibilidades).
const COLORS = ['#2B7FFF', '#E5484D', '#E3B341', '#2FB67C', '#9B6CFF', '#F08A24', '#E05FA8', '#8A8A99'];
const PHASE = { brain: ['Brainstorm', '#A78BFA'], pre: ['Pré-produção', '#7C5CFF'], prod: ['Produção', '#F08A24'], post: ['Pós-produção', '#2FB67C'], dist: ['Distribuição', '#1F8A8A'] };
const MONTHS = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const WD = ['seg', 'ter', 'qua', 'qui', 'sex', 'sáb', 'dom'];
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const dt = (s) => new Date(s + 'T12:00:00');
const add = (s, n) => { const d = dt(s); d.setDate(d.getDate() + n); return iso(d); };
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : 'e' + Math.random().toString(36).slice(2, 12));
const fmt = (s) => dt(s).toLocaleDateString('pt-PT', { day: 'numeric', month: 'short' });

export async function calendarTool(box, p, tool, opts = {}) {
  const AV = opts.mode === 'avail';
  const canEdit = p.canEdit !== false;
  const data = { events: [], ...(tool.data || {}) };
  const st = { month: null, tasks: [], people: [], shoot: [], members: [], av: null, only: '', show: { tasks: true, shoot: true, phases: true, events: true, avail: false }, dead: false };
  try { Object.assign(st.show, JSON.parse(localStorage.getItem(`portal-cal-${tool.id}`) || '{}')); } catch { /* nada */ }
  const today = todayISO();
  st.month = (localStorage.getItem(`portal-calm-${tool.id}`) || today).slice(0, 7);
  // várias pessoas no mesmo calendário: as mudanças juntam-se (collab.js)
  const cdoc = collabDoc({ id: tool.id, at: tool.updated_at || null, get: () => data, redraw: () => draw(), root: box });
  const save = async () => { await cdoc.write(); tool.data = data; };
  async function load() {
    const [{ data: tasks }, people, sd, avb] = await Promise.all([
      AV ? { data: [] } : sb.from('tasks').select('*').eq('project_id', p.id).not('due', 'is', null), loadPeople(),
      AV ? [] : shootDays(p).catch(() => []), AV ? null : availBoard(p).catch(() => null)]);
    if (st.dead) return;
    st.tasks = tasks || []; st.people = people || []; st.shoot = (sd || []).filter((x) => x.date);
    st.members = await teamOf(p, st.people).catch(() => []);
    st.av = AV ? null : avb ? (avb.data?.events || []) : null;
    if (st.dead) return;
    draw();
  }

  // tudo o que aparece no mês, como barras (intervalos) e marcas (um dia)
  function entries(from, to) {
    const bars = [], dots = [];
    const mem = (id) => st.members.find((x) => x.id === id);
    const avEntry = (e, click) => { const m = mem((e.who || [])[0]); const b = e.end || e.start; if (b < from || e.start > to) return; (b > e.start ? bars : dots).push({ k: 'avail', a: e.start, b, title: `${m ? m.first : 'Equipa'} · ${e.title || (e.state === 'part' ? 'parte do dia' : 'indisponível')}`, color: m ? m.color : '#8A8A99', id: click ? e.id : null, part: e.state === 'part' }); };
    if (AV) { data.events.filter((e) => !st.only || (e.who || []).includes(st.only)).forEach((e) => avEntry(e, true)); return { bars, dots }; }
    if (st.show.avail && st.av) st.av.filter((e) => (e.who || []).length).forEach((e) => avEntry(e, false));
    if (st.show.phases && p._tlPhases) Object.entries(p._tlPhases).forEach(([k, r]) => { if (Array.isArray(r) && r[0] && r[1] && r[1] >= from && r[0] <= to) bars.push({ k: 'phase', a: r[0], b: r[1], title: PHASE[k]?.[0] || k, color: PHASE[k]?.[1] || '#8A8A99' }); });
    if (st.show.events) data.events.forEach((e) => { if (!AV && isEpoca(e)) return; const b = e.end || e.start; if (b >= from && e.start <= to) (b > e.start ? bars : dots).push({ k: 'event', a: e.start, b, title: e.title, color: e.color || COLORS[0], id: e.id, notes: e.notes }); });
    if (st.show.shoot) {
      const days = [...st.shoot].sort((x, y) => x.date.localeCompare(y.date)); let cur = null; const runs = [];
      days.forEach((x) => { if (cur && add(cur.b, 1) >= x.date) { cur.b = x.date; cur.n.push(x.day); } else { cur = { a: x.date, b: x.date, n: [x.day] }; runs.push(cur); } });
      runs.forEach((r) => { if (r.b >= from && r.a <= to) (r.b > r.a ? bars : dots).push({ k: 'shoot', a: r.a, b: r.b, title: `Rodagem · ${r.n.length > 1 ? `dias ${r.n[0]}–${r.n[r.n.length - 1]}` : `dia ${r.n[0]}`}`, color: '#E5484D' }); });
    }
    if (p.ends_on && p.ends_on >= from && p.ends_on <= to) dots.push({ k: 'deadline', a: p.ends_on, b: p.ends_on, title: 'Entrega do projeto', color: '#E5484D' });
    if (st.show.tasks) st.tasks.forEach((t) => { if (t.due >= from && t.due <= to) dots.push({ k: 'task', a: t.due, b: t.due, title: t.title, t }); });
    return { bars, dots };
  }

  function draw() {
    if (st.dead) return;
    const [y, m] = st.month.split('-').map(Number);
    const first = new Date(y, m - 1, 1); const off = (first.getDay() + 6) % 7;
    const start = iso(new Date(y, m - 1, 1 - off));
    const weeks = Math.ceil((off + new Date(y, m, 0).getDate()) / 7);
    const end = add(start, weeks * 7 - 1);
    const { bars, dots } = entries(start, end);
    const weekHtml = (w) => {
      const ws = add(start, w * 7), we = add(ws, 6);
      // faixas: cada barra ocupa a primeira faixa livre
      const lanes = []; const placed = [];
      bars.filter((b) => b.b >= ws && b.a <= we).sort((a, b) => a.a.localeCompare(b.a) || b.b.localeCompare(a.b)).forEach((b) => {
        const s = Math.max(0, Math.round((dt(b.a) - dt(ws)) / 864e5)), e = Math.min(6, Math.round((dt(b.b) - dt(ws)) / 864e5));
        let lane = lanes.findIndex((l) => l.every(([x, z]) => e < x || s > z)); if (lane < 0) { lane = lanes.length; lanes.push([]); }
        lanes[lane].push([s, e]); placed.push({ ...b, s, e, lane, cutL: b.a < ws, cutR: b.b > we });
      });
      const days = Array.from({ length: 7 }, (_, i) => add(ws, i));
      return `<div class="cal-week" style="--lanes:${lanes.length}">
        <div class="cal-bg">${days.map((d) => `<div class="cal-day ${d.slice(0, 7) !== st.month ? 'out' : ''} ${d === today ? 'today' : ''} ${d.slice(5) && (dt(d).getDay() % 6 === 0) ? 'wkend' : ''}" data-d="${d}"></div>`).join('')}</div>
        <div class="cal-fg">
          ${days.map((d, i) => `<span class="cal-n ${d === today ? 'today' : ''}" style="grid-column:${i + 1};grid-row:1">${dt(d).getDate() === 1 ? `${dt(d).getDate()} ${MONTHS[dt(d).getMonth()].slice(0, 3)}` : dt(d).getDate()}</span>`).join('')}
          ${placed.map((b) => `<button type="button" class="cal-bar k-${b.k} ${b.part ? 'avw-p' : ''} ${b.cutL ? 'cut-l' : ''} ${b.cutR ? 'cut-r' : ''}" style="grid-column:${b.s + 1} / ${b.e + 2};grid-row:${b.lane + 2};--c:${esc(b.color)}" ${b.id ? `data-ev="${b.id}"` : ''} title="${esc(b.title)} · ${fmt(b.a)} – ${fmt(b.b)}${b.notes ? `\n${esc(b.notes)}` : ''}">${esc(b.title)}</button>`).join('')}
          ${days.map((d, i) => { const ds = dots.filter((x) => x.a === d); return `<div class="cal-dots" style="grid-column:${i + 1};grid-row:${lanes.length + 2}">${ds.slice(0, 5).map((x) => x.k === 'task'
            ? `<button type="button" class="cal-task s-${x.t.status}" data-task="${x.t.id}" title="Prazo: ${esc(x.title)}">${x.t.status === 'done' ? ICON.check : '<i></i>'}<span>${esc(x.title)}</span>${whoChips(x.t, st.people, { names: false })}</button>`
            : `<button type="button" class="cal-chip k-${x.k}" style="--c:${esc(x.color)}" ${x.id ? `data-ev="${x.id}"` : ''} title="${esc(x.title)}${x.notes ? `\n${esc(x.notes)}` : ''}"><i></i><span>${esc(x.title)}</span></button>`).join('')}${ds.length > 5 ? `<button type="button" class="cal-more" data-day="${d}">+${ds.length - 5}</button>` : ''}</div>`; }).join('')}
        </div></div>`;
    };
    const toggles = AV ? [] : [['events', 'Eventos e notas'], ['tasks', 'Prazos das tarefas'], ['shoot', 'Rodagem'], ['phases', 'Etapas'], ...(st.av && st.members.length ? [['avail', 'Indisponibilidades da equipa']] : [])];
    const who = AV ? `<div class="avw-ppl" role="group" aria-label="Ver só uma pessoa"><button type="button" class="avw-pp ${!st.only ? 'on' : ''}" data-only="">Todos</button>${st.members.map((m) => `<button type="button" class="avw-pp ${st.only === m.id ? 'on' : ''}" data-only="${m.id}"><i style="--c:${esc(m.color)}"></i>${esc(m.first)}</button>`).join('')}</div>` : '';
    box.innerHTML = `<div class="cal">
      <div class="cal-head">
        <div class="cal-nav"><button type="button" class="icon-btn" data-mv="-1" aria-label="Mês anterior">${ICON.back}</button><h2>${MONTHS[m - 1]} <span>${y}</span></h2><button type="button" class="icon-btn cal-fwd" data-mv="1" aria-label="Mês seguinte">${ICON.back}</button><button type="button" class="btn ghost sm" data-today>Hoje</button></div>
        ${who}<div class="cal-tg" role="group" aria-label="Mostrar" ${toggles.length ? '' : 'hidden'}>${toggles.map(([k, l]) => `<label class="cal-t k-${k}"><input type="checkbox" data-show="${k}" ${st.show[k] ? 'checked' : ''}><span>${l}</span></label>`).join('')}</div>
        <div class="row cal-acts">${AV ? '' : `<button type="button" class="btn ghost" data-gcal title="Ver estas datas no Google Calendar, no iPhone ou no Outlook">${ICON.calendar} No teu calendário</button>`}
        ${canEdit ? `<button type="button" class="btn primary" data-new>${ICON.plus} ${AV ? 'Marcar indisponibilidade' : 'Novo evento'}</button>` : ''}</div>
      </div>
      ${epocasHtml(y, m)}
      <div class="cal-grid"><div class="cal-wd">${WD.map((d) => `<span>${d}</span>`).join('')}</div>${Array.from({ length: weeks }, (_, w) => weekHtml(w)).join('')}</div>
      ${canEdit ? `<p class="muted small cal-hint">${AV ? 'Clica num dia (ou arrasta por vários) para marcar quando não estás disponível.' : 'Clica num dia para juntar um evento ou uma nota; arrasta por vários dias para um intervalo.'}</p>` : ''}
    </div>`;
  }

  // épocas do mês (eventos longos): uma faixa por cima da grelha, em vez de ocuparem os dias
  function epocasHtml(y, m) {
    if (AV || !st.show.events) return '';
    const a = `${y}-${String(m).padStart(2, '0')}-01`, b = iso(new Date(y, m, 0));
    const list = data.events.filter((e) => isEpoca(e) && (e.end || e.start) >= a && e.start <= b);
    if (!list.length) return '';
    const now = today >= a && today <= b;
    return `<div class="cal-ep"><span class="cal-ep-h">${now ? 'Estamos em' : 'Neste mês'}</span>${list.map((e) => `<button type="button" class="cal-ep-i" style="--c:${esc(e.color || COLORS[0])}" data-ev="${e.id}" title="${esc(e.notes || '')}"><i></i><b>${esc(e.title)}</b><span>${esc(epocaRange(e))}</span></button>`).join('')}</div>`;
  }
  function eventModal(ev, preset = {}) {
    if (AV) return availModal(ev, preset);
    const isNew = !ev; ev = ev || { id: uid(), title: '', start: preset.start || today, end: preset.end || preset.start || today, color: COLORS[0], notes: '' };
    const m = modal(`<h2>${isNew ? 'Novo evento' : 'Evento'}</h2><form class="stack">
      <div class="field"><label for="ce-t">Título</label><input id="ce-t" name="title" value="${esc(ev.title)}" required placeholder="Ex.: Repérage na Nazaré, Entrega do tratamento, Reunião com a junta"></div>
      <div class="grid2"><div class="field"><label for="ce-s">De</label><input id="ce-s" name="start" type="date" value="${esc(ev.start)}" required></div><div class="field"><label for="ce-e">Até</label><input id="ce-e" name="end" type="date" value="${esc(ev.end || ev.start)}"></div></div>
      ${st.members.length ? '<div class="field avw-box" data-avwho></div>' : ''}
      <div class="field"><span class="label">Cor</span><div class="look-sw">${COLORS.map((c) => `<label class="look-c ${c === ev.color ? 'on' : ''}" style="--c:${c}"><input type="radio" name="color" value="${c}" ${c === ev.color ? 'checked' : ''} class="vh">&nbsp;</label>`).join('')}</div></div>
      <label class="row cal-ep-chk"><input type="checkbox" name="epoca" ${!isNew && isEpoca(ev) ? 'checked' : ''}> <span>É uma época (ex.: ondas gigantes): aparece no topo do calendário, não nos dias</span></label>
      <div class="field"><label for="ce-n">Notas</label><textarea id="ce-n" name="notes" rows="4">${esc(ev.notes || '')}</textarea></div>
      <div class="row between">${!isNew && canEdit ? `<button type="button" class="btn ghost danger-text" data-del>${ICON.trash} Apagar</button>` : '<span></span>'}<div class="row"><button type="button" class="btn ghost" data-close>Cancelar</button>${canEdit ? `<button class="btn primary">${isNew ? 'Juntar' : 'Guardar'}</button>` : ''}</div></div>
    </form>`);
    m.el.querySelectorAll('[name=color]').forEach((r) => r.addEventListener('change', () => m.el.querySelectorAll('.look-c').forEach((l) => l.classList.toggle('on', l.contains(r)))));
    const s = m.el.querySelector('#ce-s'), e = m.el.querySelector('#ce-e');
    const wbox = m.el.querySelector('[data-avwho]');
    const showFree = () => { if (wbox && s.value) wbox.innerHTML = `<span class="label">Quem está disponível</span>${freeHtml(st.av, st.members, s.value, e.value && e.value > s.value ? e.value : s.value, `#/p/${p.id}`)}`; };
    s.addEventListener('change', () => { if (!e.value || e.value < s.value) e.value = s.value; showFree(); });
    e.addEventListener('change', showFree); s.addEventListener('input', showFree); e.addEventListener('input', showFree); showFree();
    setTimeout(() => m.el.querySelector('#ce-t')?.focus(), 30);
    m.el.querySelector('form').addEventListener('submit', async (x) => {
      x.preventDefault(); const f = Object.fromEntries(new FormData(x.target));
      const title = String(f.title).trim(); if (!title || !f.start) return;
      const next = { ...ev, title, start: f.start, end: f.end && f.end > f.start ? f.end : f.start, color: f.color || ev.color, notes: String(f.notes || '').trim(), epoca: f.epoca === 'on' };
      const i = data.events.findIndex((z) => z.id === ev.id); if (i >= 0) data.events[i] = next; else data.events.push(next);
      m.close(); st.month = next.start.slice(0, 7); draw(); await save();
    });
    m.el.querySelector('[data-del]')?.addEventListener('click', async () => {
      m.close(); const at = data.events.findIndex((z) => z.id === ev.id); const gone = data.events[at];
      data.events = data.events.filter((z) => z.id !== ev.id); draw(); await save();
      if (gone) undoToast(`"${ev.title}" apagado do calendário.`, async () => { data.events.splice(Math.min(at, data.events.length), 0, gone); draw(); await save(); });
    });
  }
  // marcar uma indisponibilidade (calendário das disponibilidades)
  function availModal(ev, preset = {}) {
    const isNew = !ev; const me = st.members.find((x) => x.id === opts.me);
    ev = ev || { id: uid(), who: [(st.only && st.members.some((x) => x.id === st.only) ? st.only : me?.id) || st.members[0]?.id].filter(Boolean), state: 'out', title: '', start: preset.start || today, end: preset.end || preset.start || today };
    const cur = (ev.who || [])[0] || '';
    const m = modal(`<h2>${isNew ? 'Marcar indisponibilidade' : 'Indisponibilidade'}</h2><form class="stack">
      <div class="field"><label for="ca-w">Quem</label><select id="ca-w" name="who">${st.members.map((x) => `<option value="${x.id}" ${x.id === cur ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}<option value="" ${!cur ? 'selected' : ''}>Equipa toda (só uma nota)</option></select></div>
      <div class="grid2"><div class="field"><label for="ca-s">De</label><input id="ca-s" name="start" type="date" value="${esc(ev.start)}" required></div><div class="field"><label for="ca-e">Até</label><input id="ca-e" name="end" type="date" value="${esc(ev.end || ev.start)}"></div></div>
      <div class="field"><span class="label">Como</span><div class="row wrap-gap"><label class="row avw-r"><input type="radio" name="state" value="out" ${ev.state !== 'part' ? 'checked' : ''}> Indisponível</label><label class="row avw-r"><input type="radio" name="state" value="part" ${ev.state === 'part' ? 'checked' : ''}> Só parte do dia</label></div></div>
      <div class="field"><label for="ca-t">Nota</label><input id="ca-t" name="title" value="${esc(ev.title || '')}" maxlength="80" placeholder="Ex.: viagem, outra rodagem, só de manhã"></div>
      <div class="row between">${!isNew && canEdit ? `<button type="button" class="btn ghost danger-text" data-del>${ICON.trash} Apagar</button>` : '<span></span>'}<div class="row"><button type="button" class="btn ghost" data-close>Cancelar</button>${canEdit ? `<button class="btn primary">${isNew ? 'Marcar' : 'Guardar'}</button>` : ''}</div></div>
    </form>`);
    const s = m.el.querySelector('#ca-s'), e = m.el.querySelector('#ca-e');
    s.addEventListener('change', () => { if (!e.value || e.value < s.value) e.value = s.value; });
    m.el.querySelector('form').addEventListener('submit', async (x) => {
      x.preventDefault(); const f = Object.fromEntries(new FormData(x.target)); if (!f.start) return;
      const next = { ...ev, who: f.who ? [f.who] : [], state: f.state === 'part' ? 'part' : 'out', title: String(f.title || '').trim(), start: f.start, end: f.end && f.end > f.start ? f.end : f.start };
      delete next.color;
      const i = data.events.findIndex((z) => z.id === ev.id); if (i >= 0) data.events[i] = next; else data.events.push(next);
      m.close(); st.month = next.start.slice(0, 7); draw(); await save();
    });
    m.el.querySelector('[data-del]')?.addEventListener('click', async () => {
      m.close(); const at = data.events.findIndex((z) => z.id === ev.id); const gone = data.events[at];
      data.events = data.events.filter((z) => z.id !== ev.id); draw(); await save();
      if (gone) undoToast('Indisponibilidade apagada.', async () => { data.events.splice(Math.min(at, data.events.length), 0, gone); draw(); await save(); });
    });
  }
  function dayModal(d) {
    const { bars, dots } = entries(d, d); const all = [...(AV ? [] : data.events.filter((e) => isEpoca(e) && (e.end || e.start) >= d && e.start <= d).map((e) => ({ title: `Época: ${e.title}`, color: e.color }))), ...bars, ...dots];
    const m = modal(`<h2>${dt(d).toLocaleDateString('pt-PT', { weekday: 'long', day: 'numeric', month: 'long' })}</h2>
      <ul class="cal-daylist">${all.map((x) => `<li><i style="background:${esc(x.color || 'var(--blue)')}"></i>${esc(x.title)}${x.k === 'task' ? ' <span class="muted small">· prazo</span>' : ''}</li>`).join('')}</ul>
      ${!AV && st.members.length ? `<div class="avw-box">${freeHtml(st.av, st.members, d, d, `#/p/${p.id}`)}</div>` : ''}
      <div class="row end">${canEdit ? `<button type="button" class="btn ghost" data-add>${ICON.plus} Novo evento neste dia</button>` : ''}<button type="button" class="btn primary" data-close>Fechar</button></div>`);
    m.el.querySelector('[data-add]')?.addEventListener('click', () => { m.close(); eventModal(null, { start: d }); });
  }

  // cliques e arrastar para escolher vários dias
  let drag = null; let tapDay = null;
  const dayAt = (x, y) => document.elementsFromPoint(x, y).find((el) => el.classList?.contains('cal-day'))?.dataset.d;
  const mark = () => box.querySelectorAll('.cal-day').forEach((el) => { const d = el.dataset.d; el.classList.toggle('sel', !!drag && d >= (drag.a < drag.b ? drag.a : drag.b) && d <= (drag.a < drag.b ? drag.b : drag.a)); });
  box.addEventListener('pointerdown', (e) => {
    const cell = e.target.closest('.cal-day'); if (!cell || !canEdit || e.button !== 0) return;
    if (e.pointerType !== 'mouse') { tapDay = cell.dataset.d; return; } // no telemóvel: tocar abre o dia, arrastar continua a deslizar a página
    drag = { a: cell.dataset.d, b: cell.dataset.d }; mark(); e.preventDefault();
  });
  window.addEventListener('pointermove', onMove); window.addEventListener('pointerup', onUp);
  function onMove(e) { if (!drag) return; const d = dayAt(e.clientX, e.clientY); if (d && d !== drag.b) { drag.b = d; mark(); } }
  function onUp() { if (!drag) return; const a = drag.a < drag.b ? drag.a : drag.b, b = drag.a < drag.b ? drag.b : drag.a; drag = null; mark(); eventModal(null, { start: a, end: b }); }
  box.addEventListener('click', (e) => { if (e.target.closest('[data-gcal]')) import('./gcal.js').then((g) => g.calendarLinkPanel(p)); });
  box.addEventListener('click', (e) => {
    const mv = e.target.closest('[data-mv]'); if (mv) { const [y, m] = st.month.split('-').map(Number); const d = new Date(y, m - 1 + Number(mv.dataset.mv), 1); st.month = iso(d).slice(0, 7); try { localStorage.setItem(`portal-calm-${tool.id}`, st.month); } catch { /* nada */ } return draw(); }
    if (e.target.closest('[data-today]')) { st.month = today.slice(0, 7); return draw(); }
    const on = e.target.closest('[data-only]'); if (on) { st.only = on.dataset.only; return draw(); }
    if (e.target.closest('[data-new]')) return eventModal(null, { start: today < st.month + '-01' || today.slice(0, 7) !== st.month ? st.month + '-01' : today });
    const ev = e.target.closest('[data-ev]'); if (ev) return eventModal(data.events.find((x) => x.id === ev.dataset.ev));
    const tk = e.target.closest('[data-task]'); if (tk) { const t = st.tasks.find((x) => x.id === tk.dataset.task); if (t) editTask(t, { tasks: st.tasks, people: st.people, projects: new Map([[p.id, p]]) }, () => { st.tasks = st.tasks.filter((x) => x.due); draw(); }); return; }
    const more = e.target.closest('[data-day]'); if (more) return dayModal(more.dataset.day);
    const cell = e.target.closest('.cal-day'); if (cell && tapDay === cell.dataset.d) { tapDay = null; eventModal(null, { start: cell.dataset.d }); }
  });
  box.addEventListener('change', (e) => {
    const s = e.target.closest('[data-show]'); if (!s) return;
    st.show[s.dataset.show] = s.checked; try { localStorage.setItem(`portal-cal-${tool.id}`, JSON.stringify(st.show)); } catch { /* nada */ } draw();
  });
  const reload = () => { clearTimeout(ch._t); ch._t = setTimeout(load, 600); };
  const ch = sb.channel('cal-' + tool.id + Math.random().toString(36).slice(2))
    .on('postgres_changes', { event: '*', schema: DB_SCHEMA, table: 'tasks', filter: `project_id=eq.${p.id}` }, reload)
    .subscribe();
  const obs = new MutationObserver(() => { if (!document.body.contains(box)) { st.dead = true; sb.removeChannel(ch); window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); obs.disconnect(); } });
  obs.observe(document.body, { childList: true, subtree: true });
  box.innerHTML = '<p class="muted">A carregar…</p>';
  load();
}
// para o resumo noutros sítios: eventos de um calendário entre duas datas
export const calendarEvents = (tool, from, to) => (tool.data?.events || []).filter((e) => (e.end || e.start) >= from && e.start <= to);

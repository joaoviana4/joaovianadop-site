import { saveLater, sb, esc, toast, undoToast, modal, ICON, isFolded, setFolded, avImg, initials, sidePanel, popover } from './lib.js';
import { loadPeople } from './tasks.js';
import { collabDoc, redrawKeepingFocus } from './collab.js';

// Reuniões (ferramenta "meetings"): cada reunião é uma coluna — Reunião 1, Reunião 2… — com a data, as questões a falar
// e, depois de feita, o que se decidiu em cada uma (a ata). Prepara-se e escreve-se a ata num painel lateral,
// com dois separadores: Preparar (as questões) e Ata (a decisão de cada uma, como um documento).
// boards.data = { meetings: [{ id, title, date, time, place, people: [userId], items: [{ id, q, a, dept, from?, src?, resolved? }], notes }] }
// src: de onde veio a questão quando foi buscada ao "+": { t: 'task' | 'pq', id, label } — uma tarefa (cena do Brainstorm
// ou tema) ou uma questão da vista geral. Na ata pode dar-se como resolvida lá também.

const rid = () => (crypto.randomUUID ? crypto.randomUUID() : 'm' + Math.random().toString(36).slice(2, 12));
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const MES3 = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const DIAS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const fmtDay = (iso) => { if (!iso) return 'Sem data'; const d = new Date(iso + 'T00:00:00'); return `${d.getDate()} de ${MESES[d.getMonth()]} de ${d.getFullYear()}`; };
const pillDay = (m) => { if (!m.date) return ''; const d = new Date(m.date + 'T00:00:00'); return `${cap(DIAS[d.getDay()].slice(0, 3))}., ${d.getDate()} ${MES3[d.getMonth()]}${m.time ? ` · ${m.time}` : ''}`; };
const longDay = (m) => { if (!m.date) return ''; const d = new Date(m.date + 'T00:00:00'); return `${cap(DIAS[d.getDay()])}, ${d.getDate()} de ${MESES[d.getMonth()]}${d.getFullYear() !== new Date().getFullYear() ? ` de ${d.getFullYear()}` : ''}${m.time ? ` · ${m.time}` : ''}`; };
const andList = (l) => (l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} e ${l[l.length - 1]}`);
const answered = (it) => !!(it.a || '').trim();
const CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const PIN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>';
const CAL = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>';
const PPL = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="9" r="3.2"/><circle cx="16.5" cy="10" r="2.6"/><path d="M3.5 19c.8-3 3-4.6 5.5-4.6s4.7 1.6 5.5 4.6M14.5 15.2c2.6-.4 4.8 1 5.6 3.8"/></svg>';
const PLUS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
const SEARCH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>';

export async function reunioesTool(box, p, tool) {
  const canEdit = p.canEdit !== false;
  const depts = p.departments || [];
  const st = { data: { meetings: [], ...(tool.data || {}) }, people: [], tab: {}, openCount: null };
  if (!Array.isArray(st.data.meetings)) st.data.meetings = [];
  const M = () => st.data.meetings;
  // várias pessoas na mesma reunião (ex.: durante a própria reunião): as mudanças juntam-se e aparecem aos outros (collab.js)
  const cdoc = collabDoc({ id: tool.id, at: tool.updated_at || null, get: () => st.data, redraw: () => draw(), root: box, onRemote: () => st.onRemote?.() });
  const saveNow = async () => { tool.data = st.data; await cdoc.write(); };
  const save = saveLater(saveNow, 600);
  const nameOf = (m) => m.title || `Reunião ${M().indexOf(m) + 1}`;
  const numOf = (m) => `Reunião ${M().indexOf(m) + 1}`;
  const personOf = (id) => st.people.find((x) => x.id === id);
  const deptOf = (id) => depts.find((d) => d.id === id);
  const av = (x) => `<span class="avatar sm" style="--c:${esc(x.color || '#888')}${avImg(x)}">${esc(initials(x.display_name))}</span>`;
  const whoOf = (m) => (m.people || []).map(personOf).filter(Boolean);
  // nomes curtos para a ata: "João, Margarida, Maria B., Maria F. e Vasco"
  const shortNames = (list) => {
    const first = (x) => String(x.display_name || '').trim().split(/\s+/)[0];
    return list.map((x) => { const f = first(x); const twins = list.filter((y) => first(y) === f).length > 1; const last = String(x.display_name || '').trim().split(/\s+/).slice(1).pop(); return twins && last ? `${f} ${last[0]}.` : f; });
  };
  const meta = (it) => { const d = deptOf(it.dept); return [d ? `<span class="po-dot" style="--dc:${esc(d.color || '#888')}"></span>${esc(d.name)}` : '', it.src?.label ? esc(it.src.label) : ''].filter(Boolean).join(' · '); };

  // ---------- coluna de cada reunião ----------
  const status = (m) => {
    const n = m.items.length, a = m.items.filter(answered).length;
    if (!n && !(m.notes || '').trim()) return ['prep', 'Por preparar'];
    if (m.date && m.date > today()) return ['next', 'Marcada'];
    if (n && a === n) return ['done', 'Ata fechada'];
    if (a || (m.notes || '').trim()) return ['half', `${a} de ${n} respondidas`];
    return ['next', m.date === today() ? 'Hoje' : 'Por fazer'];
  };
  const qline = (it) => `<li class="mt-q ${answered(it) ? 'ok' : ''}"><span class="mt-qq">${esc(it.q || 'Questão sem texto')}${deptOf(it.dept) ? ` <span class="dchip" style="--dc:${esc(deptOf(it.dept).color || '#888')}">${esc(deptOf(it.dept).name)}</span>` : ''}</span>
      ${answered(it) ? `<span class="mt-qa">${esc(it.a)}</span>` : '<span class="mt-qa none">Por responder</span>'}</li>`;
  const column = (m) => {
    const fold = isFolded(m.id); const [tone, label] = status(m);
    const who = whoOf(m);
    const n = m.items.length, a = m.items.filter(answered).length;
    return `<section class="es-col mt-col ${fold ? 'folded' : ''}" data-mt="${m.id}">
      <header class="es-h">
        <button type="button" class="mt-title" data-open>${esc(nameOf(m))}</button>
        <button type="button" class="es-fold" data-fold aria-expanded="${!fold}" title="${fold ? 'Abrir' : 'Recolher'}" aria-label="${fold ? 'Abrir' : 'Recolher'} ${esc(nameOf(m))}">${ICON.chev}</button>
      </header>
      <p class="mt-when">${ICON.calendar}<span>${esc(fmtDay(m.date))}${m.time ? ` · ${esc(m.time)}` : ''}${m.place ? ` · ${esc(m.place)}` : ''}</span></p>
      <div class="mt-row"><span class="mt-st ${tone}">${esc(label)}</span>${who.length ? `<span class="mt-np" title="${esc(who.map((x) => x.display_name).join(', '))}"><span class="av-stack">${who.slice(0, 5).map(av).join('')}</span>${who.length} ${who.length === 1 ? 'participante' : 'participantes'}</span>` : ''}</div>
      <div class="es-peekw"><div class="es-foldin"><button type="button" class="es-peek" data-fold><span class="es-peek-n">${n ? `${n} ${n === 1 ? 'questão' : 'questões'} · ${a} ${a === 1 ? 'respondida' : 'respondidas'}` : 'Sem questões'}</span></button></div></div>
      <div class="es-bodyw"><div class="es-foldin es-body">
        <div class="mt-sec"><b>Questões a falar</b>${n ? `<span class="tp-count">${n}</span>` : ''}</div>
        ${n ? `<ol class="mt-ql">${m.items.map(qline).join('')}</ol>` : `<p class="muted small">${canEdit ? 'Ainda sem questões. Abre a reunião para a preparar.' : 'Sem questões.'}</p>`}
        ${(m.notes || '').trim() ? `<div class="mt-sec"><b>Notas</b></div><p class="mt-notes">${esc(m.notes)}</p>` : ''}
        <div class="mt-acts"><button type="button" class="btn ${canEdit ? 'primary' : 'ghost'} sm" data-open>${canEdit ? (n && !a ? 'Preparar' : 'Abrir a ata') : 'Ver a ata'}</button><button type="button" class="btn ghost sm" data-copy title="Copia a ata como texto, para mandar por email ou mensagem">${ICON.copy} Copiar</button></div>
      </div></div>
    </section>`;
  };

  function draw() {
    const scroll = box.querySelector('.es-cols')?.scrollLeft;
    box.innerHTML = `<div class="es mt">
      <div class="es-line"><p class="muted small mt-intro">Cada reunião tem a data e as questões a falar. Depois da reunião escreve-se o que se decidiu em cada questão: fica a ata.</p>
        <div class="es-acts">
          ${M().length ? `<button type="button" class="btn ghost sm es-foldall" data-foldall>${ICON.chev}${M().every((m) => isFolded(m.id)) ? 'Abrir todas' : 'Recolher todas'}</button>` : ''}
          ${canEdit ? `<button type="button" class="btn primary sm" data-new>${ICON.plus} Reunião ${M().length + 1}</button>` : ''}
        </div></div>
      ${M().length ? `<div class="es-cols">${M().map(column).join('')}${canEdit ? `<button type="button" class="es-newcol" data-new>${ICON.plus}<span>Reunião ${M().length + 1}</span></button>` : ''}</div>`
        : `<div class="empty-box"><p>Ainda não há reuniões.</p><p class="muted small">Cria a primeira, marca a data e junta as questões a falar. Depois da reunião, escreve o que se decidiu.</p>${canEdit ? `<button type="button" class="btn primary" data-new>${ICON.plus} Reunião 1</button>` : ''}</div>`}
    </div>`;
    const cols = box.querySelector('.es-cols'); if (cols && scroll != null) cols.scrollLeft = scroll;
    bind();
  }
  const mOf = (el) => M().find((m) => m.id === el.closest('[data-mt]')?.dataset.mt);

  function bind() {
    box.querySelectorAll('[data-new]').forEach((b) => b.addEventListener('click', () => {
      const m = { id: rid(), title: '', date: today(), time: '', place: '', people: [], items: [], notes: '' };
      M().push(m); save(); draw(); const cols = box.querySelector('.es-cols'); if (cols) cols.scrollLeft = cols.scrollWidth; openMeeting(m, { fresh: true });
    }));
    box.querySelectorAll('[data-open]').forEach((b) => b.addEventListener('click', () => openMeeting(mOf(b))));
    box.querySelectorAll('[data-copy]').forEach((b) => b.addEventListener('click', () => copyAta(mOf(b))));
    box.querySelectorAll('[data-fold]').forEach((b) => b.addEventListener('click', () => {
      const el = b.closest('[data-mt]'); const on = !el.classList.contains('folded'); setFolded(el.dataset.mt, on); el.classList.toggle('folded', on);
      el.querySelector('.es-fold')?.setAttribute('aria-expanded', String(!on));
    }));
    box.querySelector('[data-foldall]')?.addEventListener('click', () => { const on = !M().every((m) => isFolded(m.id)); M().forEach((m) => setFolded(m.id, on)); draw(); });
  }

  // ---------- a ata em texto ----------
  function ataText(m) {
    const who = whoOf(m).map((x) => x.display_name);
    const L = [`${nameOf(m)} — ${p.name}`, `${fmtDay(m.date)}${m.time ? `, ${m.time}` : ''}${m.place ? ` · ${m.place}` : ''}`];
    if (who.length) L.push(`Presentes: ${who.join(', ')}`);
    L.push('');
    m.items.forEach((it, i) => { L.push(`${i + 1}. ${it.q}${deptOf(it.dept) ? ` [${deptOf(it.dept).name}]` : ''}`); L.push(answered(it) ? `   → ${it.a.trim().replace(/\n/g, '\n     ')}` : '   → (por responder)'); });
    if ((m.notes || '').trim()) L.push('', 'Notas:', m.notes.trim());
    return L.join('\n');
  }
  async function copyAta(m) { try { await navigator.clipboard.writeText(ataText(m)); toast('Ata copiada. Podes colá-la num email ou numa mensagem.'); } catch { toast('Não foi possível copiar.'); } }

  // ---------- questões em aberto no projeto (para o "+") ----------
  // tarefas das cenas do Brainstorm (bscene) e dos temas (topic) por fazer, e as questões da vista geral por resolver
  async function openQuestions() {
    const [tk, pq, bt] = await Promise.all([
      sb.from('tasks').select('id, title, status, department, entity_type, entity_id').eq('project_id', p.id).in('entity_type', ['bscene', 'topic']).neq('status', 'done'),
      sb.from('project_questions').select('id, text, department, resolved_at').eq('project_id', p.id).is('resolved_at', null),
      sb.from('boards').select('id, title, kind, data').eq('project_id', p.id).eq('kind', 'topics'),
    ]);
    const tasks = tk.data || [];
    // nome de cada cena do Brainstorm: "Cena 3, Arte Xávega" (o número conta só as cenas ativas, como nas colunas)
    const scn = {}; const sIds = [...new Set(tasks.filter((t) => t.entity_type === 'bscene').map((t) => t.entity_id).filter(Boolean))];
    if (sIds.length) {
      const { data: own } = await sb.from('board_items').select('id, board_id, data').in('id', sIds);
      const bids = [...new Set((own || []).map((r) => r.board_id))];
      const { data: all } = bids.length ? await sb.from('board_items').select('id, board_id, data').in('board_id', bids).eq('kind', 'column') : { data: [] };
      const nums = {}; const byB = {};
      (all || []).filter((c) => c.data?.scene && !c.data.scene.standby).forEach((c) => (byB[c.board_id] ||= []).push(c));
      Object.values(byB).forEach((l) => l.sort((a, b) => (a.data.scene.order ?? 0) - (b.data.scene.order ?? 0)).forEach((c, i) => (nums[c.id] = i + 1)));
      (own || []).forEach((r) => { const n = nums[r.id]; const t = r.data?.title; scn[r.id] = n ? `Cena ${n}${t ? `, ${t}` : ''}` : (t ? `Cena em standby, ${t}` : 'Cena em standby'); });
    }
    const topic = {}; (bt.data || []).forEach((b) => (b.data?.cols || []).forEach((c) => (topic[c.id] = { tool: b.title || 'Questões a resolver', col: c.title || '' })));
    const out = [];
    tasks.forEach((t) => {
      if (t.entity_type === 'bscene') out.push({ key: `task:${t.id}`, src: { t: 'task', id: t.id, label: scn[t.entity_id] || 'Brainstorm' }, group: 'Das cenas do Brainstorm', q: t.title, dept: t.department || null });
      else { const tp = topic[t.entity_id]; out.push({ key: `task:${t.id}`, src: { t: 'task', id: t.id, label: tp ? tp.tool + (tp.col ? `, ${tp.col}` : '') : 'Tarefas por tema' }, group: `De ${tp?.tool || 'Tarefas por tema'}`, q: t.title, dept: t.department || null }); }
    });
    (pq.data || []).forEach((x) => out.push({ key: `pq:${x.id}`, src: { t: 'pq', id: x.id, label: 'Vista geral' }, group: 'Da vista geral do projeto', q: x.text, dept: x.department || null }));
    return out;
  }
  const notIn = (m, list) => list.filter((x) => !m.items.some((it) => it.src && `${it.src.t}:${it.src.id}` === x.key));

  function pickQuestions(m, onDone) {
    const md = modal(`<div class="oq">
      <div class="oq-h">
        <div class="oq-t"><h2>Questões em aberto no projeto</h2><span data-total></span></div>
        <label class="oq-s">${SEARCH}<input type="search" data-q placeholder="Procurar" aria-label="Procurar questões" autocomplete="off"></label>
        <div class="oq-f" data-f role="group" aria-label="Departamento"></div>
      </div>
      <div class="oq-l" data-l><p class="oq-none">A procurar no projeto…</p></div>
      <div class="oq-foot"><span data-n>Nenhuma escolhida</span><div class="row"><button type="button" class="btn ghost" data-close>Cancelar</button><button type="button" class="btn primary" data-join disabled>Juntar à reunião</button></div></div>
    </div>`);
    md.el.classList.add('oq-modal');
    const el = md.el; const pick = new Set(); let all = []; let dep = ''; let q = '';
    const norm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    const drawF = () => {
      const counts = {}; all.forEach((x) => { const k = x.dept || ''; counts[k] = (counts[k] || 0) + 1; });
      const chips = [`<button type="button" class="oq-chip" data-dep="" aria-pressed="${!dep}">Todas ${all.length}</button>`]
        .concat(depts.filter((d) => counts[d.id]).map((d) => `<button type="button" class="oq-chip" data-dep="${esc(d.id)}" aria-pressed="${dep === d.id}"><i style="--dc:${esc(d.color || '#888')}"></i>${esc(d.name)} ${counts[d.id]}</button>`));
      if (counts[''] && depts.length) chips.push(`<button type="button" class="oq-chip" data-dep="-" aria-pressed="${dep === '-'}">Sem departamento ${counts['']}</button>`);
      el.querySelector('[data-f]').innerHTML = all.length ? chips.join('') : '';
      el.querySelectorAll('[data-dep]').forEach((b) => b.addEventListener('click', () => { dep = b.dataset.dep; drawF(); drawL(); }));
    };
    const drawL = () => {
      const shown = all.filter((x) => (!dep || (dep === '-' ? !x.dept : x.dept === dep)) && (!q || norm(`${x.q} ${x.src.label}`).includes(q)));
      const groups = []; shown.forEach((x) => { let g = groups.find((y) => y.t === x.group); if (!g) groups.push((g = { t: x.group, l: [] })); g.l.push(x); });
      el.querySelector('[data-l]').innerHTML = !all.length ? '<p class="oq-none">Não há questões em aberto no projeto. Escreve uma nova na reunião.</p>'
        : !shown.length ? '<p class="oq-none">Nenhuma questão com este filtro.</p>'
        : groups.map((g) => `<p class="oq-g">${esc(g.t)}</p>${g.l.map((x) => { const d = deptOf(x.dept); return `<label class="oq-it ${pick.has(x.key) ? 'on' : ''}"><input type="checkbox" data-k="${esc(x.key)}" ${pick.has(x.key) ? 'checked' : ''}><span><b>${esc(x.q)}</b><small>${d ? `<i style="--dc:${esc(d.color || '#888')}"></i>${esc(d.name)} · ` : ''}${esc(x.src.label)}</small></span></label>`; }).join('')}`).join('');
      el.querySelectorAll('[data-k]').forEach((c) => c.addEventListener('change', () => { if (c.checked) pick.add(c.dataset.k); else pick.delete(c.dataset.k); c.closest('.oq-it').classList.toggle('on', c.checked); foot(); }));
    };
    const foot = () => {
      el.querySelector('[data-n]').textContent = pick.size ? `${pick.size} ${pick.size === 1 ? 'escolhida' : 'escolhidas'}` : 'Nenhuma escolhida';
      const j = el.querySelector('[data-join]'); j.disabled = !pick.size; j.textContent = pick.size > 1 ? `Juntar as ${pick.size}` : 'Juntar à reunião';
    };
    el.querySelector('[data-q]').addEventListener('input', (e) => { q = norm(e.target.value.trim()); drawL(); });
    el.querySelector('[data-join]').addEventListener('click', () => {
      all.filter((x) => pick.has(x.key)).forEach((x) => m.items.push({ id: rid(), q: x.q, a: '', dept: x.dept, src: x.src }));
      const n = pick.size; md.close(); onDone(n);
    });
    openQuestions().then((list) => { all = notIn(m, list); st.openCount = all.length; el.querySelector('[data-total]').textContent = String(all.length); drawF(); drawL(); })
      .catch((e) => { el.querySelector('[data-l]').innerHTML = `<p class="oq-none">Não foi possível ler as questões: ${esc(e.message || e)}</p>`; });
  }

  // dar como resolvida na origem (só quando a pessoa marca): tarefa feita, com a decisão nas notas; ou questão da vista geral resolvida
  async function resolveAtSource(m, it, on) {
    const s = it.src; if (!s) return;
    let error;
    if (s.t === 'task') {
      if (on) {
        const { data: t } = await sb.from('tasks').select('notes').eq('id', s.id).single();
        const line = answered(it) ? `Decidido na ${numOf(m)}${m.date ? `, a ${fmtDay(m.date)}` : ''}: ${it.a.trim()}` : '';
        const notes = line && !(t?.notes || '').includes(line) ? [t?.notes, line].filter(Boolean).join('\n\n') : t?.notes ?? null;
        ({ error } = await sb.from('tasks').update({ status: 'done', done_at: new Date().toISOString(), notes }).eq('id', s.id));
      } else ({ error } = await sb.from('tasks').update({ status: 'todo', done_at: null }).eq('id', s.id));
    } else {
      ({ error } = await sb.from('project_questions').update(on ? { resolved_at: new Date().toISOString(), answer: (it.a || '').trim() || null } : { resolved_at: null }).eq('id', s.id));
    }
    if (error) { toast('Não foi possível mudar lá: ' + error.message); return false; }
    it.resolved = on; save(); st.openCount = null;
    toast(on ? `Fica resolvida também em ${s.label}.` : `Volta a ficar em aberto em ${s.label}.`);
    return true;
  }

  // ---------- painel da reunião ----------
  function openMeeting(m, { fresh = false } = {}) {
    if (!m) return;
    st.openCount = null;
    let tab = st.tab[m.id] || (m.items.some(answered) || (m.date && m.date < today()) ? 'ata' : 'prep');
    let showNotes = !!(m.notes || '').trim();
    const sp = sidePanel({ label: nameOf(m), onClose: () => { st.onRemote = null; save.now(); draw(); } });
    st.onRemote = () => { if (!sp.isOpen()) return; if (!M().includes(m)) { sp.close(); return toast('Esta reunião foi apagada por outra pessoa.'); } redrawKeepingFocus(sp.body, () => render()); };
    const ro = canEdit ? '' : 'readonly';
    const dis = canEdit ? '' : 'disabled';
    const grow = (t) => { t.style.height = 'auto'; t.style.height = `${t.scrollHeight}px`; };
    const bullets = (t) => {
      t.addEventListener('input', (e) => { if (e.inputType !== 'insertText' || e.data !== ' ') return; const ls = t.value.lastIndexOf('\n', t.selectionStart - 1) + 1, pos = t.selectionStart; if (pos - ls === 2 && /^[-*] $/.test(t.value.slice(ls, pos))) { t.setRangeText('• ', ls, pos, 'end'); t.dispatchEvent(new Event('input')); } });
      t.addEventListener('keydown', (e) => {
        if (e.key !== 'Enter' || e.shiftKey || e.isComposing) return; const ls = t.value.lastIndexOf('\n', t.selectionStart - 1) + 1; const end = t.value.indexOf('\n', ls); const line = t.value.slice(ls, end < 0 ? t.value.length : end);
        if (!line.startsWith('• ')) return; e.preventDefault();
        if (line.trim() === '•') t.setRangeText('', ls, ls + line.length, 'end'); else t.setRangeText('\n• ', t.selectionStart, t.selectionEnd, 'end');
        t.dispatchEvent(new Event('input'));
      });
    };
    const carryList = () => { const prev = M()[M().indexOf(m) - 1]; return prev ? { prev, l: prev.items.filter((x) => !answered(x) && !m.items.some((y) => y.from === x.id)) } : { prev: null, l: [] }; };

    const head = () => {
      const who = whoOf(m);
      return `<header class="mtp-h">
        <div class="mtp-top"><span class="mtp-kick">${esc(numOf(m))}</span><div class="mtp-tools">
          ${canEdit ? `<button type="button" class="icon-btn" data-more aria-label="Mais opções" aria-haspopup="menu" aria-expanded="false" title="Mais opções">${ICON.dots}</button>` : `<button type="button" class="icon-btn" data-copyata aria-label="Copiar a ata" title="Copiar a ata">${ICON.copy}</button>`}
          <button type="button" class="icon-btn mtp-x" data-x aria-label="Fechar" title="Fechar (Esc)">${ICON.close}</button></div></div>
        <textarea class="mtp-name" data-title rows="1" placeholder="${canEdit ? 'Dá um nome à reunião' : esc(numOf(m))}" aria-label="Nome da reunião" ${ro}>${esc(m.title || '')}</textarea>
        <div class="mtp-pills">
          <button type="button" class="mtp-pill ${m.date ? '' : 'empty'}" data-pdate aria-expanded="false" ${dis}>${CAL}<span>${m.date ? esc(pillDay(m)) : 'Marcar a data'}</span></button>
          <button type="button" class="mtp-pill ${m.place ? '' : 'empty'}" data-pplace aria-expanded="false" ${dis}>${PIN}<span>${m.place ? esc(m.place) : 'Local'}</span></button>
          <button type="button" class="mtp-pill ${who.length ? 'people' : 'empty'}" data-ppeople aria-expanded="false" title="${esc(who.map((x) => x.display_name).join(', '))}" ${dis}>${who.length ? `<span class="av-stack">${who.slice(0, 5).map(av).join('')}</span>${who.length} ${who.length === 1 ? 'presente' : 'presentes'}` : `${PPL}<span>Quem vai</span>`}</button>
        </div>
        <div class="mtp-tabs" role="tablist" aria-label="Reunião">
          <button type="button" role="tab" data-tab="prep" aria-selected="${tab === 'prep'}">Preparar</button>
          <button type="button" role="tab" data-tab="ata" aria-selected="${tab === 'ata'}">Ata</button>
        </div>
      </header>`;
    };
    const addRow = (hint) => canEdit ? `<form class="mtp-add" data-addq><input name="q" placeholder="${hint ? 'Escreve uma questão e carrega Enter' : 'Nova questão'}" aria-label="Nova questão" autocomplete="off">
        <button type="button" class="mtp-plus" data-pick aria-label="Juntar questões que já estão em aberto no projeto" title="Questões em aberto no projeto">${PLUS}${st.openCount ? `<b>${st.openCount}</b>` : ''}</button></form>` : '';
    const prep = () => {
      const { prev, l } = carryList();
      return `<div class="mtp-body">
        <div class="mtp-sh"><h3>Questões a falar</h3><span>${m.items.length || ''}</span></div>
        ${canEdit && l.length ? `<button type="button" class="mtp-carry" data-carry>${PLUS}Trazer ${l.length === 1 ? 'a questão' : `as ${l.length} questões`} por responder da ${esc(nameOf(prev))}</button>` : ''}
        ${m.items.length ? `<ol class="mtp-ql">${m.items.map((it, k) => { const d = deptOf(it.dept); return `<li class="mtp-q" data-it="${it.id}">
          <span class="mtp-n">${k + 1}</span>
          <div class="mtp-qb"><textarea data-q rows="1" aria-label="Questão ${k + 1}" placeholder="Questão sem texto" ${ro}>${esc(it.q || '')}</textarea>
            <div class="mtp-qm">${depts.length ? `<button type="button" class="mtp-dept ${d ? '' : 'none'}" data-dept aria-expanded="false" ${dis}>${d ? `<i style="--dc:${esc(d.color || '#888')}"></i>${esc(d.name)}` : '+ Departamento'}</button>` : ''}${it.src?.label ? `<span>${d ? '· ' : ''}${esc(it.src.label)}</span>` : ''}</div></div>
          ${canEdit ? `<button type="button" class="mtp-rm" data-rm aria-label="Tirar a questão ${k + 1}" title="Tirar">${ICON.close}</button>` : ''}
        </li>`; }).join('')}</ol>` : `<p class="mtp-empty">${canEdit ? 'Ainda sem questões.' : 'Sem questões.'}</p>`}
        ${addRow(true)}
        ${canEdit ? `<p class="mtp-hint">${st.openCount ? `O + mostra as ${st.openCount} questões que já estão em aberto no projeto.` : 'O + mostra as questões que já estão em aberto no projeto.'}</p>` : ''}
        ${showNotes ? `<div class="mtp-sh"><h3>Notas</h3></div><textarea class="mtp-notes" data-notes rows="3" placeholder="Outras coisas que se falaram, próximos passos…" aria-label="Notas da reunião" ${ro}>${esc(m.notes || '')}</textarea>` : canEdit ? '<button type="button" class="mtp-notesbtn" data-shownotes>+ Notas</button>' : ''}
      </div>`;
    };
    const ata = () => {
      const who = whoOf(m);
      const line = [longDay(m), m.place, who.length ? andList(shortNames(who)) : ''].filter(Boolean).map(esc).join(' · ');
      return `<div class="mtp-body">
        ${line ? `<p class="mtp-ameta">${line}</p>` : ''}
        <h3 class="mtp-cap">Ordem de trabalhos</h3>
        ${m.items.length ? `<ol class="mtp-ql">${m.items.map((it, k) => `<li class="mtp-ai ${answered(it) ? 'ok' : ''}" data-it="${it.id}">
          <span class="mtp-n">${k + 1}</span>
          <div class="mtp-qb"><span class="mtp-aq">${esc(it.q || 'Questão sem texto')}</span>${meta(it) ? `<span class="mtp-qm">${meta(it)}</span>` : ''}
            <textarea data-a rows="1" placeholder="${canEdit ? 'Escrever a decisão…' : 'Por responder'}" aria-label="O que se decidiu na questão ${k + 1}" ${ro}>${esc(it.a || '')}</textarea>
            ${canEdit && it.src ? `<label class="mtp-res ${it.resolved ? 'on' : ''}"><input type="checkbox" data-resolve ${it.resolved ? 'checked' : ''}>Fica resolvida também em ${esc(it.src.label)}</label>` : ''}
          </div></li>`).join('')}</ol>` : `<p class="mtp-empty">${canEdit ? 'Ainda não há questões. Escreve a primeira aqui, ou junta-as em Preparar.' : 'Sem questões.'}</p>`}
        ${addRow(false)}
        <h3 class="mtp-cap">Notas</h3>
        <textarea class="mtp-notes" data-notes rows="3" placeholder="${canEdit ? 'Outras coisas que se falaram, próximos passos…' : 'Sem notas.'}" aria-label="Notas da reunião" ${ro}>${esc(m.notes || '')}</textarea>
      </div>`;
    };
    const foot = () => `<footer class="mtp-f"><span class="mtp-saved" data-saved>${canEdit ? `${CHECK}Guarda sozinho` : 'Só para ler'}</span>${tab === 'ata' ? `<button type="button" class="btn ghost sm" data-copyata>${ICON.copy} Copiar a ata</button>` : ''}</footer>`;

    const render = (focus) => {
      document.querySelectorAll('.po').forEach((x) => x.__close?.());
      const sc = sp.body.scrollTop;
      sp.body.innerHTML = `<div class="mtp">${head()}${tab === 'prep' ? prep() : ata()}${foot()}</div>`;
      sp.body.scrollTop = sc;
      bindPanel();
      if (focus) sp.body.querySelector(focus)?.focus();
    };
    const itemOf = (x) => m.items.find((it) => it.id === x.closest('[data-it]')?.dataset.it);
    const changed = () => save();

    function bindPanel() {
      const B = sp.body;
      B.querySelectorAll('textarea').forEach((t) => { grow(t); t.addEventListener('input', () => grow(t)); if (canEdit && !t.matches('[data-q], [data-title]')) bullets(t); });
      B.querySelector('[data-x]').addEventListener('click', () => sp.close());
      B.querySelectorAll('[data-copyata]').forEach((b) => b.addEventListener('click', () => copyAta(m)));
      B.querySelectorAll('[data-tab]').forEach((b) => b.addEventListener('click', () => { if (tab === b.dataset.tab) return; tab = st.tab[m.id] = b.dataset.tab; render(); }));
      B.querySelector('[data-tab][aria-selected="true"]')?.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { tab = st.tab[m.id] = tab === 'prep' ? 'ata' : 'prep'; render(`[data-tab="${tab}"]`); } });
      if (!canEdit) return;
      const title = B.querySelector('[data-title]');
      title.addEventListener('input', () => { m.title = title.value.replace(/\n/g, ' ').trim() ? title.value.replace(/\n/g, ' ') : ''; changed(); });
      title.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); title.blur(); } });
      B.querySelector('[data-more]').addEventListener('click', (e) => moreMenu(e.currentTarget));
      B.querySelector('[data-pdate]').addEventListener('click', (e) => datePop(e.currentTarget));
      B.querySelector('[data-pplace]').addEventListener('click', (e) => placePop(e.currentTarget));
      B.querySelector('[data-ppeople]').addEventListener('click', (e) => peoplePop(e.currentTarget));
      B.querySelectorAll('[data-q]').forEach((t) => {
        t.addEventListener('input', () => { itemOf(t).q = t.value.replace(/\n/g, ' '); changed(); });
        t.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); B.querySelector('[data-addq] input')?.focus(); } });
      });
      B.querySelectorAll('[data-a]').forEach((t) => {
        t.addEventListener('input', () => { const it = itemOf(t); const was = answered(it); it.a = t.value; changed(); if (was !== answered(it)) t.closest('.mtp-ai').classList.toggle('ok', answered(it)); });
        // a decisão mudou depois de dada como resolvida numa questão da vista geral: a resposta lá acompanha
        t.addEventListener('change', () => { const it = itemOf(t); if (it.resolved && it.src?.t === 'pq') sb.from('project_questions').update({ answer: (it.a || '').trim() || null }).eq('id', it.src.id).then(() => {}); });
      });
      B.querySelectorAll('[data-notes]').forEach((t) => t.addEventListener('input', () => { m.notes = t.value; changed(); }));
      B.querySelectorAll('[data-dept]').forEach((b) => b.addEventListener('click', () => deptPop(b, itemOf(b))));
      B.querySelectorAll('[data-rm]').forEach((b) => b.addEventListener('click', () => {
        const it = itemOf(b); const at = m.items.indexOf(it);
        m.items.splice(at, 1); changed(); render('[data-addq] input');
        if (it.q || it.a) undoToast('Questão tirada.', () => { m.items.splice(Math.min(at, m.items.length), 0, it); save(); if (sp.isOpen()) render(); else draw(); });
      }));
      B.querySelectorAll('[data-resolve]').forEach((c) => c.addEventListener('change', async () => {
        c.disabled = true; const ok = await resolveAtSource(m, itemOf(c), c.checked);
        if (!ok) c.checked = !c.checked; c.disabled = false; c.closest('.mtp-res').classList.toggle('on', c.checked);
      }));
      B.querySelector('[data-addq]')?.addEventListener('submit', (e) => {
        e.preventDefault(); const q = e.target.q.value.trim(); if (!q) return;
        m.items.push({ id: rid(), q, a: '', dept: null }); changed(); render('[data-addq] input');
      });
      B.querySelector('[data-pick]')?.addEventListener('click', () => pickQuestions(m, (n) => { if (n) { st.openCount = Math.max(0, (st.openCount || 0) - n); changed(); render(); toast(n === 1 ? 'Questão junta à reunião.' : `${n} questões juntas à reunião.`); } }));
      B.querySelector('[data-carry]')?.addEventListener('click', () => {
        const { l } = carryList(); l.forEach((x) => m.items.push({ id: rid(), q: x.q, a: '', dept: x.dept || null, from: x.id, ...(x.src ? { src: x.src } : {}) })); changed(); render();
      });
      B.querySelector('[data-shownotes]')?.addEventListener('click', () => { showNotes = true; render('[data-notes]'); });
    }

    // ---------- popovers dos botões ----------
    const repill = () => { const h = sp.body.querySelector('.mtp-h'); if (!h) return; const t = document.createElement('div'); t.innerHTML = head(); const fresh = t.querySelector('.mtp-pills'); h.querySelector('.mtp-pills').replaceWith(fresh); bindPills(); };
    const bindPills = () => {
      const B = sp.body;
      B.querySelector('[data-pdate]')?.addEventListener('click', (e) => datePop(e.currentTarget));
      B.querySelector('[data-pplace]')?.addEventListener('click', (e) => placePop(e.currentTarget));
      B.querySelector('[data-ppeople]')?.addEventListener('click', (e) => peoplePop(e.currentTarget));
    };
    function datePop(a) {
      const pv = popover(a, `<div class="po-form"><div class="po-row"><label>Dia<input type="date" data-d value="${esc(m.date || '')}"></label><label>Hora<input type="time" data-t value="${esc(m.time || '')}"></label></div>${m.date ? '<button type="button" class="po-it" data-clear>Tirar a data</button>' : ''}</div>`, { width: 300, onClose: repill });
      pv.el.querySelector('[data-d]').addEventListener('change', (e) => { m.date = e.target.value; changed(); });
      pv.el.querySelector('[data-t]').addEventListener('change', (e) => { m.time = e.target.value; changed(); });
      pv.el.querySelectorAll('input').forEach((i) => i.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); i.dispatchEvent(new Event('change')); pv.close(true); } }));
      pv.el.querySelector('[data-clear]')?.addEventListener('click', () => { m.date = ''; m.time = ''; changed(); pv.close(true); });
    }
    function placePop(a) {
      const pv = popover(a, `<form class="po-form"><label>Local ou link<input data-pl value="${esc(m.place || '')}" placeholder="Ex.: estúdio, Google Meet…" autocomplete="off"></label><span class="po-hint">Enter guarda · Esc fecha</span></form>`, { width: 300, onClose: repill });
      const i = pv.el.querySelector('[data-pl]'); i.addEventListener('input', () => { m.place = i.value; changed(); });
      pv.el.querySelector('form').addEventListener('submit', (e) => { e.preventDefault(); pv.close(true); });
    }
    function peoplePop(a) {
      const row = (x) => `<button type="button" class="po-it" role="menuitemcheckbox" data-pid="${x.id}" aria-checked="${(m.people || []).includes(x.id)}">${av(x)}<span>${esc(x.display_name)}</span><span class="po-ok" ${(m.people || []).includes(x.id) ? '' : 'hidden'}>${CHECK}</span></button>`;
      const pv = popover(a, st.people.length ? `<div role="menu" aria-label="Quem vai"><p class="po-head">Quem vai</p>${st.people.map(row).join('')}</div>` : '<p class="po-hint" style="padding:10px">Sem pessoas no projeto.</p>', { width: 280, onClose: repill });
      pv.el.querySelectorAll('[data-pid]').forEach((b) => b.addEventListener('click', () => {
        const on = !(m.people || []).includes(b.dataset.pid); m.people = on ? [...(m.people || []), b.dataset.pid] : m.people.filter((x) => x !== b.dataset.pid);
        b.setAttribute('aria-checked', String(on)); b.querySelector('.po-ok').hidden = !on; changed();
      }));
    }
    function deptPop(a, it) {
      const pv = popover(a, `<div role="menu" aria-label="Departamento">${depts.map((d) => `<button type="button" class="po-it" role="menuitemradio" data-d="${esc(d.id)}" aria-checked="${it.dept === d.id}"><span class="po-dot" style="--dc:${esc(d.color || '#888')}"></span>${esc(d.name)}${it.dept === d.id ? `<span class="po-ok">${CHECK}</span>` : ''}</button>`).join('')}<div class="po-sep"></div><button type="button" class="po-it" role="menuitemradio" data-d="" aria-checked="${!it.dept}">Sem departamento</button></div>`, { width: 240 });
      pv.el.querySelectorAll('[data-d]').forEach((b) => b.addEventListener('click', () => { it.dept = b.dataset.d || null; changed(); pv.close(); render(); }));
    }
    function moreMenu(a) {
      const pv = popover(a, `<div role="menu" aria-label="Mais opções"><button type="button" class="po-it" role="menuitem" data-c>${ICON.copy}Copiar a ata</button><div class="po-sep"></div><button type="button" class="po-it danger" role="menuitem" data-d>${ICON.trash}Apagar a reunião</button></div>`, { width: 230 });
      pv.el.querySelector('[data-c]').addEventListener('click', () => { pv.close(); copyAta(m); });
      pv.el.querySelector('[data-d]').addEventListener('click', async () => {
        pv.close(); const at = M().indexOf(m); const name = numOf(m);
        st.data.meetings = M().filter((x) => x !== m); sp.close(); await saveNow(); draw();
        undoToast(`${name} apagada.`, async () => { st.data.meetings.splice(Math.min(at, M().length), 0, m); await saveNow(); draw(); toast(`${name} voltou.`); });
      });
    }

    render();
    if (fresh && canEdit) setTimeout(() => sp.body.querySelector('[data-addq] input')?.focus(), 80);
    else setTimeout(() => sp.body.querySelector('[data-x]')?.focus({ preventScroll: true }), 80);
    // número do "+": as questões em aberto no projeto que ainda não estão nesta reunião
    if (canEdit && st.openCount == null) openQuestions().then((l) => { st.openCount = notIn(m, l).length; if (sp.isOpen()) { const b = sp.body.querySelector('[data-pick]'); if (b) { b.querySelector('b')?.remove(); if (st.openCount) b.insertAdjacentHTML('beforeend', `<b>${st.openCount}</b>`); } const h = sp.body.querySelector('.mtp-hint'); if (h && st.openCount) h.textContent = `O + mostra as ${st.openCount} questões que já estão em aberto no projeto.`; } }).catch(() => {});
  }

  box.innerHTML = '<p class="muted">A carregar…</p>';
  try { st.people = await loadPeople(); } catch { st.people = []; }
  draw();
}

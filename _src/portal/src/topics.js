import { collabDoc } from './collab.js';
import { sb, esc, toast, undoToast, modal, dueInfo, initials, ICON, DB_SCHEMA, avImg, taskPeople, whoChips } from './lib.js';
import { loadPeople, editTask } from './tasks.js';
import { TOPIC_COLORS } from './brainstorm.js';

// Tarefas por tema (ferramenta "topics", feita para o Brainstorm): colunas de temas lado a lado (Urgente, Personagem,
// Orçamento…), cada uma com a sua lista de tarefas. As colunas ficam em boards.data.cols = [{ id, title, color }];
// as tarefas são tarefas normais do projeto (studio.tasks) com entity_type 'topic' e entity_id = id da coluna,
// por isso aparecem também em "As minhas tarefas", na Central e no menu da produtora.
const rid = () => (crypto.randomUUID ? crypto.randomUUID() : 'c' + Math.random().toString(36).slice(2, 12));

export async function topicsTool(box, p, tool) {
  const canEdit = p.canEdit !== false;
  const st = { cols: Array.isArray(tool.data?.cols) ? tool.data.cols : [], tasks: [], people: [], showDone: {}, dead: false };
  // várias pessoas nas mesmas colunas de temas: as mudanças juntam-se (collab.js); as tarefas são linhas à parte
  const docData = () => { tool.data = { ...(tool.data || {}), cols: st.cols }; return tool.data; };
  const cdoc = collabDoc({ id: tool.id, at: tool.updated_at || null, get: docData, redraw: () => draw(), root: box });
  const save = async () => { docData(); await cdoc.write(); };
  async function load() {
    const ids = st.cols.map((c) => c.id);
    const [{ data }, people] = await Promise.all([
      ids.length ? sb.from('tasks').select('*').eq('project_id', p.id).eq('entity_type', 'topic').in('entity_id', ids) : { data: [] },
      loadPeople(),
    ]);
    if (st.dead) return;
    st.tasks = data || []; st.people = people || []; draw();
  }

  const depts = p.departments || [];
  const row = (t) => {
    const whoH = whoChips(t, st.people); const has = t.for_all || taskPeople(t).length; const d = t.due ? dueInfo(t.due, t.status) : null;
    const dep = depts.find((x) => x.id === t.department);
    return `<li class="tp-t ${t.status === 'done' ? 'done' : ''}" data-task="${t.id}" ${canEdit ? 'draggable="true"' : ''}>
      <button type="button" class="tp-cb" data-tact="toggle" aria-label="${t.status === 'done' ? 'Voltar a pôr por fazer' : 'Marcar como feita'}">${t.status === 'done' ? ICON.check : ''}</button>
      <button type="button" class="tp-tx" data-tact="edit">${esc(t.title)}${d || whoH || dep ? `<span class="tp-meta">${whoH ? `<span class="tp-who">${whoH}</span>` : ''}${dep ? `<span class="dchip" style="--dc:${esc(dep.color || '#888')}">${esc(dep.name)}</span>` : ''}${d ? `<span class="due due-${d.tone}">${esc(d.label)}</span>` : ''}</span>` : ''}</button>
      ${canEdit ? `<span class="tp-acts"><button type="button" class="tp-ab" data-tact="who" title="${has ? 'Mudar as pessoas' : 'Atribuir a alguém'}" aria-label="Pessoas">${ICON.team}</button>${depts.length ? `<button type="button" class="tp-ab" data-tact="dept" title="${dep ? 'Mudar o departamento' : 'Juntar a um departamento'}" aria-label="Departamento">${ICON.list}</button>` : ''}</span>` : ''}
    </li>`;
  };

  function draw() {
    if (st.dead) return;
    box.innerHTML = `<div class="tp">
      <div class="tp-cols">${st.cols.map((c) => {
        const all = st.tasks.filter((t) => t.entity_id === c.id).sort((a, b) => (a.created_at || '').localeCompare(b.created_at || ''));
        const open = all.filter((t) => t.status !== 'done'), done = all.filter((t) => t.status === 'done');
        return `<section class="tp-col" style="--tc:${esc(c.color)}" data-col="${c.id}">
          <header class="tp-h"><span class="tp-dot" aria-hidden="true"></span><h3>${esc(c.title)}</h3><span class="tp-count" title="${open.length} por fazer · ${done.length} ${done.length === 1 ? 'feita' : 'feitas'}">${open.length}</span>${canEdit ? `<button type="button" class="tp-more" data-cmenu="${c.id}" aria-label="Opções do tema ${esc(c.title)}">${ICON.dots}</button>` : ''}</header>
          ${all.length ? `<div class="tp-prog" aria-hidden="true"><i style="width:${Math.round((done.length / all.length) * 100)}%"></i></div>` : ''}
          <div class="tp-card">
            <ul class="tp-list">${open.map(row).join('')}</ul>
            ${canEdit ? `<form class="tp-add" data-add="${c.id}"><span class="tp-plus" aria-hidden="true">${ICON.plus}</span><input name="t" placeholder="Adicionar tarefa" aria-label="Adicionar uma tarefa em ${esc(c.title)}" autocomplete="off"></form>` : ''}
            ${done.length ? `<button type="button" class="tp-donebtn" data-sdone="${c.id}" aria-expanded="${!!st.showDone[c.id]}">${st.showDone[c.id] ? 'Esconder' : 'Ver'} as feitas (${done.length})</button>${st.showDone[c.id] ? `<ul class="tp-list">${done.map(row).join('')}</ul>` : ''}` : ''}
          </div>
        </section>`;
      }).join('')}
      ${canEdit ? `<button type="button" class="tp-newcol" data-newcol>${ICON.plus}<span>Novo tema</span></button>` : ''}</div>
    </div>`;
  }

  async function addTask(colId, title) {
    const { data, error } = await sb.from('tasks').insert({ project_id: p.id, title, entity_type: 'topic', entity_id: colId }).select().single();
    if (error) return toast(error.message);
    if (!st.tasks.some((t) => t.id === data.id)) st.tasks.push(data);
    draw(); box.querySelector(`[data-add="${colId}"] input`)?.focus();
  }
  async function toggle(t) {
    const prev = t.status; t.status = prev === 'done' ? 'todo' : 'done'; draw();
    const { error } = await sb.from('tasks').update({ status: t.status }).eq('id', t.id);
    if (error) { t.status = prev; draw(); toast(error.message); }
  }
  // várias pessoas: o menu fica aberto e cada clique liga ou desliga; "Toda a equipa" substitui a lista
  function pickPeople(btn, t) {
    document.querySelector('.tp-pop')?.remove();
    const m = document.createElement('div'); m.className = 'gi-menu pop-menu tp-pop'; m.setAttribute('role', 'menu'); m.setAttribute('aria-label', 'Pessoas');
    const drawMenu = () => { const sel = new Set(taskPeople(t)); m.innerHTML = `<div class="gi-mt">Quem faz</div>
      <button type="button" role="menuitemcheckbox" aria-checked="${!!t.for_all}" data-all><i class="tp-dd all">${ICON.team}</i><span>Toda a equipa</span>${t.for_all ? '<b class="tp-ck">✓</b>' : ''}</button><hr>
      ${st.people.map((x) => `<button type="button" role="menuitemcheckbox" aria-checked="${!t.for_all && sel.has(x.id)}" data-p="${x.id}" ${t.for_all ? 'disabled' : ''}><span class="avatar xs" style="--c:${esc(x.color)}${avImg(x)}">${esc(initials(x.display_name))}</span><span>${esc(x.display_name)}</span>${!t.for_all && sel.has(x.id) ? '<b class="tp-ck">✓</b>' : ''}</button>`).join('')}
      ${taskPeople(t).length || t.for_all ? '<hr><button type="button" data-none><i class="tp-dd none"></i><span>Ninguém</span></button>' : ''}`; };
    const save = async (patch) => { const prev = { assignee_ids: t.assignee_ids, assignee_id: t.assignee_id, for_all: t.for_all }; Object.assign(t, patch, { assignee_id: (patch.assignee_ids ?? t.assignee_ids ?? [])[0] || null }); drawMenu(); draw(); const { error } = await sb.from('tasks').update(patch).eq('id', t.id); if (error) { Object.assign(t, prev); drawMenu(); draw(); toast(error.message); } };
    m.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b || b.disabled) return;
      if (b.dataset.all !== undefined) return save({ for_all: !t.for_all, assignee_ids: [] });
      if (b.dataset.none !== undefined) { save({ for_all: false, assignee_ids: [] }); return close(); }
      const ids = new Set(taskPeople(t)); ids.has(b.dataset.p) ? ids.delete(b.dataset.p) : ids.add(b.dataset.p); save({ for_all: false, assignee_ids: [...ids] });
    });
    drawMenu(); document.body.append(m);
    const r = btn.getBoundingClientRect(); const w = m.offsetWidth, h = m.offsetHeight;
    m.style.left = `${Math.max(8, Math.min(window.innerWidth - w - 8, r.left))}px`;
    m.style.top = `${r.bottom + 6 + h > window.innerHeight - 8 ? Math.max(8, r.top - h - 6) : r.bottom + 6}px`;
    const close = () => { m.remove(); document.removeEventListener('pointerdown', out, true); document.removeEventListener('keydown', key, true); };
    const out = (e) => { if (!m.contains(e.target) && !btn.contains(e.target)) close(); };
    const key = (e) => { if (e.key === 'Escape') { close(); btn.focus(); } };
    setTimeout(() => { document.addEventListener('pointerdown', out, true); document.addEventListener('keydown', key, true); });
  }
  async function setField(t, k, v) {
    const prev = t[k]; t[k] = v; draw();
    const { error } = await sb.from('tasks').update({ [k]: v }).eq('id', t.id);
    if (error) { t[k] = prev; draw(); toast(error.message); }
  }
  // menu pequeno junto ao botão, para escolher a pessoa ou o departamento sem abrir a tarefa
  function pick(btn, title, opts, cur, done) {
    document.querySelector('.tp-pop')?.remove();
    const m = document.createElement('div'); m.className = 'gi-menu pop-menu tp-pop'; m.setAttribute('role', 'menu'); m.setAttribute('aria-label', title);
    m.innerHTML = `<div class="gi-mt">${esc(title)}</div>${opts.map((o, i) => `<button type="button" role="menuitemradio" aria-checked="${(o.id || null) === (cur || null)}" data-o="${i}">${o.html || '<i class="tp-dd none"></i>'}<span>${esc(o.label)}</span>${(o.id || null) === (cur || null) ? '<b class="tp-ck">✓</b>' : ''}</button>`).join('')}`;
    document.body.append(m);
    const r = btn.getBoundingClientRect(); const w = m.offsetWidth, h = m.offsetHeight;
    m.style.left = `${Math.max(8, Math.min(window.innerWidth - w - 8, r.left))}px`;
    m.style.top = `${r.bottom + 6 + h > window.innerHeight - 8 ? Math.max(8, r.top - h - 6) : r.bottom + 6}px`;
    const close = () => { m.remove(); document.removeEventListener('pointerdown', out, true); document.removeEventListener('keydown', key, true); };
    const out = (e) => { if (!m.contains(e.target) && !btn.contains(e.target)) close(); };
    const key = (e) => { if (e.key === 'Escape') { close(); btn.focus(); } };
    m.querySelectorAll('[data-o]').forEach((b) => b.addEventListener('click', () => { close(); done(opts[+b.dataset.o].id || null); }));
    setTimeout(() => { document.addEventListener('pointerdown', out, true); document.addEventListener('keydown', key, true); m.querySelector('[aria-checked="true"]')?.focus(); });
  }
  async function move(t, colId) {
    if (t.entity_id === colId) return;
    const prev = t.entity_id; t.entity_id = colId; draw();
    const { error } = await sb.from('tasks').update({ entity_type: 'topic', entity_id: colId }).eq('id', t.id);
    if (error) { t.entity_id = prev; draw(); toast(error.message); }
  }
  function colMenu(c) {
    const i = st.cols.indexOf(c);
    const m = modal(`<h2>Tema</h2><form class="stack">
      <div class="field"><label for="tpn">Nome</label><input id="tpn" name="title" value="${esc(c.title)}" required></div>
      <div class="field"><span class="label">Cor</span><div class="look-sw">${TOPIC_COLORS.map((x) => `<label class="look-c ${x === c.color ? 'on' : ''}" style="--c:${x}"><input type="radio" name="color" value="${x}" ${x === c.color ? 'checked' : ''} class="vh">&nbsp;</label>`).join('')}<label class="look-c look-cc" title="Outra cor"><input type="color" name="custom" value="${esc(c.color)}"></label></div></div>
      <div class="row wrap-gap"><button type="button" class="btn ghost sm" data-mv="-1" ${i === 0 ? 'disabled' : ''}>← Para a esquerda</button><button type="button" class="btn ghost sm" data-mv="1" ${i === st.cols.length - 1 ? 'disabled' : ''}>Para a direita →</button></div>
      <div class="row between"><button type="button" class="btn ghost danger-text" data-del>${ICON.trash} Apagar tema</button><div class="row"><button type="button" class="btn ghost" data-close>Cancelar</button><button class="btn primary">Guardar</button></div></div>
    </form>`);
    let custom = null;
    m.el.querySelector('[name=custom]').addEventListener('input', (e) => { custom = e.target.value; m.el.querySelectorAll('[name=color]').forEach((r) => (r.checked = false)); m.el.querySelectorAll('.look-c').forEach((l) => l.classList.toggle('on', l.classList.contains('look-cc'))); });
    m.el.querySelectorAll('[name=color]').forEach((r) => r.addEventListener('change', () => { custom = null; m.el.querySelectorAll('.look-c').forEach((l) => l.classList.toggle('on', l.contains(r))); }));
    m.el.querySelectorAll('[data-mv]').forEach((b) => b.addEventListener('click', async () => { const j = i + +b.dataset.mv; st.cols.splice(i, 1); st.cols.splice(j, 0, c); m.close(); draw(); await save(); }));
    m.el.querySelector('form').addEventListener('submit', async (e) => {
      e.preventDefault(); const f = new FormData(e.target);
      c.title = String(f.get('title')).trim() || c.title; c.color = custom || f.get('color') || c.color;
      m.close(); draw(); await save();
    });
    m.el.querySelector('[data-del]').addEventListener('click', async () => {
      const mine = st.tasks.filter((t) => t.entity_id === c.id); const n = mine.length; m.close();
      if (n) { const { error } = await sb.from('tasks').update({ entity_type: null, entity_id: null }).eq('entity_type', 'topic').eq('entity_id', c.id); if (error) return toast(error.message); }
      const at = st.cols.indexOf(c);
      st.cols = st.cols.filter((x) => x !== c); st.tasks = st.tasks.filter((t) => t.entity_id !== c.id); draw(); await save();
      undoToast(n ? `Tema "${c.title}" apagado. As ${n} tarefas ficaram sem tema.` : `Tema "${c.title}" apagado.`, async () => {
        if (n) { const { error } = await sb.from('tasks').update({ entity_type: 'topic', entity_id: c.id }).in('id', mine.map((t) => t.id)); if (error) return toast(error.message); }
        st.cols.splice(Math.min(at, st.cols.length), 0, c); st.tasks.push(...mine); draw(); await save();
      });
    });
  }

  box.addEventListener('submit', (e) => {
    const f = e.target.closest('[data-add]'); if (!f) return; e.preventDefault();
    const v = String(f.querySelector('input').value || '').trim(); if (v) addTask(f.dataset.add, v);
  });
  box.addEventListener('click', async (e) => {
    const tb = e.target.closest('[data-tact]');
    if (tb) {
      const t = st.tasks.find((x) => x.id === tb.closest('[data-task]')?.dataset.task); if (!t) return;
      if (tb.dataset.tact === 'toggle') return canEdit && toggle(t);
      if (tb.dataset.tact === 'who') return pickPeople(tb, t);
      if (tb.dataset.tact === 'dept') return pick(tb, 'Departamento', [{ id: null, label: 'Nenhum' }, ...depts.map((x) => ({ id: x.id, label: x.name, html: `<i class="tp-dd" style="--dc:${esc(x.color || '#888')}"></i>` }))], t.department, (v) => setField(t, 'department', v));
      return editTask(t, { tasks: st.tasks, people: st.people, projects: new Map([[p.id, p]]) }, () => draw());
    }
    const cm = e.target.closest('[data-cmenu]'); if (cm) return colMenu(st.cols.find((c) => c.id === cm.dataset.cmenu));
    const sd = e.target.closest('[data-sdone]'); if (sd) { st.showDone[sd.dataset.sdone] = !st.showDone[sd.dataset.sdone]; return draw(); }
    if (e.target.closest('[data-newcol]')) {
      const c = { id: rid(), title: 'Novo tema', color: TOPIC_COLORS[st.cols.length % TOPIC_COLORS.length] };
      st.cols.push(c); draw(); await save(); colMenu(c);
    }
  });
  // arrastar tarefas de um tema para outro
  let drag = null;
  box.addEventListener('dragstart', (e) => { const li = e.target.closest?.('[data-task]'); if (!li) return; drag = li.dataset.task; e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', drag); li.classList.add('dragging'); });
  box.addEventListener('dragend', () => { drag = null; box.querySelectorAll('.dragging, .drop-on').forEach((x) => x.classList.remove('dragging', 'drop-on')); });
  box.addEventListener('dragover', (e) => { const col = e.target.closest?.('[data-col]'); if (!col || !drag) return; e.preventDefault(); box.querySelectorAll('.drop-on').forEach((x) => x !== col && x.classList.remove('drop-on')); col.classList.add('drop-on'); });
  box.addEventListener('drop', (e) => { const col = e.target.closest?.('[data-col]'); if (!col || !drag) return; e.preventDefault(); const t = st.tasks.find((x) => x.id === drag); if (t) move(t, col.dataset.col); });

  const reload = () => { clearTimeout(ch._t); ch._t = setTimeout(() => { const a = document.activeElement; if (box.contains(a) && a.matches('input')) return; load(); }, 500); };
  const ch = sb.channel('topics-' + tool.id + Math.random().toString(36).slice(2))
    .on('postgres_changes', { event: '*', schema: DB_SCHEMA, table: 'tasks', filter: `project_id=eq.${p.id}` }, reload).subscribe();
  const obs = new MutationObserver(() => { if (!document.body.contains(box)) { st.dead = true; sb.removeChannel(ch); obs.disconnect(); } });
  obs.observe(document.body, { childList: true, subtree: true });
  box.innerHTML = '<p class="muted">A carregar…</p>';
  load();
}

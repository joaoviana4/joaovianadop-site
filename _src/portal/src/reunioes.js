import { saveLater, sb, esc, toast, modal, confirmBox, ICON, isFolded, setFolded, avImg, initials } from './lib.js';
import { loadPeople } from './tasks.js';

// Reuniões (ferramenta "meetings"): cada reunião é uma coluna — Reunião 1, Reunião 2… — com a data, as questões a falar
// e, depois de feita, o que se decidiu em cada uma (a ata). Prepara-se e escreve-se a ata numa janela própria.
// boards.data = { meetings: [{ id, title, date, time, place, people: [userId], items: [{ id, q, a, dept }], notes }] }

const rid = () => (crypto.randomUUID ? crypto.randomUUID() : 'm' + Math.random().toString(36).slice(2, 12));
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const fmtDay = (iso) => { if (!iso) return 'Sem data'; const d = new Date(iso + 'T00:00:00'); return `${d.getDate()} de ${MESES[d.getMonth()]} de ${d.getFullYear()}`; };
const answered = (it) => !!(it.a || '').trim();

export async function reunioesTool(box, p, tool) {
  const canEdit = p.canEdit !== false;
  const depts = p.departments || [];
  const st = { data: { meetings: [], ...(tool.data || {}) }, people: [] };
  if (!Array.isArray(st.data.meetings)) st.data.meetings = [];
  const M = () => st.data.meetings;
  const saveNow = async () => { tool.data = st.data; const { error } = await sb.from('boards').update({ data: st.data }).eq('id', tool.id); if (error) toast('Não foi possível guardar: ' + error.message); };
  const save = saveLater(saveNow, 600);
  const nameOf = (m) => m.title || `Reunião ${M().indexOf(m) + 1}`;
  const personOf = (id) => st.people.find((x) => x.id === id);
  const deptOf = (id) => depts.find((d) => d.id === id);
  const av = (x) => `<span class="avatar sm" style="--c:${esc(x.color || '#888')}${avImg(x)}">${esc(initials(x.display_name))}</span>`;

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
    const who = (m.people || []).map(personOf).filter(Boolean);
    const n = m.items.length, a = m.items.filter(answered).length;
    return `<section class="es-col mt-col ${fold ? 'folded' : ''}" data-mt="${m.id}">
      <header class="es-h">
        <button type="button" class="mt-title" data-open>${esc(nameOf(m))}</button>
        <button type="button" class="es-fold" data-fold aria-expanded="${!fold}" title="${fold ? 'Abrir' : 'Recolher'}" aria-label="${fold ? 'Abrir' : 'Recolher'} ${esc(nameOf(m))}">${ICON.chev}</button>
      </header>
      <p class="mt-when">${ICON.calendar}<span>${esc(fmtDay(m.date))}${m.time ? ` · ${esc(m.time)}` : ''}${m.place ? ` · ${esc(m.place)}` : ''}</span></p>
      <span class="mt-st ${tone}">${esc(label)}</span>
      <div class="es-peekw"><div class="es-foldin"><button type="button" class="es-peek" data-fold><span class="es-peek-n">${n ? `${n} ${n === 1 ? 'questão' : 'questões'} · ${a} ${a === 1 ? 'respondida' : 'respondidas'}` : 'Sem questões'}${who.length ? ` · ${who.length} ${who.length === 1 ? 'pessoa' : 'pessoas'}` : ''}</span></button></div></div>
      <div class="es-bodyw"><div class="es-foldin es-body">
        ${who.length ? `<div class="mt-who">${who.map((x) => `<span class="mt-pp" title="${esc(x.display_name)}">${av(x)}<span>${esc(x.display_name.split(' ')[0])}</span></span>`).join('')}</div>` : ''}
        <div class="mt-sec"><b>Questões a falar</b>${n ? `<span class="tp-count">${n}</span>` : ''}</div>
        ${n ? `<ol class="mt-ql">${m.items.map(qline).join('')}</ol>` : `<p class="muted small">${canEdit ? 'Ainda sem questões. Abre a reunião para a preparar.' : 'Sem questões.'}</p>`}
        ${(m.notes || '').trim() ? `<div class="mt-sec"><b>Notas</b></div><p class="mt-notes">${esc(m.notes)}</p>` : ''}
        <div class="mt-acts"><button type="button" class="btn ${canEdit ? 'primary' : 'ghost'} sm" data-open>${canEdit ? (a || !n ? 'Abrir a ata' : 'Preparar / escrever a ata') : 'Ver a ata'}</button><button type="button" class="btn ghost sm" data-copy title="Copia a ata como texto, para mandar por email ou mensagem">${ICON.copy} Copiar</button></div>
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
      M().push(m); save(); draw(); const cols = box.querySelector('.es-cols'); if (cols) cols.scrollLeft = cols.scrollWidth; openMeeting(m, true);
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
    const who = (m.people || []).map(personOf).filter(Boolean).map((x) => x.display_name);
    const L = [`${nameOf(m)} — ${p.name}`, `${fmtDay(m.date)}${m.time ? `, ${m.time}` : ''}${m.place ? ` · ${m.place}` : ''}`];
    if (who.length) L.push(`Presentes: ${who.join(', ')}`);
    L.push('');
    m.items.forEach((it, i) => { L.push(`${i + 1}. ${it.q}${deptOf(it.dept) ? ` [${deptOf(it.dept).name}]` : ''}`); L.push(answered(it) ? `   → ${it.a.trim().replace(/\n/g, '\n     ')}` : '   → (por responder)'); });
    if ((m.notes || '').trim()) L.push('', 'Notas:', m.notes.trim());
    return L.join('\n');
  }
  async function copyAta(m) { try { await navigator.clipboard.writeText(ataText(m)); toast('Ata copiada. Podes colá-la num email ou numa mensagem.'); } catch { toast('Não foi possível copiar.'); } }

  // ---------- janela da reunião: preparar e escrever a ata ----------
  function openMeeting(m, fresh = false) {
    if (!m) return;
    const i = M().indexOf(m); const prev = M()[i - 1];
    const carry = prev ? prev.items.filter((x) => !answered(x) && !m.items.some((y) => y.from === x.id)) : [];
    const ro = canEdit ? '' : 'readonly';
    const row = (it, k) => `<li class="mt-it" data-it="${it.id}">
        <div class="mt-itq"><span class="mt-n">${k + 1}</span><textarea data-q rows="1" placeholder="Questão a falar" aria-label="Questão ${k + 1}" ${ro}>${esc(it.q || '')}</textarea>
          ${depts.length ? `<select data-dept aria-label="Departamento" ${canEdit ? '' : 'disabled'}><option value="">Departamento</option>${depts.map((d) => `<option value="${esc(d.id)}" ${it.dept === d.id ? 'selected' : ''}>${esc(d.name)}</option>`).join('')}</select>` : ''}
          ${canEdit ? `<button type="button" class="es-x mt-rm" data-rm aria-label="Tirar a questão ${k + 1}">${ICON.close}</button>` : ''}</div>
        <textarea data-a class="mt-a" rows="1" placeholder="O que se decidiu (depois da reunião)" aria-label="Decisão da questão ${k + 1}" ${ro}>${esc(it.a || '')}</textarea></li>`;
    const md = modal(`<div class="mt-modal">
      <div class="mt-mh"><input class="mt-name" data-title value="${esc(m.title || '')}" placeholder="${esc(nameOf(m))}" aria-label="Nome da reunião" ${ro}></div>
      <div class="mt-meta">
        <label><span>Data</span><input type="date" data-date value="${esc(m.date || '')}" ${ro}></label>
        <label><span>Hora</span><input type="time" data-time value="${esc(m.time || '')}" ${ro}></label>
        <label class="grow"><span>Local ou link</span><input data-place value="${esc(m.place || '')}" placeholder="Ex.: estúdio, Google Meet…" ${ro}></label>
      </div>
      <div class="mt-sec"><b>Presentes</b></div>
      <div class="mt-people" data-people>${st.people.length ? st.people.map((x) => `<button type="button" class="mt-pick ${(m.people || []).includes(x.id) ? 'on' : ''}" data-pid="${x.id}" aria-pressed="${(m.people || []).includes(x.id)}" ${canEdit ? '' : 'disabled'}>${av(x)}<span>${esc(x.display_name)}</span></button>`).join('') : '<span class="muted small">Sem pessoas no projeto.</span>'}</div>
      <div class="mt-sec"><b>Questões a falar</b><span class="muted small">Antes: escreve as questões. Depois: o que se decidiu em cada uma.</span></div>
      ${carry.length && canEdit ? `<button type="button" class="mt-carry" data-carry>${ICON.plus} Trazer ${carry.length === 1 ? 'a questão' : `as ${carry.length} questões`} por responder da ${esc(nameOf(prev))}</button>` : ''}
      <ol class="mt-items" data-items>${m.items.map(row).join('')}</ol>
      ${canEdit ? `<form class="mt-addq" data-addq><input name="q" placeholder="Nova questão — Enter para juntar" aria-label="Nova questão" autocomplete="off"><button class="btn ghost sm">${ICON.plus} Questão</button></form>` : ''}
      <div class="mt-sec"><b>Notas da reunião</b></div>
      <textarea class="mt-notes-in" data-notes rows="3" placeholder="Outras coisas que se falaram, próximos passos…" ${ro}>${esc(m.notes || '')}</textarea>
      <div class="row between wrap-gap mt-foot">
        ${canEdit ? `<button type="button" class="btn ghost danger-text" data-del>${ICON.trash} Apagar reunião</button>` : '<span></span>'}
        <div class="row"><button type="button" class="btn ghost" data-copyata>${ICON.copy} Copiar a ata</button><button type="button" class="btn primary" data-close>Feito</button></div>
      </div></div>`, { wide: true });
    const el = md.el;
    const grow = (t) => { t.style.height = 'auto'; t.style.height = `${t.scrollHeight + 2}px`; };
    const bullets = (t) => {
      t.addEventListener('input', (e) => { if (e.inputType !== 'insertText' || e.data !== ' ') return; const ls = t.value.lastIndexOf('\n', t.selectionStart - 1) + 1, pos = t.selectionStart; if (pos - ls === 2 && /^[-*] $/.test(t.value.slice(ls, pos))) { t.setRangeText('• ', ls, pos, 'end'); t.dispatchEvent(new Event('input')); } });
      t.addEventListener('keydown', (e) => {
        if (e.key !== 'Enter' || e.shiftKey || e.isComposing) return; const ls = t.value.lastIndexOf('\n', t.selectionStart - 1) + 1; const end = t.value.indexOf('\n', ls); const line = t.value.slice(ls, end < 0 ? t.value.length : end);
        if (!line.startsWith('• ')) return; e.preventDefault();
        if (line.trim() === '•') t.setRangeText('', ls, ls + line.length, 'end'); else t.setRangeText('\n• ', t.selectionStart, t.selectionEnd, 'end');
        t.dispatchEvent(new Event('input'));
      });
    };
    const itemOf = (x) => m.items.find((it) => it.id === x.closest('[data-it]')?.dataset.it);
    const after = () => { save(); draw(); };
    const bindRows = () => {
      el.querySelectorAll('.mt-modal textarea').forEach((t) => { grow(t); if (!t.dataset.b) { t.dataset.b = '1'; t.addEventListener('input', () => grow(t)); if (canEdit && !t.matches('[data-q]')) bullets(t); } });
      if (!canEdit) return;
      el.querySelectorAll('[data-q]').forEach((t) => { t.oninput = () => { itemOf(t).q = t.value; grow(t); save(); }; t.onkeydown = (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); el.querySelector('[data-addq] input')?.focus(); } }; });
      el.querySelectorAll('[data-a]').forEach((t) => { t.oninput = () => { itemOf(t).a = t.value; grow(t); save(); }; });
      el.querySelectorAll('[data-dept]').forEach((s) => { s.onchange = () => { itemOf(s).dept = s.value || null; save(); }; });
      el.querySelectorAll('[data-rm]').forEach((b) => { b.onclick = () => {
        const it = itemOf(b);
        if ((it.q || it.a) && !b.classList.contains('sure')) { b.classList.add('sure'); b.innerHTML = 'Tirar?'; setTimeout(() => { if (b.isConnected) { b.classList.remove('sure'); b.innerHTML = ICON.close; } }, 2500); return; }
        m.items = m.items.filter((x) => x !== it); redrawItems(); save();
      }; });
    };
    const redrawItems = () => { el.querySelector('[data-items]').innerHTML = m.items.map(row).join(''); bindRows(); };
    bindRows();
    if (canEdit) {
      el.querySelector('[data-title]').addEventListener('input', (e) => { m.title = e.target.value.trim() ? e.target.value : ''; save(); });
      el.querySelector('[data-date]').addEventListener('change', (e) => { m.date = e.target.value; save(); });
      el.querySelector('[data-time]').addEventListener('change', (e) => { m.time = e.target.value; save(); });
      el.querySelector('[data-place]').addEventListener('input', (e) => { m.place = e.target.value; save(); });
      el.querySelector('[data-notes]').addEventListener('input', (e) => { m.notes = e.target.value; save(); });
      el.querySelectorAll('[data-pid]').forEach((b) => b.addEventListener('click', () => {
        const on = !(m.people || []).includes(b.dataset.pid); m.people = on ? [...(m.people || []), b.dataset.pid] : m.people.filter((x) => x !== b.dataset.pid);
        b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); save();
      }));
      el.querySelector('[data-addq]')?.addEventListener('submit', (e) => {
        e.preventDefault(); const inp = e.target.q; const q = inp.value.trim(); if (!q) return;
        m.items.push({ id: rid(), q, a: '', dept: null }); inp.value = ''; redrawItems(); save(); inp.focus();
      });
      el.querySelector('[data-carry]')?.addEventListener('click', (e) => { carry.forEach((x) => m.items.push({ id: rid(), q: x.q, a: '', dept: x.dept || null, from: x.id })); e.target.remove(); redrawItems(); save(); });
      el.querySelector('[data-del]')?.addEventListener('click', async () => {
        md.close(); await saveNow();
        if (!(await confirmBox(`Apagar a ${nameOf(m)}${m.items.length ? ` e as ${m.items.length} questões` : ''}? Não dá para desfazer.`, 'Apagar'))) return openMeeting(m);
        st.data.meetings = M().filter((x) => x !== m); await saveNow(); draw();
      });
    }
    el.querySelector('[data-copyata]').addEventListener('click', () => copyAta(m));
    el.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', after));
    // fechar com Esc ou clicando fora também redesenha as colunas
    const obs = new MutationObserver(() => { if (!el.isConnected) { obs.disconnect(); draw(); } });
    obs.observe(document.getElementById('modal'), { childList: true });
    setTimeout(() => (fresh && canEdit ? el.querySelector('[data-addq] input') : null)?.focus(), 60);
  }

  box.innerHTML = '<p class="muted">A carregar…</p>';
  try { st.people = await loadPeople(); } catch { st.people = []; }
  draw();
}

// O calendário de um projeto no Google Calendar, no Calendário da Apple ou no Outlook, por um link privado (.ics).
// Cada pessoa tem o seu link por projeto (studio.calendar_feeds); a função studio-calendario serve o ficheiro com o que
// essa pessoa pode ver: eventos dos calendários do projeto, dias de rodagem e prazos das tarefas.
// O Google vai buscar as mudanças quando quer (de horas a um dia); a Apple e o Outlook mais depressa.
import { sb, esc, ICON, toast, sidePanel, state, confirmBox, SUPABASE_URL } from './lib.js';

const feedUrl = (tok) => `${SUPABASE_URL}/functions/v1/studio-calendario/${tok}.ics`;
const webcal = (tok) => feedUrl(tok).replace(/^https:/, 'webcal:');
// ligação "subscrever" do Google Calendar (não documentada, mas é a que as apps de agenda usam)
const google = (tok) => `https://www.google.com/calendar/render?cid=${webcal(tok)}`;
const TASKS = [['all', 'Todas'], ['mine', 'Só as minhas'], ['none', 'Nenhuma']];
const when = (s) => { const d = new Date(s); const min = Math.round((Date.now() - d) / 60000); return min < 2 ? 'agora mesmo' : min < 60 ? `há ${min} min` : min < 1440 ? `há ${Math.round(min / 60)} h` : d.toLocaleDateString('pt-PT', { day: 'numeric', month: 'short' }); };

async function copy(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch { /* sem acesso à área de transferência */ }
  const t = document.createElement('textarea'); t.value = text; t.style.cssText = 'position:fixed;opacity:0'; document.body.append(t); t.select();
  let ok = false; try { ok = document.execCommand('copy'); } catch { ok = false; } t.remove(); return ok;
}

export async function calendarLinkPanel(p, { name } = {}) {
  name = name || (p.is_central ? 'Central de Produção' : p.name);
  const sp = sidePanel({ label: 'Ver no teu calendário', cls: 'gc-sp' });
  sp.body.innerHTML = '<div class="mtp gcp"><p class="muted" style="padding:28px">A abrir…</p></div>';
  const get = async () => (await sb.from('calendar_feeds').select('token, tasks, last_fetched_at').eq('project_id', p.id).eq('user_id', state.user.id).maybeSingle()).data;
  let f = await get();
  const draw = () => {
    sp.body.innerHTML = `<div class="mtp gcp">
      <header class="mtp-h">
        <div class="mtp-top"><span class="mtp-kick">Google Calendar · iPhone · Outlook</span><div class="mtp-tools"><button type="button" class="icon-btn mtp-x" data-x aria-label="Fechar">${ICON.close}</button></div></div>
        <h2 class="gcp-h">As datas de ${esc(name)} no teu calendário</h2>
        <p class="gcp-lead">Aparece um calendário chamado «${esc(name)}» com os eventos dos calendários do projeto, os dias de rodagem e os prazos das tarefas. Quando alguém muda alguma coisa no Studio, muda lá também.</p>
      </header>
      <div class="mtp-body gcp-b">
      ${!f ? `<button type="button" class="btn primary gcp-big" data-mk>${ICON.calendar} Criar o meu link</button>
        <p class="mtp-hint">O link é só teu e mostra apenas o que tu podes ver no Studio.</p>` : `
        <div class="gcp-opts">
          <a class="gcp-opt" href="${esc(google(f.token))}" target="_blank" rel="noopener"><span class="gcp-ic g">G</span><span class="gcp-tx"><b>Juntar ao Google Calendar</b><small>Abre o Google e confirma «Adicionar». O Google só vai buscar as mudanças de tantas em tantas horas (às vezes até um dia).</small></span></a>
          <a class="gcp-opt" href="${esc(webcal(f.token))}"><span class="gcp-ic">${ICON.calendar}</span><span class="gcp-tx"><b>iPhone, iPad ou Mac</b><small>Abre o Calendário da Apple para subscrever. Atualiza bem mais depressa.</small></span></a>
          <button type="button" class="gcp-opt" data-copy><span class="gcp-ic">${ICON.copy}</span><span class="gcp-tx"><b>Copiar o link</b><small>Para o Outlook ou outra app: «subscrever calendário a partir de um URL».</small></span></button>
        </div>
        <div class="gcp-f"><span>Prazos das tarefas</span><div class="gcp-seg" role="radiogroup" aria-label="Prazos das tarefas">${TASKS.map(([k, l]) => `<button type="button" role="radio" data-tk="${k}" aria-checked="${f.tasks === k}">${l}</button>`).join('')}</div></div>
        <p class="mtp-hint">${f.last_fetched_at ? `O teu calendário veio buscar as datas pela última vez ${esc(when(f.last_fetched_at))}.` : 'Ainda nenhum calendário veio buscar este link.'} No Android: junta-o no Google Calendar (se o telemóvel não deixar, faz esse passo no computador) e depois aparece sozinho na app.</p>
        <details class="gcp-more"><summary>Segurança do link</summary>
          <p>Quem tiver este link vê estas datas sem precisar de conta. Se o partilhaste sem querer, troca-o: o antigo deixa de funcionar e voltas a juntar o novo.</p>
          <button type="button" class="btn ghost" data-renew>Trocar o link</button></details>`}
      </div></div>`;
    sp.body.querySelector('[data-x]').addEventListener('click', () => sp.close());
    sp.body.querySelector('[data-mk]')?.addEventListener('click', async (e) => {
      e.currentTarget.disabled = true;
      const { data, error } = await sb.from('calendar_feeds').insert({ project_id: p.id }).select('token, tasks, last_fetched_at').single();
      if (error) { toast('Não foi possível criar o link: ' + error.message); e.currentTarget.disabled = false; return; }
      f = data; draw();
    });
    sp.body.querySelector('[data-copy]')?.addEventListener('click', async () => { toast((await copy(feedUrl(f.token))) ? 'Link copiado.' : 'Não deu para copiar: carrega no link do iPhone ou do Google.'); });
    sp.body.querySelectorAll('[data-tk]').forEach((b) => b.addEventListener('click', async () => {
      const prev = f.tasks; f.tasks = b.dataset.tk; draw();
      const { error } = await sb.from('calendar_feeds').update({ tasks: f.tasks }).eq('token', f.token);
      if (error) { f.tasks = prev; draw(); toast(error.message); } else toast('Guardado. O calendário mostra isto na próxima vez que vier buscar as datas.');
    }));
    sp.body.querySelector('[data-renew]')?.addEventListener('click', async () => {
      if (!(await confirmBox('Trocar o link? O link antigo deixa de funcionar e tens de voltar a juntar o novo ao teu calendário.', 'Trocar o link'))) return;
      const tasks = f.tasks;
      const del = await sb.from('calendar_feeds').delete().eq('token', f.token);
      if (del.error) return toast(del.error.message);
      const { data, error } = await sb.from('calendar_feeds').insert({ project_id: p.id, tasks }).select('token, tasks, last_fetched_at').single();
      if (error) { f = null; draw(); return toast(error.message); }
      f = data; draw(); toast('Link trocado. Junta o novo ao teu calendário.');
    });
  };
  draw();
}

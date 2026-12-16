// Disponibilidades da equipa: um calendário por projeto onde cada pessoa marca os dias em que não está disponível
// (ou só está parte do dia). Vive na página "Equipa e disponibilidades" e não aparece na barra das ferramentas.
// Guardado como uma ferramenta escondida (boards.kind = 'avail'), em data.events = [{ id, who: [user_id], state, title, start, end }]
//   state: 'out' (indisponível) ou 'part' (só parte do dia). Um registo sem pessoa (who vazio) é só uma nota da equipa.
// Os outros calendários do projeto leem isto para mostrar quem está livre nas datas de um evento.
import { sb, esc, state } from './lib.js';

export const AVAIL_KIND = 'avail';
// cores distintas por pessoa (as cores das contas são quase todas iguais)
const PAL = ['#E5484D', '#2B7FFF', '#2FB67C', '#E3B341', '#9B6CFF', '#F08A24', '#E05FA8', '#1F8A8A', '#8A8A99', '#C2410C'];

// a ferramenta das disponibilidades do projeto (com os dados); cria-a se não existir e se puder
export async function availBoard(p, create = false) {
  const { data } = await sb.from('boards').select('*').eq('project_id', p.id).eq('kind', AVAIL_KIND).order('created_at').limit(1);
  if (data?.[0]) return data[0];
  if (!create) return null;
  const { data: row, error } = await sb.from('boards').insert({ project_id: p.id, title: 'Disponibilidades da equipa', kind: AVAIL_KIND, position: 9999, data: { events: [] } }).select().single();
  if (error) return null;
  return row;
}

// as pessoas do projeto (com conta), cada uma com uma cor e o primeiro nome
export async function teamOf(p, people) {
  const { data } = await sb.from('project_members').select('user_id').eq('project_id', p.id);
  return colorTeam(people, [...(data || []).map((m) => m.user_id), p.created_by]);
}
// as pessoas com estes ids, por ordem do nome e cada uma com a sua cor (igual no computador e no telemóvel)
export function colorTeam(people, idList) {
  const ids = new Set((idList || []).filter(Boolean));
  return (people || []).filter((x) => ids.has(x.id))
    .sort((a, b) => String(a.display_name).localeCompare(String(b.display_name), 'pt'))
    .map((x, i) => ({ id: x.id, name: x.display_name || 'Sem nome', first: String(x.display_name || '').split(/\s+/)[0] || 'Sem nome', color: PAL[i % PAL.length] }));
}

// quem está livre entre duas datas (inclusive)
export function whoFree(events, members, a, b) {
  const on = (events || []).filter((e) => (e.who || []).length && (e.end || e.start) >= a && e.start <= b);
  return members.map((m) => {
    const mine = on.filter((e) => e.who.includes(m.id));
    const st = mine.some((e) => e.state !== 'part') ? 'out' : mine.length ? 'part' : 'ok';
    return { m, st, mine };
  });
}

const fmt = (s) => new Date(s + 'T12:00:00').toLocaleDateString('pt-PT', { day: 'numeric', month: 'short' });
const span = (e) => (e.end && e.end !== e.start ? `${fmt(e.start)} – ${fmt(e.end)}` : fmt(e.start));

// o quadro "quem está disponível" (para o evento de um calendário)
export function freeHtml(events, members, a, b, base) {
  if (!members.length) return '';
  if (!events) return `<p class="muted small">Ainda não há disponibilidades marcadas. <a href="${esc(base)}/equipa/disponibilidades">Marcar em Equipa e disponibilidades</a></p>`;
  const rows = whoFree(events, members, a, b || a);
  const order = { out: 0, part: 1, ok: 2 };
  const nOk = rows.filter((r) => r.st === 'ok').length;
  return `<p class="avw-sum">${nOk === rows.length ? 'Toda a equipa está disponível' : `${nOk} de ${rows.length} disponíveis`}</p>
    <ul class="avw">${rows.sort((x, y) => order[x.st] - order[y.st]).map((r) => `<li class="avw-${r.st}"><i style="--c:${esc(r.m.color)}"></i><b>${esc(r.m.name)}</b><span>${r.st === 'ok' ? 'disponível' : r.st === 'out' ? 'indisponível' : 'só parte do dia'}${r.mine.length ? ` · ${r.mine.map((e) => `${esc(e.title || (e.state === 'part' ? 'parte do dia' : 'fora'))} (${span(e)})`).join('; ')}` : ''}</span></li>`).join('')}</ul>`;
}

// Épocas: eventos longos (ex.: ondas gigantes, época balnear) não ocupam os dias do calendário; aparecem no topo
// ("Estamos em…"). Um evento pode ser marcado à mão (epoca: true/false); sem isso, conta como época a partir de 4 semanas.
export const isEpoca = (e) => (typeof e?.epoca === 'boolean' ? e.epoca : !!e?.start && (new Date((e.end || e.start) + 'T12:00:00') - new Date(e.start + 'T12:00:00')) / 864e5 >= 27);
export const epocaRange = (e) => `${fmt(e.start)} – ${fmt(e.end || e.start)}`;

// a página das disponibilidades (dentro de Equipa e disponibilidades)
export async function availPage(box, p) {
  box.innerHTML = '<p class="muted">A carregar…</p>';
  const b = await availBoard(p, p.canEdit !== false);
  if (!b) { box.innerHTML = '<p class="muted">Ainda não há disponibilidades neste projeto.</p>'; return; }
  box.innerHTML = `<p class="muted small avw-intro">Cada pessoa marca aqui os dias em que <b>não</b> está disponível (ou só está parte do dia). Os calendários do projeto usam isto para mostrar quem está livre quando se junta um evento.</p><div data-avcal></div>`;
  const { calendarTool } = await import('./calendar.js');
  calendarTool(box.querySelector('[data-avcal]'), p, b, { mode: 'avail', me: state.user?.id });
}

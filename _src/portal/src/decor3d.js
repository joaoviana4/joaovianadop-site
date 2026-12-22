// O 3D de um décor, na página do décor: um cartão por maquete ou scan, com a última imagem do 3D, que abre logo em 3D.
// Os mapas ainda sem sala ficam numa lista simples por baixo.
import { sb, esc, ICON, toast } from './lib.js';
import { newLightmapData } from './lmdata.js';

export const OPEN3D = 'portal-abre-3d';
const has3d = (d) => !!d?.scan?.path || (d?.items || []).filter((x) => x.kind === 'set').length >= 3;
const flag = (id, what) => { try { sessionStorage.setItem(OPEN3D, `${id}|${what}`); } catch { /* sem armazenamento */ } };
export function takeFlag(id) { try { const [i, w] = (sessionStorage.getItem(OPEN3D) || '').split('|'); if (i !== id) return null; sessionStorage.removeItem(OPEN3D); return w; } catch { return null; } }

export async function createBase(p, loc, data = null) {
  const grp = (p.departments || []).some((d) => d.id === 'imagem') ? 'imagem' : null;
  return sb.from('boards').insert({ project_id: p.id, kind: 'lightmap', title: `Montagem base — ${loc.name}`, group_id: grp, data: { ...(data || newLightmapData()), location_id: loc.id } }).select().single();
}

// sec: a secção da página (fica escondida enquanto o décor não tiver mapas). onCount(n) avisa quantos há.
export async function decor3d(sec, p, loc, base, onCount = () => {}) {
  if (!sec) return;
  const { data } = await sb.from('boards').select('id, title, updated_at, data').eq('project_id', p.id).eq('kind', 'lightmap').eq('data->>location_id', loc.id).order('updated_at', { ascending: false });
  if (!sec.isConnected) return; const list = (data || []).filter((b) => b.data?.location_id === loc.id);
  const td = list.filter((b) => has3d(b.data)), rest = list.filter((b) => !td.includes(b)); td.sort((a, b) => !!a.data.shot_id - !!b.data.shot_id);
  const when = (d) => new Date(d).toLocaleDateString('pt-PT', { day: 'numeric', month: 'short' });
  const what = (d) => { const n = d.items.filter((x) => x.kind === 'set').length; return [n ? `${n} ${n === 1 ? 'peça' : 'peças'}` : '', d.scan?.path ? 'scan' : '', d.shot_id ? 'mapa de um plano' : ''].filter(Boolean).join(' · '); };
  sec.hidden = !list.length;
  sec.innerHTML = `<div class="row between wrap-gap"><h2 class="h3">${td.length ? '3D do décor' : 'Mapas de luz'}</h2><span class="row"><button type="button" class="btn ghost sm" data-add3d title="Abrir um scan feito com o telemóvel">${ICON.plus} Scan 3D</button><button type="button" class="btn ghost sm" data-newlm>${ICON.plus} Mapa de luz</button></span></div>
    ${td.length ? `<div class="d3-grid">${td.map((b) => `<div class="d3-card"><a href="${base}/f/${b.id}" data-open3d="${b.id}" aria-label="Abrir ${esc(b.title)} em 3D"><span class="d3-img">${/^data:image\/jpeg;base64,/.test(b.data.pv3 || '') ? `<img src="${esc(b.data.pv3)}" alt="">` : ICON.home}</span><b>${esc(b.title)}</b><span class="small muted">${esc(what(b.data))} · ${when(b.updated_at)}</span></a><a class="small link-btn" href="${base}/f/${b.id}" data-openmap="${b.id}">${ICON.bulb} Ver a planta</a></div>`).join('')}</div>` : ''}
    ${rest.length ? `${td.length ? '<p class="small muted d3-more">Outros mapas de luz</p>' : ''}<ul class="links">${rest.map((b) => `<li><a href="${base}/f/${b.id}">${ICON.bulb} ${esc(b.title)}</a></li>`).join('')}</ul>` : ''}`;
  sec.querySelectorAll('[data-open3d]').forEach((a) => a.addEventListener('click', () => flag(a.dataset.open3d, '3d')));
  sec.querySelectorAll('[data-openmap]').forEach((a) => a.addEventListener('click', () => flag(a.dataset.openmap, 'planta')));
  const make = async (w) => { const { data: t, error } = await createBase(p, loc); if (error) { toast(error.message); return; } if (w) flag(t.id, w); location.hash = `${base}/f/${t.id}`; };
  sec.querySelector('[data-newlm]').onclick = () => make();
  sec.querySelector('[data-add3d]').onclick = () => { const b = list.find((x) => !x.data.shot_id); if (!b) { make('scan'); return; } flag(b.id, 'scan'); location.hash = `${base}/f/${b.id}`; };
  onCount(list.length);
}

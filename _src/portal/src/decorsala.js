import { sb } from './lib.js';
import { newLightmapData } from './lmdata.js';
import { setZ } from './setgeo.js';

// A sala de um décor: as paredes, vãos e móveis do mapa "Maquete" / "Montagem base" desse décor (data.location_id).
// Um mapa de luz novo de um plano ou de uma cena passada nesse décor começa já com uma cópia da sala; mexer na cópia
// não muda a do décor.
const uid = () => Math.random().toString(36).slice(2, 10);
const rad = (d) => (d * Math.PI) / 180;

export async function decorSets(projectId, locId) {
  if (!locId) return [];
  const { data } = await sb.from('boards').select('id, data, updated_at').eq('project_id', projectId).eq('kind', 'lightmap').eq('data->>location_id', locId);
  const maps = (data || []).filter((b) => b.data?.location_id === locId && !b.data?.shot_id); const best = maps.map((b) => (b.data?.items || []).filter((x) => x.kind === 'set' || (x.kind === 'light' && x.lm && !x.gear_id))).sort((a, b) => b.length - a.length)[0] || [];
  const out = best.map((x) => ({ ...x, id: uid(), mq: true })); out.scan = maps.find((b) => b.data?.scan?.path)?.data.scan || null; return out; // o scan vai com a sala, para os mapas dos planos
}
export async function sceneDecor(sceneId) {
  if (!sceneId) return null;
  const { data } = await sb.from('scenes').select('location_id, location_ids').eq('id', sceneId).maybeSingle();
  return data?.location_id || data?.location_ids?.[0] || null;
}

// sítios livres dentro da sala, para a câmara e as pessoas não nascerem dentro de um móvel
function freeSpots(sets) {
  const walls = sets.filter((s) => s.piece === 'parede').map((s) => { const c = Math.cos(rad(s.rot || 0)) * s.w / 2, n = Math.sin(rad(s.rot || 0)) * s.w / 2; return [s.x - c, s.y - n, s.x + c, s.y + n]; });
  if (walls.length < 3) return null;
  const solid = sets.filter((s) => s.kind === 'set' && !['tapete', 'vao'].includes(s.piece) && setZ(s)[0] < 1.8);
  const dist = (x, y) => Math.min(...solid.map((s) => { const a = rad(s.rot || 0), dx = x - s.x, dy = y - s.y; const u = Math.abs(dx * Math.cos(a) + dy * Math.sin(a)) - s.w / 2, v = Math.abs(-dx * Math.sin(a) + dy * Math.cos(a)) - s.h / 2; return Math.max(u, v) < 0 ? -1 : Math.hypot(Math.max(0, u), Math.max(0, v)); }));
  const inside = (x, y) => walls.filter(([x0, y0, x1, y1]) => (y0 > y) !== (y1 > y) && x < x0 + ((y - y0) * (x1 - x0)) / (y1 - y0)).length % 2 === 1;
  const xs = walls.flatMap((q) => [q[0], q[2]]), ys = walls.flatMap((q) => [q[1], q[3]]); const out = [];
  for (let x = Math.min(...xs) + 0.137; x < Math.max(...xs); x += 0.2) for (let y = Math.min(...ys) + 0.137; y < Math.max(...ys); y += 0.2) if (inside(x, y)) { const d = dist(x, y); if (d > 0.28) out.push({ x: Math.round(x * 100) / 100, y: Math.round(y * 100) / 100, d }); }
  return out.sort((a, b) => b.d - a.d);
}
export function withRoom(data, sets) {
  if (!sets.length) return sets.scan ? { ...data, scan: sets.scan } : data;
  const spots = freeSpots(sets); const act = data.items.filter((x) => x.kind === 'camera' || x.kind === 'person');
  if (spots?.length) {
    const used = []; const far = (s) => (used.length ? Math.min(...used.map((u) => Math.hypot(u.x - s.x, u.y - s.y))) : 9);
    const people = act.filter((x) => x.kind === 'person'), cam = act.find((x) => x.kind === 'camera');
    const put = (it, s) => { if (s) { it.x = s.x; it.y = s.y; used.push(s); } };
    people.forEach((it) => put(it, spots.find((s) => far(s) >= 0.7) || spots[0]));
    if (cam) {
      const aim = used[0] || (() => { const w = sets.filter((s) => s.piece === 'parede'); return { x: w.reduce((a, s) => a + s.x, 0) / w.length, y: w.reduce((a, s) => a + s.y, 0) / w.length }; })();
      put(cam, [...spots].sort((a, b) => Math.abs(Math.hypot(a.x - aim.x, a.y - aim.y) - 2.4) - Math.abs(Math.hypot(b.x - aim.x, b.y - aim.y) - 2.4)).find((s) => far(s) >= 0.7));
      cam.rot = Math.round((Math.atan2(aim.y - cam.y, aim.x - cam.x) * 180) / Math.PI);
    }
  }
  return { ...data, ...(sets.scan ? { scan: sets.scan } : {}), items: [...sets, ...data.items] };
}
export async function newMapFor(projectId, opts, { sceneId = null, locId = null } = {}) {
  const data = newLightmapData(opts);
  try { return withRoom(data, await decorSets(projectId, locId || (await sceneDecor(sceneId)))); } catch { return data; }
}

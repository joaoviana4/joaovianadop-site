// Teste: Sol (onde e quando) — décor com coordenadas, dia e hora, norte da planta, sol direto pela janela, câmara. Dados inventados.
// Dados inventados (equipamento, pessoas, décor).
import { launch, UID } from './mock.mjs';
const B = 'http://localhost:4176/studio/', SHOTS = process.env.SHOTS || '/tmp';
const P = 'f0000000-0000-4000-8000-000000000001', now = new Date().toISOString();
const LM = 'b0000000-0000-4000-8000-0000000000c1';
const CAM = 'a0000000-0000-4000-8000-000000000001', LENS = 'a0000000-0000-4000-8000-000000000002', LIGHT = 'a0000000-0000-4000-8000-000000000003', TUBE = 'a0000000-0000-4000-8000-000000000004', POLY = 'a0000000-0000-4000-8000-000000000005', DOME = 'a0000000-0000-4000-8000-000000000006';
const gear = [
  { id: CAM, project_id: P, category: 'camera', name: 'FX30', brand: 'Sony', qty: 1, specs: { format: 'Super 35', sensor_w: 23.3 }, position: 1, created_at: now },
  { id: LENS, project_id: P, category: 'lens', name: 'Primes', brand: 'Teste', qty: 1, specs: { focals: [24, 35, 50], tstop: 'T2.0' }, position: 2, created_at: now },
  { id: LIGHT, project_id: P, category: 'light', name: 'STORM 400x', brand: 'Aputure', qty: 1, specs: { type: 'COB / LED pontual', watts: 500, cct: [2700, 6500], color: 'bicolor', beam: 55 }, position: 3, created_at: now },
  { id: TUBE, project_id: P, category: 'light', name: 'Tubo 4 pés', brand: 'Teste', qty: 1, specs: { type: 'Tubo LED', watts: 40, cct: [2700, 6500], color: 'rgb', length_m: 1.2, beam: 120 }, position: 4, created_at: now },
  { id: POLY, project_id: P, category: 'modifier', name: 'Esferovite / poly', brand: '', qty: 1, specs: { mod: 'bounce', size_m: 1.2 }, position: 5, created_at: now },
  { id: DOME, project_id: P, category: 'modifier', name: 'Light Dome II', brand: 'Aputure', qty: 1, specs: { mod: 'softbox', size_m: 0.9 }, position: 6, created_at: now },
  { id: 'a0000000-0000-4000-8000-000000000007', project_id: P, category: 'modifier', name: 'Grelha 40°', brand: '', qty: 1, specs: { mod: 'grid', size_m: 0.9 }, position: 7, created_at: now },
  { id: 'a0000000-0000-4000-8000-000000000008', project_id: P, category: 'modifier', name: 'Abas (barndoors) 4 folhas', brand: '', qty: 1, specs: { mod: 'barndoors', size_m: 0.3 }, position: 8, created_at: now },
  { id: 'a0000000-0000-4000-8000-000000000009', project_id: P, category: 'modifier', name: 'Frame 4x4', brand: '', qty: 1, specs: { mod: 'frame', size_m: 1.2, fabric: 'Full Grid Cloth' }, position: 9, created_at: now },
];
const LOC = 'e0000000-0000-4000-8000-000000000001';
const items = [
  { id: 'p1', kind: 'person', x: 0, y: 0, rot: 90, name: 'Ana' },
  { id: 'w1', kind: 'set', piece: 'parede', x: 0, y: -2.4, rot: 0, w: 7, h: 0.15 },
  { id: 'j1', kind: 'set', piece: 'janela', x: 0.6, y: -2.4, rot: 0, w: 1.2, h: 0.15 },
  { id: 'l1', kind: 'light', gear_id: LIGHT, x: -2.2, y: -1.4, rot: 33, intensity: 60, cct: 3200, height: 2.2, tilt: -12 },
  { id: 'c1', kind: 'camera', gear_id: CAM, lens_id: LENS, focal: 35, code: '1.1', x: 0.2, y: 3.4, rot: -90, height: 1.5, tilt: 0 },
];
const db = {
  profiles: [{ id: UID, display_name: 'Ana Teste', role: 'admin', color: '#1E2AD4', prefs: {} }],
  projects: [{ id: P, community_id: null, name: 'Curta de teste', kind: 'ficcao', status: 'active', stage: 'pre', is_central: false, departments: [{ id: 'imagem', name: 'Imagem', color: '#4F7BFF' }], created_by: UID, created_at: now, updated_at: now, layouts: { stages: ['pre'] }, modules: { list: [], removed: [] }, lead_ids: [], deleted_at: null }],
  project_members: [], tasks: [], tool_folders: [], push_subscriptions: [], calendar_feeds: [], gear, scenes: [], shots: [],
  locations: [{ id: LOC, project_id: P, name: 'Casa de teste', info: { address: 'Rua de Teste 1, Lisboa', geo: { lat: 38.7223, lng: -9.1393, label: 'Lisboa', q: 'Rua de Teste 1, Lisboa' } } }],
  characters: [{ id: 'ch000000-0000-4000-8000-000000000001', project_id: P, name: 'Ana', position: 0, info: { wardrobe: { measures: { altura: '1,62' } } } }, { id: 'ch000000-0000-4000-8000-000000000002', project_id: P, name: 'Rui', position: 1, info: {} }],
  boards: [{ id: LM, project_id: P, kind: 'lightmap', title: 'Mapa de teste', group_id: 'imagem', data: { items, location_id: LOC }, position: 0, parent_id: null, created_at: now, updated_at: now }],
};
const rpc = { project_boot: (a, d) => ({ project: d.projects[0], fin: null, grant: false, nScripts: 1, canEdit: true, tl: null, folders: [], boards: d.boards.map((b) => ({ id: b.id, kind: b.kind, title: b.title, position: 0, parent_id: null, group_id: b.group_id, folder_id: null, created_at: now })) }), can_edit_project: () => true, can_create_projects: () => true };
const log = [];
const { b, page, errs } = await launch(db, { rpc, log, args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--ignore-gpu-blocklist'] });
const ok = (c, m) => { console.log((c ? '✓ ' : '✗ ') + m); if (!c) process.exitCode = 1; };
const pg = await page(B + `#/p/${P}/f/${LM}`); await pg.waitForTimeout(3500);
const at = async (mx, my) => pg.evaluate(([mx2, my2]) => { const g = document.querySelector('[data-svg] > g'); const m = g.getAttribute('transform').match(/translate\(([-\d.]+) ([-\d.]+)\) scale\(([-\d.]+)\)/); const r = document.querySelector('[data-svg]').getBoundingClientRect(); return { x: r.left + +m[1] + mx2 * +m[3], y: r.top + +m[2] + my2 * +m[3] }; }, [mx, my]);
const clickAt = async (mx, my) => { const q = await labAt(mx, my); await pg.mouse.click(q.x, q.y); await pg.waitForTimeout(200); };
const GRID = 'a0000000-0000-4000-8000-000000000007', DOORS = 'a0000000-0000-4000-8000-000000000008', FRAME = 'a0000000-0000-4000-8000-000000000009';
const luxLabel = async (name) => pg.evaluate((n) => { const t = [...document.querySelectorAll('[data-svg] text')]; const i = t.findIndex((x) => x.textContent.split(' · ')[0] === n); return t.slice(i + 1).find((x) => / lx|sem luz/.test(x.textContent))?.textContent || ''; }, name);
const luxNum = (s) => { const m = s.match(/([\d.,\s]+)(mil)? lx/); if (!m) return 0; return parseFloat(m[1].replace(/\s/g, '').replace(',', '.')) * (m[2] ? 1000 : 1); };




const lastSave = () => log.filter((x) => x.patch === 'boards').pop()?.body?.data || {};
const sunp = async () => (await pg.locator('[data-sunp]').innerText()).replace(/\u00a0|\u202f/g, ' ');
const setK = async (k, v) => { await pg.evaluate(([kk, vv]) => { const i = document.querySelector(`[data-sun-k="${kk}"]`); i.value = String(vv); i.dispatchEvent(new Event(i.type === 'range' ? 'input' : 'change', { bubbles: true })); }, [k, v]); await pg.waitForTimeout(500); };
await pg.click('[data-sunb]'); await pg.waitForSelector('[data-sun-info]', { timeout: 15000 }).catch(() => {});
let t = await sunp();
ok(/Casa de teste/.test(t) && /Nasce \d\d:\d\d · põe-se \d\d:\d\d/.test(t), `painel com o décor do mapa: ${t.split('\n').slice(0, 2).join(' | ')}`);
await setK('date', '2026-12-18'); await setK('time', '15:00');
t = await sunp();
const m = t.match(/vem de (\w+) \((\d+)°\), (\d+)° de altura/);
ok(m && /^(SO|SSO)$/.test(m[1]) && +m[2] > 205 && +m[2] < 230 && +m[3] > 14 && +m[3] < 22, `18 dez 15:00 em Lisboa: ${m?.[0]}`);
ok(/Nasce 07:4\d · põe-se 17:1\d/.test(t), `nascer e pôr do sol: ${(t.match(/Nasce[^\n]*/) || [''])[0]}`);
ok(/Janela 1: sem sol direto/.test(t), `norte para cima: a janela dá para norte → ${(t.match(/Janela 1[^\n]*/) || [''])[0]}`);
ok(/1\.1 aponta para N:/.test(t), `câmara: ${(t.match(/1\.1 aponta[^\n]*/) || [''])[0]}`);
// a planta ao contrário: a janela passa a dar para sul
await setK('north', 180); t = await sunp();
ok(/Janela 1: sol direto \d\d:\d\d–\d\d:\d\d · agora entra/.test(t), `norte para baixo: ${(t.match(/Janela 1[^\n]*/) || [''])[0]}`);
ok(/1\.1 aponta para S: contraluz/.test(t), `câmara para sul: ${(t.match(/1\.1 aponta[^\n]*/) || [''])[0]}`);
const patch = await pg.locator('[data-svg] polygon[fill="#ffd76a"]').count(); ok(patch === 1, `mancha de sol no chão: ${patch}`);
await pg.screenshot({ path: `${SHOTS}/sol-1.png` });
await pg.waitForTimeout(800);
const D = lastSave(); const sol = (D.items || []).find((x) => x.kind === 'natural' && x.type === 'sol' && x.auto);
ok(D.sun?.lat === 38.7223 && D.sun?.time === '15:00' && D.sun?.north === 180, `guardado: ${JSON.stringify(D.sun && { lat: D.sun.lat, date: D.sun.date, time: D.sun.time, north: D.sun.north })}`);
ok(sol && sol.lux > 40000 && sol.elev >= 15 && sol.cct < 5600, `sol no mapa: ${sol && `${sol.lux} lx, ${sol.elev}°, ${sol.cct}K, rot ${sol.rot}`}`);
// hora pela barra: depois do pôr do sol
await setK('tmin', 18 * 60 + 30); t = await sunp();
ok(/18:30 — o sol está abaixo do horizonte/.test(t), `18:30: ${t.split('\n').find((l) => /18:30/.test(l))}`);
await setK('tmin', 15 * 60);
// fechar: fica o mostrador
await pg.click('[data-sunx]'); await pg.waitForTimeout(300);
ok(await pg.locator('[data-sundial]').isVisible() && /15:00 · S/.test(await pg.locator('[data-sundial]').innerText()), `mostrador: ${await pg.locator('[data-sundial]').innerText()}`);
await pg.screenshot({ path: `${SHOTS}/sol-2.png` });
// Lux: a Ana recebe o sol pela janela? (a mancha não chega a ela: fica perto da parede)
console.log('erros:', errs.filter((e) => !/deprecated|ERR_|net::|Failed to load resource/.test(e)));
await b.close();

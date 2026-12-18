// Teste: a vista do mapa fica como a deixaste (zoom, sítio, 3D e ângulo) e o Equipamento mostra os mapas num pop-up. Dados inventados.
// Dados inventados (equipamento, pessoas, décor).
import { launch, UID } from './mock.mjs';
const B = 'http://localhost:4176/studio/', SHOTS = process.env.SHOTS || '/tmp';
const P = 'f0000000-0000-4000-8000-000000000001', now = new Date().toISOString();
const LM = 'b0000000-0000-4000-8000-0000000000c1';
const CAM = 'a0000000-0000-4000-8000-000000000001', LENS = 'a0000000-0000-4000-8000-000000000002';
const C = (n) => `a0000000-0000-4000-8000-0000000000${String(n).padStart(2, '0')}`;
const S80 = C(3), F10 = C(5), DOME = C(6), CF4 = C(7), ABCF4 = C(8), L7 = C(9), GRID = C(10), ADAPT = C(11);
const gear = [
  { id: CAM, project_id: P, category: 'camera', name: 'FX30', brand: 'Sony', qty: 1, specs: { format: 'Super 35', sensor_w: 23.3 }, position: 1, created_at: now },
  { id: LENS, project_id: P, category: 'lens', name: 'Primes', brand: 'Teste', qty: 1, specs: { focals: [24, 35, 50], tstop: 'T2.0' }, position: 2, created_at: now },
  { id: S80, project_id: P, category: 'light', name: 'STORM 80c', brand: 'Aputure', qty: 2, specs: { type: 'COB / LED pontual', watts: 100, cct: [1800, 20000], color: 'rgb', beam: 35 }, position: 3, created_at: now },
  { id: L7, project_id: P, category: 'light', name: 'L7-C', brand: 'ARRI', qty: 1, specs: { type: 'Fresnel', watts: 160, cct: [2800, 10000], color: 'rgb', beam: 30 }, position: 4, created_at: now },
  { id: F10, project_id: P, category: 'modifier', name: 'F10 Fresnel', brand: 'Aputure', qty: 1, specs: { mod: 'fresnel', size_m: 0.3 }, position: 5, created_at: now },
  { id: DOME, project_id: P, category: 'modifier', name: 'Light Dome II', brand: 'Aputure', qty: 1, specs: { mod: 'softbox', size_m: 0.9 }, position: 6, created_at: now },
  { id: CF4, project_id: P, category: 'modifier', name: 'CF4 Fresnel', brand: 'Aputure', qty: 1, specs: { mod: 'fresnel', size_m: 0.1 }, position: 7, created_at: now },
  { id: ABCF4, project_id: P, category: 'modifier', name: 'Abas CF4 (8 folhas)', brand: 'Aputure', qty: 1, specs: { mod: 'barndoors', size_m: 0.14 }, position: 8, created_at: now },
  { id: GRID, project_id: P, category: 'modifier', name: 'Grelha 40°', brand: '', qty: 1, specs: { mod: 'grid', size_m: 0.9 }, position: 9, created_at: now },
];
if (process.env.ADAPT) gear.push({ id: ADAPT, project_id: P, category: 'modifier', name: 'Adaptador Mini ProLock → Bowens (STORM 80c)', brand: 'Aputure', qty: 1, specs: { mod: 'adapter', size_m: 0.1, from: 'mini', to: 'bowens' }, position: 10, created_at: now });

const items = [
  { id: 'p1', kind: 'person', x: 0, y: 0, rot: 90, name: 'Ana' },
  { id: 'l1', kind: 'light', gear_id: S80, x: -2, y: -1.2, rot: 31, intensity: 100, cct: 5600, height: 1.6, tilt: 0 },
  { id: 'l2', kind: 'light', gear_id: L7, x: 2, y: -1.2, rot: 149, intensity: 100, cct: 3200, height: 1.6, tilt: 0 },
  { id: 'l3', kind: 'light', gear_id: S80, mod_id: F10, x: 0, y: -2.5, rot: 90, intensity: 100, cct: 5600, height: 1.6, tilt: 0 },
  { id: 'c1', kind: 'camera', gear_id: CAM, lens_id: LENS, focal: 35, code: '1.1', x: 0, y: 3.4, rot: -90, height: 1.5, tilt: 0 },
];
const db = {
  profiles: [{ id: UID, display_name: 'Ana Teste', role: 'admin', color: '#1E2AD4', prefs: {} }],
  projects: [{ id: P, community_id: null, name: 'Curta de teste', kind: 'ficcao', status: 'active', stage: 'pre', is_central: false, departments: [{ id: 'imagem', name: 'Imagem', color: '#4F7BFF' }], created_by: UID, created_at: now, updated_at: now, layouts: { stages: ['pre'] }, modules: { list: [], removed: [] }, lead_ids: [], deleted_at: null }],
  project_members: [], tasks: [], tool_folders: [], push_subscriptions: [], calendar_feeds: [], gear, scenes: [], shots: [],
  characters: [{ id: 'ch000000-0000-4000-8000-000000000001', project_id: P, name: 'Ana', position: 0, info: { wardrobe: { measures: { altura: '1,62' } } } }, { id: 'ch000000-0000-4000-8000-000000000002', project_id: P, name: 'Rui', position: 1, info: {} }],
  boards: [...Array.from({ length: 12 }, (_, i) => ({ id: `b0000000-0000-4000-8000-0000000001${String(i).padStart(2, '0')}`, project_id: P, kind: 'lightmap', title: `Mapa ${i + 2}.1`, group_id: 'imagem', data: { items: i < 5 ? [{ id: 'x1', kind: 'light', gear_id: S80, x: 0, y: 0 }, ...(i === 2 ? [{ id: 'x2', kind: 'light', gear_id: S80, x: 1, y: 0 }, { id: 'x3', kind: 'light', gear_id: S80, x: 2, y: 0 }] : [])] : [] }, position: i + 1, parent_id: null, created_at: now, updated_at: now })), { id: LM, project_id: P, kind: 'lightmap', title: 'Mapa de teste', group_id: 'imagem', data: { items }, position: 0, parent_id: null, created_at: now, updated_at: now }],
};
const rpc = { project_boot: (a, d) => ({ project: d.projects[0], fin: null, grant: false, nScripts: 1, canEdit: true, tl: null, folders: [], boards: d.boards.map((b) => ({ id: b.id, kind: b.kind, title: b.title, position: 0, parent_id: null, group_id: b.group_id, folder_id: null, created_at: now })) }), can_edit_project: () => true, can_create_projects: () => true };
const log = [];
const { b, page, errs } = await launch(db, { rpc, log, args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--ignore-gpu-blocklist'] });
const ok = (c, m) => { console.log((c ? '✓ ' : '✗ ') + m); if (!c) process.exitCode = 1; };
const pg = await page(B + `#/p/${P}/f/${LM}`); await pg.waitForTimeout(3500);
const at = async (mx, my) => pg.evaluate(([mx2, my2]) => { const g = document.querySelector('[data-svg] > g'); const m = g.getAttribute('transform').match(/translate\(([-\d.]+) ([-\d.]+)\) scale\(([-\d.]+)\)/); const r = document.querySelector('[data-svg]').getBoundingClientRect(); return { x: r.left + +m[1] + mx2 * +m[3], y: r.top + +m[2] + my2 * +m[3] }; }, [mx, my]);
const clickAt = async (mx, my) => { const q = await at(mx, my); await pg.mouse.click(q.x, q.y); await pg.waitForTimeout(200); };
const luxLabel = async (name) => pg.evaluate((n) => { const t = [...document.querySelectorAll('[data-svg] text')]; const i = t.findIndex((x) => x.textContent.split(' · ')[0] === n); return t.slice(i + 1).find((x) => / lx|sem luz/.test(x.textContent))?.textContent || ''; }, name);
const luxNum = (s) => { const m = s.match(/([\d.,\s]+)(mil)? lx/); if (!m) return 0; return parseFloat(m[1].replace(/\s/g, '').replace(',', '.')) * (m[2] ? 1000 : 1); };


const selectItem = async (id) => { await pg.evaluate((i) => { const el = document.querySelector(`[data-svg] [data-id="${i}"]`); const r = el.getBoundingClientRect(); const o = { bubbles: true, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2, pointerId: 1 }; el.dispatchEvent(new PointerEvent('pointerdown', o)); window.dispatchEvent(new PointerEvent('pointerup', o)); }, id); await pg.waitForTimeout(250); };
const props = async () => (await pg.locator('.lm-props').innerText()).replace(/\u00a0|\u202f/g, ' ');


const worldAt = () => pg.evaluate(() => document.querySelector('[data-svg] [data-world]')?.getAttribute('transform'));
const v0 = await worldAt();
const cv = await pg.locator('.lm-canvas').boundingBox();
await pg.mouse.move(cv.x + cv.width * 0.3, cv.y + cv.height * 0.4); await pg.mouse.wheel(0, -500); await pg.waitForTimeout(400);
const v1 = await worldAt(); ok(v1 !== v0, `mexi no zoom: ${v0} → ${v1}`);
await pg.waitForTimeout(500);
await pg.reload(); await pg.waitForTimeout(3500);
const v2 = await worldAt(); ok(v2 === v1, `ao voltar, a mesma vista: ${v2}`);
// 3D: ligado e com o mesmo ângulo
await pg.click('[data-map3d]'); await pg.waitForSelector('.lm-3dmap canvas', { timeout: 30000 }); await pg.waitForTimeout(1500);
await pg.locator('.lm-3dmap').focus(); await pg.keyboard.press('7'); await pg.waitForTimeout(800);
const labs = async () => pg.$$eval('.v3-lab', (ls) => ls.map((l) => `${l.textContent}@${Math.round(l.getBoundingClientRect().left)},${Math.round(l.getBoundingClientRect().top)}`).join(' | '));
const a1 = await labs();
await pg.reload(); await pg.waitForTimeout(3500); await pg.waitForSelector('.lm-3dmap canvas', { timeout: 30000 }).catch(() => {}); await pg.waitForTimeout(2000);
const a2 = await labs();
ok(await pg.locator('[data-map3d]').getAttribute('aria-pressed') === 'true' && a2 === a1, `3D volta ligado e com o mesmo ângulo: ${a2}`);
// Equipamento: botão "N mapas" e pop-up com os mapas em uso e os outros
await pg.goto(B + `#/p/${P}/equipamento`); await pg.waitForTimeout(3000);
const btn = pg.locator('tr[data-g="' + S80 + '"] [data-maps]');
ok(await btn.count() === 1 && /^6 mapas ⚠$/.test((await btn.innerText()).trim()), `STORM 80c: "${(await btn.innerText().catch(() => '')).trim()}"`);
await btn.click(); await pg.waitForTimeout(400);
const md = (await pg.locator('.modal').innerText()).replace(/\u00a0/g, ' ');
ok(/Em 6 de 13 mapas · no máximo 3 no mesmo mapa \(há 2\)/.test(md) && /Em uso \(6\)/.test(md) && /Os outros mapas de luz \(7\)/.test(md), `pop-up: ${md.split('\n').slice(0, 4).join(' | ')}`);
await pg.fill('.modal [data-mq]', '4.1'); await pg.waitForTimeout(200);
const vis = await pg.$$eval('.modal .gr-mapl', (as) => as.filter((a) => !a.hidden).map((a) => a.textContent));
ok(vis.length === 1 && /Mapa 4\.1/.test(vis[0]), `procurar 4.1: ${vis.join(', ')}`);
await pg.screenshot({ path: `${SHOTS}/gear-maps.png` });
await pg.click('.modal .gr-mapl:not([hidden])'); await pg.waitForTimeout(1500);
ok(/\/f\/b0000000-0000-4000-8000-000000000102/.test(pg.url()), `entra no mapa: ${pg.url().split('#')[1]}`);
console.log('erros:', errs.filter((e) => !/deprecated/.test(e)));
await b.close();

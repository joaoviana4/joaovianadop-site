// Teste: modificadores (catálogo, impacto na luz, desenho, 3D) e exposição por câmara. Dados inventados.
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
const items = [
  { id: 'p1', kind: 'person', x: 0, y: 0, rot: 90, name: 'Ana' },
  { id: 'p2', kind: 'person', x: 1.6, y: 0.2, rot: 180, name: 'Rui' },
  { id: 's2', kind: 'set', piece: 'parede', x: 0.5, y: -2.4, rot: 0, w: 7, h: 0.15 },
  { id: 's3', kind: 'set', piece: 'janela', x: 2.4, y: -2.4, rot: 0, w: 1.2, h: 0.15 },
  { id: 'l1', kind: 'light', gear_id: LIGHT, x: -2.2, y: -1.4, rot: 33, intensity: 60, cct: 3200, height: 2.2, tilt: -12 },
  { id: 'l2', kind: 'light', gear_id: TUBE, x: 2.6, y: 1.8, rot: -135, intensity: 80, height: 1.6, tilt: 0 },
  { id: 'm1', kind: 'mod', gear_id: POLY, x: 1.2, y: -1.6, rot: 120 },
  { id: 'c1', kind: 'camera', gear_id: CAM, lens_id: LENS, focal: 35, code: '1.1', x: 0.2, y: 3.4, rot: -90, height: 1.5, tilt: 0 },
];
items.push({ id: 'f1', kind: 'mod', gear_id: 'a0000000-0000-4000-8000-000000000009', x: -1.1, y: -0.72, rot: 33 });
const db = {
  profiles: [{ id: UID, display_name: 'Ana Teste', role: 'admin', color: '#1E2AD4', prefs: {} }],
  projects: [{ id: P, community_id: null, name: 'Curta de teste', kind: 'ficcao', status: 'active', stage: 'pre', is_central: false, departments: [{ id: 'imagem', name: 'Imagem', color: '#4F7BFF' }], created_by: UID, created_at: now, updated_at: now, layouts: { stages: ['pre'] }, modules: { list: [], removed: [] }, lead_ids: [], deleted_at: null }],
  project_members: [], tasks: [], tool_folders: [], push_subscriptions: [], calendar_feeds: [], gear, scenes: [], shots: [],
  characters: [{ id: 'ch000000-0000-4000-8000-000000000001', project_id: P, name: 'Ana', position: 0, info: { wardrobe: { measures: { altura: '1,62' } } } }, { id: 'ch000000-0000-4000-8000-000000000002', project_id: P, name: 'Rui', position: 1, info: {} }],
  boards: [{ id: LM, project_id: P, kind: 'lightmap', title: 'Mapa de teste', group_id: 'imagem', data: { items }, position: 0, parent_id: null, created_at: now, updated_at: now }],
};
const rpc = { project_boot: (a, d) => ({ project: d.projects[0], fin: null, grant: false, nScripts: 1, canEdit: true, tl: null, folders: [], boards: d.boards.map((b) => ({ id: b.id, kind: b.kind, title: b.title, position: 0, parent_id: null, group_id: b.group_id, folder_id: null, created_at: now })) }), can_edit_project: () => true, can_create_projects: () => true };
const log = [];
const { b, page, errs } = await launch(db, { rpc, log, args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--ignore-gpu-blocklist'] });
const ok = (c, m) => { console.log((c ? '✓ ' : '✗ ') + m); if (!c) process.exitCode = 1; };
const pg = await page(B + `#/p/${P}/f/${LM}`); await pg.waitForTimeout(3500);
const at = async (mx, my) => pg.evaluate(([mx2, my2]) => { const g = document.querySelector('[data-svg] > g'); const m = g.getAttribute('transform').match(/translate\(([-\d.]+) ([-\d.]+)\) scale\(([-\d.]+)\)/); const r = document.querySelector('[data-svg]').getBoundingClientRect(); return { x: r.left + +m[1] + mx2 * +m[3], y: r.top + +m[2] + my2 * +m[3] }; }, [mx, my]);
const clickAt = async (mx, my) => { const q = await at(mx, my); await pg.mouse.click(q.x, q.y); await pg.waitForTimeout(200); };
const GRID = 'a0000000-0000-4000-8000-000000000007', DOORS = 'a0000000-0000-4000-8000-000000000008', FRAME = 'a0000000-0000-4000-8000-000000000009';
const luxLabel = async (name) => pg.evaluate((n) => { const t = [...document.querySelectorAll('[data-svg] text')]; const i = t.findIndex((x) => x.textContent.split(' · ')[0] === n); return t.slice(i + 1).find((x) => / lx|sem luz/.test(x.textContent))?.textContent || ''; }, name);
const luxNum = (s) => { const m = s.match(/([\d.,\s]+)(mil)? lx/); if (!m) return 0; return parseFloat(m[1].replace(/\s/g, '').replace(',', '.')) * (m[2] ? 1000 : 1); };


const selectItem = async (id) => { await pg.evaluate((i) => { const el = document.querySelector(`[data-svg] [data-id="${i}"]`); const r = el.getBoundingClientRect(); const o = { bubbles: true, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2, pointerId: 1 }; el.dispatchEvent(new PointerEvent('pointerdown', o)); window.dispatchEvent(new PointerEvent('pointerup', o)); }, id); await pg.waitForTimeout(250); };
const props = async () => (await pg.locator('.lm-props').innerText()).replace(/\u00a0|\u202f/g, ' ');
// 1. a luz: modificadores com o que fazem à luz
await selectItem('l1');
const opts = await pg.$$eval('.lm-props select[data-k="mod_id"] option', (os) => os.map((o) => o.textContent));
ok(opts.some((o) => /Light Dome II — −2⅓ stops · feixe 100°/.test(o)), `modificador com efeito: ${opts.join(' | ')}`);
const accs = await pg.$$eval('.lm-props select[data-k="acc_id"] option', (os) => os.map((o) => o.textContent));
ok(accs.some((o) => /Grelha 40°/.test(o)) && accs.some((o) => /Abas/.test(o)), `acessórios: ${accs.join(' | ')}`);
let p0 = await props(); const ax0 = (p0.match(/No eixo ([^\n]*?) a 1 m/) || [])[1]; ok(/27,5 mil lx/.test(ax0 || ''), `sem modificador: ${ax0}`);
await pg.selectOption('.lm-props select[data-k="mod_id"]', DOME); await pg.waitForTimeout(400);
p0 = await props(); ok(/No eixo 3170 lx a 1 m/.test(p0) && /−2⅓ stops/.test(p0), `com Light Dome II: ${(p0.match(/No eixo[^\n]*/) || [''])[0]}`);
await pg.selectOption('.lm-props select[data-k="acc_id"]', GRID); await pg.waitForTimeout(400);
p0 = await props(); ok(/No eixo 2400 lx a 1 m/.test(p0) && /Feixe 40°/.test(p0), `+ grelha 40°: ${(p0.match(/No eixo[^\n]*/) || [''])[0]} · ${(p0.match(/Feixe[^\n]*/) || [''])[0]}`);
const drawn = await pg.evaluate(() => document.querySelector('[data-svg] [data-id="l1"]').innerHTML.length);
await pg.screenshot({ path: `${SHOTS}/mod-1.png` });
// 2. difusão na luz: lista com stops
const diffs = await pg.$$eval('.lm-props select[data-k="diff"] option', (os) => os.map((o) => o.textContent));
ok(diffs.includes('Lee 216 (−1,5)') && diffs.includes('Single Net (−0,5)'), `difusões: ${diffs.slice(0, 6).join(' | ')}…`);
// 3. frame com Full Grid entre a L1 e a Ana: corta a luz direta e passa a ser a fonte suave
await selectItem('p1');
p0 = await props(); ok(/Frame 4x4/.test(p0), `a luz da Ana vem pelo frame: ${(p0.match(/Contraste[^\n]*/) || [''])[0]}`);
await selectItem('f1');
p0 = await props(); ok(/−2⅓ stops · vira fonte suave/.test(p0) && /Recebe/.test(p0) && /Na cara: Ana/.test(p0), `frame: ${p0.split('\n').filter((l) => /stops|Recebe|Na cara/.test(l)).join(' · ')}`);
// 4. exposição por câmara: diafragma e balanço de brancos
await selectItem('c1');
p0 = await props(); ok(/Exposição/.test(p0) && /Diafragma/.test(p0) && /Balanço de brancos/.test(p0), 'câmara com diafragma, ISO, ND e balanço de brancos');
await pg.selectOption('.lm-props select[data-ce="t"]', '4'); await pg.waitForTimeout(400);
await pg.selectOption('.lm-props select[data-ce="wb"]', '3200'); await pg.waitForTimeout(1200);
const sv = log.filter((x) => x.patch === 'boards').pop(); const ce = sv?.body?.data?.items?.find((i) => i.id === 'c1')?.expo;
ok(ce?.t === 4 && ce?.wb === 3200, `guardado na câmara: ${JSON.stringify(ce)}`);
await pg.click('[data-lux]'); await pg.waitForTimeout(400);
ok(/Para T4/.test(await pg.locator('.lm-lux-req').innerText()) && /câmara 1.1/.test(await pg.locator('[data-luxcam]').innerText()), 'o Lux usa a exposição da câmara 1.1');
await pg.click('[data-lux]'); await pg.waitForTimeout(200);
// 5. 3D: diafragma e balanço da câmara na barra; abas e grelha desenhadas
await pg.click('[data-cv3d]');
await pg.waitForSelector('.lm-v3 canvas', { timeout: 30000 }).catch(() => {}); await pg.waitForTimeout(2500);
ok(await pg.locator('[data-v3c="t"]').inputValue() === '4' && await pg.locator('[data-v3c="wb"]').inputValue() === '3200', '3D: diafragma T4 e balanço 3200K da câmara');
await pg.selectOption('[data-v3c="wb"]', 'auto'); await pg.waitForTimeout(800);
ok(/Da luz chave \(\d+K\)/.test(await pg.locator('[data-v3c="wb"] option[value="auto"]').textContent()), `balanço automático mostra o valor: ${await pg.locator('[data-v3c="wb"] option[value="auto"]').textContent()}`);
await pg.selectOption('[data-v3c="wb"]', '5600'); await pg.waitForTimeout(600);
await selectItem('l1'); await pg.selectOption('.lm-props select[data-k="acc_id"]', DOORS); await pg.waitForTimeout(900);
await pg.screenshot({ path: `${SHOTS}/mod-2-3d.png` });
await pg.locator('.lm-v3 canvas').screenshot({ path: `${SHOTS}/mod-2-3d-c.png` });
console.log('erros:', errs.filter((e) => !/deprecated/.test(e)));
await b.close();

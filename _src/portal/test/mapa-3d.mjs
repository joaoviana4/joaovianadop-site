// Teste: vista 3D do plano (tempo real e render). Dados inventados (equipamento, pessoas, décor).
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
if (process.env.CLOSE) { const c = items.find((x) => x.id === 'c1'); Object.assign(c, { x: 0.02, y: 1.25, focal: 50 }); }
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
const luxLabel = async (name) => pg.evaluate((n) => { const t = [...document.querySelectorAll('[data-svg] text')]; const i = t.findIndex((x) => x.textContent.split(' · ')[0] === n); return t.slice(i + 1).find((x) => / lx|sem luz/.test(x.textContent))?.textContent || ''; }, name);
const luxNum = (s) => { const m = s.match(/([\d.,\s]+)(mil)? lx/); if (!m) return 0; return parseFloat(m[1].replace(/\s/g, '').replace(',', '.')) * (m[2] ? 1000 : 1); };


const selectItem = async (id) => { await pg.evaluate((i) => { const el = document.querySelector(`[data-svg] [data-id="${i}"]`); const r = el.getBoundingClientRect(); const o = { bubbles: true, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2, pointerId: 1 }; el.dispatchEvent(new PointerEvent('pointerdown', o)); window.dispatchEvent(new PointerEvent('pointerup', o)); }, id); await pg.waitForTimeout(250); };
// 1. abrir a vista da câmara e passar a 3D
await selectItem('c1');
ok(await pg.locator('[data-cv3d]').isVisible(), 'botão 3D na vista da câmara');
await pg.click('[data-cv3d]');
await pg.waitForSelector('.lm-v3 canvas', { timeout: 30000 }).catch(() => {});
await pg.waitForTimeout(2500);
ok(await pg.locator('.lm-v3 canvas').count() === 1, 'a vista 3D desenha (canvas WebGL)');
const px = async () => pg.evaluate(() => { const c = document.querySelector('.lm-v3 canvas'); const g = document.createElement('canvas'); g.width = 64; g.height = 36; const x = g.getContext('2d'); x.drawImage(c, 0, 0, 64, 36); const d = x.getImageData(0, 0, 64, 36).data; let s = 0, mx = 0; for (let i = 0; i < d.length; i += 4) { const v = (d[i] + d[i + 1] + d[i + 2]) / 3; s += v; mx = Math.max(mx, v); } return { mean: s / (d.length / 4), max: mx }; });
const p1 = await px(); ok(p1.mean > 3 && p1.max > 60, `há imagem (média ${p1.mean.toFixed(1)}, máx ${p1.max.toFixed(0)})`);
ok(/T2.8 · ISO 800/.test(await pg.locator('[data-v3n]').innerText()), (await pg.locator('[data-v3n]').innerText()));
await pg.screenshot({ path: `${SHOTS}/v3-1.png` });
// 2. mexer na luz: a imagem muda (tempo real)
await pg.evaluate(() => { const c = document.querySelector('.lm-v3 canvas'); window.__v3a = c.toDataURL(); });
await selectItem('l2');
await pg.locator('.lm-props input[data-k="intensity"]').evaluate((el) => { el.value = 5; el.dispatchEvent(new Event('pointerdown')); el.dispatchEvent(new Event('input', { bubbles: true })); });
await pg.waitForTimeout(800);
const p2 = await px(); ok(p2.mean < p1.mean * 0.85, `baixar o tubo escurece a imagem (${p1.mean.toFixed(1)} → ${p2.mean.toFixed(1)})`);
await pg.locator('.lm-props input[data-k="intensity"]').evaluate((el) => { el.value = 80; el.dispatchEvent(new Event('input', { bubbles: true })); });
await pg.waitForTimeout(600);
// 3. pele escura: menos luz devolvida
await pg.selectOption('[data-v3skin]', 'escura'); await pg.waitForTimeout(800);
await pg.screenshot({ path: `${SHOTS}/v3-2-pele.png` });
await pg.selectOption('[data-v3skin]', 'clara'); await pg.waitForTimeout(500);
// 4. render
await pg.click('[data-v3r]');
await pg.waitForFunction(() => /passagens/.test(document.querySelector('[data-v3s]')?.textContent || ''), null, { timeout: 120000 }).catch(() => {});
await pg.waitForTimeout(+process.env.RT || 20000);
const s4 = await pg.locator('[data-v3s]').innerText(); ok(/passagens/.test(s4), `render: ${s4}`);
await pg.screenshot({ path: `${SHOTS}/v3-3-render.png` });
await pg.locator('.lm-v3 canvas').screenshot({ path: `${SHOTS}/v3-3-render-c.png` });
// 5. o mapa muda → volta ao tempo real
await selectItem('l1');
await pg.locator('.lm-props input[data-k="intensity"]').evaluate((el) => { el.value = 50; el.dispatchEvent(new Event('input', { bubbles: true })); });
await pg.waitForTimeout(600);
ok(/Tempo real/.test(await pg.locator('[data-v3s]').innerText()), 'mexer no mapa durante o render volta ao tempo real');
// 6. fechar
await pg.click('[data-cv2d]'); await pg.waitForTimeout(400);
ok(await pg.locator('.lm-v3 canvas').count() === 0 && await pg.locator('[data-cv] svg').count() > 0, 'voltar à vista simples');
console.log('erros:', errs.filter((e) => !/WebGLPathTracer: This class has been deprecated/.test(e)));
await b.close();

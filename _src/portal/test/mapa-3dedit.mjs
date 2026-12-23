// Teste: o mapa de luz em 3D (ver de todos os lados, escolher, mover, subir/descer, render). Dados inventados.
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
const clickAt = async (mx, my) => { const q = await labAt(mx, my); await pg.mouse.click(q.x, q.y); await pg.waitForTimeout(200); };
const GRID = 'a0000000-0000-4000-8000-000000000007', DOORS = 'a0000000-0000-4000-8000-000000000008', FRAME = 'a0000000-0000-4000-8000-000000000009';
const luxLabel = async (name) => pg.evaluate((n) => { const t = [...document.querySelectorAll('[data-svg] text')]; const i = t.findIndex((x) => x.textContent.split(' · ')[0] === n); return t.slice(i + 1).find((x) => / lx|sem luz/.test(x.textContent))?.textContent || ''; }, name);
const luxNum = (s) => { const m = s.match(/([\d.,\s]+)(mil)? lx/); if (!m) return 0; return parseFloat(m[1].replace(/\s/g, '').replace(',', '.')) * (m[2] ? 1000 : 1); };



const nSaves = () => log.filter((x) => x.patch === 'boards').length;
const waitSave = async (n0) => { for (let i = 0; i < 40 && nSaves() <= n0; i++) await pg.waitForTimeout(100); };
const lastSave = () => log.filter((x) => x.patch === 'boards').pop()?.body?.data?.items || [];
await pg.click('[data-map3d]');
await pg.waitForSelector('.lm-3dmap canvas', { timeout: 30000 }).catch(() => {}); await pg.waitForTimeout(2500);
ok(await pg.locator('.lm-3dmap canvas').count() === 1 && !(await pg.locator('[data-svg]').isVisible()), 'mapa em 3D (a planta fica escondida)');
const labs = await pg.$$eval('.v3-lab', (ls) => ls.map((l) => l.textContent));
ok(labs.some((l) => /^L1 · 2,20 m$/.test(l)) && labs.some((l) => /^1.1 · 1,50 m$/.test(l)), `rótulos com a altura: ${labs.join(' | ')}`);
await pg.screenshot({ path: `${SHOTS}/m3-1.png` });
// escolher a L1 clicando no rótulo dela
const labAt = async (txt) => pg.evaluate((tx) => { const l = [...document.querySelectorAll('.v3-lab')].find((x) => x.textContent.startsWith(tx)); const r = l.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }, txt);
let q = await labAt('L1'); await pg.mouse.click(q.x, q.y); await pg.waitForTimeout(500);
const h3 = async () => pg.locator('.lm-props h3').first().innerText();
ok(/L1/.test(await h3()), `clicar no rótulo escolhe a luz: ${await h3()}`);
ok(await pg.locator('.v3-lab.sel').count() === 1, 'a luz escolhida fica marcada');
// arrastar o rótulo move a luz no chão (mantém a altura)
q = await labAt('L1'); await pg.mouse.move(q.x, q.y); await pg.mouse.down(); await pg.mouse.move(q.x + 60, q.y + 10, { steps: 6 }); await pg.mouse.up(); await pg.waitForTimeout(400); for (let i = 0; i < 60 && !lastSave().length; i++) await pg.waitForTimeout(100);
let L1 = lastSave().find((i) => i.id === 'l1'); ok(L1 && Math.hypot(L1.x - -2.2, L1.y - -1.4) > 0.15 && L1.height === 2.2, `arrastar move a luz: x ${L1?.x}, y ${L1?.y}, altura ${L1?.height}`);
const x1 = L1?.x;
// G: mover com o rato; clique confirma (o rato fica no meio da vista)
const cv = await pg.locator('.lm-3dmap canvas').boundingBox(); const cx = cv.x + cv.width / 2, cy = cv.y + cv.height * 0.6;
await pg.mouse.move(cx, cy); await pg.waitForTimeout(100);
await pg.keyboard.press('g'); await pg.mouse.move(cx - 90, cy, { steps: 6 }); await pg.waitForTimeout(200); let n0 = nSaves(); await pg.mouse.click(cx - 90, cy); await waitSave(n0);
L1 = lastSave().find((i) => i.id === 'l1'); ok(L1 && Math.abs(L1.x - x1) > 0.15 && L1.height === 2.2, `G move a luz: x ${x1} → ${L1?.x} (altura ${L1?.height})`);
// G + Z: subir
await pg.mouse.move(cx, cy); await pg.waitForTimeout(100);
await pg.keyboard.press('g'); await pg.keyboard.press('z'); await pg.mouse.move(cx, cy - 50, { steps: 6 }); await pg.waitForTimeout(200); n0 = nSaves(); await pg.mouse.click(cx, cy - 50); await waitSave(n0);
L1 = lastSave().find((i) => i.id === 'l1'); ok(L1 && L1.height > 2.3, `G + Z sobe a luz: ${L1?.height} m`);
q = await labAt('L1');
const labs2 = await pg.$$eval('.v3-lab', (ls) => ls.map((l) => l.textContent)); ok(labs2.some((l) => /^L1 · /.test(l) && !/2,20/.test(l)), `rótulo atualizado: ${labs2.find((l) => /^L1/.test(l))}`);
// a seta azul também sobe/desce: arrastar o bico da seta para baixo
// R: rodar; Esc cancela
const rot0 = L1.rot; await pg.keyboard.press('r'); await pg.mouse.move(q.x + 80, q.y + 80, { steps: 5 }); await pg.waitForTimeout(150); await pg.keyboard.press('Escape'); await pg.waitForTimeout(1200);
L1 = lastSave().find((i) => i.id === 'l1'); ok(L1.rot === rot0, `R + Esc não muda a rotação (${L1.rot})`);
// desfazer (Ctrl+Z) volta atrás no mapa
// vistas 7 / 1 / 0
await pg.keyboard.press('7'); await pg.waitForTimeout(400); await pg.screenshot({ path: `${SHOTS}/m3-2-cima.png` });
await pg.keyboard.press('0'); await pg.waitForTimeout(400); await pg.screenshot({ path: `${SHOTS}/m3-3-camara.png` });
await pg.keyboard.press('1'); await pg.waitForTimeout(400);
// ver pela câmara: moldura com o formato da imagem; rodar a vista tira a moldura
await pg.selectOption('[data-m3cam]', 'c1'); await pg.waitForTimeout(500);
const fr = await pg.evaluate(() => { const f = document.querySelector('.v3-frame'); if (!f || f.hidden) return null; const r = f.getBoundingClientRect(); return { w: Math.round(r.width), h: Math.round(r.height), lab: f.dataset.lab }; });
ok(fr && Math.abs(fr.w / fr.h - 16 / 9) < 0.03 && fr.lab === '1.1', `ver pela câmara 1.1: moldura ${fr && `${fr.w}×${fr.h}`} (${fr?.lab})`);
await pg.screenshot({ path: `${SHOTS}/m3-cam.png` });
await pg.keyboard.press('1'); await pg.waitForTimeout(300);
ok(await pg.evaluate(() => document.querySelector('.v3-frame')?.hidden), 'outra vista tira a moldura');
await pg.screenshot({ path: `${SHOTS}/m3-4-tr.png`, clip: cv });
// render: não pára por redesenhos que não mudam a cena (escolher outra coisa)
await pg.click('[data-m3r]'); await pg.waitForFunction(() => /passagens/.test(document.querySelector('[data-m3s]')?.textContent || ''), null, { timeout: 120000 }).catch(() => {});
q = await labAt('Ana'); await pg.mouse.click(q.x, q.y); await pg.waitForTimeout(800);
ok(/passagens|pronto/.test(await pg.locator('[data-m3s]').innerText()), `render continua ao escolher: ${await pg.locator('[data-m3s]').innerText()}`);
await pg.waitForTimeout(+process.env.RT || 15000);
await pg.screenshot({ path: `${SHOTS}/m3-5-render.png`, clip: cv, timeout: 60000 });
// voltar à planta
await pg.click('[data-map3d]'); await pg.waitForTimeout(500);
ok(await pg.locator('[data-svg]').isVisible() && await pg.locator('.lm-3dmap canvas').count() === 0, 'voltar à planta');
console.log('erros:', errs.filter((e) => !/deprecated/.test(e)));
await b.close();

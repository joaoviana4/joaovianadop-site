// Teste: cara a partir de uma foto — a foto (uma pessoa da ara3d renderizada com boca larga e cabeça quadrada, sem ninguém real)
// passa pelo MediaPipe Face Mesh no browser, as proporções ficam no mapa (nunca a foto) e a pessoa realista monta-se com elas.
// Uma imagem sem cara dá um aviso. Dados inventados.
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
  { id: 'p1', kind: 'person', x: 0, y: 0, rot: 90, name: 'Ana', look: { k: 'f', age: 28, skin: 'clara', hair: 'ponytail01', hc: '#5b3a22', out: 'casual' } },
  { id: 'p2', kind: 'person', x: 1.0, y: 0.4, rot: 110, name: 'Rui' },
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
import { faceMods } from '../src/facephoto.js';
import { png } from './mock.mjs';
import path from 'node:path';
const FIX = path.join(path.dirname(new URL(import.meta.url).pathname), 'fixtures', 'cara-teste.jpg');
const pg0 = await page(B + '#/'); await pg0.evaluate(() => { localStorage.setItem('ara3d-assets', 'http://localhost:4177/'); localStorage.setItem('facemesh-base', 'http://localhost:4176/_src/portal/node_modules/@mediapipe/face_mesh/'); }); await pg0.close();
const pg = await page(B + `#/p/${P}/f/${LM}`); await pg.waitForTimeout(3500);
const lastSave = () => log.filter((x) => x.patch === 'boards').pop()?.body?.data || {};
const selectItem = async (id) => { await pg.evaluate((i) => { const el = document.querySelector(`[data-svg] [data-id="${i}"]`); const r = el.getBoundingClientRect(); const o = { bubbles: true, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2, pointerId: 1 }; el.dispatchEvent(new PointerEvent('pointerdown', o)); window.dispatchEvent(new PointerEvent('pointerup', o)); }, id); await pg.waitForTimeout(400); };
await selectItem('p1');
ok(await pg.locator('.lm-props [data-facephoto]').isVisible(), 'mulher: botão "Cara a partir de uma foto"');
await pg.click('.lm-props [data-facephoto]'); await pg.waitForSelector('[data-fpfile]', { state: 'attached' });
await pg.setInputFiles('[data-fpfile]', FIX);
await pg.waitForSelector('.lm-fp-res, .lm-fp-out .lm-warn', { timeout: 90000 });
const txt = await pg.locator('[data-fpout]').innerText();
ok(/Cara encontrada/.test(txt), `foto lida: ${txt.split('\n')[0]}`);
ok(/boca mais larga/.test(txt), 'nota a boca larga da foto');
await pg.screenshot({ path: `${SHOTS}/cara-foto.png` });
await pg.evaluate(() => { const r = document.querySelector('[data-fps]'); r.value = '1.2'; r.dispatchEvent(new Event('input', { bubbles: true })); });
await pg.click('[data-fpok]'); await pg.waitForTimeout(1200);
const look = (lastSave().items || []).find((x) => x.id === 'p1')?.look || {};
ok(Array.isArray(look.fp) && look.fp.length === 25 && look.fs === 1.2 && !JSON.stringify(look).includes('data:'), `guardado só com as proporções (${look.fp?.length} números, força ${look.fs}), sem a foto`);
const mods = faceMods(look) || {};
ok(mods['mouth/mouth-scale-horiz'] > 0.2, `deslizadores: ${Object.entries(mods).sort((a, b) => Math.abs(b[1]) - Math.abs(a[1])).slice(0, 5).map(([k, v]) => `${k.split('/')[1]} ${v}`).join(', ')}`);
ok(/Cara de uma foto · 120%/.test(await pg.locator('.lm-props .lm-fpb').innerText()), 'no painel: "Cara de uma foto · 120%"');
// homem: as mesmas proporções, lidas contra a pessoa base de homem
await pg.selectOption('.lm-props [data-look="k"]', 'm'); await pg.waitForTimeout(800);
const lookM = (lastSave().items || []).find((x) => x.id === 'p1')?.look || {};
ok(lookM.k === 'm' && Array.isArray(lookM.fp) && (faceMods(lookM) || {})['mouth/mouth-scale-horiz'] > 0.15, 'mudar para homem mantém a cara da foto');
await pg.selectOption('.lm-props [data-look="k"]', 'f'); await pg.waitForTimeout(600);
// uma imagem sem cara
await pg.click('.lm-props [data-facephoto]'); await pg.waitForSelector('[data-fpfile]', { state: 'attached' });
await pg.setInputFiles('[data-fpfile]', { name: 'paisagem.png', mimeType: 'image/png', buffer: png(320, 200, [40, 120, 200]) });
await pg.waitForSelector('.lm-fp-out .lm-warn', { timeout: 60000 });
ok(/Não encontrei uma cara/.test(await pg.locator('[data-fpout]').innerText()) && await pg.locator('[data-fpok]').isDisabled(), 'imagem sem cara: aviso e não deixa usar');
await pg.click('.modal [data-close]:not(.modal-back)'); await pg.waitForTimeout(300);
// 3D com a pessoa montada com a cara da foto
await pg.click('[data-map3d]'); await pg.waitForSelector('.lm-3dmap canvas', { timeout: 30000 });
await pg.waitForTimeout(1500); await pg.selectOption('[data-m3cam]', 'c1');
await pg.waitForTimeout(+process.env.WAIT || 45000);
await pg.screenshot({ path: `${SHOTS}/cara-foto-3d.png` });
// tirar
const nb = log.filter((x) => x.patch === 'boards').length;
await pg.click('.lm-props [data-faceoff]'); await pg.waitForTimeout(1500);
const look2 = (lastSave().items || []).find((x) => x.id === 'p1')?.look || {};
ok(!('fp' in look2) && look2.k === 'f' && log.filter((x) => x.patch === 'boards').length > nb, `tirar: volta à cara base (${JSON.stringify(look2)})`);
ok(!errs.filter((e) => !/deprecated|WebGL|GL_/.test(e)).length, `sem erros: ${errs.filter((e) => !/deprecated|WebGL|GL_/.test(e)).slice(0, 3).join(' | ')}`);
await b.close();

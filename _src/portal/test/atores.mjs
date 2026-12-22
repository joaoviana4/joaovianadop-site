// Teste: atores em 3D, com a cara a partir de fotos ou da câmara guiada, autorização, guardar no projeto, usar em todos os mapas e apagar.
// Antes: cara a partir de uma foto — a foto (uma pessoa da ara3d renderizada com boca larga e cabeça quadrada, sem ninguém real)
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
  { id: 'p1', kind: 'person', x: 0, y: 0, rot: 90, name: 'Ana' },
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
import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
// as "fotos" e o vídeo da câmara: uma pessoa virtual a rodar a cabeça (ninguém real)
{ const L = await launch({ profiles: [{ id: UID, display_name: 'x', role: 'admin', prefs: {} }] }, { args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--ignore-gpu-blocklist'] }); const q = await L.page('http://localhost:4176/_src/portal/test/cara/scan.html'); await q.waitForFunction(() => window.ready, null, { timeout: 30000 }); const f = await q.evaluate(() => window.fotos({ gender: 1, hair: 'short02', hairTint: '#0f0c0b', hairColor: '#0f0c0b', skin: 'middleage_caucasian_male', facialHair: 'full_beard', beardColor: '#0f0c0b', modifiers: { 'mouth/mouth-scale-horiz': 0.9, 'nose/nose-scale-horiz': 0.7, 'head/head-square': 0.8 } }, [0, -30, 30, -52, 52])); await L.b.close(); f.forEach((u, i) => fs.writeFileSync(`/tmp/cara-${i}.jpg`, Buffer.from(u.split(',')[1], 'base64')));
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', '1/9', '-i', '/tmp/cara-%d.jpg', '-r', '30', '-vf', 'crop=720:540:0:90', '-q:v', '2', '-f', 'mjpeg', '/tmp/cara-fake.mjpeg']); }
const log = [];
const { b, ctx, page, errs } = await launch(db, { rpc, log, pro: false, args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--use-file-for-fake-video-capture=/tmp/cara-fake.mjpeg', '--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--ignore-gpu-blocklist'] });
const ok = (c, m) => { console.log((c ? '✓ ' : '✗ ') + m); if (!c) process.exitCode = 1; };
import { png } from './mock.mjs';
import path from 'node:path';
const FIX = path.join(path.dirname(new URL(import.meta.url).pathname), 'fixtures', 'cara-teste.jpg');
const pg0 = await page(B + '#/'); await pg0.evaluate(() => { localStorage.setItem('ara3d-assets', 'http://localhost:4177/'); localStorage.setItem('facemesh-base', 'http://localhost:4176/_src/portal/node_modules/@mediapipe/face_mesh/'); localStorage.setItem('selfie-base', 'http://localhost:4176/_src/portal/node_modules/@mediapipe/selfie_segmentation/'); }); await pg0.close();
const pg = await page(B + `#/p/${P}/f/${LM}`); await pg.waitForTimeout(3500);
const lastSave = () => log.filter((x) => x.patch === 'boards').pop()?.body?.data || {};
let face = null; await ctx.route(/\/object\/(sign\/)?studio-files\/.*atores\//, async (r) => { const q = r.request(), h = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' }; if (q.method() === 'POST' && !/\/sign\//.test(q.url())) { face = q.postDataBuffer(); log.push({ face: face.length }); return r.fulfill({ status: 200, headers: h, contentType: 'application/json', body: '{"Key":"x"}' }); } return r.fallback(); });
await ctx.route(/\/storage\/v1\/object\/studio-files$/, (r) => { if (r.request().method() === 'DELETE') { log.push({ gone: r.request().postDataJSON() }); return r.fulfill({ status: 200, headers: { 'access-control-allow-origin': '*' }, contentType: 'application/json', body: '[]' }); } return r.fallback(); });
const T0 = Date.now(); const sec = () => Math.round((Date.now() - T0) / 1000);
await pg.click('[data-moreb]'); await pg.click('[data-actorsb]'); await pg.click('[data-new]'); await pg.waitForSelector('[data-camb]'); await pg.fill('[data-n]', 'Rui Teste'); await pg.selectOption('[data-ch]', { label: 'Rui' }); await pg.fill('[data-h]', '182'); await pg.selectOption('[data-l="k"]', 'm');
// carregar fotos: juntam-se às que já lá estão, uma imagem estragada não estraga o resto, e cada uma tira-se
const wait = () => pg.waitForFunction(() => !document.querySelector('[data-fpst], .ac-prev.busy'), null, { timeout: 240000 }); await pg.setInputFiles('[data-fpfile]', ['/tmp/cara-0.jpg', '/tmp/cara-1.jpg']); await pg.waitForSelector('.lm-fp-th'); await wait(); await pg.setInputFiles('[data-fpfile]', [{ name: 'x.jpg', mimeType: 'image/jpeg', buffer: Buffer.from('nada') }, { name: 'c.jpg', mimeType: 'image/jpeg', buffer: fs.readFileSync('/tmp/cara-2.jpg') }]); await pg.waitForTimeout(300); await wait(); ok(await pg.locator('.lm-fp-th button').count() === 3 && /não abriu/.test(await pg.textContent('[data-fpout]')), 'carregar fotos em duas vezes: juntam-se, e a estragada só dá aviso'); await pg.screenshot({ path: `${SHOTS}/ator-carregar.png` });
for (let i = 3; i; i--) { await pg.click('.lm-fp-th button'); await pg.waitForTimeout(300); await wait(); } ok(!(await pg.locator('.lm-fp-th').count()) && /Carregar fotos/.test(await pg.textContent('[data-facebar]')), 'cada foto tira-se com um toque');
await pg.click('[data-camb]'); await pg.waitForSelector('.fc video'); ok(await pg.locator('.ac-face label').isVisible(), 'com a câmara ligada continua a dar para carregar fotos'); const seen = new Set(); let done = false; for (let i = 0; i < 500 && !done; i++) { const t = await pg.evaluate(() => document.querySelector('.fc-msg')?.textContent || ''); if (t) seen.add(t); if (i === 12) await pg.screenshot({ path: `${SHOTS}/ator-camara.png` }); done = !(await pg.locator('.fc').count()); await pg.waitForTimeout(250); }
console.log('   mensagens:', [...seen].join(' | ')); ok(done, `a câmara tira as cinco fotos sozinha (${sec()} s)`);
await pg.waitForFunction(() => document.querySelector('.lm-fp-th, [data-fpout] .lm-warn') && !document.querySelector('.ac-prev.busy'), null, { timeout: 240000 }); await pg.waitForTimeout(500); ok(await pg.locator('.lm-fp-th button').count() === 5 && !(await pg.locator('.lm-fp-th .bad').count()), 'as cinco servem');
ok(await pg.locator('[data-save]').isDisabled(), 'sem a autorização não se guarda'); const bd = await pg.locator('[data-l="bd"]').inputValue(); ok(['full_beard', 'short_beard', 'stubble', 'goatee'].includes(bd), `barba sugerida: ${bd}`); console.log('   cabelo sugerido:', await pg.locator('[data-l="hair"]').inputValue());
await pg.locator('.ac-prev').evaluate((e) => e.querySelector('canvas').toDataURL('image/png')).then((u) => fs.writeFileSync(`${SHOTS}/ator-cru.png`, Buffer.from(u.split(',')[1], 'base64'))); const tom = await pg.evaluate(() => { const c = document.querySelector('.ac-prev canvas'), W = c.height; const d = c.getContext('2d').getImageData(W * 1.46, W * 0.44, W * 0.08, W * 0.06).data; let q = 0; for (let i = 0; i < d.length; i += 4) q += d[i]; return q / (d.length / 4); }); ok(tom > 70, `a pele à volta dos olhos fica da cor da pele, com barba e pretos puros na foto (${Math.round(tom)})`); await pg.selectOption('[data-l="bd"]', 'full_beard'); await pg.selectOption('[data-l="gl"]', 'massa'); await pg.click('[data-body] summary'); await pg.selectOption('[data-l="out"]', 'pecas'); await pg.selectOption('[data-l="top"]', 'uniform_shirt_long'); await pg.selectOption('[data-l="bot"]', 'trousers'); await pg.selectOption('[data-l="jk"]', 'suit_jacket'); await pg.waitForTimeout(1500); await pg.waitForFunction(() => !document.querySelector('.ac-prev.busy'), null, { timeout: 240000 }); await pg.locator('.ac-prev').evaluate((e) => e.querySelector('canvas').toDataURL('image/png')).then((u) => fs.writeFileSync(`${SHOTS}/ator-retrato.png`, Buffer.from(u.split(',')[1], 'base64'))); await pg.screenshot({ path: `${SHOTS}/ator.png` });
await pg.check('[data-ok]'); await pg.click('[data-save]'); await pg.waitForFunction(() => document.querySelector('.ac-list'), null, { timeout: 60000 }); const A = (db.actors3d || [])[0]; ok(A?.face_path?.startsWith(`${P}/atores/`) && A.consent_at && A.height_cm === 182 && face?.length > 20000, `ator no projeto, com autorização registada e a cara em ${(face?.length / 1024) | 0} KB`);
ok(!log.some((x) => /data:image/.test(JSON.stringify(x.body || ''))), 'nenhuma foto foi enviada'); await pg.keyboard.press('Escape');
await pg.evaluate(() => { const el = document.querySelector('[data-svg] [data-id="p2"]'); const r = el.getBoundingClientRect(); const o = { bubbles: true, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2, pointerId: 1 }; el.dispatchEvent(new PointerEvent('pointerdown', o)); window.dispatchEvent(new PointerEvent('pointerup', o)); }); await pg.waitForTimeout(600);
ok(await pg.locator('.lm-props [data-actor]').inputValue() === A.id, 'a personagem Rui usa logo o ator, sem escolher nada'); await pg.screenshot({ path: `${SHOTS}/ator-painel.png` });
await pg.click('[data-map3d]'); await pg.waitForSelector('.lm-3dmap canvas'); await pg.waitForTimeout(1500); await pg.selectOption('[data-m3cam]', 'c1'); await pg.waitForTimeout(25000); await pg.screenshot({ path: `${SHOTS}/ator-3d.png` }); await pg.click('[data-map3d]');
await pg.click('[data-moreb]'); await pg.click('[data-actorsb]'); await pg.click('.ac-list button'); await pg.waitForSelector('[data-del]'); await pg.click('[data-del]'); await pg.waitForTimeout(200); ok(db.actors3d.length === 1, 'apagar pede para confirmar'); await pg.click('[data-del]'); await pg.waitForTimeout(1500); ok(!db.actors3d.length && log.some((x) => JSON.stringify(x.gone || '').includes('.face')), 'apagar o ator apaga também o ficheiro da cara');
const E = errs.filter((e) => !/deprecated|WebGL|GL_/.test(e)); ok(!E.length, `sem erros: ${E.slice(0, 3).join(' | ').slice(0, 300)}`);
await b.close();

// Teste: o 3D guardado no décor (decor3d.js) e as páginas que se atualizam sozinhas quando outra pessoa muda alguma coisa. Sala inventada.
import fs from 'node:fs';
import { launch, UID } from './mock.mjs';
import { roomItems } from '../src/maquete.js';
const B = 'http://localhost:4176/studio/', SHOTS = process.env.SHOTS || '/tmp';
const ok = (c, m) => { console.log((c ? '✓ ' : '✗ ') + m); if (!c) process.exitCode = 1; };
const P = 'f0000000-0000-4000-8000-000000000001', LM = 'b0000000-0000-4000-8000-0000000000c1', now = new Date().toISOString();
const SC = 'c0000000-0000-4000-8000-000000000001', LO = 'c0000000-0000-4000-8000-000000000002', SH = 'c0000000-0000-4000-8000-000000000003';
const teste = { nome: 'Sala', altura: 2.7, espessura: 0.15, cantos: [[0, 0], [4, 0], [4, 3], [0, 3]], aberturas: [{ parede: 0, tipo: 'janela', a: 2, largura: 1.4, base: 0.9, altura: 1.2 }, { parede: 2, tipo: 'vao', a: 1, largura: 0.9, base: 0, altura: 2.1 }], moveis: [{ tipo: 'mesa', nome: 'Mesa grande', x: 2, y: 1.5, largura: 1.6, fundo: 0.8, altura: 0.75, cor: '#aa7744' }, { tipo: 'movel', nome: 'Prateleira', x: 0.15, y: 1.5, rot: 90, largura: 1, fundo: 0.3, base: 1.5, altura: 0.05 }] };
const sala = process.env.SALA ? JSON.parse(fs.readFileSync(process.env.SALA)) : teste;
const cams = process.env.CAMS ? JSON.parse(fs.readFileSync(process.env.CAMS)) : [];
const items = [...roomItems(sala, { id: (i) => `mq${i}` }), ...cams];
const proj = { id: P, community_id: null, name: 'Curta de teste', kind: 'ficcao', status: 'active', stage: 'pre', is_central: false, departments: [{ id: 'imagem', name: 'Imagem', color: '#4F7BFF' }], created_by: UID, created_at: now, updated_at: now, lead_ids: [], layouts: {}, modules: { list: ['cenas', 'decors', 'storyboard'], removed: [] } };
const db = { profiles: [{ id: UID, display_name: 'Ana Teste', role: 'admin', color: '#1E2AD4', prefs: {} }], projects: [proj], project_members: [], tasks: [], tool_folders: [], push_subscriptions: [], calendar_feeds: [], gear: [], scenes: [{ id: SC, project_id: P, number: '1', heading: 'INT. COZINHA - NOITE', int_ext: 'INT', time_of_day: 'NOITE', location_id: LO, location_ids: [], character_ids: [], extra_ids: [], position: 0 }], locations: [{ id: LO, project_id: P, name: 'Cozinha', info: {}, photos: [], position: 0 }], shots: [{ id: SH, project_id: P, scene_id: SC, code: '1.1', framing: '', movement: '', lens: '', description: '', images: [], position: 0, lightmap_id: null }], characters: [],
  boards: [{ id: LM, project_id: P, kind: 'lightmap', title: 'Maquete', group_id: 'imagem', data: { items, location_id: LO }, position: 0, parent_id: null, created_at: now, updated_at: now }] };
const rpc = { project_boot: (a, d) => ({ project: d.projects[0], fin: null, grant: false, nScripts: 1, canEdit: true, tl: null, folders: [], boards: d.boards.map((b) => ({ id: b.id, kind: b.kind, title: b.title, position: 0, group_id: 'imagem', parent_id: null })) }) };
const { b, page, errs } = await launch(db, { rpc, args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--ignore-gpu-blocklist'] });

db.scenes[0].location_id = LO; db.boards[0].title = 'Montagem base — COZINHA';
const dec = `${B}#/p/${P}/decors/${LO}`;
const pg = await page(dec); await pg.waitForSelector('.d3-card', { timeout: 20000 });
ok(await pg.locator('.d3-card').count() === 1 && /3D do décor/.test(await pg.locator('[data-lmsec]').innerText()), 'a página do décor mostra o 3D'); ok(await pg.locator('.d3-img img').count() === 0, 'ainda sem imagem');
await pg.click('[data-open3d]'); await pg.waitForSelector('.lm-3dmap canvas', { timeout: 40000 }); ok(true, 'o cartão abre logo em 3D');
for (let i = 0; i < 40 && !db.boards[0].data.pv3; i++) await pg.waitForTimeout(1000);
ok(/^data:image\/jpeg/.test(db.boards[0].data.pv3 || ''), `a miniatura fica guardada (${Math.round((db.boards[0].data.pv3 || '').length / 1000)} KB)`);
await pg.goto(dec); await pg.waitForSelector('.d3-img img', { timeout: 20000 }); await pg.waitForTimeout(800); await pg.screenshot({ path: `${SHOTS}/decor3d.png` }); ok(true, 'e aparece no cartão');
await pg.click('[data-openmap]'); await pg.waitForTimeout(3500); ok(await pg.locator('.lm-3dmap canvas').count() === 0, '"Ver a planta" abre a planta');
// outra pessoa muda o décor
await pg.goto(dec); await pg.waitForSelector('.d3-card'); await pg.waitForTimeout(1500);
const remote = (d) => pg.evaluate((x) => window.dispatchEvent(new CustomEvent('portal-remote', { detail: x })), d);
db.locations[0].name = 'COZINHA NOVA'; await pg.waitForTimeout(2300); await remote({ t: 'locations', m: 'PATCH', id: LO }); await pg.waitForTimeout(2500);
ok(await pg.inputValue('[data-ename]') === 'COZINHA NOVA', 'a mudança de outra pessoa aparece sem recarregar');
await pg.focus('[data-ename]'); db.locations[0].name = 'OUTRA'; await remote({ t: 'locations', m: 'PATCH', id: LO }); await pg.waitForTimeout(2500);
ok(await pg.inputValue('[data-ename]') === 'COZINHA NOVA', 'enquanto se escreve, a página espera'); await pg.evaluate(() => document.activeElement.blur()); await pg.waitForTimeout(3500);
ok(await pg.inputValue('[data-ename]') === 'OUTRA', 'e atualiza quando se acaba de escrever');
ok(errs.length === 0, 'sem erros na página' + (errs.length ? ': ' + JSON.stringify(errs.slice(0, 3)) : ''));
await b.close();

// Teste: maquete de uma sala (maquete.js) no mapa de luz — planta, 3D, medidas próprias. Sala inventada.
// SALA=<ficheiro.json> usa outra sala; CAMS=<json> acrescenta câmaras (para comparar com fotos).
import fs from 'node:fs';
import { launch, UID } from './mock.mjs';
import { roomItems, checkRoom } from '../src/maquete.js';
import { setZ } from '../src/setgeo.js';
const B = 'http://localhost:4176/studio/', SHOTS = process.env.SHOTS || '/tmp';
const ok = (c, m) => { console.log((c ? '✓ ' : '✗ ') + m); if (!c) process.exitCode = 1; };
const P = 'f0000000-0000-4000-8000-000000000001', LM = 'b0000000-0000-4000-8000-0000000000c1', now = new Date().toISOString();
const SC = 'c0000000-0000-4000-8000-000000000001', LO = 'c0000000-0000-4000-8000-000000000002', SH = 'c0000000-0000-4000-8000-000000000003';
const teste = { nome: 'Sala', altura: 2.7, espessura: 0.15, cantos: [[0, 0], [4, 0], [4, 3], [0, 3]], aberturas: [{ parede: 0, tipo: 'janela', a: 2, largura: 1.4, base: 0.9, altura: 1.2 }, { parede: 2, tipo: 'vao', a: 1, largura: 0.9, base: 0, altura: 2.1 }], moveis: [{ tipo: 'mesa', nome: 'Mesa grande', x: 2, y: 1.5, largura: 1.6, fundo: 0.8, altura: 0.75, cor: '#aa7744' }, { tipo: 'movel', nome: 'Prateleira', x: 0.15, y: 1.5, rot: 90, largura: 1, fundo: 0.3, base: 1.5, altura: 0.05 }] };
const sala = process.env.SALA ? JSON.parse(fs.readFileSync(process.env.SALA)) : teste;
const t = roomItems(teste); const w = t.filter((x) => x.piece === 'parede');
ok(w.length === 4 && Math.abs(w[0].y + 0.075) < 1e-6 && Math.abs(w[0].w - 4.3) < 1e-6, 'paredes por fora do espaço interior, cantos fechados');
ok(checkRoom({ ...teste, aberturas: [{ parede: 0, tipo: 'porta', a: 3.9, largura: 0.9, altura: 2 }] }).length === 1, 'avisa quando um vão não cabe na parede');
ok(setZ({ piece: 'parede' }).join() === '0,2.6' && setZ({ piece: 'janela' })[0] === 0.75 && Math.abs(setZ({ piece: 'janela' })[1] - 2.15) < 1e-9, 'as peças antigas ficam com as medidas de sempre');
const cams = process.env.CAMS ? JSON.parse(fs.readFileSync(process.env.CAMS)) : [];
const items = [...roomItems(sala, { id: (i) => `mq${i}` }), ...cams];
const proj = { id: P, community_id: null, name: 'Curta de teste', kind: 'ficcao', status: 'active', stage: 'pre', is_central: false, departments: [{ id: 'imagem', name: 'Imagem', color: '#4F7BFF' }], created_by: UID, created_at: now, updated_at: now, lead_ids: [], layouts: {}, modules: { list: ['cenas', 'decors', 'storyboard'], removed: [] } };
const db = { profiles: [{ id: UID, display_name: 'Ana Teste', role: 'admin', color: '#1E2AD4', prefs: {} }], projects: [proj], project_members: [], tasks: [], tool_folders: [], push_subscriptions: [], calendar_feeds: [], gear: [], scenes: [{ id: SC, project_id: P, number: '1', heading: 'INT. COZINHA - NOITE', int_ext: 'INT', time_of_day: 'NOITE', location_id: LO, location_ids: [], character_ids: [], extra_ids: [], position: 0 }], locations: [{ id: LO, project_id: P, name: 'Cozinha', info: {}, photos: [], position: 0 }], shots: [{ id: SH, project_id: P, scene_id: SC, code: '1.1', framing: '', movement: '', lens: '', description: '', images: [], position: 0, lightmap_id: null }], characters: [],
  boards: [{ id: LM, project_id: P, kind: 'lightmap', title: 'Maquete', group_id: 'imagem', data: { items, location_id: LO }, position: 0, parent_id: null, created_at: now, updated_at: now }] };
const rpc = { project_boot: (a, d) => ({ project: d.projects[0], fin: null, grant: false, nScripts: 1, canEdit: true, tl: null, folders: [], boards: d.boards.map((b) => ({ id: b.id, kind: b.kind, title: b.title, position: 0, group_id: 'imagem', parent_id: null })) }) };
const { b, page, errs } = await launch(db, { rpc, args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--ignore-gpu-blocklist'] });
const pg = await page(B + `#/p/${P}/f/${LM}`); await pg.setViewportSize({ width: 1500, height: 950 }); await pg.waitForTimeout(3500);
ok(await pg.locator('[data-svg] text', { hasText: sala.moveis[0].nome }).count() >= 1, 'a planta mostra o nome do móvel');
await pg.screenshot({ path: `${SHOTS}/maquete-planta.png` });
await pg.click('[data-map3d]'); await pg.waitForSelector('.lm-3dmap canvas', { timeout: 30000 }); await pg.waitForTimeout(4000);
ok(await pg.locator('.lm-3dmap canvas').count() === 1, 'abre em 3D'); await pg.screenshot({ path: `${SHOTS}/maquete-3d.png` });
// plano passado neste décor: o mapa de luz novo nasce com a sala, e a câmara num sítio livre
const p2 = await page(B + `#/p/${P}/cenas/${SC}`); await p2.setViewportSize({ width: 1500, height: 950 }); await p2.waitForTimeout(3500);
await p2.locator('[data-lm]').first().click(); await p2.waitForTimeout(4000);
const nm = db.boards.find((x) => x.data.shot_id === SH); const ns = nm?.data.items.filter((x) => x.kind === 'set') || []; const cam = nm?.data.items.find((x) => x.kind === 'camera');
ok(ns.length === items.filter((x) => x.kind === 'set').length && ns.every((x) => !items.some((y) => y.id === x.id)), `o mapa do plano 1.1 abre com a sala do décor (${ns.length} peças, cópia)`);
ok(cam && !(cam.x === 0 && cam.y === 3), `câmara dentro da sala (${cam?.x}, ${cam?.y})`);
await p2.screenshot({ path: `${SHOTS}/maquete-plano.png` });
await p2.click('[data-map3d]'); await p2.waitForSelector('.lm-3dmap canvas', { timeout: 30000 }); await p2.waitForTimeout(4000); await p2.screenshot({ path: `${SHOTS}/maquete-plano-3d.png` });
ok(errs.length === 0, 'sem erros na página' + (errs.length ? ': ' + JSON.stringify(errs.slice(0, 3)) : ''));
await b.close();

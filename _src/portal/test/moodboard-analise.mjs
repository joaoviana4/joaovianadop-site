// Teste: moodboard com análise de imagem — visualizador (Análise, falsa cor, fotómetro, etiquetas, cena, paleta para o
// board) e o filtro do board (etiquetas, cor, cor por cena). Dados e imagens inventados.
// Imagens: põe MB_IMG=<pasta com .jpg> para usar fotografias; sem isso, o mock dá imagens geradas.
// (shared: true para o board não fazer miniaturas — no mock as miniaturas não guardam a imagem)
import fs from 'node:fs';
import { launch, UID } from './mock.mjs';
const B = 'http://localhost:4176/studio/', SHOTS = process.env.SHOTS || '/tmp';
const P = 'f0000000-0000-4000-8000-000000000001', BID = 'b0000000-0000-4000-8000-0000000000b9', now = new Date().toISOString();
const dir = process.env.MB_IMG || '';
const names = ['porto-hora-azul', 'falesia-nevoeiro', 'quarto-janela', 'praia-encoberto', 'contraluz-por-do-sol', 'cozinha-noite', 'fogueira', 'rua-neon'];
const files = {}; if (dir) names.forEach((n) => { if (fs.existsSync(`${dir}/${n}.jpg`)) files[`${P}/board/${n}.jpg`] = `${dir}/${n}.jpg`; });
const S = ['s1', 's2', 's3'].map((x, i) => `5c000000-0000-4000-8000-00000000000${i + 1}`);
const scenes = [{ id: S[0], project_id: P, number: '1', heading: 'EXT. PORTO - MADRUGADA', position: 0 }, { id: S[1], project_id: P, number: '2', heading: 'INT. COZINHA - NOITE', position: 1 }, { id: S[2], project_id: P, number: '3', heading: 'EXT. PRAIA - TARDE', position: 2 }];
const sc = { 'porto-hora-azul': S[0], 'falesia-nevoeiro': S[0], 'cozinha-noite': S[1], 'praia-encoberto': S[2], 'contraluz-por-do-sol': S[2] };
const tg = { 'porto-hora-azul': ['EXT', 'Hora azul'], 'cozinha-noite': ['INT', 'Noite', 'Prática'], 'fogueira': ['EXT', 'Noite', 'Prática'], 'rua-neon': ['EXT', 'Noite'] };
const items = names.map((n, i) => ({ id: `00000000-0000-4000-8000-0000000001${String(i).padStart(2, '0')}`, board_id: BID, project_id: P, kind: 'image', x: (i % 4) * 360, y: Math.floor(i / 4) * 260, w: 320, h: 180, z: i + 1, data: { path: `${P}/board/${n}.jpg`, w: 1280, h: 720, shared: true, caption: n.replace(/-/g, ' '), ...(tg[n] ? { tags: tg[n] } : {}), ...(sc[n] ? { scene: sc[n] } : {}) }, updated_at: now }));
const proj = { id: P, community_id: null, name: 'Curta de teste', kind: 'documentario', status: 'active', stage: 'pre', is_central: false, departments: [], created_by: UID, created_at: now, updated_at: now, layouts: { stages: ['brain', 'pre'] }, modules: { list: [], removed: [] }, lead_ids: [], deleted_at: null, accent: null, cover_path: null };
const db = { profiles: [{ id: UID, display_name: 'Ana Teste', role: 'admin', color: '#1E2AD4', prefs: {} }], projects: [proj], project_members: [], tasks: [], scenes, tool_folders: [], push_subscriptions: [], calendar_feeds: [],
  boards: [{ id: BID, project_id: P, kind: 'board', title: 'Moodboard de imagem', data: {}, position: 0, parent_id: null, group_id: null, created_at: now }], board_items: items };
const rpc = { project_boot: (a, d) => ({ project: d.projects[0], fin: null, grant: false, nScripts: 0, canEdit: true, tl: null, folders: [], boards: d.boards.map((b) => ({ id: b.id, kind: b.kind, title: b.title, position: 0, parent_id: null, group_id: null, folder_id: null, created_at: now })) }), can_edit_project: () => true, can_create_projects: () => true };
const log = [];
const { b, ctx, page, errs } = await launch(db, { rpc, log, files });
const ok = (c, m) => { console.log((c ? '✓ ' : '✗ ') + m); if (!c) process.exitCode = 1; };
const pg = await page(B + `#/p/${P}/b/${BID}`); await pg.waitForTimeout(3500);
const card = (i) => pg.locator(`.card[data-id="${items[i].id}"]`);

// 1. botão do filtro
ok(await pg.locator('.pv-flt').isVisible(), 'botão "Filtrar imagens" aparece num board com imagens');

// 2. visualizador com análise
await card(5).dblclick(); await pg.waitForSelector('.bv');
await pg.click('.bv [data-an]'); await pg.waitForSelector('.ra-plist li', { timeout: 8000 });
const npal = await pg.locator('.ra-plist li').count();
ok(npal >= 3, `paleta com ${npal} cores`);
ok(await pg.locator('.ra-rw').count() === 6, 'leitura com 6 linhas');
ok(await pg.locator('.ra-scope').isVisible(), 'monitor desenhado');
await pg.waitForTimeout(300); await pg.screenshot({ path: `${SHOTS}/mba-1-analise.png` });

// 3. etiquetas: carregar numa, aceitar sugestões, mudar de cena
await pg.click('.ra-chip.t[data-tog="Plano médio"]'); await pg.waitForTimeout(400);
let up = log.filter((x) => x.patch === 'board_items').pop();
ok(up?.body?.data?.tags?.includes('Plano médio') && up.body.data.tags.includes('INT'), 'etiqueta gravada no cartão (data.tags)');
const sug = await pg.locator('[data-acc]').count();
if (sug) { await pg.click('[data-accall]'); await pg.waitForTimeout(400); up = log.filter((x) => x.patch === 'board_items').pop(); ok(up.body.data.tags.length > 4, `sugestões aceites (${up.body.data.tags.join(', ')})`); }
await pg.selectOption('.bv-an [data-scene]', S[2]); await pg.waitForTimeout(400);
up = log.filter((x) => x.patch === 'board_items').pop(); ok(up?.body?.data?.scene === S[2], 'cena gravada (data.scene)');

// 4. paleta para o board
await pg.click('[data-mkpal]'); await pg.waitForTimeout(600);
const ins = log.filter((x) => x.insert === 'board_items').pop();
ok(ins?.body?.[0]?.kind === 'palette' && ins.body[0].data.colors.length === npal, 'cartão Paleta criado com as cores da imagem');

// 5. falsa cor e fotómetro
await pg.click('.bv [data-fc]'); await pg.waitForFunction(() => document.querySelector('.bv-stage img')?.src.startsWith('blob:'), null, { timeout: 8000 });
ok(await pg.locator('.bv-leg').isVisible(), 'falsa cor com legenda');
const box = await pg.locator('.bv-stage img').boundingBox();
await pg.mouse.move(box.x + box.width * 0.24, box.y + box.height * 0.34); await pg.waitForTimeout(150);
const spotTxt = await pg.locator('.bv-spot').textContent();
ok(/IRE/.test(spotTxt), `fotómetro: ${spotTxt.replace(/\s+/g, ' ')}`);
await pg.screenshot({ path: `${SHOTS}/mba-2-falsacor.png` });
// mudar de imagem com a análise ligada
await pg.keyboard.press('ArrowRight'); await pg.waitForTimeout(1200);
ok((await pg.locator('.bv-n').textContent()).startsWith('7'), 'seta passa à imagem seguinte');
await pg.keyboard.press('f'); await pg.waitForTimeout(200);
ok(!(await pg.locator('.bv-leg').isVisible()), 'F desliga a falsa cor');

// 6. procurar uma cor no board
await pg.locator('.ra-plist [data-find]').first().click(); await pg.waitForTimeout(1500);
ok(!(await pg.locator('.bv').count()), 'procurar cor fecha o visualizador');
ok(await pg.locator('.world.filtering').count() === 1, 'board a filtrar por cor');
const hits = await pg.locator('.card.hit').count(); ok(hits >= 1 && hits < 8, `${hits} imagens batem com a cor`);
ok((await pg.locator('.pv-flt').textContent()).includes('de 8'), `botão mostra a contagem (${(await pg.locator('.pv-flt').textContent()).trim()})`);
await pg.screenshot({ path: `${SHOTS}/mba-3-cor.png` });

// 7. popover do filtro: etiquetas, cores, cor por cena
await pg.click('.pv-flt'); await pg.waitForSelector('.bf-dot', { timeout: 8000 });
await pg.click('.bf-clear'); await pg.waitForTimeout(200);
await pg.click('.bf-chip[data-tag="Noite"]'); await pg.waitForTimeout(200);
ok(await pg.locator('.card.hit').count() === 3, `etiqueta Noite: ${await pg.locator('.card.hit').count()} imagens`);
const tiles = await pg.locator('.bf-sc').count(); ok(tiles === 2, `cor por cena: ${tiles} cenas com imagens (a cozinha passou para a cena 3)`);
await pg.screenshot({ path: `${SHOTS}/mba-4-filtro.png` });
await pg.click('.bf-chip[data-tag="Noite"]'); await pg.click('.bf-sc >> nth=0'); await pg.waitForTimeout(200);
ok(await pg.locator('.card.hit').count() === 2, `cena 1: ${await pg.locator('.card.hit').count()} imagens`);
await pg.click('.bf-clear'); await pg.waitForTimeout(150);
ok(!(await pg.locator('.world.filtering').count()), 'Limpar tira o filtro');
await pg.keyboard.press('Escape'); await pg.waitForTimeout(150);
ok(await pg.locator('.bf-pop').isHidden(), 'Esc fecha o filtro');

// 8. telemóvel
await pg.setViewportSize({ width: 390, height: 844 }); await pg.waitForTimeout(400);
await card(4).dblclick(); await pg.waitForSelector('.bv'); await pg.waitForSelector('.ra-plist li', { timeout: 8000 }); await pg.waitForTimeout(400);
await pg.screenshot({ path: `${SHOTS}/mba-5-telemovel.png` });
await pg.keyboard.press('Escape');
console.log('erros:', errs);
if (errs.length) process.exitCode = 1;
await b.close();

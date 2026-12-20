// Teste: post-it — juntar um post-it pela barra, ligar/desligar post-it numa nota pela cor, fica gravado depois de recarregar. Dados inventados.
import { launch, UID } from './mock.mjs';
const B = 'http://localhost:4176/studio/', SHOTS = process.env.SHOTS || '/tmp';
const P = 'f0000000-0000-4000-8000-000000000001', BID = 'b0000000-0000-4000-8000-0000000000d1', now = new Date().toISOString();
const N = '00000000-0000-4000-8000-000000000401';
const items = [{ id: N, board_id: BID, project_id: P, kind: 'note', x: 0, y: 0, w: 360, h: 180, z: 1, data: { text: 'A personagem gosta de gatos e de desenhar ao fim de semana.' } }];
const proj = { id: P, community_id: null, name: 'Curta de teste', kind: 'documentario', status: 'active', stage: 'pre', is_central: false, departments: [], created_by: UID, created_at: now, updated_at: now, layouts: { stages: ['brain', 'pre'] }, modules: { list: [], removed: [] } };
const db = { profiles: [{ id: UID, display_name: 'Ana Teste', role: 'admin', color: '#1E2AD4', prefs: {} }], projects: [proj], project_members: [], tasks: [], scenes: [], tool_folders: [], push_subscriptions: [], calendar_feeds: [],
  boards: [{ id: BID, project_id: P, kind: 'board', title: 'Post-its', data: {}, position: 0, parent_id: null, group_id: null, created_at: now }], board_items: items };
const rpc = { project_boot: (a, d) => ({ project: d.projects[0], fin: null, grant: false, nScripts: 0, canEdit: true, tl: null, folders: [], boards: d.boards.map((b) => ({ id: b.id, kind: b.kind, title: b.title, position: 0, parent_id: null, group_id: null, folder_id: null, created_at: now })) }), can_edit_project: () => true };
const { b, page, errs } = await launch(db, { rpc });
const ok = (c, m) => { console.log((c ? '✓ ' : '✗ ') + m); if (!c) process.exitCode = 1; };
const row = () => db.board_items.find((x) => x.id === N);
const pg = await page(B + `#/p/${P}/b/${BID}`); await pg.waitForTimeout(3500);
// 1. botão Post-it na barra cria uma nota com data.pit
const n0 = db.board_items.length;
await pg.click('[data-tool="postit"]'); await pg.waitForTimeout(600);
await pg.keyboard.type('Ideia solta sobre o mar'); await pg.mouse.click(900, 500); await pg.waitForTimeout(900);
const nw = db.board_items.slice(n0).find((x) => x.kind === 'note');
ok(!!nw && nw.data.pit === true, `novo post-it gravado (${JSON.stringify(nw?.data)})`);
ok(!!nw && /mar/.test(nw.data.text || nw.data.html || ''), 'texto do post-it gravado');
ok(await pg.locator(`.card[data-id="${nw?.id}"].pit`).count() === 1, 'post-it tem o estilo próprio');
// 2. nota normal → post-it pela janela da cor
const card = pg.locator(`.card[data-id="${N}"]`);
await card.click(); await pg.waitForTimeout(200);
await pg.click('[data-color]'); await pg.waitForTimeout(200);
ok(await pg.locator('[data-pit]').isVisible(), 'opção Post-it na janela da cor');
await pg.click('[data-pit]'); await pg.waitForTimeout(900);
ok(row().data.pit === true, 'nota passou a post-it');
ok(await pg.locator('[data-pit][aria-pressed="true"]').count() === 1, 'botão mostra que está ligado');
await pg.mouse.click(900, 700); await pg.waitForTimeout(300);
await pg.screenshot({ path: `${SHOTS}/postit-1.png` });
// 3. desfazer volta a nota normal
await pg.keyboard.press('Control+z'); await pg.waitForTimeout(900);
ok(!row().data.pit, 'desfazer tira o post-it');
await pg.keyboard.press('Control+Shift+z'); await pg.waitForTimeout(900);
ok(row().data.pit === true, 'refazer volta a pôr');
await pg.reload(); await pg.waitForTimeout(3500);
ok(await pg.locator(`.card[data-id="${N}"].pit`).count() === 1, 'depois de recarregar continua post-it');
const bgc = await pg.evaluate((id) => getComputedStyle(document.querySelector(`.card[data-id="${id}"]`)).backgroundColor, N);
ok(bgc === 'rgb(241, 232, 204)', `cor de papel (${bgc})`);
// imagem: sem opção post-it
console.log('erros:', JSON.stringify(errs)); ok(!errs.length, 'sem erros');
await b.close();

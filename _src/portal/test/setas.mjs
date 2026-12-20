// Teste: setas entre cartões nos boards — criar (botão "Seta", origem e destino), seguir o cartão ao arrastar,
// selecionar e tirar (Delete e ×) com Desfazer, curvar (pega do meio, duplo clique endireita), não repetir a mesma ligação, Esc para sair, e no telemóvel.
// Dados inventados.
import { launch, UID } from './mock.mjs';
const B = 'http://localhost:4176/studio/', SHOTS = process.env.SHOTS || '/tmp';
const P = 'f0000000-0000-4000-8000-000000000001', BID = 'b0000000-0000-4000-8000-0000000000a1', now = new Date().toISOString();
const id = (n) => `00000000-0000-4000-8000-0000000002${String(n).padStart(2, '0')}`;
const items = [
  { id: id(0), board_id: BID, project_id: P, kind: 'title', x: 300, y: 260, w: 260, h: 70, z: 1, data: { text: 'Centro' } },
  { id: id(1), board_id: BID, project_id: P, kind: 'note', x: -120, y: 60, w: 220, h: 120, z: 2, data: { text: 'Ramo A' } },
  { id: id(2), board_id: BID, project_id: P, kind: 'note', x: 760, y: 60, w: 220, h: 120, z: 3, data: { text: 'Ramo B' } },
  { id: id(3), board_id: BID, project_id: P, kind: 'note', x: 320, y: 520, w: 220, h: 120, z: 4, data: { text: 'Ramo C' } },
];
const proj = { id: P, community_id: null, name: 'Curta de teste', kind: 'documentario', status: 'active', stage: 'pre', is_central: false, departments: [], created_by: UID, created_at: now, updated_at: now, layouts: { stages: ['brain', 'pre'] }, modules: { list: [], removed: [] } };
const db = { profiles: [{ id: UID, display_name: 'Ana Teste', role: 'admin', color: '#1E2AD4', prefs: {} }], projects: [proj], project_members: [], tasks: [], scenes: [], tool_folders: [], push_subscriptions: [], calendar_feeds: [],
  boards: [{ id: BID, project_id: P, kind: 'board', title: 'Ideias soltas', data: {}, position: 0, parent_id: null, group_id: null, created_at: now }], board_items: items };
const rpc = { project_boot: (a, d) => ({ project: d.projects[0], fin: null, grant: false, nScripts: 0, canEdit: true, tl: null, folders: [], boards: d.boards.map((b) => ({ id: b.id, kind: b.kind, title: b.title, position: 0, parent_id: null, group_id: null, folder_id: null, created_at: now })) }), can_edit_project: () => true, can_create_projects: () => true };
const { b, page, errs } = await launch(db, { rpc });
const ok = (c, m) => { console.log((c ? '✓ ' : '✗ ') + m); if (!c) process.exitCode = 1; };
const arrows = () => db.board_items.filter((r) => r.kind === 'arrow');
const card = (pg, n) => pg.locator(`.card[data-id="${id(n)}"]`);

const pg = await page(B + `#/p/${P}/b/${BID}`); await pg.waitForTimeout(3500);
await pg.click('[data-z=fit]'); await pg.waitForTimeout(400);

// 1. botão Seta → origem → destino
await pg.click('[data-blnk]'); await pg.waitForTimeout(200);
ok(await pg.locator('.bln-hint').isVisible(), 'aparece a indicação do modo seta');
ok((await pg.locator('[data-blnk]').getAttribute('aria-pressed')) === 'true', 'botão Seta fica ligado');
await card(pg, 0).click(); await pg.waitForTimeout(150);
ok((await pg.locator('.bln-hint span').innerText()).includes('acaba'), 'depois da origem pede o destino');
const bb = await card(pg, 1).boundingBox(); await pg.mouse.move(bb.x + 20, bb.y + 20); await pg.waitForTimeout(120);
ok(await pg.locator('.bln-pre').count() === 1, 'pré-visualização a seguir o rato');
await pg.screenshot({ path: `${SHOTS}/setas-0-modo.png` });
await card(pg, 1).click(); await pg.waitForTimeout(500);
ok(arrows().length === 1 && arrows()[0].data.from === id(0) && arrows()[0].data.to === id(1), 'seta gravada (Centro → Ramo A)');
ok(await pg.locator('.bln-hint').count() === 0 && (await pg.locator('[data-blnk]').getAttribute('aria-pressed')) === 'false', 'modo sai sozinho depois de ligar');
ok(await pg.locator('g.bln[data-blink]').count() === 1, 'seta desenhada');

// 2. com um cartão selecionado, Seta parte logo dele
await card(pg, 0).click(); await pg.click('[data-blnk]'); await pg.waitForTimeout(100);
ok((await pg.locator('.bln-hint span').innerText()).includes('acaba'), 'cartão selecionado já conta como origem');
await card(pg, 2).click(); await pg.waitForTimeout(400);
await pg.click('[data-blnk]'); await card(pg, 0).click(); await card(pg, 3).click(); await pg.waitForTimeout(400);
ok(arrows().length === 3, `três ramos ligados (${arrows().length})`);

// 3. a mesma ligação não se repete (nem ao contrário)
await pg.click('[data-blnk]'); await card(pg, 1).click(); await card(pg, 0).click(); await pg.waitForTimeout(400);
ok(arrows().length === 3, 'ligação repetida recusada');

// 4. Esc sai do modo
await pg.click('[data-blnk]'); await pg.keyboard.press('Escape'); await pg.waitForTimeout(100);
ok(await pg.locator('.bln-hint').count() === 0, 'Esc sai do modo seta');
await pg.screenshot({ path: `${SHOTS}/setas-1-ramos.png` });

// 5. arrastar um cartão: a seta acompanha
const dOf = async (to) => pg.locator(`g.bln[data-blink="${arrows().find((a) => a.data.to === id(to)).id}"] .bln-l`).getAttribute('d');
const d0 = await dOf(2); const c2 = await card(pg, 2).boundingBox();
await pg.mouse.move(c2.x + 60, c2.y + 30); await pg.mouse.down(); await pg.mouse.move(c2.x + 60, c2.y + 200, { steps: 6 }); await pg.mouse.up(); await pg.waitForTimeout(300);
ok(d0 !== await dOf(2), 'a seta segue o cartão arrastado');

// 6. selecionar a seta, tirar com Delete, desfazer, tirar com ×
const hitBox = async (to) => { const l = pg.locator(`g.bln[data-blink="${arrows().find((a) => a.data.to === id(to)).id}"] .bln-l`); return l.boundingBox(); };
let hb = await hitBox(3); await pg.mouse.click(hb.x + hb.width / 2, hb.y + hb.height / 2); await pg.waitForTimeout(200);
ok(await pg.locator('g.bln.on').count() === 1 && await pg.locator('.bln-x').isVisible(), 'clicar na seta seleciona-a e mostra o ×');
await pg.screenshot({ path: `${SHOTS}/setas-2-selecionada.png` });
await pg.keyboard.press('Delete'); await pg.waitForTimeout(400);
ok(arrows().length === 2, 'Delete tira a seta');
await pg.keyboard.press('Control+z'); await pg.waitForTimeout(500);
ok(arrows().length === 3 && await pg.locator('g.bln[data-blink]').count() === 3, 'Ctrl+Z traz a seta de volta');
hb = await hitBox(3); await pg.mouse.click(hb.x + hb.width / 2, hb.y + hb.height / 2); await pg.waitForTimeout(200);
await pg.locator('.bln-x').click(); await pg.waitForTimeout(400);
ok(arrows().length === 2, '× tira a seta');
// clicar no vazio tira a seleção
await pg.keyboard.press('Control+z'); await pg.waitForTimeout(500);
hb = await hitBox(3); await pg.mouse.click(hb.x + hb.width / 2, hb.y + hb.height / 2); await pg.waitForTimeout(150);
await pg.mouse.click(60, 400); await pg.waitForTimeout(200);
ok(await pg.locator('g.bln.on').count() === 0 && await pg.locator('.bln-x').count() === 0, 'clicar no vazio larga a seta');

// 7. apagar um cartão esconde as suas setas; desfazer traz tudo
await card(pg, 3).click(); await pg.keyboard.press('Delete'); await pg.waitForTimeout(400);
ok(await pg.locator('g.bln[data-blink]').count() === 2, 'seta do cartão apagado deixa de aparecer');
await pg.keyboard.press('Control+z'); await pg.waitForTimeout(500);
ok(await pg.locator('g.bln[data-blink]').count() === 3, 'desfazer o cartão traz a seta');

// 8. zoom: o × mantém o tamanho no ecrã
await pg.click('[data-z=out]'); await pg.click('[data-z=out]'); await pg.waitForTimeout(250);
hb = await hitBox(1); await pg.mouse.click(hb.x + hb.width / 2, hb.y + hb.height / 2); await pg.waitForTimeout(200);
const xb = await pg.locator('.bln-x').boundingBox(); ok(xb && Math.abs(xb.width - 24) < 3, `× com ${xb && Math.round(xb.width)} px depois de afastar`);
await pg.click('[data-z=fit]'); await pg.waitForTimeout(300);
await pg.screenshot({ path: `${SHOTS}/setas-3-final.png` });

// 9. curvar: arrastar a pega do meio; o nível segue o rato; duplo clique endireita; Ctrl+Z volta
const aT = () => arrows().find((a) => a.data.to === id(3));
hb = await hitBox(3); await pg.mouse.click(hb.x + hb.width / 2, hb.y + hb.height / 2); await pg.waitForTimeout(200);
ok(await pg.locator('.bln-h').isVisible(), 'seta selecionada mostra a pega para curvar');
let h = await pg.locator('.bln-h').boundingBox();
await pg.mouse.move(h.x + h.width / 2, h.y + h.height / 2); await pg.mouse.down(); await pg.mouse.move(h.x + 60, h.y + h.height / 2, { steps: 8 }); await pg.mouse.up(); await pg.waitForTimeout(400);
const b1 = aT().data.bend; ok(Math.abs(b1) > 30, `curva pouco (${b1})`);
ok((await pg.locator(`g.bln[data-blink="${aT().id}"] .bln-l`).getAttribute('d')).includes('Q'), 'a seta desenha-se curva');
h = await pg.locator('.bln-h').boundingBox();
await pg.mouse.move(h.x + h.width / 2, h.y + h.height / 2); await pg.mouse.down(); await pg.mouse.move(h.x + 120, h.y + h.height / 2, { steps: 8 }); await pg.mouse.up(); await pg.waitForTimeout(400);
const b2 = aT().data.bend; ok(Math.sign(b2) === Math.sign(b1) && Math.abs(b2) > Math.abs(b1) + 50, `curva mais (${b1} → ${b2})`);
await pg.screenshot({ path: `${SHOTS}/setas-6-curva.png` });
await pg.keyboard.press('Control+z'); await pg.waitForTimeout(400);
ok(aT().data.bend === b1, 'Ctrl+Z volta ao nível anterior');
h = await pg.locator('.bln-h').boundingBox(); await pg.mouse.dblclick(h.x + h.width / 2, h.y + h.height / 2); await pg.waitForTimeout(400);
ok(!aT().data.bend, 'duplo clique endireita');
ok(arrows().length === 3, 'duplo clique não apaga nem cria nada');
// voltar a curvar e deixar assim para ver depois de recarregar
h = await pg.locator('.bln-h').boundingBox();
await pg.mouse.move(h.x + h.width / 2, h.y + h.height / 2); await pg.mouse.down(); await pg.mouse.move(h.x - 90, h.y + 10, { steps: 8 }); await pg.mouse.up(); await pg.waitForTimeout(400);
// perto da reta encaixa a direito
const curved = aT().data.bend; ok(!!curved, `curva para o outro lado (${curved})`);
await pg.click('[data-z=fit]'); await pg.waitForTimeout(300);

// 10. recarregar: as setas vêm da base de dados
await pg.reload(); await pg.waitForTimeout(3500);
ok(await pg.locator('g.bln[data-blink]').count() === 3, 'depois de recarregar as setas continuam lá');
ok((await pg.locator(`g.bln[data-blink="${aT().id}"] .bln-l`).getAttribute('d')).includes('Q'), 'e a curva também');

// 11. telemóvel: tocar origem e destino
const ph = await page(B + `#/p/${P}/b/${BID}`); await ph.setViewportSize({ width: 390, height: 844 }); await ph.waitForTimeout(3500);
await ph.click('[data-z=fit]').catch(() => {}); await ph.waitForTimeout(300);
await ph.locator('[data-blnk]').scrollIntoViewIfNeeded(); await ph.click('[data-blnk]'); await ph.waitForTimeout(150);
await ph.screenshot({ path: `${SHOTS}/setas-4-telemovel.png` });
await card(ph, 1).click(); await card(ph, 2).click(); await ph.waitForTimeout(400);
ok(arrows().length === 4, 'no telemóvel liga dois cartões (Ramo A → Ramo B)');
await ph.screenshot({ path: `${SHOTS}/setas-5-telemovel.png` });

console.log('erros na página:', JSON.stringify(errs));
ok(!errs.length, 'sem erros na página');
await b.close();

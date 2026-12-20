// Teste: mudar o tamanho de um grupo no board leva o conteúdo junto (letra, fotos, colunas), sem limite mínimo nem máximo,
// fica gravado (data.k), desfaz-se com Ctrl+Z, e o zoom da vista vai de 1% a 500%. Dados inventados.
import { launch, UID } from './mock.mjs';
const B = 'http://localhost:4176/studio/', SHOTS = process.env.SHOTS || '/tmp';
const P = 'f0000000-0000-4000-8000-000000000001', BID = 'b0000000-0000-4000-8000-0000000000c1', now = new Date().toISOString();
const id = (n) => `00000000-0000-4000-8000-0000000003${String(n).padStart(2, '0')}`;
const COL = id(1), N1 = id(2), I1 = id(3), T1 = id(4), N2 = id(5), BIG = id(6);
const items = [
  { id: COL, board_id: BID, project_id: P, kind: 'column', x: 0, y: 200, w: 300, h: 400, z: 1, data: { title: 'Rotina' } },
  { id: N1, board_id: BID, project_id: P, kind: 'note', x: 10, y: 250, w: 280, h: 120, z: 2, data: { text: 'Acorda cedo e rega as plantas antes de sair.', col: COL, ci: 0 } },
  { id: I1, board_id: BID, project_id: P, kind: 'image', x: 10, y: 380, w: 280, h: 158, z: 3, data: { path: `${P}/board/x.jpg`, w: 1280, h: 720, col: COL, ci: 1 } },
  { id: T1, board_id: BID, project_id: P, kind: 'title', x: 0, y: 60, w: 520, h: 72, z: 4, data: { text: 'Referência A' } },
  { id: N2, board_id: BID, project_id: P, kind: 'note', x: 340, y: 200, w: 300, h: 140, z: 5, data: { text: 'Notas soltas sobre a referência.' } },
  { id: BIG, board_id: BID, project_id: P, kind: 'note', x: 900, y: 60, w: 600, h: 300, z: 6, data: { text: 'Texto principal (fica fora do grupo).' } },
];
const proj = { id: P, community_id: null, name: 'Curta de teste', kind: 'documentario', status: 'active', stage: 'pre', is_central: false, departments: [], created_by: UID, created_at: now, updated_at: now, layouts: { stages: ['brain', 'pre'] }, modules: { list: [], removed: [] } };
const db = { profiles: [{ id: UID, display_name: 'Ana Teste', role: 'admin', color: '#1E2AD4', prefs: {} }], projects: [proj], project_members: [], tasks: [], scenes: [], tool_folders: [], push_subscriptions: [], calendar_feeds: [],
  boards: [{ id: BID, project_id: P, kind: 'board', title: 'Escala', data: {}, position: 0, parent_id: null, group_id: null, created_at: now }], board_items: items };
const rpc = { project_boot: (a, d) => ({ project: d.projects[0], fin: null, grant: false, nScripts: 0, canEdit: true, tl: null, folders: [], boards: d.boards.map((b) => ({ id: b.id, kind: b.kind, title: b.title, position: 0, parent_id: null, group_id: null, folder_id: null, created_at: now })) }), can_edit_project: () => true, can_create_projects: () => true };
const { b, page, errs } = await launch(db, { rpc });
const ok = (c, m) => { console.log((c ? '✓ ' : '✗ ') + m); if (!c) process.exitCode = 1; };
const row = (i) => db.board_items.find((x) => x.id === i) || {};
const card = (pg, i) => pg.locator(`.card[data-id="${i}"]`);
const fontPx = (pg, i) => card(pg, i).evaluate((e) => { const t = e.querySelector('.note-txt, .title-txt'); return t.getBoundingClientRect().height / t.offsetHeight * parseFloat(getComputedStyle(t).fontSize); });

const pg = await page(B + `#/p/${P}/b/${BID}`); await pg.waitForTimeout(3500);
await pg.getByText('Ver tudo').click(); await pg.waitForTimeout(400);
const f0 = await fontPx(pg, N2), fBig0 = await fontPx(pg, BIG);
// selecionar coluna, título e nota (não o texto principal)
const bt = await card(pg, T1).boundingBox(), bn = await card(pg, N2).boundingBox(), bc = await card(pg, COL).boundingBox();
await pg.mouse.move(bt.x - 15, bt.y - 15); await pg.mouse.down(); await pg.mouse.move(bn.x + bn.width + 10, bc.y + bc.height * 0.4, { steps: 8 }); await pg.mouse.up(); await pg.waitForTimeout(300);
ok(await pg.locator('.card.msel').count() === 3, `3 selecionados (${await pg.locator('.card.msel').count()})`);
for (let i = 0; i < 10; i++) { await pg.click('.msel-bar [data-mact="down"]'); await pg.waitForTimeout(120); }
await pg.waitForTimeout(800);
const k = +row(N2).data?.k;
ok(k > 0.2 && k < 0.3, `escala gravada no cartão (${k})`);
ok(row(N2).w < 100 && row(T1).w < 160, `abaixo dos mínimos de antes (nota ${row(N2).w} px, título ${row(T1).w} px)`);
ok(Math.abs(+row(COL).data?.k - k) < 0.001 && Math.abs(+row(N1).data?.k - k) < 0.001 && Math.abs(+row(I1).data?.k - k) < 0.001, 'coluna e os de dentro com a mesma escala');
const f1 = await fontPx(pg, N2);
ok(Math.abs(f1 / f0 - k) < 0.05, `a letra encolheu com o cartão (${f0.toFixed(1)} → ${f1.toFixed(1)} px no ecrã)`);
ok(Math.abs(await fontPx(pg, BIG) - fBig0) < 0.1, 'o texto principal fora do grupo não mudou');
const vb = await card(pg, N2).boundingBox(); const vk = await pg.evaluate(() => new DOMMatrix(getComputedStyle(document.querySelector('.world')).transform).a);
ok(Math.abs(vb.width / vk - row(N2).w) < 3, `no ecrã o cartão tem o tamanho gravado (${(vb.width / vk).toFixed(0)} / ${row(N2).w})`);
const ib = await card(pg, I1).boundingBox(), cb = await card(pg, COL).boundingBox();
ok(ib.x > cb.x && ib.x + ib.width < cb.x + cb.width + 1 && ib.y > cb.y && ib.y + ib.height <= cb.y + cb.height + 1, 'a foto continua dentro da coluna');
await pg.screenshot({ path: `${SHOTS}/escala-1-pequeno.png` });
// desfazer
await pg.keyboard.press('Control+z'); await pg.waitForTimeout(900);
ok(Math.abs((+row(N2).data?.k || 1) - k * 1.15) < 0.01, `Ctrl+Z volta um passo (${row(N2).data?.k})`);
// aumentar muito (sem limite de 5x)
await pg.keyboard.press('Escape');
await pg.getByText('Ver tudo').click(); await pg.waitForTimeout(400);
const bt2 = await card(pg, T1).boundingBox(), bn2 = await card(pg, N2).boundingBox();
await pg.mouse.move(bt2.x - 6, bt2.y - 6); await pg.mouse.down(); await pg.mouse.move(bn2.x + bn2.width + 4, bn2.y + bn2.height + 4, { steps: 8 }); await pg.mouse.up(); await pg.waitForTimeout(300);
for (let i = 0; i < 25; i++) { await pg.click('.msel-bar [data-mact="up"]'); await pg.waitForTimeout(60); }
await pg.waitForTimeout(800);
ok(+row(T1).data?.k > 6, `cresce sem limite (escala ${row(T1).data?.k})`);
await pg.keyboard.press('Escape');
// recarregar mantém a escala
const kT = +row(T1).data.k;
await pg.reload(); await pg.waitForTimeout(3500);
ok(Math.abs(+row(T1).data.k - kT) < 0.001 && await card(pg, T1).evaluate((e) => +e.style.zoom) > 6, 'depois de recarregar a escala continua');
// zoom da vista: 1% a 500%
for (let i = 0; i < 40; i++) await pg.click('[data-z=out]');
await pg.waitForTimeout(300);
const kmin = await pg.evaluate(() => new DOMMatrix(getComputedStyle(document.querySelector('.world')).transform).a);
ok(kmin < 0.0151, `afastar chega a 1% (${(kmin * 100).toFixed(1)}%)`);
for (let i = 0; i < 80; i++) await pg.click('[data-z=in]');
await pg.waitForTimeout(300);
const kmax = await pg.evaluate(() => new DOMMatrix(getComputedStyle(document.querySelector('.world')).transform).a);
ok(kmax > 4.9 && kmax <= 5.0001, `aproximar chega a 500% (${(kmax * 100).toFixed(0)}%)`);
console.log('erros na página:', JSON.stringify(errs));
ok(!errs.length, 'sem erros');
await b.close();

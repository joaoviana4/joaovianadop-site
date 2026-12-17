// Teste: Brainstorm — vista de cartões (escrever, arrastar, mudar de secção, nova cena). Antes: Brainstorm — topo compacto com as secções e as cenas, a secção escolhida passa para a esquerda, + com Cena/Secção (dados inventados).
import { launch, UID } from './mock.mjs';
const B = 'http://localhost:4176/studio/'; const P = 'f0000000-0000-4000-8000-000000000001'; const now = new Date().toISOString();
const proj = { id: P, community_id: null, name: 'Curta de teste', client: '', kind: 'documentario', status: 'active', stage: 'pre', is_central: false, cover_path: null, accent: null, created_by: UID, created_at: now, updated_at: now, deleted_at: null, lead_ids: [], departments: [{ id: 'realizacao', name: 'Realização', color: '#E5484D' }], layouts: { stages: ['brain', 'pre'] }, modules: { list: [], removed: [] } };
const T = 'e0000001-0000-4000-8000-000000000000', SB = 'e0000002-0000-4000-8000-000000000000';
const S1 = 's1', S2 = 's2';
const col = (i, title, sec) => ({ id: `c000000${i}-0000-4000-8000-000000000000`, board_id: SB, project_id: P, kind: 'column', x: i * 340, y: 0, w: 300, h: 200, z: 1, data: { title, scene: { chars: [], order: i, section: sec } }, updated_at: now });
const db = { profiles: [{ id: UID, display_name: 'Ana Teste', role: 'admin', color: '#1E2AD4', prefs: {} }], projects: [proj], project_members: [], tasks: [], scenes: [], characters: [], shots: [], tool_folders: [], push_subscriptions: [], calendar_feeds: [], project_questions: [],
  boards: [{ id: T, project_id: P, parent_id: null, title: 'Brainstorm', kind: 'estrutura', group_id: 'realizacao', position: 0, created_at: now, updated_at: now, data: { board_id: SB, seeded: true, sections: [{ id: S1, title: 'Introdução' }, { id: S2, title: 'Ato I' }, { id: 's3', title: 'Pessoas' }] } },
    { id: SB, project_id: P, parent_id: T, title: 'Cenas', kind: 'board', position: 0, created_at: now, updated_at: now, data: { scenes_board: true } }],
  board_items: [col(0, 'EXT. CAMPO VERDE - DIA', S1), col(1, 'EXT. CAMPO VERDE - PÔR DO SOL', S1), ...[5, 6, 7, 8].map((i) => col(i, 'INT. CASA ' + i + ' - DIA', 's3'))] };
db.board_items.push({ id: 'n0000001-0000-4000-8000-000000000000', board_id: SB, project_id: P, kind: 'note', x: 0, y: 0, w: 200, h: 100, z: 1, data: { col: 'c0000000-0000-4000-8000-000000000000', ci: -3, role: 'desc', text: 'O barco chega à praia ao amanhecer.' }, updated_at: now });
const rpc = { project_boot: (a, d) => ({ project: d.projects[0], fin: null, grant: false, nScripts: 0, canEdit: true, tl: null, folders: [], boards: d.boards.map((b) => ({ id: b.id, kind: b.kind, title: b.title, position: 0, parent_id: b.parent_id, group_id: b.group_id, folder_id: null, created_at: now })) }), can_edit_project: () => true, can_create_projects: () => true };
const { b, ctx, page, errs } = await launch(db, { rpc });
await ctx.addInitScript(() => localStorage.setItem('portal-look', JSON.stringify({ theme: 'dark', accent: '#1f9a8a', bg: 'liso' })));
const pg = await page(B + `#/p/${P}/f/${T}`); await pg.setViewportSize({ width: 1440, height: 900 }); await pg.waitForTimeout(4500); await pg.mouse.move(720, 450);
const W = (ms = 500) => pg.waitForTimeout(ms);
const order = () => db.board_items.filter((x) => x.kind === 'column').sort((a, b2) => a.data.scene.order - b2.data.scene.order).map((x) => `${x.data.title.replace(/ - .*/, '')}@${x.data.scene.section}`);
await pg.click('[data-esview="cards"]'); await W(800);
console.log('1 cartões:', await pg.locator('.es-ic').count(), '| grupos:', JSON.stringify(await pg.locator('.es-ich b').allInnerTexts()), '| números:', JSON.stringify(await pg.locator('.es-ic-n').allInnerTexts()));
console.log('  descrição do 1:', await pg.locator('.es-ic').first().locator('.es-ic-d').inputValue());
await pg.screenshot({ path: '/tmp/cards-1.png' });
// escrever no cartão 2
await pg.locator('.es-ic').nth(1).locator('.es-ic-d').fill('O sol desce atrás das dunas.'); await W(1500);
const desc2 = db.board_items.find((x) => x.kind === 'note' && x.data.role === 'desc' && x.data.col === 'c0000001-0000-4000-8000-000000000000');
console.log('2 descrição gravada:', desc2?.data.text);
await pg.locator('.es-ic').nth(2).locator('.es-ic-h').fill('INT. COZINHA - NOITE'); await W(1200);
console.log('  cabeçalho gravado:', db.board_items.find((x) => x.id === 'c0000005-0000-4000-8000-000000000000').data.title);
// arrastar o 4.º para antes do 3.º (dentro de Pessoas)
const c = (k) => pg.locator('.es-ic').nth(k);
await c(3).locator('.es-ic-top').dragTo(c(2), { targetPosition: { x: 20, y: 60 } }); await W(1200);
console.log('3 ordem depois de arrastar:', JSON.stringify(order()));
// arrastar o último para o cabeçalho de Introdução (muda de secção)
await pg.locator('.es-ic').last().locator('.es-ic-top').dragTo(pg.locator('.es-ich[data-secdrop="s1"]')); await W(1200);
console.log('4 para a Introdução:', JSON.stringify(order()), '| números:', JSON.stringify(await pg.locator('.es-ic-n').allInnerTexts()));
// nova cena numa secção
await pg.locator('[data-cardsec="s2"] .es-ic-add').click(); await W(1500);
console.log('5 nova cena no Ato I:', await pg.locator('[data-cardsec="s2"] .es-ic').count(), '| foco no cabeçalho:', await pg.evaluate(() => document.activeElement?.classList.contains('es-ic-h')));
// colunas e de volta; recarregar lembra a vista
await pg.click('[data-esview="cols"]'); await W(800);
console.log('6 colunas:', await pg.locator('.es-col').count(), '| cartões:', await pg.locator('.es-ic').count());
await pg.click('[data-esview="cards"]'); await W(600); await pg.reload(); await W(4500); await pg.mouse.move(720, 450);
console.log('7 depois de recarregar:', await pg.locator('.es-ic').count(), 'cartões | seletor:', await pg.locator('[data-esview="cards"]').getAttribute('aria-pressed'));
await pg.screenshot({ path: '/tmp/cards-2.png' });
await pg.setViewportSize({ width: 390, height: 844 }); await W(600);
console.log('8 telemóvel: colunas da grelha', await pg.evaluate(() => getComputedStyle(document.querySelector('.es-icgrid')).gridTemplateColumns.split(' ').length), '| cabe:', await pg.evaluate(() => document.querySelector('.es-cards').scrollWidth <= document.querySelector('.es-cards').clientWidth + 1));
await pg.screenshot({ path: '/tmp/cards-m.png' });
console.log('erros na página:', JSON.stringify(errs)); await b.close();

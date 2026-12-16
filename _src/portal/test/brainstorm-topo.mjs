// Teste: Brainstorm — topo compacto com as secções e as cenas, a secção escolhida passa para a esquerda, + com Cena/Secção (dados inventados).
import { launch, UID } from './mock.mjs';
const B = 'http://localhost:4176/studio/'; const P = 'f0000000-0000-4000-8000-000000000001'; const now = new Date().toISOString();
const proj = { id: P, community_id: null, name: 'Curta de teste', client: '', kind: 'documentario', status: 'active', stage: 'pre', is_central: false, cover_path: null, accent: null, created_by: UID, created_at: now, updated_at: now, deleted_at: null, lead_ids: [], departments: [{ id: 'realizacao', name: 'Realização', color: '#E5484D' }], layouts: { stages: ['brain', 'pre'] }, modules: { list: [], removed: [] } };
const T = 'e0000001-0000-4000-8000-000000000000', SB = 'e0000002-0000-4000-8000-000000000000';
const S1 = 's1', S2 = 's2';
const col = (i, title, sec) => ({ id: `c000000${i}-0000-4000-8000-000000000000`, board_id: SB, project_id: P, kind: 'column', x: i * 340, y: 0, w: 300, h: 200, z: 1, data: { title, scene: { chars: [], order: i, section: sec } }, updated_at: now });
const db = { profiles: [{ id: UID, display_name: 'Ana Teste', role: 'admin', color: '#1E2AD4', prefs: {} }], projects: [proj], project_members: [], tasks: [], scenes: [], characters: [], shots: [], tool_folders: [], push_subscriptions: [], calendar_feeds: [], project_questions: [],
  boards: [{ id: T, project_id: P, parent_id: null, title: 'Brainstorm', kind: 'estrutura', group_id: 'realizacao', position: 0, created_at: now, updated_at: now, data: { board_id: SB, seeded: true, sections: [{ id: S1, title: 'Introdução' }, { id: S2, title: 'Ato I' }, { id: 's3', title: 'Pessoas' }] } },
    { id: SB, project_id: P, parent_id: T, title: 'Cenas', kind: 'board', position: 0, created_at: now, updated_at: now, data: { scenes_board: true } }],
  board_items: [col(0, 'Abertura', S1), ...[5, 6, 7, 8].map((i) => col(i, 'Pessoa ' + i, 's3'))] };
const rpc = { project_boot: (a, d) => ({ project: d.projects[0], fin: null, grant: false, nScripts: 0, canEdit: true, tl: null, folders: [], boards: d.boards.map((b) => ({ id: b.id, kind: b.kind, title: b.title, position: 0, parent_id: b.parent_id, group_id: b.group_id, folder_id: null, created_at: now })) }), can_edit_project: () => true, can_create_projects: () => true };
const { b, page, errs } = await launch(db, { rpc });
const pg = await page(B + `#/p/${P}/f/${T}`); await pg.waitForTimeout(4500);
const first = () => pg.evaluate(() => document.querySelector('.es-colsz > .es-sec .es-secname')?.value);
console.log('topo:', JSON.stringify(await pg.locator('.es-sgl').allInnerTexts()), '| cenas no topo:', await pg.locator('.es-mapc .es-sq').count(), '| à esquerda:', await first());
console.log('botões:', JSON.stringify(await pg.locator('.es-acts button, .es-acts a').allInnerTexts()), '| quadrado Nova cena:', await pg.locator('.es-newcol').count());
await pg.click('[data-secgo="s3"]'); await pg.waitForTimeout(800);
console.log('depois de clicar em Pessoas, à esquerda:', await first());
await pg.click('[data-esadd]'); await pg.waitForTimeout(300);
console.log('menu do +:', JSON.stringify(await pg.locator('.tf-pick button').allInnerTexts()));
await pg.keyboard.press('Escape');
await pg.click('[data-secgo="s2"]'); await pg.waitForTimeout(800);
const geo = await pg.evaluate(() => [...document.querySelectorAll('.es-colsz > *')].map((e) => `${e.className.split(' ')[0]}:${Math.round(e.getBoundingClientRect().left)}-${Math.round(e.getBoundingClientRect().right)}`));
console.log('com o Ato I (vazio) escolhido:', JSON.stringify(geo));
await pg.screenshot({ path: '/tmp/claude-0/-home-claude/c2fbca1d-172b-5f5f-ac6e-fec2fd59d6ca/scratchpad/t/bs.png', clip: { x: 280, y: 120, width: 1160, height: 560 } });
// fechar a secção Pessoas não pode deixar um espaço em branco
await pg.click('.es-sec[data-secdrop="s3"] [data-secfold]'); await pg.waitForTimeout(500);
console.log('Pessoas fechada, largura da secção:', await pg.evaluate(() => Math.round(document.querySelector('[data-secb="s3"]').getBoundingClientRect().width)));
await pg.click('.es-sec[data-secdrop="s3"] [data-secfold]'); await pg.waitForTimeout(500);
// zoom com Ctrl + roda: a coluna debaixo do rato fica no mesmo sítio
const c7 = pg.locator('.es-col[data-sc="c0000006-0000-4000-8000-000000000000"]'); const b0 = await c7.boundingBox();
const mx = b0.x + 40, my = b0.y + 20; const z0 = await pg.locator('.es-zpct').innerText();
await pg.mouse.move(mx, my);
for (let i = 0; i < 6; i++) { await pg.keyboard.down('Control'); await pg.mouse.wheel(0, 100); await pg.keyboard.up('Control'); await pg.waitForTimeout(80); }
await pg.waitForTimeout(300);
const b1 = await c7.boundingBox();
console.log('zoom out com o rato na Pessoa 6: canto da coluna antes', Math.round(b0.x), 'depois', Math.round(b1.x), '| zoom', z0, '→', await pg.locator('.es-zpct').innerText());
// e agora zoom in em cima de outra coluna (a Pessoa 8): deve ficar debaixo do rato
const c8 = pg.locator('.es-col[data-sc="c0000005-0000-4000-8000-000000000000"]'); const d0 = await c8.boundingBox();
const qx = d0.x + 30, qy = d0.y + 30; await pg.mouse.move(qx, qy);
for (let i = 0; i < 6; i++) { await pg.evaluate(([x, y]) => { const el = document.elementFromPoint(x, y); el.dispatchEvent(new WheelEvent('wheel', { deltaY: -100, ctrlKey: true, clientX: x, clientY: y, bubbles: true, cancelable: true })); }, [qx, qy]); await pg.waitForTimeout(80); }
await pg.waitForTimeout(300); const d1 = await c8.boundingBox();
console.log('zoom in no canto da Pessoa 5: o rato está a', Math.round((qx - d0.x) / d0.width * 100), '% da coluna antes e a', Math.round((qx - d1.x) / d1.width * 100), '% depois | zoom', await pg.locator('.es-zpct').innerText());
// com a secção grande (Pessoas) à esquerda, as outras vêm logo a seguir às suas colunas
await pg.click('[data-secgo="s3"]'); await pg.waitForTimeout(800);
const g2 = await pg.evaluate(() => { const k = [...document.querySelectorAll('.es-colsz > *')]; const out = []; for (let i = 1; i < k.length; i++) out.push(Math.round(k[i].getBoundingClientRect().left - k[i - 1].getBoundingClientRect().right)); return out; });
console.log('espaços entre blocos (px):', JSON.stringify(g2));
console.log('erros na página:', JSON.stringify(errs)); await b.close();

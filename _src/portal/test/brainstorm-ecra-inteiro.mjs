// Teste: o Brainstorm abre sempre em ecrã inteiro; Esc sai só dessa vez (dados inventados).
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
const pg = await page(B + `#/p/${P}/f/${T}`); await pg.setViewportSize({ width: 1440, height: 900 }); await pg.waitForTimeout(4500);
const fs = () => pg.evaluate(() => ({ ecraInteiro: !!document.querySelector('.es-fshost .es.fs'), corpo: document.body.classList.contains('es-fs-on'), botao: document.querySelector('[data-fs]')?.textContent.trim() }));
console.log('1 ao abrir:', JSON.stringify(await fs()));
await pg.keyboard.press('Escape'); await pg.waitForTimeout(600);
console.log('2 depois do Esc:', JSON.stringify(await fs()), '| colunas visíveis', await pg.locator('.es-col').count());
await pg.goto(B + `#/p/${P}`); await pg.waitForTimeout(2500);
console.log('3 noutra página: ecrã inteiro?', await pg.evaluate(() => !!document.querySelector('.es-fshost') || document.body.classList.contains('es-fs-on')));
await pg.goto(B + `#/p/${P}/f/${T}`); await pg.waitForTimeout(3000);
console.log('4 ao voltar a abrir:', JSON.stringify(await fs()));
await pg.click('[data-sideopen]').catch(() => {}); await pg.waitForTimeout(500);
console.log('5 páginas do projeto à mão:', await pg.locator('.es-side .side-a').count() > 0);
console.log('erros na página:', JSON.stringify(errs)); await b.close();

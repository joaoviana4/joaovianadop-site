// Teste: no Brainstorm, o topo mostra só as secções numa linha (dados inventados, Supabase falso).
import { launch, UID } from './mock.mjs';
const B = 'http://localhost:4176/studio/'; const P = 'f0000000-0000-4000-8000-000000000001'; const now = new Date().toISOString();
const proj = { id: P, community_id: null, name: 'Curta de teste', client: '', kind: 'documentario', status: 'active', stage: 'pre', is_central: false, cover_path: null, accent: null, created_by: UID, created_at: now, updated_at: now, deleted_at: null, lead_ids: [], departments: [{ id: 'realizacao', name: 'Realização', color: '#E5484D' }], layouts: { stages: ['brain', 'pre'] }, modules: { list: [], removed: [] } };
const T = 'e0000001-0000-4000-8000-000000000000', SB = 'e0000002-0000-4000-8000-000000000000';
const S1 = 's1', S2 = 's2';
const col = (i, title, sec) => ({ id: `c000000${i}-0000-4000-8000-000000000000`, board_id: SB, project_id: P, kind: 'column', x: i * 340, y: 0, w: 300, h: 200, z: 1, data: { title, scene: { chars: [], order: i, section: sec } }, updated_at: now });
const db = { profiles: [{ id: UID, display_name: 'Ana Teste', role: 'admin', color: '#1E2AD4', prefs: {} }], projects: [proj], project_members: [], tasks: [], scenes: [], characters: [], shots: [], tool_folders: [], push_subscriptions: [], calendar_feeds: [], project_questions: [],
  boards: [{ id: T, project_id: P, parent_id: null, title: 'Brainstorm', kind: 'estrutura', group_id: 'realizacao', position: 0, created_at: now, updated_at: now, data: { board_id: SB, seeded: true, sections: [{ id: S1, title: 'Introdução' }, { id: S2, title: 'Ato I' }] } },
    { id: SB, project_id: P, parent_id: T, title: 'Cenas', kind: 'board', position: 0, created_at: now, updated_at: now, data: { scenes_board: true } }],
  board_items: [col(0, 'Abertura', S1), ...[1, 2, 3, 4, 5, 6, 7, 8].map((i) => col(i, 'Pessoa ' + i, S2))] };
const rpc = { project_boot: (a, d) => ({ project: d.projects[0], fin: null, grant: false, nScripts: 0, canEdit: true, tl: null, folders: [], boards: d.boards.map((b) => ({ id: b.id, kind: b.kind, title: b.title, position: 0, parent_id: b.parent_id, group_id: b.group_id, folder_id: null, created_at: now })) }), can_edit_project: () => true, can_create_projects: () => true };
const { b, page, errs } = await launch(db, { rpc });
const pg = await page(B + `#/p/${P}/f/${T}`); await pg.waitForTimeout(4500);
console.log('topo:', JSON.stringify(await pg.locator('.es-schip').allInnerTexts()), '| quadrados antigos:', await pg.locator('.es-sq').count());
await pg.click('[data-secgo="s2"]'); await pg.waitForTimeout(800);
await pg.screenshot({ path: '/tmp/claude-0/-home-claude/c2fbca1d-172b-5f5f-ac6e-fec2fd59d6ca/scratchpad/t/bs.png', clip: { x: 280, y: 120, width: 1160, height: 330 } });
const w = await pg.evaluate(() => [...document.querySelectorAll('.es-secbi .es-col')].map((c) => Math.round(c.getBoundingClientRect().width)));
console.log('larguras das colunas (todas iguais, sem cortes):', JSON.stringify([...new Set(w)]));
const clip = await pg.evaluate(() => [...document.querySelectorAll('.es-secbi')].map((b) => b.scrollWidth - b.clientWidth));
console.log('conteúdo escondido por secção (px):', JSON.stringify(clip));
console.log('erros na página:', JSON.stringify(errs)); await b.close();

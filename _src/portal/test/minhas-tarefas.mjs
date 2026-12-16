// Teste: a visão geral mostra só as minhas tarefas (dados inventados, Supabase falso).
import { launch, UID } from './mock.mjs';
const B = 'http://localhost:4176/studio/'; const P = 'f0000000-0000-4000-8000-000000000001'; const now = new Date().toISOString();
const U2 = '22222222-2222-4222-8222-222222222222';
const proj = { id: P, community_id: null, name: 'Curta de teste', client: '', kind: 'curta', status: 'active', stage: 'pre', is_central: false, cover_path: null, accent: null, created_by: UID, created_at: now, updated_at: now, deleted_at: null, lead_ids: [], departments: [{ id: 'producao', name: 'Produção', color: '#F08A24' }], layouts: { stages: ['pre'] }, modules: { list: [], removed: [] } };
const t = (n, title, extra) => ({ id: `t000000${n}-0000-4000-8000-000000000000`, project_id: P, title, status: 'todo', department: 'producao', due: null, created_by: UID, created_at: now, assignee_ids: [], for_all: false, ...extra });
const db = { profiles: [{ id: UID, display_name: 'Ana Teste', role: 'admin', color: '#1E2AD4', prefs: {} }], projects: [proj], project_members: [], board_items: [], scenes: [], characters: [], shots: [], boards: [], tool_folders: [], push_subscriptions: [], calendar_feeds: [], project_questions: [], props: [],
  tasks: [t(1, 'Pedir licença', { assignee_ids: [UID], due: '2020-01-01' }), t(2, 'Marcar reunião', { for_all: true }), t(3, 'Tarefa de outra pessoa', { assignee_ids: [U2] }), t(4, 'Sem ninguém', {}), t(5, 'Já feita', { assignee_ids: [UID], status: 'done' })] };
const rpc = { project_boot: (a, d) => ({ project: d.projects[0], fin: null, grant: false, nScripts: 0, canEdit: true, tl: null, folders: [], boards: [] }), can_edit_project: () => true, can_create_projects: () => true };
const { b, page, errs } = await launch(db, { rpc });
const pg = await page(B + `#/p/${P}`); await pg.waitForTimeout(4000);
const w = pg.locator('[data-blk="who"]');
console.log('título:', (await w.locator('h2').innerText()).replace(/\n/g, ' '), '| ligação:', await w.locator('.row a').innerText());
console.log('tarefas:', JSON.stringify(await w.locator('.ovm-t li span:first-of-type').allInnerTexts()));
await w.screenshot({ path: '/tmp/claude-0/-home-claude/c2fbca1d-172b-5f5f-ac6e-fec2fd59d6ca/scratchpad/t/minhas.png' });
console.log('erros na página:', JSON.stringify(errs)); await b.close();

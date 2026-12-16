// Teste: arrastar ferramentas e pastas na barra para mudar a ordem (dados inventados, Supabase falso).
import { launch, UID } from './mock.mjs';

const B = 'http://localhost:4176/studio/';
const P = 'f0000000-0000-4000-8000-000000000001';
const now = new Date().toISOString();
const proj = {
  id: P, community_id: null, name: 'Curta de teste', client: '', kind: 'curta', status: 'active', stage: 'pre', is_central: false,
  cover_path: null, accent: null, created_by: UID, created_at: now, updated_at: now, deleted_at: null, lead_ids: [],
  departments: [{ id: 'realizacao', name: 'Realização', color: '#7C5CFF' }, { id: 'producao', name: 'Produção', color: '#F08A24' }],
  layouts: { stages: ['brain', 'pre'] }, modules: { list: [], removed: [] },
};
const F = 'f1000000-0000-4000-8000-000000000000';
const tool = (n, title, kind, group, folder = null) => ({ id: `b000000${n}-0000-4000-8000-000000000000`, project_id: P, parent_id: null, title, kind, group_id: group, folder_id: folder, position: n, data: {}, created_at: now, updated_at: now });
const db = {
  profiles: [{ id: UID, display_name: 'Pessoa de Teste', role: 'admin', color: '#1E2AD4', prefs: {} }],
  projects: [proj], project_members: [], board_items: [], scenes: [], characters: [], shots: [], tasks: [],
  boards: [
    tool(1, 'Alfa', 'table', 'producao'), tool(2, 'Beta', 'table', 'producao'), tool(3, 'Gama', 'table', 'producao'),
    tool(4, 'Delta', 'calendar', 'producao', F), tool(5, 'Épsilon', 'calendar', 'producao', F),
    tool(6, 'Ideias', 'board', null), tool(7, 'Reuniões', 'meetings', 'producao'), tool(8, 'Notas', 'board', 'realizacao'),
  ],
  tool_folders: [{ id: F, project_id: P, group_id: 'producao', name: 'Calendários', position: 0, created_at: now }],
  push_subscriptions: [], calendar_feeds: [],
};
const rpc = {
  project_boot: (a, d) => ({ project: d.projects[0], fin: null, grant: false, nScripts: 0, canEdit: true, tl: null, folders: d.tool_folders,
    boards: d.boards.map((b) => ({ id: b.id, kind: b.kind, title: b.title, position: b.position, parent_id: b.parent_id, group_id: b.group_id, folder_id: b.folder_id || null, created_at: now })) }),
  can_edit_project: () => true, can_create_projects: () => true,
};
const { b, page, errs } = await launch(db, { rpc });
const pg = await page(B + `#/p/${P}`);
await pg.waitForTimeout(4000);
const order = () => pg.locator('[data-pntools] .pn-group:has(.pn-gt span:text-is("Produção"))').locator('.pn-ft span, [data-stool] .side-a span').allInnerTexts();
const row = (t) => pg.locator(`[data-stool]:has(.side-a span:text-is("${t}"))`);
const fold = (t) => pg.locator(`[data-tfdrag]:has(span:text-is("${t}"))`);
const dnd = async (src, dst, frac) => { const bb = await dst.boundingBox(); await src.dragTo(dst, { targetPosition: { x: bb.width / 2, y: bb.height * frac } }); await pg.waitForTimeout(500); };
const S = '/tmp/claude-0/-home-claude/c2fbca1d-172b-5f5f-ac6e-fec2fd59d6ca/scratchpad/t/';
console.log('início          ', JSON.stringify(await order()));
await pg.screenshot({ path: S + '0.png', clip: { x: 0, y: 0, width: 320, height: 800 } });
await dnd(row('Gama'), row('Alfa'), 0.2); console.log('Gama antes Alfa ', JSON.stringify(await order()));
await dnd(fold('Calendários'), row('Beta'), 0.8); console.log('pasta após Beta ', JSON.stringify(await order()));
await dnd(row('Épsilon'), row('Delta'), 0.2); console.log('Épsilon 1.º pasta', JSON.stringify(await order()));
await dnd(row('Alfa'), fold('Calendários'), 0.7); console.log('Alfa p/ pasta   ', JSON.stringify(await order()));
await dnd(row('Delta'), row('Gama'), 0.2); console.log('Delta sai pasta ', JSON.stringify(await order()));
await pg.screenshot({ path: S + '1.png', clip: { x: 0, y: 0, width: 320, height: 800 } });

// nível de cima: ferramentas sem departamento ao lado dos departamentos
const top = () => pg.locator('[data-pntools] > .pn-group .pn-gt span, [data-pntools] > .side-row .side-a span').allInnerTexts();
const head = (t) => pg.locator(`[data-tgdrag]:has(.pn-gt span:text-is("${t}"))`);
console.log('topo, início      ', JSON.stringify(await top()));
await dnd(row('Reuniões'), head('Produção'), 0.1); console.log('Reuniões acima Prod', JSON.stringify(await top()));
await dnd(head('Realização'), head('Produção'), 0.9); console.log('Realiz. após Prod ', JSON.stringify(await top()));
await dnd(row('Ideias'), row('Reuniões'), 0.2); console.log('Ideias 1.º        ', JSON.stringify(await top()));
await dnd(row('Reuniões'), row('Gama'), 0.8); console.log('Reuniões volta Prod', JSON.stringify(await top()), JSON.stringify(await order()));
await pg.reload(); await pg.waitForTimeout(3500);
console.log('topo recarregado  ', JSON.stringify(await top()));
await pg.screenshot({ path: S + '2.png', clip: { x: 0, y: 0, width: 320, height: 900 } });
// depois de recarregar, a ordem tem de se manter (vem da "base de dados")
await pg.reload(); await pg.waitForTimeout(3500);
console.log('depois de recarregar', JSON.stringify(await order()));
console.log('bd:', JSON.stringify(db.boards.map((x) => [x.title, x.position, x.folder_id ? 'pasta' : '-'])), JSON.stringify(db.tool_folders.map((f) => [f.name, f.position])));
console.log('erros na página:', JSON.stringify(errs));
await b.close();

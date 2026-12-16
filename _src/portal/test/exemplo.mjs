// Exemplo de teste do PØRTAL Studio com dados inventados (nada toca no Supabase real, não precisa de password).
// Antes: na raiz do repositório, `sh _src/portal/build.sh` e `python3 -m http.server 4176` (noutro terminal).
// Correr: `node _src/portal/test/exemplo.mjs` (precisa do playwright instalado: `npm i -g playwright` + `npx playwright install chromium`).
// Para um teste novo: copiar este ficheiro, juntar o que for preciso a `db` (uma tabela = uma lista) e a `rpc`, e escrever os passos.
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
const tool = (n, title, kind, group, data = {}) => ({ id: `b000000${n}-0000-4000-8000-000000000000`, project_id: P, parent_id: null, title, kind, group_id: group, position: n, data, created_at: now, updated_at: '2026-01-01T10:00:00.000Z' });
const db = {
  profiles: [{ id: UID, display_name: 'Pessoa de Teste', role: 'admin', color: '#1E2AD4', prefs: {} }],
  projects: [proj], project_members: [], board_items: [], scenes: [], characters: [], shots: [],
  boards: [
    tool(1, 'Reuniões', 'meetings', 'producao', { meetings: [] }),
    tool(2, 'Disponibilidades', 'calendar', 'producao', { events: [{ id: 'e1', title: 'Ensaio', start: now.slice(0, 10), end: now.slice(0, 10), color: '#2B7FFF', notes: '' }] }),
    tool(3, 'Contactos', 'table', 'producao', { columns: [{ id: 'c1', name: 'Nome', type: 'text' }], rows: [{ id: 'r1', cells: { c1: 'Alguém' } }] }),
  ],
  tasks: [{ id: 't0000001-0000-4000-8000-000000000000', project_id: P, title: 'Pedir licença de filmagem', status: 'todo', department: 'producao', due: now.slice(0, 10), created_by: UID, created_at: now, assignee_ids: [UID], for_all: false }],
  tool_folders: [], push_subscriptions: [], calendar_feeds: [],
};
// o que as funções da base de dados devolveriam (só as que a página usa)
const rpc = {
  project_boot: (a, d) => ({ project: d.projects[0], fin: null, grant: false, nScripts: 0, canEdit: true, tl: null, folders: d.tool_folders,
    boards: d.boards.map((b) => ({ id: b.id, kind: b.kind, title: b.title, position: b.position, parent_id: b.parent_id, group_id: b.group_id, folder_id: b.folder_id || null, created_at: now })) }),
  can_edit_project: () => true, can_create_projects: () => true,
};

const { b, ctx, page, errs } = await launch(db, { rpc });
const pg = await page(B + `#/p/${P}/f/${db.boards[2].id}`); // abre a tabela "Contactos"
await pg.waitForTimeout(4000);
console.log('barra: departamentos', JSON.stringify(await pg.locator('.pn-gt span').allInnerTexts()));
console.log('tabela: linhas', await pg.locator('tbody tr').count());
await pg.screenshot({ path: '/tmp/exemplo-studio.png' });

const ph = await page(B + 'tasks/'); await ph.setViewportSize({ width: 390, height: 844 }); await ph.waitForTimeout(3500);
await ph.click('[data-view="cal"]'); await ph.waitForTimeout(1500);
console.log('telemóvel, calendário: dias', await ph.locator('.mc-d').count());
await ph.screenshot({ path: '/tmp/exemplo-tarefas.png' });

console.log('erros na página:', JSON.stringify(errs));
await b.close();

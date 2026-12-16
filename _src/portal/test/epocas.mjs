// Teste: eventos longos (épocas) aparecem no topo do calendário e não nos dias — no computador e no telemóvel (dados inventados).
import { launch, UID } from './mock.mjs';
const B = 'http://localhost:4176/studio/'; const P = 'f0000000-0000-4000-8000-000000000001'; const now = new Date().toISOString();
const d = new Date(); const ym = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`; const T = `${ym}-${String(d.getDate()).padStart(2, '0')}`;
const proj = { id: P, community_id: null, name: 'Curta de teste', client: '', kind: 'curta', status: 'active', stage: 'pre', is_central: false, cover_path: null, accent: null, created_by: UID, created_at: now, updated_at: now, deleted_at: null, lead_ids: [], departments: [{ id: 'producao', name: 'Produção', color: '#F08A24' }], layouts: { stages: ['pre'] }, modules: { list: [], removed: [] } };
const CAL = 'c0000001-0000-4000-8000-000000000000';
const add = (s, n) => { const x = new Date(s + 'T12:00:00'); x.setDate(x.getDate() + n); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`; };
const db = { profiles: [{ id: UID, display_name: 'Ana Teste', role: 'admin', color: '#1E2AD4', prefs: {} }], projects: [proj], project_members: [], tasks: [], project_questions: [], push_subscriptions: [], calendar_feeds: [], board_items: [], scenes: [], characters: [], shots: [], tool_folders: [],
  boards: [{ id: CAL, project_id: P, parent_id: null, title: 'Eventos', kind: 'calendar', group_id: 'producao', folder_id: null, position: 0, created_at: now, updated_at: now, data: { events: [
    { id: 'e1', title: 'Época longa', start: add(T, -40), end: add(T, 60), color: '#2B7FFF' },
    { id: 'e2', title: 'Festa pontual', start: T, end: add(T, 2), color: '#E05FA8' },
    { id: 'e3', title: 'Marcada à mão', start: T, end: T, color: '#2FB67C', epoca: true } ] } }] };
const rpc = { project_boot: (a, dd) => ({ project: dd.projects[0], fin: null, grant: false, nScripts: 0, canEdit: true, tl: null, folders: [], boards: dd.boards.map((b) => ({ id: b.id, kind: b.kind, title: b.title, position: 0, parent_id: null, group_id: b.group_id, folder_id: null, created_at: now })) }), can_edit_project: () => true, can_create_projects: () => true };
const S = '/tmp/claude-0/-home-claude/c2fbca1d-172b-5f5f-ac6e-fec2fd59d6ca/scratchpad/t/';
const { b, page, errs } = await launch(db, { rpc });
const pg = await page(B + `#/p/${P}/f/${CAL}`); await pg.waitForTimeout(3500);
console.log('computador, topo:', JSON.stringify(await pg.locator('.cal-ep-i b').allInnerTexts()), '| nos dias:', JSON.stringify(await pg.locator('.cal-bar, .cal-chip').allInnerTexts()));
await pg.screenshot({ path: S + 'ep-pc.png', clip: { x: 280, y: 130, width: 1160, height: 420 } });
const ph = await page(B + 'tasks/'); await ph.setViewportSize({ width: 390, height: 844 }); await ph.waitForTimeout(3000);
await ph.click('[data-view="cal"]'); await ph.waitForTimeout(1500);
console.log('telemóvel, topo do dia:', JSON.stringify(await ph.locator('.mc-ep-i b').allInnerTexts()), '| no dia:', JSON.stringify(await ph.locator('.mc-day .mc-it-t').allInnerTexts()));
await ph.screenshot({ path: S + 'ep-tel.png' });
console.log('erros na página:', JSON.stringify(errs)); await b.close();

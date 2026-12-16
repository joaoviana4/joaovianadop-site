// Teste: Equipa e disponibilidades + quem está disponível ao juntar um evento num calendário (dados inventados, Supabase falso).
import { launch, UID } from './mock.mjs';

const B = 'http://localhost:4176/studio/';
const P = 'f0000000-0000-4000-8000-000000000001';
const U2 = '22222222-2222-4222-8222-222222222222', U3 = '33333333-3333-4333-8333-333333333333';
const now = new Date().toISOString();
const proj = {
  id: P, community_id: null, name: 'Curta de teste', client: '', kind: 'curta', status: 'active', stage: 'pre', is_central: false,
  cover_path: null, accent: null, created_by: UID, created_at: now, updated_at: now, deleted_at: null, lead_ids: [],
  departments: [{ id: 'producao', name: 'Produção', color: '#F08A24' }], layouts: { stages: ['pre'] }, modules: { list: [], removed: [] },
};
const CAL = 'b0000001-0000-4000-8000-000000000000';
const db = {
  profiles: [{ id: UID, display_name: 'Ana Teste', role: 'admin', color: '#1E2AD4', prefs: {} }, { id: U2, display_name: 'Bruno Exemplo', role: 'member', color: '#1E2AD4', prefs: {} }, { id: U3, display_name: 'Carla Fictícia', role: 'member', color: '#1E2AD4', prefs: {} }],
  projects: [proj], project_members: [UID, U2, U3].map((u) => ({ project_id: P, user_id: u, depts: ['producao'], job: 'Teste', can_edit: true, is_admin: false })),
  // o mock não junta tabelas: as pessoas vão já dentro de cada membro (como o embed do PostgREST)
  project_crew: [], invites: [], board_items: [], scenes: [], characters: [], shots: [], tasks: [],
  boards: [{ id: CAL, project_id: P, parent_id: null, title: 'Eventos', kind: 'calendar', group_id: 'producao', folder_id: null, position: 0, data: { events: [] }, created_at: now, updated_at: now }],
  tool_folders: [], push_subscriptions: [], calendar_feeds: [],
};
db.project_members.forEach((m) => { m.profiles = db.profiles.find((x) => x.id === m.user_id); });
const rpc = {
  project_boot: (a, d) => ({ project: d.projects[0], fin: null, grant: false, nScripts: 0, canEdit: true, tl: null, folders: d.tool_folders,
    boards: d.boards.map((b) => ({ id: b.id, kind: b.kind, title: b.title, position: b.position, parent_id: b.parent_id, group_id: b.group_id, folder_id: b.folder_id || null, created_at: now })) }),
  can_edit_project: () => true, can_create_projects: () => true,
};
const S = '/tmp/claude-0/-home-claude/c2fbca1d-172b-5f5f-ac6e-fec2fd59d6ca/scratchpad/t/';
const { b, page, errs } = await launch(db, { rpc });
const pg = await page(B + `#/p/${P}/equipa`);
await pg.waitForTimeout(3500);
console.log('título:', await pg.locator('h1').first().innerText(), '| barra:', JSON.stringify(await pg.locator('.proj-nav .side-a span').allInnerTexts()));
await pg.click('[data-eqtab="disponibilidades"]'); await pg.waitForTimeout(2500);
console.log('ferramenta criada:', db.boards.filter((x) => x.kind === 'avail').length, '| pessoas:', JSON.stringify(await pg.locator('.avw-pp').allInnerTexts()));
// a Carla marca-se indisponível do dia 10 ao 12 do mês seguinte
const d = new Date(); d.setMonth(d.getMonth() + 1);
const ym = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
await pg.click('[data-mv="1"]'); await pg.waitForTimeout(300);
await pg.click('[data-new]'); await pg.waitForTimeout(400);
await pg.selectOption('#ca-w', U3); await pg.fill('#ca-s', `${ym}-10`); await pg.fill('#ca-e', `${ym}-12`); await pg.fill('#ca-t', 'Viagem');
await pg.click('#modal button.primary'); await pg.waitForTimeout(1500);
// e o Bruno só parte do dia a 11
await pg.click('[data-new]'); await pg.waitForTimeout(400);
await pg.selectOption('#ca-w', U2); await pg.fill('#ca-s', `${ym}-11`); await pg.fill('#ca-e', `${ym}-11`); await pg.check('input[name=state][value=part]'); await pg.fill('#ca-t', 'Só de manhã');
await pg.click('#modal button.primary'); await pg.waitForTimeout(1500);
console.log('barras:', JSON.stringify(await pg.locator('.cal-bar, .cal-chip').allInnerTexts()));
console.log('gravado:', JSON.stringify(db.boards.find((x) => x.kind === 'avail').data.events.map((e) => [e.who, e.state, e.title, e.start, e.end])));
await pg.screenshot({ path: S + 'disp.png' });
// num calendário normal, juntar um evento no dia 11
await pg.goto(B + `#/p/${P}/f/${CAL}`); await pg.waitForTimeout(3500);
await pg.click('[data-new]'); await pg.waitForTimeout(500);
await pg.fill('#ce-t', 'Carnaval'); await pg.fill('#ce-s', `${ym}-11`); await pg.locator('#ce-s').dispatchEvent('change'); await pg.waitForTimeout(300);
console.log('quem está disponível:', (await pg.locator('[data-avwho]').innerText()).replace(/\n+/g, ' | '));
await pg.screenshot({ path: S + 'evento.png' });
await pg.fill('#ce-s', `${ym}-20`); await pg.locator('#ce-s').dispatchEvent('change'); await pg.waitForTimeout(300);
console.log('dia 20:', (await pg.locator('[data-avwho] .avw-sum').innerText()));
console.log('erros na página:', JSON.stringify(errs));
await b.close();

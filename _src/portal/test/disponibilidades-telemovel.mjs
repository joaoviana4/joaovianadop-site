// Teste: disponibilidades na app de tarefas do telemóvel (dados inventados, Supabase falso).
import { launch, UID } from './mock.mjs';
const B = 'http://localhost:4176/studio/'; const P = 'f0000000-0000-4000-8000-000000000001'; const now = new Date().toISOString();
const U2 = '22222222-2222-4222-8222-222222222222';
const today = new Date(); const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const T = ymd(today);
const proj = { id: P, community_id: null, name: 'Curta de teste', client: '', kind: 'curta', status: 'active', stage: 'pre', is_central: false, cover_path: null, accent: null, created_by: UID, created_at: now, updated_at: now, deleted_at: null, departments: [], layouts: {}, modules: {} };
const db = {
  profiles: [{ id: UID, display_name: 'Ana Teste', role: 'admin', color: '#1E2AD4', prefs: {} }, { id: U2, display_name: 'Bruno Exemplo', role: 'member', color: '#1E2AD4', prefs: {} }],
  projects: [proj], project_members: [{ project_id: P, user_id: UID }, { project_id: P, user_id: U2 }], tasks: [], project_questions: [], push_subscriptions: [], calendar_feeds: [],
  boards: [
    { id: 'c0000001-0000-4000-8000-000000000000', project_id: P, title: 'Eventos', kind: 'calendar', position: 0, data: { events: [] }, created_at: now, updated_at: now },
    { id: 'a0000001-0000-4000-8000-000000000000', project_id: P, title: 'Disponibilidades da equipa', kind: 'avail', position: 9999, data: { events: [{ id: 'x1', who: [U2], state: 'out', title: 'Viagem', start: T, end: T }] }, created_at: now, updated_at: now },
  ],
};
const rpc = { can_edit_project: () => true, can_create_projects: () => true };
const { b, page, errs } = await launch(db, { rpc });
const pg = await page(B + 'tasks/'); await pg.setViewportSize({ width: 390, height: 844 }); await pg.waitForTimeout(3500);
await pg.click('[data-view="cal"]'); await pg.waitForTimeout(2000);
console.log('botões:', JSON.stringify(await pg.locator('.mc-chip.src').allInnerTexts()), '| rápidos:', JSON.stringify(await pg.locator('.mc-q').allInnerTexts()));
await pg.click('.mc-chip.src:has-text("Disponibilidades")'); await pg.waitForTimeout(400);
console.log('hoje:', JSON.stringify(await pg.locator('.mc-day .mc-it-t').allInnerTexts()));
await pg.click('[data-madd="event"]'); await pg.waitForTimeout(600);
console.log('evento, quem está disponível:', (await pg.locator('[data-mfree]').innerText()).replace(/\n+/g, ' | '));
await pg.screenshot({ path: '/tmp/claude-0/-home-claude/c2fbca1d-172b-5f5f-ac6e-fec2fd59d6ca/scratchpad/t/tel-evento.png' });
await pg.click('[data-x]'); await pg.waitForTimeout(400);
await pg.click('[data-madd="avail"]'); await pg.waitForTimeout(600);
await pg.click('[data-ast="part"]'); await pg.fill('[data-at]', 'Só de manhã'); await pg.click('[data-asave]'); await pg.waitForTimeout(1200);
console.log('gravado:', JSON.stringify(db.boards[1].data.events.map((e) => [e.who[0] === UID ? 'eu' : 'outro', e.state, e.title])));
console.log('hoje depois:', JSON.stringify(await pg.locator('.mc-day .mc-it-t').allInnerTexts()));
await pg.screenshot({ path: '/tmp/claude-0/-home-claude/c2fbca1d-172b-5f5f-ac6e-fec2fd59d6ca/scratchpad/t/tel-dia.png' });
console.log('erros na página:', JSON.stringify(errs)); await b.close();

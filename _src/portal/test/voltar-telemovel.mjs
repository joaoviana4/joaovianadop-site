// Teste: o "voltar" do telemóvel fecha a janela aberta e volta ao separador anterior, em vez de sair da app (dados inventados).
import { launch, UID } from './mock.mjs';
const B = 'http://localhost:4176/studio/'; const P = 'f0000000-0000-4000-8000-000000000001'; const now = new Date().toISOString();
const proj = { id: P, community_id: null, name: 'Curta de teste', client: '', kind: 'curta', status: 'active', stage: 'pre', is_central: false, cover_path: null, accent: null, created_by: UID, created_at: now, updated_at: now, deleted_at: null, departments: [], layouts: {}, modules: {} };
const db = { profiles: [{ id: UID, display_name: 'Ana Teste', role: 'admin', color: '#1E2AD4', prefs: {} }], projects: [proj], project_members: [], tasks: [], project_questions: [], push_subscriptions: [], calendar_feeds: [],
  boards: [{ id: 'c0000001-0000-4000-8000-000000000000', project_id: P, title: 'Eventos', kind: 'calendar', position: 0, data: { events: [] }, created_at: now, updated_at: now }] };
const { b, ctx, page, errs } = await launch(db, { rpc: { can_edit_project: () => true, can_create_projects: () => true } });
// como num telemóvel (ecrã tátil)
await ctx.addInitScript(() => { const mm = window.matchMedia.bind(window); window.matchMedia = (q) => (q === '(pointer: coarse)' ? { matches: true, media: q, addEventListener() {}, removeEventListener() {} } : mm(q)); });
const start = 'about:blank';
const pg = await page(start); await pg.goto(B + 'tasks/'); await pg.setViewportSize({ width: 390, height: 844 }); await pg.waitForTimeout(3500);
const where = async () => ({ url: pg.url().replace(B, ''), view: await pg.evaluate(() => document.querySelector('[data-view][aria-selected="true"]')?.dataset.view), panel: await pg.locator('.sp-over').count() });
await pg.click('[data-view="cal"]'); await pg.waitForTimeout(1500);
await pg.click('[data-madd="event"]'); await pg.waitForTimeout(600);
console.log('painel aberto:', JSON.stringify(await where()));
await pg.goBack().catch(() => {}); await pg.waitForTimeout(600);
console.log('1.º voltar (fecha o painel):', JSON.stringify(await where()));
await pg.click('[data-madd="event"]'); await pg.waitForTimeout(600); await pg.click('[data-x]'); await pg.waitForTimeout(700);
console.log('fechar no X:', JSON.stringify(await where()));
await pg.goBack().catch(() => {}); await pg.waitForTimeout(800);
console.log('2.º voltar (separador anterior):', JSON.stringify(await where()));
console.log('erros na página:', JSON.stringify(errs)); await b.close();

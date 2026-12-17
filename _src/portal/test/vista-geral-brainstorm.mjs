// Vista geral do Brainstorm: Questões a resolver e Quem está com o quê em Resumo/Lista (dados inventados)
import { launch, UID } from './mock.mjs';
const B = 'http://localhost:4176/studio/'; const P = 'f0000000-0000-4000-8000-000000000001'; const now = new Date().toISOString();
const proj = { id: P, community_id: null, name: 'Doc de teste', client: '', kind: 'documentario', status: 'active', stage: 'brain', is_central: false, cover_path: null, accent: null, created_by: UID, created_at: now, updated_at: now, deleted_at: null, lead_ids: [],
  departments: [{ id: 'realizacao', name: 'Realização', color: '#7C5CFF' }, { id: 'producao', name: 'Produção', color: '#F08A24' }], layouts: { stages: ['brain', 'pre'], phases: {} }, modules: { list: [], removed: [] } };
const K = 'k0000001-0000-4000-8000-000000000000';
const cols = [['u', 'Urgente', '#E5484D'], ['p', 'Personagem', '#9B6CFF'], ['o', 'Orçamento', '#2FB67C'], ['e', 'Estrutura', '#2B7FFF'], ['l', 'Logística', '#E3B341']].map(([id, title, color]) => ({ id, title, color }));
proj.layouts.phases[`tool:${K}`] = ['brain'];
const ppl = [['22222222-2222-4222-8222-000000000001', 'Rita Teste'], ['22222222-2222-4222-8222-000000000002', 'Rui Exemplo']];
const db = { profiles: [{ id: UID, display_name: 'Ana Teste', role: 'admin', color: '#1E2AD4', prefs: {} }, ...ppl.map(([id, n]) => ({ id, display_name: n, color: '#8a7f6a', role: 'member', prefs: {} }))],
  projects: [proj], project_members: ppl.map(([id, n]) => ({ project_id: P, user_id: id, profiles: { id, display_name: n, color: '#8a7f6a', role: 'member' } })), board_items: [], scenes: [], characters: [], shots: [], tool_folders: [],
  boards: [{ id: K, project_id: P, parent_id: null, title: 'Questões a resolver', kind: 'topics', group_id: 'realizacao', position: 0, created_at: now, updated_at: now, data: { cols } }], tasks: [] };
let n = 0; const q = (col, title, who = [], forAll = false) => db.tasks.push({ id: `t${String(++n).padStart(7, '0')}-0000-4000-8000-000000000000`, project_id: P, title, status: 'todo', entity_type: 'topic', entity_id: col, assignee_ids: who, assignee_id: who[0] || null, for_all: forAll, created_at: now });
q('u', 'Licença da câmara municipal', [ppl[0][0]]); q('u', 'Seguro do barco'); q('u', 'Data da primeira rodagem', [UID]);
q('p', 'Quem é o pescador mais velho?'); q('p', 'A neta entra?'); q('p', 'Voz off ou não', [ppl[1][0]]); q('p', 'Fotografias de família');
q('o', 'Aluguer de lentes', [ppl[0][0]]); q('o', 'Combustível'); q('o', 'Alimentação da equipa', [], true);
const rpc = { project_boot: (a, d) => ({ project: d.projects[0], fin: null, grant: false, nScripts: 0, canEdit: true, tl: null, folders: [], boards: d.boards.map((b) => ({ id: b.id, kind: b.kind, title: b.title, position: 0, parent_id: null, group_id: b.group_id, created_at: now })) }) };
const { b, ctx, page, errs } = await launch(db, { rpc });
const pg = await page(B + `#/p/${P}`); await pg.setViewportSize({ width: 1440, height: 900 }); await pg.waitForTimeout(4500);
const bt = pg.locator('.ov-bt'), who = pg.locator('.ov-who');
console.log('1 modo:', await bt.getAttribute('data-mode'), '| temas:', JSON.stringify(await bt.locator('.ov-v-sum .ov-chip').allInnerTexts()));
console.log('  altura do bloco das questões:', Math.round((await bt.boundingBox()).height), 'px');
console.log('  pessoas:', JSON.stringify(await who.locator('.ov-v-sum .ov-chip').allInnerTexts()));
await pg.screenshot({ path: '/tmp/ov-1.png', fullPage: true });
await bt.locator('[data-ovopen="bt:p"]').click(); await pg.waitForTimeout(300);
console.log('2 aberto Personagem:', JSON.stringify(await bt.locator('[data-ovpanel="bt:p"] .bt-t').allInnerTexts()), '| aria', await bt.locator('[data-ovopen="bt:p"]').getAttribute('aria-expanded'));
await who.locator('[data-ovopen="who:_"]').click(); await pg.waitForTimeout(300);
console.log('  sem pessoa:', JSON.stringify(await who.locator('[data-ovpanel="who:_"] .ovp-t span').allInnerTexts()));
await pg.screenshot({ path: '/tmp/ov-2.png', fullPage: true });
await bt.locator('[data-ovmode="bt:list"]').click(); await pg.waitForTimeout(300);
console.log('3 lista: grupos visíveis', await bt.locator('.ov-v-list .bt-g:visible').count(), '| altura', Math.round((await bt.boundingBox()).height), 'px');
await pg.reload(); await pg.waitForTimeout(4500);
console.log('4 depois de recarregar: questões', await pg.locator('.ov-bt').getAttribute('data-mode'), '| pessoas', await pg.locator('.ov-who').getAttribute('data-mode'));
console.log('errs', JSON.stringify(errs)); await b.close();

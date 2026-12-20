// Teste: realçar (marcador) texto de uma nota no board — selecionar, escolher a cor, fica gravado e aparece depois de recarregar;
// sem seleção avisa. Dados inventados.
import { launch, UID } from './mock.mjs';
const B = 'http://localhost:4176/studio/', SHOTS = process.env.SHOTS || '/tmp';
const P = 'f0000000-0000-4000-8000-000000000001', BID = 'b0000000-0000-4000-8000-0000000000d1', now = new Date().toISOString();
const N = '00000000-0000-4000-8000-000000000401';
const items = [{ id: N, board_id: BID, project_id: P, kind: 'note', x: 0, y: 0, w: 360, h: 180, z: 1, data: { text: 'A personagem gosta de gatos e de desenhar ao fim de semana.' } }];
const proj = { id: P, community_id: null, name: 'Curta de teste', kind: 'documentario', status: 'active', stage: 'pre', is_central: false, departments: [], created_by: UID, created_at: now, updated_at: now, layouts: { stages: ['brain', 'pre'] }, modules: { list: [], removed: [] } };
const db = { profiles: [{ id: UID, display_name: 'Ana Teste', role: 'admin', color: '#1E2AD4', prefs: {} }], projects: [proj], project_members: [], tasks: [], scenes: [], tool_folders: [], push_subscriptions: [], calendar_feeds: [],
  boards: [{ id: BID, project_id: P, kind: 'board', title: 'Realce', data: {}, position: 0, parent_id: null, group_id: null, created_at: now }], board_items: items };
const rpc = { project_boot: (a, d) => ({ project: d.projects[0], fin: null, grant: false, nScripts: 0, canEdit: true, tl: null, folders: [], boards: d.boards.map((b) => ({ id: b.id, kind: b.kind, title: b.title, position: 0, parent_id: null, group_id: null, folder_id: null, created_at: now })) }), can_edit_project: () => true };
const { b, page, errs } = await launch(db, { rpc });
const ok = (c, m) => { console.log((c ? '✓ ' : '✗ ') + m); if (!c) process.exitCode = 1; };
const row = () => db.board_items.find((x) => x.id === N);
const pg = await page(B + `#/p/${P}/b/${BID}`); await pg.waitForTimeout(3500);
const card = pg.locator(`.card[data-id="${N}"]`);
await card.click(); await pg.waitForTimeout(200);
ok(await pg.locator('[data-hlbtn]').isVisible(), 'botão Realçar na barra de texto');
// sem seleção: aviso
await pg.click('[data-hlbtn]'); await pg.click('[data-hl="rgba(255, 214, 10, 0.45)"]'); await pg.waitForTimeout(200);
ok(/seleciona o texto/i.test(await pg.locator('body').innerText()), 'sem texto selecionado avisa');
// entrar e selecionar "gatos"
await card.dblclick(); await pg.waitForTimeout(300);
await pg.evaluate(() => { const t = document.querySelector('.note-txt'); const tn = t.firstChild; const i = tn.textContent.indexOf('gatos'); const r = document.createRange(); r.setStart(tn, i); r.setEnd(tn, i + 5); const s = getSelection(); s.removeAllRanges(); s.addRange(r); });
await pg.click('[data-hlbtn]'); await pg.click('[data-hl="rgba(52, 199, 89, 0.38)"]'); await pg.waitForTimeout(200);
await pg.mouse.click(700, 600); await pg.waitForTimeout(900);
ok(/background-color/.test(row().data.html || '') && /gatos/.test(row().data.html), `gravado com realce (${(row().data.html || '').slice(0, 120)})`);
await pg.screenshot({ path: `${SHOTS}/realce-1.png` });
await pg.reload(); await pg.waitForTimeout(3500);
const bg = await pg.evaluate(() => { const s = [...document.querySelectorAll('.note-txt span')].find((x) => x.textContent === 'gatos'); return s && getComputedStyle(s).backgroundColor; });
ok(!!bg && bg !== 'rgba(0, 0, 0, 0)', `depois de recarregar o realce aparece (${bg})`);
console.log('erros:', JSON.stringify(errs)); ok(!errs.length, 'sem erros');
await b.close();

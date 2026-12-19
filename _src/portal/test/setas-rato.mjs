// Teste: setas que não ficam agarradas ao rato — no modo Seta, clicar no vazio sai do modo; a seta de pré-visualização some
// quando o rato sai do board; largar o botão fora da janela acaba o arrasto (curvar uma seta ou mexer um cartão). Dados inventados.
import { launch, UID } from './mock.mjs';
const B = 'http://localhost:4176/studio/', SHOTS = process.env.SHOTS || '/tmp';
const P = 'f0000000-0000-4000-8000-000000000001', BID = 'b0000000-0000-4000-8000-0000000000a1', now = new Date().toISOString();
const id = (n) => `00000000-0000-4000-8000-0000000002${String(n).padStart(2, '0')}`;
const items = [
  { id: id(0), board_id: BID, project_id: P, kind: 'title', x: 300, y: 260, w: 260, h: 70, z: 1, data: { text: 'Centro' } },
  { id: id(1), board_id: BID, project_id: P, kind: 'note', x: -120, y: 60, w: 220, h: 120, z: 2, data: { text: 'Ramo A' } },
  { id: id(2), board_id: BID, project_id: P, kind: 'note', x: 760, y: 60, w: 220, h: 120, z: 3, data: { text: 'Ramo B' } },
  { id: id(3), board_id: BID, project_id: P, kind: 'note', x: 320, y: 520, w: 220, h: 120, z: 4, data: { text: 'Ramo C' } },
];
const proj = { id: P, community_id: null, name: 'Curta de teste', kind: 'documentario', status: 'active', stage: 'pre', is_central: false, departments: [], created_by: UID, created_at: now, updated_at: now, layouts: { stages: ['brain', 'pre'] }, modules: { list: [], removed: [] } };
const db = { profiles: [{ id: UID, display_name: 'Ana Teste', role: 'admin', color: '#1E2AD4', prefs: {} }], projects: [proj], project_members: [], tasks: [], scenes: [], tool_folders: [], push_subscriptions: [], calendar_feeds: [],
  boards: [{ id: BID, project_id: P, kind: 'board', title: 'Ideias soltas', data: {}, position: 0, parent_id: null, group_id: null, created_at: now }], board_items: items };
const rpc = { project_boot: (a, d) => ({ project: d.projects[0], fin: null, grant: false, nScripts: 0, canEdit: true, tl: null, folders: [], boards: d.boards.map((b) => ({ id: b.id, kind: b.kind, title: b.title, position: 0, parent_id: null, group_id: null, folder_id: null, created_at: now })) }), can_edit_project: () => true, can_create_projects: () => true };
const { b, page, errs } = await launch(db, { rpc });
const ok = (c, m) => { console.log((c ? '✓ ' : '✗ ') + m); if (!c) process.exitCode = 1; };
const arrows = () => db.board_items.filter((r) => r.kind === 'arrow');
const card = (pg, n) => pg.locator(`.card[data-id="${id(n)}"]`);

const pg = await page(B + `#/p/${P}/b/${BID}`); await pg.waitForTimeout(3500);
await pg.click('[data-z=fit]'); await pg.waitForTimeout(400);
const ctr = async (n) => { const b2 = await card(pg, n).boundingBox(); return [b2.x + b2.width / 2, b2.y + b2.height / 2]; };
const path = async () => pg.evaluate(() => [...document.querySelectorAll('g.bln[data-blink] .bln-l')].map((p) => p.getAttribute('d')).join(' | '));
const lost = (x, y) => pg.evaluate(([cx, cy]) => window.dispatchEvent(new PointerEvent('pointermove', { pointerType: 'mouse', pointerId: 1, buttons: 0, clientX: cx, clientY: cy, bubbles: true })), [x, y]);
const empty = await pg.evaluate(() => { const s = document.querySelector('.stage').getBoundingClientRect(); for (let y = s.top + 120; y < s.bottom - 140; y += 20) for (let x = s.left + 280; x < s.right - 280; x += 20) { const el = document.elementFromPoint(x, y); if (el && el.classList.contains('stage')) return [x, y]; } return null; });
// 1. modo Seta: origem escolhida, clicar no vazio sai do modo (a seta deixa de seguir o rato)
await pg.click('[data-blnk]'); let [x, y] = await ctr(0); await pg.mouse.click(x, y);
await pg.mouse.move(empty[0], empty[1], { steps: 5 }); await pg.waitForTimeout(150);
ok(await pg.locator('.bln-pre').count() === 1, 'com a origem escolhida, a seta segue o rato');
await pg.mouse.click(empty[0], empty[1]); await pg.waitForTimeout(250);
ok(await pg.locator('.bln-hint').count() === 0 && await pg.locator('.bln-pre').count() === 0, 'clicar no vazio sai do modo Seta e a seta solta-se do rato');
// arrastar no vazio no modo Seta continua a mexer a vista (não sai)
await pg.click('[data-blnk]'); [x, y] = await ctr(0); await pg.mouse.click(x, y);
const t0 = await pg.evaluate(() => document.querySelector('.world').style.transform);
await pg.mouse.move(empty[0], empty[1]); await pg.mouse.down(); await pg.mouse.move(empty[0] + 80, empty[1] + 40, { steps: 6 }); await pg.mouse.up(); await pg.waitForTimeout(200);
ok(await pg.locator('.bln-hint').count() === 1 && t0 !== await pg.evaluate(() => document.querySelector('.world').style.transform), 'arrastar no vazio no modo Seta mexe a vista e continua no modo');
// 2. o rato sai do board: a pré-visualização some
await pg.mouse.move(empty[0], empty[1], { steps: 3 }); await pg.waitForTimeout(100);
const tb = await pg.locator('[data-blnk]').boundingBox(); await pg.mouse.move(tb.x + tb.width / 2, tb.y + tb.height / 2, { steps: 6 }); await pg.waitForTimeout(200);
ok(await pg.locator('.bln-pre').count() === 0, 'rato fora do board: a seta de pré-visualização some');
[x, y] = await ctr(3); await pg.mouse.move(x, y, { steps: 5 }); await pg.mouse.click(x, y); await pg.waitForTimeout(500);
ok(arrows().length === 1 && await pg.locator('.bln-hint').count() === 0, 'e continua a dar para acabar a seta no destino');
// 3. curvar e largar o botão fora da janela: o arrasto acaba (não fica agarrado ao rato)
const mid = await pg.evaluate(() => { const p = document.querySelector('g.bln[data-blink] .bln-hit'); const L = p.getTotalLength(); const pt = p.getPointAtLength(L / 2); const m = p.getScreenCTM(); return [pt.x * m.a + m.e, pt.y * m.d + m.f]; });
await pg.mouse.click(mid[0], mid[1]); await pg.waitForTimeout(250);
const hb = await pg.locator('.bln-h').boundingBox();
await pg.mouse.move(hb.x + hb.width / 2, hb.y + hb.height / 2); await pg.mouse.down(); await pg.mouse.move(hb.x + 140, hb.y, { steps: 8 });
await lost(hb.x + 140, hb.y); await pg.waitForTimeout(300);
const pA = await path();
ok(await pg.locator('g.bln.bending').count() === 0 && Math.abs(arrows()[0]?.data?.bend || 0) > 40, `largado fora da janela: deixa de curvar e grava a curva (${arrows()[0]?.data?.bend})`);
await pg.mouse.move(hb.x - 200, hb.y + 200, { steps: 8 }); await pg.waitForTimeout(200);
ok(pA === await path(), 'depois disso, mexer o rato já não mexe a seta');
await pg.mouse.up();
// 4. o mesmo a arrastar um cartão
[x, y] = await ctr(2); const before = { x: db.board_items.find((r) => r.id === id(2)).x };
await pg.mouse.move(x, y); await pg.mouse.down(); await pg.mouse.move(x + 90, y + 30, { steps: 6 }); await lost(x + 90, y + 30); await pg.waitForTimeout(500);
const after1 = db.board_items.find((r) => r.id === id(2)).x;
await pg.mouse.move(x - 300, y + 200, { steps: 6 }); await pg.waitForTimeout(400); await pg.mouse.up(); await pg.waitForTimeout(400);
ok(after1 !== before.x && db.board_items.find((r) => r.id === id(2)).x === after1, `cartão largado fora da janela: fica onde ficou (${before.x} → ${after1})`);
ok(!errs.length, `sem erros: ${errs.slice(0, 3).join(' | ')}`);
await b.close();

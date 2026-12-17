// Teste: Brainstorm — zoom nos cartões (Ctrl + roda, Ctrl +/−/0; cada vista tem o seu zoom; a página não faz zoom). Antes: Brainstorm — topo compacto com as secções e as cenas, a secção escolhida passa para a esquerda, + com Cena/Secção (dados inventados).
import { launch, UID } from './mock.mjs';
const B = 'http://localhost:4176/studio/'; const P = 'f0000000-0000-4000-8000-000000000001'; const now = new Date().toISOString();
const proj = { id: P, community_id: null, name: 'Curta de teste', client: '', kind: 'documentario', status: 'active', stage: 'pre', is_central: false, cover_path: null, accent: null, created_by: UID, created_at: now, updated_at: now, deleted_at: null, lead_ids: [], departments: [{ id: 'realizacao', name: 'Realização', color: '#E5484D' }], layouts: { stages: ['brain', 'pre'] }, modules: { list: [], removed: [] } };
const T = 'e0000001-0000-4000-8000-000000000000', SB = 'e0000002-0000-4000-8000-000000000000';
const S1 = 's1', S2 = 's2';
const col = (i, title, sec) => ({ id: `c000000${i}-0000-4000-8000-000000000000`, board_id: SB, project_id: P, kind: 'column', x: i * 340, y: 0, w: 300, h: 200, z: 1, data: { title, scene: { chars: [], order: i, section: sec } }, updated_at: now });
const db = { profiles: [{ id: UID, display_name: 'Ana Teste', role: 'admin', color: '#1E2AD4', prefs: {} }], projects: [proj], project_members: [], tasks: [], scenes: [], characters: [], shots: [], tool_folders: [], push_subscriptions: [], calendar_feeds: [], project_questions: [],
  boards: [{ id: T, project_id: P, parent_id: null, title: 'Brainstorm', kind: 'estrutura', group_id: 'realizacao', position: 0, created_at: now, updated_at: now, data: { board_id: SB, seeded: true, sections: [{ id: S1, title: 'Introdução' }, { id: S2, title: 'Ato I' }, { id: 's3', title: 'Pessoas' }] } },
    { id: SB, project_id: P, parent_id: T, title: 'Cenas', kind: 'board', position: 0, created_at: now, updated_at: now, data: { scenes_board: true } }],
  board_items: [col(0, 'EXT. CAMPO VERDE - DIA', S1), col(1, 'EXT. CAMPO VERDE - PÔR DO SOL', S1), ...[5, 6, 7, 8].map((i) => col(i, 'INT. CASA ' + i + ' - DIA', 's3'))] };
db.board_items.push({ id: 'n0000001-0000-4000-8000-000000000000', board_id: SB, project_id: P, kind: 'note', x: 0, y: 0, w: 200, h: 100, z: 1, data: { col: 'c0000000-0000-4000-8000-000000000000', ci: -3, role: 'desc', text: 'O barco chega à praia ao amanhecer.' }, updated_at: now });
const rpc = { project_boot: (a, d) => ({ project: d.projects[0], fin: null, grant: false, nScripts: 0, canEdit: true, tl: null, folders: [], boards: d.boards.map((b) => ({ id: b.id, kind: b.kind, title: b.title, position: 0, parent_id: b.parent_id, group_id: b.group_id, folder_id: null, created_at: now })) }), can_edit_project: () => true, can_create_projects: () => true };
const { b, ctx, page, errs } = await launch(db, { rpc });
await ctx.addInitScript(([k]) => { if (!sessionStorage.getItem('z')) { localStorage.setItem(k, '0.44'); sessionStorage.setItem('z', '1'); } }, [`es-zoom:${T}`]);
const pg = await page(B + `#/p/${P}/f/${T}`); await pg.setViewportSize({ width: 1440, height: 900 }); await pg.waitForTimeout(4500); await pg.mouse.move(720, 450);
const W = (ms = 500) => pg.waitForTimeout(ms);
const pct = () => pg.locator('.es-zpct').innerText();
console.log('1 colunas:', await pct());
await pg.click('[data-esview="cards"]'); await W(800);
console.log('2 cartões abrem a:', await pct(), '(cada vista tem o seu zoom)');
// Ctrl + roda em cima de um cartão: zoom aos cartões e a página não faz zoom (o evento fica com preventDefault)
const box = await pg.locator('.es-ic').nth(1).boundingBox(); await pg.mouse.move(box.x + 40, box.y + 40);
const prevented = await pg.evaluate(([x, y]) => { const el = document.elementFromPoint(x, y); const ev = new WheelEvent('wheel', { deltaY: -100, ctrlKey: true, clientX: x, clientY: y, bubbles: true, cancelable: true }); el.dispatchEvent(ev); return ev.defaultPrevented; }, [box.x + 40, box.y + 40]);
await W(300); console.log('3 Ctrl+roda: zoom dos cartões', await pct(), '| a página não faz zoom:', prevented);
// também em cima da barra do topo
const prevTop = await pg.evaluate(() => { const el = document.querySelector('.es-acts'); const r = el.getBoundingClientRect(); const ev = new WheelEvent('wheel', { deltaY: 100, ctrlKey: true, clientX: r.left + 5, clientY: r.top + 5, bubbles: true, cancelable: true }); el.dispatchEvent(ev); return ev.defaultPrevented; });
console.log('  na barra do topo também:', prevTop, '|', await pct());
await pg.keyboard.press('Control+Minus'); await W(300); const a = await pct(); await pg.keyboard.press('Control+Equal'); await pg.keyboard.press('Control+Equal'); await W(300);
console.log('4 Ctrl − e Ctrl +:', a, '→', await pct());
await pg.keyboard.press('Control+0'); await W(300); console.log('  Ctrl 0:', await pct());
await pg.click('[data-esview="cols"]'); await W(800); console.log('5 de volta às colunas:', await pct());
console.log('erros na página:', JSON.stringify(errs)); await b.close();

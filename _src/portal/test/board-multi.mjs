// Teste: vários cartões de uma vez no board — arrastar no vazio desenha um retângulo e seleciona, Shift junta/tira, arrastar
// mexe o grupo, − / + e a pega do canto mudam o tamanho, Delete apaga, Ctrl+Z desfaz tudo junto, colunas levam os de dentro,
// espaço + arrastar e a roda mexem a vista. Dados e imagens inventados.
import fs from 'node:fs';
import { launch, UID } from './mock.mjs';
const B = 'http://localhost:4176/studio/', SHOTS = process.env.SHOTS || '/tmp';
const P = 'f0000000-0000-4000-8000-000000000001', BID = 'b0000000-0000-4000-8000-0000000000b9', now = new Date().toISOString();
const dir = process.env.MB_IMG || '';
const names = ['porto-hora-azul', 'falesia-nevoeiro', 'quarto-janela', 'praia-encoberto', 'contraluz-por-do-sol', 'cozinha-noite', 'fogueira', 'rua-neon'];
const files = {}; if (dir) names.forEach((n) => { if (fs.existsSync(`${dir}/${n}.jpg`)) files[`${P}/board/${n}.jpg`] = `${dir}/${n}.jpg`; });
const S = ['s1', 's2', 's3'].map((x, i) => `5c000000-0000-4000-8000-00000000000${i + 1}`);
const scenes = [{ id: S[0], project_id: P, number: '1', heading: 'EXT. PORTO - MADRUGADA', position: 0 }, { id: S[1], project_id: P, number: '2', heading: 'INT. COZINHA - NOITE', position: 1 }, { id: S[2], project_id: P, number: '3', heading: 'EXT. PRAIA - TARDE', position: 2 }];
const sc = { 'porto-hora-azul': S[0], 'falesia-nevoeiro': S[0], 'cozinha-noite': S[1], 'praia-encoberto': S[2], 'contraluz-por-do-sol': S[2] };
const tg = { 'porto-hora-azul': ['EXT', 'Hora azul'], 'cozinha-noite': ['INT', 'Noite', 'Prática'], 'fogueira': ['EXT', 'Noite', 'Prática'], 'rua-neon': ['EXT', 'Noite'] };
const items = names.map((n, i) => ({ id: `00000000-0000-4000-8000-0000000001${String(i).padStart(2, '0')}`, board_id: BID, project_id: P, kind: 'image', x: (i % 4) * 360, y: Math.floor(i / 4) * 260, w: 320, h: 180, z: i + 1, data: { path: `${P}/board/${n}.jpg`, w: 1280, h: 720, shared: true, caption: n.replace(/-/g, ' '), ...(tg[n] ? { tags: tg[n] } : {}), ...(sc[n] ? { scene: sc[n] } : {}) }, updated_at: now }));
const COL = '00000000-0000-4000-8000-000000000201', N1 = '00000000-0000-4000-8000-000000000202', N2 = '00000000-0000-4000-8000-000000000203', T1 = '00000000-0000-4000-8000-000000000204', N3 = '00000000-0000-4000-8000-000000000205';
items.push(
  { id: COL, board_id: BID, project_id: P, kind: 'column', x: 0, y: 600, w: 300, h: 400, z: 40, data: { title: 'Ideias' } },
  { id: N1, board_id: BID, project_id: P, kind: 'note', x: 10, y: 660, w: 280, h: 120, z: 41, data: { text: 'A luz entra pela janela de manhã', col: COL, ci: 0 } },
  { id: N2, board_id: BID, project_id: P, kind: 'note', x: 10, y: 790, w: 280, h: 120, z: 42, data: { text: 'O pai nunca olha para a câmara', col: COL, ci: 1 } },
  { id: T1, board_id: BID, project_id: P, kind: 'title', x: 400, y: 600, w: 520, h: 72, z: 43, data: { text: 'Referências de luz' } },
  { id: N3, board_id: BID, project_id: P, kind: 'note', x: 400, y: 720, w: 320, h: 140, z: 44, data: { text: 'Notas da cena' } },
);
const proj = { id: P, community_id: null, name: 'Curta de teste', kind: 'documentario', status: 'active', stage: 'pre', is_central: false, departments: [], created_by: UID, created_at: now, updated_at: now, layouts: { stages: ['brain', 'pre'] }, modules: { list: [], removed: [] }, lead_ids: [], deleted_at: null, accent: null, cover_path: null };
const db = { profiles: [{ id: UID, display_name: 'Ana Teste', role: 'admin', color: '#1E2AD4', prefs: {} }], projects: [proj], project_members: [], tasks: [], scenes, tool_folders: [], push_subscriptions: [], calendar_feeds: [],
  boards: [{ id: BID, project_id: P, kind: 'board', title: 'Moodboard de imagem', data: {}, position: 0, parent_id: null, group_id: null, created_at: now }], board_items: items };
const rpc = { project_boot: (a, d) => ({ project: d.projects[0], fin: null, grant: false, nScripts: 0, canEdit: true, tl: null, folders: [], boards: d.boards.map((b) => ({ id: b.id, kind: b.kind, title: b.title, position: 0, parent_id: null, group_id: null, folder_id: null, created_at: now })) }), can_edit_project: () => true, can_create_projects: () => true };
const log = [];
const { b, ctx, page, errs } = await launch(db, { rpc, log, files });
const ok = (c, m) => { console.log((c ? '✓ ' : '✗ ') + m); if (!c) process.exitCode = 1; };
const pg = await page(B + `#/p/${P}/b/${BID}`); await pg.waitForTimeout(3500);
const card = (id) => pg.locator(`.card[data-id="${id}"]`);
const box = async (id) => card(id).boundingBox();
const row = (id) => db.board_items.find((x) => x.id === id) || {};
const IMG = items.filter((x) => x.kind === 'image').map((x) => x.id);
await pg.getByText('Ver tudo').click(); await pg.waitForTimeout(500);
const drag = async (x1, y1, x2, y2, opts = {}) => { if (opts.space) await pg.keyboard.down(' '); await pg.mouse.move(x1, y1); await pg.mouse.down(); await pg.mouse.move((x1 + x2) / 2, (y1 + y2) / 2, { steps: 4 }); await pg.mouse.move(x2, y2, { steps: 6 }); await pg.mouse.up(); if (opts.space) await pg.keyboard.up(' '); await pg.waitForTimeout(300); };
// 1. retângulo sobre as 3 primeiras imagens da primeira fila
const b0 = await box(IMG[0]), b2 = await box(IMG[2]);
await drag(b0.x - 20, b0.y - 25, b2.x + b2.width * 0.6, b2.y + b2.height * 0.5);
let sel = await pg.locator('.card.msel').count();
ok(sel === 3 && /3 selecionados/.test(await pg.locator('.msel-bar').innerText()), `retângulo: ${sel} selecionados, com a barra`);
await pg.screenshot({ path: `${SHOTS}/multi-1.png` });
// 2. arrastar uma delas leva as três
const p0 = IMG.slice(0, 3).map((id) => ({ x: row(id).x, y: row(id).y }));
const c1 = await box(IMG[1]); await drag(c1.x + c1.width / 2, c1.y + c1.height / 2, c1.x + c1.width / 2 + 120, c1.y + c1.height / 2 + 160);
await pg.waitForTimeout(700);
const p1 = IMG.slice(0, 3).map((id) => ({ x: row(id).x, y: row(id).y }));
const d = p1.map((p, i) => [p.x - p0[i].x, p.y - p0[i].y]);
ok(d.every(([dx, dy]) => dx === d[0][0] && dy === d[0][1] && dx > 50 && dy > 50) && row(IMG[3]).x === items[3].x, `arrastar mexe as três juntas (${d[0].join(', ')}) e gravou; a quarta não mexeu`);
await pg.keyboard.press('Control+z'); await pg.waitForTimeout(900);
ok(IMG.slice(0, 3).every((id, i) => row(id).x === p0[i].x && row(id).y === p0[i].y), 'Ctrl+Z volta a pôr as três no sítio');
// 3. + e − mudam o tamanho de todas (a partir do canto do grupo)
await drag(b0.x - 20, b0.y - 25, b2.x + b2.width * 0.6, b2.y + b2.height * 0.5);
const w0 = IMG.slice(0, 3).map((id) => row(id).w);
await pg.click('.msel-bar [data-mact="up"]'); await pg.waitForTimeout(700);
const w1 = IMG.slice(0, 3).map((id) => row(id).w);
ok(w1.every((w, i) => Math.abs(w / w0[i] - 1.15) < 0.02) && row(IMG[0]).x === p0[0].x, `+: todas 15% maiores (${w0.join('/')} → ${w1.join('/')}), o canto fica`);
await pg.click('.msel-bar [data-mact="down"]'); await pg.waitForTimeout(700);
ok(IMG.slice(0, 3).every((id, i) => Math.abs(row(id).w - w0[i]) <= 1), '−: voltam ao tamanho');
// pega do canto
const h = await pg.locator('.msel-h').boundingBox();
await drag(h.x + h.width / 2, h.y + h.height / 2, h.x + h.width / 2 + 160, h.y + h.height / 2 + 60); await pg.waitForTimeout(700);
const w2 = IMG.slice(0, 3).map((id) => row(id).w);
ok(w2.every((w, i) => w > w0[i] * 1.05) && Math.abs(w2[0] / w0[0] - w2[2] / w0[2]) < 0.02, `pega do canto: todas maiores na mesma proporção (${w2.join('/')})`);
await pg.screenshot({ path: `${SHOTS}/multi-2-tamanho.png` });
await pg.keyboard.press('Control+z'); await pg.waitForTimeout(900);
ok(IMG.slice(0, 3).every((id, i) => Math.abs(row(id).w - w0[i]) <= 1), 'Ctrl+Z desfaz o tamanho de todas');
// 4. Shift + clique junta e tira
await pg.getByText('Ver tudo').click(); await pg.waitForTimeout(400);
const b0b = await box(IMG[0]), b2b = await box(IMG[2]);
await drag(b0b.x - 20, b0b.y - 25, b2b.x + b2b.width * 0.6, b2b.y + b2b.height * 0.5);
await card(N3).click({ modifiers: ['Shift'], position: { x: 20, y: 10 } }); await pg.waitForTimeout(200);
ok(await pg.locator('.card.msel').count() === 4 && await card(N3).evaluate((e) => e.classList.contains('msel')), 'Shift + clique junta uma nota');
await card(IMG[1]).click({ modifiers: ['Shift'] }); await pg.waitForTimeout(200);
ok(await pg.locator('.card.msel').count() === 3 && !(await card(IMG[1]).evaluate((e) => e.classList.contains('msel'))), 'Shift + clique tira uma imagem');
await pg.keyboard.press('Escape'); await pg.waitForTimeout(200);
ok(!(await pg.locator('.card.msel').count()) && !(await pg.locator('.msel-bar').count()), 'Esc desmarca');
// 5. coluna: o retângulo apanha a coluna (não os de dentro) e mexê-la leva-os
const cb = await box(COL), tb = await box(T1);
await drag(cb.x - 15, cb.y - 15, tb.x + 40, tb.y + 20);
const selIds = await pg.locator('.card.msel').evaluateAll((els) => els.map((e) => e.dataset.id));
ok(selIds.includes(COL) && selIds.includes(T1) && !selIds.includes(N1), `retângulo sobre a coluna: ${selIds.length} (coluna e título, os de dentro vão com ela)`);
const n1y = parseFloat(await card(N1).evaluate((e) => e.style.top)), coly = parseFloat(await card(COL).evaluate((e) => e.style.top));
const tbb = await box(T1); await drag(tbb.x + 30, tbb.y + 20, tbb.x + 30, tbb.y + 120); await pg.waitForTimeout(800);
ok(row(COL).y - coly > 40 && Math.abs((row(N1).y - n1y) - (row(COL).y - coly)) <= 1, `a coluna e as notas de dentro mexeram juntas (${row(COL).y - coly} / ${row(N1).y - n1y}; N1 ${n1y}→${row(N1).y}, col ${coly}→${row(COL).y}, dom ${await card(N1).evaluate((e) => e.style.top)})`);
// 6. Delete apaga todos; Ctrl+Z traz todos
await pg.keyboard.press('Delete'); await pg.waitForTimeout(1000);
ok(!(await card(COL).count()) && !(await card(T1).count()) && await card(N1).count() === 1, 'Delete apaga os selecionados (as notas da coluna ficam)');
ok(/2 apagados/.test(await pg.locator('body').innerText()), 'aviso "2 apagados" com desfazer');
await pg.keyboard.press('Control+z'); await pg.waitForTimeout(1200);
ok(await card(COL).count() === 1 && await card(T1).count() === 1, 'Ctrl+Z traz os dois de volta');
// 7. Ctrl+A
await pg.keyboard.press('Control+a'); await pg.waitForTimeout(300);
const all = await pg.locator('.card.msel').count();
ok(all >= 10 && /selecionados/.test(await pg.locator('.msel-bar').innerText()), `Ctrl+A seleciona tudo (${all})`);
await pg.keyboard.press('Escape');
// 8. mexer a vista: espaço + arrastar, e a roda
const t0 = await pg.evaluate(() => document.querySelector('.world').style.transform);
await drag(700, 520, 820, 600, { space: true });
const t1 = await pg.evaluate(() => document.querySelector('.world').style.transform);
ok(t0 !== t1 && !(await pg.locator('.card.msel').count()), `espaço + arrastar mexe a vista (não seleciona) ${t0} → ${t1}, msel ${await pg.locator('.card.msel').count()}`);
await pg.mouse.move(600, 500); await pg.mouse.wheel(0, 200); await pg.waitForTimeout(200);
ok(t1 !== await pg.evaluate(() => document.querySelector('.world').style.transform), 'a roda/trackpad mexe a vista');
// 9. um clique no vazio desmarca e o duplo clique continua a criar uma nota
await drag(b0b.x - 20, b0b.y - 25, b2b.x + b2b.width * 0.6, b2b.y + b2b.height * 0.5);
const emp = await pg.evaluate(() => { const s = document.querySelector('.stage').getBoundingClientRect(); for (let y = s.bottom - 140; y > s.top + 80; y -= 20) for (let x = s.left + 260; x < s.right - 260; x += 20) { const el = document.elementFromPoint(x, y); if (el && el.classList.contains('stage')) return [x, y]; } return null; });
await pg.mouse.click(emp[0], emp[1]); await pg.waitForTimeout(200);
ok(!(await pg.locator('.card.msel').count()), 'clique no vazio desmarca');
const nItems = db.board_items.length; await pg.mouse.dblclick(emp[0], emp[1]); await pg.waitForTimeout(900);
ok(db.board_items.length === nItems + 1, 'duplo clique no vazio continua a criar uma nota');
ok(!errs.length, `sem erros: ${errs.slice(0, 3).join(' | ')}`);
await b.close();

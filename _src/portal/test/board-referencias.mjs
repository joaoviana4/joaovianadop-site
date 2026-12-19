// Teste: referências nos textos do board — escrever / mostra Fotos e Textos, /foto abre as fotos do board para escolher
// (como os planos na folha de serviço), /texto os textos; a etiqueta abre um pop-up com "Ir até…" que leva ao cartão.
// Dados e imagens inventados.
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
const editEnd = async (id) => { await card(id).locator('.txt').dblclick(); await pg.waitForTimeout(200); await pg.keyboard.press('End'); await pg.keyboard.press('Control+End'); };
// 1. escrever / numa nota: aparece o menu com Fotos e Textos
await editEnd(N3);
await pg.keyboard.type(' ver /'); await pg.waitForTimeout(250);
const opts = await pg.locator('.bref-menu [data-k]').allInnerTexts();
ok(opts.length === 2 && /\/foto/.test(opts[0]) && /\/texto/.test(opts[1]), `/ mostra: ${opts.join(' | ')}`);
await pg.screenshot({ path: `${SHOTS}/bref-1-menu.png` });
await pg.keyboard.type('fo'); await pg.waitForTimeout(200);
ok((await pg.locator('.bref-menu [data-k]').count()) === 1, '/fo filtra para Fotos');
// 2. /foto abre as fotos todas do board
await pg.keyboard.type('to'); await pg.waitForSelector('[data-refpick]', { timeout: 5000 });
const nimg = await pg.locator('[data-refpick] input[value]').count();
ok(nimg === 8, `/foto abre as ${nimg} fotos do board para escolher`);
await pg.screenshot({ path: `${SHOTS}/bref-2-fotos.png` });
await pg.locator('[data-refpick] input[value]').nth(1).check(); await pg.locator('[data-refpick] input[value]').nth(5).check();
await pg.click('[data-refpick] ~ .row [data-ok], .modal [data-ok]');
await pg.waitForTimeout(400);
await pg.keyboard.type('fim');
const inEdit = await card(N3).locator('.txt').innerHTML();
ok(/data-ref="img:[0-9a-f-]+,[0-9a-f-]+"/.test(inEdit) && !/\/foto/.test(await card(N3).locator('.txt').innerText()), 'etiqueta de 2 fotos no texto, sem o "/foto" escrito');
ok(/2 fotos\s*fim/.test((await card(N3).locator('.txt').innerText()).replace(/\u00a0/g, ' ')), 'continua-se a escrever a seguir à etiqueta');
await pg.keyboard.press('Escape'); await pg.waitForTimeout(900);
const sv = db.board_items.find((x) => x.id === N3)?.data?.html || '';
ok(/<span data-ref="img:[0-9a-f-]{36},[0-9a-f-]{36}">/.test(sv) && !/<img|contenteditable|data-ui/.test(sv), `gravado só com a etiqueta limpa: ${sv.replace(/<b>.*?<\/b>/, '…').slice(0, 140)}`);
ok((await card(N3).locator('.bref img').count()) === 2 && /2 fotos/.test(await card(N3).locator('.bref').innerText()), 'a etiqueta mostra as miniaturas e "2 fotos"');
await pg.screenshot({ path: `${SHOTS}/bref-3-etiqueta.png` });
// 3. clicar na etiqueta: pop-up com as fotos e "Ir até à foto"
await card(N3).locator('.bref').click(); await pg.waitForSelector('.bref-pop figure');
ok((await pg.locator('.bref-pop figure').count()) === 2 && (await pg.locator('.bref-pop [data-goto]').count()) === 2, 'pop-up com as 2 fotos, cada uma com "Ir até à foto"');
await pg.screenshot({ path: `${SHOTS}/bref-4-popup.png` });
const target = await pg.locator('.bref-pop [data-goto]').nth(1).getAttribute('data-goto');
await pg.locator('.bref-pop [data-goto]').nth(1).click(); await pg.waitForTimeout(700);
const pos = await pg.evaluate((id) => { const s = document.querySelector('.stage').getBoundingClientRect(), c = document.querySelector(`.card[data-id="${id}"]`).getBoundingClientRect(); return { dx: Math.round(c.left + c.width / 2 - (s.left + s.width / 2)), dy: Math.round(c.top + c.height / 2 - (s.top + s.height / 2)), sel: document.querySelector(`.card[data-id="${id}"]`).classList.contains('sel'), flash: document.querySelector(`.card[data-id="${id}"]`).classList.contains('ref-flash') }; }, target);
ok(Math.abs(pos.dx) < 12 && Math.abs(pos.dy) < 12 && pos.sel && pos.flash, `"Ir até à foto": a foto fica ao centro, selecionada e destacada (${pos.dx}, ${pos.dy})`);
await pg.screenshot({ path: `${SHOTS}/bref-5-ir.png` });
// 4. /texto: os textos do board (sem o próprio), por colunas
await pg.keyboard.press('Escape'); await pg.click('.pv-fit, [data-fit]').catch(() => {}); await pg.waitForTimeout(400);
await editEnd(N2);
await pg.keyboard.type(' (ver /texto'); await pg.waitForSelector('[data-refpick]', { timeout: 5000 });
const txts = await pg.locator('[data-refpick] .cs-pt').allInnerTexts();
ok(txts.length === 3 && !txts.some((t) => /nunca olha/.test(t)) && txts.some((t) => /janela de manhã/.test(t)), `/texto: ${txts.length} textos, sem a própria nota`);
const legends = await pg.locator('[data-refpick] legend').allInnerTexts();
ok(legends.some((l) => /Ideias/.test(l)) && legends.some((l) => /Fora das colunas/.test(l)), `por colunas: ${legends.map((l) => l.trim()).join(' | ')}`);
await pg.locator('[data-refpick] .cs-pi', { hasText: 'janela de manhã' }).locator('input').check();
await pg.click('.modal [data-ok]'); await pg.waitForTimeout(300); await pg.keyboard.type(')'); await pg.keyboard.press('Escape'); await pg.waitForTimeout(900);
const lab = await card(N2).locator('.bref').innerText();
ok(/A luz entra pela janela/.test(lab), `etiqueta do texto: "${lab.replace(/\n/g, ' ')}"`);
await card(N2).locator('.bref').click(); await pg.waitForSelector('.bref-pop article');
ok(/A luz entra pela janela de manhã/.test(await pg.locator('.bref-pop article').innerText()) && await pg.locator('.bref-pop [data-goto]').innerText() === 'Ir até ao texto', 'pop-up com o texto e "Ir até ao texto"');
await pg.click('.bref-pop [data-goto]'); await pg.waitForTimeout(700);
ok(await card(N1).evaluate((e) => e.classList.contains('sel')), 'leva até ao texto');
// 5. / e Enter escolhe a primeira opção; cancelar deixa o texto como estava
await editEnd(N1);
await pg.keyboard.type(' /'); await pg.waitForSelector('.bref-menu'); await pg.keyboard.press('Enter'); await pg.waitForSelector('[data-refpick]');
ok(await pg.locator('[data-refpick].is-grid').count() === 1, '/ e Enter: abre as fotos');
await pg.click('.modal [data-close]:not(.modal-back)'); await pg.waitForTimeout(300);
await pg.keyboard.type('x');
ok(/manhã \/x$/.test((await card(N1).locator('.txt').innerText()).replace(/\u00a0/g, ' ').trim()) && !(await card(N1).locator('.bref').count()), 'cancelar: o texto fica como estava e continua-se a escrever');
await pg.keyboard.press('Escape'); await pg.waitForTimeout(500);
// 6. um endereço com / não abre nada
await editEnd(N1); await pg.keyboard.type(' https://site.pt/fotos'); await pg.waitForTimeout(250);
ok(!(await pg.locator('.bref-menu, [data-refpick]').count()), 'um link com / não abre o menu');
await pg.keyboard.press('Escape'); await pg.waitForTimeout(500);
// 7. apagar uma das fotos: a etiqueta passa a "1 foto"
await card(target).click(); await pg.keyboard.press('Delete'); await pg.waitForTimeout(600);
ok(/^1 foto$/.test((await card(N3).locator('.bref b').innerText()).trim()), 'apagada uma foto: a etiqueta mostra "1 foto"');
// 8. voltar a abrir o board: as etiquetas continuam lá
const pg2 = await page(B + `#/p/${P}/b/${BID}`); await pg2.waitForTimeout(3500);
ok(await pg2.locator(`.card[data-id="${N3}"] .bref`).count() === 1 && await pg2.locator(`.card[data-id="${N2}"] .bref`).count() === 1, 'ao voltar ao board, as etiquetas estão lá');
// 9. apagar etiquetas: "Tirar do texto" no pop-up (e Ctrl+Z traz de volta), Backspace a seguir à etiqueta, e o × a escrever
const c2 = (id) => pg2.locator(`.card[data-id="${id}"]`);
await c2(N2).locator('.bref').click(); await pg2.waitForSelector('.bref-pop');
await pg2.click('[data-unref]'); await pg2.waitForTimeout(900);
ok(!(await c2(N2).locator('.bref').count()) && !/data-ref/.test(db.board_items.find((x) => x.id === N2)?.data?.html || ''), '"Tirar do texto" no pop-up tira a etiqueta (e grava)');
await pg2.mouse.click(30, 520); await pg2.waitForTimeout(200); await pg2.keyboard.press('Control+z'); await pg2.waitForTimeout(900);
ok(await c2(N2).locator('.bref').count() === 1, 'Ctrl+Z traz a etiqueta de volta');
await c2(N3).locator('.txt').dblclick(); await pg2.waitForTimeout(200); await pg2.keyboard.press('Control+End');
await pg2.keyboard.press('ArrowLeft'); await pg2.keyboard.press('ArrowLeft'); await pg2.keyboard.press('ArrowLeft'); await pg2.keyboard.press('ArrowLeft');
await pg2.keyboard.press('Backspace'); await pg2.waitForTimeout(200);
ok(!(await c2(N3).locator('.bref').count()) && /ver\s*fim/.test((await c2(N3).locator('.txt').innerText()).replace(/\u00a0/g, ' ')), `Backspace logo a seguir apaga a etiqueta: "${(await c2(N3).locator('.txt').innerText()).replace(/\n/g, ' ')}"`);
await pg2.keyboard.type(' /foto'); await pg2.waitForSelector('[data-refpick]'); await pg2.locator('[data-refpick] input[value]').first().check(); await pg2.click('.modal [data-ok]'); await pg2.waitForTimeout(300);
await pg2.keyboard.press('Escape'); await pg2.waitForTimeout(600); await pg2.getByText('Ver tudo').click(); await pg2.waitForTimeout(600);
await c2(N3).locator('.txt').dblclick(); await pg2.waitForTimeout(300);
const xb = await c2(N3).locator('.bref').boundingBox();
await pg2.mouse.click(xb.x + xb.width - 8, xb.y + xb.height / 2); await pg2.waitForTimeout(250);
const dbg = await pg2.evaluate((id) => { const t = document.querySelector(`.card[data-id="${id}"] .txt`); return { ce: t.getAttribute('contenteditable'), chips: t.querySelectorAll('.bref').length, pop: !!document.querySelector('.bref-pop'), html: t.innerHTML.slice(0, 160) }; }, N3);
ok(!dbg.chips && !dbg.pop, `a escrever, o × da etiqueta tira-a (sem abrir o pop-up) ${JSON.stringify(dbg)} ${JSON.stringify(xb)}`);
await pg2.keyboard.press('Escape'); await pg2.waitForTimeout(900);
ok(!/data-ref/.test(db.board_items.find((x) => x.id === N3)?.data?.html || ''), 'gravado sem a etiqueta');
ok(!errs.length, `sem erros: ${errs.slice(0, 3).join(' | ')}`);
await b.close();

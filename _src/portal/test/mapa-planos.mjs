// Teste: câmaras do mapa de luz = planos da shotlist; marcas de movimento; animação; vista da câmara.
// Dados inventados (cena, personagens, equipamento).
import { launch, UID } from './mock.mjs';
const B = 'http://localhost:4176/studio/', SHOTS = process.env.SHOTS || '/tmp';
const P = 'f0000000-0000-4000-8000-000000000001', now = new Date().toISOString();
const LM = 'b0000000-0000-4000-8000-0000000000c1', SC = '5c000000-0000-4000-8000-000000000001', SH = '5h000000-0000-4000-8000-000000000001';
const CAM = 'a0000000-0000-4000-8000-000000000001', LENS = 'a0000000-0000-4000-8000-000000000002', LIGHT = 'a0000000-0000-4000-8000-000000000003', TUBE = 'a0000000-0000-4000-8000-000000000004';
const gear = [
  { id: CAM, project_id: P, category: 'camera', name: 'FX30', brand: 'Sony', qty: 1, specs: { format: 'Super 35', sensor_w: 23.3 }, position: 1, created_at: now },
  { id: LENS, project_id: P, category: 'lens', name: 'Primes', brand: 'Teste', qty: 1, specs: { focals: [24, 35, 50, 85] }, position: 2, created_at: now },
  { id: LIGHT, project_id: P, category: 'light', name: 'Storm 400x', brand: 'Aputure', qty: 2, specs: { type: 'COB LED', watts: 400, cct: [2700, 6500], beam: 55 }, position: 3, created_at: now },
  { id: TUBE, project_id: P, category: 'light', name: 'Tubo 4 pés', brand: 'Teste', qty: 2, specs: { type: 'Tubo LED', watts: 40, cct: [2700, 6500], color: 'rgb', length_m: 1.2 }, position: 4, created_at: now },
];
const items = [
  { id: 'p1', kind: 'person', x: -0.4, y: 0, rot: 0, name: 'Ana' },
  { id: 'p2', kind: 'person', x: 1.4, y: 0.3, rot: 180, name: 'Rui' },
  { id: 's1', kind: 'set', piece: 'mesa', x: 0.5, y: 0.2, rot: 0, w: 1.4, h: 0.8 },
  { id: 's2', kind: 'set', piece: 'parede', x: 0.5, y: -2.2, rot: 0, w: 6, h: 0.15 },
  { id: 's3', kind: 'set', piece: 'janela', x: 2.2, y: -2.2, rot: 0, w: 1.2, h: 0.15 },
  { id: 'l1', kind: 'light', gear_id: LIGHT, x: 3, y: -1.2, rot: 150, intensity: 60, cct: 3200, height: 2.4, tilt: -20 },
  { id: 'c1', kind: 'camera', gear_id: CAM, lens_id: LENS, focal: 35, code: '1.1', x: 0.6, y: 3.2, rot: -90, height: 1.5, tilt: 0 },
];
const db = {
  profiles: [{ id: UID, display_name: 'Ana Teste', role: 'admin', color: '#1E2AD4', prefs: {} }],
  projects: [{ id: P, community_id: null, name: 'Curta de teste', kind: 'ficcao', status: 'active', stage: 'pre', is_central: false, departments: [{ id: 'imagem', name: 'Imagem', color: '#4F7BFF' }], created_by: UID, created_at: now, updated_at: now, layouts: { stages: ['pre'] }, modules: { list: [], removed: [] }, lead_ids: [], deleted_at: null }],
  project_members: [], tasks: [], tool_folders: [], push_subscriptions: [], calendar_feeds: [], gear,
  scenes: [{ id: SC, project_id: P, number: '1', heading: 'INT. COZINHA - NOITE', position: 0, character_ids: [] }],
  characters: [{ id: 'ch000000-0000-4000-8000-000000000001', project_id: P, name: 'Ana', position: 0 }, { id: 'ch000000-0000-4000-8000-000000000002', project_id: P, name: 'Rui', position: 1 }],
  shots: [{ id: SH, project_id: P, scene_id: SC, code: '1.1', description: 'Ana e Rui à mesa', framing: '', lens: '', movement: '', position: 1, lightmap_id: LM, cast_ids: [] }],
  boards: [{ id: LM, project_id: P, kind: 'lightmap', title: 'Mapa de luz 1.1', group_id: 'imagem', data: { items, shot_id: SH }, position: 0, parent_id: null, created_at: now, updated_at: now }],
};
const rpc = { project_boot: (a, d) => ({ project: d.projects[0], fin: null, grant: false, nScripts: 1, canEdit: true, tl: null, folders: [], boards: d.boards.map((b) => ({ id: b.id, kind: b.kind, title: b.title, position: 0, parent_id: null, group_id: b.group_id, folder_id: null, created_at: now })) }), can_edit_project: () => true, can_create_projects: () => true };
const log = [];
const { b, page, errs } = await launch(db, { rpc, log });
const ok = (c, m) => { console.log((c ? '✓ ' : '✗ ') + m); if (!c) process.exitCode = 1; };
const pg = await page(B + `#/p/${P}/f/${LM}`); await pg.waitForTimeout(3500);
await pg.screenshot({ path: `${SHOTS}/mp-0.png` });
if (process.env.ONLY0) { console.log('erros:', errs); await b.close(); process.exit(); }
const box = async () => pg.locator('[data-svg]').boundingBox();
// ponto do mapa (metros) → ecrã, a partir da posição de um item conhecido
const at = async (mx, my) => pg.evaluate(([mx2, my2]) => { const g = document.querySelector('[data-svg] > g'); const m = g.getAttribute('transform').match(/translate\(([-\d.]+) ([-\d.]+)\) scale\(([-\d.]+)\)/); const r = document.querySelector('[data-svg]').getBoundingClientRect(); return { x: r.left + +m[1] + mx2 * +m[3], y: r.top + +m[2] + my2 * +m[3] }; }, [mx, my]);
const clickAt = async (mx, my) => { const q = await at(mx, my); await pg.mouse.click(q.x, q.y); await pg.waitForTimeout(150); };
const lastPatch = () => log.filter((x) => x.patch === 'shots').pop();

// 1. a câmara do mapa do plano 1.1 fica ligada ao plano; vista da câmara
await clickAt(0.45, 3.2);
ok(await pg.locator('.lm-plan .chip').count() === 1 && (await pg.locator('.lm-plan .chip').textContent()).includes('1.1'), 'câmara do mapa ligada ao plano 1.1');
ok(await pg.locator('[data-cv]').isVisible(), 'vista da câmara aparece');
const cv1 = await pg.locator('.lm-cv-n').textContent(); ok(/Ana/.test(cv1) && /Rui/.test(cv1), `vista: ${cv1.trim()}`);
const fr1 = await pg.locator('.lm-cv-f').textContent().catch(() => ''); ok(!!fr1, `enquadramento estimado: ${fr1}`);
await pg.screenshot({ path: `${SHOTS}/mp-1.png` });

// 2. mudar a focal: o plano recebe a lente e o enquadramento
await pg.selectOption('.lm-props select[data-k="focal"]', '85'); await pg.waitForTimeout(2300);
let pt = lastPatch(); ok(pt?.body?.lens === '85mm', `plano 1.1 recebe a lente (${pt?.body?.lens})`);
ok(/Ninguém/.test(await pg.locator('.lm-cv-n').textContent()), 'com 85mm ninguém fica em campo (só a mesa)');
await pg.selectOption('.lm-props select[data-k="focal"]', '24'); await pg.waitForTimeout(2300);
pt = lastPatch(); const fr2 = await pg.locator('.lm-cv-f').textContent();
ok(pt?.body?.lens === '24mm' && pt.body.framing === fr2, `com 24mm: ${fr2} — o plano recebe ${JSON.stringify(pt?.body)}`);

// 3. segunda câmara → plano novo na shotlist
await pg.click('.lm-props [data-dup]'); await pg.waitForTimeout(300);
if (process.env.DBG) { await pg.screenshot({ path: `${SHOTS}/mp-dbg.png` }); console.log(await pg.locator('.lm-props').innerText()); }
ok(await pg.locator('[data-mkshot]').count() === 1, 'câmara nova: "Criar plano na shotlist"');
await pg.click('[data-mkshot]'); await pg.waitForTimeout(800);
const ins = log.filter((x) => x.insert === 'shots').pop()?.body?.[0];
ok(ins?.code === '1.2' && ins.lightmap_id && ins.scene_id, `plano ${ins?.code} criado (${ins?.lens}, ${ins?.framing}, cena ligada)`);
ok((await pg.locator('.lm-plan .chip').textContent()).includes('1.2'), 'a câmara passa a ser o plano 1.2');

// 4. marcas de movimento da Ana
await clickAt(-0.4, 0); await pg.waitForTimeout(150);
await pg.click('[data-marks]');
await clickAt(-1.6, -1.2); await clickAt(-0.6, -1.8);
await pg.keyboard.press('Escape'); await pg.waitForTimeout(200);
const path = await pg.evaluate(() => document.querySelectorAll('[data-mark]').length);
ok(path === 2, `Ana com ${path} marcas`);
ok(await pg.locator('[data-play]').isVisible(), 'botão Movimento aparece');

// 4b. o Rui anda depois da Ana; a câmara 1.1 segue o Rui
await clickAt(1.4, 0.3); await pg.waitForTimeout(150);
await pg.click('[data-marks]'); await clickAt(2.6, 1.2); await pg.keyboard.press('Escape'); await pg.waitForTimeout(200);
await pg.selectOption('.lm-props [data-after]', { label: 'Depois de Ana' }); await pg.waitForTimeout(250);
const bars = await pg.$$eval('.lm-tl-tr i', (els) => els.map((e) => [parseFloat(e.style.left), parseFloat(e.style.width)]));
ok(bars.length === 2 && bars[1][0] >= bars[0][0] + bars[0][1] - 0.5, `linha de tempo: Ana ${bars[0]?.map(Math.round)}%, Rui ${bars[1]?.map(Math.round)}% (começa quando a Ana acaba)`);
ok(/Anda de 2,4 s/.test(await pg.locator('.lm-props').innerText()), 'o Rui anda depois dos 2,4 s da Ana');
await clickAt(0.45, 3.2); await pg.waitForTimeout(150);
await pg.selectOption('.lm-props select[data-k="aim"]', { label: 'Rui' }); await pg.waitForTimeout(2300);
ok(/Segue Rui/.test(await pg.locator('.lm-cv-n').textContent()), 'vista: a câmara segue o Rui');
const pan = log.filter((x) => x.patch === 'shots' && x.body.movement).pop(); ok(pan?.body?.movement === 'Panorâmica', 'o plano 1.1 recebe "Panorâmica"');

// 5. animação: a meio, a vista da câmara mostra a Ana noutro sítio
await clickAt(0.45, 3.2); await pg.waitForTimeout(150);
await pg.click('[data-play]'); await pg.waitForTimeout(2900);
await pg.screenshot({ path: `${SHOTS}/mp-2-anim.png` });
await pg.waitForTimeout(2600);
const tval = await pg.locator('[data-t]').inputValue(); ok(+tval === 1000, `animação chega ao fim (${tval})`);

// 6. travelling: marca na câmara → movimento "Travelling" no plano
await clickAt(0.45, 3.2); await pg.waitForTimeout(150);
await pg.click('[data-marks]'); await clickAt(2.2, 3.2); await pg.keyboard.press('Escape'); await pg.waitForTimeout(2300);
const pt2 = log.filter((x) => x.patch === 'shots' && x.body.movement).pop(); ok(pt2?.body?.movement === 'Travelling', `plano recebe "Travelling"`);
await pg.screenshot({ path: `${SHOTS}/mp-3.png` });

// 7. página dos mapas de luz: mapa da cena
await pg.goto(B + `#/p/${P}/mapas`); await pg.waitForTimeout(2500);
ok(await pg.locator('[data-scenemap]').count() === 1, 'botão "Mapa da cena" na página dos mapas');
await pg.click('[data-scenemap]'); await pg.waitForTimeout(2500);
const nb = log.filter((x) => x.insert === 'boards').pop()?.body?.[0];
ok(nb?.kind === 'lightmap' && nb.data?.scene_id === SC && !nb.data.shot_id, `mapa da cena criado: ${nb?.title}`);
console.log('erros:', errs);
if (errs.length) process.exitCode = 1;
await b.close();

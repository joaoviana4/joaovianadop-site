// Teste: Lux no mapa de luz — lux na cara, diafragma, contraste, mapa de calor, exposição de referência, PDF.
// Dados inventados (equipamento, pessoas, décor).
import { launch, UID } from './mock.mjs';
const B = 'http://localhost:4176/studio/', SHOTS = process.env.SHOTS || '/tmp';
const P = 'f0000000-0000-4000-8000-000000000001', now = new Date().toISOString();
const LM = 'b0000000-0000-4000-8000-0000000000c1';
const CAM = 'a0000000-0000-4000-8000-000000000001', LENS = 'a0000000-0000-4000-8000-000000000002', LIGHT = 'a0000000-0000-4000-8000-000000000003', TUBE = 'a0000000-0000-4000-8000-000000000004', POLY = 'a0000000-0000-4000-8000-000000000005', DOME = 'a0000000-0000-4000-8000-000000000006';
const gear = [
  { id: CAM, project_id: P, category: 'camera', name: 'FX30', brand: 'Sony', qty: 1, specs: { format: 'Super 35', sensor_w: 23.3 }, position: 1, created_at: now },
  { id: LENS, project_id: P, category: 'lens', name: 'Primes', brand: 'Teste', qty: 1, specs: { focals: [24, 35, 50], tstop: 'T2.0' }, position: 2, created_at: now },
  { id: LIGHT, project_id: P, category: 'light', name: 'STORM 400x', brand: 'Aputure', qty: 1, specs: { type: 'COB / LED pontual', watts: 500, cct: [2700, 6500], color: 'bicolor', beam: 55 }, position: 3, created_at: now },
  { id: TUBE, project_id: P, category: 'light', name: 'Tubo 4 pés', brand: 'Teste', qty: 1, specs: { type: 'Tubo LED', watts: 40, cct: [2700, 6500], color: 'rgb', length_m: 1.2, beam: 120 }, position: 4, created_at: now },
  { id: POLY, project_id: P, category: 'modifier', name: 'Esferovite / poly', brand: '', qty: 1, specs: { mod: 'bounce', size_m: 1.2 }, position: 5, created_at: now },
  { id: DOME, project_id: P, category: 'modifier', name: 'Light Dome II', brand: 'Aputure', qty: 1, specs: { mod: 'softbox', size_m: 0.9 }, position: 6, created_at: now },
];
const items = [
  { id: 'p1', kind: 'person', x: 0, y: 0, rot: 90, name: 'Ana' },
  { id: 'p2', kind: 'person', x: 1.6, y: 0.2, rot: 180, name: 'Rui' },
  { id: 's2', kind: 'set', piece: 'parede', x: 0.5, y: -2.4, rot: 0, w: 7, h: 0.15 },
  { id: 's3', kind: 'set', piece: 'janela', x: 2.4, y: -2.4, rot: 0, w: 1.2, h: 0.15 },
  { id: 'l1', kind: 'light', gear_id: LIGHT, x: -2.2, y: -1.4, rot: 33, intensity: 60, cct: 3200, height: 2.2, tilt: -12 },
  { id: 'l2', kind: 'light', gear_id: TUBE, x: 2.6, y: 1.8, rot: -135, intensity: 80, height: 1.6, tilt: 0 },
  { id: 'm1', kind: 'mod', gear_id: POLY, x: 1.2, y: -1.6, rot: 120 },
  { id: 'c1', kind: 'camera', gear_id: CAM, lens_id: LENS, focal: 35, code: '1.1', x: 0.2, y: 3.4, rot: -90, height: 1.5, tilt: 0 },
];
const db = {
  profiles: [{ id: UID, display_name: 'Ana Teste', role: 'admin', color: '#1E2AD4', prefs: {} }],
  projects: [{ id: P, community_id: null, name: 'Curta de teste', kind: 'ficcao', status: 'active', stage: 'pre', is_central: false, departments: [{ id: 'imagem', name: 'Imagem', color: '#4F7BFF' }], created_by: UID, created_at: now, updated_at: now, layouts: { stages: ['pre'] }, modules: { list: [], removed: [] }, lead_ids: [], deleted_at: null }],
  project_members: [], tasks: [], tool_folders: [], push_subscriptions: [], calendar_feeds: [], gear, scenes: [], shots: [],
  characters: [{ id: 'ch000000-0000-4000-8000-000000000001', project_id: P, name: 'Ana', position: 0, info: { wardrobe: { measures: { altura: '1,62' } } } }, { id: 'ch000000-0000-4000-8000-000000000002', project_id: P, name: 'Rui', position: 1, info: {} }],
  boards: [{ id: LM, project_id: P, kind: 'lightmap', title: 'Mapa de teste', group_id: 'imagem', data: { items }, position: 0, parent_id: null, created_at: now, updated_at: now }],
};
const rpc = { project_boot: (a, d) => ({ project: d.projects[0], fin: null, grant: false, nScripts: 1, canEdit: true, tl: null, folders: [], boards: d.boards.map((b) => ({ id: b.id, kind: b.kind, title: b.title, position: 0, parent_id: null, group_id: b.group_id, folder_id: null, created_at: now })) }), can_edit_project: () => true, can_create_projects: () => true };
const log = [];
const { b, page, errs } = await launch(db, { rpc, log });
const ok = (c, m) => { console.log((c ? '✓ ' : '✗ ') + m); if (!c) process.exitCode = 1; };
const pg = await page(B + `#/p/${P}/f/${LM}`); await pg.waitForTimeout(3500);
const at = async (mx, my) => pg.evaluate(([mx2, my2]) => { const g = document.querySelector('[data-svg] > g'); const m = g.getAttribute('transform').match(/translate\(([-\d.]+) ([-\d.]+)\) scale\(([-\d.]+)\)/); const r = document.querySelector('[data-svg]').getBoundingClientRect(); return { x: r.left + +m[1] + mx2 * +m[3], y: r.top + +m[2] + my2 * +m[3] }; }, [mx, my]);
const clickAt = async (mx, my) => { const q = await at(mx, my); await pg.mouse.click(q.x, q.y); await pg.waitForTimeout(200); };
const luxLabel = async (name) => pg.evaluate((n) => { const t = [...document.querySelectorAll('[data-svg] text')]; const i = t.findIndex((x) => x.textContent.split(' · ')[0] === n); return t.slice(i + 1).find((x) => / lx|sem luz/.test(x.textContent))?.textContent || ''; }, name);
const luxNum = (s) => { const m = s.match(/([\d.,\s]+)(mil)? lx/); if (!m) return 0; return parseFloat(m[1].replace(/\s/g, '').replace(',', '.')) * (m[2] ? 1000 : 1); };

// 0. alturas: a Ana tem 1,62 m na ficha de figurino; o Rui não tem
const names = await pg.evaluate(() => [...document.querySelectorAll('[data-svg] text')].map((x) => x.textContent).filter((t) => /^(Ana|Rui)/.test(t)));
ok(names.includes('Ana · 1,62 m') && names.includes('Rui'), `na planta: ${names.join(' | ')}`);

// 1. ligar o Lux
ok(!(await pg.locator('[data-luxp]').isVisible()), 'Lux desligado ao início');
await pg.click('[data-lux]'); await pg.waitForTimeout(500);
ok(await pg.locator('[data-luxp]').isVisible(), 'painel do Lux aparece');
ok(await pg.locator('[data-svg] image').count() === 1, 'mapa de calor desenhado');
const la = await luxLabel('Ana'), lr = await luxLabel('Rui');
ok(/lx · T/.test(la) && /lx · T/.test(lr), `na planta: Ana "${la}", Rui "${lr}"`);
ok(/Para T2.8 a cara precisa de 130 lx/.test(await pg.locator('.lm-lux-req').innerText()), `referência: ${(await pg.locator('.lm-lux-req').innerText()).replace(/\n/g, ' ')}`);
await pg.screenshot({ path: `${SHOTS}/lux-1.png` });

// 2. a Ana: leitura, contraste, de onde vem a luz
await clickAt(0, 0);
const pa = await pg.locator('.lm-props').innerText();
ok(/Luz na cara/.test(pa) && /virada para 1.1/.test(pa), 'propriedades da Ana: "Luz na cara", virada para a câmara 1.1');
ok(/Contraste [\d,]+:1/.test(pa) && /chave L1/.test(pa), `contraste e luz chave: ${(pa.match(/Contraste[^\n]*/) || [''])[0]}`);
ok(/Esferovite/.test(pa), 'o rebatedor aparece na lista do que ilumina a Ana');
ok(/Da ficha de figurino de Ana: 1,62 m/.test(pa) && /a 1,51 m/.test(pa), 'altura da ficha (1,62 m) e cara a 1,51 m');
await clickAt(1.6, 0.2); await pg.fill('.lm-props input[data-k="h"]', '1.95'); await pg.waitForTimeout(300);
ok((await pg.evaluate(() => [...document.querySelectorAll('[data-svg] text')].map((x) => x.textContent))).includes('Rui · 1,95 m'), 'altura escrita à mão no Rui: 1,95 m');
const before = luxNum(la);

// 3. a luz: o que dá no eixo e a quem chega; baixar a intensidade baixa a leitura
await clickAt(-2.2, -1.4);
const pl = await pg.locator('.lm-props').innerText();
ok(/No eixo 27,5 mil lx a 1 m/.test(pl.replace(/\u00a0|\u202f/g, ' ')) && /ficha técnica/.test(pl), `L1 no eixo: ${(pl.match(/No eixo[^\n]*/) || [''])[0]}`);
ok(/Na cara: .*Ana/.test(pl), (pl.match(/Na cara[^\n]*/) || ['sem linha Na cara'])[0]);
await pg.locator('.lm-props input[data-k="intensity"]').evaluate((el) => { el.value = 30; el.dispatchEvent(new Event('pointerdown')); el.dispatchEvent(new Event('input', { bubbles: true })); });
await pg.waitForTimeout(300);
const after = luxNum(await luxLabel('Ana'));
ok(after < before * 0.75 && after > before * 0.4, `intensidade 60% → 30%: Ana ${before} → ${after} lx`);

// 4. pôr o Light Dome na luz: perde ~2,3 stops no eixo
await pg.selectOption('.lm-props select[data-k="mod_id"]', DOME); await pg.waitForTimeout(400);
const pd = await pg.locator('.lm-props').innerText();
ok(/No eixo 1580 lx a 1 m/.test(pd.replace(/\u00a0|\u202f/g, ' ')), `com Light Dome II a 30%: ${(pd.match(/No eixo[^\n]*/) || [''])[0]}`);

// 5. exposição de referência: T4 → 270 lx; fica guardada no mapa
// escolher a luz encolheu o Lux (um painel de cada vez): volta a abrir-se pelo título
if (await pg.locator('[data-luxp].min').count()) { await pg.click('[data-luxmin]'); await pg.waitForTimeout(300); }
await pg.selectOption('[data-ex="t"]', '4'); await pg.waitForTimeout(1200);
ok(/Para T4 a cara precisa de 270 lx/.test(await pg.locator('.lm-lux-req').innerText()), 'T4 → 270 lx na cara');
await pg.fill('[data-ex="iso"]', '1600'); await pg.waitForTimeout(1200);
ok(/precisa de 130 lx/.test(await pg.locator('.lm-lux-req').innerText()), 'ISO 1600 → metade da luz (130 lx)');
const saved = log.filter((x) => x.patch === 'boards' && x.body?.data?.items?.find((i) => i.id === 'c1')?.expo).pop();
const ce = saved?.body?.data?.items?.find((i) => i.id === 'c1')?.expo;
ok(ce?.t === 4 && ce.iso === 1600, `exposição guardada na câmara 1.1: ${JSON.stringify(ce)}`);

// 6. vista da câmara: diafragma na cara do sujeito
await clickAt(0.05, 3.4);
const cv = await pg.locator('[data-cv]').innerText();
ok(/T[\d.]+/.test(cv) && /face a T4/.test(cv), `vista da câmara: ${(cv.split('\n').find((l) => /face a T4/.test(l)) || cv.split('\n').pop()).trim()}`);
const pc = await pg.locator('.lm-props').innerText();
ok(/Exposição de (Ana|Rui): T/.test(pc), (pc.match(/Exposição de[^\n]*/) || ['sem linha de exposição'])[0]);
await pg.screenshot({ path: `${SHOTS}/lux-2.png` });

// 7. desligar e voltar: fica lembrado; PDF leva a exposição
await pg.click('[data-lux]'); await pg.waitForTimeout(300);
ok(!(await pg.locator('[data-luxp]').isVisible()) && (await pg.locator('[data-svg] image').count()) === 0, 'desligar tira o painel e o mapa de calor');
await pg.click('[data-lux]'); await pg.waitForTimeout(300);
await pg.evaluate(() => { window.print = () => {}; HTMLIFrameElement.prototype.focus = () => {}; });
await pg.click('[data-pdf]'); await pg.waitForTimeout(1500);
const pdf = await pg.evaluate(() => [...document.querySelectorAll('iframe')].map((f) => { try { return f.contentDocument.body.textContent; } catch { return ''; } }).join('\n'));
ok(/Exposição/.test(pdf) && /ISO 1600/.test(pdf) && /Ana/.test(pdf), `PDF: ${(pdf.split('\n').find((l) => /ISO 1600/.test(l)) || '').slice(0, 120)}`);

// 8. telemóvel
await pg.setViewportSize({ width: 390, height: 844 }); await pg.reload(); await pg.waitForTimeout(3500);
ok(!(await pg.locator('[data-luxp]').isVisible()) && !(await pg.locator('[data-svg] image').count()), 'ao voltar a abrir o mapa, o Lux está desligado');
await pg.click('[data-lux]'); await pg.waitForTimeout(400);
ok(await pg.locator('.lm-lux.min').isVisible(), `no telemóvel o Lux abre encolhido: "${(await pg.locator('.lm-lux').innerText()).replace(/\n/g, ' ')}"`);
await pg.screenshot({ path: `${SHOTS}/lux-3-tel.png` });
await pg.click('[data-luxmin]'); await pg.waitForTimeout(300);
ok(await pg.locator('[data-ex="iso"]').isVisible(), 'tocar no Lux abre o painel');
await pg.screenshot({ path: `${SHOTS}/lux-4-tel.png` });
console.log('erros:', errs);
await b.close();

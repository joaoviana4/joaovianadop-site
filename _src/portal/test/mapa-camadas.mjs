// Teste: camadas (ligar/desligar luzes), versões do mapa, Tab (só o mapa), sol em interior e a câmara a dar o norte. Dados inventados.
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
  { id: 'a0000000-0000-4000-8000-000000000007', project_id: P, category: 'modifier', name: 'Grelha 40°', brand: '', qty: 1, specs: { mod: 'grid', size_m: 0.9 }, position: 7, created_at: now },
  { id: 'a0000000-0000-4000-8000-000000000008', project_id: P, category: 'modifier', name: 'Abas (barndoors) 4 folhas', brand: '', qty: 1, specs: { mod: 'barndoors', size_m: 0.3 }, position: 8, created_at: now },
  { id: 'a0000000-0000-4000-8000-000000000009', project_id: P, category: 'modifier', name: 'Frame 4x4', brand: '', qty: 1, specs: { mod: 'frame', size_m: 1.2, fabric: 'Full Grid Cloth' }, position: 9, created_at: now },
];
const LOC = 'e0000000-0000-4000-8000-000000000001';
const items = [
  { id: 'p1', kind: 'person', x: 0, y: 0, rot: 90, name: 'Ana' },
  { id: 'p2', kind: 'person', x: 5, y: 0, rot: 90, name: 'Rui' },
  { id: 'p3', kind: 'person', x: -0.26, y: -1.17, rot: 90, name: 'Zé' },
  { id: 'w1', kind: 'set', piece: 'parede', x: 0, y: -2.4, rot: 0, w: 7, h: 0.15 },
  { id: 'j1', kind: 'set', piece: 'janela', x: 0.6, y: -2.4, rot: 0, w: 1.2, h: 0.15 },
  { id: 'l1', kind: 'light', gear_id: LIGHT, x: -2.2, y: -1.4, rot: 33, intensity: 60, cct: 3200, height: 2.2, tilt: -12 },
  { id: 'c1', kind: 'camera', gear_id: CAM, lens_id: LENS, focal: 35, code: '1.1', x: 0.2, y: 3.4, rot: -90, height: 1.5, tilt: 0 },
];
const db = {
  profiles: [{ id: UID, display_name: 'Ana Teste', role: 'admin', color: '#1E2AD4', prefs: {} }],
  projects: [{ id: P, community_id: null, name: 'Curta de teste', kind: 'ficcao', status: 'active', stage: 'pre', is_central: false, departments: [{ id: 'imagem', name: 'Imagem', color: '#4F7BFF' }], created_by: UID, created_at: now, updated_at: now, layouts: { stages: ['pre'] }, modules: { list: [], removed: [] }, lead_ids: [], deleted_at: null }],
  project_members: [], tasks: [], tool_folders: [], push_subscriptions: [], calendar_feeds: [], gear, scenes: [], shots: [],
  locations: [{ id: LOC, project_id: P, name: 'Casa de teste', info: { address: 'Rua de Teste 1, Lisboa', geo: { lat: 38.7223, lng: -9.1393, label: 'Lisboa', q: 'Rua de Teste 1, Lisboa' } } }],
  characters: [{ id: 'ch000000-0000-4000-8000-000000000001', project_id: P, name: 'Ana', position: 0, info: { wardrobe: { measures: { altura: '1,62' } } } }, { id: 'ch000000-0000-4000-8000-000000000002', project_id: P, name: 'Rui', position: 1, info: {} }],
  boards: [{ id: LM, project_id: P, kind: 'lightmap', title: 'Mapa de teste', group_id: 'imagem', data: { items, location_id: LOC }, position: 0, parent_id: null, created_at: now, updated_at: now }],
};
const rpc = { project_boot: (a, d) => ({ project: d.projects[0], fin: null, grant: false, nScripts: 1, canEdit: true, tl: null, folders: [], boards: d.boards.map((b) => ({ id: b.id, kind: b.kind, title: b.title, position: 0, parent_id: null, group_id: b.group_id, folder_id: null, created_at: now })) }), can_edit_project: () => true, can_create_projects: () => true };
const log = [];
const { b, page, errs } = await launch(db, { rpc, log, args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--ignore-gpu-blocklist'] });
const ok = (c, m) => { console.log((c ? '✓ ' : '✗ ') + m); if (!c) process.exitCode = 1; };
const pg = await page(B + `#/p/${P}/f/${LM}`); await pg.waitForTimeout(3500);
const at = async (mx, my) => pg.evaluate(([mx2, my2]) => { const g = document.querySelector('[data-svg] > g'); const m = g.getAttribute('transform').match(/translate\(([-\d.]+) ([-\d.]+)\) scale\(([-\d.]+)\)/); const r = document.querySelector('[data-svg]').getBoundingClientRect(); return { x: r.left + +m[1] + mx2 * +m[3], y: r.top + +m[2] + my2 * +m[3] }; }, [mx, my]);
const clickAt = async (mx, my) => { const q = await labAt(mx, my); await pg.mouse.click(q.x, q.y); await pg.waitForTimeout(200); };
const GRID = 'a0000000-0000-4000-8000-000000000007', DOORS = 'a0000000-0000-4000-8000-000000000008', FRAME = 'a0000000-0000-4000-8000-000000000009';
const luxLabel = async (name) => pg.evaluate((n) => { const t = [...document.querySelectorAll('[data-svg] text')]; const i = t.findIndex((x) => x.textContent.split(' · ')[0] === n); return t.slice(i + 1).find((x) => / lx|sem luz/.test(x.textContent))?.textContent || ''; }, name);
const luxNum = (s) => { const m = s.match(/([\d.,\s]+)(mil)? lx/); if (!m) return 0; return parseFloat(m[1].replace(/\s/g, '').replace(',', '.')) * (m[2] ? 1000 : 1); };





const lastSave = () => log.filter((x) => x.patch === 'boards').pop()?.body?.data || {};
const nSaves = () => log.filter((x) => x.patch === 'boards').length;
const waitSave = async (n0) => { for (let i = 0; i < 40 && nSaves() <= n0; i++) await pg.waitForTimeout(100); };
// camadas
await pg.click('[data-layers-t]'); await pg.waitForTimeout(300);
let lay = await pg.locator('[data-layers]').innerText();
ok(/1 de 1 ligadas/.test(lay) && /L1/.test(lay), `camadas: ${lay.replace(/\n/g, ' | ')}`);
await pg.click('[data-lux]'); await pg.waitForTimeout(600);
const anaLux = async (who = 'Ana') => pg.evaluate((w) => { const t = [...document.querySelectorAll('[data-svg] text')]; const i = t.findIndex((x) => x.textContent.startsWith(w)); return t.slice(i + 1).find((x) => / lx|sem luz/.test(x.textContent))?.textContent || ''; }, who);
const a1 = await anaLux();
const cam = async () => { if (!(await pg.locator('[data-layers]').isVisible())) { await pg.click('[data-layers-t]'); await pg.waitForTimeout(300); } }; // um painel de cada vez
await cam(); let n0 = nSaves(); await pg.click('[data-layeye="l1"]'); await waitSave(n0);
const a2 = await anaLux(); const D = lastSave();
ok(D.items.find((x) => x.id === 'l1')?.off === true && /sem luz/.test(a2) && a1 !== a2, `desligar L1: Ana ${a1} → ${a2}`);
ok(await pg.locator('[data-svg] [data-id="l1"].off').count() === 1, 'a L1 fica apagada no mapa');
await cam(); n0 = nSaves(); await pg.click('[data-layeye="l1"]'); await waitSave(n0);
ok(!lastSave().items.find((x) => x.id === 'l1')?.off && (await anaLux()) === a1, `voltar a ligar: ${await anaLux()}`);
await pg.click('[data-lux]'); await pg.waitForTimeout(300);
// versões
await pg.click('[data-versb]'); await pg.waitForTimeout(300);
ok(await pg.locator('[data-versp] .lm-vers-r.on input').inputValue() === 'Versão 1', 'pop-up das versões');
await pg.click('[data-vnew]'); await pg.waitForTimeout(400);
await pg.fill('[data-versp] .lm-vers-r.on input', 'Nublado'); await pg.press('[data-versp] .lm-vers-r.on input', 'Enter'); await pg.waitForTimeout(300);
ok((await pg.locator('[data-vname]').innerText()).trim() === 'Nublado', `nova versão com nome: ${await pg.locator('[data-vname]').innerText()}`);
// mexer só nesta versão: desligar a L1
await cam(); n0 = nSaves(); await pg.click('[data-layeye="l1"]'); await waitSave(n0);
let S1 = lastSave(); ok(S1.versions?.length === 2 && S1.items.find((x) => x.id === 'l1')?.off && !S1.vdata[S1.versions[0].id].items.find((x) => x.id === 'l1')?.off, `versões guardadas: ${S1.versions.map((v) => v.name).join(', ')}`);
// voltar à versão 1
n0 = nSaves(); if (!(await pg.locator('[data-versp]').isVisible())) { await pg.click('[data-versb]'); await pg.waitForTimeout(300); } await pg.click(`[data-vgo="${S1.versions[0].id}"]`); await waitSave(n0);
S1 = lastSave(); ok(S1.vid === S1.versions[0].id && !S1.items.find((x) => x.id === 'l1')?.off && (await pg.locator('[data-vname]').innerText()).trim() === 'Versão 1', 'trocar para a Versão 1: L1 ligada outra vez');
await pg.screenshot({ path: `${SHOTS}/vers-1.png` });
await pg.click('[data-versx]');
// Tab: só o mapa
await pg.locator('.lm-canvas').focus(); await pg.keyboard.press('Tab'); await pg.waitForTimeout(300);
const hid = await pg.evaluate(() => ['.lm-actions', '.lm-tools', '.lm-left', '.crumbs'].map((q) => { const e = document.querySelector(q); return e ? getComputedStyle(e).display : 'x'; }));
ok(hid.every((x) => x === 'none' || x === 'x') && await pg.locator('.pv-mark').isVisible(), `Tab esconde tudo (fica o símbolo): ${hid}`);
await pg.screenshot({ path: `${SHOTS}/tab-1.png` });
await pg.keyboard.press('Tab'); await pg.waitForTimeout(300);
ok(await pg.locator('.lm-actions').isVisible(), 'Tab outra vez mostra tudo');
// sol: interior, e a câmara a dar o norte
await pg.click('[data-sunb]'); await pg.waitForSelector('[data-sun-info]', { timeout: 15000 }).catch(() => {});
const setK = async (k, v) => { await pg.evaluate(([kk, vv]) => { const i = document.querySelector(`[data-sun-k="${kk}"]`); i.value = String(vv); i.dispatchEvent(new Event(i.type === 'range' ? 'input' : 'change', { bubbles: true })); }, [k, v]); await pg.waitForTimeout(500); };
await setK('date', '2026-12-18'); await setK('time', '15:00');
ok(await pg.locator('[data-sun-k="ie"]').inputValue() === 'int', 'décor com janela na planta: interior');
await setK('camdir', 180); // a câmara 1.1 aponta para sul
let t = (await pg.locator('[data-sunp]').innerText()).replace(/\u00a0/g, ' ');
ok(/1\.1 aponta para S:/.test(t) && Math.abs(+(await pg.locator('[data-sun-k="north"]').inputValue())) === 180, `câmara para sul → norte ${await pg.locator('[data-sun-k="north"]').inputValue()}°`);
await pg.click('[data-lux]'); await pg.waitForTimeout(600); await pg.click('[data-sunb]'); await pg.waitForSelector('[data-sun-info]', { timeout: 15000 }); // o Lux fechou o Sol: volta a abrir-se (o Lux encolhe)
await pg.waitForTimeout(900);
const num = (s) => { const m = s.match(/([\d.,\s]+)(mil)? lx/); return m ? parseFloat(m[1].replace(/\s/g, '').replace(',', '.')) * (m[2] ? 1000 : 1) : 0; };
const rI = num(await anaLux('Rui')), zI = num(await anaLux('Zé'));
await setK('ie', 'ext'); await pg.waitForTimeout(400);
const rE = num(await anaLux('Rui')), zE = num(await anaLux('Zé'));
ok(rE > rI * 5 && rE > 2000, `fora da sala (Rui): interior ${rI} lx · exterior ${rE} lx`);
ok(zI > 2000 && Math.abs(zI - zE) / zE < 0.05, `na mancha da janela (Zé): interior ${zI} lx · exterior ${zE} lx`);
await setK('ie', 'int');
await pg.screenshot({ path: `${SHOTS}/sol-int.png` });
// 3D: a parede abre o vão da janela e, em interior, há teto
await pg.click('[data-sunx]'); await pg.click('[data-lux]'); await pg.click('[data-map3d]'); await pg.waitForSelector('.lm-3dmap canvas', { timeout: 30000 }); await pg.waitForTimeout(2500);
await pg.selectOption('[data-m3cam]', 'c1'); await pg.waitForTimeout(1200);
await pg.screenshot({ path: `${SHOTS}/sol-3d-cam.png` });
await pg.locator('.lm-3dmap').focus(); await pg.keyboard.press('7'); await pg.waitForTimeout(800);
await pg.screenshot({ path: `${SHOTS}/sol-3d-cima.png` });
console.log('erros:', errs.filter((e) => !/deprecated|ERR_|net::|Failed to load resource/.test(e)));
await b.close();

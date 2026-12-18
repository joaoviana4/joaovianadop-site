// Teste: encaixes (o que encaixa em cada luz, adaptadores, abas próprias) e spot/flood (fresnel na luz e no aparelho). Dados inventados.
// Dados inventados (equipamento, pessoas, décor).
import { launch, UID } from './mock.mjs';
const B = 'http://localhost:4176/studio/', SHOTS = process.env.SHOTS || '/tmp';
const P = 'f0000000-0000-4000-8000-000000000001', now = new Date().toISOString();
const LM = 'b0000000-0000-4000-8000-0000000000c1';
const CAM = 'a0000000-0000-4000-8000-000000000001', LENS = 'a0000000-0000-4000-8000-000000000002';
const C = (n) => `a0000000-0000-4000-8000-0000000000${String(n).padStart(2, '0')}`;
const S80 = C(3), F10 = C(5), DOME = C(6), CF4 = C(7), ABCF4 = C(8), L7 = C(9), GRID = C(10), ADAPT = C(11);
const gear = [
  { id: CAM, project_id: P, category: 'camera', name: 'FX30', brand: 'Sony', qty: 1, specs: { format: 'Super 35', sensor_w: 23.3 }, position: 1, created_at: now },
  { id: LENS, project_id: P, category: 'lens', name: 'Primes', brand: 'Teste', qty: 1, specs: { focals: [24, 35, 50], tstop: 'T2.0' }, position: 2, created_at: now },
  { id: S80, project_id: P, category: 'light', name: 'STORM 80c', brand: 'Aputure', qty: 2, specs: { type: 'COB / LED pontual', watts: 100, cct: [1800, 20000], color: 'rgb', beam: 35 }, position: 3, created_at: now },
  { id: L7, project_id: P, category: 'light', name: 'L7-C', brand: 'ARRI', qty: 1, specs: { type: 'Fresnel', watts: 160, cct: [2800, 10000], color: 'rgb', beam: 30 }, position: 4, created_at: now },
  { id: F10, project_id: P, category: 'modifier', name: 'F10 Fresnel', brand: 'Aputure', qty: 1, specs: { mod: 'fresnel', size_m: 0.3 }, position: 5, created_at: now },
  { id: DOME, project_id: P, category: 'modifier', name: 'Light Dome II', brand: 'Aputure', qty: 1, specs: { mod: 'softbox', size_m: 0.9 }, position: 6, created_at: now },
  { id: CF4, project_id: P, category: 'modifier', name: 'CF4 Fresnel', brand: 'Aputure', qty: 1, specs: { mod: 'fresnel', size_m: 0.1 }, position: 7, created_at: now },
  { id: ABCF4, project_id: P, category: 'modifier', name: 'Abas CF4 (8 folhas)', brand: 'Aputure', qty: 1, specs: { mod: 'barndoors', size_m: 0.14 }, position: 8, created_at: now },
  { id: GRID, project_id: P, category: 'modifier', name: 'Grelha 40°', brand: '', qty: 1, specs: { mod: 'grid', size_m: 0.9 }, position: 9, created_at: now },
];
if (process.env.ADAPT) gear.push({ id: ADAPT, project_id: P, category: 'modifier', name: 'Adaptador Mini ProLock → Bowens (STORM 80c)', brand: 'Aputure', qty: 1, specs: { mod: 'adapter', size_m: 0.1, from: 'mini', to: 'bowens' }, position: 10, created_at: now });

const items = [
  { id: 'p1', kind: 'person', x: 0, y: 0, rot: 90, name: 'Ana' },
  { id: 'l1', kind: 'light', gear_id: S80, x: -2, y: -1.2, rot: 31, intensity: 100, cct: 5600, height: 1.6, tilt: 0 },
  { id: 'l2', kind: 'light', gear_id: L7, x: 2, y: -1.2, rot: 149, intensity: 100, cct: 3200, height: 1.6, tilt: 0 },
  { id: 'l3', kind: 'light', gear_id: S80, mod_id: F10, x: 0, y: -2.5, rot: 90, intensity: 100, cct: 5600, height: 1.6, tilt: 0 },
  { id: 'c1', kind: 'camera', gear_id: CAM, lens_id: LENS, focal: 35, code: '1.1', x: 0, y: 3.4, rot: -90, height: 1.5, tilt: 0 },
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
const { b, page, errs } = await launch(db, { rpc, log, args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--ignore-gpu-blocklist'] });
const ok = (c, m) => { console.log((c ? '✓ ' : '✗ ') + m); if (!c) process.exitCode = 1; };
const pg = await page(B + `#/p/${P}/f/${LM}`); await pg.waitForTimeout(3500);
const at = async (mx, my) => pg.evaluate(([mx2, my2]) => { const g = document.querySelector('[data-svg] > g'); const m = g.getAttribute('transform').match(/translate\(([-\d.]+) ([-\d.]+)\) scale\(([-\d.]+)\)/); const r = document.querySelector('[data-svg]').getBoundingClientRect(); return { x: r.left + +m[1] + mx2 * +m[3], y: r.top + +m[2] + my2 * +m[3] }; }, [mx, my]);
const clickAt = async (mx, my) => { const q = await at(mx, my); await pg.mouse.click(q.x, q.y); await pg.waitForTimeout(200); };
const luxLabel = async (name) => pg.evaluate((n) => { const t = [...document.querySelectorAll('[data-svg] text')]; const i = t.findIndex((x) => x.textContent.split(' · ')[0] === n); return t.slice(i + 1).find((x) => / lx|sem luz/.test(x.textContent))?.textContent || ''; }, name);
const luxNum = (s) => { const m = s.match(/([\d.,\s]+)(mil)? lx/); if (!m) return 0; return parseFloat(m[1].replace(/\s/g, '').replace(',', '.')) * (m[2] ? 1000 : 1); };


const selectItem = async (id) => { await pg.evaluate((i) => { const el = document.querySelector(`[data-svg] [data-id="${i}"]`); const r = el.getBoundingClientRect(); const o = { bubbles: true, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2, pointerId: 1 }; el.dispatchEvent(new PointerEvent('pointerdown', o)); window.dispatchEvent(new PointerEvent('pointerup', o)); }, id); await pg.waitForTimeout(250); };
const props = async () => (await pg.locator('.lm-props').innerText()).replace(/\u00a0|\u202f/g, ' ');

const optsOf = (k) => pg.$$eval(`.lm-props select[data-k="${k}"] option`, (os) => os.map((o) => ({ t: o.textContent, v: o.value, off: o.disabled, g: o.parentElement.tagName === 'OPTGROUP' ? o.parentElement.label : '' })));
const axis = (s) => { const m = s.match(/No eixo ([\d.,\s]+)(mil )?lx a 1 m/); return m ? parseFloat(m[1].replace(/\s/g, '').replace('.', '').replace(',', '.')) * (m[2] ? 1000 : 1) : 0; };
const setSpot = async (v) => { await pg.evaluate((x) => { const r = document.querySelector('.lm-props input[data-k="spot"]'); r.value = String(x); r.dispatchEvent(new Event('input', { bubbles: true })); }, v); await pg.waitForTimeout(350); };
const beamDrawn = async (id) => pg.evaluate((i) => { const p = document.querySelector(`[data-svg] [data-id="${i}"] path[d^="M0 0 L"]`); if (!p) return null; const n = p.getAttribute('d').match(/-?[\d.]+/g).map(Number); return Math.round((Math.atan2(n[10], n[9]) - Math.atan2(n[3], n[2])) * 180 / Math.PI); }, id);
if (!process.env.ADAPT) {
  // 1. STORM 80c: só deixa o que encaixa em Mini ProLock
  await selectItem('l1');
  let o = await optsOf('mod_id');
  const f10 = o.find((x) => /F10/.test(x.t)), dome = o.find((x) => /Light Dome II/.test(x.t)), cf4 = o.find((x) => /CF4 Fresnel/.test(x.t));
  ok(f10?.off && /pesado demais/.test(f10.t) && /Não encaixa/.test(f10.g), `F10 no 80c: ${f10?.t}`);
  ok(dome?.off && /precisa do adaptador Mini ProLock → Bowens/.test(dome.t), `Light Dome II no 80c: ${dome?.t}`);
  ok(cf4 && !cf4.off, `CF4 no 80c: ${cf4?.t}`);
  let a = await optsOf('acc_id');
  ok(a.find((x) => /Abas CF4/.test(x.t))?.off && /só vai no CF4 Fresnel/.test(a.find((x) => /Abas CF4/.test(x.t)).t), `abas do CF4 sem o CF4: ${a.find((x) => /Abas CF4/.test(x.t))?.t}`);
  // 2. CF4: spot/flood 15–40°, abas do CF4 passam a encaixar
  await pg.selectOption('.lm-props select[data-k="mod_id"]', CF4); await pg.waitForTimeout(400);
  const rg = await pg.$eval('.lm-props input[data-k="spot"]', (r) => [r.min, r.max]).catch(() => null);
  ok(rg && rg[0] === '15' && rg[1] === '40', `spot/flood do CF4: ${rg}`);
  a = await optsOf('acc_id'); ok(a.find((x) => /Abas CF4/.test(x.t)) && !a.find((x) => /Abas CF4/.test(x.t)).off, 'abas do CF4 encaixam no CF4');
  ok(a.find((x) => /Grelha/.test(x.t))?.off, 'grelha não vai no fresnel');
  await setSpot(15); const sp = axis(await props()), bS = await beamDrawn('l1');
  await setSpot(40); const fl = axis(await props()), bF = await beamDrawn('l1');
  // ficha: CF4 no 80c, 1 m 3200K: spot 34 625 lx, flood 11 981 lx contra 19 443 com o refletor; o Studio usa 17 500 cd com o refletor
  const want = (st) => 17500 * 2 ** st;
  ok(Math.abs(sp - want(0.83)) / want(0.83) < 0.04 && Math.abs(fl - want(-0.7)) / want(-0.7) < 0.04, `CF4 em spot ${sp} lx, em flood ${fl} lx (ficha ×0,9: ${Math.round(want(0.83))} / ${Math.round(want(-0.7))})`);
  ok(bS === 15 && bF === 40, `cone no mapa: spot ${bS}°, flood ${bF}°`);
  await setSpot(25); const mid = axis(await props());
  ok(mid < sp && mid > fl, `a meio (25°): ${mid} lx`);
  // 3. ARRI L7-C: spot/flood do próprio aparelho, com a ficha (3 m a 3200K: 6689 / 1980 / 807 lx)
  await selectItem('l2');
  const r2 = await pg.$eval('.lm-props input[data-k="spot"]', (r) => [r.min, r.max]).catch(() => null);
  ok(r2 && r2[0] === '15' && r2[1] === '50', `L7-C tem spot/flood próprio: ${r2}`);
  await setSpot(15); const l7s = axis(await props()); await setSpot(30); const l7m = axis(await props()); await setSpot(50); const l7f = axis(await props());
  ok(Math.abs(l7s - 60201) < 700 && Math.abs(l7f - 7263) < 100, `L7-C a 1 m: spot ${l7s} lx, flood ${l7f} lx (ficha ×9: 60201 / 7263)`);
  ok(Math.abs(l7m - 1980 * 9) / (1980 * 9) < 0.06, `L7-C a 30°: ${l7m} lx (ficha 17 820)`);
  // 4. combinação antiga que não encaixa: aviso
  await selectItem('l3');
  const p3 = await props(); ok(/F10 Fresnel não encaixa em Aputure STORM 80c/.test(p3), `aviso: ${(p3.match(/[^\n]*não encaixa em[^\n]*/) || [''])[0]}`);
  await pg.screenshot({ path: `${SHOTS}/enc-1.png` });
} else {
  // com o adaptador na lista: domes Bowens leves passam, fresnéis Bowens não
  await selectItem('l1');
  const o = await optsOf('mod_id');
  const dome = o.find((x) => /Light Dome II/.test(x.t)), f10 = o.find((x) => /F10/.test(x.t));
  ok(dome && !dome.off && /com adaptador/.test(dome.t), `com o adaptador: ${dome?.t}`);
  ok(f10?.off, `F10 continua a não dar: ${f10?.t}`);
}
console.log('erros:', errs.filter((e) => !/deprecated/.test(e)));
await b.close();

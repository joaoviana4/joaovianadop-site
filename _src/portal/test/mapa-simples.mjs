// Teste: o mapa de luz como as pessoas o veem (modo simples): leitura T na pessoa, Sol em duas réguas, menu Mais, um painel de
// cada vez, nada tapado, sem Lux nem mapa de calor. Dados inventados.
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
const { b, page, errs } = await launch(db, { rpc, log, pro: false, args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--ignore-gpu-blocklist'] });
const ok = (c, m) => { console.log((c ? '✓ ' : '✗ ') + m); if (!c) process.exitCode = 1; };

const pg = await page(B + `#/p/${P}/f/${LM}`); await pg.waitForTimeout(3500);
// rectângulos visíveis dos painéis (os da coluna da esquerda cortados pela própria coluna, que rola)
const rects = () => pg.evaluate(() => {
  const vis = (el) => el && !el.hidden && el.offsetParent && el.offsetWidth > 0 && el.offsetHeight > 0 && getComputedStyle(el).display !== 'none';
  const R = (el) => { const r = el.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom }; };
  const out = [];
  const add = (name, el, clip) => { if (!vis(el)) return; let r = R(el); if (clip) r = { l: Math.max(r.l, clip.l), t: Math.max(r.t, clip.t), r: Math.min(r.r, clip.r), b: Math.min(r.b, clip.b) }; if (r.r - r.l > 2 && r.b - r.t > 2) out.push({ name, ...r }); };
  add('ajuda3d', document.querySelector('.lm-3dhelp'));
  add('câmara', document.querySelector('[data-cv]'));
  const left = document.querySelector('[data-left]');
  if (vis(left)) { const c = R(left); [...left.children].forEach((ch) => add('esq:' + (ch.dataset.sunp !== undefined ? 'sol' : ch.className.split(' ')[0]), ch, c)); }
  add('direita', document.querySelector('[data-props]'));
  add('barra', document.querySelector('.lm-tools'));
  add('movimento', document.querySelector('[data-animbar]'));
  add('versões', document.querySelector('[data-versp]'));
  add('aviso', document.getElementById('toast'));
  return out;
});
const overlaps = (rs) => { const o = []; for (let i = 0; i < rs.length; i++) for (let j = i + 1; j < rs.length; j++) { const a = rs[i], c = rs[j]; const w = Math.min(a.r, c.r) - Math.max(a.l, c.l), h = Math.min(a.b, c.b) - Math.max(a.t, c.t); if (w > 1 && h > 1) o.push(`${a.name}×${c.name} (${Math.round(w)}×${Math.round(h)})`); } return o; };
const check = async (label) => { await pg.waitForTimeout(500); const rs = await rects(); const o = overlaps(rs); ok(!o.length, `${label}: ${rs.map((r) => r.name).join(', ')}${o.length ? ' — tapam-se: ' + o.join('; ') + ' ' + JSON.stringify(rs.map((r) => [r.name, Math.round(r.l), Math.round(r.t), Math.round(r.r), Math.round(r.b)])) : ''}`); return rs; };

// um painel de cada vez: abre todos, um a seguir ao outro, e vê quais ficaram
const abertos = () => pg.evaluate(() => { const v = (q) => { const e = document.querySelector(q); return !!e && !e.hidden && e.getBoundingClientRect().height > 4; }; return [['sol', v('[data-sunp]')], ['lux', v('[data-luxp]') && !document.querySelector('[data-luxp]').classList.contains('min')], ['camadas', v('[data-layers]')], ['peça', v('[data-props]')], ['lista', v('[data-pop]')], ['versões', v('[data-versp]')], ['legenda', v('[data-drawer]')]].filter((x) => x[1]).map((x) => x[0]); });
const so = async (nome) => { await pg.waitForTimeout(350); const l = await abertos(); ok(l.length === 1 && l[0] === nome, `só fica aberto: ${nome}${l.length === 1 && l[0] === nome ? '' : ' — estavam: ' + l.join(', ')}`); };
const sol = async () => { if (!(await pg.locator('[data-sunp]').isVisible())) { await pg.click('[data-sunb]'); await pg.waitForSelector('[data-sun-info]', { timeout: 15000 }).catch(() => {}); } };

const sel = async (id) => { await pg.evaluate((q) => { const c = [...document.querySelectorAll('[data-svg] g[data-id]')].find((g) => g.dataset.id === q); c?.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, clientX: 0, clientY: 0, pointerId: 1 })); window.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 1 })); }, id); await pg.waitForTimeout(500); };
const T = async () => (await pg.locator('[data-props] .lm-t b').first().innerText());
await pg.setViewportSize({ width: 1440, height: 820 }); await pg.waitForTimeout(500);
ok(!(await pg.locator('[data-lux]').isVisible()) && !(await pg.locator('[data-png]').isVisible()) && (await pg.locator('.lm-tools > button:visible').count()) === 6, 'em baixo só 6 botões; Lux e PNG fora da barra de cima');
ok(/T\d/.test(await pg.locator('[data-svg]').innerHTML()) && !(await pg.locator('[data-svg] image').count()) && !/ lx/.test(await pg.locator('[data-svg]').innerHTML()), 'no mapa, a pessoa mostra o T; sem lux e sem mapa de calor');
await pg.screenshot({ path: `${SHOTS}/simples-1.png` });
await sel('p1'); await so('peça'); const t1 = await T(); ok(/^T[\d.]+$/.test(t1) && !/lx|Contraste/.test(await pg.locator('[data-props]').innerText()), `pessoa: ${t1}, e mais nada sobre a luz`); await pg.screenshot({ path: `${SHOTS}/simples-pessoa.png` });
await sel('l1'); await so('peça'); await pg.locator('[data-props] [data-k="intensity"]').evaluate((e) => { e.value = 15; e.dispatchEvent(new Event('input', { bubbles: true })); }); await pg.waitForTimeout(400); const t2 = await T(); ok(parseFloat(t2.slice(1)) < parseFloat(t1.slice(1)), `baixar a luz muda a leitura: ${t1} → ${t2}`); await pg.screenshot({ path: `${SHOTS}/simples-luz.png` });
await sel('c1'); await so('peça'); await check('câmara e a vista dela'); await pg.screenshot({ path: `${SHOTS}/simples-camara.png` });
await pg.click('[data-sunb]'); await pg.waitForSelector('[data-sun-one]', { timeout: 15000 }); await so('sol'); ok(!(await pg.locator('[data-sun-dial]').count()) && (await pg.locator('[data-sunp] input[type=range]:visible').count()) === 2, 'Sol: duas réguas, sem gráfico');
const h = await pg.evaluate(() => document.querySelector('[data-sunp]').offsetHeight); ok(h < 230, `painel do Sol com ${h}px de altura`);
const u1 = await pg.locator('[data-sun-one]').innerText(); await pg.locator('[data-sun-k="tmin"]').evaluate((e) => { e.value = e.max - 100; e.dispatchEvent(new Event('input', { bubbles: true })); }); await pg.waitForTimeout(400); ok(await pg.locator('[data-sun-one]').innerText() !== '', `a frase segue a hora: "${u1}" → "${await pg.locator('[data-sun-one]').innerText()}"`);
await check('Sol'); await pg.screenshot({ path: `${SHOTS}/simples-sol.png` }); await pg.click('[data-sunx]'); await pg.waitForTimeout(300); ok(/Sol \d\d:\d\d/.test(await pg.locator('[data-sunb]').innerText()) && !(await pg.locator('[data-sundial]').isVisible()), `a hora fica no botão: ${(await pg.locator('[data-sunb]').innerText()).trim()}`);
await pg.click('[data-moreb]'); await pg.waitForTimeout(300); await pg.screenshot({ path: `${SHOTS}/simples-mais.png` }); await pg.click('[data-layers-t]'); await so('camadas'); ok(!(await pg.locator('[data-moremenu]').isVisible()), 'o menu fecha ao escolher'); await pg.click('[data-moreb]'); await pg.click('[data-drawer-t]'); await so('legenda'); await check('legenda');
await pg.click('[data-moreb]'); await pg.click('[data-moremenu] [data-tool="stand"]'); await so('lista'); await pg.keyboard.press('Escape'); await pg.click('[data-tool="light"]'); await so('lista'); await pg.screenshot({ path: `${SHOTS}/simples-lista.png` });
await pg.click('[data-map3d]'); await pg.waitForSelector('.lm-3dmap canvas', { timeout: 30000 }); await pg.waitForTimeout(4000); ok(/Ana · T/.test(await pg.locator('.v3-labs').innerText()), 'no 3D, a pessoa também mostra o T'); await check('3D'); await pg.screenshot({ path: `${SHOTS}/simples-3d.png` });
await pg.setViewportSize({ width: 390, height: 780 }); await pg.click('[data-map3d]'); await pg.waitForTimeout(800); await pg.screenshot({ path: `${SHOTS}/simples-tel.png` });
ok(!errs.length, `sem erros: ${errs.slice(0, 3).join(' | ')}`);
await b.close();

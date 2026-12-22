// Teste: os painéis do mapa de luz não se tapam (vista da câmara, Sol, camadas, Lux, painel da direita, barra de baixo, ajuda do 3D),
// em ecrãs largos e baixos, no 2D e no 3D; o aviso do Tab desaparece ao voltar. Dados inventados.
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
const { b, page, errs } = await launch(db, { rpc, log, args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--ignore-gpu-blocklist'] });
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
const open = async () => {
  if (await pg.locator('[data-luxp]').isVisible()) await pg.click('[data-lux]');
  await pg.click('[data-tool="light"]'); await so('lista'); await pg.click('[data-tool="camera"]'); await so('lista');
  await sol(); await so('sol'); await pg.click('[data-lux]'); await so('lux'); if (await pg.locator('[data-layers]').isVisible()) await pg.click('[data-layers-t]'); await pg.click('[data-layers-t]'); await so('camadas');
  await pg.click('[data-drawer-t]'); await so('legenda'); await pg.click('[data-versb]'); await so('versões'); await sol(); await so('sol');
};
for (const [w, h] of [[1833, 828], [1440, 900], [1280, 720]]) {
  await pg.setViewportSize({ width: w, height: h }); await pg.waitForTimeout(400);
  await open();
  // a câmara selecionada (painel da direita) e a vista da câmara aberta
  await pg.evaluate(() => { const c = [...document.querySelectorAll('[data-svg] g[data-id]')].find((g) => g.dataset.id === 'c1'); c?.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, clientX: 0, clientY: 0, pointerId: 1 })); window.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 1 })); });
  await pg.waitForTimeout(400);
  await so('peça'); ok(await pg.locator('[data-cv]').isVisible(), 'e a vista da câmara fica ao lado');
  await check(`2D ${w}×${h}`);
  if (w === 1833) await pg.screenshot({ path: `${SHOTS}/paineis-2d.png` });
}
// 3D com tudo aberto, no ecrã baixo do print
await pg.setViewportSize({ width: 1833, height: 828 }); await pg.waitForTimeout(300);
await pg.click('[data-map3d]'); await pg.waitForSelector('.lm-3dhelp', { timeout: 20000 }); await pg.waitForTimeout(2500);
await open();
await check('3D 1833×828');
await pg.screenshot({ path: `${SHOTS}/paineis-3d.png` });
// a ajuda aberta (Comandos) empurra o resto para baixo
await pg.click('.lm-3dhelp summary'); await pg.waitForTimeout(300);
await check('3D com os comandos abertos');
await pg.click('.lm-3dhelp summary');
// a vista da câmara em 3D (mais larga) e ampliada
const v3 = pg.locator('[data-cv] [data-cv3d]');
if (await v3.count()) { await v3.click(); await sol(); await pg.waitForTimeout(2500); await check('vista da câmara em 3D'); await pg.screenshot({ path: `${SHOTS}/paineis-v3.png` });
  await pg.click('[data-v3big]'); await pg.waitForTimeout(600); const rs = await check('vista da câmara ampliada');
  ok(!rs.some((r) => r.name.startsWith('esq:')), 'ampliada: a coluna da esquerda sai do caminho');
  await pg.click('[data-v3big]'); await pg.waitForTimeout(600); const rs2 = await rects(); ok(rs2.some((r) => r.name === 'esq:sol'), 'reduzida: a coluna volta');
  await pg.click('[data-cv] [data-cv2d]').catch(() => {}); await pg.waitForTimeout(800); }
await pg.setViewportSize({ width: 1280, height: 720 }); await check('3D 1280×720');
// sem lugar para mais colunas, o sol encolhe (e rola por dentro) mas continua inteiro no ecrã
const sp = await pg.evaluate(() => { const e = document.querySelector('[data-sunp]'), r = e.getBoundingClientRect(); return { h: Math.round(r.height), b: Math.round(r.bottom), vh: innerHeight, ov: getComputedStyle(e).overflowY, sh: e.scrollHeight }; });
ok(sp.h >= 140 && sp.b <= sp.vh && sp.ov === 'auto', `o sol continua usável: ${sp.h}px de altura (conteúdo ${sp.sh}px, rola)`);
await pg.screenshot({ path: `${SHOTS}/paineis-3d-1280.png` });
// Tab, Tab: o aviso some e não fica por cima da barra
await pg.locator('.lm-canvas').focus().catch(() => {});
await pg.keyboard.press('Tab'); await pg.waitForTimeout(250); ok(await pg.locator('#toast').isVisible(), 'Tab: aviso "Só o mapa"');
await pg.keyboard.press('Tab'); await pg.waitForTimeout(250); ok(!(await pg.locator('#toast').isVisible()), 'Tab outra vez: o aviso desaparece com as ferramentas de volta');
// um aviso qualquer fica por cima da barra, não em cima dela
await pg.evaluate(() => { const t = document.getElementById('toast'); t.textContent = 'Aviso de teste'; t.hidden = false; });
const tr = await pg.evaluate(() => { const a = document.getElementById('toast').getBoundingClientRect(), b = document.querySelector('.lm-tools').getBoundingClientRect(); return { ab: a.bottom, bt: b.top }; });
ok(tr.ab <= tr.bt, `avisos por cima da barra de baixo (${Math.round(tr.ab)} ≤ ${Math.round(tr.bt)})`);
ok(!errs.length, `sem erros: ${errs.slice(0, 3).join(' | ')}`);
await b.close();

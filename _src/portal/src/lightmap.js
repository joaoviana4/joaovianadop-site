import { setModel, setZ, setCol, MATS, FLOORS, CURTAINS, isCurtain } from './setgeo.js';
import { collabDoc } from './collab.js';
import { savePng, sb, esc, toast, modal, confirmBox, ICON, signedUrl } from './lib.js';
import { newLightmapData } from './lmdata.js';
import { decorSets, sceneDecor, withRoom } from './decorsala.js';
import { takeFlag, createBase } from './decor3d.js';
import { loadGear, addGearModal, gearName, specLine, lensFocals, MOD_KINDS, FABRICS, CATALOG, loadCatalog } from './gear.js';
import { makeHistory, bindUndoKeys } from './tablekit.js';
import { camView, pathLen, schedule, stateAt, SPEED_LABEL, lensInfo } from './blocking.js';
import { modImpact, ON_LIGHT, ACCESSORY, PLACED, fab, SURFACES, NETS, impactLine, beamOf, fixtureFocus, spotAngle } from './modifiers.js';
import { mountFit, accFit } from './mounts.js';
import { loadActors, lookOf, actorFor, editActor, actorsModal } from './actors.js';
import { KINDS as LOOK_KINDS, HAIRS, HAIR_COLORS, SKINS as LOOK_SKINS, OUTFITS, defaultLook } from './looks.js';
import { sunPos, zonedToUtc, dayInfo, sunLux, sunCct, rumo, bearingOfRot, rotOfBearing, sunTravelRot, sunVsCamera, placeInfo, tiles, UNDER, windowPatch, windowHours, timeForScene, SKIES, toMin, fromMin } from './sunplace.js';
import { buildScene, lightAt, facing, FACE_H, DEF_EXPO, T_STOPS, luxFor, stopFor, tLabel, stopsLabel, fmtLux, sourceSeen, heatImage, BANDS, native } from './photometry.js';

// Mapa de luz (planta vista de cima) para DF e gaffers.
// · As luzes, câmaras, objetivas e modificadores vêm da lista de Equipamento do projeto.
//   Se faz falta mais uma unidade, junta-se primeiro à lista (o mapa pergunta).
// · Cada luz tem intensidade, temperatura dentro do que o aparelho faz, gelatina (muda os K a sério, em mireds),
//   difusão, modificador (muda o feixe), altura, inclinação, canal DMX e se vai a bateria.
// · Contas de consumo: watts, amperes a 230 V, circuitos de 16 A e geradores/baterias da lista.
// · Luz natural (sol, janela, céu), pessoas e peças de décor não precisam de estar na lista.
// · Câmaras = planos: cada câmara pode criar o seu plano na shotlist (ou ligar-se a um), e a lente, o enquadramento
//   estimado e o travelling passam para o plano. Pessoas e câmaras podem ter marcas de movimento, que se animam:
//   cada uma começa no início, com outra ou depois de outra, à sua velocidade; uma câmara pode seguir uma pessoa.
//   A "vista da câmara" mostra o que a câmara selecionada vê (blocking.js).
// · Lux (photometry.js): quanta luz chega à cara de cada pessoa, que diafragma pede, o contraste, e um mapa de calor
//   em stops à volta do diafragma de trabalho. A exposição de referência (ISO, fps, obturador, ND, T) fica no mapa.
// Tudo em metros; grelha de 1 m.

const uid = () => Math.random().toString(36).slice(2, 10);
const rad = (d) => (d * Math.PI) / 180;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const inten = (it) => (it.intensity == null || it.intensity === '' ? 100 : +it.intensity);
const SET = { parede: ['Parede', 4, 0.15], porta: ['Porta', 0.9, 0.1], janela: ['Janela', 1.2, 0.15], mesa: ['Mesa', 1.4, 0.8], sofa: ['Sofá', 2, 0.9], cama: ['Cama', 2, 1.6], cadeira: ['Cadeira', 0.5, 0.5], balcao: ['Balcão', 3, 0.7], armario: ['Armário', 1.2, 0.6], estante: ['Estante', 1, 0.35], tapete: ['Tapete', 2, 1.4], movel: ['Outro móvel', 0.8, 0.5], vao: ['Vão aberto', 1, 0.15], carro: ['Carro', 4.5, 1.8], barco: ['Barco', 4, 1.5] };
const SENSORS = { 'Super 35': 24.89, 'Full frame': 36, 'APS-C': 23.5, 'Micro 4/3': 17.3, '65 mm': 54.12 };
// gelatinas: deslocação em mireds (CTO aquece, CTB arrefece), verde/magenta e ND (paragens de luz)
export const GELS = [['', 'Sem gelatina', 0, 0], ['Full CTO', 'Full CTO', 159, 0], ['3/4 CTO', '3/4 CTO', 124, 0], ['1/2 CTO', '1/2 CTO', 81, 0], ['1/4 CTO', '1/4 CTO', 42, 0], ['1/8 CTO', '1/8 CTO', 20, 0],
  ['Full CTB', 'Full CTB', -131, 0], ['1/2 CTB', '1/2 CTB', -68, 0], ['1/4 CTB', '1/4 CTB', -30, 0], ['1/8 CTB', '1/8 CTB', -12, 0],
  ['Plus Green', 'Plus Green', 0, 0], ['Minus Green', 'Minus Green', 0, 0], ['ND .3', 'ND 0.3 (−1 stop)', 0, 1], ['ND .6', 'ND 0.6 (−2 stops)', 0, 2], ['ND .9', 'ND 0.9 (−3 stops)', 0, 3]];
const NATURAL = { sol: 'Sol', janela: 'Luz de janela', ceu: 'Céu / ambiente' };
const ATTACH = ON_LIGHT; // modificadores que vão montados na luz (softbox, lanterna, fresnel…)
const PLACE = PLACED; // os que se põem no chão do mapa (frames, bandeiras, nets, rebatedores)
const WB_OPTS = [['auto', 'Da luz chave'], ['2700', '2700K'], ['3200', '3200K'], ['4300', '4300K'], ['5600', '5600K'], ['6500', '6500K']];

// temperatura de cor -> cor no ecrã (aproximação de Tanner Helland)
function kColor(k) {
  const t = clamp(k || 5600, 1000, 20000) / 100;
  const r = t <= 66 ? 255 : 329.698727446 * Math.pow(t - 60, -0.1332047592);
  const g = t <= 66 ? 99.4708025861 * Math.log(t) - 161.1195681661 : 288.1221695283 * Math.pow(t - 60, -0.0755148492);
  const b = t >= 66 ? 255 : t <= 19 ? 0 : 138.5177312231 * Math.log(t - 10) - 305.0447927307;
  return `rgb(${[r, g, b].map((v) => Math.round(clamp(v, 0, 255))).join(',')})`;
}
const gelOf = (name) => GELS.find((g) => g[0] === (name || '')) || GELS[0];
export const effK = (k, gel) => { const s = gelOf(gel)[2]; return s ? Math.round((1e6 / (1e6 / k + s)) / 50) * 50 : k; };

export { newLightmapData } from './lmdata.js';

export function lightmapTool(main, p, tool, opts = {}) {
  const { characters = [], base = '' } = opts;
  const data = { items: [], ...(tool.data || {}) };
  const st = { sel: null, view: null, drag: null, anim: null, playing: false, markFor: null, viewCam: null, lux: false }; // o Lux liga-se à mão, de cada vez
  try { st.layers = !!localStorage.getItem('portal-lm-layers'); } catch { /* nada */ }
  let gear = [], shots = [], scenes = [], chars = [], actors = [];
  const shotOf = (id) => shots.find((x) => x.id === id);
  // altura de uma pessoa: a escrita no mapa, ou a da ficha de figurino da personagem com o mesmo nome (Medidas › Altura)
  const parseH = (v) => { const m = String(v ?? '').replace(',', '.').match(/\d+(?:\.\d+)?/); if (!m) return null; let x = +m[0]; if (x > 3) x /= 100; return x >= 0.5 && x <= 2.5 ? x : null; };
  const nm = (v) => String(v || '').trim().toLowerCase();
  const charH = (name) => { const c = name && chars.find((x) => nm(x.name) === nm(name)); return c ? parseH(c.info?.wardrobe?.measures?.altura) : null; };
  const personH = (it) => (+it.h > 0 ? +it.h : (actorFor(it, actors, chars)?.height_cm / 100 || charH(it.name)));
  const withH = (list) => list.map((x) => (x.kind === 'person' ? { ...x, ph: personH(x) || undefined } : x));
  const fmtM = (v) => `${v.toLocaleString('pt-PT', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} m`;
  loadCatalog().then(() => { if (popKind) drawPop(); });
  let saveT;
  // várias pessoas no mesmo mapa de luz: as mudanças juntam-se (collab.js)
  const cdoc = collabDoc({ id: tool.id, at: tool.updated_at || null, get: () => data, redraw: () => draw(), root: main });
  const save = () => { clearTimeout(saveT); saveT = setTimeout(() => cdoc.write(), 500); syncSoon(); roomToDecor(); };
  // sala ou scan feitos no mapa de um plano: se o décor da cena ainda não tem 3D, fica lá guardado também
  let r2d = 0;
  function roomToDecor() {
    if (!data.shot_id || r2d < 0 || document.body.classList.contains('readonly') || !(data.scan?.path || data.items.filter((x) => x.piece === 'parede').length >= 3)) return; clearTimeout(r2d);
    r2d = setTimeout(async () => {
      r2d = -1; const { data: sh } = await sb.from('shots').select('scene_id').eq('id', data.shot_id).maybeSingle(); const lid = data.location_id || (await sceneDecor(sh?.scene_id)); if (!lid) return;
      const has = await decorSets(p.id, lid); if (has.length || has.scan) return;
      const { data: loc } = await sb.from('locations').select('id, name').eq('id', lid).maybeSingle(); if (!loc) return;
      const items = data.items.filter((x) => x.kind === 'set' || (x.kind === 'light' && x.lm && !x.gear_id)).map((x) => ({ ...JSON.parse(JSON.stringify(x)), mq: true }));
      const { error } = await createBase(p, loc, { items, ...(data.scan ? { scan: { ...data.scan } } : {}) }); if (!error) toast(`O 3D ficou guardado também no décor ${loc.name}.`, 5000);
    }, 4000);
  }
  // miniatura do 3D para a página do décor: guarda-se quando a sala mudou, sem mexer em mais nada
  const roomKey = () => { let h = 7; for (const c of JSON.stringify([data.scan?.path || '', data.items.filter((x) => x.kind === 'set' || x.kind === 'light').map((x) => [x.piece, x.x, x.y, x.w, x.h, x.rot, x.color, x.on])])) h = (h * 31 + c.charCodeAt(0)) | 0; return h; };
  function keepThumb() {
    if (!data.location_id || !m3?.thumb || st.v3 || document.body.classList.contains('readonly')) return; const k = roomKey(); if (data.pv3 && data.pv3k === k) return;
    try { const t = m3.thumb(); if (t && t.length > 2500 && t.length < 90000) { data.pv3 = t; data.pv3k = k; cdoc.write({ auto: true }); } } catch { /* sem imagem */ }
  }
  const G = (id) => gear.find((g) => g.id === id);
  // décor trancado: nada dele se escolhe nem se mexe, e a planta mostra só paredes e volumes. As maquetes já nascem trancadas
  const isDecor = (it) => it?.kind === 'set' || (it?.kind === 'light' && +it.lm > 0 && !it.gear_id);
  const locked = () => data.dlock ?? data.items.filter((x) => x.kind === 'set' && x.mq).length >= 12;
  let simple = { k: '', svg: '' };
  function simpleDecor(shown) {
    const S = shown.filter((x) => x.kind === 'set'), k = S.map((s) => [s.id, s.x, s.y, s.rot, s.w, s.h, s.piece]).join(); if (k === simple.k) return simple.svg; const box = (s, a) => `<rect x="${-s.w / 2}" y="${-s.h / 2}" width="${s.w}" height="${s.h}" transform="translate(${s.x} ${s.y}) rotate(${s.rot || 0})" ${a}/>`;
    const wall = S.filter((s) => s.piece === 'parede'), open = S.filter((s) => ['janela', 'porta', 'vao'].includes(s.piece)), big = S.filter((s) => !wall.includes(s) && !open.includes(s) && s.w * s.h >= 0.09 && Math.min(s.w, s.h) >= 0.16 && (setZ(s)[0] < 0.7 || s.w * s.h > 0.5) && setZ(s)[0] < 1.9 && setZ(s)[1] > 0.25).sort((a, b) => b.w * b.h - a.w * a.h);
    // o que está em cima de outra peça maior não conta: só interessa o volume
    const kept = []; for (const s of big) if (!kept.some((q) => { const a = ((q.rot || 0) * Math.PI) / 180, dx = s.x - q.x, dy = s.y - q.y; return Math.abs(dx * Math.cos(a) + dy * Math.sin(a)) < q.w / 2 && Math.abs(-dx * Math.sin(a) + dy * Math.cos(a)) < q.h / 2; })) kept.push(s);
    simple = { k, svg: `<g data-decor pointer-events="none">${kept.map((s) => box(s, 'rx="0.05" fill="#2b2b36" stroke="#4a4a58" stroke-width="0.015"')).join('')}${wall.map((s) => box(s, 'fill="#8f8f9c"')).join('')}${open.map((s) => box(s, `fill="${s.piece === 'janela' ? '#9fc3e6' : '#101017'}" stroke="#8f8f9c" stroke-width="0.02"`)).join('')}</g>` }; return simple.svg;
  }
  const houseLamp = (it) => `<g pointer-events="none"><circle cx="${it.x}" cy="${it.y}" r="0.09" fill="#ffd9a0" fill-opacity="${it.off || it.intensity === 0 ? 0.25 : 0.75}"/><circle cx="${it.x}" cy="${it.y}" r="0.17" fill="none" stroke="#ffd9a0" stroke-opacity="0.35" stroke-width="0.015"/></g>`;
  function dlockUi() {
    const b = main.querySelector('[data-dlock]'); if (!b) return; const L = locked(); b.hidden = !data.items.some(isDecor); b.classList.toggle('on', L); b.setAttribute('aria-pressed', String(L)); const k = String(L); if (b.dataset.k !== k) { b.dataset.k = k; b.innerHTML = `${L ? ICON.lock : ICON.unlock}<span class="lm-abl">Décor</span>`; b.title = L ? 'Décor trancado: não se mexe nem se escolhe, e a planta mostra só paredes e volumes. Carrega para destrancar' : 'Trancar o décor: nada dele se mexe e a planta fica limpa'; }
  }
  const hist = makeHistory({ get: () => data.items, set: (v) => { data.items = v; if (!data.items.some((x) => x.id === st.sel)) st.sel = null; }, after: () => { draw(); save(); }, notify: (m) => toast(m) });

  if (data.limit == null) data.limit = true;
  // O mapa mostra só o essencial. O mapa de calor e o painel do Lux ficaram em espera (dez 2026): o código está cá, mas só
  // aparecem com localStorage['portal-lm-pro'] = '1' (é também assim que os testes das contas de luz os usam).
  const PRO = (() => { try { return localStorage.getItem('portal-lm-pro') === '1'; } catch { return false; } })();
  // versões do mapa: data.versions = [{ id, name }] (a ativa é data.vid); as outras guardam-se em data.vdata[id] = { items, sun }
  const vName = () => (data.versions?.find((v) => v.id === data.vid)?.name) || 'Versão 1';
  const TOOLS = [['light', 'Luzes', ICON.bulb], ['camera', 'Câmaras', ICON.camera], ['mod', 'Modificadores', '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="1"/><path d="M4 12h16M12 4v16" stroke-dasharray="2 2"/></svg>'], ['stand', 'Tripés', '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v8M12 11l-7 10M12 11l7 10M12 11v10"/><circle cx="12" cy="4" r="1.5"/></svg>']];
  const OTHER = [['person', 'Pessoa', ICON.team], ['natural', 'Luz natural', '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/></svg>'], ['set', 'Décor', ICON.home]];
  main.innerHTML = `
    <div class="lm lm-full">
      <div class="lm-canvas" tabindex="0" aria-label="Mapa de luz"><svg data-svg xmlns="http://www.w3.org/2000/svg"></svg><div class="lm-3dmap" data-m3 hidden></div><div class="lm-scale"><i></i><span>1 m</span></div><div class="lm-hint" data-hint></div></div>
      <div class="lm-actions">
        ${data.shot_id || data.location_id ? '<span class="lm-links" data-links></span>' : ''}
        ${PRO ? '' : '<!-- a lista/catálogo, PNG e o resto estão em Mais -->'}<label class="lm-limit" ${PRO ? '' : 'hidden'} title="Ligado: só o que está na lista de equipamento. Desligado: também o catálogo geral, e o que juntares entra sozinho na lista."><input type="checkbox" data-limit ${data.limit ? 'checked' : ''}><span class="lm-sw"></span><span data-limitlabel>${data.limit ? 'Só a lista de equipamento' : 'Lista + catálogo geral'}</span></label>
        <button type="button" class="lm-ab" data-undo title="Desfazer (Ctrl+Z)" aria-label="Desfazer">↶</button>
        <button type="button" ${PRO ? '' : 'hidden'} class="lm-ab${st.lux ? ' on' : ''}" data-lux aria-pressed="${st.lux}" title="Lux na cara de cada pessoa, diafragma e mapa de calor"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 16a7 7 0 0 1 14 0z"/><path d="M12 9v3M4 20h16"/></svg><span class="lm-abl">Lux</span></button>
        <button type="button" class="lm-ab lm-dlock" data-dlock hidden></button>
        <button type="button" class="lm-ab" data-map3d aria-pressed="false" title="Ver e mexer no mapa em 3D (subir, descer, rodar e apontar as luzes)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/></svg><span class="lm-abl">3D</span></button>
        <button type="button" class="lm-ab${data.sun?.lat ? ' has' : ''}" data-sunb aria-pressed="false" title="Onde e quando: o sol no décor à hora de filmar"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg><span class="lm-abl">Sol</span></button>
        <button type="button" class="lm-ab" data-fit title="Ver tudo">${ICON.fit}</button>
        <button type="button" class="lm-ab" ${PRO ? '' : 'hidden'} data-png title="Exportar imagem">PNG</button>
        <button type="button" class="lm-ab primary" data-pdf>${ICON.open} PDF</button>
        ${opts.onOptions ? `<button type="button" class="lm-ab" data-opt title="Opções" aria-label="Opções">${ICON.dots}</button>` : ''}
      </div>
      <div class="pv-tools lm-tools" role="toolbar" aria-label="Juntar ao mapa">
        ${(PRO ? [...TOOLS, ...OTHER] : [TOOLS[0], TOOLS[2], TOOLS[1], OTHER[0], OTHER[2]]).map(([k, l, ic]) => `<button type="button" data-tool="${k}" title="${l}" aria-haspopup="dialog">${ic}<span>${{ light: 'Luz', mod: 'Modificador', camera: 'Câmara' }[k] && !PRO ? { light: 'Luz', mod: 'Modificador', camera: 'Câmara' }[k] : l}</span></button>`).join('')}
        ${PRO ? '<hr>' : `<button type="button" data-moreb aria-haspopup="menu" aria-expanded="false" title="Mais ferramentas">${ICON.dots}<span>Mais</span></button><div class="lm-moremenu" data-moremenu role="menu" hidden>
          ${[TOOLS[3], OTHER[1]].map(([k, l, ic]) => `<button type="button" data-tool="${k}" aria-haspopup="dialog">${ic}<span>${l}</span></button>`).join('')}`}
        <button type="button" data-layers-t title="Camadas: ligar e desligar luzes"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/></svg><span>Camadas</span></button>
        <button type="button" data-drawer-t title="Legenda, consumo e material">${ICON.list}<span>Legenda</span></button>
        <button type="button" class="lm-versb" data-versb title="Versões deste mapa (sol, nublado…)">${PRO ? '' : '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="8" width="12" height="12" rx="2"/><path d="M8 8V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2"/></svg><span>Versões ·</span>'}<b data-vname>${esc(vName())}</b>${PRO ? ' ▾' : ''}</button>
        <button type="button" data-reset title="Recomeçar: volta a ter só a câmara e os atores do plano"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/></svg><span>Recomeçar</span></button>
        ${PRO ? '' : `<button type="button" data-actorsb>${ICON.team}<span>Atores</span></button><button type="button" data-scanb>${ICON.home}<span>Scan do décor</span></button><button type="button" data-png2><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 11l5 5 5-5M5 20h14"/></svg><span>Guardar imagem (PNG)</span></button><button type="button" data-limit2 role="menuitemcheckbox"></button></div>`}
      </div>
      <div class="lm-pop" data-pop hidden role="dialog"></div>
      <aside class="lm-props" data-props hidden></aside>
      <div class="lm-cv" data-cv hidden></div>
      <div class="lm-left" data-left>
        <div class="lm-sun" data-sunp hidden role="dialog" aria-label="Sol: onde e quando"></div>
        <button type="button" class="lm-sundial" data-sundial hidden title="Sol: onde e quando"></button><button type="button" class="lm-undertog" data-undertog hidden></button>
        <section class="lm-layers" data-layers hidden aria-label="Camadas: luzes"></section>
        <div class="lm-lux" data-luxp hidden></div>
      </div>
      <div class="lm-versp" data-versp hidden role="dialog" aria-label="Versões deste mapa"></div>
      <div class="lm-tl" data-animbar role="group" aria-label="Movimento"></div>
      <div class="lm-drawer" data-drawer hidden><div class="lm-foot">
        <section class="lm-legend" data-legend></section>
        <section class="lm-power" data-power></section>
        <section class="lm-mat" data-mat></section>
      </div></div>
    </div>`;
  const svg = main.querySelector('[data-svg]');
  const canvas = main.querySelector('.lm-canvas');

  // ---------- contas ----------
  // unidades em uso. Câmaras ligadas a planos são posições (setups) da mesma câmara, umas a seguir às outras: contam uma vez
  const used = () => {
    const m = new Map(), once = new Set(); const add = (g) => g && m.set(g, (m.get(g) || 0) + 1);
    data.items.forEach((it) => {
      if (it.kind === 'camera' && it.shot_id) { [it.gear_id, it.lens_id, it.stand_id].forEach((g) => { if (g && !once.has(g)) { once.add(g); add(g); } }); return; }
      [it.gear_id, it.lens_id, it.mod_id, it.acc_id, it.stand_id].forEach(add);
    });
    return m;
  };
  const lightInfo = (it) => {
    // luz da casa (candeeiro que já lá está): não é do equipamento, vale pelos lúmenes da lâmpada
    const g = G(it.gear_id) || (+it.lm > 0 ? { name: it.name || 'Luz da casa', category: 'light', specs: { type: 'Prático', lux1m: +it.lm / 12.57, beam: 360, watts: Math.round(+it.lm / 90) } } : null); const s = g?.specs || {};
    const cct = s.cct ? clamp(+it.cct || s.cct[1], s.cct[0], s.cct[1]) : (+it.cct || +it.temp || 5600);
    const k = effK(cct, it.gel);
    const mod = G(it.mod_id), acc = G(it.acc_id); const m = modImpact(mod), ma = modImpact(acc);
    const F = fixtureFocus(g); // spot/flood do próprio aparelho (fresnéis, open face)
    let beam = beamOf(g ? native(g, s).beam : +it.beam || 50, m, ma, it, F);
    if (s.type === 'Prático' && !m) beam = 360;
    const nd = gelOf(it.gel)[3];
    const level = clamp(inten(it), 0, 100) / 100 / Math.pow(2, nd);
    const watts = +s.watts || 0;
    const draw = it.off ? 0 : watts * (['HMI'].includes(s.type) ? 1 : Math.max(0.08, clamp(inten(it), 0, 100) / 100));
    const color = s.color === 'rgb' && it.rgb ? it.rgb : kColor(k);
    return { g, s, cct, k, beam, level, watts, draw, color, mod, acc, m, ma, F };
  };
  // encaixe de um modificador / acessório nesta luz (só deixa escolher o que encaixa; os adaptadores da lista contam)
  const fitOf = (it, key, g) => (key === 'acc_id' ? accFit(G(it.gear_id), G(it.mod_id), g, gear) : mountFit(G(it.gear_id), g, gear));
  const labels = () => { let l = 0, c = 0, n = 0; const m = {}; data.items.forEach((it) => { if (it.kind === 'light') m[it.id] = 'L' + ++l; if (it.kind === 'camera') m[it.id] = (it.shot_id && shotOf(it.shot_id)?.code) || it.code || 'C' + ++c; if (it.kind === 'natural') m[it.id] = 'N' + ++n; }); return m; };

  // ---------- luz: lux, diafragma e mapa de calor (photometry.js) ----------
  // exposição: cada câmara tem a sua (diafragma, ISO, ND, balanço de brancos, fps, obturador); o que não mudou vem da
  // referência do mapa (data.expo). Sem câmara, conta a referência.
  const refCamItem = () => data.items.find((x) => x.kind === 'camera' && x.id === st.viewCam) || data.items.find((x) => x.kind === 'camera' && x.id === st.sel) || data.items.find((x) => x.kind === 'camera') || null;
  const expo = (cam = refCamItem()) => ({ ...DEF_EXPO, wb: 5600, ...(data.expo || {}), ...(cam?.expo || {}) });
  const setExpo = (cam, k, v) => { if (cam) { const it = data.items.find((x) => x.id === cam.id) || cam; it.expo = { ...(it.expo || {}), [k]: v }; } else data.expo = { ...(data.expo || {}), [k]: v }; };
  let scn = null, heat = null, heatKey = '', readings = null;
  const camZ = (c) => (c.height == null || c.height === '' ? 1.5 : +c.height);
  const faceZ = (q) => (q.ph ? Math.round(q.ph * 0.93 * 100) / 100 : FACE_H); // olhos/cara a ~93% da altura
  const refCam = (shown) => shown.find((x) => x.kind === 'camera' && x.id === st.viewCam) || shown.find((x) => x.kind === 'camera' && x.id === st.sel) || shown.find((x) => x.kind === 'camera') || null;
  const sceneOf = (shown) => buildScene(shown, { info: lightInfo, G });
  // na cara de uma pessoa (fotómetro virado para a câmara): lux, diafragma, stops face ao T de trabalho e contraste
  function reading(person, scene, cam) {
    const P = { x: person.x, y: person.y, z: faceZ(person) }; const ex = expo(cam ? data.items.find((x) => x.id === cam.id) || cam : null);
    const r = lightAt(scene, P, cam ? facing(P, cam, camZ(cam)) : null);
    const key = r.parts[0]; const rest = r.E - (key?.E || 0);
    return { E: r.E, parts: r.parts, N: stopFor(r.E, ex), rel: r.E > 0 ? Math.log2(r.E / luxFor(+ex.t, ex)) : -Infinity, key, ratio: key && rest > key.E * 0.02 ? r.E / rest : null };
  }
  // o diafragma que a cara pede, num número só (o terço mais próximo): "T14"
  const tNum = (N) => { if (!(N > 0) || N < 0.95 || N > 23.5) return tLabel(N); return `T${T_STOPS.reduce((a, v) => (Math.abs(Math.log2(v / N)) < Math.abs(Math.log2(a / N)) ? v : a), T_STOPS[0])}`; };
  const tOf = (R) => (R && R.E > 0.05 ? tNum(R.N) : 'sem luz');
  const bandCol = (rel) => (!(rel >= -4.5) ? '#8A8A99' : BANDS.find(([k]) => k === Math.max(-4, Math.min(4, Math.round(rel))))[1]);
  const partName = (id, lab = labels()) => { const it = data.items.find((x) => x.id === id); if (!it) return '?'; if (it.kind === 'mod') return G(it.gear_id)?.name || 'Rebatedor'; return `${lab[id] || ''}${it.kind === 'natural' ? ` ${NATURAL[it.type] || ''}` : ''}`.trim(); };
  const fmtRatio = (x) => (x >= 10 ? Math.round(x) : Math.round(x * 10) / 10).toLocaleString('pt-PT');
  function heatBounds() {
    let x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity;
    data.items.forEach((it) => [it, ...(it.path || [])].forEach((q) => { x1 = Math.min(x1, q.x); y1 = Math.min(y1, q.y); x2 = Math.max(x2, q.x); y2 = Math.max(y2, q.y); }));
    if (!Number.isFinite(x1)) return null;
    const cx = (x1 + x2) / 2, cy = (y1 + y2) / 2, hw = Math.min(30, (x2 - x1) / 2 + 3), hh = Math.min(30, (y2 - y1) / 2 + 3);
    return { x0: cx - hw, y0: cy - hh, x1: cx + hw, y1: cy + hh };
  }
  // painel do Lux: exposição de referência (fica no mapa, para toda a equipa) e as faixas do mapa de calor
  const ND_OPTS = [[0, 'Sem'], [1, '0.3'], [2, '0.6'], [3, '0.9'], [4, '1.2'], [5, '1.5'], [6, '1.8'], [7, '2.1']];
  let luxMin = (() => { try { return matchMedia('(max-width: 700px)').matches; } catch { return false; } })();
  function luxPanel(first) {
    const box = main.querySelector('[data-luxp]'); box.hidden = !st.lux; if (!st.lux) { box.innerHTML = ''; return; }
    const ex = expo();
    if (first || !box.querySelector('[data-luxdyn]')) {
      box.innerHTML = `<div class="lm-lux-h" data-luxmin role="button" tabindex="0" title="Encolher / abrir"><b>Lux na cara</b><span data-luxwho></span><button type="button" class="lm-cv-x" data-luxx aria-label="Fechar o Lux" title="Fechar">${ICON.close}</button></div>
        <div class="lm-lux-f">
          <label>ISO<input data-ex="iso" type="number" min="25" max="25600" step="1" value="${ex.iso}"></label>
          <label>fps<input data-ex="fps" type="number" min="1" max="240" step="any" value="${ex.fps}"></label>
          <label>Obturador<input data-ex="shutter" type="number" min="1" max="360" step="0.5" value="${ex.shutter}"></label>
          <label title="ND na câmara (filtro na matte box ou interno)">ND<select data-ex="nd">${ND_OPTS.map(([v, l]) => `<option value="${v}" ${v === +ex.nd ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
          <label title="O diafragma a que queres filmar: o mapa de calor mostra os stops acima e abaixo dele">Diafragma<select data-ex="t">${T_STOPS.map((v) => `<option value="${v}" ${v === +ex.t ? 'selected' : ''}>T${v}</option>`).join('')}</select></label>
          <label title="Balanço de brancos da câmara">Balanço<select data-ex="wb">${WB_OPTS.map(([v, l]) => `<option value="${v}" ${String(v) === String(ex.wb) ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
        </div><p class="lm-lux-cam" data-luxcam></p><div data-luxdyn></div>
        <p class="lm-lux-n">Aproximado: fichas técnicas ou estimativa pelo consumo. Confirma com o fotómetro.</p>`;
      box.querySelectorAll('[data-ex]').forEach((inp) => {
        inp.addEventListener('focus', () => hist.push('exposição'), { once: true });
        inp.addEventListener(inp.tagName === 'SELECT' ? 'change' : 'input', () => { const k = inp.dataset.ex; const v = k === 'wb' && inp.value === 'auto' ? 'auto' : Number(inp.value); if (k !== 'wb' && !(v > 0) && k !== 'nd') return; setExpo(refCamItem(), k, v); drawSvg(); props(); save(); });
      });
      box.querySelector('[data-luxx]').onclick = (e) => { e.stopPropagation(); setLux(false); };
      const tog = () => { if (luxMin) solo('lux'); luxMin = !luxMin; luxPanel(); };
      box.querySelector('[data-luxmin]').onclick = tog;
      box.querySelector('[data-luxmin]').onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tog(); } };
    }
    box.classList.toggle('min', luxMin);
    // os valores são os da câmara de referência: atualizam quando se escolhe outra câmara ou se mexe noutro sítio
    box.querySelectorAll('[data-ex]').forEach((inp) => { if (document.activeElement !== inp) inp.value = String(ex[inp.dataset.ex] ?? ''); });
    const shown = shownAt(); const cam = refCam(shown); const lab = labels(); const req = luxFor(+ex.t, ex);
    box.querySelector('[data-luxcam]').textContent = cam ? `Exposição da câmara ${lab[cam.id] || ''} (cada câmara tem a sua)` : 'Exposição de referência do mapa';
    box.querySelector('[data-luxwho]').textContent = luxMin ? `T${ex.t} · ${fmtLux(req)}` : `a ${FACE_H.toLocaleString('pt-PT')} m${cam ? `, virada para ${lab[cam.id] || 'a câmara'}` : ''}`;
    const t = (+ex.shutter / 360) / (+ex.fps || 25);
    box.querySelector('[data-luxdyn]').innerHTML = `<p class="lm-lux-req">Para <b>T${ex.t}</b> a cara precisa de <b>${fmtLux(req)}</b><small>1/${Math.round(1 / t)} s${+ex.nd ? ` · ND −${ex.nd} stops` : ''}</small></p>
      <div class="lm-lux-b">${BANDS.map(([k, c]) => `<span title="${k ? stopsLabel(k) + ' stop' + (Math.abs(k) > 1 ? 's' : '') : 'No diafragma'}"><i style="background:${c}"></i><b>${k ? stopsLabel(k) : '0'}</b><small>${fmtLux(req * 2 ** k).replace(' lx', '')}</small></span>`).join('')}</div>`;
  }
  // ---------- a vista fica como a deixaste ----------
  // zoom e sítio da planta, 3D ligado e o ângulo do 3D, e a vista da câmara aberta: guardados neste aparelho, por mapa
  // (o Lux abre sempre desligado)
  const viewKey = `portal-lm-view-${tool.id}`;
  const savedView = (() => { try { const v = JSON.parse(localStorage.getItem(viewKey) || 'null'); return v && [v.cx, v.cy, v.k].every(Number.isFinite) ? v : null; } catch { return null; } })();
  let viewT = 0, pose3 = savedView?.pose || null;
  function keepView() {
    clearTimeout(viewT);
    viewT = setTimeout(() => { const v = st.view; if (!v) return; const { w, h } = size(); if (!w) return; if (st.map3d && m3?.pose) pose3 = m3.pose() || pose3; try { localStorage.setItem(viewKey, JSON.stringify({ cx: (w / 2 - v.x) / v.k, cy: (h / 2 - v.y) / v.k, k: v.k, m3: !!st.map3d, pose: pose3, vc: st.viewCam || null, hu: !!st.hideUnder })); } catch { /* sem armazenamento */ } }, 300);
  }
  function restoreView() {
    const S = savedView; const { w, h } = size();
    const F = takeFlag(tool.id); if (F) setTimeout(() => { if (F === 'scan') scanMenu(); else if ((F === '3d') !== !!st.map3d) setMap3d(F === '3d'); }, 60);
    if (!S || !w) { fit(); return; }
    st.view = { k: S.k, x: w / 2 - S.cx * S.k, y: h / 2 - S.cy * S.k }; st.hideUnder = !!S.hu;
    if (S.vc && !st.viewCam && data.items.some((x) => x.id === S.vc && x.kind === 'camera')) st.viewCam = S.vc;
    draw(); if (S.m3) setMap3d(true);
  }

  // ---------- sol: onde e quando (sunplace.js) ----------
  // data.sun = { loc_id, label, lat, lng, date, time, tz, sky, north, under, op, ox, oy, auto }. O sol "automático" é uma luz
  // natural (type sol, auto) que segue a hora; norte = para onde aponta o cima da planta.
  const LOCAL_TZ = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Europe/Lisbon';
  let dayCache = null, locList = null, underKey = '', underStr = '';
  const sunOn = () => !!(data.sun && Number.isFinite(+data.sun.lat));
  const dayOf = () => { const S = data.sun; const key = [S.date, S.lat, S.lng, S.tz].join('|'); if (dayCache?.key !== key) dayCache = { key, d: dayInfo(S.date, +S.lat, +S.lng, S.tz || LOCAL_TZ) }; return dayCache.d; };
  const sunNow = () => { const S = data.sun; const q = sunPos(zonedToUtc(S.date, S.time, S.tz || LOCAL_TZ), +S.lat, +S.lng); return { ...q, lux: sunLux(q.el, S.sky), cct: sunCct(q.el) }; };
  // o lado de dentro: onde estão as pessoas e as câmaras
  const insideAt = () => { const xs = data.items.filter((x) => x.kind === 'person' || x.kind === 'camera'); const pts = xs.length ? xs : data.items.filter((x) => x.kind !== 'set'); if (!pts.length) return { x: 0, y: 0 }; return { x: pts.reduce((a, q) => a + q.x, 0) / pts.length, y: pts.reduce((a, q) => a + q.y, 0) / pts.length }; };
  const inwardOf = (wn, c) => { const a = rad(wn.rot || 0); const n = [-Math.sin(a), Math.cos(a)]; const s2 = (c.x - wn.x) * n[0] + (c.y - wn.y) * n[1] >= 0 ? 1 : -1; return [n[0] * s2, n[1] * s2]; };
  function applySun() {
    if (!sunOn() || data.sun.auto === false) return;
    const sp = sunNow(); let it = data.items.find((x) => x.kind === 'natural' && x.type === 'sol' && x.auto);
    if (!it) { it = { id: uid(), kind: 'natural', type: 'sol', auto: true, notes: '' }; data.items.push(it); }
    const tr = sunTravelRot(sp.az, +data.sun.north || 0); const c = insideAt();
    Object.assign(it, { indoor: data.sun.ie === 'int', rot: Math.round(tr), elev: Math.max(1, Math.round(sp.el)), cct: sp.cct, lux: sp.lux, intensity: sp.el > 0 ? 100 : 0, x: Math.round((c.x - Math.cos(rad(tr)) * 6) * 10) / 10, y: Math.round((c.y - Math.sin(rad(tr)) * 6) * 10) / 10 });
  }
  function underSvg() {
    const S = data.sun; if (!sunOn() || !UNDER[S.under] || st.hideUnder) return '';
    const key = [S.lat, S.lng, S.under, S.north, S.ox, S.oy, S.op].join('|');
    if (key !== underKey) { underKey = key; underStr = `<g opacity="${S.op ?? 0.55}" transform="translate(${+S.ox || 0} ${+S.oy || 0}) rotate(${-(+S.north || 0)})" pointer-events="none">${tiles(+S.lat, +S.lng, S.under).map((t) => `<image href="${esc(t.url)}" x="${t.x.toFixed(2)}" y="${t.y.toFixed(2)}" width="${(t.s + 0.02).toFixed(2)}" height="${(t.s + 0.02).toFixed(2)}" preserveAspectRatio="none"/>`).join('')}<circle r="0.25" fill="none" stroke="#ffd76a" stroke-width="0.06"/></g>`; }
    return underStr;
  }
  // manchas de sol direto que entram pelas janelas da planta
  function sunPatchSvg(shown) {
    if (!sunOn() || data.sun.ie !== 'int') return ''; const sp = sunNow(); if (sp.el <= 1) return '';
    const c = insideAt(); const N = +data.sun.north || 0;
    return shown.filter((x) => x.kind === 'set' && x.piece === 'janela').map((wn) => { const poly = windowPatch(wn, inwardOf(wn, c), sp.az, sp.el, N, ...setZ(wn)); return poly ? `<polygon points="${poly.map((q) => q.map((v) => v.toFixed(2)).join(',')).join(' ')}" fill="#ffd76a" fill-opacity="0.22" stroke="#ffd76a" stroke-opacity="0.5" stroke-width="0.02" pointer-events="none"/>` : ''; }).join('');
  }
  // mostrador do céu: norte, o caminho do sol no dia, o sol agora e a câmara de referência (orientado como a planta)
  function dialSvg(size = 132) {
    const S = data.sun; const d = dayOf(); const sp = sunNow(); const N = +S.north || 0; const R = size / 2 - 14, c = size / 2;
    const at = (az, el) => { const a = rad(rotOfBearing(az, N)), r = R * (1 - Math.max(0, el) / 90); return [c + Math.cos(a) * r, c + Math.sin(a) * r]; };
    const up = d.path.filter((q) => q.el > -0.5); const pts = up.map((q) => at(q.az, q.el).map((v) => v.toFixed(1)).join(',')).join(' ');
    const hours = up.filter((q) => q.m % 120 === 0).map((q) => { const [x, y] = at(q.az, q.el); return `<circle cx="${x}" cy="${y}" r="1.6" fill="#ffd76a"/><text x="${x}" y="${y - 4}" font-size="8" text-anchor="middle" fill="#cfcab8">${q.m / 60}h</text>`; }).join('');
    const nA = rad(rotOfBearing(0, N)); const cardinal = [[0, 'N'], [90, 'E'], [180, 'S'], [270, 'O']].map(([b, l]) => { const a = rad(rotOfBearing(b, N)); return `<text x="${c + Math.cos(a) * (R + 8)}" y="${c + Math.sin(a) * (R + 8) + 3}" font-size="9" font-weight="${l === 'N' ? 800 : 600}" text-anchor="middle" fill="${l === 'N' ? '#ff8a7a' : '#9a978c'}">${l}</text>`; }).join('');
    const cam = refCam(data.items); const camLine = cam ? (() => { const a = rad(cam.rot || 0); return `<line x1="${c}" y1="${c}" x2="${c + Math.cos(a) * R * 0.95}" y2="${c + Math.sin(a) * R * 0.95}" stroke="#8a95ff" stroke-width="2" stroke-linecap="round"/>`; })() : '';
    const sun = sp.el > -0.5 ? (() => { const [x, y] = at(sp.az, sp.el); return `<line x1="${c}" y1="${c}" x2="${x}" y2="${y}" stroke="#ffd76a" stroke-opacity="0.5"/><circle cx="${x}" cy="${y}" r="6" fill="#ffd76a" stroke="#101017" stroke-width="1.5"/>`; })() : '';
    return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" aria-hidden="true"><circle cx="${c}" cy="${c}" r="${R}" fill="rgba(16,16,23,.55)" stroke="rgba(244,241,232,.25)"/><circle cx="${c}" cy="${c}" r="${R * (1 - 30 / 90)}" fill="none" stroke="rgba(244,241,232,.08)"/><circle cx="${c}" cy="${c}" r="${R * (1 - 60 / 90)}" fill="none" stroke="rgba(244,241,232,.08)"/><line x1="${c}" y1="${c}" x2="${c + Math.cos(nA) * R}" y2="${c + Math.sin(nA) * R}" stroke="#ff8a7a" stroke-opacity="0.45"/>${cardinal}${pts ? `<polyline points="${pts}" fill="none" stroke="#ffd76a" stroke-opacity="0.55" stroke-width="1.5" stroke-dasharray="3 2"/>` : ''}${hours}${camLine}${sun}</svg>`;
  }
  function sunDial() {
    const el = main.querySelector('[data-sundial]'); if (!el) return;
    const sl = main.querySelector('[data-sunb] .lm-abl'); if (sl && !PRO) sl.textContent = sunOn() ? `Sol ${data.sun.time}` : 'Sol';
    const show = PRO && sunOn() && !st.sunOpen && !st.map3d; el.hidden = !show; if (!show) return;
    const sp = sunNow(); el.innerHTML = `${dialSvg()}<span>${esc(data.sun.time)} · ${sp.el > 0 ? `${rumo(sp.az)} ${Math.round(sp.el)}°` : 'sol posto'}${data.sun.ie === 'int' ? ' · interior' : ''}</span>`;
    const ub = main.querySelector('[data-undertog]'); if (ub) { ub.hidden = !PRO || !(sunOn() && UNDER[data.sun.under] && !st.map3d); ub.classList.toggle('on', !st.hideUnder); ub.textContent = st.hideUnder ? 'Mostrar o mapa por baixo' : 'Tirar o mapa por baixo'; }
  }
  // uma linha só: de onde vem o sol para a câmara, e se é a hora boa
  const sunOne = () => {
    const S = data.sun, d = dayOf(), sp = sunNow(), m = toMin(S.time); const inR = (t) => { const q = String(t || '').split('–').map(toMin); return q.length === 2 && m >= q[0] && m <= q[1]; };
    if (sp.el <= 0) return inR(d.blueAm) || inR(d.bluePm) ? 'Blue hour' : 'O sol já não está no céu';
    const cm = refCam(data.items); return [inR(d.goldenAm) || inR(d.goldenPm) ? '<b>Golden hour</b>' : '', cm ? esc(sunVsCamera(sp.az, sp.el, bearingOfRot(cm.rot || 0, +S.north || 0)).txt) : ''].filter(Boolean).join(' · ') || `Sol a ${Math.round(sp.el)}° de altura`;
  };
  const sunLine = () => {
    const S = data.sun; const d = dayOf(); const sp = sunNow(); const N = +S.north || 0; const lab = labels();
    const lines = [];
    lines.push(sp.el > 0 ? `<b>☀ ${esc(S.time)}</b> — vem de ${rumo(sp.az)} (${Math.round(sp.az)}°), ${Math.round(sp.el)}° de altura · ${fmtLux(sp.lux)} · ${sp.cct}K` : `<b>${esc(S.time)}</b> — o sol está abaixo do horizonte (${Math.round(sp.el)}°)`);
    if (d.polar) lines.push(d.polar === 'dia' ? 'Sol o dia todo.' : 'O sol não nasce neste dia.');
    else lines.push(`Nasce ${fromMin(d.rise)} · põe-se ${fromMin(d.set)} · mais alto às ${fromMin(d.noon)} (${Math.round(d.maxEl)}°)`);
    if (d.goldenPm || d.goldenAm) lines.push(`Golden hour ${[d.goldenAm, d.goldenPm].filter(Boolean).join(' e ')} · blue hour ${[d.blueAm, d.bluePm].filter(Boolean).join(' e ')}`);
    data.items.filter((x) => x.kind === 'camera').forEach((cm) => { const b = bearingOfRot(cm.rot || 0, N); lines.push(`<span class="lm-sun-cam">${esc(lab[cm.id] || 'Câmara')}</span> aponta para ${rumo(b)}: ${esc(sunVsCamera(sp.az, sp.el, b).txt)}`); });
    if (S.ie === 'int' && !data.items.some((x) => x.kind === 'set' && x.piece === 'janela')) lines.push('Interior sem janelas na planta: o sol não entra. Desenha as janelas (Décor → Janela).');
    const c = insideAt(); if (S.ie === 'int') data.items.filter((x) => x.kind === 'set' && x.piece === 'janela').forEach((wn, i) => { const h = windowHours(d, wn, inwardOf(wn, c), N); const now = !!windowPatch(wn, inwardOf(wn, c), sp.az, sp.el, N, ...setZ(wn)); lines.push(`Janela ${i + 1}: ${h ? `sol direto ${h}${now ? ' · <b>agora entra</b>' : ''}` : 'sem sol direto neste dia'}`); });
    if (S.wx) lines.push(`Tempo previsto: ${esc(S.wx)}`);
    return lines.map((l) => `<p>${l}</p>`).join('');
  };
  async function loadLocs() {
    if (locList) return locList;
    const { data: rows } = await sb.from('locations').select('id, name, info').eq('project_id', p.id).order('name');
    const { placeAddr } = await import('./placegeo.js');
    locList = (rows || []).map((l) => ({ id: l.id, name: l.name, geo: l.info?.geo || null, addr: placeAddr(p, l, rows) }));
    return locList;
  }
  // primeira vez: décor do mapa (ou o do plano), dia de rodagem nesse décor, hora pela cena (DIA, NOITE…)
  async function sunDefaults() {
    const locs = await loadLocs();
    let locId = data.location_id || null, tod = '', ie = '';
    const shotId = data.shot_id || data.items.find((x) => x.kind === 'camera' && x.shot_id)?.shot_id;
    if (shotId) { const { data: sh } = await sb.from('shots').select('scene_id').eq('id', shotId).maybeSingle(); if (sh?.scene_id) { const { data: sc } = await sb.from('scenes').select('location_id, time_of_day, int_ext').eq('id', sh.scene_id).maybeSingle(); if (sc) { locId ||= sc.location_id; tod = sc.time_of_day || ''; ie = /^INT/i.test(sc.int_ext || '') ? 'int' : /EXT/i.test(sc.int_ext || '') ? 'ext' : ''; } } }
    const loc = locs.find((l) => l.id === locId) || null;
    let date = new Date().toISOString().slice(0, 10);
    try { const { shootDays } = await import('./shootdays.js'); const n = (x) => String(x || '').trim().toLowerCase(); const days = (await shootDays(p)).filter((x) => x.date && x.date >= date); const here = (loc && days.find((x) => n(x.place) === n(loc.name))) || days[0]; if (here) date = here.date; } catch { /* fica hoje */ }
    return { loc, date, tod, ie: ie || (data.items.some((x) => x.kind === 'set' && x.piece === 'janela') ? 'int' : 'ext') };
  }
  async function setPlace(S, loc, q) {
    const stx = main.querySelector('[data-sun-st]'); if (stx) stx.textContent = 'A procurar o sítio…';
    let g = loc?.geo ? { lat: loc.geo.lat, lng: loc.geo.lng, label: loc.geo.label } : null;
    if (!g) { const { geocode } = await import('./geo.js'); const addr = q || loc?.addr; g = addr ? await geocode(addr) : null; }
    if (!g) { if (stx) stx.textContent = loc ? `${loc.name} não tem morada (ou não a encontrei). Escreve a morada ou cola um link do Google Maps.` : 'Não encontrei esse sítio.'; return false; }
    Object.assign(S, { loc_id: loc?.id || null, label: loc?.name || String(g.label || q).split(',').slice(0, 2).join(','), lat: Math.round(g.lat * 1e6) / 1e6, lng: Math.round(g.lng * 1e6) / 1e6 });
    const pi = await placeInfo(S.lat, S.lng, S.date); S.tz = pi.tz; if (pi.sky) { S.sky = pi.sky; S.wx = (SKIES.find((x) => x[0] === pi.sky) || [])[1] + (pi.cloud != null ? ` (nuvens ${Math.round(pi.cloud)}%)` : ''); } else delete S.wx;
    return true;
  }
  function sunChanged() { dayCache = null; applySun(); main.querySelector('[data-sunb]')?.classList.toggle('has', sunOn()); drawSvg(); sunInfo(); save(); }
  function sunInfo() { const one = main.querySelector('[data-sun-one]'); if (one && sunOn()) one.innerHTML = sunOne(); const ar = main.querySelector('[data-sun-arrow]'); if (ar && sunOn()) ar.style.transform = `rotate(${rotOfBearing(0, +data.sun.north || 0) + 90}deg)`; const box = main.querySelector('[data-sun-info]'); if (box && sunOn()) box.innerHTML = sunLine(); const dial = main.querySelector('[data-sun-dial]'); if (dial && sunOn()) dial.innerHTML = dialSvg(150); const t = main.querySelector('[data-sun-tl]'); if (t && sunOn()) t.textContent = data.sun.time; }
  async function sunPanel() {
    const box = main.querySelector('[data-sunp]'); box.hidden = !st.sunOpen; if (!st.sunOpen) { box.innerHTML = ''; return; }
    box.innerHTML = '<p class="lm-sun-wait">A preparar…</p>';
    const locs = await loadLocs();
    if (!sunOn()) {
      const dflt = await sunDefaults(); const S = { date: dflt.date, time: '12:00', north: 0, under: 'mapa', op: 0.55, ox: 0, oy: 0, sky: 'limpo', auto: true, ie: dflt.ie };
      box.innerHTML = '<p class="lm-sun-wait">A procurar o sítio…</p>';
      if (dflt.loc && (await setPlace(S, dflt.loc))) { S.time = timeForScene(dflt.tod, dayInfo(S.date, S.lat, S.lng, S.tz)); data.sun = S; dayCache = null; applySun(); save(); }
      else st.sunDraft = S;
    }
    const S = data.sun || st.sunDraft; const on = sunOn(); const d = on ? dayOf() : null;
    const tmin = on && d.rise != null ? Math.max(0, Math.floor((d.rise - 60) / 15) * 15) : 0, tmax = on && d.set != null ? Math.min(1435, Math.ceil((d.set + 90) / 15) * 15) : 1435;
    box.innerHTML = `<div class="lm-lux-h"><b>${PRO ? 'Sol · onde e quando' : 'Sol'}</b><span class="small">${on ? esc(S.label || '') : ''}</span>${on && !PRO ? '<button type="button" class="link-btn small" data-sunwhere>Mudar sítio</button>' : ''}<button type="button" class="lm-cv-x" data-sunx aria-label="Fechar" title="Fechar">${ICON.close}</button></div>
      <div class="lm-sun-g" data-sung ${on && !PRO ? 'hidden' : ''}>
        <label class="lm-sun-w">Sítio<select data-sun-loc><option value="">${locs.length ? '— escolher décor —' : '—'}</option>${locs.map((l) => `<option value="${l.id}" ${l.id === S.loc_id ? 'selected' : ''}>${esc(l.name)}${l.geo || l.addr ? '' : ' (sem morada)'}</option>`).join('')}<option value="_q" ${on && !S.loc_id ? 'selected' : ''}>Outro sítio (morada ou link)…</option></select></label>
        <div class="lm-sun-q" data-sun-qrow ${on && !S.loc_id ? '' : 'hidden'}><input data-sun-q placeholder="Morada, sítio ou link do Google Maps" value="${on && !S.loc_id ? esc(S.label || '') : ''}"><button type="button" class="btn sm" data-sun-find>Procurar</button></div>
        <p class="small muted" data-sun-st>${on ? '' : 'Escolhe o décor (com morada) ou escreve onde é.'}</p>
      </div>
      ${on && !PRO ? `<label class="lm-sun-r">Hora <b data-sun-tl>${esc(S.time)}</b><input type="range" data-sun-k="tmin" min="${tmin}" max="${tmax}" step="5" value="${toMin(S.time)}"></label>
      <label class="lm-sun-r"><span class="lm-sun-n">Norte <svg viewBox="0 0 24 24" data-sun-arrow style="transform:rotate(${rotOfBearing(0, +S.north || 0) + 90}deg)" aria-hidden="true"><path d="M12 3l6 17-6-4-6 4z" fill="currentColor"/></svg></span> <b data-sun-nl>${Math.round(+S.north || 0)}°</b><input type="range" data-sun-k="north" min="-180" max="180" step="1" value="${Math.round(+S.north || 0)}"></label>
      <p class="lm-sun-one" data-sun-one>${sunOne()}</p>
      <details class="lm-more" data-sunmore ${st.sunMore ? 'open' : ''}><summary>Mais</summary>
        <div class="lm-sun-f3"><label>Dia<input type="date" data-sun-k="date" value="${esc(S.date)}"></label><label>Céu<select data-sun-k="sky">${SKIES.map(([k, l]) => `<option value="${k}" ${k === (S.sky || 'limpo') ? 'selected' : ''}>${l}</option>`).join('')}</select></label><label>Décor<select data-sun-k="ie"><option value="ext">Exterior</option><option value="int" ${S.ie === 'int' ? 'selected' : ''}>Interior</option></select></label></div>
        <div class="lm-sun-f3"><label>Por baixo<select data-sun-k="under"><option value="off">Nada</option><option value="mapa" ${S.under === 'mapa' ? 'selected' : ''}>Mapa</option><option value="sat" ${S.under === 'sat' ? 'selected' : ''}>Satélite</option></select></label><label>Mover x (m)<input type="number" step="0.5" data-sun-k="ox" value="${+S.ox || 0}"></label><label>Mover y (m)<input type="number" step="0.5" data-sun-k="oy" value="${+S.oy || 0}"></label></div>
        <label class="lm-sun-r">Opacidade do mapa<input type="range" data-sun-k="op" min="0.15" max="1" step="0.05" value="${S.op ?? 0.55}"></label>
        <label class="check"><input type="checkbox" data-sun-k="auto" ${S.auto !== false ? 'checked' : ''}> Usar este sol na luz do mapa</label>
        <div class="lm-sun-info" data-sun-info>${sunLine()}</div>${UNDER[S.under] ? `<p class="small muted lm-sun-hint">${esc(UNDER[S.under].credit)}</p>` : ''}
      </details>` : on ? `<div class="lm-sun-top"><div class="lm-sun-dial" data-sun-dial>${dialSvg(150)}</div><div class="lm-sun-info" data-sun-info>${sunLine()}</div></div>
      <div class="lm-sun-f3"><label>Dia<input type="date" data-sun-k="date" value="${esc(S.date)}"></label><label>Hora<input type="time" step="300" data-sun-k="time" value="${esc(S.time)}"></label>
        <label>Céu<select data-sun-k="sky">${SKIES.map(([k, l]) => `<option value="${k}" ${k === (S.sky || 'limpo') ? 'selected' : ''}>${l}</option>`).join('')}</select></label></div>
      <label class="lm-sun-r">Ao longo do dia <b data-sun-tl>${esc(S.time)}</b><input type="range" data-sun-k="tmin" min="${tmin}" max="${tmax}" step="5" value="${toMin(S.time)}"></label>
      <div class="lm-sun-f3"><label>Décor<select data-sun-k="ie"><option value="ext">Exterior</option><option value="int" ${S.ie === 'int' ? 'selected' : ''}>Interior</option></select></label>
        ${(() => { const cm = refCam(data.items); if (!cm) return ''; const b = bearingOfRot(cm.rot || 0, +S.north || 0); const R16 = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSO', 'SO', 'OSO', 'O', 'ONO', 'NO', 'NNO']; return `<label class="lm-sun-w2">${esc(labels()[cm.id] || 'Câmara')} aponta para<select data-sun-k="camdir">${R16.map((r, i) => `<option value="${i * 22.5}" ${Math.round(b / 22.5) % 16 === i ? 'selected' : ''}>${r}</option>`).join('')}</select></label>`; })()}</div>
      <label class="lm-sun-r">Norte da planta <b data-sun-nl>${Math.round(+S.north || 0)}°</b><input type="range" data-sun-k="north" min="-180" max="180" step="1" value="${Math.round(+S.north || 0)}"></label>
      <div class="lm-sun-f3"><label>Por baixo<select data-sun-k="under"><option value="off">Nada</option><option value="mapa" ${S.under === 'mapa' ? 'selected' : ''}>Mapa</option><option value="sat" ${S.under === 'sat' ? 'selected' : ''}>Satélite</option></select></label>
        <label>Mover x (m)<input type="number" step="0.5" data-sun-k="ox" value="${+S.ox || 0}"></label><label>Mover y (m)<input type="number" step="0.5" data-sun-k="oy" value="${+S.oy || 0}"></label></div>
      <label class="lm-sun-r">Opacidade do mapa<input type="range" data-sun-k="op" min="0.15" max="1" step="0.05" value="${S.op ?? 0.55}"></label>
      <label class="check"><input type="checkbox" data-sun-k="auto" ${S.auto !== false ? 'checked' : ''}> Pôr este sol no mapa (luz, Lux e 3D seguem a hora)</label>
      <p class="small muted lm-sun-hint">Roda o norte até a planta bater com o mapa por baixo (o círculo amarelo é a morada; "Mover" acerta o sítio). ${UNDER[S.under] ? esc(UNDER[S.under].credit) : ''}</p>` : ''}`;
    box.querySelector('[data-sunx]').onclick = () => setSunOpen(false);
    box.querySelector('[data-sunwhere]')?.addEventListener('click', () => { const g = box.querySelector('[data-sung]'); g.hidden = !g.hidden; });
    box.querySelector('[data-sunmore]')?.addEventListener('toggle', (e) => { st.sunMore = e.target.open; });
    // rodar o mostrador com o rato: roda o norte (a planta fica onde está)
    const dial = box.querySelector('[data-sun-dial]');
    if (dial) dial.onpointerdown = (e) => {
      const r = dial.getBoundingClientRect(); const cx = r.left + r.width / 2, cy = r.top + r.height / 2; const a0 = Math.atan2(e.clientY - cy, e.clientX - cx); const n0 = +data.sun.north || 0;
      dial.setPointerCapture(e.pointerId); dial.classList.add('drag');
      dial.onpointermove = (ev) => { const a = Math.atan2(ev.clientY - cy, ev.clientX - cx); data.sun.north = Math.round(((((n0 - ((a - a0) * 180) / Math.PI) % 360) + 540) % 360) - 180); const nr = box.querySelector('[data-sun-k="north"]'); if (nr) nr.value = data.sun.north; box.querySelector('[data-sun-nl]').textContent = `${data.sun.north}°`; underKey = ''; sunChanged(); };
      dial.onpointerup = () => { dial.onpointermove = null; dial.classList.remove('drag'); sunPanel(); };
    };
    const locSel = box.querySelector('[data-sun-loc]'), qrow = box.querySelector('[data-sun-qrow]');
    const go = async (loc, q) => { const T = data.sun ? { ...data.sun } : { ...st.sunDraft }; if (await setPlace(T, loc, q)) { if (!data.sun) T.time = timeForScene('', dayInfo(T.date, T.lat, T.lng, T.tz)); data.sun = T; delete st.sunDraft; sunChanged(); sunPanel(); } };
    locSel.onchange = () => { const v = locSel.value; qrow.hidden = v !== '_q'; if (v && v !== '_q') go(locs.find((l) => l.id === v)); else if (v === '_q') box.querySelector('[data-sun-q]').focus(); };
    const find = () => { const q = box.querySelector('[data-sun-q]').value.trim(); if (q) go(null, q); };
    box.querySelector('[data-sun-find]').onclick = find; box.querySelector('[data-sun-q]').onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); find(); } };
    box.querySelectorAll('[data-sun-k]').forEach((inp) => {
      inp.addEventListener(inp.type === 'range' ? 'input' : 'change', async () => {
        const k = inp.dataset.sunK; const S2 = data.sun; if (!S2) return;
        if (k === 'tmin') { S2.time = fromMin(+inp.value); const ti = box.querySelector('[data-sun-k="time"]'); if (ti) ti.value = S2.time; }
        else if (k === 'auto') { S2.auto = inp.checked; if (!inp.checked) { const it = data.items.find((x) => x.kind === 'natural' && x.type === 'sol' && x.auto); if (it) data.items.splice(data.items.indexOf(it), 1); } }
        else if (k === 'north' || k === 'op' || k === 'ox' || k === 'oy') { S2[k] = +inp.value; if (k === 'north') box.querySelector('[data-sun-nl]').textContent = `${Math.round(S2.north)}°`; }
        else if (k === 'camdir') { const cm = refCam(data.items); if (cm) { S2.north = Math.round(((((+inp.value - (cm.rot || 0) - 90) % 360) + 540) % 360) - 180); const nr = box.querySelector('[data-sun-k="north"]'); if (nr) nr.value = S2.north; box.querySelector('[data-sun-nl]').textContent = `${S2.north}°`; } }
        else { S2[k] = inp.value; if (k === 'time') { const r = box.querySelector('[data-sun-k="tmin"]'); if (r) r.value = toMin(S2.time); } }
        if (k === 'date') { const pi = await placeInfo(S2.lat, S2.lng, S2.date); S2.tz = pi.tz; if (pi.sky) { S2.sky = pi.sky; S2.wx = (SKIES.find((x) => x[0] === pi.sky) || [])[1] + (pi.cloud != null ? ` (nuvens ${Math.round(pi.cloud)}%)` : ''); } else delete S2.wx; dayCache = null; sunChanged(); sunPanel(); return; }
        sunChanged();
      });
    });
  }
  // um painel de cada vez: abrir um fecha os outros (a vista da câmara é a única que pode ficar ao lado). O Lux não se
  // desliga, porque o mapa de calor serve enquanto se mexe nas luzes: só encolhe para o título.
  let soloSel = null, soloing = false;
  function solo(k) {
    if (soloing) return; soloing = true;
    if (k !== 'pop' && popKind) closePop();
    if (k !== 'sun' && st.sunOpen) setSunOpen(false);
    if (k !== 'layers' && st.layers) { st.layers = false; layersUi(); }
    if (k !== 'lux' && st.lux && !luxMin) { luxMin = true; luxPanel(); }
    if (k !== 'vers') main.querySelector('[data-versp]').hidden = true;
    const dr = main.querySelector('[data-drawer]'); if (k !== 'drawer' && !dr.hidden) { dr.hidden = true; main.querySelector('[data-drawer-t]').classList.remove('on'); }
    if (k !== 'props' && st.sel) { st.sel = null; soloSel = null; props(); requestDraw(); }
    soloing = false;
  }
  function setSunOpen(on) { if (on) solo('sun'); st.sunOpen = on; const b = main.querySelector('[data-sunb]'); b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); sunPanel(); sunDial(); }

  // ---------- versões ----------
  const vid = () => Math.random().toString(36).slice(2, 9);
  function ensureVersions() { if (!data.versions?.length) { data.vid = data.vid || vid(); data.versions = [{ id: data.vid, name: 'Versão 1' }]; data.vdata = {}; } data.vdata ||= {}; }
  function switchVersion(id) {
    ensureVersions(); if (id === data.vid || !data.vdata[id]) return;
    data.vdata[data.vid] = { items: data.items, sun: data.sun || null };
    const t = data.vdata[id]; data.items = t.items || []; data.sun = t.sun || undefined; if (!data.sun) delete data.sun; delete data.vdata[id]; data.vid = id;
    st.sel = null; hist.clear(); dayCache = null; underKey = ''; draw(); save(); versUi();
    if (st.sunOpen) sunPanel(); toast(`Versão: ${vName()}`);
  }
  function newVersion(name) {
    ensureVersions(); const id = vid(); const clone = JSON.parse(JSON.stringify({ items: data.items, sun: data.sun || null }));
    data.vdata[data.vid] = { items: data.items, sun: data.sun || null }; data.versions.push({ id, name: name || `Versão ${data.versions.length + 1}` });
    data.items = clone.items; data.sun = clone.sun || undefined; if (!data.sun) delete data.sun; data.vid = id; hist.clear(); draw(); save(); versUi();
  }
  function versUi() {
    const b = main.querySelector('[data-vname]'); if (b) b.textContent = vName();
    const pop = main.querySelector('[data-versp]'); if (!pop || pop.hidden) return;
    const list = data.versions?.length ? data.versions : [{ id: data.vid || '', name: 'Versão 1' }];
    pop.innerHTML = `<div class="lm-lux-h"><b>Versões deste mapa</b><button type="button" class="lm-cv-x" data-versx aria-label="Fechar" title="Fechar">${ICON.close}</button></div>
      <p class="small muted">Cada versão tem as suas luzes, posições e sol (ex.: "Sol" e "Nublado"). Muda-se aqui; o resto do Studio vê a que estiver escolhida.</p>
      <div class="lm-vers-l">${list.map((v) => `<div class="lm-vers-r${v.id === (data.vid || list[0].id) ? ' on' : ''}"><button type="button" class="lm-vers-go" data-vgo="${v.id}">${v.id === (data.vid || list[0].id) ? '●' : '○'}</button><input value="${esc(v.name)}" data-vren="${v.id}" aria-label="Nome da versão">${list.length > 1 && v.id !== data.vid ? `<button type="button" class="icon-btn sm" data-vdel="${v.id}" aria-label="Apagar a versão" title="Apagar a versão">${ICON.trash}</button>` : ''}</div>`).join('')}</div>
      <button type="button" class="btn primary sm" data-vnew>${ICON.plus} Nova versão (cópia desta)</button>`;
    pop.querySelector('[data-versx]').onclick = () => { pop.hidden = true; };
    pop.querySelector('[data-vnew]').onclick = () => { newVersion(); pop.querySelector(`[data-vren="${data.vid}"]`)?.select(); };
    pop.querySelectorAll('[data-vgo]').forEach((b2) => { b2.onclick = () => switchVersion(b2.dataset.vgo); });
    pop.querySelectorAll('[data-vren]').forEach((inp) => { inp.onchange = () => { ensureVersions(); const v = data.versions.find((x) => x.id === inp.dataset.vren) || data.versions[0]; v.name = inp.value.trim() || v.name; save(); const nb = main.querySelector('[data-vname]'); if (nb) nb.textContent = vName(); }; inp.onkeydown = (e) => { if (e.key === 'Enter') inp.blur(); e.stopPropagation(); }; });
    pop.querySelectorAll('[data-vdel]').forEach((b2) => { b2.onclick = async () => { const v = data.versions.find((x) => x.id === b2.dataset.vdel); if (!v || !(await confirmBox(`Apagar a versão "${v.name}"? As luzes e o sol dessa versão perdem-se.`))) return; data.versions = data.versions.filter((x) => x.id !== v.id); delete data.vdata[v.id]; save(); versUi(); }; });
  }

  // ---------- camadas: ligar e desligar luzes (como no Photoshop) ----------
  function layersUi() {
    const box = main.querySelector('[data-layers]'); if (!box) return; box.hidden = !st.layers;
    main.querySelector('[data-layers-t]')?.classList.toggle('on', !!st.layers); if (!st.layers) return;
    const lab = labels(); const ls = data.items.filter((x) => x.kind === 'light' || x.kind === 'natural');
    const sig = JSON.stringify(ls.map((x) => [x.id, x.off, x.intensity, x.gear_id, x.cct, x.type, st.sel === x.id]));
    if (box.dataset.sig === sig) return; box.dataset.sig = sig;
    const eye = (on) => (on ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>' : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4M6.6 6.6C3.9 8.4 2 12 2 12s3.6 7 10 7a9.6 9.6 0 0 0 5.4-1.6"/></svg>');
    box.innerHTML = `<div class="lm-lay-h"><b>Luzes</b><span>${ls.filter((x) => !x.off).length} de ${ls.length} ligadas</span><button type="button" class="link-btn small" data-layall>${ls.some((x) => x.off) ? 'Ligar todas' : 'Desligar todas'}</button></div>
      ${ls.length ? ls.map((x) => { const L = x.kind === 'light' ? lightInfo(x) : null; const name = x.kind === 'light' ? (L.g ? L.g.name : 'Luz') : NATURAL[x.type] || 'Luz natural'; const col = x.kind === 'light' ? L.color : kColor(+x.cct || 5600); return `<div class="lm-lay${x.off ? ' off' : ''}${st.sel === x.id ? ' sel' : ''}" data-lay="${x.id}"><button type="button" class="lm-lay-eye" data-layeye="${x.id}" aria-label="${x.off ? 'Ligar' : 'Desligar'} ${esc(lab[x.id] || '')}" title="${x.off ? 'Ligar' : 'Desligar'}">${eye(!x.off)}</button><i style="background:${col}"></i><b>${esc(lab[x.id] || '')}</b><span>${esc(name)}</span><small>${x.kind === 'light' ? `${Math.round(+x.intensity || 0)}%` : x.auto ? 'auto' : ''}</small></div>`; }).join('') : '<p class="small muted">Ainda não há luzes no mapa.</p>'}`;
    box.querySelectorAll('[data-layeye]').forEach((b2) => { b2.onclick = (e) => { e.stopPropagation(); const it = data.items.find((x) => x.id === b2.dataset.layeye); if (!it) return; hist.push(it.off ? 'ligar luz' : 'desligar luz'); if (it.off) delete it.off; else it.off = true; draw(); save(); }; });
    box.querySelectorAll('[data-lay]').forEach((r) => { r.onclick = () => { st.sel = r.dataset.lay; draw(); }; });
    box.querySelector('[data-layall]').onclick = () => { const any = ls.some((x) => x.off); hist.push(any ? 'ligar luzes' : 'desligar luzes'); ls.forEach((x) => { if (any) delete x.off; else x.off = true; }); draw(); save(); };
  }

  // ---------- Tab: só o mapa (esconde barras, painéis e o caminho; fica o símbolo do PØRTAL) ----------
  const onTab = (e) => {
    if (e.key !== 'Tab' || e.ctrlKey || e.metaKey || e.altKey) return;
    const t = e.target; if (t?.closest?.('input, select, textarea, [contenteditable], .modal')) return;
    e.preventDefault(); const on = !document.body.classList.contains('lm-clean'); document.body.classList.toggle('lm-clean', on);
    if (on && !st.cleanHinted) { st.cleanHinted = true; toast('Só o mapa. Tab volta a mostrar tudo.'); }
    if (!on) { const tt = document.getElementById('toast'); if (tt && /^Só o mapa/.test(tt.textContent || '')) tt.hidden = true; }
    requestAnimationFrame(() => { if (st.map3d) m3?.update(modelEdit(shownAt(), sceneOf(shownAt()), refCam(shownAt()))); });
  };
  document.addEventListener('keydown', onTab);

  function setLux(on) {
    if (on) { solo('lux'); luxMin = matchMedia('(max-width: 700px)').matches; }
    st.lux = on;
    const b = main.querySelector('[data-lux]'); b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on));
    luxPanel(true); drawSvg();
  }

  function size() { const r = canvas.getBoundingClientRect(); return { w: r.width, h: r.height, r }; }
  function fit() {
    const { w, h } = size();
    if (!data.items.length) { st.view = { x: w / 2, y: h / 2, k: 60 }; return draw(); }
    let x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity;
    data.items.forEach((it) => { x1 = Math.min(x1, it.x); y1 = Math.min(y1, it.y); x2 = Math.max(x2, it.x); y2 = Math.max(y2, it.y); });
    const k = Math.max(20, Math.min(120, Math.min(w / (x2 - x1 + 7), h / (y2 - y1 + 7))));
    st.view = { k, x: w / 2 - ((x1 + x2) / 2) * k, y: h / 2 - ((y1 + y2) / 2) * k };
    draw();
  }

  // ---------- desenho ----------
  const T = (x, y, s, txt, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || 'middle'}" font-size="${s}" fill="${o.fill || '#F4F1E8'}" ${o.op ? `fill-opacity="${o.op}"` : ''} ${o.halo ? `stroke="#101017" stroke-width="${s * 0.28}" paint-order="stroke" stroke-linejoin="round"` : ''} font-family="Instrument Sans, sans-serif" font-weight="${o.w || 600}" pointer-events="none">${esc(txt)}</text>`;
  function itemSvg(it, lab, selected, defs) {
    const sel = selected ? ' sel' : '';
    const wrap = (inner) => `<g class="lm-item${sel}${it.off ? ' off' : ''}" data-id="${it.id}" transform="translate(${it.x} ${it.y}) rotate(${it.rot || 0})"${it.off ? ' opacity="0.35"' : ''}>${inner}</g>`;
    if (it.kind === 'light') {
      const L = lightInfo(it); const off = !L.g;
      // alcance desenhado: até onde esta luz, sozinha, chega para o diafragma da câmara (com modificador, difusão e intensidade)
      const S = scn?.src.find((x) => x.id === it.id); const ex0 = expo();
      const R = S ? clamp(Math.sqrt(S.I / luxFor(+ex0.t, ex0)) * (L.beam >= 300 ? 0.75 : 1), 0.6, 12) : clamp(1 + 5 * Math.sqrt((L.watts || 300) / 600) * Math.sqrt(L.level), 0.8, 10);
      const gid = `lg-${tool.id}-${it.id}`;
      defs.push(`<radialGradient id="${gid}" cx="0" cy="0" r="${R}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${L.color}" stop-opacity="${0.15 + 0.4 * L.level}"/><stop offset="0.6" stop-color="${L.color}" stop-opacity="${0.06 + 0.15 * L.level}"/><stop offset="1" stop-color="${L.color}" stop-opacity="0"/></radialGradient>`);
      const a = rad(Math.min(L.beam, 359) / 2);
      const bf = st.lux ? 'none' : `url(#${gid})`;
      const beam = L.beam >= 300 ? `<circle r="${R * 0.75}" fill="${bf}" ${st.lux ? `stroke="${L.color}" stroke-opacity="0.35" stroke-width="0.015"` : ''} pointer-events="none"/>`
        : `<path d="M0 0 L${R * Math.cos(-a)} ${R * Math.sin(-a)} A${R} ${R} 0 ${L.beam > 180 ? 1 : 0} 1 ${R * Math.cos(a)} ${R * Math.sin(a)} Z" fill="${bf}" stroke="${L.color}" stroke-opacity="0.35" stroke-width="0.015" pointer-events="none"/>`;
      const t = L.s.type || it.type || '';
      let body;
      const stroke = off ? '#FF6B5E' : '#0B0B14';
      if (t === 'Tubo LED') { const len = L.s.length_m || 1.2; body = `<rect x="-0.05" y="${-len / 2}" width="0.1" height="${len}" rx="0.05" fill="${L.color}" stroke="${stroke}" stroke-width="0.02"/>`; }
      else if (t === 'Painel LED' || t === 'Softlight') body = `<rect x="-0.14" y="-0.4" width="0.22" height="0.8" rx="0.04" fill="${L.color}" stroke="${stroke}" stroke-width="0.03"/>`;
      else if (t === 'Prático') body = `<circle r="0.15" fill="${L.color}" stroke="${stroke}" stroke-width="0.02"/>`;
      else if (t === 'HMI') body = `<rect x="-0.3" y="-0.22" width="0.42" height="0.44" rx="0.06" fill="#2a2a33" stroke="${off ? stroke : '#F4F1E8'}" stroke-width="0.025"/><circle cx="0.12" r="0.16" fill="${L.color}"/>`;
      else body = `<circle r="0.2" fill="${L.color}" stroke="${stroke}" stroke-width="0.03"/><rect x="0.13" y="-0.13" width="0.15" height="0.26" fill="#0B0B14" stroke="${L.color}" stroke-width="0.015"/>`;
      // modificador e acessório desenhados à escala (vista de cima; a luz sai para +x)
      const m = L.m, ma = L.ma; let modSvg = '';
      if (m) {
        const w = m.w, f = '#F4F1E8', k = m.kind;
        if (['softbox', 'octa', 'strip', 'dome'].includes(k)) { const d = k === 'dome' ? 0.55 : 0.42; modSvg = `<path d="M0.22 -0.12 L${0.22 + d} ${-w / 2} L${0.22 + d} ${w / 2} L0.22 0.12 Z" fill="${f}" fill-opacity="0.85" stroke="#0B0B14" stroke-width="0.02"/>${k === 'octa' ? `<path d="M${0.22 + d} ${-w / 2} V${w / 2}" stroke="#0B0B14" stroke-width="0.02" stroke-dasharray="0.05 0.04"/>` : ''}`; }
        if (k === 'umbrella' || k === 'umbrella_st') modSvg = `<path d="M0.3 ${-w / 2} Q-0.25 0 0.3 ${w / 2}" fill="none" stroke="${f}" stroke-width="0.05" stroke-opacity="${k === 'umbrella' ? 1 : 0.6}"/><line x1="0" y1="0" x2="0.3" y2="0" stroke="${f}" stroke-width="0.015"/>`;
        if (k === 'lantern') modSvg = `<circle r="${w / 2}" fill="${f}" fill-opacity="0.35" stroke="${f}" stroke-width="0.02"/>`;
        if (k === 'fresnel') modSvg = '<rect x="0.24" y="-0.17" width="0.08" height="0.34" rx="0.02" fill="#86B6FF" stroke="#0B0B14" stroke-width="0.015"/>';
        if (k === 'projector') modSvg = '<rect x="0.24" y="-0.13" width="0.42" height="0.26" rx="0.03" fill="#2a2a33" stroke="#F4F1E8" stroke-width="0.02"/><rect x="0.62" y="-0.11" width="0.05" height="0.22" fill="#86B6FF"/>';
        if (k === 'reflector') modSvg = '<path d="M0.22 -0.12 L0.42 -0.22 L0.42 0.22 L0.22 0.12 Z" fill="#9aa0ad" stroke="#0B0B14" stroke-width="0.015"/>';
      }
      if (ma) {
        const x0 = m && ['softbox', 'octa', 'strip'].includes(m.kind) ? 0.66 : m?.kind === 'dome' ? 0.79 : 0.3, hw = m && m.diffusing ? m.w / 2 : 0.15;
        if (ma.kind === 'grid') modSvg += `<path d="M${x0} ${-hw} V${hw}" stroke="#0B0B14" stroke-width="0.05"/><path d="M${x0} ${-hw} V${hw}" stroke="#F4F1E8" stroke-width="0.012" stroke-dasharray="0.03 0.03"/>`;
        if (ma.kind === 'snoot') modSvg += `<rect x="0.24" y="-0.07" width="0.36" height="0.14" fill="#0B0B14" stroke="#F4F1E8" stroke-width="0.015"/>`;
        if (ma.kind === 'barndoors') modSvg += `<path d="M${x0} ${-hw} L${x0 + 0.2} ${-hw - 0.14} M${x0} ${hw} L${x0 + 0.2} ${hw + 0.14}" stroke="#0B0B14" stroke-width="0.06" stroke-linecap="round"/><path d="M${x0} ${-hw} L${x0 + 0.2} ${-hw - 0.14} M${x0} ${hw} L${x0 + 0.2} ${hw + 0.14}" stroke="#F4F1E8" stroke-width="0.015" stroke-linecap="round"/>`;
      }
      const tag = `${lab}${it.intensity != null ? ` · ${Math.round(+it.intensity)}%` : ''}`;
      return `${wrap(`${it.off ? '' : beam}<circle r="0.42" fill="#000" fill-opacity="0"/>${modSvg}${body}`)}${T(it.x, it.y - 0.5, 0.26, tag)}${st.view.k > 55 && L.g ? T(it.x, it.y + 0.62, 0.17, `${L.g.name}${L.k ? ` · ${L.k}K` : ''}`, { op: 0.75, w: 500 }) : ''}${off ? T(it.x, it.y + 0.62, 0.17, 'fora da lista', { fill: '#FF6B5E' }) : ''}`;
    }
    if (it.kind === 'camera') {
      const cam = G(it.gear_id); const lens = G(it.lens_id);
      const sw = cam?.specs?.sensor_w || SENSORS[it.sensor] || 24.89; const sq = lens?.specs?.squeeze || 1;
      const half = Math.atan((sw * sq) / (2 * (+it.focal || 35))); const Lr = 5;
      return `${wrap(`<path d="M0 0 L${Lr * Math.cos(-half)} ${Lr * Math.sin(-half)} M0 0 L${Lr * Math.cos(half)} ${Lr * Math.sin(half)}" stroke="#F4F1E8" stroke-width="0.025" stroke-dasharray="0.12 0.08" fill="none" pointer-events="none"/>
        <path d="M0 0 L${Lr * Math.cos(-half)} ${Lr * Math.sin(-half)} L${Lr * Math.cos(half)} ${Lr * Math.sin(half)} Z" fill="#F4F1E8" fill-opacity="0.05" pointer-events="none"/>
        <circle cx="-0.1" r="0.42" fill="#000" fill-opacity="0"/><rect x="-0.44" y="-0.19" width="0.44" height="0.38" rx="0.05" fill="#1E2AD4" stroke="${cam ? '#F4F1E8' : '#FF6B5E'}" stroke-width="0.03"/><path d="M0 -0.1 L0.2 -0.19 L0.2 0.19 L0 0.1 Z" fill="#1E2AD4" stroke="#F4F1E8" stroke-width="0.03"/>`)}
        ${T(it.x, it.y - 0.45, 0.27, `${lab} · ${it.focal || '?'}mm${sq > 1 ? ' ana' : ''}`, { w: 700 })}${st.view.k > 55 && cam ? T(it.x, it.y + 0.55, 0.17, cam.name, { op: 0.75, w: 500 }) : ''}`;
    }
    if (it.kind === 'mod') {
      // vista de cima: a peça é uma tira com a largura real; a cor diz o que faz
      const g = G(it.gear_id); const s = g?.specs || {}; const m = modImpact(g); const w = m?.w || +s.size_m || 1.2; const cloth = it.fabric ?? s.fabric ?? '';
      const neg = s.mod === 'flag' || /negativo|duvetyne/i.test(cloth); const bounce = s.mod === 'bounce' || /ultrabounce/i.test(cloth); const net = s.mod === 'net' || /net$/i.test(cloth);
      const fill = neg ? '#0B0B14' : bounce ? (/dourado/i.test(cloth) ? '#E8C36A' : /prata/i.test(cloth) ? '#C9CED8' : '#F4F1E8') : net ? '#3a3a48' : '#cfd3e0';
      const op = neg || bounce ? 1 : net ? 0.8 : 0.55;
      const txt = g ? `${g.name}${cloth && cloth !== s.fabric ? ' · ' + cloth : ''}` : 'fora da lista';
      return `${wrap(`<rect x="-0.05" y="${-w / 2}" width="0.1" height="${w}" fill="${fill}" fill-opacity="${op}" stroke="${g ? '#F4F1E8' : '#FF6B5E'}" stroke-width="0.02" ${!neg && !bounce ? `stroke-dasharray="${net ? '0.03 0.03' : '0.08 0.05'}"` : ''}/>`)}${T(it.x, it.y - w / 2 - 0.12, 0.18, txt, { op: 0.85, w: 500, fill: g ? '#F4F1E8' : '#FF6B5E' })}`;
    }

    if (it.kind === 'stand') {
      const g = G(it.gear_id);
      return `${wrap(`<circle r="0.07" fill="#F4F1E8"/>${[0, 120, 240].map((a2) => `<line x1="0" y1="0" x2="${0.32 * Math.cos(rad(a2 - 90))}" y2="${0.32 * Math.sin(rad(a2 - 90))}" stroke="${g ? '#F4F1E8' : '#FF6B5E'}" stroke-width="0.035" stroke-linecap="round"/>`).join('')}`)}${T(it.x, it.y + 0.5, 0.17, g ? g.name : 'fora da lista', { op: 0.8, w: 500, fill: g ? '#F4F1E8' : '#FF6B5E' })}`;
    }
    if (it.kind === 'natural') {
      const col = kColor(+it.cct || 5600); const lev = clamp(inten(it), 0, 100) / 100;
      if (it.type === 'sol') return `${wrap(`<circle r="0.32" fill="${col}"/><g stroke="${col}" stroke-width="0.04">${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<line x1="${0.42 * Math.cos(i * Math.PI / 4)}" y1="${0.42 * Math.sin(i * Math.PI / 4)}" x2="${0.58 * Math.cos(i * Math.PI / 4)}" y2="${0.58 * Math.sin(i * Math.PI / 4)}"/>`).join('')}</g>${[-0.6, 0, 0.6].map((y) => `<path d="M0.8 ${y} H3.4 M3.15 ${y - 0.16} L3.4 ${y} L3.15 ${y + 0.16}" stroke="${col}" stroke-opacity="${0.35 + 0.5 * lev}" stroke-width="0.05" fill="none" pointer-events="none"/>`).join('')}`)}${T(it.x, it.y - 0.75, 0.24, `${lab} · Sol`)}`;
      const w = it.type === 'janela' ? 1.4 : 2.5;
      return `${wrap(`<rect x="0" y="${-w / 2}" width="${3.5}" height="${w}" fill="${col}" fill-opacity="${0.06 + 0.16 * lev}" pointer-events="none"/><rect x="-0.25" y="${-w / 2}" width="0.5" height="${w}" fill="#000" fill-opacity="0"/><rect x="-0.08" y="${-w / 2}" width="0.16" height="${w}" fill="${col}" fill-opacity="0.9"/>`)}${T(it.x, it.y - w / 2 - 0.15, 0.22, `${lab} · ${NATURAL[it.type] || ''}`)}`;
    }
    if (it.kind === 'person') {
      const R = readings?.[it.id];
      const lux = R && !PRO ? (scn?.src.length ? T(it.x, it.y + 0.92, 0.32, tOf(R), { fill: R.E > 0.05 ? '#FFD27A' : '#8A8A99', w: 800, halo: true }) : '') : R ? T(it.x, it.y + 0.84, 0.21, R.E > 0 ? `${fmtLux(R.E)} · ${tLabel(R.N)}` : 'sem luz', { fill: bandCol(R.rel), w: 700, halo: true }) : '';
      return `${wrap(`<circle r="0.26" fill="#E5579B" stroke="#0B0B14" stroke-width="0.03"/><path d="M0.18 -0.1 L0.34 0 L0.18 0.1" fill="#E5579B"/>`)}${T(it.x, it.y + 0.55, 0.24, `${it.name || 'Pessoa'}${it.ph ? ` · ${fmtM(it.ph)}` : ''}`, { w: 500, halo: !!R })}${lux}`;
    }
    const w = +it.w || 1, h = +it.h || 0.2;
    let extra = '';
    if (it.piece === 'porta') extra = `<path d="M${-w / 2} ${h / 2} A${w} ${w} 0 0 0 ${w / 2} ${h / 2 - w}" stroke="#F4F1E8" stroke-width="0.02" fill="none" stroke-dasharray="0.06 0.05"/>`;
    if (it.piece === 'janela') extra = `<path d="M${-w / 2} 0 H${w / 2}" stroke="#86B6FF" stroke-width="0.04"/>`;
    const fill = it.piece === 'parede' ? '#8A8A99' : ['janela', 'vao'].includes(it.piece) ? '#1C1C26' : setCol(it) || '#3A3A48';
    return `${wrap(`<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" fill="${fill}" stroke="#F4F1E8" stroke-opacity="0.5" stroke-width="0.02"/>${extra}`)}
      ${['parede', 'janela', 'porta', 'vao'].includes(it.piece) || (it.id !== st.sel && ((it.piece === 'movel' && !it.name) || (it.mq && (Math.min(w, h) < 0.25 || setZ(it)[0] > 1.1)))) ? '' : T(it.x, it.y + 0.09, 0.22, it.name || SET[it.piece]?.[0] || '', { op: 0.8, w: 500 })}`;
  }

  function draw() { drawSvg(); props(); kit(); layersUi(); }
  // desenhar no máximo uma vez por frame (arrastar dá muitos movimentos por frame)
  let drawRaf = 0, drawnK = 0, zoomT = 0;
  const requestDraw = () => { if (!drawRaf) drawRaf = requestAnimationFrame(() => { drawRaf = 0; drawSvg(); }); };
  // deslocar e aproximar: só muda a transformação (o desenho fica igual); os rótulos que dependem do zoom refazem-se no fim
  let viewRaf = 0;
  function applyView() {
    if (viewRaf) return;
    viewRaf = requestAnimationFrame(() => {
      viewRaf = 0; const v = st.view; keepView(); const g = svg.querySelector('[data-world]'); if (!g) return drawSvg();
      g.setAttribute('transform', `translate(${v.x} ${v.y}) scale(${v.k})`);
      const pat = svg.querySelector('pattern'); if (pat) { pat.setAttribute('width', v.k); pat.setAttribute('height', v.k); pat.setAttribute('x', v.x); pat.setAttribute('y', v.y); pat.firstElementChild?.setAttribute('d', `M ${v.k} 0 L 0 0 0 ${v.k}`); }
      main.querySelector('.lm-scale i').style.width = v.k + 'px';
      if ((drawnK > 55) !== (v.k > 55)) { clearTimeout(zoomT); zoomT = setTimeout(drawSvg, 160); }
    });
  }
  function drawSvg() {
    const { w, h } = size(); const v = st.view; if (!v) return; const lab = labels();
    const shown = shownAt();
    const sel = st.anim ? null : shown.find((x) => x.id === st.sel);
    const handle = sel ? `<g transform="translate(${sel.x} ${sel.y}) rotate(${sel.rot || 0})"><line x1="0" y1="0" x2="1.1" y2="0" stroke="#6F7BFF" stroke-width="0.02"/><circle class="lm-rot" cx="1.1" cy="0" r="0.13" fill="#6F7BFF" stroke="#fff" stroke-width="0.02"/></g><circle cx="${sel.x}" cy="${sel.y}" r="0.5" fill="none" stroke="#6F7BFF" stroke-width="0.03" stroke-dasharray="0.08 0.06" pointer-events="none"/>` : '';
    const order = ['set', 'natural', 'stand', 'light', 'mod', 'person', 'camera'];
    const items = [...shown].sort((a, b) => order.indexOf(a.kind) - order.indexOf(b.kind));
    const defs = [];
    const scene = sceneOf(shown); scn = scene; const cam = refCam(shown);
    readings = st.lux || !PRO ? Object.fromEntries(shown.filter((x) => x.kind === 'person').map((q) => [q.id, reading(q, scene, cam)])) : null;
    dlockUi(); if (locked() && isDecor(data.items.find((x) => x.id === st.sel))) { st.sel = null; props(); }
    if (st.map3d) {
      m3?.update(modelEdit(shown, scene, cam));
      const cs = main.querySelector('[data-m3cam]'); const camOpts = `<option value="">📷 Ver pela câmara…</option>${shown.filter((x) => x.kind === 'camera').map((c) => `<option value="${c.id}">${esc(lab[c.id] || 'Câmara')}</option>`).join('')}`;
      if (cs && cs.dataset.sig !== camOpts) { cs.innerHTML = camOpts; cs.dataset.sig = camOpts; }
      foot(lab); animBar(); drawView(); luxPanel(); sunDial(); return;
    }
    let heatSvg = '';
    const hb = st.lux && heatBounds();
    if (hb) {
      const ex = expo(); const coarse = !!(st.drag && st.drag.mode !== 'pan') || st.playing;
      const key = JSON.stringify([shown.filter((x) => x.kind !== 'person'), ex, hb, coarse, gear.length, cam?.id]);
      if (key !== heatKey) { heat = heatImage(scene, { ...hb, cells: coarse ? 2500 : 9000, cam, camZ: cam ? camZ(cam) : 1.5, Ereq: luxFor(+ex.t, ex) }); heatKey = key; }
      heatSvg = `<image href="${heat.url}" x="${heat.x}" y="${heat.y}" width="${heat.w}" height="${heat.h}" preserveAspectRatio="none" pointer-events="none"/>`;
    }
    const body = underSvg() + sunPatchSvg(shown) + heatSvg + pathsSvg() + (locked() ? simpleDecor(shown) + items.map((it) => (it.kind === 'set' ? '' : isDecor(it) ? houseLamp(it) : itemSvg(it, lab[it.id], it.id === st.sel, defs))).join('') : items.map((it) => itemSvg(it, lab[it.id], it.id === st.sel, defs)).join(''));
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    svg.innerHTML = `<defs><pattern id="lmgrid-${tool.id}" width="${v.k}" height="${v.k}" patternUnits="userSpaceOnUse" x="${v.x}" y="${v.y}"><path d="M ${v.k} 0 L 0 0 0 ${v.k}" fill="none" stroke="rgba(244,241,232,0.08)" stroke-width="1"/></pattern>${defs.join('')}</defs>
      <rect width="${w}" height="${h}" fill="#101017"/><rect width="${w}" height="${h}" fill="url(#lmgrid-${tool.id})"/>
      <g data-world transform="translate(${v.x} ${v.y}) scale(${v.k})">${body}${handle}</g>`;
    drawnK = v.k;
    main.querySelector('.lm-scale i').style.width = v.k + 'px';
    foot(lab); animBar(); drawView(); luxPanel(); sunDial(); keepView();
  }
  // marcas de movimento: linha tracejada com setas a meio de cada troço e as marcas numeradas (1 é onde começa)
  function pathsSvg() {
    return data.items.filter((it) => it.path?.length && (it.kind === 'person' || it.kind === 'camera')).map((it) => {
      const col = it.kind === 'person' ? '#E5579B' : '#8A95FF'; const pts = [{ x: it.x, y: it.y }, ...it.path];
      const d = pts.map((q, i) => `${i ? 'L' : 'M'}${q.x} ${q.y}`).join(' ');
      const arrows = pts.slice(1).map((q, i) => { const a = pts[i]; const ang = Math.atan2(q.y - a.y, q.x - a.x); const mx = (a.x + q.x) / 2, my = (a.y + q.y) / 2; return `M${mx - 0.2 * Math.cos(ang - 0.5)} ${my - 0.2 * Math.sin(ang - 0.5)} L${mx} ${my} L${mx - 0.2 * Math.cos(ang + 0.5)} ${my - 0.2 * Math.sin(ang + 0.5)}`; }).join(' ');
      const marks = it.path.map((q, i) => `<g class="lm-mark" data-mark="${it.id}:${i}"><circle cx="${q.x}" cy="${q.y}" r="0.2" fill="#101017" stroke="${col}" stroke-width="0.045"/></g>${T(q.x, q.y + 0.065, 0.19, String(i + 2), { fill: col, w: 700 })}`).join('');
      return `<path d="${d}" stroke="${col}" stroke-opacity="0.8" stroke-width="0.04" stroke-dasharray="0.14 0.1" fill="none" pointer-events="none"/><path d="${arrows}" stroke="${col}" stroke-width="0.05" fill="none" stroke-linecap="round" pointer-events="none"/>${marks}`;
    }).join('');
  }
  // o que a câmara (a última selecionada) vê, no instante da animação
  function drawView() {
    keepView();
    const box = main.querySelector('[data-cv]'); const cam = data.items.find((x) => x.id === st.viewCam && x.kind === 'camera');
    if (!cam) { close3d(); box.hidden = true; box.innerHTML = ''; box.classList.remove('v3', 'big'); return; }
    const shown = shownAt(); const lab = labels();
    const v = camView(shown.find((x) => x.id === cam.id), shown, { G, sensors: SENSORS, labels: lab, W: Math.min(380, window.innerWidth - 48), srcs: scn ? Object.fromEntries(scn.src.map((q) => [q.id, q])) : null });
    box.hidden = false;
    if (st.v3) return draw3d(box, cam, v, shown, lab);
    const ex = expo(cam); const scene = scn || sceneOf(shown); const camS = shown.find((x) => x.id === cam.id); const eye = { x: camS.x, y: camS.y, z: camZ(camS) };
    const sub = v.subjectId && shown.find((x) => x.id === v.subjectId); const R = sub && reading(sub, scene, camS);
    const burn = v.lightIds.map((id, i) => { const q = sourceSeen(scene, id, eye, ex); return q && Number.isFinite(q.stops) ? `${v.lights[i]} ${q.stops > 6 ? 'queima' : stopsLabel(q.stops)}` : v.lights[i]; });
    if (!PRO) box.innerHTML = `<div class="lm-cv-h"><b>${esc(lab[cam.id] || 'Câmara')}</b><span>${esc(v.li.f)}mm${v.framing ? ` · ${esc(v.framing)}` : ''}</span>${R ? `<span class="lm-cv-t">${esc(sub.name || 'Pessoa')} <b>${tOf(R)}</b></span>` : ''}<button type="button" class="lm-cv-b" data-cv3d title="Ver em 3D, com caras e a luz do mapa">3D</button><button type="button" class="lm-cv-x" data-cvx aria-label="Fechar a vista da câmara" title="Fechar">${ICON.close}</button></div>${v.svg}${v.lights.length || v.cams.length ? `<p class="lm-cv-n"><b class="lm-cv-w">${esc([...v.lights, ...v.cams].join(', '))} ${v.lights.length + v.cams.length > 1 ? 'aparecem' : 'aparece'} no plano</b></p>` : ''}`;
    else box.innerHTML = `<div class="lm-cv-h"><b>${esc(lab[cam.id] || 'Câmara')}</b><span>${esc(v.li.f)}mm · ${v.li.hfov.toFixed(0)}°</span>${v.framing ? `<span class="lm-cv-f" title="Estimado a partir do mapa">${esc(v.framing)}</span>` : ''}<button type="button" class="lm-cv-b" data-cv3d title="Ver em 3D, com caras e a luz do mapa">3D</button><button type="button" class="lm-cv-x" data-cvx aria-label="Fechar a vista da câmara" title="Fechar">${ICON.close}</button></div>${v.svg}
      <p class="lm-cv-n">${cam.aim ? `<span class="lm-cv-aim">Segue ${esc(data.items.find((x) => x.id === cam.aim)?.name || 'uma pessoa')}</span> · ` : ''}${v.inFrame.length ? `Em campo: ${esc(v.inFrame.join(', '))}` : 'Ninguém em campo'}${v.lights.length ? ` · <b class="lm-cv-w">${esc(burn.join(', '))} — ${v.lights.length > 1 ? 'aparecem' : 'aparece'} no plano</b>` : ''}${v.cams.length ? ` · <b class="lm-cv-w">${esc(v.cams.join(', '))} em campo</b>` : ''}</p>
      ${R ? `<p class="lm-cv-x2"><span>${esc(sub.name || 'Pessoa')}: <b>${R.E > 0 ? `${tLabel(R.N)}</b> (${fmtLux(R.E)})` : 'sem luz</b>'}</span><span><i style="background:${bandCol(R.rel)}"></i>${Number.isFinite(R.rel) ? `${stopsLabel(R.rel)} face a T${ex.t}` : ''}</span>${R.ratio ? `<span>contraste ${fmtRatio(R.ratio)}:1</span>` : ''}</p>` : ''}`;
    box.querySelector('[data-cvx]').onclick = () => { st.viewCam = null; drawView(); props(); };
    box.querySelector('[data-cv3d]').onclick = () => { st.v3 = true; drawView(); };
  }
  // ---------- o mapa em 3D (editar: mover, subir/descer, rodar e apontar luzes e câmaras) ----------
  let m3 = null, m3snap = null, scanUrl = null;
  // scan do décor (decorscan.js): só se vai buscar quando se escolhe vê-lo
  const scanModel = () => { const s = data.scan; if (!s?.path || !['scan', 'both'].includes(st.scanShow)) return null; if (scanUrl?.path !== s.path) { scanUrl = { path: s.path, url: null }; signedUrl(s.path).then((u) => { if (scanUrl?.path === s.path) { scanUrl.url = u; requestDraw(); } }); } return scanUrl.url ? { url: scanUrl.url, x: s.x, y: s.y, rot: s.rot, h: s.h, c: s.c } : null; };
  function scanUi() { const el = main.querySelector('[data-m3scan]'); if (!el) return; el.hidden = !data.scan?.path; el.value = st.scanShow || 'maq'; }
  async function scanMenu() {
    const { decorScanModal } = await import('./decorscan.js');
    decorScanModal({ project: p, data, onUse: ({ scan, items }) => { data.scan = scan; if (items) { hist.push('sala do scan'); const rest = data.items.filter((x) => !x.mq); data.items = data.items.some((x) => x.mq) ? [...items, ...rest] : withRoom({ items: rest }, items).items; } st.sel = null; st.scanShow = 'scan'; draw(); save(); fit(); if (!st.map3d) setMap3d(true); else scanUi(); } });
  }
  function modelEdit(shown, scene, cam) {
    const ex = expo(cam ? data.items.find((x) => x.id === cam.id) : null);
    const base = cam ? model3d(cam, shown, scene, null) : {
      cam: null, people: shown.filter((x) => x.kind === 'person').map((q) => ({ id: q.id, x: q.x, y: q.y, rot: q.rot || 0, h: q.ph || 1.75, look: personLook(q), name: q.name })),
      sets: shown.filter((x) => x.kind === 'set').map(setModel),
      mods: [], src: scene.src, bounces: scene.bounces, Ereq: luxFor(+ex.t, ex), skin: v3opt.skin, wbK: +ex.wb || 5600, indoor: sunOn() && data.sun.ie === 'int',
    };
    if (cam) base.mods = model3d(cam, shown, scene, null).mods; else base.mods = shown.filter((x) => x.kind === 'mod' && G(x.gear_id)).map((q) => { const g = G(q.gear_id); const m = modImpact(g); const cloth = q.fabric ?? g.specs?.fabric ?? ''; const f = fab(cloth); return { id: q.id, x: q.x, y: q.y, rot: q.rot || 0, w: m.w, h: m.h, kind: m.kind === 'bounce' || /ultrabounce/i.test(cloth) ? 'bounce' : m.kind === 'flag' ? 'flag' : m.kind === 'net' ? 'net' : 'frame', cloth, T: f ? f.T : 1, d: f ? f.d : 0 }; });
    base.people.forEach((pp) => { pp.name = `${shown.find((x) => x.id === pp.id)?.name || ''}${!PRO && scene.src.length && readings?.[pp.id] ? ` · ${tOf(readings[pp.id])}` : ''}`; });
    const cams = shown.filter((x) => x.kind === 'camera').map((c) => { const li = lensInfo(c, G, SENSORS); return { id: c.id, x: c.x, y: c.y, z: camZ(c), rot: c.rot || 0, tilt: +c.tilt || 0, fov: (2 * Math.atan(li.tv) * 180) / Math.PI, aspect: li.aspect }; });
    const items = shown.filter((x) => ['light', 'camera', 'person', 'set', 'mod'].includes(x.kind)).map((x) => ({ id: x.id, kind: x.kind, x: x.x, y: x.y, z: x.kind === 'light' ? (x.height == null || x.height === '' ? 2.2 : +x.height) : x.kind === 'camera' ? camZ(x) : 0, rot: x.rot || 0, tilt: +x.tilt || 0, size: x.kind === 'set' ? Math.max(+x.w || 1, +x.h || 0.2) / 2 : 0.6 }));
    const sc = scanModel(); if (sc && st.scanShow === 'scan') base.sets = base.sets.filter((q) => !shown.find((x) => x.id === q.id)?.mq);
    return { ...base, ...(sc ? { scan: sc } : {}), cams, camId: cam?.id || null, items, sel: items.find((x) => x.id === st.sel) || null, labels: labels(), work: st.work3d !== false, locked: locked() };
  }
  // o 3D ficou sem placa gráfica (pesou demais, ou há muitos abertos): à primeira reabre sozinho em modo leve; depois pergunta
  let lost3 = 0;
  function lost3d(msg) {
    if (!st.map3d) return; const auto = !msg && lost3++ === 0; if (auto) toast('O 3D pesou demais para a placa gráfica. Estou a reabri-lo em modo leve.', 5000);
    pose3 = m3?.pose?.() || pose3; m3?.destroy(); m3 = null; const host = main.querySelector('[data-m3]'); host.innerHTML = `<div class="lm-v3-lost"><p>${auto ? 'A reabrir o 3D em modo leve…' : esc(msg || 'O 3D voltou a pesar demais para a placa gráfica.')}</p>${auto ? '' : '<div class="row"><button type="button" class="btn primary" data-re="1">Abrir em modo leve</button><button type="button" class="btn ghost" data-re="">Abrir normal</button></div><p class="small">Se continuar, fecha outros separadores com 3D aberto.</p>'}</div>`;
    host.querySelectorAll('[data-re]').forEach((b) => { b.onclick = () => setMap3d(true, !!b.dataset.re); }); if (auto) setTimeout(() => { if (st.map3d && !m3) setMap3d(true, true); }, 1500);
  }
  // outra coisa precisa da placa gráfica (ler as fotos de um ator): o 3D fecha e volta a abrir no fim
  let paused3 = false; const onPausa = ({ detail: d }) => { if (!main.isConnected) { window.removeEventListener('portal-3d-pausa', onPausa); return; } if (d && st.map3d && m3) { pose3 = m3.pose?.() || pose3; m3.destroy(); m3 = null; paused3 = true; main.querySelector('[data-m3]').innerHTML = '<p class="lm-v3-msg wait"><i aria-hidden="true"></i>3D em pausa…</p>'; } else if (!d && paused3) { paused3 = false; if (st.map3d) setMap3d(true); } };
  window.addEventListener('portal-3d-pausa', onPausa);
  function setMap3d(on, lite = false) {
    st.map3d = on; main.querySelector('.lm-full')?.classList.toggle('m3', on); const b = main.querySelector('[data-map3d]'); b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on));
    const host = main.querySelector('[data-m3]'); svg.style.display = on ? 'none' : ''; host.hidden = !on;
    main.querySelector('.lm-scale').style.display = on ? 'none' : '';
    if (!on) { keepThumb(); pose3 = m3?.pose?.() || pose3; m3?.destroy(); m3 = null; host.innerHTML = ''; drawSvg(); return; }
    host.innerHTML = `<p class="lm-v3-msg wait" role="status"><i aria-hidden="true"></i>A preparar o 3D…</p><div class="lm-3dhelp"><div class="row wrap-gap"><select class="lm-3dcam" data-m3cam aria-label="Ver pela câmara"></select><select class="lm-3dcam" data-m3scan aria-label="O que se vê do décor" hidden><option value="maq">Maquete</option><option value="scan">Scan</option><option value="both">Os dois</option></select><button type="button" class="btn primary sm" data-m3r disabled>Render</button><span class="lm-v3-s" data-m3s></span><label class="check"><input type="checkbox" data-work ${st.work3d !== false ? 'checked' : ''}> Luz de trabalho</label><label class="check" title="Vês pela câmara e, ao mexeres na vista, mexes na câmara do mapa"><input type="checkbox" data-camlock> Mexer na câmara</label></div><details><summary>Comandos</summary><span>Botão do meio ou esquerdo: rodar · Shift+meio ou direito: deslocar · Roda: aproximar · <kbd>7</kbd> cima <kbd>1</kbd> frente <kbd>3</kbd> lado <kbd>0</kbd> pela câmara (depois Render = a imagem da câmara)</span><span>Arrasta a peça ou o rótulo para mover · seta azul sobe/desce · anel roda · bola aponta · <kbd>G</kbd> mover <kbd>R</kbd> rodar <kbd>Z</kbd> subir/descer · clique confirma, <kbd>Esc</kbd> cancela</span></details></div>`;
    host.querySelector('[data-work]').onchange = (e) => { st.work3d = e.target.checked; requestDraw(); };
    const camSel = host.querySelector('[data-m3cam]');
    const cl = host.querySelector('[data-camlock]'); cl.onchange = () => { if (!data.items.some((x) => x.kind === 'camera')) { cl.checked = false; toast('Põe primeiro uma câmara no mapa.'); return; } m3?.lockCam(cl.checked); };
    camSel.onchange = () => { if (camSel.value) m3?.viewCam(camSel.value); camSel.value = ''; };
    host.querySelector('.lm-3dhelp').addEventListener('pointerdown', (e) => e.stopPropagation(), true);
    const rb = host.querySelector('[data-m3r]'), stx = host.querySelector('[data-m3s]');
    // o render só conhece a maquete: a luz do scan já vem gravada
    rb.onclick = () => { if (st.scanShow && st.scanShow !== 'maq') { st.scanShow = 'maq'; scanUi(); drawSvg(); toast('O render usa a maquete: o scan já traz a luz do dia em que foi feito.'); setTimeout(() => m3?.render(), 250); } else m3?.render(); };
    host.querySelector('[data-m3scan]').onchange = (e) => { st.scanShow = e.target.value; drawSvg(); }; if (data.scan?.path && !st.scanShow) st.scanShow = 'scan'; scanUi();
    import('./view3d.js').then((mod) => mod.create3d(host, {
      edit: true, lite,
      onStatus: (q) => {
        if (q.mode === 'lost') { lost3d(); return; } if (q.mode === 'pronto') { host.querySelector('.lm-v3-msg')?.remove(); return; }
        if (q.mode === 'prep') { rb.disabled = true; stx.textContent = 'A preparar o render…'; }
        if (q.mode === 'render') { rb.disabled = false; rb.textContent = 'Parar'; stx.textContent = `Render · ${q.samples} de ${q.target} passagens`; }
        if (q.mode === 'done') { rb.textContent = 'Tempo real'; stx.textContent = `Render pronto · ${q.samples} passagens em ${Math.round(q.secs)} s`; }
        if (q.mode === 'live') { rb.disabled = false; rb.textContent = 'Render'; stx.textContent = q.changed ? 'Tempo real (mexeste na vista ou no mapa)' : ''; }
        if (q.mode === 'error') { rb.disabled = false; rb.textContent = 'Render'; stx.textContent = q.msg; }
      },
      onPick: (id) => { st.sel = id || null; const it = id && data.items.find((x) => x.id === id); if (it?.kind === 'camera') st.viewCam = it.id; props(); requestDraw(); },
      onMove: (id, patch) => {
        const it = data.items.find((x) => x.id === id); if (!it) return;
        if (!m3snap) { m3snap = JSON.stringify(data.items); hist.push('mover', m3snap); }
        if (patch.x != null) { it.x = patch.x; it.y = patch.y; }
        if (patch.height != null) it.height = Math.round(patch.height * 100) / 100;
        if (patch.rot != null) { it.rot = patch.rot; if (it.aim) delete it.aim; }
        if (patch.tilt != null && (it.kind === 'light' || it.kind === 'camera')) it.tilt = patch.tilt;
        requestDraw();
      },
      onEnd: (id, moved) => { if (m3snap || moved) { save(); props(); } m3snap = null; },
      onView: () => keepView(),
    })).then((ctl) => { if (!st.map3d) { ctl?.destroy(); return; } setTimeout(() => host.querySelector('.lm-v3-msg.wait')?.remove(), 30000); m3 = ctl; if (ctl) { ctl.setTarget(matchMedia('(max-width: 700px)').matches ? 120 : 300); rb.disabled = false; } drawSvg(); if (ctl && pose3) ctl.setPose(pose3); if (ctl && host.querySelector('[data-camlock]')?.checked) ctl.lockCam(true); if (ctl) setTimeout(() => { if (m3 === ctl) keepThumb(); }, 9000); })
      .catch((err) => lost3d(`Não deu para abrir o 3D: ${err.message || err}.`));
  }

  // ---------- vista 3D (view3d.js, carrega à parte: three.js só vem quando se abre) ----------
  let v3 = null;
  const v3opt = { skin: 'clara' };
  function close3d() { st.v3 = false; v3?.destroy(); v3 = null; }
  function model3d(cam, shown, scene, subjectId) {
    const li = lensInfo(cam, G, SENSORS); const ex = expo(data.items.find((x) => x.id === cam.id) || cam);
    let wbK = ex.wb === 'auto' ? 0 : +ex.wb || 5600; // balanço de brancos da câmara
    if (!wbK) { // automático: a temperatura da luz chave na cara do sujeito
      const sub = (subjectId && shown.find((x) => x.id === subjectId)) || shown.find((x) => x.kind === 'person');
      const key = sub && reading(sub, scene, cam).key; const ks = key && scene.src.find((x) => x.id === key.id);
      wbK = ks?.cct && !ks.rgb ? ks.cct : 5600;
    }
    return {
      cam: { x: cam.x, y: cam.y, z: camZ(cam), rot: cam.rot || 0, tilt: +cam.tilt || 0, fov: (2 * Math.atan(li.tv) * 180) / Math.PI, aspect: li.aspect },
      people: shown.filter((x) => x.kind === 'person').map((q) => ({ id: q.id, x: q.x, y: q.y, rot: q.rot || 0, h: q.ph || 1.75, look: personLook(q) })),
      sets: shown.filter((x) => x.kind === 'set').map(setModel),
      src: scene.src, bounces: scene.bounces, Ereq: luxFor(+ex.t, ex), skin: v3opt.skin, wbK, indoor: sunOn() && data.sun.ie === 'int',
      mods: shown.filter((x) => x.kind === 'mod' && G(x.gear_id)).map((q) => { const g = G(q.gear_id); const m = modImpact(g); const cloth = q.fabric ?? g.specs?.fabric ?? ''; const f = fab(cloth); const kind = m.kind === 'bounce' || /ultrabounce/i.test(cloth) ? 'bounce' : m.kind === 'flag' || /negativo|duvetyne/i.test(cloth) ? 'flag' : m.kind === 'net' ? 'net' : 'frame'; return { id: q.id, x: q.x, y: q.y, rot: q.rot || 0, w: m.w, h: m.h, kind, cloth, T: f ? f.T : 1, d: f ? f.d : 0 }; }),
    };
  }
  function draw3d(box, cam, v, shown, lab) {
    const ex = expo(cam); const scene = scn || sceneOf(shown); const camS = shown.find((x) => x.id === cam.id);
    box.classList.add('v3');
    if (!box.querySelector('[data-v3]')) {
      box.innerHTML = `<div class="lm-cv-h"><b data-v3t></b><span data-v3f></span><button type="button" class="lm-cv-b on" data-cv2d title="Voltar à vista simples">3D</button><button type="button" class="lm-cv-b" data-v3big title="Ampliar / reduzir">${ICON.fit}</button><button type="button" class="lm-cv-x" data-cvx aria-label="Fechar a vista da câmara" title="Fechar">${ICON.close}</button></div>
        <div class="lm-v3" data-v3><p class="lm-v3-msg wait" role="status"><i aria-hidden="true"></i>A preparar o 3D…</p></div>
        <div class="lm-v3-bar"><button type="button" class="btn primary sm" data-v3r disabled>Render</button><span class="lm-v3-s" data-v3s>${PRO ? 'Tempo real' : ''}</span><button type="button" class="lm-cv-b" data-v3png title="Guardar a imagem">PNG</button></div>
        <details class="lm-v3-more" ${PRO ? 'open' : ''}><summary>Mais</summary><div class="lm-v3-bar"><label>Pele<select data-v3skin>${Object.entries({ clara: 'Clara', media: 'Média', escura: 'Escura' }).map(([k, l]) => `<option value="${k}" ${k === v3opt.skin ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
          <label>Diafragma<select data-v3c="t">${T_STOPS.map((v) => `<option value="${v}">T${v}</option>`).join('')}</select></label>
          <label>Balanço<select data-v3c="wb">${WB_OPTS.map(([k, l]) => `<option value="${k}">${l}</option>`).join('')}</select></label></div>
        <p class="lm-v3-n" data-v3n></p>
        <p class="lm-v3-c">Cabeça do manequim: “Infinite” de Lee Perry-Smith (Infinite-Realities), CC BY 3.0. Pessoas realistas: dados do MakeHuman (CC0) montados pela ara3d (MIT). Aproximado.</p></details>`;
      box.querySelector('[data-cvx]').onclick = () => { close3d(); st.viewCam = null; drawView(); props(); };
      box.querySelector('[data-cv2d]').onclick = () => { close3d(); box.innerHTML = ''; box.classList.remove('v3', 'big'); drawView(); };
      box.querySelector('[data-v3big]').onclick = () => { box.classList.toggle('big'); };
      box.querySelector('[data-v3skin]').onchange = (e) => { v3opt.skin = e.target.value; drawView(); };
      box.querySelectorAll('[data-v3c]').forEach((sel) => { sel.onchange = () => { const c = data.items.find((x) => x.id === st.viewCam); if (!c) return; const k = sel.dataset.v3c; hist.push('exposição'); setExpo(c, k, k === 'wb' && sel.value === 'auto' ? 'auto' : Number(sel.value)); draw(); save(); }; });
      box.querySelector('[data-v3png]').onclick = () => v3?.save(`${tool.title} ${lab[cam.id] || ''}`).then((ok) => { if (!ok) toast('A imagem saiu vazia: a placa gráfica largou o 3D. Volta a fazer o Render e guarda outra vez.', 6000); });
      const rb = box.querySelector('[data-v3r]'), stx = box.querySelector('[data-v3s]');
      rb.onclick = () => v3?.render();
      const onStatus = (q) => {
        if (q.mode === 'pronto') { box.querySelector('.lm-v3-msg')?.remove(); return; }
        if (q.mode === 'prep') { rb.textContent = 'Render'; rb.disabled = true; stx.textContent = 'A preparar o render…'; }
        if (q.mode === 'render') { rb.textContent = 'Parar'; rb.disabled = false; stx.textContent = `Render · ${q.samples} de ${q.target} passagens`; }
        if (q.mode === 'done') { rb.textContent = 'Tempo real'; stx.textContent = `Render pronto · ${q.samples} passagens em ${Math.round(q.secs)} s`; }
        if (q.mode === 'live') { rb.textContent = 'Render'; rb.disabled = false; stx.textContent = q.changed ? 'Tempo real (o mapa mudou)' : 'Tempo real'; }
        if (q.mode === 'error') { rb.textContent = 'Render'; rb.disabled = false; stx.textContent = q.msg; }
      };
      const host = box.querySelector('[data-v3]');
      // mexer na câmara a partir da imagem: roda = frente e trás, arrastar = lados e altura, Shift (ou botão direito) = virar
      const camIt = () => data.items.find((x) => x.id === st.viewCam && x.kind === 'camera'); let snapd = false, endT = 0, raf3 = 0; const r2 = (q) => Math.round(q * 1000) / 1000;
      const go = (fn) => { const c = camIt(); if (!c) return; if (!snapd) { hist.push('mexer na câmara'); snapd = true; } fn(c); if (!raf3) raf3 = requestAnimationFrame(() => { raf3 = 0; draw(); }); clearTimeout(endT); endT = setTimeout(() => { snapd = false; save(); props(); }, 450); };
      host.classList.add('lm-v3-mv'); host.title = 'Roda: frente e trás · Arrastar: lados e altura · Shift + arrastar: virar'; host.addEventListener('contextmenu', (e) => e.preventDefault());
      host.addEventListener('wheel', (e) => { e.preventDefault(); e.stopPropagation(); go((c) => { const a = ((c.rot || 0) * Math.PI) / 180, k = Math.max(-0.3, Math.min(0.3, -e.deltaY * (e.deltaMode ? 0.03 : 0.0012))) * (e.altKey ? 0.25 : 1); c.x = r2(c.x + Math.cos(a) * k); c.y = r2(c.y + Math.sin(a) * k); }); }, { passive: false });
      host.addEventListener('pointerdown', (e) => {
        if (e.target.closest('button') || !camIt()) return; e.preventDefault(); e.stopPropagation(); let X = e.clientX, Y = e.clientY; const right = e.button === 2; try { host.setPointerCapture(e.pointerId); } catch { /* sem captura */ }
        const mv = (q) => { const dx = q.clientX - X, dy = q.clientY - Y; X = q.clientX; Y = q.clientY; if (!dx && !dy) return; go((c) => { const W = host.clientWidth || 300, fov = lensInfo(c, G, SENSORS).hfov || 40; if (q.shiftKey || right) { c.rot = r2((((c.rot || 0) - (dx / W) * fov + 540) % 360) - 180); c.tilt = r2(Math.max(-85, Math.min(85, (+c.tilt || 0) + (dy / W) * fov))); if (c.aim) delete c.aim; } else { const a = ((c.rot || 0) * Math.PI) / 180, k = (2 * Math.tan((fov * Math.PI) / 360) * 2.2) / W; c.x = r2(c.x + Math.sin(a) * dx * k); c.y = r2(c.y - Math.cos(a) * dx * k); c.height = Math.round(Math.max(0.05, Math.min(9, camZ(c) + dy * k)) * 100) / 100; } }); };
        const up = () => { host.removeEventListener('pointermove', mv); host.removeEventListener('pointerup', up); host.removeEventListener('pointercancel', up); }; host.addEventListener('pointermove', mv); host.addEventListener('pointerup', up); host.addEventListener('pointercancel', up);
      });
      import('./view3d.js').then((mod) => mod.create3d(host, { onStatus })).then((ctl) => {
        setTimeout(() => host.querySelector('.lm-v3-msg.wait')?.remove(), 30000); v3 = ctl; if (!ctl) return;
        ctl.setTarget(matchMedia('(max-width: 700px)').matches ? 120 : 400);
        rb.disabled = false; drawView();
      }).catch((err) => { host.innerHTML = `<p class="lm-v3-msg">Não deu para abrir o 3D (${esc(err.message || err)}).</p>`; });
    }
    box.querySelector('[data-v3t]').textContent = lab[cam.id] || 'Câmara';
    box.querySelectorAll('[data-v3c]').forEach((sel) => { if (document.activeElement !== sel) sel.value = String(ex[sel.dataset.v3c]); });
    const wbOpt = box.querySelector('[data-v3c="wb"] option[value="auto"]'); if (wbOpt) { const m3 = model3d(camS, shown, scene, v.subjectId); wbOpt.textContent = `Da luz chave (${m3.wbK}K)`; }
    box.querySelector('[data-v3f]').textContent = `${v.li.f}mm · ${v.li.hfov.toFixed(0)}°${v.framing ? ` · ${v.framing}` : ''}`;
    const sub = v.subjectId && shown.find((x) => x.id === v.subjectId); const R = sub && reading(sub, scene, camS);
    box.querySelector('[data-v3n]').innerHTML = `T${ex.t} · ISO ${ex.iso} · ${ex.fps} fps ${ex.shutter}°${+ex.nd ? ` · ND ${(ex.nd * 0.3).toFixed(1)}` : ''}${R ? ` — ${esc(sub.name || 'Pessoa')}: <b>${R.E > 0 ? tLabel(R.N) : 'sem luz'}</b>${R.E > 0 ? ` (${fmtLux(R.E)}, ${stopsLabel(R.rel)})` : ''}` : ''}`;
    if (v3) v3.update(model3d(camS, shown, scene, v.subjectId));
  }
  // posições no instante da barra de movimento (st.anim de 0 a 1 do tempo total)
  function shownAt() { const sch = schedule(data.items); return withH(stateAt(data.items, (st.anim || 0) * sch.total, sch)); }
  // ---------- animação das marcas ----------
  const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/></svg>', PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor" stroke="none"/></svg>';
  let rafA = 0;
  const who = (it) => (it.kind === 'person' ? it.name || 'Pessoa' : labels()[it.id] || 'Câmara');
  const secs = (v) => `${(Math.round(v * 10) / 10).toLocaleString('pt-PT', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} s`;
  let barSig = '';
  function animBar() {
    const box = main.querySelector('[data-animbar]'); if (!box) return;
    const sch = schedule(data.items); const movers = data.items.filter((x) => sch.map.has(x.id));
    if (!movers.length) { if (box.innerHTML) { box.innerHTML = ''; barSig = ''; } if (st.anim != null) stopAnim(true); return; }
    const tot = sch.total || 1, sig = movers.map((m) => { const s2 = sch.map.get(m.id); return `${m.id}:${s2.start.toFixed(2)}:${s2.dur.toFixed(2)}:${who(m)}:${m.id === st.sel}`; }).join('|');
    if (sig !== barSig) {
      barSig = sig;
      // uma linha por quem anda: a barra vai de quando começa a quando acaba (como numa timeline de montagem)
      box.innerHTML = `<button type="button" class="lm-ab lm-play primary" data-play title="Ver o movimento">${PLAY}<span>Movimento</span></button>
        <div class="lm-tl-w"><div class="lm-tl-rows">${movers.map((m) => { const s2 = sch.map.get(m.id); return `<button type="button" class="lm-tl-r ${m.id === st.sel ? 'on' : ''}" data-tlsel="${m.id}" title="${esc(who(m))}: ${secs(s2.start)} a ${secs(s2.end)}"><span class="lm-tl-l">${esc(who(m))}</span><span class="lm-tl-tr"><i class="${m.kind}" style="left:${(s2.start / tot) * 100}%;width:${Math.max(1.5, (s2.dur / tot) * 100)}%"></i></span></button>`; }).join('')}<span class="lm-tl-ph" data-ph></span></div>
        <input type="range" class="lm-t" data-t min="0" max="1000" value="0" aria-label="Momento do movimento"></div><span class="lm-tl-n" data-tn></span>`;
      box.querySelector('[data-play]').addEventListener('click', () => (st.playing ? stopAnim() : play()));
      box.querySelector('[data-t]').addEventListener('input', (e) => { stopAnim(); st.anim = +e.target.value / 1000; drawSvg(); });
      box.querySelectorAll('[data-tlsel]').forEach((b) => b.addEventListener('click', () => { if (st.playing) stopAnim(); st.sel = b.dataset.tlsel; draw(); }));
    }
    const a = st.anim || 0;
    box.querySelector('[data-t]').value = Math.round(a * 1000);
    box.querySelector('[data-ph]').style.left = `calc(var(--tl-l) + (100% - var(--tl-l)) * ${a})`;
    box.querySelector('[data-tn]').textContent = `${secs(a * sch.total)} / ${secs(sch.total)}`;
    box.querySelector('[data-play]').innerHTML = `${st.playing ? PAUSE : PLAY}<span>${st.playing ? 'Pausa' : 'Movimento'}</span>`;
  }
  function play() {
    if (st.anim == null || st.anim >= 1) st.anim = 0;
    const dur = Math.max(1.5, schedule(data.items).total) * 1000; let last = performance.now(); // em tempo real
    st.playing = true; st.markFor = null; canvas.classList.remove('marking');
    const step = (now) => { st.anim = Math.min(1, st.anim + (now - last) / dur); last = now; drawSvg(); if (st.anim < 1 && st.playing) rafA = requestAnimationFrame(step); else { st.playing = false; animBar(); } };
    rafA = requestAnimationFrame(step); animBar();
  }
  function stopAnim(reset = false) { cancelAnimationFrame(rafA); st.playing = false; if (reset) st.anim = null; animBar(); }

  // ---------- ferramentas da direita: listas do equipamento (e do catálogo, se não estiver limitado) ----------
  const POP_CAT = { light: 'light', camera: 'camera', mod: 'modifier', stand: 'stand' };
  const placeable = (g) => g.category !== 'modifier' || PLACE.includes(g.specs?.mod);
  const norm = (x) => String(x || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  let popKind = null; let popQ = '';
  function closePop() { const pop = main.querySelector('[data-pop]'); pop.hidden = true; popKind = null; main.querySelectorAll('[data-tool]').forEach((b) => b.classList.remove('on')); }
  function openPop(kind, btn) {
    const pop = main.querySelector('[data-pop]');
    if (popKind === kind) return closePop();
    solo('pop'); popKind = kind; popQ = '';
    main.querySelectorAll('[data-tool]').forEach((b) => b.classList.toggle('on', b === btn));
    const r = btn.getBoundingClientRect(); const host = main.querySelector('.lm-full').getBoundingClientRect();
    pop.style.top = `${Math.max(8, Math.min(r.top - host.top, host.height - 460))}px`;
    pop.hidden = false; drawPop();
  }
  function drawPop() {
    const pop = main.querySelector('[data-pop]'); const kind = popKind; if (!kind) return;
    if (kind === 'person' || kind === 'natural' || kind === 'set') {
      const list = kind === 'person' ? [...characters.map((c) => [c, c]), ['', 'Outra pessoa']] : kind === 'natural' ? Object.entries(NATURAL) : Object.entries(SET).map(([k, v2]) => [k, v2[0]]);
      pop.innerHTML = `<h4>${{ person: 'Pessoa', natural: 'Luz natural', set: 'Peça de décor' }[kind]}</h4><div class="lm-pl">${list.map(([k, l]) => `<button type="button" class="lm-pi" data-basic="${esc(k)}"><span>${esc(l)}</span></button>`).join('')}</div>`;
      pop.querySelectorAll('[data-basic]').forEach((b) => b.addEventListener('click', () => { closePop(); if (kind === 'person') addBasic('person', null, b.dataset.basic); else addBasic(kind, b.dataset.basic); }));
      return;
    }
    const cat = POP_CAT[kind]; const u = used(); const words = norm(popQ).split(/\s+/).filter(Boolean);
    const match = (g) => words.every((w) => norm(`${g.brand} ${g.name} ${specLine(g)}`).includes(w));
    const mine = gear.filter((g) => g.category === cat && placeable(g) && match(g));
    const inList = (c) => gear.some((g) => g.category === c.category && norm(g.name) === norm(c.name) && norm(g.brand) === norm(c.brand));
    const cat2 = data.limit ? [] : CATALOG.map((c, i) => ({ c, i })).filter(({ c }) => c.category === cat && placeable(c) && !inList(c) && match(c));
    const title = { light: 'Luzes', camera: 'Câmaras', mod: 'Frames, bandeiras, rebatedores', stand: 'Tripés e suportes' }[kind];
    pop.innerHTML = `<h4>${title}</h4><input type="search" class="lm-pq" data-pq placeholder="Procurar…" value="${esc(popQ)}" aria-label="Procurar">
      <div class="lm-pl">${mine.length ? `<span class="lm-plh">Equipamento do projeto</span>${mine.map((g) => { const n = u.get(g.id) || 0; return `<button type="button" class="lm-pi ${n >= g.qty ? 'full' : ''} ${n > g.qty ? 'over' : ''}" draggable="true" data-kit-g="${g.id}" title="${esc(specLine(g))}"><span class="lm-kit-n">${esc(g.name)}<small>${esc([g.brand, specLine(g)].filter(Boolean).join(' · '))}</small></span><span class="lm-kit-c">${n}/${g.qty}</span></button>`; }).join('')}` : `<p class="muted small">${words.length ? 'Nada na lista com isto.' : 'Ainda não há nada desta categoria no equipamento.'}</p>`}
      ${cat2.length ? `<span class="lm-plh">Catálogo geral <small>(entra sozinho na lista)</small></span>${cat2.slice(0, 40).map(({ c, i }) => `<button type="button" class="lm-pi cat" data-cat-i="${i}" title="${esc(specLine(c))}"><span class="lm-kit-n">${esc(c.name)}<small>${esc([c.brand, specLine(c)].filter(Boolean).join(' · '))}</small></span><span class="lm-kit-c">${ICON.plus}</span></button>`).join('')}` : ''}
      ${data.limit ? `<p class="muted small lm-limhint">Limitado à lista. Desliga “Só a lista de equipamento” em cima para ir buscar ao catálogo geral.</p>` : ''}</div>
      <button type="button" class="btn ghost sm" data-own>${ICON.plus} ${data.limit ? 'Juntar ao equipamento…' : 'Outro (escrever à mão)…'}</button>`;
    const q = pop.querySelector('[data-pq]'); q.addEventListener('input', () => { popQ = q.value; const pos = q.selectionStart; drawPop(); const q2 = pop.querySelector('[data-pq]'); q2.focus(); q2.setSelectionRange(pos, pos); });
    pop.querySelectorAll('[data-kit-g]').forEach((b) => {
      b.addEventListener('click', () => { closePop(); addGear(G(b.dataset.kitG)); });
      b.addEventListener('dragstart', (e) => { e.dataTransfer.setData('text/x-gear', b.dataset.kitG); e.dataTransfer.effectAllowed = 'copy'; });
    });
    pop.querySelectorAll('[data-cat-i]').forEach((b) => b.addEventListener('click', async () => { const row = await fromCatalog(CATALOG[+b.dataset.catI]); if (row) { closePop(); addGear(row, null, true); } }));
    pop.querySelector('[data-own]').addEventListener('click', () => { closePop(); addGearModal(p, { cat, onDone: async (row) => { gear = await loadGear(p.id); draw(); if (row && !data.limit) addGear(G(row.id), null, true); } }); });
  }
  // junta uma peça do catálogo geral à lista de equipamento do projeto
  async function fromCatalog(c) {
    const { data: row, error } = await sb.from('gear').insert({ project_id: p.id, category: c.category, name: c.name, brand: c.brand || '', qty: 1, specs: JSON.parse(JSON.stringify(c.specs || {})), position: Date.now() / 1000 }).select().single();
    if (error) { toast(error.message); return null; }
    gear.push(row); toast(`${gearName(row)} juntado ao equipamento do projeto.`);
    return row;
  }
  function kit() { if (popKind) drawPop(); }

  // garante que há unidades na lista; se não houver, pergunta se junta mais uma ao equipamento
  async function ensureUnit(g, extra = 0, fresh = false) {
    const n = (used().get(g.id) || 0) + extra;
    if (n < g.qty || fresh) return true;
    if (!data.limit) {
      const { error } = await sb.from('gear').update({ qty: n + 1, updated_at: new Date().toISOString() }).eq('id', g.id);
      if (error) { toast(error.message); return false; }
      g.qty = n + 1; toast(`Equipamento atualizado: ${gearName(g)} passa a ${g.qty}.`); return true;
    }
    return new Promise((resolve) => {
      const m = modal(`<h2>Só há ${g.qty} na lista</h2><p>${esc(gearName(g))} já está ${n === 1 ? 'uma vez' : n + ' vezes'} neste mapa e o equipamento do projeto tem ${g.qty}. Para usar mais um, junta-o à lista (a quantidade passa para ${n + 1}).</p>
        <div class="row end"><button type="button" class="btn ghost" data-close>Cancelar</button><button type="button" class="btn primary" data-yes>Juntar mais um ao equipamento</button></div>`, { onClose: () => resolve(false) });
      m.el.querySelector('[data-yes]').addEventListener('click', async () => {
        const { error } = await sb.from('gear').update({ qty: n + 1, updated_at: new Date().toISOString() }).eq('id', g.id);
        if (error) { toast(error.message); return; }
        g.qty = n + 1; toast(`${gearName(g)}: agora são ${g.qty} no equipamento.`);
        m.el.querySelector('[data-yes]').disabled = true; resolve(true); setTimeout(() => m.close(), 0);
      });
    });
  }

  const center = () => { const { w, h } = size(); const v = st.view; return { x: Math.round(((w / 2 - v.x) / v.k) * 10) / 10, y: Math.round(((h / 2 - v.y) / v.k) * 10) / 10 }; };
  async function addGear(g, at, fresh = false) {
    if (!g) return;
    if (!(await ensureUnit(g, 0, fresh))) return;
    const pos = at || center();
    const b = { id: uid(), x: pos.x, y: pos.y, rot: 0, gear_id: g.id };
    let it;
    if (g.category === 'light') { const s = g.specs || {}; it = { ...b, kind: 'light', intensity: 70, cct: s.cct ? (s.color === 'tungsten' ? s.cct[0] : s.cct[1] >= 5600 && s.cct[0] <= 5600 ? 5600 : s.cct[1]) : 5600, gel: '', diff: '', mod_id: null, height: 2.2, tilt: -15, dmx: '', notes: '' }; }
    else if (g.category === 'camera') { const lens = gear.find((x) => x.category === 'lens'); const f = lens ? (lensFocals(lens)?.[2] || lensFocals(lens)?.[0] || lens.specs?.zoom?.[0] || 35) : 35; it = { ...b, kind: 'camera', rot: -90, code: '', lens_id: lens?.id || null, focal: f, height: 1.5, tilt: 0 }; }
    else if (g.category === 'modifier') it = { ...b, kind: 'mod', fabric: g.specs?.fabric ?? '' };
    else if (g.category === 'stand') it = { ...b, kind: 'stand', height: g.specs?.max_h ? Math.min(2.2, g.specs.max_h) : null };
    else return toast('Só luzes, câmaras, modificadores e tripés vão para o mapa.');
    hist.push('juntar'); data.items.push(it); st.sel = it.id; draw(); save();
  }
  function addBasic(kind, sub, name) {
    const pos = center(); const b = { id: uid(), kind, x: pos.x, y: pos.y, rot: 0 };
    const it = kind === 'person' ? { ...b, name: name ?? characters[0] ?? '' }
      : kind === 'natural' ? { ...b, type: sub, cct: sub === 'ceu' ? 7000 : sub === 'sol' ? 5600 : 6000, intensity: 100, notes: '' }
      : { ...b, piece: sub, w: SET[sub][1], h: SET[sub][2] };
    hist.push('juntar'); data.items.push(it); st.sel = it.id; draw(); save();
  }

  // ---------- propriedades ----------
  const fld = (k, label, val, type = 'text', extra = '') => `<label class="mini">${label}<input data-k="${k}" type="${type}" value="${esc(val ?? '')}" ${extra}></label>`;
  const standSel = (it, use) => { const list = gear.filter((g) => g.category === 'stand'); const pref = list.filter((g) => (g.specs?.stand || 'light') === use); const rest = list.filter((g) => !pref.includes(g)); return list.length ? `<label class="mini">Tripé / suporte<select data-k="stand_id"><option value="">—</option>${[...pref, ...rest].map((g) => `<option value="${g.id}" ${g.id === it.stand_id ? 'selected' : ''}>${esc(gearName(g))}</option>`).join('')}</select></label>` : ''; };
  const opt = (list, cur, none) => `${none != null ? `<option value="">${none}</option>` : ''}${list.map((g) => `<option value="${g.id}" ${g.id === cur ? 'selected' : ''}>${esc(gearName(g))}</option>`).join('')}`;
  // escolher um modificador: os do equipamento do projeto e, sem "Só a lista", também os do catálogo geral (entram na lista)
  const catMods = (kinds) => (data.limit ? [] : CATALOG.map((c, i) => ({ c, i })).filter(({ c }) => c.category === 'modifier' && kinds.includes(c.specs?.mod) && !gear.some((g) => g.category === 'modifier' && norm(g.name) === norm(c.name) && norm(g.brand) === norm(c.brand))));
  function modClothSel(it, g) {
    const k = g?.specs?.mod || 'frame'; if (k === 'flag') return '';
    const list = k === 'bounce' ? SURFACES : k === 'net' ? NETS : FABRICS.filter((x) => !NETS.includes(x));
    const cur = it.fabric ?? g?.specs?.fabric ?? '';
    return `<label class="mini">${k === 'bounce' ? 'Superfície' : 'Tela'}<select data-k="fabric">${list.map((x) => { const f = fab(x); return `<option value="${esc(x)}" ${x === cur ? 'selected' : ''}>${x ? `${x}${f && k !== 'bounce' ? ` (−${String(f.stops).replace('.', ',')})` : ''}` : '—'}</option>`; }).join('')}</select></label>`;
  }
  function modSel(it, key, label, mine, kinds) {
    const cat = catMods(kinds); const cur = G(it[key]); const lg = G(it.gear_id);
    const o = (g, v, f) => `<option value="${v}" ${v === it[key] ? 'selected' : ''} ${f.ok || v === it[key] ? '' : 'disabled'}>${esc(gearName(g))} — ${esc(f.ok ? impactLine(g) : f.why)}${f.ok && f.adapter ? ' (com adaptador)' : ''}</option>`;
    const rows = [...mine.map((g) => ({ g, v: g.id })), ...cat.map(({ c, i }) => ({ g: c, v: `cat:${i}`, cat: true }))].map((r) => ({ ...r, f: fitOf(it, key, r.g) }));
    const fits = rows.filter((r) => r.f.ok || r.v === it[key]), no = rows.filter((r) => !r.f.ok && r.v !== it[key]);
    const mineOk = fits.filter((r) => !r.cat), catOk = fits.filter((r) => r.cat);
    const curFit = cur && fitOf(it, key, cur);
    const lname = lg ? gearName(lg) : 'esta luz';
    return `<label class="mini">${label}<select data-k="${key}"><option value="">${rows.length ? 'Nenhum' : 'Nenhum no equipamento'}</option>${mineOk.map((r) => o(r.g, r.v, r.f)).join('')}${catOk.length ? `<optgroup label="Catálogo geral (entra na lista)">${catOk.map((r) => o(r.g, r.v, r.f)).join('')}</optgroup>` : ''}${no.length ? `<optgroup label="Não encaixa em ${esc(lname)}">${no.map((r) => o(r.g, r.v, r.f)).join('')}</optgroup>` : ''}</select></label>
      ${cur && curFit && !curFit.ok ? `<p class="lm-warn small" data-nofit="${key}">${esc(gearName(cur))} não encaixa em ${esc(lname)}: ${esc(curFit.why)}.</p>` : ''}
      ${cur ? (curFit?.ok && curFit.why ? `<p class="small muted lm-modfx">${esc(curFit.why)}</p>` : '') : !mineOk.length && data.limit ? `<p class="small muted lm-modfx">${mine.length ? 'Nada da lista encaixa nesta luz' : 'Só a lista de equipamento'}: <button type="button" class="link-btn small" data-addmod="${key}">juntar do catálogo…</button></p>` : ''}`;
  }
  // spot / flood: o do fresnel posto na luz, ou o do próprio aparelho (fresnéis de estúdio, open face focáveis)
  function spotSel(it, L) {
    const r = L.m?.kind === 'fresnel' ? { sp: L.m.sp, fl: L.m.fl, def: 25 } : !L.m && L.F ? { sp: L.F.sp, fl: L.F.fl, def: native(L.g, L.s).beam } : null;
    if (!r) return '';
    const v = Math.round(spotAngle(it, r, r.def));
    return `<label class="mini lm-range">Spot / flood <b data-out="spot">${v}°</b><input data-k="spot" type="range" min="${r.sp}" max="${r.fl}" step="1" value="${v}"></label><p class="small muted lm-spotx"><span>spot ${r.sp}°</span><span>flood ${r.fl}°</span></p>`;
  }
  // aspeto no 3D: manequim, ou uma pessoa realista (mulher/homem, idade, pele, cabelo, roupa) montada no browser (people3d.js)
  // ator desta pessoa (actors.js): escolhido, ou o que tem o nome da personagem. A cara e a roupa vêm dele
  const actorOf = (it) => actorFor(it, actors, chars);
  const personLook = (it) => { const a = actorOf(it); return a ? lookOf(a) : it.look || null; };
  const reloadActors = async () => { actors = await loadActors(p.id); draw(); };
  function openActor(it) { const a = actorOf(it); const c = chars.find((x) => nm(x.name) === nm(it.name)); editActor(p, a, { chars, preset: { name: it.name || '', character_id: c?.id || null, height_cm: personH(it) ? Math.round(personH(it) * 100) : '', look: it.look?.k ? it.look : null }, onSaved: async (row) => { hist.push('ator'); if (row) it.actor = row.id; else delete it.actor; delete it.look; await reloadActors(); save(); } }); }
  function lookBlock(it) {
    const act = actorOf(it); const pick = `<label class="mini">Ator<select data-actor><option value="none">Manequim</option>${actors.map((a) => `<option value="${a.id}" ${a.id === act?.id ? 'selected' : ''}>${esc(a.name)}</option>`).join('')}<option value="+">+ Novo ator…</option></select></label>`;
    if (act) return `<div class="ac-in">${pick}<button type="button" class="btn ghost sm" data-openactor>Editar cara e roupa</button></div>`;
    const L = it.look || {}; const o = (list, cur) => list.map(([v, l]) => `<option value="${esc(v)}" ${v === cur ? 'selected' : ''}>${esc(l)}</option>`).join('');
    return `<div class="ac-in">${pick}<button type="button" class="btn ghost sm" data-openactor>${ICON.camera || ''} Cara a partir de fotos</button></div><details class="lm-more lm-look" ${L.k ? 'open' : ''}><summary>Aspeto no 3D${L.k ? `: ${L.k === 'f' ? 'mulher' : 'homem'}` : ''}</summary>
      <label class="mini">Pessoa<select data-look="k">${o(LOOK_KINDS, L.k || '')}</select></label>
      ${L.k ? `<div class="lm-pair"><label class="mini">Idade<input data-look="age" type="number" min="5" max="90" step="1" value="${+L.age || 30}"></label><label class="mini">Pele<select data-look="skin">${o(LOOK_SKINS, L.skin || 'clara')}</select></label></div>
      <div class="lm-pair"><label class="mini">Cabelo<select data-look="hair">${o(HAIRS, L.hair || '')}</select></label><label class="mini">Cor<select data-look="hc">${o(HAIR_COLORS, L.hc || '')}</select></label></div>
      <label class="mini">Roupa<select data-look="out">${o(OUTFITS.filter((x) => x[0] !== 'pecas'), L.out || 'casual')}</select></label>
      <p class="small muted">Montada no teu computador (a primeira vez demora uns segundos). Dados abertos do MakeHuman (CC0).</p>` : '<p class="small muted">Escolhe mulher ou homem para uma pessoa sem cara própria.</p>'}
    </details>`;
  }
  // o que se usa menos fica dobrado em "Mais" (aberto uma vez, fica aberto)
  const more = (html) => (PRO ? html : `<details class="lm-more" data-more ${st.more ? 'open' : ''}><summary>Mais</summary>${html}</details>`);
  function props() {
    const it = data.items.find((x) => x.id === st.sel); const box = main.querySelector('[data-props]');
    box.hidden = !it; if ((it?.id || null) !== soloSel) { soloSel = it?.id || null; if (it) solo('props'); }
    if (!it) { box.innerHTML = `<h3 class="h3">Como funciona</h3><ul class="lm-help"><li>Junta luzes, câmaras e frames a partir do <b>Equipamento</b> à esquerda.</li><li>Arrasta para mover; a bolinha azul roda (Shift = livre).</li><li>Setas movem 10 cm (Shift: 50 cm).</li><li><kbd>Delete</kbd> apaga · <kbd>Ctrl</kbd>+<kbd>D</kbd> duplica · <kbd>Ctrl</kbd>+<kbd>Z</kbd> desfaz.</li><li>Roda do rato aproxima; arrastar o fundo move o mapa.</li></ul>`; return; }
    let f = ''; let head = '';
    if (it.kind === 'light') {
      const L = lightInfo(it); const s = L.s; const fixed = s.cct && s.cct[0] === s.cct[1];
      const mods = gear.filter((g) => g.category === 'modifier' && ATTACH.includes(g.specs?.mod)); const accs = gear.filter((g) => g.category === 'modifier' && ACCESSORY.includes(g.specs?.mod));
      // compacto: o aparelho é o próprio seletor (a ficha fica numa linha por baixo), réguas numa linha, o resto agrupado
      head = L.g ? '' : `<p class="lm-warn">Esta luz não está no equipamento do projeto. Escolhe uma da lista:</p>`;
      f = `<label class="mini lm-gearsel" title="Aparelho"><select data-k="gear_id" aria-label="Aparelho">${opt(gear.filter((g) => g.category === 'light'), it.gear_id, L.g ? null : '— escolher —')}</select></label>${L.g ? `<p class="lm-gearspec">${esc(specLine(L.g))}</p>` : ''}
        <label class="mini lm-range">Intensidade <b data-out="intensity">${Math.round(+it.intensity || 0)}%</b><input data-k="intensity" type="range" min="0" max="100" step="1" value="${+it.intensity || 0}"></label>
        ${s.color === 'rgb' ? `<div class="lm-pair"><label class="mini">Cor RGB<input data-k="rgb" type="color" value="${esc(it.rgb || '#ffffff')}"></label><button type="button" class="btn ghost sm" data-norgb ${it.rgb ? '' : 'hidden'}>Usar temperatura</button></div>` : ''}
        ${fixed ? `<p class="small muted">Temperatura fixa: ${s.cct[0]}K</p>` : `<label class="mini lm-range">Temperatura <b data-out="cct">${L.cct}K</b><input data-k="cct" type="range" min="${s.cct?.[0] || 2000}" max="${s.cct?.[1] || 10000}" step="50" value="${L.cct}"></label>`}
        ${PRO ? '' : `${modSel(it, 'mod_id', 'Modificador', mods, ATTACH)}<div class="lm-pair">${fld('height', 'Altura (m)', it.height, 'number', 'step="0.1" min="0"')}${fld('tilt', 'Inclinação (°)', it.tilt, 'number', 'step="5" min="-90" max="90"')}</div><p class="lm-read" data-read></p>`}
        ${more(`<div class="lm-pair"><label class="mini">Gelatina<select data-k="gel">${GELS.map(([k, l]) => `<option value="${esc(k)}" ${k === (it.gel || '') ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
        <label class="mini">Difusão<select data-k="diff">${FABRICS.filter((x) => !/negativo|ultrabounce/i.test(x)).map((x) => { const f = fab(x); return `<option value="${esc(x)}" ${x === (it.diff || '') ? 'selected' : ''}>${x ? `${x} (−${String(f.stops).replace('.', ',')})` : 'Sem difusão'}</option>`; }).join('')}</select></label></div>
        ${PRO ? modSel(it, 'mod_id', 'Modificador', mods, ATTACH) : ''}
        ${spotSel(it, L)}
        ${modSel(it, 'acc_id', 'Acessório', accs, ACCESSORY)}
        ${PRO ? `<div class="lm-pair">${fld('height', 'Altura (m)', it.height, 'number', 'step="0.1" min="0"')}${fld('tilt', 'Inclinação (°)', it.tilt, 'number', 'step="5" min="-90" max="90"')}</div>
        <p class="lm-read" data-read></p>` : ''}
        <details class="lm-more" ${it.dmx || it.notes || it.battery || it.stand_id ? 'open' : ''}><summary>Tripé, DMX e notas</summary>
          ${standSel(it, 'light')}
          <div class="lm-pair">${fld('dmx', 'Canal DMX', it.dmx, 'text', 'placeholder="ex: U1 / 101"')}${s.battery ? `<label class="check mini-check"><input type="checkbox" data-k="battery" ${it.battery ? 'checked' : ''}> A bateria</label>` : ''}</div>
          ${fld('notes', 'Notas', it.notes)}
        </details>${PRO ? '' : fld('rot', 'Rotação (°)', Math.round(it.rot || 0), 'number', 'step="5"')}`)}`;
    }
    if (it.kind === 'camera') {
      const cam = G(it.gear_id); const lens = G(it.lens_id); const focals = lens ? lensFocals(lens) : null;
      head = cam ? `<p class="lm-gear"><b>${esc(gearName(cam))}</b><small>${esc(specLine(cam))}</small></p>` : '<p class="lm-warn">Esta câmara não está no equipamento. Escolhe uma da lista:</p>';
      const lenses = gear.filter((g) => g.category === 'lens');
      const camSel = `<label class="mini">Câmara<select data-k="gear_id">${opt(gear.filter((g) => g.category === 'camera'), it.gear_id, cam ? null : '— escolher —')}</select></label>
        ${it.shot_id && shotOf(it.shot_id) ? '' : fld('code', 'Plano / câmara', it.code, 'text', 'placeholder="ex: 5.1 ou A-cam"')}
        <label class="mini">Objetiva<select data-k="lens_id">${opt(lenses, it.lens_id, lenses.length ? '— escolher —' : 'Nenhuma no equipamento')}</select></label>`;
      const focal = focals && focals.length ? `<label class="mini">Focal<select data-k="focal">${focals.map((x) => `<option value="${x}" ${+x === +it.focal ? 'selected' : ''}>${x} mm</option>`).join('')}</select></label>`
        : fld('focal', `Focal (mm)${lens?.specs?.zoom ? ` · ${lens.specs.zoom[0]}–${lens.specs.zoom[1]}` : ''}`, it.focal, 'number', `min="${lens?.specs?.zoom?.[0] || 4}" max="${lens?.specs?.zoom?.[1] || 1200}"`);
      const hgt = `<div class="lm-pair">${fld('height', 'Altura (m)', it.height, 'number', 'step="0.1" min="0"')}${fld('tilt', 'Inclinação (°)', it.tilt, 'number', 'step="5" min="-90" max="90"')}</div>`;
      const segue = data.items.some((x) => x.kind === 'person') ? `<label class="mini">Segue<select data-k="aim"><option value="">Ninguém (direção fixa)</option>${data.items.filter((x) => x.kind === 'person').map((x) => `<option value="${x.id}" ${x.id === it.aim ? 'selected' : ''}>${esc(x.name || 'Pessoa')}</option>`).join('')}</select></label>` : '';
      const view = `<button type="button" class="btn ghost sm" data-view>${st.viewCam === it.id ? 'Esconder a vista da câmara' : 'Ver a vista da câmara'}</button>`;
      if (PRO) f = `${planBlock(it)}${camSel}${focal}${standSel(it, 'camera')}${hgt}${camExpoBlock(it)}${segue}<p class="lm-read" data-read></p>${movBlock(it)}${view}`;
      else { if (cam) head = ''; f = `${focal}${hgt}${segue}<p class="lm-read" data-read></p>${view}${more(`${camSel}${standSel(it, 'camera')}${camExpoBlock(it)}${movBlock(it)}${planBlock(it)}${fld('rot', 'Rotação (°)', Math.round(it.rot || 0), 'number', 'step="5"')}`)}`; }
    }
    if (it.kind === 'stand') {
      const g = G(it.gear_id);
      head = g ? `<p class="lm-gear"><b>${esc(gearName(g))}</b><small>${esc(specLine(g))}</small></p>` : '<p class="lm-warn">Não está no equipamento.</p>';
      f = `<label class="mini">Tripé / suporte<select data-k="gear_id">${opt(gear.filter((x) => x.category === 'stand'), it.gear_id, g ? null : '— escolher —')}</select></label>${fld('height', 'Altura (m)', it.height, 'number', 'step="0.1" min="0"')}${fld('notes', 'Notas (ex: com bandeira 24x36)', it.notes)}`;
    }
    if (it.kind === 'mod') {
      const g = G(it.gear_id);
      head = g ? `<p class="lm-gear"><b>${esc(gearName(g))}</b><small>${esc(specLine(g))}</small></p>` : '<p class="lm-warn">Não está no equipamento.</p>';
      f = `<label class="mini">Peça<select data-k="gear_id">${opt(gear.filter((x) => x.category === 'modifier' && PLACE.includes(x.specs?.mod)), it.gear_id, g ? null : '— escolher —')}</select></label>
        ${standSel(it, 'light')}
        ${modClothSel(it, g)}<p class="lm-read" data-read></p>${fld('notes', 'Notas', it.notes)}`;
    }
    if (it.kind === 'natural') f = `<label class="mini">Tipo<select data-k="type">${Object.entries(NATURAL).map(([k, v]) => `<option value="${k}" ${k === it.type ? 'selected' : ''}>${v}</option>`).join('')}</select></label>${it.type === 'sol' && it.auto ? `<p class="small muted">Segue o <button type="button" class="link-btn small" data-opensun>Sol (onde e quando)</button>: ${esc(data.sun?.time || '')}, ${it.elev}° de altura, ${fmtLux(+it.lux || 0)}. Muda a hora lá.</p>` : it.type === 'sol' ? `<label class="mini lm-range">Altura do sol <b data-out="elev">${it.elev ?? 35}°</b><input data-k="elev" type="range" min="2" max="90" step="1" value="${it.elev ?? 35}"></label>` : ''}
      <label class="mini lm-range">Temperatura <b data-out="cct">${+it.cct || 5600}K</b><input data-k="cct" type="range" min="2000" max="12000" step="100" value="${+it.cct || 5600}"></label>
      <label class="mini lm-range">Força <b data-out="intensity">${Math.round(+it.intensity || 0)}%</b><input data-k="intensity" type="range" min="0" max="100" value="${+it.intensity || 0}"></label>${fld('notes', 'Notas (hora, direção…)', it.notes)}`;
    if (it.kind === 'person') f = `<label class="mini">Nome<input data-k="name" list="lm-chars" value="${esc(it.name || '')}"><datalist id="lm-chars">${characters.map((c) => `<option value="${esc(c)}">`).join('')}</datalist></label>${PRO ? `${heightBlock(it)}${lookBlock(it)}<div class="lm-read lm-luz" data-read></div>${movBlock(it)}` : `<div class="lm-read lm-luz" data-read></div>${lookBlock(it)}${more(`${heightBlock(it)}${movBlock(it)}${fld('rot', 'Rotação (°)', Math.round(it.rot || 0), 'number', 'step="5"')}`)}`}`;
    if (it.kind === 'set') f = `<label class="mini">Peça<select data-k="piece">${Object.entries(SET).map(([k, v]) => `<option value="${k}" ${k === it.piece ? 'selected' : ''}>${v[0]}</option>`).join('')}</select></label><div class="lm-pair">${fld('w', 'Largura (m)', it.w, 'number', 'step="0.1" min="0.1"')}${fld('h', 'Profundidade (m)', it.h, 'number', 'step="0.05" min="0.05"')}</div><div class="lm-pair">${fld('ht', 'Altura (m)', Math.round((setZ(it)[1] - setZ(it)[0]) * 100) / 100, 'number', 'step="0.05" min="0.01"')}${fld('base', 'Do chão (m)', setZ(it)[0], 'number', 'step="0.05" min="0"')}</div><div class="lm-pair">${fld('name', 'Nome', it.name, 'text', `placeholder="${esc(SET[it.piece]?.[0] || '')}"`)}${it.piece === 'janela' || it.piece === 'vao' || it.parts ? '' : fld('col', 'Cor', setCol(it) || MATS[it.mat]?.col || '#808080', 'color')}</div>${it.parts ? '<p class="small muted">Peça modelada com o Claude. Para mudar a forma ou os materiais, pede-lhe; aqui podes mudar o tamanho e o sítio.</p>' : ''}${it.piece === 'janela' || it.piece === 'vao' || it.parts ? '' : `<label class="mini">Material<select data-k="mat"><option value="">Simples</option>${Object.entries(MATS).map(([k, v]) => `<option value="${k}" ${k === it.mat ? 'selected' : ''}>${v.l}</option>`).join('')}</select></label>`}${it.parts && isCurtain(it) ? `<label class="mini">Tecido da cortina<select data-cloth>${it.parts.some((q) => CURTAINS.includes(q.mat)) ? '' : '<option value="">Tecido simples (tapa a luz)</option>'}${CURTAINS.map((k) => `<option value="${k}" ${it.parts.some((q) => q.mat === k) ? 'selected' : ''}>${MATS[k].l}</option>`).join('')}</select></label>` : ''}${it.piece === 'parede' ? `<label class="mini">Chão da sala (3D)<select data-floor><option value="">Simples</option>${FLOORS.map((k) => `<option value="${k}" ${data.items.some((x) => x.chao === k) ? 'selected' : ''}>${MATS[k].l}</option>`).join('')}</select></label>` : ''}`;
    const title = { light: 'Luz', camera: 'Câmara', person: 'Pessoa', set: 'Décor', mod: 'Modificador', natural: 'Luz natural', stand: 'Tripé / suporte' }[it.kind];
    box.innerHTML = `<h3 class="h3">${title} <span class="muted">${esc(labels()[it.id] || '')}</span></h3>${head}${f}${!PRO && ['light', 'camera', 'person'].includes(it.kind) ? '' : fld('rot', 'Rotação (°)', Math.round(it.rot || 0), 'number', 'step="5"')}
      <div class="row"><button type="button" class="btn ghost" data-dup>Duplicar</button><button type="button" class="btn ghost danger-text" data-del>${ICON.trash} Apagar</button></div>`;
    const readout = () => {
      const r = box.querySelector('[data-read]'); if (!r) return;
      if (!PRO && (it.kind === 'light' || it.kind === 'mod')) { r.innerHTML = facesT(); return; }
      if (it.kind === 'light') { const L = lightInfo(it); r.innerHTML = `<span><b>${L.s.color === 'rgb' && it.rgb ? 'RGB' : `${L.k}K`}</b> efetivos${it.gel && gelOf(it.gel)[2] ? ` (com ${esc(it.gel)})` : ''}</span><span>Feixe <b>${L.beam >= 300 ? '360°' : Math.round(L.beam) + '°'}</b></span><span>Consumo <b>${Math.round(L.draw)} W</b>${L.watts ? ` de ${L.watts}` : ''}${it.battery ? ' · bateria' : ''}</span>${gelOf(it.gel)[3] ? `<span>−${gelOf(it.gel)[3]} stop${gelOf(it.gel)[3] > 1 ? 's' : ''} (ND)</span>` : ''}`; }
      if (!PRO && it.kind === 'camera') { const est = estimate(it); const lens = G(it.lens_id); const max = parseFloat(String(lens?.specs?.tstop || '').replace(',', '.').replace(/^[^\d]*/, '')); const shown = withH(stateAt(data.items, 0)); const me = shown.find((x) => x.id === it.id), sub = est.subjectId && shown.find((x) => x.id === est.subjectId); const R = me && sub ? reading(sub, sceneOf(shown), me) : null; r.innerHTML = `${est.framing ? `<span>${esc(est.framing)}${est.subject ? ` de ${esc(est.subject)}` : ''}</span>` : ''}${R ? `<span class="lm-t">${esc(sub.name || 'Pessoa')} <b>${tOf(R)}</b></span>${R.E > 0 && max > 0 && R.N < max * 0.95 ? `<span class="danger-text">Falta luz: a objetiva só abre a T${max}</span>` : ''}` : ''}`; return; }
      if (it.kind === 'camera') { const cam = G(it.gear_id); const lens = G(it.lens_id); const sw = cam?.specs?.sensor_w || 24.89; const sq = lens?.specs?.squeeze || 1; const hf = (2 * Math.atan((sw * sq) / (2 * (+it.focal || 35))) * 180) / Math.PI; const est = estimate(it); r.innerHTML = `<span>Campo horizontal <b>${hf.toFixed(1)}°</b></span><span>Sensor <b>${sw} mm</b>${sq > 1 ? ` · anamórfica ${sq}x` : ''}</span>${est.framing ? `<span>Daqui: <b>${esc(est.framing)}</b>${est.subject ? ` de ${esc(est.subject)}` : ''}</span>` : ''}${expoLine(it, est)}`; }
      if (it.kind === 'light') r.insertAdjacentHTML('beforeend', lightLux(it));
      if (it.kind === 'person') r.innerHTML = personLux(it);
      if (it.kind === 'mod') r.innerHTML = modLux(it);
    };
    readout(); box.querySelector('[data-more]')?.addEventListener('toggle', (e) => { st.more = e.target.open; });
    box.querySelectorAll('[data-k]').forEach((inp) => {
      inp.addEventListener('focus', () => hist.push('alterar'), { once: true });
      if (inp.type === 'range' || inp.type === 'color') inp.addEventListener('pointerdown', () => hist.push('alterar'), { once: true });
      const ev = inp.tagName === 'SELECT' || inp.type === 'checkbox' ? 'change' : 'input';
      inp.addEventListener(ev, async () => {
        const k = inp.dataset.k;
        let v = inp.type === 'checkbox' ? inp.checked : inp.type === 'number' || inp.type === 'range' ? Number(inp.value) : inp.value;
        if (['gear_id', 'mod_id', 'acc_id', 'lens_id', 'stand_id'].includes(k)) {
          v = v || null;
          if (typeof v === 'string' && v.startsWith('cat:')) { const row = await fromCatalog(CATALOG[+v.slice(4)]); if (!row) { inp.value = it[k] || ''; return; } hist.push('alterar'); it[k] = row.id; draw(); save(); return; }
          if (v && v !== it[k]) { const g = G(v); if (!(await ensureUnit(g))) { inp.value = it[k] || ''; return; } }
        }
        if (k === 'focal') v = Number(inp.value);
        it[k] = v;
        if (k === 'mat') { if (v) it.col = MATS[v].col; else delete it.mat; } // muda também a cor para a do material (depois ajusta-se)
        if (k === 'piece') { it.w = SET[it.piece][1]; it.h = SET[it.piece][2]; delete it.ht; delete it.base; }
        if (k === 'gear_id' && it.kind === 'light') { delete it.lm; const s = G(v)?.specs; if (s?.cct) it.cct = clamp(+it.cct || s.cct[1], s.cct[0], s.cct[1]); delete it.type; delete it.temp; delete it.model; delete it.beam; }
        if (k === 'lens_id') { const fs = lensFocals(G(v)); if (fs?.length && !fs.includes(+it.focal)) it.focal = fs[Math.min(2, fs.length - 1)]; }
        const out = box.querySelector(`[data-out="${k}"]`); if (out) out.textContent = k === 'cct' ? `${v}K` : k === 'spot' || k === 'elev' ? `${v}°` : `${Math.round(v)}%`;
        if (k === 'rgb') box.querySelector('[data-norgb]')?.removeAttribute('hidden');
        if (['gear_id', 'mod_id', 'acc_id', 'lens_id', 'stand_id', 'piece', 'type'].includes(k) || inp.tagName === 'SELECT') draw(); else { drawSvg(); readout(); }
        save();
      });
    });
    box.querySelector('[data-norgb]')?.addEventListener('click', () => { hist.push('alterar'); delete it.rgb; draw(); save(); });
    // o tecido muda em todos os panos da mesma cortina (os que estão na mesma linha)
    box.querySelector('[data-cloth]')?.addEventListener('change', (e) => { const k = e.target.value; if (!k) return; hist.push('tecido da cortina'); const r = ((it.rot || 0) * Math.PI) / 180; for (const x of data.items) { if (!x.parts || !isCurtain(x) || Math.abs(Math.sin((((x.rot || 0) - (it.rot || 0)) * Math.PI) / 180)) > 0.05 || Math.abs(-(x.x - it.x) * Math.sin(r) + (x.y - it.y) * Math.cos(r)) > 0.15) continue; x.parts = x.parts.map((q) => (q.mat === 'tecido' || CURTAINS.includes(q.mat) ? { ...q, mat: k } : q)); } draw(); save(); });
    box.querySelector('[data-floor]')?.addEventListener('change', (e) => { hist.push('chão'); data.items.forEach((x) => { delete x.chao; delete x.chaoCol; }); if (e.target.value) it.chao = e.target.value; draw(); save(); });
    box.querySelector('[data-opensun]')?.addEventListener('click', () => setSunOpen(true));
    box.querySelector('[data-openactor]')?.addEventListener('click', () => openActor(it));
    box.querySelector('[data-actor]')?.addEventListener('change', (e) => { if (e.target.value === '+') { e.target.value = actorOf(it)?.id || 'none'; const keep = it.actor; it.actor = 'none'; openActor(it); if (keep) it.actor = keep; else delete it.actor; return; } hist.push('ator'); it.actor = e.target.value; if (it.actor !== 'none') delete it.look; draw(); save(); });
    box.querySelectorAll('[data-look]').forEach((inp) => inp.addEventListener('change', () => {
      const k = inp.dataset.look; hist.push('aspeto');
      if (k === 'k') { if (!inp.value) delete it.look; else it.look = { ...defaultLook(inp.value), ...(it.look?.k === inp.value ? it.look : {}), ...(it.look && it.look.k !== inp.value ? { age: it.look.age, skin: it.look.skin, hc: it.look.hc } : {}), ...(Array.isArray(it.look?.fp) ? { fp: it.look.fp, fs: it.look.fs } : {}), ...(it.look?.scan ? { scan: it.look.scan } : {}), k: inp.value }; }
      else { it.look = { ...(it.look || defaultLook('f')), [k]: k === 'age' ? Math.max(5, Math.min(90, Math.round(+inp.value || 30))) : inp.value }; }
      draw(); save();
    }));
    box.querySelectorAll('[data-addmod]').forEach((b) => b.addEventListener('click', () => addGearModal(p, { cat: 'modifier', onDone: async (row) => { gear = await loadGear(p.id); if (row && ON_LIGHT.concat(ACCESSORY).includes(row.specs?.mod)) { hist.push('alterar'); it[b.dataset.addmod === 'acc_id' && ACCESSORY.includes(row.specs?.mod) ? 'acc_id' : 'mod_id'] = row.id; save(); } draw(); } })));
    box.querySelectorAll('[data-ce]').forEach((inp) => inp.addEventListener('change', () => { const k2 = inp.dataset.ce; const v = k2 === 'wb' && inp.value === 'auto' ? 'auto' : Number(inp.value); hist.push('exposição'); setExpo(it, k2, v); draw(); save(); }));
    // plano da câmara e movimento
    box.querySelector('[data-mkshot]')?.addEventListener('click', (e) => { e.currentTarget.disabled = true; createShot(it); });
    box.querySelector('[data-linkshot]')?.addEventListener('change', (e) => { if (e.target.value) linkShot(it, e.target.value, e.target); });
    box.querySelector('[data-unlink]')?.addEventListener('click', () => { hist.push('desligar plano'); delete it.shot_id; delete it.auto; draw(); save(); });
    box.querySelector('[data-marks]')?.addEventListener('click', () => { st.markFor = st.markFor === it.id ? null : it.id; if (st.markFor && st.anim) stopAnim(true); canvas.classList.toggle('marking', !!st.markFor); canvas.focus({ preventScroll: true }); props(); drawSvg(); });
    box.querySelectorAll('[data-rmmark]').forEach((b) => b.addEventListener('click', () => { hist.push('tirar marca'); it.path.splice(+b.dataset.rmmark, 1); if (!it.path.length) delete it.path; draw(); save(); }));
    box.querySelector('[data-clearpath]')?.addEventListener('click', () => { hist.push('tirar movimento'); delete it.path; delete it.after; delete it.wait; delete it.speed; data.items.forEach((x) => { if (x.after?.id === it.id) delete x.after; }); st.markFor = null; canvas.classList.remove('marking'); draw(); save(); });
    box.querySelector('[data-view]')?.addEventListener('click', () => { st.viewCam = st.viewCam === it.id ? null : it.id; props(); drawView(); });
    box.querySelector('[data-after]')?.addEventListener('change', (e) => { hist.push('alterar'); const [how, id] = e.target.value.split(':'); if (id) it.after = { id, how }; else delete it.after; draw(); save(); });
    box.querySelector('[data-dup]').addEventListener('click', duplicate);
    box.querySelector('[data-del]').addEventListener('click', remove);
  }
  async function duplicate() {
    const it = data.items.find((x) => x.id === st.sel); if (!it) return;
    // outra câmara é normalmente outro plano (a mesma câmara noutra posição): não pede mais uma unidade
    if (it.kind !== 'camera') for (const k of ['gear_id', 'mod_id', 'lens_id', 'stand_id']) { const g = it[k] && G(it[k]); if (g && !(await ensureUnit(g))) return; }
    hist.push('duplicar');
    const c = { ...JSON.parse(JSON.stringify(it)), id: uid(), x: it.x + 0.6, y: it.y + 0.6 }; if (c.kind === 'camera') { c.code = ''; delete c.shot_id; delete c.auto; } // a cópia é outra câmara: outro plano
    data.items.push(c); st.sel = c.id; if (c.kind === 'camera') st.viewCam = c.id; draw(); save();
  }
  function remove() {
    const it = data.items.find((x) => x.id === st.sel); const sh = it?.shot_id && shotOf(it.shot_id);
    hist.push('apagar'); data.items = data.items.filter((x) => x.id !== st.sel);
    data.items.forEach((x) => { if (x.aim === st.sel) delete x.aim; if (x.after?.id === st.sel) delete x.after; }); if (st.viewCam === st.sel) st.viewCam = null; if (st.markFor === st.sel) st.markFor = null; st.sel = null; draw(); save();
    if (sh) toast(`O plano ${sh.code || ''} continua na shotlist.`);
  }

  // ---------- câmaras = planos ----------
  const lensStr = (cam) => `${cam.focal || '?'}mm${(+G(cam.lens_id)?.specs?.squeeze || 1) > 1 ? ' anamórfica' : ''}`;
  // enquadramento no começo do plano (com a câmara já virada para quem segue)
  const estimate = (cam) => { const sh = withH(stateAt(data.items, 0)); return camView(sh.find((x) => x.id === cam.id) || cam, sh, { G, sensors: SENSORS, labels: labels(), W: 320 }); };
  const mapScene = () => data.scene_id || (data.shot_id && shotOf(data.shot_id)?.scene_id) || null;
  // exposição desta câmara (o resto — fps, obturador — no painel do Lux)
  function camExpoBlock(cam) {
    const ex = expo(cam); const own = cam.expo || {};
    const sel = (k, opts, lab) => `<label class="mini">${lab}<select data-ce="${k}">${opts.map(([v, l]) => `<option value="${v}" ${String(v) === String(ex[k]) ? 'selected' : ''}>${l}</option>`).join('')}</select></label>`;
    return `<div class="lm-camexpo"><span class="lm-camexpo-h">Exposição${Object.keys(own).length ? '' : ' <small>(a do mapa)</small>'}</span>
      <div class="lm-pair">${sel('t', T_STOPS.map((v) => [v, `T${v}`]), 'Diafragma')}${sel('iso', [100, 200, 400, 640, 800, 1250, 1600, 2500, 3200, 4000, 6400, 12800].map((v) => [v, `ISO ${v}`]).concat(ISO_EXTRA(ex.iso)), 'ISO')}</div>
      <div class="lm-pair">${sel('nd', ND_OPTS.map(([v, l]) => [v, v ? `ND ${l}` : 'Sem ND']), 'ND')}${sel('wb', WB_OPTS, 'Balanço de brancos')}</div></div>`;
  }
  const ISO_EXTRA = (v) => ([100, 200, 400, 640, 800, 1250, 1600, 2500, 3200, 4000, 6400, 12800].includes(+v) ? [] : [[v, `ISO ${v}`]]);
  function modLux(it) {
    const g = G(it.gear_id); if (!g) return '';
    const shown = shownAt(); const scene = scn || sceneOf(shown); const cam = refCam(shown); const panel = scene.bounces.find((b) => b.id === it.id);
    const hits = shown.filter((x) => x.kind === 'person').map((q) => ({ q, part: reading(q, scene, cam).parts.find((x) => x.id === it.id) })).filter((h) => h.part && h.part.E >= 1).sort((a, b) => b.part.E - a.part.E);
    const fx = impactLine({ ...g, specs: { ...g.specs, fabric: it.fabric ?? g.specs?.fabric } });
    return `<span>${esc(fx)}</span>${panel ? `<span>Recebe <b>${fmtLux(Math.max(...panel.E))}</b></span>` : ''}${hits.length ? `<span>Na cara: ${hits.map((h) => `${esc(h.q.name || 'Pessoa')} <b>${fmtLux(h.part.E)}</b>`).join(' · ')}</span>` : ''}`;
  }
  function heightBlock(it) {
    const ch = charH(it.name);
    return `${fld('h', 'Altura (m)', +it.h > 0 ? it.h : '', 'number', `step="0.01" min="0.5" max="2.5" placeholder="${ch ? String(ch).replace('.', ',') : '1,75'}"`)}
      <p class="small muted lm-hgt">${+it.h > 0 ? `Só neste mapa.${ch ? ` Na ficha: ${fmtM(ch)}.` : ''}` : ch ? `Da ficha de figurino de ${esc(it.name)}: <b>${fmtM(ch)}</b>.` : 'Sem altura na ficha da personagem (Figurino › Medidas): conta 1,75 m.'}</p>`;
  }
  // leituras de luz nas propriedades (posições no instante da barra de movimento)
  function personLux(it) {
    const shown = shownAt(); const me = shown.find((x) => x.id === it.id); const cam = refCam(shown); const scene = scn || sceneOf(shown);
    const R = reading(me, scene, cam); if (!PRO) return `<span class="lm-t">Luz na cara <b>${tOf(R)}</b></span>`; const ex = expo(); const lab = labels();
    if (!(R.E > 0)) return `<span class="lm-luz-h">Luz na cara</span><span>Não chega luz nenhuma a ${esc(it.name || 'esta pessoa')}.</span>`;
    const top = R.parts[0].E;
    return `<span class="lm-luz-h">Luz na cara <small>a ${faceZ(me).toLocaleString('pt-PT')} m${cam ? `, virada para ${esc(lab[cam.id] || 'a câmara')}` : ''}</small></span>
      <span class="lm-luz-v"><b>${fmtLux(R.E)}</b><b>${tLabel(R.N)}</b><em style="--c:${bandCol(R.rel)}">${stopsLabel(R.rel)} face a T${ex.t}</em></span>
      <span>${R.ratio ? `Contraste <b>${fmtRatio(R.ratio)}:1</b> (${stopsLabel(Math.log2(R.ratio)).replace('+', '')} stop${Math.log2(R.ratio) > 1.17 ? 's' : ''}) · chave <b>${esc(partName(R.key.id, lab))}</b>` : `Só ${esc(partName(R.key.id, lab))} — sem enchimento`}</span>
      <ul class="lm-luz-p">${R.parts.slice(0, 6).map((q) => `<li><span>${esc(partName(q.id, lab))}</span><i><i style="width:${Math.max(3, (q.E / top) * 100)}%"></i></i><b>${fmtLux(q.E)}</b></li>`).join('')}</ul>`;
  }
  const facesT = () => { const shown = shownAt(), scene = scn || sceneOf(shown), cam = refCam(shown); return shown.filter((x) => x.kind === 'person').slice(0, 4).map((q) => `<span class="lm-t">${esc(q.name || 'Pessoa')} <b>${tOf(reading(q, scene, cam))}</b></span>`).join(''); };
  function lightLux(it) {
    const shown = shownAt(); const scene = scn || sceneOf(shown); const S = scene.src.find((x) => x.id === it.id); if (!S) return '';
    const cam = refCam(shown);
    const hits = shown.filter((x) => x.kind === 'person').map((q) => ({ q, part: reading(q, scene, cam).parts.find((x) => x.id === it.id) })).filter((h) => h.part && h.part.E >= 1).sort((a, b) => b.part.E - a.part.E);
    return `<span>No eixo <b>${fmtLux(S.I)}</b> a 1 m · ${fmtLux(S.I / 9)} a 3 m <small>(${S.from === 'ficha' ? 'ficha técnica' : 'estimado pelo consumo'})</small></span><span>${hits.length ? `Na cara: ${hits.map((h) => `${esc(h.q.name || 'Pessoa')} <b>${fmtLux(h.part.E)}</b>`).join(' · ')}` : 'Não chega à cara de ninguém'}</span>`;
  }
  function expoLine(it, est) {
    const shown = withH(stateAt(data.items, 0)); const me = shown.find((x) => x.id === it.id); const sub = est.subjectId && shown.find((x) => x.id === est.subjectId); if (!me || !sub) return '';
    const R = reading(sub, sceneOf(shown), me); const ex = expo(it);
    const lens = G(it.lens_id); const max = parseFloat(String(lens?.specs?.tstop || '').replace(',', '.').replace(/^[^\d]*/, ''));
    const short = R.E > 0 && max > 0 && R.N < max * 0.95;
    return `<span>Exposição de ${esc(sub.name || 'Pessoa')}: <b>${R.E > 0 ? tLabel(R.N) : 'sem luz'}</b>${R.E > 0 ? ` (${fmtLux(R.E)} · ISO ${ex.iso})` : ''}</span>${short ? `<span class="danger-text">A objetiva só abre a T${max}: falta ${stopsLabel(2 * Math.log2(max / R.N)).replace('+', '')} stop de luz</span>` : ''}`;
  }
  function planBlock(cam) {
    const sh = cam.shot_id && shotOf(cam.shot_id);
    if (sh) return `<div class="lm-plan"><div class="row between"><a class="chip" href="${base}/plano/${sh.id}">${ICON.camera} Plano ${esc(sh.code || '')}</a><button type="button" class="link-btn small" data-unlink title="A câmara deixa de estar ligada a este plano (o plano continua na shotlist)">Desligar</button></div>
      <p class="small muted">A lente${cam.path?.length ? ', o travelling' : ''} e o enquadramento estimado passam para o plano. O que escreveres à mão no plano não muda.</p></div>`;
    const here = new Set(data.items.filter((x) => x.kind === 'camera' && x.shot_id).map((x) => x.shot_id));
    const sc = mapScene(); const free = shots.filter((x) => !here.has(x.id) && (!sc || x.scene_id === sc));
    return `<div class="lm-plan"><button type="button" class="btn primary sm" data-mkshot>${ICON.plus} Criar plano na shotlist</button>
      ${free.length ? `<label class="mini">Ou ligar a um plano que já existe<select data-linkshot><option value="">— escolher —</option>${free.map((x) => `<option value="${x.id}">${esc(x.code || 'Plano')}${x.description ? ' · ' + esc(String(x.description).slice(0, 40)) : ''}</option>`).join('')}</select></label>` : ''}</div>`;
  }
  function movBlock(it) {
    const n = it.path?.length || 0, on = st.markFor === it.id;
    return `<div class="lm-mov"><span class="lm-mov-h">Movimento${n ? ` <span class="muted">· ${(pathLen(it)).toLocaleString('pt-PT', { maximumFractionDigits: 1 })} m${it.kind === 'camera' ? ' de travelling' : ''}</span>` : ''}</span>
      ${n ? timing(it) : ''}
      ${n ? `<ol class="lm-marks">${it.path.map((_, i) => `<li>Marca ${i + 2}<button type="button" class="icon-btn sm" data-rmmark="${i}" aria-label="Tirar a marca ${i + 2}">${ICON.close}</button></li>`).join('')}</ol>` : ''}
      <div class="row wrap-gap"><button type="button" class="btn ${on ? 'primary' : 'ghost'} sm" data-marks aria-pressed="${on}">${on ? 'Acabar de marcar' : n ? 'Juntar marcas' : 'Marcar movimento'}</button>${n ? '<button type="button" class="btn ghost sm" data-clearpath>Tirar o movimento</button>' : ''}</div>
      ${on ? `<p class="small lm-markhint">Clica no mapa onde ${it.kind === 'camera' ? 'a câmara' : esc(it.name || 'a pessoa')} vai a seguir. Esc acaba.</p>` : n ? '<p class="small muted">Arrasta as marcas para as mudar. "Movimento", em baixo, mostra tudo a andar ao mesmo tempo.</p>' : ''}</div>`;
  }
  function timing(it) {
    const sch = schedule(data.items), me = sch.map.get(it.id) || { start: 0, dur: 0 };
    const others = data.items.filter((x) => x.id !== it.id && x.path?.length);
    const cur = it.after?.id && others.some((x) => x.id === it.after.id) ? `${it.after.how}:${it.after.id}` : '';
    return `<div class="lm-pair"><label class="mini">Começa<select data-after><option value="">No início</option>${others.map((o) => `<option value="end:${o.id}" ${cur === `end:${o.id}` ? 'selected' : ''}>Depois de ${esc(who(o))}</option><option value="start:${o.id}" ${cur === `start:${o.id}` ? 'selected' : ''}>Com ${esc(who(o))}</option>`).join('')}</select></label>${fld('wait', 'Espera (s)', it.wait || 0, 'number', 'step="0.5" min="0"')}</div>
      <label class="mini">Velocidade<select data-k="speed">${Object.entries(SPEED_LABEL).map(([k, l]) => `<option value="${k}" ${(it.speed || 'normal') === k ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
      <p class="small muted">Anda de ${secs(me.start)} a ${secs(me.start + me.dur)}.</p>`;
  }
  function pickScene() {
    return new Promise((resolve) => {
      let done = false; const fin = (v) => { if (!done) { done = true; resolve(v); } };
      const m = modal(`<h2>De que cena é este plano?</h2><form class="stack"><div class="field"><label for="lmsc">Cena</label><select id="lmsc">${scenes.map((s) => `<option value="${s.id}">${esc([s.number, s.heading].filter(Boolean).join(' · ') || 'Cena')}</option>`).join('')}<option value="">Sem cena</option></select></div>
        <p class="muted small">O mapa fica ligado a esta cena: as outras câmaras também criam planos nela.</p><div class="row end"><button type="button" class="btn ghost" data-close>Cancelar</button><button class="btn primary">Criar plano</button></div></form>`, { onClose: () => fin(undefined) });
      m.el.querySelector('form').addEventListener('submit', (e) => { e.preventDefault(); fin(m.el.querySelector('#lmsc').value || null); m.close(); });
    });
  }
  async function createShot(cam) {
    let sceneId = mapScene();
    if (!sceneId && scenes.length) { const v = await pickScene(); if (v === undefined) return props(); sceneId = v; if (v) data.scene_id = v; }
    const scene = scenes.find((x) => x.id === sceneId);
    const used = new Set(shots.map((x) => String(x.code || '').trim()));
    const inScene = shots.filter((x) => (x.scene_id || null) === (sceneId || null));
    let k = inScene.length + 1, code;
    do { code = scene?.number ? `${scene.number}.${k}` : String(k); k++; } while (used.has(code));
    const est = estimate(cam); const lens = lensStr(cam); const movement = cam.path?.length ? 'Travelling' : cam.aim && data.items.find((x) => x.id === cam.aim)?.path?.length ? 'Panorâmica' : '';
    const castIds = [...new Set(est.inFrame.map((n) => chars.find((c) => c.name === n)?.id).filter(Boolean))];
    const position = Math.max(0, ...inScene.map((x) => +x.position || 0)) + 1;
    const { data: row, error } = await sb.from('shots').insert({ project_id: p.id, scene_id: sceneId, code, position, lens, framing: est.framing || '', movement, lightmap_id: tool.id, cast_ids: castIds }).select().single();
    if (error) { toast(error.message); return props(); }
    shots.push(row);
    hist.push('ligar plano'); cam.shot_id = row.id; cam.code = code; cam.auto = { lens, framing: est.framing || '', movement };
    draw(); clearTimeout(saveT); saveT = setTimeout(() => cdoc.write(), 300);
    toast(`Plano ${code} criado na shotlist${est.framing ? ` (${est.framing.toLowerCase()}, ${lens})` : ''}.`);
  }
  async function linkShot(cam, sid, sel) {
    const sh = shotOf(sid); if (!sh) return;
    if (sh.lightmap_id && sh.lightmap_id !== tool.id && !(await confirmBox(`O plano ${sh.code || ''} já tem outro mapa de luz. Passa a abrir este?`, 'Ligar'))) { if (sel) sel.value = ''; return; }
    hist.push('ligar plano'); cam.shot_id = sid; cam.code = sh.code || cam.code; cam.auto = {};
    if (sh.lightmap_id !== tool.id) { const { error } = await sb.from('shots').update({ lightmap_id: tool.id }).eq('id', sid); if (error) toast(error.message); else sh.lightmap_id = tool.id; }
    draw(); save();
  }
  // a lente, o enquadramento estimado e o travelling passam para os planos ligados — só onde o plano está vazio
  // ou ainda tem o que o mapa lá pôs (o que alguém escreveu à mão fica)
  let syncT;
  function syncSoon() { clearTimeout(syncT); if (data.items.some((x) => x.kind === 'camera' && x.shot_id)) syncT = setTimeout(syncShots, 1500); }
  async function syncShots() {
    let changed = false;
    for (const cam of data.items.filter((x) => x.kind === 'camera' && x.shot_id)) {
      const sh = shotOf(cam.shot_id); if (!sh) continue;
      const aimMoves = cam.aim && data.items.find((x) => x.id === cam.aim)?.path?.length;
      const want = { lens: lensStr(cam), framing: estimate(cam).framing || '', movement: cam.path?.length ? 'Travelling' : aimMoves ? 'Panorâmica' : '' };
      const auto = { ...(cam.auto || {}) }; const patch = {};
      for (const k of ['lens', 'framing', 'movement']) {
        const v = want[k], cur = sh[k] || '';
        if (v === cur) { if ((auto[k] || '') !== v) { auto[k] = v; changed = true; } continue; }
        if (!cur || cur === auto[k]) { patch[k] = v; auto[k] = v; changed = true; }
      }
      cam.auto = auto;
      if (Object.keys(patch).length) {
        const { error } = await sb.from('shots').update({ ...patch, updated_at: new Date().toISOString() }).eq('id', sh.id);
        if (error) { toast(error.message); continue; }
        Object.assign(sh, patch);
      }
    }
    if (changed) cdoc.write();
  }

  // ---------- legenda, consumo e material ----------
  function legendRows(lab) {
    const lights = data.items.filter((x) => x.kind === 'light'); const cams = data.items.filter((x) => x.kind === 'camera'); const nat = data.items.filter((x) => x.kind === 'natural'); const mods = data.items.filter((x) => x.kind === 'mod');
    return [
      ...cams.map((c) => { const cam = G(c.gear_id); const lens = G(c.lens_id); return { lab: lab[c.id], color: '#1E2AD4', what: cam ? gearName(cam) : 'Câmara (fora da lista)', how: [lens ? gearName(lens) : '', c.focal ? `${c.focal}mm` : '', c.height ? `altura ${c.height} m` : '', c.tilt ? `tilt ${c.tilt}°` : '', G(c.stand_id) ? gearName(G(c.stand_id)) : ''].filter(Boolean).join(' · '), notes: '' }; }),
      ...lights.map((l) => { const L = lightInfo(l); return { lab: lab[l.id], color: L.color, what: L.g ? gearName(L.g) : `${l.type || 'Luz'} (fora da lista)`, how: [`${Math.round(+l.intensity || 0)}%`, L.s.color === 'rgb' && l.rgb ? 'RGB ' + l.rgb : `${L.k}K`, l.gel, l.diff, L.mod ? gearName(L.mod) : '', L.beam >= 300 ? '360°' : Math.round(L.beam) + '°', l.height ? `h ${l.height} m` : '', l.tilt ? `tilt ${l.tilt}°` : '', l.dmx ? `DMX ${l.dmx}` : '', l.battery ? 'bateria' : '', G(l.stand_id) ? gearName(G(l.stand_id)) : ''].filter(Boolean).join(' · '), notes: l.notes || '' }; }),
      ...nat.map((n) => ({ lab: lab[n.id], color: kColor(+n.cct || 5600), what: NATURAL[n.type] || 'Luz natural', how: `${n.cct || 5600}K · ${Math.round(+n.intensity || 0)}%`, notes: n.notes || '' })),
      ...mods.map((m) => { const g = G(m.gear_id); return { lab: '', color: '#cfd3e0', what: g ? gearName(g) : 'Frame (fora da lista)', how: m.fabric || g?.specs?.fabric || '', notes: m.notes || '' }; }),
    ];
  }
  function powerInfo() {
    const lights = data.items.filter((x) => x.kind === 'light').map(lightInfo);
    const items = data.items.filter((x) => x.kind === 'light');
    const mains = lights.filter((L, i) => !items[i].battery);
    const now = mains.reduce((a, L) => a + L.draw, 0); const max = mains.reduce((a, L) => a + L.watts, 0);
    const bat = lights.length - mains.length;
    const cap = gear.filter((g) => g.category === 'power' && g.specs?.capacity_w).reduce((a, g) => a + g.specs.capacity_w * (g.qty || 1), 0);
    return { now, max, amps: max / 230, circuits: Math.max(1, Math.ceil(max / 3680)), bat, cap };
  }
  // exposição para o PDF: a referência e a leitura na cara de cada pessoa (posições do início)
  function expoPdf() {
    const shown = withH(stateAt(data.items, 0)); const people = shown.filter((x) => x.kind === 'person'); const scene = sceneOf(shown);
    if (!people.length || !scene.src.length) return null;
    const cam = refCam(shown); const ex = expo(); const lab = labels(); const t = (+ex.shutter / 360) / (+ex.fps || 25);
    return {
      line: `ISO ${ex.iso} · ${ex.fps} fps · ${ex.shutter}° (1/${Math.round(1 / t)} s)${+ex.nd ? ` · ND ${(ex.nd * 0.3).toFixed(1)}` : ''} · a trabalhar a T${ex.t}, a cara precisa de ${fmtLux(luxFor(+ex.t, ex))}${cam ? ` · fotómetro virado para ${lab[cam.id] || 'a câmara'}` : ''}. Valores aproximados.`,
      rows: people.map((q) => { const R = reading(q, scene, cam); return { name: q.name || 'Pessoa', lux: R.E > 0 ? fmtLux(R.E) : 'sem luz', t: R.E > 0 ? tLabel(R.N) : '—', rel: Number.isFinite(R.rel) ? `${stopsLabel(R.rel)} face a T${ex.t}` : '', more: [R.ratio ? `contraste ${fmtRatio(R.ratio)}:1` : '', R.key ? `chave ${partName(R.key.id, lab)}` : ''].filter(Boolean).join(' · ') }; }),
    };
  }
  function material() {
    const u = used();
    return [...u.entries()].map(([id, n]) => ({ g: G(id), n })).filter((x) => x.g).sort((a, b) => a.g.category.localeCompare(b.g.category) || gearName(a.g).localeCompare(gearName(b.g)));
  }
  function foot(lab) {
    const off = data.items.filter((x) => (x.kind === 'light' || x.kind === 'camera' || x.kind === 'mod' || x.kind === 'stand') && !G(x.gear_id) && !(x.lm > 0)).length;
    main.querySelector('[data-hint]').innerHTML = off ? `<span>${off} peça${off > 1 ? 's' : ''} fora do equipamento — seleciona e escolhe da lista</span>` : '';
    if (main.querySelector('[data-drawer]').hidden) return; // a legenda, o consumo e o material só se fazem com a gaveta aberta
    const rows = legendRows(lab);
    main.querySelector('[data-legend]').innerHTML = `<h3 class="h3">Legenda</h3>${rows.length ? `<ul>${rows.map((r) => `<li><i style="background:${r.color}"></i>${r.lab ? `<strong>${esc(r.lab)}</strong>` : ''}<span><b>${esc(r.what)}</b> ${esc(r.how)}${r.notes ? ` <span class="muted">— ${esc(r.notes)}</span>` : ''}</span></li>`).join('')}</ul>` : '<p class="muted small">Junta luzes e câmaras do equipamento.</p>'}`;
    const P = powerInfo(); const pct = P.cap ? Math.min(100, (P.max / P.cap) * 100) : 0;
    main.querySelector('[data-power]').innerHTML = `<h3 class="h3">Consumo</h3>
      <div class="lm-kw"><b>${(P.max / 1000).toLocaleString('pt-PT', { maximumFractionDigits: 2 })} kW</b><span>tudo a 100%</span></div>
      <div class="lm-kw"><b>${(P.now / 1000).toLocaleString('pt-PT', { maximumFractionDigits: 2 })} kW</b><span>com as intensidades do mapa</span></div>
      <p class="small">${P.amps.toLocaleString('pt-PT', { maximumFractionDigits: 1 })} A a 230 V · ${P.circuits} circuito${P.circuits > 1 ? 's' : ''} de 16 A${P.bat ? ` · ${P.bat} luz${P.bat > 1 ? 'es' : ''} a bateria (fora da conta)` : ''}</p>
      ${P.cap ? `<div class="lm-cap ${P.max > P.cap ? 'over' : P.max > P.cap * 0.8 ? 'near' : ''}"><i style="width:${pct}%"></i></div><p class="small ${P.max > P.cap ? 'danger-text' : 'muted'}">${P.max > P.cap ? `Passa ${((P.max - P.cap) / 1000).toLocaleString('pt-PT', { maximumFractionDigits: 2 })} kW do que os geradores/baterias da lista dão (${(P.cap / 1000).toLocaleString('pt-PT', { maximumFractionDigits: 1 })} kW).` : `Geradores/baterias da lista: ${(P.cap / 1000).toLocaleString('pt-PT', { maximumFractionDigits: 1 })} kW.`}</p>` : '<p class="small muted">Sem gerador nem bateria no equipamento.</p>'}`;
    const mat = material();
    main.querySelector('[data-mat]').innerHTML = `<h3 class="h3">Material deste mapa</h3>${mat.length ? `<ul>${mat.map(({ g, n }) => `<li class="${n > g.qty ? 'over' : ''}"><span>${n}×</span> ${esc(gearName(g))}${n > g.qty ? ` <small class="danger-text">só há ${g.qty}</small>` : ''}</li>`).join('')}</ul>` : '<p class="muted small">Nada ainda.</p>'}`;
  }

  // ---------- rato e teclado ----------
  const toM = (e) => { const { r } = size(); return { x: (e.clientX - r.left - st.view.x) / st.view.k, y: (e.clientY - r.top - st.view.y) / st.view.k }; };
  svg.addEventListener('pointerdown', (e) => {
    canvas.focus({ preventScroll: true });
    if (e.target.classList.contains('lm-rot')) { hist.push('rodar'); st.drag = { mode: 'rot' }; e.preventDefault(); return; }
    const mk = e.target.closest('[data-mark]');
    if (mk && !st.markFor) { const [mid, mi] = mk.dataset.mark.split(':'); if (st.anim) stopAnim(true); st.sel = mid; st.drag = { mode: 'mark', id: mid, i: +mi, snap: JSON.stringify(data.items) }; draw(); e.preventDefault(); return; }
    if (st.markFor) { // a marcar: cada clique é a marca seguinte
      const it = data.items.find((x) => x.id === st.markFor);
      if (it) { const m = toM(e); hist.push('marcar'); (it.path ||= []).push({ x: Math.round(m.x * 20) / 20, y: Math.round(m.y * 20) / 20 }); draw(); save(); }
      e.preventDefault(); return;
    }
    if (st.anim) stopAnim(true);
    const g = e.target.closest('[data-id]');
    if (g) { const it = data.items.find((x) => x.id === g.dataset.id); const changed = st.sel !== it.id; st.sel = it.id; if (it.kind === 'camera') st.viewCam = it.id; const m = toM(e); st.drag = { mode: 'move', dx: it.x - m.x, dy: it.y - m.y, snap: JSON.stringify(data.items) }; if (changed) draw(); else drawSvg(); }
    else { const had = st.sel; st.sel = null; st.drag = { mode: 'pan', sx: e.clientX, sy: e.clientY, vx: st.view.x, vy: st.view.y }; if (had) draw(); }
    e.preventDefault();
  });
  const move = (e) => {
    const d = st.drag; if (!d) return;
    if (d.mode === 'pan') { st.view.x = d.vx + e.clientX - d.sx; st.view.y = d.vy + e.clientY - d.sy; applyView(); return; }
    const it = data.items.find((x) => x.id === st.sel); if (!it) return;
    const m = toM(e);
    if (d.mode === 'mark') { const ow = data.items.find((x) => x.id === d.id); if (!ow?.path?.[d.i]) return; if (!d.moved && d.snap) hist.push('mover marca', d.snap); ow.path[d.i] = { x: Math.round(m.x * 20) / 20, y: Math.round(m.y * 20) / 20 }; d.moved = true; requestDraw(); return; }
    if (d.mode === 'move') { if (!d.moved && d.snap) hist.push('mover', d.snap); it.x = Math.round((m.x + d.dx) * 20) / 20; it.y = Math.round((m.y + d.dy) * 20) / 20; }
    else { let a = (Math.atan2(m.y - it.y, m.x - it.x) * 180) / Math.PI; if (!e.shiftKey) a = Math.round(a / 5) * 5; it.rot = a; if (it.aim) { const nm = data.items.find((x) => x.id === it.aim)?.name; delete it.aim; toast(`A câmara deixou de seguir ${nm || 'a pessoa'} (rodaste-a à mão).`); props(); } }
    d.moved = true; requestDraw();
  };
  const up = () => { const d = st.drag; st.drag = null; if (d?.moved) { save(); props(); if (st.lux && d.mode !== 'pan') drawSvg(); } };
  window.addEventListener('pointermove', move); window.addEventListener('pointerup', up);
  svg.addEventListener('wheel', (e) => {
    e.preventDefault(); const { r } = size(); const px = e.clientX - r.left, py = e.clientY - r.top;
    const k2 = Math.max(12, Math.min(300, st.view.k * Math.exp(-e.deltaY * 0.002)));
    st.view.x = px - (px - st.view.x) * (k2 / st.view.k); st.view.y = py - (py - st.view.y) * (k2 / st.view.k); st.view.k = k2; applyView();
  }, { passive: false });
  canvas.addEventListener('dragover', (e) => { if ([...e.dataTransfer.types].includes('text/x-gear')) { e.preventDefault(); canvas.classList.add('drop'); } });
  canvas.addEventListener('dragleave', () => canvas.classList.remove('drop'));
  canvas.addEventListener('drop', (e) => { const id = e.dataTransfer.getData('text/x-gear'); canvas.classList.remove('drop'); if (!id) return; e.preventDefault(); const m = toM(e); addGear(G(id), { x: Math.round(m.x * 10) / 10, y: Math.round(m.y * 10) / 10 }); });
  let nudgeT;
  canvas.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && st.markFor) { st.markFor = null; canvas.classList.remove('marking'); props(); drawSvg(); return; }
    if (!st.sel) return;
    const it = data.items.find((x) => x.id === st.sel);
    if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); remove(); }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'd') { e.preventDefault(); duplicate(); }
    if (e.key === 'Escape') { st.sel = null; draw(); }
    if (it && e.key.startsWith('Arrow') && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault(); if (!nudgeT) hist.push('mover');
      const s = e.shiftKey ? 0.5 : 0.1;
      if (e.key === 'ArrowLeft') it.x -= s; if (e.key === 'ArrowRight') it.x += s; if (e.key === 'ArrowUp') it.y -= s; if (e.key === 'ArrowDown') it.y += s;
      it.x = Math.round(it.x * 100) / 100; it.y = Math.round(it.y * 100) / 100; drawSvg(); save();
      clearTimeout(nudgeT); nudgeT = setTimeout(() => { nudgeT = null; }, 700);
    }
  });
  bindUndoKeys(main, hist);

  main.querySelectorAll('[data-tool]').forEach((b) => b.addEventListener('click', () => openPop(b.dataset.tool, b)));
  main.querySelector('[data-limit]').addEventListener('change', (e) => { data.limit = e.target.checked; main.querySelector('[data-limitlabel]').textContent = data.limit ? 'Só a lista de equipamento' : 'Lista + catálogo geral'; save(); if (popKind) drawPop(); });
  main.querySelector('[data-drawer-t]').addEventListener('click', (e) => { const d2 = main.querySelector('[data-drawer]'); if (d2.hidden) solo('drawer'); d2.hidden = !d2.hidden; e.currentTarget.classList.toggle('on', !d2.hidden); if (!d2.hidden) foot(labels()); });
  const mm = main.querySelector('[data-moremenu]'), mb = main.querySelector('[data-moreb]');
  const lim2 = () => { const b = mm?.querySelector('[data-limit2]'); if (b) { b.setAttribute('aria-checked', String(!data.limit)); b.innerHTML = `<i class="lm-chk">${data.limit ? '' : '✓'}</i><span>Usar também o catálogo geral</span>`; } };
  const moreMenu = (on) => { if (!mm) return; mm.hidden = !on; mb.classList.toggle('on', on); mb.setAttribute('aria-expanded', String(on)); if (on) { solo('mais'); lim2(); } };
  if (mm) {
    mb.addEventListener('click', () => moreMenu(mm.hidden)); mm.addEventListener('click', (e) => { if (e.target.closest('button') && !e.target.closest('[data-limit2]')) moreMenu(false); });
    mm.querySelector('[data-png2]').addEventListener('click', () => main.querySelector('[data-png]').click());
    mm.querySelector('[data-limit2]').addEventListener('click', () => { main.querySelector('[data-limit]').click(); lim2(); });
  }
  main.querySelector('[data-opt]')?.addEventListener('click', () => opts.onOptions());
  const popOut = (e) => { if (mm && !mm.hidden && !e.target.closest('[data-moremenu], [data-moreb]')) moreMenu(false); if (popKind && !e.target.closest('[data-pop], [data-tool], #modal')) closePop(); };
  document.addEventListener('pointerdown', popOut, true);
  main.querySelector('[data-undo]').addEventListener('click', () => hist.undo());
  main.querySelector('[data-fit]').addEventListener('click', fit);
  main.querySelector('[data-lux]').addEventListener('click', () => setLux(!st.lux));
  main.querySelector('[data-dlock]').addEventListener('click', () => { data.dlock = !locked(); if (data.dlock) st.sel = null; draw(); props(); save(); });
  main.querySelector('[data-map3d]').addEventListener('click', () => setMap3d(!st.map3d));
  main.querySelector('[data-actorsb]')?.addEventListener('click', () => { moreMenu(false); actorsModal(p, { chars, onChange: reloadActors }); });
  main.querySelector('[data-scanb]')?.addEventListener('click', () => { moreMenu(false); scanMenu(); });
  main.querySelector('[data-sunb]').addEventListener('click', () => setSunOpen(!st.sunOpen));
  main.querySelector('[data-layers-t]').addEventListener('click', () => { if (!st.layers) solo('layers'); st.layers = !st.layers; try { localStorage.setItem('portal-lm-layers', st.layers ? '1' : ''); } catch { /* nada */ } layersUi(); });
  main.querySelector('[data-versb]').addEventListener('click', () => { const pop = main.querySelector('[data-versp]'); if (pop.hidden) solo('vers'); pop.hidden = !pop.hidden; versUi(); });
  main.querySelector('[data-sundial]').addEventListener('click', () => setSunOpen(true));
  main.querySelector('[data-undertog]').addEventListener('click', () => { st.hideUnder = !st.hideUnder; underKey = ''; drawSvg(); });
  // recomeçar: só a câmara do plano e os atores (os escolhidos no plano, ou os da cena); Ctrl+Z volta atrás
  main.querySelector('[data-reset]').addEventListener('click', async () => {
    if (data.items.length && !(await confirmBox('Recomeçar este mapa de luz? Fica só a câmara e os atores do plano (e a sala do décor, se houver). Dá para voltar atrás com Ctrl+Z.', 'Recomeçar'))) return;
    let cameraCode = ''; let people = [];
    if (data.shot_id) {
      const { data: sh } = await sb.from('shots').select('code, scene_id, cast_ids, set_ids').eq('id', data.shot_id).maybeSingle();
      cameraCode = sh?.code || 'A';
      let ids = sh?.cast_ids?.length ? sh.cast_ids : [];
      if (!ids.length && sh?.scene_id) { const { data: sc } = await sb.from('scenes').select('character_ids').eq('id', sh.scene_id).maybeSingle(); ids = sc?.character_ids || []; }
      if (ids.length) { const { data: cs } = await sb.from('characters').select('id, name').in('id', ids); people = ids.map((id) => cs?.find((c) => c.id === id)?.name).filter(Boolean); }
    } else { const cam = data.items.find((x) => x.kind === 'camera'); cameraCode = cam?.code || 'A'; people = data.items.filter((x) => x.kind === 'person').map((x) => x.name).filter(Boolean); }
    hist.push('recomeçar');
    data.items = withRoom(newLightmapData({ cameraCode, people }), data.items.filter((x) => x.mq)).items; st.sel = null;
    draw(); save(); fit(); toast('Mapa recomeçado.');
  });
  main.querySelector('[data-png]').addEventListener('click', () => exportPng(svg, tool.title));
  main.querySelector('[data-pdf]').addEventListener('click', async () => {
    const url = await svgPng(svg, 2);
    const lab = labels();
    exportMapPdf({ title: data.versions?.length > 1 ? `${tool.title} — ${vName()}` : tool.title, project: p, img: url, legend: legendRows(lab), material: material(), power: powerInfo(), expo: expoPdf(), notes: [sunOn() ? `Sol — ${data.sun.label || ''}, ${data.sun.date}\n${sunLine().split('</p>').map((x) => x.replace(/<[^>]+>/g, '').trim()).filter(Boolean).join('\n')}` : '', data.notes || ''].filter(Boolean).join('\n') });
  });

  // ligações ao plano e ao décor
  (async () => {
    const box = main.querySelector('[data-links]'); if (!box) return;
    const [{ data: shot }, { data: loc }] = await Promise.all([
      data.shot_id ? sb.from('shots').select('id, code, description, scene_id').eq('id', data.shot_id).maybeSingle() : { data: null },
      data.location_id ? sb.from('locations').select('id, name').eq('id', data.location_id).maybeSingle() : { data: null },
    ]);
    box.innerHTML = [shot ? `<a class="chip" href="${base}/plano/${shot.id}" title="${esc([`Plano ${shot.code || ''}`.trim(), shot.description || ''].filter(Boolean).join(' — '))}">${ICON.camera} Plano ${esc(shot.code || '')}</a>` : '', loc ? `<a class="chip" href="${base}/decors/${loc.id}" title="${esc(loc.name)}">${ICON.home} <span>${esc(loc.name)}</span></a>` : ''].join('');
    // mapa feito antes de o décor ter maquete: um botão para trazer a sala
    if (shot && !data.items.some((x) => x.mq || x.piece === 'parede')) {
      const sets = await decorSets(p.id, await sceneDecor(shot.scene_id)); if (!sets.length || !box.isConnected) return;
      const bt = document.createElement('button'); bt.type = 'button'; bt.className = 'chip'; bt.dataset.bringroom = ''; bt.innerHTML = `${ICON.home} Trazer a sala do décor`; box.append(bt);
      bt.onclick = () => { hist.push('trazer a sala'); if (sets.scan) data.scan = sets.scan; data.items = withRoom({ items: data.items }, sets).items; bt.remove(); draw(); save(); fit(); };
    }
  })();

  // equipamento: carrega e volta a ler quando se regressa à janela (alguém pode ter mudado a lista)
  const loadShots = async () => {
    const [a, b2, c, d4] = await Promise.all([
      sb.from('shots').select('id, code, scene_id, description, lens, framing, movement, position, lightmap_id').eq('project_id', p.id).order('position'),
      sb.from('scenes').select('id, number, heading, position').eq('project_id', p.id).order('position'),
      sb.from('characters').select('id, name, info').eq('project_id', p.id), loadActors(p.id),
    ]);
    actors = d4; shots = a.data || []; scenes = b2.data || []; chars = c.data || [];
    // mapa feito para um plano: a câmara dele fica ligada a esse plano (só aqui; grava-se na próxima mudança)
    if (data.shot_id && !data.items.some((x) => x.kind === 'camera' && x.shot_id === data.shot_id) && shotOf(data.shot_id)) {
      const cams = data.items.filter((x) => x.kind === 'camera' && !x.shot_id); const sh = shotOf(data.shot_id);
      const pick = cams.find((x) => x.code && x.code === sh.code) || (cams.length === 1 ? cams[0] : null);
      if (pick) pick.shot_id = data.shot_id;
    }
    let fid = null; try { fid = sessionStorage.getItem('lm-focus'); sessionStorage.removeItem('lm-focus'); } catch { /* nada */ }
    const fc = fid && data.items.find((x) => x.kind === 'camera' && x.shot_id === fid);
    if (fc) { st.sel = fc.id; st.viewCam = fc.id; }
  };
  const refresh = async () => { [gear] = await Promise.all([loadGear(p.id), loadShots()]); if (st.view) draw(); };
  const onVis = () => { if (document.visibilityState === 'visible') refresh(); };
  document.addEventListener('visibilitychange', onVis);
  refresh().then(() => requestAnimationFrame(restoreView));
  const ro = new ResizeObserver(() => st.view && drawSvg()); ro.observe(canvas);

  // ---------- os painéis que flutuam por cima do mapa nunca se tapam ----------
  // à esquerda, de cima para baixo: a ajuda do 3D, a vista da câmara e a coluna (sol, mostrador, mapa por baixo, camadas, Lux);
  // a coluna acaba por cima da barra de baixo quando ela lhe passa por baixo, e o painel da direita também. Ampliada, a vista
  // da câmara fica sozinha à esquerda (a coluna volta quando se reduz).
  let fitRaf = 0;
  const fitPanels = () => {
    cancelAnimationFrame(fitRaf);
    fitRaf = requestAnimationFrame(() => {
      const full = main.querySelector('.lm-full'); if (!full || !full.isConnected) return;
      const left = main.querySelector('[data-left]'), cv = main.querySelector('[data-cv]'), props = main.querySelector('[data-props]');
      const set = (el, k, v) => { if (el && el.style[k] !== v) el.style[k] = v; };
      if (window.innerWidth <= 700) {
        [left, cv].forEach((el) => { set(el, 'top', ''); set(el, 'bottom', ''); }); set(props, 'maxHeight', ''); left?.classList.remove('lm-under', 'lm-flow');
        [...(left?.children || [])].forEach((c) => { set(c, 'left', ''); set(c, 'top', ''); set(c, 'maxHeight', ''); }); return;
      }
      const fr = full.getBoundingClientRect(); const gap = 8;
      const help = st.map3d ? main.querySelector('.lm-3dhelp') : null;
      if (help && !help.__fit) { help.__fit = 1; panelRo.observe(help); }
      let top = 72;
      if (help && help.offsetParent) top = Math.max(top, Math.round(help.getBoundingClientRect().bottom - fr.top + gap));
      const topA = top;
      const cvOn = cv && !cv.hidden, big = cvOn && cv.classList.contains('big');
      left?.classList.toggle('lm-under', !!big);
      // em baixo: a barra de ferramentas e a barra do movimento, quando passam por baixo de um painel
      const bars = [main.querySelector('.lm-tools'), main.querySelector('[data-animbar]')].filter((el) => el && el.offsetParent && el.offsetHeight);
      const clear = (x0, x1, base) => bars.reduce((b, el) => { const r = el.getBoundingClientRect(); return r.left < x1 + gap && r.right > x0 - gap ? Math.max(b, Math.round(fr.bottom - r.top + gap)) : b; }, base);
      if (cvOn && !big) { set(cv, 'top', `${top}px`); set(cv, 'width', ''); set(cv, 'right', ''); top += cv.offsetHeight + gap; }
      else if (big) {
        // ampliada: o maior tamanho que cabe entre a ajuda do 3D, a barra de baixo e o painel da direita
        set(cv, 'top', `${top}px`); set(cv, 'right', 'auto');
        const pr = props && !props.hidden ? props.getBoundingClientRect() : null;
        const maxW = Math.round((pr ? pr.left - fr.left - gap : fr.width - 12) - 12);
        const img = cv.querySelector('.lm-v3 canvas') || cv.querySelector('.lm-v3');
        const cw = cv.offsetWidth, ih = img ? img.offsetHeight : 0, iw = img ? img.offsetWidth : 1, rest = cv.offsetHeight - ih;
        const room = fr.height - top - clear(fr.left + 12, fr.left + 12 + maxW, 20);
        const w = ih > 20 ? Math.min(maxW, Math.round((room - rest) * (iw / ih) + (cw - iw))) : maxW;
        set(cv, 'width', `${Math.max(320, w)}px`);
      } else { set(cv, 'top', ''); set(cv, 'width', ''); set(cv, 'right', ''); }
      if (left) {
        // a coluna (sol, mostrador, mapa por baixo, camadas, Lux) arruma-se por baixo da vista da câmara e, quando já não cabe,
        // continua noutra coluna ao lado (até ao painel da direita); só na última, se mesmo assim faltar altura, encolhe e rola
        left.classList.add('lm-flow'); set(left, 'top', ''); set(left, 'bottom', ''); set(left, 'left', '');
        const kids = [...left.children].filter((c) => !c.hidden && getComputedStyle(c).display !== 'none');
        kids.forEach((c) => set(c, 'maxHeight', ''));
        const pr = props && !props.hidden ? props.getBoundingClientRect() : null;
        const roomR = (pr ? pr.left - fr.left : fr.width) - gap;
        const limit = (x, w) => fr.height - clear(fr.left + x, fr.left + x + w, 40);
        // cada painel vai para a primeira coluna onde cabe (a primeira é por baixo da vista da câmara); sem lugar, abre-se outra coluna
        // ao lado; sem espaço para mais colunas, a coluna com mais folga recebe-o e os painéis mais altos dela encolhem (e rolam)
        const cols = [{ x: 12, y0: top, h: 0, w: 0, items: [] }];
        const free = (col, w) => limit(col.x, Math.max(col.w, w)) - col.y0 - col.h - (col.items.length ? gap : 0);
        kids.forEach((c) => {
          const w = c.offsetWidth, h = c.offsetHeight;
          let col = cols.find((k) => free(k, w) >= h);
          if (!col) {
            const last = cols[cols.length - 1];
            const nx = last.items.length ? last.x + last.w + gap : last.x;
            const x0 = Math.max(nx, cvOn && !big ? 12 + cv.offsetWidth + gap : 0);
            if (x0 + w <= roomR && (last.items.length || last.y0 > topA)) { col = { x: x0, y0: topA, h: 0, w: 0, items: [] }; cols.push(col); }
            else col = cols.reduce((a, k) => (free(k, w) > free(a, w) ? k : a), cols[0]);
          }
          col.h += (col.items.length ? gap : 0) + h; col.w = Math.max(col.w, w); col.items.push({ c, h });
        });
        cols.forEach((col) => {
          let over = col.h - (limit(col.x, col.w) - col.y0);
          if (over > 0) [...col.items].sort((a, b) => b.h - a.h).forEach((it) => { const cut = Math.min(Math.max(0, it.h - 140), over); if (cut > 0) { it.h -= cut; over -= cut; } });
          let y = col.y0;
          col.items.forEach((it) => { set(it.c, 'left', `${col.x}px`); set(it.c, 'top', `${y}px`); if (it.h < it.c.offsetHeight - 1) set(it.c, 'maxHeight', `${it.h}px`); y += it.h + gap; });
        });
      }
      if (props && !props.hidden) { const pr = props.getBoundingClientRect(); set(props, 'maxHeight', `${Math.max(160, Math.round(fr.height - (pr.top - fr.top) - clear(pr.left, pr.right, 20)))}px`); }
    });
  };
  const panelRo = new ResizeObserver(fitPanels);
  [main.querySelector('[data-cv]'), main.querySelector('.lm-tools'), main.querySelector('[data-animbar]'), main.querySelector('[data-props]'), main.querySelector('.lm-full')].forEach((el) => el && panelRo.observe(el));
  const panelMo = new MutationObserver(fitPanels);
  { const A = { attributes: true, attributeFilter: ['hidden', 'class'] };
    [main.querySelector('.lm-full'), main.querySelector('[data-cv]'), main.querySelector('[data-props]'), main.querySelector('[data-m3]')].forEach((el) => el && panelMo.observe(el, A));
    const lf = main.querySelector('[data-left]'); if (lf) panelMo.observe(lf, { ...A, subtree: true });
    [main.querySelector('[data-sunp]'), main.querySelector('[data-layers]'), main.querySelector('[data-luxp]')].forEach((el) => el && panelMo.observe(el, { childList: true })); }
  fitPanels();
  return { destroy() { window.removeEventListener('portal-3d-pausa', onPausa); panelRo.disconnect(); panelMo.disconnect(); cancelAnimationFrame(fitRaf); document.removeEventListener('keydown', onTab); document.body.classList.remove('lm-clean'); close3d(); m3?.destroy(); cancelAnimationFrame(rafA); clearTimeout(syncT); ro.disconnect(); window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); document.removeEventListener('visibilitychange', onVis); document.removeEventListener('pointerdown', popOut, true); } };
}

async function svgPng(svg, scale = 2) {
  const r = svg.getBoundingClientRect();
  const clone = svg.cloneNode(true); clone.setAttribute('width', r.width); clone.setAttribute('height', r.height);
  const xml = new XMLSerializer().serializeToString(clone);
  const img = new Image(); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(xml);
  await img.decode();
  const cv = document.createElement('canvas'); cv.width = r.width * scale; cv.height = r.height * scale;
  const ctx = cv.getContext('2d'); ctx.scale(scale, scale); ctx.drawImage(img, 0, 0);
  return cv.toDataURL('image/png');
}
async function exportPng(svg, title) {
  const url = await svgPng(svg, 2); if (!(await savePng(await (await fetch(url)).blob(), title || 'mapa-de-luz'))) toast('Não consegui criar a imagem. Tenta outra vez.');
}

// PDF: o mapa, a legenda das luzes e câmaras, o material e o consumo — pronto para mandar ao gaffer
function exportMapPdf({ title, project, img, legend, material, power, expo }) {
  const kw = (w) => (w / 1000).toLocaleString('pt-PT', { maximumFractionDigits: 2 }) + ' kW';
  const html = `<!doctype html><html lang="pt"><head><meta charset="utf-8"><title>${esc(title)}</title><style>
    @page { size: A4 landscape; margin: 10mm; } * { box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    body { font: 9.5px/1.35 'Helvetica Neue', Arial, sans-serif; color: #111; margin: 0; }
    header { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 2px solid #111; padding-bottom: 6px; margin-bottom: 8px; }
    h1 { font-size: 17px; margin: 0; } .sub { color: #555; font-size: 10px; } .brand { font-weight: 800; font-size: 12px; }
    .wrap { display: grid; grid-template-columns: 1.55fr 1fr; gap: 10px; align-items: start; }
    .map { width: 100%; border-radius: 6px; display: block; }
    h2 { font-size: 10px; text-transform: uppercase; letter-spacing: .05em; margin: 0 0 4px; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 8px; } td { padding: 3px 4px; border-bottom: 1px solid #ddd; vertical-align: top; }
    td.l { width: 28px; font-weight: 800; white-space: nowrap; } td.l i { display: inline-block; width: 8px; height: 8px; border-radius: 50%; margin-right: 4px; border: 1px solid #0003; }
    .muted { color: #666; } .pw { display: flex; gap: 14px; flex-wrap: wrap; } .pw b { font-size: 12px; display: block; } .over { color: #c0392b; font-weight: 700; }
  </style></head><body>
  <header><div><h1>${esc(title)}</h1><div class="sub">${esc(project.name)}${project.client ? ' · ' + esc(project.client) : ''}</div></div><div class="brand">byGrain</div></header>
  <div class="wrap"><img class="map" src="${img}" alt="">
    <div>
      <h2>Legenda</h2><table>${legend.map((r) => `<tr><td class="l"><i style="background:${r.color}"></i>${esc(r.lab || '')}</td><td><b>${esc(r.what)}</b><br>${esc(r.how)}${r.notes ? `<br><span class="muted">${esc(r.notes)}</span>` : ''}</td></tr>`).join('')}</table>
      ${expo ? `<h2>Exposição</h2><p class="muted">${esc(expo.line)}</p><table>${expo.rows.map((r) => `<tr><td><b>${esc(r.name)}</b></td><td>${esc(r.lux)}</td><td><b>${esc(r.t)}</b></td><td>${esc(r.rel)}${r.more ? `<br><span class="muted">${esc(r.more)}</span>` : ''}</td></tr>`).join('')}</table>` : ''}
      <h2>Material</h2><table>${material.map(({ g, n }) => `<tr><td class="l">${n}×</td><td>${esc(gearName(g))}${n > g.qty ? ` <span class="over">(só há ${g.qty})</span>` : ''}<br><span class="muted">${esc(specLine(g))}</span></td></tr>`).join('')}</table>
      <h2>Consumo</h2><div class="pw"><span><b>${kw(power.max)}</b>tudo a 100%</span><span><b>${kw(power.now)}</b>com as intensidades</span><span><b>${power.amps.toLocaleString('pt-PT', { maximumFractionDigits: 1 })} A</b>a 230 V</span><span><b>${power.circuits}</b>circuitos de 16 A</span>${power.cap ? `<span class="${power.max > power.cap ? 'over' : ''}"><b>${kw(power.cap)}</b>geradores/baterias</span>` : ''}</div>
    </div></div></body></html>`;
  const fr = document.createElement('iframe'); fr.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden';
  document.body.append(fr); const d = fr.contentWindow.document; d.open(); d.write(html); d.close();
  setTimeout(() => { fr.contentWindow.focus(); fr.contentWindow.print(); setTimeout(() => fr.remove(), 60000); }, 400);
}

export { MOD_KINDS };

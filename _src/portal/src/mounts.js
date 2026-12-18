// Encaixes: o que encaixa em quê. Cada luz tem um encaixe para modificadores (Bowens, o Mini ProLock do STORM 80c, o FM
// da Nanlite, o NL da Nanlux, o G-Mount da Godox…) e cada modificador o seu. Os acessórios (abas, grelhas, snoots) vão
// num modificador ou na própria luz. Usado pelo mapa de luz (só deixa escolher o que encaixa), pela base de equipamento
// e pela ficha de cada peça (o campo "Encaixe" corrige o que vem daqui).
//
// Peças que não se conhecem ficam sem encaixe definido e não se bloqueiam (não há como saber).
// Fontes: fichas dos fabricantes (Aputure: STORM 80c Mini ProLock e o adaptador Mini ProLock → Bowens; Electro Storm com
// encaixe duplo Bowens + Aputure Mount; Nanlux Evoke em NL com adaptador NL → Bowens; Godox MG1200Bi em G-Mount, sem
// adaptador para Bowens; Prolycht Orion 675 FS em Bowens S).

export const MOUNTS = {
  bowens: 'Bowens', mini: 'Mini ProLock (STORM 80c)', fm: 'FM (Nanlite Forza 60)', nl: 'NL (Nanlux Evoke)', g: 'G-Mount (Godox)',
  amount: 'Aputure Mount', qlm: 'QLM (ARRI Orbiter)', holder: 'Porta-acessórios (orelhas)', panel: 'Acessórios do próprio painel',
  speedring: 'Speed ring', umbrella: 'Furo de chapéu-de-chuva', e27: 'Casquilho (lâmpada)', own: 'Acessórios próprios', none: 'Sem encaixe',
};
export const MOUNT_OPTS = Object.entries(MOUNTS);
const norm = (s) => String(s || '').toLowerCase().replace(/\s+/g, ' ').trim();
const full = (g) => norm(`${g?.brand || ''} ${g?.name || ''}`);

// ---------- luzes ----------
// [padrão, encaixe, também aceita]
const LIGHT = [
  [/aputure storm 80c/, 'mini'],
  [/electro storm/, 'amount', ['bowens']],
  [/aputure storm xt52/, 'amount'],
  [/aputure ls 60[dx]/, 'own'],
  [/aputure (ls|storm)/, 'bowens'],
  [/aputure accent|nyx bulb|lâmpada prática|lampada pratica|\bbulb\b/, 'e27'],
  [/amaran (60x s|100d s|150c|200x s|200d s|300c|cob )/, 'bowens'],
  [/nanlite forza 60/, 'fm'],
  [/nanlite (forza|fs-|fc-)/, 'bowens'],
  [/(nanlite|nanlux) evoke/, 'nl'],
  [/godox knowled mg/, 'g'],
  [/godox (sl60|vl150|vl300|knowled m600)/, 'bowens'],
  [/prolycht orion/, 'bowens'],
  [/arri orbiter/, 'qlm'],
  [/creamsource micro|dedolight|source four|rotolight|astera (ax9|ax5|pixelbrick)/, 'own'],
  [/chinese lantern|fita led|space light|dino|maxi brute/, 'none'],
];
const BY_TYPE = { Fresnel: 'holder', HMI: 'holder', 'Tungsténio': 'holder', 'Painel LED': 'panel', Softlight: 'panel', 'Tubo LED': 'none', 'Prático': 'none' };
// sem chapéu-de-chuva: aparelhos pesados ou sem furo para a haste
const NO_UMBRELLA = /prolycht orion|storm (80c|1000c|1200x|xt52)|electro storm|ls 1200d|evoke|knowled mg/;

export function lightMount(g) {
  if (!g) return null;
  const s = g.specs || {};
  if (s.mount) return { mount: s.mount, also: [], set: true };
  const f = full(g); const r = LIGHT.find(([re]) => re.test(f));
  if (r) return { mount: r[1], also: r[2] || [] };
  const t = BY_TYPE[s.type]; return t ? { mount: t, also: [] } : null;
}

// ---------- modificadores e acessórios ----------
// [padrão, encaixe] ou [padrão, { for: luzes onde serve, label }] ou [padrão, { on: modificador onde vai, label }]
const MOD = [
  [/aputure (light dome 40|quick dome 40|lantern 30|mini lantern|cf4 fresnel|spotlight mini)/, 'mini'],
  [/aputure (light dome|light octadome|light box|lantern|f10 fresnel|cf7 fresnel|cf10 fresnel|cf12 fresnel|fresnel 2x|spotlight)/, 'bowens'],
  [/nanlite fl-11/, 'fm'],
  [/nanlite (para|lantern)/, 'bowens'],
  [/chimera/, 'speedring'],
  [/snapbag.*s60/, { for: /skypanel s60/, label: 'ARRI SkyPanel S60' }],
  [/westcott|chapéu|umbrella/, 'umbrella'],
  [/china ball/, 'e27'],
  [/abas cf4/, { on: /cf4 fresnel/, label: 'CF4 Fresnel' }], [/abas cf7/, { on: /cf7 fresnel/, label: 'CF7 Fresnel' }],
  [/abas cf10/, { on: /cf10 fresnel/, label: 'CF10 Fresnel' }], [/abas cf12/, { on: /cf12 fresnel/, label: 'CF12 Fresnel' }],
  [/snapgrid/, { on: /snapbag/, label: 'Snapbag' }],
];
const SOFT = ['softbox', 'octa', 'strip', 'dome'];
export function modMount(g) {
  if (!g) return null;
  const s = g.specs || {};
  if (s.mount) return { mount: s.mount, set: true };
  if (['frame', 'flag', 'net', 'bounce'].includes(s.mod)) return { mount: 'any' };
  const f = full(g); const r = MOD.find(([re]) => re.test(f));
  if (!r) return null;
  return typeof r[1] === 'string' ? { mount: r[1] } : { ...r[1] };
}

// adaptadores que podem estar na lista de equipamento (modificador do tipo "adapter" com specs.from / specs.to)
export const ADAPTERS = [
  { from: 'mini', to: 'bowens', name: 'adaptador Mini ProLock → Bowens (STORM 80c)', light: true },
  { from: 'fm', to: 'bowens', name: 'adaptador FM → Bowens (Nanlite)', light: true },
  { from: 'nl', to: 'bowens', name: 'adaptador NL → Bowens (Nanlux)' },
];
const hasAdapter = (have, a) => (have || []).some((g) => g?.specs?.mod === 'adapter' && g.specs.from === a.from && g.specs.to === a.to);
// encaixes que um speed ring ou um chapéu aceitam (chapéu só nos COB com furo e nos open face de tungsténio)
const RING_ON = ['bowens', 'holder', 'qlm', 'amount'];
const UMB_ON = ['bowens', 'fm'];
const UMB_OPEN = /lowel|redhead|blonde|mighty mole/;
// pelos adaptadores das luzes pequenas (80c, Forza 60) só entram modificadores leves: domes, softboxes e lanternas até 90 cm
const LIGHT_KINDS = ['softbox', 'octa', 'strip', 'dome', 'lantern', 'umbrella', 'umbrella_st'];
const lightEnough = (mg) => LIGHT_KINDS.includes(mg?.specs?.mod) && Math.max(+mg.specs.size_m || 0, +mg.specs.size_h || 0) <= 0.9;

// um modificador na luz: { ok, why, adapter }. have = equipamento do projeto (para os adaptadores)
export function mountFit(lg, mg, have = []) {
  const M = modMount(mg); const L = lightMount(lg);
  if (!M || !L || M.mount === 'any') return { ok: true };
  const ln = full(lg);
  if (M.for) return M.for.test(ln) ? { ok: true } : { ok: false, why: `só serve no ${M.label}` };
  if (M.on) return { ok: false, why: `vai no ${M.label}` };
  const lm = [L.mount, ...(L.also || [])];
  if (M.mount === 'speedring') return lm.some((m) => RING_ON.includes(m)) ? { ok: true, why: 'com o speed ring deste aparelho' } : { ok: false, why: `não há speed ring para ${MOUNTS[L.mount] || L.mount}` };
  if (M.mount === 'umbrella') return (lm.some((m) => UMB_ON.includes(m)) || UMB_OPEN.test(ln)) && !NO_UMBRELLA.test(ln) ? { ok: true } : { ok: false, why: 'este aparelho não leva chapéu-de-chuva' };
  if (lm.includes(M.mount)) return { ok: true };
  const a = ADAPTERS.find((x) => x.from === L.mount && x.to === M.mount);
  if (a && a.light && !lightEnough(mg)) return { ok: false, why: `é Bowens e pesado demais para o ${a.name}, que só aguenta domes e lanternas leves` };
  if (a) return hasAdapter(have, a) ? { ok: true, adapter: a.name, why: `com o ${a.name}` } : { ok: false, adapter: a.name, why: `precisa do ${a.name}` };
  return { ok: false, why: `${MOUNTS[M.mount] || M.mount} não encaixa em ${MOUNTS[L.mount] || L.mount}` };
}

// um acessório (abas, grelha, snoot): vai no modificador escolhido ou, sem modificador, na própria luz
export function accFit(lg, mg, ag, have = []) {
  if (!ag) return { ok: true };
  const A = modMount(ag); const k = ag.specs?.mod; const mk = mg?.specs?.mod;
  if (A?.on) return mg && A.on.test(full(mg)) ? { ok: true } : { ok: false, why: `só vai no ${A.label}` };
  if (A?.for || (A?.mount && A.mount !== 'any')) return mg ? { ok: false, why: 'vai na luz, não no modificador' } : mountFit(lg, ag, have);
  const L = lightMount(lg);
  if (k === 'grid') {
    if (mg) return SOFT.includes(mk) ? { ok: true } : { ok: false, why: 'a grelha vai numa softbox, octa, strip ou parabólico' };
    return !L || L.mount === 'panel' ? { ok: true } : { ok: false, why: 'sem softbox, a grelha só vai num painel' };
  }
  if (k === 'barndoors' || k === 'snoot') {
    const what = k === 'snoot' ? 'O snoot' : 'As abas';
    if (mg) return mk === 'reflector' ? { ok: true } : { ok: false, why: mk === 'fresnel' ? 'usa as abas próprias do fresnel' : `${what} não vão num modificador destes` };
    if (!L) return { ok: true };
    const ok = k === 'snoot' ? ['bowens', 'holder', 'amount'].includes(L.mount) : ['bowens', 'holder', 'amount', 'panel'].includes(L.mount);
    if (ok) return { ok: true };
    if (L.mount === 'mini' && hasAdapter(have, ADAPTERS[0])) return { ok: true, why: `com o ${ADAPTERS[0].name}` };
    return { ok: false, why: `${what} não encaixam em ${MOUNTS[L.mount] || L.mount}`.replace('O snoot não encaixam', 'O snoot não encaixa') };
  }
  return { ok: true };
}
export const mountLabel = (m) => MOUNTS[m] || m || '';
const SHORT = { bowens: 'Bowens', mini: 'Mini ProLock', fm: 'encaixe FM', nl: 'encaixe NL', g: 'G-Mount', amount: 'Aputure Mount', qlm: 'QLM', speedring: 'speed ring', umbrella: 'chapéu', e27: 'casquilho' };
// encaixe em poucas palavras para as listas (só os que interessam para combinar peças)
export const mountShort = (g) => { const m = g?.category === 'light' ? lightMount(g) : modMount(g); if (!m) return ''; if (m.for || m.on) return `só ${m.label}`; const t = SHORT[m.mount]; return t ? (m.also?.includes('bowens') ? `${t} + Bowens` : t) : ''; };
export const LIGHT_MOUNTS = ['bowens', 'mini', 'fm', 'nl', 'g', 'amount', 'qlm', 'holder', 'panel', 'own', 'e27', 'none'];
export const MOD_MOUNTS = ['bowens', 'mini', 'fm', 'nl', 'g', 'amount', 'speedring', 'umbrella', 'e27'];

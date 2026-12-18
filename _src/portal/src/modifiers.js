// Modificadores de luz: o que cada um faz à luz — stops no eixo, feixe que sai, tamanho e forma da fonte — mais as telas
// (difusões, nets) e as superfícies dos rebatedores. Valores de referência: das fichas técnicas quando há, senão valores
// típicos de gaffer; a ficha de cada peça no Equipamento pode corrigi-los. Usado pelo Lux (photometry.js), pelo desenho
// do mapa, pela vista da câmara e pelo 3D (view3d.js).
//
// "stops" é comparado com o aparelho com o seu refletor normal (o que vem na ficha da luz). Os que espalham a luz
// (softbox, octa, strip, parabólico, lanterna, chapéus) contam a partir de um refletor de 55° (o mesmo fluxo); os óticos
// (fresnel, projetor, refletor) a partir da ficha do próprio aparelho.

export const MOD_KINDS = [
  ['softbox', 'Softbox'], ['octa', 'Octabox'], ['strip', 'Stripbox'], ['dome', 'Parabólico'], ['lantern', 'Lanterna / china ball'],
  ['umbrella', 'Chapéu-de-chuva (refletor)'], ['umbrella_st', 'Chapéu-de-chuva translúcido'], ['fresnel', 'Lente Fresnel'],
  ['projector', 'Projetor (lente / gobo)'], ['reflector', 'Refletor'], ['grid', 'Grelha (eggcrate)'], ['snoot', 'Snoot'],
  ['barndoors', 'Abas (barndoors)'], ['frame', 'Frame / butterfly'], ['flag', 'Bandeira / negativo'], ['net', 'Net (rede)'], ['bounce', 'Rebatedor'],
  ['adapter', 'Adaptador de encaixe'],
];
export const ON_LIGHT = ['softbox', 'octa', 'strip', 'dome', 'lantern', 'umbrella', 'umbrella_st', 'fresnel', 'projector', 'reflector'];
export const ACCESSORY = ['grid', 'snoot', 'barndoors'];
export const PLACED = ['frame', 'flag', 'net', 'bounce'];
const DIFFUSING = ['softbox', 'octa', 'strip', 'dome', 'lantern', 'umbrella', 'umbrella_st'];
export const kindLabel = (k) => (MOD_KINDS.find((m) => m[0] === k) || [k, k])[1];

// por tipo, quando a peça não diz mais nada
const DEF = {
  softbox: { stops: -2.3, beam: 100, round: true, w: 0.9 }, octa: { stops: -2.4, beam: 105, round: true, w: 1.2 }, strip: { stops: -2.6, beam: 100, w: 0.3, h: 1.2 },
  dome: { stops: -1.2, beam: 70, round: true, w: 0.9 }, lantern: { stops: -3.3, beam: 360, round: true, w: 0.9 }, umbrella: { stops: -2.2, beam: 110, round: true, w: 1 },
  umbrella_st: { stops: -1.8, beam: 140, round: true, w: 1 }, fresnel: { fl: 45, fls: 0.4, sp: 15, sps: 1.8, round: true, w: 0.25 },
  projector: { stops: 0, beam: 36, round: true, w: 0.2 }, reflector: { stops: 0, beam: 55, round: true, w: 0.25 }, grid: { stops: -0.4, beam: 40 },
  snoot: { stops: -0.3, beam: 20 }, barndoors: { stops: 0 }, frame: { w: 1.2 }, flag: { w: 0.9 }, net: { w: 1.2 }, bounce: { w: 1.2 },
};
// peças conhecidas (para as que já estão nas listas sem estes valores). Fontes nas notas do catálogo (gearcat.js).
const SHEET = {
  'aputure light dome ii': { stops: -2.4, beam: 100 }, 'aputure light dome iii': { stops: -2.4, beam: 100 }, 'aputure light dome 150': { stops: -2.4, beam: 100 },
  'aputure light dome mini iii': { stops: -2.2, beam: 100 }, 'aputure light dome se': { stops: -2.4, beam: 100 }, 'aputure lantern 90': { stops: -3.3 },
  'aputure lantern 26"': { stops: -3.0 }, 'aputure lantern 120': { stops: -3.5 }, 'aputure f10 fresnel': { fl: 45, fls: 0.43, sp: 15, sps: 1.79 },
  'aputure cf7 fresnel': { fl: 40, fls: 0.33, sp: 15, sps: 2.19 }, 'aputure cf4 fresnel': { fl: 40, fls: -0.7, sp: 15, sps: 0.83 }, 'aputure cf10 fresnel': { fl: 40, fls: -0.67, sp: 15, sps: 1.58 },
  'aputure cf12 fresnel': { fl: 45, fls: -0.24, sp: 15, sps: 2.07 }, 'aputure fresnel 2x': { fl: 45, fls: -0.24, sp: 15, sps: 0.83 }, 'aputure spotlight max': { stops: -0.05, beam: 36 },
  'aputure spotlight max 19°': { stops: 1.44, beam: 19 }, 'aputure spotlight max 36°': { stops: -0.05, beam: 36 }, 'aputure spotlight max 50°': { stops: -1.65, beam: 50 },
  'nanlite fl-11 fresnel': { fl: 45, fls: -0.49, sp: 10, sps: 1.44 }, 'snapbag para skypanel s60': { stops: -0.5, beam: 90, w: 0.7, h: 0.35 },
  'grelha 40°': { stops: -0.4, beam: 40 }, 'chimera medium': { w: 0.9, h: 1.2 }, 'chimera large': { w: 1.4, h: 1.8 },
};
const norm = (s) => String(s || '').toLowerCase().replace(/\s+/g, ' ').trim();

// telas: [stops perdidos, d = parte da luz que passa e sai espalhada (0 = só tira luz; 1 = a tela vira uma fonte suave)]
// Lee: 216 1½, 250 ¾, 251 ⅓, 252 ¼, Opal ½, Light Opal ¼, Hampshire ¼, Heavy Frost 2, Grid Cloth 2½, Light Grid 2, ¼ Grid 1.
export const FAB = {
  'Full Grid Cloth': [2.5, 0.95], '1/2 Grid Cloth': [2, 0.9], '1/4 Grid Cloth': [1, 0.8], Silk: [1, 0.85], 'Magic Cloth': [1.5, 0.95],
  'Half Soft Frost': [1.5, 0.8], Muslin: [2, 1], Ultrabounce: [3, 1], 'Negativo (Duvetyne)': [6, 0],
  'Lee 216': [1.5, 0.95], 'Lee 250': [0.75, 0.85], 'Lee 251': [0.33, 0.6], 'Lee 252': [0.25, 0.5], Opal: [0.5, 0.5], 'Light Opal': [0.25, 0.35],
  'Hampshire Frost': [0.25, 0.25], 'Heavy Frost': [2, 0.9], 'Single Net': [0.5, 0], 'Double Net': [1, 0],
};
export const FABRICS = ['', ...Object.keys(FAB)];
export const NETS = ['Single Net', 'Double Net'];
export const fab = (name) => { const v = FAB[name]; return v ? { stops: v[0], T: 2 ** -v[0], d: v[1] } : null; };
// superfícies de rebatedor: refletância e tom (o dourado aquece)
export const SURF = { Branco: [0.8], Poly: [0.8], Prata: [0.85], Dourado: [0.7, [1, 0.78, 0.5]], Ultrabounce: [0.8], Muslin: [0.6], Griffolyn: [0.7], Preto: [0.03] };
export const SURFACES = Object.keys(SURF);

// o que uma peça faz, já resolvido (ficha da peça > peça conhecida > tipo)
export function modImpact(g) {
  if (!g) return null;
  const s = g.specs || {}; const kind = s.mod || 'frame'; const sh = SHEET[norm(`${g.brand || ''} ${g.name || ''}`)] || SHEET[norm(g.name)] || {}; const d = DEF[kind] || {};
  const num = (k) => (s[k] != null && s[k] !== '' && Number.isFinite(+s[k]) ? +s[k] : sh[k] ?? d[k]);
  const w = +s.size_m || sh.w || d.w || 1, h = +s.size_h || sh.h || (s.shape === 'round' || (!s.shape && (sh.round ?? d.round)) ? w : d.h || w);
  return {
    kind, label: kindLabel(kind), stops: num('stops') ?? 0, beam: num('beam'), w, h, round: s.shape ? s.shape === 'round' : !!(sh.round ?? d.round),
    fl: num('fl'), fls: num('fls'), sp: num('sp'), sps: num('sps'), diffusing: DIFFUSING.includes(kind), on: ON_LIGHT.includes(kind), acc: ACCESSORY.includes(kind),
    fabric: s.fabric || '', known: Object.keys(sh).length > 0,
  };
}
// fresnel: stops entre flood e spot (em escala logarítmica do ângulo)
export function fresnelStops(m, angle) {
  const a = Math.min(m.fl, Math.max(m.sp, angle || m.fl)); if (m.fl === m.sp) return m.fls;
  return m.fls + (m.sps - m.fls) * (Math.log(m.fl / a) / Math.log(m.fl / m.sp));
}
// aparelhos com spot/flood próprio (fresnéis de estúdio, LED fresnel, open face focáveis): [padrão, spot°, flood°, lux a 3 m em
// spot, em flood]. Ângulos de meia intensidade. Sem os lux, a intensidade segue a do aparelho (ficha ou estimada) no seu feixe
// e sobe ~2,3 stops por cada vez e2.7 que o feixe fecha — a média das fichas da ARRI e da Aputure. ARRI L5/L7/L10-C: fichas a
// 3200K; o ponto do meio (30°) da L7-C bate com esta curva (1,76 stops abaixo do spot na ficha e aqui).
const FOCUS = [
  [/arri l5-c/, 15, 50, 3289, 378], [/arri l7-c/, 15, 50, 6689, 807], [/arri l10-c/, 15, 50, 13744, 1922],
  [/aputure ls 60[dx]/, 15, 60], [/dedolight dlh4/, 4, 56], [/dedolight dled7/, 4, 56],
  [/arri 150 fresnel/, 15, 48], [/arri 300 plus/, 13, 60], [/arri 650 plus/, 13, 63], [/true blue t1/, 12, 55], [/true blue t2/, 11, 58], [/true blue t5/, 8, 60],
  [/arri 10k studio/, 9, 55], [/tweenie/, 15, 55], [/baby 1k/, 10, 58], [/baby junior/, 12, 60], [/senior 5k/, 9, 55], [/tener 10k/, 8, 55],
  [/true blue d5\b/, 6, 58], [/true blue d12/, 6, 60], [/true blue d25/, 7, 59], [/true blue d40/, 7, 57], [/compact 4k hmi fresnel/, 8, 60],
  [/daylight 18k fresnel/, 8, 60], [/k5600 alpha/, 8, 60], [/mighty mole/, 30, 60], [/redhead/, 40, 75], [/blonde/, 30, 75], [/lowel omni/, 20, 60], [/lowel dp 1000/, 15, 65],
];
export function fixtureFocus(g) {
  if (!g) return null;
  const s = g.specs || {};
  if (+s.spot_deg > 0 && +s.flood_deg > +s.spot_deg) return { sp: +s.spot_deg, fl: +s.flood_deg };
  const r = FOCUS.find(([re]) => re.test(norm(`${g.brand || ''} ${g.name || ''}`)));
  return r ? { sp: r[1], fl: r[2], cdS: r[3] ? r[3] * 9 : null, cdF: r[4] ? r[4] * 9 : null } : null;
}
export const FOCUS_K = 2.3;
// intensidade no eixo (cd) de um aparelho focável num ângulo
export function focusCd(F, nat, angle) {
  const a = Math.min(F.fl, Math.max(F.sp, angle));
  if (F.cdS && F.cdF) return 2 ** (Math.log2(F.cdF) + (Math.log2(F.cdS) - Math.log2(F.cdF)) * (Math.log(F.fl / a) / Math.log(F.fl / F.sp)));
  const nb = Math.min(F.fl, Math.max(F.sp, nat.beam));
  return nat.cd * 2 ** (FOCUS_K * Math.log(nb / a));
}
// ângulo escolhido no spot/flood (fresnel no aparelho ou modificador fresnel)
export const spotAngle = (it, r, def) => Math.min(r.fl, Math.max(r.sp, +it?.spot || def));
// feixe que sai: aparelho → modificador → acessório → difusão
export function beamOf(nativeBeam, m, acc, it = {}, focus = null) {
  let b = focus ? spotAngle(it, focus, nativeBeam) : nativeBeam;
  if (m) b = m.kind === 'fresnel' ? spotAngle(it, m, 25) : m.beam || b;
  if (acc?.beam && b < 300) b = Math.min(b, acc.beam); else if (acc?.beam) b = acc.beam;
  if (it.diff) { const f = fab(it.diff); if (f?.d) b = Math.min(360, b + 30 * f.d); }
  return b;
}
const STOP_TXT = (x) => { const k = Math.round(x * 3); if (!k) return '0'; const a = Math.abs(k), f = Math.floor(a / 3), t = a % 3; return `${k > 0 ? '+' : '−'}${f || ''}${t === 1 ? '⅓' : t === 2 ? '⅔' : ''}`; };
export const stopTxt = STOP_TXT;
// resumo do impacto para listas e fichas
export function impactLine(g) {
  const m = modImpact(g); if (!m) return '';
  const st = (x) => `${STOP_TXT(x)} stop${Math.abs(x) > 1.17 ? 's' : ''}`;
  if (m.kind === 'fresnel') return `${st(m.fls)} em flood ${m.fl}° · ${st(m.sps)} em spot ${m.sp}°`;
  if (m.kind === 'bounce') { const s = SURF[m.fabric] || SURF.Branco; return `devolve ~${Math.round(s[0] * 100)}%${m.fabric ? ` (${m.fabric})` : ''}`; }
  if (m.kind === 'flag') return 'corta a luz';
  if (m.kind === 'frame' || m.kind === 'net') { const f = fab(m.fabric || (m.kind === 'net' ? 'Single Net' : '')); return f ? `${st(-f.stops)}${f.d >= 0.6 ? ' · vira fonte suave' : ''}` : 'sem tela'; }
  if (m.kind === 'barndoors') return 'corta o derrame';
  if (m.kind === 'adapter') { const sp = g.specs || {}; return sp.from && sp.to ? `deixa usar ${sp.to === 'bowens' ? 'Bowens' : sp.to} em ${sp.from === 'mini' ? 'Mini ProLock' : sp.from.toUpperCase()}` : 'adaptador'; }
  return [m.stops ? st(m.stops) : 'sem perda', m.beam ? `feixe ${m.beam >= 300 ? '360' : m.beam}°` : ''].filter(Boolean).join(' · ');
}
export const sizeLine = (g) => { const m = modImpact(g); if (!m) return ''; const f = (v) => String(Math.round(v * 100) / 100).replace('.', ','); return m.round || m.w === m.h ? `${m.round ? 'Ø ' : ''}${f(m.w)} m` : `${f(m.w)} × ${f(m.h)} m`; };

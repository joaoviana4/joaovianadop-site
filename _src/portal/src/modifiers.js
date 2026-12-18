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
  'aputure cf7 fresnel': { fl: 40, fls: 0.33, sp: 15, sps: 2.19 }, 'aputure spotlight max': { stops: -0.05, beam: 36 },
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
// feixe que sai: aparelho → modificador → acessório → difusão
export function beamOf(nativeBeam, m, acc, it = {}) {
  let b = nativeBeam;
  if (m) b = m.kind === 'fresnel' ? Math.min(m.fl, Math.max(m.sp, +it.spot || 25)) : m.beam || b;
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
  return [m.stops ? st(m.stops) : 'sem perda', m.beam ? `feixe ${m.beam >= 300 ? '360' : m.beam}°` : ''].filter(Boolean).join(' · ');
}
export const sizeLine = (g) => { const m = modImpact(g); if (!m) return ''; const f = (v) => String(Math.round(v * 100) / 100).replace('.', ','); return m.round || m.w === m.h ? `${m.round ? 'Ø ' : ''}${f(m.w)} m` : `${f(m.w)} × ${f(m.h)} m`; };

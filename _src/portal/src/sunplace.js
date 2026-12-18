// Sol no décor: onde está o sol num sítio, num dia e a uma hora — para o mapa de luz saber de onde vem o sol, quanto
// dá e de que cor, por que janelas entra e como fica em relação a cada câmara.
// · Posição do sol: algoritmo do NOAA / Almanaque (erro < 0,1°), com a refração junto ao horizonte. Corre no browser.
// · Luz direta do sol com céu limpo: ~129 mil lx × e^(−0,21 × massa de ar) (Kasten–Young). Nublado tira quase toda a
//   luz direta; o céu fica (essa entra como "Céu / ambiente").
// · Cor: ~5600K com o sol alto, a descer até ~3000K rente ao horizonte.
// · Hora local do sítio: o fuso vem da Open-Meteo (timezone=auto); sem resposta, o do computador.
// · Por baixo do mapa: OpenStreetMap ou imagens de satélite da Esri, à escala, para acertar o norte da planta.

const rad = (d) => (d * Math.PI) / 180, deg = (r) => (r * 180) / Math.PI;
const mod = (a, n) => ((a % n) + n) % n;

// posição do sol num instante (Date em UTC) → { az: graus a partir do norte, no sentido dos ponteiros; el: altura em graus }
export function sunPos(date, lat, lng) {
  const n = date.getTime() / 86400000 + 2440587.5 - 2451545.0;
  const L = mod(280.46 + 0.9856474 * n, 360), g = rad(mod(357.528 + 0.9856003 * n, 360));
  const lam = rad(L + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)), eps = rad(23.439 - 0.0000004 * n);
  const ra = Math.atan2(Math.cos(eps) * Math.sin(lam), Math.cos(lam)), dec = Math.asin(Math.sin(eps) * Math.sin(lam));
  const gmst = mod(280.46061837 + 360.98564736629 * n, 360);
  const H = rad(mod(gmst + lng - deg(ra) + 180, 360) - 180), la = rad(lat);
  let el = deg(Math.asin(Math.sin(la) * Math.sin(dec) + Math.cos(la) * Math.cos(dec) * Math.cos(H)));
  const az = mod(deg(Math.atan2(-Math.sin(H), Math.tan(dec) * Math.cos(la) - Math.sin(la) * Math.cos(H))), 360);
  if (el > -1) el += 1.02 / Math.tan(rad(el + 10.3 / (el + 5.11))) / 60; // refração
  return { az, el };
}

// "2027-02-20" + "15:30" na hora do sítio (fuso IANA) → instante UTC
export function zonedToUtc(dateStr, timeStr, tz) {
  const [y, mo, d] = dateStr.split('-').map(Number); const [hh, mm] = String(timeStr || '12:00').split(':').map(Number);
  const guess = Date.UTC(y, mo - 1, d, hh, mm);
  const off = (t) => { try { const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).formatToParts(new Date(t)).map((x) => [x.type, x.value])); return Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute) - t; } catch { return -new Date(t).getTimezoneOffset() * 60000; } };
  let t = guess - off(guess); t = guess - off(t); return new Date(t);
}
const hm = (mins) => `${String(Math.floor(mins / 60)).padStart(2, '0')}:${String(Math.round(mins % 60)).padStart(2, '0')}`.replace(':60', ':59');
export const toMin = (s) => { const [h, m] = String(s || '12:00').split(':').map(Number); return h * 60 + (m || 0); };
export const fromMin = (m) => hm(mod(Math.round(m), 1440));

// o dia inteiro, minuto a minuto: nascer, pôr, golden hour, blue hour e o caminho do sol (de 15 em 15 min)
export function dayInfo(dateStr, lat, lng, tz) {
  const t0 = zonedToUtc(dateStr, '00:00', tz).getTime();
  const at = (m) => sunPos(new Date(t0 + m * 60000), lat, lng);
  const els = []; for (let m = 0; m <= 1440; m++) els.push(at(m).el);
  const cross = (lv, up) => { for (let m = 1; m <= 1440; m++) if (up ? els[m - 1] < lv && els[m] >= lv : els[m - 1] >= lv && els[m] < lv) return m; return null; };
  const rise = cross(-0.833, true), set = cross(-0.833, false);
  const g6u = cross(6, true), g6d = cross(6, false), b4u = cross(-4, true), b4d = cross(-4, false), b6u = cross(-6, true), b6d = cross(-6, false);
  let noon = 0; els.forEach((e, m) => { if (e > els[noon]) noon = m; });
  const path = []; for (let m = 0; m <= 1440; m += 15) { const p = at(m); path.push({ m, ...p }); }
  const span = (a, b) => (a != null && b != null ? `${hm(a)}–${hm(b)}` : '');
  return {
    rise, set, noon, maxEl: els[noon], path, at,
    goldenAm: span(b4u ?? rise, g6u), goldenPm: span(g6d, b4d ?? set), blueAm: span(b6u, b4u), bluePm: span(b4d, b6d),
    polar: rise == null && set == null ? (els[noon] > 0 ? 'dia' : 'noite') : '',
  };
}

// luz direta do sol num plano virado para ele (lux) e cor (K)
export const SKIES = [['limpo', 'Céu limpo', 1], ['pouco', 'Pouco nublado', 0.7], ['nublado', 'Nublado', 0.12], ['encoberto', 'Encoberto / chuva', 0.03]];
export function sunLux(el, sky = 'limpo') {
  if (el <= -0.5) return 0;
  const e = Math.max(0, el); const am = 1 / (Math.sin(rad(e)) + 0.50572 * (e + 6.07995) ** -1.6364);
  const k = (SKIES.find((s) => s[0] === sky) || SKIES[0])[2];
  return Math.round(129000 * Math.exp(-0.21 * am) * k);
}
export const sunCct = (el) => Math.round((2900 + 2700 * Math.min(1, Math.max(0, el) / 35) ** 0.6) / 50) * 50;

// rumos em português
const RUMOS = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSO', 'SO', 'OSO', 'O', 'ONO', 'NO', 'NNO'];
export const rumo = (b) => RUMOS[Math.round(mod(b, 360) / 22.5) % 16];

// planta ↔ mundo. north = rumo para onde aponta o "cima" da planta (0 = cima é norte).
// No mapa, rot é o ângulo no ecrã (0 = para a direita, 90 = para baixo).
export const bearingOfRot = (rot, north) => mod(north + rot + 90, 360);
export const rotOfBearing = (b, north) => mod(b - north - 90 + 180, 360) - 180;
// direção em que a luz do sol viaja, na planta (rot)
export const sunTravelRot = (az, north) => rotOfBearing(az + 180, north);

// em relação a uma câmara: de onde vem o sol
export function sunVsCamera(az, el, camBearing) {
  if (el <= 0) return { txt: 'sol abaixo do horizonte', kind: 'noite' };
  const rel = mod(az - camBearing + 540, 360) - 180; // + = à direita
  const side = rel > 0 ? 'direita' : 'esquerda';
  if (el > 65) return { txt: 'sol a pique (luz de cima, sombras curtas)', kind: 'pique' };
  if (Math.abs(rel) < 35) return { txt: 'sol de frente: contraluz', kind: 'contra' };
  if (Math.abs(rel) < 70) return { txt: `contraluz de 3/4, à ${side}`, kind: 'contra34' };
  if (Math.abs(rel) < 110) return { txt: `sol de lado, à ${side}`, kind: 'lado' };
  if (Math.abs(rel) < 145) return { txt: `sol de 3/4 de frente, da ${side}`, kind: 'frente34' };
  return { txt: 'sol nas costas da câmara: luz de frente, plana', kind: 'frente' };
}

// fuso do sítio (e o tempo previsto para o dia, se estiver a menos de 16 dias)
export async function placeInfo(lat, lng, dateStr) {
  const tzLocal = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Europe/Lisbon';
  try {
    const today = new Date().toISOString().slice(0, 10); const days = (new Date(dateStr) - new Date(today)) / 86400000;
    const near = days >= 0 && days <= 15;
    const u = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&timezone=auto&daily=weathercode,cloudcover_mean${near ? `&start_date=${dateStr}&end_date=${dateStr}` : '&forecast_days=1'}`;
    const r = await fetch(u, { signal: AbortSignal.timeout ? AbortSignal.timeout(8000) : undefined }); if (!r.ok) throw new Error();
    const j = await r.json();
    const code = near ? j.daily?.weathercode?.[0] : null, cc = near ? j.daily?.cloudcover_mean?.[0] : null;
    const sky = code == null ? null : code >= 61 ? 'encoberto' : code === 3 || (cc != null && cc > 80) ? 'nublado' : code === 2 || (cc != null && cc > 35) ? 'pouco' : 'limpo';
    return { tz: j.timezone || tzLocal, sky, cloud: cc };
  } catch { return { tz: tzLocal, sky: null }; }
}

// mosaicos do mapa por baixo da planta, em metros a partir do ponto (planta com o norte para cima)
export const UNDER = {
  mapa: { url: (z, x, y) => `https://tile.openstreetmap.org/${z}/${x}/${y}.png`, z: 19, credit: '© OpenStreetMap' },
  sat: { url: (z, x, y) => `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${z}/${y}/${x}`, z: 19, credit: 'Imagens © Esri, Maxar, Earthstar Geographics' },
};
export function tiles(lat, lng, kind = 'mapa', radius = 70) {
  const U = UNDER[kind]; if (!U) return [];
  const z = U.z, n = 2 ** z;
  const fx = ((lng + 180) / 360) * n;
  const fy = ((1 - Math.log(Math.tan(rad(lat)) + 1 / Math.cos(rad(lat))) / Math.PI) / 2) * n;
  const tileM = (40075016.686 * Math.cos(rad(lat))) / n; const k = Math.ceil(radius / tileM);
  const out = [];
  for (let ty = Math.floor(fy) - k; ty <= Math.floor(fy) + k; ty++) for (let tx = Math.floor(fx) - k; tx <= Math.floor(fx) + k; tx++) out.push({ url: U.url(z, mod(tx, n), ty), x: (tx - fx) * tileM, y: (ty - fy) * tileM, s: tileM });
  return out;
}

// janelas da planta: entra sol direto? mancha no chão (polígono na planta) e intervalo do dia com sol direto
// win = { x, y, rot, w } (rot = direção da parede); inward = vetor unitário para dentro (para o lado das pessoas)
export function windowPatch(win, inward, az, el, north, sill = 0.8, top = 2.15) {
  if (el <= 1) return null;
  const tr = rad(sunTravelRot(az, north)); const u = [Math.cos(tr), Math.sin(tr)];
  if (u[0] * inward[0] + u[1] * inward[1] <= 0.05) return null; // o sol bate do outro lado
  const a = rad(win.rot || 0), h = (win.w || 1.2) / 2; const p1 = [win.x - Math.cos(a) * h, win.y - Math.sin(a) * h], p2 = [win.x + Math.cos(a) * h, win.y + Math.sin(a) * h];
  const d = (z) => Math.min(25, z / Math.tan(rad(el)));
  const at = (p, z) => [p[0] + u[0] * d(z), p[1] + u[1] * d(z)];
  return [at(p1, sill), at(p2, sill), at(p2, top), at(p1, top)];
}
export function windowHours(day, win, inward, north) {
  let from = null, to = null;
  for (let m = 0; m <= 1440; m += 5) { const p = day.at(m); const ok = !!windowPatch(win, inward, p.az, p.el, north); if (ok && from == null) from = m; if (ok) to = m; }
  return from == null ? '' : `${fromMin(from)}–${fromMin(to)}`;
}
// hora por omissão a partir da cena (DIA, NOITE, AMANHECER…)
export function timeForScene(tod, day) {
  const t = String(tod || '').toLowerCase();
  if (/amanhecer|madrugada|nascer/.test(t) && day?.rise != null) return fromMin(day.rise + 20);
  if (/p[oô]r do sol|entardecer|fim de tarde|crep/.test(t) && day?.set != null) return fromMin(day.set - 40);
  if (/manh/.test(t)) return '10:00';
  if (/tarde/.test(t)) return '16:00';
  if (/noite/.test(t)) return day?.set != null ? fromMin(Math.min(1439, day.set + 90)) : '21:00';
  return '12:00';
}

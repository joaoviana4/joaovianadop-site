// Calibração da "cara a partir de uma foto" (src/facephoto.js, CAL): renderiza a pessoa base da ara3d de frente (mulher e homem),
// depois com cada deslizador de cara a ±0,8, passa o MediaPipe Face Mesh e mede quanto muda cada proporção por unidade.
// Uso: servidor na raiz do repositório (4176) e os dados da ara3d em 4177; escreve /tmp/cara-cal.json (F0 e J por proporção),
// que se resume no CAL de facephoto.js (só as proporções e deslizadores escolhidos, com 4 casas).
import { createRequire } from 'node:module';
import fs from 'node:fs';
const { chromium } = createRequire(import.meta.url)('playwright');
const b = await chromium.launch({ args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--ignore-gpu-blocklist'] });
const pg = await b.newPage({ viewport: { width: 600, height: 600 } });
pg.on('pageerror', (e) => console.log('[err]', String(e).slice(0, 300)));
await pg.goto('http://localhost:4176/_src/portal/test/cara/calibrar.html'); await pg.waitForFunction(() => window.ready, null, { timeout: 30000 });
const base = (k) => ({ name: 'p', gender: k === 'f' ? 0 : 1, caucasian: 1, african: 0, asian: 0, skin: `middleage_caucasian_${k === 'f' ? 'female' : 'male'}`, hair: 'none', outfit: k === 'f' ? 'female_casualsuit01' : 'male_casualsuit02', eyes: 'brown', detail: 'medium', facialHair: 'none', makeup: 0, faceShapes: false, speechShapes: false, animations: false, restPose: 'A' });
const SL = JSON.parse(process.argv[2] || 'null') || [
  ['head/head-scale-horiz', 1], ['head/head-scale-vert', 1], ['head/head-fat', 1], ['head/head-oval', 0], ['head/head-round', 0], ['head/head-square', 0], ['head/head-triangular', 0], ['head/head-invertedtriangular', 0],
  ['chin/chin-width', 1], ['chin/chin-height', 1], ['chin/chin-jaw-drop', 1], ['chin/chin-bones', 1], ['cheek/cheek-bones', 1], ['cheek/cheek-volume', 1],
  ['nose/nose-scale-horiz', 1], ['nose/nose-scale-vert', 1], ['nose/nose-nostrils-width', 1],
  ['mouth/mouth-scale-horiz', 1], ['mouth/mouth-scale-vert', 1], ['mouth/mouth-upperlip-volume', 1], ['mouth/mouth-lowerlip-volume', 1], ['mouth/mouth-trans:down|up', 1],
  ['eyes/eye-scale', 1], ['eyes/eye-trans', 1], ['eyes/eye-height2', 1],
  ['forehead/forehead-scale-vert', 1], ['eyebrows/eyebrows-trans:down|up', 1],
];
const out = { sliders: SL.map((x) => x[0]), kinds: {} };
const A = 0.8;
for (const k of ['f', 'm']) {
  const t0 = Date.now();
  const F0 = await pg.evaluate((p) => window.measure(p), base(k));
  if (!F0) { console.log('sem cara na base', k); continue; }
  const cols = {};
  for (const [id, bip] of SL) {
    const plus = await pg.evaluate((p) => window.measure(p), { ...base(k), modifiers: { [id]: A } });
    const minus = bip ? await pg.evaluate((p) => window.measure(p), { ...base(k), modifiers: { [id]: -A } }) : F0;
    if (!plus || !minus) { console.log('sem cara', k, id); continue; }
    cols[id] = Object.fromEntries(Object.keys(F0.F).map((f) => [f, (plus.F[f] - minus.F[f]) / (bip ? 2 * A : A)]));
    // não-linear? (diferença entre os dois lados, para os bipolares)
    if (bip) cols[id]._asym = Object.fromEntries(Object.keys(F0.F).map((f) => [f, ((plus.F[f] - F0.F[f]) - (F0.F[f] - minus.F[f])) / A]));
    process.stdout.write('.');
  }
  out.kinds[k] = { F0: F0.F, yaw: F0.yaw, roll: F0.roll, J: cols };
  console.log(`\n${k}: ${((Date.now() - t0) / 1000).toFixed(0)} s`);
}
fs.writeFileSync('/tmp/cara-cal.json', JSON.stringify(out, null, 1));
await b.close();

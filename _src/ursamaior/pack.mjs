// node pack.mjs <chave.txt> <pasta do site>  -> constrói, cifra e escreve ursamaior/ e a fonte cifrada
import fs from 'fs'; import crypto from 'crypto'; import zlib from 'zlib'; import { build } from 'esbuild'; import { execSync } from 'child_process';
const [kf, site] = process.argv.slice(2), key = Buffer.from(fs.readFileSync(kf, 'utf8').trim(), 'base64'); if (key.length !== 32) throw 'chave'; const out = site + '/ursamaior', src = site + '/_src/ursamaior'; fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true }); fs.mkdirSync(src, { recursive: true });
const enc = (b) => { const iv = crypto.randomBytes(12), c = crypto.createCipheriv('aes-256-gcm', key, iv); return Buffer.concat([iv, c.update(b), c.final(), c.getAuthTag()]); }, h = (b) => crypto.createHash('sha256').update(b).digest('hex').slice(0, 10);
await build({ entryPoints: ['src/main.js'], bundle: true, format: 'esm', minify: true, outfile: 'build/game.js', logLevel: 'warning' });
// O jogo vai em várias partes cifradas, cada uma um ceu-<hash>.bin: o alojamento não aceita ficheiros com mais de 25 MiB.
// A primeira traz o código e o mapa (partes.json) de que ficheiro está em que parte. Fora da cifra só se veem hashes e tamanhos, nunca nomes.
// Uma memória nova põe os ficheiros dela em assets/<memoria>/ e pede-os com get('<memoria>/x.bin'): ganha uma parte só dela, que desce depois de o jogo abrir.
const PARTES = [['xbot.glb', 'SheenWoodLeatherSofa.glb', 'AntiqueCamera.glb', 'lib.sh', 'cor.sh', 'gato.bin', 'voz_fada.mp3', 'tex/', 'fotos/'], ['fada.bin', 'joao.bin'], ['casal.bin', 'pedro.bin', 'carro.bin', 'urso.bin']];
const pasta = (d) => fs.readdirSync('assets/' + d, { recursive: true, withFileTypes: true }).filter((e) => e.isFile()).map((e) => (e.parentPath + '/' + e.name).replace(/^assets\/+/, '').replace(/\/\/+/g, '/')).sort();
const partes = PARTES.map((p) => p.flatMap((f) => f.endsWith('/') ? pasta(f) : [f])), logo = partes.length;
for (const e of fs.readdirSync('assets', { withFileTypes: true })) if (e.isDirectory() && !['tex', 'fotos'].includes(e.name)) partes.push(pasta(e.name));
const junto = new Set(partes.flat()), falta = pasta('').filter((f) => !junto.has(f)); if (falta.length) throw new Error('sem parte: ' + falta.join(', '));
const mapa = Object.fromEntries(partes.flatMap((p, i) => p.map((f) => [f, i])));
const MAX = 24 * 1024 * 1024, lista = partes.map((fs_, i) => {
  const files = fs_.map((f) => [f, fs.readFileSync('assets/' + f)]); if (!i) files.unshift(['game.js', fs.readFileSync('build/game.js')], ['partes.json', Buffer.from(JSON.stringify(mapa))]);
  const idx = {}; let o = 0; for (const [n, b] of files) { idx[n] = [o, b.length]; o += b.length; } const hd = Buffer.from(JSON.stringify(idx)), l = Buffer.alloc(4); l.writeUInt32LE(hd.length);
  const pk = enc(zlib.gzipSync(Buffer.concat([l, hd, ...files.map((f) => f[1])]), { level: 9 })), pn = `ceu-${h(pk)}.bin`; if (pk.length > MAX) throw new Error(`parte ${i} com ${pk.length >> 10} KB: divide-a (${fs_.slice(0, 4).join(', ')}…)`);
  fs.writeFileSync(`${out}/${pn}`, pk); return ['/ursamaior/' + pn, pk.length];
});
const r = await build({ entryPoints: ['web/entrar.js'], bundle: true, format: 'esm', minify: true, write: false, define: { __PARTES__: JSON.stringify(lista), __LOGO__: String(logo) } }), js = Buffer.from(r.outputFiles[0].contents), jn = `entrar-${h(js)}.js`; fs.writeFileSync(`${out}/${jn}`, js); fs.writeFileSync(`${out}/index.html`, fs.readFileSync('web/index.html', 'utf8').replace('__JS__', '/ursamaior/' + jn));
fs.copyFileSync('node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-normal.woff2', out + '/g.woff2'); fs.copyFileSync('node_modules/@fontsource/cinzel/files/cinzel-latin-400-normal.woff2', out + '/c.woff2');
fs.writeFileSync(src + '/fonte.bin', enc(execSync('tar czf - src web test/play.html test/play.py test/acesso.py assets tex.py gato.py urso.py fada.py casal.py pedro.py carro.py a4.py joao.py build/bind.json bake.c test/gato.html test/urso.html test/som4.py test/som5.py test/fada.html test/joao.html test/diaela.html test/diaele.html test/pedro.html test/poses.html pack.mjs pack_models.mjs b.sh package.json', { maxBuffer: 1e9 }))); console.log(fs.readdirSync(out).map((f) => f + ' ' + (fs.statSync(out + '/' + f).size >> 10) + 'KB').join('\n'), '\nfonte', fs.statSync(src + '/fonte.bin').size >> 10, 'KB');

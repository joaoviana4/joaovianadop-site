// Depois de cada build: volta a pôr em studio/assets as peças das últimas versões.
// Uma página aberta antes de uma atualização (ou um index antigo ainda em cache) continua a pedir as peças antigas;
// se tivessem sido apagadas, a página ficava em branco. Guardam-se as das últimas KEEP versões; as mais velhas saem.
// Uso: node keep-assets.mjs <pasta com as peças de antes do build> <studio/assets>
import { readdirSync, existsSync, readFileSync, writeFileSync, copyFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const KEEP = 8;
const [prevDir, outDir] = process.argv.slice(2);
const HIST = join(dirname(fileURLToPath(import.meta.url)), 'asset-history.json');
const ls = (d) => (d && existsSync(d) ? readdirSync(d).filter((f) => !f.startsWith('.')) : []);
const hist = existsSync(HIST) ? JSON.parse(readFileSync(HIST, 'utf8')) : [];
const prev = ls(prevDir), now = ls(outDir);
if (!hist.length && prev.length) hist.push({ at: 'antes', files: prev });
// um build feito só para testar (nunca foi para o site: as peças não estão no git) não conta como versão
try {
  const tracked = new Set(execSync('git ls-files studio/assets', { cwd: join(dirname(fileURLToPath(import.meta.url)), '../..') }).toString().split('\n').map((x) => x.split('/').pop()).filter(Boolean));
  while (hist.length > 1 && !hist[hist.length - 1].files.every((f) => tracked.has(f))) hist.pop();
} catch { /* sem git: conta tudo */ }
hist.push({ at: new Date().toISOString(), files: now });
const last = hist.slice(-KEEP);
const keep = new Set(last.flatMap((h) => h.files));
let back = 0;
for (const f of prev) if (keep.has(f) && !now.includes(f)) { copyFileSync(join(prevDir, f), join(outDir, f)); back++; }
writeFileSync(HIST, JSON.stringify(last, null, 1));
console.log(`peças de versões anteriores mantidas: ${back} (últimas ${last.length} versões)`);

// Teste: Espaço e fotos. Mostra quanto se poupa sem mudar nada; só troca depois de confirmar; falhas não perdem ficheiros.
import { launch, UID } from './mock.mjs'; import fs from 'node:fs'; import { createRequire } from 'node:module'; const { chromium } = createRequire(import.meta.url)('playwright');
const B = 'http://localhost:4176/studio/', SHOTS = process.env.SHOTS || '/tmp';
const b0 = await chromium.launch(), p0 = await b0.newPage(); const jpg = []; // fotos inventadas: manchas com ruído, em qualidade alta
for (let i = 0; i < 5; i++) { const d = await p0.evaluate((n) => { const c = document.createElement('canvas'); c.width = 2400; c.height = 1600; const g = c.getContext('2d'); const l = g.createLinearGradient(0, 0, 2400, 1600); l.addColorStop(0, `hsl(${n * 70},60%,40%)`); l.addColorStop(1, '#fc9'); g.fillStyle = l; g.fillRect(0, 0, 2400, 1600); for (let k = 0; k < 9000; k++) { g.fillStyle = `rgba(${k % 255},90,120,.12)`; g.fillRect(Math.random() * 2400, Math.random() * 1600, 40, 9); } return c.toDataURL('image/jpeg', 0.96); }, i); const f = `/tmp/espaco-${i}.jpg`; fs.writeFileSync(f, Buffer.from(d.split(',')[1], 'base64')); jpg.push(f); } await b0.close();
const files = {}, rows = jpg.map((f, i) => { files[`p/foto${i}.jpg`] = f; return { bucket: 'studio-files', name: `p/foto${i}.jpg`, size: fs.statSync(f).size, mime: 'image/jpeg', cache: 'max-age=3600' }; });
rows.push({ bucket: 'studio-files', name: 'p/feita.jpg', size: 90000, mime: 'image/jpeg', cache: 'max-age=31536000' }, { bucket: 'studio-files', name: 'p/desenho.png', size: 90000, mime: 'image/png', cache: 'max-age=3600' });
const db = { profiles: [{ id: UID, display_name: 'Ana Teste', role: 'admin', color: '#1E2AD4', prefs: {} }], projects: [], project_members: [], tasks: [] };
const log = []; const { b, page, errs } = await launch(db, { log, files, rpc: { my_files: () => rows } });
let bad = 0; const ok = (c, t) => { console.log(c ? '✓' : '✗', t); if (!c) bad++; }; const ups = () => log.filter((l) => l.upload).map((l) => l.upload);
const pg = await page(B); await pg.click('[data-acct]'); await pg.click('[data-a=space]'); await pg.waitForSelector('[data-try]');
ok(/5 fotos/.test(await pg.textContent('[data-sp]')), 'só conta as fotos por compactar (não as já feitas nem os PNG)');
await pg.click('[data-try]'); await pg.waitForSelector('[data-go]', { timeout: 60000 }); await pg.waitForTimeout(400); await pg.screenshot({ path: `${SHOTS}/espaco.png` });
ok(ups().length === 0, 'ver quanto se poupa não muda nada'); ok(await pg.isChecked('[data-zip]'), 'guardar os originais vem ligado'); ok((await pg.$$('.sp-ex figure')).length > 0, 'mostra exemplos antes e depois');
const yes = (t) => pg.locator('button', { hasText: t }).last().click();
const dl = pg.waitForEvent('download', { timeout: 60000 }); await pg.click('[data-go]'); await pg.waitForTimeout(300); await yes(/^Compactar$/); const d = await dl;
ok(/originais.*\.zip/.test(d.suggestedFilename()), 'descarrega o ZIP dos originais'); ok(ups().length === 0, 'e ainda não mudou nada');
await yes('Está lá, continua'); await pg.waitForFunction(() => /poupados em/.test(document.querySelector('[data-sp]')?.textContent), null, { timeout: 60000 });
const u = ups(); ok(u.length > 0 && u.every((x) => /p\/foto\d\.jpg$/.test(x)) && new Set(u).size === u.length, `troca só as fotos escolhidas, no mesmo sítio (${u.length})`);
await pg.screenshot({ path: `${SHOTS}/espaco-fim.png` }); ok(!errs.length, 'sem erros ' + errs.join(' | ')); await b.close(); process.exit(bad ? 1 : 0);

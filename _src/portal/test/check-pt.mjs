import { createRequire } from 'node:module'; const { chromium } = createRequire(import.meta.url)('playwright');
const b = await chromium.launch({ args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--ignore-gpu-blocklist'] });
const pg = await b.newPage(); const errs = []; pg.on('pageerror', (e) => errs.push(String(e))); pg.on('console', (c) => { if (c.type() === 'error') errs.push(c.text()); });
await pg.goto('http://localhost:4176/_src/portal/test/pt/check.html');
await pg.waitForFunction(() => document.title === 'done', null, { timeout: 300000 });
for (const r of await pg.evaluate(() => window.__out)) console.log(r.kind, r.opt, 'raster', r.raster, 'pt', r.pt, 'rad', r.ptRadiancia, '/', r.radianciaEsperada, r.err || ''); console.log('erros', errs.slice(0, 5));
await b.close();

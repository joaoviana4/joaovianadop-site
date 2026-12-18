import { chromium } from 'playwright';
const b = await chromium.launch({ args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--ignore-gpu-blocklist'] });
const pg = await b.newPage(); const errs = []; pg.on('pageerror', (e) => errs.push(String(e))); pg.on('console', (c) => { if (c.type() === 'error') errs.push(c.text()); });
await pg.goto('http://localhost:4176/_src/portal/test/pt/check.html');
await pg.waitForFunction(() => document.title === 'done', null, { timeout: 300000 });
console.log(JSON.stringify(await pg.evaluate(() => window.__out), null, 1)); console.log('erros', errs.slice(0, 5));
await b.close();

// Teste: o contador de visitas do site (/sv.js) no portfólio local — páginas (rotas #/), título do projeto, origem (Instagram),
// tempo, play e % visto num YouTube falso (o leitor responde ao "listening" como o verdadeiro), Show me more, contacto enviado,
// Instagram, e o browser do dono (?sv=off) não manda nada. Os pedidos ao Supabase são intercetados (nada sai daqui).
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const SITE = 'http://localhost:4176/', SHOTS = process.env.SHOTS || '/tmp';
const ok = (c, m) => { console.log((c ? '✓ ' : '✗ ') + m); if (!c) process.exitCode = 1; };
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 1280, height: 860 } });
const calls = [], errs = [];
let n = 0;
await ctx.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.fulfill({ status: 200, body: '' }));
await ctx.route(/cwdjpcebyhwcdwwwazev\.supabase\.co\/rest\/v1\/rpc\//, async (r) => {
  const q = r.request();
  if (q.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': 'POST' } });
  const fn = q.url().split('/rpc/')[1]; const body = JSON.parse(q.postData() || '{}'); const h = q.headers();
  let from = null; try { from = q.frame().page(); } catch { /* sem página */ }
  calls.push({ fn, p: body.p, apikey: !!h.apikey, profile: h['content-profile'], from });
  const res = fn === 'site_hit' ? { visit: 'v0000000-0000-4000-8000-000000000001', view: `w0000000-0000-4000-8000-${String(++n).padStart(12, '0')}` } : null;
  return r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(res) });
});
// leitor do YouTube a fingir: depois do "listening", manda o tempo como o verdadeiro (20 s de vídeo, a andar 10× mais depressa)
const FAKE = `<!doctype html><body style="background:#000"><script>
  let on = false, t = 0; const dur = 20;
  addEventListener('message', (e) => { try { if (JSON.parse(e.data).event === 'listening') on = true; } catch {} });
  setInterval(() => { if (!on) return; parent.postMessage(JSON.stringify({ event: 'infoDelivery', info: { currentTime: t, duration: dur, playerState: t >= dur ? 0 : 1 } }), '*'); if (t < dur) t = Math.min(dur, t + 0.5); }, 50);
</script></body>`;
await ctx.route(/youtube-nocookie\.com\/embed\//, (r) => r.fulfill({ status: 200, contentType: 'text/html', body: FAKE }));
await ctx.route(/formsubmit\.co/, (r) => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '{"success":"true"}' }));
await ctx.route(/instagram\.com/, (r) => r.fulfill({ status: 200, contentType: 'text/html', body: '<p>ig</p>' }));
await ctx.addInitScript(() => { window.__svForce = true; });
const pg = await ctx.newPage();
pg.on('pageerror', (e) => errs.push(String(e))); pg.on('console', (c) => { if (c.type() === 'error' && !/Failed to load resource|ERR_/.test(c.text())) errs.push(c.text()); });
const of = (fn, f = () => true) => calls.filter((c) => c.fn === fn && f(c.p));
const until = async (f, ms = 8000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (f()) return true; await pg.waitForTimeout(150); } return false; };

await pg.goto(SITE, { referer: 'https://l.instagram.com/' });
await until(() => of('site_hit').length);
const h0 = of('site_hit')[0]?.p || {};
ok(h0.path === '/' && h0.title === 'Início', `entrada: ${h0.path} "${h0.title}"`);
ok(h0.src === 'Instagram' && h0.ref === 'l.instagram.com', `origem: ${h0.src} (${h0.ref})`);
ok(h0.device === 'desktop' && h0.browser && h0.os && h0.tz && h0.lang && +h0.sw > 0, `aparelho: ${h0.device}, ${h0.browser}, ${h0.os}, ${h0.tz}, ${h0.lang}, ${h0.sw}`);
ok(!('visit' in h0), 'primeira página sem visita (o servidor cria-a)');
ok(calls[0].apikey && calls[0].profile === 'studio', 'pedido com a chave pública e o esquema studio');
const cookies = await ctx.cookies(); const ls = await pg.evaluate(() => Object.keys(localStorage));
ok(!cookies.length && !ls.some((k) => /^jv|sv/.test(k)), `sem cookies nem nada guardado no browser (${cookies.length} cookies; localStorage: ${ls.join(', ') || 'vazio'})`);

// um projeto com vídeo
await pg.evaluate(() => { location.hash = '#/work/energias'; });
await until(() => of('site_hit').length >= 2);
const h1 = of('site_hit')[1]?.p || {};
ok(h1.path === '/work/energias' && /^Energias — ATJ$/.test(h1.title) && h1.visit, `projeto: ${h1.path} "${h1.title}" (mesma visita: ${!!h1.visit})`);
ok(!h1.src && !h1.device, 'as páginas seguintes não repetem a origem nem o aparelho');
await pg.waitForTimeout(8000);
const pg1 = of('site_ping', (p) => p.view === 'w0000000-0000-4000-8000-000000000002').pop()?.p;
ok(pg1 && +pg1.dur >= 5 && pg1.view, `tempo na página: ${pg1 && pg1.dur} s, scroll ${pg1 && pg1.scroll}%`);
await pg.locator('#project button[data-yt]').scrollIntoViewIfNeeded();
await pg.click('#project button[data-yt]');
await until(() => of('site_event', (p) => p.kind === 'play').length);
ok(of('site_event', (p) => p.kind === 'play' && p.target === 'energias').length === 1, 'play no vídeo do Energias');
const src = await pg.locator('#project iframe').getAttribute('src');
ok(/enablejsapi=1/.test(src) && /origin=http/.test(src), 'o vídeo abre com a API do YouTube ligada (para saber quanto foi visto)');
await until(() => of('site_event', (p) => p.kind === 'watch' && +p.val >= 90).length, 9000);
const ws = of('site_event', (p) => p.kind === 'watch').map((c) => +c.p.val);
ok(ws.length >= 3 && ws.some((v) => v >= 90) && ws.every((v, i) => !i || v >= ws[i - 1]), `% visto: ${ws.join(' → ')}`);
await pg.screenshot({ path: `${SHOTS}/site-video.png` });

// Show me more (num projeto com mais), Instagram, contacto enviado
await pg.evaluate(() => { location.hash = '#/work/cartas-na-mesa'; }); await pg.waitForTimeout(800);
await pg.click('#project .more-btn[data-more]'); await pg.waitForTimeout(400);
await pg.click('#project .more-btn[data-more]'); await pg.waitForTimeout(300);   // fechar não conta outra vez
ok(of('site_event', (p) => p.kind === 'more').length === 1 && of('site_event', (p) => p.kind === 'more')[0].p.target === 'cartas-na-mesa', 'Show me more no Cartas na Mesa (uma vez)');
const last = of('site_hit').pop().p;
ok(last.path === '/work/cartas-na-mesa' && /^Cartas na Mesa — Van Zee$/.test(last.title), `título com artista: "${last.title}"`);
const before = of('site_ping').length;
await pg.evaluate(() => { location.hash = '#/about'; }); await pg.waitForTimeout(800);
ok(of('site_ping').length > before, 'ao mudar de página, a anterior fecha com o tempo final');
const [ig] = await Promise.all([ctx.waitForEvent('page'), pg.click('a[href*="instagram.com"]')]); await ig.close();
await until(() => of('site_event', (p) => p.kind === 'instagram').length);
ok(of('site_event', (p) => p.kind === 'instagram').length === 1, 'foi ao Instagram');
await pg.fill('#cform input[name=name]', 'Pessoa Teste'); await pg.fill('#cform input[name=email]', 'teste@exemplo.pt'); await pg.fill('#cform textarea[name=message]', 'Olá, mensagem de teste.');
await pg.click('#cform button'); await until(() => of('site_event', (p) => p.kind === 'sent').length);
const sent = of('site_event', (p) => p.kind === 'sent');
ok(sent.length === 1 && !JSON.stringify(sent[0].p).includes('teste@exemplo.pt') && !JSON.stringify(calls.map((c) => c.p)).includes('mensagem de teste'), 'mensagem enviada conta, sem o conteúdo nem o email');
ok(!errs.length, `sem erros na página: ${errs.slice(0, 3).join(' | ')}`);

// o browser do dono: ?sv=off marca-o e não sai nenhum pedido (nem depois, sem o ?sv=off)
await pg.close();
await ctx.addInitScript(() => { window.__svForce = false; });
const pg2 = await ctx.newPage(); await pg2.goto(SITE + '?sv=off'); await pg2.waitForTimeout(1200);
await pg2.goto(SITE + '#/work/energias'); await pg2.waitForTimeout(1200);
const d2 = await pg2.evaluate(() => ({ off: window.__sv.off, log: window.__sv.log.length, mark: localStorage.getItem('jv-owner') }));
ok(!calls.some((c) => c.from === pg2) && d2.off === 'owner' && d2.mark === '1' && d2.log >= 1, `dono: nada enviado (off=${d2.off}, registos só locais: ${d2.log})`);
await pg2.goto(SITE + '?sv=on'); await pg2.waitForTimeout(500);
ok(await pg2.evaluate(() => localStorage.getItem('jv-owner')) === null, '?sv=on volta a contar');
// Nazaré
const pg3 = await ctx.newPage(); await pg3.evaluate(() => { localStorage.removeItem('jv-owner'); }).catch(() => {});
await ctx.addInitScript(() => { window.__svForce = true; });
const pg4 = await ctx.newPage(); await pg4.goto(SITE + 'nazare/'); await pg4.waitForTimeout(1200);
const hz = of('site_hit').pop().p;
ok(hz.path === '/nazare/' && hz.title === 'Nazaré', `Nazaré: ${hz.path} "${hz.title}"`);
await b.close();

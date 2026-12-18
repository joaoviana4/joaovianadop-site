// Teste: página "Visitas ao site" do Studio (só para o admin) — números, gráfico por dia com o rato por cima, listas,
// últimas visitas, mudar o período e "contar este browser". Dados inventados.
import { launch, UID } from './mock.mjs';
const B = 'http://localhost:4176/studio/', SHOTS = process.env.SHOTS || '/tmp';
const now = new Date().toISOString();
const ok = (c, m) => { console.log((c ? '✓ ' : '✗ ') + m); if (!c) process.exitCode = 1; };
const day = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return d.toISOString().slice(0, 10); };
const series = Array.from({ length: 30 }, (_, i) => { const v = [3, 5, 2, 0, 8, 12, 4][i % 7] + (i > 24 ? 6 : 0); return [day(29 - i), v, Math.max(0, v - 1), v * 2]; });
const stats = {
  from: day(29), to: day(0), gran: 'day', first: day(40),
  tot: { visits: 214, people: 180, views: 512, dur: 95, bounce: 38, sent: 3, plays: 41 },
  prev: { visits: 160, people: 150, views: 400, dur: 110, bounce: 40, sent: 1, plays: 30 },
  series,
  pages: [['/', 'Início', 200, 12, 60, 190], ['/work/projeto-a', 'Projeto A — Artista Um', 88, 74, 85, 80], ['/about', 'Sobre e contacto', 40, 50, 100, 38], ['/work/projeto-b', 'Projeto B', 30, 40, 70, 29]],
  dims: { src: [['Instagram', 120], ['Direto', 60], ['Google', 30], ['ChatGPT', 4]], ref: [['l.instagram.com', 100], ['google.com', 30]], country: [['PT', 150], ['BR', 30], ['GB', 12], ['US', 9]],
    device: [['mobile', 150], ['desktop', 60], ['tablet', 4]], browser: [['Instagram', 90], ['Safari', 60], ['Chrome', 50]], os: [['iOS', 140], ['Android', 20], ['macOS', 30]], lang: [['pt', 170], ['en', 40]], entry: [['/', 180], ['/work/projeto-a', 30]] },
  videos: [['projeto-a', 'Projeto A — Artista Um', 30, 62, 8, 25], ['projeto-b', 'Projeto B', 11, 40, 1, 9]],
  acts: [['more', 'projeto-a', 20], ['contact', 'projeto-a', 6], ['sent', '', 3], ['instagram', '', 12], ['still', 'projeto-a', 25]],
  recent: [
    { at: now, cc: 'PT', dev: 'mobile', br: 'Instagram', os: 'iOS', src: 'Instagram', ref: 'l.instagram.com', camp: null, lang: 'pt-PT', tz: 'Europe/Lisbon', pages: 3, dur: 185,
      p: [['/', 'Início', 10], ['/work/projeto-a', 'Projeto A — Artista Um', 150], ['/about', 'Sobre e contacto', 25]], e: [['play', 'projeto-a', null], ['watch', 'projeto-a', 80], ['sent', '', null]] },
    { at: new Date(Date.now() - 86400e3).toISOString(), cc: 'BR', dev: 'desktop', br: 'Chrome', os: 'Windows', src: null, ref: null, camp: null, lang: 'pt-BR', tz: 'America/Sao_Paulo', pages: 1, dur: 8, p: [['/', 'Início', 8]], e: [] },
  ],
};
const calls = [];
const db = {
  profiles: [{ id: UID, display_name: 'Ana Teste', role: 'admin', color: '#1E2AD4', prefs: {} }],
  projects: [], project_members: [], tasks: [], tool_folders: [], push_subscriptions: [], calendar_feeds: [], project_pins: [],
};
const rpc = { site_stats: (a) => { calls.push(a); return { ...stats, from: a.p_from, to: a.p_to }; }, can_create_projects: () => true };
const { b, page, errs } = await launch(db, { rpc });
const pg = await page(B + '#/'); await pg.waitForTimeout(2500);
ok(await pg.locator('a.side-link[href="#/site"]').isVisible(), 'no início: "Visitas ao site" (admin)');
const owner = await pg.evaluate(() => localStorage.getItem('jv-owner'));
ok(owner === '1', 'entrar no Studio marca este browser para não contar no site');
await pg.click('a.side-link[href="#/site"]'); await pg.waitForSelector('.ss-kpis', { timeout: 10000 });
await pg.waitForTimeout(500);
const k = (await pg.locator('.ss-kpis').innerText()).replace(/\s+/g, ' ');
ok(/Visitas 214/.test(k) && /Pessoas 180/.test(k) && /Páginas vistas 512/.test(k) && /Tempo por visita 1 min 35 s/.test(k) && /Mensagens 3/.test(k), `números: ${k}`);
ok(/\+34%/.test(k), 'comparação com o período anterior (+34% visitas)');
ok(calls.length === 1 && calls[0].p_to > calls[0].p_from, `pedido de 30 dias: ${calls[0]?.p_from} → ${calls[0]?.p_to}`);
const cols = await pg.locator('.ss-col').count();
ok(cols === series.filter((r) => r[1] > 0).length, `colunas por dia: ${cols}`);
const bw = await pg.locator('.ss-col').first().evaluate((e) => e.getBBox().width);
ok(bw <= 24.5, `colunas finas (${bw.toFixed(1)} px ≤ 24)`);
const hit = pg.locator('.ss-hit').nth(29); const bb = await hit.boundingBox();
await pg.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2); await pg.waitForTimeout(200);
const tip = await pg.locator('.ss-chart .mks-tip').innerText();
ok(/visitas/.test(tip) && /pessoas/.test(tip) && /páginas vistas/.test(tip), `rato por cima: ${tip.replace(/\n/g, ' | ')}`);
const body = await pg.locator('[data-body]').innerText();
ok(/Projeto A — Artista Um/.test(body) && /1 min 14 s em média · 85% da página/.test(body), 'páginas mais vistas com tempo e scroll');
ok(/Instagram/.test(body) && /Direto/.test(body) && /Portugal/.test(body) && /Brasil/.test(body), 'origens e países (nomes em português)');
ok(/Telemóvel/.test(body) && /Computador/.test(body), 'aparelhos');
ok(/viram em média 62% · 8 até ao fim/.test(body), 'vídeos: % médio visto');
ok(/Abriram "Show me more"/.test(body) && /Enviaram mensagem/.test(body), 'o que fizeram');
const rec = await pg.locator('.ss-vlist .ss-v').first().innerText();
ok(/hoje/.test(rec) && /Portugal/.test(rec) && /vindo de Instagram/.test(rec) && /Viu Projeto A — Artista Um 80%/.test(rec) && /Mensagem enviada/.test(rec) && !/Play/.test(rec), `última visita: ${rec.replace(/\n/g, ' | ')}`);
ok(/ontem/.test(await pg.locator('.ss-vlist .ss-v').nth(1).innerText()), 'visita de ontem');
await pg.screenshot({ path: `${SHOTS}/site-visitas.png`, fullPage: true });
// período
await pg.click('[data-days="7"]'); await pg.waitForTimeout(600);
const d7 = calls[calls.length - 1]; const span = (new Date(d7.p_to) - new Date(d7.p_from)) / 86400e3;
ok(span === 6, `7 dias: ${d7.p_from} → ${d7.p_to}`);
// contar este browser
const cb = pg.locator('[data-owner]');
ok(!(await cb.isChecked()), 'o interruptor mostra que este browser não conta');
await cb.check(); await pg.waitForTimeout(200);
ok(await pg.evaluate(() => localStorage.getItem('jv-owner') === null && localStorage.getItem('jv-owner-choice') === '1'), 'ligado: este browser volta a contar (e fica a escolha)');
// tema escuro
await pg.evaluate(() => { document.documentElement.dataset.theme = 'dark'; }); await pg.waitForTimeout(300);
await pg.screenshot({ path: `${SHOTS}/site-visitas-escuro.png` });
ok(!errs.length, `sem erros: ${errs.slice(0, 3).join(' | ')}`);
// um convidado não vê o link nem a página
db.profiles[0].role = 'guest';
const pg2 = await page(B + '#/site'); await pg2.waitForTimeout(2500);
ok(!(await pg2.locator('.ss-kpis').count()) && !(await pg2.locator('a.side-link[href="#/site"]').count()), 'convidado: sem página nem link');
await b.close();

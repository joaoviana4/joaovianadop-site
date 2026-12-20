// Banner do início: a colagem animada das fotos de um projeto (studio.project_reels) — escolher no "Personalizar",
// ver a animar, quem edita o projeto escolhe as fotos, tirar, voltar a abrir. Dados inventados; as imagens são as
// fotografias públicas da página /nazare do site.
import { launch, UID } from './mock.mjs';
import path from 'node:path';

const B = 'http://localhost:4176/studio/';
const SHOTS = process.env.SHOTS || '/tmp';
const P = 'f0000000-0000-4000-8000-0000000000c1', BD = 'b0000000-0000-4000-8000-0000000000c1';
const now = new Date().toISOString();
const NZ = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../../../nazare/img');
const fotos = ['001', '016', '021', '039', '044', '092', '095', '109', '131', '156', '203', '226'];
const files = {}, items = [];
fotos.forEach((f, i) => {
  const key = `${P}/board/foto-${f}.jpg`; files[key] = `${NZ}/${f}.jpg`;
  items.push({ id: `c0000000-0000-4000-8000-0000000000${String(10 + i)}`, project_id: P, board_id: BD, kind: 'image', x: (i % 4) * 400, y: Math.floor(i / 4) * 300, w: 380, h: 260,
    data: { path: key, thumb: key, w: f === '044' ? 1072 : 1600, h: f === '044' ? 1600 : 1072 } });
});
const proj = { id: P, community_id: null, name: 'Curta do mar', client: '', kind: 'curta', status: 'active', stage: 'pre', is_central: false, cover_path: null, accent: null,
  created_by: UID, created_at: now, updated_at: now, deleted_at: null, lead_ids: [], departments: [], layouts: {}, modules: { list: [], removed: [] } };
const db = {
  profiles: [{ id: UID, display_name: 'Pessoa de Teste', role: 'admin', color: '#1E2AD4', prefs: {} }],
  projects: [proj], project_members: [], tasks: [], push_subscriptions: [], calendar_feeds: [],
  boards: [{ id: BD, project_id: P, title: 'Fotografia de rua', kind: 'board', position: 1, parent_id: null, data: {}, created_at: now, updated_at: now }],
  board_items: items,
  project_reels: [{ project_id: P, photos: items.slice(0, 8).map((x) => ({ path: x.data.path, thumb: x.data.thumb, w: x.data.w, h: x.data.h })), projects: { name: 'Curta do mar' } }],
};
const log = [];
const { b, page, errs } = await launch(db, { rpc: { can_edit_project: () => true, can_create_projects: () => true }, log, files });
const ok = (c, m) => console.log(`${c ? '✓' : '✗'} ${m}`);
const pg = await page(B);
await pg.setViewportSize({ width: 1440, height: 900 });
await pg.waitForTimeout(3500);

// escolher a colagem no "Personalizar"
await pg.hover('.hero'); await pg.click('[data-hero-edit]');
await pg.waitForSelector('.hp-reel', { timeout: 5000 });
ok(await pg.locator('.hp-reel').count() === 1, 'o painel mostra a colagem do projeto');
ok((await pg.locator('.hp-reel strong').innerText()) === 'Curta do mar', 'com o nome do projeto');
await pg.click('.hp-reel');
await pg.waitForSelector('.hero canvas.hero-reel', { timeout: 5000 });
ok(await pg.locator('.hero.hero-reel-on.hero-on-dark').count() === 1, 'o banner fica com a colagem e o texto claro');
ok(await pg.locator('[data-reelpick]').count() === 1, 'quem edita o projeto vê "Escolher as fotos"');
await pg.click('[data-ok]');
await pg.waitForTimeout(3500);
const prefs = () => db.profiles[0].prefs?.hero || {};
ok(prefs().reel === P, 'fica guardado no perfil (prefs.hero.reel)');
const a = await pg.locator('.hero').screenshot({ path: `${SHOTS}/colagem-1.png` });
await pg.waitForTimeout(600);
const a2 = await pg.locator('.hero').screenshot({ path: `${SHOTS}/colagem-2.png` });
ok(!a.equals(a2), 'está a animar (dois momentos diferentes)');
const cvs = await pg.evaluate(() => { const c = document.querySelector('.hero canvas.hero-reel'); const h = document.querySelector('.hero'); return { cw: c.width, ch: c.height, hw: h.clientWidth, hh: h.clientHeight, title: getComputedStyle(document.querySelector('.hero-h')).color }; });
ok(cvs.cw >= cvs.hw && cvs.ch >= cvs.hh, `o canvas ocupa o banner todo (${cvs.cw}×${cvs.ch} para ${cvs.hw}×${cvs.hh})`);
ok(cvs.title === 'rgb(255, 255, 255)', 'título em branco');
// nunca uma foto sozinha a ocupar o banner: sempre duas ou mais, também quando a colagem muda de forma
let minP = 9, maxP = 0;
for (let i = 0; i < 90; i++) { const n = await pg.evaluate(() => document.querySelector('.hero')._reel?.panels ?? 0); minP = Math.min(minP, n); maxP = Math.max(maxP, n); await pg.waitForTimeout(250); }
ok(minP >= 2, `sempre pelo menos duas fotos durante 22 s (entre ${minP} e ${maxP})`);

// escolher as fotos (quem edita o projeto)
await pg.hover('.hero'); await pg.click('[data-hero-edit]');
await pg.waitForSelector('[data-reelpick]', { timeout: 5000 });
await pg.click('[data-reelpick]');
await pg.waitForSelector('.modal .cs-pick', { timeout: 5000 });
ok(await pg.locator('.modal .cs-pi').count() === 12, 'aparecem as 12 fotos dos boards do projeto');
ok(await pg.locator('.modal .cs-pi input:checked').count() === 8, 'com as 8 da colagem já marcadas');
await pg.locator('.modal [data-all]').check();
ok((await pg.locator('.modal [data-count]').innerText()).startsWith('12 fotos'), 'marcar o board inteiro conta 12');
await pg.screenshot({ path: `${SHOTS}/colagem-fotos.png` });
await pg.click('.modal [data-ok]');
await pg.waitForTimeout(1200);
ok(db.project_reels[0].photos.length === 12, 'a colagem fica com as 12 fotos');
ok(await pg.locator('.hero canvas.hero-reel').count() === 1, 'a colagem recomeça com as fotos novas (um só canvas)');

// voltar a abrir a página: a colagem aparece logo
const pg2 = await page(B); await pg2.setViewportSize({ width: 1100, height: 800 }); await pg2.waitForTimeout(4500);
ok(await pg2.locator('.hero canvas.hero-reel').count() === 1, 'ao abrir o Studio outra vez, a colagem está lá');
await pg2.locator('.hero').screenshot({ path: `${SHOTS}/colagem-reabrir.png` });
// no telemóvel: duas fotos lado a lado
await pg2.setViewportSize({ width: 390, height: 844 }); await pg2.waitForTimeout(1500);
await pg2.locator('.hero').screenshot({ path: `${SHOTS}/colagem-telemovel.png` });
ok(await pg2.locator('.hero canvas.hero-reel').count() === 1 && await pg2.evaluate(() => document.querySelector('.hero')._reel?.panels) === 2, 'no telemóvel também, com duas fotos lado a lado');
await pg2.close();

// tirar a colagem
await pg.hover('.hero'); await pg.click('[data-hero-edit]');
await pg.waitForSelector('[data-noreel]', { timeout: 5000 });
await pg.click('[data-noreel]');
await pg.waitForTimeout(400);
ok(await pg.locator('.hero canvas.hero-reel').count() === 0 && await pg.locator('.hero.hero-reel-on').count() === 0, '"Tirar a colagem" volta ao banner normal');
await pg.click('[data-ok]'); await pg.waitForTimeout(900);
ok(!prefs().reel, 'e fica guardado');

// quem não edita o projeto não vê "Escolher as fotos"
const { b: b2, page: page2 } = await launch(JSON.parse(JSON.stringify({ ...db, profiles: [{ ...db.profiles[0], prefs: { hero: { reel: P } } }] })), { rpc: { can_edit_project: () => false, can_create_projects: () => true }, files });
const pg3 = await page2(B); await pg3.setViewportSize({ width: 1440, height: 900 }); await pg3.waitForTimeout(3500);
await pg3.hover('.hero'); await pg3.click('[data-hero-edit]'); await pg3.waitForSelector('.hp-reel', { timeout: 5000 }); await pg3.waitForTimeout(500);
ok(await pg3.locator('[data-reelpick]').count() === 0 && await pg3.locator('[data-noreel]').count() === 1, 'quem só vê o projeto pode pôr e tirar, mas não muda as fotos');
await b2.close();

ok(errs.length === 0, 'sem erros na página' + (errs.length ? ': ' + JSON.stringify(errs.slice(0, 3)) : ''));
await b.close();

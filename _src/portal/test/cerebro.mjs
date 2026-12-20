// Cérebro (joaovianadop.com/cerebro/): mapa, pesquisa, painel da conversa, fichas e importação de um export inventado.
// Antes: `sh _src/portal/build-cerebro.sh` e `python3 -m http.server 4176` na raiz. Correr: node _src/portal/test/cerebro.mjs
// Opcional: CEREBRO_ZIPS="a.zip,b.zip" para importar ZIPs verdadeiros no mock (só neste browser de teste; nada sai daqui).
import { launch } from './mock.mjs';
import { zipSync, strToU8 } from '../node_modules/fflate/esm/index.mjs';
import { writeFileSync, mkdirSync } from 'node:fs';

const B = 'http://localhost:4176/cerebro/';
const OUT = process.env.OUT || '/tmp/cerebro-test'; mkdirSync(OUT, { recursive: true });
const PROJ = ['Curta da Praia', 'Videoclipe Azul', 'Documentário do Moinho', 'Loja de Lentes', null];
const WORDS = ['luz', 'câmara', 'orçamento', 'guião', 'cartaz', 'montagem', 'cor', 'som', 'elenco', 'décor'];
const uuid = (i) => `c0000000-0000-4000-8000-${String(i).padStart(12, '0')}`;
const conversas = [], mensagens = [];
for (let i = 0; i < 140; i++) {
  const w = WORDS[i % WORDS.length]; const p = PROJ[i % PROJ.length];
  const d = new Date(Date.UTC(2026, 7, 1) + i * 86400000 * 0.9).toISOString();
  conversas.push({ id: uuid(i), origem: 'claude.ai', titulo: `${w[0].toUpperCase() + w.slice(1)} para ${p || 'uma ideia solta'}`, resumo: `Conversa sobre ${w} ${p ? `no projeto ${p}` : ''}. **Decisão:** testar outra vez.`, projeto: p, projeto_claude: null, etiquetas: [w, i % 2 ? 'ideias' : 'produção'], criada_em: d, atualizada_em: i >= 138 ? new Date().toISOString() : d, n_mensagens: 2 + (i % 9), n_carateres: 500, importada_em: d });
  mensagens.push({ id: crypto.randomUUID(), conversa_id: uuid(i), ordem: 0, autor: 'eu', texto: `Preciso de ajuda com ${w}. Quem foi ao mar perdeu o lugar, mas a maré volta.`, anexos: [], criada_em: d });
  mensagens.push({ id: crypto.randomUUID(), conversa_id: uuid(i), ordem: 1, autor: 'claude', texto: `Claro. Sobre ${w}: ${'texto comprido de exemplo. '.repeat(i % 3 ? 4 : 160)}`, anexos: [], criada_em: d });
}
// duas conversas antigas continuadas hoje: só estas 6 mensagens contam como de hoje nas estatísticas
for (const i of [138, 139]) for (let k = 0; k < 3; k++) mensagens.push({ id: crypto.randomUUID(), conversa_id: uuid(i), ordem: 2 + k, autor: k % 2 ? 'claude' : 'eu', texto: `Continuação ${k}.`, anexos: [], criada_em: new Date().toISOString() });
const db = {
  profiles: [{ id: '11111111-1111-4111-8111-111111111111', display_name: 'Pessoa de Teste', role: 'admin', color: '#1E2AD4', prefs: {} }],
  cerebro_conversas: conversas, cerebro_mensagens: mensagens,
  cerebro_fichas: [{ id: crypto.randomUUID(), tipo: 'estilo', titulo: 'Como escrevo', conteudo: 'Frases curtas. Trato por tu.', etiquetas: [], atualizada_em: new Date().toISOString() }],
};
const nrm = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const rpc = {
  cerebro_e_dono: () => true, can_create_projects: () => false,
  cerebro_mensagens_por_dia: (_, d) => {
    const day = (iso) => { const x = new Date(iso); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`; };
    const m = new Map(); d.cerebro_mensagens.forEach((x) => { const k = `${x.conversa_id}|${day(x.criada_em)}`; m.set(k, (m.get(k) || 0) + 1); });
    return [...m.entries()].map(([k, n]) => { const [conversa_id, dia] = k.split('|'); return { conversa_id, dia, n }; });
  },
  cerebro_pesquisar: ({ q }, d) => {
    const ws = nrm(q).replace(/"/g, ' ').split(/\s+/).filter(Boolean);
    return d.cerebro_conversas.flatMap((c) => { const m = d.cerebro_mensagens.find((x) => x.conversa_id === c.id && ws.every((w) => nrm(x.texto).includes(w))); return m ? [{ conversa_id: c.id, titulo: c.titulo, projeto: c.projeto, criada_em: c.criada_em, resumo: c.resumo, relevancia: 1, trecho: m.texto.replace(new RegExp(ws[0], 'i'), (x) => `«${x}»`), n_mensagens: c.n_mensagens }] : []; });
  },
};

const { b, ctx, page, errs } = await launch(db, { rpc });
// a sessão do Cérebro é à parte da do Studio (outra chave no browser)
await ctx.addInitScript(() => { try { localStorage.setItem('cerebro-auth', localStorage.getItem('portal-studio-auth')); } catch {} });
const pg = await page(B); await pg.waitForTimeout(2500);
console.log('pontos (conversas):', await pg.evaluate(() => document.querySelector('[data-count]')?.textContent));
await pg.screenshot({ path: `${OUT}/1-cerebro.png` });

await pg.fill('[data-q]', 'maré'); await pg.waitForTimeout(900);
console.log('pesquisa "maré" → resultados:', await pg.locator('.cb-res').count(), '· contador', await pg.textContent('[data-n]'));
await pg.fill('[data-q]', 'cartaz'); await pg.waitForTimeout(900);
console.log('pesquisa "cartaz" → resultados:', await pg.locator('.cb-res').count());
await pg.screenshot({ path: `${OUT}/2-pesquisa.png` });

await pg.locator('.cb-res').first().click(); await pg.waitForTimeout(500);
await pg.click('[data-read]'); await pg.waitForTimeout(700);
console.log('painel: mensagens', await pg.locator('.cb-msgx').count(), '· marcados', await pg.locator('.cb-panel mark').count());
await pg.screenshot({ path: `${OUT}/3-conversa.png` });
await pg.fill('[data-proj]', 'Videoclipe Azul'); await pg.press('[data-proj]', 'Enter'); await pg.locator('[data-proj]').blur(); await pg.waitForTimeout(600);

await pg.click('[data-close]'); await pg.fill('[data-q]', ''); await pg.waitForTimeout(300);
await pg.click('.cb-chip >> nth=1'); await pg.waitForTimeout(500);
console.log('filtro por projeto → resultados:', await pg.locator('.cb-res').count());
await pg.click('.cb-chip >> nth=1');

await pg.click('[data-fichas]'); await pg.waitForTimeout(400);
await pg.click('[data-f]'); await pg.waitForTimeout(400);
await pg.fill('[data-conteudo]', 'Frases curtas. Trato por tu. Sem travessões.'); await pg.click('[data-save]'); await pg.waitForTimeout(400);
console.log('ficha guardada:', db.cerebro_fichas[0].conteudo);

await pg.click('[data-stats]'); await pg.waitForTimeout(400);
console.log('estatísticas: hoje', (await pg.textContent('.cb-big'))?.replace(/\s+/g, ' '), '(têm de ser 6) · conversas de hoje', await pg.locator('[data-hoje] .cb-res').count(), '· temas de hoje', (await pg.locator('[data-hoje]').evaluate((e) => [...e.previousElementSibling.querySelectorAll('.cb-tema')].map((t) => t.textContent.trim()).join(' | '))), '· meses', await pg.locator('[data-m]').count());
await pg.screenshot({ path: `${OUT}/cerebro-estatisticas.png` });
await pg.click('[data-m] >> nth=0'); await pg.waitForTimeout(300);
console.log('mês aberto:', await pg.textContent('[data-m] >> nth=0 >> .cb-mo-l'), (await pg.textContent('[data-m] >> nth=0 >> .cb-mo-n')).trim(), '→ conversas', await pg.locator('.cb-mo-list .cb-res').count(), '· 1.ª:', (await pg.textContent('.cb-mo-list .cb-res >> nth=0 >> .cb-res-m')).trim());
await pg.click('[data-close]'); await pg.waitForTimeout(200);

// importar: um export inventado (conversas, projeto com documento, memórias)
const zipPath = `${OUT}/export-teste.zip`;
const conv = [{ uuid: 'e0000000-0000-4000-8000-000000000001', name: 'Conversa importada', summary: 'Resumo do claude.ai', created_at: '2026-12-01T10:00:00Z', updated_at: '2026-12-01T11:00:00Z', chat_messages: [
  { uuid: 'm1', parent_message_uuid: '00000000-0000-4000-8000-000000000000', sender: 'human', created_at: '2026-12-01T10:00:00Z', content: [{ type: 'text', text: 'Corrige esta mensagem' }], attachments: [{ file_name: 'colado.txt', extracted_content: 'Olá, tudo bem?' }], files: [] },
  { uuid: 'm2', parent_message_uuid: 'm1', sender: 'assistant', created_at: '2026-12-01T10:00:05Z', content: [{ type: 'thinking', thinking: 'x' }, { type: 'tool_use', name: 'y' }, { type: 'text', text: 'Versão antiga' }], attachments: [], files: [] },
  { uuid: 'm3', parent_message_uuid: 'm1', sender: 'assistant', created_at: '2026-12-01T10:01:00Z', content: [{ type: 'text', text: 'Olá! Tudo bem?' }], attachments: [], files: [] },
] }];
const zips = process.env.CEREBRO_ZIPS ? process.env.CEREBRO_ZIPS.split(',') : (writeFileSync(zipPath, zipSync({
  'conversations.json': strToU8(JSON.stringify(conv)),
  'projects/p1.json': strToU8(JSON.stringify({ uuid: 'p1', name: 'Projeto Inventado', description: 'Descrição', prompt_template: 'Fala em português', docs: [{ filename: 'notas.md', content: 'Notas do projeto' }] })),
  'memories/u.json': strToU8(JSON.stringify({ conversations_memory: 'Gosta de café.', project_memories: { p1: 'Está em pré-produção.' }, memory_files: [{ path: '/projects/p1/index.md', content: 'Índice' }] })),
})), [zipPath]);
await pg.click('[data-import]'); await pg.waitForTimeout(300);
await pg.setInputFiles('[data-file]', zips); await pg.waitForTimeout(process.env.CEREBRO_ZIPS ? 15000 : 1500);
console.log('plano:', (await pg.textContent('.cb-plan'))?.replace(/\s+/g, ' '));
await pg.click('[data-go]'); await pg.waitForFunction(() => /Pronto|Parou/.test(document.querySelector('[data-step]')?.textContent || ''), null, { timeout: 120000 });
console.log('importação:', await pg.textContent('[data-step]'));
const imp = db.cerebro_conversas.find((c) => c.id === conv[0].uuid);
if (!process.env.CEREBRO_ZIPS) {
  console.log('importada:', imp?.titulo, '· n_mensagens', imp?.n_mensagens, '· mensagens', JSON.stringify(db.cerebro_mensagens.filter((m) => m.conversa_id === conv[0].uuid).map((m) => [m.autor, m.texto])));
  console.log('fichas:', JSON.stringify(db.cerebro_fichas.map((f) => [f.tipo, f.titulo])));
}
await pg.screenshot({ path: `${OUT}/4-importar.png` });
await pg.click('[data-close]'); await pg.waitForTimeout(800);
await pg.screenshot({ path: `${OUT}/5-depois.png` });

const ph = await page(B); await ph.setViewportSize({ width: 390, height: 844 }); await ph.waitForTimeout(2000);
await ph.screenshot({ path: `${OUT}/6-telemovel.png` });
// sem sessão: o ecrã de entrada (noutro contexto, sem a sessão de teste)
const c2 = await b.newContext({ viewport: { width: 1280, height: 800 } }); const lg = await c2.newPage();
await lg.goto(B); await lg.waitForTimeout(1200);
console.log('sem sessão → formulário de entrada:', await lg.locator('[data-login] input').count(), 'campos');
await lg.screenshot({ path: `${OUT}/7-entrar.png` });
console.log('erros na página:', JSON.stringify(errs));
await b.close();

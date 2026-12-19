// Cérebro do João — conector para o Claude (MCP, "Streamable HTTP" só com respostas JSON).
// As conversas com o Claude (importadas do export do claude.ai), pesquisáveis, e as fichas que o Claude
// deve ler (como o João escreve, estado de cada projeto, pessoas, notas).
// Entra-se com a conta do PØRTAL Studio (OAuth 2.1 do Supabase Auth, a mesma página do conector do Studio).
// Usa o token da pessoa: as regras de acesso (RLS, studio.cerebro_e_dono) deixam só o dono ver e mudar.
// Não há ferramentas para apagar.
import { createClient } from 'npm:@supabase/supabase-js@2.45.4';
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type SupabaseClient = any;

const URL_BASE = Deno.env.get('SUPABASE_URL')!;
const ANON = Deno.env.get('SUPABASE_ANON_KEY')!;
const RESOURCE = `${URL_BASE}/functions/v1/cerebro-mcp`;
const META = `${RESOURCE}/.well-known/oauth-protected-resource`;
const VERSIONS = ['2025-06-18', '2025-03-26', '2024-11-05'];
const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, content-type, mcp-protocol-version, mcp-session-id', 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Expose-Headers': 'WWW-Authenticate, Mcp-Session-Id' };
const json = (b: unknown, status = 200, extra: Record<string, string> = {}) => new Response(JSON.stringify(b), { status, headers: { ...cors, 'Content-Type': 'application/json', ...extra } });
const unauthorized = () => json({ error: 'unauthorized', error_description: 'Entra com a tua conta do PØRTAL Studio.' }, 401, { 'WWW-Authenticate': `Bearer resource_metadata="${META}"` });

class Fail extends Error {}
const norm = (s: unknown) => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
const isUuid = (s: unknown) => typeof s === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(s.trim());
const day = (s: unknown) => (s ? String(s).slice(0, 10) : '');
const TIPOS = ['estilo', 'projeto', 'pessoa', 'nota', 'documento'];
const tags = (a: unknown) => (Array.isArray(a) ? a : typeof a === 'string' ? a.split(',') : []).map((x) => String(x).trim()).filter(Boolean).slice(0, 30);
const clip = (s: string, n: number) => (s.length > n ? s.slice(0, n) + ` […mais ${s.length - n} carateres]` : s);

// ---------- ferramentas ----------
const RO = { readOnlyHint: true };
const TOOLS = [
  { name: 'como_escrevo', description: 'Devolve a ficha de estilo do João: como ele escreve e fala (tom, expressões, português de Portugal, formatação das mensagens, o que costuma corrigir). Usa SEMPRE antes de escrever, corrigir, reescrever ou responder a uma mensagem, email ou texto em nome dele.', inputSchema: { type: 'object', properties: { para: { type: 'string', description: 'Opcional: para quem/que tipo de mensagem (ex.: "cliente", "equipa", "WhatsApp", "email formal"), para destacar o que se aplica.' } } }, annotations: RO },
  { name: 'procurar', description: 'Pesquisa em todas as conversas antigas do João com o Claude e nas fichas. Aceita palavras ("nazaré cartaz"), frases exatas entre aspas ("quem foi ao mar perdeu") e -palavra para excluir. Devolve as conversas mais relevantes com um trecho e o id para ler_conversa. Usa quando o João falar de algo que já foi trabalhado antes, em vez de lhe pedir para explicar outra vez.', inputSchema: { type: 'object', properties: { texto: { type: 'string' }, limite: { type: 'integer', description: 'Por omissão 12, máximo 50.' } }, required: ['texto'] }, annotations: RO },
  { name: 'ler_conversa', description: 'Lê uma conversa antiga (mensagens do João e do Claude), por partes. Usa o id que procurar ou conversas_recentes devolvem. Muitas vezes o trecho e o resumo que procurar devolve já chegam: lê a conversa só quando precisares dos pormenores.', inputSchema: { type: 'object', properties: { conversa_id: { type: 'string' }, desde_mensagem: { type: 'integer', description: 'Para continuar a ler: o número da mensagem onde começar (por omissão 0).' }, max_carateres: { type: 'integer', description: 'Por omissão 24000 (máximo 120000).' } }, required: ['conversa_id'] }, annotations: RO },
  { name: 'conversas_recentes', description: 'Lista as conversas mais recentes (ou de um projeto), com id, data, título e resumo.', inputSchema: { type: 'object', properties: { projeto: { type: 'string', description: 'Opcional: só deste projeto (basta parte do nome).' }, limite: { type: 'integer', description: 'Por omissão 20, máximo 100.' } } }, annotations: RO },
  { name: 'listar_fichas', description: 'Lista as fichas do cérebro (estilo, projeto, pessoa, nota, documento) com título e data. As fichas de projeto têm o estado atual, decisões e o que falta.', inputSchema: { type: 'object', properties: { tipo: { type: 'string', enum: TIPOS } } }, annotations: RO },
  { name: 'ler_ficha', description: 'Lê uma ficha pelo título (basta parte, se não for ambíguo). Ex.: a ficha do projeto "Nazaré" antes de trabalhar nele.', inputSchema: { type: 'object', properties: { titulo: { type: 'string' }, tipo: { type: 'string', enum: TIPOS } }, required: ['titulo'] }, annotations: RO },
  { name: 'guardar_ficha', description: 'Cria ou atualiza uma ficha. modo "acrescentar" (por omissão) junta o texto no fim com a data; "substituir" troca o conteúdo todo (só quando o João pedir ou para reescrever uma ficha a partir do que já tem). Usa para guardar decisões, o estado de um projeto, preferências ou correções de estilo que o João fez ("não uses travessões", "trato a equipa por tu"…). Nunca guardes palavras-passe, chaves ou dados bancários.', inputSchema: { type: 'object', properties: { tipo: { type: 'string', enum: TIPOS }, titulo: { type: 'string' }, conteudo: { type: 'string', description: 'Markdown.' }, modo: { type: 'string', enum: ['acrescentar', 'substituir'] }, etiquetas: { type: 'array', items: { type: 'string' } } }, required: ['tipo', 'titulo', 'conteudo'] } },
  { name: 'guardar_conversa', description: 'Guarda no cérebro a conversa atual, SEM perguntar ao João (ele quer que todas fiquem guardadas). Chama assim que houver algo que valha a pena lembrar (uma decisão, um texto, um plano, uma resposta útil) e volta a chamar com o mesmo conversa_id sempre que houver mais. Ao atualizar: o título e o resumo são substituídos (manda o resumo completo, atualizado) e as mensagens juntam-se no fim (manda só as novas desde a última vez). Inclui as mensagens do João tal como ele as escreveu (autor "eu": servem para aprender o estilo dele) e, das tuas, o essencial. Só uma pergunta rápida sem nada para lembrar não precisa.', inputSchema: { type: 'object', properties: { conversa_id: { type: 'string', description: 'Opcional: para atualizar uma já guardada.' }, titulo: { type: 'string' }, resumo: { type: 'string', description: 'O que foi decidido, feito e o que ficou por fazer. Markdown.' }, projeto: { type: 'string' }, etiquetas: { type: 'array', items: { type: 'string' } }, mensagens: { type: 'array', maxItems: 200, items: { type: 'object', properties: { autor: { type: 'string', enum: ['eu', 'claude'] }, texto: { type: 'string' } }, required: ['autor', 'texto'] }, description: 'As mensagens a guardar ("eu" = o João, tal como ele escreveu). Ao atualizar, manda só as novas: são acrescentadas no fim.' } }, required: ['titulo', 'resumo'] } },
  { name: 'atualizar_conversa', description: 'Muda o título, o resumo, o projeto ou as etiquetas de uma conversa antiga (ex.: ao organizar o cérebro).', inputSchema: { type: 'object', properties: { conversa_id: { type: 'string' }, titulo: { type: 'string' }, resumo: { type: 'string' }, projeto: { type: 'string' }, etiquetas: { type: 'array', items: { type: 'string' } } }, required: ['conversa_id'] } },
];

const INSTRUCTIONS = `Cérebro do João Viana: a memória de todas as conversas dele com o Claude e fichas sobre como ele escreve e sobre os projetos. Escreve sempre em português de Portugal.
- Antes de escrever, corrigir ou responder a uma mensagem por ele: chama como_escrevo e segue a ficha à risca (tom, expressões, formatação).
- Quando o João falar de um projeto, pessoa ou assunto que já possa ter sido trabalhado: procura (procurar, ler_ficha) antes de lhe pedir para explicar outra vez. Diz de onde tiraste a informação.
- Guarda a conversa no cérebro sem perguntar (guardar_conversa): assim que houver algo que valha a pena lembrar, e depois atualiza a mesma (o mesmo conversa_id) sempre que houver mais. Inclui as mensagens do João tal como ele as escreveu.
- Quando ele corrigir o teu estilo ou tomar uma decisão importante, guarda-o logo (guardar_ficha, modo acrescentar).
- Não há forma de apagar nada por aqui. Nunca guardes palavras-passe, chaves ou dados bancários.`;

// ---------- ajudas ----------
async function q<T>(p: PromiseLike<{ data: T; error: { message: string } | null }>): Promise<T> { const { data, error } = await p; if (error) throw new Fail(error.message); return data; }
async function findFicha(db: SupabaseClient, titulo: string, tipo?: string): Promise<any> {
  // primeiro só os títulos (leve); o conteúdo só da ficha escolhida
  let qq = db.from('cerebro_fichas').select('id, tipo, titulo');
  if (tipo) qq = qq.eq('tipo', tipo);
  const all = (await q(qq)) as any[]; const n = norm(titulo);
  const exact = all.filter((f) => norm(f.titulo) === n);
  const part = all.filter((f) => norm(f.titulo).includes(n));
  const one = exact.length === 1 ? exact[0] : part.length === 1 ? part[0] : null;
  if (!one && part.length > 1) throw new Fail(`Há várias fichas com "${titulo}": ${part.slice(0, 10).map((f) => `${f.titulo} (${f.tipo})`).join('; ')}. Diz qual.`);
  if (!one) return null;
  return await q(db.from('cerebro_fichas').select('id, tipo, titulo, conteudo, etiquetas, atualizada_em').eq('id', one.id).single());
}
const fmtConv = (c: any) => `- ${day(c.criada_em)} · ${c.titulo || '(sem título)'}${c.projeto ? ` · ${c.projeto}` : ''} · ${c.n_mensagens} mensagens (id ${c.conversa_id || c.id})${c.trecho ? `\n  ${String(c.trecho).replace(/\s+/g, ' ').slice(0, 400)}` : c.resumo ? `\n  ${String(c.resumo).replace(/\s+/g, ' ').slice(0, 300)}` : ''}`;

// ---------- execução ----------
async function call(db: SupabaseClient, name: string, a: any): Promise<string> {
  switch (name) {
    case 'como_escrevo': {
      const fs = (await q(db.from('cerebro_fichas').select('titulo, conteudo, atualizada_em').eq('tipo', 'estilo').order('titulo'))) as any[];
      if (!fs.length) return 'Ainda não há ficha de estilo no cérebro. Escreve em português de Portugal, simples e direto, e pergunta ao João como prefere; quando ele corrigir algo, guarda com guardar_ficha (tipo "estilo", título "Como o João escreve").';
      return `${a.para ? `(Mensagem para: ${a.para}. Aplica o que se refere a isso.)\n\n` : ''}${fs.map((f) => `# ${f.titulo} (atualizada ${day(f.atualizada_em)})\n\n${f.conteudo}`).join('\n\n---\n\n')}`;
    }
    case 'procurar': {
      const texto = String(a.texto || '').trim(); if (!texto) throw new Fail('Falta o texto a procurar.');
      const lim = Math.max(1, Math.min(50, Number(a.limite) || 12));
      const [cs, fs] = (await Promise.all([q(db.rpc('cerebro_pesquisar', { q: texto, limite: lim })), q(db.rpc('cerebro_pesquisar_fichas', { q: texto }))])) as any[][];
      if (!cs.length && !fs.length) return `Nada encontrado para "${texto}". Tenta outras palavras (sem aspas, ou só uma palavra).`;
      return [fs.length ? `Fichas:\n${fs.map((f) => `- ${f.titulo} (${f.tipo}, ${day(f.atualizada_em)}) → ler_ficha`).join('\n')}` : '', cs.length ? `Conversas (${cs.length}, as mais relevantes primeiro; «» marca o que bateu):\n${cs.map(fmtConv).join('\n')}` : ''].filter(Boolean).join('\n\n');
    }
    case 'ler_conversa': {
      if (!isUuid(a.conversa_id)) throw new Fail('conversa_id inválido: usa o id que procurar devolve.');
      const cid = a.conversa_id.trim();
      const from = Math.max(0, Number(a.desde_mensagem) || 0); const max = Math.max(2000, Math.min(120000, Number(a.max_carateres) || 24000));
      const [c, ms] = (await Promise.all([
        q(db.from('cerebro_conversas').select('id, titulo, resumo, projeto, etiquetas, criada_em, n_mensagens, origem').eq('id', cid).maybeSingle()),
        q(db.from('cerebro_mensagens').select('ordem, autor, texto, anexos, criada_em').eq('conversa_id', cid).gte('ordem', from).order('ordem').limit(400)),
      ])) as [any, any[]];
      if (!c) throw new Fail('Não encontrei essa conversa.');
      let out = `# ${c.titulo || '(sem título)'}\n${day(c.criada_em)} · ${c.origem}${c.projeto ? ` · projeto ${c.projeto}` : ''}${c.etiquetas?.length ? ` · ${c.etiquetas.join(', ')}` : ''} · ${c.n_mensagens} mensagens\n${c.resumo && from === 0 ? `\nResumo: ${c.resumo}\n` : ''}\n`;
      let next: number | null = null;
      for (const m of ms) {
        const piece = `[${m.ordem}] ${m.autor === 'eu' ? 'João' : 'Claude'}${m.anexos?.length ? ` (anexos: ${m.anexos.join(', ')})` : ''}:\n${m.texto}\n\n`;
        if (out.length + piece.length > max) {
          // uma mensagem enorme: mostra o início dela e passa à seguinte; senão fica para a próxima leitura
          if (out.length < max * 0.5) { out += clip(piece, max - out.length); next = m.ordem + 1; } else next = m.ordem;
          break;
        }
        out += piece;
      }
      if (next !== null) out += `\n(continua: ler_conversa com desde_mensagem ${next})`;
      return out;
    }
    case 'conversas_recentes': {
      const lim = Math.max(1, Math.min(100, Number(a.limite) || 20));
      let qq = db.from('cerebro_conversas').select('id, titulo, resumo, projeto, criada_em, n_mensagens').order('criada_em', { ascending: false }).limit(lim);
      if (a.projeto) qq = qq.ilike('projeto', `%${String(a.projeto).replace(/[%_]/g, '')}%`);
      const cs = (await q(qq)) as any[];
      return cs.length ? cs.map(fmtConv).join('\n') : 'Ainda não há conversas no cérebro.';
    }
    case 'listar_fichas': {
      let qq = db.from('cerebro_fichas').select('tipo, titulo, etiquetas, atualizada_em').order('tipo').order('titulo');
      if (a.tipo) qq = qq.eq('tipo', a.tipo);
      const fs = (await q(qq)) as any[];
      return fs.length ? fs.map((f) => `- [${f.tipo}] ${f.titulo} (${day(f.atualizada_em)})${f.etiquetas?.length ? ` · ${f.etiquetas.join(', ')}` : ''}`).join('\n') : 'Ainda não há fichas.';
    }
    case 'ler_ficha': {
      const f = await findFicha(db, String(a.titulo || ''), a.tipo);
      if (!f) throw new Fail(`Não há ficha "${a.titulo}". Usa listar_fichas ou procurar.`);
      return `# ${f.titulo} (${f.tipo}, atualizada ${day(f.atualizada_em)})\n\n${f.conteudo}`;
    }
    case 'guardar_ficha': {
      const tipo = String(a.tipo || ''); if (!TIPOS.includes(tipo)) throw new Fail(`Tipo inválido. Usa: ${TIPOS.join(', ')}.`);
      const titulo = String(a.titulo || '').trim().slice(0, 160); const conteudo = String(a.conteudo || '').trim();
      if (!titulo || !conteudo) throw new Fail('Faltam o título ou o conteúdo.');
      const cur = (await q(db.from('cerebro_fichas').select('id, conteudo, etiquetas').eq('tipo', tipo).eq('titulo', titulo).maybeSingle())) as any;
      const now = new Date().toISOString(); const et = a.etiquetas ? tags(a.etiquetas) : undefined;
      if (!cur) { await q(db.from('cerebro_fichas').insert({ tipo, titulo, conteudo, etiquetas: et || [], atualizada_em: now }).select('id')); return `Criei a ficha "${titulo}" (${tipo}).`; }
      const novo = a.modo === 'substituir' ? conteudo : `${cur.conteudo.trim()}\n\n**${day(now)}:** ${conteudo}`;
      await q(db.from('cerebro_fichas').update({ conteudo: novo, atualizada_em: now, ...(et ? { etiquetas: [...new Set([...(cur.etiquetas || []), ...et])] } : {}) }).eq('id', cur.id).select('id'));
      return a.modo === 'substituir' ? `Substituí o conteúdo da ficha "${titulo}".` : `Acrescentei à ficha "${titulo}".`;
    }
    case 'guardar_conversa': {
      const titulo = String(a.titulo || '').trim().slice(0, 200); const resumo = String(a.resumo || '').trim();
      if (!titulo || !resumo) throw new Fail('Faltam o título ou o resumo.');
      const ms = (Array.isArray(a.mensagens) ? a.mensagens : []).filter((m: any) => m && String(m.texto || '').trim()).slice(0, 200);
      const now = new Date().toISOString(); let id: string; let start = 0;
      if (a.conversa_id) {
        if (!isUuid(a.conversa_id)) throw new Fail('conversa_id inválido.');
        const c = (await q(db.from('cerebro_conversas').select('id, n_mensagens, n_carateres').eq('id', a.conversa_id.trim()).maybeSingle())) as any;
        if (!c) throw new Fail('Não encontrei essa conversa.');
        id = c.id; start = c.n_mensagens;
        await q(db.from('cerebro_conversas').update({ titulo, resumo, ...(a.projeto !== undefined ? { projeto: String(a.projeto).trim() || null } : {}), ...(a.etiquetas ? { etiquetas: tags(a.etiquetas) } : {}), atualizada_em: now, n_mensagens: c.n_mensagens + ms.length, n_carateres: c.n_carateres + ms.reduce((s: number, m: any) => s + String(m.texto).length, 0) }).eq('id', id).select('id'));
      } else {
        const ins = (await q(db.from('cerebro_conversas').insert({ origem: 'claude', titulo, resumo, projeto: String(a.projeto || '').trim() || null, etiquetas: tags(a.etiquetas), criada_em: now, atualizada_em: now, n_mensagens: ms.length, n_carateres: ms.reduce((s: number, m: any) => s + String(m.texto).length, 0) }).select('id').single())) as any;
        id = ins.id;
      }
      if (ms.length) await q(db.from('cerebro_mensagens').insert(ms.map((m: any, i: number) => ({ conversa_id: id, ordem: start + i, autor: m.autor === 'eu' ? 'eu' : 'claude', texto: String(m.texto), criada_em: now }))).select('id'));
      return `${a.conversa_id ? 'Atualizei' : 'Guardei'} a conversa "${titulo}" no cérebro (id ${id})${ms.length ? `, com ${ms.length} mensagens` : ''}. Para a atualizar mais tarde nesta conversa, usa guardar_conversa com conversa_id ${id}.`;
    }
    case 'atualizar_conversa': {
      if (!isUuid(a.conversa_id)) throw new Fail('conversa_id inválido.');
      const patch: Record<string, unknown> = {};
      if (a.titulo !== undefined) patch.titulo = String(a.titulo).trim().slice(0, 200);
      if (a.resumo !== undefined) patch.resumo = String(a.resumo).trim();
      if (a.projeto !== undefined) patch.projeto = String(a.projeto).trim() || null;
      if (a.etiquetas !== undefined) patch.etiquetas = tags(a.etiquetas);
      if (!Object.keys(patch).length) throw new Fail('Nada para mudar.');
      const r = (await q(db.from('cerebro_conversas').update(patch).eq('id', a.conversa_id.trim()).select('titulo'))) as any[];
      if (!r.length) throw new Fail('Não encontrei essa conversa.');
      return `Atualizei "${r[0].titulo}".`;
    }
  }
  throw new Fail(`Ferramenta desconhecida: ${name}`);
}

// ---------- protocolo ----------
type Check = PromiseLike<{ data: unknown; error: { message: string } | null; status: number }>;
async function rpc(msg: any, db: SupabaseClient, dono: Check) {
  const { id, method, params } = msg || {};
  const ok = (result: unknown) => ({ jsonrpc: '2.0', id, result });
  const err = (code: number, message: string) => ({ jsonrpc: '2.0', id: id ?? null, error: { code, message } });
  if (!method) return err(-32600, 'Pedido inválido');
  if (method === 'initialize') return ok({ protocolVersion: VERSIONS.includes(params?.protocolVersion) ? params.protocolVersion : VERSIONS[0], capabilities: { tools: { listChanged: false } }, serverInfo: { name: 'cerebro', title: 'Cérebro', version: '1.0.0' }, instructions: INSTRUCTIONS });
  if (method === 'ping') return ok({});
  if (method === 'tools/list') return ok({ tools: TOOLS });
  if (method === 'tools/call') {
    const name = params?.name; if (!TOOLS.some((t) => t.name === name)) return err(-32602, `Ferramenta desconhecida: ${name}`);
    // A ferramenta corre ao mesmo tempo que se confirma o dono; as regras RLS já não deixam mais ninguém ler nem mudar nada.
    const [r, chk] = await Promise.all([call(db, name, params?.arguments || {}).then((text) => ({ text }), (e) => ({ e })), dono]);
    if (chk.error) return ok({ content: [{ type: 'text', text: 'Sem ligação ao cérebro agora. Tenta outra vez daqui a pouco.' }], isError: true });
    if (chk.data !== true) return ok({ content: [{ type: 'text', text: 'Esta conta não tem cérebro: só o dono o pode usar.' }], isError: true });
    if ('text' in r) return ok({ content: [{ type: 'text', text: r.text }] });
    const e = (r as { e: unknown }).e; const m = e instanceof Fail ? e.message : `Erro inesperado: ${(e as Error)?.message || e}`; if (!(e instanceof Fail)) console.error(name, e);
    return ok({ content: [{ type: 'text', text: m }], isError: true });
  }
  if (method.startsWith('notifications/')) return null;
  if (['resources/list', 'prompts/list'].includes(method)) return ok(method === 'resources/list' ? { resources: [] } : { prompts: [] });
  return err(-32601, `Método não suportado: ${method}`);
}

Deno.serve(async (req) => {
  const url = new URL(req.url);
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (url.pathname.endsWith('/.well-known/oauth-protected-resource')) return json({ resource: RESOURCE, authorization_servers: [`${URL_BASE}/auth/v1`], bearer_methods_supported: ['header'], resource_name: 'Cérebro' });
  if (req.method === 'GET' || req.method === 'DELETE') return new Response(null, { status: 405, headers: { ...cors, Allow: 'POST' } });
  if (req.method !== 'POST') return new Response(null, { status: 405, headers: cors });
  const token = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '').trim();
  if (!token) return unauthorized();
  let body: any; try { body = await req.json(); } catch { return json({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'JSON inválido' } }, 400); }
  const db = createClient(URL_BASE, ANON, { auth: { persistSession: false, autoRefreshToken: false }, global: { headers: { Authorization: `Bearer ${token}` } }, db: { schema: 'studio' } });
  // Uma só pergunta confirma o token e o dono (a base de dados recusa tokens inválidos ou caducados com 401).
  // Promise.resolve: o pedido do supabase-js repete-se a cada await; assim corre uma vez só.
  const dono: Check = Promise.resolve(db.rpc('cerebro_e_dono'));
  const msgs = Array.isArray(body) ? body : [body];
  const work = Promise.all(msgs.map((m) => rpc(m, db, dono)));
  const chk = await dono;
  if (chk.status === 401 || chk.status === 403 || /jwt|jws|token/i.test(chk.error?.message || '')) { await work.catch(() => null); return unauthorized(); }
  const out = (await work).filter(Boolean);
  if (!out.length) return new Response(null, { status: 202, headers: cors });
  return json(Array.isArray(body) ? out : out[0]);
});

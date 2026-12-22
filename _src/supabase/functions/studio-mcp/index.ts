// PØRTAL Studio — conector para o Claude (MCP, "Streamable HTTP" só com respostas JSON).
// Cada pessoa liga o conector no Claude e entra com a sua conta do Studio (OAuth 2.1 do Supabase Auth).
// O conector usa o token dessa pessoa: as regras de acesso (RLS) do Studio aplicam-se tal e qual,
// por isso só vê e muda os projetos onde a pessoa está. Não há ferramentas para apagar.
import { createClient } from 'npm:@supabase/supabase-js@2.45.4';
import { MAQ_TOOLS, callMaq } from './maquetes.js';
import { AD_TOOLS, callAd } from './aderecos.js';
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type SupabaseClient = any;

const URL_BASE = Deno.env.get('SUPABASE_URL')!;
const ANON = Deno.env.get('SUPABASE_ANON_KEY')!;
const RESOURCE = `${URL_BASE}/functions/v1/studio-mcp`;
const META = `${RESOURCE}/.well-known/oauth-protected-resource`;
const VERSIONS = ['2025-06-18', '2025-03-26', '2024-11-05'];
const MAX_ITEMS = 100;
const TOPIC_COLORS = ['#f97316', '#4f6ef7', '#ec4899', '#38bdf8', '#34d399', '#a78bfa', '#facc15', '#f43f5e', '#14b8a6', '#94a3b8'];
const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, content-type, mcp-protocol-version, mcp-session-id', 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Expose-Headers': 'WWW-Authenticate, Mcp-Session-Id' };
const json = (b: unknown, status = 200, extra: Record<string, string> = {}) => new Response(JSON.stringify(b), { status, headers: { ...cors, 'Content-Type': 'application/json', ...extra } });
const unauthorized = () => json({ error: 'unauthorized', error_description: 'Entra com a tua conta do PØRTAL Studio.' }, 401, { 'WWW-Authenticate': `Bearer resource_metadata="${META}"` });

class Fail extends Error {}
const norm = (s: unknown) => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
const esc = (s: unknown) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
const uid = () => crypto.randomUUID();
const isDate = (s: unknown) => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && !isNaN(Date.parse(s));
const STATUS: Record<string, string> = { todo: 'por fazer', doing: 'em curso', done: 'feita' };
const toStatus = (s: unknown) => { const n = norm(s); if (['todo', 'por fazer', 'aberta', 'a fazer'].includes(n)) return 'todo'; if (['doing', 'em curso', 'a decorrer', 'em andamento'].includes(n)) return 'doing'; if (['done', 'feita', 'concluida', 'feito', 'terminada'].includes(n)) return 'done'; throw new Fail(`Estado desconhecido: "${s}". Usa "por fazer", "em curso" ou "feita".`); };

// ---------- ferramentas ----------
const P = { type: 'string', description: 'O projeto: o id ou o nome (basta parte do nome, se não for ambíguo).' };
const TOOLS = [
  { name: 'listar_projetos', description: 'Lista os projetos do PØRTAL Studio a que a pessoa tem acesso (nome, tipo, etapa e se tem Brainstorm). Usa primeiro, para saber o nome ou o id certo do projeto.', inputSchema: { type: 'object', properties: { incluir_terminados: { type: 'boolean', description: 'Incluir também os finalizados e arquivados (por omissão só os em curso).' } } }, annotations: { readOnlyHint: true } },
  { name: 'ver_projeto', description: 'Resumo de um projeto: etapas, departamentos, equipa (nomes e funções), ferramentas e boards (com ids), os temas das "Tarefas por tema" e as tarefas abertas. Usa antes de acrescentar coisas, para não duplicar e para usar os nomes certos.', inputSchema: { type: 'object', properties: { projeto: P }, required: ['projeto'] }, annotations: { readOnlyHint: true } },
  { name: 'listar_tarefas', description: 'Lista tarefas de um projeto ou de todos, com id, estado, prazo, pessoas e tema.', inputSchema: { type: 'object', properties: { projeto: { ...P, description: 'Opcional: só deste projeto.' }, estado: { type: 'string', enum: ['abertas', 'feitas', 'todas'], description: 'Por omissão: abertas.' }, so_minhas: { type: 'boolean', description: 'Só as atribuídas a mim (inclui as de toda a equipa).' } } }, annotations: { readOnlyHint: true } },
  { name: 'ler_board', description: 'Lê o conteúdo de texto de um board (títulos, notas, listas, links) para perceber o que já lá está.', inputSchema: { type: 'object', properties: { projeto: P, board: { type: 'string', description: 'O id ou o nome do board.' } }, required: ['projeto', 'board'] }, annotations: { readOnlyHint: true } },
  { name: 'criar_tarefas', description: 'Cria tarefas num projeto (até 100 de cada vez). Com "tema", a tarefa entra nessa coluna das "Tarefas por tema" (Brainstorm): se o projeto ainda não tiver esse quadro, é criado (e a etapa Brainstorm ligada); se o tema não existir, é criada a coluna. A equipa do projeto é avisada no telemóvel. Confirma com a pessoa antes de criar muitas tarefas.', inputSchema: { type: 'object', properties: { projeto: P, quadro_de_temas: { type: 'string', description: 'Opcional: o nome do quadro de temas (por omissão o primeiro do projeto, normalmente "Questões a resolver").' }, tarefas: { type: 'array', maxItems: MAX_ITEMS, items: { type: 'object', properties: { titulo: { type: 'string' }, tema: { type: 'string', description: 'Ex.: Urgente, Personagem, Orçamento, Estrutura, Logística.' }, responsavel: { type: 'string', description: 'Quem faz: nome ou email de alguém da equipa, vários separados por vírgula, ou "toda a equipa".' }, prazo: { type: 'string', description: 'AAAA-MM-DD' }, departamento: { type: 'string', description: 'Nome de um departamento do projeto.' }, notas: { type: 'string' } }, required: ['titulo'] } } }, required: ['projeto', 'tarefas'] } },
  { name: 'atualizar_tarefa', description: 'Muda uma tarefa existente (estado, título, prazo, pessoas, tema ou notas). Só marca uma tarefa como feita se a pessoa o pedir. Não apaga tarefas.', inputSchema: { type: 'object', properties: { tarefa_id: { type: 'string' }, estado: { type: 'string', description: '"por fazer", "em curso" ou "feita".' }, titulo: { type: 'string' }, prazo: { type: 'string', description: 'AAAA-MM-DD, ou vazio para tirar o prazo.' }, responsavel: { type: 'string', description: 'Quem faz: nome ou email, vários separados por vírgula, "toda a equipa", ou vazio para ninguém.' }, tema: { type: 'string', description: 'Mover para outra coluna do quadro de temas.' }, notas: { type: 'string' } }, required: ['tarefa_id'] } },
  { name: 'adicionar_ao_board', description: 'Acrescenta cartões a um board (como no Milanote): títulos, notas, listas e links. Ficam arrumados em grelha por baixo do que já lá está. Se o board não existir e "criar_board" for verdadeiro, cria um novo (na etapa Brainstorm se o projeto a tiver). Não apaga nem muda cartões existentes.', inputSchema: { type: 'object', properties: { projeto: P, board: { type: 'string', description: 'O nome ou id do board (ex.: "Ideias").' }, criar_board: { type: 'boolean' }, cartoes: { type: 'array', maxItems: MAX_ITEMS, items: { type: 'object', properties: { tipo: { type: 'string', enum: ['titulo', 'nota', 'lista', 'link'] }, titulo: { type: 'string' }, texto: { type: 'string' }, itens: { type: 'array', items: { type: 'string' } }, url: { type: 'string' } }, required: ['tipo'] } } }, required: ['projeto', 'board', 'cartoes'] } },
  { name: 'preparar_brainstorm', description: 'Liga a etapa Brainstorm num projeto (antes da pré-produção) e cria o board "Ideias" e o quadro "Questões a resolver" com os temas Urgente, Personagem, Orçamento, Estrutura e Logística, se ainda não existirem.', inputSchema: { type: 'object', properties: { projeto: P }, required: ['projeto'] } },
  ...MAQ_TOOLS,
  ...AD_TOOLS,
];

const INSTRUCTIONS = `Conector do PØRTAL Studio (gestão de projetos de cinema e vídeo da produtora). Escreve sempre em português de Portugal.
- Começa por listar_projetos e ver_projeto para usar os nomes certos e não duplicar o que já existe.
- Para passar um board do Milanote (ou um PDF) para o Studio: ideias, referências e textos vão para um board com adicionar_ao_board; perguntas e coisas por resolver vão para criar_tarefas com o tema certo.
- Mantém o texto da pessoa tal como está; não reescrevas as frases dela.
- Antes de criar mais de ~10 coisas de uma vez, mostra o plano e pede confirmação.
- Fotos de um sítio para fazer uma maquete, um 3D ou a planta de um décor: lê primeiro guia_maquetes, mede com medir_sala e só depois criar_maquete.
- Móveis e adereços que têm de parecer o que são (um candeeiro, uma mesa de cabeceira): lê primeiro guia_aderecos, vê o resultado com desenhar_adereco e só depois por_adereco.
- Não marques tarefas como feitas sem a pessoa pedir. Não há forma de apagar nada por aqui: isso faz-se no Studio.`;

// ---------- ajudas ----------
async function q<T>(p: PromiseLike<{ data: T; error: { message: string } | null }>): Promise<T> { const { data, error } = await p; if (error) throw new Fail(error.message); return data; }

async function findProject(db: SupabaseClient, ref: string) {
  const r = String(ref || '').trim(); if (!r) throw new Fail('Falta o projeto.');
  const cols = 'id, name, kind, stage, status, community_id, is_central, departments, layouts, created_by';
  if (/^[0-9a-f-]{36}$/i.test(r)) { const p = await q(db.from('projects').select(cols).eq('id', r).is('deleted_at', null).maybeSingle()); if (p) return p as any; }
  const all = (await q(db.from('projects').select(cols).is('deleted_at', null))) as any[];
  const n = norm(r); const exact = all.filter((p) => norm(p.name) === n); if (exact.length === 1) return exact[0];
  const part = all.filter((p) => norm(p.name).includes(n)); if (part.length === 1) return part[0];
  if (part.length > 1) throw new Fail(`Há vários projetos com "${r}": ${part.slice(0, 8).map((p) => `${p.name} (${p.id})`).join('; ')}. Diz qual.`);
  throw new Fail(`Não encontrei o projeto "${r}" entre os teus projetos. Usa listar_projetos.`);
}
async function projectPeople(db: SupabaseClient, p: any) {
  const ids = new Set<string>([p.created_by]);
  const mem = (await q(db.from('project_members').select('user_id, job').eq('project_id', p.id))) as any[]; mem.forEach((m) => ids.add(m.user_id));
  if (p.community_id) ((await q(db.from('community_members').select('user_id').eq('community_id', p.community_id).in('role', ['admin', 'member']))) as any[]).forEach((m) => ids.add(m.user_id));
  const prof = (await q(db.from('profiles').select('id, display_name, email, username').in('id', [...ids].filter(Boolean)))) as any[];
  return prof.map((x) => ({ ...x, job: mem.find((m) => m.user_id === x.id)?.job || null }));
}
const ALL_RE = /^(toda a equipa|todos|toda a gente|equipa toda|everyone)$/i;
// "Maria Barral, João" -> ids; devolve também os nomes que não encontrou
function findPeople(people: any[], ref: string) {
  const parts = String(ref || '').split(/\s*(?:,|;|\s+e\s+)\s*/).map((x) => x.trim()).filter(Boolean);
  const ids: string[] = [], missing: string[] = [];
  parts.forEach((x) => { const w = findPerson(people, x); if (w) { if (!ids.includes(w.id)) ids.push(w.id); } else missing.push(x); });
  return { ids, missing };
}
function findPerson(people: any[], ref: string) {
  const n = norm(ref); if (!n) return null;
  return people.find((x) => norm(x.email) === n || norm(x.username) === n.replace(/^@/, '') || norm(x.display_name) === n)
    || (people.filter((x) => norm(x.display_name).startsWith(n) || norm(x.display_name).split(' ').includes(n)).length === 1 ? people.find((x) => norm(x.display_name).startsWith(n) || norm(x.display_name).split(' ').includes(n)) : null);
}
const stagesOf = (p: any) => (Array.isArray(p.layouts?.stages) ? p.layouts.stages : null);
async function setLayouts(db: SupabaseClient, p: any, patch: (l: any) => any) {
  // relê antes de gravar, para não pisar mudanças feitas entretanto no Studio
  const cur = (await q(db.from('projects').select('layouts').eq('id', p.id).single())) as any;
  const layouts = patch({ ...(cur.layouts || {}) });
  await q(db.from('projects').update({ layouts }).eq('id', p.id).select('id'));
  p.layouts = layouts;
}
const defaultTopics = () => ({ cols: [['Urgente', 0], ['Personagem', 1], ['Orçamento', 2], ['Estrutura', 3], ['Logística', 4]].map(([t, i]) => ({ id: uid(), title: t, color: TOPIC_COLORS[i as number] })) });
async function ensureBrainstorm(db: SupabaseClient, p: any) {
  const made: string[] = [];
  const st = stagesOf(p);
  if (!st || !st.includes('brain')) {
    const base = st || ['pre'];
    await setLayouts(db, p, (l) => ({ ...l, stages: ['brain', ...base.filter((k: string) => k !== 'brain'), ...(base.includes('pre') ? [] : ['pre'])] }));
    made.push('etapa Brainstorm ligada');
  }
  const boards = (await q(db.from('boards').select('id, kind, title').eq('project_id', p.id).is('parent_id', null))) as any[];
  const inBrain = (b: any) => (p.layouts?.phases?.[`tool:${b.id}`] || []).includes('brain');
  const newOnes: any[] = [];
  if (!boards.some((b) => b.kind === 'board' && inBrain(b))) newOnes.push({ project_id: p.id, title: 'Ideias', kind: 'board', position: boards.length, data: {} });
  if (!boards.some((b) => b.kind === 'topics')) newOnes.push({ project_id: p.id, title: 'Questões a resolver', kind: 'topics', position: boards.length + 1, data: defaultTopics() });
  if (newOnes.length) {
    const ins = (await q(db.from('boards').insert(newOnes).select('id, title'))) as any[];
    await setLayouts(db, p, (l) => ({ ...l, phases: { ...(l.phases || {}), ...Object.fromEntries(ins.map((b) => [`tool:${b.id}`, ['brain']])) } }));
    made.push(...ins.map((b) => `criado "${b.title}"`));
  }
  return made;
}
async function topicsBoard(db: SupabaseClient, p: any, name?: string, create = false) {
  let list = (await q(db.from('boards').select('id, title, data, updated_at').eq('project_id', p.id).eq('kind', 'topics').order('position'))) as any[];
  if (!list.length && create) { await ensureBrainstorm(db, p); list = (await q(db.from('boards').select('id, title, data, updated_at').eq('project_id', p.id).eq('kind', 'topics').order('position'))) as any[]; }
  if (!list.length) return null;
  if (name) { const b = list.find((x) => norm(x.title) === norm(name)) || list.find((x) => x.id === name); if (!b) throw new Fail(`O quadro de temas "${name}" não existe. Há: ${list.map((x) => x.title).join(', ')}.`); return b; }
  return list[0];
}
async function saveCols(db: SupabaseClient, b: any) {
  const { data, error } = await db.from('boards').update({ data: b.data, updated_at: new Date().toISOString() }).eq('id', b.id).eq('updated_at', b.updated_at).select('updated_at');
  if (error) throw new Fail(error.message);
  if (!data?.length) throw new Fail('O quadro de temas foi mudado por outra pessoa neste momento. Tenta outra vez.');
  b.updated_at = data[0].updated_at;
}
function colFor(b: any, tema: string, created: string[]) {
  const cols = (b.data.cols ||= []); const n = norm(tema);
  let c = cols.find((x: any) => norm(x.title) === n) || cols.find((x: any) => norm(x.title).startsWith(n) || n.startsWith(norm(x.title)));
  if (!c) { c = { id: uid(), title: tema.trim(), color: TOPIC_COLORS[cols.length % TOPIC_COLORS.length] }; cols.push(c); created.push(c.title); }
  return c;
}
async function findBoard(db: SupabaseClient, p: any, ref: string) {
  const list = (await q(db.from('boards').select('id, title, kind, parent_id').eq('project_id', p.id).in('kind', ['board', 'wrd', 'mkt']))) as any[];
  return list.find((b) => b.id === ref) || list.find((b) => norm(b.title) === norm(ref)) || (list.filter((b) => norm(b.title).includes(norm(ref))).length === 1 ? list.find((b) => norm(b.title).includes(norm(ref))) : null);
}
const fmtTask = (t: any, people: Map<string, string>, cols: Map<string, string>, proj?: string) =>
  `- [${STATUS[t.status] || t.status}] ${t.title} (id ${t.id})${proj ? ` · ${proj}` : ''}${t.due ? ` · prazo ${t.due}` : ''}${t.for_all ? ' · toda a equipa' : (t.assignee_ids?.length ? t.assignee_ids : t.assignee_id ? [t.assignee_id] : []).length ? ` · ${(t.assignee_ids?.length ? t.assignee_ids : [t.assignee_id]).map((id: string) => people.get(id) || 'alguém').join(', ')}` : ''}${t.entity_type === 'topic' && cols.get(t.entity_id) ? ` · tema ${cols.get(t.entity_id)}` : ''}`;

// ---------- execução ----------
async function call(db: SupabaseClient, me: string, name: string, a: any): Promise<any> {
  switch (name) {
    case 'listar_projetos': {
      let qq = db.from('projects').select('id, name, kind, stage, status, community_id, is_central, layouts').is('deleted_at', null).neq('kind', 'album').order('updated_at', { ascending: false });
      if (!a?.incluir_terminados) qq = qq.eq('status', 'active');
      const ps = (await q(qq)) as any[];
      const comm = new Map(((await q(db.from('communities').select('id, name'))) as any[]).map((c) => [c.id, c.name]));
      if (!ps.length) return 'Não tens acesso a nenhum projeto (em curso).';
      return ps.map((p) => `- ${p.is_central ? 'Central de Produção' : p.name} (id ${p.id}) · ${p.kind || 'projeto'}${p.stage ? ` · etapa ${p.stage}` : ''}${p.status !== 'active' ? ` · ${p.status}` : ''}${p.community_id ? ` · ${comm.get(p.community_id) || 'comunidade'}` : ' · pessoal'}${stagesOf(p)?.includes('brain') ? ' · tem Brainstorm' : ''}`).join('\n');
    }
    case 'ver_projeto': {
      const p = await findProject(db, a.projeto);
      const [people, boards, tasks] = await Promise.all([
        projectPeople(db, p),
        q(db.from('boards').select('id, title, kind, parent_id, data').eq('project_id', p.id).order('position')) as Promise<any[]>,
        q(db.from('tasks').select('id, title, status, due, assignee_id, assignee_ids, for_all, entity_type, entity_id').eq('project_id', p.id).neq('status', 'done').order('created_at')) as Promise<any[]>,
      ]);
      const pm = new Map(people.map((x) => [x.id, x.display_name])); const cols = new Map<string, string>();
      boards.filter((b) => b.kind === 'topics').forEach((b) => (b.data?.cols || []).forEach((c: any) => cols.set(c.id, c.title)));
      const phase = (b: any) => (p.layouts?.phases?.[`tool:${b.id}`] || []).join(', ');
      return [`# ${p.name} (id ${p.id})`, `Tipo: ${p.kind || '-'} · etapa atual: ${p.stage || '-'} · etapas: ${(stagesOf(p) || ['pre']).join(' → ')}`,
        `Departamentos: ${(p.departments || []).map((d: any) => d.name).join(', ') || 'nenhum'}`,
        `Equipa: ${people.map((x) => `${x.display_name}${x.job ? ` (${x.job})` : ''}`).join('; ')}`,
        `Ferramentas e boards:\n${boards.filter((b) => !b.parent_id).map((b) => `- ${b.title} (${b.kind}, id ${b.id})${phase(b) ? ` · etapa ${phase(b)}` : ''}${b.kind === 'topics' ? ` · temas: ${(b.data?.cols || []).map((c: any) => c.title).join(', ')}` : ''}`).join('\n') || '- nenhum'}`,
        `Tarefas abertas (${tasks.length}):\n${tasks.slice(0, 150).map((t) => fmtTask(t, pm, cols)).join('\n') || '- nenhuma'}`].join('\n\n');
    }
    case 'listar_tarefas': {
      let qq = db.from('tasks').select('id, title, status, due, assignee_id, assignee_ids, for_all, project_id, entity_type, entity_id').order('created_at').limit(500);
      let p: any = null; if (a?.projeto) { p = await findProject(db, a.projeto); qq = qq.eq('project_id', p.id); }
      const est = a?.estado || 'abertas'; if (est === 'abertas') qq = qq.neq('status', 'done'); else if (est === 'feitas') qq = qq.eq('status', 'done');
      if (a?.so_minhas) qq = qq.or(`assignee_ids.cs.{${me}},for_all.eq.true`);
      const ts = (await q(qq)) as any[]; if (!ts.length) return 'Nenhuma tarefa.';
      const pids = [...new Set(ts.map((t) => t.project_id))];
      const [projs, profs, tb] = await Promise.all([
        q(db.from('projects').select('id, name, is_central, deleted_at').in('id', pids)) as Promise<any[]>,
        q(db.from('profiles').select('id, display_name').in('id', [...new Set(ts.flatMap((t) => t.assignee_ids?.length ? t.assignee_ids : t.assignee_id ? [t.assignee_id] : []))])) as Promise<any[]>,
        q(db.from('boards').select('data').in('project_id', pids).eq('kind', 'topics')) as Promise<any[]>,
      ]);
      const pn = new Map(projs.filter((x) => !x.deleted_at).map((x) => [x.id, x.is_central ? 'Central de Produção' : x.name])); const pm = new Map(profs.map((x) => [x.id, x.display_name]));
      const cols = new Map<string, string>(); tb.forEach((b) => (b.data?.cols || []).forEach((c: any) => cols.set(c.id, c.title)));
      return ts.filter((t) => pn.has(t.project_id)).map((t) => fmtTask(t, pm, cols, p ? undefined : pn.get(t.project_id))).join('\n');
    }
    case 'ler_board': {
      const p = await findProject(db, a.projeto); const b = await findBoard(db, p, a.board); if (!b) throw new Fail(`Não encontrei o board "${a.board}" em ${p.name}.`);
      const its = (await q(db.from('board_items').select('kind, data, y, x').eq('board_id', b.id).order('y').order('x').limit(400))) as any[];
      const line = (i: any) => i.kind === 'title' ? `## ${i.data?.text || ''}` : i.kind === 'note' ? `- Nota: ${(i.data?.text || '').replace(/\n/g, ' / ')}` : i.kind === 'list' ? `- Lista "${i.data?.title || ''}": ${(i.data?.items || []).map((x: any) => `${x.done ? '[x]' : '[ ]'} ${x.text}`).join('; ')}` : i.kind === 'link' || i.kind === 'video' ? `- Link: ${i.data?.title || ''} ${i.data?.url || ''}` : i.kind === 'image' ? `- Imagem${i.data?.caption ? `: ${i.data.caption}` : ''}` : i.kind === 'board' ? `- Sub-board: ${i.data?.title || ''}` : `- ${i.kind}`;
      return `Board "${b.title}" (id ${b.id}) — ${its.length} elementos:\n${its.map(line).join('\n') || '(vazio)'}`;
    }
    case 'criar_tarefas': {
      const p = await findProject(db, a.projeto); const list = Array.isArray(a.tarefas) ? a.tarefas : [];
      if (!list.length) throw new Fail('Não há tarefas para criar.'); if (list.length > MAX_ITEMS) throw new Fail(`No máximo ${MAX_ITEMS} de cada vez.`);
      const people = await projectPeople(db, p); const notes: string[] = []; const newCols: string[] = [];
      const needTopics = list.some((t: any) => t?.tema);
      const made = needTopics && !(await topicsBoard(db, p, a.quadro_de_temas)) ? await ensureBrainstorm(db, p) : [];
      const tb = needTopics ? await topicsBoard(db, p, a.quadro_de_temas) : null;
      const rows = list.map((t: any, i: number) => {
        const title = String(t?.titulo || '').trim(); if (!title) throw new Fail(`A tarefa ${i + 1} não tem título.`);
        const row: any = { project_id: p.id, title: title.slice(0, 500) };
        if (t.notas) row.notes = String(t.notas).slice(0, 5000);
        if (t.prazo) { if (isDate(t.prazo)) row.due = t.prazo; else notes.push(`"${title}": prazo "${t.prazo}" ignorado (usa AAAA-MM-DD)`); }
        if (t.responsavel) {
          if (ALL_RE.test(String(t.responsavel).trim())) row.for_all = true;
          else { const { ids, missing } = findPeople(people, t.responsavel); if (ids.length) row.assignee_ids = ids; if (missing.length) notes.push(`"${title}": não encontrei ${missing.map((m) => `"${m}"`).join(', ')} na equipa`); }
        }
        if (t.departamento) { const d = (p.departments || []).find((x: any) => norm(x.name) === norm(t.departamento)); if (d) row.department = d.id; else notes.push(`"${title}": departamento "${t.departamento}" não existe`); }
        if (t.tema && tb) { row.entity_type = 'topic'; row.entity_id = colFor(tb, String(t.tema), newCols).id; }
        return row;
      });
      if (newCols.length && tb) await saveCols(db, tb);
      const ins = (await q(db.from('tasks').insert(rows).select('id'))) as any[];
      return [`Criei ${ins.length} ${ins.length === 1 ? 'tarefa' : 'tarefas'} em ${p.name}.`, made.length ? `Também: ${made.join(', ')}.` : '', newCols.length ? `Temas novos no quadro "${tb.title}": ${newCols.join(', ')}.` : '', notes.length ? `Avisos:\n- ${notes.join('\n- ')}` : ''].filter(Boolean).join('\n');
    }
    case 'atualizar_tarefa': {
      const t = (await q(db.from('tasks').select('id, project_id, title').eq('id', String(a.tarefa_id || '')).maybeSingle())) as any;
      if (!t) throw new Fail('Não encontrei essa tarefa (ou não tens acesso a ela).');
      const p = await findProject(db, t.project_id); const patch: any = {}; const notes: string[] = [];
      if (a.estado != null) patch.status = toStatus(a.estado);
      if (a.titulo) patch.title = String(a.titulo).trim().slice(0, 500);
      if (a.notas != null) patch.notes = String(a.notas).slice(0, 5000) || null;
      if (a.prazo != null) { if (a.prazo === '') patch.due = null; else if (isDate(a.prazo)) patch.due = a.prazo; else throw new Fail('Prazo inválido: usa AAAA-MM-DD.'); }
      if (a.responsavel != null) {
        if (a.responsavel === '') { patch.assignee_ids = []; patch.for_all = false; }
        else if (ALL_RE.test(String(a.responsavel).trim())) { patch.for_all = true; patch.assignee_ids = []; }
        else { const { ids, missing } = findPeople(await projectPeople(db, p), a.responsavel); if (missing.length) throw new Fail(`Não encontrei ${missing.map((m) => `"${m}"`).join(', ')} na equipa de ${p.name}.`); patch.assignee_ids = ids; patch.for_all = false; }
      }
      if (a.tema) { const tb = await topicsBoard(db, p, undefined, true); const nc: string[] = []; const c = colFor(tb, String(a.tema), nc); if (nc.length) await saveCols(db, tb); patch.entity_type = 'topic'; patch.entity_id = c.id; if (nc.length) notes.push(`criado o tema "${c.title}"`); }
      if (!Object.keys(patch).length) throw new Fail('Não disseste o que mudar.');
      await q(db.from('tasks').update(patch).eq('id', t.id).select('id'));
      return `Atualizei "${patch.title || t.title}".${notes.length ? ' ' + notes.join('; ') + '.' : ''}`;
    }
    case 'adicionar_ao_board': {
      const p = await findProject(db, a.projeto); const cards = Array.isArray(a.cartoes) ? a.cartoes : [];
      if (!cards.length) throw new Fail('Não há cartões.'); if (cards.length > MAX_ITEMS) throw new Fail(`No máximo ${MAX_ITEMS} de cada vez.`);
      let b = await findBoard(db, p, a.board); let made = '';
      if (!b) {
        if (!a.criar_board) throw new Fail(`O board "${a.board}" não existe em ${p.name}. Para o criar, repete com criar_board: true.`);
        const n = ((await q(db.from('boards').select('id').eq('project_id', p.id).is('parent_id', null))) as any[]).length;
        b = (await q(db.from('boards').insert({ project_id: p.id, title: String(a.board).trim().slice(0, 120), kind: 'board', position: n, data: {} }).select('id, title').single())) as any;
        if (stagesOf(p)?.includes('brain')) await setLayouts(db, p, (l) => ({ ...l, phases: { ...(l.phases || {}), [`tool:${b.id}`]: ['brain'] } }));
        made = ` (board novo)`;
      }
      const ex = (await q(db.from('board_items').select('y, h, z').eq('board_id', b.id))) as any[];
      let y = ex.length ? Math.max(...ex.map((i) => (i.y || 0) + (i.h || 0))) + 80 : 0; let z = ex.length ? Math.max(...ex.map((i) => i.z || 0)) + 1 : 1;
      const COLS = 4, W = 280, GAP = 32; let col = 0, rowH = 0; const rows: any[] = [];
      const flush = () => { if (col) { y += rowH + GAP; col = 0; rowH = 0; } };
      for (const c of cards) {
        const tipo = c?.tipo; const tt = String(c?.titulo || '').trim(); const tx = String(c?.texto || '').trim();
        if (tipo === 'titulo') { flush(); const text = tt || tx; if (!text) continue; rows.push({ board_id: b.id, kind: 'title', x: 0, y, w: 720, h: 80, z: z++, data: { text } }); y += 80 + GAP; continue; }
        let kind = 'note', data: any, h = 180;
        if (tipo === 'lista') { const its = (c.itens || []).map((s: any) => String(s).trim()).filter(Boolean).slice(0, 60); kind = 'list'; data = { title: tt || 'Lista', items: its.map((text: string) => ({ text, done: false })) }; h = Math.min(520, 70 + its.length * 30); }
        else if (tipo === 'link') { if (!/^https?:\/\//i.test(String(c.url || ''))) throw new Fail(`Link inválido: "${c.url || ''}".`); kind = 'link'; data = { url: String(c.url), title: tt || String(c.url) }; h = 110; }
        else { if (!tt && !tx) continue; data = { text: [tt, tx].filter(Boolean).join('\n'), html: `${tt ? `<div><b>${esc(tt)}</b></div>` : ''}${tx.split('\n').map((l) => `<div>${esc(l) || '<br>'}</div>`).join('')}` }; h = Math.min(420, 90 + Math.ceil((tt.length + tx.length) / 34) * 20); }
        rows.push({ board_id: b.id, kind, x: col * (W + GAP), y, w: W, h, z: z++, data }); rowH = Math.max(rowH, h); col++; if (col === COLS) flush();
      }
      if (!rows.length) throw new Fail('Os cartões estavam vazios.');
      await q(db.from('board_items').insert(rows).select('id'));
      return `Acrescentei ${rows.length} ${rows.length === 1 ? 'cartão' : 'cartões'} ao board "${b.title}"${made} em ${p.name}.`;
    }
    case 'preparar_brainstorm': {
      const p = await findProject(db, a.projeto); const made = await ensureBrainstorm(db, p);
      return made.length ? `Pronto em ${p.name}: ${made.join(', ')}.` : `${p.name} já tinha o Brainstorm preparado.`;
    }
  }
  const m = await callMaq(name, a || {}, { db, q, findProject, norm, Fail }); if (m != null) return m;
  const ad = await callAd(name, a || {}, { db, q, findProject, norm, Fail }); if (ad != null) return ad;
  throw new Fail(`Ferramenta desconhecida: ${name}`);
}

// ---------- protocolo ----------
async function rpc(msg: any, db: SupabaseClient, me: string) {
  const { id, method, params } = msg || {};
  const ok = (result: unknown) => ({ jsonrpc: '2.0', id, result });
  const err = (code: number, message: string) => ({ jsonrpc: '2.0', id: id ?? null, error: { code, message } });
  if (!method) return err(-32600, 'Pedido inválido');
  if (method === 'initialize') return ok({ protocolVersion: VERSIONS.includes(params?.protocolVersion) ? params.protocolVersion : VERSIONS[0], capabilities: { tools: { listChanged: false } }, serverInfo: { name: 'portal-studio', title: 'PØRTAL Studio', version: '1.1.0' }, instructions: INSTRUCTIONS });
  if (method === 'ping') return ok({});
  if (method === 'tools/list') return ok({ tools: TOOLS });
  if (method === 'tools/call') {
    const name = params?.name; if (!TOOLS.some((t) => t.name === name)) return err(-32602, `Ferramenta desconhecida: ${name}`);
    try { return ok({ content: await (async () => { const r: any = await call(db, me, name, params?.arguments || {}); return Array.isArray(r) ? r : [{ type: 'text', text: r }]; })() }); }
    catch (e) { const m = e instanceof Fail ? e.message : `Erro inesperado: ${(e as Error)?.message || e}`; if (!(e instanceof Fail)) console.error(name, e); return ok({ content: [{ type: 'text', text: m }], isError: true }); }
  }
  if (method.startsWith('notifications/')) return null;
  if (['resources/list', 'prompts/list'].includes(method)) return ok(method === 'resources/list' ? { resources: [] } : { prompts: [] });
  return err(-32601, `Método não suportado: ${method}`);
}

Deno.serve(async (req) => {
  const url = new URL(req.url);
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (url.pathname.endsWith('/.well-known/oauth-protected-resource')) return json({ resource: RESOURCE, authorization_servers: [`${URL_BASE}/auth/v1`], bearer_methods_supported: ['header'], resource_name: 'PØRTAL Studio' });
  if (req.method === 'GET' || req.method === 'DELETE') return new Response(null, { status: 405, headers: { ...cors, Allow: 'POST' } });
  if (req.method !== 'POST') return new Response(null, { status: 405, headers: cors });
  const token = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '').trim();
  if (!token) return unauthorized();
  const db = createClient(URL_BASE, ANON, { auth: { persistSession: false, autoRefreshToken: false }, global: { headers: { Authorization: `Bearer ${token}` } }, db: { schema: 'studio' } });
  const { data: who, error } = await db.auth.getUser(token);
  if (error || !who?.user) return unauthorized();
  let body: any; try { body = await req.json(); } catch { return json({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'JSON inválido' } }, 400); }
  if (Array.isArray(body)) { const out = (await Promise.all(body.map((m) => rpc(m, db, who.user.id)))).filter(Boolean); return out.length ? json(out) : new Response(null, { status: 202, headers: cors }); }
  const out = await rpc(body, db, who.user.id);
  return out ? json(out) : new Response(null, { status: 202, headers: cors });
});

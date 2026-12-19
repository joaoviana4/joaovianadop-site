// Cérebro: ler o export do claude.ai (os ZIPs, ou os .json lá de dentro) e passar para a base de dados.
// Tudo acontece no browser: os ficheiros não passam por mais lado nenhum. Guarda-se só o texto
// (as mensagens do João e do Claude, e o texto dos anexos colados); ferramentas, "pensamento" e imagens ficam de fora.
import { unzipSync, strFromU8 } from 'fflate';
import { sb } from './cerebro-sb.js';

const MAX_ANEXO = 20000; // carateres de cada anexo de texto (ex.: uma mensagem colada para corrigir)
const MAX_MSG = 200000;

// ---------- ler os ficheiros ----------
export async function readExport(files) {
  const out = { conversations: [], projects: [], memories: null, skipped: [] };
  const take = (name, text) => {
    const base = name.split('/').pop();
    let j; try { j = JSON.parse(text); } catch { out.skipped.push(name); return; }
    if (base === 'conversations.json' && Array.isArray(j)) out.conversations.push(...j);
    else if (/(^|\/)projects\//.test(name) && j && j.uuid && 'docs' in j) out.projects.push(j);
    else if (base === 'projects.json' && Array.isArray(j)) out.projects.push(...j);
    else if (j && typeof j === 'object' && ('memory_files' in j || 'conversations_memory' in j)) out.memories = j;
    else if (Array.isArray(j) && j[0]?.chat_messages) out.conversations.push(...j);
    else out.skipped.push(name);
  };
  for (const f of files) {
    const buf = new Uint8Array(await f.arrayBuffer());
    if (/\.zip$/i.test(f.name) || (buf[0] === 0x50 && buf[1] === 0x4b)) {
      const z = unzipSync(buf, { filter: (e) => /\.json$/i.test(e.name) });
      for (const [name, data] of Object.entries(z)) take(name, strFromU8(data));
    } else take(f.name, await f.text());
  }
  // a mesma conversa em dois ficheiros: fica a mais recente
  const by = new Map();
  for (const c of out.conversations) { const o = by.get(c.uuid); if (!o || String(c.updated_at) > String(o.updated_at)) by.set(c.uuid, c); }
  out.conversations = [...by.values()];
  return out;
}

// o ramo principal da conversa: do fim para o início, pelos "pais" (as mensagens refeitas ficam de fora)
function mainBranch(msgs) {
  const list = [...(msgs || [])].sort((a, b) => String(a.created_at).localeCompare(String(b.created_at)));
  if (!list.length || !list.some((m) => m.parent_message_uuid)) return list;
  const byId = new Map(list.map((m) => [m.uuid, m]));
  const chain = []; const seen = new Set();
  for (let m = list[list.length - 1]; m && !seen.has(m.uuid); m = byId.get(m.parent_message_uuid)) { seen.add(m.uuid); chain.push(m); }
  chain.reverse();
  return chain.length >= list.length * 0.3 ? chain : list;
}
function msgText(m) {
  const parts = [];
  const blocks = Array.isArray(m.content) ? m.content : [];
  for (const b of blocks) if (b?.type === 'text' && b.text?.trim()) parts.push(b.text.trim());
  if (!parts.length && typeof m.text === 'string' && m.text.trim()) parts.push(m.text.trim());
  for (const a of m.attachments || []) {
    const t = String(a?.extracted_content || '').trim();
    if (t) parts.push(`[anexo: ${a.file_name || 'texto'}]\n${t.length > MAX_ANEXO ? t.slice(0, MAX_ANEXO) + ' […]' : t}`);
  }
  const s = parts.join('\n\n');
  return s.length > MAX_MSG ? s.slice(0, MAX_MSG) + ' […]' : s;
}
const anexos = (m) => [...(m.attachments || []).map((a) => a?.file_name), ...(m.files || []).map((f) => f?.file_name)].filter(Boolean).slice(0, 40);

// ---------- preparar as linhas ----------
export function prepare(ex) {
  const convs = []; const msgs = new Map(); let chars = 0;
  for (const c of ex.conversations) {
    if (!c?.uuid) continue;
    const ms = mainBranch(c.chat_messages).map((m, i) => ({ conversa_id: c.uuid, ordem: i, autor: m.sender === 'human' ? 'eu' : 'claude', texto: msgText(m), anexos: anexos(m), criada_em: m.created_at || null }))
      .filter((m) => m.texto || m.anexos.length);
    ms.forEach((m, i) => (m.ordem = i));
    const n = ms.reduce((s, m) => s + m.texto.length, 0); chars += n;
    convs.push({ id: c.uuid, origem: 'claude.ai', titulo: String(c.name || '').trim() || '(sem título)', resumo: String(c.summary || '').trim(), criada_em: c.created_at, atualizada_em: c.updated_at || c.created_at, n_mensagens: ms.length, n_carateres: n });
    msgs.set(c.uuid, ms);
  }
  const fichas = []; const projName = new Map();
  for (const p of ex.projects) {
    const name = String(p.name || '').trim(); if (!name || p.is_starter_project) continue;
    projName.set(p.uuid, name);
    const mem = ex.memories?.project_memories?.[p.uuid];
    const body = [p.description && `${p.description}`, p.prompt_template && `## Instruções do projeto no claude.ai\n\n${p.prompt_template}`, typeof mem === 'string' && mem.trim() && `## O que o Claude sabia deste projeto\n\n${mem.trim()}`, (p.docs || []).length && `## Documentos\n\n${p.docs.map((d) => `- ${d.filename}`).join('\n')}`].filter(Boolean).join('\n\n');
    fichas.push({ tipo: 'projeto', titulo: name, conteudo: body || '(Projeto do claude.ai, sem descrição.)', etiquetas: ['claude.ai'], _keep: true });
    for (const d of p.docs || []) if (String(d.content || '').trim()) fichas.push({ tipo: 'documento', titulo: `${name} · ${d.filename || 'documento'}`.slice(0, 160), conteudo: String(d.content), etiquetas: [name] });
  }
  const m = ex.memories;
  if (m?.conversations_memory?.trim()) fichas.push({ tipo: 'nota', titulo: 'Memória do Claude (geral)', conteudo: m.conversations_memory.trim(), etiquetas: ['memória'] });
  for (const f of m?.memory_files || []) {
    if (!String(f?.content || '').trim()) continue;
    let path = String(f.path || '').replace(/^\//, ''); let tag = 'memória';
    const pm = path.match(/^projects\/([0-9a-f-]{36})\/(.*)$/i);
    if (pm) { const pn = projName.get(pm[1]) || 'projeto'; path = `${pn} · ${pm[2]}`; tag = pn; }
    fichas.push({ tipo: 'nota', titulo: `Memória · ${path}`.slice(0, 160), conteudo: String(f.content).trim(), etiquetas: [tag] });
  }
  for (const f of fichas) chars += f.conteudo.length;
  // dentro da base de dados o texto ocupa ~2,5× (o texto, o índice de pesquisa e o resto)
  return { convs, msgs, fichas, chars, bytes: Math.round(chars * 2.6), skipped: ex.skipped };
}

// ---------- gravar ----------
async function ok(p) { const { data, error } = await p; if (error) throw new Error(error.message); return data; }
function chunks(rows, maxRows, maxChars) {
  const out = []; let cur = []; let n = 0;
  for (const r of rows) { const l = (r.texto || r.conteudo || '').length + 200; if (cur.length && (cur.length >= maxRows || n + l > maxChars)) { out.push(cur); cur = []; n = 0; } cur.push(r); n += l; }
  if (cur.length) out.push(cur);
  return out;
}

// Grava o que é novo ou mudou. O que o João (ou o Claude) mudou depois no cérebro — projeto, etiquetas, resumo
// reescrito, fichas de projeto — não é pisado. onStep(texto, fração) mostra o progresso.
export async function save(prep, onStep = () => {}) {
  onStep('A ver o que já está no cérebro…', 0);
  const have = new Map();
  for (let from = 0; ; from += 1000) {
    const rows = await ok(sb.from('cerebro_conversas').select('id, atualizada_em, n_mensagens, resumo').range(from, from + 999));
    rows.forEach((r) => have.set(r.id, r)); if (rows.length < 1000) break;
  }
  const fresh = prep.convs.filter((c) => !have.has(c.id));
  const changed = prep.convs.filter((c) => { const h = have.get(c.id); return h && (new Date(h.atualizada_em).getTime() !== new Date(c.atualizada_em).getTime() || h.n_mensagens !== c.n_mensagens); });
  const todo = [...fresh, ...changed];
  const allMsgs = todo.flatMap((c) => prep.msgs.get(c.id) || []);
  const total = todo.length + allMsgs.length + prep.fichas.length || 1; let done = 0;
  const tick = (n, what) => { done += n; onStep(what, Math.min(1, done / total)); };

  // por grupos: primeiro a conversa com 0 mensagens, depois as mensagens, e só no fim o número certo.
  // Se parar a meio, na importação seguinte essas conversas não batem certo e são refeitas.
  for (let i = 0; i < todo.length; i += 40) {
    const group = todo.slice(i, i + 40);
    const gFresh = group.filter((c) => !have.has(c.id)); const gChanged = group.filter((c) => have.has(c.id));
    if (gFresh.length) await ok(sb.from('cerebro_conversas').insert(gFresh.map((c) => ({ ...c, n_mensagens: 0 }))).select('id'));
    for (const c of gChanged) {
      const h = have.get(c.id);
      await ok(sb.from('cerebro_conversas').update({ titulo: c.titulo, criada_em: c.criada_em, atualizada_em: c.atualizada_em, n_mensagens: 0, importada_em: new Date().toISOString(), ...(h.resumo ? {} : { resumo: c.resumo }) }).eq('id', c.id).select('id'));
      await ok(sb.from('cerebro_mensagens').delete().eq('conversa_id', c.id));
    }
    tick(group.length, 'A gravar as conversas…');
    for (const part of chunks(group.flatMap((c) => prep.msgs.get(c.id) || []), 400, 1200000)) { await ok(sb.from('cerebro_mensagens').insert(part).select('id')); tick(part.length, 'A gravar as mensagens…'); }
    await ok(sb.from('cerebro_conversas').upsert(group.map((c) => ({ id: c.id, n_mensagens: c.n_mensagens, n_carateres: c.n_carateres })), { onConflict: 'id' }).select('id'));
  }

  // fichas: as de projeto só se criam (podem já ter sido completadas); documentos e memórias atualizam-se
  const keep = prep.fichas.filter((f) => f._keep).map(({ _keep, ...f }) => f);
  const upd = prep.fichas.filter((f) => !f._keep).map((f) => ({ ...f, atualizada_em: new Date().toISOString() }));
  for (const part of chunks(keep, 100, 900000)) { await ok(sb.from('cerebro_fichas').upsert(part, { onConflict: 'tipo,titulo', ignoreDuplicates: true }).select('id')); tick(part.length, 'A gravar as fichas…'); }
  for (const part of chunks(upd, 100, 900000)) { await ok(sb.from('cerebro_fichas').upsert(part, { onConflict: 'tipo,titulo' }).select('id')); tick(part.length, 'A gravar as fichas…'); }
  onStep('Pronto.', 1);
  return { novas: fresh.length, atualizadas: changed.length, iguais: prep.convs.length - todo.length, mensagens: allMsgs.length, fichas: prep.fichas.length };
}

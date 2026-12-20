// Cérebro (joaovianadop.com/cerebro/): as conversas com o Claude como pontos num gato 3D (cerebro3d.js), com pesquisa.
// Cada pixel de cor é uma mensagem; as de uma conversa ficam juntas, e cada projeto ocupa uma região (3D, a rodar). Ao escrever na barra,
// acendem-se as conversas que batem certo (título, resumo e, no servidor, o texto todo das mensagens).
// Só o dono vê (RLS: studio.cerebro_e_dono). Dados: cerebro_conversas, cerebro_mensagens, cerebro_fichas.
// Página à parte do Studio (build-cerebro.sh): só partilha a base de dados. Entra-se com email e palavra-passe.
import './cerebro.css';
import { sb, esc, $, toast } from './cerebro-sb.js';
import { createBrain } from './cerebro3d.js';

const app = $('#app');
const PALETTE = ['#ff7a45', '#4f8cff', '#ff4fa3', '#3fd0ff', '#38e0a0', '#b18cff', '#ffd23f', '#ff5d6c', '#22c7b8', '#9fb3ff', '#ff9f1c', '#7ae582'];
const NONE = 'Sem projeto';
const norm = (s) => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const fmtDay = (iso) => (iso ? new Date(iso).toLocaleDateString('pt-PT', { day: 'numeric', month: 'short', year: 'numeric' }) : '');
const projOf = (c) => c.projeto || c.projeto_claude || NONE;

const S = { convs: [], fichas: 0, proj: new Map(), open: null, hits: null, serverHits: null, focus: null, hover: null, projFilter: null, q: '', results: [], only: null };

// ---------- arranque ----------
async function boot() {
  const { data: { session } } = await sb.auth.getSession();
  if (!session) return login();
  const { data: dono, error } = await sb.rpc('cerebro_e_dono');
  if (error) { app.innerHTML = `<main class="cb-msg"><h1>Cérebro</h1><p>Sem ligação (${esc(error.message)}).</p><button type="button" class="cb-btn" onclick="location.reload()">Tentar outra vez</button></main>`; return; }
  if (!dono) { app.innerHTML = '<main class="cb-msg"><h1>Cérebro</h1><p>Este cérebro é privado.</p><button type="button" class="cb-btn" data-out>Sair</button></main>'; $('[data-out]').onclick = async () => { await sb.auth.signOut(); login(); }; return; }
  shell();
  await load();
}

function login() {
  app.innerHTML = `<main class="cb-msg"><form class="cb-login" data-login>
    <h1>Cérebro</h1>
    <label class="cb-field">Email <input type="email" name="email" autocomplete="username" required autofocus></label>
    <label class="cb-field">Palavra-passe <input type="password" name="pw" autocomplete="current-password" required></label>
    <p class="cb-err" data-err hidden></p>
    <button type="submit" class="cb-btn">Entrar</button>
  </form></main>`;
  const f = $('[data-login]');
  f.onsubmit = async (e) => {
    e.preventDefault(); const b = f.querySelector('button'); b.disabled = true;
    const { error } = await sb.auth.signInWithPassword({ email: f.email.value.trim(), password: f.pw.value });
    b.disabled = false;
    if (error) { const el = $('[data-err]'); el.hidden = false; el.textContent = /invalid/i.test(error.message) ? 'Email ou palavra-passe errados.' : error.message; return; }
    boot();
  };
}

function shell() {
  app.innerHTML = `
  <main class="cb">
    <canvas class="cb-canvas" aria-label="Mapa das conversas: o Peño, um gato feito de pontos"></canvas>
    <header class="cb-top">
      <div class="cb-brand"><b>Cérebro</b><span class="cb-count" data-count></span></div>
      <div class="cb-actions">
        <button type="button" class="cb-btn" data-stats>Estatísticas</button>
        <button type="button" class="cb-btn" data-fichas>Fichas</button>
        <button type="button" class="cb-btn" data-import>Importar</button>
        <button type="button" class="cb-btn ghost" data-out title="Sair">Sair</button>
      </div>
    </header>
    <div class="cb-legend" data-legend></div>
    <div class="cb-tip" data-tip hidden></div>
    <section class="cb-search">
      <div class="cb-results" data-results hidden></div>
      <label class="cb-bar">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>
        <input type="search" placeholder="Procurar nas conversas… (ex.: Nazaré, &quot;quem foi ao mar perdeu&quot;)" autocomplete="off" spellcheck="false" data-q>
        <span class="cb-n" data-n></span>
      </label>
    </section>
    <aside class="cb-panel" data-panel hidden></aside>
  </main>`;
  const q = $('[data-q]');
  let t = 0;
  q.addEventListener('input', () => { S.q = q.value.trim(); localFilter(); clearTimeout(t); t = setTimeout(serverSearch, 260); });
  q.addEventListener('keydown', (e) => { if (e.key === 'Escape') { q.value = ''; S.q = ''; localFilter(); serverSearch(); } if (e.key === 'Enter' && S.results[0]) openConv(S.results[0].id); });
  $('[data-import]').onclick = openImport;
  $('[data-fichas]').onclick = openFichas;
  $('[data-stats]').onclick = openStats;
  $('[data-out]').onclick = async () => { await sb.auth.signOut(); login(); };
  initCanvas();
}

async function load() {
  const all = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await sb.from('cerebro_conversas').select('id, titulo, resumo, projeto, projeto_claude, etiquetas, criada_em, atualizada_em, n_mensagens, origem').order('criada_em').range(from, from + 999);
    if (error) { toast(error.message); break; }
    all.push(...data); if (data.length < 1000) break;
  }
  S.convs = all;
  const { count } = await sb.from('cerebro_fichas').select('id', { count: 'exact', head: true });
  S.fichas = count || 0;
  // cores por projeto (os maiores primeiro)
  const sizes = new Map(); all.forEach((c) => sizes.set(projOf(c), (sizes.get(projOf(c)) || 0) + 1));
  const order = [...sizes.entries()].sort((a, b) => (a[0] === NONE) - (b[0] === NONE) || b[1] - a[1]);
  S.proj = new Map(order.map(([p, n], i) => [p, { n, m: 0, color: p === NONE ? '#c9cbd6' : PALETTE[i % PALETTE.length] }]));
  all.forEach((c) => { S.proj.get(projOf(c)).m += c.n_mensagens || 0; }); // mensagens de cada projeto (a lista à esquerda)
  const hoje = todayConvs().length;
  $('[data-count]').textContent = all.length ? `${all.length} conversas · ${S.fichas} fichas${hoje ? ` · ${hoje} hoje` : ''}` : 'vazio';
  legend();
  layout();
  if (!all.length) emptyHint();
  localFilter();
}

function emptyHint() {
  const r = $('[data-results]');
  r.hidden = false;
  r.innerHTML = '<div class="cb-empty"><b>O cérebro ainda está vazio.</b><br>Carrega os ZIPs do export do claude.ai em <button type="button" class="cb-link" data-imp2>Importar</button>.</div>';
  r.querySelector('[data-imp2]').onclick = openImport;
}

function legend() {
  const el = $('[data-legend]');
  // os projetos com mais mensagens primeiro (as cores e o sítio no gato seguem a ordem do mapa)
  const items = [...S.proj.entries()].sort((a, b) => (a[0] === NONE) - (b[0] === NONE) || b[1].m - a[1].m).slice(0, 14);
  el.innerHTML = items.map(([p, v]) => `<button type="button" class="cb-chip${S.projFilter === p ? ' on' : ''}" data-p="${esc(p)}" style="--c:${v.color}" title="${v.m.toLocaleString('pt-PT')} ${v.m === 1 ? 'mensagem' : 'mensagens'}"><i></i>${esc(p)} <span>${v.m.toLocaleString('pt-PT')}</span></button>`).join('');
  el.querySelectorAll('[data-p]').forEach((b) => (b.onclick = () => { S.projFilter = S.projFilter === b.dataset.p ? null : b.dataset.p; legend(); localFilter(); }));
}

// ---------- o cérebro (3D: cerebro3d.js) ----------
let brain = null;
function initCanvas() {
  brain = createBrain($('.cb-canvas'), { onHover: (c, e) => tip(e, c), onClick: (c) => openConv(c.id), onGrumpy: () => toast('O Peño não gosta que lhe mexam.') });
  addEventListener('resize', () => draw());
}
// as conversas por projeto (os maiores primeiro) e por data: cada projeto fica numa região
function layout() {
  const order = [...S.proj.keys()];
  const sorted = [...S.convs].sort((a, b) => order.indexOf(projOf(a)) - order.indexOf(projOf(b)) || String(a.criada_em).localeCompare(String(b.criada_em)));
  brain.setData(sorted, (c) => ({ color: S.proj.get(projOf(c))?.color || '#fff', group: projOf(c) }));
  draw();
}
const matches = (c) => (!S.only || S.only.has(c.id)) && (!S.projFilter || projOf(c) === S.projFilter) && (!S.hits || S.hits.has(c.id) || S.serverHits?.has(c.id));
function draw() {
  if (!brain) return;
  // aberta: a conversa do painel (fica só ela acesa, com um ponto); focus: a da lista por baixo do rato
  brain.update({ match: S.hits || S.projFilter || S.only ? matches : null, focus: S.focus, open: S.open });
  // no ecrã largo, a lista e o painel ficam à direita: o cérebro chega-se para a esquerda
  const wide = innerWidth >= 1000;
  const panelOn = !$('[data-panel]')?.hidden, resOn = !$('[data-results]')?.hidden;
  brain.setInset(wide ? (panelOn ? 480 : resOn ? 400 : 0) : 0);
}
function tip(e, c) {
  const el = $('[data-tip]'); if (!el) return;
  if (!c || !e) { el.hidden = true; return; }
  el.hidden = false;
  el.innerHTML = `<b>${esc(c.titulo || '(sem título)')}</b><span>${esc(fmtDay(c.criada_em))} · ${esc(projOf(c))} · ${c.n_mensagens} mensagens</span>`;
  const r = $('.cb-canvas').getBoundingClientRect();
  el.style.left = `${Math.min(r.width - 290, e.clientX - r.left + 14)}px`; el.style.top = `${Math.min(r.height - 70, e.clientY - r.top + 14)}px`;
}

// ---------- pesquisa ----------
function localFilter() {
  const words = norm(S.q).replace(/["']/g, ' ').split(/\s+/).filter((w) => w && !w.startsWith('-'));
  if (!words.length) { S.hits = null; S.serverHits = null; renderResults(); draw(); return; }
  // cada palavra tem de começar uma palavra do título, resumo, projeto ou etiquetas ("mar" não acende "amar")
  const res = words.map((w) => new RegExp(`(^|[^a-z0-9])${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`));
  S.hits = new Set(S.convs.filter((c) => { const h = norm(`${c.titulo} ${c.resumo} ${projOf(c)} ${(c.etiquetas || []).join(' ')}`); return res.every((r) => r.test(h)); }).map((c) => c.id));
  renderResults(); draw();
}
let searchSeq = 0;
async function serverSearch() {
  const q = S.q; const seq = ++searchSeq;
  if (!q) { S.serverHits = null; S.results = []; renderResults(); draw(); return; }
  const { data, error } = await sb.rpc('cerebro_pesquisar', { q, limite: 300 });
  if (seq !== searchSeq) return;
  if (error) { toast(error.message); return; }
  S.serverHits = new Set(data.map((r) => r.conversa_id));
  S.serverRows = data;
  renderResults(); draw();
}
function renderResults() {
  const el = $('[data-results]'); const n = $('[data-n]'); if (!el) return;
  if (!S.q && !S.projFilter) { el.hidden = true; n.textContent = ''; S.results = []; return; }
  const rows = new Map();
  for (const r of S.serverRows && S.q ? S.serverRows : []) if (S.serverHits) rows.set(r.conversa_id, { id: r.conversa_id, trecho: r.trecho });
  for (const c of S.convs) if (S.hits?.has(c.id) && !rows.has(c.id)) rows.set(c.id, { id: c.id, trecho: '' });
  if (!S.q && S.projFilter) S.convs.filter((c) => projOf(c) === S.projFilter).reverse().forEach((c) => rows.set(c.id, { id: c.id, trecho: '' }));
  const byId = new Map(S.convs.map((c) => [c.id, c]));
  S.results = [...rows.values()].filter((r) => byId.has(r.id) && (!S.projFilter || projOf(byId.get(r.id)) === S.projFilter));
  n.textContent = S.results.length ? `${S.results.length}` : (S.q ? '0' : '');
  if (!S.results.length) { el.hidden = !S.q; el.innerHTML = S.q ? '<div class="cb-empty">Nada encontrado. Tenta outra palavra.</div>' : ''; return; }
  el.hidden = false;
  el.innerHTML = S.results.slice(0, 60).map((r) => { const c = byId.get(r.id); const col = S.proj.get(projOf(c))?.color; return `<button type="button" class="cb-res" data-id="${c.id}" style="--c:${col}"><i></i><span class="cb-res-t">${esc(c.titulo)}</span><span class="cb-res-m">${esc(fmtDay(c.criada_em))} · ${esc(projOf(c))}</span>${r.trecho ? `<span class="cb-res-s">${mark(r.trecho)}</span>` : ''}</button>`; }).join('');
  el.querySelectorAll('[data-id]').forEach((b) => { b.onclick = () => openConv(b.dataset.id); b.onmouseenter = () => { S.focus = b.dataset.id; draw(); }; b.onmouseleave = () => { S.focus = null; draw(); }; });
}
// «» do servidor → destaque
const mark = (s) => esc(String(s).replace(/\s+/g, ' ')).replace(/«/g, '<mark>').replace(/»/g, '</mark>');

// ---------- painel ----------
function panel(html) {
  S.open = null; S.only = null; // fichas e importar: nenhuma conversa aberta (openConv volta a pôr a sua)
  const el = $('[data-panel]'); el.hidden = false;
  el.innerHTML = `<button type="button" class="cb-x" aria-label="Fechar" data-close>×</button>${html}`;
  el.querySelector('[data-close]').onclick = closePanel;
  el.scrollTop = 0;
  draw();
  return el;
}
function closePanel() { const el = $('[data-panel]'); el.hidden = true; el.innerHTML = ''; S.focus = null; S.open = null; S.only = null; draw(); }
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('[data-panel]')?.hidden && document.activeElement?.dataset?.q === undefined) closePanel(); });

// pouco markdown: **negrito**, títulos e quebras de linha (o texto é sempre escapado antes)
const md = (s) => esc(s).replace(/^#{1,4} (.+)$/gm, '<b class="cb-h">$1</b>').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');

async function openConv(id) {
  const c = S.convs.find((x) => x.id === id); if (!c) return;
  const projs = [...S.proj.keys()].filter((p) => p !== NONE);
  const el = panel(`
    <div class="cb-meta" style="--c:${S.proj.get(projOf(c))?.color}"><i></i>${esc(fmtDay(c.criada_em))} · ${c.n_mensagens} mensagens · ${esc(c.origem)}</div>
    <h2 class="cb-title">${esc(c.titulo)}</h2>
    <label class="cb-field">Projeto <input list="cb-projs" value="${esc(c.projeto || '')}" placeholder="${esc(c.projeto_claude || 'Sem projeto')}" data-proj><datalist id="cb-projs">${projs.map((p) => `<option value="${esc(p)}">`).join('')}</datalist></label>
    ${c.resumo ? `<div class="cb-sum">${md(c.resumo)}</div>` : '<p class="cb-dim">Sem resumo.</p>'}
    <div class="cb-row"><button type="button" class="cb-btn" data-read>Ler a conversa</button>${c.origem === 'claude.ai' ? `<a class="cb-btn ghost" href="https://claude.ai/chat/${esc(c.id)}" target="_blank" rel="noopener">Abrir no Claude</a>` : ''}</div>
    <div data-msgs></div>`);
  S.open = id; draw(); // no mapa: só esta conversa, com um ponto, e o cérebro roda até ela
  const inp = el.querySelector('[data-proj]');
  inp.addEventListener('change', async () => {
    const v = inp.value.trim() || null;
    const { error } = await sb.from('cerebro_conversas').update({ projeto: v }).eq('id', c.id);
    if (error) return toast(error.message);
    c.projeto = v; toast('Projeto mudado.'); await load(); S.open = c.id; draw();
  });
  el.querySelector('[data-read]').onclick = async (ev) => {
    ev.target.disabled = true; ev.target.textContent = 'A carregar…';
    const { data, error } = await sb.from('cerebro_mensagens').select('ordem, autor, texto, anexos').eq('conversa_id', c.id).order('ordem').limit(2000);
    ev.target.remove();
    if (error) return toast(error.message);
    const words = norm(S.q).replace(/["']/g, ' ').split(/\s+/).filter((w) => w.length > 2 && !w.startsWith('-'));
    const box = el.querySelector('[data-msgs]');
    box.innerHTML = data.map((m) => { const long = m.texto.length > 3000; return `<div class="cb-msgx ${m.autor}"><span class="cb-who">${m.autor === 'eu' ? 'Eu' : 'Claude'}${m.anexos?.length ? ` · ${esc(m.anexos.join(', '))}` : ''}</span><div class="cb-txt${long ? ' cut' : ''}">${hl(m.texto, words)}</div>${long ? '<button type="button" class="cb-link" data-more>Ver tudo</button>' : ''}</div>`; }).join('') || '<p class="cb-dim">Sem mensagens guardadas.</p>';
    box.querySelectorAll('[data-more]').forEach((b) => (b.onclick = () => { b.previousElementSibling.classList.remove('cut'); b.remove(); }));
    box.querySelector('mark')?.scrollIntoView({ block: 'center' });
  };
}
function hl(text, words) {
  let h = esc(text);
  if (words.length) {
    const re = new RegExp(`(${words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi');
    // compara sem acentos: marca as palavras cuja forma sem acentos contém o que se procurou
    h = h.replace(/[\p{L}\p{N}]+/gu, (tok) => (re.test(norm(tok)) ? `<mark>${tok}</mark>` : tok)); re.lastIndex = 0;
  }
  return h;
}

// ---------- estatísticas ----------
// Conta mensagens, não conversas: uma conversa de 3 mensagens não pesa o mesmo que uma de 150.
// Cada mensagem conta no dia em que foi trocada (hora de Lisboa, no servidor): continuar hoje uma
// conversa antiga só soma as mensagens novas. Os projetos e temas são os da conversa a que pertencem.
const isoDay = (iso) => { const d = new Date(iso); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const monthName = (k) => { const [y, m] = k.split('-').map(Number); const t = new Date(y, m - 1, 1).toLocaleDateString('pt-PT', { month: 'long', year: 'numeric' }); return t.charAt(0).toUpperCase() + t.slice(1); };
const lastOf = (c) => c.atualizada_em || c.criada_em;
const todayConvs = () => { const k = isoDay(new Date()); return S.convs.filter((c) => isoDay(lastOf(c)) === k); };
const nTxt = (n, um, muitos) => `${n.toLocaleString('pt-PT')} ${n === 1 ? um : muitos}`;
const nMsg = (n) => nTxt(n, 'mensagem', 'mensagens');
async function loadDias() {
  const out = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await sb.rpc('cerebro_mensagens_por_dia').range(from, from + 999);
    // sem a função no servidor: cada conversa conta toda no dia em que começou
    if (error) return S.convs.map((c) => ({ conversa_id: c.id, dia: isoDay(c.criada_em), n: c.n_mensagens || 0 }));
    out.push(...data); if (data.length < 1000) break;
  }
  return out;
}
// mensagens de cada conversa num conjunto de dias: Map id → n
function perConv(rows) {
  const m = new Map(); rows.forEach((r) => m.set(r.conversa_id, (m.get(r.conversa_id) || 0) + r.n)); return m;
}
const sumOf = (m) => [...m.values()].reduce((s, n) => s + n, 0);
function topOf(m, byId, key, k) {
  const t = new Map(); m.forEach((n, id) => { const c = byId.get(id); if (c) [].concat(key(c) || []).forEach((v) => v && t.set(v, (t.get(v) || 0) + n)); });
  return [...t.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'pt')).slice(0, k);
}
// projetos (com a cor do mapa) e temas (as etiquetas), com as mensagens de cada um; os que têm mais primeiro
const temas = (m, byId, np, nt) => {
  const ps = topOf(m, byId, projOf, np).map(([p, n]) => `<span class="cb-tema" style="--c:${S.proj.get(p)?.color}"><i></i>${esc(p)} <b>${n.toLocaleString('pt-PT')}</b></span>`);
  const ts = topOf(m, byId, (c) => c.etiquetas, nt).map(([t, n]) => `<span class="cb-tema t">${esc(t)} <b>${n.toLocaleString('pt-PT')}</b></span>`);
  return ps.length || ts.length ? `<div class="cb-temas">${ps.join('')}${ts.join('')}</div>` : '';
};
// as conversas de um período, com as mensagens desse período; as que têm mais primeiro
const convRows = (m, byId, suf = '') => [...m.entries()].filter(([id]) => byId.has(id)).sort((a, b) => b[1] - a[1])
  .map(([id, n]) => { const c = byId.get(id); return `<button type="button" class="cb-res" data-id="${c.id}" style="--c:${S.proj.get(projOf(c))?.color}"><i></i><span class="cb-res-t">${esc(c.titulo || '(sem título)')}</span><span class="cb-res-m">${esc(fmtDay(c.criada_em))} · ${esc(projOf(c))} · ${nMsg(n)}${suf}</span></button>`; }).join('');
function wireRows(box) {
  box.querySelectorAll('[data-id]').forEach((b) => { b.onclick = () => openConv(b.dataset.id); b.onmouseenter = () => { S.focus = b.dataset.id; draw(); }; b.onmouseleave = () => { S.focus = null; draw(); }; });
}
async function openStats() {
  const tok = String((S.statsTok = (S.statsTok || 0) + 1));
  const el = panel(`<h2 class="cb-title">Estatísticas</h2><div data-stbox="${tok}"><p class="cb-dim">A contar as mensagens…</p></div>`);
  const all = await loadDias();
  const box = el.querySelector(`[data-stbox="${tok}"]`); if (!box) return; // entretanto abriu-se outra coisa
  const byId = new Map(S.convs.map((c) => [c.id, c]));
  const rows = all.filter((r) => r.n > 0 && byId.has(r.conversa_id));
  const tk = isoDay(new Date());
  const hoje = perConv(rows.filter((r) => r.dia === tk)); const nHoje = sumOf(hoje);
  const months = new Map(); rows.forEach((r) => { const k = r.dia.slice(0, 7); if (!months.has(k)) months.set(k, []); months.get(k).push(r); });
  const keys = [...months.keys()].sort().reverse();
  const perMonth = new Map(keys.map((k) => [k, perConv(months.get(k))]));
  const max = Math.max(1, ...keys.map((k) => sumOf(perMonth.get(k))));
  const lastDay = rows.reduce((d, r) => (r.dia > d ? r.dia : d), '');
  box.innerHTML = `${rows.length ? `<p class="cb-dim">${nMsg(rows.reduce((s, r) => s + r.n, 0))} desde ${esc(monthName(keys[keys.length - 1]).toLowerCase())}.</p>` : ''}
    <h3 class="cb-sub">Hoje</h3>
    ${nHoje ? `<p class="cb-big"><b>${nHoje.toLocaleString('pt-PT')}</b>${nHoje === 1 ? 'mensagem trocada' : 'mensagens trocadas'}</p>
      ${temas(hoje, byId, 4, 8)}<div data-hoje>${convRows(hoje, byId, ' hoje')}</div>`
    : `<p>Hoje ainda não há mensagens guardadas.</p>${lastDay ? `<p class="cb-dim">As últimas são de ${esc(fmtDay(`${lastDay}T12:00:00`))}.</p>` : ''}`}
    <h3 class="cb-sub">Por mês</h3>
    ${keys.map((k) => { const n = sumOf(perMonth.get(k)); return `<div class="cb-mo">
      <button type="button" class="cb-mo-h" data-m="${k}" aria-expanded="false">
        <span class="cb-mo-l">${esc(monthName(k))}</span><span class="cb-mo-n"><b>${n.toLocaleString('pt-PT')}</b> ${n === 1 ? 'mensagem' : 'mensagens'}</span>
        <span class="cb-mo-bar"><i style="width:${Math.max(2, Math.round((n / max) * 100))}%"></i></span>
      </button>${temas(perMonth.get(k), byId, 3, 5)}<div class="cb-mo-list" hidden></div></div>`; }).join('') || '<p class="cb-dim">Ainda não há mensagens.</p>'}`;
  // no mapa: os pontos das conversas com mensagens de hoje; ao abrir um mês, os desse mês
  const showToday = () => { S.only = hoje.size ? new Set(hoje.keys()) : null; draw(); };
  showToday();
  const today = box.querySelector('[data-hoje]'); if (today) wireRows(today);
  box.querySelectorAll('[data-m]').forEach((b) => (b.onclick = () => {
    const open = b.getAttribute('aria-expanded') === 'true';
    box.querySelectorAll('[data-m]').forEach((o) => { o.setAttribute('aria-expanded', 'false'); const l = o.parentElement.querySelector('.cb-mo-list'); l.hidden = true; l.innerHTML = ''; });
    if (open) return showToday();
    const m = perMonth.get(b.dataset.m); const l = b.parentElement.querySelector('.cb-mo-list');
    b.setAttribute('aria-expanded', 'true'); l.hidden = false; l.innerHTML = convRows(m, byId); wireRows(l);
    S.only = new Set(m.keys()); draw();
  }));
}

// ---------- fichas ----------
const TIPO = { estilo: 'Como escrevo', projeto: 'Projetos', pessoa: 'Pessoas', nota: 'Notas e memórias', documento: 'Documentos' };
async function openFichas() {
  const { data, error } = await sb.from('cerebro_fichas').select('id, tipo, titulo, atualizada_em').order('titulo');
  if (error) return toast(error.message);
  const groups = Object.keys(TIPO).map((t) => [t, data.filter((f) => f.tipo === t)]).filter(([, l]) => l.length);
  const el = panel(`<h2 class="cb-title">Fichas</h2><p class="cb-dim">O que o Claude lê antes de trabalhar contigo. Podes corrigir qualquer uma.</p>
    <button type="button" class="cb-btn" data-new>Nova ficha</button>
    ${groups.map(([t, l]) => `<h3 class="cb-sub">${TIPO[t]} <span>${l.length}</span></h3>${l.map((f) => `<button type="button" class="cb-res" data-f="${f.id}"><span class="cb-res-t">${esc(f.titulo)}</span><span class="cb-res-m">${esc(fmtDay(f.atualizada_em))}</span></button>`).join('')}`).join('') || '<p class="cb-dim">Ainda não há fichas.</p>'}`);
  el.querySelectorAll('[data-f]').forEach((b) => (b.onclick = () => openFicha(b.dataset.f)));
  el.querySelector('[data-new]').onclick = () => editFicha({ tipo: 'estilo', titulo: 'Como o João escreve', conteudo: '' });
}
async function openFicha(id) {
  const { data: f, error } = await sb.from('cerebro_fichas').select('*').eq('id', id).single();
  if (error) return toast(error.message);
  editFicha(f);
}
function editFicha(f) {
  const el = panel(`<button type="button" class="cb-link" data-back>← Fichas</button>
    <label class="cb-field">Tipo <select data-tipo>${Object.entries(TIPO).map(([k, v]) => `<option value="${k}"${f.tipo === k ? ' selected' : ''}>${v}</option>`).join('')}</select></label>
    <label class="cb-field">Título <input data-titulo value="${esc(f.titulo)}"></label>
    <textarea class="cb-area" data-conteudo spellcheck="false">${esc(f.conteudo)}</textarea>
    <div class="cb-row"><button type="button" class="cb-btn" data-save>Guardar</button></div>`);
  el.querySelector('[data-back]').onclick = openFichas;
  el.querySelector('[data-save]').onclick = async () => {
    const row = { tipo: el.querySelector('[data-tipo]').value, titulo: el.querySelector('[data-titulo]').value.trim(), conteudo: el.querySelector('[data-conteudo]').value, atualizada_em: new Date().toISOString() };
    if (!row.titulo) return toast('Falta o título.');
    const { error } = f.id ? await sb.from('cerebro_fichas').update(row).eq('id', f.id) : await sb.from('cerebro_fichas').insert(row);
    if (error) return toast(/duplicate/.test(error.message) ? 'Já há uma ficha com esse título.' : error.message);
    toast('Ficha guardada.'); openFichas();
  };
}

// ---------- importar ----------
function openImport() {
  const el = panel(`<h2 class="cb-title">Importar conversas</h2>
    <p>No claude.ai: <b>Settings → Privacy → Export data</b>. Chega um email com links para vários ZIPs: descarrega <b>conversations</b>, <b>projects</b> e <b>memories</b> (e, se quiseres, <b>claude_code_cloud</b>) e escolhe-os aqui, sem os abrir.</p>
    <p class="cb-dim">Os ficheiros são lidos neste browser e só o texto vai para a tua base de dados. Podes importar outra vez sempre que quiseres: entra só o que é novo ou continuou, e o que já organizaste fica como está.</p>
    <label class="cb-drop" data-drop><input type="file" multiple accept=".zip,.json,application/zip,application/json" data-file hidden><span>Escolher ou largar aqui os ZIPs</span></label>
    <div data-plan></div>`);
  const input = el.querySelector('[data-file]'); const drop = el.querySelector('[data-drop]');
  input.onchange = () => input.files.length && plan([...input.files]);
  drop.addEventListener('dragover', (e) => { e.preventDefault(); drop.classList.add('over'); });
  drop.addEventListener('dragleave', () => drop.classList.remove('over'));
  drop.addEventListener('drop', (e) => { e.preventDefault(); drop.classList.remove('over'); if (e.dataTransfer.files.length) plan([...e.dataTransfer.files]); });
  async function plan(files) {
    const box = el.querySelector('[data-plan]'); box.innerHTML = '<p class="cb-dim">A ler os ficheiros…</p>';
    try {
      const { readExport, prepare, save } = await import('./cerebro-import.js');
      const ex = await readExport(files); const p = prepare(ex);
      const mb = (p.bytes / 1048576).toFixed(p.bytes > 10485760 ? 0 : 1);
      if (!p.convs.length && !p.fichas.length) { box.innerHTML = '<p class="cb-err">Não encontrei conversas nestes ficheiros. São os ZIPs do export do claude.ai?</p>'; return; }
      box.innerHTML = `<div class="cb-plan"><b>${p.convs.length} conversas</b> · ${p.convs.reduce((s, c) => s + c.n_mensagens, 0)} mensagens<br>${p.fichas.filter((f) => f.tipo === 'projeto').length} projetos · ${p.fichas.filter((f) => f.tipo === 'documento').length} documentos · ${p.fichas.filter((f) => f.tipo === 'nota').length} memórias<br><span class="cb-dim">Vai ocupar cerca de ${mb} MB no Supabase (o plano gratuito tem 500 MB).</span></div>
        <div class="cb-row"><button type="button" class="cb-btn" data-go>Importar</button></div><div class="cb-prog" hidden><i></i></div><p class="cb-dim" data-step></p>`;
      box.querySelector('[data-go]').onclick = async (ev) => {
        ev.target.disabled = true; const bar = box.querySelector('.cb-prog'); bar.hidden = false;
        try {
          const r = await save(p, (txt, f) => { box.querySelector('[data-step]').textContent = txt; bar.firstElementChild.style.width = `${Math.round(f * 100)}%`; });
          box.querySelector('[data-step]').textContent = `Pronto: ${r.novas} conversas novas, ${r.atualizadas} atualizadas, ${r.iguais} já estavam. ${r.fichas} fichas.`;
          await load();
        } catch (e) { ev.target.disabled = false; box.querySelector('[data-step]').innerHTML = `<span class="cb-err">Parou: ${esc(e.message)}. Podes carregar outra vez em Importar: continua de onde ficou.</span>`; }
      };
    } catch (e) { box.innerHTML = `<p class="cb-err">Não consegui ler: ${esc(e.message)}</p>`; }
  }
}

boot();

// Cérebro (joaovianadop.com/cerebro/): as conversas com o Claude como pontos num cérebro, com pesquisa.
// Cada ponto é uma conversa; as do mesmo projeto ficam juntas e com a mesma cor. Ao escrever na barra,
// acendem-se as conversas que batem certo (título, resumo e, no servidor, o texto todo das mensagens).
// Só o dono vê (RLS: studio.cerebro_e_dono). Dados: cerebro_conversas, cerebro_mensagens, cerebro_fichas.
// Página à parte do Studio (build-cerebro.sh): só partilha a base de dados. Entra-se com email e palavra-passe.
import './cerebro.css';
import { sb, esc, $, toast } from './cerebro-sb.js';

const app = $('#app');
const PALETTE = ['#ff7a45', '#4f8cff', '#ff4fa3', '#3fd0ff', '#38e0a0', '#b18cff', '#ffd23f', '#ff5d6c', '#22c7b8', '#9fb3ff', '#ff9f1c', '#7ae582'];
const NONE = 'Sem projeto';
const norm = (s) => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const fmtDay = (iso) => (iso ? new Date(iso).toLocaleDateString('pt-PT', { day: 'numeric', month: 'short', year: 'numeric' }) : '');
const projOf = (c) => c.projeto || c.projeto_claude || NONE;

const S = { convs: [], fichas: 0, proj: new Map(), pts: [], deco: [], hits: null, serverHits: null, focus: null, hover: null, projFilter: null, q: '', results: [] };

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
    <canvas class="cb-canvas" aria-label="Mapa das conversas"></canvas>
    <header class="cb-top">
      <div class="cb-brand"><b>Cérebro</b><span class="cb-count" data-count></span></div>
      <div class="cb-actions">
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
  $('[data-out]').onclick = async () => { await sb.auth.signOut(); login(); };
  initCanvas();
}

async function load() {
  const all = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await sb.from('cerebro_conversas').select('id, titulo, resumo, projeto, projeto_claude, etiquetas, criada_em, n_mensagens, origem').order('criada_em').range(from, from + 999);
    if (error) { toast(error.message); break; }
    all.push(...data); if (data.length < 1000) break;
  }
  S.convs = all;
  const { count } = await sb.from('cerebro_fichas').select('id', { count: 'exact', head: true });
  S.fichas = count || 0;
  // cores por projeto (os maiores primeiro)
  const sizes = new Map(); all.forEach((c) => sizes.set(projOf(c), (sizes.get(projOf(c)) || 0) + 1));
  const order = [...sizes.entries()].sort((a, b) => (a[0] === NONE) - (b[0] === NONE) || b[1] - a[1]);
  S.proj = new Map(order.map(([p, n], i) => [p, { n, color: p === NONE ? '#c9cbd6' : PALETTE[i % PALETTE.length] }]));
  $('[data-count]').textContent = all.length ? `${all.length} conversas · ${S.fichas} fichas` : 'vazio';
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
  const items = [...S.proj.entries()].slice(0, 14);
  el.innerHTML = items.map(([p, v]) => `<button type="button" class="cb-chip${S.projFilter === p ? ' on' : ''}" data-p="${esc(p)}" style="--c:${v.color}"><i></i>${esc(p)} <span>${v.n}</span></button>`).join('');
  el.querySelectorAll('[data-p]').forEach((b) => (b.onclick = () => { S.projFilter = S.projFilter === b.dataset.p ? null : b.dataset.p; legend(); localFilter(); }));
}

// ---------- o cérebro: forma, pixels e lugar de cada conversa ----------
// visto de lado (frente à esquerda); coordenadas de -1 a 1, y para baixo
function inBrain(x, y) {
  const th = Math.atan2(y, x);
  const r = 1 + 0.035 * Math.sin(11 * th) + 0.02 * Math.sin(23 * th + 1.3);
  const cx = x / 1.0, cy = (y + 0.06) / 0.66;
  const cerebrum = cx * cx + cy * cy < r * r && !(x > 0.28 && y > 0.3) && y < 0.5;
  const cb = ((x - 0.56) / 0.34) ** 2 + ((y - 0.5) / 0.2) ** 2 < 1;
  const stem = y > 0.36 && y < 0.98 && x > 0.12 + (y - 0.36) * 0.1 && x < 0.34 + (y - 0.36) * 0.05;
  return cerebrum ? 1 : cb ? 2 : stem ? 3 : 0;
}
function layout() {
  const N = S.convs.length;
  let step = 0.034;
  const cells = () => { const out = []; for (let y = -0.8; y <= 1.0; y += step) for (let x = -1.05; x <= 1.05; x += step) { const k = inBrain(x, y); if (k) out.push({ x, y, k }); } return out; };
  let all = cells();
  while (all.filter((c) => c.k === 1).length < N * 2.2 && step > 0.008) { step *= 0.85; all = cells(); }
  S.step = step;
  const brain = all.filter((c) => c.k === 1);
  // sulcos: linhas mais escuras que lembram as dobras
  for (const c of all) {
    const v = Math.sin(7.5 * c.x + 3.2 * Math.sin(5.1 * c.y + 1.7 * c.x)) * Math.cos(6.3 * c.y + 2.4 * Math.sin(4.2 * c.x));
    c.a = c.k === 2 ? (Math.sin(c.y * 70) > 0.2 ? 0.30 : 0.10) : c.k === 3 ? 0.16 : Math.abs(v) < 0.18 ? 0.06 : 0.14 + 0.16 * Math.abs(v);
    c.tw = Math.random() * Math.PI * 2;
  }
  // as conversas ocupam o cérebro por setores (ângulo à volta do centro), um projeto a seguir ao outro
  const SECT = 40;
  brain.forEach((c) => { const th = (Math.atan2(c.y + 0.05, c.x) + Math.PI) / (2 * Math.PI); const s = Math.floor(th * SECT); const r = Math.hypot(c.x, c.y + 0.05); c.key = s * 10 + (s % 2 ? 1 - r : r); });
  brain.sort((a, b) => a.key - b.key);
  const sorted = [...S.convs].sort((a, b) => { const pa = projOf(a), pb = projOf(b); const oa = [...S.proj.keys()].indexOf(pa), ob = [...S.proj.keys()].indexOf(pb); return oa - ob || String(a.criada_em).localeCompare(String(b.criada_em)); });
  const used = new Set();
  S.pts = sorted.map((c, i) => { const idx = Math.min(brain.length - 1, Math.floor(((i + 0.5) * brain.length) / Math.max(1, N))); used.add(brain[idx]); return { c, x: brain[idx].x, y: brain[idx].y, color: S.proj.get(projOf(c))?.color || '#fff', size: Math.min(2.6, 1.2 + Math.log10(1 + c.n_mensagens) * 0.75) }; });
  S.deco = all.filter((c) => !used.has(c));
  draw();
}

// ---------- desenho ----------
let cv, cx2d, W = 0, H = 0, DPR = 1, view = { s: 1, ox: 0, oy: 0 };
function initCanvas() {
  cv = $('.cb-canvas'); cx2d = cv.getContext('2d');
  const fit = () => { DPR = Math.min(2, window.devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * DPR; cv.height = H * DPR; const s = Math.min(W / 2.5, (H - 150) / 2.0); view = { s, ox: W / 2, oy: H / 2 - 20 }; draw(); };
  new ResizeObserver(fit).observe(cv); fit();
  cv.addEventListener('pointermove', (e) => { const p = pick(e); if (p !== S.hover) { S.hover = p; tip(e, p); draw(); } else if (p) tip(e, p); });
  cv.addEventListener('pointerleave', () => { S.hover = null; tip(null, null); draw(); });
  cv.addEventListener('click', (e) => { const p = pick(e); if (p) openConv(p.c.id); });
  const loop = () => { requestAnimationFrame(loop); if (!document.hidden) draw(performance.now()); };
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) loop();
}
const toScreen = (x, y) => [view.ox + x * view.s, view.oy + y * view.s];
function pick(e) {
  const r = cv.getBoundingClientRect(); const mx = e.clientX - r.left, my = e.clientY - r.top;
  let best = null, bd = Math.max(8, S.step * view.s * 0.9);
  for (const p of S.pts) { if (!visible(p)) continue; const [x, y] = toScreen(p.x, p.y); const d = Math.hypot(x - mx, y - my); if (d < bd) { bd = d; best = p; } }
  return best;
}
const matches = (p) => (!S.projFilter || projOf(p.c) === S.projFilter) && (!S.hits || S.hits.has(p.c.id) || S.serverHits?.has(p.c.id));
const visible = (p) => matches(p) || (!S.hits && !S.projFilter);
function draw(t = 0) {
  if (!cx2d) return;
  const g = cx2d; g.setTransform(DPR, 0, 0, DPR, 0, 0); g.clearRect(0, 0, W, H);
  const px = Math.max(1.5, S.step * view.s * 0.62);
  const filtering = !!(S.hits || S.projFilter);
  for (const c of S.deco) {
    const [x, y] = toScreen(c.x, c.y);
    const a = c.a * (filtering ? 0.55 : 1) * (0.85 + 0.15 * Math.sin(t / 1400 + c.tw));
    g.fillStyle = `rgba(220,224,255,${a.toFixed(3)})`; g.fillRect(x - px / 2, y - px / 2, px, px);
  }
  for (const p of S.pts) {
    const [x, y] = toScreen(p.x, p.y); const on = matches(p); const hot = p === S.hover || S.focus === p.c.id;
    const s = px * (hot ? 2.2 : on && filtering ? 1.7 : 1.15);
    g.globalAlpha = filtering && !on ? 0.13 : 1;
    if ((on && filtering) || hot) { g.shadowColor = p.color; g.shadowBlur = hot ? 18 : 10; } else g.shadowBlur = 0;
    g.fillStyle = p.color; g.fillRect(x - s / 2, y - s / 2, s, s);
  }
  g.globalAlpha = 1; g.shadowBlur = 0;
}
function tip(e, p) {
  const el = $('[data-tip]'); if (!el) return;
  if (!p || !e) { el.hidden = true; return; }
  el.hidden = false;
  el.innerHTML = `<b>${esc(p.c.titulo)}</b><span>${esc(fmtDay(p.c.criada_em))} · ${esc(projOf(p.c))} · ${p.c.n_mensagens} mensagens</span>`;
  const r = cv.getBoundingClientRect();
  el.style.left = `${Math.min(r.width - 280, e.clientX - r.left + 14)}px`; el.style.top = `${e.clientY - r.top + 14}px`;
}

// ---------- pesquisa ----------
function localFilter() {
  const words = norm(S.q).replace(/["']/g, ' ').split(/\s+/).filter((w) => w && !w.startsWith('-'));
  if (!words.length) { S.hits = null; S.serverHits = null; renderResults(); draw(); return; }
  S.hits = new Set(S.convs.filter((c) => { const h = norm(`${c.titulo} ${c.resumo} ${projOf(c)} ${(c.etiquetas || []).join(' ')}`); return words.every((w) => h.includes(w)); }).map((c) => c.id));
  renderResults(); draw();
}
let searchSeq = 0;
async function serverSearch() {
  const q = S.q; const seq = ++searchSeq;
  if (!q) { S.serverHits = null; S.results = []; renderResults(); return; }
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
  const el = $('[data-panel]'); el.hidden = false;
  el.innerHTML = `<button type="button" class="cb-x" aria-label="Fechar" data-close>×</button>${html}`;
  el.querySelector('[data-close]').onclick = closePanel;
  el.scrollTop = 0;
  return el;
}
function closePanel() { const el = $('[data-panel]'); el.hidden = true; el.innerHTML = ''; S.focus = null; draw(); }
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('[data-panel]')?.hidden && document.activeElement?.dataset?.q === undefined) closePanel(); });

// pouco markdown: **negrito**, títulos e quebras de linha (o texto é sempre escapado antes)
const md = (s) => esc(s).replace(/^#{1,4} (.+)$/gm, '<b class="cb-h">$1</b>').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');

async function openConv(id) {
  const c = S.convs.find((x) => x.id === id); if (!c) return;
  S.focus = id; draw();
  const projs = [...S.proj.keys()].filter((p) => p !== NONE);
  const el = panel(`
    <div class="cb-meta" style="--c:${S.proj.get(projOf(c))?.color}"><i></i>${esc(fmtDay(c.criada_em))} · ${c.n_mensagens} mensagens · ${esc(c.origem)}</div>
    <h2 class="cb-title">${esc(c.titulo)}</h2>
    <label class="cb-field">Projeto <input list="cb-projs" value="${esc(c.projeto || '')}" placeholder="${esc(c.projeto_claude || 'Sem projeto')}" data-proj><datalist id="cb-projs">${projs.map((p) => `<option value="${esc(p)}">`).join('')}</datalist></label>
    ${c.resumo ? `<div class="cb-sum">${md(c.resumo)}</div>` : '<p class="cb-dim">Sem resumo.</p>'}
    <div class="cb-row"><button type="button" class="cb-btn" data-read>Ler a conversa</button>${c.origem === 'claude.ai' ? `<a class="cb-btn ghost" href="https://claude.ai/chat/${esc(c.id)}" target="_blank" rel="noopener">Abrir no Claude</a>` : ''}</div>
    <div data-msgs></div>`);
  const inp = el.querySelector('[data-proj]');
  inp.addEventListener('change', async () => {
    const v = inp.value.trim() || null;
    const { error } = await sb.from('cerebro_conversas').update({ projeto: v }).eq('id', c.id);
    if (error) return toast(error.message);
    c.projeto = v; toast('Projeto mudado.'); await load(); S.focus = c.id; draw();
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

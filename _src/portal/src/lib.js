import { createClient } from '@supabase/supabase-js';
import { installUndo, waitWrites, writesPending, trackWrite } from './undo.js';
export { trackWrite };
import { FLAVOR, IS_STUDIO } from './flavor.js';
export { IS_STUDIO, FLAVOR };

// byGrain: Supabase "byGrain". Studio: BlackCat, esquema "studio" (ver flavor.js). A chave anon é pública por natureza;
// o que protege os dados são as regras de acesso (RLS) na base de dados.
export const SUPABASE_URL = FLAVOR.url;
const SUPABASE_ANON = FLAVOR.anon;

// Leituras repetidas: o mesmo pedido (GET/HEAD igual) feito por várias partes da página ao mesmo tempo, ou logo a
// seguir, vai à base de dados uma só vez. Dura 2 s depois de chegar; qualquer gravação limpa tudo, para nunca se
// mostrar algo velho depois de mudar alguma coisa. Também deixa pedir de antemão (warm) o que a página vai precisar.
const readCache = new Map();
let navWait = null; // ver navStart
const READ_TTL = 2000;
// Última resposta boa de cada leitura (5 min). Quando o servidor demora (às vezes leva vários segundos a responder,
// embora a base de dados responda em milissegundos), mostra-se logo o que já se tinha visto e, quando a resposta nova
// chega e é diferente, a página volta a desenhar-se sozinha. Qualquer gravação ou mudança de outra pessoa limpa isto.
const lastGood = new Map();
const STALE_MS = 5 * 60 * 1000;
const SLOW_MS = 700;
export const clearReadCache = () => { readCache.clear(); lastGood.clear(); };
let staleT = 0;
const notifyStale = () => { clearTimeout(staleT); staleT = setTimeout(() => window.dispatchEvent(new Event('portal-stale')), 250); };
// ao recarregar a página (F5) no mesmo separador, as últimas respostas boas continuam disponíveis (sessionStorage):
// a página aparece logo e atualiza-se sozinha quando chegar o que é novo
const LG_KEY = 'portal-lastgood';
try {
  const j = JSON.parse(sessionStorage.getItem(LG_KEY) || 'null'); sessionStorage.removeItem(LG_KEY);
  if (Array.isArray(j)) j.forEach(([k, v]) => { if (v && Date.now() - v.at < STALE_MS) lastGood.set(k, v); });
} catch { /* sem armazenamento */ }
window.addEventListener('pagehide', () => {
  try {
    let tot = 0; const out = [];
    for (const [k, v] of [...lastGood].reverse()) {
      const n = (v.body?.length || 0) + k.length; if (n > 200000) continue; if (tot + n > 1500000) break;
      tot += n; out.push([k, { body: v.body, status: v.status, ct: v.ct, cr: v.cr, at: v.at }]);
    }
    sessionStorage.setItem(LG_KEY, JSON.stringify(out.reverse()));
  } catch { /* sem espaço: não faz mal */ }
});
// leitura que não fica pendurada: às vezes um pedido fica parado no caminho e nem chega ao servidor. Se ao fim de
// 2 s ainda não respondeu, faz-se o mesmo pedido outra vez, ao lado, e fica-se com o que chegar primeiro (o outro é
// cancelado). Cada tentativa desiste aos 15 s.
const HEDGE_MS = 2000;
function readFetch(input, init) {
  if (init.signal) return fetch(input, init);
  return new Promise((resolve, reject) => {
    const acs = []; let done = false, n = 0, fails = 0, lastErr = null, hedge = 0;
    const go = () => {
      const ac = new AbortController(); acs.push(ac); n++;
      const t = setTimeout(() => ac.abort(), 15000);
      fetch(input, { ...init, signal: ac.signal }).then((r) => {
        clearTimeout(t); if (done) return;
        done = true; clearTimeout(hedge); acs.forEach((a) => { if (a !== ac) a.abort(); }); resolve(r);
      }, (e) => {
        clearTimeout(t); if (done) return;
        fails++; lastErr = e;
        // falhou já (sem rede, etc.) antes de haver segunda tentativa: tenta logo outra vez, uma só
        if (n === 1) { clearTimeout(hedge); if (e?.name === 'AbortError') { done = true; reject(e); } else go(); return; }
        if (fails >= n) { done = true; reject(lastErr); }
      });
    };
    go();
    hedge = setTimeout(() => { if (!done && n === 1) go(); }, HEDGE_MS);
  });
}
function cachedFetch(input, init = {}) {
  const url = typeof input === 'string' ? input : input.url;
  const method = (init.method || (typeof input === 'string' ? 'GET' : input.method) || 'GET').toUpperCase();
  if (!url.includes('/rest/v1/')) return fetch(input, init);
  if (method !== 'GET' && method !== 'HEAD') {
    clearReadCache(); const u = url.match(/\/rest\/v1\/(\w+)(?:\?(.*))?$/), r = fetch(input, init);
    // gravou-se: avisa-se quem está no mesmo projeto (presence.js), para ver logo sem recarregar
    if (u) r.then((x) => { if (x.ok) window.dispatchEvent(new CustomEvent('portal-wrote', { detail: { t: u[1], m: method, id: (u[2] || '').match(/(?:^|&)id=eq\.([\w-]+)/)?.[1] || null } })); }, () => {});
    return r;
  }
  const h = new Headers(init.headers || (typeof input === 'string' ? undefined : input.headers));
  // leituras feitas por dentro de uma gravação (valores antigos para o desfazer) não contam como leituras da página
  const nowait = h.has('x-portal-nowait'); if (nowait) { h.delete('x-portal-nowait'); init = { ...init, headers: h }; }
  const w = nowait ? null : navWait;
  const key = [method, url, h.get('authorization'), h.get('accept'), h.get('accept-profile'), h.get('prefer'), h.get('range')].join('|');
  const hit = readCache.get(key);
  // pedido igual já a caminho (há menos de 8 s) ou acabado de chegar: serve-se o mesmo
  if (hit && (hit.at ? Date.now() - hit.at < READ_TTL : Date.now() - hit.t0 < 8000)) return orStale(key, method, hit.p.then((r) => r.clone()));
  const e = { at: 0, t0: Date.now(), p: null };
  e.p = readFetch(input, init).then((r) => {
    if (!r.ok) { readCache.delete(key); return r; }
    e.at = Date.now();
    // guarda uma cópia para as próximas visitas (texto + cabeçalhos que a biblioteca lê)
    r.clone().text().then((body) => {
      const prev = lastGood.get(key);
      if (prev?.served && prev.body !== body) notifyStale();
      lastGood.set(key, { body, status: r.status, ct: r.headers.get('content-type'), cr: r.headers.get('content-range'), at: Date.now() });
      if (lastGood.size > 400) lastGood.delete(lastGood.keys().next().value);
      // lida logo a seguir a mudar de página, com gravações ainda a caminho: quando chegarem, lê-se outra vez e,
      // se mudou alguma coisa, a página volta a desenhar-se sozinha (portal-stale)
      if (w) w.then(() => readFetch(input, init)).then((r2) => (r2.ok ? r2.text() : null)).then((b2) => { if (b2 != null && b2 !== body) { clearReadCache(); notifyStale(); } }).catch(() => {});
    }).catch(() => {});
    return r;
  }, (err) => { readCache.delete(key); throw err; });
  readCache.set(key, e);
  if (readCache.size > 300) readCache.delete(readCache.keys().next().value);
  return orStale(key, method, e.p.then((r) => r.clone()));
}
// já se viu isto há pouco: se a resposta demorar, mostra-se o que se tinha
function orStale(key, method, net) {
  const old = lastGood.get(key);
  if (!old || Date.now() - old.at > STALE_MS) return net;
  return Promise.race([net, new Promise((res) => setTimeout(() => res(null), SLOW_MS))]).then((r) => {
    if (r) return r;
    old.served = true;
    const headers = new Headers(); if (old.ct) headers.set('content-type', old.ct); if (old.cr) headers.set('content-range', old.cr);
    return new Response(method === 'HEAD' ? null : old.body, { status: old.status, headers });
  });
}

export const sb = createClient(SUPABASE_URL, SUPABASE_ANON, {
  auth: { persistSession: true, autoRefreshToken: true, storageKey: FLAVOR.storageKey },
  db: { schema: FLAVOR.schema },
  global: { fetch: cachedFetch },
});
// mudanças feitas por outra pessoa (tempo real): o que se ler a seguir vem sempre fresco
{
  const ch = sb.channel.bind(sb);
  sb.channel = (...a) => { const c = ch(...a); const on = c.on.bind(c); c.on = (type, filter, cb) => on(type, filter, typeof cb === 'function' ? (...x) => { clearReadCache(); return cb(...x); } : cb); return c; };
}
// Ctrl+Z em todas as páginas (undo.js)
queueMicrotask(() => installUndo(sb, (m) => toast(m)));

// Gravações com pequeno atraso (enquanto se escreve). Ficam registadas para serem enviadas logo
// ao mudar de página, e a janela avisa antes de fechar se ainda houver alguma por guardar.
const pendingSaves = new Set();
export function saveLater(fn, ms = 600) {
  let t = null, args = [];
  const entry = { flush: () => { if (!t) return null; clearTimeout(t); t = null; pendingSaves.delete(entry); try { return fn(...args); } catch { return null; } } };
  const f = (...a) => { args = a; clearTimeout(t); pendingSaves.add(entry); t = setTimeout(entry.flush, ms); };
  f.now = (...a) => { if (a.length) args = a; clearTimeout(t); t = -1; pendingSaves.add(entry); return entry.flush(); };
  return f;
}
// Mudar de página não espera pelas gravações: a página nova aparece logo. As leituras feitas enquanto ainda havia
// gravações a caminho são repetidas quando elas chegam (ver cachedFetch), para nada ficar com dados de antes.
export function flushSaves() { [...pendingSaves].forEach((e) => e.flush()); }
export function navStart() {
  flushSaves();
  const w = writesPending() ? waitWrites(4000) : null; navWait = w;
  if (w) w.finally(() => { if (navWait === w) navWait = null; });
}
export async function settleSaves(ms = 6000) {
  const out = [...pendingSaves].map((e) => e.flush());
  await Promise.race([Promise.allSettled(out), new Promise((r) => setTimeout(r, ms))]);
  await waitWrites(ms);
}
window.addEventListener('beforeunload', (e) => {
  if (!pendingSaves.size && !writesPending()) return;
  [...pendingSaves].forEach((x) => x.flush());
  e.preventDefault(); e.returnValue = '';
});
// ao sair de uma página: tira o que ela pendurou na janela (colar, copiar, redimensionar…). Sem isto, cada página
// visitada ficava presa na memória e a reagir em segundo plano, e o Studio ia ficando mais lento ao longo do dia.
const leaveFns = new Set();
export const onLeave = (f) => { leaveFns.add(f); return f; };
export function runLeave() { const fs = [...leaveFns]; leaveFns.clear(); fs.forEach((f) => { try { f(); } catch { /* nada */ } }); }
// Depois de uma atualização do Studio, uma janela que já estava aberta pede peças de código que deixaram de existir
// (ficava uma caixa vazia, ex.: o moodboard). Nesse caso a página recarrega sozinha, uma vez, com a versão nova.
// Recarrega pedindo a página com um ?r= novo: logo a seguir a uma atualização, a página guardada pelo caminho
// (o index antigo) ainda aponta para peças apagadas; com o ?r= vem sempre a versão nova.
export function freshReload() { location.replace(`${location.pathname}?r=${Date.now()}${location.hash}`); }
export function reloadForUpdate() {
  try { const t = Number(sessionStorage.getItem('portal-reload') || 0); if (Date.now() - t < 30000) return false; sessionStorage.setItem('portal-reload', String(Date.now())); } catch { /* nada */ }
  Promise.race([settleSaves(4000), new Promise((r) => setTimeout(r, 4000))]).finally(freshReload);
  return true;
}
// depois de recarregar assim, tira o ?r= do endereço
if (typeof location !== 'undefined' && /[?&]r=\d+/.test(location.search)) { try { history.replaceState(null, '', location.pathname + location.hash); } catch { /* nada */ } }
const STALE = /dynamically imported module|Importing a module script failed|Failed to fetch dynamically|error loading dynamically/i;
window.addEventListener('vite:preloadError', (e) => { if (reloadForUpdate()) e.preventDefault(); });
window.addEventListener('unhandledrejection', (e) => { if (STALE.test(String(e.reason?.message || e.reason || ''))) reloadForUpdate(); });
// ficheiros: sb.storage.from(BUCKET)
export const BUCKET = FLAVOR.bucket;

// byGrain: o Supabase exige 6+ caracteres; para aceitar palavras-passe curtas na fase de teste (ex: 1234)
// a app junta sempre o mesmo prefixo antes de enviar. No Studio as contas são as do BlackCat: vai tal e qual.
export const authPw = (p) => FLAVOR.pwPrefix + p;
export const MIN_PW = FLAVOR.minPw;

export const BASE = FLAVOR.base;

// ---------- texto e datas ----------
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const DAY = 86400000;
export function todayISO() { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); }
export function daysUntil(iso) {
  if (!iso) return null;
  const a = new Date(todayISO() + 'T00:00:00'), b = new Date(iso + 'T00:00:00');
  return Math.round((b - a) / DAY);
}
export function dueInfo(iso, status) {
  if (!iso) return { label: 'Sem prazo', tone: 'none' };
  const n = daysUntil(iso);
  if (status === 'done') return { label: fmtDate(iso), tone: 'none' };
  if (n < 0) return { label: n === -1 ? 'Atrasada · ontem' : `Atrasada · ${-n} dias`, tone: 'late' };
  if (n === 0) return { label: 'Hoje', tone: 'soon' };
  if (n === 1) return { label: 'Amanhã', tone: 'soon' };
  return { label: `Em ${n} dias`, tone: 'later' };
}
const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
export function fmtDate(iso) { if (!iso) return ''; const d = new Date(iso.length <= 10 ? iso + 'T00:00:00' : iso); return `${d.getDate()} ${MESES[d.getMonth()]}`; }
export function greeting() { const h = new Date().getHours(); return h < 6 ? 'Boa noite' : h < 13 ? 'Bom dia' : h < 20 ? 'Boa tarde' : 'Boa noite'; }
// foto de perfil: junta-se ao estilo do círculo (style="--c:…${avImg(x)}"); sem foto ficam as iniciais
export function avImg(x) { const u = x && (x.avatar_url || (state.profile && x.id === state.profile.id ? state.profile.avatar_url : null)); return u && /^https:\/\//.test(u) ? `;--img:url('${String(u).replace(/['"()\\\s<>]/g, (c) => '%' + c.charCodeAt(0).toString(16).padStart(2, '0'))}')` : ''; }
// tarefas com várias pessoas (assignee_ids) ou para "toda a equipa" (for_all); assignee_id é a primeira pessoa
export const taskPeople = (t) => (t?.assignee_ids?.length ? t.assignee_ids : t?.assignee_id ? [t.assignee_id] : []);
export const isMyTask = (t, me = state.user?.id) => !!t?.for_all || taskPeople(t).includes(me);
export const MINE_OR = (me) => `assignee_ids.cs.{${me}},for_all.eq.true`;
export function whoChips(t, people, { names = true, size = 'xs' } = {}) {
  if (t?.for_all) return `<span class="who-all" title="Toda a equipa do projeto">${ICON.team}<span>Toda a equipa</span></span>`;
  const ps = taskPeople(t).map((id) => people.find((x) => x.id === id)).filter(Boolean); if (!ps.length) return '';
  const first = (x) => x.display_name.split(' ')[0];
  return `<span class="who-wrap" title="${esc(ps.map((x) => x.display_name).join(', '))}"><span class="who-stack">${ps.slice(0, 4).map((x) => `<span class="avatar ${size}" style="--c:${esc(x.color)}${avImg(x)}">${esc(initials(x.display_name))}</span>`).join('')}${ps.length > 4 ? `<span class="avatar ${size} more">+${ps.length - 4}</span>` : ''}</span>${names ? `<span class="who-n">${esc(ps.length <= 2 ? ps.map(first).join(' e ') : `${first(ps[0])} e mais ${ps.length - 1}`)}</span>` : ''}</span>`;
}
// campo de formulário para escolher várias pessoas ou "toda a equipa"
export function peopleField(people, t = {}, { label = 'Pessoas', id = 'pf' } = {}) {
  const sel = new Set(taskPeople(t));
  return `<fieldset class="ppick" data-ppick><legend>${esc(label)}</legend>
    <label class="ppick-all"><input type="checkbox" name="for_all" ${t.for_all ? 'checked' : ''}><span>${ICON.team} Toda a equipa</span></label>
    <div class="ppick-list" ${t.for_all ? 'aria-disabled="true"' : ''}>${people.map((p) => `<label><input type="checkbox" name="${id}" value="${p.id}" ${sel.has(p.id) ? 'checked' : ''} ${t.for_all ? 'disabled' : ''}><span><span class="avatar xs" style="--c:${esc(p.color)}${avImg(p)}">${esc(initials(p.display_name))}</span>${esc(p.display_name)}</span></label>`).join('') || '<span class="muted small">Ainda não há ninguém na equipa.</span>'}</div></fieldset>`;
}
export function bindPeopleField(root) {
  root.querySelectorAll('[data-ppick]').forEach((f) => { const all = f.querySelector('[name=for_all]'); const upd = () => { f.querySelectorAll('.ppick-list input').forEach((i) => (i.disabled = all.checked)); f.querySelector('.ppick-list').setAttribute('aria-disabled', String(all.checked)); }; all.addEventListener('change', upd); });
}
export function readPeopleField(root, id = 'pf') {
  const f = root.querySelector('[data-ppick]'); if (!f) return {};
  const for_all = !!f.querySelector('[name=for_all]')?.checked;
  return { for_all, assignee_ids: for_all ? [] : [...f.querySelectorAll(`input[name=${id}]:checked`)].map((i) => i.value) };
}
export function initials(name) { return String(name || '?').trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase(); }

export const KINDS = {
  ficcao: 'Ficção', campanha: 'Comercial', lancamento: 'Lançamento', videoclipe: 'Videoclipe', branded: 'Branded',
  redes: 'Redes sociais', documentario: 'Documentário', album: 'Álbum (pasta)', outro: 'Outro', central: 'Central',
};
export const STATUS = { todo: 'Por fazer', doing: 'Em curso', done: 'Feita' };
export const ROLES = { admin: 'Administrador', member: 'Membro', guest: 'Convidado' };

export function phaseOf(p) {
  if (!p.starts_on || !p.ends_on) return { label: '', pct: 0 };
  const s = new Date(p.starts_on), e = new Date(p.ends_on), now = new Date();
  const pct = Math.max(0, Math.min(1, (now - s) / Math.max(1, e - s)));
  const label = pct <= 0 ? 'Ainda não começou' : pct < 0.34 ? 'Pré-produção' : pct < 0.67 ? 'Produção' : pct < 1 ? 'Pós-produção e lançamento' : 'Prazo terminado';
  return { label, pct };
}

// ---------- toast e janelas ----------
let toastT;
// toast(msg) mostra um aviso; com { action, onAction } junta um botão (ex.: "Desfazer") e fica mais tempo.
export function toast(msg, ms = 2600, { action = '', onAction = null } = {}) {
  const t = $('#toast'); if (!t) return;
  if (action && onAction) {
    t.innerHTML = `<span>${esc(msg)}</span><button type="button" class="toast-act">${esc(action)}</button>`;
    t.classList.add('has-act');
    t.querySelector('.toast-act').addEventListener('click', () => { clearTimeout(toastT); t.hidden = true; onAction(); }, { once: true });
    ms = Math.max(ms, 6000);
  } else { t.textContent = msg; t.classList.remove('has-act'); }
  t.hidden = false;
  clearTimeout(toastT); toastT = setTimeout(() => (t.hidden = true), ms);
}
export const undoToast = (msg, onUndo) => toast(msg, 6000, { action: 'Desfazer', onAction: onUndo });

// Uma janela "hospedada": a próxima chamada a modal() desenha-se dentro de el (ex.: uma secção das Definições do projeto)
// em vez de abrir ao centro. Fechar (Guardar, Feito, Cancelar) avisa el com o evento 'hosted-close'.
let hostEl = null, hostAt = 0;
export function hostNextModal(el) { hostEl = el; hostAt = Date.now(); }
function hostedModal(h, html, { onClose } = {}) {
  h.innerHTML = `<div class="modal hosted">${html}</div>`;
  const el = h.firstElementChild; let done = false;
  const close = () => { if (done) return; done = true; onClose && onClose(); h.dispatchEvent(new CustomEvent('hosted-close')); };
  el.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', close));
  return { el, close };
}
// o último botão tocado: as janelas de um campo só (anchor: 'auto') abrem coladas a ele, em vez de ao centro
let lastHit = null, lastHitAt = 0;
if (typeof document !== 'undefined') ['pointerdown', 'click'].forEach((ev) => document.addEventListener(ev, (e) => { const b = e.target.closest?.('button, a, [role="button"], label'); if (b && !b.closest('#modal')) { lastHit = b; lastHitAt = Date.now(); } }, true));
function placeNear(box, anchor) {
  const r = anchor.getBoundingClientRect(); const w = box.offsetWidth, h = box.offsetHeight;
  const x = Math.min(Math.max(8, r.left), innerWidth - w - 8);
  let y = r.bottom + 8; if (y + h > innerHeight - 8) y = r.top - h - 8 > 8 ? r.top - h - 8 : Math.max(8, innerHeight - h - 8);
  box.style.left = `${x}px`; box.style.top = `${y}px`;
}
// ---------- botão "voltar" do telemóvel ----------
// No telemóvel (e na app instalada), o botão/gesto de voltar fecha a janela, o painel ou o menu que estiver aberto,
// em vez de sair da app. Cada um junta uma entrada ao histórico (mesmo endereço) ao abrir e tira-a ao fechar.
const BACK_OK = typeof matchMedia !== 'undefined' && (matchMedia('(pointer: coarse)').matches || matchMedia('(display-mode: standalone)').matches);
const ovStack = []; let ovSkip = 0;
function backOpen(close, kind) {
  if (!BACK_OK) return () => {};
  // uma janela que abre por cima de outra janela (#modal é um só) aproveita a mesma entrada
  const top = ovStack[ovStack.length - 1];
  if (kind === 'modal' && top?.kind === 'modal') { top.close = close; return top.done; }
  const ent = { close, kind };
  ent.done = (viaNav) => {
    const i = ovStack.indexOf(ent); if (i < 0) return;
    ovStack.splice(i, 1);
    if (!viaNav && history.state?.portalOv) { ovSkip++; history.back(); }
  };
  ovStack.push(ent);
  try { history.pushState({ ...(history.state || {}), portalOv: ovStack.length }, ''); } catch { /* nada */ }
  return ent.done;
}
if (BACK_OK) addEventListener('popstate', (e) => {
  if (ovSkip) { ovSkip--; e.stopImmediatePropagation(); return; }
  const ent = ovStack.pop();
  if (ent) { e.stopImmediatePropagation(); ent.close(); }
});
export function modal(html, { wide = false, onClose, anchor = null } = {}) {
  if (hostEl) { const h = hostEl; const fresh = Date.now() - hostAt < 5000; hostEl = null; if (fresh && h.isConnected) return hostedModal(h, html, { onClose }); }
  const root = $('#modal');
  let near = anchor === 'auto' ? (Date.now() - lastHitAt < 1500 && lastHit?.isConnected ? lastHit : null) : anchor;
  if (near && (innerWidth < 600 || !near.getClientRects().length)) near = null;
  root.innerHTML = `<div class="modal-back" data-close></div><div class="modal ${wide ? 'wide' : ''} ${near ? 'anchored' : ''}" role="dialog" aria-modal="true">${html}</div>`;
  root.classList.add('open'); root.classList.toggle('anchored', !!near);
  if (near) placeNear(root.querySelector('.modal'), near);
  let done = false;
  const close = (ev) => { if (done) return; done = true; backDone(ev?.type === 'hashchange'); root.classList.remove('open', 'anchored'); root.innerHTML = ''; document.removeEventListener('keydown', onKey, true); window.removeEventListener('hashchange', close); onClose && onClose(); if (near?.isConnected) near.focus({ preventScroll: true }); };
  const backDone = backOpen(() => close(), 'modal');
  const onKey = (e) => { if (e.key === 'Escape' && !document.querySelector('.po')) { e.stopPropagation(); close(); } };
  document.addEventListener('keydown', onKey, true);
  // mudar de página fecha a janela (antes ficava aberta por cima da página nova)
  window.addEventListener('hashchange', close);
  root.querySelector('.modal-back').addEventListener('click', close);
  root.querySelectorAll('[data-close]').forEach((b) => b !== root.querySelector('.modal-back') && b.addEventListener('click', close));
  const first = root.querySelector('input, select, textarea, button:not([data-close])');
  first && setTimeout(() => first.focus(), 30);
  return { el: root.querySelector('.modal'), close };
}

// Pergunta curta em cima (a frase com "?"), o resto por baixo em letra normal. O vermelho fica só para o que apaga ou tira.
export function confirmBox(text, okLabel = 'Confirmar') {
  const parts = String(text).split(/(?<=[.?!])\s+(?=\S)/);
  const q = parts.find((x) => x.trim().endsWith('?')) || parts[0];
  const rest = parts.filter((x) => x !== q).join(' ');
  const danger = /apagar|tirar|sair|reciclagem|recome[cç]ar|remover/i.test(okLabel);
  return new Promise((res) => {
    const m = modal(`<div class="cf"><h2>${esc(q)}</h2>${rest ? `<p class="cf-b">${esc(rest)}</p>` : ''}</div><div class="row end cf-acts"><button type="button" class="btn ghost" data-close>Cancelar</button><button type="button" class="btn ${danger ? 'danger' : 'primary'}" data-ok>${esc(okLabel)}</button></div>`, { onClose: () => res(false) });
    m.el.classList.add('cf-modal');
    m.el.querySelector('[data-ok]').addEventListener('click', () => { res(true); m.close(); });
  });
}

// ---------- painel lateral: editar uma coisa sem tapar a página ----------
// Abre da direita; a página fica à vista. Fecha com Esc, com o X, clicando fora ou mudando de página.
// Uma janela (#modal) ou um popover podem abrir por cima dele.
export function sidePanel({ label = '', onClose, cls = '' } = {}) {
  const el = document.createElement('div'); el.className = 'sp-over';
  el.innerHTML = `<div class="sp-back"></div><aside class="sp ${cls}" role="dialog" aria-modal="true" aria-label="${esc(label)}"><div class="sp-b"></div></aside>`;
  document.body.append(el);
  requestAnimationFrame(() => el.classList.add('in'));
  let done = false;
  const close = (ev) => {
    if (done) return; done = true; backDone(ev?.type === 'hashchange');
    document.removeEventListener('keydown', onKey, true); window.removeEventListener('hashchange', close);
    document.querySelectorAll('.po').forEach((x) => x.__close?.());
    el.classList.remove('in'); el.classList.add('out'); setTimeout(() => el.remove(), 160);
    onClose && onClose();
  };
  const onKey = (e) => { if (e.key === 'Escape' && !document.querySelector('#modal.open, .po, .pp-over')) { e.stopPropagation(); close(); } };
  const backDone = backOpen(() => close(), 'panel');
  document.addEventListener('keydown', onKey, true);
  window.addEventListener('hashchange', close);
  // um clique fora que só serviu para fechar um popover não fecha o painel
  el.querySelector('.sp-back').addEventListener('click', () => { if (Date.now() - pvShutAt > 450) close(); });
  return { el, body: el.querySelector('.sp-b'), close, isOpen: () => !done };
}

// caixa de texto que cresce com o texto
export function growArea(t) { const g = () => { t.style.height = 'auto'; t.style.height = `${t.scrollHeight}px`; }; g(); t.addEventListener('input', g); return g; }
// "- " no início da linha passa a "• "; Enter numa linha com • continua a lista; Enter numa linha só com • acaba-a
export function bulletize(t) {
  t.addEventListener('input', (e) => { if (e.inputType !== 'insertText' || e.data !== ' ') return; const ls = t.value.lastIndexOf('\n', t.selectionStart - 1) + 1, pos = t.selectionStart; if (pos - ls === 2 && /^[-*] $/.test(t.value.slice(ls, pos))) { t.setRangeText('• ', ls, pos, 'end'); t.dispatchEvent(new Event('input')); } });
  t.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' || e.shiftKey || e.isComposing) return; const ls = t.value.lastIndexOf('\n', t.selectionStart - 1) + 1; const end = t.value.indexOf('\n', ls); const line = t.value.slice(ls, end < 0 ? t.value.length : end);
    if (!line.startsWith('• ')) return; e.preventDefault();
    if (line.trim() === '•') t.setRangeText('', ls, ls + line.length, 'end'); else t.setRangeText('\n• ', t.selectionStart, t.selectionEnd, 'end');
    t.dispatchEvent(new Event('input'));
  });
}

// ---------- popover: um campo ou uma lista curta, colado ao botão que o abriu ----------
let pvShutAt = 0;
export function popover(anchor, html, { onClose, cls = '', width, align = 'start' } = {}) {
  document.querySelectorAll('.po').forEach((x) => x.__close?.());
  const el = document.createElement('div'); el.className = `po ${cls}`; el.setAttribute('role', 'dialog');
  if (width) el.style.width = `${width}px`;
  el.innerHTML = html; document.body.append(el);
  const place = () => {
    const r = anchor.getBoundingClientRect(); const w = el.offsetWidth, h = el.offsetHeight;
    let x = Math.min(Math.max(8, align === 'end' ? r.right - w : r.left), innerWidth - w - 8); let y = r.bottom + 8;
    if (y + h > innerHeight - 8 && r.top - h - 8 > 8) y = r.top - h - 8;
    el.style.left = `${x}px`; el.style.top = `${Math.max(8, y)}px`;
  };
  place();
  anchor.setAttribute('aria-expanded', 'true');
  let done = false;
  const close = (refocus = false) => {
    if (done) return; done = true; backDone(); el.remove(); anchor.setAttribute('aria-expanded', 'false');
    document.removeEventListener('pointerdown', out, true); document.removeEventListener('keydown', onKey, true); removeEventListener('resize', close);
    if (refocus && anchor.isConnected) anchor.focus();
    onClose && onClose();
  };
  el.__close = close;
  const backDone = backOpen(() => close(), 'popover');
  const out = (e) => { if (!el.contains(e.target) && !anchor.contains(e.target)) { pvShutAt = Date.now(); close(); } };
  const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); close(true); } };
  setTimeout(() => document.addEventListener('pointerdown', out, true), 0);
  document.addEventListener('keydown', onKey, true);
  addEventListener('resize', close);
  const first = el.querySelector('input:not([type=checkbox]), textarea, select, button');
  first && setTimeout(() => first.focus(), 20);
  return { el, close, place };
}

// ---------- sessão ----------
// ctx = onde estou: numa comunidade (comm) e/ou num projeto (project). As permissões do ecrã dependem disto.
export const state = { user: null, profile: null, comms: [], ctx: { comm: null, project: null } };

// A sessão fica guardada no browser. Se ao abrir o Studio a rede ainda não está pronta (computador a acordar,
// telemóvel em poupança de bateria, Wi-Fi a ligar), a renovação da sessão ou a leitura do perfil falham — mas a
// sessão continua válida. Nesse caso não se mostra o ecrã de entrada: espera-se pela rede (state.offline).
export const storedSession = () => { try { const j = JSON.parse(localStorage.getItem(FLAVOR.storageKey) || 'null'); return !!(j?.refresh_token || j?.currentSession?.refresh_token); } catch { return false; } };
const netFail = (e) => !!e && !/^PGRST|^\d{5}$/.test(e.code || '') && !(e.status >= 400 && e.status < 500);
export async function loadProfile() {
  state.offline = false;
  const { data: { session }, error: authErr } = await sb.auth.getSession().catch((e) => ({ data: { session: null }, error: e }));
  state.user = session?.user || null;
  if (!state.user) { state.profile = null; state.offline = storedSession() && (!authErr || netFail(authErr)); return null; }
  const [{ data, error }, , cc] = await Promise.all([sb.from('profiles').select('*').eq('id', state.user.id).single(), loadComms().catch(() => null), sb.rpc('can_create_projects').then((r) => r, () => ({ data: false }))]);
  if (!data && netFail(error)) { state.profile = null; state.offline = true; return null; }
  state.profile = data; netTries = 0;
  // quem pode criar projetos: o administrador e quem ele juntou à lista (tabela project_creators)
  state.canCreate = data?.role === 'admin' || cc?.data === true;
    return data;
}
// as minhas comunidades, com o meu papel e permissões em cada uma
let commsP = null;
export function loadComms() {
  if (!state.user) { state.comms = []; return Promise.resolve([]); }
  if (commsP) return commsP; // o mesmo pedido serve quem chamar ao mesmo tempo
  commsP = loadCommsNow().finally(() => { commsP = null; });
  return commsP;
}
async function loadCommsNow() {
  const { data } = await sb.from('community_members').select('role, perms, communities(id, name, slug, color, logo_path, cover_path, cover_frame, business, created_at)').eq('user_id', state.user.id);
  state.comms = (data || []).filter((x) => x.communities).map((x) => ({ ...x.communities, my_role: x.role, my_perms: x.perms || [] })).sort((a, b) => a.name.localeCompare(b.name, 'pt'));
  return state.comms;
}
export const commById = (id) => state.comms.find((c) => c.id === id) || null;
export function setCtx({ comm = null, project = null } = {}) { state.ctx = { comm, project }; }
export const CID = () => state.ctx?.comm?.id || null;
// junta a comunidade atual a uma linha (ou lista de linhas) antes de gravar
export const withC = (x) => (Array.isArray(x) ? x.map((r) => ({ ...r, community_id: CID() })) : { ...x, community_id: CID() });
const ownsCtxProject = () => { const p = state.ctx?.project; return !!p && (p.created_by === state.user?.id || !!p._padmin); };
const projAdmin = () => !!state.ctx?.project?._padmin;
// "equipa" = membro ou administrador da comunidade; num projeto pessoal, o dono; fora de tudo (início), eu
export const isStaff = () => { const c = state.ctx?.comm; if (projAdmin()) return true; if (c) return ['admin', 'member'].includes(c.my_role); return state.ctx?.project ? ownsCtxProject() : true; };
export const isAdmin = () => { const c = state.ctx?.comm; if (projAdmin()) return true; if (c) return c.my_role === 'admin'; return state.ctx?.project ? ownsCtxProject() : true; };
export const isPlatformAdmin = () => state.profile?.role === 'admin';
// permissões dentro da comunidade (dadas pelo administrador): orçamentos e finanças
export const PERMS = { budget: ['Orçamentos', 'Vê e edita o orçamento e os valores de todos os projetos da comunidade'], finance: ['Finanças', 'Vê e edita as finanças da Central (movimentos, contas e despesas)'] };
export const hasPerm = (k) => { const c = state.ctx?.comm; if (projAdmin() && k === 'budget') return true; if (c) return c.my_role === 'admin' || (c.my_perms || []).includes(k); return state.ctx?.project ? ownsCtxProject() && k === 'budget' : false; };
// colunas de projects que a app pode ler (os valores vivem em project_budgets, protegidos)
export const PROJECT_COLS = 'id, community_id, name, client, kind, status, is_central, cover_path, cover_frame, accent, departments, starts_on, ends_on, created_by, created_at, updated_at, done_at, music, layouts, modules, deleted_at, deleted_by, parent_id, lead_id, lead_ids, manager_id, stage';
// líderes do projeto (vários); lead_id fica com o primeiro, para o que ainda o lê
export const leadsOf = (p) => { const a = Array.isArray(p?.lead_ids) ? p.lead_ids.filter(Boolean) : []; return a.length ? a : p?.lead_id ? [p.lead_id] : []; };

export async function signIn(identifier, password) {
  let email = String(identifier || '').trim().toLowerCase();
  if (!email.includes('@')) {
    const { data } = await sb.rpc('email_for_username', { p_username: email });
    if (!data) throw new Error('Utilizador ou palavra-passe errados.');
    email = data;
  }
  const { error } = await sb.auth.signInWithPassword({ email, password: authPw(password) });
  if (error) throw new Error('Utilizador ou palavra-passe errados.');
}

export async function callFn(name, body) {
  const { data, error } = await sb.functions.invoke(FLAVOR.fn(name), { body });
  if (error) {
    let msg = error.message;
    try { const j = await error.context.json(); msg = j.error || msg; } catch { /* sem corpo */ }
    throw new Error(msg);
  }
  if (data?.error) throw new Error(data.error);
  return data;
}

// ---------- ficheiros ----------
const urlCache = new Map();
// os links assinados (válidos 2 dias) ficam neste browser: as imagens voltam a sair da cache em vez de virem outra vez da
// internet. Ao sair da conta apagam-se
const URL_TTL = 3600 * 48;
try { const saved = JSON.parse(localStorage.getItem('portal-urls') || '[]'); saved.forEach(([k, v]) => { if (v?.exp > Date.now()) urlCache.set(k, v); }); } catch { /* sem armazenamento */ }
let urlSaveT = 0;
const saveUrls = () => { clearTimeout(urlSaveT); urlSaveT = setTimeout(() => { try { localStorage.setItem('portal-urls', JSON.stringify([...urlCache.entries()].slice(-1500))); } catch { /* cheio ou bloqueado */ } }, 800); };
sb.auth.onAuthStateChange((ev) => { if (ev === 'SIGNED_OUT') { urlCache.clear(); clearTimeout(urlSaveT); try { localStorage.removeItem('portal-urls'); } catch { /* sem armazenamento */ } } });
// imagens que já são links da web (ex.: projetos de demonstração) não passam pelo armazenamento
const isWeb = (p) => /^https?:\/\//.test(p || '');
// 'vf:<caminho>' = fotografia do Viewfinder (balde photos do BlackCat); o resto = ficheiros do projeto
const bucketOf = (path) => (String(path).startsWith('vf:') ? ['photos', path.slice(3)] : [BUCKET, path]);
// endereço já conhecido (sem pedir nada ao servidor), ou null
export const knownUrl = (path) => { if (!path) return null; if (isWeb(path)) return path; const c = urlCache.get(path); return c && c.exp > Date.now() ? c.url : null; };
export async function signedUrl(path) {
  if (!path) return null;
  if (isWeb(path)) return path;
  const c = urlCache.get(path);
  if (c && c.exp > Date.now()) return c.url;
  const [bk, key] = bucketOf(path);
  const { data } = await sb.storage.from(bk).createSignedUrl(key, URL_TTL);
  if (!data) return null;
  urlCache.set(path, { url: data.signedUrl, exp: Date.now() + (URL_TTL - 7200) * 1000 }); saveUrls();
  return data.signedUrl;
}
export async function signedUrls(paths) {
  const need = [...new Set(paths.filter((p) => p && !isWeb(p) && !(urlCache.get(p)?.exp > Date.now())))];
  if (need.length) {
    // por balde: os ficheiros do projeto e (no Studio) as fotografias do Viewfinder, que vêm como 'vf:<caminho>'
    const groups = {};
    for (const p of need) { const [bk, key] = bucketOf(p); (groups[bk] ||= []).push([p, key]); }
    await Promise.all(Object.entries(groups).map(async ([bk, list]) => {
      const { data } = await sb.storage.from(bk).createSignedUrls(list.map((x) => x[1]), URL_TTL);
      const back = new Map(list.map(([p, key]) => [key, p]));
      (data || []).forEach((d) => d.signedUrl && urlCache.set(back.get(d.path) || d.path, { url: d.signedUrl, exp: Date.now() + (URL_TTL - 7200) * 1000 }));
      saveUrls();
    }));
  }
  return Object.fromEntries(paths.filter(Boolean).map((p) => [p, isWeb(p) ? p : urlCache.get(p)?.url]));
}

// Comprime imagens para WebP (máx. 2400 px) antes de enviar. Devolve {blob, w, h}.
export async function compressImage(file, max = 2400) {
  if (file.type === 'image/gif' || file.type === 'image/svg+xml') return { blob: file, w: 800, h: 600, ext: file.type === 'image/gif' ? 'gif' : 'svg' };
  const bmp = await createImageBitmap(file);
  const k = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const w = Math.round(bmp.width * k), h = Math.round(bmp.height * k);
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  cv.getContext('2d').drawImage(bmp, 0, 0, w, h);
  const blob = await new Promise((r) => cv.toBlob(r, 'image/webp', 0.86));
  return { blob, w, h, ext: 'webp' };
}
export async function uploadImage(projectId, folder, file) {
  const { blob, w, h, ext } = await compressImage(file);
  const path = `${projectId}/${folder}/${crypto.randomUUID()}.${ext}`;
  const { error } = await sb.storage.from(BUCKET).upload(path, blob, { cacheControl: '31536000', contentType: blob.type || 'image/webp', upsert: false });
  if (error) throw error;
  return { path, w, h };
}

// instalar a app no computador (Chrome/Edge guardam o pedido; Safari não tem pedido: mostram-se os passos)
let installEvt = null;
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installEvt = e; });
export const isInstalled = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
export async function installApp() {
  if (installEvt) { installEvt.prompt(); const r = await installEvt.userChoice.catch(() => null); installEvt = null; return r?.outcome === 'accepted' ? 'ok' : 'no'; }
  return 'manual';
}
export function registerSW() {
  if ('serviceWorker' in navigator && location.hostname !== 'localhost') {
    navigator.serviceWorker.register(BASE + 'sw.js', { scope: BASE }).catch(() => {});
  }
  watchVersion();
}

// avisa quando há uma versão nova do site publicada (uma janela aberta fica com a versão antiga até recarregar)
function watchVersion() {
  const mine = [...document.querySelectorAll('script[type=module][src]')].map((x) => new URL(x.src, location.href).pathname).sort().join('|');
  if (!mine) return;
  let shown = false;
  const check = async () => {
    if (shown || document.visibilityState !== 'visible') return;
    try {
      const html = await (await fetch(location.pathname.replace(/[^/]*$/, '') + 'index.html', { cache: 'no-store' })).text();
      const doc = new DOMParser().parseFromString(html, 'text/html');
      const live = [...doc.querySelectorAll('script[type=module][src]')].map((x) => new URL(x.getAttribute('src'), location.href).pathname).sort().join('|');
      if (live && live !== mine) {
        shown = true;
        const bar = document.createElement('div');
        bar.className = 'new-version'; bar.setAttribute('role', 'status');
        bar.innerHTML = '<span>Há uma versão nova do studio.</span><button type="button" class="btn primary sm">Atualizar</button><button type="button" class="new-x" aria-label="Fechar">×</button>';
        bar.querySelector('.btn').onclick = () => location.reload();
        bar.querySelector('.new-x').onclick = () => bar.remove();
        document.body.append(bar);
      }
    } catch { /* sem ligação */ }
  };
  setInterval(check, 120000);
  document.addEventListener('visibilitychange', check);
}

export const ICON = {
  sliders: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.2"/><circle cx="9" cy="17" r="2.2"/></svg>',
  download: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14"/></svg>',
  table: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M3.5 9.5h17M3.5 14.5h17M9.5 9.5v10M15 9.5v10"/></svg>',
  globe: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.6 3.6 5.4 3.6 8.5s-1.1 5.9-3.6 8.5c-2.5-2.6-3.6-5.4-3.6-8.5s1.1-5.9 3.6-8.5z"/></svg>',
  plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
  car: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 16v-4l2-5h12l2 5v4"/><rect x="3" y="12" width="18" height="5" rx="1.5"/><circle cx="7.5" cy="17.5" r="1.5"/><circle cx="16.5" cy="17.5" r="1.5"/></svg>',
  columns: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="4" width="7" height="16" rx="2"/><rect x="13.5" y="4" width="7" height="10" rx="2"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
  unlock: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.5-2"/></svg>',
  lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  music: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>',
  question: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14"/><path d="M12 17.5v.01"/></svg>',
  eye: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>',
  chev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
  close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  dots: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/></svg>',
  note: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h14v11l-5 5H5z"/><path d="M14 20v-5h5"/></svg>',
  postit: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5h14v14H5z"/><path d="M5 9h14"/></svg>',
  image: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M21 16l-5-5-8 8"/></svg>',
  pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4h6l-1 6 3 3v1H7v-1l3-3z"/><path d="M12 14v6"/></svg>',
  hanger: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 7.5a2 2 0 1 1 2-2"/><path d="M12 7.5v1.2L3.4 15.6a1.2 1.2 0 0 0 .8 2.1h15.6a1.2 1.2 0 0 0 .8-2.1L12 8.7"/></svg>',
  palette: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18c1.2 0 1.6-1 1.1-1.9-.6-1-.1-2.1 1.1-2.1H17a4 4 0 0 0 4-4c0-5.5-4-10-9-10z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/></svg>',
  list: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/></svg>',
  board: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><rect x="7" y="7" width="5" height="5"/><path d="M14 8h3M14 12h3M7 16h10"/></svg>',
  title: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 6V4h14v2M12 4v16M9 20h6"/></svg>',
  link: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>',
  task: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 12.5l2.8 2.8L16.5 9.5"/></svg>',
  team: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.4"/><path d="M16 14.2c2.8.2 5 2.6 5 5.8"/></svg>',
  info: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/></svg>',
  home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-6h4v6"/></svg>',
  fit: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
  minus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/></svg>',
  trash: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>',
  hide: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3l18 18M10.6 6.1A10 10 0 0 1 12 6c5 0 9 6 9 6a17 17 0 0 1-2.6 3.2M6.6 6.6C4.3 8.2 3 12 3 12s4 6 9 6c1.6 0 3-.4 4.3-1.1M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>',
  eye: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12s4-6 9-6 9 6 9 6-4 6-9 6-9-6-9-6z"/><circle cx="12" cy="12" r="3"/></svg>',
  megaphone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10v4h3l7 4V6L6 10H3zM16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/></svg>',
  bell: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4l2-2zM10 20a2 2 0 0 0 4 0"/></svg>',
  edit: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16v4zM13.5 6.5l4 4"/></svg>',
  copy: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/></svg>',
  open: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/></svg>',
  logout: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h11"/></svg>',
  refresh: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.3 5.7M20 5v6h-6"/></svg>',
  history: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.3-5.7M4 4v4.5h4.5M12 8v4.5l3 1.8"/></svg>',
  money: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6.5 9.5v5M17.5 9.5v5"/></svg>',
  bulb: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg>',
  camera: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="13" height="10" rx="2"/><path d="M16 10.5l5-3v9l-5-3"/></svg>',
  prop: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8l8-4 8 4-8 4z"/><path d="M4 8v8l8 4 8-4V8M12 12v8"/></svg>',
  guide: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-7l-5 4v-4H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><path class="fill" d="M12 6.4l1.1 3 3 1.1-3 1.1-1.1 3-1.1-3-3-1.1 3-1.1z"/></svg>', // conversa com o Claude (desenho nosso)
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  circle: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/></svg>',
  half: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" class="fill"/></svg>',
  done: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" class="fill"/><path d="M8 12.5l2.8 2.8L16.5 9.5" class="ink"/></svg>',
};

const PORTAL_MARK = '<svg class="pmark" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="9.5" fill="none" stroke="currentColor" stroke-width="4.4"/><path d="M5.5 26.5 26.5 5.5" stroke="currentColor" stroke-width="3.2"/></svg>';
export const LOGO = IS_STUDIO
  ? (sub = 'studio') => `<span class="logo plogo" aria-label="PØRTAL ${esc(sub)}">${PORTAL_MARK}<span class="plogo-name">PØRTAL <span>${esc(sub === 'studio' ? 'STUDIØ' : String(sub).toUpperCase())}</span></span></span>`
  : (sub = 'studio') => `<span class="logo" aria-label="byGrain ${esc(sub)}"><span class="logo-mark"><span class="by">by</span><span class="grain">grain</span><span class="reg">®</span></span><span class="logo-sub">${esc(sub)}</span></span>`;

// Tirar um projeto só da minha lista (como no Milanote): os outros continuam a vê-lo.
// Mandar para a reciclagem (para toda a gente) é só para administradores.
export async function loadHidden() { const { data } = await sb.from('project_hidden').select('project_id, hidden_at'); return new Map((data || []).map((x) => [x.project_id, x.hidden_at])); }
export async function hideProject(id) { const { error } = await sb.from('project_hidden').insert({ project_id: id }); if (error && !/duplicate/i.test(error.message)) { toast(error.message); return false; } return true; }
export async function unhideProject(id) { const { error } = await sb.from('project_hidden').delete().eq('project_id', id); if (error) { toast(error.message); return false; } return true; }

// ---------- avisos no telemóvel (web push) ----------
export const VAPID_PUBLIC = FLAVOR.vapid || 'BFN0DLO1kU0Ydsua1qfcY7Jcm-pE0E8To76LCxC1m51yTizh018Lnqp2Wf8ILE2ouHYh-ToVxOuF5hxnqV1s_N8';
const b64u = (s) => { const p = '='.repeat((4 - (s.length % 4)) % 4); const r = atob((s + p).replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from([...r].map((c) => c.charCodeAt(0))); };
export const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
export const isStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
export const pushSupported = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
export async function pushState() {
  if (!pushSupported()) return isIOS() && !isStandalone() ? 'install' : 'unsupported';
  if (Notification.permission === 'denied') return 'denied';
  const reg = await navigator.serviceWorker.getRegistration(BASE); const sub = reg && (await reg.pushManager.getSubscription());
  return sub ? 'on' : 'off';
}
// Ligar avisos: uma tentativa de cada vez (tocar várias vezes no botão não cria inscrições repetidas) e nunca fica
// pendurada sem dizer nada: cada passo tem um tempo máximo e uma explicação do que fazer.
const isAndroid = () => /android/i.test(navigator.userAgent);
export const pushBlockedHelp = () => (isIOS()
  ? 'Os avisos estão bloqueados. Abre <b>Definições → Notificações → PØRTAL</b> e liga «Permitir notificações».'
  : isStandalone()
    ? 'Os avisos estão bloqueados. Abre as <b>Definições do telemóvel → Apps → PØRTAL → Notificações</b> e liga-as. Depois volta aqui.'
    : 'Os avisos estão bloqueados para este site. No Chrome, toca no <b>ícone ao lado do endereço</b> (cadeado ou ajustes) → <b>Permissões → Notificações → Permitir</b>. Depois carrega outra vez em «Ligar avisos».');
const HIDDEN = 'O pedido de autorização não apareceu (às vezes o Chrome esconde-o num pequeno sino ao lado do endereço). Toca no ícone ao lado do endereço → Permissões → Notificações → Permitir, e carrega outra vez em «Ligar avisos».';
class PushHelp extends Error { constructor(html) { super(html.replace(/<[^>]+>/g, '')); this.html = html; } }
const within = (p, ms, msg) => Promise.race([p, new Promise((_, no) => setTimeout(() => no(new PushHelp(msg)), ms))]);
const activated = (reg) => (reg.active ? Promise.resolve(reg) : new Promise((res) => {
  const w = reg.installing || reg.waiting; if (!w) { navigator.serviceWorker.ready.then(res); return; }
  w.addEventListener('statechange', () => { if (w.state === 'activated') res(reg); });
}));
let pushBusy = null;
export function enablePush() { return pushBusy || (pushBusy = enablePushNow().finally(() => { pushBusy = null; })); }
async function enablePushNow() {
  if (!pushSupported()) throw new PushHelp(isIOS() ? 'Primeiro adiciona a app ao ecrã principal (<b>Partilhar → Adicionar ao ecrã principal</b>) e abre-a pelo ícone.' : 'Este browser não recebe avisos. No Android, abre a app no <b>Chrome</b>.');
  let perm = Notification.permission;
  if (perm === 'denied') throw new PushHelp(pushBlockedHelp());
  if (perm !== 'granted') {
    perm = await within(Notification.requestPermission(), 25000, HIDDEN);
    if (perm === 'denied') throw new PushHelp(pushBlockedHelp());
    if (perm !== 'granted') throw new PushHelp(HIDDEN);
  }
  const reg = (await navigator.serviceWorker.getRegistration(BASE)) || (await navigator.serviceWorker.register(BASE + 'sw.js', { scope: BASE }));
  await within(activated(reg), 15000, 'A app ainda não acabou de se preparar no telemóvel. Fecha a página, volta a abri-la e tenta outra vez.');
  let sub;
  try {
    sub = (await reg.pushManager.getSubscription()) || (await within(reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64u(VAPID_PUBLIC) }), 25000, 'O serviço de avisos do telemóvel não respondeu. Verifica a internet e tenta outra vez.'));
  } catch (e) {
    if (e instanceof PushHelp) throw e;
    throw new PushHelp(isAndroid() ? 'Este browser não conseguiu ligar os avisos. Abre a app no <b>Chrome</b> (não no Samsung Internet, no Brave nem dentro do WhatsApp ou do Instagram) e tenta outra vez.' : 'Não foi possível ligar os avisos neste browser (' + esc(e.message || e.name) + ').');
  }
  const j = sub.toJSON(); const ua = navigator.userAgent.slice(0, 200);
  // este aparelho fica só com uma inscrição: tira a mesma e as antigas deste browser
  await sb.from('push_subscriptions').delete().eq('endpoint', j.endpoint);
  if (state.user) await sb.from('push_subscriptions').delete().eq('user_id', state.user.id).eq('user_agent', ua);
  const { error } = await sb.from('push_subscriptions').insert({ endpoint: j.endpoint, p256dh: j.keys.p256dh, auth: j.keys.auth, user_agent: ua });
  if (error) throw error;
  // confirmação no próprio telemóvel: se isto aparece, os avisos chegam
  try { await reg.showNotification('Avisos ligados', { body: 'Vais receber aqui um aviso quando alguém juntar uma tarefa nos teus projetos.', icon: BASE + 'icons/icon-192.png', badge: BASE + 'icons/icon-192.png', tag: 'portal-push-on' }); } catch { /* sem confirmação, não faz mal */ }
}
export async function disablePush() {
  const reg = await navigator.serviceWorker.getRegistration(BASE); const sub = reg && (await reg.pushManager.getSubscription());
  if (sub) { await sb.from('push_subscriptions').delete().eq('endpoint', sub.endpoint); await sub.unsubscribe(); }
}
export const DB_SCHEMA = FLAVOR.schema;

// colunas recolhidas (cenas do Brainstorm, colunas dos boards, reuniões): guardado neste aparelho, por id;
// a vista em colunas do Brainstorm e o board usam a mesma lista, por isso uma cena fechada fica fechada nas duas
const FOLD_KEY = 'portal-col-folded';
let foldSet = null;
const folds = () => { if (!foldSet) { try { foldSet = new Set(JSON.parse(localStorage.getItem(FOLD_KEY) || '[]')); } catch { foldSet = new Set(); } } return foldSet; };
export const isFolded = (id) => folds().has(id);
export function setFolded(id, on) { const s = folds(); if (on) s.add(id); else s.delete(id); try { localStorage.setItem(FOLD_KEY, JSON.stringify([...s].slice(-3000))); } catch { /* sem armazenamento */ } }

// Sem rede ao abrir (a sessão continua guardada): em vez do ecrã de entrada, espera pela ligação e volta a tentar sozinho.
let netTries = 0;
export function waitForNetwork(root, retry, { mobile = false, passive = false } = {}) {
  let t = 0, done = false;
  root.innerHTML = `<main class="auth net-wait ${mobile ? 'auth-mobile' : ''}"><div class="net-box" role="status">
    <span class="net-dot" aria-hidden="true"></span>
    <h1>A ligar ao Studio…</h1>
    <p>Sem ligação à internet por agora. A tua sessão continua iniciada: assim que a rede voltar, isto abre sozinho.</p>
    <button type="button" class="btn" data-net-now>Tentar agora</button></div></main>`;
  root.querySelector('[data-net-now]').addEventListener('click', () => location.reload());
  if (passive) return () => {}; // só o aviso, enquanto a abertura ainda está a tentar
  const stop = () => { done = true; clearTimeout(t); window.removeEventListener('online', soon); document.removeEventListener('visibilitychange', onVis); };
  const again = () => { if (done) return; stop(); retry(); };
  const soon = () => { clearTimeout(t); t = setTimeout(again, 800); };
  const onVis = () => { if (document.visibilityState === 'visible') soon(); };
  window.addEventListener('online', soon); document.addEventListener('visibilitychange', onVis);
  t = setTimeout(again, Math.min(30000, 3000 * 2 ** netTries++)); // 3 s, 6 s, 12 s… até 30 s
  // "Tentar agora" (acima) recarrega a página: começa do zero, sem esperar pelo intervalo da biblioteca de sessões
  return stop;
}

// guarda uma imagem PNG no computador; devolve false se o ficheiro não for uma imagem inteira
export async function savePng(blob, name) {
  if (!blob || blob.size < 200) return false; const h = new Uint8Array(await blob.slice(0, 8).arrayBuffer()); if (h[0] !== 0x89 || h[1] !== 0x50 || h[2] !== 0x4e || h[3] !== 0x47) return false;
  const u = URL.createObjectURL(blob), a = document.createElement('a'); a.href = u; a.download = `${name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\w-]+/g, '-').replace(/^-+|-+$/g, '') || 'imagem'}.png`; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); return true;
}

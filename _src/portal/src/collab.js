import { sb, DB_SCHEMA, toast } from './lib.js';

// Várias pessoas a mexer na mesma ferramenta ao mesmo tempo (tabelas, reuniões, calendário, folha de serviço…).
// Cada ferramenta guarda tudo num só campo (boards.data). Antes, quem guardava por último apagava o que o outro tinha
// feito; por isso havia o "só uma pessoa por página". Agora:
//  · cada gravação só entra se ninguém gravou entretanto (updated_at); se alguém gravou, junta-se o que cada um mudou
//    (desde a última versão que os dois viram) e grava-se o resultado;
//  · quando outra pessoa grava, a mudança chega pelo Realtime (ou ao voltar à janela) e junta-se com o que está aqui;
//  · a página volta a desenhar-se sem tirar o cursor de onde está.
// A junção é por campo: duas pessoas em linhas, células ou questões diferentes não se pisam. Se as duas mudarem
// o mesmo campo ao mesmo tempo, fica o de quem grava por último.

const clone = (x) => (x === undefined ? undefined : JSON.parse(JSON.stringify(x)));
const isObj = (x) => !!x && typeof x === 'object' && !Array.isArray(x);
const stable = (x) => (Array.isArray(x) ? `[${x.map(stable).join(',')}]` : isObj(x) ? `{${Object.keys(x).sort().map((k) => `${JSON.stringify(k)}:${stable(x[k])}`).join(',')}}` : JSON.stringify(x === undefined ? null : x));
export const same = (a, b) => a === b || stable(a) === stable(b);
const idOf = (x) => (isObj(x) && (typeof x.id === 'string' || typeof x.id === 'number') ? String(x.id) : null);
const idList = (a) => Array.isArray(a) && a.every((x) => idOf(x) != null);
const strList = (a) => Array.isArray(a) && a.every((x) => typeof x === 'string');

// b = a última versão que os dois viram; l = a daqui; r = a que está na base de dados
export function merge3(b, l, r) {
  if (same(l, b)) return clone(r);
  if (same(r, b) || same(l, r)) return clone(l);
  if (isObj(l) && isObj(r)) {
    const bo = isObj(b) ? b : {}; const out = {};
    for (const k of new Set([...Object.keys(l), ...Object.keys(r)])) {
      const inL = k in l, inR = k in r, inB = k in bo;
      if (inL && inR) out[k] = merge3(bo[k], l[k], r[k]);
      else if (inL) { if (!inB || !same(l[k], bo[k])) out[k] = clone(l[k]); } // o outro tirou: só fica se aqui mudou
      else if (!inB || !same(r[k], bo[k])) out[k] = clone(r[k]);
    }
    return out;
  }
  if (Array.isArray(l) && Array.isArray(r)) {
    const ba = Array.isArray(b) ? b : [];
    // listas de coisas com id (linhas, colunas, questões, eventos…): junta-se coisa a coisa
    if (idList(l) && idList(r) && idList(ba) && (l.length || r.length)) return mergeById(ba, l, r);
    // listas de ids (pessoas escolhidas, ordem de secções…): o que cada lado juntou entra, o que cada lado tirou sai
    if (strList(l) && strList(r) && strList(ba)) {
      const gone = new Set([...ba.filter((x) => !l.includes(x)), ...ba.filter((x) => !r.includes(x))]);
      const out = []; [...l, ...r].forEach((x) => { if (!gone.has(x) && !out.includes(x)) out.push(x); });
      return out;
    }
    // listas sem id, do mesmo tamanho dos dois lados (ex.: dias da folha de serviço): posição a posição
    if (l.length === r.length && r.length === ba.length) return l.map((x, i) => merge3(ba[i], x, r[i]));
  }
  return clone(l); // o mesmo campo mudou dos dois lados: fica o daqui (é quem grava agora)
}
function mergeById(b, l, r) {
  const B = new Map(b.map((x) => [idOf(x), x])), L = new Map(l.map((x) => [idOf(x), x])), R = new Map(r.map((x) => [idOf(x), x]));
  const out = [];
  l.forEach((x) => {
    const id = idOf(x);
    if (R.has(id)) out.push(merge3(B.get(id), x, R.get(id)));
    else if (!B.has(id) || !same(x, B.get(id))) out.push(clone(x)); // novo aqui, ou apagado lá mas mudado aqui: fica
  });
  r.forEach((x, i) => {
    const id = idOf(x); if (L.has(id)) return;
    if (B.has(id) && same(x, B.get(id))) return; // apagado aqui, sem mudanças lá: sai
    let at = 0; for (let j = i - 1; j >= 0; j--) { const k = out.findIndex((y) => idOf(y) === idOf(r[j])); if (k >= 0) { at = k + 1; break; } }
    out.splice(at, 0, clone(x)); // novo lá: entra a seguir ao mesmo vizinho
  });
  return out;
}

// muda o objeto que a página usa para ficar igual a src, sem trocar os objetos que já lá estavam (pelo id):
// assim um painel aberto (uma reunião, uma linha) continua ligado aos dados certos
export function patchInPlace(t, s) {
  if (isObj(t) && isObj(s)) {
    Object.keys(t).forEach((k) => { if (!(k in s)) delete t[k]; });
    Object.keys(s).forEach((k) => { const tv = t[k], sv = s[k]; if ((isObj(tv) && isObj(sv)) || (Array.isArray(tv) && Array.isArray(sv))) patchInPlace(tv, sv); else t[k] = clone(sv); });
    return t;
  }
  if (Array.isArray(t) && Array.isArray(s)) {
    const byId = new Map(t.filter((x) => idOf(x) != null).map((x) => [idOf(x), x]));
    const next = s.map((sv, i) => {
      const id = idOf(sv); const tv = id != null ? byId.get(id) : idOf(t[i]) == null ? t[i] : undefined;
      return tv !== undefined && ((isObj(tv) && isObj(sv)) || (Array.isArray(tv) && Array.isArray(sv))) ? patchInPlace(tv, sv) : clone(sv);
    });
    t.length = 0; t.push(...next); return t;
  }
  return clone(s);
}

// volta a desenhar sem perder o cursor: guarda o campo onde se está a escrever (valor e seleção) e repõe-no depois
const EDIT = 'input:not([type=checkbox]):not([type=radio]):not([type=file]), textarea, [contenteditable="true"]';
const VOLATILE = new Set(['data-dirty', 'data-raw', 'data-saved', 'data-busy', 'data-open', 'data-state']); // marcas que mudam enquanto se escreve
function keyOf(el) {
  const attrs = [...el.attributes].filter((a) => (a.name.startsWith('data-') || ['name', 'id', 'aria-label'].includes(a.name)) && !VOLATILE.has(a.name) && a.value.length < 80).map((a) => `[${a.name}="${CSS.escape(a.value)}"]`).join('');
  return attrs ? `${el.tagName.toLowerCase()}${attrs}` : null;
}
function pathOf(el, root) {
  const own = keyOf(el); if (!own) return null;
  const parts = [own]; let x = el.parentElement;
  while (x && x !== root && parts.length < 4) { if ([...x.attributes].some((at) => at.name.startsWith('data-'))) { const kx = keyOf(x); if (kx) parts.unshift(kx); } x = x.parentElement; }
  for (let i = parts.length - 1; i >= 0; i--) { const sel = parts.slice(i).join(' '); try { if (root.querySelectorAll(sel).length === 1) return sel; } catch { return null; } }
  return parts.join(' ');
}
export function redrawKeepingFocus(root, redraw) {
  const a = document.activeElement; const inside = a && root?.contains(a) && a.matches?.(EDIT);
  const k = inside ? pathOf(a, root) : null;
  const keep = inside ? { v: a.isContentEditable ? null : a.value, s: a.selectionStart, e: a.selectionEnd, scroll: a.scrollTop } : null;
  const sx = root ? [...root.querySelectorAll('*')].filter((x) => x.scrollLeft || x.scrollTop).map((x) => [keyOf(x) || null, x.scrollLeft, x.scrollTop]) : [];
  redraw();
  if (k) {
    const n = root.querySelectorAll(k); const el = n.length === 1 ? n[0] : null;
    if (!el && n.length > 1) return; // não deu para saber qual era (não acontece com o caminho completo)
    if (el) { if (keep.v != null && el.value !== keep.v) { el.value = keep.v; el.dispatchEvent(new Event('input', { bubbles: true })); } el.focus({ preventScroll: true }); try { el.setSelectionRange(keep.s, keep.e); } catch { /* nada */ } el.scrollTop = keep.scroll; }
  }
  sx.forEach(([sel, l, t]) => { if (!sel) return; const x = root.querySelector(sel); if (x) { x.scrollLeft = l; x.scrollTop = t; } });
}

// doc = collabDoc({ id, at, get, redraw, root }) → doc.write() grava (juntando com o que outros fizeram), doc.destroy()
// table/column: por omissão boards.data. get() devolve o objeto que a página está a usar (é mudado no sítio).
export function collabDoc({ table = 'boards', column = 'data', id, at = null, get, redraw, root, onRemote }) {
  let base = clone(get()); let ver = at; let dead = false; let lastInput = 0; const mine = new Set(); // versões gravadas daqui (o eco do Realtime ignora-se)
  let chain = Promise.resolve();
  const serial = (fn) => (chain = chain.then(fn, fn));
  const onInput = () => { lastInput = Date.now(); };
  document.addEventListener('input', onInput, true);
  let waitT = null;
  const redrawSoon = () => {
    clearTimeout(waitT);
    const typing = Date.now() - lastInput < 1200 && document.activeElement?.matches?.(EDIT);
    if (typing) { waitT = setTimeout(redrawSoon, 700); return; } // a meio de uma palavra: espera um instante
    if (dead || (root && !root.isConnected)) return;
    redrawKeepingFocus(root, redraw); onRemote && onRemote();
  };
  const fetchRow = async () => { const { data } = await sb.from(table).select(`${column}, updated_at`).eq('id', id).maybeSingle(); return data; };
  // junta uma versão de outra pessoa com a daqui; devolve true se ainda há mudanças daqui por gravar
  const absorb = (row) => {
    const remote = row[column] ?? {}; const local = get();
    const merged = merge3(base, local, remote);
    base = clone(remote); ver = row.updated_at;
    if (!same(merged, local)) { patchInPlace(local, merged); redrawSoon(); }
    return !same(merged, remote);
  };
  const writeNow = async (o = {}) => {
    for (let i = 0; i < 6 && !dead; i++) {
      const val = get(); const now = new Date().toISOString();
      let q = sb.from(table).update({ [column]: val, updated_at: now }).eq('id', id); if (ver) q = q.eq('updated_at', ver); if (o.auto) q = q.setHeader('x-client-info', 'portal-auto');
      const { data: rows, error } = await q.select('updated_at');
      if (error) { toast('Não foi possível guardar: ' + error.message); return false; }
      if (rows?.length) { ver = rows[0].updated_at; mine.add(ver); if (mine.size > 50) mine.delete(mine.values().next().value); base = clone(val); return true; }
      const row = await fetchRow(); if (!row) return false; // outra pessoa gravou: junta e tenta outra vez
      if (!absorb(row)) return true;
    }
    if (!dead) toast('Não foi possível guardar agora (muitas mudanças ao mesmo tempo). Volta a tentar.');
    return false;
  };
  const check = async () => { const row = await fetchRow(); if (row && row.updated_at !== ver && absorb(row)) await writeNow(); };
  // mudanças de outras pessoas: pelo Realtime; ao voltar à janela, confirma (se o Realtime falhou pelo caminho)
  const ch = sb.channel(`doc-${table}-${id}-${Math.random().toString(36).slice(2, 8)}`)
    .on('postgres_changes', { event: 'UPDATE', schema: DB_SCHEMA, table, filter: `id=eq.${id}` }, (pl) => {
      // não se usa o que vem no aviso: pode chegar fora de ordem ou cortado (documentos grandes); vai-se buscar a versão atual
      const v = pl.new?.updated_at; if (v && (v === ver || mine.has(v))) return;
      serial(check);
    })
    .subscribe();
  // aviso direto de quem gravou (chega antes do Realtime)
  const onRem = ({ detail: d }) => { if (!dead && d.t === table && (!d.id || d.id === String(id))) serial(check); };
  window.addEventListener('portal-remote', onRem);
  const onVis = () => { if (document.visibilityState === 'visible' && !dead) serial(check); };
  document.addEventListener('visibilitychange', onVis);
  const destroy = () => { if (dead) return; dead = true; clearTimeout(waitT); sb.removeChannel(ch); document.removeEventListener('visibilitychange', onVis); window.removeEventListener('portal-remote', onRem); document.removeEventListener('input', onInput, true); };
  // a página foi trocada (mudou-se de ferramenta): desliga sozinho
  const mo = root ? new MutationObserver(() => { if (!root.isConnected) { mo.disconnect(); destroy(); } }) : null;
  mo?.observe(document.body, { childList: true, subtree: true });
  return { write: (o) => serial(() => writeNow(o)), refresh: () => serial(check), destroy, get version() { return ver; } };
}

import { isFolded, setFolded, trackWrite, DB_SCHEMA, sb, BUCKET, esc, signedUrl, signedUrls, uploadImage, toast, undoToast, modal, confirmBox, ICON, onLeave } from './lib.js';
import { ytId } from './music.js';
import { cropSliders, cropAspect, cropImgStyle } from './imgcrop.js';
const DECOMP_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 17.5h7M17.5 14v7"/></svg>';

// Board infinito à maneira do Milanote: cada cartão é uma linha própria na base de dados,
// por isso duas pessoas podem trabalhar no mesmo board sem se apagarem uma à outra.

const MIN = { column: [220, 120], note: [140, 80], title: [160, 50], image: [80, 60], palette: [180, 110], list: [180, 120], board: [56, 56], link: [180, 80], video: [240, 170], audio: [220, 110] };
export const NOTE_ROLES = { desc: 'Descrição', goal: 'Objetivo da cena', info: 'Informações importantes' };
// zoom do board: de 1% a 500% (como no Miro)
const ZMIN = 0.01, ZMAX = 5;
// escala do conteúdo de um cartão (data.k): ao mudar o tamanho de um grupo, letra e fotos crescem ou encolhem com ele, sem limite
const ck = (it) => { const k = +it?.data?.k; return k > 0 ? k : 1; };
const SIZE = { column: [300, 150], note: [280, 180], title: [520, 72], palette: [320, 150], list: [280, 220], board: [96, 96], link: [300, 110], video: [480, 316], audio: [340, 128] };

// ---------- formatação de texto (notas, títulos, listas) ----------
// Alinhamento, letra e tamanho valem para o cartão inteiro. Negrito, itálico, sublinhado e cor valem para o
// texto selecionado (a escrever) ou para o cartão inteiro (sem seleção). Fontes grátis do Google Fonts.
// cartão copiado com Ctrl+C (fica entre boards enquanto a página estiver aberta)
let CLIP = null;
async function copyToSystem(it) {
  const mark = CLIP.mark;
  try {
    if (it.kind === 'image' && it.data?.path && window.ClipboardItem && navigator.clipboard?.write) {
      const url = await signedUrl(it.data.path);
      const png = await new Promise((res, rej) => { const im = new Image(); im.crossOrigin = 'anonymous'; im.onload = () => { const c = document.createElement('canvas'); c.width = im.naturalWidth; c.height = im.naturalHeight; c.getContext('2d').drawImage(im, 0, 0); c.toBlob((b) => (b ? res(b) : rej()), 'image/png'); }; im.onerror = rej; im.src = url; });
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': png, 'text/plain': new Blob([mark], { type: 'text/plain' }) })]);
      return;
    }
    await navigator.clipboard.writeText(mark);
  } catch { try { await navigator.clipboard.writeText(mark); } catch { /* sem acesso: o Ctrl+V dentro do Studio continua a funcionar pelo CLIP */ } }
}

import { FONTS, SIZES, TEXT_COLORS, HL_COLORS, loadFonts, cleanHtml, fmtStyle } from './textfmt.js';
export { FONTS, cleanHtml };

export function mountBoard(root, { projectId, boardId, onOpenBoard, onUp, onZoom, onSelect, onLinking, presence, embedded = false, canEdit = true }) {
  // embedded: o board dentro de uma página (pré-visualização). Só responde ao teclado, ao colar e à roda do rato
  // depois de se clicar dentro dele; fora disso a página faz scroll e cola normalmente.
  let active = !embedded;
  const onDocDown = (e) => { active = root.contains(e.target); root.classList.toggle('bp-active', active); };
  if (embedded) document.addEventListener('pointerdown', onDocDown, true);
  // cartões que outras pessoas estão a mexer agora (não se podem tocar até largarem)
  let locked = new Map();
  const lockedBy = (id) => locked.get(id);
  const blocked = (id) => { const w = lockedBy(id); if (!w) return false; toast(`${w.uid === presence?.me ? 'Tu, noutra janela' : w.name} está a mexer neste cartão.`); return true; };
  const items = new Map();
  // setas entre cartões (board_items com kind 'arrow' e data { from, to }): ficam à parte dos cartões
  const links = new Map();
  const st = { view: { x: 0, y: 0, k: 1 }, sel: null, multi: new Set(), space: false, lsel: null, linking: null, editing: null, drag: null, pointers: new Map(), pinch: null, dead: false };
  let fmtReady = false;
  const viewKey = `bygrain-view-${boardId}`;
  // a posição e o zoom de cada board ficam guardados neste aparelho: ao voltar, o board está como o deixaste
  const savedView = (() => { try { const v = JSON.parse(localStorage.getItem(viewKey) || 'null'); return v && [v.x, v.y, v.k].every(Number.isFinite) ? v : null; } catch { return null; } })();
  if (savedView) st.view = { ...savedView };

  root.innerHTML = `<div class="stage" tabindex="0" aria-label="Board"><div class="world"></div><div class="drop-hint" hidden>Larga as imagens para as juntar ao board</div><div class="color-bar" hidden role="toolbar" aria-label="Cor do cartão"></div></div>`;
  const stage = root.querySelector('.stage');
  const world = root.querySelector('.world');
  const bar = root.querySelector('.color-bar');
  const COLORS = [['', 'Predefinida'], ['#FFFFFF', 'Branco'], ['#FFE58F', 'Amarelo'], ['#FFC9DE', 'Rosa'], ['#C9D7FF', 'Azul claro'], ['#BFEBD6', 'Verde'], ['#E3D4FF', 'Lilás'], ['#FFD2B0', 'Laranja'], ['#2B2B36', 'Escuro'], ['#1E2AD4', 'Azul Grain'], ['#C8382D', 'Vermelho']];
  const isDark = (hex) => { const h = (hex || '').replace('#', ''); if (h.length !== 6) return false; const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255); return 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.55; };
  function placeBar() {
    bar.hidden = true;
    drawMulti();
    updateFmt();
    const it = st.sel && items.get(st.sel);
    onSelect && onSelect(it && it.kind !== 'image' ? { kind: it.kind, bg: it.data?.bg || '', pit: !!(it.kind === 'note' && it.data?.pit) } : null);
  }
  bar.addEventListener('pointerdown', (e) => e.stopPropagation());
  bar.addEventListener('click', (e) => { const b = e.target.closest('[data-bg]'); if (!b) return; setBg(b.dataset.bg); });
  bar.addEventListener('input', (e) => { if (e.target.matches('[data-bgc]')) setBg(e.target.value, 400); });
  function setBg(c, delay = 0) {
    const it = items.get(st.sel); if (!it) return;
    mark(it, 'bg');
    it.data = { ...(it.data || {}), bg: c || undefined }; if (!c) delete it.data.bg;
    cardEl(it); save(it, ['data'], delay); if (!delay) placeBar();
  }
  // post-it: uma nota solta, com ar de papel (data.pit); a cor de fundo continua a poder mudar
  function setPostit(on) {
    const it = items.get(st.sel); if (!it || it.kind !== 'note') return;
    mark(it, 'bg');
    it.data = { ...(it.data || {}), pit: on || undefined }; if (!on) delete it.data.pit;
    cardEl(it); save(it, ['data']); placeBar();
  }

  // ---------- barra de formatação de texto ----------
  loadFonts();
  const fbar = document.createElement('div');
  fbar.className = 'fmt-bar'; fbar.hidden = true; fbar.setAttribute('role', 'toolbar'); fbar.setAttribute('aria-label', 'Formatar texto');
  fbar.innerHTML = `
    <span class="fmt-col"><button type="button" data-pop="font" title="Letra" aria-label="Letra" aria-expanded="false"><span class="fmt-aa">Aa</span></button>
      <span class="fmt-pop fmt-list" data-popbox="font" hidden>${FONTS.map(([v, l]) => `<button type="button" data-font="${esc(v)}" style="${v ? `font-family:'${v}'` : ''}">${esc(l)}</button>`).join('')}</span></span>
    <span class="fmt-col"><button type="button" data-pop="size" title="Tamanho" aria-label="Tamanho" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7V5h10v2M9 5v14M7 19h4M14 12v-1h6v1M17 11v8M15.5 19h3"/></svg></button>
      <span class="fmt-pop fmt-list" data-popbox="size" hidden>${SIZES.map(([v, l, k]) => `<button type="button" data-size="${v}" style="font-size:${Math.round(13 * k)}px">${l}</button>`).join('')}</span></span>
    <hr>
    <button type="button" data-cmd="bold" title="Negrito (Ctrl+B)" aria-label="Negrito"><b>B</b></button>
    <button type="button" data-cmd="italic" title="Itálico (Ctrl+I)" aria-label="Itálico"><i>I</i></button>
    <button type="button" data-cmd="underline" title="Sublinhado (Ctrl+U)" aria-label="Sublinhado"><u>U</u></button>
    <span class="fmt-col"><button type="button" data-pop="color" data-colbtn title="Cor do texto" aria-label="Cor do texto" aria-expanded="false"><span class="fmt-a">A</span><i data-colbar></i></button>
      <span class="fmt-pop fmt-colors" data-popbox="color" data-colpop hidden>${TEXT_COLORS.map((c) => `<button type="button" data-tc="${c}" class="${c ? '' : 'none'}" style="${c ? `background:${c}` : ''}" aria-label="${c || 'Predefinida'}"></button>`).join('')}<label class="cb-custom" title="Outra cor"><input type="color" data-tcc value="#C8382D" aria-label="Outra cor"><span>+</span></label></span></span>
    <span class="fmt-col"><button type="button" data-pop="hl" data-hlbtn title="Realçar (seleciona o texto primeiro)" aria-label="Realçar texto" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19h6M14.5 4.5l5 5-8 8H6.5v-5z"/></svg></button>
      <span class="fmt-pop fmt-colors fmt-hl" data-popbox="hl" hidden>${HL_COLORS.map(([c, l]) => `<button type="button" data-hl="${c}" class="${c ? '' : 'none'}" style="${c ? `background:${c}` : ''}" title="${l}" aria-label="${l}"></button>`).join('')}</span></span>
    <hr>
    ${[['left', 'Alinhar à esquerda', '<path d="M4 6h16M4 10h10M4 14h16M4 18h10"/>'], ['center', 'Centrar', '<path d="M4 6h16M7 10h10M4 14h16M7 18h10"/>'], ['right', 'Alinhar à direita', '<path d="M4 6h16M10 10h10M4 14h16M10 18h10"/>']].map(([al, l, d]) => `<button type="button" data-align="${al}" title="${l}" aria-label="${l}"><svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg></button>`).join('')}
    <hr>
    <button type="button" data-clear title="Tirar a formatação" aria-label="Tirar a formatação"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h12M12 5l-3 14M4 20l16-16"/></svg></button>`;
  root.appendChild(fbar);
  fbar.addEventListener('pointerdown', (e) => { e.stopPropagation(); if (!e.target.closest('select, input')) e.preventDefault(); });
  const closePops = (except) => fbar.querySelectorAll('[data-popbox]').forEach((p) => { if (p.dataset.popbox !== except) { p.hidden = true; fbar.querySelector(`[data-pop="${p.dataset.popbox}"]`)?.setAttribute('aria-expanded', 'false'); } });
  fbar.querySelectorAll('[data-pop]').forEach((b) => b.addEventListener('click', () => { const box = fbar.querySelector(`[data-popbox="${b.dataset.pop}"]`); closePops(b.dataset.pop); box.hidden = !box.hidden; b.setAttribute('aria-expanded', String(!box.hidden)); }));
  const fmtTarget = () => { const it = st.sel && items.get(st.sel); return it && ['note', 'title', 'list'].includes(it.kind) ? it : null; };
  const selInEdit = () => { const ed = st.editing; if (!ed) return false; const s2 = getSelection(); return s2.rangeCount && !s2.isCollapsed && ed.el.contains(s2.anchorNode); };
  function updateFmt() {
    if (!fmtReady) return;
    const it = fmtTarget();
    fbar.hidden = !it;
    if (!it) { closePops(); return; }
    const f = it.data?.fmt || {};
    fbar.querySelectorAll('[data-font]').forEach((b) => b.classList.toggle('on', (f.font || '') === b.dataset.font));
    fbar.querySelectorAll('[data-size]').forEach((b) => b.classList.toggle('on', (f.size || 'm') === b.dataset.size));
    fbar.querySelectorAll('[data-align]').forEach((b) => b.classList.toggle('on', (f.align || 'left') === b.dataset.align));
    const rich = st.editing && ['note', 'title'].includes(it.kind);
    fbar.querySelectorAll('[data-cmd]').forEach((b) => { const k = { bold: 'b', italic: 'i', underline: 'u' }[b.dataset.cmd]; b.classList.toggle('on', rich && selInEdit() ? document.queryCommandState(b.dataset.cmd) : !!f[k]); });
    fbar.querySelector('[data-colbar]').style.background = f.color || 'currentColor';
  }
  const onSelChange = () => { if (st.editing && !fbar.hidden) updateFmt(); };
  document.addEventListener('selectionchange', onSelChange);
  fmtReady = true;
  const setFmt = (patch) => {
    const it = fmtTarget(); if (!it) return;
    if (!(st.editing && st.editing.id === it.id)) mark(it, 'fmt-' + Object.keys(patch).join());
    const fmt = { ...(it.data?.fmt || {}), ...patch }; Object.keys(fmt).forEach((k) => { if (fmt[k] === '' || fmt[k] == null || fmt[k] === false) delete fmt[k]; });
    it.data = { ...(it.data || {}), fmt }; if (!Object.keys(fmt).length) delete it.data.fmt;
    if (st.editing && st.editing.id === it.id) {
      // a escrever: aplica o estilo ao elemento sem refazer o cartão (para não perder o cursor)
      const box = it.kind === 'list' ? st.editing.el.closest('.list-fmt') : st.editing.el;
      if (box) box.setAttribute('style', fmtStyle(it.kind, fmt));
    } else cardEl(it);
    save(it, ['data'], 300); updateFmt();
  };
  fbar.querySelectorAll('[data-cmd]').forEach((b) => b.addEventListener('click', () => {
    const it = fmtTarget(); if (!it) return;
    if (['note', 'title'].includes(it.kind) && selInEdit()) { document.execCommand('styleWithCSS', false, false); document.execCommand(b.dataset.cmd); updateFmt(); return; }
    const k = { bold: 'b', italic: 'i', underline: 'u' }[b.dataset.cmd]; setFmt({ [k]: !(it.data?.fmt || {})[k] });
  }));
  const colPop = fbar.querySelector('[data-colpop]'); const colBtn = fbar.querySelector('[data-colbtn]');

  let savedRange = null;
  colBtn.addEventListener('pointerdown', () => { const s2 = getSelection(); savedRange = selInEdit() ? s2.getRangeAt(0).cloneRange() : null; });
  const applyColor = (c) => {
    const it = fmtTarget(); if (!it) return;
    if (['note', 'title'].includes(it.kind) && st.editing && savedRange) {
      const s2 = getSelection(); s2.removeAllRanges(); s2.addRange(savedRange);
      document.execCommand('styleWithCSS', false, true); document.execCommand('foreColor', false, c || 'inherit'); document.execCommand('styleWithCSS', false, false);
    } else setFmt({ color: c });
    closePops(); updateFmt();
  };
  colPop.querySelectorAll('[data-tc]').forEach((b) => b.addEventListener('click', () => applyColor(b.dataset.tc)));
  // realce (marcador): só no texto selecionado de uma nota ou título que se está a escrever
  let hlRange = null;
  fbar.querySelector('[data-hlbtn]').addEventListener('pointerdown', () => { const s2 = getSelection(); hlRange = selInEdit() ? s2.getRangeAt(0).cloneRange() : null; });
  fbar.querySelectorAll('[data-hl]').forEach((b) => b.addEventListener('click', () => {
    const it = fmtTarget(); closePops();
    if (!it || !['note', 'title'].includes(it.kind) || !st.editing || !hlRange) { toast('Para realçar, entra na nota e seleciona o texto.'); return; }
    const s2 = getSelection(); s2.removeAllRanges(); s2.addRange(hlRange);
    document.execCommand('styleWithCSS', false, true); document.execCommand('hiliteColor', false, b.dataset.hl || 'transparent'); document.execCommand('styleWithCSS', false, false);
    updateFmt();
  }));
  colPop.querySelector('[data-tcc]').addEventListener('change', (e) => applyColor(e.target.value));
  fbar.querySelectorAll('[data-align]').forEach((b) => b.addEventListener('click', () => setFmt({ align: b.dataset.align === 'left' ? '' : b.dataset.align })));
  fbar.querySelectorAll('[data-font]').forEach((b) => b.addEventListener('click', () => { setFmt({ font: b.dataset.font }); closePops(); }));
  fbar.querySelectorAll('[data-size]').forEach((b) => b.addEventListener('click', () => { setFmt({ size: b.dataset.size === 'm' ? '' : b.dataset.size }); closePops(); }));
  fbar.querySelector('[data-clear]').addEventListener('click', () => {
    const it = fmtTarget(); if (!it) return;
    if (st.editing && st.editing.id === it.id) { const el = st.editing.el; el.innerText = el.innerText; }
    if (!(st.editing && st.editing.id === it.id)) mark(it);
    const d = { ...(it.data || {}) }; delete d.fmt; delete d.html; it.data = d;
    if (!(st.editing && st.editing.id === it.id)) cardEl(it); else { const box = it.kind === 'list' ? st.editing.el.closest('.list-fmt') : st.editing.el; box?.removeAttribute('style'); }
    save(it, ['data']); updateFmt();
  });

  // ---------- vista ----------
  function applyView() {
    const { x, y, k } = st.view;
    world.style.transform = `translate(${x}px, ${y}px) scale(${k})`;
    world.style.setProperty('--bk', k); // os botões da seta ficam sempre do mesmo tamanho no ecrã
    if (st.lsel) lnSoon();
    stage.style.backgroundPosition = `${x}px ${y}px`;
    let gs = 96 * k; while (gs < 24) gs *= 4; // muito afastado: a grelha não vira pó
    stage.style.backgroundSize = `${gs}px ${gs}px`;
    onZoom && onZoom(k);
    placeBar && placeBar();
    clearTimeout(applyView.s); applyView.s = setTimeout(sharpen, 180);
    clearTimeout(applyView.t);
    if (!st.viewReady) return; // antes de o board carregar não se grava nada (não apaga a posição guardada)
    applyView.t = setTimeout(() => { try { localStorage.setItem(viewKey, JSON.stringify(st.view)); } catch { /* sem armazenamento */ } }, 300);
  }
  const toWorld = (cx, cy) => { const r = stage.getBoundingClientRect(); return { x: (cx - r.left - st.view.x) / st.view.k, y: (cy - r.top - st.view.y) / st.view.k }; };
  function zoomAt(cx, cy, factor) {
    const r = stage.getBoundingClientRect();
    const k2 = Math.max(ZMIN, Math.min(ZMAX, st.view.k * factor));
    const px = cx - r.left, py = cy - r.top;
    st.view.x = px - (px - st.view.x) * (k2 / st.view.k);
    st.view.y = py - (py - st.view.y) * (k2 / st.view.k);
    st.view.k = k2; applyView();
  }
  // Ctrl + roda: zoom suave. Cada passo da roda junta-se a um alvo e o zoom chega lá aos poucos
  // (rato: ~12% por passo; trackpad/pinça: segue o gesto quase direto).
  const zs = { want: 0, cx: 0, cy: 0, raf: 0 };
  function smoothZoom(e) {
    let d = e.deltaY * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? 400 : 1);
    d = Math.max(-120, Math.min(120, d));
    const rate = Math.abs(d) < 40 ? 0.006 : 0.0012;
    zs.want += -d * rate; zs.cx = e.clientX; zs.cy = e.clientY;
    if (!zs.raf) zs.raf = requestAnimationFrame(stepZoom);
  }
  function stepZoom() {
    const part = Math.abs(zs.want) < 0.002 ? zs.want : zs.want * 0.28;
    zs.want -= part;
    zoomAt(zs.cx, zs.cy, Math.exp(part));
    zs.raf = zs.want ? requestAnimationFrame(stepZoom) : 0;
  }
  function zoomBy(f) { const r = stage.getBoundingClientRect(); zoomAt(r.left + r.width / 2, r.top + r.height / 2, f); }
  function setZoom(k) { zoomBy(k / st.view.k); }
  function fit() {
    const r = stage.getBoundingClientRect();
    if (!items.size) { st.view = { x: r.width / 2 - 200, y: r.height / 2 - 120, k: 1 }; applyView(); return; }
    let x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity;
    items.forEach((it) => { x1 = Math.min(x1, it.x); y1 = Math.min(y1, it.y); x2 = Math.max(x2, it.x + it.w); y2 = Math.max(y2, it.y + it.h); });
    const pad = 120;
    const k = Math.max(ZMIN, Math.min(1.1, Math.min(r.width / (x2 - x1 + pad * 2), r.height / (y2 - y1 + pad * 2))));
    st.view = { k, x: r.width / 2 - ((x1 + x2) / 2) * k, y: r.height / 2 - ((y1 + y2) / 2) * k };
    applyView();
  }

  // ---------- filtro de imagens (etiquetas, cor, cena) ----------
  // As imagens que não batem ficam esbatidas no sítio, sem desarrumar o board. A cor compara-se com a paleta de cada
  // imagem, lida das miniaturas neste aparelho (refan.js, que só se carrega quando é preciso).
  const flt = { tags: new Set(), color: null, scene: null };
  const pals = new Map(); // id do cartão → paleta
  const fltSubs = new Set();
  let anP = null, anm = null, palsP = null, scP = null, viewerHook = null;
  const anMod = () => (anP ||= import('./refan.js').then((m) => (anm = m)));
  const fltOn = () => !!(flt.tags.size || flt.color || flt.scene);
  const images = () => [...items.values()].filter((x) => x.kind === 'image' && x.data?.path);
  const notifyFlt = () => fltSubs.forEach((f) => { try { f(); } catch { /* quem ouve não pode partir o board */ } });
  const scenesP = () => (scP ||= sb.from('scenes').select('id, number, heading, position').eq('project_id', projectId).order('position').then(({ data }) => data || [], () => []));
  function fltMatch(it) {
    if (it.kind !== 'image' || !it.data?.path) return false;
    const d = it.data;
    for (const t of flt.tags) if (!(d.tags || []).includes(t)) return false;
    if (flt.scene && (d.scene || '_') !== flt.scene) return false;
    if (flt.color) { const pl = pals.get(it.id); if (!pl || !anm || anm.colorDistance(pl, flt.color.lab) > 0.09) return false; }
    return true;
  }
  function applyFilter() {
    const on = fltOn();
    world.classList.toggle('filtering', on);
    world.querySelectorAll('.card').forEach((el) => { const it = items.get(el.dataset.id); el.classList.toggle('hit', on && !!it && fltMatch(it)); });
    notifyFlt();
  }
  // paletas de todas as imagens (as que já se leram ficam guardadas neste aparelho): 3 de cada vez
  function loadPals(onStep) {
    if (palsP) return palsP;
    palsP = (async () => {
      const m = await anMod();
      const list = images(), todo = list.filter((it) => !pals.has(it.id));
      let n = list.length - todo.length; onStep?.(n, list.length);
      const src = (it) => (it.data.thumb && !/\.gif$/i.test(it.data.path) ? it.data.thumb : it.data.path);
      const need = todo.map(src).filter((x) => !urls[x]);
      if (need.length) urls = { ...urls, ...(await signedUrls(need)) };
      let i = 0;
      const worker = async () => { while (i < todo.length) { const it = todo[i++]; const u = urls[src(it)]; try { if (u) pals.set(it.id, await m.paletteOf(it.data.path, u)); } catch { /* imagem que não se lê */ } onStep?.(++n, list.length); } };
      await Promise.all([worker(), worker(), worker()]);
      return pals;
    })().finally(() => { palsP = null; });
    return palsP;
  }
  async function setFilter(f) {
    if (f.color) { const m = await anMod(); await loadPals(); flt.color = { hex: String(f.color).toUpperCase(), lab: m.hexToLab(f.color) }; } else if ('color' in f) flt.color = null;
    if ('tags' in f) flt.tags = new Set(f.tags || []);
    if ('scene' in f) flt.scene = f.scene || null;
    applyFilter();
  }
  // etiquetas e cena de uma imagem (painel de análise)
  function setImgData(it, patch) {
    const cur = items.get(it.id) || it; mark(cur, 'tags');
    const d = { ...(cur.data || {}), ...patch };
    Object.keys(patch).forEach((k) => { if (patch[k] == null || (Array.isArray(patch[k]) && !patch[k].length)) delete d[k]; });
    cur.data = d; cardEl(cur); save(cur, ['data'], 250); applyFilter();
  }
  // a paleta de uma imagem passa a cartão Paleta, ao lado da imagem
  async function paletteCard(it, colors) {
    const w = Math.max(MIN.palette[0], 28 + colors.length * 70 + 40), h = SIZE.palette[1], g = 30;
    const title = it.data?.caption ? `Paleta · ${it.data.caption}`.slice(0, 60) : 'Paleta';
    // o primeiro sítio livre à volta da imagem: por baixo, à direita, à esquerda, por cima (senão, por baixo de tudo)
    const free = (x, y) => ![...items.values()].some((o) => o.id !== it.id && x < o.x + o.w + 10 && x + w + 10 > o.x && y < o.y + o.h + 10 && y + h + 10 > o.y);
    const tries = [[it.x, it.y + it.h + g], [it.x + it.w + g, it.y], [it.x - w - g, it.y], [it.x, it.y - h - g]];
    let [x, y] = tries.find(([a, b]) => free(a, b)) || [it.x, Math.max(...[...items.values()].map((o) => o.y + o.h)) + g];
    if (it.data?.col) [x, y] = [it.x + it.w + g + 300, it.y]; // imagem numa coluna: ao lado da coluna, para não entrar nela
    const ins = await create('palette', { x: x + w / 2, y: y + h / 2 }, { title, colors }, [w, h]);
    if (ins) toast('Paleta posta no board, junto da imagem.');
  }

  // ---------- desenhar cartões ----------
  let urls = {};
  // Imagens: no board mostra-se uma miniatura (data.thumb, ~480 px); a imagem inteira só quando o cartão fica grande
  // no ecrã (zoom). Assim um board com centenas de fotos não tem de descodificar centenas de imagens grandes.
  const THUMB = 480;
  const bigOnScreen = (it) => it.w * st.view.k * (window.devicePixelRatio || 1) > THUMB * 1.15;
  const imgSrc = (it) => { const d = it.data || {}; return (d.thumb && urls[d.thumb] && !bigOnScreen(it)) ? urls[d.thumb] : urls[d.path]; };
  // depois de mexer no zoom: troca miniatura ↔ imagem inteira só nos cartões que estão à vista
  function sharpen() {
    const r = stage.getBoundingClientRect(); const { x, y, k } = st.view;
    const need = [];
    items.forEach((it) => {
      if (it.kind !== 'image' || !it.data?.thumb || !it.data?.path) return;
      const img = world.querySelector(`[data-id="${it.id}"] .img-crop img`); if (!img) return;
      const vis = it.x * k + x < r.width && (it.x + it.w) * k + x > 0 && it.y * k + y < r.height && (it.y + it.h) * k + y > 0;
      const want = vis && bigOnScreen(it) ? it.data.path : it.data.thumb;
      if (!urls[want]) { need.push(want); return; }
      if (img.getAttribute('src') !== urls[want]) img.src = urls[want];
    });
    if (need.length) signedUrls(need).then((u) => { urls = { ...urls, ...u }; sharpen(); });
  }
  // miniatura a partir de uma imagem (blob): webp com o lado maior = THUMB
  async function makeThumb(blob) {
    const bmp = await createImageBitmap(blob);
    const s = Math.min(1, THUMB / Math.max(bmp.width, bmp.height));
    const cv = document.createElement('canvas'); cv.width = Math.max(1, Math.round(bmp.width * s)); cv.height = Math.max(1, Math.round(bmp.height * s));
    cv.getContext('2d').drawImage(bmp, 0, 0, cv.width, cv.height); bmp.close?.();
    const out = await new Promise((r) => cv.toBlob(r, 'image/webp', 0.8)); cv.width = cv.height = 0;
    return out;
  }
  async function uploadThumb(blob) {
    const t = await makeThumb(blob); const path = `${projectId}/board/t-${crypto.randomUUID()}.webp`;
    const { error } = await sb.storage.from(BUCKET).upload(path, t, { cacheControl: '31536000', contentType: 'image/webp', upsert: false });
    if (error) throw error; return path;
  }
  // imagens antigas sem miniatura: fazem-se aos poucos, em segundo plano, por quem abre o board (só uma vez)
  async function backfillThumbs() {
    const todo = [...items.values()].filter((it) => it.kind === 'image' && it.data?.path && !it.data.thumb && !it.data.shared && !/\\.gif$/i.test(it.data.path));
    for (const it of todo) {
      if (st.dead) return;
      try {
        const u = urls[it.data.path] || (await signedUrls([it.data.path]))[it.data.path]; if (!u) continue;
        const res = await fetch(u); if (!res.ok) continue;
        const path = await uploadThumb(await res.blob());
        const cur = items.get(it.id); if (!cur || cur.data?.thumb) { await sb.storage.from(BUCKET).remove([path]); continue; }
        const data = { ...cur.data, thumb: path };
        const { error } = await sb.from('board_items').update({ data }).eq('id', it.id);
        if (error) { await sb.storage.from(BUCKET).remove([path]); return; } // sem permissão para mexer: pára
        cur.data = data; urls = { ...urls, ...(await signedUrls([path])) };
        const img = world.querySelector(`[data-id="${it.id}"] .img-crop img`); if (img && !bigOnScreen(cur)) img.src = urls[path];
      } catch { /* fica para a próxima */ }
    }
  }
  let covers = {}; // capa automática: a primeira imagem do board de dentro
  function inner(it) {
    const d = it.data || {};
    switch (it.kind) {
      case 'column': { const mem = members(it.id); const n = mem.length; const fold = isFolded(it.id);
        const head = `<div class="col-h">${d.scene ? `<span class="col-scn" title="${d.scene.standby ? 'Cena em standby' : `Cena ${sceneNum(it)}`}">${sceneNum(it)}</span>` : ''}<span class="txt col-title" data-field="title">${esc(d.title || 'Coluna')}</span><span class="col-n">${n}</span><button type="button" class="col-fold" data-ui="colfold" aria-expanded="${!fold}" title="${fold ? 'Abrir' : 'Recolher'}" aria-label="${fold ? 'Abrir a coluna' : 'Recolher a coluna'}">${ICON.chev}</button></div>`;
        if (fold) { const peek = colPeek(it, mem); return `${head}<div class="col-peek">${peek.text ? `<p>${esc(peek.text)}</p>` : ''}<span>${esc(peek.count)}</span></div>`; }
        return `${head}${n ? '' : '<div class="col-empty">Arrasta cartões para aqui</div>'}`; }
      case 'note': return `${d.role || d.shot ? `<div class="note-role">${esc(d.shot ? 'Plano' : NOTE_ROLES[d.role] || '')}</div>` : ''}<div class="txt note-txt" data-field="text" style="${fmtStyle('note', d.fmt)}">${d.html ? cleanHtml(d.html) : esc(d.text || '')}</div>`;
      case 'title': return `<div class="txt title-txt" data-field="text" style="${fmtStyle('title', d.fmt)}">${d.html ? cleanHtml(d.html) : esc(d.text || 'Título')}</div>`;
      // recorte: pegas a meio de cada lado da imagem (cropSliders, em cardEl)
      case 'image': return `${urls[d.path] || urls[d.thumb] ? `<div class="img-crop"><img src="${esc(imgSrc(it))}" alt="${esc(d.caption || '')}" draggable="false" loading="lazy" decoding="async" style="${d.crop ? cropImgStyle(d.crop) : 'width:100%;height:100%;object-fit:cover'}"></div>` : '<div class="img-wait">A carregar…</div>'}${d.caption ? `<div class="caption">${esc(d.caption)}</div>` : ''}`;
      case 'palette': return `<div class="txt card-h" data-field="title">${esc(d.title || 'Paleta')}</div>
        <div class="swatches">${(d.colors || []).map((c, i) => `<div class="sw"><button type="button" data-ui="color" data-i="${i}" style="background:${esc(c)}" aria-label="Mudar cor ${esc(c)}"></button><span>${esc(c.toUpperCase())}</span><button type="button" class="x" data-ui="rmcolor" data-i="${i}" aria-label="Tirar cor">${ICON.close}</button></div>`).join('')}
        <button type="button" class="sw-add" data-ui="addcolor" aria-label="Juntar cor">${ICON.plus}</button></div>`;
      case 'list': return `<div class="list-fmt" style="${fmtStyle('list', d.fmt)}"><div class="txt card-h" data-field="title">${esc(d.title || 'Lista')}</div>
        <ul class="checklist">${(d.items || []).map((li, i) => `<li class="${li.done ? 'done' : ''}"><button type="button" class="chk" data-ui="toggle" data-i="${i}" aria-label="${li.done ? 'Desmarcar' : 'Marcar'}">${li.done ? ICON.check : ''}</button><span class="txt" data-field="item" data-i="${i}">${esc(li.text)}</span><button type="button" class="x" data-ui="rmitem" data-i="${i}" aria-label="Tirar">${ICON.close}</button></li>`).join('')}</ul>
        <button type="button" class="add-item" data-ui="additem">${ICON.plus} Item</button></div>`;
      case 'board': { const cov = urls[d.cover] || covers[d.board_id];
        return `<div class="bcov" ${cov ? `style="background-image:url('${esc(cov)}')"` : ''}>${cov ? '' : ICON.board}</div><div class="txt bname" data-field="title">${esc(d.title || 'Board')}</div><button type="button" class="cov-btn" data-ui="cover" title="Mudar a capa" aria-label="Mudar a capa">${ICON.image}</button><button type="button" class="cov-btn dc-btn" data-ui="decomp" title="Desfazer aqui: passa todos os elementos deste board para aqui (o board original não se perde se estiver noutro sítio)" aria-label="Desfazer o board aqui">${DECOMP_ICON}</button>`; }
      case 'video': { const id = ytId(d.url); const playing = st.playing === it.id;
        return `<div class="vid-h"><span class="txt card-h" data-field="title">${esc(d.title || 'Pre-vis')}</span><a class="open-link sm" data-ui="link" href="${esc(d.url || '#')}" target="_blank" rel="noopener noreferrer" title="Abrir no YouTube">${ICON.open}</a></div>
          <div class="vid" data-ui="media">${!id ? '<p class="muted small">Link do YouTube inválido.</p>' : playing ? `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0" title="${esc(d.title || 'Vídeo')}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>` : `<button type="button" class="vid-play" data-ui="play" aria-label="Ver o vídeo"><img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" draggable="false" onerror="this.remove()"><span>▶</span></button>`}</div>`; }
      case 'audio': return `<div class="txt card-h" data-field="title">${esc(d.title || d.name || 'Música')}</div><div data-ui="media" class="aud">${urls[d.path] ? `<audio controls preload="metadata" src="${esc(urls[d.path])}"></audio>` : '<span class="muted small">A carregar…</span>'}</div>`;
      case 'link': { let host = ''; try { host = new URL(d.url).hostname.replace(/^www\./, ''); } catch { /* url inválido */ }
        const yid = ytId(d.url);
        if (yid) return `<a class="yt-ref" data-ui="link" href="${esc(d.url)}" target="_blank" rel="noopener noreferrer"><img src="https://i.ytimg.com/vi/${yid}/hqdefault.jpg" alt="" draggable="false" onerror="this.remove()"><i>${ICON.open}</i></a><div class="txt card-h" data-field="title">${esc(d.title || 'Referência')}</div>`;
        return `<div class="txt card-h" data-field="title">${esc(d.title || host || 'Ligação')}</div><div class="link-host">${esc(host)}</div><a class="open-link" data-ui="link" href="${esc(d.url || '#')}" target="_blank" rel="noopener noreferrer">Abrir ${ICON.open}</a>`; }
      default: return '';
    }
  }
  function cardEl(it) {
    let el = world.querySelector(`[data-id="${it.id}"]`);
    if (!el) { el = document.createElement('div'); el.className = `card k-${it.kind}`; el.dataset.id = it.id; world.appendChild(el); }
    if (it.kind === 'palette') it.w = Math.max(it.w, 28 + (it.data?.colors || []).length * 70 + 40);
    const k = ck(it); // com escala, o cartão desenha-se com zoom e as medidas dividem-se por ela (no ecrã ficam iguais)
    el.style.cssText = `left:${it.x / k}px;top:${it.y / k}px;width:${it.w / k}px;height:${it.h / k}px;z-index:${it.z}${k !== 1 ? `;zoom:${k};--ck:${k}` : ''}`;
    el.innerHTML = `${inner(it)}<div class="rs" data-rs aria-hidden="true"></div>`;
    if (it.kind === 'note' || it.kind === 'title') decorateRefs(el);
    el.classList.toggle('in-fold', !!(it.data?.col && it.kind !== 'column' && isFolded(it.data.col)));
    if (it.kind === 'note') fitNotesSoon();
    if (it.kind === 'image') imageCrop(it, el);
    const bg = it.data?.bg;
    el.classList.toggle('dark-bg', !!bg && isDark(bg) && it.kind !== 'title');
    el.classList.toggle('light-tile', it.kind === 'board' && !!bg && !isDark(bg));
    const pit = it.kind === 'note' && !!it.data?.pit;
    el.classList.toggle('pit', pit);
    el.classList.toggle('dflt', !bg && !pit && !['title', 'image', 'board', 'audio', 'video', 'line', 'arrow'].includes(it.kind));
    if (bg && it.kind === 'title') el.style.color = bg;
    else if (bg && it.kind === 'board') el.style.setProperty('--tile', bg);
    else if (bg) el.style.background = bg;
    el.classList.toggle('sel', st.sel === it.id);
    el.classList.toggle('hit', fltOn() && fltMatch(it));
    const lk = lockedBy(it.id);
    el.classList.toggle('card-locked', !!lk);
    if (lk) { el.style.setProperty('--lk', lk.color || '#F08A24'); el.dataset.lockName = lk.name; } else delete el.dataset.lockName;
    if (links.size) lnSoon();
    return el;
  }
  // recortar na própria imagem: a imagem não muda de escala, o cartão acompanha o recorte (igual às páginas)
  function imageCrop(it, el) {
    const fr = el.querySelector('.img-crop'); if (!fr) return;
    const img = fr.querySelector('img');
    // imagens antigas sem tamanho guardado: lê-se quando a imagem carregar
    if (!it.data?.w || !it.data?.h) { img?.addEventListener('load', () => { if (!img.naturalWidth) return; it.data = { ...(it.data || {}), w: img.naturalWidth, h: img.naturalHeight }; save(it, ['data'], 400);
      // o cartão passa a ter a proporção da imagem (sem cortes); numa coluna, a coluna volta a arrumar-se
      if (it.data.col && items.get(it.data.col)) layoutCol(items.get(it.data.col)); else if (!it.data.crop) { const h = Math.round(it.w * img.naturalHeight / img.naturalWidth); if (h && Math.abs(h - it.h) > 2) { it.h = h; el.style.height = h / ck(it) + 'px'; save(it, ['h'], 400); } }
      imageCrop(it, el); }, { once: true }); return; }
    let s0 = null, cc = null;
    const nat = () => ({ w: it.data.w, h: it.data.h });
    cropSliders(fr, {
      nat, get: () => it.data?.crop, zoom: () => st.view.k * ck(it),
      apply: (c) => { cc = c; fr.querySelector('img').style.cssText = cropImgStyle(c); },
      box: {
        start: () => { mark(it, 'crop'); s0 = { x: it.x, y: it.y, w: it.w, h: it.h }; return { left: Infinity, right: Infinity, top: Infinity }; },
        move: (dl, dt, dw) => {
          it.x = Math.round(s0.x + dl); it.y = Math.round(s0.y + dt); it.w = Math.round(s0.w + dw);
          it.h = Math.round(it.w / (cropAspect(cc, it.data.w, it.data.h) || 1));
          Object.assign(el.style, { left: `${it.x}px`, top: `${it.y}px`, width: `${it.w}px`, height: `${it.h}px` }); placeBar();
        },
        end: () => {},
        cancel: () => { Object.assign(it, s0); cardEl(it); placeBar(); },
      },
      commit: (c) => {
        const d = { ...(it.data || {}) }; if (c) d.crop = c; else delete d.crop;
        it.data = d; cardEl(it); placeBar(); save(it, ['data', 'x', 'y', 'w', 'h']);
      },
    });
  }
  // ---------- colunas (como no Milanote): os cartões lá dentro empilham-se e a coluna cresce com eles ----------
  // cada cartão guarda a coluna em data.col e a ordem em data.ci
  const COL_HEAD = 50, COL_PAD = 10, COL_GAP = 10;
  // cenas do Brainstorm: colunas com data.scene, numeradas pela ordem (data.scene.order)
  function sceneNum(col) { if (col.data?.scene?.standby) return '–'; const l = [...items.values()].filter((c) => c.kind === 'column' && c.data?.scene && !c.data.scene.standby).sort((a, b) => (a.data.scene.order ?? 0) - (b.data.scene.order ?? 0)); return l.indexOf(col) + 1; }
  function members(colId) { return [...items.values()].filter((i) => i.kind !== 'column' && i.data?.col === colId).sort((a, b) => (a.data.ci ?? 0) - (b.data.ci ?? 0)); }
  // coluna recolhida: só o cabeçalho e um resumo (a descrição da cena, se houver, e quantos cartões tem)
  const notePlain = (d) => { if (!d) return ''; if (d.html) { const t = document.createElement('div'); t.innerHTML = String(d.html).replace(/<br\s*\/?>/gi, '\n').replace(/<\/(div|p|li)>/gi, '\n'); return (t.textContent || '').trim(); } return d.text || ''; };
  function colPeek(col, mem) {
    const desc = mem.find((m) => m.kind === 'note' && m.data?.role === 'desc');
    const shots = mem.filter((m) => (m.kind === 'image' || m.kind === 'note') && (m.data?.shot || m.data?.shot_ref)).length;
    const rest = mem.filter((m) => !(m.kind === 'note' && m.data?.role)).length - shots;
    const count = col.data?.scene ? [shots ? `${shots} ${shots === 1 ? 'plano' : 'planos'}` : '', rest ? `${rest} ${rest === 1 ? 'cartão' : 'cartões'}` : ''].filter(Boolean).join(' · ') || 'Sem planos'
      : `${mem.length} ${mem.length === 1 ? 'cartão' : 'cartões'}`;
    const text = notePlain(desc?.data).replace(/\s+/g, ' ').trim();
    return { text: text.length > 180 ? text.slice(0, 177) + '…' : text, count };
  }
  function toggleFold(col) {
    setFolded(col.id, !isFolded(col.id));
    const el = world.querySelector(`[data-id="${col.id}"]`); el?.classList.add('fold-anim'); setTimeout(() => el?.classList.remove('fold-anim'), 260);
    layoutCol(col, false); members(col.id).forEach(cardEl);
    if (!isFolded(col.id)) members(col.id).forEach((m) => { const me = world.querySelector(`[data-id="${m.id}"]`); me?.classList.add('fold-show'); setTimeout(() => me?.classList.remove('fold-show'), 300); });
  }
  function layoutCol(col, persist = true) {
    if (!col || col.kind !== 'column') return;
    // numa coluna com escala (data.k), as margens e os cartões de dentro seguem a mesma escala
    const K = ck(col), pad = COL_PAD * K, gap = COL_GAP * K, kch = new Set();
    let y = col.y + COL_HEAD * K; const w = Math.max(120 * K, col.w - pad * 2); const changed = new Set();
    members(col.id).forEach((m, i) => {
      const mk = ck(m);
      if (Math.abs(mk - K) > 0.0001) { const d = { ...(m.data || {}) }; if (K === 1) delete d.k; else d.k = K; m.data = d; if (m.kind !== 'image') m.h = Math.round(m.h * K / mk); kch.add(m); changed.add(m); }
      let h = m.h;
      if (m.kind === 'image' && m.data?.w && m.data?.h) h = Math.round(w / (cropAspect(m.data.crop, m.data.w, m.data.h) || m.data.w / m.data.h));
      if (m.x !== col.x + pad || m.y !== y || m.w !== w || m.h !== h) { Object.assign(m, { x: col.x + pad, y, w, h }); changed.add(m); }
      if (m.z <= col.z) { m.z = col.z + 1 + i; changed.add(m); }
      y += h + gap;
    });
    let H = Math.max(SIZE.column[1] * K, y - col.y - gap + pad + (members(col.id).length ? 0 : 60 * K));
    if (isFolded(col.id)) { // a altura certa do resumo só se sabe depois de desenhado
      persist = false; col.h = H; cardEl(col);
      const pk = world.querySelector(`[data-id="${col.id}"] .col-peek`); H = COL_HEAD * K + (pk ? (Math.ceil(pk.offsetHeight) + 2) * K : 40 * K); col.h = -1;
    }
    if (col.h !== H) { col.h = H; changed.add(col); }
    cardEl(col); changed.forEach((m) => m !== col && cardEl(m));
    if (persist) changed.forEach((m) => save(m, m === col ? ['h'] : kch.has(m) ? ['x', 'y', 'w', 'h', 'z', 'data'] : ['x', 'y', 'w', 'h', 'z'], 250));
  }
  // a coluna debaixo do ponteiro (ou do canto do cartão); aceita-se largar até 60 px abaixo do fim da coluna
  function colUnder(it, pt) {
    const cx = pt ? pt.x : it.x + Math.min(it.w / 2, 60), cy = pt ? pt.y : it.y + Math.min(it.h / 2, 30);
    return [...items.values()].filter((c) => c.kind === 'column' && c.id !== it.id && cx >= c.x && cx <= c.x + c.w && cy >= c.y && cy <= c.y + c.h + 60).sort((a, b) => b.z - a.z)[0] || null;
  }
  function dropInColumn(it, pt) {
    const old = it.data?.col ? items.get(it.data.col) : null; const col = colUnder(it, pt);
    if (col) {
      const others = members(col.id).filter((m) => m.id !== it.id);
      const yy = pt ? pt.y : it.y; const idx = others.findIndex((m) => yy < m.y + m.h / 2);
      const prev = idx <= 0 ? null : others[idx - 1], next = idx < 0 ? null : others[idx];
      const ci = next && prev ? ((prev.data.ci ?? 0) + (next.data.ci ?? 0)) / 2 : next ? (next.data.ci ?? 0) - 1 : prev || others.length ? ((others[others.length - 1]?.data.ci) ?? 0) + 1 : 0;
      it.data = { ...(it.data || {}), col: col.id, ci }; save(it, ['data']);
      if (isFolded(col.id)) { setFolded(col.id, false); members(col.id).forEach(cardEl); }
      if (old && old.id !== col.id) layoutCol(old);
      layoutCol(col); return true;
    }
    if (old) { const d = { ...(it.data || {}) }; delete d.col; delete d.ci; it.data = d; save(it, ['data']); layoutCol(old); cardEl(it); }
    return false;
  }
  function relayoutAllCols() { [...items.values()].filter((c) => c.kind === 'column').forEach((c) => layoutCol(c, false)); }
  function renderAll() { world.innerHTML = ''; [...items.values()].sort((a, b) => a.z - b.z).forEach(cardEl); lnSoon(); }

  // ---------- setas ----------
  // Uma camada SVG por baixo dos cartões. Cada seta vai da borda de um cartão à borda do outro (com uma folga),
  // linha fina e ponta aberta pequena; acompanha os cartões quando se mexem. Clicar na seta seleciona-a
  // (Delete ou × para a tirar, com Desfazer). Setas de cartões que já não existem simplesmente não se desenham.
  const SVGNS = 'http://www.w3.org/2000/svg';
  const LN_GAP = 8, LN_HEAD = 11;
  let lnSvg = null, lnX = null, lnQ = 0, lnHint = null;
  function lnLayer() {
    if (!lnSvg || !world.contains(lnSvg)) { lnSvg = document.createElementNS(SVGNS, 'svg'); lnSvg.setAttribute('class', 'bln-layer'); world.prepend(lnSvg); }
    return lnSvg;
  }
  const lnRect = (id) => { const it = id && items.get(id); if (!it || (it.data?.col && it.kind !== 'column' && isFolded(it.data.col))) return null; return it; };
  function lnEdge(r, tx, ty) {
    const cx = r.x + r.w / 2, cy = r.y + r.h / 2, dx = tx - cx, dy = ty - cy;
    if (!dx && !dy) return { x: cx, y: cy };
    const t = Math.min(dx ? (r.w / 2 + LN_GAP) / Math.abs(dx) : Infinity, dy ? (r.h / 2 + LN_GAP) / Math.abs(dy) : Infinity);
    return { x: cx + dx * t, y: cy + dy * t };
  }
  // a curva: data.bend é quanto o meio da seta se afasta da linha reta (px do board, para um lado ou para o outro)
  const lnAxis = (A, B) => { const ac = { x: A.x + A.w / 2, y: A.y + A.h / 2 }, bc = { x: B.x + B.w / 2, y: B.y + B.h / 2 }; const L = Math.hypot(bc.x - ac.x, bc.y - ac.y) || 1; return { ac, bc, m: { x: (ac.x + bc.x) / 2, y: (ac.y + bc.y) / 2 }, n: { x: -(bc.y - ac.y) / L, y: (bc.x - ac.x) / L } }; };
  function lnGeo(A, B, bend = 0) {
    const { ac, bc, m, n } = lnAxis(A, B);
    const top = { x: m.x + n.x * bend, y: m.y + n.y * bend }; // o ponto do meio da curva
    const aim = bend ? { x: 2 * top.x - m.x, y: 2 * top.y - m.y } : null; // para onde a seta sai e entra
    const p1 = lnEdge(A, aim ? aim.x : bc.x, aim ? aim.y : bc.y), p2 = lnEdge(B, aim ? aim.x : ac.x, aim ? aim.y : ac.y);
    const dx = p2.x - p1.x, dy = p2.y - p1.y, L = Math.hypot(dx, dy);
    // cartões encostados ou por cima um do outro: não há espaço para a seta
    if (L < 16 || dx * (bc.x - ac.x) + dy * (bc.y - ac.y) <= 0) return null;
    const f = (v) => Math.round(v * 10) / 10;
    // curva quadrática que passa pelo ponto do meio
    const c = bend ? { x: 2 * top.x - (p1.x + p2.x) / 2, y: 2 * top.y - (p1.y + p2.y) / 2 } : null;
    const tx = c ? p2.x - c.x : dx, ty = c ? p2.y - c.y : dy, tl = Math.hypot(tx, ty) || 1;
    const ux = tx / tl, uy = ty / tl, hx = p2.x - ux * LN_HEAD, hy = p2.y - uy * LN_HEAD, s = LN_HEAD * 0.5;
    const mx = c ? 0.25 * p1.x + 0.5 * c.x + 0.25 * p2.x : (p1.x + p2.x) / 2, my = c ? 0.25 * p1.y + 0.5 * c.y + 0.25 * p2.y : (p1.y + p2.y) / 2;
    return { line: c ? `M${f(p1.x)} ${f(p1.y)}Q${f(c.x)} ${f(c.y)} ${f(p2.x)} ${f(p2.y)}` : `M${f(p1.x)} ${f(p1.y)}L${f(p2.x)} ${f(p2.y)}`, head: `M${f(hx - uy * s)} ${f(hy + ux * s)}L${f(p2.x)} ${f(p2.y)}L${f(hx + uy * s)} ${f(hy - ux * s)}`, mx: f(mx), my: f(my), n, side: bend < 0 ? -1 : 1 };
  }
  function drawLinks() {
    lnQ = 0; if (st.dead) return;
    const svg = lnLayer(); let html = ''; let mid = null;
    links.forEach((l) => {
      const A = lnRect(l.data?.from), B = lnRect(l.data?.to); if (!A || !B) return;
      const g = lnGeo(A, B, +l.data?.bend || 0); if (!g) return;
      const on = st.lsel === l.id; if (on) mid = g;
      html += `<g class="bln${on ? ' on' : ''}${st.drag?.mode === 'bend' && st.drag.id === l.id ? ' bending' : ''}" data-blink="${esc(l.id)}"><path class="bln-hit" d="${g.line}"/><path class="bln-l" d="${g.line}${g.head}"/></g>`;
    });
    const lk = st.linking;
    if (lk?.from && lk.pt) { const A = lnRect(lk.from); const g = A && lnGeo(A, { x: lk.pt.x, y: lk.pt.y, w: 0, h: 0 }); if (g) html += `<g class="bln bln-pre"><path class="bln-l" d="${g.line}${g.head}"/></g>`; }
    svg.innerHTML = html;
    if (st.lsel && !mid) st.lsel = null;
    if (mid && canEdit) {
      // pega no meio da seta (arrastar para curvar, duplo clique para endireitar) e o × ao lado, do lado de fora da curva
      if (!lnX || !world.contains(lnX)) {
        lnX = document.createElement('div'); lnX.className = 'bln-ui';
        lnX.innerHTML = `<span class="bln-h" data-blinkh title="Arrasta para curvar · duplo clique para endireitar" aria-hidden="true"></span><button type="button" class="bln-x" data-blinkx title="Tirar a seta (Delete)" aria-label="Tirar a seta">${ICON.close}</button>`;
        world.appendChild(lnX);
      }
      const off = 26 / st.view.k * mid.side;
      lnX.style.zIndex = maxZ() + 2;
      Object.assign(lnX.querySelector('.bln-h').style, { left: `${mid.mx}px`, top: `${mid.my}px` });
      Object.assign(lnX.querySelector('.bln-x').style, { left: `${f1(mid.mx + mid.n.x * off)}px`, top: `${f1(mid.my + mid.n.y * off)}px` });
    } else if (lnX) { lnX.remove(); lnX = null; }
  }
  const f1 = (v) => Math.round(v * 10) / 10;
  // curvar: arrastar a seta (ou a pega do meio); perto da reta encaixa a direito
  function bendAt(l, pt) {
    const A = lnRect(l.data?.from), B = lnRect(l.data?.to); if (!A || !B) return 0;
    const { m, n } = lnAxis(A, B); const b = (pt.x - m.x) * n.x + (pt.y - m.y) * n.y;
    return Math.abs(b) < 12 / st.view.k ? 0 : Math.round(b);
  }
  function setBend(l, bend, persist) {
    const d = { ...(l.data || {}) }; if (bend) d.bend = bend; else delete d.bend; l.data = d; lnSoon();
    if (persist) trackWrite(sb.from('board_items').update({ data: d }).eq('id', l.id).then(({ error }) => { if (error) toast('Não foi possível guardar: ' + error.message); }));
  }
  function lnSoon() { if (!lnQ) lnQ = requestAnimationFrame(drawLinks); }
  function selectLink(id) { if (st.sel) select(null); st.lsel = id; lnSoon(); }
  const linked = (a, b) => [...links.values()].some((l) => (l.data?.from === a && l.data?.to === b) || (l.data?.from === b && l.data?.to === a));
  async function addLink(from, to) {
    if (linked(from, to)) return toast('Estes dois cartões já estão ligados.');
    const { data: ins, error } = await sb.from('board_items').insert({ board_id: boardId, kind: 'arrow', x: 0, y: 0, w: 0, h: 0, z: 0, data: { from, to } }).select().single();
    if (error) return toast('Não foi possível ligar: ' + error.message);
    links.set(ins.id, ins); record({ t: 'add', row: rowOf(ins) }); lnSoon();
  }
  async function removeLink(l) {
    if (!l) return;
    record({ t: 'del', row: rowOf(l) });
    links.delete(l.id); st.lsel = null; lnSoon();
    const { error } = await sb.from('board_items').delete().eq('id', l.id);
    if (error) return toast(error.message);
    undoToast('Seta tirada.', () => { if (document.body.contains(world)) undo(); });
  }
  async function applyLinkOp(op, dir) {
    if ((op.t === 'add') === (dir === 'redo')) {
      const { error } = await sb.from('board_items').insert(op.row);
      if (error && !/duplicate/i.test(error.message)) { toast(error.message); return null; }
      links.set(op.row.id, { ...op.row });
    } else { links.delete(op.row.id); if (st.lsel === op.row.id) st.lsel = null; await sb.from('board_items').delete().eq('id', op.row.id); }
    lnSoon(); return op;
  }
  // pôr/tirar uma linha que pode ser cartão ou seta (desfazer um board, tempo real)
  function putRow(r) { if (r.kind === 'arrow') { links.set(r.id, { ...r }); lnSoon(); } else { items.set(r.id, { ...r }); cardEl(items.get(r.id)); } }
  function dropRow(id) { if (links.delete(id)) { if (st.lsel === id) st.lsel = null; lnSoon(); return; } items.delete(id); world.querySelector(`[data-id="${id}"]`)?.remove(); lnSoon(); }
  // modo "Seta": toca no cartão de onde sai e depois no cartão onde acaba (Esc ou Cancelar para sair)
  function setLinkHint() { if (lnHint) lnHint.querySelector('span').textContent = st.linking?.from ? 'Agora toca no cartão onde a seta acaba' : 'Toca no cartão de onde sai a seta'; }
  function startLink() {
    if (!canEdit) return;
    if (st.linking) { stopLink(); return; }
    if (st.editing) commitEdit();
    st.linking = { from: st.sel && items.get(st.sel) ? st.sel : null, pt: null };
    st.lsel = null; stage.classList.add('bln-mode');
    lnHint = document.createElement('div'); lnHint.className = 'bln-hint'; lnHint.setAttribute('role', 'status');
    lnHint.innerHTML = '<span></span><button type="button" class="btn ghost sm" data-blncancel>Cancelar</button>';
    lnHint.addEventListener('pointerdown', (e) => e.stopPropagation());
    lnHint.querySelector('[data-blncancel]').addEventListener('click', () => stopLink());
    root.appendChild(lnHint); setLinkHint(); lnSoon(); onLinking?.(true);
  }
  function stopLink() {
    if (!st.linking) return;
    st.linking = null; stage.classList.remove('bln-mode'); lnHint?.remove(); lnHint = null; lnSoon(); onLinking?.(false);
  }

  // ---------- vários cartões de uma vez ----------
  // Arrastar no vazio desenha um retângulo: os cartões que toca ficam selecionados (uma coluna leva os cartões de dentro).
  // Shift + clique junta ou tira; Ctrl+A seleciona tudo; Esc desmarca. Com vários: arrastar um deles mexe todos, a pega do
  // canto e os botões − / + mudam o tamanho de todos, Delete apaga-os; Ctrl+Z desfaz tudo junto.
  // A vista mexe-se com a roda/trackpad, espaço + arrastar, o botão do meio, ou um dedo.
  const colMember = (x) => x && x.kind !== 'column' && x.data?.col && items.get(x.data.col);
  const cardBox = (x) => { const el = world.querySelector(`[data-id="${x.id}"]`); const k = ck(x); return { x: x.x, y: x.y, w: el ? el.offsetWidth * k : x.w, h: el ? el.offsetHeight * k : Math.max(0, x.h) }; };
  function boxOf(list) {
    let x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity;
    list.forEach((x) => { const b = cardBox(x); x1 = Math.min(x1, b.x); y1 = Math.min(y1, b.y); x2 = Math.max(x2, b.x + b.w); y2 = Math.max(y2, b.y + b.h); });
    return { x1, y1, x2, y2 };
  }
  function setMulti(ids) {
    const set = new Set([...ids].filter((id) => items.get(id) && !colMember(items.get(id))));
    if (set.size < 2) { select(set.size ? [...set][0] : null); return; }
    select(null);
    st.multi = set;
    world.querySelectorAll('.card').forEach((c) => c.classList.toggle('msel', set.has(c.dataset.id)));
    drawMulti();
  }
  // os cartões do grupo e os de dentro das colunas do grupo (vão atrás delas)
  function multiItems() {
    const list = [...st.multi].map((id) => items.get(id)).filter(Boolean);
    return { list, all: [...list, ...list.filter((x) => x.kind === 'column').flatMap((c) => members(c.id))] };
  }
  let mFrame = null, mBar = null;
  function drawMulti() {
    const { list } = multiItems();
    if (list.length < 2) { mFrame?.remove(); mBar?.remove(); mFrame = mBar = null; return; }
    const b = boxOf(list), k = st.view.k;
    if (!mFrame) { mFrame = document.createElement('div'); mFrame.className = 'msel-frame'; mFrame.innerHTML = '<span class="msel-h" data-mrs title="Arrasta para mudar o tamanho de todos"></span>'; world.appendChild(mFrame); }
    Object.assign(mFrame.style, { left: `${b.x1 - 6 / k}px`, top: `${b.y1 - 6 / k}px`, width: `${b.x2 - b.x1 + 12 / k}px`, height: `${b.y2 - b.y1 + 12 / k}px`, borderWidth: `${1.5 / k}px`, zIndex: maxZ() + 2 });
    mFrame.style.setProperty('--hs', `${16 / k}px`);
    if (!mBar) {
      mBar = document.createElement('div'); mBar.className = 'msel-bar'; mBar.setAttribute('role', 'toolbar'); mBar.setAttribute('aria-label', 'Cartões selecionados');
      mBar.addEventListener('pointerdown', (e) => e.stopPropagation());
      mBar.addEventListener('click', (e) => { const btn = e.target.closest('[data-mact]'); if (!btn) return; const a = btn.dataset.mact; if (a === 'del') removeMulti(); else if (a === 'up') scaleMulti(1.15); else if (a === 'down') scaleMulti(1 / 1.15); else select(null); });
      stage.appendChild(mBar);
    }
    if (mBar.dataset.n !== String(list.length)) {
      mBar.dataset.n = list.length;
      mBar.innerHTML = `<b>${list.length} selecionados</b><button type="button" data-mact="down" title="Mais pequenos" aria-label="Mais pequenos">−</button><button type="button" data-mact="up" title="Maiores" aria-label="Maiores">+</button><button type="button" data-mact="del" class="danger-text" title="Apagar (Delete)">Apagar</button><button type="button" data-mact="none" title="Desmarcar (Esc)" aria-label="Desmarcar">×</button>`;
    }
    // a barra fica por cima do grupo (por baixo, se em cima não couber)
    const r = stage.getBoundingClientRect(), bw = mBar.offsetWidth, bh = mBar.offsetHeight;
    const sx = b.x1 * k + st.view.x, ex = b.x2 * k + st.view.x; let top = b.y1 * k + st.view.y - bh - 14;
    if (top < 8) top = b.y2 * k + st.view.y + 14;
    mBar.style.left = `${Math.max(8, Math.min(r.width - bw - 8, (sx + ex) / 2 - bw / 2))}px`; mBar.style.top = `${Math.max(8, Math.min(r.height - bh - 8, top))}px`;
  }
  function multiState() {
    const { list, all } = multiItems();
    return { list, all, b: boxOf(list), orig: new Map(all.map((x) => [x.id, { x: x.x, y: x.y, w: x.w, h: x.h, k: ck(x) }])), before: new Map(all.map((x) => [x.id, snap(x)])) };
  }
  function startMulti(mode, e) { st.drag = { mode, sx: e.clientX, sy: e.clientY, moved: false, ...multiState() }; }
  // tamanho de todos a partir do canto de cima à esquerda do grupo (imagens mantêm a proporção; colunas arrumam-se)
  function scaleApply(g, s, persist) {
    const { b } = g;
    g.list.forEach((x) => {
      const o = g.orig.get(x.id); const nk = Math.round(o.k * s * 10000) / 10000; const [mw, mh] = (MIN[x.kind] || [40, 30]).map((v) => v * nk);
      // o conteúdo (letra, fotos) acompanha: a escala do cartão multiplica-se pela do gesto
      if (nk !== ck(x)) { const d = { ...(x.data || {}) }; if (Math.abs(nk - 1) < 0.001) delete d.k; else d.k = nk; x.data = d; const e0 = world.querySelector(`[data-id="${x.id}"]`); if (e0) { e0.style.zoom = nk === 1 ? '' : nk; e0.style.setProperty('--ck', nk); } }
      x.x = Math.round(b.x1 + (o.x - b.x1) * s); x.y = Math.round(b.y1 + (o.y - b.y1) * s); x.w = Math.round(Math.max(mw, o.w * s));
      if (x.kind === 'image' && x.data?.w && x.data?.h) x.h = Math.round(x.w / (cropAspect(x.data.crop, x.data.w, x.data.h) || x.data.w / x.data.h));
      else if (x.kind !== 'column') x.h = Math.round(Math.max(mh, o.h * s));
      const el = world.querySelector(`[data-id="${x.id}"]`);
      if (el) { const k = ck(x); el.style.left = `${x.x / k}px`; el.style.top = `${x.y / k}px`; el.style.width = `${x.w / k}px`; if (x.kind !== 'column') el.style.height = `${x.h / k}px`; }
      if (x.kind === 'column') layoutCol(x, persist);
    });
  }
  function multiMove(g, e, dx, dy) {
    const k = st.view.k;
    if (g.mode === 'box') {
      const x1 = Math.min(g.sx, e.clientX), y1 = Math.min(g.sy, e.clientY), x2 = Math.max(g.sx, e.clientX), y2 = Math.max(g.sy, e.clientY);
      if (!g.moved && x2 - x1 + y2 - y1 < 5) return;
      g.moved = true;
      Object.assign(g.box.style, { left: `${x1 - g.r.left}px`, top: `${y1 - g.r.top}px`, width: `${x2 - x1}px`, height: `${y2 - y1}px` });
      const a = toWorld(x1, y1), z = toWorld(x2, y2);
      const hit = [...items.values()].filter((x) => !colMember(x)).filter((x) => { const el = world.querySelector(`[data-id="${x.id}"]`); if (!el || el.classList.contains('in-fold')) return false; const c = cardBox(x); return c.x < z.x && c.x + c.w > a.x && c.y < z.y && c.y + c.h > a.y; }).map((x) => x.id);
      g.cur = new Set([...g.keep, ...hit]);
      world.querySelectorAll('.card').forEach((c) => c.classList.toggle('msel', g.cur.has(c.dataset.id)));
      return;
    }
    if (!g.moved && Math.abs(dx) + Math.abs(dy) < 4) return;
    g.moved = true;
    if (g.mode === 'mmove') {
      g.all.forEach((x) => { const o = g.orig.get(x.id); x.x = Math.round(o.x + dx / k); x.y = Math.round(o.y + dy / k); const el = world.querySelector(`[data-id="${x.id}"]`); if (el) { el.style.left = `${x.x / ck(x)}px`; el.style.top = `${x.y / ck(x)}px`; } });
    } else {
      const W = g.b.x2 - g.b.x1, H = g.b.y2 - g.b.y1;
      scaleApply(g, Math.max(0.02, Math.min(50, (W + H + (dx + dy) / k) / Math.max(1, W + H))), false);
    }
    drawMulti(); if (links.size) lnSoon();
  }
  function multiCommit(g) {
    const ops = g.all.map((x) => ({ t: 'upd', id: x.id, before: g.before.get(x.id) }));
    g.all.forEach((x) => { save(x, ['x', 'y', 'w', 'h', 'data']); if (x.kind === 'note') fitNote(x); });
    record({ t: 'batch', ops }); drawMulti(); if (links.size) lnSoon();
  }
  function multiEnd(g) {
    if (g.mode === 'box') { g.box.remove(); if (g.moved) setMulti(g.cur || g.keep); else if (g.keep.size) setMulti(g.keep); return; }
    if (!g.moved) return;
    if (g.mode === 'mscale') g.list.filter((x) => x.kind === 'column').forEach((c) => layoutCol(c));
    multiCommit(g);
  }
  function scaleMulti(f) {
    const g = multiState(); if (g.list.length < 2) return;
    scaleApply(g, f, true); multiCommit(g);
  }
  async function removeMulti() {
    const { list } = multiItems(); if (!list.length) return;
    const boards = list.filter((x) => x.kind === 'board' && !x.data?.link);
    if (boards.length && !(await confirmBox(`Apagar ${list.length} cartões, incluindo ${boards.length === 1 ? 'um board e tudo o que tem dentro' : `${boards.length} boards e tudo o que têm dentro`}?`, 'Apagar'))) return;
    const ops = list.filter((x) => x.kind !== 'board').map((x) => ({ t: 'del', row: rowOf(x) }));
    select(null);
    for (const x of list) await remove(x, { quiet: true });
    if (ops.length) { record({ t: 'batch', ops }); undoToast(`${list.length} apagados.`, () => { if (document.body.contains(world)) undo(); }); } else toast('Apagados.');
  }
  function select(id) {
    if (id && st.lsel) { st.lsel = null; lnSoon(); }
    if (st.multi.size) { st.multi.clear(); world.querySelectorAll('.card.msel').forEach((c) => c.classList.remove('msel')); }
    st.sel = id;
    presence?.setCard(id || null);
    world.querySelectorAll('.card').forEach((c) => c.classList.toggle('sel', c.dataset.id === id));
    placeBar();
  }

  // ---------- gravar ----------
  // um temporizador por cartão, mas os campos juntam-se: mexer no texto e logo a seguir no tamanho grava os dois
  const saveT = new Map();
  function save(it, fields, delay = 0) {
    const cur = saveT.get(it.id) || { fields: new Set() };
    fields.forEach((f) => cur.fields.add(f));
    clearTimeout(cur.t);
    const run = () => {
      if (saveT.get(it.id) !== cur) return;
      saveT.delete(it.id);
      const patch = {}; cur.fields.forEach((f) => (patch[f] = it[f]));
      return trackWrite(sb.from('board_items').update(patch).eq('id', it.id).then(({ error }) => { if (error) toast('Não foi possível guardar: ' + error.message); }));
    };
    saveT.set(it.id, cur);
    if (delay) { cur.t = setTimeout(run, delay); cur.flush = run; } else run();
  }
  const flushItems = () => [...saveT.values()].forEach((c) => { clearTimeout(c.t); c.flush?.(); });
  const maxZ = () => Math.max(0, ...[...items.values()].map((i) => i.z));

  // ---------- desfazer / refazer (Ctrl+Z, Ctrl+Shift+Z ou Ctrl+Y) ----------
  // Cada operação guarda o "antes": mover, redimensionar, escrever, cor, formatação, criar e apagar cartões.
  const undoStack = []; const redoStack = [];
  const snap = (it) => JSON.parse(JSON.stringify({ x: it.x, y: it.y, w: it.w, h: it.h, z: it.z, data: it.data || {} }));
  const rowOf = (it) => ({ id: it.id, board_id: it.board_id || boardId, project_id: it.project_id, kind: it.kind, x: it.x, y: it.y, w: it.w, h: it.h, z: it.z, data: JSON.parse(JSON.stringify(it.data || {})) });
  const pending = new Map(); // ficheiros que só se apagam se ninguém desfizer
  function record(op) { undoStack.push(op); if (undoStack.length > 80) undoStack.shift(); redoStack.length = 0; }
  let lastMark = { id: null, at: 0, kind: '' };
  // chamar ANTES de mudar um cartão; mudanças seguidas do mesmo tipo (ex.: arrastar a cor) contam como uma
  function mark(it, kind = 'edit') {
    if (!it) return;
    const now = Date.now();
    if (lastMark.id === it.id && lastMark.kind === kind && now - lastMark.at < 900 && kind !== 'edit') { lastMark.at = now; return; }
    lastMark = { id: it.id, at: now, kind };
    record({ t: 'upd', id: it.id, before: snap(it) });
  }
  async function applyOp(op, dir) {
    if (op.t === 'batch') {   // vários cartões de uma vez (mexer, tamanho, apagar): desfaz-se tudo junto
      const back = [];
      for (const o of [...op.ops].reverse()) { const b = await applyOp(o, dir); if (b) back.push(b); }
      [...new Set(op.ops.map((o) => o.id || o.row?.id).map((id) => items.get(id)).filter((x) => x?.kind === 'column'))].forEach((c) => layoutCol(c));
      return { t: 'batch', ops: back.reverse() };
    }
    if (op.t === 'decomp') return applyDecomp(op, dir);
    if (op.row?.kind === 'arrow') return applyLinkOp(op, dir);
    if (op.t === 'lupd') { const l = links.get(op.id); if (!l) return null; const now = JSON.parse(JSON.stringify(l.data || {})); setBend(l, +op.before.bend || 0, true); return { ...op, before: now }; }
    if (op.t === 'upd') {
      const it = items.get(op.id); if (!it) return null;
      const now = snap(it); Object.assign(it, JSON.parse(JSON.stringify(op.before)));
      cardEl(it); save(it, ['x', 'y', 'w', 'h', 'z', 'data']); viewerHook?.(it); if (it.kind === 'image') applyFilter();
      return { ...op, before: now };
    }
    const insert = (op.t === 'add') === (dir === 'redo');
    if (insert) {
      const row = op.row;
      const { error } = await sb.from('board_items').insert(row);
      if (error && !/duplicate/i.test(error.message)) { toast(error.message); return null; }
      pending.delete(row.id); items.set(row.id, { ...row }); cardEl(items.get(row.id)); select(row.id);
    } else {
      const it = items.get(op.row.id); if (!it) return op;
      items.delete(it.id); world.querySelector(`[data-id="${it.id}"]`)?.remove(); if (st.sel === it.id) { st.sel = null; placeBar(); }
      lnSoon(); refreshRefs();
      await sb.from('board_items').delete().eq('id', it.id);
    }
    return op;
  }
  async function undo() {
    if (st.editing) commitEdit();
    const op = undoStack.pop(); if (!op) return toast('Nada para desfazer.');
    const back = await applyOp(op, 'undo'); if (back) redoStack.push(back);
  }
  async function redo() {
    const op = redoStack.pop(); if (!op) return toast('Nada para refazer.');
    const back = await applyOp(op, 'redo'); if (back) undoStack.push(back);
  }

  async function create(kind, at, data = {}, size) {
    const r = stage.getBoundingClientRect();
    const c = at || dropAt || toWorld(r.left + r.width / 2, r.top + r.height / 2); dropAt = null;
    const [w, h] = size || SIZE[kind] || [260, 160];
    const row = { board_id: boardId, kind, x: Math.round(c.x - w / 2), y: Math.round(c.y - h / 2), w, h, z: maxZ() + 1, data };
    const { data: ins, error } = await sb.from('board_items').insert(row).select().single();
    if (error) { toast('Não foi possível criar: ' + error.message); return null; }
    items.set(ins.id, ins); cardEl(ins); select(ins.id);
    record({ t: 'add', row: rowOf(ins) });
    if (kind === 'image') notifyFlt();
    if (kind !== 'column' && colUnder(ins)) dropInColumn(ins);
    return ins;
  }

  // o que o projeto já tem: música e pre-vis do seguimento, das ferramentas "Música e pre-vis" e de outros boards
  async function projectMedia() {
    const [{ data: pr }, { data: tools }, { data: cards }] = await Promise.all([
      sb.from('projects').select('music').eq('id', projectId).maybeSingle(),
      sb.from('boards').select('id, title, data').eq('project_id', projectId).eq('kind', 'media'),
      sb.from('board_items').select('id, board_id, kind, data').eq('project_id', projectId).in('kind', ['audio', 'video']),
    ]);
    const out = { audio: [], video: [] }; const seen = new Set();
    const push = (k, x) => { const key = k + (x.path || x.url); if (seen.has(key)) return; seen.add(key); out[k].push(x); };
    const fromMusic = (m, where) => {
      if (!m) return;
      if (m.audio_path) push('audio', { path: m.audio_path, title: (m.audio_name || 'Música').replace(/\.[^.]+$/, ''), where });
      if (m.previs_url && ytId(m.previs_url)) push('video', { url: m.previs_url, title: 'Pre-vis', where });
      (m.refs || []).forEach((r) => ytId(r.url) && push('video', { url: r.url, title: r.title || 'Referência', where: `${where} · referência` }));
    };
    fromMusic(pr?.music, 'Seguimento');
    (tools || []).forEach((t) => fromMusic(t.data, t.title));
    (cards || []).filter((c) => c.board_id !== boardId).forEach((c) => (c.kind === 'audio' ? c.data?.path && push('audio', { path: c.data.path, title: c.data.title || c.data.name || 'Música', where: 'Outro board' }) : c.data?.url && push('video', { url: c.data.url, title: c.data.title || 'Vídeo', where: 'Outro board' })));
    return out;
  }
  async function pickMedia(kind) {
    const m = modal(`<h2>${kind === 'audio' ? 'Juntar música' : 'Juntar pre-vis ou vídeo'}</h2><div data-mlist><p class="muted">A procurar no projeto…</p></div>`);
    const list = (await projectMedia())[kind];
    m.el.querySelector('[data-mlist]').innerHTML = `${list.length ? `<p class="muted small">Já existe no projeto:</p><div class="pick-list">${list.map((x, i) => `<button type="button" class="pick-it" data-i="${i}">${kind === 'audio' ? ICON.music : `<img src="https://i.ytimg.com/vi/${ytId(x.url)}/default.jpg" alt="" onerror="this.remove()">`}<span><strong>${esc(x.title)}</strong><small>${esc(x.where)}</small></span>${ICON.plus}</button>`).join('')}</div>` : `<p class="muted small">Ainda não há ${kind === 'audio' ? 'música' : 'vídeos'} no projeto.</p>`}
      <div class="row between"><button type="button" class="btn ghost" data-close>Cancelar</button><button type="button" class="btn primary" data-new>${kind === 'audio' ? `${ICON.plus} Carregar outro ficheiro` : `${ICON.plus} Colar outro link`}</button></div>`;
    m.el.querySelectorAll('[data-i]').forEach((b) => b.addEventListener('click', async () => {
      const x = list[+b.dataset.i]; m.close();
      if (kind === 'audio') { urls = { ...urls, ...(await signedUrls([x.path])) }; create('audio', null, { path: x.path, title: x.title, shared: true }); }
      else create('video', null, { url: x.url, title: x.title });
    }));
    m.el.querySelector('[data-new]').addEventListener('click', () => { m.close(); add(kind, { fresh: true }); });
    m.el.querySelector('[data-mlist] [data-close]').addEventListener('click', () => m.close());
  }

  // ponto onde a ferramenta foi largada (arrastar da barra); fica à espera do primeiro cartão criado
  let dropAt = null;
  // juntar um board: ligar um que já existe no projeto (moodboards de figurino e de décors, boards de outras ferramentas) ou criar um novo
  async function newChild() {
    const { data: b, error } = await sb.from('boards').insert({ project_id: projectId, parent_id: boardId, title: 'Novo board' }).select().single();
    if (error) return toast(error.message);
    return create('board', null, { board_id: b.id, title: 'Novo board' });
  }
  async function boardMenu() {
    const { data: all } = await sb.from('boards').select('id, title, kind, parent_id, data').eq('project_id', projectId).in('kind', ['board', 'wrd']).order('title');
    const here = new Set([...items.values()].filter((x) => x.kind === 'board').map((x) => x.data?.board_id));
    // não deixa ligar o próprio board nem os de cima (dava uma volta sem fim)
    const up = new Set([boardId]); let cur = (all || []).find((b) => b.id === boardId);
    while (cur?.parent_id) { up.add(cur.parent_id); cur = (all || []).find((b) => b.id === cur.parent_id); }
    const list = (all || []).filter((b) => !up.has(b.id));
    const label = (b) => (b.kind === 'wrd' ? (b.data?.location_id ? 'Moodboard de décor' : b.data?.page ? 'Board de uma página' : 'Moodboard de figurino') : b.parent_id ? 'Board dentro de outro' : 'Board');
    const m = modal(`<h2>Juntar um board</h2>
      <button type="button" class="btn primary bm-new" data-new>${ICON.plus} Criar um board novo aqui</button>
      <div class="field"><label for="bmq">Ou liga um que já existe</label><input id="bmq" type="search" placeholder="Procurar (ex: Moodboard, figurino, nome do ator…)" autocomplete="off"></div>
      <ul class="bm-list" data-list></ul>
      <div class="row end"><button type="button" class="btn ghost" data-close>Cancelar</button></div>`);
    const draw = () => {
      const q = m.el.querySelector('#bmq').value.trim().toLowerCase();
      const xs = list.filter((b) => !q || `${b.title} ${label(b)}`.toLowerCase().includes(q));
      m.el.querySelector('[data-list]').innerHTML = xs.length ? xs.map((b) => `<li><button type="button" data-b="${b.id}" ${here.has(b.id) ? 'disabled' : ''}><b>${esc(b.title || 'Board')}</b><small class="muted">${esc(label(b))}${here.has(b.id) ? ' · já está neste board' : ''}</small></button><button type="button" class="btn ghost sm bm-copy" data-bcopy="${b.id}" title="Copia todos os elementos desse board para este (o original fica como está)">Copiar o conteúdo</button></li>`).join('') : '<li class="muted small">Nenhum board com esse nome.</li>';
      m.el.querySelectorAll('[data-b]').forEach((x) => x.addEventListener('click', () => { const b = list.find((y) => y.id === x.dataset.b); m.close(); create('board', null, { board_id: b.id, title: b.title || 'Board', link: true }); }));
      m.el.querySelectorAll('[data-bcopy]').forEach((x) => x.addEventListener('click', () => { m.close(); decompose(x.dataset.bcopy, null); }));
    };
    m.el.querySelector('#bmq').addEventListener('input', draw);
    m.el.querySelector('[data-new]').addEventListener('click', () => { m.close(); newChild(); });
    draw(); setTimeout(() => m.el.querySelector('#bmq')?.focus(), 50);
  }
  async function add(kind, opts = {}) {
    dropAt = opts.at || null;
    if (kind === 'scene') { // Brainstorm: uma cena é uma coluna com data.scene (o número vem da ordem)
      const order = Math.max(-1, ...[...items.values()].filter((c) => c.kind === 'column' && c.data?.scene).map((c) => c.data.scene.order ?? 0)) + 1;
      const it = await create('column', null, { title: 'Cena nova', scene: { order, chars: [] } }); if (it) { layoutCol(it); startEdit(it.id, world.querySelector(`[data-id="${it.id}"] .txt`)); } return it;
    }
    if (kind === 'image') return imageMenu();
    if (kind === 'board') return boardMenu();
    if ((kind === 'video' || kind === 'audio') && !opts.fresh) return pickMedia(kind);
    if (kind === 'video') {
      const m = modal(`<h2>Pre-vis ou vídeo</h2><p class="muted small">Toca dentro do board.</p><form class="stack"><div class="field"><label for="vurl">Link do YouTube</label><input id="vurl" type="url" placeholder="https://youtu.be/…" required></div><div class="field"><label for="vtit">Nome</label><input id="vtit" value="Pre-vis"></div><div class="row end"><button type="button" class="btn ghost" data-close>Cancelar</button><button class="btn primary">Juntar</button></div></form>`, { anchor: 'auto' });
      m.el.querySelector('form').addEventListener('submit', (e) => { e.preventDefault(); let u = m.el.querySelector('#vurl').value.trim(); if (!/^https?:\/\//.test(u)) u = 'https://' + u; if (!ytId(u)) return toast('Esse link não parece ser do YouTube.'); create('video', null, { url: u, title: m.el.querySelector('#vtit').value.trim() }); m.close(); });
      return;
    }
    if (kind === 'audio') {
      const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'audio/*,.mp3,.wav,.m4a,.aac';
      inp.onchange = async () => {
        const file = inp.files[0]; if (!file) return;
        if (file.size > 25 * 1024 * 1024) return toast('O ficheiro passa dos 25 MB. Exporta em MP3.');
        toast('A enviar a música…');
        const ext = (file.name.split('.').pop() || 'mp3').toLowerCase().replace(/[^a-z0-9]/g, '');
        const path = `${projectId}/audio/${Date.now()}.${ext}`;
        const { error } = await sb.storage.from(BUCKET).upload(path, file, { cacheControl: '31536000', contentType: file.type || 'audio/mpeg' });
        if (error) return toast(error.message);
        urls = { ...urls, ...(await signedUrls([path])) };
        create('audio', null, { path, name: file.name, title: file.name.replace(/\.[^.]+$/, '') });
      };
      inp.click(); return;
    }
    if (kind === 'link') {
      const m = modal(`<h2>Juntar ligação</h2><form class="stack"><div class="field"><label for="lurl">Endereço</label><input id="lurl" type="url" placeholder="https://" required></div><div class="field"><label for="ltit">Nome (opcional)</label><input id="ltit"></div><div class="row end"><button type="button" class="btn ghost" data-close>Cancelar</button><button class="btn primary">Juntar</button></div></form>`, { anchor: 'auto' });
      m.el.querySelector('form').addEventListener('submit', (e) => { e.preventDefault(); let u = m.el.querySelector('#lurl').value.trim(); if (!u) return; if (!/^https?:\/\//.test(u)) u = 'https://' + u; create('link', null, { url: u, title: m.el.querySelector('#ltit').value.trim() }, ytId(u) ? [300, 230] : undefined); m.close(); });
      return;
    }
    if (kind === 'postit') {
      const it = await create('note', null, { text: '', pit: true }, [240, 170]);
      if (it) startEdit(it.id, world.querySelector(`[data-id="${it.id}"] .txt`));
      return;
    }
    const defaults = { column: { title: 'Coluna' }, note: { text: '' }, title: { text: 'Título' }, palette: { title: 'Paleta', colors: ['#1E2AD4', '#F4F1E8', '#0C0C12'] }, list: { title: 'Lista', items: [{ text: 'Primeiro item', done: false }] } };
    const it = await create(kind, null, defaults[kind] || {});
    if (it && kind === 'column') { layoutCol(it); startEdit(it.id, world.querySelector(`[data-id="${it.id}"] .txt`)); return; }
    if (it && (kind === 'note' || kind === 'title')) startEdit(it.id, world.querySelector(`[data-id="${it.id}"] .txt`));
  }

  // capa de um board: carregar do computador ou escolher uma das imagens desse board (ou voltar à automática)
  async function coverMenu(it) {
    const d = it.data || {};
    const m = modal(`<h2>Capa do board</h2>
      <button type="button" class="btn primary bm-new" data-up>${ICON.open} Carregar do computador</button>
      <p class="muted small">Ou escolhe uma imagem de dentro de "${esc(d.title || 'Board')}":</p>
      <div class="im-grid" data-grid><p class="muted small">A carregar…</p></div>
      <div class="row between"><button type="button" class="btn ghost" data-auto ${d.cover ? '' : 'disabled'}>Capa automática (a primeira imagem)</button><button type="button" class="btn ghost" data-close>Fechar</button></div>`, { wide: true });
    const setCover = (path) => { it.data = { ...it.data, cover: path || null }; if (!path) delete it.data.cover; save(it, ['data']); cardEl(it); toast(path ? 'Capa mudada.' : 'Capa automática.'); };
    m.el.querySelector('[data-up]').addEventListener('click', () => {
      m.close();
      const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*';
      inp.onchange = async () => { try { toast('A enviar a capa…'); const up = await uploadImage(projectId, 'board', inp.files[0]); urls = { ...urls, ...(await signedUrls([up.path])) }; setCover(up.path); } catch (e) { toast(e.message || String(e)); } };
      inp.click();
    });
    m.el.querySelector('[data-auto]').addEventListener('click', () => { m.close(); setCover(null); });
    const { data: imgs } = d.board_id ? await sb.from('board_items').select('data').eq('board_id', d.board_id).eq('kind', 'image').order('z') : { data: [] };
    const paths = [...new Set((imgs || []).map((x) => x.data?.path).filter(Boolean))];
    const u = await signedUrls(paths); urls = { ...urls, ...u };
    const grid = m.el.querySelector('[data-grid]');
    grid.innerHTML = paths.length ? paths.map((pth) => `<button type="button" class="im-t ${d.cover === pth ? 'on' : ''}" data-p="${esc(pth)}">${u[pth] ? `<img src="${esc(u[pth])}" alt="" loading="lazy">` : ''}</button>`).join('') : '<p class="muted small">Este board ainda não tem imagens. Carrega uma do computador.</p>';
    grid.querySelectorAll('[data-p]').forEach((b) => b.addEventListener('click', () => { m.close(); setCover(b.dataset.p); }));
  }
  // juntar imagens: do computador, ou uma que já está no projeto (boards, storyboard, elenco, décors, adereços, figurino)
  async function imageMenu() {
    const at0 = dropAt;
    const m = modal(`<h2>Juntar imagem</h2>
      <button type="button" class="btn primary bm-new" data-up>${ICON.open} Carregar do computador</button>
      <div class="field"><label for="imq">Ou escolhe uma imagem do projeto</label><input id="imq" type="search" placeholder="Procurar (ex: storyboard, figurino, nome do décor…)" autocomplete="off"></div>
      <div class="im-grid" data-grid><p class="muted small">A juntar as imagens do projeto…</p></div>
      <div class="row end"><button type="button" class="btn ghost" data-close>Cancelar</button><button type="button" class="btn primary" data-ok disabled>Juntar</button></div>`, { wide: true });
    m.el.querySelector('[data-up]').addEventListener('click', () => { m.close(); dropAt = at0; pickImages(); });
    const [bi, sh, ch, lo, pr, bs] = await Promise.all([
      sb.from('board_items').select('board_id, data').eq('project_id', projectId).eq('kind', 'image').limit(400),
      sb.from('shots').select('code, image_path').eq('project_id', projectId).not('image_path', 'is', null),
      sb.from('characters').select('name, info').eq('project_id', projectId),
      sb.from('locations').select('name, photos').eq('project_id', projectId),
      sb.from('props').select('name, refs').eq('project_id', projectId),
      sb.from('boards').select('id, title').eq('project_id', projectId),
    ]);
    const bt = new Map((bs.data || []).map((b) => [b.id, b.title]));
    const out = []; const seen = new Set();
    const put = (path, label, shared = true) => { if (!path || seen.has(path)) return; seen.add(path); out.push({ path, label, shared }); };
    (bi.data || []).forEach((x) => put(x.data?.path, `Board · ${bt.get(x.board_id) || ''}`, false));
    (sh.data || []).forEach((x) => put(x.image_path, `Storyboard · plano ${x.code || ''}`));
    (ch.data || []).forEach((c) => { put(c.info?.photo, `Elenco · ${c.name}`); (c.info?.wardrobe?.costumes || []).forEach((k) => (k.photos || []).forEach((ph) => put(ph.path, `Figurino · ${c.name} · ${k.name || ''}`))); (c.info?.wardrobe?.fittings || []).forEach((ph) => put(ph.path, `Prova de guarda-roupa · ${c.name}`)); });
    (lo.data || []).forEach((l) => (l.photos || []).forEach((ph) => put(ph.path, `Décor · ${l.name}`)));
    (pr.data || []).forEach((x) => (x.refs || []).forEach((ph) => put(ph.path, `Adereço · ${x.name}`)));
    const u = await signedUrls(out.map((x) => x.path));
    urls = { ...urls, ...u };
    const chosen = new Set();
    const grid = m.el.querySelector('[data-grid]'); const ok = m.el.querySelector('[data-ok]');
    const draw = () => {
      const q = m.el.querySelector('#imq').value.trim().toLowerCase();
      const xs = out.filter((x) => u[x.path] && (!q || x.label.toLowerCase().includes(q)));
      grid.innerHTML = xs.length ? xs.map((x) => `<button type="button" class="im-t ${chosen.has(x.path) ? 'on' : ''}" data-p="${esc(x.path)}" title="${esc(x.label)}"><img src="${esc(u[x.path])}" alt="" loading="lazy"><small>${esc(x.label)}</small></button>`).join('') : `<p class="muted small">${out.length ? 'Nenhuma imagem com esse nome.' : 'Ainda não há imagens no projeto.'}</p>`;
      grid.querySelectorAll('[data-p]').forEach((b) => b.addEventListener('click', () => { const pth = b.dataset.p; if (chosen.has(pth)) chosen.delete(pth); else chosen.add(pth); b.classList.toggle('on'); ok.disabled = !chosen.size; ok.textContent = chosen.size > 1 ? `Juntar ${chosen.size} imagens` : 'Juntar'; }));
    };
    m.el.querySelector('#imq').addEventListener('input', draw);
    ok.addEventListener('click', async () => {
      const picks = out.filter((x) => chosen.has(x.path)); m.close();
      let off = 0;
      for (const x of picks) {
        const dim = await new Promise((res) => { const im = new Image(); im.onload = () => res({ w: im.naturalWidth || 320, h: im.naturalHeight || 240 }); im.onerror = () => res({ w: 320, h: 240 }); im.src = u[x.path]; });
        const pt = at0 ? { x: at0.x + off, y: at0.y + off } : null;
        await create('image', pt, { path: x.path, w: dim.w, h: dim.h, ...(x.shared ? { shared: true } : {}) }, [320, Math.round(320 * (dim.h / dim.w))]);
        off += 30;
      }
    });
    draw(); setTimeout(() => m.el.querySelector('#imq')?.focus(), 50);
  }
  function pickImages() {
    const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*'; inp.multiple = true;
    inp.onchange = () => addImages([...inp.files]);
    inp.click();
  }
  // copia um ficheiro de outro projeto para a pasta deste; devolve o caminho novo (ou null, e fica o original)
  async function adoptFile(path) {
    const np = `${projectId}/board/${crypto.randomUUID()}.${String(path).match(/\.(\w{2,5})$/)?.[1] || 'webp'}`;
    try { const { error } = await sb.storage.from(BUCKET).copy(path, np); if (!error) return np; } catch { /* tenta de outra maneira */ }
    try {
      const blob = await (await fetch(await signedUrl(path))).blob();
      const { error } = await sb.storage.from(BUCKET).upload(np, blob, { cacheControl: '31536000', contentType: blob.type || undefined, upsert: false });
      if (!error) return np;
    } catch { /* fica o original */ }
    return null;
  }
  async function addImages(files, at) {
    at = at || dropAt; dropAt = null;
    const imgs = files.filter((f) => f.type.startsWith('image/'));
    if (!imgs.length) return;
    toast(imgs.length > 1 ? `A enviar ${imgs.length} imagens…` : 'A enviar a imagem…', 6000);
    let off = 0;
    for (const f of imgs) {
      try {
        const up = await uploadImage(projectId, 'board', f);
        const w = 320, h = Math.round(320 * (up.h / up.w));
        const p = at ? { x: at.x + off, y: at.y + off } : null;
        urls = { ...urls, ...(await signedUrls([up.path])) };
        await create('image', p, { path: up.path, w: up.w, h: up.h }, [w, h]);
        off += 30;
      } catch (e) { toast('Falhou: ' + (e.message || e)); }
    }
    toast('Pronto.');
  }

  // ---------- editar texto ----------
  // notas: o cartão cresce com o texto (nunca corta nem precisa de barra de deslocamento)
  function fitNote(it) {
    if (!it || it.kind !== 'note') return;
    const el = world.querySelector(`[data-id="${it.id}"]`); const txt = el?.querySelector('.note-txt'); if (!txt) return;
    const k = ck(it); const need = Math.ceil((el.offsetHeight - txt.clientHeight + txt.scrollHeight) * k);
    if (need <= it.h + k) return;
    it.h = need; el.style.height = need / k + 'px'; save(it, ['h'], 500);
    if (it.data?.col) layoutCol(items.get(it.data.col));
  }
  let fitQ = null;
  function fitNotesSoon() { if (fitQ) return; fitQ = requestAnimationFrame(() => { fitQ = null; [...items.values()].forEach((x) => x.kind === 'note' && !(st.editing && st.editing.id === x.id) && fitNote(x)); }); }
  function startEdit(id, el) {
    if (!el) return;
    const refsOk = el.dataset.field === 'text' && ['note', 'title'].includes(items.get(id)?.kind) && canEdit;
    el.oninput = () => { fitNote(items.get(id)); if (refsOk) slashCheck(id, el); };
    el.onkeydown = (e) => { if (refsOk) { slashKey(e, id, el); if (!e.defaultPrevented) refKey(e, id, el); } };
    st.editing = { id, el, before: items.get(id) ? snap(items.get(id)) : null }; bar.hidden = true;
    const rich = el.dataset.field === 'text' && ['note', 'title'].includes(items.get(id)?.kind);
    if (rich) el.contentEditable = 'true';
    else { el.contentEditable = 'plaintext-only'; if (el.contentEditable !== 'plaintext-only') el.contentEditable = 'true'; }
    // colar sempre como texto simples (sem formatação de outros sites)
    el.onpaste = (e) => { e.preventDefault(); e.stopPropagation(); const t = e.clipboardData?.getData('text/plain') || ''; document.execCommand('insertText', false, t); };
    updateFmt();
    el.focus();
    const r = document.createRange(); r.selectNodeContents(el); r.collapse(false);
    const s = getSelection(); s.removeAllRanges(); s.addRange(r);
  }
  function commitEdit() {
    const ed = st.editing; if (!ed) return;
    slashHide(); ed.el.onkeydown = null;
    st.editing = null; ed.el.contentEditable = 'false'; setTimeout(placeBar);
    const it = items.get(ed.id); if (!it) return;
    if (ed.before) { const b = JSON.stringify(ed.before.data); queueMicrotask(() => { if (JSON.stringify(it.data || {}) !== b) record({ t: 'upd', id: it.id, before: ed.before }); }); }
    const text = ed.el.innerText.replace(/\n$/, '');
    const f = ed.el.dataset.field;
    const d = { ...(it.data || {}) };
    if (f === 'item') { const i = +ed.el.dataset.i; d.items = [...(d.items || [])]; if (text.trim()) d.items[i] = { ...d.items[i], text }; else d.items.splice(i, 1); }
    else d[f] = text;
    if (f === 'text' && ['note', 'title'].includes(it.kind)) {
      const html = cleanHtml(ed.el.innerHTML);
      if (/<(b|strong|i|em|u|s|strike|span)\b/i.test(html)) d.html = html; else delete d.html;
    }
    it.data = d; save(it, ['data']);
    if (f === 'item' || it.kind === 'board') cardEl(it);
    if (it.kind === 'board' && f === 'title' && d.board_id && !d.link) sb.from('boards').update({ title: text || 'Board' }).eq('id', d.board_id).then(() => {});
    if (it.kind === 'note' || it.kind === 'title') refreshRefs();
  }

  // ---------- referências nos textos: /foto e /texto ----------
  // Num texto do board (nota ou título), escrever / mostra "Fotos" e "Textos"; /foto abre as fotos todas do board para
  // escolher (como os planos na folha de serviço) e /texto os textos. Fica no texto uma etiqueta (span data-ref="img:id,id"
  // ou "txt:id") presa aos cartões, não aos nomes; clicar nela abre as fotos ou os textos num pop-up, com "Ir até…" que
  // leva ao cartão no board. Por agora só dentro do mesmo board.
  const REF_KEYS = { img: ['foto', 'fotos', 'imagem', 'imagens'], txt: ['texto', 'textos', 'nota', 'notas'] };
  const REF_LABEL = { img: 'Fotos do board', txt: 'Textos do board' };
  const textOf = (it) => String(it?.data?.text || '').replace(/\s+/g, ' ').trim();
  const refParse = (ref) => { const m = String(ref || '').match(/^(img|txt):(.+)$/); return m ? { kind: m[1], ids: m[2].split(',').filter(Boolean) } : null; };
  function decorateRefs(el) {
    el.querySelectorAll('span[data-ref]').forEach((s) => {
      const r = refParse(s.dataset.ref); if (!r) return;
      const live = r.ids.filter((id) => items.get(id));
      s.className = `bref${live.length ? '' : ' gone'}`; s.contentEditable = 'false'; s.dataset.ui = 'ref';
      if (r.kind === 'img') {
        s.title = live.length ? 'Abrir as fotos' : 'As fotos já não estão no board';
        const th = live.slice(0, 3).map((id) => { const u = imgSrc(items.get(id)); return u ? `<img src="${esc(u)}" alt="" draggable="false">` : ''; }).join('');
        s.innerHTML = `${th}<b>${live.length ? `${live.length} ${live.length === 1 ? 'foto' : 'fotos'}` : 'fotos apagadas'}</b>`;
      } else {
        s.title = live.length ? 'Abrir o texto' : 'O texto já não está no board';
        const t = live.length === 1 ? textOf(items.get(live[0])) : '';
        s.innerHTML = `<i aria-hidden="true">¶</i><b>${esc(live.length === 1 ? (t.length > 30 ? `${t.slice(0, 28)}…` : t || 'Texto') : live.length ? `${live.length} textos` : 'texto apagado')}</b>`;
      }
    });
  }
  const refreshRefs = () => world.querySelectorAll('.card span[data-ref]').forEach((s) => decorateRefs(s.parentElement || s));

  // o menu que aparece ao escrever /
  let slash = null;   // { id, el, node, start, end, kinds, i, box }
  function slashHide() { slash?.box?.remove(); slash = null; }
  function slashCheck(id, el) {
    const sel = getSelection(); const node = sel.anchorNode;
    if (!sel.isCollapsed || !node || node.nodeType !== 3 || !el.contains(node)) return slashHide();
    const before = node.data.slice(0, sel.anchorOffset);
    const m = before.match(/(^|[\s\u00a0])\/([\p{L}]{0,12})$/u);
    if (!m) return slashHide();
    const word = m[2].toLowerCase();
    const kinds = Object.keys(REF_KEYS).filter((k) => REF_KEYS[k].some((w) => w.startsWith(word)));
    if (!kinds.length) return slashHide();
    const start = sel.anchorOffset - word.length - 1, end = sel.anchorOffset;
    const exact = Object.keys(REF_KEYS).find((k) => REF_KEYS[k].includes(word) && (word.length >= 4));
    slashHide();
    slash = { id, el, node, start, end, kinds, i: 0 };
    if (exact) return slashPick(exact);
    // menu por baixo do cursor
    const rr = document.createRange(); rr.setStart(node, start); rr.setEnd(node, end);
    const rc = rr.getBoundingClientRect(), rb = root.getBoundingClientRect();
    const box = document.createElement('div'); box.className = 'bref-menu'; box.setAttribute('role', 'listbox');
    box.innerHTML = kinds.map((k, i) => `<button type="button" role="option" data-k="${k}" aria-selected="${i === 0}">${k === 'img' ? ICON.image : '<i aria-hidden="true">¶</i>'}<span><b>/${REF_KEYS[k][0]}</b> ${REF_LABEL[k]}</span></button>`).join('');
    box.style.left = `${Math.max(4, rc.left - rb.left)}px`; box.style.top = `${rc.bottom - rb.top + 6}px`;
    box.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); });
    box.querySelectorAll('[data-k]').forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); slashPick(b.dataset.k); }));
    root.appendChild(box); slash.box = box;
  }
  function slashKey(e, id, el) {
    if (!slash?.box) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); slashHide(); return; }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault(); slash.i = (slash.i + (e.key === 'ArrowDown' ? 1 : -1) + slash.kinds.length) % slash.kinds.length;
      slash.box.querySelectorAll('[data-k]').forEach((b, i) => b.setAttribute('aria-selected', i === slash.i)); return;
    }
    if (e.key === 'Enter' || e.key === 'Tab') { e.preventDefault(); e.stopPropagation(); slashPick(slash.kinds[slash.i]); }
  }
  async function slashPick(kind) {
    const s = slash; if (!s) return;
    slash.box?.remove(); slash = null;
    // o sítio onde se escreveu /foto (vale mesmo que o cartão perca o foco enquanto se escolhe)
    const rng = document.createRange();
    try { rng.setStart(s.node, Math.max(0, s.start)); rng.setEnd(s.node, Math.min(s.node.length, s.end)); } catch { return; }
    const ids = await pickRefs(kind, s.id);
    if (!ids?.length || !s.el.isConnected) { s.el.focus(); const sel = getSelection(); sel.removeAllRanges(); const c = rng.cloneRange(); c.collapse(false); sel.addRange(c); return; }
    if (!(st.editing && st.editing.el === s.el)) startEdit(s.id, s.el);
    rng.deleteContents();
    const chip = document.createElement('span'); chip.dataset.ref = `${kind}:${ids.join(',')}`; chip.textContent = kind === 'img' ? `${ids.length} fotos` : 'texto';
    const sp = document.createTextNode('\u00a0');
    rng.insertNode(sp); rng.insertNode(chip);
    decorateRefs(s.el);
    s.el.focus();
    const sel = getSelection(); sel.removeAllRanges(); const c = document.createRange(); c.setStartAfter(sp); c.collapse(true); sel.addRange(c);
    fitNote(items.get(s.id));
  }

  // apagar uma etiqueta: Backspace logo a seguir (ou Delete logo antes), o × dela a escrever, ou "Tirar do texto" no pop-up
  function refKey(e, id, el) {
    if (e.key !== 'Backspace' && e.key !== 'Delete') return;
    const sel = getSelection(); if (!sel.isCollapsed || !sel.anchorNode || !el.contains(sel.anchorNode)) return;
    const n = sel.anchorNode, o = sel.anchorOffset, back = e.key === 'Backspace';
    let near = null;
    if (n.nodeType === 3) near = back ? (o === 0 ? n.previousSibling : null) : (o === n.length ? n.nextSibling : null);
    else near = n.childNodes[back ? o - 1 : o] || null;
    if (!near || near.nodeType !== 1 || !near.matches?.('span[data-ref]')) return;
    e.preventDefault(); e.stopPropagation(); removeRef(items.get(id), near);
  }
  function removeRef(it, chip) {
    const el = chip?.closest('.txt'); if (!el || !it || !canEdit) return;
    const editing = st.editing && st.editing.el === el;
    if (!editing) { if (blocked(it.id)) return; record({ t: 'upd', id: it.id, before: snap(it) }); }
    const nb = chip.nextSibling; if (nb?.nodeType === 3 && nb.data.startsWith('\u00a0')) nb.data = nb.data.slice(1);
    const place = editing ? document.createRange() : null;
    if (place) { place.setStartBefore(chip); place.collapse(true); }
    chip.remove();
    if (editing) { const sel = getSelection(); sel.removeAllRanges(); sel.addRange(place); fitNote(it); return; }   // grava-se ao acabar de escrever
    const d = { ...(it.data || {}) }; d.text = el.innerText.replace(/\n$/, '');
    const html = cleanHtml(el.innerHTML);
    if (/<(b|strong|i|em|u|s|strike|span)\b/i.test(html)) d.html = html; else delete d.html;
    it.data = d; save(it, ['data']); cardEl(it);
    toast('Etiqueta tirada do texto.');
  }

  // escolher fotos ou textos do board (por colunas, como no board)
  function pickRefs(kind, self) {
    return new Promise((resolve) => {
      const img = kind === 'img';
      const list = [...items.values()].filter((x) => (img ? x.kind === 'image' && (x.data?.path || x.data?.thumb) : (x.kind === 'note' || x.kind === 'title') && x.id !== self && textOf(x)));
      if (!list.length) { toast(img ? 'Ainda não há fotos neste board.' : 'Ainda não há outros textos neste board.'); resolve(null); return; }
      const pos = (a, b) => (Math.abs(a.y - b.y) > 40 ? a.y - b.y : a.x - b.x);
      const cols = [...items.values()].filter((c) => c.kind === 'column').sort(pos);
      const groups = [...cols.map((c) => ({ title: c.data?.title || 'Coluna', list: list.filter((x) => x.data?.col === c.id).sort((a, b) => (a.data.ci ?? 0) - (b.data.ci ?? 0)) })),
        { title: cols.length ? 'Fora das colunas' : '', list: list.filter((x) => !x.data?.col || !items.get(x.data.col)).sort(pos) }].filter((g) => g.list.length);
      if (groups.length === 1 && !groups[0].list[0].data?.col) groups[0].title = '';   // tudo fora das colunas: sem título
      const one = (x) => (img
        ? `<label class="cs-pi"><input type="checkbox" value="${x.id}"><span class="cs-pimg"><img src="${esc(imgSrc(x) || '')}" alt="" loading="lazy"></span>${x.data?.caption ? `<span class="cs-pt">${esc(x.data.caption)}</span>` : ''}</label>`
        : `<label class="cs-pi"><input type="checkbox" value="${x.id}"><span class="cs-pt bref-pt">${esc(textOf(x).slice(0, 180))}${textOf(x).length > 180 ? '…' : ''}</span></label>`);
      let done = false;
      const m = modal(`<h2>${REF_LABEL[kind]}</h2><p class="muted small">Escolhe ${img ? 'as fotos' : 'os textos'} para pôr no texto. Clicar na etiqueta abre-${img ? 'as' : 'os'} em grande, com um botão para ir até ${img ? 'elas' : 'eles'} no board.</p>
        <div class="cs-pick ${img ? 'is-grid' : ''}" data-refpick>${groups.map((g) => `<fieldset>${g.title ? `<legend><label><input type="checkbox" data-all> ${esc(g.title)}</label></legend>` : ''}<div class="cs-pl">${g.list.map(one).join('')}</div></fieldset>`).join('')}</div>
        <div class="row end"><button type="button" class="btn ghost" data-close>Cancelar</button><button type="button" class="btn primary" data-ok>Pôr no texto</button></div>`, { wide: true, onClose: () => { if (!done) resolve(null); } });
      m.el.querySelectorAll('[data-all]').forEach((a) => a.addEventListener('change', () => a.closest('fieldset').querySelectorAll('input[value]').forEach((c) => (c.checked = a.checked))));
      m.el.querySelector('[data-ok]').addEventListener('click', () => {
        const ids = [...m.el.querySelectorAll('input[value]:checked')].map((c) => c.value);
        done = true; m.close(); resolve(ids.length ? ids : null);
      });
    });
  }

  // clicar na etiqueta: as fotos ou os textos em grande, cada um com "Ir até…"
  function openRef(ref, chip, owner) {
    const r = refParse(ref); if (!r) return;
    const img = r.kind === 'img';
    const live = r.ids.map((id) => items.get(id)).filter(Boolean), gone = r.ids.length - live.length;
    const n = live.length;
    const m = modal(`<h2>${img ? (n === 1 ? 'Foto' : `Fotos (${n})`) : (n === 1 ? 'Texto' : `Textos (${n})`)}</h2>
      ${gone ? `<p class="muted small">${gone} ${img ? (gone === 1 ? 'foto já não está' : 'fotos já não estão') : (gone === 1 ? 'texto já não está' : 'textos já não estão')} no board.</p>` : ''}
      <div class="bref-pop ${img ? 'is-img' : 'is-txt'}${n === 1 ? ' one' : ''}">${live.map((x) => (img
        ? `<figure><img src="${esc(imgSrc(x) || '')}" alt="${esc(x.data?.caption || '')}" data-full="${esc(x.data?.path || '')}">${x.data?.caption ? `<figcaption>${esc(x.data.caption)}</figcaption>` : ''}<button type="button" class="btn ghost sm" data-goto="${x.id}">Ir até à foto</button></figure>`
        : `<article><div class="bref-txt" style="${fmtStyle(x.kind, x.data?.fmt)}">${x.data?.html ? cleanHtml(x.data.html) : esc(x.data?.text || '')}</div><button type="button" class="btn ghost sm" data-goto="${x.id}">Ir até ao texto</button></article>`)).join('')}</div>
      <div class="row between wrap-gap">${canEdit && chip && owner ? '<button type="button" class="btn ghost danger-text" data-unref>Tirar do texto</button>' : '<span></span>'}<button type="button" class="btn ghost" data-close>Fechar</button></div>`, { wide: true });
    m.el.querySelector('[data-unref]')?.addEventListener('click', () => { m.close(); removeRef(owner, chip); });
    decorateRefs(m.el);
    // as fotos em tamanho grande (a miniatura aparece logo; a grande substitui-a quando chega)
    m.el.querySelectorAll('img[data-full]').forEach(async (im) => { const pth = im.dataset.full; if (!pth) return; const u = urls[pth] || await signedUrl(pth).catch(() => null); if (u && im.isConnected) im.src = u; });
    m.el.querySelectorAll('[data-goto]').forEach((b) => b.addEventListener('click', () => { m.close(); goTo(b.dataset.goto); }));
  }
  // levar o board até um cartão (centrado, com zoom para se ver bem) e destacá-lo por um momento
  function goTo(id) {
    const it = items.get(id); if (!it) return;
    if (st.editing) commitEdit();
    const col = it.data?.col && items.get(it.data.col);
    if (col && isFolded(col.id)) toggleFold(col);
    const r = stage.getBoundingClientRect();
    const k = Math.max(0.25, Math.min(1.2, (r.width * 0.6) / Math.max(1, it.w), (r.height * 0.6) / Math.max(1, it.h)));
    const to = { k, x: r.width / 2 - (it.x + it.w / 2) * k, y: r.height / 2 - (it.y + it.h / 2) * k };
    const from = { ...st.view }, t0 = performance.now(), D = 420;
    const step = (t) => {
      const u = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - u, 3);
      st.view = { k: from.k + (to.k - from.k) * e, x: from.x + (to.x - from.x) * e, y: from.y + (to.y - from.y) * e }; applyView();
      if (u < 1) { requestAnimationFrame(step); return; }
      select(id);
      const el = world.querySelector(`[data-id="${id}"]`);
      if (el) { el.classList.remove('ref-flash'); void el.offsetWidth; el.classList.add('ref-flash'); setTimeout(() => el.classList.remove('ref-flash'), 1800); }
    };
    requestAnimationFrame(step);
  }

  // ---------- botões dentro dos cartões ----------
  async function onUi(btn, it) {
    if (btn.dataset.ui === 'colfold') return toggleFold(it);
    if (btn.dataset.ui === 'ref') return openRef(btn.dataset.ref, btn, it);
    if (!['link', 'media', 'play', 'openboard', 'decomp', 'cover'].includes(btn.dataset.ui)) mark(it, 'ui-' + btn.dataset.ui);
    const d = { ...(it.data || {}) }; const i = +btn.dataset.i;
    switch (btn.dataset.ui) {
      case 'toggle': d.items = d.items.map((x, j) => (j === i ? { ...x, done: !x.done } : x)); break;
      case 'rmitem': d.items = d.items.filter((_, j) => j !== i); break;
      case 'additem': {
        d.items = [...(d.items || []), { text: 'Novo item', done: false }]; it.data = d; save(it, ['data']); cardEl(it);
        const els = world.querySelectorAll(`[data-id="${it.id}"] [data-field="item"]`); const last = els[els.length - 1];
        if (last) { const r = document.createRange(); startEdit(it.id, last); r.selectNodeContents(last); getSelection().removeAllRanges(); getSelection().addRange(r); }
        return;
      }
      case 'addcolor': case 'rmcolor': {
        d.colors = btn.dataset.ui === 'addcolor' ? [...(d.colors || []), '#888888'] : d.colors.filter((_, j) => j !== i);
        // a paleta alarga ou encolhe com o número de cores
        it.w = Math.max(MIN.palette[0], 28 + d.colors.length * 70 + 40);
        it.data = d; save(it, ['data', 'w']); cardEl(it); return;
      }
      case 'color': {
        const inp = document.createElement('input'); inp.type = 'color'; inp.value = d.colors[i];
        inp.style.cssText = 'position:fixed;opacity:0;pointer-events:none;left:50%;top:50%';
        document.body.appendChild(inp);
        inp.addEventListener('input', () => { d.colors[i] = inp.value; it.data = { ...d }; cardEl(it); save(it, ['data'], 400); });
        inp.addEventListener('change', () => inp.remove());
        inp.click(); return;
      }
      case 'openboard': return d.board_id && onOpenBoard(d.board_id);
      case 'cover': return coverMenu(it);
      case 'decomp': return d.board_id && decompose(d.board_id, it);
      case 'link': case 'media': return;
      case 'play': st.playing = it.id; cardEl(it); return;
      default: return;
    }
    it.data = d; save(it, ['data']); cardEl(it);
  }

  // ---------- rato, dedos e trackpad ----------
  stage.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0 && e.button !== 1) return;
    st.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    // mexer a vista: botão do meio, ou espaço + arrastar (em qualquer sítio)
    if ((e.pointerType === 'mouse' && e.button === 1) || st.space) {
      e.preventDefault(); st.drag = { mode: 'pan', sx: e.clientX, sy: e.clientY, vx: st.view.x, vy: st.view.y }; stage.classList.add('panning'); return;
    }
    // vários cartões selecionados: a pega do canto muda o tamanho de todos
    if (e.target.closest('[data-mrs]') && st.multi.size > 1) { e.preventDefault(); startMulti('mscale', e); return; }
    if (st.pointers.size === 2) {
      const [a, b] = [...st.pointers.values()];
      st.pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), k: st.view.k, cx: (a.x + b.x) / 2, cy: (a.y + b.y) / 2, vx: st.view.x, vy: st.view.y };
      st.drag = null; return;
    }
    const card = e.target.closest('.card');
    const ui = e.target.closest('[data-ui]');
    if (st.editing && e.target.closest('.txt') === st.editing.el) return;
    if (st.editing) commitEdit();
    if (e.target.closest('[data-blinkx]')) { e.preventDefault(); removeLink(links.get(st.lsel)); return; }
    // modo "Seta": o primeiro cartão é a origem, o segundo o destino; arrastar no vazio continua a mexer a vista
    if (st.linking && card) {
      e.preventDefault();
      const c = items.get(card.dataset.id); if (!c) return;
      if (!st.linking.from) { st.linking.from = c.id; select(c.id); setLinkHint(); lnSoon(); return; }
      if (c.id === st.linking.from) return;
      const from = st.linking.from; stopLink(); select(null); addLink(from, c.id); return;
    }
    const lnk = !card && (e.target.closest('[data-blink]') || (e.target.closest('[data-blinkh]') && { dataset: { blink: st.lsel } }));
    if (lnk && !st.linking) {
      e.preventDefault(); const l = links.get(lnk.dataset.blink); if (!l) return;
      if (st.lsel !== l.id) selectLink(l.id);
      if (canEdit) st.drag = { mode: 'bend', id: l.id, before: JSON.parse(JSON.stringify(l.data || {})), sx: e.clientX, sy: e.clientY, moved: false };
      return;
    }
    if (ui) return;
    if (!card) {
      const keep = e.shiftKey ? new Set(st.multi.size ? st.multi : st.sel ? [st.sel] : []) : null;
      if (!st.linking) select(null);
      if (st.lsel) { st.lsel = null; lnSoon(); }
      if (e.pointerType !== 'touch' && !st.linking && canEdit) {
        const r = stage.getBoundingClientRect();
        const box = document.createElement('div'); box.className = 'sel-box'; stage.appendChild(box);
        st.drag = { mode: 'box', sx: e.clientX, sy: e.clientY, r, box, keep: keep || new Set(), moved: false };
      } else {
        st.drag = { mode: 'pan', sx: e.clientX, sy: e.clientY, vx: st.view.x, vy: st.view.y, cancelLink: !!st.linking };
        stage.classList.add('panning');
      }
    } else {
      const it = items.get(card.dataset.id); if (!it) return;
      if (blocked(it.id)) { e.preventDefault(); return; }
      // Shift + clique junta ou tira do grupo; arrastar um cartão do grupo leva o grupo todo
      const inCol = it.kind !== 'column' && it.data?.col && items.get(it.data.col);
      if (e.shiftKey && canEdit && !inCol && !e.target.closest('[data-rs]')) {
        const set = new Set(st.multi.size ? st.multi : st.sel && !(items.get(st.sel)?.data?.col && items.get(st.sel)?.kind !== 'column') ? [st.sel] : []);
        if (set.has(it.id)) set.delete(it.id); else set.add(it.id);
        setMulti(set); e.preventDefault(); return;
      }
      if (st.multi.has(it.id) && st.multi.size > 1 && canEdit && !e.target.closest('[data-rs]')) { e.preventDefault(); startMulti('mmove', e); return; }
      select(it.id);
      if (it.kind !== 'column' && it.z < maxZ()) { it.z = maxZ() + 1; card.style.zIndex = it.z; save(it, ['z']); }
      const rs = e.target.closest('[data-rs]');
      st.drag = { before: snap(it), mode: rs ? 'resize' : 'move', id: it.id, sx: e.clientX, sy: e.clientY, ox: it.x, oy: it.y, ow: it.w, oh: it.h, moved: false,
        mem: it.kind === 'column' ? members(it.id).map((m) => ({ m, x: m.x, y: m.y })) : null };
    }
    e.preventDefault();
  });
  const onMove = (e) => {
    // o rato foi largado fora da janela (ou num sítio que não avisou): acaba o arrasto em vez de ficar agarrado ao rato
    if (st.drag && e.pointerType === 'mouse' && !(e.buttons & 5)) { end(e); return; }
    if (st.pointers.has(e.pointerId)) st.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (st.pinch && st.pointers.size === 2) {
      const [a, b] = [...st.pointers.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y); const p = st.pinch;
      const k2 = Math.max(ZMIN, Math.min(ZMAX, p.k * (d / p.d)));
      const r = stage.getBoundingClientRect(); const cx = (a.x + b.x) / 2 - r.left, cy = (a.y + b.y) / 2 - r.top;
      const wx = (p.cx - r.left - p.vx) / p.k, wy = (p.cy - r.top - p.vy) / p.k;
      st.view = { k: k2, x: cx - wx * k2, y: cy - wy * k2 }; applyView(); return;
    }
    if (st.linking?.from && e.pointerType === 'mouse') { st.linking.pt = stage.contains(e.target) ? toWorld(e.clientX, e.clientY) : null; lnSoon(); }
    const g = st.drag; if (!g) return;
    const dx = e.clientX - g.sx, dy = e.clientY - g.sy;
    if (g.mode === 'bend') { const l = links.get(g.id); if (!l) return; if (!g.moved && Math.abs(dx) + Math.abs(dy) < 4) return; g.moved = true; setBend(l, bendAt(l, toWorld(e.clientX, e.clientY)), false); return; }
    if (g.mode === 'pan') { st.view.x = g.vx + dx; st.view.y = g.vy + dy; applyView(); return; }
    if (g.mode === 'box' || g.mode === 'mmove' || g.mode === 'mscale') { multiMove(g, e, dx, dy); return; }
    const it = items.get(g.id); if (!it) return;
    if (Math.abs(dx) + Math.abs(dy) > 3) g.moved = true;
    const k = st.view.k; const el = world.querySelector(`[data-id="${it.id}"]`);
    if (g.mode === 'move') {
      it.x = Math.round(g.ox + dx / k); it.y = Math.round(g.oy + dy / k); el.style.left = it.x / ck(it) + 'px'; el.style.top = it.y / ck(it) + 'px';
      if (g.mem) g.mem.forEach(({ m, x, y }) => { m.x = x + (it.x - g.ox); m.y = y + (it.y - g.oy); const me = world.querySelector(`[data-id="${m.id}"]`); if (me) { me.style.left = m.x / ck(m) + 'px'; me.style.top = m.y / ck(m) + 'px'; } });
      else if (g.moved) { const c = colUnder(it, toWorld(e.clientX, e.clientY)); world.querySelectorAll('.k-column.col-drop').forEach((x) => x.dataset.id !== c?.id && x.classList.remove('col-drop')); if (c) world.querySelector(`[data-id="${c.id}"]`)?.classList.add('col-drop'); }
      placeBar(); if (links.size) lnSoon();
    }
    else {
      const [mw, mh] = (MIN[it.kind] || [80, 60]).map((v) => v * ck(it));
      let w = Math.max(mw, g.ow + dx / k), h = Math.max(mh, g.oh + dy / k);
      if (it.kind === 'image' && it.data?.w) h = w / (cropAspect(it.data.crop, it.data.w, it.data.h) || it.data.w / it.data.h);
      it.w = Math.round(w); it.h = Math.round(h); el.style.width = it.w / ck(it) + 'px'; el.style.height = it.h / ck(it) + 'px';
      if (it.kind === 'column') layoutCol(it, false);
      if (links.size) lnSoon();
    }
  };
  window.addEventListener('pointermove', onMove);
  const end = (e) => {
    st.pointers.delete(e.pointerId);
    if (st.pointers.size < 2) st.pinch = null;
    const g = st.drag; st.drag = null; stage.classList.remove('panning');
    if (g?.cancelLink && st.linking && e?.clientX != null && Math.abs(e.clientX - g.sx) + Math.abs(e.clientY - g.sy) < 5) { stopLink(); return; }
    if (!g || g.mode === 'pan') return;
    if (g.mode === 'box' || g.mode === 'mmove' || g.mode === 'mscale') { multiEnd(g); return; }
    if (g.mode === 'bend') { const l = links.get(g.id); if (l && g.moved && (+l.data?.bend || 0) !== (+g.before.bend || 0)) { record({ t: 'lupd', id: l.id, before: g.before }); setBend(l, +l.data.bend || 0, true); } lnSoon(); return; }
    const it = items.get(g.id); if (!it) return;
    world.querySelectorAll('.k-column.col-drop').forEach((x) => x.classList.remove('col-drop'));
    if (g.moved) {
      record({ t: 'upd', id: it.id, before: g.before }); save(it, g.mode === 'move' ? ['x', 'y'] : ['w', 'h']);
      if (it.kind === 'column') { if (g.mem) g.mem.forEach(({ m }) => save(m, ['x', 'y'])); layoutCol(it); }
      else if (g.mode === 'move') dropInColumn(it, e?.clientX != null ? toWorld(e.clientX, e.clientY) : null);
      else if (it.data?.col) layoutCol(items.get(it.data.col));
    }
  };
  window.addEventListener('pointerup', end);
  window.addEventListener('pointercancel', end);
  const onLeaveStage = () => { if (st.linking?.pt) { st.linking.pt = null; lnSoon(); } };
  stage.addEventListener('pointerleave', onLeaveStage);
  const onBlurDrag = () => { if (st.drag) end({}); };
  window.addEventListener('blur', onBlurDrag);

  stage.addEventListener('dblclick', (e) => {
    if (st.linking || e.target.closest('[data-blinkx]')) return;
    const lnk = e.target.closest('[data-blink], [data-blinkh]');
    if (lnk) { const l = links.get(lnk.dataset.blink || st.lsel); if (l && canEdit && l.data?.bend) { record({ t: 'lupd', id: l.id, before: JSON.parse(JSON.stringify(l.data)) }); setBend(l, 0, true); } return; }
    const card = e.target.closest('.card'); if (!card) { add('note').then(() => {}); return; }
    const it = items.get(card.dataset.id); if (!it) return;
    if (blocked(it.id)) return;
    const txt = e.target.closest('.txt') || (it.kind === 'note' || it.kind === 'title' ? card.querySelector('.txt') : null);
    if (it.kind === 'board') { if (!e.target.closest('[data-ui]')) onOpenBoard(it.data.board_id); return; }
    if (it.kind === 'image') return it.data?.path ? openViewer(it) : editCaption(it);
    if (txt) startEdit(it.id, txt);
  });
  stage.addEventListener('click', (e) => {
    const ui = e.target.closest('[data-ui]'); if (!ui) return;
    if (st.linking) { e.preventDefault(); return; }
    const card = ui.closest('.card'); const it = card && items.get(card.dataset.id); if (!it) return;
    if (!['link', 'media', 'play', 'openboard', 'ref'].includes(ui.dataset.ui) && blocked(it.id)) { e.preventDefault(); return; }
    if (ui.dataset.ui === 'ref' && st.editing?.el?.contains(ui) && e.clientX >= ui.getBoundingClientRect().right - 22) { e.preventDefault(); removeRef(it, ui); return; }
    if (ui.dataset.ui !== 'link') e.preventDefault();
    onUi(ui, it);
  });

  // ver uma imagem em grande (duplo clique): setas/← → passam às outras imagens do board, Esc fecha,
  // clique na imagem alterna entre caber no ecrã e tamanho real.
  // "Análise" (A) abre ao lado a paleta, a leitura da luz, os monitores e as etiquetas (refan.js); "Falsa cor" (F)
  // troca a imagem pela falsa cor. Com qualquer um ligado, o rato por cima da imagem é um fotómetro de ponto.
  async function openViewer(start) {
    const list = [...items.values()].filter((x) => x.kind === 'image' && x.data?.path).sort((a, b) => (Math.abs(a.y - b.y) > 40 ? a.y - b.y : a.x - b.x));
    let i = Math.max(0, list.findIndex((x) => x.id === start.id));
    const ov = document.createElement('div'); ov.className = 'bv'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Imagem');
    ov.innerHTML = `<div class="bv-top"><span class="bv-n"></span><span class="bv-cap"></span><span class="bv-act"><button type="button" class="bv-b" data-an aria-pressed="false" title="Paleta, leitura da luz, monitores e etiquetas (A)">${ICON.palette}<span>Análise</span></button><button type="button" class="bv-b" data-fc aria-pressed="false" title="Falsa cor (F)">Falsa cor</button><button type="button" class="bv-b" data-cap>Legenda</button><a class="bv-b" data-dl target="_blank" rel="noopener">Abrir original</a><button type="button" class="bv-b bv-x" data-x aria-label="Fechar">✕</button></span></div>
      <button type="button" class="bv-nav prev" data-prev aria-label="Anterior">‹</button><div class="bv-stage"><img alt="" draggable="false"></div><button type="button" class="bv-nav next" data-next aria-label="Seguinte">›</button>
      <aside class="bv-an" aria-label="Análise da imagem" hidden></aside><div class="bv-leg" hidden></div><div class="bv-spot" hidden></div>`;
    document.body.append(ov);
    const img = ov.querySelector('img'), stageEl = ov.querySelector('.bv-stage'), anBox = ov.querySelector('.bv-an'), leg = ov.querySelector('.bv-leg'), spotEl = ov.querySelector('.bv-spot');
    let anOn = (() => { try { return localStorage.getItem('bv-an') === '1'; } catch { return false; } })();
    let fcOn = false, ph = null, fcUrl = null, curPx = null, dead = false;
    const cur = () => list[i];
    const fullUrl = async (it) => { let u = urls[it.data.path]; if (!u) { urls = { ...urls, ...(await signedUrls([it.data.path])) }; u = urls[it.data.path]; } return u; };
    const smallUrl = async (it) => { const p = it.data.thumb && !/\.gif$/i.test(it.data.path) ? it.data.thumb : it.data.path; if (!urls[p]) urls = { ...urls, ...(await signedUrls([p])) }; return urls[p] || fullUrl(it); };
    const setBtns = () => {
      ov.classList.toggle('an', anOn); anBox.hidden = !anOn;
      ov.querySelector('[data-an]').setAttribute('aria-pressed', String(anOn)); ov.querySelector('[data-an]').classList.toggle('on', anOn);
      ov.querySelector('[data-fc]').setAttribute('aria-pressed', String(fcOn)); ov.querySelector('[data-fc]').classList.toggle('on', fcOn);
      leg.hidden = !fcOn; if (fcOn && anm) leg.innerHTML = anm.legendHtml();
      if (!anOn && !fcOn) spotEl.hidden = true;
    };
    async function mountAn(it) {
      ph?.destroy(); ph = null;
      if (!anOn) return;
      anBox.innerHTML = '<p class="ra-wait">A ler a imagem…</p>';
      const m = await anMod(); const [u, scenes] = await Promise.all([smallUrl(it), scenesP()]);
      if (dead || !anOn || cur() !== it) return;
      ph = m.analysisPanel(anBox, {
        key: it.data.path, url: u, data: it.data, scenes, canEdit,
        onData: (patch) => setImgData(it, patch),
        onPalette: (colors) => paletteCard(it, colors),
        onFindColor: async (hex) => {
          close(); await setFilter({ color: hex });
          const n = images().filter(fltMatch).length;
          toast(n > 1 ? `${n} imagens do board têm uma cor perto de ${hex}. As outras ficaram esbatidas.` : `Só esta imagem tem uma cor perto de ${hex}.`);
        },
      });
    }
    async function loadSpot(it) {
      curPx = null;
      if (!anOn && !fcOn) return;
      try { const m = await anMod(); const p = await m.loadPixels(it.data.path, await smallUrl(it), 640); if (cur() === it) curPx = p; } catch { /* sem fotómetro */ }
    }
    async function applyFc(it) {
      if (!fcOn) return;
      try {
        const m = await anMod(); const px = await m.loadPixels(it.data.path, await fullUrl(it), 1600);
        if (dead || !fcOn || cur() !== it) return;
        const cv = document.createElement('canvas'); cv.width = px.width; cv.height = px.height; cv.getContext('2d').putImageData(m.falseColor(px), 0, 0);
        const blob = await new Promise((r) => cv.toBlob(r, 'image/webp', 0.92)); cv.width = cv.height = 0;
        if (dead || !fcOn || cur() !== it || !blob) return;
        if (fcUrl) URL.revokeObjectURL(fcUrl);
        fcUrl = URL.createObjectURL(blob); img.src = fcUrl;
      } catch { toast('Não deu para ler esta imagem.'); }
    }
    const show = async () => {
      const it = cur(); ov.classList.remove('real'); spotEl.hidden = true;
      ov.querySelector('.bv-n').textContent = list.length > 1 ? `${i + 1} / ${list.length}` : '';
      ov.querySelector('.bv-cap').textContent = it.data.caption || '';
      const u = await fullUrl(it);
      if (cur() !== it) return;
      img.src = u || ''; ov.querySelector('[data-dl]').href = u || '#';
      ov.querySelector('[data-prev]').hidden = ov.querySelector('[data-next]').hidden = list.length < 2;
      setBtns(); mountAn(it); applyFc(it); loadSpot(it);
    };
    // outra pessoa (ou o desfazer) mudou as etiquetas desta imagem: o painel acompanha
    viewerHook = (row) => { if (cur()?.id === row.id) { list[i] = items.get(row.id) || row; ph?.update(list[i].data || {}); } };
    const go = (d) => { if (list.length < 2) return; i = (i + d + list.length) % list.length; show(); };
    const toggleAn = () => { anOn = !anOn; try { localStorage.setItem('bv-an', anOn ? '1' : '0'); } catch { /* sem armazenamento */ } setBtns(); mountAn(cur()); loadSpot(cur()); };
    const toggleFc = async () => {
      fcOn = !fcOn; if (fcOn) await anMod();
      setBtns();
      if (fcOn) applyFc(cur()); else { if (fcUrl) URL.revokeObjectURL(fcUrl); fcUrl = null; img.src = await fullUrl(cur()); }
      loadSpot(cur());
    };
    const close = () => { dead = true; ph?.destroy(); if (fcUrl) URL.revokeObjectURL(fcUrl); viewerHook = null; ov.remove(); document.removeEventListener('keydown', key, true); };
    const key = (e) => {
      if (e.target.closest?.('.bv-an') && /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); e.target.blur(); } return; }
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); e.stopPropagation(); go(1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); e.stopPropagation(); go(-1); }
      else if (!e.ctrlKey && !e.metaKey && !e.altKey && (e.key === 'a' || e.key === 'A')) { e.preventDefault(); e.stopPropagation(); toggleAn(); }
      else if (!e.ctrlKey && !e.metaKey && !e.altKey && (e.key === 'f' || e.key === 'F')) { e.preventDefault(); e.stopPropagation(); toggleFc(); }
    };
    document.addEventListener('keydown', key, true);
    ov.querySelector('[data-x]').onclick = close;
    ov.querySelector('[data-prev]').onclick = () => go(-1);
    ov.querySelector('[data-next]').onclick = () => go(1);
    ov.querySelector('[data-an]').onclick = toggleAn;
    ov.querySelector('[data-fc]').onclick = toggleFc;
    ov.querySelector('[data-cap]').onclick = () => { const it = cur(); close(); editCaption(it); };
    stageEl.addEventListener('click', (e) => { if (e.target === img) ov.classList.toggle('real'); else close(); });
    // fotómetro de ponto: IRE e distância em stops ao cinzento 18%
    const meter = (e) => {
      if ((!anOn && !fcOn) || e.target !== img || !curPx || !anm) { spotEl.hidden = true; return; }
      const r = img.getBoundingClientRect(), fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height;
      if (fx < 0 || fy < 0 || fx > 1 || fy > 1) { spotEl.hidden = true; return; }
      const sp = anm.spot(curPx, Math.round(fx * (curPx.width - 1)), Math.round(fy * (curPx.height - 1)), Math.max(1, Math.round(curPx.width / 320)));
      if (!sp) return;
      spotEl.hidden = false;
      spotEl.innerHTML = `<b>${Math.round(sp.ire)} IRE</b> · ${sp.stops >= 0 ? '+' : '−'}${Math.abs(sp.stops).toLocaleString('pt-PT', { maximumFractionDigits: 1, minimumFractionDigits: 1 })} stops do cinzento<br><i style="background:${sp.hex}"></i>${sp.hex}`;
      let x = e.clientX + 16, y = e.clientY + 16;
      if (x > innerWidth - 250) x = e.clientX - 250; if (y > innerHeight - 60) y = e.clientY - 64;
      spotEl.style.left = x + 'px'; spotEl.style.top = y + 'px';
    };
    stageEl.addEventListener('pointermove', meter); stageEl.addEventListener('pointerdown', meter);
    stageEl.addEventListener('pointerleave', () => { spotEl.hidden = true; });
    // telemóvel: deslizar para o lado
    let sx = null; stageEl.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
    stageEl.addEventListener('touchend', (e) => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; sx = null; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); });
    show();
  }

  function editCaption(it) {
    const m = modal(`<h2>Legenda da imagem</h2><form class="stack"><div class="field"><label for="cap">Legenda</label><input id="cap" value="${esc(it.data?.caption || '')}"></div><div class="row end"><button type="button" class="btn ghost" data-close>Cancelar</button><button class="btn primary">Guardar</button></div></form>`, { anchor: 'auto' });
    m.el.querySelector('form').addEventListener('submit', (e) => { e.preventDefault(); mark(it); it.data = { ...it.data, caption: m.el.querySelector('#cap').value.trim() }; save(it, ['data']); cardEl(it); m.close(); });
  }

  stage.addEventListener('wheel', (e) => {
    if (!active && !(e.ctrlKey || e.metaKey)) return;
    e.preventDefault();
    if (e.ctrlKey || e.metaKey) smoothZoom(e);
    else { st.view.x -= e.deltaX; st.view.y -= e.deltaY; applyView(); }
  }, { passive: false });

  // largar e colar imagens
  stage.addEventListener('dragover', (e) => { if ([...e.dataTransfer.types].includes('Files')) { e.preventDefault(); root.querySelector('.drop-hint').hidden = false; } });
  stage.addEventListener('dragleave', (e) => { if (e.target === stage) root.querySelector('.drop-hint').hidden = true; });
  stage.addEventListener('drop', (e) => { e.preventDefault(); root.querySelector('.drop-hint').hidden = true; addImages([...e.dataTransfer.files], toWorld(e.clientX, e.clientY)); });
  const onPaste = (e) => {
    if (!active) return;
    if (st.editing || /INPUT|TEXTAREA/.test(document.activeElement?.tagName) || document.querySelector('#modal.open')) return;
    // cartão copiado com Ctrl+C (neste board ou noutro): cola uma cópia igual, com a mesma imagem
    const mark = e.clipboardData?.getData('text/plain')?.trim();
    if (CLIP && mark === CLIP.mark) {
      e.preventDefault(); CLIP.n = (CLIP.n || 0) + 1;
      const same = CLIP.board === boardId; const off = same ? 30 * CLIP.n : 0;
      const r = stage.getBoundingClientRect(); const c = toWorld(r.left + r.width / 2, r.top + r.height / 2);
      const it = CLIP.item; const data = JSON.parse(JSON.stringify(it.data || {}));
      const at = same ? { x: it.x + it.w / 2 + off, y: it.y + it.h / 2 + off } : c;
      (async () => {
        if ((it.kind === 'image' || it.kind === 'audio') && data.path) {
          // de outro projeto: o ficheiro é copiado para este (quem só vê este projeto também o vê, e não desaparece
          // se o original for apagado no outro)
          if (CLIP.project && CLIP.project !== projectId && !/^(vf:|https?:)/.test(String(data.path))) {
            const np = await adoptFile(data.path); if (np) { data.path = np; delete data.shared; }
          }
          // o endereço da imagem tem de ser pedido aqui: este board ainda não a conhecia (ficava "A carregar…")
          if (!urls[data.path]) urls = { ...urls, ...(await signedUrls([data.path]).catch(() => ({}))) };
        }
        create(it.kind, at, data, [it.w, it.h]);
      })();
      return;
    }
    const files = [...(e.clipboardData?.files || [])];
    if (files.length) { e.preventDefault(); addImages(files); return; }
    const t = e.clipboardData?.getData('text/plain')?.trim();
    if (t && /^https?:\/\/\S+$/.test(t)) { e.preventDefault(); create('link', null, { url: t, title: '' }, ytId(t) ? [300, 230] : undefined); }
    else if (t) { e.preventDefault(); create('note', null, { text: t }); }
  };
  document.addEventListener('paste', onPaste); onLeave(() => document.removeEventListener('paste', onPaste));

  // teclado
  const onKey = async (e) => {
    if (!active || document.querySelector('#modal.open')) return;
    const typing = st.editing || /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName) || document.activeElement?.isContentEditable;
    if (st.editing && e.key === 'Escape') { e.preventDefault(); commitEdit(); return; }
    if (st.editing && e.key === 'Enter' && st.editing.el.dataset.field === 'item' && !e.shiftKey) {
      e.preventDefault(); const it = items.get(st.editing.id); commitEdit(); if (it) onUi({ dataset: { ui: 'additem' } }, it); return;
    }
    if (st.editing && e.key === 'Enter' && st.editing.el.dataset.field !== 'text' && !e.shiftKey) { e.preventDefault(); commitEdit(); return; }
    if (typing) return;
    if (e.key === ' ') { e.preventDefault(); if (!st.space) { st.space = true; stage.classList.add('space-pan'); } return; }
    const mod = e.ctrlKey || e.metaKey;
    if (mod && !e.altKey && (e.key.toLowerCase() === 'z' || e.key.toLowerCase() === 'y')) { e.preventDefault(); if (e.key.toLowerCase() === 'y' || e.shiftKey) redo(); else undo(); return; }
    if (mod && (e.key === '=' || e.key === '+')) { e.preventDefault(); zoomBy(1.2); }
    else if (mod && e.key === '-') { e.preventDefault(); zoomBy(1 / 1.2); }
    else if (mod && e.key === '0') { e.preventDefault(); fit(); }
    else if (mod && e.key.toLowerCase() === 'c' && st.sel && !st.editing && !String(window.getSelection?.() || '')) {
      // copiar o cartão: fica pronto para colar (Ctrl+V) aqui ou noutro board; uma imagem vai também
      // para a área de transferência do computador, para a colares num plano, noutra app, etc.
      const it = items.get(st.sel); if (!it || it.kind === 'board') return;
      e.preventDefault();
      CLIP = { mark: `portal-card:${Date.now().toString(36)}`, item: JSON.parse(JSON.stringify({ kind: it.kind, data: it.data, x: it.x, y: it.y, w: it.w, h: it.h })), board: boardId, project: projectId, n: 0 };
      copyToSystem(it).then(() => toast(it.kind === 'image' ? 'Imagem copiada.' : 'Copiado. Cola com Ctrl+V.'));
    } else if (mod && e.key.toLowerCase() === 'd' && st.sel) {
      e.preventDefault(); const it = items.get(st.sel); if (!it || it.kind === 'board') return;
      create(it.kind, { x: it.x + it.w / 2 + 30, y: it.y + it.h / 2 + 30 }, JSON.parse(JSON.stringify(it.data)), [it.w, it.h]);
    } else if (e.key === 'Escape' && (st.linking || st.lsel)) {
      e.preventDefault(); if (st.linking) stopLink(); else { st.lsel = null; lnSoon(); }
    } else if ((e.key === 'Delete' || e.key === 'Backspace') && st.multi.size > 1 && canEdit) {
      e.preventDefault(); removeMulti();
    } else if (mod && e.key.toLowerCase() === 'a' && canEdit) {
      e.preventDefault(); setMulti([...items.values()].map((x) => x.id));
    } else if (e.key === 'Escape' && st.multi.size) {
      e.preventDefault(); select(null);
    } else if ((e.key === 'Delete' || e.key === 'Backspace') && st.lsel && canEdit) {
      e.preventDefault(); removeLink(links.get(st.lsel));
    } else if ((e.key === 'Delete' || e.key === 'Backspace') && st.sel) {
      // apaga o cartão selecionado, mesmo que o foco tenha ficado num botão da barra
      e.preventDefault(); const it = items.get(st.sel); if (!it) return;
      if (it.kind === 'board' && !it.data?.link && !(await confirmBox(`Apagar o board "${it.data?.title || 'Board'}" e tudo o que tem dentro?`, 'Apagar'))) return;
      await remove(it);
    } else if (e.key === 'Escape') {
      if (st.sel) select(null); else onUp && onUp();
    } else if (e.key === 'Enter' && st.sel) {
      const it = items.get(st.sel); const txt = world.querySelector(`[data-id="${st.sel}"] .txt`);
      if (it && txt) { e.preventDefault(); startEdit(it.id, txt); }
    }
  };
  document.addEventListener('keydown', onKey);
  const onKeyUp = (e) => { if (e.key === ' ' && st.space) { st.space = false; stage.classList.remove('space-pan'); } };
  const onBlurWin = () => { st.space = false; stage.classList.remove('space-pan'); };
  document.addEventListener('keyup', onKeyUp); window.addEventListener('blur', onBlurWin);

  // ---------- desfazer um board aqui (ou copiar o conteúdo de outro board) ----------
  // Mostra primeiro onde os elementos vão ficar (uma pré-visualização que se arrasta), sem tapar o que já cá está.
  // Ao confirmar, copia todos os elementos para este board. O cartão do board sai daqui; o board original continua a
  // existir se estiver noutro sítio (outro cartão, ferramenta do menu, moodboard de um décor…). Se só existia aqui, sai.
  let dc = null;
  async function decompose(srcId, card) {
    if (dc) dc.cancel();
    if (srcId === boardId) return toast('Não dá para copiar um board para dentro dele próprio.');
    const [{ data: src }, { data: allRows, error }] = await Promise.all([
      sb.from('boards').select('id, title, kind, parent_id, data, project_id, group_id, position, created_by, visible_to').eq('id', srcId).maybeSingle(),
      sb.from('board_items').select('*').eq('board_id', srcId),
    ]);
    if (error) return toast(error.message);
    // as setas passam também, ligadas às cópias dos cartões (não contam para o tamanho nem para a pré-visualização)
    const rows = (allRows || []).filter((r) => r.kind !== 'arrow'), lrows = (allRows || []).filter((r) => r.kind === 'arrow');
    if (!rows.length) return toast(`O board «${src?.title || 'Board'}» está vazio: não há nada para passar.`);
    const nu = await signedUrls(rows.filter((r) => r.kind === 'image' || r.kind === 'audio').map((r) => r.data?.path).concat(rows.filter((r) => r.kind === 'board').map((r) => r.data?.cover)));
    urls = { ...urls, ...nu };
    const bx = Math.min(...rows.map((r) => r.x)), by = Math.min(...rows.map((r) => r.y));
    const bw = Math.max(...rows.map((r) => r.x + r.w)) - bx, bh = Math.max(...rows.map((r) => r.y + r.h)) - by;
    const others = () => [...items.values()].filter((x) => !card || x.id !== card.id);
    const hits = (gx, gy) => others().some((o) => gx < o.x + o.w + 16 && gx + bw + 16 > o.x && gy < o.y + o.h + 16 && gy + bh + 16 > o.y);
    // sítio inicial: onde está o cartão (ou o meio do ecrã); se tapar alguma coisa, à direita, depois por baixo de tudo
    const r0 = stage.getBoundingClientRect(); const mid = toWorld(r0.left + r0.width / 2, r0.top + r0.height / 2);
    const all = others();
    const cx = card ? card.x : Math.round(mid.x - bw / 2), cy = card ? card.y : Math.round(mid.y - bh / 2);
    const right = all.length ? Math.max(...all.map((o) => o.x + o.w)) + 80 : cx, top = all.length ? Math.min(...all.map((o) => o.y)) : cy;
    const below = all.length ? Math.max(...all.map((o) => o.y + o.h)) + 80 : cy, left = all.length ? Math.min(...all.map((o) => o.x)) : cx;
    let [gx, gy] = [[cx, cy], [right, card ? card.y : top], [left, below]].find(([x, y]) => !hits(x, y)) || [right, top];
    const g = document.createElement('div'); g.className = 'dc-ghost';
    g.style.cssText = `width:${bw}px;height:${bh}px;z-index:${maxZ() + 5}`;
    g.innerHTML = rows.slice().sort((a, b) => a.z - b.z).map((r) => {
      const d = r.data || {}; const u = r.kind === 'image' ? urls[d.path] : r.kind === 'board' ? urls[d.cover] : '';
      const txt = r.kind === 'image' ? '' : (d.text || d.title || (d.html ? d.html.replace(/<[^>]+>/g, ' ') : '') || { palette: 'Paleta', list: 'Lista', board: 'Board', video: 'Vídeo', audio: 'Música', link: 'Ligação' }[r.kind] || '').slice(0, 80);
      return `<div class="dc-it k-${esc(r.kind)}" style="left:${r.x - bx}px;top:${r.y - by}px;width:${r.w}px;height:${r.h}px;${u ? `background-image:url('${esc(u)}')` : ''}${d.bg && r.kind !== 'title' ? `;background-color:${esc(d.bg)}` : ''}">${txt ? `<span>${esc(txt)}</span>` : ''}</div>`;
    }).join('') + `<div class="dc-tag"></div>`;
    world.appendChild(g);
    const tag = g.querySelector('.dc-tag');
    const place = () => { g.style.left = `${gx}px`; g.style.top = `${gy}px`; const bad = hits(gx, gy); g.classList.toggle('dc-bad', bad); tag.textContent = bad ? 'Está por cima de outros elementos: arrasta para um espaço livre' : `${rows.length} ${rows.length === 1 ? 'elemento' : 'elementos'} · arrasta para escolher o sítio`; tag.style.transform = `scale(${1 / st.view.k})`; const s2 = root.querySelector('[data-dcs]'); if (s2) { s2.textContent = bad ? 'Por cima de outros elementos' : 'Arrasta para escolher o sítio'; s2.classList.toggle('bad', bad); } };
    place();
    // mostra a pré-visualização inteira no ecrã
    { const k = Math.max(0.1, Math.min(st.view.k, (r0.width - 300) / (bw + 200), (r0.height - 260) / (bh + 200)));
      const inView = gx * st.view.k + st.view.x > 40 && (gx + bw) * st.view.k + st.view.x < r0.width - 130 && gy * st.view.k + st.view.y > 90 && (gy + bh) * st.view.k + st.view.y < r0.height - 100;
      if (!inView) { st.view = { k, x: r0.width / 2 - (gx + bw / 2) * k, y: r0.height / 2 - (gy + bh / 2) * k }; applyView(); } }
    const ui = document.createElement('div'); ui.className = 'dc-bar'; ui.setAttribute('role', 'dialog'); ui.setAttribute('aria-label', 'Onde ficam os elementos');
    ui.innerHTML = `<span>${card ? 'Desfazer' : 'Copiar'} <b>${esc(src?.title || 'Board')}</b> aqui · <span class="muted" data-dcs></span></span><button type="button" class="btn ghost sm" data-dcx>Cancelar</button><button type="button" class="btn primary sm" data-dcok>Colocar aqui</button>`;
    root.appendChild(ui); place();
    ui.addEventListener('pointerdown', (e) => e.stopPropagation());
    let drag = null;
    const mv = (e) => { if (!drag) return; gx = Math.round(drag.gx + (e.clientX - drag.x) / st.view.k); gy = Math.round(drag.gy + (e.clientY - drag.y) / st.view.k); place(); };
    const up = () => { drag = null; g.classList.remove('dc-drag'); };
    g.addEventListener('pointerdown', (e) => { e.stopPropagation(); e.preventDefault(); drag = { x: e.clientX, y: e.clientY, gx, gy }; g.classList.add('dc-drag'); });
    window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up);
    const key = (e) => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); finish(false); } if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); finish(true); } };
    document.addEventListener('keydown', key, true);
    let done = false;
    async function finish(ok) {
      if (done) return; done = true; dc = null;
      g.remove(); ui.remove(); window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); document.removeEventListener('keydown', key, true);
      if (!ok) return;
      if (hits(gx, gy) && !(await confirmBox('Os elementos vão ficar por cima de outros. Colocar mesmo assim?', 'Colocar'))) return decompose(srcId, card);
      const z0 = maxZ() + 1, zMin = Math.min(...rows.map((r) => r.z));
      const nid = new Map(rows.map((r) => [r.id, crypto.randomUUID()]));
      const copies = rows.map((r) => {
        const d = JSON.parse(JSON.stringify(r.data || {}));
        if (r.kind === 'board') d.link = true; // um board dentro do outro passa como ligação (não se apaga com o cartão)
        if (d.col) d.col = nid.get(d.col) || undefined; // cartões dentro de colunas ficam na cópia da coluna
        return { id: nid.get(r.id), board_id: boardId, kind: r.kind, x: gx + (r.x - bx), y: gy + (r.y - by), w: r.w, h: r.h, z: z0 + (r.z - zMin), data: d };
      }).concat(lrows.filter((l) => nid.has(l.data?.from) && nid.has(l.data?.to)).map((l) => ({ id: crypto.randomUUID(), board_id: boardId, kind: 'arrow', x: 0, y: 0, w: 0, h: 0, z: 0, data: { ...l.data, from: nid.get(l.data.from), to: nid.get(l.data.to) } })));
      const { error: e1 } = await sb.from('board_items').insert(copies);
      if (e1) return toast('Não foi possível copiar: ' + e1.message);
      const op = { t: 'decomp', copies, card: card ? rowOf(card) : null, src: null, srcItems: null };
      if (card) {
        items.delete(card.id); world.querySelector(`[data-id="${card.id}"]`)?.remove(); if (st.sel === card.id) { st.sel = null; placeBar(); }
        await sb.from('board_items').delete().eq('id', card.id);
        // o board original: fica se estiver noutro sítio; se era só um board dentro deste e já não aparece em lado nenhum, sai
        if (src && src.kind === 'board' && src.parent_id === boardId) {
          const [{ count: elsewhere }, { count: kids }] = await Promise.all([
            sb.from('board_items').select('id', { count: 'exact', head: true }).eq('kind', 'board').eq('data->>board_id', src.id),
            sb.from('boards').select('id', { count: 'exact', head: true }).eq('parent_id', src.id),
          ]);
          if (!elsewhere && !kids) { const { error: e2 } = await sb.from('boards').delete().eq('id', src.id); if (!e2) { op.src = src; op.srcItems = allRows; } }
        }
      }
      copies.forEach(putRow);
      const nCards = rows.length;
      record(op);
      toast(`${nCards} ${nCards === 1 ? 'elemento passou' : 'elementos passaram'} para este board. Ctrl+Z para desfazer.`);
    }
    ui.querySelector('[data-dcx]').addEventListener('click', () => finish(false));
    ui.querySelector('[data-dcok]').addEventListener('click', () => finish(true));
    dc = { cancel: () => finish(false) };
  }
  async function applyDecomp(op, dir) {
    if (dir === 'undo') {
      const ids = op.copies.map((c) => c.id);
      ids.forEach(dropRow);
      if (ids.includes(st.sel)) { st.sel = null; placeBar(); }
      await sb.from('board_items').delete().in('id', ids);
      if (op.src) { const { error } = await sb.from('boards').insert(op.src); if (!error && op.srcItems?.length) await sb.from('board_items').insert(op.srcItems); }
      if (op.card) { const { error } = await sb.from('board_items').insert(op.card); if (!error || /duplicate/i.test(error.message)) { items.set(op.card.id, { ...op.card }); cardEl(items.get(op.card.id)); } }
    } else {
      const { error } = await sb.from('board_items').insert(op.copies); if (error && !/duplicate/i.test(error.message)) { toast(error.message); return null; }
      op.copies.forEach(putRow);
      if (op.card) { items.delete(op.card.id); world.querySelector(`[data-id="${op.card.id}"]`)?.remove(); await sb.from('board_items').delete().eq('id', op.card.id); }
      if (op.src) await sb.from('boards').delete().eq('id', op.src.id);
    }
    return op;
  }

  async function remove(it, { quiet = false } = {}) {
    if (it.kind !== 'board' && !quiet) record({ t: 'del', row: rowOf(it) });
    const mem = it.kind === 'column' ? members(it.id) : [];
    items.delete(it.id); world.querySelector(`[data-id="${it.id}"]`)?.remove(); st.sel = null; placeBar(); lnSoon(); refreshRefs();
    if (it.kind === 'image') { pals.delete(it.id); notifyFlt(); }
    mem.forEach((m) => { const d = { ...(m.data || {}) }; delete d.col; delete d.ci; m.data = d; save(m, ['data']); });
    if (it.data?.col) layoutCol(items.get(it.data.col));
    const { error } = await sb.from('board_items').delete().eq('id', it.id);
    if (error) return toast(error.message);
    if (it.kind === 'board' && it.data?.board_id && !it.data.link) await sb.from('boards').delete().eq('id', it.data.board_id);
    // imagens e áudio: o ficheiro só é apagado ao sair do board, para o Ctrl+Z poder trazer o cartão de volta
    if ((it.kind === 'image' || it.kind === 'audio') && it.data?.path) pending.set(it.id, it);
    if (quiet) return;
    if (it.kind !== 'board') undoToast('Apagado.', () => { if (document.body.contains(world)) undo(); }); else toast('Apagado.');
  }

  // apaga o ficheiro de uma imagem/áudio que saiu do board (se mais nada no projeto o usar)
  async function cleanupFiles(it) {
    const path = it.data?.path; if (!path) return;
    if (it.kind === 'image' && it.data.shared) return; // vem do storyboard, do elenco, dos décors…: o ficheiro é deles
    if (it.kind === 'image') { const { count } = await sb.from('board_items').select('id', { count: 'exact', head: true }).eq('project_id', projectId).eq('data->>path', path); if (!count) await sb.storage.from(BUCKET).remove([path, it.data.thumb].filter(Boolean)); return; }
    if (it.kind !== 'audio' || it.data.shared) return;
    const [{ count }, { data: pr }, { data: tools }] = await Promise.all([
      sb.from('board_items').select('id', { count: 'exact', head: true }).eq('project_id', projectId).eq('kind', 'audio').eq('data->>path', path),
      sb.from('projects').select('music').eq('id', projectId).maybeSingle(),
      sb.from('boards').select('data').eq('project_id', projectId).eq('kind', 'media'),
    ]);
    const used = (count || 0) > 0 || pr?.music?.audio_path === path || (tools || []).some((t) => t.data?.audio_path === path);
    if (!used) await sb.storage.from(BUCKET).remove([path]);
  }

  // ---------- tempo real ----------
  const ch = sb.channel('board-' + boardId)
    .on('postgres_changes', { event: 'INSERT', schema: DB_SCHEMA, table: 'board_items', filter: `board_id=eq.${boardId}` }, async ({ new: row }) => {
      if (items.has(row.id) || links.has(row.id)) return;
      if (row.kind === 'arrow') { links.set(row.id, row); lnSoon(); return; }
      if ((row.kind === 'image' || row.kind === 'audio') && row.data?.path) urls = { ...urls, ...(await signedUrls([row.data.path])) };
      items.set(row.id, row); cardEl(row); if (row.kind === 'image') notifyFlt();
    })
    .on('postgres_changes', { event: 'UPDATE', schema: DB_SCHEMA, table: 'board_items', filter: `board_id=eq.${boardId}` }, ({ new: row }) => {
      if (row.kind === 'arrow') { if (links.has(row.id) && st.drag?.id !== row.id) { links.set(row.id, row); lnSoon(); } return; }
      if (st.drag?.id === row.id || st.editing?.id === row.id || saveT.has(row.id)) return;
      const cur = items.get(row.id); if (!cur) return;
      if (cur.updated_at && row.updated_at && row.updated_at < cur.updated_at) return;
      items.set(row.id, row); cardEl(row); if (row.kind === 'image') { viewerHook?.(row); notifyFlt(); }
    })
    .on('postgres_changes', { event: 'DELETE', schema: DB_SCHEMA, table: 'board_items' }, ({ old }) => {
      if (old?.id && links.has(old.id)) { dropRow(old.id); return; }
      if (old?.id && items.has(old.id)) { items.delete(old.id); pals.delete(old.id); world.querySelector(`[data-id="${old.id}"]`)?.remove(); notifyFlt(); lnSoon(); refreshRefs(); }
    })
    .subscribe();

  // ---------- imagens que vieram de um PDF (ex.: board exportado do Milanote) ----------
  // Os cartões de imagem guardam onde estavam no PDF (data.pdf.bbox, em pontos). Ao escolher o PDF original,
  // cada imagem é desenhada a partir dele no próprio browser, comprimida e enviada — nada passa por outro sítio.
  function pdfPending() {
    stage.querySelector('.pdf-fill')?.remove();
    const todo = [...items.values()].filter((i) => i.kind === 'image' && !i.data?.path && i.data?.pdf?.bbox);
    if (!todo.length) return;
    const bar = document.createElement('div'); bar.className = 'pdf-fill';
    bar.innerHTML = `<span>Faltam <b>${todo.length}</b> ${todo.length === 1 ? 'imagem' : 'imagens'} neste board. Escolhe o PDF original (o que foi exportado do Milanote) para as carregar.</span><button type="button" class="btn primary sm" data-pdfpick>Escolher o PDF…</button>`;
    stage.appendChild(bar);
    bar.addEventListener('pointerdown', (e) => e.stopPropagation());
    bar.querySelector('[data-pdfpick]').onclick = () => {
      const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'application/pdf,.pdf';
      inp.onchange = () => inp.files[0] && fillFromPdf(inp.files[0], bar);
      inp.click();
    };
  }
  async function fillFromPdf(file, bar) {
    const todo = [...items.values()].filter((i) => i.kind === 'image' && !i.data?.path && i.data?.pdf?.bbox);
    const msg = bar.querySelector('span'); bar.querySelector('[data-pdfpick]').disabled = true;
    let done = 0, failed = 0;
    const show = () => { msg.innerHTML = `A carregar as imagens do PDF… <b>${done}</b> de ${todo.length}${failed ? ` · ${failed} falharam` : ''}. Não feches esta página.`; };
    show();
    try {
      const pdfjs = await import('pdfjs-dist');
      pdfjs.GlobalWorkerOptions.workerSrc = (await import('pdfjs-dist/build/pdf.worker.min.mjs?url')).default;
      const doc = await pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise;
      const page = await doc.getPage(1);
      const base = page.getViewport({ scale: 1 });
      const running = new Set();
      for (const it of todo) {
        if (st.dead) return;
        const [x0, y0, x1, y1] = it.data.pdf.bbox; const bw = x1 - x0, bh = y1 - y0;
        if (x1 > base.width + 2 || y1 > base.height + 2) { failed++; show(); continue; } // não é este PDF
        const k = Math.min(6, (it.data.pdf.px || 900) / Math.max(bw, bh));
        const cv = document.createElement('canvas'); cv.width = Math.max(1, Math.round(bw * k)); cv.height = Math.max(1, Math.round(bh * k));
        const ctx = cv.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, cv.width, cv.height);
        await page.render({ canvasContext: ctx, viewport: page.getViewport({ scale: k, offsetX: -x0 * k, offsetY: -y0 * k }) }).promise;
        const blob = await new Promise((r) => cv.toBlob(r, 'image/webp', 0.82));
        cv.width = cv.height = 0;
        const job = (async () => {
          try {
            const path = `${projectId}/board/${crypto.randomUUID()}.webp`;
            const { error } = await sb.storage.from(BUCKET).upload(path, blob, { cacheControl: '31536000', contentType: 'image/webp', upsert: false });
            if (error) throw error;
            let thumb = null; try { thumb = await uploadThumb(blob); } catch { /* sem miniatura: fica a imagem inteira */ }
            const data = { ...it.data, path, ...(thumb ? { thumb } : {}), w: Math.round(bw * k), h: Math.round(bh * k) }; delete data.pdf;
            const { error: e2 } = await sb.from('board_items').update({ data }).eq('id', it.id);
            if (e2) { await sb.storage.from(BUCKET).remove([path]); throw e2; }
            urls = { ...urls, ...(await signedUrls([path, thumb].filter(Boolean))) };
            const cur = items.get(it.id); if (cur) { cur.data = data; cardEl(cur); }
            done++;
          } catch { failed++; }
          show();
        })();
        running.add(job); job.finally(() => running.delete(job));
        if (running.size >= 3) await Promise.race(running);
      }
      await Promise.all(running);
      page.cleanup(); doc.destroy();
    } catch (e) { toast('Não consegui ler este PDF: ' + (e.message || e)); }
    if (failed) toast(`${done} imagens carregadas, ${failed} falharam. Podes tentar outra vez com o mesmo PDF.`); else toast(`Pronto: ${done} imagens carregadas.`);
    pdfPending();
  }

  // ---------- carregar ----------
  (async () => {
    const { data, error } = await sb.from('board_items').select('*').eq('board_id', boardId);
    if (st.dead) return;
    if (error) { toast(error.message); return; }
    data.forEach((r) => (r.kind === 'arrow' ? links : items).set(r.id, r));
    const childIds = data.filter((r) => r.kind === 'board' && r.data?.board_id).map((r) => r.data.board_id);
    let firstImgs = [];
    if (childIds.length) { const { data: imgs } = await sb.from('board_items').select('board_id, data, z').in('board_id', childIds).eq('kind', 'image').order('z'); firstImgs = imgs || []; }
    urls = await signedUrls([...data.filter((r) => r.kind === 'image').map((r) => r.data?.thumb || r.data?.path), ...data.filter((r) => r.kind === 'audio').map((r) => r.data?.path), ...data.filter((r) => r.kind === 'board').map((r) => r.data?.cover), ...firstImgs.map((i) => i.data?.thumb || i.data?.path)]);
    firstImgs.forEach((i) => { const u = urls[i.data?.thumb] || urls[i.data?.path]; if (!covers[i.board_id] && u) covers[i.board_id] = u; });
    renderAll();
    relayoutAllCols();
    pdfPending();
    notifyFlt();
    setTimeout(() => backfillThumbs(), 2500);
    st.viewReady = true;
    if (savedView) { st.view = { ...savedView }; applyView(); } else fit();
  })();
  applyView();
  if (!embedded) stage.focus({ preventScroll: true });
  // marcar os cartões em uso por outras pessoas (sem redesenhar o conteúdo)
  const offLocks = presence?.onCards((m) => {
    locked = m;
    world.querySelectorAll('.card').forEach((el) => {
      const lk = locked.get(el.dataset.id);
      el.classList.toggle('card-locked', !!lk);
      if (lk) { el.style.setProperty('--lk', lk.color || '#F08A24'); el.dataset.lockName = lk.name; } else delete el.dataset.lockName;
    });
    if (st.sel && locked.has(st.sel) && !st.editing) select(null);
  });

  return {
    add, fit, zoomBy, setZoom, colors: COLORS, undo, redo,
    // setas: liga/desliga o modo de ligar dois cartões
    link: () => startLink(), get linking() { return !!st.linking; },
    // coordenadas no board para um ponto do ecrã, ou null se estiver fora do board
    worldAt: (cx, cy) => { const r = stage.getBoundingClientRect(); return cx >= r.left && cx <= r.right && cy >= r.top && cy <= r.bottom ? toWorld(cx, cy) : null; },
    setColor: (c, delay) => setBg(c, delay),
    setPostit: (on) => setPostit(on),
    get zoom() { return st.view.k; },
    // filtro das imagens (boardfilter.js)
    images: () => images().map((it) => ({ id: it.id, data: it.data })),
    filter: () => ({ tags: [...flt.tags], color: flt.color?.hex || null, scene: flt.scene }),
    setFilter, matches: () => images().filter(fltMatch).length,
    loadPals: (cb) => loadPals(cb).then(() => new Map(pals)),
    onFilter: (f) => { fltSubs.add(f); return () => fltSubs.delete(f); },
    scenes: () => scenesP(),
    destroy() {
      st.dead = true; dc?.cancel(); commitEdit(); flushItems(); cancelAnimationFrame(lnQ); lnHint?.remove();
      pending.forEach((it) => cleanupFiles(it)); pending.clear(); offLocks && offLocks(); presence?.setCard(null);
      document.removeEventListener('keydown', onKey); document.removeEventListener('keyup', onKeyUp); window.removeEventListener('blur', onBlurWin); document.removeEventListener('paste', onPaste); document.removeEventListener('pointerdown', onDocDown, true); document.removeEventListener('selectionchange', onSelChange);
      window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', end); window.removeEventListener('pointercancel', end); window.removeEventListener('blur', onBlurDrag);
      sb.removeChannel(ch);
    },
  };
}

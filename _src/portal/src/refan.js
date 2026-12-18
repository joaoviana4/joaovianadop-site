// Análise de imagens de referência nos boards (moodboards): o painel "Análise" do visualizador de imagens
// (paleta, leitura da luz, monitores, etiquetas, cena e pesquisa noutros sites) e o que o filtro do board precisa
// (paletas de todas as imagens). As contas estão em imgan.js; tudo corre no browser, nada vai para um servidor.
// Carrega-se só quando alguém abre a análise ou o filtro.
import { esc, toast, ICON } from './lib.js';
import { pixels, palette, reading, suggestTags, drawWaveform, drawVectorscope, FALSE_COLOR } from './imgan.js';
export { mergePalettes, colorDistance, hexToLab, falseColor, FALSE_COLOR, spot } from './imgan.js';

// vocabulário das etiquetas (o do ShotDeck, em português); o inglês serve para procurar fora
export const VOC = [
  { g: 'Plano', items: [['Plano muito geral', 'extreme wide shot'], ['Plano geral', 'wide shot'], ['Plano de conjunto', 'full shot'], ['Plano médio', 'medium shot'], ['Plano próximo', 'medium close up'], ['Grande plano', 'close up'], ['Pormenor', 'extreme close up']] },
  { g: 'Espaço', items: [['INT', 'interior'], ['EXT', 'exterior']] },
  { g: 'Hora', items: [['Amanhecer', 'dawn'], ['Dia', 'day'], ['Hora dourada', 'golden hour'], ['Hora azul', 'blue hour'], ['Noite', 'night']] },
  { g: 'Luz', items: [['Dura', 'hard light'], ['Suave', 'soft light'], ['Contraluz', 'backlight'], ['Lateral', 'side light'], ['Topo', 'top light'], ['Prática', 'practical light'], ['Natural', 'natural light'], ['Mista', 'mixed light'], ['Silhueta', 'silhouette']] },
  { g: 'Tom', items: [['Low-key', 'low key'], ['High-key', 'high key'], ['Contraste alto', 'high contrast'], ['Contraste baixo', 'low contrast'], ['Quente', 'warm'], ['Fria', 'cool'], ['Dessaturada', 'desaturated'], ['Saturada', 'saturated']] },
  { g: 'Lente', items: [['Grande angular', 'wide angle'], ['Normal', 'normal lens'], ['Teleobjetiva', 'telephoto'], ['Anamórfica', 'anamorphic']] },
  { g: 'Composição', items: [['Simétrica', 'symmetrical'], ['Centrada', 'centered'], ['Terços', 'rule of thirds'], ['Espaço negativo', 'negative space'], ['Profundidade', 'depth']] },
];
const EN = Object.fromEntries(VOC.flatMap((g) => g.items));
const ORDER = VOC.flatMap((g) => g.items.map(([t]) => t));
export const sortTags = (tags) => [...tags].sort((a, b) => (ORDER.indexOf(a) + 1 || 999) - (ORDER.indexOf(b) + 1 || 999));

const nf = (v, d = 0) => (+v).toLocaleString('pt-PT', { maximumFractionDigits: d, minimumFractionDigits: d });
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const ls = { get: (k, d) => { try { return localStorage.getItem(k) ?? d; } catch { return d; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* sem armazenamento */ } } };

// pixels de um ficheiro do projeto (endereço assinado), reduzidos a `max` px; guardados por caminho + tamanho.
// fetch + createImageBitmap: a imagem não "suja" o canvas (o armazenamento responde com CORS).
const pxCache = new Map();
export function loadPixels(key, url, max) {
  const k = `${key}@${max}`;
  if (!pxCache.has(k)) {
    pxCache.set(k, (async () => {
      const res = await fetch(url); if (!res.ok) throw new Error('HTTP ' + res.status);
      const bmp = await createImageBitmap(await res.blob());
      try { return pixels(bmp, max); } finally { bmp.close?.(); }
    })().catch((e) => { pxCache.delete(k); throw e; }));
    if (pxCache.size > 60) pxCache.delete(pxCache.keys().next().value);
  }
  return pxCache.get(k);
}

// paleta de uma imagem (guardada neste aparelho por caminho: o ficheiro de um caminho nunca muda)
const PK = 'imgpal1:';
export async function paletteOf(key, url) {
  try { const c = JSON.parse(ls.get(PK + key, 'null')); if (Array.isArray(c)) return c; } catch { /* refaz */ }
  const pal = palette(await loadPixels(key, url, 220));
  ls.set(PK + key, JSON.stringify(pal));
  return pal;
}

const SCOPES = [
  ['luma', 'Forma de onda', 'Cada coluna da imagem, de 0 (preto) a 100 (branco).'],
  ['parade', 'Parade RGB', 'Vermelho, verde e azul lado a lado: vês para onde a cor puxa nas sombras e nas altas.'],
  ['vector', 'Vectorscópio', 'O ângulo é a cor e a distância ao centro é a saturação. O tracejado é a linha dos tons de pele.'],
];
const SITES = [['ShotDeck', 'https://shotdeck.com'], ['Flim', 'https://flim.ai'], ['FilmGrab', 'https://film-grab.com']];
const refused = new Map(); // sugestões recusadas nesta sessão, por imagem

export const legendHtml = () => `<div class="ra-leg">${FALSE_COLOR.map((b) => `<span><i style="background:rgb(${b.rgb})"></i>${b.label} <em>${b.range}</em></span>`).join('')}<span><i style="background:linear-gradient(90deg,#222,#ddd)"></i>resto em cinzento</span></div>`;

// Painel de análise de uma imagem. key: caminho do ficheiro; url: endereço para ler (de preferência a miniatura).
// data: it.data (tags, scene); scenes: [{id, number, heading}]; onData(patch): grava no cartão;
// onPalette(colors): põe um cartão Paleta no board; onFindColor(hex): filtra o board por essa cor.
export function analysisPanel(el, { key, url, data = {}, scenes = [], canEdit = true, onData, onPalette, onFindColor }) {
  let dead = false, rd = null, pal = null, px = null, d = { ...data };
  const tags = () => new Set(d.tags || []);
  el.innerHTML = '<p class="ra-wait">A ler a imagem…</p>';

  const drawScope = () => {
    const cv = el.querySelector('.ra-scope'); if (!cv || !px || !cv.clientWidth) return;
    const mode = ls.get('ra-scope', 'luma');
    if (mode === 'vector') drawVectorscope(cv, px); else drawWaveform(cv, px, mode);
  };
  const ro = new ResizeObserver(() => drawScope());

  function renderPal() {
    const box = el.querySelector('[data-sec="pal"]'); if (!box) return;
    const byLight = ls.get('ra-sort', 'area') === 'luz';
    const list = byLight ? [...pal].sort((a, b) => b.lab[0] - a.lab[0]) : pal;
    box.innerHTML = `<h3>Paleta <span>${pal.length} cores · % da imagem</span><span class="ra-seg"><button type="button" data-sort="area" class="${byLight ? '' : 'on'}">Área</button><button type="button" data-sort="luz" class="${byLight ? 'on' : ''}">Luz</button></span></h3>
      <div class="ra-pbig">${list.map((c) => `<button type="button" style="background:${c.hex};flex:${Math.max(c.share, 0.05).toFixed(3)}" data-copy="${c.hex}" title="Copiar ${c.hex}" aria-label="Copiar ${c.hex}"></button>`).join('')}</div>
      <ul class="ra-plist">${list.map((c) => `<li><span class="sw" style="background:${c.hex}"></span><code>${c.hex}</code>${c.accent ? '<span class="ra-tg">acento</span>' : ''}<span class="pc">${c.share < 0.01 ? '<1' : nf(c.share * 100)}%</span><button type="button" class="ra-ib" data-find="${c.hex}" title="Mostrar no board as imagens com esta cor" aria-label="Procurar ${c.hex} no board">${ICON.search}</button></li>`).join('')}</ul>
      <div class="ra-acts"><button type="button" class="ra-btn" data-copyall>${ICON.copy} Copiar códigos</button>${canEdit ? `<button type="button" class="ra-btn" data-mkpal>${ICON.palette} Pôr a paleta no board</button>` : ''}</div>`;
  }
  function renderRead() {
    const r = rd, pos = (v, a, b) => Math.max(0, Math.min(100, ((v - a) / (b - a)) * 100)).toFixed(1);
    const key2 = { low: ['Low-key', 'dominam os tons escuros'], mid: ['Mid-key', 'tons médios'], high: ['High-key', 'dominam os tons claros'] }[r.key];
    const temp = r.temp === 'quente' ? 'Quente (âmbar)' : r.temp === 'fria' ? 'Fria (azul)' : 'Neutra';
    el.querySelector('[data-sec="read"]').innerHTML = `<h3>Leitura <span>calculada da imagem</span></h3><div class="ra-rows">
      <div class="ra-rw"><span>Exposição</span><span><b>${nf(r.ire)} IRE</b> <em>de média · mediana ${nf(r.p50 * 100)}</em></span><span class="ra-meter" style="background:linear-gradient(90deg,#000,#fff)"><s style="left:41%" title="Cinzento 18%"></s><i style="left:${pos(r.ire, 0, 100)}%"></i></span></div>
      <div class="ra-rw"><span>Contraste</span><span><b>≈ ${nf(r.stops, 1)} stops</b> <em>· ${r.contrast}</em></span></div>
      <div class="ra-rw"><span>Key</span><span><b>${key2[0]}</b> <em>· ${key2[1]}</em></span></div>
      <div class="ra-rw"><span>Cor da luz</span><span><b>${temp}</b>${r.tint ? ` <em>· puxa para ${r.tint}</em>` : ''}</span><span class="ra-meter" style="background:linear-gradient(90deg,#3d7bff,#d4d4d4 50%,#ff9d2e)"><i style="left:${pos(r.b, -0.08, 0.08)}%"></i></span></div>
      <div class="ra-rw"><span>Saturação</span><span><b>${cap(r.satLabel)}</b></span><span class="ra-meter" style="background:linear-gradient(90deg,#8d8d8d,#e0457b)"><i style="left:${pos(r.sat, 0, 0.15)}%"></i></span></div>
      <div class="ra-rw"><span>Cortes</span><span>Pretos <b>${nf(r.crush * 100, 1)}%</b> · brancos <b>${nf(r.clip * 100, 1)}%</b></span></div>
    </div><p class="ra-note">Lê o que está no ecrã (Rec.709), não o que a câmara gravou: serve para comparar referências e pôr números no que se quer. O contraste vai do 2% mais escuro ao 2% mais claro.</p>`;
  }
  function renderScope() {
    const mode = ls.get('ra-scope', 'luma'), s = SCOPES.find((x) => x[0] === mode) || SCOPES[0];
    el.querySelector('[data-sec="scope"]').innerHTML = `<h3>Monitores</h3><div class="ra-seg wide" role="tablist">${SCOPES.map(([k, t]) => `<button type="button" role="tab" data-scope="${k}" class="${s[0] === k ? 'on' : ''}" aria-selected="${s[0] === k}">${t}</button>`).join('')}</div>
      <canvas class="ra-scope ${s[0] === 'vector' ? 'vs' : ''}" role="img" aria-label="${s[1]} da imagem"></canvas><p class="ra-note">${s[2]}</p>`;
    drawScope();
  }
  function renderTags() {
    const box = el.querySelector('[data-sec="tags"]'); if (!box) return;
    const T = tags(), no = refused.get(key) || new Set();
    const sug = canEdit ? suggestTags(rd).filter((t) => !T.has(t) && !no.has(t)) : [];
    const sc = scenes.find((s) => s.id === d.scene);
    box.innerHTML = `<h3>Etiquetas</h3>
      ${sug.length ? `<div class="ra-sug"><span>Sugeridas pela leitura:</span>${sug.map((t) => `<button type="button" class="ra-chip s" data-acc="${esc(t)}" title="Aceitar">${ICON.plus}${esc(t)}</button>`).join('')}<button type="button" class="ra-chip" data-accall>Aceitar todas</button><button type="button" class="ra-chip" data-nosug>Não</button></div>` : ''}
      ${canEdit ? VOC.map((g) => `<div class="ra-grp"><h4>${g.g}</h4><div>${g.items.map(([t]) => `<button type="button" class="ra-chip t ${T.has(t) ? 'on' : ''}" data-tog="${esc(t)}" aria-pressed="${T.has(t)}">${esc(t)}</button>`).join('')}</div></div>`).join('')
        : `<div class="ra-grp"><div>${T.size ? sortTags(T).map((t) => `<span class="ra-chip t on">${esc(t)}</span>`).join('') : '<span class="ra-note">Sem etiquetas.</span>'}</div></div>`}
      ${scenes.length ? `<label class="ra-field">Cena<select data-scene ${canEdit ? '' : 'disabled'}><option value="">Sem cena</option>${scenes.map((s) => `<option value="${esc(s.id)}" ${d.scene === s.id ? 'selected' : ''}>${esc([s.number, s.heading].filter(Boolean).join(' · ') || 'Cena')}</option>`).join('')}</select></label>`
        : sc ? '' : '<p class="ra-note">Quando o projeto tiver cenas (no Brainstorm ou no guião), podes ligar a imagem a uma cena aqui.</p>'}`;
  }
  function query() { const T = tags(); const w = []; for (const t of ORDER) if (T.has(t)) w.push(EN[t]); return w.slice(0, 6).join(' ') || 'cinematic still'; }
  function renderOut() {
    const box = el.querySelector('[data-sec="out"]'); if (!box) return;
    box.innerHTML = `<h3>Procurar referências parecidas</h3>
      <label class="ra-field">Pesquisa em inglês, feita das etiquetas<input data-q value="${esc(query())}" autocomplete="off"></label>
      <div class="ra-acts">${SITES.map(([n, u]) => `<a class="ra-btn" href="${u}" target="_blank" rel="noopener" data-site>${n} ${ICON.open}</a>`).join('')}</div>
      <p class="ra-note">Copia a pesquisa e abre o site: é só colar. O ShotDeck e o Flim também filtram por cor; usa um código da paleta.</p>`;
  }
  const setData = (patch) => {
    d = { ...d, ...patch };
    if (!d.tags?.length) delete d.tags; if (!d.scene) delete d.scene;
    onData?.({ tags: d.tags ? sortTags(d.tags) : null, scene: d.scene || null });
    renderTags(); renderOut();
  };
  const copy = async (text, msg) => { try { await navigator.clipboard.writeText(text); toast(msg); } catch { toast('Não deu para copiar. ' + text); } };

  el.addEventListener('click', (e) => {
    const b = e.target.closest('button, a'); if (!b || dead) return;
    const t = b.dataset;
    if (t.copy) return copy(t.copy, `Copiado: ${t.copy}`);
    if (t.find) return onFindColor?.(t.find);
    if ('copyall' in t) return copy(pal.map((c) => `${c.hex}  ${nf(c.share * 100)}%`).join('\n'), 'Códigos da paleta copiados.');
    if ('mkpal' in t) return onPalette?.(pal.map((c) => c.hex));
    if (t.sort) { ls.set('ra-sort', t.sort); return renderPal(); }
    if (t.scope) { ls.set('ra-scope', t.scope); return renderScope(); }
    if (t.acc) return setData({ tags: [...tags(), t.acc] });
    if ('accall' in t) return setData({ tags: [...new Set([...tags(), ...suggestTags(rd)])] });
    if ('nosug' in t) { refused.set(key, new Set([...(refused.get(key) || []), ...suggestTags(rd)])); return renderTags(); }
    if (t.tog) { const T = tags(); if (T.has(t.tog)) T.delete(t.tog); else T.add(t.tog); return setData({ tags: [...T] }); }
    if ('site' in t) { const q = el.querySelector('[data-q]')?.value.trim(); if (q) copy(q, `Pesquisa copiada: «${q}». Cola-a no site.`); }
  });
  el.addEventListener('change', (e) => { if (e.target.matches('[data-scene]')) setData({ scene: e.target.value }); });

  (async () => {
    try {
      const [p, small, mid] = await Promise.all([paletteOf(key, url), loadPixels(key, url, 220), loadPixels(key, url, 640)]);
      if (dead) return;
      pal = p; rd = reading(small); px = mid;
    } catch {
      if (!dead) el.innerHTML = '<p class="ra-wait">Não deu para ler esta imagem. Se vem de outro site, o site não deixa; carrega-a para o board.</p>';
      return;
    }
    el.innerHTML = '<section class="ra-sec" data-sec="pal"></section><section class="ra-sec" data-sec="read"></section><section class="ra-sec" data-sec="scope"></section><section class="ra-sec" data-sec="tags"></section><section class="ra-sec" data-sec="out"></section>';
    renderPal(); renderRead(); renderScope(); renderTags(); renderOut();
    ro.observe(el);
  })();

  return {
    // o cartão mudou (outra pessoa, desfazer): atualiza as etiquetas e a cena sem recarregar
    update(data2) { d = { ...data2 }; if (rd) { renderTags(); renderOut(); } },
    destroy() { dead = true; ro.disconnect(); el.innerHTML = ''; },
  };
}

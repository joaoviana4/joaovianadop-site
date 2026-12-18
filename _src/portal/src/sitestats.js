import { sb, esc, toast, ICON } from './lib.js';

// Visitas ao site (joaovianadop.com): o contador próprio (/sv.js na raiz do site) grava visitas, páginas, tempo, vídeos e
// ações nas tabelas studio.site_*; a função studio.site_stats junta tudo num pedido (só para o admin). Sem cookies:
// a "pessoa" é uma impressão do dia (muda todos os dias), por isso "Pessoas" num período é a soma das pessoas de cada dia.

const nf = new Intl.NumberFormat('pt-PT');
const cf = new Intl.NumberFormat('pt-PT', { notation: 'compact', maximumFractionDigits: 1 });
const big = (v) => (v == null ? '—' : v >= 10000 ? cf.format(v) : nf.format(v));
const MES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const RANGES = [[7, '7 dias'], [30, '30 dias'], [90, '90 dias'], [365, '12 meses']];
const lisbonDay = (d = new Date()) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Lisbon' }).format(d);
const addDays = (iso, n) => { const d = new Date(iso + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const dayLabel = (iso) => `${+iso.slice(8, 10)} ${MES[+iso.slice(5, 7) - 1]}`;
const dur = (s) => { s = Math.round(+s || 0); if (s < 60) return `${s} s`; const m = Math.floor(s / 60), r = s % 60; return m < 60 ? `${m} min${r ? ` ${r} s` : ''}` : `${Math.floor(m / 60)} h ${m % 60} min`; };
let regionNames = null;
try { regionNames = new Intl.DisplayNames(['pt-PT'], { type: 'region' }); } catch { /* browser antigo */ }
const flag = (cc) => (/^[A-Z]{2}$/.test(cc || '') ? String.fromCodePoint(...[...cc].map((c) => 0x1f1a5 + c.charCodeAt(0))) : '');
const country = (cc) => (cc ? `${flag(cc)} ${(regionNames && regionNames.of(cc)) || cc}` : 'Desconhecido');
const DEV = { mobile: 'Telemóvel', tablet: 'Tablet', desktop: 'Computador' };
const SRC_NOTE = { Direto: 'Escreveram o endereço, um favorito, ou vieram de uma app que não diz de onde (WhatsApp, Mail…)' };
const ACTS = [
  ['more', 'Abriram "Show me more"'], ['contact', 'Carregaram em contacto'], ['sent', 'Enviaram mensagem'], ['instagram', 'Foram ao Instagram'],
  ['still', 'Abriram fotogramas'], ['surprise', 'Carregaram em "Surprise me"'], ['out', 'Saíram por um link'],
];
const pageName = (path, title) => title || (path === '/' ? 'Início' : path);

// ---------- este browser conta ou não (o próprio site lê "jv-owner") ----------
const ownerOn = () => { try { return localStorage.getItem('jv-owner') === '1'; } catch { return false; } };
const setOwner = (on) => { try { localStorage.setItem('jv-owner-choice', '1'); if (on) localStorage.setItem('jv-owner', '1'); else localStorage.removeItem('jv-owner'); } catch { /* sem armazenamento */ } };

// ---------- gráfico de colunas (uma série; passar o rato mostra o período e os números) ----------
function niceStep(v) { const p = Math.pow(10, Math.floor(Math.log10(Math.max(1, v)))); const n = v / p; return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * p; }
function bucketLabel(iso, gran, long) {
  if (gran === 'month') return `${MES[+iso.slice(5, 7) - 1]}${long ? ` ${iso.slice(0, 4)}` : ''}`;
  if (gran === 'week') return long ? `semana de ${dayLabel(iso)}` : dayLabel(iso);
  return dayLabel(iso);
}
function columns(el, series, gran) {
  const W = Math.max(320, Math.round(el.clientWidth || 720)), H = 210, L = 34, R = 6, T = 12, B = 24;
  const n = Math.max(1, series.length), max = Math.max(1, ...series.map((r) => r[1]));
  const step = Math.max(1, niceStep(max / 3)), top = Math.ceil(max / step) * step;
  const ticks = []; for (let v = 0; v <= top + 1e-9; v += step) ticks.push(v);
  const band = (W - L - R) / n, bw = Math.max(2, Math.min(24, band - 2));
  const Y = (v) => H - B - (v / top) * (H - T - B);
  const bar = (i, v) => {
    if (!v) return '';
    const x = L + i * band + (band - bw) / 2, y = Y(v), h = H - B - y, r = Math.min(4, bw / 2, h);
    return `<path class="ss-col" d="M${x.toFixed(1)} ${H - B}V${(y + r).toFixed(1)}Q${x.toFixed(1)} ${y.toFixed(1)} ${(x + r).toFixed(1)} ${y.toFixed(1)}H${(x + bw - r).toFixed(1)}Q${(x + bw).toFixed(1)} ${y.toFixed(1)} ${(x + bw).toFixed(1)} ${(y + r).toFixed(1)}V${H - B}Z"/>`;
  };
  const every = Math.max(1, Math.ceil(n / Math.max(2, Math.floor((W - L) / 70))));
  el.innerHTML = `<div class="mks-chart ss-chart"><svg viewBox="0 0 ${W} ${H}" width="100%" height="${H}" role="img" aria-label="Visitas por ${gran === 'month' ? 'mês' : gran === 'week' ? 'semana' : 'dia'}">
      ${ticks.map((v) => `<line x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}" class="mks-grid"/><text x="${L - 6}" y="${Y(v) + 4}" text-anchor="end" class="mks-ax">${big(v)}</text>`).join('')}
      ${series.map((r, i) => bar(i, r[1])).join('')}
      ${series.map((r, i) => (i % every === 0 ? `<text x="${(L + i * band + band / 2).toFixed(1)}" y="${H - 6}" text-anchor="middle" class="mks-ax">${esc(bucketLabel(r[0], gran))}</text>` : '')).join('')}
      <rect class="ss-hl" x="0" y="${T}" width="${band.toFixed(1)}" height="${H - T - B}" hidden/>
      ${series.map((r, i) => `<rect class="ss-hit" data-i="${i}" x="${(L + i * band).toFixed(1)}" y="${T}" width="${band.toFixed(1)}" height="${H - T - B + 8}"/>`).join('')}
    </svg><div class="mks-tip" hidden></div></div>`;
  const svg = el.querySelector('svg'), tip = el.querySelector('.mks-tip'), hl = el.querySelector('.ss-hl');
  const show = (i) => {
    const r = series[i]; if (!r) return; const box = svg.getBoundingClientRect();
    hl.hidden = false; hl.setAttribute('x', (L + i * band).toFixed(1));
    tip.hidden = false;
    tip.innerHTML = `<b>${esc(bucketLabel(r[0], gran, true))}</b><br>${nf.format(r[1])} ${r[1] === 1 ? 'visita' : 'visitas'} · ${nf.format(r[2])} ${r[2] === 1 ? 'pessoa' : 'pessoas'}<br><span class="muted">${nf.format(r[3])} ${r[3] === 1 ? 'página vista' : 'páginas vistas'}</span>`;
    const px = ((L + i * band + band / 2) / W) * box.width;
    tip.style.left = `${Math.min(box.width - tip.offsetWidth - 4, Math.max(4, px + 10))}px`; tip.style.top = `${(Y(r[1]) / H) * box.height - 12}px`;
  };
  svg.querySelectorAll('.ss-hit').forEach((h) => h.addEventListener('pointerenter', () => show(+h.dataset.i)));
  svg.addEventListener('pointerleave', () => { tip.hidden = true; hl.hidden = true; });
}

// ---------- listas com barra (uma cor; o número ao lado) ----------
function bars(rows, { empty = 'Ainda nada.', max = 10, unit = '' } = {}) {
  const list = rows.slice(0, max); if (!list.length) return `<p class="muted small">${empty}</p>`;
  const top = Math.max(1, ...list.map((r) => r.n));
  return `<ul class="ss-bars">${list.map((r) => `<li${r.tip ? ` title="${esc(r.tip)}"` : ''}><span class="ss-bl"><span class="ss-bn">${esc(r.label)}</span>${r.sub ? `<small>${esc(r.sub)}</small>` : ''}</span>
      <span class="ss-bt" aria-hidden="true"><i style="width:${Math.max(2, (r.n / top) * 100).toFixed(1)}%"></i></span><b>${big(r.n)}${unit}</b></li>`).join('')}</ul>`;
}

function kpi(label, v, prev, fmt = big, help = '') {
  let d = '';
  if (prev != null && v != null && (prev > 0 || v > 0)) {
    if (!prev) d = '<small class="muted">novo neste período</small>';
    else { const p = Math.round(((v - prev) / prev) * 100); d = `<small><span class="mks-d ${p > 0 ? 'up' : p < 0 ? 'down' : ''}">${p > 0 ? '▲ +' : p < 0 ? '▼ −' : ''}${Math.abs(p)}%</span> <span class="muted">vs. período anterior</span></small>`; }
  }
  return `<div class="mks-kpi"${help ? ` title="${esc(help)}"` : ''}><span>${label}</span><strong class="ss-kv">${fmt(v)}</strong>${d}</div>`;
}

function whenLabel(iso) {
  const d = new Date(iso), day = lisbonDay(d), today = lisbonDay();
  const hm = new Intl.DateTimeFormat('pt-PT', { timeZone: 'Europe/Lisbon', hour: '2-digit', minute: '2-digit' }).format(d);
  return `${day === today ? 'hoje' : day === addDays(today, -1) ? 'ontem' : dayLabel(day)}, ${hm}`;
}
const EV = { play: '▶ Play', watch: '▶ Viu', more: '↓ Show me more', contact: '✉ Contacto', sent: '✉ Mensagem enviada', instagram: '↗ Instagram', still: '▣ Fotogramas', surprise: '✦ Surprise me', out: '↗ Saiu para' };

// ---------- página ----------
export async function siteStatsPage(box) {
  let days = 30; try { days = +localStorage.getItem('portal-site-range') || 30; } catch { /* fica 30 */ }
  if (!RANGES.some(([d]) => d === days)) days = 30;
  let S = null, loading = false;

  const shell = () => {
    box.innerHTML = `<div class="ss">
      <div class="ss-top">
        <div><h1 class="h1">Visitas ao site</h1><p class="muted ss-sub">joaovianadop.com · contadas por nós, sem cookies <span data-since></span></p></div>
        <div class="ss-ctl"><div class="seg dark" role="tablist" aria-label="Período">${RANGES.map(([d, l]) => `<button type="button" role="tab" aria-selected="${d === days}" data-days="${d}">${l}</button>`).join('')}</div>
          <button type="button" class="btn ghost sm" data-reload title="Ler outra vez">${ICON.refresh || '↻'} Atualizar</button></div>
      </div>
      <div data-body><p class="muted">A carregar…</p></div>
    </div>`;
    box.querySelectorAll('[data-days]').forEach((b) => b.addEventListener('click', () => { days = +b.dataset.days; try { localStorage.setItem('portal-site-range', String(days)); } catch { /* fica */ } box.querySelectorAll('[data-days]').forEach((x) => x.setAttribute('aria-selected', x === b)); load(); }));
    box.querySelector('[data-reload]').addEventListener('click', () => load());
  };

  async function load() {
    if (loading) return; loading = true;
    const to = lisbonDay(), from = addDays(to, -(days - 1));
    const { data, error } = await sb.rpc('site_stats', { p_from: from, p_to: to });
    loading = false;
    if (error) { box.querySelector('[data-body]').innerHTML = `<p class="muted">Não foi possível ler as visitas: ${esc(error.message)}</p>`; return; }
    S = data; draw();
  }

  function draw() {
    const body = box.querySelector('[data-body]'); if (!body || !S) return;
    const t = S.tot || {}, pv = S.prev || {}, dims = S.dims || {};
    box.querySelector('[data-since]').textContent = S.first ? `· a contar desde ${dayLabel(S.first)}` : '';
    const empty = !S.first;
    const sources = (dims.src || []).map(([k, n]) => ({ label: k, n, tip: SRC_NOTE[k] || '' }));
    const refs = (dims.ref || []).map(([k, n]) => ({ label: k, n }));
    const countries = (dims.country || []).map(([k, n]) => ({ label: country(k), n }));
    const devices = (dims.device || []).map(([k, n]) => ({ label: DEV[k] || k, n }));
    const browsers = (dims.browser || []).map(([k, n]) => ({ label: k, n }));
    const oses = (dims.os || []).map(([k, n]) => ({ label: k, n }));
    const langs = (dims.lang || []).map(([k, n]) => { let l = k; try { l = new Intl.DisplayNames(['pt-PT'], { type: 'language' }).of(k) || k; } catch { /* fica o código */ } return { label: l, n }; });
    const pages = (S.pages || []).map(([path, title, views, d, sc, vis]) => ({ label: pageName(path, title), sub: `${dur(d)} em média · ${sc}% da página`, n: views, tip: `${path} · ${vis} ${vis === 1 ? 'visita' : 'visitas'}` }));
    const entries = (dims.entry || []).map(([k, n]) => ({ label: pageName(k, (S.pages || []).find((p) => p[0] === k)?.[1]), n }));
    const videos = (S.videos || []).map(([slug, title, plays, pct, done, watched]) => ({ label: title || slug, n: plays, sub: watched ? `viram em média ${pct}% · ${done} até ao fim` : 'ainda sem tempo visto' }));
    const actRows = ACTS.map(([k, l]) => {
      const rows = (S.acts || []).filter((a) => a[0] === k); const n = rows.reduce((s, a) => s + a[2], 0);
      const by = rows.filter((a) => a[1]).slice(0, 4).map((a) => `${(S.pages || []).find((p) => p[0] === `/work/${a[1]}` || p[0] === `/direction/${a[1]}`)?.[1] || a[1]} ${a[2]}`).join(' · ');
      return { label: l, n, sub: by };
    }).filter((r) => r.n);

    body.innerHTML = `${empty ? '<section class="panel ss-empty"><h2 class="h3">Ainda não há visitas contadas</h2><p class="muted">O contador está ligado no portfólio e na página da Nazaré. As visitas aparecem aqui à medida que chegam (as tuas não contam).</p></section>' : ''}
      <div class="mks-kpis ss-kpis">
        ${kpi('Visitas', t.visits, pv.visits, big, 'Cada vez que alguém abre o site (voltar dentro de 30 minutos é a mesma visita)')}
        ${kpi('Pessoas', t.people, pv.people, big, 'Pessoas diferentes em cada dia, somadas (sem cookies não se sabe se é a mesma pessoa noutro dia)')}
        ${kpi('Páginas vistas', t.views, pv.views)}
        ${kpi('Tempo por visita', t.dur, pv.dur, dur, `Tempo com o site à vista. ${t.bounce || 0}% das visitas saíram em menos de 10 segundos sem abrir outra página`)}
        ${kpi('Mensagens', t.sent, pv.sent, big, 'Mensagens enviadas pelo formulário de contacto')}
      </div>
      <section class="panel ss-sec"><div class="row between"><h2 class="h3">Visitas por ${S.gran === 'month' ? 'mês' : S.gran === 'week' ? 'semana' : 'dia'}</h2><span class="muted small">${nf.format(t.plays || 0)} ${t.plays === 1 ? 'vídeo posto a dar' : 'vídeos postos a dar'}</span></div><div data-chart></div></section>
      <div class="ss-grid">
        <section class="panel ss-sec"><h2 class="h3">Páginas mais vistas</h2>${bars(pages, { max: 12, empty: 'Ainda nenhuma página vista.' })}</section>
        <section class="panel ss-sec"><h2 class="h3">De onde vêm</h2>${bars(sources, { empty: 'Ainda sem origem.' })}
          ${refs.length ? `<details class="ss-more"><summary>Sites exatos</summary>${bars(refs, { max: 15 })}</details>` : ''}
          ${entries.length ? `<details class="ss-more"><summary>Por onde entram</summary>${bars(entries, { max: 10 })}</details>` : ''}</section>
        <section class="panel ss-sec"><h2 class="h3">Vídeos</h2>${bars(videos, { empty: 'Ainda ninguém carregou em play.' })}<p class="muted small">Plays por projeto. "Viram" é o tempo mesmo visto (saltos não contam).</p></section>
        <section class="panel ss-sec"><h2 class="h3">O que fizeram</h2>${bars(actRows, { max: 8, empty: 'Ainda nenhuma ação.' })}</section>
        <section class="panel ss-sec"><h2 class="h3">Países</h2>${bars(countries, { empty: 'Ainda sem países.' })}${langs.length ? `<details class="ss-more"><summary>Língua do browser</summary>${bars(langs)}</details>` : ''}</section>
        <section class="panel ss-sec"><h2 class="h3">Aparelhos</h2>${bars(devices, { empty: 'Ainda nada.' })}
          ${browsers.length ? `<details class="ss-more"><summary>Browsers e apps</summary>${bars(browsers)}</details>` : ''}
          ${oses.length ? `<details class="ss-more"><summary>Sistemas</summary>${bars(oses)}</details>` : ''}</section>
      </div>
      <section class="panel ss-sec"><h2 class="h3">Últimas visitas</h2>${recentHtml(S.recent || [])}</section>
      <section class="panel ss-sec ss-me"><label class="ss-tog"><input type="checkbox" data-owner ${ownerOn() ? '' : 'checked'}><span><strong>Contar as minhas visitas neste browser</strong><small>Quem entra no Studio fica de fora sozinho. Para tirar outro telemóvel ou computador, abre lá uma vez <b>joaovianadop.com/?sv=off</b> (e <b>?sv=on</b> volta a contar).</small></span></label>
        <p class="muted small">Sem cookies e sem guardar nada no browser de quem visita. O IP não é guardado: serve só para uma impressão do dia, que muda todos os dias. Robôs e pré-visualizações de links não contam.</p></section>`;
    columns(body.querySelector('[data-chart]'), S.series || [], S.gran);
    body.querySelector('[data-owner]').addEventListener('change', (e) => { setOwner(!e.target.checked); toast(e.target.checked ? 'Este browser volta a contar.' : 'Este browser deixa de contar.'); });
    body.querySelectorAll('[data-vmore]').forEach((b) => b.addEventListener('click', () => { b.previousElementSibling?.classList.add('all'); b.remove(); }));
  }

  function recentHtml(list) {
    if (!list.length) return '<p class="muted small">Ainda nenhuma.</p>';
    return `<ol class="ss-vlist">${list.map((v, i) => {
      const who = [country(v.cc), DEV[v.dev] || '', [v.os, v.br].filter(Boolean).join(', ')].filter(Boolean).join(' · ');
      const from = v.src ? `vindo de ${v.src}${v.camp ? ` (${v.camp})` : ''}` : 'direto';
      const pagesH = (v.p || []).map(([path, title, d]) => `<span class="ss-vp">${esc(pageName(path, title))}${d ? ` <small>${dur(d)}</small>` : ''}</span>`).join('<i aria-hidden="true">→</i>');
      const watched = new Set((v.e || []).filter((x) => x[0] === 'watch').map((x) => x[1]));
      const evs = (v.e || []).filter(([k, tg]) => !(k === 'play' && watched.has(tg)))
        .map(([k, tg, val]) => `<span class="ss-ve">${esc(EV[k] || k)}${tg && k !== 'sent' ? ` ${esc(k === 'out' ? tg : (S.pages || []).find((p) => p[0] === `/work/${tg}` || p[0] === `/direction/${tg}`)?.[1] || tg)}` : ''}${k === 'watch' && val != null ? ` ${val}%` : ''}</span>`).join('');
      return `<li class="ss-v${i >= 12 ? ' more' : ''}"><div class="ss-vh"><b>${esc(whenLabel(v.at))}</b><span>${esc(who)}</span><span class="muted">${esc(from)} · ${v.pages} ${v.pages === 1 ? 'página' : 'páginas'} · ${dur(v.dur)}</span></div>
        <div class="ss-vpath">${pagesH}</div>${evs ? `<div class="ss-vev">${evs}</div>` : ''}</li>`;
    }).join('')}</ol>${list.length > 12 ? '<button type="button" class="link-btn small" data-vmore>Ver mais</button>' : ''}`;
  }

  shell();
  await load();
  let rz; const onRz = () => { clearTimeout(rz); rz = setTimeout(() => { if (!box.isConnected) return removeEventListener('resize', onRz); if (S) { const el = box.querySelector('[data-chart]'); if (el) columns(el, S.series || [], S.gran); } }, 200); };
  addEventListener('resize', onRz);
}

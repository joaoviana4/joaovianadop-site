/* Contador de visitas de joaovianadop.com — sem cookies e sem guardar nada no browser de quem visita.
   Manda para a base de dados do PØRTAL Studio (Supabase "BlackCat", esquema studio, funções site_*):
   páginas vistas, tempo visível e scroll, vídeos do YouTube (play e % visto) e algumas ações (Show me more, contacto,
   mensagem enviada, Instagram, fotogramas, Surprise me). O IP nunca é guardado: o servidor só fica com uma impressão do dia
   que muda todos os dias. A chave abaixo é a chave pública (anon) do Studio, a mesma que está no próprio Studio.
   O browser de quem entra no Studio (e quem abre o site com ?sv=off) não conta: fica marcado com localStorage "jv-owner". */
(function () {
  'use strict';
  var API = 'https://cwdjpcebyhwcdwwwazev.supabase.co/rest/v1/rpc/';
  var KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN3ZGpwY2VieWh3Y2R3d3dhemV2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTEyOTY2OTAsImV4cCI6MjEwNjg3MjY5MH0.DFbKb-gldkWnOwSsZZGosMBHMkws7WJEcj_bZLEA7iY';
  if (window.__sv) return;
  var D = window.__sv = { log: [], off: '', yt: [] };
  var q = location.search;
  try {
    if (/[?&]sv=off\b/.test(q)) localStorage.setItem('jv-owner', '1');
    if (/[?&]sv=on\b/.test(q)) localStorage.removeItem('jv-owner');
    if (localStorage.getItem('jv-owner') === '1') D.off = 'owner';
  } catch (e) { /* sem acesso ao armazenamento: conta normalmente */ }
  var ua = navigator.userAgent || '';
  if (!D.off && (navigator.webdriver || /bot|crawl|spider|headless|lighthouse|preview/i.test(ua))) D.off = 'bot';
  if (!D.off && location.hostname !== 'joaovianadop.com') D.off = 'local';
  if (window.__svForce) D.off = '';   // testes

  // ---------- envio ----------
  function call(fn, p, keep) {
    D.log.push([fn, p]);
    if (D.off) return Promise.resolve(fn === 'site_hit' ? { visit: null, view: 'local-' + D.log.length } : null);
    var o = { method: 'POST', headers: { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json', 'Content-Profile': 'studio' }, body: JSON.stringify({ p: p }) };
    if (keep) o.keepalive = true;
    try {
      return fetch(API + fn, o).then(function (r) { return r.ok && fn === 'site_hit' ? r.json() : null; }).catch(function () { return null; });
    } catch (e) { return Promise.resolve(null); }
  }

  // ---------- quem é (sem identificar ninguém) ----------
  var mob = /Mobi|iPhone|iPod|Android.*Mobile/i.test(ua), coarse = window.matchMedia && matchMedia('(pointer:coarse)').matches;
  var smin = Math.min(screen.width || 0, screen.height || 0);
  var ipadOS = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1;
  var device = /iPad|Tablet/i.test(ua) || ipadOS || (/Android/i.test(ua) && !/Mobile/i.test(ua)) ? 'tablet' : mob || (coarse && smin && smin < 600) ? 'mobile' : 'desktop';
  var browser = /Instagram/.test(ua) ? 'Instagram' : /FBAN|FBAV|FB_IAB/.test(ua) ? 'Facebook' : /LinkedInApp/.test(ua) ? 'LinkedIn' : /musical_ly|BytedanceWebview|TikTok/i.test(ua) ? 'TikTok'
    : /Edg\//.test(ua) ? 'Edge' : /OPR\/|Opera/.test(ua) ? 'Opera' : /SamsungBrowser/.test(ua) ? 'Samsung' : /Firefox|FxiOS/.test(ua) ? 'Firefox'
    : /Chrome|CriOS|Chromium/.test(ua) ? 'Chrome' : /Safari/.test(ua) ? 'Safari' : 'Outro';
  var os = /iPhone|iPad|iPod/.test(ua) || ipadOS ? 'iOS' : /Android/.test(ua) ? 'Android' : /Windows/.test(ua) ? 'Windows' : /CrOS/.test(ua) ? 'ChromeOS' : /Mac OS X|Macintosh/.test(ua) ? 'macOS' : /Linux/.test(ua) ? 'Linux' : 'Outro';
  var param = function (k) { var m = q.match(new RegExp('[?&]' + k + '=([^&#]*)')); try { return m ? decodeURIComponent(m[1].replace(/\+/g, ' ')) : ''; } catch (e) { return ''; } };
  var ref = '';
  try { ref = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, '') : ''; } catch (e) { ref = ''; }
  if (ref === location.hostname.replace(/^www\./, '')) ref = '';   // veio de outra página do próprio site
  var SRC = [[/(^|\.)instagram\.com$/, 'Instagram'], [/(^|\.)(facebook\.com|fb\.com|fb\.me|messenger\.com)$/, 'Facebook'], [/(^|\.)google\./, 'Google'], [/(^|\.)bing\.com$/, 'Bing'],
    [/duckduckgo\./, 'DuckDuckGo'], [/(^|\.)(t\.co|x\.com|twitter\.com)$/, 'X'], [/(linkedin\.com|lnkd\.in)$/, 'LinkedIn'], [/(youtube\.com|youtu\.be)$/, 'YouTube'], [/vimeo\.com$/, 'Vimeo'],
    [/tiktok\.com$/, 'TikTok'], [/whatsapp\./, 'WhatsApp'], [/behance\.net$/, 'Behance'], [/(chatgpt\.com|openai\.com)$/, 'ChatGPT'], [/perplexity\.ai$/, 'Perplexity'], [/claude\.ai$/, 'Claude'],
    [/(mail\.google\.com|outlook\.|mail\.)/, 'Email'], [/(^|\.)supabase\.co$/, 'PØRTAL Studio']];
  var src = param('utm_source');
  if (src) src = src.charAt(0).toUpperCase() + src.slice(1);
  else if (ref) { for (var i = 0; i < SRC.length; i++) if (SRC[i][0].test(ref)) { src = SRC[i][1]; break; } if (!src) src = ref; }
  else if (/Instagram|FBAN|FBAV|LinkedInApp|musical_ly|BytedanceWebview/.test(ua)) src = browser;   // app sem origem: a própria app
  var base = { ref: ref || null, src: src || null, campaign: param('utm_campaign') || null, lang: navigator.language || null, device: device, browser: browser, os: os, sw: String(screen.width || 0) };
  try { base.tz = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) { /* sem fuso */ }

  // ---------- que página ----------
  var spa = /^\/(index\.html)?$/.test(location.pathname);   // o portfólio é uma página só, com rotas #/…
  function path() {
    if (!spa) return location.pathname.replace(/index\.html$/, '') || '/';
    var h = location.hash.replace(/^#\/?/, '').replace(/\/+$/, '');
    return ('/' + h).replace(/[^A-Za-z0-9/_.~-]/g, '-').slice(0, 200);
  }
  var NAMES = { '/': 'Início', '/about': 'Sobre e contacto', '/direction': 'Realização', '/work': 'Direção de fotografia', '/nazare/': 'Nazaré' };
  function title(p) {
    var t = document.querySelector('#project .p-title'), a = document.querySelector('#project .p-artist');
    if (/^\/(work|direction)\/./.test(p) && t) return (t.textContent.trim() + (a ? ' — ' + a.textContent.trim() : '')).slice(0, 120);
    return NAMES[p] || (document.title || '').split(/\s[—|-]\s/)[0].slice(0, 120) || null;
  }
  var slug = function () { var m = path().match(/^\/(?:work|direction)\/([^/]+)/); return m ? m[1] : ''; };

  // ---------- visita e páginas ----------
  var visit = null, cur = null, hitP = null;
  function vis() { return document.visibilityState === 'visible'; }
  function newView() {
    if (cur) endView(false);
    var p = path();
    cur = { path: p, ms: 0, t0: vis() ? Date.now() : 0, scroll: 0, sent: 0, id: null, next: 5 };
    var me = cur;
    hitP = new Promise(function (res) {
      setTimeout(function () {   // deixa a página desenhar-se (para ler o título do projeto)
        var b = { path: p, title: title(p) };
        if (visit) b.visit = visit; else for (var k in base) if (base[k] != null) b[k] = base[k];
        call('site_hit', b).then(function (r) {
          if (r && r.visit) visit = r.visit;
          me.id = r && r.view || null; res(me.id);
          if (me.id && me !== cur) ping(me, true);
        });
      }, 150);
    });
    measure();
  }
  function secs(v) { return Math.round((v.ms + (v.t0 ? Date.now() - v.t0 : 0)) / 1000); }
  function ping(v, keep) {
    if (!v || !v.id) return;
    if (v === cur) measure();
    var s = secs(v); if (s === v.sent && !keep) return;
    v.sent = s;
    call('site_ping', { view: v.id, dur: s, scroll: v.scroll }, keep);
  }
  function endView(keep) {
    var v = cur; if (!v) return;
    if (v.t0) { v.ms += Date.now() - v.t0; v.t0 = 0; }
    ytFlush(keep);
    YT = YT.filter(function (y) { return document.documentElement.contains(y.f); });
    if (v.id) ping(v, keep); else hitP && hitP.then(function () { ping(v, true); });
  }
  function measure() {
    if (!cur) return;
    var el = document.documentElement, h = Math.max(el.scrollHeight, document.body ? document.body.scrollHeight : 0);
    var pc = h > innerHeight ? Math.round(Math.min(1, (scrollY + innerHeight) / h) * 100) : 100;
    if (pc > cur.scroll) cur.scroll = pc;
  }
  addEventListener('scroll', function () { measure(); }, { passive: true });
  // tempo: só conta com a página à vista; avisa aos 5, 15, 30 e 60 segundos e depois a cada minuto (até 30 minutos)
  setInterval(function () {
    if (!cur || !cur.t0 || !cur.id) return;
    var s = secs(cur);
    if (s >= cur.next && s <= 1800) { cur.next = s < 15 ? 15 : s < 30 ? 30 : s < 60 ? 60 : s + 60; ping(cur); }
  }, 2500);
  document.addEventListener('visibilitychange', function () {
    if (!started) { if (vis()) start(); return; }
    if (!cur) return;
    if (vis()) { if (!cur.t0) cur.t0 = Date.now(); }
    else { if (cur.t0) { cur.ms += Date.now() - cur.t0; cur.t0 = 0; } ytFlush(true); ping(cur, true); }
  });
  addEventListener('pagehide', function () { endView(true); });
  if (spa) addEventListener('hashchange', function () { if (cur && path() !== cur.path) newView(); });

  // ---------- ações ----------
  function ev(kind, target, val) {
    var send = function () { if (visit || D.off) call('site_event', { visit: visit, view: cur && cur.id, kind: kind, target: target || '', val: val == null ? null : String(Math.round(val)) }); };
    if (visit || D.off) send(); else if (hitP) hitP.then(send);
  }
  D.ev = ev;
  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target : null; if (!t) return;
    var x;
    if (t.closest('button[data-yt]')) ev('play', slug());
    else if ((x = t.closest('.more-btn[data-more]'))) { if (!document.getElementById('deep')) ev('contact', slug()); else if (x.getAttribute('aria-expanded') !== 'true') ev('more', slug()); }
    else if (t.closest('[data-contact]')) ev('contact', slug());
    else if (t.closest('#surprise')) ev('surprise', '');
    else if (t.closest('#project .reel-row img, #project .stills img')) ev('still', slug());
    else if ((x = t.closest('a[href]'))) {
      var href = x.getAttribute('href') || '';
      if (/instagram\.com/i.test(href)) ev('instagram', '');
      else if (/^mailto:/i.test(href)) ev('contact', 'email');
      else if (/^https?:/i.test(href)) { try { var hst = new URL(href).hostname.replace(/^www\./, ''); if (hst !== location.hostname.replace(/^www\./, '')) ev('out', hst); } catch (er) { /* link estranho */ } }
    }
  }, true);
  // mensagem do formulário de contacto enviada (só o facto, nunca o conteúdo)
  function watchForm() {
    var m = document.getElementById('cform-msg'); if (!m || !window.MutationObserver) return;
    new MutationObserver(function () { if (/\bok\b/.test(m.className)) ev('sent', slug()); }).observe(m, { attributes: true, attributeFilter: ['class'] });
  }

  // ---------- vídeos do YouTube (iframe com enablejsapi=1): quanto foi mesmo visto ----------
  var YT = [];
  function ytAttach(f) {
    if (f.__sv) return; f.__sv = 1;
    var m = (f.getAttribute('src') || '').match(/\/embed\/([\w-]{6,})/);
    var y = { f: f, id: m ? m[1] : '', slug: slug(), dur: 0, last: null, seen: 0, sentPct: 0, ok: false, n: 0 };
    YT.push(y); D.yt.push(y);
    var hello = function () {
      if (y.ok || y.n++ > 40 || !f.contentWindow) return;
      try { f.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: y.id || 'sv', channel: 'widget' }), '*'); } catch (e) { /* ainda a abrir */ }
      setTimeout(hello, 500);
    };
    f.addEventListener('load', function () { y.n = 0; hello(); });
    hello();
  }
  function ytPct(y) { return y.dur > 0 ? Math.min(100, Math.round(y.seen / y.dur * 100)) : 0; }
  function ytFlush() {
    YT.forEach(function (y) { var p = ytPct(y); if (p > y.sentPct) { y.sentPct = p; ev('watch', y.slug, p); } });
  }
  addEventListener('message', function (e) {
    if (!/^https:\/\/www\.youtube(-nocookie)?\.com$/.test(e.origin)) return;
    var y = null; for (var i = 0; i < YT.length; i++) if (YT[i].f.contentWindow === e.source) y = YT[i];
    if (!y) return;
    var d; try { d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch (er) { return; }
    if (!d || !d.info) return;
    y.ok = true;
    var info = d.info;
    if (info.duration > 0) y.dur = info.duration;
    if (typeof info.currentTime === 'number') {
      var dt = y.last == null ? 0 : info.currentTime - y.last;
      if (dt > 0 && dt < 3 && info.playerState !== 2) y.seen += dt;   // só tempo a andar (saltos não contam)
      y.last = info.currentTime;
    }
    var p = ytPct(y);
    if (p >= y.sentPct + 10 || (p >= 90 && y.sentPct < 90) || (p === 100 && y.sentPct < 100)) { y.sentPct = p; ev('watch', y.slug, p); }
  });
  function scanFrames(root) {
    (root.querySelectorAll ? root.querySelectorAll('iframe[src*="youtube"]') : []).forEach(ytAttach);
    if (root.tagName === 'IFRAME' && /youtube/.test(root.src)) ytAttach(root);
  }

  // ---------- arranque (só quando a página está mesmo à vista) ----------
  var started = false;
  function start() {
    if (started) return; started = true;
    newView(); watchForm(); scanFrames(document);
    if (window.MutationObserver) new MutationObserver(function (ms) { ms.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.nodeType === 1) scanFrames(n); }); }); }).observe(document.body, { childList: true, subtree: true });
  }
  function boot() { if (vis()) start(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

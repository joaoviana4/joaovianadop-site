import './style.css';
import { sb, state, esc, $, loadProfile, toast, LOGO, initials, avImg } from './lib.js';
import { renderAuth } from './auth.js';

// Página de autorização do conector do Claude (OAuth 2.1 do Supabase Auth).
// O Claude manda a pessoa para aqui com ?authorization_id=…; ela entra com a conta do Studio e diz se deixa.
const app = $('#app');
const authId = new URLSearchParams(location.search).get('authorization_id');
const CAN = ['Ver os projetos onde estás, as equipas, os boards e as tarefas', 'Criar tarefas (também nas Tarefas por tema do Brainstorm) e mudá-las', 'Acrescentar cartões aos boards (títulos, notas, listas e links)'];
const CANT = ['Apagar o que quer que seja', 'Entrar em projetos onde não estás', 'Ver ou mudar orçamentos, a tua conta ou a palavra-passe'];

function frame(inner) { app.innerHTML = `<main class="oa-wrap"><div class="oa-card">${LOGO('')}${inner}</div></main>`; }

async function boot() {
  if (!authId) return frame('<h1 class="h2">Falta o pedido</h1><p class="muted">Esta página abre-se a partir do Claude, quando ligas o conector do PØRTAL Studio.</p>');
  await loadProfile();
  if (!state.user || !state.profile) { document.body.classList.add('is-auth'); renderAuth(app, { onDone: boot }).show('login'); return; }
  document.body.classList.remove('is-auth');
  frame('<p class="muted">A carregar o pedido…</p>');
  const { data, error } = await sb.auth.oauth.getAuthorizationDetails(authId);
  if (error) return frame(`<h1 class="h2">Não foi possível continuar</h1><p class="muted">${esc(error.message)}</p><p class="muted small">O pedido pode ter expirado: volta ao Claude e tenta ligar outra vez.</p>`);
  if (!('authorization_id' in data)) { location.href = data.redirect_url; return; }
  const p = state.profile; const cname = data.client?.name || 'Uma aplicação';
  frame(`<h1 class="h2">Ligar ${esc(cname)} ao PØRTAL Studio?</h1>
    <div class="oa-who"><span class="avatar" style="--c:${esc(p.color)}${avImg(p)}">${esc(initials(p.display_name))}</span><div><b>${esc(p.display_name)}</b><div class="muted small">${esc(p.email || data.user?.email || '')}</div></div><button type="button" class="link-btn small" data-other>Não és tu?</button></div>
    <p>O ${esc(cname)} vai trabalhar com <b>a tua conta</b> e só onde ela tem acesso. Vai poder:</p>
    <ul class="oa-list ok">${CAN.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
    <p class="muted small">Não vai poder:</p>
    <ul class="oa-list no">${CANT.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
    ${data.redirect_uri ? `<p class="muted small">Depois volta para: ${esc(new URL(data.redirect_uri).host)}</p>` : ''}
    <div class="row end wrap-gap"><button type="button" class="btn ghost" data-deny>Recusar</button><button type="button" class="btn primary" data-ok>Permitir</button></div>
    <p class="muted small">Podes desligar quando quiseres, nas definições de conectores do Claude.</p>`);
  const busy = (b) => app.querySelectorAll('[data-ok],[data-deny]').forEach((x) => (x.disabled = b));
  app.querySelector('[data-ok]').onclick = async () => { busy(true); const { data: r, error: e } = await sb.auth.oauth.approveAuthorization(authId, { skipBrowserRedirect: true }); if (e) { busy(false); return toast(e.message); } location.href = r.redirect_url; };
  app.querySelector('[data-deny]').onclick = async () => { busy(true); const { data: r, error: e } = await sb.auth.oauth.denyAuthorization(authId, { skipBrowserRedirect: true }); if (e) { busy(false); return toast(e.message); } location.href = r.redirect_url; };
  app.querySelector('[data-other]').onclick = async () => { await sb.auth.signOut(); boot(); };
}
boot();

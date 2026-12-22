// Guia do Claude no Studio: ligar a conta em três passos e pedidos prontos a copiar, com o nome do projeto aberto.
import { NIVEIS } from './niveis.js';
import { esc, modal, toast, ICON, state, SUPABASE_URL } from './lib.js';

const NAME = 'PØRTAL Studio';
export const connectorUrl = `${SUPABASE_URL}/functions/v1/studio-mcp`;
export const installLink = `https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=${encodeURIComponent(NAME)}&connectorUrl=${encodeURIComponent(connectorUrl)}`;
const asks = (p, nv) => [
  ['Saber em que ponto está', [`O que falta fazer no projeto ${p}?`, `Que tarefas do projeto ${p} têm prazo esta semana?`]],
  ['Pôr ideias e tarefas no sítio', [`Põe estas ideias num board do projeto ${p}: `, `Transforma estas notas da reunião em tarefas do projeto ${p}: `]],
  ['Fazer a maquete de um décor', [`Faz a maquete deste décor no projeto ${p}. Junto as fotos; a porta mede 80 cm de largura. ${nv.pede}`]],
  ['Dar forma aos móveis e adereços', [`Na maquete do projeto ${p}, faz com que o candeeiro e a mesa de cabeceira pareçam mesmo o que são. Junto fotos.`]],
];
async function copy(t, b) { try { await navigator.clipboard.writeText(t); const o = b.innerHTML; b.classList.add('ok'); b.innerHTML = `${ICON.check || ''}Copiado`; setTimeout(() => { b.classList.remove('ok'); b.innerHTML = o; }, 1600); } catch { toast('O browser não deixou copiar. Seleciona o texto.'); } }

export function claudeGuide() {
  const p = state.ctx?.project?.name || '(nome do projeto)'; let nv = NIVEIS[1]; const list = asks(p, nv); const all = list.flatMap((x) => x[1]); let n = 0;
  const m = modal(`<h2>Usar o Claude no Studio</h2><p class="cg-in">Falas normalmente com o Claude e ele trabalha nos teus projetos: vê o que falta, cria tarefas, arruma ideias nos boards e faz maquetes e adereços a partir de fotos.</p>
    <ol class="cg-st"><li><div><b>Liga o Studio ao Claude</b><span>Precisas de uma conta no Claude; a grátis chega (deixa ter um conector destes). Abre o botão e confirma.</span><a class="btn primary" href="${esc(installLink)}" target="_blank" rel="noopener">Ligar ao Claude</a>
        <details class="lm-more"><summary>O botão não funcionou?</summary><p class="small muted">No Claude, abre os conectores, escolhe juntar um conector personalizado e cola isto:</p><p class="cg-u"><b>Nome</b> ${NAME}</p><p class="cg-u"><b>Endereço</b> <code>${esc(connectorUrl)}</code></p><button type="button" class="btn ghost sm" data-url>${ICON.copy}Copiar endereço</button><p class="small muted">Se a tua conta do Claude é de uma equipa, quem junta o conector é o responsável dela.</p></details></div></li>
      <li><div><b>Entra com a tua conta do Studio</b><span>O Claude mostra uma janela do Studio. Entra e carrega em Permitir.</span></div></li>
      <li><div><b>Pede o que precisas</b><span>Abre uma conversa nova e diz o nome do projeto. Copia um destes para começar:</span></div></li></ol>
    ${list.map(([t, q], li) => `<h3 class="cg-h">${t}</h3>${li === 2 ? `<div class="seg cg-nv" role="group" aria-label="Nível de detalhe">${NIVEIS.map((v) => `<button type="button" data-nv="${v.id}" aria-pressed="${v === nv}" class="${v === nv ? 'on' : ''}">${v.l}</button>`).join('')}</div><p class="small muted" data-nvt></p>` : ''}${q.map((x) => `<div class="cg-q"><span>${esc(x.trim())}</span><button type="button" class="btn ghost sm" data-cp="${n++}" aria-label="Copiar este pedido">${ICON.copy}Copiar</button></div>`).join('')}`).join('')}
    <div class="cg-ok"><p><b>O Claude só vê os projetos onde estás.</b> Não apaga nada, não mexe em orçamentos nem na tua conta. Confirma sempre o que ele criou, porque também se engana.</p><p>Os atores em 3D, os scans e os mapas de luz fazem-se aqui, no Studio.</p></div>
    <div class="row end"><button type="button" class="btn ghost" data-close>Fechar</button></div>`, { wide: true });
  m.el.querySelectorAll('[data-cp]').forEach((b) => { b.onclick = () => copy(all[+b.dataset.cp], b); }); const pinta = () => { m.el.querySelector('[data-nvt]').textContent = `Faz ${nv.faz}. Demora ${nv.tempo}, por alto, e gasta um uso ${nv.uso} da tua conta do Claude.`; m.el.querySelectorAll('[data-nv]').forEach((b) => { const on = b.dataset.nv === nv.id; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); const i = asks(p, nv).slice(0, 2).flatMap((x) => x[1]).length; all[i] = asks(p, nv)[2][1][0]; m.el.querySelector(`[data-cp="${i}"]`).previousElementSibling.textContent = all[i]; };
  m.el.querySelectorAll('[data-nv]').forEach((b) => { b.onclick = () => { nv = NIVEIS.find((v) => v.id === b.dataset.nv); pinta(); }; }); pinta(); m.el.querySelector('[data-url]').onclick = (e) => copy(connectorUrl, e.currentTarget); return m;
}

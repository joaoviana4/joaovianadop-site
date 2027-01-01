// Morte no Décor em vários ecrãs: o iPad é o tabuleiro, cada telemóvel tem as suas cartas e o seu caderno.
// As regras estão em jogo/crime/motor.js. Aqui decide-se quem pode fazer o quê e o que cada ecrã pode ver.
import * as M from '../../../jogo/crime/motor.js';
export class Erro extends Error {}
const falha = (m) => { throw new Erro(m); };
export const simples = (t) => String(t ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase();
const primeiro = (t) => simples(t).split(/\s+/)[0];
const GENERICO = [['Realizadora', '#e2872b', 'oculos'], ['Produtora', '#cf3a77', 'laco'], ['Atriz principal', '#5b4bb5', 'coroa'], ['Assistente de imagem', '#2f8f83', 'bone'], ['Perchista', '#e0b02e', 'auscultadores'], ['Diretor de fotografia', '#2f6fb5', 'boina'], ['Claquetista', '#b3262e', 'bigode']].map(([nome, cor, adereco]) => ({ nome, cor, adereco }));
const MODOS = ['shots', 'golos', 'agua'];

// Os nomes dos amigos só aparecem quando há na sala pelo menos dois deles.
export function elencoPara(nomes, real) { const meus = new Set(nomes.map(primeiro)); return new Set(real.map((x) => primeiro(x.nome)).filter((n) => meus.has(n))).size >= 2 ? real : null; }
function acertar(s, real) {
  s.elenco = elencoPara(s.gente.map((g) => g.nome), real) || GENERICO;
  const uso = new Set(s.gente.filter((g) => g.esc).map((g) => g.p)), livre = (f) => { const k = s.elenco.findIndex((x, i) => !uso.has(i) && f(x)); if (k >= 0) uso.add(k); return k; };
  const resto = s.gente.filter((g) => !g.esc).filter((g) => (g.p = livre((x) => primeiro(x.nome) === primeiro(g.nome))) < 0);
  resto.forEach((g) => { g.p = livre(() => true); });
}
export const nova = (tab) => ({ tab: [tab], modo: 'shots', pistas: 0, gente: [], elenco: GENERICO, E: null });
export function entrar(s, nome, tok, real) {
  nome = String(nome || '').replace(/\s+/g, ' ').trim().slice(0, 14); if (!nome) falha('Escreve o teu nome.');
  const ja = s.gente.find((g) => simples(g.nome) === simples(nome)); if (ja) return ja.tok; // mesmo nome = volta ao seu lugar
  if (s.E) falha('O jogo já começou. Entra com o mesmo nome que usaste.');
  if (s.gente.length >= 7) falha('A sala está cheia.');
  s.gente.push({ nome: nome[0].toUpperCase() + nome.slice(1), tok, p: 0, esc: false }); acertar(s, real); return tok;
}
export function abrirTabuleiro(s, tok) { s.tab.push(tok); s.tab = s.tab.slice(-4); }
const comecar = (s) => { s.E = M.novo(s.elenco, s.gente.map((g) => ({ nome: g.nome, p: g.p })), s.modo, s.pistas); };

export function agir(s, tok, a, real) {
  const tab = s.tab.includes(tok), eu = s.gente.findIndex((g) => g.tok === tok), e = s.E, i = Number(a.i);
  if (!tab && eu < 0) falha('Já não estás nesta sala.');
  if (!e) {
    if (a.acao === 'opcoes' && tab) { if (MODOS.includes(a.modo)) s.modo = a.modo; if ([0, 4].includes(a.pistas)) s.pistas = a.pistas; }
    if (a.acao === 'comecar' && tab) { if (s.gente.length < 2) falha('São precisas pelo menos duas pessoas.'); comecar(s); }
    if (a.acao === 'personagem' && eu >= 0) { if (!s.elenco[i]) return; if (s.gente.some((g, k) => k !== eu && g.esc && g.p === i)) falha('Essa personagem já foi escolhida.'); s.gente[eu].p = i; s.gente[eu].esc = true; acertar(s, real); }
    const fora = a.acao === 'tirar' && tab ? i : a.acao === 'sair' ? eu : -1;
    if (s.gente[fora]) { s.gente.splice(fora, 1); acertar(s, real); }
    return;
  }
  if (a.acao === 'nota') { // riscos à mão no caderno; os automáticos (maiúsculas) não se mexem
    if (eu < 0 || !/^[pas]\d$/.test(a.c)) return; const n = e.jog[eu].notas[a.c]; if (!n) return;
    const q = a.q === 'x' ? 'x' : Number(a.q); if (q !== 'x' && !e.jog[q]) return; if (['S', 'N'].includes(n[q]) || !['', 'n', 't', 's'].includes(a.v)) return; n[q] = a.v; return;
  }
  if (a.acao === 'lobby' && tab) { s.E = null; acertar(s, real); return; }
  if (a.turno !== e.turno || a.fase !== e.fase) return; // toque atrasado: o jogo já avançou
  const vez = tab || eu === e.vez, su = e.susp;
  switch (a.acao) {
    case 'lancar': if (tab) M.lancar(e); break;
    case 'mover': if (tab) M.mover(e, String(a.k)); break;
    case 'parado': if (tab) M.ficarParado(e); break;
    case 'passagem': if (tab) M.passagem(e); break;
    case 'ficar': if (tab) M.ficar(e); break;
    case 'boleia': if (tab) M.boleia(e, i); break;
    case 'carta': if (tab) M.fecharCarta(e, !!a.cumpriu); break;
    case 'dar': if (tab) M.dar(e, i); break;
    case 'bufo': if (tab) M.bufo(e, i); break;
    case 'ninguem': if (tab) M.ninguem(e); break;
    case 'suspeitar': if (vez) M.suspeitar(e, Number(a.p), Number(a.a)); break;
    case 'acusar': if (vez) M.acusar(e, Number(a.p), Number(a.a), Number(a.s)); break;
    case 'terminar': if (vez) M.terminar(e); break;
    case 'mostrar': if (su && eu === su.mostra) M.mostrar(e, a.c); break;
    case 'visto': if (eu === e.vez) M.visto(e); break;
    case 'auto': // um telemóvel ficou sem bateria: o tabuleiro desbloqueia o jogo sem revelar nada
      if (tab && e.fase === 'mostrar') { const c = M.podeMostrar(e); M.mostrar(e, c[Math.floor(Math.random() * c.length)]); } else if (tab && e.fase === 'ver') M.visto(e); break;
    case 'outro': if (tab && e.fase === 'fim') comecar(s); break;
  }
}
// O tabuleiro nunca recebe mãos, cadernos nem a solução. Cada telemóvel só recebe o que é seu.
export function vista(s, tok) {
  const tab = s.tab.includes(tok), eu = s.gente.findIndex((g) => g.tok === tok), e = s.E;
  if (!tab && eu < 0) falha('Já não estás nesta sala.');
  if (!e) return { fase: 'espera', tab, eu, modo: s.modo, pistas: s.pistas, elenco: s.elenco, gente: s.gente.map((g) => ({ nome: g.nome, p: g.p, esc: g.esc })) };
  const v = { tab, eu, n: e.jog.length };
  for (const k of ['elenco', 'modo', 'vez', 'fase', 'dados', 'turno', 'carta', 'dar', 'log', 'fim', 'pos', 'armas', 'bonus', 'mesa']) v[k] = e[k];
  v.jog = e.jog.map((j, i) => ({ nome: j.nome, p: j.p, fora: j.fora, veio: j.veio, golos: j.golos, ...(i === eu ? { mao: j.mao, notas: j.notas } : {}) }));
  v.susp = e.susp && { ...e.susp, carta: e.fase === 'ver' && (eu === e.vez || (eu === e.susp.mostra && !e.susp.bufo)) ? e.susp.carta : null };
  if (e.fase === 'fim') v.sol = e.sol;
  return v;
}

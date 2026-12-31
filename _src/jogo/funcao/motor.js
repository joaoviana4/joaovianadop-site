// Regras do jogo "Pouca Vergonha". Sem base de dados nem rede: recebe o estado, devolve o estado.
export const MAO = 7, MIN = 3, MAX = 10;
export class Erro extends Error {}
const falha = (m) => { throw new Erro(m); };
const baralhar = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const simples = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase();
export const escolhas = (t) => Math.max(1, (t.match(/____/g) || []).length);
const limparNome = (n) => { n = String(n || '').replace(/\s+/g, ' ').trim().slice(0, 16); return n || falha('Escreve o teu nome.'); };

export function nova(nome, token, meta) {
  return { fase: 'espera', ronda: 0, meta: [0, 5, 7, 10].includes(meta) ? meta : 7, juri: null, jogadores: [{ id: 'j1', nome: limparNome(nome), token, pontos: 0, mao: [], jogada: [] }], prox: 2, monte: [], fora: [], montePerg: [], foraPerg: [], perg: null, mesa: [], vencedor: null, textos: {} };
}
export function entrar(e, nome, token) {
  nome = limparNome(nome);
  const ja = e.jogadores.find((j) => simples(j.nome) === simples(nome));
  if (ja) return ja.token; // mesmo nome = volta ao seu lugar (ex.: trocou de browser)
  if (e.jogadores.length >= MAX) falha('A sala está cheia.');
  const j = { id: 'j' + e.prox++, nome, token, pontos: 0, mao: [], jogada: [] };
  e.jogadores.push(j);
  if (e.fase !== 'espera') encher(e, j);
  return token;
}
function tirar(e, monte, fora) { if (!e[monte].length) { e[monte] = baralhar(e[fora]); e[fora] = []; } return e[monte].shift(); }
function encher(e, j) { while (j.mao.length < MAO) { const c = tirar(e, 'monte', 'fora'); if (c === undefined) break; j.mao.push(c); } }
const pos = (e, id) => e.jogadores.findIndex((j) => j.id === id);
const outros = (e) => e.jogadores.filter((j) => j.id !== e.juri);
const precisa = (e) => escolhas(e.textos[e.perg]);
const quem = (e, t) => e.jogadores.find((j) => j.token === t) || falha('Já não estás nesta sala.');
const duracao = (e) => (40 + 20 * precisa(e)) * 1000; // 60, 80 ou 100 segundos
function limparRonda(e) { e.fase = 'jogar'; e.mesa = []; e.vencedor = null; e.fim = Date.now() + duracao(e); e.jogadores.forEach((j) => { j.jogada = []; j.auto = false; j.ate = 0; encher(e, j); }); }
// Acabou o tempo: quem não escolheu joga à sorte, para ninguém ficar de fora. Pode trocar até o júri fechar.
const atrasados = (e) => outros(e).filter((j) => j.jogada.length < precisa(e) && !(j.ate > Date.now()));
export const esgotou = (e) => e.fase === 'jogar' && (!e.fim || (Date.now() >= e.fim && atrasados(e).length > 0));
export function tempo(e) {
  if (!esgotou(e)) return;
  if (!e.fim) { e.fim = Date.now() + duracao(e); return; }
  for (const j of atrasados(e)) { j.jogada = [...j.jogada, ...baralhar(j.mao.filter((c) => !j.jogada.includes(c)))].slice(0, precisa(e)); j.auto = true; }
}

// cartas: [{id, tipo:'p'|'r', texto, grupo}]
export function comecar(e, t, cartas) {
  quem(e, t);
  if (!['espera', 'fim'].includes(e.fase)) return;
  if (e.jogadores.length < MIN) falha(`São precisas pelo menos ${MIN} pessoas.`);
  e.textos = Object.fromEntries(cartas.map((c) => [c.id, c.texto]));
  e.monte = baralhar(cartas.filter((c) => c.tipo === 'r').map((c) => c.id));
  e.montePerg = baralhar(cartas.filter((c) => c.tipo === 'p').map((c) => c.id));
  e.fora = []; e.foraPerg = []; e.ronda = 1;
  e.jogadores.forEach((j) => { j.mao = []; j.pontos = 0; });
  e.juri = e.jogadores[Math.floor(Math.random() * e.jogadores.length)].id;
  e.perg = tirar(e, 'montePerg', 'foraPerg');
  limparRonda(e);
}
export function agir(e, t, a) {
  const eu = quem(e, t), souJuri = eu.id === e.juri;
  const velha = () => a.ronda !== e.ronda;
  switch (a.acao) {
    case 'por': { // as cartas escolhidas, pela ordem; pode mudar até o júri fechar
      if (e.fase !== 'jogar' || velha()) falha('A ronda já fechou.');
      if (souJuri) falha('Nesta ronda és o júri.');
      const c = Array.isArray(a.cartas) ? a.cartas : [];
      if (c.length > precisa(e) || new Set(c).size !== c.length || c.some((x) => !eu.mao.includes(x))) falha('Essa jogada não dá.');
      eu.jogada = c; eu.auto = false; eu.ate = c.length < precisa(e) ? Date.now() + 15000 : 0; break;
    }
    case 'fechar': {
      if (e.fase !== 'jogar' || velha()) return;
      if (!souJuri) falha('Só o júri fecha a ronda.');
      const prontos = outros(e).filter((j) => j.jogada.length === precisa(e));
      if (prontos.length < outros(e).length) falha('Ainda falta gente jogar.');
      e.mesa = baralhar(prontos).map((j) => ({ dono: j.id, cartas: j.jogada, aberta: false }));
      e.fase = 'julgar'; break;
    }
    case 'abrir':
      if (e.fase !== 'julgar' || velha()) return;
      if (!souJuri) falha('Só o júri vira as cartas.');
      if (e.mesa[a.i]) e.mesa[a.i].aberta = true; break;
    case 'escolher': {
      if (e.fase !== 'julgar' || velha()) return;
      if (!souJuri) falha('Só o júri escolhe.');
      const m = e.mesa[a.i]; if (!m || e.mesa.some((x) => !x.aberta)) falha('Vira primeiro as cartas todas.');
      e.vencedor = a.i;
      const g = e.jogadores.find((j) => j.id === m.dono); if (g) g.pontos++;
      e.fase = g && e.meta && g.pontos >= e.meta ? 'fim' : 'resultado'; break;
    }
    case 'seguinte': {
      if (e.fase !== 'resultado' || velha()) return;
      e.jogadores.forEach((j) => { e.fora.push(...j.jogada); j.mao = j.mao.filter((c) => !j.jogada.includes(c)); });
      e.foraPerg.push(e.perg); e.perg = tirar(e, 'montePerg', 'foraPerg');
      e.juri = e.jogadores[(pos(e, e.juri) + 1) % e.jogadores.length].id;
      e.ronda++; limparRonda(e); break;
    }
    case 'passar': // o júri desapareceu, ou a pergunta não presta
      if (!['jogar', 'julgar'].includes(e.fase) || velha()) return;
      e.juri = e.jogadores[(pos(e, e.juri) + 1) % e.jogadores.length].id; e.ronda++; limparRonda(e); break;
    case 'trocar':
      if (e.fase !== 'jogar' || velha()) return;
      if (!souJuri) falha('Só o júri troca a pergunta.');
      e.foraPerg.push(e.perg); e.perg = tirar(e, 'montePerg', 'foraPerg'); e.ronda++; limparRonda(e); break;
    case 'tirar': {
      const j = e.jogadores.find((x) => x.id === a.id); if (!j) return;
      const i = pos(e, j.id), eraJuri = j.id === e.juri, aMeio = ['jogar', 'julgar'].includes(e.fase);
      e.fora.push(...j.mao); e.jogadores.splice(i, 1);
      if (!e.jogadores.length) return;
      if (e.fase !== 'espera' && e.jogadores.length < MIN) { e.fase = 'espera'; e.juri = null; e.mesa = []; return; }
      // no resultado, recua um lugar para o "seguinte" acertar em quem vinha a seguir
      if (eraJuri) e.juri = e.jogadores[(aMeio ? i : i - 1 + e.jogadores.length) % e.jogadores.length].id;
      if (aMeio && (eraJuri || e.fase === 'julgar')) { e.ronda++; limparRonda(e); }
      break;
    }
    default: falha('Não percebi o pedido.');
  }
}
// O que cada pessoa pode ver: nunca as mãos dos outros nem de quem é cada jogada antes da escolha.
export function vista(e, t) {
  const eu = quem(e, t), acabou = ['resultado', 'fim'].includes(e.fase), tx = (id) => ({ id, t: e.textos[id] });
  const n = e.perg ? precisa(e) : 0;
  return {
    resta: e.fase === 'jogar' && e.fim ? Math.max(0, e.fim - Date.now()) : null, auto: !!eu.auto,
    fase: e.fase, ronda: e.ronda, meta: e.meta, juri: e.juri, eu: eu.id, n,
    pergunta: e.perg ? e.textos[e.perg] : null,
    jogadores: e.jogadores.map((j) => ({ id: j.id, nome: j.nome, pontos: j.pontos, pronto: e.fase === 'jogar' && j.id !== e.juri && j.jogada.length === n })),
    mao: eu.mao.map(tx), jogada: eu.jogada,
    mesa: e.mesa.map((m) => ({ aberta: m.aberta, cartas: m.aberta ? m.cartas.map((c) => e.textos[c]) : null, minha: m.dono === eu.id, dono: acabou ? m.dono : null })),
    vencedor: e.vencedor,
  };
}

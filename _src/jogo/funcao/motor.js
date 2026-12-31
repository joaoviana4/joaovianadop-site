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
  if (!['espera', 'pergunta'].includes(e.fase)) encher(e, j);
  return token;
}
function tirar(e, monte, fora) { if (!e[monte].length) { e[monte] = baralhar(e[fora]); e[fora] = []; } return e[monte].shift(); }
function encher(e, j) { while (j.mao.length < MAO) { const c = tirar(e, 'monte', 'fora'); if (c === undefined) break; j.mao.push(c); } }
const pos = (e, id) => e.jogadores.findIndex((j) => j.id === id);
const outros = (e) => e.jogadores.filter((j) => j.id !== e.juri);
const precisa = (e) => escolhas(e.textos[e.perg]);
const quem = (e, t) => e.jogadores.find((j) => j.token === t) || falha('Já não estás nesta sala.');
const duracao = (e) => (40 + 20 * precisa(e)) * 1000; // 60, 80 ou 100 segundos
// Cada resposta tem uma classe (p pessoa, c coisa, a ação, s sítio, f frase); cada buraco da pergunta diz as que aceita.
const serve = (e, id, cl) => !e.tipos || [...(e.tipos[id] || 'c')].some((l) => cl.includes(l));
export const pede = (e) => { const p = (e.tipos?.[e.perg] || '').split('/'); return Array.from({ length: precisa(e) }, (_, i) => p[i] || p[0] || 'pcasf'); };
function puxar(e, cl) {
  let i = e.monte.findIndex((c) => serve(e, c, cl));
  if (i < 0 && e.fora.some((c) => serve(e, c, cl))) { e.monte.push(...baralhar(e.fora)); e.fora = []; i = e.monte.findIndex((c) => serve(e, c, cl)); }
  return i < 0 ? undefined : e.monte.splice(i, 1)[0];
}
// Dá cartas até sete, garantindo pelo menos duas para cada tipo de buraco (e quatro que sirvam ao todo).
function darCartas(e, j) {
  const cls = pede(e), quer = [...new Set(cls)].map((cl) => [cl, cls.filter((x) => x === cl).length + 1]);
  const tem = (cl) => j.mao.filter((c) => serve(e, c, cl)).length, falta = () => quer.find(([cl, n]) => tem(cl) < n)?.[0], inutil = (c) => !cls.some((cl) => serve(e, c, cl));
  while (j.mao.length < MAO) { const cl = falta(), c = (cl && puxar(e, cl)) ?? tirar(e, 'monte', 'fora'); if (c === undefined) break; j.mao.push(c); }
  for (let k = 0; k < MAO; k++) {
    const cl = falta() || (j.mao.filter((c) => !inutil(c)).length < 4 && cls[Math.floor(Math.random() * cls.length)]); if (!cl) break;
    let i = j.mao.findIndex(inutil); if (i < 0) i = j.mao.findIndex((c) => !serve(e, c, cl) && quer.every(([q, n]) => !serve(e, c, q) || tem(q) > n));
    if (i < 0) break; const nova = puxar(e, cl); if (nova === undefined) break;
    e.fora.push(j.mao[i]); j.mao[i] = nova;
  }
}
// Cada ronda começa com o júri a escolher uma de três perguntas; duas delas têm sempre dois ou três buracos.
function limparRonda(e) {
  if (e.perg != null) e.foraPerg.push(e.perg); e.perg = null;
  const tira = (f) => { for (const m of ['montePerg', 'foraPerg']) { const i = e[m].findIndex(f); if (i >= 0) return e[m].splice(i, 1)[0]; } };
  const multi = (id) => escolhas(e.textos[id]) > 1;
  e.opcoes = baralhar([tira(multi) ?? tira(() => true), tira(multi) ?? tira(() => true), tira(() => true)].filter((x) => x !== undefined));
  e.fase = 'pergunta'; e.mesa = []; e.vencedor = null; e.fim = Date.now() + 40000;
  e.jogadores.forEach((j) => { j.jogada = []; j.auto = false; j.ate = 0; j.reciclou = false; });
}
function porPergunta(e, id) {
  e.foraPerg.push(...e.opcoes.filter((x) => x !== id)); e.opcoes = []; e.perg = id; e.fase = 'jogar';
  e.jogadores.forEach((j) => darCartas(e, j)); e.fim = Date.now() + duracao(e);
}
export function perguntaAuto(e) { if (e.fase === 'pergunta') porPergunta(e, e.opcoes[Math.floor(Math.random() * e.opcoes.length)]); }
// Acabou o tempo: quem não escolheu joga à sorte, para ninguém ficar de fora. Pode trocar até o júri fechar.
const atrasados = (e) => outros(e).filter((j) => j.jogada.length < precisa(e) && !(j.ate > Date.now()));
export const esgotou = (e) => (e.fase === 'pergunta' && Date.now() >= e.fim) || e.fase === 'jogar' && (!e.fim || (Date.now() >= e.fim && atrasados(e).length > 0));
export function tempo(e) {
  if (!esgotou(e)) return;
  if (e.fase === 'pergunta') return perguntaAuto(e);
  if (!e.fim) { e.fim = Date.now() + duracao(e); return; }
  for (const j of atrasados(e)) { j.jogada = [...j.jogada, ...baralhar(j.mao.filter((c) => !j.jogada.includes(c)))].slice(0, precisa(e)); j.auto = true; }
}

// cartas: [{id, tipo:'p'|'r', texto, grupo, classe}]
export function comecar(e, t, cartas) {
  quem(e, t);
  if (!['espera', 'fim'].includes(e.fase)) return;
  if (e.jogadores.length < MIN) falha(`São precisas pelo menos ${MIN} pessoas.`);
  e.textos = Object.fromEntries(cartas.map((c) => [c.id, c.texto]));
  e.tipos = Object.fromEntries(cartas.map((c) => [c.id, c.classe || (c.tipo === 'p' ? 'pcasf' : 'c')]));
  e.monte = baralhar(cartas.filter((c) => c.tipo === 'r').map((c) => c.id));
  e.montePerg = baralhar(cartas.filter((c) => c.tipo === 'p').map((c) => c.id));
  e.fora = []; e.foraPerg = []; e.ronda = 1;
  e.jogadores.forEach((j) => { j.mao = []; j.pontos = 0; });
  e.juri = e.jogadores[Math.floor(Math.random() * e.jogadores.length)].id;
  e.perg = null; e.jogadores.forEach((j) => encher(e, j));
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
    case 'pergunta':
      if (e.fase !== 'pergunta' || velha()) return;
      if (!souJuri) falha('Só o júri escolhe a pergunta.');
      if (!e.opcoes.includes(a.id)) falha('Essa pergunta não está na mesa.');
      porPergunta(e, a.id); break;
    case 'reciclar': { // uma carta por ronda: deita fora uma que não quer e recebe outra que sirva
      if (e.fase !== 'jogar' || velha()) falha('A ronda já fechou.');
      if (souJuri) falha('Nesta ronda és o júri.');
      if (eu.reciclou) falha('Já trocaste uma carta nesta ronda.');
      const i = eu.mao.indexOf(a.carta); if (i < 0 || eu.jogada.includes(a.carta)) falha('Essa carta não dá para trocar.');
      const cls = pede(e), nova = puxar(e, cls[Math.floor(Math.random() * cls.length)]) ?? tirar(e, 'monte', 'fora');
      if (nova === undefined) falha('Acabaram as cartas.');
      e.fora.push(a.carta); eu.mao[i] = nova; eu.reciclou = true; break;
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
      e.juri = e.jogadores[(pos(e, e.juri) + 1) % e.jogadores.length].id;
      e.ronda++; limparRonda(e); break;
    }
    case 'passar': // o júri desapareceu, ou a pergunta não presta
      if (!['pergunta', 'jogar', 'julgar'].includes(e.fase) || velha()) return;
      e.juri = e.jogadores[(pos(e, e.juri) + 1) % e.jogadores.length].id; e.ronda++; limparRonda(e); break;
    case 'tirar': {
      const j = e.jogadores.find((x) => x.id === a.id); if (!j) return;
      const i = pos(e, j.id), eraJuri = j.id === e.juri, aMeio = ['pergunta', 'jogar', 'julgar'].includes(e.fase);
      e.fora.push(...j.mao); e.jogadores.splice(i, 1);
      if (!e.jogadores.length) return;
      if (e.fase !== 'espera' && e.jogadores.length < MIN) { e.fase = 'espera'; e.juri = null; e.mesa = []; return; }
      // no resultado, recua um lugar para o "seguinte" acertar em quem vinha a seguir
      if (eraJuri) e.juri = e.jogadores[(aMeio ? i : i - 1 + e.jogadores.length) % e.jogadores.length].id;
      if (aMeio && (eraJuri || e.fase === 'julgar')) { if (e.opcoes?.length) { e.foraPerg.push(...e.opcoes); e.opcoes = []; } e.ronda++; limparRonda(e); }
      break;
    }
    default: falha('Não percebi o pedido.');
  }
}
// O que cada pessoa pode ver: nunca as mãos dos outros nem de quem é cada jogada antes da escolha.
export function vista(e, t) {
  const eu = quem(e, t), acabou = ['resultado', 'fim'].includes(e.fase), tx = (id) => ({ id, t: e.textos[id] });
  const n = e.perg != null ? precisa(e) : 0;
  return {
    opcoes: e.fase === 'pergunta' && eu.id === e.juri ? e.opcoes.map(tx) : null, pede: n ? pede(e) : [], reciclou: !!eu.reciclou,
    resta: ['pergunta', 'jogar'].includes(e.fase) && e.fim ? Math.max(0, e.fim - Date.now()) : null, auto: !!eu.auto,
    fase: e.fase, ronda: e.ronda, meta: e.meta, juri: e.juri, eu: eu.id, n,
    pergunta: e.perg != null ? e.textos[e.perg] : null,
    jogadores: e.jogadores.map((j) => ({ id: j.id, nome: j.nome, pontos: j.pontos, pronto: e.fase === 'jogar' && j.id !== e.juri && j.jogada.length === n })),
    mao: eu.mao.map(tx), jogada: eu.jogada,
    mesa: e.mesa.map((m) => ({ aberta: m.aberta, cartas: m.aberta ? m.cartas.map((c) => e.textos[c]) : null, minha: m.dono === eu.id, dono: acabou ? m.dono : null })),
    vencedor: e.vencedor,
  };
}

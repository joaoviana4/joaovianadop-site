// Quatro jogos de festa com uma sala comum: o iPad mostra, cada telemóvel joga. Sem rede nem base de dados.
// cartas: { d: frases para desenhar, f: títulos falsos, m: perguntas sobre alguém, q: pares de perguntas, r: corredores } com { id, t, u }
export class Erro extends Error {}
const falha = (m) => { throw new Erro(m); };
const rnd = (n) => Math.floor(Math.random() * n), agora = () => Date.now();
const baralhar = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const simples = (t) => String(t ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
const limpo = (t, n) => String(t ?? '').replace(/\s+/g, ' ').trim().slice(0, n);
export const MIN = { rabiscos: 3, mentira: 3, corrida: 2, infiltrado: 3 };
export const PASSO = 430, ARRANQUE = 3600;

export const nova = (tab) => ({ tab: [tab], agua: false, gente: [], J: null, usadas: {} });
export function entrar(s, nome, tok) {
  nome = limpo(nome, 12); if (!nome) falha('Escreve o teu nome.');
  const ja = s.gente.find((g) => simples(g.nome) === simples(nome)); if (ja) return ja.tok; // mesmo nome = volta ao seu lugar
  const regras = s.J?.fase === 'regras'; if (s.J && !regras) falha('Estão a meio de um jogo. No iPad, toquem em "Acabar o jogo" para poderes entrar.');
  if (s.gente.length >= 8) falha('A sala está cheia.');
  s.gente.push({ nome: nome[0].toUpperCase() + nome.slice(1), tok }); if (regras) comecar(s, s.J.id); /* ainda nas regras: conta com quem chegou agora */ return tok;
}
export function abrirTabuleiro(s, tok) { s.tab.push(tok); s.tab = s.tab.slice(-4); }
// tira uma carta que ainda não saiu nesta sala
function carta(s, C, k) { const u = (s.usadas[k] ||= []); let l = C[k].filter((c) => !u.includes(c.id)); if (!l.length) { s.usadas[k] = []; l = C[k]; } const c = l[rnd(l.length)]; s.usadas[k].push(c.id); return c; }
function fase(J, nome, seg, folga = 1500) { J.fase = nome; J.n++; J.fim = seg ? agora() + seg * 1000 : null; J.prazo = J.fim && J.fim + folga; J.env = J.pts.map(() => null); }
const todos = (J) => J.pts.map((_, i) => i);
// de quem se está à espera nesta fase
export function espera(J) {
  if (['desenhar', 'apostar', 'responder'].includes(J.fase) || (J.id === 'infiltrado' && J.fase === 'votar') || (J.id === 'mentira' && J.fase === 'escrever')) return todos(J);
  if (['escrever', 'votar'].includes(J.fase)) return todos(J).filter((i) => i !== J.it.dono);
  return [];
}
function comecar(s, id) {
  const n = s.gente.length; if (!MIN[id]) return; if (n < MIN[id]) falha(`Para este jogo são precisas pelo menos ${MIN[id]} pessoas.`);
  const z = () => Array(n).fill(0); s.J = { id, n: 0, ronda: 0, rondas: { rabiscos: 2, mentira: n * 2, corrida: 5, infiltrado: 5 }[id], pts: z(), gol: z(), ordem: baralhar([...Array(n).keys()]) }; fase(s.J, 'regras');
}
const bebe = (J, i, n) => { J.gol[i] += n; J.bebe[i] += n; };
function novaRonda(s, C) {
  const J = s.J; if (J.ronda >= J.rondas) return fase(J, 'fim'); J.ronda++; J.bebe = J.pts.map(() => 0);
  if (J.id === 'rabiscos') { J.frases = J.pts.map(() => carta(s, C, 'd').t); J.trocou = J.pts.map(() => 0); J.des = J.pts.map(() => null); fase(J, 'desenhar', 80, 6000); }
  if (J.id === 'mentira') { J.it = { dono: J.ordem[(J.ronda - 1) % J.ordem.length], trocas: 0, perg: carta(s, C, 'm').t }; fase(J, 'escrever', 75); }
  if (J.id === 'corrida') { const ps = baralhar([1, 2, 2, 3, 5]), nomes = ps.map(() => carta(s, C, 'r').t); J.cor = ps.map((paga, i) => ({ nome: nomes[i], paga })); fase(J, 'apostar', 50); }
  if (J.id === 'infiltrado') { const c = carta(s, C, 'q'), v = rnd(2); J.inf = { quem: rnd(J.pts.length), a: v ? c.t : c.u, b: v ? c.u : c.t }; fase(J, 'responder', 70); }
}
function proximoDesenho(s, C) {
  const J = s.J, d = J.fila.shift(); if (d === undefined) return novaRonda(s, C);
  J.bebe = J.pts.map(() => 0); J.it = { dono: d, certa: J.frases[d] }; fase(J, 'escrever', 55);
}
function paraVotar(s, C) {
  const J = s.J, it = J.it; if (J.id === 'mentira') { it.certa = J.env[it.dono]; if (!it.certa) { J.saltou = true; return novaRonda(s, C); } }
  const o = [{ t: it.certa, autores: [], certa: true }];
  J.env.forEach((t, i) => { if (!t || i === it.dono) return; const k = o.find((x) => simples(x.t) === simples(t)); if (k) { if (!k.certa) k.autores.push(i); } else o.push({ t, autores: [i] }); });
  if (J.id === 'rabiscos') { let g = 0; while (o.length < 4 && g++ < 9) { const t = carta(s, C, 'f').t; if (!o.some((x) => simples(x.t) === simples(t))) o.push({ t, autores: [] }); } }
  if (o.length < 2) { J.saltou = true; return novaRonda(s, C); }
  it.op = baralhar(o); fase(J, 'votar', 40);
}
function contarVotos(J) {
  const it = J.it, v = J.env, votantes = espera(J).filter((i) => v[i] !== null), certos = votantes.filter((i) => it.op[v[i]].certa); it.votos = v;
  votantes.forEach((i) => { const o = it.op[v[i]]; if (o.certa) { J.pts[i] += 2; if (J.id === 'rabiscos') J.pts[it.dono]++; } else { bebe(J, i, 2); o.autores.forEach((a) => J.pts[a] += 2); } });
  if (votantes.length && (J.id === 'rabiscos' ? !certos.length : certos.length === votantes.length)) { it.castigo = true; bebe(J, it.dono, 2); } else if (J.id === 'mentira' && votantes.length) J.pts[it.dono]++;
  fase(J, 'revelar');
}
// A corrida é decidida aqui de uma vez; o iPad só a mostra.
const RELATO = { tropeca: ['{r} tropeçou nos próprios tomates!', '{r} parou para mijar!', '{r} escorregou em qualquer coisa. Não perguntem.', '{r} viu uma miragem e travou!', '{r} está agarrado à virilha!', '{r} foi vomitar e já volta!'], turbo: ['{r} ganhou uma segunda vida!', '{r} cheirou a meta e disparou!', 'Mas que é isto? {r} vai de rabo no ar!', '{r} tomou qualquer coisa. Isto não é normal!', '{r} vai tão teso que corta o vento!'], rasteira: ['{j} passou uma rasteira a {r}!', '{j} atirou azeite para a pista de {r}!', '{j} baixou as calças a {r}!', '{j} soltou um cão atrás de {r}!'] };
const FORCA = { 1: 3.44, 2: 3.35, 3: 3.31, 5: 3.24 };
export function correr(cor, sab = []) {
  const p = cor.map(() => 0), para = cor.map(() => 0), vai = cor.map(() => 0), q = [], diz = (k, o) => RELATO[k][rnd(RELATO[k].length)].replace('{r}', o.r).replace('{j}', o.j), f = sab.map((x) => ({ ...x, quando: 5 + rnd(14) })); let ganha = -1;
  while (ganha < 0 && q.length < 90) {
    let e = null; const r = f.find((x) => x.quando <= q.length && !x.feito);
    if (r) { r.feito = true; para[r.i] = 3; e = { i: r.i, k: 'cai', t: diz('rasteira', { r: cor[r.i].nome, j: r.j }) }; }
    else if (q.length > 3 && Math.random() < .2) { const i = rnd(cor.length); if (!para[i] && !vai[i] && p[i] < 90) { const k = Math.random() < .5 ? 'tropeca' : 'turbo'; if (k === 'turbo') vai[i] = 2; else para[i] = 2; e = { i, k: k === 'turbo' ? 'turbo' : 'cai', t: diz(k, { r: cor[i].nome }) }; } }
    cor.forEach((c, i) => { if (para[i]) { para[i]--; return; } let v = FORCA[c.paga] + (Math.random() - .5) * 3.4; if (vai[i]) { vai[i]--; v *= 1.9; } p[i] += Math.max(.3, v); });
    const m = Math.max(...p); if (m >= 100) ganha = p.indexOf(m); q.push({ p: p.map((x) => Math.min(100, Math.round(x * 10) / 10)), e });
  }
  if (ganha < 0) ganha = p.indexOf(Math.max(...p));
  q[q.length - 1].p = q[q.length - 1].p.map((x, i) => (i === ganha ? 100 : Math.min(x, 98.5))); return { q, ganha };
}
function partida(s) {
  const J = s.J; J.ap = J.env.map((a) => a || { i: rnd(5), g: 2, s: null, auto: true });
  J.co = correr(J.cor, J.ap.map((a, j) => a.s === null ? null : { i: a.s, j: s.gente[j].nome }).filter(Boolean)); fase(J, 'corrida'); J.prazo = agora() + ARRANQUE + J.co.q.length * PASSO + 3800;
}
function premios(J) { J.dar = J.ap.map((a) => a.i === J.co.ganha ? a.g * J.cor[a.i].paga : 0); J.ap.forEach((a, i) => { if (J.dar[i]) J.pts[i] += J.dar[i]; else bebe(J, i, a.g); }); fase(J, 'premio'); }
function desmascarar(J) {
  const q = J.inf.quem, c = J.pts.map((_, i) => J.env.filter((v) => v === i).length), m = Math.max(...c); J.inf.votos = J.env; J.inf.apanhado = m > 0 && c[q] === m && c.filter((x) => x === m).length === 1;
  J.env.forEach((v, i) => { if (v === q && i !== q) J.pts[i] += 2; }); if (J.inf.apanhado) bebe(J, q, 3); else { J.pts[q] += 3; todos(J).forEach((i) => { if (i !== q) bebe(J, i, 2); }); } fase(J, 'revelar');
}
// passa à frente: porque todos responderam, porque acabou o tempo ou porque o iPad mandou
function avancar(s, C) {
  const J = s.J; J.saltou = false;
  if (J.fase === 'regras' || (J.fase === 'revelar' && J.id !== 'rabiscos') || J.fase === 'premio') return novaRonda(s, C);
  if (J.fase === 'revelar') return proximoDesenho(s, C);
  if (J.fase === 'desenhar') { J.fila = baralhar(todos(J).filter((i) => J.des[i])); return proximoDesenho(s, C); }
  if (J.fase === 'escrever') return paraVotar(s, C);
  if (J.fase === 'votar') return J.id === 'infiltrado' ? desmascarar(J) : contarVotos(J);
  if (J.fase === 'apostar') return partida(s);
  if (J.fase === 'corrida') return premios(J);
  if (J.fase === 'responder') { J.inf.resp = J.env; return fase(J, 'votar', 120); }
}
export const esgotou = (s) => !!s.J?.prazo && agora() >= s.J.prazo;
export function tempo(s, C) { if (esgotou(s)) avancar(s, C); }
// desenho = traços [cor, grossura, x, y, x, y, ...] numa folha de 1000 por 1000
function desenhoValido(d) {
  if (!Array.isArray(d)) return null; let n = 0; const r = [];
  for (const t of d.slice(0, 400)) { if (!Array.isArray(t) || t.length < 4 || t.length % 2) continue; const l = t.map((x) => Math.round(Number(x))); if (l.some((x) => !Number.isFinite(x)) || l[0] < 0 || l[0] > 7 || l[1] < 2 || l[1] > 60) continue; if ((n += l.length) > 12000) break; r.push(l.map((x, i) => i < 2 ? x : Math.max(0, Math.min(1000, x)))); }
  return r.length ? r : null;
}
export function agir(s, tok, a, C) {
  const tab = s.tab.includes(tok), eu = s.gente.findIndex((g) => g.tok === tok), J = s.J, i = Number(a.i); if (!tab && eu < 0) falha('Já não estás nesta sala.');
  if (!J) {
    if (a.acao === 'jogo' && tab) comecar(s, String(a.jogo)); if (a.acao === 'agua' && tab) s.agua = !!a.sim;
    const f = a.acao === 'tirar' && tab ? i : a.acao === 'sair' ? eu : -1; if (s.gente[f]) s.gente.splice(f, 1); return;
  }
  if (a.acao === 'sala' && tab) { s.J = null; return; }
  if (a.n !== J.n) return; // toque atrasado: o jogo já avançou
  if (tab) { if (a.acao === 'outra' && J.fase === 'fim') comecar(s, J.id); if (a.acao === 'avancar' && !['corrida', 'fim'].includes(J.fase)) avancar(s, C); return; }
  const it = J.it, e = J.env, dono = it?.dono === eu;
  if (a.acao === 'trocar') {
    if (J.fase === 'desenhar' && !J.trocou[eu] && !e[eu]) { J.trocou[eu] = 1; J.frases[eu] = carta(s, C, 'd').t; }
    if (J.id === 'mentira' && J.fase === 'escrever' && dono && it.trocas < 2) { it.trocas++; it.perg = carta(s, C, 'm').t; fase(J, 'escrever', 75); } return;
  }
  if (a.acao === 'dar' && J.fase === 'premio') { if (J.dar[eu] > 0 && s.gente[i] && i !== eu) { J.dar[eu]--; bebe(J, i, 1); } return; }
  if (!espera(J).includes(eu)) return;
  if (a.acao === 'desenho' && J.fase === 'desenhar') { const d = desenhoValido(a.d); if (!d && !a.fim) falha('A folha está em branco.'); J.des[eu] = d; e[eu] = 1; }
  else if (a.acao === 'texto' && ['escrever', 'responder'].includes(J.fase)) { const t = limpo(a.t, 70); if (!t || (!simples(t) && t.length < 1)) falha('Escreve qualquer coisa.'); if (J.id === 'rabiscos' && simples(t) === simples(it.certa)) falha('Esse é o título verdadeiro! Inventa outro para os enganar.'); e[eu] = t; }
  else if (a.acao === 'voto' && J.fase === 'votar') { if (J.id === 'infiltrado' ? !s.gente[i] || i === eu : !it.op[i] || it.op[i].autores.includes(eu)) falha('Nesse não podes votar.'); e[eu] = i; }
  else if (a.acao === 'aposta' && J.fase === 'apostar') { const g = Number(a.g), r = a.s === null || a.s === undefined ? null : Number(a.s); if (!J.cor[i] || !(g >= 1 && g <= 5) || !Number.isInteger(g) || (r !== null && (!J.cor[r] || r === i))) falha('Essa aposta não dá.'); e[eu] = { i, g, s: r }; }
  else return;
  if (espera(J).every((k) => e[k] !== null)) avancar(s, C);
}
// O que cada ecrã pode ver. Nada de segredos no iPad nem nos telemóveis dos outros.
export function vista(s, tok) {
  const tab = s.tab.includes(tok), eu = s.gente.findIndex((g) => g.tok === tok), J = s.J; if (!tab && eu < 0) falha('Já não estás nesta sala.');
  const v = { tab, eu, agua: s.agua, gente: s.gente.map((g) => g.nome), J: null }; if (!J) return v;
  const esp = espera(J), f = J.fase, it = J.it, o = v.J = { id: J.id, n: J.n, fase: f, ronda: J.ronda, rondas: J.rondas, resta: J.fim ? Math.max(0, J.fim - agora()) : null, pts: J.pts, gol: J.gol, esp: esp.length ? J.pts.map((_, i) => esp.includes(i) ? (J.env[i] !== null ? 2 : 1) : 0) : null, feito: eu >= 0 && J.env[eu] !== null, saltou: !!J.saltou };
  if (f === 'fim' || f === 'regras') return v;
  if (J.id === 'rabiscos' && f === 'desenhar') { if (eu >= 0) { o.frase = J.frases[eu]; o.trocou = J.trocou[eu]; } return v; }
  if (['rabiscos', 'mentira'].includes(J.id)) {
    o.dono = it.dono; if (J.id === 'rabiscos') o.des = J.des[it.dono]; else { o.perg = it.perg.replace('{X}', s.gente[it.dono].nome); o.trocas = it.trocas; }
    if (f === 'escrever' && eu >= 0 && o.feito) o.meu = J.env[eu];
    if (f === 'votar') { o.op = it.op.map((x) => ({ t: x.t, meu: x.autores.includes(eu) })); if (eu >= 0) o.meu = J.env[eu]; }
    if (f === 'revelar') { o.op = it.op; o.votos = it.votos; o.bebe = J.bebe; o.castigo = !!it.castigo; }
  }
  if (J.id === 'corrida') { o.cor = J.cor; if (eu >= 0) o.meu = f === 'apostar' ? J.env[eu] : J.ap[eu]; if (f === 'corrida' && tab) o.co = J.co; if (f === 'premio') { o.ganha = J.co.ganha; o.ap = J.ap; o.dar = J.dar; o.bebe = J.bebe; } }
  if (J.id === 'infiltrado') { if (f === 'responder' && eu >= 0) { o.perg = J.inf.quem === eu ? J.inf.b : J.inf.a; if (o.feito) o.meu = J.env[eu]; } if (f !== 'responder') { o.perg = J.inf.a; o.resp = J.inf.resp; if (f === 'votar' && eu >= 0) o.meu = J.env[eu]; } if (f === 'revelar') { o.inf = J.inf.quem; o.outra = J.inf.b; o.votos = J.inf.votos; o.apanhado = J.inf.apanhado; o.bebe = J.bebe; } }
  return v;
}

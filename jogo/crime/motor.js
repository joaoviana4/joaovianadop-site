// Morte no Décor: regras. Sem ecrã: recebe o estado e muda-o. Um só iPad, por isso há fases privadas.
export const COL = 19, LIN = 17;
export const SITIOS = [
  { n: 'Armazém', x: 0, y: 0, w: 6, h: 6, passa: 5, portas: [[6, 3, 'e'], [3, 6, 'c']] },
  { n: 'Cinema Fernando Lopes', x: 7, y: 0, w: 5, h: 6, portas: [[9, 6, 'c'], [12, 4, 'd']] },
  { n: 'Xiri', x: 13, y: 0, w: 6, h: 6, passa: 3, portas: [[15, 6, 'c'], [12, 2, 'e2']] },
  { n: 'Nazaré', x: 0, y: 11, w: 6, h: 6, passa: 2, portas: [[3, 10, 'b'], [6, 13, 'e']] },
  { n: 'F012', x: 7, y: 11, w: 5, h: 6, portas: [[9, 10, 'b'], [6, 15, 'd2']] },
  { n: 'Alamal', x: 13, y: 11, w: 6, h: 6, passa: 0, portas: [[15, 10, 'b'], [12, 14, 'e2']] },
];
export const ARMAS = ['Paez', 'Vibrador telecomandado', 'Tilta Nucleus-M', 'Espátula', 'Faca', 'Martelo'];
export const CENTRO = { x: 5, y: 7, w: 9, h: 3 };
export const PARTIDAS = [[6, 0], [12, 0], [0, 8], [18, 8], [6, 16], [12, 16], [0, 7]];
// casas especiais: b=bebe, s=shot, d=desafio, o=oferece, a=água, q=surpresa
export const CASAS = Object.fromEntries(`6,1b 6,4q 6,5d 12,1d 12,3b 12,5o 1,6o 5,6b 7,6q 11,6s 13,6b 17,6d 2,7d 4,7b 14,7o 16,7q 1,8b 3,8s 15,8d 17,8b 2,9q 4,9o 14,9b 16,9s 1,10d 5,10o 7,10b 11,10d 13,10q 17,10b 6,11s 6,12b 6,14d 12,12q 12,13b 12,15o 3,7a 15,9a`.split(' ').map((t) => [t.slice(0, -1), t.slice(-1)]));
const dentro = (r, c, l) => c >= r.x && c < r.x + r.w && l >= r.y && l < r.y + r.h;
export const corredor = (c, l) => c >= 0 && l >= 0 && c < COL && l < LIN && !dentro(CENTRO, c, l) && !SITIOS.some((s) => dentro(s, c, l));
const rnd = (n) => Math.floor(Math.random() * n);
export const baralhar = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const seg = (e, i) => (i + 1) % e.jog.length;
const eu = (e) => e.jog[e.vez];
const chave = (p) => (p.s != null ? 's' + p.s : p.c + ',' + p.l);

// g = golos de quem calhou; dar = golos a distribuir; todos = golos para todos; ef = efeito
export const TEXTOS = {
  b: [['Tinhas sangue nos sapatos e disseste que era ketchup.', { g: 2 }], ['Foste visto a sorrir no funeral.', { g: 1 }], ['O teu álibi é a tua mãe. Ela não confirma.', { g: 2 }], ['Pesquisaste "como limpar sangue de alcatifa".', { g: 3 }], ['Tocaste no cadáver para ver se era mesmo.', { g: 2 }], ['Pediste para tirar uma selfie com o morto.', { g: 2 }], ['Choraste sem lágrimas. Toda a gente reparou.', { g: 1 }], ['O morto devia-te dinheiro.', { g: 2 }], ['Comeste as provas. Eram rissóis.', { g: 2 }], ['Dormiste com o morto. Antes, felizmente.', { g: 3 }]],
  s: [['Encontraste a garrafa do morto. Ele não se importa.', { shot: 1 }], ['Dose de coragem antes de ver o corpo.', { shot: 1 }], ['O legista convidou. Seria má educação recusar.', { shot: 1 }], ['À memória do produtor, que nunca pagou a horas.', { shot: 1, comp: 1 }]],
  o: [['Tens um informador para comprar.', { dar: 2 }], ['Sabes um segredo e ninguém te quer irritar.', { dar: 3 }], ['A herança chegou em líquido.', { dar: 4 }], ['Quem tiver menos vergonha merece.', { dar: 2 }], ['Vingança servida fresca.', { dar: 3 }]],
  d: [['Imita outro jogador. Têm de acertar à primeira.', { des: 2 }], ['Faz a tua melhor cara de orgasmo durante cinco segundos.', { des: 2 }], ['Mostra a última fotografia da tua galeria.', { des: 3 }], ['Conta a última mentira que disseste.', { des: 2 }], ['Diz quem desta mesa matavas primeiro, e porquê.', { des: 2 }], ['Geme o nome do sítio mais próximo no tabuleiro.', { des: 2 }], ['Faz de morto até alguém se rir ou contarem até vinte.', { des: 2 }], ['Fala com sotaque do Porto até à tua próxima vez.', { des: 3 }], ['Lê em voz alta a última mensagem que recebeste.', { des: 3 }], ['Faz um elogio porco à pessoa da tua esquerda.', { des: 2 }], ['Dança dez segundos sem música.', { des: 2 }], ['Confessa a pior ressaca da tua vida.', { des: 1 }]],
  a: [['Um copo de água para toda a gente. O crime também hidrata.', {}], ['Bebe água. Amanhã agradeces.', {}]],
  q: [['A adrenalina não te deixa parar. Lança outra vez.', { ef: 'outra' }], ['Uma carrinha da produção dá-te boleia para onde quiseres.', { ef: 'boleia' }], ['Um bufo deixa-te espreitar uma carta de outro jogador.', { ef: 'bufo' }], ['Minuto de silêncio pelo morto. O primeiro a rir perde e bebem todos.', { todos: 1 }], ['Falhou a luz no décor.', { todos: 2 }], ['Um bufo deixa-te espreitar uma carta de outro jogador.', { ef: 'bufo' }], ['Uma carrinha da produção dá-te boleia para onde quiseres.', { ef: 'boleia' }]],
};
function carta(e, t) { const m = e.mon[t]; if (!m.length) e.mon[t] = baralhar(TEXTOS[t].map((_, i) => i)); const [txt, x] = TEXTOS[t][e.mon[t].pop()]; return { t, txt, ...x }; }
const bebe = (e, j, n) => { if (e.modo !== 'agua') e.jog[j].golos += n; };
const reg = (e, t) => { e.log.unshift(t); e.log.length = Math.min(e.log.length, 40); };

// jogadores: [{nome, p}] (p = índice no elenco); modo: 'shots' | 'golos' | 'agua'
// pistas: cartas inocentes que ficam à vista de todos desde o início (jogo mais curto)
export function novo(elenco, jogadores, modo, pistas = 0) {
  const np = elenco.length, sol = { p: rnd(np), a: rnd(ARMAS.length), s: rnd(SITIOS.length) };
  const todas = [...elenco.map((_, i) => 'p' + i), ...ARMAS.map((_, i) => 'a' + i), ...SITIOS.map((_, i) => 's' + i)];
  const e = { v: 1, elenco, modo, sol, vez: rnd(jogadores.length), fase: 'inicio', dados: null, turno: 1, susp: null, carta: null, dar: 0, log: [], fim: null, mon: Object.fromEntries(Object.keys(TEXTOS).map((k) => [k, []])),
    jog: jogadores.map((j) => ({ nome: j.nome, p: j.p, mao: [], notas: {}, fora: false, veio: false, golos: 0 })),
    pos: elenco.map((_, i) => ({ c: PARTIDAS[i][0], l: PARTIDAS[i][1] })), armas: baralhar(SITIOS.map((_, i) => i)).slice(0, ARMAS.length) };
  const monte = baralhar(todas.filter((c) => c !== 'p' + sol.p && c !== 'a' + sol.a && c !== 's' + sol.s)); e.mesa = monte.splice(0, pistas).sort();
  monte.forEach((c, i) => e.jog[(e.vez + i) % e.jog.length].mao.push(c));
  e.jog.forEach((j, i) => { j.mao.sort(); todas.forEach((c) => nota(e, i, c, i, j.mao.includes(c) ? 'S' : 'N')); });
  return e;
}
// notas automáticas em maiúsculas (S tem, N não tem); as da pessoa em minúsculas (s, n, t=talvez)
export function nota(e, de, c, sobre, v) { const n = e.jog[de].notas; (n[c] ||= {})[sobre] = v; if (v === 'S') e.jog.forEach((_, k) => { if (k !== sobre) n[c][k] = 'N'; }); }
export function rabisco(e, de, c, sobre) { const n = (e.jog[de].notas[c] ||= {}), v = n[sobre]; if (v === 'S' || v === 'N') return; n[sobre] = { undefined: 'n', '': 'n', n: 't', t: 's', s: '' }[v]; }

export function alcance(e, passos = e.dados[0] + e.dados[1]) {
  const p = e.pos[eu(e).p], ocup = new Set(e.pos.filter((x) => x !== p && x.s == null).map(chave)), de = {}, dist = {}, fila = [];
  const por = (k, d, pai) => { if (dist[k] === undefined && d <= passos) { dist[k] = d; de[k] = pai; fila.push(k); } };
  const ini = chave(p); dist[ini] = 0; fila.push(ini);
  while (fila.length) {
    const k = fila.shift(), d = dist[k] + 1;
    if (k[0] === 's') { if (k === ini) for (const [c, l] of SITIOS[p.s].portas) por(c + ',' + l, d, k); continue; } // entrar num sítio acaba o movimento
    const [c, l] = k.split(',').map(Number);
    for (const [x, y] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (corredor(c + x, l + y)) por(c + x + ',' + (l + y), d, k);
    SITIOS.forEach((s, i) => { if (i !== p.s && s.portas.some((q) => q[0] === c && q[1] === l)) por('s' + i, d, k); });
  }
  const destinos = Object.keys(dist).filter((k) => k !== ini && !ocup.has(k));
  return { destinos, caminho: (k) => { const r = []; for (let q = k; q !== undefined; q = de[q]) r.unshift(q); return r; } };
}
export function lancar(e) {
  if (e.fase !== 'inicio') return; e.dados = [1 + rnd(6), 1 + rnd(6)]; eu(e).veio = false;
  e.fase = 'mover'; if (!alcance(e).destinos.length) e.fase = 'fimvez';
  else if (e.dados[0] === e.dados[1] && !e.bonus) { e.carta = { ...carta(e, ['o', 'd', 'b', 's'][rnd(4)]), duplo: true }; e.depois = 'mover'; e.fase = 'carta'; } // dados iguais: bebe-se antes de andar
}
export function ficarParado(e) { if (e.fase === 'mover') e.fase = 'fimvez'; }
function chegar(e, s) { e.pos[eu(e).p] = { s }; eu(e).veio = false; e.fase = 'sala'; }
export function mover(e, k) {
  if (e.fase !== 'mover' || !alcance(e).destinos.includes(k)) return false;
  if (k[0] === 's') { chegar(e, +k.slice(1)); return true; }
  const [c, l] = k.split(',').map(Number); e.pos[eu(e).p] = { c, l };
  const t = CASAS[k]; if (t) { e.carta = carta(e, t); e.fase = 'carta'; if (e.carta.ef === 'bufo' && e.jog.length < 2) e.carta.ef = 'outra'; } else e.fase = 'fimvez';
  return true;
}
// Fecha a carta da casa. cumpriu: só nos desafios.
export function fecharCarta(e, cumpriu) {
  if (e.fase !== 'carta') return; const k = e.carta, j = e.vez; e.carta = null; e.fase = e.depois || 'fimvez'; if (!k.dar) e.depois = null;
  if (k.g) bebe(e, j, k.g); if (k.shot) bebe(e, j, 3); if (k.todos) e.jog.forEach((_, i) => bebe(e, i, k.todos)); if (k.des && !cumpriu) bebe(e, j, k.des);
  if (k.dar) { e.dar = k.dar; e.fase = 'dar'; }
  if (k.ef === 'outra') { e.dados = null; e.fase = 'inicio'; e.bonus = true; } if (k.ef === 'boleia') e.fase = 'boleia'; if (k.ef === 'bufo') e.fase = 'bufo';
}
export function dar(e, j) { if (e.fase !== 'dar' || !e.jog[j] || j === e.vez) return; bebe(e, j, 1); if (--e.dar <= 0) { e.fase = e.depois || 'fimvez'; e.depois = null; } }
export function boleia(e, s) { if (e.fase === 'boleia' && SITIOS[s] && e.pos[eu(e).p].s !== s) chegar(e, s); }
export function bufo(e, j) { // escolhe de quem; vê uma carta à sorte, de preferência uma que ainda não conhece
  if (e.fase !== 'bufo' || j === e.vez || !e.jog[j]) return; const m = e.jog[j].mao, n = eu(e).notas, novas = m.filter((c) => n[c]?.[j] !== 'S'), c = baralhar(novas.length ? novas : m)[0];
  if (!c) { e.fase = 'fimvez'; return; } e.susp = { bufo: true, mostra: j, carta: c }; e.fase = 'ver';
}
export const temPassagem = (e) => { const p = e.pos[eu(e).p]; return e.fase === 'inicio' && p.s != null && SITIOS[p.s].passa != null; };
export function passagem(e) { if (temPassagem(e)) { bebe(e, e.vez, 1); chegar(e, SITIOS[e.pos[eu(e).p].s].passa); } }
export const podeFicar = (e) => e.fase === 'inicio' && eu(e).veio && e.pos[eu(e).p].s != null;
export function ficar(e) { if (podeFicar(e)) { eu(e).veio = false; e.fase = 'sala'; } }
export function suspeitar(e, p, a) {
  if (e.fase !== 'sala' || !e.elenco[p] || !ARMAS[a]) return; const s = e.pos[eu(e).p].s, cs = ['p' + p, 'a' + a, 's' + s];
  if (p !== eu(e).p) { e.pos[p] = { s }; const d = e.jog.find((j) => j.p === p); if (d) d.veio = true; }
  e.armas[a] = s; e.susp = { p, a, s, mostra: null, carta: null, passaram: [] };
  for (let i = seg(e, e.vez); i !== e.vez; i = seg(e, i)) {
    if (e.jog[i].mao.some((c) => cs.includes(c))) { e.susp.mostra = i; break; }
    e.susp.passaram.push(i); e.jog.forEach((_, q) => { if (q !== i) cs.forEach((c) => nota(e, q, c, i, 'N')); });
  }
  reg(e, { j: e.vez, p, a, s, m: e.susp.mostra }); e.fase = e.susp.mostra == null ? 'ninguem' : 'mostrar';
}
export const podeMostrar = (e) => e.fase === 'mostrar' ? e.jog[e.susp.mostra].mao.filter((c) => ['p' + e.susp.p, 'a' + e.susp.a, 's' + e.susp.s].includes(c)) : [];
export function mostrar(e, c) { if (podeMostrar(e).includes(c)) { e.susp.carta = c; e.fase = 'ver'; } }
export function visto(e) { if (e.fase !== 'ver') return; nota(e, e.vez, e.susp.carta, e.susp.mostra, 'S'); if (!e.susp.bufo) bebe(e, e.vez, 1); e.susp = null; e.fase = 'fimvez'; }
export function ninguem(e) { if (e.fase !== 'ninguem') return; e.jog.forEach((_, i) => { if (i !== e.vez) bebe(e, i, 2); }); e.susp = null; e.fase = 'fimvez'; }
export const podeAcusar = (e) => ['inicio', 'sala', 'fimvez'].includes(e.fase) && !e.bonus;
export function acusar(e, p, a, s) {
  if (!podeAcusar(e)) return; const certo = p === e.sol.p && a === e.sol.a && s === e.sol.s;
  if (certo) { e.fim = { g: e.vez, como: 'certo' }; e.fase = 'fim'; e.jog.forEach((_, i) => { if (i !== e.vez) bebe(e, i, 3); }); return true; }
  eu(e).fora = true; bebe(e, e.vez, 3); reg(e, { j: e.vez, errou: true }); const vivos = e.jog.map((j, i) => i).filter((i) => !e.jog[i].fora);
  if (vivos.length <= 1) { e.fim = { g: vivos[0] ?? null, como: 'resta' }; e.fase = 'fim'; } else { e.fase = 'errou'; }
  return false;
}
export function terminar(e) {
  if (!['sala', 'fimvez', 'errou'].includes(e.fase)) return; e.bonus = false; e.dados = null; e.susp = null;
  do e.vez = seg(e, e.vez); while (eu(e).fora); e.turno++; e.fase = 'inicio';
}

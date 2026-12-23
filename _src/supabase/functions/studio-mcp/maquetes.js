// Ferramentas de maquetes do conector: medir uma sala por fotos (encaixa.js) e pô-la no décor, onde os mapas de luz
// novos dos planos passados nesse décor a vão buscar (decorsala.js no Studio).
import { solveRoom, compile } from './encaixa.js';
import { roomItems, checkRoom, area } from '../../../portal/src/maquete.js';
import { NIVEIS } from '../../../portal/src/niveis.js';
import { cleanParts } from '../../../portal/src/propgeo.js';
import { MATS, FLOORS, PIECE_H, inPoly } from '../../../portal/src/setgeo.js';

const SITE = 'https://joaovianadop.com/studio/';
const PT = { type: 'object', additionalProperties: true };
const NUM = { type: ['number', 'string'], description: 'Metros, ou uma conta com "valores" (ex.: "X-0.6").' };
const PROJ = { type: 'string', description: 'O projeto: o id ou o nome.' };
const TIPOS = Object.keys(PIECE_H).filter((k) => !['parede', 'porta', 'vao', 'janela'].includes(k));

export const MAQ_TOOLS = [
  { name: 'guia_maquetes', description: 'LÊ PRIMEIRO, sempre que a pessoa mandar fotos de um sítio e quiser uma maquete / 3D / planta da sala ou do décor. Explica como marcar pontos nas fotos, medir a sala com medir_sala, descrevê-la e pô-la no Studio com criar_maquete, com um exemplo.', inputSchema: { type: 'object', properties: {} }, annotations: { readOnlyHint: true } },
  { name: 'medir_sala', description: 'Calcula as medidas de uma sala (com margem de erro) e a posição de cada foto, a partir de pontos marcados em várias fotos. Não guarda nada: repete as vezes que for preciso, corrigindo as marcas que vierem em "REVER". Lê antes guia_maquetes.', inputSchema: { type: 'object', properties: {
    variaveis: { ...PT, description: 'O que se quer saber, com um palpite em metros. Ex.: {"X":4.5,"Y":3.5,"A":2.6,"j0":1}' },
    pontos: { ...PT, description: 'Pontos reconhecíveis da sala: nome → [x, y, z], cada um um número ou uma conta com as variáveis. Ex.: {"canto_NE_teto":["X",0,"A"]}' },
    fotos: { type: 'array', items: { type: 'object', properties: { nome: { type: 'string' }, w: { type: 'number', description: 'Largura da foto na escala das marcas.' }, h: { type: 'number' }, marcas: { ...PT, description: 'nome do ponto → [px, py], a partir do canto de cima à esquerda.' }, f35: { type: 'number', description: 'Focal equivalente a 35 mm, só se a souberes pelo EXIF.' }, olho: { type: 'array', items: { type: 'number' }, description: 'Opcional: palpite [x, y] de onde estava a câmara.' } }, required: ['w', 'h', 'marcas'] } },
    medidas: { type: 'array', items: { type: 'object', properties: { conta: { type: 'string', description: 'Ex.: "X" ou "g1-g0".' }, metros: { type: 'number' }, erro: { type: 'number', description: 'Margem em metros (fita: 0.01).' } }, required: ['conta', 'metros'] }, description: 'Medidas reais conhecidas, pelo menos uma: é o que dá a escala.' },
    mesma_lente: { type: 'boolean', description: 'Por omissão sim. Põe não se as fotos tiverem zooms ou telemóveis diferentes.' } }, required: ['variaveis', 'pontos', 'fotos', 'medidas'] }, annotations: { readOnlyHint: true } },
  { name: 'criar_maquete', description: 'Põe a maquete de uma sala num décor do projeto (planta e 3D). Os mapas de luz novos dos planos e cenas desse décor abrem já com a sala. Se o décor já tiver uma maquete, avisa e não mexe, a não ser com substituir (só se a pessoa pedir). Confirma com a pessoa o projeto e o décor antes de criar.', inputSchema: { type: 'object', properties: {
    projeto: PROJ, decor: { type: 'string', description: 'O nome do décor (ex.: Cozinha).' }, criar_decor: { type: 'boolean', description: 'Criar o décor se não existir.' }, substituir: { type: 'boolean', description: 'Trocar a maquete que lá está (a anterior fica guardada e recupera-se com repor_maquete).' }, so_conferir: { type: 'boolean', description: 'Só verificar se a descrição está bem, sem guardar.' },
    valores: { ...PT, description: 'Os valores que medir_sala devolveu, para usar nas contas da sala. Ex.: {"X":4.52}' },
    sala: { type: 'object', description: 'A descrição da sala, em metros.', properties: {
      nome: { type: 'string' }, altura: NUM, espessura: { type: 'number', description: 'Das paredes; por omissão 0.12.' }, cor: { type: 'string', description: 'Cor das paredes, #rrggbb.' }, material: { type: 'string', enum: Object.keys(MATS) }, chao: { type: 'string', enum: FLOORS }, corChao: { type: 'string' },
      cantos: { type: 'array', description: 'Os cantos interiores [x, y], seguidos à volta da sala. A parede i vai do canto i ao seguinte.', items: { type: 'array', items: NUM } }, aberta: { type: 'array', items: { type: 'integer' }, description: 'Índices das paredes que não existem.' },
      aberturas: { type: 'array', items: { type: 'object', properties: { parede: { type: 'integer' }, tipo: { type: 'string', enum: ['janela', 'porta', 'vao'] }, a: { ...NUM, description: 'Distância do canto i ao CENTRO da abertura.' }, largura: NUM, base: { ...NUM, description: 'Altura do peitoril (0 nas portas).' }, altura: NUM, cor: { type: 'string' }, material: { type: 'string', enum: Object.keys(MATS) } }, required: ['parede', 'tipo', 'a', 'largura', 'altura'] } },
      moveis: { type: 'array', items: { type: 'object', properties: { tipo: { type: 'string', enum: TIPOS }, nome: { type: 'string' }, x: { ...NUM, description: 'Centro.' }, y: { ...NUM, description: 'Centro.' }, rot: { type: 'number', description: 'Graus.' }, largura: { ...NUM, description: 'Em x, com rot 0.' }, fundo: { ...NUM, description: 'Em y, com rot 0.' }, base: { ...NUM, description: 'Distância ao chão.' }, altura: NUM, cor: { type: 'string' }, material: { type: 'string', enum: Object.keys(MATS) }, modelo: { type: 'string', description: 'O nome de um dos "modelos", para o móvel ter forma em vez de ser uma caixa.' } }, required: ['x', 'y', 'largura', 'fundo', 'altura'] } },
      teto: { type: 'string', description: 'Cor do teto, #rrggbb. Só se vê de dentro da sala.' },
      luzes: { type: 'array', maxItems: 40, description: 'Luzes da casa que estão acesas (candeeiros, focos). Iluminam mesmo a cena. Lâmpada normal: 450 a 1000 lúmenes; quente 2700, neutra 4000.', items: { type: 'object', properties: { nome: { type: 'string' }, x: NUM, y: NUM, z: NUM, lumens: { type: 'number' }, kelvin: { type: 'number' } }, required: ['x', 'y', 'z'] } },
      modelos: { ...PT, description: 'Opcional: formas dos móveis, nome → lista de partes (lê guia_aderecos). Ex.: {"cadeira":[{"forma":"caixa",…}]}' } }, required: ['altura', 'cantos'] } }, required: ['projeto', 'decor', 'sala'] } },
  { name: 'ver_maquete', description: 'Mostra os décors de um projeto e quais têm maquete; com "decor", devolve a descrição da sala, para a corrigir e voltar a mandar a criar_maquete com substituir.', inputSchema: { type: 'object', properties: { projeto: PROJ, decor: { type: 'string' } }, required: ['projeto'] }, annotations: { readOnlyHint: true } },
  { name: 'repor_maquete', description: 'Volta à maquete anterior de um décor, depois de uma substituição (troca as duas; repetir desfaz).', inputSchema: { type: 'object', properties: { projeto: PROJ, decor: { type: 'string' } }, required: ['projeto', 'decor'] } },
];

export const GUIA = `# Maquete de uma sala a partir de fotos

**Nível de detalhe: pergunta sempre antes de começar.** Diz os três com o tempo e o uso, e espera pela resposta:
${NIVEIS.map((n) => `- ${n.l}: ${n.faz}. ${n.tempo}, uso ${n.uso}.${n.treinos ? '' : ' (tempo por alto, ainda sem medições)'}`).join('\n')}
Não consegues ver quanto uso resta na conta da pessoa: diz-lho, e se ela tiver dúvidas sugere o nível abaixo. Se já disse o nível, não perguntes outra vez. No nível máximo faz por partes (sala, móveis grandes, adereços) e guarda cada uma, para não se perder nada se o uso acabar a meio.

**0. Fotos ou vídeo.** Um vídeo serve se conseguires tirar-lhe imagens nítidas.  Bom: 8 a 15, de sítios diferentes da sala (não só a rodar no mesmo ponto), sem zoom, com cantos, chão e teto. Se só houver 2 ou 3, ou faltar um lado da sala, diz à pessoa o que falta e avisa que sai aproximado. Vê TODAS as fotos antes de começar e faz uma planta mental. Pede 2 ou 3 medidas com fita, em direções diferentes: uma parede comprida E o pé-direito (uma só medida segura mal o resto). Se não as tiver, usa uma medida normalizada (eletrodoméstico de encastrar 0.60 erro 0.01; porta interior 2.02 erro 0.05; bancada 0.90 erro 0.04) e di-lo no fim.

**1. Eixos.** Metros. Planta vista de cima: x para a direita, y para BAIXO, z para cima; chão z=0. Origem num canto. Olhando para a parede y=0 de dentro da sala, x cresce para a DIREITA; à direita fica a parede x=X. Confirma isto com uma foto: se trocares, a sala sai em espelho (medir_sala avisa quando as medidas saem com o sinal trocado, mas não apanha todos os casos).

**2. Variáveis e pontos.** Uma variável por cada plano que não sabes: largura X, fundo Y, altura A, lados de portas e janelas, peitoris, frentes e alturas de móveis. Um ponto é o cruzamento de planos: canto do teto ["X",0,"A"], canto de janela na parede x=X: ["X","j0","js"]. Pontos que partilham planos ajudam-se uns aos outros, por isso usa a mesma variável para o que está alinhado. Marca só pontos bem visíveis (cantos de teto, chão, portas, janelas, bancadas), nunca atrás de coisas nem adivinhados.

**3. Marcas.** Píxeis a partir do canto de cima à esquerda, na escala em que VÊS a foto; w e h são o tamanho nessa mesma escala. Não uses fotos cortadas. 6 a 12 pontos por foto (mínimo 4), espalhados e a profundidades diferentes; cada ponto em 2 ou mais fotos. A precisão das marcas decide tudo: se tiveres execução de código, abre cada foto no tamanho original, recorta e amplia à volta de cada ponto antes de o marcar, e lê o EXIF (FocalLengthIn35mmFilm → f35).

**4. medir_sala.** Corre, vê "REVER" (marca enganada, ou ponto trocado com outro), volta a olhar para a foto e corrige. Repete até o erro médio ficar abaixo de ~0.5% e não haver marcas a rever; não apagues marcas só para baixar o erro. Se TODAS as fotos derem erro grande, os eixos ou a ordem das paredes estão trocados. Compara com o que sabes: pé-direito 2.4–3.0, portas 2.0–2.1, bancadas 0.85–0.95.

**5. criar_maquete.** Descreve a sala; usa contas com "valores" em vez de fazer as contas de cabeça (x do móvel encostado à direita: "X-0.3"). Primeiro com so_conferir, depois a sério.
- cantos interiores, seguidos; recortes e pilares nos cantos são só mais cantos.
- Uma bancada = um móvel (corpo, lacado) + outro fino por cima (tampo, 0.04, madeira/pedra). Armários de cima: base 1.4–1.5. Frentes de forno ou máquina: móvel fino (0.02) encostado à frente. Azulejo de parede: móvel de 0.012 com material azulejo. Candeeiros de teto: base = altura a que estão.
- Mede ou marca os móveis grandes; os pequenos podem ir a olho. Ignora pessoas e tralha.
- Antes de modelar, faz numa só mensagem as perguntas que mudam a luz e que as fotos ou o vídeo não respondem. Só as que fazem falta, no máximo quatro: há janela atrás das cortinas ou dos estores (e que tamanho tem)? Para que lado dá, ou a que horas entra lá sol? A cortina é de tecido opaco ou translúcido? Há candeeiros ou luzes de teto que não se veem ou estão apagados? Se a pessoa não souber, segue sem isso e diz no fim o que assumiste. Nunca inventes uma janela nem uma parede cega atrás de uma cortina.
- Cortinas: o tecido decide a luz da sala, por isso usa sempre um destes materiais e nunca "tecido": voile (muito fina, vê-se através), cortina_fina (translúcida: espalha a luz como uma difusão), cortina_densa (grossa, passa pouca luz), blackout (opaca). Olha primeiro para o vídeo ou para as fotos: se se nota a janela, os caixilhos ou claridade através do pano, é translúcida e não precisas de perguntar. Se não der para ver, pergunta "as cortinas são de um material opaco ou translúcido?" e pede uma foto de perto do tecido, de preferência de dia, com a janela por trás. A cor da cortina tinge a luz que passa: acerta-a bem. Faz cada pano como uma placa "xy" ondulada e fina (menos de 1 cm), a 5–20 cm da janela, e põe sempre a janela verdadeira por trás.
- Não ponhas câmaras no mapa: os ângulos das fotos ou do vídeo servem só para medir. A pessoa põe as câmaras dela.
- Móveis que contam para a imagem (os que a câmara vê de perto, candeeiros, camas, cadeiras) ficam muito melhor modelados por partes: lê guia_aderecos. Os outros podem ficar em blocos.
- cor (#rrggbb) e material pelas fotos, descontando a cor da luz. Materiais: ${Object.entries(MATS).map(([k, v]) => `${k} (${v.l})`).join(', ')}. Tipos de móvel: ${TIPOS.join(', ')}.

**6. No fim**, diz à pessoa: as medidas principais com a margem, de onde veio a escala, o que está posto a olho e o que não se via nas fotos. Nunca digas que é exato: serve para planear luz e câmara, não para construir. Pode corrigir tudo no Studio.

## Exemplo (sala 4 × 3 com uma janela na parede da direita; faltam aqui fotos, para encurtar)
medir_sala: {"variaveis":{"X":4,"Y":3,"A":2.6,"j0":0.8,"j1":2,"js":1,"jt":2.1},
"pontos":{"T1":[0,0,"A"],"T2":["X",0,"A"],"C2":["X",0,0],"T3":["X","Y","A"],"J1":["X","j0","js"],"J2":["X","j1","js"],"J3":["X","j0","jt"],"J4":["X","j1","jt"]},
"fotos":[{"nome":"IMG_1","w":1600,"h":1200,"marcas":{"T2":[812,240],"C2":[815,980],"J1":[1010,700],"J2":[1350,745]}}],
"medidas":[{"conta":"X","metros":4.02,"erro":0.01}]}
criar_maquete: {"projeto":"…","decor":"Sala","valores":{"X":4.02,"Y":3.1,"A":2.58,"j0":0.82,"j1":1.98,"js":0.98,"jt":2.12},
"sala":{"altura":"A","cor":"#e2d9c6","material":"tinta","chao":"soalho","cantos":[[0,0],["X",0],["X","Y"],[0,"Y"]],
"aberturas":[{"parede":1,"tipo":"janela","a":"(j0+j1)/2","largura":"j1-j0","base":"js","altura":"jt-js"}],
"moveis":[{"tipo":"mesa","nome":"Mesa","x":"X/2","y":"Y/2","largura":1.6,"fundo":0.8,"altura":0.75,"cor":"#b98a57","material":"madeira"}]}}`;

const n2 = (v) => (Number.isFinite(v) ? v.toFixed(2) : '?'); const pc = (v) => `${(v * 100).toFixed(2)}%`;
export function medir(a) {
  const r = solveRoom(a || {}); const names = Object.keys(r.valores); const bad = r.fotos.filter((f) => f.erro > 0.012); const mg = names.map((n) => r.margens[n]).filter(Number.isFinite).sort((p, q) => p - q); const mid = mg[mg.length >> 1];
  const nota = r.espelho ? 'MAU: sala em espelho (há medidas que saíram com o sinal trocado). Revê os eixos: x para a direita e y para baixo na planta; ao olhar para a parede y=0 de dentro da sala, x cresce para a direita. Não uses estas medidas.' : bad.length > r.fotos.length / 2 ? 'MAU: a maioria das fotos não encaixa. Quase sempre é a orientação (sala em espelho), paredes trocadas ou nomes de pontos trocados. Não uses estas medidas.' : r.rms > 0.01 || mid > 0.35 ? 'FRACO: revê as marcas, ou junta fotos e pontos em comum.' : r.rms > 0.005 || mid > 0.2 ? 'ACEITÁVEL para planear; dá para melhorar revendo as marcas.' : 'BOM.';
  return [`Resultado: ${nota}`, `Erro médio das marcas: ${pc(r.rms)} da diagonal da foto (bom: menos de 0.3%).`, `Medidas (m, com margem de 95%):\n${names.map((n) => `- ${n} = ${n2(r.valores[n])} ± ${n2(r.margens[n])}${r.semVer.includes(n) ? '  (nunca marcada: é só o palpite)' : r.pouco.includes(n) ? '  (marcada numa só foto: pouco segura)' : r.margens[n] > 0.4 ? '  (margem grande)' : ''}`).join('\n')}`,
    `valores para criar_maquete: ${JSON.stringify(Object.fromEntries(names.map((n) => [n, Math.round(r.valores[n] * 1000) / 1000])))}`,
    r.escala.some((m) => Math.abs(m.deu - m.dada) > Math.max(0.03, m.dada * 0.03)) ? `ATENÇÃO, medidas dadas que não batem com as fotos: ${r.escala.filter((m) => Math.abs(m.deu - m.dada) > Math.max(0.03, m.dada * 0.03)).map((m) => `${m.t}: disseste ${n2(m.dada)}, as fotos dão ${n2(m.deu)}`).join('; ')}` : '',
    `Fotos:\n${r.fotos.map((f) => `- ${f.nome}: câmara em (${n2(f.x)}, ${n2(f.y)}), a ${n2(f.z)} m do chão, virada a ${f.rot.toFixed(0)}°, ~${f.mm.toFixed(0)} mm equiv., erro ${pc(f.erro)}${f.rever.length ? `\n  REVER: ${f.rever.map((m) => `${m.ponto} marcado em (${m.marcado.map(Math.round).join(', ')}), devia andar perto de (${m.esperado.map(Math.round).join(', ')})`).join('; ')}` : ''}`).join('\n')}`,
    r.longe.length && !r.espelho ? `Muito diferentes do teu palpite, confirma com as fotos: ${r.longe.join(', ')}.` : '',
    r.avisos.length ? `Avisos:\n- ${r.avisos.join('\n- ')}` : ''].filter(Boolean).join('\n\n');
}

// troca as contas ("X-0.6") pelos números e deita fora o que não se conhece
export function lerSala(s, valores = {}) {
  if (!s || typeof s !== 'object') throw new Error('Falta a "sala".'); const names = Object.keys(valores), vals = names.map((n) => +valores[n]); if (vals.some((v) => !Number.isFinite(v))) throw new Error('Os "valores" têm de ser números.');
  const N = (v, o, d) => { if (v == null || v === '') { if (d !== undefined) return d; throw new Error(`Falta ${o}.`); } let r; try { r = compile(v, names).f(vals); } catch (e) { throw new Error(`${o}: ${e.message.replace('"variaveis"', '"valores"')}`); } if (!Number.isFinite(r) || Math.abs(r) > 200) throw new Error(`${o}: "${v}" não dá uma medida possível.`); return Math.round(r * 1000) / 1000; };
  const cor = (c) => (/^#[0-9a-f]{6}$/i.test(c || '') ? { cor: c } : {}), mat = (m) => (MATS[m] ? { material: m } : {}); const L = (x, n, max) => { if (x == null) return []; if (!Array.isArray(x)) throw new Error(`"${n}" tem de ser uma lista.`); if (x.length > max) throw new Error(`No máximo ${max} em "${n}".`); return x; };
  return { nome: String(s.nome || '').slice(0, 80), altura: N(s.altura, 'altura da sala'), espessura: Math.min(1, Math.max(0.03, N(s.espessura, 'espessura', 0.12))), ...cor(s.cor), ...mat(s.material), ...(FLOORS.includes(s.chao) ? { chao: s.chao } : {}), ...(cor(s.corChao).cor ? { corChao: s.corChao } : {}),
    cantos: L(s.cantos, 'cantos', 40).map((p, i) => { if (!Array.isArray(p)) throw new Error(`O canto ${i + 1} tem de ser [x, y].`); return [N(p[0], `canto ${i + 1}, x`), N(p[1], `canto ${i + 1}, y`)]; }), aberta: L(s.aberta, 'aberta', 40).map(Number),
    aberturas: L(s.aberturas, 'aberturas', 60).map((o, i) => { const t = `abertura ${i + 1}`; return { parede: Number(o.parede), tipo: o.tipo, a: N(o.a, `${t}, a`), largura: N(o.largura, `${t}, largura`), base: Math.max(0, N(o.base, `${t}, base`, 0)), altura: N(o.altura, `${t}, altura`), ...cor(o.cor), ...mat(o.material) }; }),
    moveis: L(s.moveis, 'moveis', 200).map((m, i) => { const t = m.nome ? `"${m.nome}"` : `móvel ${i + 1}`; return { tipo: TIPOS.includes(m.tipo) ? m.tipo : 'movel', nome: String(m.nome || '').slice(0, 60), x: N(m.x, `${t}, x`), y: N(m.y, `${t}, y`), rot: N(m.rot, `${t}, rot`, 0) % 360, largura: N(m.largura, `${t}, largura`), fundo: N(m.fundo, `${t}, fundo`), base: Math.max(0, N(m.base, `${t}, base`, 0)), altura: Math.max(0.01, N(m.altura, `${t}, altura`)), ...cor(m.cor), ...mat(m.material), ...(m.modelo ? (s.modelos?.[m.modelo] ? { modelo: String(m.modelo) } : (() => { throw new Error(`${t}: não há nenhum modelo "${m.modelo}".`); })()) : {}) }; }),
    ...(cor(s.teto).cor ? { teto: s.teto } : {}), ...(s.luzes ? { luzes: L(s.luzes, 'luzes', 40).map((l, i) => { const t = `luz ${i + 1}`; return { nome: String(l.nome || 'Luz da casa').slice(0, 60), x: N(l.x, `${t}, x`), y: N(l.y, `${t}, y`), z: N(l.z, `${t}, z`), lumens: Math.min(20000, Math.max(1, +l.lumens || 450)), kelvin: Math.min(10000, Math.max(1800, +l.kelvin || 2900)) }; }) } : {}),
    ...(s.modelos ? { modelos: Object.fromEntries(Object.entries(s.modelos).slice(0, 40).map(([k, v]) => { const r = cleanParts(v, MATS); if (r.errors.length) throw new Error(`Modelo "${k}": ${r.errors.join(' ')}`); return [k, r.parts]; })) } : {}) };
}
export function avisosSala(s) {
  const out = []; const c = s.cantos;
  for (const m of s.moveis) { const n = m.nome || m.tipo, a = (m.rot * Math.PI) / 180, C = Math.cos(a), S = Math.sin(a); const cx = [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([p, q]) => { const u = Math.max(0, m.largura / 2 - 0.08) * p, v = Math.max(0, m.fundo / 2 - 0.08) * q; return [m.x + u * C - v * S, m.y + u * S + v * C]; }); if (cx.some(([x, y]) => !inPoly(c, x, y))) out.push(`${n}: sai da sala.`); if (m.base + m.altura > s.altura + 0.03) out.push(`${n}: passa do teto.`); }
  if (s.altura < 2.1 || s.altura > 5) out.push(`Pé-direito de ${n2(s.altura)} m: confirma.`); for (const o of s.aberturas) if (o.tipo !== 'janela' && (o.altura < 1.8 || o.base > 0.3)) out.push(`Abertura "${o.tipo}" com ${n2(o.altura)} m de altura a ${n2(o.base)} m do chão: confirma.`);
  return out;
}

const semId = () => Math.random().toString(36).slice(2, 10);
// d = { db, q, findProject, norm, Fail }
export async function callMaq(name, a, d) {
  const { db, q, findProject, norm } = d; const bad = (m) => { throw new d.Fail(m); }; const seguro = (f) => { try { return f(); } catch (e) { return bad(e.message); } };
  if (name === 'guia_maquetes') return GUIA;
  if (name === 'medir_sala') return seguro(() => medir(a));
  if (!MAQ_TOOLS.some((t) => t.name === name)) return null;
  let sala = null, avisos = [];
  if (name === 'criar_maquete') { sala = seguro(() => lerSala(a.sala, a.valores || {})); const e = checkRoom(sala); if (e.length) bad(`A descrição da sala tem problemas:\n- ${e.join('\n- ')}`); avisos = avisosSala(sala); }
  const p = await findProject(db, a.projeto); const locs = await q(db.from('locations').select('id, name, position').eq('project_id', p.id).order('position')); const maps = (await q(db.from('boards').select('id, title, data, updated_at').eq('project_id', p.id).eq('kind', 'lightmap').order('created_at'))).filter((b) => b.data?.location_id && !b.data?.shot_id && !b.data?.scene_id);
  const sets = (b) => (b.data?.items || []).filter((x) => x.kind === 'set'); const mapOf = (l) => maps.filter((b) => b.data.location_id === l.id).sort((x, y) => sets(y).length - sets(x).length)[0] || null; const url = (b) => `${SITE}#/p/${p.id}/f/${b.id}`;
  const find = () => { const n = norm(a.decor); if (!n) bad('Falta o décor.'); const ex = locs.filter((l) => l.id === a.decor || norm(l.name) === n); if (ex.length) return ex[0]; const pt = locs.filter((l) => norm(l.name).includes(n)); if (pt.length > 1) bad(`Há vários décors com "${a.decor}": ${pt.map((l) => l.name).join('; ')}. Diz qual.`); return pt[0] || null; };
  const lista = () => locs.map((l) => { const b = mapOf(l); return `- ${l.name} (id ${l.id})${b && sets(b).length ? ` · maquete com ${sets(b).length} peças: ${url(b)}` : ' · sem maquete'}`; }).join('\n') || '- nenhum';
  const gravar = async (b, data) => { const r = await q(db.from('boards').update({ data, updated_at: new Date().toISOString() }).eq('id', b.id).eq('updated_at', b.updated_at).select('id')); if (!r?.length) bad('Não gravei: a maquete foi mudada por outra pessoa neste momento, ou não tens permissão para editar este projeto.'); };
  if (name === 'ver_maquete') {
    if (!a.decor) return `Décors de ${p.name}:\n${lista()}`; const l = find(); if (!l) bad(`Não encontrei o décor "${a.decor}" em ${p.name}. Há:\n${lista()}`); const b = mapOf(l); if (!b || !sets(b).length) return `O décor "${l.name}" ainda não tem maquete.`;
    return `Maquete de "${l.name}": ${url(b)}\n${b.data.sala ? `\nDescrição usada (o que a pessoa mudou depois à mão no Studio não está aqui):\n${JSON.stringify({ ...b.data.sala, modelos: undefined, moveis: (b.data.sala.moveis || []).map((m) => ({ ...m, modelo: undefined })) })}${b.data.sala.modelos ? '\n(As formas modeladas não vêm aqui. Se substituíres a sala, os móveis com o mesmo nome ficam com a forma que têm. Para mudar só uma peça, usa por_adereco.)' : ''}\n` : ''}\nPeças que lá estão agora (x, y = centro; m):\n${sets(b).slice(0, 300).map((s) => `- ${s.piece}${s.name ? ` "${s.name}"` : ''}: (${s.x}, ${s.y}) rot ${s.rot || 0}, ${s.w}×${s.h}${s.ht ? `×${s.ht}` : ''}${s.base ? `, a ${s.base} do chão` : ''}${s.parts ? ', modelada' : ''}${s.mat ? `, ${s.mat}` : ''}${s.col ? ` ${s.col}` : ''}`).join('\n')}`;
  }
  let l = find();
  if (name === 'repor_maquete') { const b = l && mapOf(l); const ant = b?.data?.anterior; if (!ant?.items) bad('Não há maquete anterior para repor neste décor.'); await gravar(b, { ...b.data, items: ant.items, sala: ant.sala || null, anterior: { items: b.data.items, sala: b.data.sala || null } }); return `Repus a maquete anterior de "${l.name}": ${url(b)}`; }
  const resumo = `${n2(Math.abs(area(sala.cantos)))} m², pé-direito ${n2(sala.altura)} m, ${sala.cantos.length} cantos, ${sala.aberturas.length} aberturas, ${sala.moveis.length} móveis`; const av = avisos.length ? `\n\nConfirma:\n- ${avisos.join('\n- ')}` : '';
  if (!l && !a.criar_decor) bad(`O décor "${a.decor}" não existe em ${p.name}. Há:\n${lista()}\nPara o criar, repete com criar_decor: true (confirma antes com a pessoa).`);
  let b = l && mapOf(l); const tem = b && sets(b).length;
  if (a.so_conferir) return `A descrição está bem: ${resumo}. Ainda não guardei nada.${l ? '' : ` O décor "${a.decor}" vai ser criado.`}${tem ? ` ATENÇÃO: o décor já tem uma maquete (${tem} peças).` : ''}${av}`;
  if (tem && !a.substituir) bad(`O décor "${l.name}" já tem uma maquete (${tem} peças): ${url(b)}\nNão mexi. Se a pessoa quiser trocá-la, repete com substituir: true (a que lá está fica guardada).`);
  const items = seguro(() => roomItems(sala, { id: semId })); let novo = '';
  if (!l) { l = await q(db.from('locations').insert({ project_id: p.id, name: String(a.decor).trim().slice(0, 120), position: locs.length }).select('id, name').single()); novo = ' (décor novo)'; }
  if (b && tem) for (const it of items) { if (it.parts || !it.name) continue; const o = sets(b).find((x) => x.parts && norm(x.name || '') === norm(it.name)); if (o) { it.parts = o.parts; it.pd = o.pd; } } // a forma modelada mantém-se
  if (b) { const resto = (b.data.items || []).filter((x) => x.kind !== 'set' && !x.mq); await gravar(b, { ...b.data, items: [...items, ...resto], sala, ...(tem ? { anterior: { items: b.data.items, sala: b.data.sala || null } } : {}) }); }
  else b = await q(db.from('boards').insert({ project_id: p.id, kind: 'lightmap', title: `Montagem base — ${l.name}`, group_id: (p.departments || []).some((x) => x.id === 'imagem') ? 'imagem' : null, data: { items, location_id: l.id, sala } }).select('id').single());
  return `Maquete de "${l.name}"${novo} em ${p.name}: ${resumo}.\nVer: ${url(b)} (botão 3D)\n${tem ? 'A maquete anterior ficou guardada (repor_maquete). Os mapas de luz já feitos ficam com a sala antiga.\n' : ''}Os mapas de luz novos dos planos e cenas passados neste décor abrem já com a sala; nos que já existiam sem paredes aparece o botão "Trazer a sala do décor".${av}`;
}

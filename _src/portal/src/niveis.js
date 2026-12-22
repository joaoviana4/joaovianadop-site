// Níveis de detalhe de uma recriação feita com o Claude (guia do Studio e conector). Os tempos são por alto: "treinos" diz
// quantas recriações cronometradas há por trás de cada um; quando houver mais, põe-se aqui a mediana.
export const NIVEIS = [
  { id: 'rapido', l: 'Rápido', tempo: '5 a 10 min', uso: 'baixo', treinos: 0, faz: 'a sala medida, com os móveis em blocos', pede: 'Nível rápido: a sala medida e os móveis em blocos simples.' },
  { id: 'equilibrado', l: 'Equilibrado', tempo: '15 a 25 min', uso: 'médio', treinos: 0, faz: 'os móveis principais com a forma certa', pede: 'Nível equilibrado: a sala medida e os móveis principais modelados; o resto em blocos.' },
  { id: 'maximo', l: 'Máximo detalhe', tempo: '45 min a 1 hora', uso: 'muito alto', treinos: 1, faz: 'tudo modelado, com adereços, luzes da casa e comparação com as fotos', pede: 'Nível máximo: tudo modelado, com os adereços e as luzes da casa, comparado com as fotos até bater certo.' },
];

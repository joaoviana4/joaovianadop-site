// Cara a partir de uma foto (pessoas realistas do mapa de luz): o MediaPipe Face Mesh (Google, Apache-2.0) encontra 478 pontos
// da cara numa foto de frente, no próprio browser (a foto não sai do computador nem fica guardada); daqui saem proporções
// (largura da cara e do maxilar, olhos, nariz, boca, queixo…) que se comparam com as da pessoa da ara3d sem mexer, e um
// pequeno cálculo (mínimos quadrados com limites) escolhe os deslizadores de cara do MakeHuman que mais se aproximam.
// As sensibilidades (CAL) foram medidas a renderizar a própria pessoa da ara3d com cada deslizador e a passar o MediaPipe
// por cima (test/cara-calibrar.mjs). Fica parecido, não é um scan.

// ---------- proporções a partir dos pontos ----------
// lm: pontos [x, y, z] normalizados (0..1) do MediaPipe; w, h: tamanho da imagem em píxeis
export function faceFeatures(lm, w, h) {
  const p = (i) => [lm[i][0] * w, lm[i][1] * h];
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const eR = mid(p(33), p(133)), eL = mid(p(362), p(263));
  const ang = Math.atan2(eL[1] - eR[1], eL[0] - eR[0]); const c = Math.cos(-ang), s = Math.sin(-ang); const o = mid(eR, eL);
  const D = Math.hypot(eL[0] - eR[0], eL[1] - eR[1]) || 1;
  // tudo rodado para os olhos ficarem na horizontal e medido em "distâncias entre os olhos"
  const q = (i) => { const [x, y] = p(i); const dx = x - o[0], dy = y - o[1]; return [(dx * c - dy * s) / D, (dx * s + dy * c) / D]; };
  const dx = (a, b) => Math.abs(q(a)[0] - q(b)[0]), dy = (a, b) => Math.abs(q(a)[1] - q(b)[1]);
  const yaw = (q(454)[0] - q(1)[0]) / Math.max(1e-6, q(1)[0] - q(234)[0]);   // 1 = de frente
  return {
    F: {
      faceW: dx(234, 454), faceH: dy(10, 152), jawW: dx(172, 397), jawW2: dx(58, 288), lowJaw: dx(150, 379), chinW: dx(176, 400),
      eyeW: (dx(33, 133) + dx(362, 263)) / 2, eyeOpen: (dy(159, 145) + dy(386, 374)) / 2, eyeIn: dx(133, 362),
      noseW: dx(129, 358), alarW: dx(64, 294), nostril: dx(98, 327), noseL: dy(168, 2), noseTip: dy(168, 1),
      mouthW: dx(61, 291), upLip: dy(0, 13), lowLip: dy(14, 17), lipsH: dy(0, 17), chinH: dy(17, 152), philtrum: dy(2, 0),
      forehead: dy(10, 168), browEye: (dy(105, 159) + dy(334, 386)) / 2, browSpan: dx(70, 300), cheekLow: dx(123, 352), midFace: dy(168, 0),
    },
    yaw, roll: (ang * 180) / Math.PI, D,
  };
}

// ---------- calibração (medida; ver o comentário no topo) ----------
// feats: proporções usadas; sig: incerteza de cada uma (fração do valor da pessoa base: expressão, lente, a própria malha);
// sliders: deslizadores do MakeHuman; uni: 1 = só de 0 a 1; k.f / k.m: proporções da pessoa base (F0) e quanto mudam por unidade (J)
export const CAL = {"feats":["faceW","faceH","jawW","jawW2","lowJaw","chinW","eyeW","eyeOpen","eyeIn","noseW","alarW","nostril","noseL","noseTip","mouthW","upLip","lowLip","lipsH","chinH","philtrum","forehead","browEye","browSpan","cheekLow","midFace"],"sig":[0.02,0.03,0.03,0.03,0.03,0.04,0.03,0.1,0.03,0.03,0.03,0.03,0.03,0.03,0.03,0.12,0.12,0.08,0.05,0.08,0.08,0.1,0.04,0.03,0.03],"sliders":["head/head-scale-horiz","head/head-scale-vert","head/head-fat","head/head-oval","head/head-round","head/head-square","head/head-triangular","head/head-invertedtriangular","chin/chin-height","chin/chin-jaw-drop","chin/chin-bones","nose/nose-scale-horiz","nose/nose-scale-vert","nose/nose-nostrils-width","mouth/mouth-scale-horiz","mouth/mouth-scale-vert","mouth/mouth-upperlip-volume","mouth/mouth-lowerlip-volume","mouth/mouth-trans:down|up","eyes/eye-scale","eyes/eye-trans","eyes/eye-height2","forehead/forehead-scale-vert","eyebrows/eyebrows-trans:down|up"],"uni":[0,0,0,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"k":{"f":{"F0":[2.1761,2.5423,1.764,1.9464,1.2592,0.7303,0.4551,0.148,0.5449,0.6449,0.5953,0.5226,0.7626,0.6702,0.7684,0.083,0.1326,0.2179,0.5445,0.2621,0.7552,0.2616,1.8512,1.9447,1.0247],"J":[[-0.0382,-0.4067,-0.036,-0.0411,-0.0398,-0.0327,-0.022,-0.0298,0.022,-0.0186,-0.021,-0.022,-0.1297,-0.1238,0.0153,-0.0143,-0.0309,-0.047,-0.0787,-0.0494,-0.1019,-0.033,-0.0227,-0.0215,-0.1791],[0.0244,0.4332,0.0262,0.0262,0.0309,0.0268,0.0033,0.0187,-0.0033,0.018,0.0221,0.0227,0.1348,0.1253,0.0109,0.0157,0.0284,0.0451,0.0995,0.0484,0.1053,0.0389,0.003,0.0055,0.1832],[0.0908,0.0042,0.1498,0.1615,0.0841,0.0316,-0.0014,-0.0096,0.0014,0.0179,0.0151,0.0137,-0.0091,-0.0199,-0.0004,-0.0002,-0.0053,-0.0047,0.0161,0.0126,-0.0107,0.0048,0.0066,0.0861,0.0035],[0.2,-0.0204,0.0727,0.1087,0.0091,-0.0086,-0.0134,-0.0066,0.0134,-0.0104,-0.0183,-0.0137,0.0031,0.0115,-0.037,-0.0041,-0.0021,-0.0076,-0.0262,-0.0154,0.0256,-0.0023,0.0418,0.1264,-0.0122],[0.1933,-0.0498,0.0862,0.127,0.0118,-0.0098,-0.0244,-0.0109,0.0244,-0.0216,-0.0314,-0.0269,-0.0275,-0.0321,-0.0311,-0.0028,-0.0077,-0.0119,-0.0147,0.0003,0.0041,-0.0003,0.0257,0.1268,-0.0273],[0.0626,0.0648,0.1347,0.1301,0.0891,0.0344,0.0017,-0.0052,-0.0017,0.0311,0.0312,0.0255,0.0032,-0.0097,-0.0025,0.0003,-0.0195,-0.0221,0.0391,0.0209,0.0236,0.0101,0.0373,0.078,0.0242],[0.1271,0.0274,0.2001,0.2225,0.1082,0.0414,0.0026,-0.006,-0.0026,0.031,0.0251,0.0205,-0.0061,-0.021,-0.0148,-0.0054,0.0005,-0.0034,0.0177,0.0196,-0.0004,0.0098,0.0328,0.1401,0.0134],[0.0115,0.0072,-0.0795,-0.0683,-0.0501,-0.013,0.0006,0.0038,-0.0006,-0.0203,-0.0248,-0.022,-0.0028,-0.0015,-0.0981,-0.0012,0.0191,0.015,-0.0104,0.0062,-0.0007,-0.0045,0.0095,-0.0157,0.0034],[0.0003,0.2129,0.0175,0.0044,0.0669,0.0604,0.0005,-0.0037,-0.0005,0.0241,0.0291,0.0287,0.0066,-0.0028,0.0159,0.0007,0.0142,0.0157,0.1887,0.0028,-0.0008,0.0013,0.0097,-0.0084,0.0093],[0.0056,0.0171,0.0116,0.0093,0.0171,0.0121,0.0035,-0.0011,-0.0035,0.0083,0.0103,0.0086,0.0032,0.0022,0.0028,0.0002,-0.0018,-0.0016,0.0116,0.0029,0.001,0.0015,0.0079,0.0042,0.0061],[0.0245,0.0105,0.0593,0.0556,0.0435,0.0185,0.0002,0.0021,-0.0002,0.0063,0.0063,0.0056,0.0019,-0.0003,-0.0032,-0.0,-0.0022,-0.0029,0.0113,0.0021,-0.0019,0.001,0.0091,0.0253,0.004],[-0.0007,-0.024,0.0063,0.0071,0.008,0.0078,0.0,0.0006,-0.0,0.0102,0.0087,0.0072,-0.011,-0.0112,0.0014,-0.0003,0.0033,0.0037,-0.0043,0.0011,-0.0135,-0.0031,0.0007,0.0034,-0.0099],[0.0162,0.0494,0.0145,0.0162,-0.0083,-0.0173,0.0067,-0.0007,-0.0067,0.0118,0.0139,0.0156,0.044,0.0544,0.0166,0.0027,0.0062,0.0082,0.0025,-0.058,0.0526,0.0027,0.0154,0.023,-0.014],[-0.0041,-0.0185,0.0027,0.002,0.0034,0.0031,-0.005,0.0001,0.005,0.0035,0.0032,0.0035,-0.0089,-0.0075,-0.0023,0.0031,0.002,0.0057,-0.0011,-0.0047,-0.0094,-0.0023,-0.0051,-0.0024,-0.0137],[-0.021,-0.0033,-0.0147,-0.0176,-0.0117,-0.0058,0.0008,0.0006,-0.0008,0.0185,0.0212,0.0209,0.006,0.0078,0.1247,-0.0047,-0.0038,-0.0085,0.0066,-0.0114,0.0041,-0.0006,-0.0017,-0.0039,-0.0054],[-0.0111,-0.0105,-0.0115,-0.0087,-0.0077,-0.0039,-0.0043,-0.0018,0.0043,-0.0044,-0.0043,-0.0034,-0.0,0.0009,0.0197,0.0365,0.0263,0.0598,-0.0387,-0.0294,-0.0022,0.0013,-0.0078,-0.0091,-0.0294],[-0.0006,0.0013,0.0006,0.0012,-0.0039,-0.0034,-0.001,0.0021,0.001,0.0028,0.0026,0.0024,0.0039,0.005,0.0046,0.0111,-0.0104,0.0007,-0.0099,0.0038,0.0028,-0.001,-0.0012,0.003,0.0077],[0.003,0.0029,0.0045,0.007,0.0038,0.0021,-0.0028,0.0001,0.0028,0.0007,0.0007,0.0014,-0.0023,-0.0015,0.0079,-0.0058,0.0297,0.0217,-0.0117,-0.0044,-0.0005,-0.0,-0.0003,0.0045,-0.0066],[0.012,-0.032,0.0483,0.0401,0.0398,0.0202,0.0033,0.0027,-0.0033,0.0282,0.0308,0.0329,-0.0283,-0.0203,0.0123,-0.01,-0.0117,-0.0203,0.1236,-0.0864,-0.0207,-0.0085,0.0085,0.027,-0.1146],[0.0336,0.0301,0.0148,0.0194,0.0075,0.0007,0.0272,0.0161,-0.0272,-0.0054,-0.0067,-0.004,0.0124,0.0114,-0.0004,-0.0004,-0.002,-0.0024,0.0106,-0.0005,0.01,0.0142,0.0244,0.0205,0.0119],[-0.1902,-0.224,-0.1558,-0.1782,-0.096,-0.048,-0.0294,-0.0061,0.0294,-0.0243,-0.0218,-0.0201,-0.0687,-0.0624,-0.0587,-0.0078,-0.0122,-0.0194,-0.0528,-0.0229,-0.0601,-0.0202,-0.0977,-0.1371,-0.0916],[-0.0078,-0.0126,-0.0147,-0.0135,-0.0179,-0.0128,0.0012,0.0293,-0.0012,-0.0132,-0.0148,-0.0125,-0.0001,-0.0005,-0.0016,-0.001,-0.0009,-0.0011,-0.0035,-0.0044,-0.0034,-0.002,-0.0164,-0.0134,-0.0045],[0.0016,-0.0058,0.0005,-0.0022,-0.0019,-0.0025,0.006,0.003,-0.006,-0.0012,-0.0012,-0.0014,0.0024,0.0056,0.0031,-0.0003,-0.0004,-0.0014,-0.0087,-0.0038,0.0057,-0.0019,0.0083,0.0022,-0.0015],[-0.0161,-0.0016,-0.026,-0.0252,-0.0247,-0.0166,-0.0003,0.0035,0.0003,-0.0097,-0.0109,-0.0084,0.0119,0.0102,-0.0031,-0.0019,-0.0036,-0.0055,-0.0055,-0.0028,0.0003,0.0368,-0.0086,-0.0164,0.0091]]},"m":{"F0":[2.157,2.7296,1.7251,1.9038,1.2393,0.7267,0.4408,0.1332,0.5592,0.6705,0.6254,0.5514,0.8308,0.7455,0.807,0.0814,0.1416,0.2242,0.5763,0.2684,0.8298,0.2395,1.8141,1.9327,1.0993],"J":[[-0.0521,-0.3805,-0.0229,-0.0311,-0.0314,-0.0294,-0.0126,-0.0244,0.0126,-0.0202,-0.018,-0.0183,-0.1178,-0.103,0.002,-0.0127,-0.0317,-0.0441,-0.0678,-0.0631,-0.0876,-0.0271,-0.0255,-0.03,-0.181],[0.045,0.3996,0.0297,0.0315,0.0418,0.0386,0.0144,0.0275,-0.0144,0.0225,0.0237,0.0218,0.1246,0.1078,0.0036,0.0202,0.0391,0.0586,0.0782,0.0527,0.0856,0.0379,0.0259,0.0283,0.1773],[0.0647,0.031,0.1407,0.1452,0.0779,0.027,-0.0008,0.0007,0.0008,0.016,0.0124,0.0141,-0.0057,-0.0121,0.0041,-0.0039,-0.001,-0.0041,0.0355,0.0027,0.0026,-0.0011,0.0046,0.0782,-0.003],[0.1978,-0.0399,0.0802,0.1165,0.0307,0.0055,0.0109,0.0126,-0.0109,-0.03,-0.0352,-0.0311,-0.0159,-0.0103,-0.0145,-0.0008,-0.0002,-0.001,-0.0166,-0.0149,0.0085,-0.0041,0.0986,0.1168,-0.0308],[0.1895,-0.0789,0.1068,0.1446,0.0364,0.0028,-0.0037,0.0115,0.0037,-0.0304,-0.0368,-0.0305,-0.0207,-0.016,-0.0097,0.0049,-0.0076,-0.0043,-0.0115,-0.0297,-0.0127,-0.0038,0.0607,0.1241,-0.0504],[0.0613,0.0276,0.1647,0.1643,0.0986,0.0312,0.0061,0.0012,-0.0061,0.0036,0.0072,0.0065,-0.0028,-0.0081,0.0068,0.0008,-0.0046,-0.0054,0.0311,0.0014,0.0033,0.0004,0.0193,0.0622,-0.0014],[0.0974,-0.0309,0.2009,0.2137,0.1035,0.0289,-0.0044,-0.0021,0.0044,0.0124,0.0083,0.0107,-0.0144,-0.0197,0.0217,0.0036,-0.0032,-0.0011,0.0112,-0.0119,-0.0148,-0.0034,0.0119,0.1118,-0.0262],[0.0221,0.0077,-0.0492,-0.0392,-0.019,-0.0027,0.0004,0.0018,-0.0004,-0.0224,-0.0214,-0.0206,-0.0079,-0.0073,-0.0651,0.0089,0.0111,0.0169,-0.0029,0.0029,-0.0013,0.0064,0.031,-0.0129,-0.0051],[0.0254,0.204,0.0475,0.043,0.0637,0.0502,0.0066,-0.0001,-0.0066,0.0429,0.0443,0.0454,0.0173,0.0092,0.0365,0.0009,0.0095,0.0103,0.1682,0.0001,0.0081,0.0016,0.0144,0.0302,0.0174],[0.0019,0.0226,0.0044,0.0041,0.0091,0.0072,0.001,0.0007,-0.001,0.0078,0.0077,0.0076,0.002,0.0026,0.0019,0.001,0.0019,0.0029,0.0172,-0.001,0.0015,0.0001,0.0063,0.0049,0.001],[0.0284,0.0255,0.0707,0.071,0.0446,0.0168,0.0081,0.0003,-0.0081,0.0072,0.007,0.0067,0.0022,0.0011,-0.0009,-0.0004,-0.001,-0.0006,0.0195,-0.0016,0.006,-0.002,0.0138,0.0319,0.0007],[-0.0102,-0.018,-0.0033,-0.0044,-0.0027,-0.0005,-0.0054,-0.0063,0.0054,0.0149,0.0136,0.014,-0.0105,-0.0109,-0.0097,0.0003,0.0015,0.0019,-0.0066,0.0023,-0.005,0.0029,-0.0082,0.0046,-0.0083],[0.0102,0.0091,0.0121,0.0092,0.0018,-0.0085,0.0015,0.0063,-0.0015,0.0059,0.0088,0.0111,0.0303,0.0409,0.0042,-0.009,0.0039,-0.0051,-0.0027,-0.0472,0.0337,-0.0015,0.0056,0.0124,-0.0168],[-0.0027,-0.0013,-0.0004,0.0008,-0.003,-0.0016,0.0017,-0.003,-0.0017,0.005,0.0044,0.0055,-0.0052,-0.0064,-0.0034,0.0028,0.0033,0.0061,0.0023,0.0002,-0.0048,-0.0013,-0.009,0.0015,-0.005],[0.0036,0.0068,-0.0007,-0.0043,0.0022,0.0029,-0.0024,0.003,0.0024,0.0253,0.0275,0.0246,0.0051,0.0046,0.1481,-0.0066,-0.0062,-0.0128,0.0113,-0.0045,0.0077,0.0009,0.0136,0.0175,0.0006],[0.0159,0.0194,-0.0,0.006,-0.0004,0.0019,0.0094,0.0008,-0.0094,-0.0053,-0.0085,-0.0072,0.0003,-0.0026,-0.0069,0.0298,0.0317,0.0624,-0.0278,-0.0171,0.0016,-0.0009,0.0067,0.0056,-0.0168],[-0.0005,0.0005,-0.0047,-0.006,-0.0025,-0.0018,-0.0026,-0.0003,0.0026,0.0026,0.0023,0.0018,0.002,0.0031,0.0034,0.0045,-0.0039,0.0006,-0.0044,-0.0007,0.0029,0.0031,0.0036,0.0032,0.0013],[0.012,0.017,0.0072,0.0107,0.004,0.0013,0.0017,-0.0007,-0.0017,0.0008,0.0005,0.0006,0.003,0.0038,0.0131,-0.0001,0.0265,0.0256,-0.0078,-0.0082,0.0043,0.0015,0.0057,0.0058,-0.0052],[-0.0092,-0.0265,0.0253,0.0197,0.0203,0.0098,-0.0021,-0.0059,0.0021,0.0147,0.0193,0.0209,-0.0279,-0.0227,0.0234,-0.0074,0.0009,-0.0064,0.1163,-0.0867,-0.0217,-0.0015,-0.0113,0.0038,-0.1147],[0.0187,0.024,0.011,0.015,0.0028,-0.0014,0.0257,0.01,-0.0257,0.0004,-0.0009,-0.0001,0.0123,0.0105,0.0074,-0.0023,-0.0008,-0.003,0.0077,-0.0014,0.0083,0.008,0.0234,0.013,0.0109],[-0.2004,-0.2636,-0.1684,-0.1925,-0.1045,-0.0512,-0.03,-0.0094,0.03,-0.0359,-0.034,-0.0325,-0.0844,-0.0779,-0.0882,-0.0062,-0.0103,-0.0173,-0.0648,-0.0234,-0.0737,-0.0221,-0.1087,-0.1496,-0.1078],[-0.0027,0.0017,-0.0026,0.0004,-0.0104,-0.0095,0.0095,0.021,-0.0095,-0.0085,-0.0083,-0.0058,0.0113,0.0116,-0.0099,0.0013,-0.0005,0.0016,-0.0035,-0.0056,-0.0021,0.0042,-0.0068,-0.0059,0.0058],[-0.0215,-0.0165,-0.0079,-0.0119,-0.0017,-0.0007,-0.0032,-0.003,0.0032,0.0034,0.0054,0.0039,-0.0037,-0.0029,-0.013,0.0015,0.0004,0.0011,-0.0117,0.0014,-0.0037,0.0007,-0.0133,-0.0135,-0.0023],[-0.0011,0.0146,-0.0139,-0.0104,-0.0149,-0.0117,0.0037,0.0027,-0.0037,-0.0043,-0.0071,-0.0051,0.0158,0.0141,-0.0107,-0.0013,0.0007,-0.0006,-0.0068,0.0045,0.0017,0.0295,-0.0046,0.0027,0.0203]]}}};

const TAU = 0.6;    // o quanto se deixa cada deslizador afastar-se de 0 (sem prova forte, fica perto da pessoa base)
const SIG = 0.8;    // escala das incertezas (medida em circuito fechado: test/cara-calibrar.mjs)

// deslizadores que melhor explicam as proporções medidas: mínimos quadrados com pesos e limites (gradiente projetado)
export function solveFace(F, kind = 'f', { strength = 1, tau = TAU, sig = SIG } = {}) {
  const C = CAL.k[kind] || CAL.k.f, n = CAL.sliders.length, m = CAL.feats.length;
  const w = CAL.feats.map((f, j) => 1 / (CAL.sig[j] * sig * C.F0[j]));
  const d = CAL.feats.map((f, j) => (F[f] == null ? 0 : F[f] - C.F0[j]) * w[j]);
  const A = C.J.map((col) => col.map((v, j) => v * w[j]));   // A[i][j]: deslizador i, proporção j
  // H = Aᵀ·A + I/τ²  e  b = Aᵀ·d
  const H = Array.from({ length: n }, (_, a) => Array.from({ length: n }, (_, b2) => { let t = 0; for (let j = 0; j < m; j++) t += A[a][j] * A[b2][j]; return t + (a === b2 ? 1 / (tau * tau) : 0); }));
  const b = A.map((col) => col.reduce((t, v, j) => t + v * d[j], 0));
  // passo: 1 / maior valor próprio de H (método da potência)
  let v = Array(n).fill(1), L = 1;
  for (let it = 0; it < 40; it++) { const hv = H.map((r) => r.reduce((t, x, j) => t + x * v[j], 0)); L = Math.hypot(...hv); v = hv.map((x) => x / L); }
  const lo = CAL.uni.map((u) => (u ? 0 : -1));
  let s = Array(n).fill(0), y = s.slice(), tk = 1;
  for (let it = 0; it < 600; it++) {
    const g = H.map((r, i) => r.reduce((t, x, j) => t + x * y[j], 0) - b[i]);
    const s2 = y.map((x, i) => Math.max(lo[i], Math.min(1, x - g[i] / L)));
    const t2 = (1 + Math.sqrt(1 + 4 * tk * tk)) / 2;
    y = s2.map((x, i) => x + ((tk - 1) / t2) * (x - s[i])); s = s2; tk = t2;
  }
  const out = {};
  CAL.sliders.forEach((id, i) => { const x = Math.round(s[i] * strength * 100) / 100; if (Math.abs(x) >= 0.03) out[id] = Math.max(lo[i], Math.min(1, x)); });
  return out;
}

// ---------- proporções guardadas (no mapa só ficam estes números, nunca a foto) ----------
export const fpObj = (arr) => Object.fromEntries(CAL.feats.map((f, j) => [f, arr?.[j]]));
// os deslizadores para uma pessoa: das proporções guardadas, para mulher ou homem, com a força escolhida
export const faceMods = (L) => (Array.isArray(L?.fp) && L.fp.length === CAL.feats.length ? solveFace(fpObj(L.fp), L.k === 'm' ? 'm' : 'f', { strength: L.fs ?? 1 }) : null);

// o que se nota na cara, em palavras (comparado com a pessoa base)
const WORDS = {
  faceW: ['cara mais larga', 'cara mais estreita'], faceH: ['cara mais comprida', 'cara mais curta'], jawW: ['maxilar mais largo', 'maxilar mais estreito'],
  chinW: ['queixo mais largo', 'queixo mais fino'], chinH: ['queixo mais alto', 'queixo mais curto'], eyeW: ['olhos maiores', 'olhos mais pequenos'],
  eyeOpen: ['olhos mais abertos', 'olhos mais fechados'], eyeIn: ['olhos mais afastados', 'olhos mais juntos'], noseW: ['nariz mais largo', 'nariz mais estreito'],
  noseL: ['nariz mais comprido', 'nariz mais curto'], mouthW: ['boca mais larga', 'boca mais pequena'], lipsH: ['lábios mais grossos', 'lábios mais finos'],
  forehead: ['testa mais alta', 'testa mais baixa'],
};
export function faceWords(fp, kind = 'f') {
  const C = CAL.k[kind] || CAL.k.f, F = fpObj(fp);
  return CAL.feats.map((f, j) => ({ f, z: (F[f] - C.F0[j]) / (CAL.sig[j] * SIG * C.F0[j]) }))
    .filter((x) => WORDS[x.f] && Math.abs(x.z) >= 1.2).sort((a, b) => Math.abs(b.z) - Math.abs(a.z)).slice(0, 5)
    .map((x) => WORDS[x.f][x.z > 0 ? 0 : 1]);
}

// ---------- MediaPipe Face Mesh (vem do jsDelivr só quando se usa; os pontos são calculados no browser) ----------
const FM_VER = '0.4.1633559619';
const fmBase = () => { try { return localStorage.getItem('facemesh-base') || `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh@${FM_VER}/`; } catch { return `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh@${FM_VER}/`; } };
let meshP = null;
export function loadMesh() {
  if (meshP) return meshP;
  const base = fmBase();
  meshP = new Promise((res, rej) => {
    const go = () => { try { const fm = new window.FaceMesh({ locateFile: (f) => base + f }); fm.setOptions({ maxNumFaces: 1, refineLandmarks: true, minDetectionConfidence: 0.4, minTrackingConfidence: 0.4 }); fm.initialize().then(() => res(fm), rej); } catch (e) { rej(e); } };
    if (window.FaceMesh) return go();
    const s = document.createElement('script'); s.src = base + 'face_mesh.js'; s.crossOrigin = 'anonymous';
    s.onload = go; s.onerror = () => rej(new Error('Não foi possível carregar o MediaPipe (sem rede?).'));
    document.head.appendChild(s);
  });
  meshP = limit(meshP, 40000, 'O leitor de caras não arrancou.');
  meshP.catch(() => { meshP = null; });
  return meshP;
}
// nada fica pendurado para sempre: se a placa gráfica se foi abaixo, o leitor deixa de responder sem dar erro
export const limit = (p, ms, msg) => { let t; return Promise.race([p, new Promise((_, no) => { t = setTimeout(() => no(new Error(msg)), ms); })]).finally(() => clearTimeout(t)); };
export const dropMesh = () => { const p = meshP; meshP = null; p?.then((fm) => fm.close?.()).catch(() => {}); };
export const loadImage = (file) => new Promise((res, rej) => { const u = URL.createObjectURL(file); const im = new Image(); im.onload = () => res(im); im.onerror = () => { URL.revokeObjectURL(u); rej(new Error('Esta imagem não abre. Usa um JPG ou PNG.')); }; im.src = u; });

// foto → { canvas, lm, fp, words, warn } ou { error }
export async function analyzePhoto(file, kind = 'f') {
  const im = await loadImage(file);
  const k = Math.min(1, 1280 / Math.max(im.naturalWidth, im.naturalHeight));
  const canvas = document.createElement('canvas'); canvas.width = Math.round(im.naturalWidth * k); canvas.height = Math.round(im.naturalHeight * k);
  canvas.getContext('2d').drawImage(im, 0, 0, canvas.width, canvas.height); URL.revokeObjectURL(im.src);
  const fm = await loadMesh();
  const lm = await limit(new Promise((res, no) => { fm.reset(); fm.onResults((r) => res(r.multiFaceLandmarks?.[0]?.map((p) => [p.x, p.y, p.z]) || null)); fm.send({ image: canvas }).catch(no); }), 20000, 'O leitor de caras não respondeu.');
  if (!lm) return { canvas, error: 'Não encontrei uma cara nesta foto. Usa uma foto de frente, com a cara inteira à vista e boa luz.' };
  const r = faceFeatures(lm, canvas.width, canvas.height);
  const warn = [];
  if (r.yaw < 0.78 || r.yaw > 1.28) warn.push('A cara está um pouco de lado: com uma foto de frente fica mais fiel.');
  if (Math.abs(r.roll) > 20) warn.push('A cabeça está inclinada; foi endireitada para medir.');
  if (r.D < 40) warn.push('A cara é pequena na foto: uma foto mais perto dá mais detalhe.');
  const fp = CAL.feats.map((f) => Math.round(r.F[f] * 10000) / 10000);
  return { canvas, lm, fp, words: faceWords(fp, kind), warn };
}
// desenha a foto com os pontos principais (olhos, nariz, boca, contorno)
export const KEY_POINTS = [10, 338, 297, 332, 284, 251, 389, 356, 454, 323, 361, 288, 397, 365, 379, 378, 400, 377, 152, 148, 176, 149, 150, 136, 172, 58, 132, 93, 234, 127, 162, 21, 54, 103, 67, 109, 33, 133, 159, 145, 362, 263, 386, 374, 168, 1, 2, 98, 327, 129, 358, 61, 291, 0, 13, 14, 17];

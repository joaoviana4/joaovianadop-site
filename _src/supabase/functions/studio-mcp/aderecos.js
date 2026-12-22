// Adereços modelados pelo Claude: guia, desenho de controlo (PNG feito aqui, sem GPU) e gravação numa maquete.
import * as THREE from 'npm:three@0.180.0';
import { MATS } from '../../../portal/src/setgeo.js';
import { cleanParts, buildParts, bounds, SHAPES } from '../../../portal/src/propgeo.js';

export const PARTES = { type: 'array', maxItems: 80, description: 'As partes da peça (ver guia_aderecos).', items: { type: 'object', additionalProperties: true, properties: { forma: { type: 'string', enum: SHAPES }, nome: { type: 'string' }, material: { type: 'string', enum: Object.keys(MATS) }, cor: { type: 'string', description: '#rrggbb' } }, required: ['forma'] } };
const NUM = { type: 'number' };
export const AD_TOOLS = [
  { name: 'guia_aderecos', description: 'LÊ PRIMEIRO, sempre que a pessoa quiser que um móvel ou adereço pareça mesmo o que é (candeeiro, mesa de cabeceira, cadeira, sofá…), em vez de uma caixa. Explica como modelar uma peça por partes, com medidas e materiais, com exemplos.', inputSchema: { type: 'object', properties: {} }, annotations: { readOnlyHint: true } },
  { name: 'desenhar_adereco', description: 'Desenha uma peça modelada por partes e devolve a imagem (dois ângulos) e as medidas, para a veres e corrigires antes de a pôr no Studio. Não guarda nada.', inputSchema: { type: 'object', properties: { partes: PARTES }, required: ['partes'] }, annotations: { readOnlyHint: true } },
  { name: 'por_adereco', description: 'Põe uma peça modelada na maquete de um décor: dá forma a um móvel que já lá está (pelo nome) ou junta um novo. Muda-a também nos mapas de luz dos planos que têm esse móvel. Confirma com a pessoa o projeto, o décor e a peça.', inputSchema: { type: 'object', properties: {
    projeto: { type: 'string', description: 'O projeto: o id ou o nome.' }, decor: { type: 'string' }, peca: { type: 'string', description: 'O nome do móvel (como aparece em ver_maquete). Se houver vários com o mesmo nome, mudam todos.' }, partes: PARTES,
    ajustar_medidas: { type: 'boolean', description: 'Passar o móvel para as medidas da peça modelada. Por omissão fica com as que tem e a peça estica até lá.' },
    nova: { type: 'object', description: 'Só para juntar uma peça que ainda não existe: onde fica (centro, em metros, nos eixos da maquete).', properties: { x: NUM, y: NUM, rot: { type: 'number', description: 'Graus. Com 0, a frente da peça aponta para y a crescer (para baixo na planta).' }, base: { type: 'number', description: 'Distância ao chão (ex.: a altura da mesa onde assenta).' } }, required: ['x', 'y'] },
    voltar_a_caixa: { type: 'boolean', description: 'Tirar a forma modelada e voltar ao bloco simples.' } }, required: ['projeto', 'decor', 'peca'] } },
];

export const GUIA_AD = `# Modelar móveis e adereços por partes

Uma peça é uma lista de partes. O objetivo é que se reconheça logo e que a luz bata nela como na verdadeira: proporções certas, arestas um pouco redondas e o material certo contam mais do que o pormenor. 4 a 15 partes chegam quase sempre.

**Antes:** se a pessoa pediu uma sala inteira, o nível de detalhe já está combinado (guia_maquetes).

**1. Olha.** Se houver fotos, diz para ti de que partes a peça é feita, de cima a baixo, e a medida de cada uma. Sem fotos, usa medidas normais: mesa 0.75 de altura; mesa de cabeceira 0.45×0.40×0.55; assento 0.43–0.46; cadeira 0.80–0.95; sofá 0.85 (assento 0.42, fundo 0.90); cama 0.50 até ao colchão; candeeiro de mesa 0.40–0.60; de pé 1.50–1.70; puxador 0.02–0.12.

**2. Eixos da peça (metros).** x = largura, y = fundo, z = para cima, a partir da base da peça. (0, 0) é o centro. A FRENTE é y positivo; as costas ficam em y negativo. x, y de uma parte = centro; z = o ponto mais baixo dela.

**3. Formas.**
- caixa: largura, fundo, altura, raio (arestas redondas: madeira 0.003–0.01, colchões e almofadas 0.04–0.10; não pode passar de metade do lado mais fino)
- cilindro: raio, altura; raioTopo para afunilar; oco: true para abajures e copos (sem tampas); eixo: "x" ou "y" para o deitar
- esfera: largura, e fundo e altura se for achatada (almofadas, lâmpadas, puxadores)
- almofada: largura, altura e fundo (a espessura ao meio); fica de pé, usa "roda" para a encostar ou deitar
- torneado: perfil [[raio, altura], …] de baixo para cima, roda à volta do eixo; curvo: false para arestas vivas. Para jarras, bases de candeeiro, pés torneados, pratos, campânulas
- tubo: caminho [[x, y, z], …] e raio; curvo: true para dobrar suave; fechado: true para aros. Para pernas, estruturas de metal, cadeiras curvas, fios, puxadores
- placa: contorno [[a, b], …] e espessura, com raio para as arestas; plano "xz" (de frente: a = x, b = z), "yz" (de lado: a = y, b = z) ou "xy" (vista de cima). Para cabeceiras, braços de sofá, tampos com recortes. O contorno já inclui a altura.
Em todas: x, y, z, roda [x, y, z] em graus, material, cor, nome.

**4. Repetir.** espelho "x", "y" ou "xy" copia para o outro lado (4 pés = uma parte em x, y com espelho "xy"). repete {n, dx, dy, dz} põe em fila (gavetas, ripas, livros); repete {n, volta: 360} põe em roda à volta do centro da peça (braços de um lustre).

**5. Materiais.** O material decide como a luz reflete; a cor é a do objeto em luz neutra (desconta a luz da foto). ${Object.entries(MATS).map(([k, v]) => `${k} (${v.l})`).join(', ')}.
pedra_bruta é para paredes, muros e chão (tem juntas); em peças pequenas usa pedra ou granito.
aceso: true numa lâmpada ou abajur fá-lo brilhar na imagem (ou um número entre 0 e 1: luzinhas de cor 0.5, ecrãs 0.7, para a cor não queimar). É só o aspeto: para iluminar a cena, junta a mesma luz em "luzes" (criar_maquete).

**6. Vê e corrige.** Chama desenhar_adereco e olha para a imagem: reconhece-se? As partes tocam-se? Está virada para a frente? Corrige uma ou duas vezes e só depois por_adereco. Para uma sala inteira, usa "modelos" em criar_maquete (nome → partes) e "modelo" em cada móvel, para as cadeiras iguais partilharem a mesma forma.

**7. No fim** diz à pessoa o que ficou a olho. Peças que assentam noutras: base = altura do tampo.

## Exemplos
Mesa de cabeceira (0.50×0.42×0.56): [{"forma":"caixa","nome":"corpo","z":0.16,"largura":0.46,"fundo":0.38,"altura":0.38,"raio":0.008,"material":"madeira","cor":"#7a4a28"},{"forma":"caixa","nome":"tampo","z":0.54,"largura":0.5,"fundo":0.42,"altura":0.022,"raio":0.005,"material":"pedra"},{"forma":"caixa","nome":"gavetas","y":0.186,"z":0.18,"largura":0.42,"fundo":0.018,"altura":0.155,"raio":0.004,"material":"madeira","cor":"#8a5630","repete":{"n":2,"dz":0.175}},{"forma":"esfera","nome":"puxadores","y":0.208,"z":0.247,"largura":0.024,"material":"latao","repete":{"n":2,"dz":0.175}},{"forma":"cilindro","nome":"pés","x":0.19,"y":0.15,"raio":0.01,"raioTopo":0.018,"altura":0.16,"material":"madeira","cor":"#7a4a28","espelho":"xy"}]
Candeeiro de mesa (0.28×0.28×0.45): [{"forma":"torneado","nome":"base","perfil":[[0,0],[0.055,0],[0.06,0.008],[0.03,0.022],[0.05,0.06],[0.068,0.11],[0.055,0.17],[0.022,0.215],[0.014,0.235],[0,0.236]],"material":"porcelana","cor":"#2f5d62"},{"forma":"cilindro","nome":"haste","z":0.23,"raio":0.006,"altura":0.09,"material":"latao"},{"forma":"cilindro","nome":"abajur","z":0.27,"raio":0.14,"raioTopo":0.085,"altura":0.18,"oco":true,"material":"papel","cor":"#f0d9b0","aceso":true}]
Cadeira (0.42×0.48×0.91): [{"forma":"caixa","nome":"assento","z":0.43,"largura":0.42,"fundo":0.4,"altura":0.035,"raio":0.012,"material":"palhinha"},{"forma":"tubo","nome":"pernas da frente","caminho":[[0.18,0.17,0],[0.17,0.16,0.43]],"raio":0.014,"material":"madeira","espelho":"x"},{"forma":"tubo","nome":"pernas de trás e costas","caminho":[[0.18,-0.22,0],[0.17,-0.17,0.44],[0.17,-0.2,0.7],[0.15,-0.25,0.88]],"curvo":true,"raio":0.014,"material":"madeira","espelho":"x"},{"forma":"tubo","nome":"arco","caminho":[[-0.15,-0.25,0.88],[0,-0.275,0.9],[0.15,-0.25,0.88]],"curvo":true,"raio":0.014,"material":"madeira"}]`;

// ---------- desenho de controlo ----------
const crcT = Uint32Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
const crc = (b) => { let c = 0xffffffff; for (const v of b) c = crcT[(c ^ v) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
async function png(rgb, W, H) {
  const raw = new Uint8Array(H * (W * 3 + 1)); for (let y = 0; y < H; y++) raw.set(rgb.subarray(y * W * 3, (y + 1) * W * 3), y * (W * 3 + 1) + 1); const z = new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer());
  const chunk = (t, d) => { const o = new Uint8Array(12 + d.length), v = new DataView(o.buffer); v.setUint32(0, d.length); for (let i = 0; i < 4; i++) o[4 + i] = t.charCodeAt(i); o.set(d, 8); v.setUint32(8 + d.length, crc(o.subarray(4, 8 + d.length))); return o; }; const h = new Uint8Array(13), v = new DataView(h.buffer); v.setUint32(0, W); v.setUint32(4, H); h[8] = 8; h[9] = 2;
  const p = [Uint8Array.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', h), chunk('IDAT', z), chunk('IEND', new Uint8Array(0))]; const o = new Uint8Array(p.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of p) { o.set(x, i); i += x.length; } return o;
}
export async function drawParts(parts) {
  const ms = buildParts(THREE, parts), b = bounds(THREE, ms); const S = 440, W = S * 2, big = new Float32Array(W * S * 3).fill(0.93), Z = new Float32Array(W * S).fill(-1e9); const c = [(b.x[0] + b.x[1]) / 2, (b.z[0] + b.z[1]) / 2, (b.y[0] + b.y[1]) / 2], R = Math.hypot(b.x[1] - b.x[0], b.z[1] - b.z[0], b.y[1] - b.y[0]) / 2 || 0.1, k = (S * 0.46) / R; const nr = (v) => { const l = Math.hypot(...v) || 1; return v.map((x) => x / l); }; const D = (p, q) => p[0] * q[0] + p[1] * q[1] + p[2] * q[2];
  [[0.55, 0.42, 1], [-1, 0.75, -0.62]].forEach((f0, side) => { // de frente e de trás, um pouco de cima
    const f = nr(f0), rt = nr([f[2], 0, -f[0]]), up = [f[1] * rt[2] - f[2] * rt[1], f[2] * rt[0] - f[0] * rt[2], f[0] * rt[1] - f[1] * rt[0]], key = nr([f[0] - rt[0] * 0.8, f[1] + 0.9, f[2] - rt[2] * 0.8]), hv = nr([key[0] + f[0], key[1] + f[1], key[2] + f[2]]), ox = side * S;
    for (const m of ms) {
      const M = MATS[m.mat] || { col: '#b9b4aa', r: 0.8 }, col = new THREE.Color(m.col || M.col), P = m.geo.attributes.position.array, N = m.geo.attributes.normal.array, sp = M.cc ? 0.5 * M.cc[0] : M.m ? 0.9 : 0.12 * (1 - M.r), pw = 6 + 160 * (1 - (M.cc ? M.cc[1] : M.r)) ** 3;
      for (let i = 0; i < P.length; i += 9) {
        const v = [0, 3, 6].map((o) => { const q = [P[i + o] - c[0], P[i + o + 1] - c[1], P[i + o + 2] - c[2]]; return [ox + S / 2 + D(q, rt) * k, S / 2 - D(q, up) * k, D(q, f)]; }); const A = (v[1][0] - v[0][0]) * (v[2][1] - v[0][1]) - (v[2][0] - v[0][0]) * (v[1][1] - v[0][1]); if (Math.abs(A) < 1e-9 || (A > 0 && !m.thin)) continue;
        const x0 = Math.max(ox, Math.floor(Math.min(v[0][0], v[1][0], v[2][0]))), x1 = Math.min(ox + S - 1, Math.ceil(Math.max(v[0][0], v[1][0], v[2][0]))), y0 = Math.max(0, Math.floor(Math.min(v[0][1], v[1][1], v[2][1]))), y1 = Math.min(S - 1, Math.ceil(Math.max(v[0][1], v[1][1], v[2][1])));
        for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const px = x + 0.5, py = y + 0.5; const w1 = ((px - v[0][0]) * (v[2][1] - v[0][1]) - (v[2][0] - v[0][0]) * (py - v[0][1])) / A, w2 = ((v[1][0] - v[0][0]) * (py - v[0][1]) - (px - v[0][0]) * (v[1][1] - v[0][1])) / A, w0 = 1 - w1 - w2; if (w0 < -1e-4 || w1 < -1e-4 || w2 < -1e-4) continue; const z = w0 * v[0][2] + w1 * v[1][2] + w2 * v[2][2], o = y * W + x; if (z <= Z[o]) continue; Z[o] = z;
          let n = nr([0, 1, 2].map((q) => w0 * N[i + q] + w1 * N[i + 3 + q] + w2 * N[i + 6 + q])); if (D(n, f) < 0) n = n.map((q) => -q); const l = m.glow ? 1.6 : 0.34 + 0.12 * n[1] + 0.75 * Math.max(0, D(n, key)), s = sp * Math.max(0, D(n, hv)) ** pw; [col.r, col.g, col.b].forEach((q, j) => { big[o * 3 + j] = q * l * (M.m ? 0.75 : 1) + s * (M.m ? 0.4 + q : 1); }); }
      }
    }
  });
  const rgb = new Uint8Array(W * S * 3); for (let y = 0; y < S; y++) for (let x = 0; x < W; x++) { const o = y * W + x, e = Z[o] > -1e8 && ((x < W - 1 && Math.abs(Z[o + 1] - Z[o]) > R * 0.12) || (y < S - 1 && Math.abs(Z[o + W] - Z[o]) > R * 0.12)) ? 0.45 : 1; for (let j = 0; j < 3; j++) rgb[o * 3 + j] = Math.min(255, 255 * Math.min(1, big[o * 3 + j] * e) ** (1 / 2.2)); }
  return { png: await png(rgb, W, S), b, tris: ms.reduce((n, m) => n + m.geo.attributes.position.count / 3, 0) };
}
const b64 = (u) => { let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s); };
const f2 = (v) => v.toFixed(2);
// partes soltas: as que não tocam em nenhuma outra (pelas caixas de cada uma, com 1 cm de folga)
export function loose(parts) { const B = parts.map((p) => bounds(THREE, buildParts(THREE, [p]))); const t = (a, b) => ['x', 'y', 'z'].every((k) => a[k][0] <= b[k][1] + 0.01 && b[k][0] <= a[k][1] + 0.01); return parts.length < 2 ? [] : parts.map((_, i) => i).filter((i) => !B.some((b, j) => j !== i && t(B[i], b))); }
export const limpar = (list, Fail) => { const r = cleanParts(list, MATS); if (r.errors.length) throw new Fail(`Corrige as partes:\n- ${r.errors.join('\n- ')}`); return r.parts; };
const medidas = (b) => [b.x[1] - b.x[0], b.y[1] - b.y[0], b.z[1]].map((v) => Math.round(v * 1000) / 1000);

export async function callAd(name, a, d) {
  const { db, q, findProject, norm, Fail } = d; const bad = (m) => { throw new Fail(m); };
  if (name === 'guia_aderecos') return GUIA_AD; if (!AD_TOOLS.some((t) => t.name === name)) return null;
  if (name === 'desenhar_adereco') {
    const parts = limpar(a.partes, Fail), r = await drawParts(parts), m = medidas(r.b), sol = loose(parts); const av = []; if (Math.abs(r.b.z[0]) > 0.015) av.push(`O ponto mais baixo está a z = ${f2(r.b.z[0])}; devia ser 0.`); if (Math.abs(r.b.x[0] + r.b.x[1]) > 0.06 || Math.abs(r.b.y[0] + r.b.y[1]) > 0.06) av.push('A peça não está centrada em (0, 0).'); if (sol.length) av.push(`Partes que não tocam em nada: ${sol.map((i) => a.partes[i].nome || `parte ${i + 1}`).join(', ')}.`);
    return [{ type: 'image', data: b64(r.png), mimeType: 'image/png' }, { type: 'text', text: `À esquerda vista de frente, à direita de trás. Medidas: ${f2(m[0])} de largura × ${f2(m[1])} de fundo × ${f2(m[2])} de altura (m). ${r.tris} triângulos.${av.length ? `\n\nConfirma:\n- ${av.join('\n- ')}` : ''}\n\nO aspeto no Studio é melhor: aqui não há texturas nem reflexos. Se estiver bem, usa por_adereco.` }];
  }
  const p = await findProject(db, a.projeto); const locs = await q(db.from('locations').select('id, name').eq('project_id', p.id)); const nd = norm(a.decor), hit = locs.filter((l) => l.id === a.decor || norm(l.name) === nd), l = hit[0] || (locs.filter((x) => nd && norm(x.name).includes(nd)).length === 1 && locs.find((x) => norm(x.name).includes(nd))); if (!l) bad(`Não encontrei o décor "${a.decor}" em ${p.name}. Há: ${locs.map((x) => x.name).join('; ') || 'nenhum'}.`);
  const all = await q(db.from('boards').select('id, title, data, updated_at').eq('project_id', p.id).eq('kind', 'lightmap')); const sets = (b) => (b.data?.items || []).filter((x) => x.kind === 'set'); const base = all.filter((b) => b.data?.location_id === l.id && !b.data?.shot_id && !b.data?.scene_id).sort((x, y) => sets(y).length - sets(x).length)[0]; if (!base || !sets(base).length) bad(`O décor "${l.name}" ainda não tem maquete. Faz primeiro criar_maquete.`);
  const np = norm(a.peca); if (!np) bad('Falta o nome da peça.'); const parts = a.voltar_a_caixa ? null : limpar(a.partes, Fail); const bb = parts ? bounds(THREE, buildParts(THREE, parts)) : null; if (bb && Math.abs(bb.z[0]) > 0.02) bad(`A peça tem de começar em z = 0 (o ponto mais baixo está a ${f2(bb.z[0])}). A altura a que assenta vai em "base".`); const dim = bb ? medidas(bb) : null; const url = `https://joaovianadop.com/studio/#/p/${p.id}/f/${base.id}`;
  const gravar = async (b, items) => { const r = await q(db.from('boards').update({ data: { ...b.data, items }, updated_at: new Date().toISOString() }).eq('id', b.id).eq('updated_at', b.updated_at).select('id')); return !!r?.length; };
  if (a.nova && parts) {
    const { x, y } = a.nova; if (![x, y].every((v) => Number.isFinite(+v) && Math.abs(+v) < 200)) bad('Em "nova", faltam x e y em metros.'); const it = { id: Math.random().toString(36).slice(2, 10), kind: 'set', piece: 'movel', x: +x, y: +y, rot: (+a.nova.rot || 0) % 360, w: Math.max(0.01, dim[0]), h: Math.max(0.01, dim[1]), ht: Math.max(0.01, dim[2]), base: Math.max(0, +a.nova.base || 0), name: String(a.peca).slice(0, 60), parts, pd: dim, mq: true };
    if (!(await gravar(base, [...base.data.items, it]))) bad('Não gravei: a maquete foi mudada agora por outra pessoa, ou não tens permissão para editar este projeto.'); return `Juntei "${it.name}" à maquete de "${l.name}" (${dim.map(f2).join(' × ')} m, em ${f2(it.x)}, ${f2(it.y)}): ${url} (botão 3D). Os mapas de luz novos já a trazem; nos que já existiam não a juntei.`;
  }
  const same = (x) => norm(x.name || '') === np; const alvo = sets(base).filter(same); if (!alvo.length) bad(`Na maquete de "${l.name}" não há nenhuma peça chamada "${a.peca}". Há: ${[...new Set(sets(base).map((x) => x.name).filter(Boolean))].join('; ') || 'nenhuma com nome'}.\nPara juntar uma nova, usa "nova" com a posição.`);
  const muda = (x) => { const { parts: p0, pd, ...r } = x; void p0; void pd; return parts ? { ...r, parts, pd: dim, ...(a.ajustar_medidas ? { w: dim[0], h: dim[1], ht: dim[2] } : {}) } : r; }; const perto = (x) => alvo.some((t) => Math.hypot(t.x - x.x, t.y - x.y) < 0.02); if (!(await gravar(base, base.data.items.map((x) => (x.kind === 'set' && same(x) ? muda(x) : x))))) bad('Não gravei: a maquete foi mudada agora por outra pessoa, ou não tens permissão para editar este projeto.');
  let n = 0; for (const b of all) if (b.id !== base.id && sets(b).some((x) => x.mq && same(x) && perto(x)) && (await gravar(b, b.data.items.map((x) => (x.kind === 'set' && x.mq && same(x) && perto(x) ? muda(x) : x))))) n++;
  const t = alvo[0], ht = +t.ht || dim?.[2] || 0; const est = dim && !a.ajustar_medidas ? [[t.w, dim[0]], [t.h, dim[1]], [ht, dim[2]]].some(([u, v]) => Math.abs(u / v - 1) > 0.15) : false;
  return `${parts ? `"${t.name}" tem agora a forma modelada` : `"${t.name}" voltou a ser um bloco simples`} na maquete de "${l.name}"${alvo.length > 1 ? ` (${alvo.length} iguais)` : ''}${n ? `, e em ${n} ${n === 1 ? 'mapa de luz que já a tinha' : 'mapas de luz que já a tinham'}` : ''}: ${url} (botão 3D).${est ? `\nAtenção: o móvel mede ${f2(t.w)} × ${f2(t.h)} × ${f2(ht)} e a peça foi desenhada com ${dim.map(f2).join(' × ')}; está esticada. Usa ajustar_medidas se a peça é que está certa.` : ''}`;
}

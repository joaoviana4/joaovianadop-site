// Testes das maquetes pelo conector: cálculo com uma sala inventada, e o conector a correr em Deno contra uma base de
// dados a fingir. DENO=<caminho do deno> node _src/maquete/teste.mjs
import http from 'node:http'; import { spawn } from 'node:child_process';
import { solveRoom } from '../supabase/functions/studio-mcp/encaixa.js';
const ok = (c, m) => { console.log((c ? '✓ ' : '✗ ') + m); if (!c) process.exitCode = 1; };
let sd = 11; const rnd = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; }; const gs = () => Math.sqrt(-2 * Math.log(rnd() + 1e-9)) * Math.cos(6.2832 * rnd());
const V = { X: 4.62, Y: 3.38, A: 2.71, j0: 0.9, j1: 2.3, js: 1.02, jt: 2.2, p0: 2.9, p1: 3.75, ph: 2.03, m0: 1.2, m1: 2.8, mf: 0.62, mh: 0.91 };
const pontos = { T1: [0, 0, 'A'], T2: ['X', 0, 'A'], T3: ['X', 'Y', 'A'], T4: [0, 'Y', 'A'], C1: [0, 0, 0], C2: ['X', 0, 0], C3: ['X', 'Y', 0], C4: [0, 'Y', 0], J1: ['X', 'j0', 'js'], J2: ['X', 'j1', 'js'], J3: ['X', 'j0', 'jt'], J4: ['X', 'j1', 'jt'], P1: ['p0', 0, 0], P2: ['p1', 0, 0], P3: ['p0', 0, 'ph'], P4: ['p1', 0, 'ph'], M1: ['m0', 'Y-mf', 'mh'], M2: ['m1', 'Y-mf', 'mh'], M3: ['m0', 'Y-mf', 0], M4: ['m1', 'Y-mf', 0] };
const val = (c) => (typeof c === 'number' ? c : c === 'Y-mf' ? V.Y - V.mf : V[c]);
function photos(n, noise, mm = 26) {
  const w = 1600, h = 1200, K = (mm * 2000) / 43.267, out = []; let g = 0;
  while (out.length < n && g++ < 500) {
    const e = [rnd() < 0.5 ? 0.35 + rnd() * 0.5 : V.X - 0.35 - rnd() * 0.5, 0.3 + rnd() * (V.Y - 1.2), 1.4 + rnd() * 0.3], y = Math.atan2(V.Y / 2 - e[1], V.X / 2 - e[0]) + gs() * 0.35, p = gs() * 0.12, r = gs() * 0.02; const f = [Math.cos(y) * Math.cos(p), Math.sin(y) * Math.cos(p), Math.sin(p)], R = [-Math.sin(y), Math.cos(y), 0], U = [-Math.cos(y) * Math.sin(p), -Math.sin(y) * Math.sin(p), Math.cos(p)]; const marcas = {};
    for (const [k, q] of Object.entries(pontos)) { const d = q.map((c, i) => val(c) - e[i]), z = d.reduce((s, v, i) => s + v * f[i], 0); if (z < 0.3) continue; const a = d.reduce((s, v, i) => s + v * R[i], 0), b = d.reduce((s, v, i) => s + v * U[i], 0); const px = w / 2 + (K / z) * (a * Math.cos(r) + b * Math.sin(r)) + gs() * noise, py = h / 2 - (K / z) * (b * Math.cos(r) - a * Math.sin(r)) + gs() * noise; if (px > 0 && px < w && py > 0 && py < h) marcas[k] = [Math.round(px), Math.round(py)]; }
    if (Object.keys(marcas).length >= 5) out.push({ nome: `f${out.length + 1}`, w, h, marcas });
  }
  return out;
}
const palpite = Object.fromEntries(Object.entries(V).map(([k, v]) => [k, Math.round(v * (0.75 + rnd() * 0.5) * 10) / 10]));
const spec = (n, noise) => ({ variaveis: palpite, pontos, fotos: photos(n, noise), medidas: [{ conta: 'X', metros: V.X, erro: 0.01 }, { conta: 'A', metros: V.A, erro: 0.01 }] });
const dif = (r) => { const d = Object.keys(V).map((k) => Math.abs(r.valores[k] - V[k])).sort((a, b) => a - b); return [d[d.length >> 1], d[Math.floor(d.length * 0.9)]]; };
for (const [n, noise, lim] of [[12, 2, 0.03], [12, 6, 0.05], [6, 4, 0.08], [3, 4, 0.15]]) {
  const T = Array.from({ length: 12 }, () => { const s = process.cpuUsage(); const r = solveRoom(spec(n, noise)); return [...dif(r), process.cpuUsage(s).user / 1000]; }); const md = (i) => T.map((t) => t[i]).sort((a, b) => a - b)[6];
  ok(md(0) < lim, `${n} fotos, marcas ±${noise} px em 1600: erro típico ${(md(0) * 100).toFixed(1)} cm, pior décimo ${(md(1) * 100).toFixed(1)} cm, máx. de 12 salas ${(Math.max(...T.map((t) => t[1])) * 100).toFixed(0)} cm (${Math.max(...T.map((t) => t[2])).toFixed(0)} ms de CPU no máx.)`);
}
{ const s = spec(12, 2); const m = s.fotos.find((f) => f.marcas.T2 && f.marcas.J1); [m.marcas.T2, m.marcas.J1] = [m.marcas.J1, m.marcas.T2]; const r = solveRoom(s); ok(r.fotos.find((f) => f.nome === m.nome).rever.some((x) => ['T2', 'J1'].includes(x.ponto)), 'aponta uma marca trocada'); ok(dif(r)[0] < 0.06, 'e a sala sai bem na mesma'); }
{ const s = spec(12, 2); s.fotos.forEach((f) => { for (const k in f.marcas) f.marcas[k][0] = f.w - f.marcas[k][0]; }); const r = solveRoom(s); ok(r.espelho || r.rms > 0.01, `sala em espelho: avisa (erro ${(r.rms * 100).toFixed(1)}%)`); }
for (const [m, t] of [[(s) => { s.pontos.T1 = ['constructor', 0, 0]; }, 'variável'], [(s) => { s.medidas = []; }, 'medida'], [(s) => { s.pontos.T1 = ['X);alert(1', 0, 0]; }, 'Conta']]) { const s = structuredClone(spec(4, 2)); m(s); let e = ''; try { solveRoom(s); } catch (x) { e = x.message; } ok(e.includes(t), `erro claro: ${e.slice(0, 70)}`); }

if (process.env.DENO) {
  const U = '596ecf74-0000-4000-8000-000000000001', P = 'f0000000-0000-4000-8000-000000000001'; const db = { projects: [{ id: P, name: 'Curta', departments: [{ id: 'imagem' }], deleted_at: null }], locations: [], boards: [] }; let c = 0;
  const srv = http.createServer((q, s) => { let b = ''; q.on('data', (x) => { b += x; }); q.on('end', () => {
    const u = new URL(q.url, 'http://x'), J = (o, k = 200) => { s.writeHead(k, { 'Content-Type': 'application/json' }); s.end(JSON.stringify(o)); }; if (u.pathname === '/auth/v1/user') return J({ id: U, aud: 'authenticated' });
    const t = db[u.pathname.split('/').pop()]; if (!t) return J([]); const hit = t.filter((r) => [...u.searchParams].every(([k, v]) => !v.startsWith('eq.') || String(r[k]) === v.slice(3))); const one = (q.headers.accept || '').includes('vnd.pgrst.object');
    if (q.method === 'POST') { const r = { id: `a0000000-0000-4000-8000-${String(++c).padStart(12, '0')}`, updated_at: String(c), created_at: String(c), ...JSON.parse(b) }; t.push(r); return J(one ? r : [r], 201); } if (q.method === 'PATCH') { hit.forEach((r) => Object.assign(r, JSON.parse(b))); return J(hit); } return J(one ? hit[0] || null : hit); }); });
  await new Promise((r) => srv.listen(4181, r)); const de = spawn(process.env.DENO, ['run', '-A', '--no-lock', new URL('../supabase/functions/studio-mcp/index.ts', import.meta.url).pathname], { env: { ...process.env, SUPABASE_URL: 'http://localhost:4181', SUPABASE_ANON_KEY: 'x', PORT: '8000', NO_PROXY: 'localhost,127.0.0.1', DENO_SERVE_ADDRESS: 'tcp:127.0.0.1:8123' }, stdio: ['ignore', 'pipe', 'pipe'] });
  let log = ''; de.stderr.on('data', (x) => { log += x; }); de.stdout.on('data', (x) => { log += x; });
  const rpc = async (method, params) => { const r = await fetch('http://127.0.0.1:8123/', { method: 'POST', headers: { Authorization: 'Bearer t', 'Content-Type': 'application/json' }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }) }); return (await r.json()).result; };
  let up = false; for (let i = 0; i < 60 && !up; i++) { await new Promise((r) => setTimeout(r, 1000)); try { await rpc('ping'); up = true; } catch { /* ainda a arrancar */ } } ok(up, 'o conector arranca' + (up ? '' : `: ${log.slice(-600)}`));
  if (up) {
    const T = async (name, a = {}) => { const r = await rpc('tools/call', { name, arguments: a }); return [r.content[0].text, !!r.isError]; }; const L = (await rpc('tools/list')).tools.map((t) => t.name); ok(L.length === 13 && L.includes('medir_sala') && L.includes('criar_tarefas'), `${L.length} ferramentas`);
    ok((await T('guia_maquetes'))[0].includes('REVER'), 'guia'); const [m, e] = await T('medir_sala', spec(10, 2)); ok(!e && /Resultado: (BOM|ACEIT)/.test(m), m.split('\n')[0]); const valores = JSON.parse(m.match(/criar_maquete: (\{.*\})/)[1]);
    const sala = { altura: 'A', material: 'tinta', chao: 'soalho', cantos: [[0, 0], ['X', 0], ['X', 'Y'], [0, 'Y']], aberturas: [{ parede: 1, tipo: 'janela', a: '(j0+j1)/2', largura: 'j1-j0', base: 'js', altura: 'jt-js' }], moveis: [{ tipo: 'movel', nome: 'Bancada', x: '(m0+m1)/2', y: 'Y-mf/2', largura: 'm1-m0', fundo: 'mf', altura: 'mh', material: 'lacado', cor: 'javascript:x' }] }; const A = { projeto: 'Curta', decor: 'Sala', valores, sala };
    ok((await T('criar_maquete', A))[1] && !db.boards.length, 'décor que não existe: pergunta antes de criar'); ok(!(await T('criar_maquete', { ...A, criar_decor: true, so_conferir: true }))[1] && !db.boards.length, 'conferir não guarda'); const [r, e2] = await T('criar_maquete', { ...A, criar_decor: true }); const B = db.boards[0]; ok(!e2 && db.locations.length === 1 && B?.data.location_id === db.locations[0].id && B.data.items.length === 6, r.split('\n')[0]); ok(!JSON.stringify(B.data).includes('javascript'), 'cores inválidas ficam de fora');
    const [x, e3] = await T('criar_maquete', A); ok(e3 && x.includes('já tem uma maquete') && B.data.items.length === 6, 'não troca a que lá está sem se pedir'); B.data.items.push({ id: 'luz', kind: 'light', x: 1, y: 1 }); await T('criar_maquete', { ...A, substituir: true, sala: { ...sala, moveis: [] } }); ok(db.boards.length === 1 && B.data.items.filter((i) => i.kind === 'set').length === 5 && B.data.items.some((i) => i.id === 'luz'), 'substituir troca só a sala'); await T('repor_maquete', { projeto: 'Curta', decor: 'sala' }); ok(B.data.items.filter((i) => i.kind === 'set').length === 6, 'repor volta atrás');
    ok((await T('ver_maquete', { projeto: 'Curta', decor: 'Sala' }))[0].includes('"cantos"'), 'ver devolve a descrição'); ok((await T('criar_maquete', { ...A, substituir: true, sala: { ...sala, cantos: [[0, 0]] } }))[1], 'sala impossível é recusada'); ok((await T('criar_maquete', { ...A, so_conferir: true, sala: { ...sala, moveis: [{ nome: 'Fora', x: 9, y: 1, largura: 1, fundo: 1, altura: 1 }] } }))[0].includes('Fora: sai da sala'), 'avisa de móveis fora da sala');
  }
  de.kill(); srv.close();
}

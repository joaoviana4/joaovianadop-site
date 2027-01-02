// Jogos de festa (Rabiscos, Mentira Cabeluda, Grande Prémio, O Infiltrado): servidor das salas (Supabase Edge Function "jogo-festa").
// As regras vêm do repositório, presas a uma versão exata: ao mudar festa.js, atualizar o número abaixo e publicar de novo.
// As frases e perguntas vivem na tabela jogo_festa_cartas, não no código.
import { createClient } from 'npm:@supabase/supabase-js@2.49.4';
import { nova, entrar, abrirTabuleiro, agir, vista, tempo, simples, Erro } from 'https://raw.githubusercontent.com/joaoviana4/joaovianadop-site/85b1de4fc068a3a09f270717d0a640c9fe20525a/_src/jogo/funcao-festa/festa.js';

const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } });
const H = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'content-type, apikey, authorization', 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Content-Type': 'application/json', 'Cache-Control': 'no-store' };
const resp = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: H });
const letras = 'BCDFGHJLMNPRSTVZ';
const codigoNovo = () => [...crypto.getRandomValues(new Uint8Array(4))].map((n) => letras[n % letras.length]).join('');

// Guardadas um minuto: cartas novas na tabela entram em jogo sem publicar a função outra vez.
let guardado: { cartas: any[]; donos: string[]; ate: number } | null = null;
async function cartas() {
  if (guardado && Date.now() < guardado.ate) return guardado;
  const [c, d] = await Promise.all([db.from('jogo_festa_cartas').select('id,tipo,t,u,grupo').order('id'), db.from('jogo_cartas').select('texto').eq('tipo', 'd')]);
  if (c.error) throw c.error;
  if (d.error) throw d.error;
  return (guardado = { cartas: c.data!, donos: d.data!.map((x: any) => simples(x.texto).split(' ')[0]), ate: Date.now() + 60000 });
}
// As cartas com nomes de amigos só saem quando pelo menos dois dos donos do jogo estão na sala.
function baralho(s: any, g: { cartas: any[]; donos: string[] }) {
  const ca = s.gente.filter((x: any) => g.donos.includes(simples(x.nome ?? x.n).split(' ')[0])).length >= 2;
  const C: any = { d: [], f: [], m: [], q: [], r: [] };
  for (const x of g.cartas) if (x.grupo !== 'amigos' || ca) C[x.tipo].push({ id: x.id, t: x.t, u: x.u });
  return C;
}
async function ler(codigo: string) {
  const { data, error } = await db.from('jogo_festa_salas').select('estado,versao').eq('codigo', codigo).maybeSingle();
  if (error) throw error;
  if (!data) throw new Erro('Não há nenhuma sala com esse código.');
  return data;
}
async function mudar(codigo: string, f: (s: any) => any) {
  for (let i = 0; i < 10; i++) {
    const { estado, versao } = await ler(codigo);
    const extra = f(estado);
    const { data, error } = await db.from('jogo_festa_salas').update({ estado, versao: versao + 1, prazo: estado.J?.prazo ? new Date(estado.J.prazo).toISOString() : null, mudou: new Date().toISOString() }).eq('codigo', codigo).eq('versao', versao).select('versao');
    if (error) throw error;
    if (data!.length) return { estado, versao: versao + 1, extra };
    await new Promise((r) => setTimeout(r, 30 + Math.random() * 120));
  }
  throw new Erro('Muita gente a mexer ao mesmo tempo. Tenta outra vez.');
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: H });
  try {
    const p = await req.json();
    const codigo = String(p.codigo || '').toUpperCase().slice(0, 4), token = String(p.token || '');
    if (p.acao === 'criar') {
      await db.from('jogo_festa_salas').delete().lt('mudou', new Date(Date.now() - 2 * 864e5).toISOString());
      const t = crypto.randomUUID(), estado = nova(t);
      for (let i = 0; i < 5; i++) {
        const c = codigoNovo();
        const { error } = await db.from('jogo_festa_salas').insert({ codigo: c, estado, versao: 1 });
        if (!error) return resp({ codigo: c, token: t, versao: 1, vista: vista(estado, t) });
        if (error.code !== '23505') throw error;
      }
      throw new Erro('Não consegui criar a sala. Tenta outra vez.');
    }
    if (p.acao === 'ver') {
      // Os desenhos pesam: primeiro só a versão e o prazo, e o estado inteiro só quando mudou.
      const { data, error } = await db.from('jogo_festa_salas').select('versao,prazo').eq('codigo', codigo).maybeSingle();
      if (error) throw error;
      if (!data) throw new Erro('Não há nenhuma sala com esse código.');
      if (data.prazo && Date.now() >= Date.parse(data.prazo)) { const g = await cartas(); await mudar(codigo, (s) => tempo(s, baralho(s, g))); }
      else if (data.versao === p.versao) return resp({ versao: data.versao });
      const { estado, versao } = await ler(codigo);
      return resp(versao === p.versao ? { versao } : { versao, vista: vista(estado, token) });
    }
    if (p.acao === 'entrar' || p.acao === 'tabuleiro') {
      const novo = crypto.randomUUID();
      const r = await mudar(codigo, (s) => p.acao === 'entrar' ? entrar(s, p.nome, novo) : (abrirTabuleiro(s, novo), novo));
      return resp({ codigo, token: r.extra, versao: r.versao, vista: vista(r.estado, r.extra) });
    }
    const g = await cartas();
    const r = await mudar(codigo, (s) => { const C = baralho(s, g); tempo(s, C); return agir(s, token, p, C); });
    if (p.acao === 'sair') return resp({ saiu: true });
    return resp({ versao: r.versao, vista: vista(r.estado, token) });
  } catch (err) {
    if (err instanceof Erro) return resp({ erro: (err as Error).message }, 400);
    console.error(err);
    return resp({ erro: 'O servidor tropeçou. Tenta outra vez.' }, 500);
  }
});

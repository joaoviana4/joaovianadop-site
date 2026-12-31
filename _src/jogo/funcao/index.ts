// Servidor do jogo (Supabase Edge Function "jogo"). As cartas vivem na tabela jogo_cartas, não no código.
import { createClient } from 'npm:@supabase/supabase-js@2.49.4';
import { nova, entrar, comecar, agir, vista, simples, esgotou, tempo, perguntaAuto, Erro } from './motor.js';

const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } });
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'content-type, apikey, authorization', 'Access-Control-Allow-Methods': 'POST, OPTIONS' };
const resp = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...CORS, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
const letras = 'BCDFGHJLMNPRSTVZ';
const codigoNovo = () => [...crypto.getRandomValues(new Uint8Array(4))].map((n) => letras[n % letras.length]).join('');

async function ler(codigo: string) {
  const { data, error } = await db.from('jogo_salas').select('estado,versao').eq('codigo', codigo).maybeSingle();
  if (error) throw error;
  if (!data) throw new Erro('Não há nenhuma sala com esse código.');
  return data;
}
// As cartas com nomes de amigos só entram quando há na sala pelo menos dois dos donos do baralho.
async function baralho(estado: any) {
  const data: any[] = [];
  for (let de = 0; ; de += 1000) { // a base de dados devolve no máximo 1000 de cada vez
    const { data: d, error } = await db.from('jogo_cartas').select('id,tipo,texto,grupo,classe').neq('tipo', 'x').order('id').range(de, de + 999);
    if (error) throw error;
    data.push(...d!);
    if (d!.length < 1000) break;
  }
  const donos = new Set(data.filter((c) => c.tipo === 'd').map((c) => simples(c.texto)));
  const n = estado.jogadores.filter((j: any) => donos.has(simples(j.nome).split(' ')[0])).length;
  return data.filter((c) => c.tipo !== 'd' && (!c.grupo || n >= 2));
}
async function mudar(codigo: string, f: (e: any) => any) {
  for (let i = 0; i < 8; i++) {
    const { estado, versao } = await ler(codigo);
    const extra = await f(estado);
    const { data, error } = await db.from('jogo_salas').update({ estado, versao: versao + 1, mudou: new Date().toISOString() }).eq('codigo', codigo).eq('versao', versao).select('versao');
    if (error) throw error;
    if (data!.length) return { estado, versao: versao + 1, extra };
    await new Promise((r) => setTimeout(r, 30 + Math.random() * 120));
  }
  throw new Erro('Muita gente a mexer ao mesmo tempo. Tenta outra vez.');
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  try {
    const p = await req.json();
    const codigo = String(p.codigo || '').toUpperCase().slice(0, 4), token = String(p.token || '');
    if (p.acao === 'criar') {
      await db.from('jogo_salas').delete().lt('mudou', new Date(Date.now() - 2 * 864e5).toISOString());
      const t = crypto.randomUUID(), estado = nova(p.nome, t, p.meta);
      for (let i = 0; i < 5; i++) {
        const c = codigoNovo();
        const { error } = await db.from('jogo_salas').insert({ codigo: c, estado, versao: 1 });
        if (!error) return resp({ codigo: c, token: t, versao: 1, vista: vista(estado, t) });
        if (error.code !== '23505') throw error;
      }
      throw new Erro('Não consegui criar a sala. Tenta outra vez.');
    }
    if (p.acao === 'entrar') {
      const r = await mudar(codigo, (e) => entrar(e, p.nome, crypto.randomUUID()));
      return resp({ codigo, token: r.extra, versao: r.versao, vista: vista(r.estado, r.extra) });
    }
    if (p.acao === 'ver') {
      const { estado, versao } = await ler(codigo);
      // páginas abertas antes desta versão não sabem escolher a pergunta: o jogo escolhe por elas
      const antiga = !p.cv && estado.fase === 'pergunta';
      if (esgotou(estado) || antiga) {
        const r = await mudar(codigo, antiga ? perguntaAuto : tempo);
        return resp({ versao: r.versao, vista: vista(r.estado, token) });
      }
      return resp(versao === p.versao ? { versao } : { versao, vista: vista(estado, token) });
    }
    const r = await mudar(codigo, async (e) => { if (p.acao === 'comecar') comecar(e, token, await baralho(e)); else agir(e, token, p); if (!p.cv) perguntaAuto(e); });
    if (p.acao === 'tirar' && !r.estado.jogadores.some((j: any) => j.token === token)) return resp({ saiu: true });
    return resp({ versao: r.versao, vista: vista(r.estado, token) });
  } catch (err) {
    if (err instanceof Erro) return resp({ erro: err.message }, 400);
    console.error(err);
    return resp({ erro: 'O servidor tropeçou. Tenta outra vez.' }, 500);
  }
});

// Morte no Décor: servidor das salas (Supabase Edge Function "jogo-crime"). O iPad é o tabuleiro, cada telemóvel tem as suas cartas.
// As regras vêm do repositório, presas a uma versão exata: ao mudar sala.js ou motor.js, atualizar o número abaixo e publicar de novo.
// Os nomes dos amigos vivem na tabela jogo_elenco, não no código.
import { createClient } from 'npm:@supabase/supabase-js@2.49.4';
import { nova, entrar, abrirTabuleiro, agir, vista, elencoPara, Erro } from 'https://raw.githubusercontent.com/joaoviana4/joaovianadop-site/19d51b2fe236ad04660ddba5653e53889b9f58eb/_src/jogo/funcao-crime/sala.js';

const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } });
const H = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'content-type, apikey, authorization', 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Content-Type': 'application/json', 'Cache-Control': 'no-store' };
const resp = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: H });
const letras = 'BCDFGHJLMNPRSTVZ';
const codigoNovo = () => [...crypto.getRandomValues(new Uint8Array(4))].map((n) => letras[n % letras.length]).join('');

let guardado: any[] | null = null;
async function elenco() {
  if (guardado) return guardado;
  const { data, error } = await db.from('jogo_elenco').select('nome,cor,adereco').order('id');
  if (error) throw error;
  return (guardado = data!);
}
async function ler(codigo: string) {
  const { data, error } = await db.from('jogo_crime_salas').select('estado,versao').eq('codigo', codigo).maybeSingle();
  if (error) throw error;
  if (!data) throw new Erro('Não há nenhuma sala com esse código.');
  return data;
}
async function mudar(codigo: string, f: (s: any) => any) {
  for (let i = 0; i < 10; i++) {
    const { estado, versao } = await ler(codigo);
    const extra = f(estado);
    const { data, error } = await db.from('jogo_crime_salas').update({ estado, versao: versao + 1, mudou: new Date().toISOString() }).eq('codigo', codigo).eq('versao', versao).select('versao');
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
    if (Array.isArray(p.nomes)) return resp({ elenco: elencoPara(p.nomes.slice(0, 10), await elenco()) }); // páginas abertas antes desta versão
    const codigo = String(p.codigo || '').toUpperCase().slice(0, 4), token = String(p.token || '');
    if (p.acao === 'criar') {
      await db.from('jogo_crime_salas').delete().lt('mudou', new Date(Date.now() - 2 * 864e5).toISOString());
      const t = crypto.randomUUID(), estado = nova(t);
      for (let i = 0; i < 5; i++) {
        const c = codigoNovo();
        const { error } = await db.from('jogo_crime_salas').insert({ codigo: c, estado, versao: 1 });
        if (!error) return resp({ codigo: c, token: t, versao: 1, vista: vista(estado, t) });
        if (error.code !== '23505') throw error;
      }
      throw new Erro('Não consegui criar a sala. Tenta outra vez.');
    }
    if (p.acao === 'ver') {
      const { estado, versao } = await ler(codigo);
      return resp(versao === p.versao ? { versao } : { versao, vista: vista(estado, token) });
    }
    if (p.acao === 'entrar' || p.acao === 'tabuleiro') {
      const novo = crypto.randomUUID(), real = await elenco();
      const r = await mudar(codigo, (s) => p.acao === 'entrar' ? entrar(s, p.nome, novo, real) : (abrirTabuleiro(s, novo), novo));
      return resp({ codigo, token: r.extra, versao: r.versao, vista: vista(r.estado, r.extra) });
    }
    const real = await elenco();
    const r = await mudar(codigo, (s) => agir(s, token, p, real));
    if (p.acao === 'sair') return resp({ saiu: true });
    return resp({ versao: r.versao, vista: vista(r.estado, token) });
  } catch (err) {
    if (err instanceof Erro) return resp({ erro: (err as Error).message }, 400);
    console.error(err);
    return resp({ erro: 'O servidor tropeçou. Tenta outra vez.' }, 500);
  }
});

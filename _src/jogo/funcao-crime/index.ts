// Morte no Décor: devolve os suspeitos (nomes de amigos) só a quem escrever pelo menos dois primeiros nomes certos.
// Publicada como Supabase Edge Function "jogo-crime". Os nomes vivem na tabela jogo_elenco, não no código.
import { createClient } from 'npm:@supabase/supabase-js@2.49.4';
const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } });
const H = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'content-type', 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Content-Type': 'application/json', 'Cache-Control': 'no-store' };
const s = (t: unknown) => String(t ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase().split(/\s+/)[0];
Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: H });
  try {
    const { nomes } = await req.json();
    const { data, error } = await db.from('jogo_elenco').select('nome,cor,adereco').order('id');
    if (error) throw error;
    const meus = new Set((Array.isArray(nomes) ? nomes.slice(0, 10) : []).map(s));
    const certos = new Set(data!.map((x) => s(x.nome)).filter((n) => meus.has(n)));
    return new Response(JSON.stringify({ elenco: certos.size >= 2 ? data : null }), { headers: H });
  } catch (e) {
    console.error(e);
    return new Response(JSON.stringify({ elenco: null }), { status: 500, headers: H });
  }
});

-- Cérebro: quantas mensagens houve em cada conversa, por dia (hora de Lisboa). Usado nas Estatísticas.
-- Conta pela data de cada mensagem: uma conversa continuada hoje só conta as mensagens de hoje.
-- security invoker: passa pelas regras de acesso (RLS) das tabelas, por isso só o dono vê.
create or replace function studio.cerebro_mensagens_por_dia()
returns table (conversa_id uuid, dia date, n int)
language sql stable security invoker set search_path to ''
as $$
  select m.conversa_id, (coalesce(m.criada_em, c.criada_em) at time zone 'Europe/Lisbon')::date as dia, count(*)::int as n
  from studio.cerebro_mensagens m
  join studio.cerebro_conversas c on c.id = m.conversa_id
  group by 1, 2
  order by 2, 1
$$;
revoke execute on function studio.cerebro_mensagens_por_dia() from public, anon;
grant execute on function studio.cerebro_mensagens_por_dia() to authenticated;

-- Cérebro: as conversas do João com o Claude, pesquisáveis, e as fichas que o Claude lê
-- (como o João escreve, estado dos projetos, notas). Só o dono vê e muda (RLS).
-- Aplicado como migração "cerebro_conversas_fichas_pesquisa". O dono é posto à parte, com
--   insert into studio.cerebro_donos (user_id) values ('<id do perfil>');
-- (nada de dados aqui: o repositório é público).

create extension if not exists unaccent with schema extensions;

create table if not exists studio.cerebro_donos (
  user_id uuid primary key references auth.users(id) on delete cascade
);
alter table studio.cerebro_donos enable row level security;
-- sem políticas: ninguém lê nem escreve pela API; só a função abaixo

create or replace function studio.cerebro_e_dono()
returns boolean language sql stable security definer set search_path to ''
as $$ select exists (select 1 from studio.cerebro_donos where user_id = auth.uid()) $$;

-- sem acentos e em minúsculas, imutável (para os índices); a lista de etiquetas como texto
-- (as colunas "busca" e as pesquisas passaram depois a usar cerebro_texto_busca: ver sem_datas.sql)
create or replace function studio.cerebro_sem_acentos(t text)
returns text language sql immutable parallel safe set search_path to ''
as $$ select lower(extensions.unaccent('extensions.unaccent'::regdictionary, coalesce(t, ''))) $$;
create or replace function studio.cerebro_lista(a text[])
returns text language sql immutable parallel safe set search_path to ''
as $$ select coalesce(array_to_string(a, ' '), '') $$;

create table if not exists studio.cerebro_conversas (
  id uuid primary key default gen_random_uuid(),
  origem text not null default 'claude.ai',      -- claude.ai, claude-code, manual…
  titulo text not null default '',
  resumo text not null default '',
  projeto text,                                   -- PØRTAL Studio, Nazaré…
  etiquetas text[] not null default '{}',
  projeto_claude text,                            -- o nome do Projeto no claude.ai, se tiver
  criada_em timestamptz not null default now(),
  atualizada_em timestamptz not null default now(),
  n_mensagens int not null default 0,
  n_carateres int not null default 0,
  importada_em timestamptz not null default now(),
  busca tsvector generated always as (
    setweight(to_tsvector('portuguese'::regconfig, studio.cerebro_sem_acentos(titulo)), 'A') ||
    setweight(to_tsvector('portuguese'::regconfig, studio.cerebro_sem_acentos(coalesce(projeto, '') || ' ' || coalesce(projeto_claude, '') || ' ' || studio.cerebro_lista(etiquetas))), 'A') ||
    setweight(to_tsvector('portuguese'::regconfig, studio.cerebro_sem_acentos(resumo)), 'B')
  ) stored
);
create index if not exists cerebro_conversas_busca on studio.cerebro_conversas using gin (busca);
create index if not exists cerebro_conversas_data on studio.cerebro_conversas (criada_em desc);

create table if not exists studio.cerebro_mensagens (
  id uuid primary key default gen_random_uuid(),
  conversa_id uuid not null references studio.cerebro_conversas(id) on delete cascade,
  ordem int not null default 0,
  autor text not null check (autor in ('eu', 'claude')),
  texto text not null default '',
  anexos text[] not null default '{}',            -- só os nomes dos ficheiros
  criada_em timestamptz,
  busca tsvector generated always as (to_tsvector('portuguese'::regconfig, studio.cerebro_sem_acentos(left(texto, 200000)))) stored
);
create index if not exists cerebro_mensagens_conversa on studio.cerebro_mensagens (conversa_id, ordem);
create index if not exists cerebro_mensagens_busca on studio.cerebro_mensagens using gin (busca);

create table if not exists studio.cerebro_fichas (
  id uuid primary key default gen_random_uuid(),
  tipo text not null check (tipo in ('estilo', 'projeto', 'pessoa', 'nota', 'documento')),
  titulo text not null,
  conteudo text not null default '',
  etiquetas text[] not null default '{}',
  atualizada_em timestamptz not null default now(),
  unique (tipo, titulo),
  busca tsvector generated always as (
    setweight(to_tsvector('portuguese'::regconfig, studio.cerebro_sem_acentos(titulo)), 'A') ||
    setweight(to_tsvector('portuguese'::regconfig, studio.cerebro_sem_acentos(left(conteudo, 200000))), 'B')
  ) stored
);
create index if not exists cerebro_fichas_busca on studio.cerebro_fichas using gin (busca);

alter table studio.cerebro_conversas enable row level security;
alter table studio.cerebro_mensagens enable row level security;
alter table studio.cerebro_fichas enable row level security;
drop policy if exists cerebro_dono on studio.cerebro_conversas;
drop policy if exists cerebro_dono on studio.cerebro_mensagens;
drop policy if exists cerebro_dono on studio.cerebro_fichas;
create policy cerebro_dono on studio.cerebro_conversas for all to authenticated using ((select studio.cerebro_e_dono())) with check ((select studio.cerebro_e_dono()));
create policy cerebro_dono on studio.cerebro_mensagens for all to authenticated using ((select studio.cerebro_e_dono())) with check ((select studio.cerebro_e_dono()));
create policy cerebro_dono on studio.cerebro_fichas for all to authenticated using ((select studio.cerebro_e_dono())) with check ((select studio.cerebro_e_dono()));
grant select, insert, update, delete on studio.cerebro_conversas, studio.cerebro_mensagens, studio.cerebro_fichas to authenticated;
revoke all on studio.cerebro_conversas, studio.cerebro_mensagens, studio.cerebro_fichas from anon;

-- pesquisa: "nazaré", "quem foi ao mar perdeu" (frase entre aspas = exata), -palavra para tirar.
-- Devolve uma linha por conversa, com o melhor trecho. Corre com as permissões de quem pede (RLS).
create or replace function studio.cerebro_pesquisar(q text, limite int default 60)
returns table (conversa_id uuid, titulo text, projeto text, criada_em timestamptz, resumo text, relevancia real, trecho text, n_mensagens int)
language sql stable security invoker set search_path to ''
as $$
  with t as (select websearch_to_tsquery('portuguese'::regconfig, studio.cerebro_sem_acentos(q)) as tq,
                    websearch_to_tsquery('portuguese'::regconfig, studio.cerebro_sem_acentos(q)) || websearch_to_tsquery('portuguese'::regconfig, lower(q)) as hq),
  m as (
    select mm.conversa_id, max(ts_rank(mm.busca, t.tq)) as r,
           (array_agg(mm.id order by ts_rank(mm.busca, t.tq) desc))[1] as melhor
    from studio.cerebro_mensagens mm, t
    where mm.busca @@ t.tq
    group by mm.conversa_id
  ),
  c as (
    select cc.id, ts_rank(cc.busca, t.tq) * 4 as r
    from studio.cerebro_conversas cc, t where cc.busca @@ t.tq
  ),
  s as (
    select coalesce(m.conversa_id, c.id) as id, coalesce(c.r, 0) + coalesce(m.r, 0) as r, m.melhor
    from m full join c on c.id = m.conversa_id
  )
  select cv.id, cv.titulo, cv.projeto, cv.criada_em, cv.resumo, s.r::real,
         case when s.melhor is not null then (
           select ts_headline('portuguese'::regconfig, left(x.texto, 20000), t.hq,
                  'StartSel=«, StopSel=», MaxWords=28, MinWords=12, MaxFragments=2, FragmentDelimiter=" … "')
           from studio.cerebro_mensagens x, t where x.id = s.melhor)
         else left(cv.resumo, 240) end,
         cv.n_mensagens
  from s join studio.cerebro_conversas cv on cv.id = s.id
  order by s.r desc, cv.criada_em desc
  limit greatest(1, least(coalesce(limite, 60), 500));
$$;
grant execute on function studio.cerebro_pesquisar(text, int) to authenticated;
grant execute on function studio.cerebro_e_dono() to authenticated;

-- as fichas também se pesquisam (aplicado como "cerebro_pesquisar_fichas")
create or replace function studio.cerebro_pesquisar_fichas(q text, limite int default 8)
returns table (tipo text, titulo text, atualizada_em timestamptz, relevancia real)
language sql stable security invoker set search_path to ''
as $$
  select f.tipo, f.titulo, f.atualizada_em, ts_rank(f.busca, t.tq)::real
  from studio.cerebro_fichas f, (select websearch_to_tsquery('portuguese'::regconfig, studio.cerebro_sem_acentos(q)) as tq) t
  where f.busca @@ t.tq
  order by 4 desc
  limit greatest(1, least(coalesce(limite, 8), 50));
$$;
grant execute on function studio.cerebro_pesquisar_fichas(text, int) to authenticated;

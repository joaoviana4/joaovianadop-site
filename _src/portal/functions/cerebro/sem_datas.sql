-- Cérebro: a pesquisa ignora dias da semana e meses abreviados que fazem parte de datas
-- ("sex 27/11", "seg-sex", "| seg | ter |", "(sáb)", "12 mar", "mar 2026").
-- Sem isto, "sexo" encontrava "sex(ta-feira)" (os dois ficam "sex" depois de cortados à raiz),
-- "saber" encontrava "sáb(ado)" e "mar" encontrava "março".
-- (aplicado como "cerebro_pesquisa_sem_datas")

-- recebe texto já sem acentos e em minúsculas
create or replace function studio.cerebro_sem_datas(t text)
returns text language sql immutable parallel safe set search_path to ''
as $$
  select regexp_replace(regexp_replace(regexp_replace(regexp_replace(regexp_replace(coalesce(t, ''),
    -- seguidos: "seg-sex", "seg a sex", "seg, ter, qua", "sab/dom"
    '\m(seg|ter|qua|qui|sex|sab|dom)\M\.?(\s*([-–/,|&]|\ma\M|\me\M|\mate\M)\s*(seg|ter|qua|qui|sex|sab|dom)\M\.?)+', ' ', 'g'),
    -- antes de um número: "sex 27/11", "sex., 12", "qui 14h" ("ter" fica: "ter 2 dias")
    '\m(seg|qua|qui|sex|sab|dom)\M\.?,?(?=\s*\d)', ' ', 'g'),
    -- entre parênteses ou numa coluna de tabela: "(sex)", "| sex |"
    '([(|])\s*(seg|ter|qua|qui|sex|sab|dom)\M\.?\s*(?=[)|])', '\1 ', 'g'),
    -- mês depois de um dia: "12 mar", "12/mar", "12 de mar."
    '(\d[\s/.-]*(de\s+)?)(jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez)\M\.?', '\1 ', 'g'),
    -- mês antes de um ano: "mar 2026", "mar/26", "mar. 26"
    '\m(jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez)\M\.?[\s/-]*(?=(\d{4}|\d{2})\M)', ' ', 'g')
$$;

-- o texto que entra na pesquisa: sem acentos, minúsculas, sem as datas
create or replace function studio.cerebro_texto_busca(t text)
returns text language sql immutable parallel safe set search_path to ''
as $$ select studio.cerebro_sem_datas(studio.cerebro_sem_acentos(t)) $$;

alter table studio.cerebro_mensagens alter column busca set expression as (
  to_tsvector('portuguese'::regconfig, studio.cerebro_texto_busca(left(texto, 200000))));

alter table studio.cerebro_conversas alter column busca set expression as (
  setweight(to_tsvector('portuguese'::regconfig, studio.cerebro_texto_busca(titulo)), 'A') ||
  setweight(to_tsvector('portuguese'::regconfig, studio.cerebro_texto_busca(coalesce(projeto, '') || ' ' || coalesce(projeto_claude, '') || ' ' || studio.cerebro_lista(etiquetas))), 'A') ||
  setweight(to_tsvector('portuguese'::regconfig, studio.cerebro_texto_busca(resumo)), 'B'));

alter table studio.cerebro_fichas alter column busca set expression as (
  setweight(to_tsvector('portuguese'::regconfig, studio.cerebro_texto_busca(titulo)), 'A') ||
  setweight(to_tsvector('portuguese'::regconfig, studio.cerebro_texto_busca(left(conteudo, 200000))), 'B'));

-- a pergunta passa pela mesma limpeza ("sex 27/11" procura só "27/11")
create or replace function studio.cerebro_pesquisar(q text, limite int default 60)
returns table (conversa_id uuid, titulo text, projeto text, criada_em timestamptz, resumo text, relevancia real, trecho text, n_mensagens int)
language sql stable security invoker set search_path to ''
as $$
  with t as (select websearch_to_tsquery('portuguese'::regconfig, studio.cerebro_texto_busca(q)) as tq,
                    websearch_to_tsquery('portuguese'::regconfig, studio.cerebro_texto_busca(q)) || websearch_to_tsquery('portuguese'::regconfig, lower(q)) as hq),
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

create or replace function studio.cerebro_pesquisar_fichas(q text, limite int default 8)
returns table (tipo text, titulo text, atualizada_em timestamptz, relevancia real)
language sql stable security invoker set search_path to ''
as $$
  select f.tipo, f.titulo, f.atualizada_em, ts_rank(f.busca, t.tq)::real
  from studio.cerebro_fichas f, (select websearch_to_tsquery('portuguese'::regconfig, studio.cerebro_texto_busca(q)) as tq) t
  where f.busca @@ t.tq
  order by 4 desc
  limit greatest(1, least(coalesce(limite, 8), 50));
$$;

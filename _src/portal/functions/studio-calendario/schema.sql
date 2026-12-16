-- Aplicado no Supabase BlackCat como migração "studio_calendario_por_link" (16 dez 2026).
-- Calendário de um projeto num link privado (.ics) para o Google Calendar, Calendário da Apple, Outlook.
-- Cada pessoa tem o seu link por projeto: o que o link mostra respeita o que essa pessoa pode ver no Studio.
create table if not exists studio.calendar_feeds (
  token text primary key default (replace(gen_random_uuid()::text, '-', '') || replace(gen_random_uuid()::text, '-', '')),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  project_id uuid not null references studio.projects(id) on delete cascade,
  tasks text not null default 'all' check (tasks in ('all', 'mine', 'none')),
  created_at timestamptz not null default now(),
  last_fetched_at timestamptz,
  unique (user_id, project_id)
);
alter table studio.calendar_feeds enable row level security;
create policy "o meu link de calendário" on studio.calendar_feeds for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()) and studio.can_access_project(project_id));
grant select, insert, update, delete on studio.calendar_feeds to authenticated;

-- Lido só pela função do link (service role): devolve as datas do projeto como a dona do link as vê.
create or replace function studio.calendar_feed(tok text)
returns jsonb
language plpgsql
volatile
security definer
set search_path = ''
as $$
declare
  f studio.calendar_feeds;
  p studio.projects;
begin
  if tok is null or tok !~ '^[0-9a-f]{64}$' then return null; end if;
  select * into f from studio.calendar_feeds where token = tok;
  if not found then return null; end if;
  -- a partir daqui, as regras de acesso são as da pessoa dona do link
  perform set_config('request.jwt.claim.sub', f.user_id::text, true);
  perform set_config('request.jwt.claims', json_build_object('sub', f.user_id, 'role', 'authenticated')::text, true);
  if not studio.can_access_project(f.project_id) then return null; end if;
  select * into p from studio.projects where id = f.project_id and deleted_at is null;
  if not found then return null; end if;
  update studio.calendar_feeds set last_fetched_at = now() where token = tok;
  return jsonb_build_object(
    'project', jsonb_build_object('id', p.id, 'name', case when p.is_central then 'Central de Produção' else p.name end),
    'calendars', (
      select coalesce(jsonb_agg(jsonb_build_object('id', b.id, 'title', b.title,
        'events', case when jsonb_typeof(b.data -> 'events') = 'array' then b.data -> 'events' else '[]'::jsonb end) order by b.position), '[]'::jsonb)
      from studio.boards b where b.project_id = p.id and b.kind = 'calendar' and studio.board_visible(b.id)),
    'shoots', (
      select coalesce(jsonb_agg(jsonb_build_object('id', b.id::text || '-' || s.ord, 'board', b.id, 'day', coalesce(nullif(s.sh ->> 'day', ''), s.ord::text),
        'date', s.sh ->> 'date', 'place', s.sh ->> 'place', 'address', s.sh ->> 'address')), '[]'::jsonb)
      from studio.boards b
      cross join lateral jsonb_array_elements(case when jsonb_typeof(b.data -> 'sheets') = 'array' then b.data -> 'sheets'
        when b.data ? 'rows' then jsonb_build_array(b.data) else '[]'::jsonb end) with ordinality as s(sh, ord)
      where b.project_id = p.id and b.kind = 'callsheet' and studio.board_visible(b.id)
        and coalesce(s.sh ->> 'date', '') ~ '^\d{4}-\d{2}-\d{2}$'),
    'tasks', case when f.tasks = 'none' then '[]'::jsonb else (
      select coalesce(jsonb_agg(jsonb_build_object('id', t.id, 'title', t.title, 'due', t.due, 'status', t.status,
        'dept', (select d ->> 'name' from jsonb_array_elements(case when jsonb_typeof(p.departments) = 'array' then p.departments else '[]'::jsonb end) d where d ->> 'id' = t.department limit 1))), '[]'::jsonb)
      from studio.tasks t
      where t.project_id = p.id and t.due is not null and t.status <> 'done'
        and (f.tasks = 'all' or t.for_all or t.assignee_id = f.user_id or f.user_id = any(coalesce(t.assignee_ids, '{}'::uuid[])))) end
  );
end;
$$;
revoke all on function studio.calendar_feed(text) from public, anon, authenticated;
grant execute on function studio.calendar_feed(text) to service_role;

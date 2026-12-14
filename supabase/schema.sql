-- Execute no SQL Editor do Supabase.
create table if not exists public.contacts (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  service text,
  message text not null,
  created_at timestamptz not null default now()
);

alter table public.contacts enable row level security;

-- Visitantes (anon) podem apenas INSERIR mensagens; ninguém lê pela chave pública.
drop policy if exists "Anyone can insert contacts" on public.contacts;
create policy "Anyone can insert contacts"
  on public.contacts for insert
  to anon, authenticated
  with check (true);


-- ---------------------------------------------------------------
-- Contador de visualizações da página (rodapé)
-- ---------------------------------------------------------------
create table if not exists public.site_stats (
  id text primary key,
  views bigint not null default 0
);
insert into public.site_stats (id, views) values ('home', 0) on conflict (id) do nothing;

-- RLS ligado e sem policies: ninguém acessa a tabela direto; só pelas funções abaixo.
alter table public.site_stats enable row level security;

create or replace function public.increment_views()
returns bigint
language sql
security definer
set search_path = public
as $$
  update public.site_stats set views = views + 1 where id = 'home' returning views;
$$;

create or replace function public.get_views()
returns bigint
language sql
security definer
set search_path = public
as $$
  select views from public.site_stats where id = 'home';
$$;

grant execute on function public.increment_views() to anon, authenticated;
grant execute on function public.get_views() to anon, authenticated;

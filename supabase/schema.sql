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

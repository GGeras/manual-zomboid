-- Kit "Fábrica de Shorts": quem comprou (vem do webhook da Kiwify) e o progresso de cada um no Abrigo.
-- Acesso = e-mail da conta logada igual ao e-mail da compra, com status 'ativo'. Reembolso/chargeback -> 'cancelado' -> perde o acesso.

create table public.kit_compradores (
  email text primary key check (email = lower(email)),
  status text not null check (status in ('ativo', 'cancelado')),
  pedido text,
  plataforma text not null default 'kiwify',
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);
alter table public.kit_compradores enable row level security;
-- Sem policy de escrita: só a Edge Function (service role) grava. Cada um lê só a própria linha.
create policy "le a propria compra" on public.kit_compradores for select to authenticated
  using (email = lower(auth.jwt() ->> 'email'));

create or replace function public.tenho_kit() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.kit_compradores where email = lower(auth.jwt() ->> 'email') and status = 'ativo')
$$;
grant execute on function public.tenho_kit() to authenticated;

create table public.kit_progresso (
  usuario uuid not null default auth.uid() references auth.users (id) on delete cascade,
  aula text not null check (aula ~ '^[a-z0-9-]{3,40}$'),
  feita_em timestamptz not null default now(),
  primary key (usuario, aula)
);
alter table public.kit_progresso enable row level security;
create policy "ve o proprio progresso" on public.kit_progresso for select to authenticated using (usuario = auth.uid());
create policy "marca aula" on public.kit_progresso for insert to authenticated with check (usuario = auth.uid() and public.tenho_kit());
create policy "desmarca aula" on public.kit_progresso for delete to authenticated using (usuario = auth.uid());

-- Arquivos do kit: bucket PRIVADO 'kit'. Só quem tem o kit gera link de download.
insert into storage.buckets (id, name, public) values ('kit', 'kit', false) on conflict (id) do nothing;
create policy "kit: baixar quem comprou" on storage.objects for select to authenticated
  using (bucket_id = 'kit' and public.tenho_kit());

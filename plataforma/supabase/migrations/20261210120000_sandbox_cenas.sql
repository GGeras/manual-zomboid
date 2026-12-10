-- Sandbox de cenários (Central → Sandbox, 10/12): cenas montadas na Central, compartilhadas entre Jose e Bruno.
-- `cena` é o JSON de plataforma/app/src/sandbox/cena.ts (versao 1). Doc: plataforma/sandbox.md.
create table public.sandbox_cenas (
  id             uuid primary key default gen_random_uuid(),
  nome           text not null check (char_length(nome) between 1 and 60),
  nicho          text,
  cena           jsonb not null,
  criado_em      timestamptz not null default now(),
  criado_por     smallint references public.membros (id),
  atualizado_em  timestamptz not null default now(),
  atualizado_por smallint references public.membros (id)
);
create index sandbox_cenas_criado_por_idx on public.sandbox_cenas (criado_por);
create index sandbox_cenas_atualizado_por_idx on public.sandbox_cenas (atualizado_por);

alter table public.sandbox_cenas enable row level security;
create policy "membro lê cenas"    on public.sandbox_cenas for select to authenticated using ((select privado.eh_membro()));
create policy "membro cria cenas"  on public.sandbox_cenas for insert to authenticated with check ((select privado.eh_membro()));
create policy "membro muda cenas"  on public.sandbox_cenas for update to authenticated
  using ((select privado.eh_membro())) with check ((select privado.eh_membro()));
create policy "membro apaga cenas" on public.sandbox_cenas for delete to authenticated using ((select privado.eh_membro()));
grant select, insert, update, delete on public.sandbox_cenas to authenticated;
grant all on public.sandbox_cenas to service_role;

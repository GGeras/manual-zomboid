-- Roteiros 3D (Central → Sandbox → Roteiros, 13/12): uma história = uma sequência de mapas (takes).
-- Cada take é uma linha de sandbox_cenas com roteiro_id + ordem: uma CÓPIA do cenário de origem (origem_id),
-- então mexer no take não muda o cenário original. Cenário sem roteiro_id = cenário base (biblioteca).
-- Pacote para o Claude: python plataforma/scripts/sandbox_roteiro.py <id>. Doc: plataforma/sandbox.md.
create table public.sandbox_roteiros (
  id             uuid primary key default gen_random_uuid(),
  titulo         text not null check (char_length(titulo) between 1 and 80),
  ideia          text not null default '' check (char_length(ideia) <= 4000),
  status         text not null default 'rascunho' check (status in ('rascunho', 'pronto', 'producao', 'feito')),
  criado_em      timestamptz not null default now(),
  criado_por     smallint references public.membros (id),
  atualizado_em  timestamptz not null default now(),
  atualizado_por smallint references public.membros (id)
);
create index sandbox_roteiros_criado_por_idx on public.sandbox_roteiros (criado_por);
create index sandbox_roteiros_atualizado_por_idx on public.sandbox_roteiros (atualizado_por);

alter table public.sandbox_cenas
  add column roteiro_id uuid references public.sandbox_roteiros (id) on delete cascade,
  add column ordem      smallint check (ordem between 1 and 999),
  add column origem_id  uuid references public.sandbox_cenas (id) on delete set null,
  add column nota       text check (char_length(nota) <= 2000),
  add column miniatura  text check (char_length(miniatura) <= 120000);
create index sandbox_cenas_roteiro_idx on public.sandbox_cenas (roteiro_id, ordem);
create index sandbox_cenas_origem_idx on public.sandbox_cenas (origem_id);

alter table public.sandbox_roteiros enable row level security;
create policy "membro lê roteiros"    on public.sandbox_roteiros for select to authenticated using ((select privado.eh_membro()));
create policy "membro cria roteiros"  on public.sandbox_roteiros for insert to authenticated with check ((select privado.eh_membro()));
create policy "membro muda roteiros"  on public.sandbox_roteiros for update to authenticated
  using ((select privado.eh_membro())) with check ((select privado.eh_membro()));
create policy "membro apaga roteiros" on public.sandbox_roteiros for delete to authenticated using ((select privado.eh_membro()));
grant select, insert, update, delete on public.sandbox_roteiros to authenticated;
grant all on public.sandbox_roteiros to service_role;

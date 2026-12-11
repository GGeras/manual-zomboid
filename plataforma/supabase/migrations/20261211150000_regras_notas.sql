-- Regras · notas (pedido do Jose, 11/12): o mapa das regras e processos do projeto (aba Regras da Central,
-- gerado da main por plataforma/scripts/regras.py) recebe anotações como o catálogo: ruído, regra cara em token,
-- o que automatizar, regra velha ou em conflito. O Claude lê as abertas no início da sessão
-- (python plataforma/scripts/regras_central.py --pendencias) e aplica nos docs.
--
-- alvo = caminho do doc ou doc#seção (ids do regras.json); hash = hash da seção quando anotou.
-- Estado (calculado na tela e no script): resolvida; 'mudou' (a seção mudou desde a nota: conferir); aberta.
create table public.regras_notas (
  id            bigint generated always as identity primary key,
  alvo          text not null check (char_length(alvo) between 1 and 300),
  hash          text,
  nota          text not null check (char_length(nota) between 1 and 4000),
  autor         smallint not null references public.membros (id) default (privado.membro_id()),
  criado_em     timestamptz not null default now(),
  resolvida     boolean not null default false,
  resolvida_em  timestamptz,
  resolvida_por smallint references public.membros (id)
);
create index regras_notas_alvo_idx on public.regras_notas (alvo);
create index regras_notas_autor_idx on public.regras_notas (autor);
create index regras_notas_resolvida_por_idx on public.regras_notas (resolvida_por);

alter table public.regras_notas enable row level security;
create policy "membro lê notas de regra"   on public.regras_notas for select to authenticated using ((select privado.eh_membro()));
create policy "membro anota regra"         on public.regras_notas for insert to authenticated
  with check ((select privado.eh_membro()) and autor = (select privado.membro_id()) and not resolvida);
create policy "membro resolve nota"        on public.regras_notas for update to authenticated
  using ((select privado.eh_membro())) with check ((select privado.eh_membro()));
create policy "autor apaga nota aberta"    on public.regras_notas for delete to authenticated
  using (autor = (select privado.membro_id()) and not resolvida);
grant select, delete on public.regras_notas to authenticated;
grant insert (alvo, hash, nota) on public.regras_notas to authenticated;
grant update (resolvida, resolvida_em, resolvida_por) on public.regras_notas to authenticated;
grant all on public.regras_notas to service_role;

create view public.regras_notas_v with (security_invoker = true) as
select n.*, a.nome as autor_nome, r.nome as resolvida_por_nome
  from public.regras_notas n
  join public.membros a on a.id = n.autor
  left join public.membros r on r.id = n.resolvida_por;
revoke all on public.regras_notas_v from anon;
grant select on public.regras_notas_v to authenticated;

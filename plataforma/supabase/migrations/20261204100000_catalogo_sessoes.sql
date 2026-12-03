-- Catálogo · sessões de revisão (pedido do Jose, 04/12): "Começar revisão" abre uma sessão do membro;
-- tudo o que ele anota/aprova enquanto ela está aberta fica ligado a ela; ao encerrar, a Central gera um .txt
-- com as anotações por item, que o membro manda para o próprio Claude corrigir, renderizar e subir.
-- Uma sessão aberta por membro. Sessões são de quem abriu (Jose e Bruno separados).

create table public.catalogo_sessoes (
  id           uuid primary key default gen_random_uuid(),
  autor        smallint not null references public.membros (id),
  titulo       text not null default '',
  iniciada_em  timestamptz not null default now(),
  encerrada_em timestamptz
);
create unique index catalogo_sessoes_uma_aberta on public.catalogo_sessoes (autor) where encerrada_em is null;
create index catalogo_sessoes_autor_idx on public.catalogo_sessoes (autor, iniciada_em desc);

alter table public.catalogo_revisoes add column sessao_id uuid references public.catalogo_sessoes (id) on delete set null;
create index catalogo_revisoes_sessao_idx on public.catalogo_revisoes (sessao_id);

-- sessão aberta do membro logado (para a policy de insert)
create function privado.sessao_aberta(s uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.catalogo_sessoes
                  where id = s and encerrada_em is null and autor = (select privado.membro_id()));
$$;
revoke all on function privado.sessao_aberta(uuid) from public, anon;
grant execute on function privado.sessao_aberta(uuid) to authenticated;

alter policy "membro revisa" on public.catalogo_revisoes
  with check ((select privado.eh_membro()) and autor = (select privado.membro_id()) and resolvida = false
              and (sessao_id is null or (select privado.sessao_aberta(sessao_id))));

alter table public.catalogo_sessoes enable row level security;
create policy "membro lê sessões"      on public.catalogo_sessoes for select to authenticated using ((select privado.eh_membro()));
create policy "membro abre sessão"     on public.catalogo_sessoes for insert to authenticated
  with check (autor = (select privado.membro_id()) and encerrada_em is null);
create policy "autor encerra sessão"   on public.catalogo_sessoes for update to authenticated
  using (autor = (select privado.membro_id())) with check (autor = (select privado.membro_id()));

revoke all on public.catalogo_sessoes from anon;
grant select, insert on public.catalogo_sessoes to authenticated;
grant update (titulo, encerrada_em) on public.catalogo_sessoes to authenticated;
grant all on public.catalogo_sessoes to service_role;

-- anotações com a sessão (a view é recriada para expor sessao_id)
create or replace view public.catalogo_notas with (security_invoker = true) as
select r.id, r.item_id, r.hash, r.versao, r.nota, r.tempo, r.criado_em, r.resolvida, r.resolvida_em,
       a.nome as autor_nome, rp.nome as resolvida_por_nome,
       case when r.resolvida                         then 'resolvida'
            when i.hash = r.hash                     then 'anotada'
            when coalesce(i.previa_hash, '') <> i.hash then 'sem render'
            else 'para conferir' end as estado,
       r.sessao_id
  from public.catalogo_revisoes r
  join public.catalogo_itens i on i.id = r.item_id
  join public.membros a on a.id = r.autor
  left join public.membros rp on rp.id = r.resolvida_por
 where r.decisao = 'corrigir';

alter publication supabase_realtime add table public.catalogo_sessoes;

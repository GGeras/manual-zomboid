-- Central · Catálogo de elementos e animações (briefing canal/processo/15-catalogo-de-elementos.md).
-- catalogo_itens: dono = repo (projeto/catalogo/catalogo.json), escrito pelo sync_repo.py (service_role).
-- catalogo_revisoes: nasce na Central (membro aprova ou pede correção). Vale para a versão (hash) revisada:
-- se o código do item muda, o hash muda e o item volta para 'a revisar' sozinho.
-- Prévias: bucket PRIVADO 'catalogo' (assets do jogo), só membro logado lê; upload só pelo service_role.

create table public.catalogo_itens (
  id              text primary key,             -- animacao.s_pills
  nome            text not null,
  categoria       text not null,
  arquivo         text not null,                -- pz.js#SOBREVIVENTE
  parametros      text not null default '',
  episodios       text[] not null default '{}',
  hash            text not null,                -- impressão do código do item
  versao          int not null default 1,
  previa          text not null,                -- imagem | video | audio
  previa_path     text,                         -- caminho no bucket 'catalogo' (null = sem prévia ainda)
  previa_hash     text,                         -- hash do item quando a prévia foi feita
  sincronizado_em timestamptz not null default now()
);
create index catalogo_itens_cat_idx on public.catalogo_itens (categoria);

create table public.catalogo_revisoes (
  id         uuid primary key default gen_random_uuid(),
  item_id    text not null references public.catalogo_itens (id) on delete cascade,
  hash       text not null,                     -- versão revisada
  versao     int not null,
  decisao    text not null check (decisao in ('aprovado', 'corrigir')),
  nota       text not null default '',
  autor      smallint not null references public.membros (id),
  resolvida  boolean not null default false,    -- correção feita (marcada pelo script de pendências)
  criado_em  timestamptz not null default now(),
  check (decisao = 'aprovado' or length(trim(nota)) > 0)   -- pedir correção exige texto
);
create index catalogo_revisoes_item_idx on public.catalogo_revisoes (item_id, criado_em desc);
create index catalogo_revisoes_autor_idx on public.catalogo_revisoes (autor);

-- membro logado (id da tabela membros), para gravar o autor da revisão
create function privado.membro_id() returns smallint
language sql stable security definer set search_path = '' as $$
  select id from public.membros where user_id = (select auth.uid());
$$;
revoke all on function privado.membro_id() from public, anon;
grant execute on function privado.membro_id() to authenticated;

-- status atual: última revisão DA VERSÃO ATUAL (hash); sem revisão = 'a revisar'
create view public.catalogo with (security_invoker = true) as
select i.*,
       coalesce(r.decisao, 'a revisar') as status,
       r.nota      as nota,
       r.criado_em as revisado_em,
       m.nome      as revisado_por
  from public.catalogo_itens i
  left join lateral (
    select * from public.catalogo_revisoes r
     where r.item_id = i.id and r.hash = i.hash
     order by r.criado_em desc limit 1
  ) r on true
  left join public.membros m on m.id = r.autor;

-- ---------- RLS ----------
alter table public.catalogo_itens    enable row level security;
alter table public.catalogo_revisoes enable row level security;

create policy "membro lê catalogo_itens"    on public.catalogo_itens    for select to authenticated using ((select privado.eh_membro()));
create policy "membro lê catalogo_revisoes" on public.catalogo_revisoes for select to authenticated using ((select privado.eh_membro()));
create policy "membro revisa"               on public.catalogo_revisoes for insert to authenticated
  with check ((select privado.eh_membro()) and autor = (select privado.membro_id()) and resolvida = false);

revoke all on public.catalogo_itens, public.catalogo_revisoes, public.catalogo from anon;
revoke insert, update, delete, truncate on public.catalogo_itens from authenticated;
revoke update, delete, truncate on public.catalogo_revisoes from authenticated;
grant select on public.catalogo_itens, public.catalogo_revisoes, public.catalogo to authenticated;
grant insert on public.catalogo_revisoes to authenticated;
grant all on public.catalogo_itens, public.catalogo_revisoes, public.catalogo to service_role;

alter publication supabase_realtime add table public.catalogo_itens, public.catalogo_revisoes;

-- ---------- Storage: prévias privadas ----------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('catalogo', 'catalogo', false, 20971520, array['video/mp4', 'image/png', 'image/jpeg', 'audio/ogg', 'audio/mpeg'])
on conflict (id) do nothing;

create policy "membro lê prévias do catálogo" on storage.objects for select to authenticated
  using (bucket_id = 'catalogo' and (select privado.eh_membro()));

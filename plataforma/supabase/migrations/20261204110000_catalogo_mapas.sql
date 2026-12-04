-- Catálogo · Mapas (pedido do Jose, 04/12): cada cenário vira um lugar com mapa grande renderizado.
--   catalogo_itens.lugar: elementos do catálogo que o lugar usa + linha de canal/lugares-de-gravacao.md (vem do repo)
--   catalogo_itens.mapa:  conversão pixel -> mundo do mapa (pipeline/mapa_catalogo.mjs, subido pelo --previas)
--   catalogo_revisoes.ponto: onde no mapa a anotação foi feita ({x, z} em ladrilhos do lugar; {px, py} no mapa)

alter table public.catalogo_itens add column lugar jsonb, add column mapa jsonb;
alter table public.catalogo_revisoes add column ponto jsonb;

drop view public.catalogo;
create view public.catalogo with (security_invoker = true) as
select i.*,
       n.total            as notas_total,
       n.abertas          as notas_abertas,
       n.anotadas         as notas_anotadas,
       n.sem_render       as notas_sem_render,
       n.para_conferir    as notas_para_conferir,
       n.ultima           as nota_ultima_em,
       case when n.anotadas > 0      then 'anotado'
            when n.sem_render > 0    then 'sem render'
            when n.para_conferir > 0 then 'para conferir'
            when ap.ok               then 'aprovado'
            else 'a revisar' end as etapa,
       ap.em  as aprovado_em,
       ap.por as aprovado_por,
       -- compatibilidade com a tela anterior (até o deploy novo)
       case when n.abertas > 0 then 'corrigir' when ap.ok then 'aprovado' else 'a revisar' end as status,
       null::text as nota, ap.em as revisado_em, ap.por as revisado_por
  from public.catalogo_itens i
  cross join lateral (
    select count(*)::int                                          as total,
           count(*) filter (where estado <> 'resolvida')::int     as abertas,
           count(*) filter (where estado = 'anotada')::int        as anotadas,
           count(*) filter (where estado = 'sem render')::int     as sem_render,
           count(*) filter (where estado = 'para conferir')::int  as para_conferir,
           max(criado_em)                                         as ultima
      from public.catalogo_notas x where x.item_id = i.id
  ) n
  left join lateral (
    select true as ok, r.criado_em as em, m.nome as por
      from public.catalogo_revisoes r join public.membros m on m.id = r.autor
     where r.item_id = i.id and r.hash = i.hash and r.decisao = 'aprovado'
     order by r.criado_em desc limit 1
  ) ap on true;

create or replace view public.catalogo_notas with (security_invoker = true) as
select r.id, r.item_id, r.hash, r.versao, r.nota, r.tempo, r.criado_em, r.resolvida, r.resolvida_em,
       a.nome as autor_nome, rp.nome as resolvida_por_nome,
       case when r.resolvida                         then 'resolvida'
            when i.hash = r.hash                     then 'anotada'
            when coalesce(i.previa_hash, '') <> i.hash then 'sem render'
            else 'para conferir' end as estado,
       r.sessao_id, r.ponto
  from public.catalogo_revisoes r
  join public.catalogo_itens i on i.id = r.item_id
  join public.membros a on a.id = r.autor
  left join public.membros rp on rp.id = r.resolvida_por
 where r.decisao = 'corrigir';

revoke all on public.catalogo from anon;
grant select on public.catalogo to authenticated;
grant all on public.catalogo to service_role;

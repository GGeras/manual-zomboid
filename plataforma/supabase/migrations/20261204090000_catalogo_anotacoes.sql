-- Catálogo · anotações com ciclo de vida (pedido do Jose, 04/12): saber quais itens têm anotação, quantas,
-- quantas só anotadas (código não mudou), quantas corrigidas mas sem render novo, quais prontas para conferir e quais resolvidas.
--
-- Estado de cada anotação (decisao = 'corrigir'), calculado (nada a atualizar à mão):
--   resolvida      -> marcada como feita (botão "Resolver", ou ao aprovar o item)
--   anotada        -> o código do item ainda é o mesmo de quando anotou (hash igual)
--   sem render     -> o código mudou, mas a prévia ainda é da versão antiga
--   para conferir  -> código mudou e a prévia nova já subiu: falta alguém olhar
-- Etapa do item: a pior anotação aberta (anotada > sem render > para conferir); sem anotação aberta:
--   'aprovado' (aprovado na versão atual) ou 'a revisar'.

alter table public.catalogo_revisoes
  add column tempo         numeric,               -- segundo do vídeo da prévia onde está o problema (opcional)
  add column resolvida_em  timestamptz,
  add column resolvida_por smallint references public.membros (id);
create index catalogo_revisoes_resolvida_por_idx on public.catalogo_revisoes (resolvida_por);

-- membro pode marcar/desmarcar como resolvida (só essas colunas)
grant update (resolvida, resolvida_em, resolvida_por) on public.catalogo_revisoes to authenticated;
create policy "membro resolve anotação" on public.catalogo_revisoes for update to authenticated
  using ((select privado.eh_membro()) and decisao = 'corrigir')
  with check ((select privado.eh_membro()) and decisao = 'corrigir');
-- quem anotou pode apagar a própria anotação ainda aberta (erro de digitação etc.)
grant delete on public.catalogo_revisoes to authenticated;
create policy "autor apaga anotação aberta" on public.catalogo_revisoes for delete to authenticated
  using (autor = (select privado.membro_id()) and decisao = 'corrigir' and not resolvida);

-- a insert antiga exigia resolvida = false: continua valendo

create view public.catalogo_notas with (security_invoker = true) as
select r.id, r.item_id, r.hash, r.versao, r.nota, r.tempo, r.criado_em, r.resolvida, r.resolvida_em,
       a.nome as autor_nome, rp.nome as resolvida_por_nome,
       case when r.resolvida                         then 'resolvida'
            when i.hash = r.hash                     then 'anotada'
            when coalesce(i.previa_hash, '') <> i.hash then 'sem render'
            else 'para conferir' end as estado
  from public.catalogo_revisoes r
  join public.catalogo_itens i on i.id = r.item_id
  join public.membros a on a.id = r.autor
  left join public.membros rp on rp.id = r.resolvida_por
 where r.decisao = 'corrigir';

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

revoke all on public.catalogo, public.catalogo_notas from anon;
grant select on public.catalogo, public.catalogo_notas to authenticated;
grant all on public.catalogo, public.catalogo_notas to service_role;

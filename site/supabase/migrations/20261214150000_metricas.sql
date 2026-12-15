-- Métricas do lançamento (plataforma/site.md §7), calculadas no banco.
-- Quem lê: moderador/admin pelo painel do site (/comunidade/moderacao) e a Central pelo service_role (relatório quinzenal).
-- "Visitantes que criam conta" depende do Cloudflare Web Analytics: fica de fora (o banco não vê visitas).
-- "Volta em 7 dias" conta ação (post, resposta, Brabo, voto em tierlist), não visita.
create or replace function public.metricas(p_dias int default 30)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare
  ini timestamptz := now() - make_interval(days => greatest(7, least(coalesce(p_dias, 30), 365)));
  dias numeric := extract(epoch from now() - ini) / 86400;
  r jsonb;
begin
  if auth.uid() is not null and not public.eh_moderador() then raise exception 'sem_permissao'; end if;

  with atv as (                                   -- toda ação de uma conta
    select autor as u, criado_em as em from public.topicos where autor is not null and not canal
    union all select autor, criado_em from public.comentarios where autor is not null
    union all select usuario, criado_em from public.votos
    union all select usuario, criado_em from public.tierlist_votos
    union all select autor, criado_em from public.tierlist_comentarios where autor is not null
  ), posts as (                                   -- só escrever (tópico, resposta, comentário de tierlist)
    select autor as u, criado_em as em from public.topicos where autor is not null and not canal
    union all select autor, criado_em from public.comentarios where autor is not null
    union all select autor, criado_em from public.tierlist_comentarios where autor is not null
  ), novas as (                                   -- contas com pelo menos 7 dias, criadas no período
    select id, criado_em from public.perfis where criado_em >= ini and criado_em <= now() - interval '7 days'
  ), primeira as (
    select u, min(em) as em from atv group by u
  ), coorte as (
    select u, em from primeira where em >= ini and em <= now() - interval '7 days'
  ), tops as (                                    -- tópicos das pessoas com pelo menos 24 h
    select t.id, t.autor, t.criado_em from public.topicos t
    where not t.canal and t.estado = 'publicado' and t.criado_em >= ini and t.criado_em <= now() - interval '24 hours'
  )
  select jsonb_build_object(
    'dias', round(dias),
    'contas_novas', (select count(*) from public.perfis where criado_em >= ini),
    'postam_7d', (select case when count(*) = 0 then null else round(100.0 * count(*) filter (where exists (
        select 1 from posts p where p.u = n.id and p.em < n.criado_em + interval '7 days')) / count(*)) end from novas n),
    'topicos_semana', (select round(count(*) / greatest(dias / 7, 1), 1) from public.topicos where not canal and estado = 'publicado' and criado_em >= ini),
    'resposta_24h', (select case when count(*) = 0 then null else round(100.0 * count(*) filter (where exists (
        select 1 from public.comentarios c where c.topico = t.id and c.estado = 'publicado' and c.autor is distinct from t.autor
          and c.criado_em < t.criado_em + interval '24 hours')) / count(*)) end from tops t),
    'voltam_7d', (select case when count(*) = 0 then null else round(100.0 * count(*) filter (where exists (
        select 1 from atv a where a.u = k.u and a.em >= date_trunc('day', k.em) + interval '1 day' and a.em < k.em + interval '7 days')) / count(*)) end from coorte k),
    'base', jsonb_build_object(
      'contas', (select count(*) from public.perfis),
      'topicos', (select count(*) from public.topicos where not canal and estado = 'publicado'),
      'respostas', (select count(*) from public.comentarios where estado = 'publicado'),
      'tierlist_votos', (select count(*) from public.tierlist_votos)),
    'metas', jsonb_build_object('postam_7d', 30, 'topicos_semana', 20, 'resposta_24h', 70, 'voltam_7d', 25)
  ) into r;
  return r;
end $$;

revoke execute on function public.metricas(int) from public, anon;
grant execute on function public.metricas(int) to authenticated, service_role;

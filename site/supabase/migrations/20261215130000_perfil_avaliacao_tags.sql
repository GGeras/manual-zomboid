-- Perfil: foto, avaliação entre sobreviventes e tags (15/12, pedidos do Bruno).
-- Foto: uma das profissões do jogo (sem escolha = uma sorteada pelo nome, só na tela) ou imagem enviada pelo site.
-- Avaliação: cada conta avalia outra uma vez (pode mudar ou tirar): nota de 1 a 5 + até 3 marcas
--   (respeitoso, inteligente, prestativo, negativo). Só conta com 1 dia ou mais avalia; 30 avaliações por dia.
-- Tags: calculadas na hora, ninguém escreve à mão:
--   equipe · pioneiro (100 primeiras contas) · mais ativo (top 10 em 30 dias) · bem avaliado (média >= 4,5 com 5+ notas)
--   respeitoso / inteligente / prestativo (5+ marcas e metade ou mais de quem avaliou) · negativo (5+ marcas e 40% ou mais).
-- A equipe vê quem avaliou quem na ficha do painel e apaga avaliação abusiva (fica no log).

create table public.avaliacoes (
  de uuid not null references public.perfis (id) on delete cascade,
  para uuid not null references public.perfis (id) on delete cascade,
  nota smallint not null check (nota between 1 and 5),
  marcas text[] not null default '{}' check (
    marcas <@ array['respeitoso', 'inteligente', 'prestativo', 'negativo'] and cardinality(marcas) <= 3
    and not (marcas @> array['negativo'] and marcas && array['respeitoso', 'prestativo'])),
  criado_em timestamptz not null default now(),
  mudado_em timestamptz not null default now(),
  primary key (de, para),
  check (de <> para)
);
create index avaliacoes_para on public.avaliacoes (para);
alter table public.avaliacoes enable row level security; -- sem política: só pelas funções
revoke all on table public.avaliacoes from anon, authenticated;

-- ---------- foto ----------
create function public.definir_avatar(p_url text) returns void language plpgsql security definer set search_path = '' as $$
declare u text := nullif(trim(coalesce(p_url, '')), '');
begin
  perform public.conferir_autor();
  if u is not null and u !~ '^/jogo/itens/profession_[a-z0-9]+\.png$' and not public.imagens_ok(jsonb_build_array(jsonb_build_object('url', u))) then
    raise exception 'imagem_de_fora';
  end if;
  update public.perfis set avatar_url = u where id = auth.uid();
end $$;

-- ---------- avaliar ----------
create function public.avaliar(p_usuario text, p_nota int, p_marcas text[] default '{}') returns void language plpgsql security definer set search_path = '' as $$
declare p public.perfis := public.conferir_autor(); alvo uuid; m text[] := array(select distinct x from unnest(coalesce(p_marcas, '{}')) x);
begin
  if p.usuario is null then raise exception 'sem_usuario'; end if;
  select id into alvo from public.perfis where usuario = p_usuario;
  if alvo is null then raise exception 'usuario_inexistente'; end if;
  if alvo = p.id then raise exception 'avaliar_si'; end if;
  if p.criado_em > now() - interval '24 hours' then raise exception 'avaliar_conta_nova'; end if;
  if p_nota is null or p_nota not between 1 and 5 then raise exception 'avaliacao_invalida'; end if;
  if not (m <@ array['respeitoso', 'inteligente', 'prestativo', 'negativo']) or cardinality(m) > 3
     or (m @> array['negativo'] and m && array['respeitoso', 'prestativo']) then raise exception 'avaliacao_invalida'; end if;
  if not exists (select 1 from public.avaliacoes where de = p.id and para = alvo)
     and (select count(*) from public.avaliacoes where de = p.id and criado_em > now() - interval '1 day') >= 30 then raise exception 'limite_avaliacoes'; end if;
  insert into public.avaliacoes (de, para, nota, marcas) values (p.id, alvo, p_nota, m)
  on conflict (de, para) do update set nota = excluded.nota, marcas = excluded.marcas, mudado_em = now();
end $$;

create function public.tirar_avaliacao(p_usuario text) returns void language sql security definer set search_path = '' as $$
  delete from public.avaliacoes where de = auth.uid() and para = (select id from public.perfis where usuario = p_usuario)
$$;

-- ---------- tags ----------
-- pontos de atividade em 30 dias: tópico 3, resposta 2, comentário de tierlist 1, voto 0,5, mensagem de chat 0,2
create function public.ativos_top(p_limite int default 10) returns table (id uuid, pontos numeric) language sql stable security definer set search_path = '' as $$
  with a as (
    select autor as u, 3.0 as v from public.topicos where autor is not null and not canal and estado = 'publicado' and criado_em > now() - interval '30 days'
    union all select autor, 2.0 from public.comentarios where autor is not null and estado = 'publicado' and criado_em > now() - interval '30 days'
    union all select autor, 1.0 from public.tierlist_comentarios where autor is not null and estado = 'publicado' and criado_em > now() - interval '30 days'
    union all select usuario, 0.5 from public.votos where criado_em > now() - interval '30 days'
    union all select usuario, 0.5 from public.tierlist_votos where criado_em > now() - interval '30 days'
    union all select autor, 0.2 from public.chat_mensagens where estado = 'publicado' and criado_em > now() - interval '30 days'
  )
  select a.u, sum(a.v) from a join public.perfis p on p.id = a.u and p.papel = 'usuario'
  group by a.u having sum(a.v) >= 10 order by sum(a.v) desc limit least(greatest(coalesce(p_limite, 10), 1), 50)
$$;

create function public.tags_de(p_id uuid) returns jsonb language sql stable security definer set search_path = '' as $$
  with p as (select * from public.perfis where id = p_id),
  av as (select count(*) as n, avg(nota) as media,
           count(*) filter (where marcas @> array['respeitoso']) as respeitoso, count(*) filter (where marcas @> array['inteligente']) as inteligente,
           count(*) filter (where marcas @> array['prestativo']) as prestativo, count(*) filter (where marcas @> array['negativo']) as negativo
         from public.avaliacoes where para = p_id)
  select coalesce(jsonb_agg(t), '[]') from (
    select 'equipe' as t from p where p.papel <> 'usuario'
    union all select 'pioneiro' from p where (select count(*) from public.perfis q where q.criado_em < p.criado_em) < 100
    union all select 'ativo' where exists (select 1 from public.ativos_top(10) x where x.id = p_id)
    union all select 'bem_avaliado' from av where av.n >= 5 and av.media >= 4.5
    union all select 'respeitoso' from av where av.respeitoso >= 5 and av.respeitoso * 2 >= av.n
    union all select 'inteligente' from av where av.inteligente >= 5 and av.inteligente * 2 >= av.n
    union all select 'prestativo' from av where av.prestativo >= 5 and av.prestativo * 2 >= av.n
    union all select 'negativo' from av where av.negativo >= 5 and av.negativo * 5 >= av.n * 2
  ) s
$$;

-- perfil público: nota, marcas, tags e (com conta) a minha avaliação para essa pessoa
create function public.avaliacao_perfil(p_usuario text) returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'total', (select count(*) from public.avaliacoes where para = p.id),
    'media', (select round(avg(nota)::numeric, 1) from public.avaliacoes where para = p.id),
    'notas', (select jsonb_object_agg(n, coalesce(c, 0)) from generate_series(1, 5) n left join (select nota, count(*) as c from public.avaliacoes where para = p.id group by nota) x on x.nota = n),
    'marcas', (select jsonb_object_agg(m, (select count(*) from public.avaliacoes where para = p.id and marcas @> array[m])) from unnest(array['respeitoso', 'inteligente', 'prestativo', 'negativo']) m),
    'tags', public.tags_de(p.id),
    'minha', (select jsonb_build_object('nota', a.nota, 'marcas', a.marcas) from public.avaliacoes a where a.de = auth.uid() and a.para = p.id))
  from public.perfis p where p.usuario = p_usuario
$$;

-- ranking da Comunidade (mais ativos em 30 dias e mais bem avaliados)
create function public.ranking_sobreviventes() returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'ativos', (select coalesce(jsonb_agg(jsonb_build_object('usuario', p.usuario, 'avatar', p.avatar_url, 'pontos', round(x.pontos)) order by x.pontos desc), '[]')
               from public.ativos_top(10) x join public.perfis p on p.id = x.id where p.usuario is not null),
    'avaliados', (select coalesce(jsonb_agg(y order by y.media desc, y.total desc), '[]') from (
        select p.usuario, p.avatar_url as avatar, round(avg(a.nota)::numeric, 1) as media, count(*) as total
        from public.avaliacoes a join public.perfis p on p.id = a.para where p.usuario is not null
        group by p.usuario, p.avatar_url having count(*) >= 3 order by avg(a.nota) desc, count(*) desc limit 10) y))
$$;

-- ---------- equipe ----------
create function public.avaliacoes_admin(p_usuario text) returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare alvo uuid; r jsonb;
begin
  perform public.exigir_equipe();
  select id into alvo from public.perfis where usuario = p_usuario; if alvo is null then raise exception 'usuario_inexistente'; end if;
  select jsonb_build_object(
    'resumo', public.avaliacao_perfil(p_usuario) - 'minha',
    'recebidas', (select coalesce(jsonb_agg(jsonb_build_object('usuario', q.usuario, 'nota', a.nota, 'marcas', a.marcas, 'em', a.mudado_em, 'conta_criada', q.criado_em) order by a.mudado_em desc), '[]')
                  from public.avaliacoes a join public.perfis q on q.id = a.de where a.para = alvo),
    'feitas', (select coalesce(jsonb_agg(jsonb_build_object('usuario', q.usuario, 'nota', a.nota, 'marcas', a.marcas, 'em', a.mudado_em) order by a.mudado_em desc), '[]')
               from public.avaliacoes a join public.perfis q on q.id = a.para where a.de = alvo)
  ) into r;
  return r;
end $$;

create function public.apagar_avaliacao(p_de text, p_para text, p_motivo text default null) returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.eh_moderador() then raise exception 'sem_permissao'; end if;
  delete from public.avaliacoes where de = (select id from public.perfis where usuario = p_de) and para = (select id from public.perfis where usuario = p_para);
  insert into public.moderacao_log (quem, acao, alvo, motivo) values (auth.uid(), 'apagar avaliacao', 'u:' || p_para, 'de @' || p_de || coalesce(' · ' || p_motivo, ''));
end $$;

revoke execute on function public.definir_avatar(text), public.avaliar(text, int, text[]), public.tirar_avaliacao(text), public.avaliacoes_admin(text),
  public.apagar_avaliacao(text, text, text), public.ativos_top(int), public.tags_de(uuid) from public, anon;
grant execute on function public.definir_avatar(text), public.avaliar(text, int, text[]), public.tirar_avaliacao(text), public.avaliacoes_admin(text),
  public.apagar_avaliacao(text, text, text) to authenticated;
revoke execute on function public.ativos_top(int), public.tags_de(uuid) from authenticated;
grant execute on function public.avaliacao_perfil(text), public.ranking_sobreviventes() to anon, authenticated;

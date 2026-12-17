-- Mais interação na Comunidade, parte 3 (Klistro, 17/12):
--  1. Reações no chat ao vivo (m:<id>), as mesmas 5 dos comentários. O autor recebe aviso no sino
--     (1 por mensagem: o não lido sobe com a reação mais nova), com o trecho da mensagem e o link da sala.
--  2. Tags nas mensagens: cada conta escolhe até 3 das tags que já ganhou para aparecer ao lado do nome
--     (chat, tópicos, respostas, comentários de tierlist e recados). Padrão: só o Dia 1 (como era).
--     "Equipe" segue sempre visível (canal/mod); "Negativo" não é escolhível. Só aparece tag ganha.
--  3. Quem viu seu perfil: conta só visita de quem está logado (anônimo não entra). Só o dono vê a lista.
--     Guarda a última visita de cada conta (90 dias). Apagar qualquer uma das contas apaga a visita.
-- Rodar ANTES de publicar o site desta versão.

-- ================================================================ 1. reações no chat
alter table public.reacoes drop constraint reacoes_alvo_check;
alter table public.reacoes add constraint reacoes_alvo_check check (alvo ~ '^(c|tc|m):.+$');

alter table public.notificacoes add column chat_mensagem bigint references public.chat_mensagens (id) on delete cascade;
create index notificacoes_chat on public.notificacoes (chat_mensagem) where chat_mensagem is not null;

create or replace function public.reagir(p_alvo text, p_reacao text) returns void language plpgsql security definer set search_path = '' as $$
declare p public.perfis := public.conferir_autor(); v_tipo text := split_part(p_alvo, ':', 1); v_id text := substr(p_alvo, position(':' in p_alvo) + 1);
  r text := nullif(trim(coalesce(p_reacao, '')), ''); dono uuid; v_topico text; v_tierlist text; v_msg bigint; v_texto text;
begin
  if p.usuario is null then raise exception 'sem_usuario'; end if;
  if v_tipo = 'c' then select autor, topico into dono, v_topico from public.comentarios where id = v_id and estado = 'publicado';
  elsif v_tipo = 'tc' then select autor, tierlist into dono, v_tierlist from public.tierlist_comentarios where id = v_id and estado = 'publicado';
  elsif v_tipo = 'm' and v_id ~ '^[0-9]{1,18}$' then
    select id, autor, texto into v_msg, dono, v_texto from public.chat_mensagens where id = v_id::bigint and estado = 'publicado';
  else raise exception 'alvo_invalido'; end if;
  if not found then raise exception 'alvo_invalido'; end if;
  if r is null then delete from public.reacoes where usuario = p.id and alvo = p_alvo; return; end if;
  if r not in ('curti', 'valeu', 'kkk', 'aprendi', 'sinistro') then raise exception 'reacao_invalida'; end if;
  if dono = p.id then raise exception 'reagir_si'; end if;
  if (select count(*) from public.reacoes where usuario = p.id and criado_em > now() - interval '1 hour') >= 120 then raise exception 'limite_reacoes'; end if;
  insert into public.reacoes (usuario, alvo, reacao) values (p.id, p_alvo, r)
  on conflict (usuario, alvo) do update set reacao = excluded.reacao, criado_em = now();
  if dono is not null then
    delete from public.notificacoes where para = dono and tipo = 'reacao' and not lida
      and comentario is not distinct from (case when v_tipo = 'c' then v_id end)
      and tierlist_comentario is not distinct from (case when v_tipo = 'tc' then v_id end)
      and chat_mensagem is not distinct from v_msg;
    insert into public.notificacoes (para, de, tipo, topico, comentario, tierlist, tierlist_comentario, chat_mensagem, texto)
    values (dono, p.id, 'reacao', v_topico, case when v_tipo = 'c' then v_id end, v_tierlist, case when v_tipo = 'tc' then v_id end,
            v_msg, case when v_msg is not null then left(v_texto, 140) end);
  end if;
end $$;

create or replace function public.reacoes_de(p_alvos text[]) returns jsonb language sql stable security definer set search_path = '' as $$
  with a as (select distinct x from unnest(coalesce(p_alvos, '{}')) x limit 300),
  ok as (
    select a.x from a where (a.x like 'c:%' and exists (select 1 from public.comentarios c where c.id = substr(a.x, 3) and c.estado = 'publicado'))
                         or (a.x like 'tc:%' and exists (select 1 from public.tierlist_comentarios c where c.id = substr(a.x, 4) and c.estado = 'publicado'))
                         or (a.x ~ '^m:[0-9]{1,18}$' and exists (select 1 from public.chat_mensagens m where m.id = substr(a.x, 3)::bigint and m.estado = 'publicado'))),
  n as (select r.alvo, r.reacao, count(*) as q from public.reacoes r join ok on ok.x = r.alvo group by r.alvo, r.reacao)
  select jsonb_build_object(
    'total', coalesce((select jsonb_object_agg(alvo, v) from (select alvo, jsonb_object_agg(reacao, q) as v from n group by alvo) s), '{}'),
    'minhas', coalesce((select jsonb_object_agg(r.alvo, r.reacao) from public.reacoes r join ok on ok.x = r.alvo where r.usuario = auth.uid()), '{}'))
$$;

-- o sino ganha a sala da mensagem do chat (link) e esconde aviso de mensagem que saiu do ar
drop function public.minhas_notificacoes(int);
create function public.minhas_notificacoes(p_limite int default 30)
returns table (id bigint, tipo text, lida boolean, criado_em timestamptz, topico text, titulo text, comentario text, de text, texto text, tierlist text, sala text)
language sql stable security definer set search_path = '' as $$
  select n.id, n.tipo, n.lida, n.criado_em, n.topico, coalesce(t.titulo, l.titulo), coalesce(n.comentario, n.tierlist_comentario), d.usuario, n.texto, n.tierlist, m.sala
  from public.notificacoes n left join public.topicos t on t.id = n.topico left join public.tierlists l on l.slug = n.tierlist left join public.perfis d on d.id = n.de
    left join public.chat_mensagens m on m.id = n.chat_mensagem
  where n.para = auth.uid() and (t.id is null or t.estado = 'publicado') and (l.slug is null or l.estado = 'publicado')
    and (n.chat_mensagem is null or m.estado = 'publicado')
  order by n.criado_em desc limit least(greatest(p_limite, 1), 100)
$$;

-- ================================================================ 2. tags nas mensagens
alter table public.perfis add column tags_msg text[] not null default '{pioneiro}'
  check (cardinality(tags_msg) <= 3 and tags_msg <@ array['pioneiro', 'ativo', 'bem_avaliado', 'respeitoso', 'inteligente', 'prestativo']);

-- a minha escolha e as tags que já ganhei (as escolhíveis)
create function public.minhas_tags_msg() returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('escolhidas', to_jsonb(p.tags_msg),
    'ganhas', coalesce((select jsonb_agg(t) from jsonb_array_elements_text(public.tags_de(p.id)) t where t not in ('equipe', 'negativo')), '[]'))
  from public.perfis p where p.id = auth.uid()
$$;

create function public.escolher_tags_msg(p_tags text[]) returns void language plpgsql security definer set search_path = '' as $$
declare t text[] := array(select x from unnest(coalesce(p_tags, '{}')) with ordinality u(x, i) where x is not null group by x order by min(i)); -- sem repetir, na ordem escolhida
begin
  if auth.uid() is null then raise exception 'sem_conta'; end if;
  if cardinality(t) > 3 then raise exception 'tags_demais'; end if;
  if not t <@ array['pioneiro', 'ativo', 'bem_avaliado', 'respeitoso', 'inteligente', 'prestativo'] then raise exception 'tag_invalida'; end if;
  update public.perfis set tags_msg = t where id = auth.uid();
end $$;

-- público: para cada @ pedido, as tags que ele escolheu E ganhou, na ordem da escolha: {"Ana": ["pioneiro", "ativo"]}.
-- Quem não aparece não mostra tag. Até 100 @ por chamada.
create function public.tags_msg(p_usuarios text[]) returns jsonb language sql stable security definer set search_path = '' as $$
  with u as (select p.id, p.usuario, p.tags_msg, p.pioneiro_n from public.perfis p
             where p.usuario in (select distinct x from unnest(coalesce(p_usuarios, '{}')) x limit 100) and cardinality(p.tags_msg) > 0),
  top as (select x.id from public.ativos_top(10) x where exists (select 1 from u where 'ativo' = any (u.tags_msg))),
  av as (select a.para, count(*) as n, avg(a.nota) as media,
           count(*) filter (where a.marcas @> array['respeitoso']) as respeitoso, count(*) filter (where a.marcas @> array['inteligente']) as inteligente,
           count(*) filter (where a.marcas @> array['prestativo']) as prestativo
         from public.avaliacoes a join u on u.id = a.para group by a.para),
  ganhas as (
    select u.usuario, g.t, array_position(u.tags_msg, g.t) as ordem from u
    cross join lateral (
      select 'pioneiro' as t where u.pioneiro_n is not null
      union all select 'ativo' where exists (select 1 from top where top.id = u.id)
      union all select 'bem_avaliado' from av where av.para = u.id and av.n >= 5 and av.media >= 4.5
      union all select 'respeitoso' from av where av.para = u.id and av.respeitoso >= 5 and av.respeitoso * 2 >= av.n
      union all select 'inteligente' from av where av.para = u.id and av.inteligente >= 5 and av.inteligente * 2 >= av.n
      union all select 'prestativo' from av where av.para = u.id and av.prestativo >= 5 and av.prestativo * 2 >= av.n) g
    where g.t = any (u.tags_msg))
  select coalesce(jsonb_object_agg(usuario, ts), '{}') from (select usuario, jsonb_agg(t order by ordem) as ts from ganhas group by usuario) s
$$;

-- ================================================================ 3. quem viu seu perfil
create table public.visitas_perfil (
  perfil uuid not null references public.perfis (id) on delete cascade,
  visitante uuid not null references public.perfis (id) on delete cascade,
  visto_em timestamptz not null default now(),
  primary key (perfil, visitante),
  check (perfil <> visitante)
);
create index visitas_perfil_recentes on public.visitas_perfil (perfil, visto_em desc);
create index visitas_perfil_visitante on public.visitas_perfil (visitante);
alter table public.visitas_perfil enable row level security; -- sem política: só pelas funções
revoke all on table public.visitas_perfil from anon, authenticated;

-- sem conta ou no próprio perfil: não faz nada. Regrava no máximo 1 vez a cada 10 min por par.
create function public.registrar_visita(p_usuario text) returns void language plpgsql security definer set search_path = '' as $$
declare alvo uuid;
begin
  if auth.uid() is null or not exists (select 1 from public.perfis where id = auth.uid() and usuario is not null) then return; end if;
  select id into alvo from public.perfis where lower(usuario) = lower(p_usuario);
  if alvo is null or alvo = auth.uid() then return; end if;
  insert into public.visitas_perfil (perfil, visitante) values (alvo, auth.uid())
  on conflict (perfil, visitante) do update set visto_em = now() where public.visitas_perfil.visto_em < now() - interval '10 minutes';
  delete from public.visitas_perfil where perfil = alvo and visto_em < now() - interval '90 days';
end $$;

-- só o dono: quem visitou (mais recente primeiro), 30 por vez; p_antes = visto_em do último já mostrado
create function public.quem_viu_perfil(p_antes timestamptz default null) returns jsonb language sql stable security definer set search_path = '' as $$
  with l as (
    select v.visto_em, a.usuario, a.avatar_url, a.papel, a.pioneiro_n from public.visitas_perfil v join public.perfis a on a.id = v.visitante
    where v.perfil = auth.uid() and v.visto_em > now() - interval '90 days' and a.usuario is not null and (p_antes is null or v.visto_em < p_antes)
    order by v.visto_em desc limit 31)
  select jsonb_build_object(
    'semana', (select count(*) from public.visitas_perfil where perfil = auth.uid() and visto_em > now() - interval '7 days'),
    'total', (select count(*) from public.visitas_perfil where perfil = auth.uid() and visto_em > now() - interval '90 days'),
    'mais', (select count(*) from l) > 30,
    'lista', coalesce((select jsonb_agg(jsonb_build_object('usuario', x.usuario, 'avatar', x.avatar_url, 'papel', x.papel, 'pioneiro', x.pioneiro_n, 'visto_em', x.visto_em) order by x.visto_em desc)
      from (select * from l order by visto_em desc limit 30) x), '[]'))
  where auth.uid() is not null
$$;

-- ================================================================ permissões
revoke execute on function public.minhas_notificacoes(int), public.minhas_tags_msg(), public.escolher_tags_msg(text[]), public.tags_msg(text[]),
  public.registrar_visita(text), public.quem_viu_perfil(timestamptz) from public, anon;
grant execute on function public.minhas_notificacoes(int), public.minhas_tags_msg(), public.escolher_tags_msg(text[]),
  public.registrar_visita(text), public.quem_viu_perfil(timestamptz) to authenticated;
grant execute on function public.tags_msg(text[]) to anon, authenticated;

-- Mais interação na Comunidade (Klistro, 17/12):
--  1. Reações nas respostas de tópico (c:<id>) e nos comentários de tierlist (tc:<id>).
--     5 reações fixas; uma por pessoa em cada comentário (escolher outra troca, a mesma tira). Não reage ao próprio.
--     O dono do comentário recebe 1 aviso no sino por comentário (o aviso não lido sobe com a reação mais nova; não acumula).
--  2. Recados no perfil: mensagem curta (até 500) que outra conta deixa no perfil de alguém.
--     Apagam: o dono do perfil, quem escreveu e a equipe (fica no log). Palavra bloqueada = revisão da equipe.
--     Limites: conta nova não posta link; 1 recado a cada 20 s; 20 por dia; 3 por dia no mesmo perfil.
--     Denúncia (r:<id>): 3 escondem, entra na fila e no painel da moderação. Aviso no sino do dono do perfil.
-- Leitura só por função (as tabelas não abrem para ninguém). Rodar ANTES de publicar o site desta versão:
-- o site novo chama as funções novas; o antigo não usa nada daqui.

create function pg_temp.trocar(f regprocedure, de text, para text) returns void language plpgsql as $$
declare d text := pg_get_functiondef(f);
begin
  if position(de in d) = 0 then raise exception 'trecho não encontrado em %: %', f, de; end if;
  execute replace(d, de, para);
end $$;

-- ================================================================ 1. reações
create table public.reacoes (
  usuario uuid not null references public.perfis (id) on delete cascade,
  alvo text not null check (alvo ~ '^(c|tc):.+$'),
  reacao text not null check (reacao in ('curti', 'valeu', 'kkk', 'aprendi', 'sinistro')),
  criado_em timestamptz not null default now(),
  primary key (usuario, alvo)
);
create index reacoes_alvo on public.reacoes (alvo);
alter table public.reacoes enable row level security; -- sem política: só pelas funções
revoke all on table public.reacoes from anon, authenticated;

-- p_reacao null ou '' tira a reação
create function public.reagir(p_alvo text, p_reacao text) returns void language plpgsql security definer set search_path = '' as $$
declare p public.perfis := public.conferir_autor(); v_tipo text := split_part(p_alvo, ':', 1); v_id text := substr(p_alvo, position(':' in p_alvo) + 1);
  r text := nullif(trim(coalesce(p_reacao, '')), ''); dono uuid; v_topico text; v_tierlist text;
begin
  if p.usuario is null then raise exception 'sem_usuario'; end if;
  if v_tipo = 'c' then select autor, topico into dono, v_topico from public.comentarios where id = v_id and estado = 'publicado';
  elsif v_tipo = 'tc' then select autor, tierlist into dono, v_tierlist from public.tierlist_comentarios where id = v_id and estado = 'publicado';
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
      and tierlist_comentario is not distinct from (case when v_tipo = 'tc' then v_id end);
    insert into public.notificacoes (para, de, tipo, topico, comentario, tierlist, tierlist_comentario)
    values (dono, p.id, 'reacao', v_topico, case when v_tipo = 'c' then v_id end, v_tierlist, case when v_tipo = 'tc' then v_id end);
  end if;
end $$;

-- contagem por alvo (só comentário publicado) e, com conta, a minha reação: {"c:x": {"curti": 2}, ...} e minhas {"c:x": "curti"}
create function public.reacoes_de(p_alvos text[]) returns jsonb language sql stable security definer set search_path = '' as $$
  with a as (select distinct x from unnest(coalesce(p_alvos, '{}')) x limit 300),
  ok as (
    select a.x from a where (a.x like 'c:%' and exists (select 1 from public.comentarios c where c.id = substr(a.x, 3) and c.estado = 'publicado'))
                         or (a.x like 'tc:%' and exists (select 1 from public.tierlist_comentarios c where c.id = substr(a.x, 4) and c.estado = 'publicado'))),
  n as (select r.alvo, r.reacao, count(*) as q from public.reacoes r join ok on ok.x = r.alvo group by r.alvo, r.reacao)
  select jsonb_build_object(
    'total', coalesce((select jsonb_object_agg(alvo, v) from (select alvo, jsonb_object_agg(reacao, q) as v from n group by alvo) s), '{}'),
    'minhas', coalesce((select jsonb_object_agg(r.alvo, r.reacao) from public.reacoes r join ok on ok.x = r.alvo where r.usuario = auth.uid()), '{}'))
$$;

-- ================================================================ 2. recados no perfil
create table public.recados (
  id bigint generated always as identity primary key,
  para uuid not null references public.perfis (id) on delete cascade,
  autor uuid not null references public.perfis (id) on delete cascade,
  texto text not null check (char_length(texto) between 1 and 500),
  estado text not null default 'publicado' check (estado in ('publicado', 'revisao', 'oculto', 'apagado')),
  criado_em timestamptz not null default now(),
  check (para <> autor)
);
create index recados_para on public.recados (para, criado_em desc);
create index recados_autor on public.recados (autor, criado_em desc);
alter table public.recados enable row level security; -- sem política: só pelas funções
revoke all on table public.recados from anon, authenticated;

create function public.deixar_recado(p_usuario text, p_texto text) returns jsonb language plpgsql security definer set search_path = '' as $$
declare p public.perfis := public.conferir_autor(); t text := trim(coalesce(p_texto, '')); alvo uuid; est text; novo bigint;
begin
  if p.usuario is null then raise exception 'sem_usuario'; end if;
  select id into alvo from public.perfis where lower(usuario) = lower(p_usuario);
  if alvo is null then raise exception 'usuario_inexistente'; end if;
  if alvo = p.id then raise exception 'recado_si'; end if;
  if char_length(t) not between 2 and 500 then raise exception 'recado_invalido'; end if;
  if p.papel = 'usuario' then
    if exists (select 1 from public.recados where autor = p.id and criado_em > now() - interval '20 seconds') then raise exception 'recado_devagar'; end if;
    if (select count(*) from public.recados where autor = p.id and criado_em > now() - interval '1 day') >= 20 then raise exception 'limite_recados'; end if;
    if (select count(*) from public.recados where autor = p.id and para = alvo and criado_em > now() - interval '1 day') >= 3 then raise exception 'limite_recados'; end if;
    if p.criado_em > now() - interval '24 hours' and public.tem_link(t) then raise exception 'links_conta_nova'; end if;
  end if;
  est := case when public.tem_palavra_bloqueada(t) then 'revisao' else 'publicado' end;
  insert into public.recados (para, autor, texto, estado) values (alvo, p.id, t, est) returning id into novo;
  if est = 'publicado' then
    insert into public.notificacoes (para, de, tipo, texto) values (alvo, p.id, 'recado', left(t, 140));
  end if;
  return jsonb_build_object('id', novo, 'estado', est);
end $$;

-- mural do perfil: publicados (e os meus em revisão), 20 por vez, mais novos primeiro; p_antes = id do último já mostrado
create function public.recados_de(p_usuario text, p_antes bigint default null) returns jsonb language sql stable security definer set search_path = '' as $$
  with dono as (select id from public.perfis where lower(usuario) = lower(p_usuario)),
  l as (
    select r.*, a.usuario, a.avatar_url, a.papel, a.pioneiro_n from public.recados r join dono on dono.id = r.para join public.perfis a on a.id = r.autor
    where (r.estado = 'publicado' or (r.estado = 'revisao' and r.autor = auth.uid())) and (p_antes is null or r.id < p_antes)
    order by r.id desc limit 21)
  select jsonb_build_object(
    'total', (select count(*) from public.recados r join dono on dono.id = r.para where r.estado = 'publicado'),
    'mais', (select count(*) from l) > 20,
    'lista', coalesce((select jsonb_agg(jsonb_build_object('id', x.id, 'texto', x.texto, 'estado', x.estado, 'criado_em', x.criado_em,
        'autor', jsonb_build_object('usuario', x.usuario, 'avatar', x.avatar_url, 'papel', x.papel, 'pioneiro', x.pioneiro_n),
        'pode_apagar', auth.uid() is not null and (x.autor = auth.uid() or x.para = auth.uid() or public.eh_moderador())) order by x.id desc)
      from (select * from l order by id desc limit 20) x), '[]'))
  from (select 1) s
$$;

-- apaga de vez: quem escreveu ou o dono do perfil; a equipe também (fica no log)
create function public.apagar_recado(p_id bigint) returns void language plpgsql security definer set search_path = '' as $$
declare r public.recados; eu uuid := auth.uid();
begin
  if eu is null then raise exception 'sem_conta'; end if;
  select * into r from public.recados where id = p_id;
  if not found then return; end if;
  if r.autor <> eu and r.para <> eu then
    if not public.eh_moderador() then raise exception 'sem_permissao'; end if;
    insert into public.moderacao_log (quem, acao, alvo, motivo) values (eu, 'apagar recado', 'r:' || p_id, left(r.texto, 120));
  end if;
  delete from public.recados where id = p_id;
end $$;

-- ================================================================ 3. sino: tipos novos
alter table public.notificacoes drop constraint notificacoes_tipo_check;
alter table public.notificacoes add constraint notificacoes_tipo_check check (tipo in ('resposta', 'melhor', 'mencao', 'moderacao', 'reacao', 'recado'));

-- ================================================================ 4. moderação dos recados
alter table public.denuncias
  add column recado bigint references public.recados (id) on delete cascade,
  drop constraint denuncias_check,
  add constraint denuncias_check check (num_nonnulls(topico, comentario, mensagem, tierlist, tierlist_comentario, recado) = 1);
drop index public.denuncias_uma_por_pessoa;
create unique index denuncias_uma_por_pessoa on public.denuncias
  (autor, coalesce(topico, ''), coalesce(comentario, ''), coalesce(mensagem, 0), coalesce(tierlist, ''), coalesce(tierlist_comentario, ''), coalesce(recado, 0));

select pg_temp.trocar('public.denunciar(text, text)', $$if v_tipo not in ('t', 'c', 'm', 'tl', 'tc') then$$, $$if v_tipo not in ('t', 'c', 'm', 'tl', 'tc', 'r') then$$);
select pg_temp.trocar('public.denunciar(text, text)', $$if v_tipo = 'm' and v_id !~ '^\d+$' then raise exception 'alvo_invalido'; end if;$$,
  $$if v_tipo = 'm' and v_id !~ '^\d+$' then raise exception 'alvo_invalido'; end if;
  if v_tipo = 'r' and (v_id !~ '^\d+$' or not exists (select 1 from public.recados where id = v_id::bigint and estado = 'publicado')) then raise exception 'alvo_invalido'; end if;$$);
select pg_temp.trocar('public.denunciar(text, text)', 'tierlist_comentario, motivo, autor)', 'tierlist_comentario, recado, motivo, autor)');
select pg_temp.trocar('public.denunciar(text, text)', $$case when v_tipo = 'tc' then v_id end, left(coalesce(p_motivo, ''), 300), p.id);$$,
  $$case when v_tipo = 'tc' then v_id end, case when v_tipo = 'r' then v_id::bigint end, left(coalesce(p_motivo, ''), 300), p.id);$$);

select pg_temp.trocar('public.denuncia_esconde()', $$    perform public.tl_contar((select tierlist from public.tierlist_comentarios where id = new.tierlist_comentario));
  end if;$$, $$    perform public.tl_contar((select tierlist from public.tierlist_comentarios where id = new.tierlist_comentario));
  elsif new.recado is not null and (select count(*) from public.denuncias where recado = new.recado and estado = 'aberta') >= 3 then
    update public.recados set estado = 'oculto' where id = new.recado and estado = 'publicado';
  end if;$$);

select pg_temp.trocar('public.moderar(text, text, text)', $$    elsif v_tipo = 'm' then update public.chat_mensagens$$,
  $$    elsif v_tipo = 'r' then update public.recados set estado = novo where id = v_id::bigint;
    elsif v_tipo = 'm' then update public.chat_mensagens$$);
select pg_temp.trocar('public.moderar(text, text, text)', $$(v_tipo = 'tc' and tierlist_comentario = v_id)$$,
  $$(v_tipo = 'tc' and tierlist_comentario = v_id) or (v_tipo = 'r' and recado::text = v_id)$$);

select pg_temp.trocar('public.fila_moderacao()', $$    select jsonb_build_object('alvo', 'm:' || m.id$$,
  $$    select jsonb_build_object('alvo', 'r:' || r.id, 'tipo', 'recado para @' || coalesce(q.usuario, '?'), 'texto', r.texto, 'estado', r.estado, 'autor', a.usuario,
      'suspenso', a.suspenso_ate > now(), 'link', '/comunidade/u/' || coalesce(q.usuario, '') || '#recados', 'criado_em', r.criado_em,
      'denuncias', (select coalesce(jsonb_agg(d.motivo), '[]') from public.denuncias d where d.recado = r.id and d.estado = 'aberta'))
    from public.recados r join public.perfis a on a.id = r.autor left join public.perfis q on q.id = r.para
    where r.estado in ('revisao', 'oculto') or exists (select 1 from public.denuncias d where d.recado = r.id and d.estado = 'aberta')
    union all
    select jsonb_build_object('alvo', 'm:' || m.id$$);

select pg_temp.trocar('public.painel_moderacao(int)', 'coalesce(t.autor, k.autor, m.autor, tl.autor, tc.autor) as alvo_autor', 'coalesce(t.autor, k.autor, m.autor, tl.autor, tc.autor, rc.autor) as alvo_autor');
select pg_temp.trocar('public.painel_moderacao(int)', 'left join public.tierlist_comentarios tc on tc.id = d.tierlist_comentario',
  'left join public.tierlist_comentarios tc on tc.id = d.tierlist_comentario left join public.recados rc on rc.id = d.recado');
select pg_temp.trocar('public.usuarios_admin(text, text, int, int)', 'left join public.tierlist_comentarios tc on tc.id = d.tierlist_comentario where coalesce(t.autor, k.autor, m.autor, tl.autor, tc.autor) = p.id',
  'left join public.tierlist_comentarios tc on tc.id = d.tierlist_comentario left join public.recados rc on rc.id = d.recado where coalesce(t.autor, k.autor, m.autor, tl.autor, tc.autor, rc.autor) = p.id');
select pg_temp.trocar('public.usuario_detalhe(text)', $$'tc:' || d.tierlist_comentario)$$, $$'tc:' || d.tierlist_comentario, 'r:' || d.recado)$$);
select pg_temp.trocar('public.usuario_detalhe(text)', 'left join public.tierlist_comentarios tc on tc.id = d.tierlist_comentario',
  'left join public.tierlist_comentarios tc on tc.id = d.tierlist_comentario left join public.recados rc on rc.id = d.recado');
select pg_temp.trocar('public.usuario_detalhe(text)', 'coalesce(t.autor, k.autor, m.autor, tl.autor, tc.autor) = p.id', 'coalesce(t.autor, k.autor, m.autor, tl.autor, tc.autor, rc.autor) = p.id');

-- limpar tudo de uma conta também tira os recados que ela escreveu
select pg_temp.trocar('public.limpar_usuario(text, text, text)',
  $$update public.chat_mensagens set estado = novo where autor = alvo and estado in ('publicado', 'revisao'); get diagnostics k = row_count; n := n + k;$$,
  $$update public.chat_mensagens set estado = novo where autor = alvo and estado in ('publicado', 'revisao'); get diagnostics k = row_count; n := n + k;
  update public.recados set estado = novo where autor = alvo and estado in ('publicado', 'revisao'); get diagnostics k = row_count; n := n + k;$$);

-- ================================================================ 5. permissões
revoke execute on function public.reagir(text, text), public.deixar_recado(text, text), public.apagar_recado(bigint) from public, anon;
grant execute on function public.reagir(text, text), public.deixar_recado(text, text), public.apagar_recado(bigint) to authenticated;
revoke execute on function public.reacoes_de(text[]), public.recados_de(text, bigint) from public;
grant execute on function public.reacoes_de(text[]), public.recados_de(text, bigint) to anon, authenticated;

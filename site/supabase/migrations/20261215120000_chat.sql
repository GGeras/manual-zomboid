-- Chat da Comunidade (15/12, pedido do Bruno: "adicione Chat"). Público, em tempo real, por salas (Geral, Ajuda, Jogar junto).
-- Ler: qualquer pessoa. Escrever: só com conta (suspenso não fala; Comunidade pausada ou chat fechado = só a equipe).
-- Anti-spam: intervalo mínimo entre mensagens (Ajustes › chat_intervalo, padrão 3 s), 20 por minuto, sem repetir a mesma
-- mensagem, link só depois do 1º dia de conta, palavra bloqueada = vai para revisão. 3 denúncias = some do chat até a equipe ver.
-- Sem mensagem privada (público com menores). Moderação no painel (aba Chat) e na própria sala (equipe vê Ocultar/Apagar).

create table public.chat_mensagens (
  id bigint generated always as identity primary key,
  sala text not null default 'geral' check (sala in ('geral', 'ajuda', 'jogar-junto')),
  autor uuid not null references public.perfis (id) on delete cascade, -- apagar a conta apaga as mensagens
  usuario text not null,
  papel text not null default 'usuario',
  texto text not null check (char_length(texto) between 1 and 500),
  estado text not null default 'publicado' check (estado in ('publicado', 'revisao', 'oculto', 'apagado')),
  criado_em timestamptz not null default now()
);
create index chat_sala on public.chat_mensagens (sala, id desc);
create index chat_autor on public.chat_mensagens (autor, criado_em);
create index chat_criado on public.chat_mensagens (criado_em);
alter table public.chat_mensagens enable row level security;
create policy "todos leem o publicado" on public.chat_mensagens for select using (estado = 'publicado');
revoke all on table public.chat_mensagens from anon, authenticated;
grant select on table public.chat_mensagens to anon, authenticated;

-- aviso em tempo real de mensagem tirada do ar (a RLS não deixa o Realtime mandar a mensagem oculta)
create table public.chat_remocoes (mensagem bigint primary key, criado_em timestamptz not null default now());
alter table public.chat_remocoes enable row level security;
create policy "todos leem" on public.chat_remocoes for select using (true);
revoke all on table public.chat_remocoes from anon, authenticated;
grant select on table public.chat_remocoes to anon, authenticated;

alter publication supabase_realtime add table public.chat_mensagens, public.chat_remocoes;
select cron.schedule('limpar-chat-remocoes', '23 4 * * *', $$delete from public.chat_remocoes where criado_em < now() - interval '2 days'$$);

create function public.enviar_chat(p_sala text, p_texto text) returns jsonb language plpgsql security definer set search_path = '' as $$
declare p public.perfis := public.conferir_autor(); t text := trim(coalesce(p_texto, '')); seg int; est text; novo bigint;
begin
  if p.usuario is null then raise exception 'sem_usuario'; end if;
  if p_sala not in ('geral', 'ajuda', 'jogar-junto') then raise exception 'sala_invalida'; end if;
  if p.papel = 'usuario' and coalesce((select valor from public.ajustes where chave = 'chat_fechado'), '') = 'sim' then raise exception 'chat_fechado'; end if;
  if char_length(t) not between 1 and 500 then raise exception 'texto_invalido'; end if;
  seg := coalesce((select nullif(valor, '')::int from public.ajustes where chave = 'chat_intervalo'), 3);
  if p.papel = 'usuario' then
    if seg > 0 and exists (select 1 from public.chat_mensagens where autor = p.id and criado_em > now() - make_interval(secs => seg)) then raise exception 'chat_devagar'; end if;
    if (select count(*) from public.chat_mensagens where autor = p.id and criado_em > now() - interval '1 minute') >= 20 then raise exception 'chat_devagar'; end if;
    if (select count(*) from public.chat_mensagens where autor = p.id and lower(texto) = lower(t) and criado_em > now() - interval '10 minutes') >= 2 then raise exception 'chat_repetido'; end if;
    if p.criado_em > now() - interval '24 hours' and public.tem_link(t) then raise exception 'links_conta_nova'; end if;
  end if;
  est := case when public.tem_palavra_bloqueada(t) then 'revisao' else 'publicado' end;
  insert into public.chat_mensagens (sala, autor, usuario, papel, texto, estado) values (p_sala, p.id, p.usuario, p.papel, t, est) returning id into novo;
  return jsonb_build_object('id', novo, 'estado', est);
end $$;

-- denúncia de mensagem do chat (alvo m:<id>)
alter table public.denuncias add column mensagem bigint references public.chat_mensagens (id) on delete cascade;
alter table public.denuncias drop constraint denuncias_check;
alter table public.denuncias add constraint denuncias_check check (num_nonnulls(topico, comentario, mensagem) = 1);
drop index public.denuncias_uma_por_pessoa;
create unique index denuncias_uma_por_pessoa on public.denuncias (autor, coalesce(topico, ''), coalesce(comentario, ''), coalesce(mensagem, 0));

create or replace function public.denunciar(p_alvo text, p_motivo text) returns void language plpgsql security definer set search_path = '' as $$
declare p public.perfis := public.conferir_autor(); v_tipo text := split_part(p_alvo, ':', 1); v_id text := substr(p_alvo, position(':' in p_alvo) + 1);
begin
  if v_tipo not in ('t', 'c', 'm') then raise exception 'alvo_invalido'; end if;
  if v_tipo = 'm' and v_id !~ '^\d+$' then raise exception 'alvo_invalido'; end if;
  insert into public.denuncias (topico, comentario, mensagem, motivo, autor)
  values (case when v_tipo = 't' then v_id end, case when v_tipo = 'c' then v_id end, case when v_tipo = 'm' then v_id::bigint end, left(coalesce(p_motivo, ''), 300), p.id);
exception when unique_violation then null;
end $$;

create or replace function public.denuncia_esconde() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if new.topico is not null and (select count(*) from public.denuncias where topico = new.topico and estado = 'aberta') >= 3 then
    update public.topicos set estado = 'oculto' where id = new.topico and estado = 'publicado';
  elsif new.comentario is not null and (select count(*) from public.denuncias where comentario = new.comentario and estado = 'aberta') >= 3 then
    update public.comentarios set estado = 'oculto' where id = new.comentario and estado = 'publicado';
  elsif new.mensagem is not null and (select count(*) from public.denuncias where mensagem = new.mensagem and estado = 'aberta') >= 3 then
    update public.chat_mensagens set estado = 'oculto' where id = new.mensagem and estado = 'publicado';
    insert into public.chat_remocoes (mensagem) values (new.mensagem) on conflict do nothing;
  end if;
  return null;
end $$;

-- fila: + mensagens do chat em revisão ou com denúncia aberta
create or replace function public.fila_moderacao() returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.eh_moderador() then raise exception 'sem_permissao'; end if;
  return coalesce((select jsonb_agg(x order by x ->> 'criado_em' desc) from (
    select jsonb_build_object('alvo', 't:' || t.id, 'tipo', 'tópico', 'texto', t.titulo || coalesce(E'\n' || left(t.corpo, 280), ''), 'estado', t.estado,
      'autor', a.usuario, 'suspenso', a.suspenso_ate > now(), 'link', '/comunidade/t/' || t.id, 'criado_em', t.criado_em, 'fixado', t.fixado, 'travado', t.travado,
      'denuncias', (select coalesce(jsonb_agg(d.motivo), '[]') from public.denuncias d where d.topico = t.id and d.estado = 'aberta')) x
    from public.topicos t left join public.perfis a on a.id = t.autor
    where t.estado in ('revisao', 'oculto') or exists (select 1 from public.denuncias d where d.topico = t.id and d.estado = 'aberta')
    union all
    select jsonb_build_object('alvo', 'c:' || c.id, 'tipo', 'resposta', 'texto', left(c.corpo, 400), 'estado', c.estado,
      'autor', a.usuario, 'suspenso', a.suspenso_ate > now(), 'link', '/comunidade/t/' || c.topico, 'criado_em', c.criado_em,
      'denuncias', (select coalesce(jsonb_agg(d.motivo), '[]') from public.denuncias d where d.comentario = c.id and d.estado = 'aberta'))
    from public.comentarios c left join public.perfis a on a.id = c.autor
    where c.estado in ('revisao', 'oculto') or exists (select 1 from public.denuncias d where d.comentario = c.id and d.estado = 'aberta')
    union all
    select jsonb_build_object('alvo', 'tl:' || l.slug, 'tipo', 'sugestão de tierlist', 'texto', l.titulo, 'estado', l.estado, 'autor', a.usuario,
      'suspenso', a.suspenso_ate > now(), 'link', '/comunidade/tierlists/' || l.slug, 'criado_em', l.criado_em, 'denuncias', '[]'::jsonb)
    from public.tierlists l left join public.perfis a on a.id = l.autor where l.estado in ('revisao', 'oculto')
    union all
    select jsonb_build_object('alvo', 'tc:' || c.id, 'tipo', 'comentário de tierlist', 'texto', left(c.corpo, 400), 'estado', c.estado, 'autor', a.usuario,
      'suspenso', a.suspenso_ate > now(), 'link', '/comunidade/tierlists/' || c.tierlist, 'criado_em', c.criado_em, 'denuncias', '[]'::jsonb)
    from public.tierlist_comentarios c left join public.perfis a on a.id = c.autor where c.estado in ('revisao', 'oculto')
    union all
    select jsonb_build_object('alvo', 'm:' || m.id, 'tipo', 'chat · ' || m.sala, 'texto', m.texto, 'estado', m.estado, 'autor', m.usuario,
      'suspenso', a.suspenso_ate > now(), 'link', '/comunidade/chat?sala=' || m.sala, 'criado_em', m.criado_em,
      'denuncias', (select coalesce(jsonb_agg(d.motivo), '[]') from public.denuncias d where d.mensagem = m.id and d.estado = 'aberta'))
    from public.chat_mensagens m join public.perfis a on a.id = m.autor
    where m.estado = 'revisao' or exists (select 1 from public.denuncias d where d.mensagem = m.id and d.estado = 'aberta')
  ) s(x)), '[]');
end $$;

-- painel: aba Chat (números) e lista de mensagens (qualquer estado)
create function public.painel_chat(p_dias int default 7) returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare ini timestamptz := now() - make_interval(days => greatest(1, least(coalesce(p_dias, 7), 365))); r jsonb;
begin
  perform public.exigir_equipe();
  with m as (select * from public.chat_mensagens where criado_em >= ini)
  select jsonb_build_object(
    'mensagens', (select count(*) from m),
    'pessoas', (select count(distinct autor) from m),
    'hoje', (select count(*) from public.chat_mensagens where criado_em >= (date_trunc('day', now() at time zone public.fuso())) at time zone public.fuso()),
    'ultima_hora', (select count(*) from public.chat_mensagens where criado_em > now() - interval '1 hour'),
    'revisao', (select count(*) from public.chat_mensagens where estado = 'revisao'),
    'ocultas', (select count(*) from m where estado in ('oculto', 'apagado')),
    'denuncias', (select count(*) from public.denuncias d join m on m.id = d.mensagem),
    'salas', (select coalesce(jsonb_agg(x order by x.n desc), '[]') from (select sala as nome, count(*) as n from m group by 1) x),
    'horas', (select jsonb_agg(jsonb_build_object('hora', h, 'n', coalesce(x.n, 0)) order by h) from generate_series(0, 23) h
        left join (select extract(hour from criado_em at time zone public.fuso())::int as k, count(*) as n from m group by 1) x on x.k = h),
    'falantes', (select coalesce(jsonb_agg(x order by x.n desc), '[]') from (
        select usuario, count(*) as n, count(*) filter (where estado <> 'publicado') as tiradas, max(criado_em) as ultima from m group by usuario order by count(*) desc limit 15) x)
  ) into r;
  return r;
end $$;

create function public.chat_admin(p_sala text default null, p_estado text default 'todos', p_busca text default null, p_limite int default 150) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare r jsonb;
begin
  perform public.exigir_equipe();
  select coalesce(jsonb_agg(x order by x.id desc), '[]') into r from (
    select m.id, m.sala, m.usuario, m.papel, m.texto, m.estado, m.criado_em,
      (select count(*) from public.denuncias d where d.mensagem = m.id) as denuncias
    from public.chat_mensagens m
    where (p_sala is null or p_sala = '' or m.sala = p_sala) and (p_estado = 'todos' or m.estado = p_estado)
      and (p_busca is null or p_busca = '' or extensions.unaccent(lower(m.texto || ' ' || m.usuario)) like '%' || extensions.unaccent(lower(p_busca)) || '%')
    order by m.id desc limit least(greatest(coalesce(p_limite, 150), 1), 500)) x;
  return r;
end $$;

-- funções do painel que passam a contar o chat
create or replace function public.moderar(p_alvo text, p_acao text, p_motivo text default null) returns void language plpgsql security definer set search_path = '' as $$
declare v_tipo text := split_part(p_alvo, ':', 1); v_id text := substr(p_alvo, position(':' in p_alvo) + 1); novo text; procede boolean;
begin
  if not public.eh_moderador() then raise exception 'sem_permissao'; end if;
  if p_acao in ('publicar', 'ocultar', 'apagar') then
    novo := case p_acao when 'publicar' then 'publicado' when 'ocultar' then 'oculto' else 'apagado' end;
    if v_tipo = 't' then update public.topicos set estado = novo where id = v_id;
    elsif v_tipo = 'c' then update public.comentarios set estado = novo where id = v_id;
    elsif v_tipo = 'tl' then update public.tierlists set estado = case when novo = 'apagado' then 'oculto' else novo end where slug = v_id and tipo = 'sugestao';
    elsif v_tipo = 'tc' then update public.tierlist_comentarios set estado = novo where id = v_id; perform public.tl_contar((select tierlist from public.tierlist_comentarios where id = v_id));
    elsif v_tipo = 'm' then update public.chat_mensagens set estado = novo where id = v_id::bigint;
      if novo <> 'publicado' then insert into public.chat_remocoes (mensagem) values (v_id::bigint) on conflict do nothing;
      else delete from public.chat_remocoes where mensagem = v_id::bigint; end if;
    else raise exception 'alvo_invalido'; end if;
  elsif v_tipo = 't' and p_acao in ('fixar', 'desafixar', 'travar', 'destravar') then
    update public.topicos set fixado = case p_acao when 'fixar' then true when 'desafixar' then false else fixado end,
                              travado = case p_acao when 'travar' then true when 'destravar' then false else travado end where id = v_id;
  elsif p_acao = 'ignorar' then null; -- só fecha as denúncias
  else raise exception 'acao_invalida'; end if;
  procede := p_acao in ('ocultar', 'apagar');
  update public.denuncias set estado = case when procede then 'procedente' else 'improcedente' end, resolvido_por = auth.uid(), resolvido_em = now()
  where estado = 'aberta' and ((v_tipo = 't' and topico = v_id) or (v_tipo = 'c' and comentario = v_id) or (v_tipo = 'm' and mensagem::text = v_id));
  insert into public.moderacao_log (quem, acao, alvo, motivo) values (auth.uid(), p_acao, p_alvo, p_motivo);
end $$;

create or replace function public.limpar_usuario(p_usuario text, p_acao text, p_motivo text default null) returns int language plpgsql security definer set search_path = '' as $$
declare alvo uuid; novo text; n int := 0; k int; listas text[];
begin
  if not public.eh_moderador() then raise exception 'sem_permissao'; end if;
  if p_acao not in ('ocultar', 'apagar') then raise exception 'acao_invalida'; end if;
  select id into alvo from public.perfis where usuario = p_usuario and papel = 'usuario'; if alvo is null then raise exception 'sem_permissao'; end if;
  novo := case p_acao when 'ocultar' then 'oculto' else 'apagado' end;
  update public.topicos set estado = novo where autor = alvo and estado in ('publicado', 'revisao'); get diagnostics k = row_count; n := n + k;
  update public.comentarios set estado = novo where autor = alvo and estado in ('publicado', 'revisao'); get diagnostics k = row_count; n := n + k;
  select array_agg(distinct tierlist) into listas from public.tierlist_comentarios where autor = alvo;
  update public.tierlist_comentarios set estado = novo where autor = alvo and estado in ('publicado', 'revisao'); get diagnostics k = row_count; n := n + k;
  perform public.tl_contar(l) from unnest(coalesce(listas, '{}')) l;
  insert into public.chat_remocoes (mensagem) select id from public.chat_mensagens where autor = alvo and estado in ('publicado', 'revisao') on conflict do nothing;
  update public.chat_mensagens set estado = novo where autor = alvo and estado in ('publicado', 'revisao'); get diagnostics k = row_count; n := n + k;
  insert into public.moderacao_log (quem, acao, alvo, motivo) values (auth.uid(), 'limpar ' || p_acao || ' (' || n || ')', 'u:' || p_usuario, p_motivo);
  return n;
end $$;

create or replace function public.ajustes_publicos() returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'pausada', coalesce((select valor from public.ajustes where chave = 'comunidade_pausada'), '') = 'sim',
    'cadastro_fechado', coalesce((select valor from public.ajustes where chave = 'cadastro_fechado'), '') = 'sim',
    'aviso', nullif((select valor from public.ajustes where chave = 'aviso_comunidade'), ''),
    'chat_fechado', coalesce((select valor from public.ajustes where chave = 'chat_fechado'), '') = 'sim',
    'chat_intervalo', coalesce((select nullif(valor, '')::int from public.ajustes where chave = 'chat_intervalo'), 3))
$$;

create or replace function public.definir_ajuste(p_chave text, p_valor text) returns void language plpgsql security definer set search_path = '' as $$
begin
  if public.papel_atual() is distinct from 'admin' then raise exception 'sem_permissao'; end if;
  if p_chave not in ('comunidade_pausada', 'cadastro_fechado', 'aviso_comunidade', 'discord_webhook', 'chat_fechado', 'chat_intervalo') then raise exception 'ajuste_invalido'; end if;
  if p_chave = 'chat_intervalo' and coalesce(p_valor, '') !~ '^([0-9]|[1-9][0-9]|1[01][0-9]|120)$' then raise exception 'ajuste_invalido'; end if;
  if p_chave in ('comunidade_pausada', 'cadastro_fechado', 'chat_fechado') and coalesce(p_valor, '') not in ('sim', '') then raise exception 'ajuste_invalido'; end if;
  if p_chave = 'aviso_comunidade' and char_length(coalesce(p_valor, '')) > 280 then raise exception 'ajuste_invalido'; end if;
  if p_chave = 'discord_webhook' and coalesce(p_valor, '') <> '' and p_valor !~ '^https://(discord\.com|discordapp\.com)/api/webhooks/\d+/[A-Za-z0-9_-]+$' then raise exception 'webhook_invalido'; end if;
  insert into public.ajustes (chave, valor) values (p_chave, coalesce(p_valor, '')) on conflict (chave) do update set valor = excluded.valor;
  insert into public.moderacao_log (quem, acao, alvo, motivo) values (auth.uid(), 'ajuste', 'a:' || p_chave,
    case when p_chave = 'discord_webhook' then case when coalesce(p_valor, '') = '' then 'removido' else 'configurado' end else left(coalesce(p_valor, ''), 120) end);
end $$;

create or replace function public.secao(c text) returns text language sql immutable set search_path = '' as $$
  select case
    when c = '/' then 'Início'
    when c like '/guias%' then 'Guias'
    when c like '/comunidade/tierlists%' then 'Tierlists'
    when c like '/comunidade/t/%' then 'Tópicos'
    when c like '/comunidade/u/%' then 'Perfis'
    when c like '/comunidade/novo%' then 'Criar tópico'
    when c like '/comunidade/chat%' then 'Chat'
    when c like '/comunidade%' then 'Comunidade'
    when c like '/links%' then 'Links'
    when c in ('/termos', '/privacidade') then 'Termos e privacidade'
    else 'Outras' end
$$;

create or replace function public.painel_resumo(p_dias int default 30) returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare
  ini timestamptz := now() - make_interval(days => greatest(1, least(coalesce(p_dias, 30), 365)));
  hoje timestamptz := (date_trunc('day', now() at time zone public.fuso())) at time zone public.fuso();
  r jsonb;
begin
  perform public.exigir_equipe();
  with atv as (
    select autor as u, criado_em as em from public.topicos where autor is not null and not canal
    union all select autor, criado_em from public.comentarios where autor is not null
    union all select usuario, criado_em from public.votos
    union all select usuario, criado_em from public.tierlist_votos
    union all select autor, criado_em from public.tierlist_comentarios where autor is not null
    union all select autor, criado_em from public.chat_mensagens
  ), posts as (
    select autor as u, criado_em as em from public.topicos where autor is not null and not canal
    union all select autor, criado_em from public.comentarios where autor is not null
    union all select autor, criado_em from public.tierlist_comentarios where autor is not null
    union all select autor, criado_em from public.chat_mensagens
  ), dias as (
    select d::date as dia from generate_series((ini at time zone public.fuso())::date, (now() at time zone public.fuso())::date, interval '1 day') d
  ), va as (
    select (criado_em at time zone public.fuso())::date as dia, count(*) as visitas, count(distinct visitante) as visitantes from public.acessos where criado_em >= ini - interval '1 day' group by 1
  ), ca as (
    select (criado_em at time zone public.fuso())::date as dia, count(*) as n from public.perfis where criado_em >= ini - interval '1 day' group by 1
  ), pa as (
    select (em at time zone public.fuso())::date as dia, count(*) as n from posts where em >= ini - interval '1 day' group by 1
  ), vo as (
    select (criado_em at time zone public.fuso())::date as dia, count(*) as n from (select criado_em from public.votos union all select criado_em from public.tierlist_votos) z
    where criado_em >= ini - interval '1 day' group by 1
  )
  select jsonb_build_object(
    'dias', greatest(1, least(coalesce(p_dias, 30), 365)),
    'contas', (select count(*) from public.perfis),
    'contas_novas', (select count(*) from public.perfis where criado_em >= ini),
    'contas_hoje', (select count(*) from public.perfis where criado_em >= hoje),
    'ativos_1d', (select count(distinct u) from atv where em > now() - interval '1 day'),
    'ativos_7d', (select count(distinct u) from atv where em > now() - interval '7 days'),
    'ativos_30d', (select count(distinct u) from atv where em > now() - interval '30 days'),
    'escreveram', (select count(distinct u) from posts where em >= ini),
    'suspensos', (select count(*) from public.perfis where suspenso_ate > now()),
    'equipe', (select count(*) from public.perfis where papel <> 'usuario'),
    'topicos', (select count(*) from public.topicos where not canal and estado = 'publicado'),
    'topicos_periodo', (select count(*) from public.topicos where not canal and criado_em >= ini),
    'topicos_canal', (select count(*) from public.topicos where canal),
    'comentarios', (select count(*) from public.comentarios where estado = 'publicado'),
    'comentarios_periodo', (select count(*) from public.comentarios where criado_em >= ini),
    'brabos', (select count(*) from public.votos),
    'brabos_periodo', (select count(*) from public.votos where criado_em >= ini),
    'votos_tier', (select count(*) from public.tierlist_votos),
    'votos_tier_periodo', (select count(*) from public.tierlist_votos where criado_em >= ini),
    'coment_tier', (select count(*) from public.tierlist_comentarios where estado = 'publicado'),
    'chat_periodo', (select count(*) from public.chat_mensagens where criado_em >= ini),
    'denuncias_abertas', (select count(*) from public.denuncias where estado = 'aberta'),
    'em_revisao', (select count(*) from public.topicos where estado = 'revisao') + (select count(*) from public.comentarios where estado = 'revisao')
                  + (select count(*) from public.tierlist_comentarios where estado = 'revisao') + (select count(*) from public.tierlists where estado = 'revisao')
                  + (select count(*) from public.chat_mensagens where estado = 'revisao'),
    'visitas', (select count(*) from public.acessos where criado_em >= ini),
    'visitantes', (select count(distinct visitante) from public.acessos where criado_em >= ini),
    'sessoes', (select count(distinct sessao) from public.acessos where criado_em >= ini),
    'visitas_hoje', (select count(*) from public.acessos where criado_em >= hoje),
    'visitantes_hoje', (select count(distinct visitante) from public.acessos where criado_em >= hoje),
    'online', (select count(distinct visitante) from public.acessos where visto_em > now() - interval '5 minutes'),
    'serie', (select coalesce(jsonb_agg(jsonb_build_object('dia', d.dia, 'visitas', coalesce(va.visitas, 0), 'visitantes', coalesce(va.visitantes, 0),
        'contas', coalesce(ca.n, 0), 'posts', coalesce(pa.n, 0), 'votos', coalesce(vo.n, 0)) order by d.dia), '[]')
      from dias d left join va on va.dia = d.dia left join ca on ca.dia = d.dia left join pa on pa.dia = d.dia left join vo on vo.dia = d.dia),
    'funil', jsonb_build_object(
      'visitantes', (select count(distinct visitante) from public.acessos where criado_em >= ini),
      'comunidade', (select count(distinct visitante) from public.acessos where criado_em >= ini and caminho like '/comunidade%'),
      'abriram_entrar', (select count(distinct visitante) from public.eventos where criado_em >= ini and nome = 'abrir_entrar'),
      'criaram_conta', (select count(*) from public.perfis where criado_em >= ini),
      'escreveram_ou_votaram', (select count(distinct a.u) from atv a join public.perfis p on p.id = a.u where p.criado_em >= ini)),
    'metas', public.metricas(30)
  ) into r;
  return r;
end $$;

create or replace function public.painel_moderacao(p_dias int default 30) returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare ini timestamptz := now() - make_interval(days => greatest(1, least(coalesce(p_dias, 30), 365))); r jsonb;
begin
  perform public.exigir_equipe();
  with den as (
    select d.*, coalesce(t.autor, k.autor, m.autor) as alvo_autor from public.denuncias d
    left join public.topicos t on t.id = d.topico left join public.comentarios k on k.id = d.comentario left join public.chat_mensagens m on m.id = d.mensagem
  )
  select jsonb_build_object(
    'denuncias_periodo', (select count(*) from den where criado_em >= ini),
    'por_motivo', (select coalesce(jsonb_agg(x order by x.n desc), '[]') from (select motivo as nome, count(*) as n from den where criado_em >= ini group by 1) x),
    'por_estado', (select coalesce(jsonb_object_agg(estado, n), '{}') from (select estado, count(*) as n from den where criado_em >= ini group by 1) x),
    'resolucao_horas', (select round((avg(extract(epoch from resolvido_em - criado_em)) / 3600)::numeric, 1) from den where resolvido_em is not null and criado_em >= ini),
    'aberta_mais_antiga', (select min(criado_em) from den where estado = 'aberta'),
    'acoes_moderador', (select coalesce(jsonb_agg(x order by x.total desc), '[]') from (
        select coalesce(p.usuario, '[sistema]') as quem, count(*) as total, jsonb_object_agg(l.acao, l.n) as acoes from (
          select quem, split_part(acao, ' ', 1) as acao, count(*) as n from public.moderacao_log where quando >= ini group by 1, 2) l
        left join public.perfis p on p.id = l.quem group by 1) x),
    'acoes_tipo', (select coalesce(jsonb_agg(x order by x.n desc), '[]') from (select split_part(acao, ' ', 1) as nome, count(*) as n from public.moderacao_log where quando >= ini group by 1) x),
    'mais_denunciados', (select coalesce(jsonb_agg(x order by x.n desc), '[]') from (
        select p.usuario, count(*) as n, count(*) filter (where d.estado = 'procedente') as procedentes, p.suspenso_ate
        from den d join public.perfis p on p.id = d.alvo_autor group by p.usuario, p.suspenso_ate order by count(*) desc limit 10) x),
    'denunciantes', (select coalesce(jsonb_agg(x order by x.n desc), '[]') from (
        select p.usuario, count(*) as n, count(*) filter (where d.estado = 'improcedente') as improcedentes
        from den d join public.perfis p on p.id = d.autor group by p.usuario order by count(*) desc limit 10) x),
    'suspensos', (select coalesce(jsonb_agg(x order by x.suspenso_ate), '[]') from (
        select p.usuario, p.suspenso_ate, (select l.motivo from public.moderacao_log l where l.alvo = 'u:' || p.usuario and l.acao like 'suspender%' order by l.quando desc limit 1) as motivo
        from public.perfis p where p.suspenso_ate > now()) x),
    'equipe', (select coalesce(jsonb_agg(jsonb_build_object('usuario', usuario, 'papel', papel) order by papel, usuario), '[]') from public.perfis where papel <> 'usuario'),
    'palavras', (select coalesce(jsonb_agg(x order by x.n desc), '[]') from (
        select b.termo, (select count(*) from public.topicos t where t.criado_em >= ini and extensions.unaccent(lower(t.titulo || ' ' || coalesce(t.corpo, ''))) like '%' || extensions.unaccent(lower(b.termo)) || '%')
          + (select count(*) from public.comentarios k where k.criado_em >= ini and extensions.unaccent(lower(k.corpo)) like '%' || extensions.unaccent(lower(b.termo)) || '%') as n
        from public.palavras_bloqueadas b) x),
    'revisao', jsonb_build_object(
        'topicos', (select count(*) from public.topicos where estado = 'revisao'), 'respostas', (select count(*) from public.comentarios where estado = 'revisao'),
        'comentarios_tierlist', (select count(*) from public.tierlist_comentarios where estado = 'revisao'), 'sugestoes', (select count(*) from public.tierlists where estado = 'revisao'),
        'chat', (select count(*) from public.chat_mensagens where estado = 'revisao')),
    'ocultos', (select count(*) from public.topicos where estado = 'oculto') + (select count(*) from public.comentarios where estado = 'oculto') + (select count(*) from public.tierlist_comentarios where estado = 'oculto')
               + (select count(*) from public.chat_mensagens where estado = 'oculto'),
    'suspeitas', (select coalesce(jsonb_agg(x order by x.acoes desc), '[]') from (
        select p.usuario, p.criado_em,
          (select count(*) from public.topicos t where t.autor = p.id) + (select count(*) from public.comentarios k where k.autor = p.id)
            + (select count(*) from public.votos v where v.usuario = p.id) + (select count(*) from public.tierlist_votos v where v.usuario = p.id)
            + (select count(*) from public.chat_mensagens m where m.autor = p.id) / 5 as acoes,
          (select count(*) from public.topicos t where t.autor = p.id and public.tem_link(coalesce(t.corpo, ''))) + (select count(*) from public.comentarios k where k.autor = p.id and public.tem_link(k.corpo))
            + (select count(*) from public.chat_mensagens m where m.autor = p.id and public.tem_link(m.texto)) as com_link,
          (select count(*) from den d where d.alvo_autor = p.id) as denuncias
        from public.perfis p where p.criado_em > now() - interval '3 days' and p.papel = 'usuario') x where x.acoes >= 15 or x.com_link > 0 or x.denuncias > 0)
  ) into r;
  return r;
end $$;

create or replace function public.usuarios_admin(p_busca text default null, p_ordem text default 'recentes', p_limite int default 50, p_offset int default 0) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare r jsonb;
begin
  perform public.exigir_equipe();
  with u as (
    select p.id, p.usuario, p.nome, p.papel, p.criado_em, p.suspenso_ate, p.avatar_url,
      (select count(*) from public.topicos t where t.autor = p.id and not t.canal) as topicos,
      (select count(*) from public.comentarios k where k.autor = p.id) as respostas,
      (select count(*) from public.chat_mensagens m where m.autor = p.id) as chat,
      (select count(*) from public.votos v where v.usuario = p.id) + (select count(*) from public.tierlist_votos v where v.usuario = p.id) as votos,
      (select coalesce(sum(votos), 0) from public.topicos t where t.autor = p.id) + (select coalesce(sum(votos), 0) from public.comentarios k where k.autor = p.id) as brabos,
      (select count(*) from public.denuncias d left join public.topicos t on t.id = d.topico left join public.comentarios k on k.id = d.comentario
         left join public.chat_mensagens m on m.id = d.mensagem where coalesce(t.autor, k.autor, m.autor) = p.id) as denunciado,
      (select count(*) from public.notas_moderacao n where n.usuario = p.id) as notas,
      (select max(em) from (select max(criado_em) as em from public.topicos where autor = p.id union all select max(criado_em) from public.comentarios where autor = p.id
         union all select max(criado_em) from public.votos where usuario = p.id union all select max(criado_em) from public.tierlist_votos where usuario = p.id union all select max(criado_em) from public.chat_mensagens where autor = p.id) z) as ultima,
      (select last_sign_in_at from auth.users a where a.id = p.id) as ultimo_login
    from public.perfis p
    where p_busca is null or p_busca = '' or p.usuario ilike '%' || p_busca || '%' or p.nome ilike '%' || p_busca || '%'
  )
  select jsonb_build_object('total', (select count(*) from u), 'itens', coalesce((select jsonb_agg(to_jsonb(x) - 'id') from (
    select * from u order by
      case when p_ordem = 'ativos' then coalesce(topicos + respostas + votos + chat, 0) end desc nulls last,
      case when p_ordem = 'denunciados' then denunciado end desc nulls last,
      case when p_ordem = 'brabos' then brabos end desc nulls last,
      case when p_ordem = 'ultima' then coalesce(ultima, ultimo_login) end desc nulls last,
      criado_em desc
    limit least(greatest(coalesce(p_limite, 50), 1), 200) offset greatest(coalesce(p_offset, 0), 0)) x), '[]')) into r;
  return r;
end $$;

create or replace function public.usuario_detalhe(p_usuario text) returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare p public.perfis; r jsonb;
begin
  perform public.exigir_equipe();
  select * into p from public.perfis where usuario = p_usuario; if p.id is null then raise exception 'usuario_inexistente'; end if;
  select jsonb_build_object(
    'usuario', p.usuario, 'nome', p.nome, 'papel', p.papel, 'bio', p.bio, 'avatar_url', p.avatar_url, 'criado_em', p.criado_em, 'suspenso_ate', p.suspenso_ate,
    'login', (select case when a.email like '%@usuarios.manualzomboid.site' then 'senha' else coalesce(a.raw_app_meta_data ->> 'provider', '?') end from auth.users a where a.id = p.id),
    'ultimo_login', (select last_sign_in_at from auth.users a where a.id = p.id),
    'selos', public.selos(p.usuario),
    'numeros', jsonb_build_object(
      'topicos', (select count(*) from public.topicos where autor = p.id and not canal), 'respostas', (select count(*) from public.comentarios where autor = p.id),
      'coment_tier', (select count(*) from public.tierlist_comentarios where autor = p.id),
      'brabos_dados', (select count(*) from public.votos where usuario = p.id), 'votos_tier', (select count(*) from public.tierlist_votos where usuario = p.id),
      'brabos_recebidos', (select coalesce(sum(votos), 0) from public.topicos where autor = p.id) + (select coalesce(sum(votos), 0) from public.comentarios where autor = p.id),
      'denuncias_feitas', (select count(*) from public.denuncias where autor = p.id), 'chat', (select count(*) from public.chat_mensagens where autor = p.id)),
    'conteudo', (select coalesce(jsonb_agg(x order by x.criado_em desc), '[]') from (
        select 't:' || id as alvo, 'tópico' as tipo, titulo || coalesce(E'\n' || left(corpo, 300), '') as texto, estado, votos, criado_em, '/comunidade/t/' || id as link from public.topicos where autor = p.id
        union all select 'c:' || k.id, 'resposta', left(k.corpo, 400), k.estado, k.votos, k.criado_em, '/comunidade/t/' || k.topico || '#c-' || k.id from public.comentarios k where k.autor = p.id
        union all select 'tc:' || k.id, 'comentário em tierlist', left(k.corpo, 400), k.estado, k.apoios, k.criado_em, '/comunidade/tierlists/' || k.tierlist from public.tierlist_comentarios k where k.autor = p.id
        union all select 'm:' || m.id, 'chat · ' || m.sala, m.texto, m.estado, 0, m.criado_em, '/comunidade/chat?sala=' || m.sala from public.chat_mensagens m where m.autor = p.id
        order by 6 desc limit 80) x),
    'denuncias', (select coalesce(jsonb_agg(x order by x.criado_em desc), '[]') from (
        select d.motivo, d.estado, d.criado_em, coalesce('t:' || d.topico, 'c:' || d.comentario, 'm:' || d.mensagem) as alvo, q.usuario as por
        from public.denuncias d left join public.topicos t on t.id = d.topico left join public.comentarios k on k.id = d.comentario
        left join public.chat_mensagens m on m.id = d.mensagem left join public.perfis q on q.id = d.autor
        where coalesce(t.autor, k.autor, m.autor) = p.id order by d.criado_em desc limit 40) x),
    'historico', (select coalesce(jsonb_agg(x order by x.quando desc), '[]') from (
        select q.usuario as quem, l.acao, l.alvo, l.motivo, l.quando from public.moderacao_log l left join public.perfis q on q.id = l.quem
        where l.alvo = 'u:' || p.usuario or l.alvo in (select 't:' || id from public.topicos where autor = p.id) or l.alvo in (select 'c:' || id from public.comentarios where autor = p.id) or l.alvo in (select 'm:' || id from public.chat_mensagens where autor = p.id)
        order by l.quando desc limit 40) x),
    'notas', (select coalesce(jsonb_agg(x order by x.criado_em desc), '[]') from (
        select n.texto, n.criado_em, q.usuario as autor from public.notas_moderacao n left join public.perfis q on q.id = n.autor where n.usuario = p.id) x)
  ) into r;
  return r;
end $$;

create or replace function public.conteudo_admin(p_tipo text default 'todos', p_estado text default 'todos', p_busca text default null, p_limite int default 50) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare r jsonb;
begin
  perform public.exigir_equipe();
  with c as (
    select 't:' || t.id as alvo, 'tópico' as tipo, t.titulo as titulo, left(coalesce(t.corpo, ''), 400) as texto, t.estado, t.votos, t.comentarios as respostas,
      t.fixado, t.travado, t.canal, t.criado_em, p.usuario as autor, '/comunidade/t/' || t.id as link,
      (select count(*) from public.denuncias d where d.topico = t.id) as denuncias
    from public.topicos t left join public.perfis p on p.id = t.autor where p_tipo in ('todos', 't')
    union all
    select 'c:' || k.id, 'resposta', (select titulo from public.topicos where id = k.topico), left(k.corpo, 400), k.estado, k.votos, null, null, null, false, k.criado_em, p.usuario,
      '/comunidade/t/' || k.topico || '#c-' || k.id, (select count(*) from public.denuncias d where d.comentario = k.id)
    from public.comentarios k left join public.perfis p on p.id = k.autor where p_tipo in ('todos', 'c')
    union all
    select 'tc:' || k.id, 'comentário em tierlist', (select titulo from public.tierlists where slug = k.tierlist), left(k.corpo, 400), k.estado, k.apoios, null, null, null, false, k.criado_em, p.usuario,
      '/comunidade/tierlists/' || k.tierlist, 0
    from public.tierlist_comentarios k left join public.perfis p on p.id = k.autor where p_tipo in ('todos', 'tc')
    union all
    select 'm:' || m.id, 'chat', 'sala ' || m.sala, m.texto, m.estado, 0, null, null, null, false, m.criado_em, m.usuario,
      '/comunidade/chat?sala=' || m.sala, (select count(*) from public.denuncias d where d.mensagem = m.id)
    from public.chat_mensagens m where p_tipo in ('todos', 'm')
  )
  select coalesce(jsonb_agg(x order by x.criado_em desc), '[]') into r from (
    select * from c
    where (p_estado = 'todos' or estado = p_estado)
      and (p_busca is null or p_busca = '' or extensions.unaccent(lower(coalesce(titulo, '') || ' ' || texto || ' ' || coalesce(autor, ''))) like '%' || extensions.unaccent(lower(p_busca)) || '%')
    order by criado_em desc limit least(greatest(coalesce(p_limite, 50), 1), 200)) x;
  return r;
end $$;

revoke execute on function public.enviar_chat(text, text), public.painel_chat(int), public.chat_admin(text, text, text, int) from public, anon;
grant execute on function public.enviar_chat(text, text), public.painel_chat(int), public.chat_admin(text, text, text, int) to authenticated;
revoke execute on function public.secao(text) from public, anon, authenticated;

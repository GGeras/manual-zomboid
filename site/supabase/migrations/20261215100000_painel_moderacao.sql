-- Painel de moderação e controle da Comunidade (15/12, pedido do Bruno: "o máximo de dados e controles").
-- 1. Medição de acessos PRÓPRIA (sem cookie, sem IP, sem conta): página, origem, aparelho, idioma, fuso, tempo e rolagem.
--    O navegador guarda só um id aleatório (localStorage). Some em 400 dias (job limpar-acessos).
-- 2. Eventos (abriu Entrar, criou conta, compartilhou, buscou, instalou o app, saiu por link externo, erro de JS).
-- 3. Moderação: denúncia com hora de resolução, notas sobre a pessoa, advertência no sino, limpar tudo de uma conta.
-- 4. Controle: pausar a Comunidade, fechar cadastro, aviso no topo, webhook do Discord (escrito pelo painel, nunca lido de volta).
-- 5. Leituras do painel (só moderador/admin): painel_resumo, painel_acessos, painel_comunidade, painel_moderacao, painel_sistema,
--    usuarios_admin, usuario_detalhe, conteudo_admin.

-- ================================================================ 0. quem pode ler o painel
-- moderador/admin logado, ou o próprio servidor (SQL do Supabase). Anônimo nunca: as funções também não têm grant para anon.
create function public.exigir_equipe() returns void language plpgsql stable security definer set search_path = '' as $$
begin
  if public.eh_moderador() or session_user in ('postgres', 'supabase_admin') then return; end if;
  raise exception 'sem_permissao';
end $$;

create function public.fuso() returns text language sql immutable as $$ select 'America/Sao_Paulo' $$;

-- ================================================================ 1. acessos
create table public.acessos (
  id uuid primary key default gen_random_uuid(),
  visitante text not null check (visitante ~ '^[a-z0-9]{8,40}$'),   -- id aleatório do navegador (nada pessoal)
  sessao text not null check (sessao ~ '^[a-z0-9]{8,40}$'),         -- some com 30 min parado
  novo_visitante boolean not null default false,
  caminho text not null check (char_length(caminho) <= 200 and caminho like '/%'),
  origem text check (char_length(origem) <= 100),                   -- site de onde veio (só o domínio) ou utm_source
  dispositivo text check (dispositivo in ('celular', 'tablet', 'computador')),
  navegador text check (char_length(navegador) <= 20),
  sistema text check (char_length(sistema) <= 20),
  idioma text check (char_length(idioma) <= 12),
  fuso text check (char_length(fuso) <= 40),
  largura int check (largura between 0 and 10000),
  conta boolean not null default false,                             -- estava logado
  app boolean not null default false,                               -- aberto pelo app instalado (PWA)
  segundos int check (segundos between 0 and 7200),
  rolagem smallint check (rolagem between 0 and 100),
  criado_em timestamptz not null default now(),
  visto_em timestamptz not null default now()
);
create index acessos_criado on public.acessos (criado_em);
create index acessos_visitante on public.acessos (visitante, criado_em);
create index acessos_sessao on public.acessos (sessao, criado_em);
create index acessos_caminho on public.acessos (caminho, criado_em);
alter table public.acessos enable row level security; -- sem policy: só pelas funções abaixo

create table public.eventos (
  id bigint generated always as identity primary key,
  nome text not null check (nome in ('abrir_entrar', 'criar_conta', 'entrar', 'compartilhar', 'buscar', 'instalar_app', 'link_externo', 'erro')),
  valor text check (char_length(valor) <= 160),
  caminho text check (char_length(caminho) <= 200),
  visitante text check (visitante ~ '^[a-z0-9]{8,40}$'),
  criado_em timestamptz not null default now()
);
create index eventos_criado on public.eventos (criado_em);
alter table public.eventos enable row level security;

-- seção do site pelo caminho
create function public.secao(c text) returns text language sql immutable as $$
  select case
    when c = '/' then 'Início'
    when c like '/guias%' then 'Guias'
    when c like '/comunidade/tierlists%' then 'Tierlists'
    when c like '/comunidade/t/%' then 'Tópicos'
    when c like '/comunidade/u/%' then 'Perfis'
    when c like '/comunidade/novo%' then 'Criar tópico'
    when c like '/comunidade%' then 'Comunidade'
    when c like '/links%' then 'Links'
    when c in ('/termos', '/privacidade') then 'Termos e privacidade'
    else 'Outras' end
$$;
-- de onde veio, agrupado
create function public.origem_grupo(o text) returns text language sql immutable as $$
  select case
    when o is null or o = '' then 'Direto'
    when o ~ '(youtube|youtu\.be)' then 'YouTube'
    when o ~ 'tiktok' then 'TikTok'
    when o ~ 'instagram' then 'Instagram'
    when o ~ '(facebook|fb\.)' then 'Facebook'
    when o ~ 'threads' then 'Threads'
    when o ~ 'discord' then 'Discord'
    when o ~ '(whatsapp|wa\.me)' then 'WhatsApp'
    when o ~ '(^t\.co$|twitter|^x\.com)' then 'X'
    when o ~ 'reddit' then 'Reddit'
    when o ~ 'google' then 'Google'
    when o ~ '(bing|duckduckgo|yahoo|ecosia|brave)' then 'Outras buscas'
    when o ~ 'steam' then 'Steam'
    else 'Outros sites' end
$$;

create function public.registrar_acesso(d jsonb) returns uuid language plpgsql security definer set search_path = '' as $$
declare v text := d ->> 'visitante'; s text := d ->> 'sessao'; c text := split_part(split_part(coalesce(d ->> 'caminho', ''), '?', 1), '#', 1); novo uuid;
begin
  if v is null or v !~ '^[a-z0-9]{8,40}$' or s is null or s !~ '^[a-z0-9]{8,40}$' or c not like '/%' or char_length(c) > 200 then return null; end if;
  if c like '/comunidade/moderacao%' or c like '/api/%' then return null; end if;               -- a equipe trabalhando não conta
  if (select count(*) from public.acessos where visitante = v and criado_em > now() - interval '1 hour') >= 240 then return null; end if;
  insert into public.acessos (visitante, sessao, novo_visitante, caminho, origem, dispositivo, navegador, sistema, idioma, fuso, largura, conta, app)
  values (v, s, coalesce((d ->> 'novo')::boolean, false), c, nullif(left(lower(d ->> 'origem'), 100), ''),
    case when d ->> 'dispositivo' in ('celular', 'tablet', 'computador') then d ->> 'dispositivo' end,
    left(d ->> 'navegador', 20), left(d ->> 'sistema', 20), left(d ->> 'idioma', 12), left(d ->> 'fuso', 40),
    case when d ->> 'largura' ~ '^\d{1,4}$' then (d ->> 'largura')::int end,
    coalesce((d ->> 'conta')::boolean, false), coalesce((d ->> 'app')::boolean, false))
  returning id into novo;
  return novo;
exception when others then return null; -- medir nunca quebra o site
end $$;

-- batida a cada minuto com a página aberta, e a última ao sair: tempo e rolagem máxima
create function public.ping_acesso(p_id uuid, p_segundos int, p_rolagem int) returns void language sql security definer set search_path = '' as $$
  update public.acessos set segundos = greatest(coalesce(segundos, 0), least(greatest(coalesce(p_segundos, 0), 0), 7200)),
    rolagem = greatest(coalesce(rolagem, 0), least(greatest(coalesce(p_rolagem, 0), 0), 100)), visto_em = now()
  where id = p_id and criado_em > now() - interval '3 hours'
$$;

create function public.registrar_evento(p_nome text, p_valor text, p_caminho text, p_visitante text) returns void language plpgsql security definer set search_path = '' as $$
begin
  if p_nome not in ('abrir_entrar', 'criar_conta', 'entrar', 'compartilhar', 'buscar', 'instalar_app', 'link_externo', 'erro') then return; end if;
  if p_visitante is null or p_visitante !~ '^[a-z0-9]{8,40}$' then return; end if;
  if (select count(*) from public.eventos where visitante = p_visitante and criado_em > now() - interval '1 hour') >= 120 then return; end if;
  insert into public.eventos (nome, valor, caminho, visitante) values (p_nome, left(p_valor, 160), left(split_part(p_caminho, '?', 1), 200), p_visitante);
exception when others then return;
end $$;

select cron.schedule('limpar-acessos', '17 4 * * *', $$delete from public.acessos where criado_em < now() - interval '400 days'; delete from public.eventos where criado_em < now() - interval '400 days'$$);

-- ================================================================ 2. ajustes da Comunidade (controle)
-- ajustes públicos: só estes três saem para o site. O webhook do Discord nunca sai (só "configurado: sim/não" no painel).
create function public.ajustes_publicos() returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'pausada', coalesce((select valor from public.ajustes where chave = 'comunidade_pausada'), '') = 'sim',
    'cadastro_fechado', coalesce((select valor from public.ajustes where chave = 'cadastro_fechado'), '') = 'sim',
    'aviso', nullif((select valor from public.ajustes where chave = 'aviso_comunidade'), ''))
$$;

create function public.definir_ajuste(p_chave text, p_valor text) returns void language plpgsql security definer set search_path = '' as $$
begin
  if public.papel_atual() is distinct from 'admin' then raise exception 'sem_permissao'; end if;
  if p_chave not in ('comunidade_pausada', 'cadastro_fechado', 'aviso_comunidade', 'discord_webhook') then raise exception 'ajuste_invalido'; end if;
  if p_chave in ('comunidade_pausada', 'cadastro_fechado') and coalesce(p_valor, '') not in ('sim', '') then raise exception 'ajuste_invalido'; end if;
  if p_chave = 'aviso_comunidade' and char_length(coalesce(p_valor, '')) > 280 then raise exception 'ajuste_invalido'; end if;
  if p_chave = 'discord_webhook' and coalesce(p_valor, '') <> '' and p_valor !~ '^https://(discord\.com|discordapp\.com)/api/webhooks/\d+/[A-Za-z0-9_-]+$' then raise exception 'webhook_invalido'; end if;
  insert into public.ajustes (chave, valor) values (p_chave, coalesce(p_valor, '')) on conflict (chave) do update set valor = excluded.valor;
  insert into public.moderacao_log (quem, acao, alvo, motivo) values (auth.uid(), 'ajuste', 'a:' || p_chave,
    case when p_chave = 'discord_webhook' then case when coalesce(p_valor, '') = '' then 'removido' else 'configurado' end else left(coalesce(p_valor, ''), 120) end);
end $$;

-- Comunidade pausada = só leitura para quem não é da equipe
create or replace function public.conferir_autor() returns public.perfis language plpgsql stable security definer set search_path = '' as $$
declare p public.perfis;
begin
  select * into p from public.perfis where id = auth.uid();
  if p.id is null then raise exception 'sem_conta'; end if;
  if p.suspenso_ate is not null and p.suspenso_ate > now() then raise exception 'suspenso'; end if;
  if p.papel = 'usuario' and coalesce((select valor from public.ajustes where chave = 'comunidade_pausada'), '') = 'sim' then raise exception 'comunidade_pausada'; end if;
  return p;
end $$;

-- Cadastro fechado = nenhuma conta nova (por senha ou por provedor)
create or replace function public.novo_perfil() returns trigger language plpgsql security definer set search_path = '' as $$
declare u text := lower(trim(new.raw_user_meta_data ->> 'usuario')); e text := lower(trim(new.raw_user_meta_data ->> 'email_contato'));
begin
  if coalesce((select valor from public.ajustes where chave = 'cadastro_fechado'), '') = 'sim' then raise exception 'cadastro_fechado'; end if;
  if u is not null and not public.usuario_livre(u) then raise exception 'usuario_em_uso'; end if;
  insert into public.perfis (id, usuario, nome, avatar_url)
  values (new.id, u, coalesce(u, new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name', ''), new.raw_user_meta_data ->> 'avatar_url');
  if e is not null and e ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then insert into public.contatos (id, email) values (new.id, e); end if;
  return new;
end $$;

-- ================================================================ 3. moderação: resolução datada, notas, advertência, limpar conta
alter table public.denuncias add column resolvido_em timestamptz;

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
    else raise exception 'alvo_invalido'; end if;
  elsif v_tipo = 't' and p_acao in ('fixar', 'desafixar', 'travar', 'destravar') then
    update public.topicos set fixado = case p_acao when 'fixar' then true when 'desafixar' then false else fixado end,
                              travado = case p_acao when 'travar' then true when 'destravar' then false else travado end where id = v_id;
  elsif p_acao = 'ignorar' then null; -- só fecha as denúncias
  else raise exception 'acao_invalida'; end if;
  procede := p_acao in ('ocultar', 'apagar');
  update public.denuncias set estado = case when procede then 'procedente' else 'improcedente' end, resolvido_por = auth.uid(), resolvido_em = now()
  where estado = 'aberta' and ((v_tipo = 't' and topico = v_id) or (v_tipo = 'c' and comentario = v_id));
  insert into public.moderacao_log (quem, acao, alvo, motivo) values (auth.uid(), p_acao, p_alvo, p_motivo);
end $$;

create table public.notas_moderacao (
  id bigint generated always as identity primary key,
  usuario uuid not null references public.perfis (id) on delete cascade,
  autor uuid references public.perfis (id) on delete set null,
  texto text not null check (char_length(texto) between 1 and 1000),
  criado_em timestamptz not null default now()
);
alter table public.notas_moderacao enable row level security; -- só pelas funções

create function public.anotar(p_usuario text, p_texto text) returns void language plpgsql security definer set search_path = '' as $$
declare alvo uuid;
begin
  if not public.eh_moderador() then raise exception 'sem_permissao'; end if;
  select id into alvo from public.perfis where usuario = p_usuario; if alvo is null then raise exception 'usuario_inexistente'; end if;
  insert into public.notas_moderacao (usuario, autor, texto) values (alvo, auth.uid(), trim(p_texto));
end $$;

-- advertência: chega no sino da pessoa, com o texto da moderação
alter table public.notificacoes add column texto text check (char_length(texto) <= 500);
alter table public.notificacoes drop constraint notificacoes_tipo_check;
alter table public.notificacoes add constraint notificacoes_tipo_check check (tipo in ('resposta', 'melhor', 'mencao', 'moderacao'));

create function public.advertir(p_usuario text, p_texto text) returns void language plpgsql security definer set search_path = '' as $$
declare alvo uuid;
begin
  if not public.eh_moderador() then raise exception 'sem_permissao'; end if;
  if char_length(trim(coalesce(p_texto, ''))) not between 3 and 500 then raise exception 'texto_invalido'; end if;
  select id into alvo from public.perfis where usuario = p_usuario; if alvo is null then raise exception 'usuario_inexistente'; end if;
  insert into public.notificacoes (para, de, tipo, texto) values (alvo, null, 'moderacao', trim(p_texto));
  insert into public.moderacao_log (quem, acao, alvo, motivo) values (auth.uid(), 'advertir', 'u:' || p_usuario, left(trim(p_texto), 200));
end $$;

drop function public.minhas_notificacoes(int);
create function public.minhas_notificacoes(p_limite int default 30) returns table (id bigint, tipo text, lida boolean, criado_em timestamptz, topico text, titulo text, comentario text, de text, texto text)
language sql stable security definer set search_path = '' as $$
  select n.id, n.tipo, n.lida, n.criado_em, n.topico, t.titulo, n.comentario, d.usuario, n.texto
  from public.notificacoes n left join public.topicos t on t.id = n.topico left join public.perfis d on d.id = n.de
  where n.para = auth.uid() and (t.id is null or t.estado = 'publicado')
  order by n.criado_em desc limit least(greatest(p_limite, 1), 100)
$$;

-- spam/ataque: esconde (ou apaga) tudo o que uma conta escreveu, de uma vez
create function public.limpar_usuario(p_usuario text, p_acao text, p_motivo text default null) returns int language plpgsql security definer set search_path = '' as $$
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
  insert into public.moderacao_log (quem, acao, alvo, motivo) values (auth.uid(), 'limpar ' || p_acao || ' (' || n || ')', 'u:' || p_usuario, p_motivo);
  return n;
end $$;

-- ================================================================ 4. leituras do painel
-- 4.1 visão geral: números, série por dia, funil e as metas do lançamento
create function public.painel_resumo(p_dias int default 30) returns jsonb language plpgsql stable security definer set search_path = '' as $$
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
  ), posts as (
    select autor as u, criado_em as em from public.topicos where autor is not null and not canal
    union all select autor, criado_em from public.comentarios where autor is not null
    union all select autor, criado_em from public.tierlist_comentarios where autor is not null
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
    'denuncias_abertas', (select count(*) from public.denuncias where estado = 'aberta'),
    'em_revisao', (select count(*) from public.topicos where estado = 'revisao') + (select count(*) from public.comentarios where estado = 'revisao')
                  + (select count(*) from public.tierlist_comentarios where estado = 'revisao') + (select count(*) from public.tierlists where estado = 'revisao'),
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

-- 4.2 acessos: páginas, seções, entrada/saída, origens, aparelhos, horários, sessões, eventos, agora no site
create function public.painel_acessos(p_dias int default 30) returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare ini timestamptz := now() - make_interval(days => greatest(1, least(coalesce(p_dias, 30), 365))); r jsonb;
begin
  perform public.exigir_equipe();
  with a as (select * from public.acessos where criado_em >= ini),
  ses as (
    select sessao, count(*) as paginas, sum(coalesce(segundos, 0)) as segundos,
      (array_agg(caminho order by criado_em))[1] as entrada, (array_agg(caminho order by criado_em desc))[1] as saida,
      (array_agg(origem order by criado_em))[1] as origem
    from a group by sessao
  ), vis as (
    select visitante, bool_or(novo_visitante) as novo from a group by visitante
  ), tit as (
    select caminho, case
      when caminho like '/comunidade/t/%' then (select t.titulo from public.topicos t where t.id = split_part(caminho, '/', 4))
      when caminho like '/comunidade/tierlists/%' then (select l.titulo from public.tierlists l where l.slug = split_part(caminho, '/', 4))
      when caminho like '/comunidade/u/%' then '@' || split_part(caminho, '/', 4)
      when caminho like '/comunidade/c/%' then (select c.nome from public.categorias c where c.slug = split_part(caminho, '/', 4)) end as titulo
    from (select distinct caminho from a) x
  )
  select jsonb_build_object(
    'visitas', (select count(*) from a),
    'visitantes', (select count(*) from vis),
    'novos', (select count(*) from vis where novo),
    'recorrentes', (select count(*) from vis where not novo),
    'sessoes', (select count(*) from ses),
    'paginas_por_sessao', (select round(avg(paginas), 2) from ses),
    'rejeicao', (select case when count(*) = 0 then null else round(100.0 * count(*) filter (where paginas = 1) / count(*)) end from ses),
    'duracao_sessao', (select round(avg(segundos)) from ses),
    'tempo_pagina', (select round(avg(segundos)) from a where segundos is not null),
    'rolagem', (select round(avg(rolagem)) from a where rolagem is not null),
    'logados', (select case when count(*) = 0 then null else round(100.0 * count(*) filter (where conta) / count(*)) end from a),
    'app', (select case when count(*) = 0 then null else round(100.0 * count(*) filter (where app) / count(*)) end from a),
    'paginas', (select coalesce(jsonb_agg(x order by x.visitas desc), '[]') from (
        select a.caminho, max(t.titulo) as titulo, count(*) as visitas, count(distinct a.visitante) as visitantes,
          round(avg(a.segundos)) as segundos, round(avg(a.rolagem)) as rolagem
        from a left join tit t on t.caminho = a.caminho group by a.caminho order by count(*) desc limit 40) x),
    'secoes', (select coalesce(jsonb_agg(x order by x.visitas desc), '[]') from (
        select public.secao(caminho) as nome, count(*) as visitas, count(distinct visitante) as visitantes, round(avg(segundos)) as segundos from a group by 1) x),
    'entradas', (select coalesce(jsonb_agg(x order by x.n desc), '[]') from (select entrada as caminho, count(*) as n from ses group by 1 order by 2 desc limit 15) x),
    'saidas', (select coalesce(jsonb_agg(x order by x.n desc), '[]') from (select saida as caminho, count(*) as n from ses group by 1 order by 2 desc limit 15) x),
    'origens', (select coalesce(jsonb_agg(x order by x.n desc), '[]') from (select public.origem_grupo(origem) as nome, count(*) as n from ses group by 1) x),
    'sites', (select coalesce(jsonb_agg(x order by x.n desc), '[]') from (select origem as nome, count(*) as n from ses where origem is not null group by 1 order by 2 desc limit 20) x),
    'dispositivos', (select coalesce(jsonb_agg(x order by x.n desc), '[]') from (select coalesce(dispositivo, '?') as nome, count(distinct visitante) as n from a group by 1) x),
    'navegadores', (select coalesce(jsonb_agg(x order by x.n desc), '[]') from (select coalesce(navegador, '?') as nome, count(distinct visitante) as n from a group by 1 order by 2 desc limit 10) x),
    'sistemas', (select coalesce(jsonb_agg(x order by x.n desc), '[]') from (select coalesce(sistema, '?') as nome, count(distinct visitante) as n from a group by 1 order by 2 desc limit 10) x),
    'idiomas', (select coalesce(jsonb_agg(x order by x.n desc), '[]') from (select coalesce(idioma, '?') as nome, count(distinct visitante) as n from a group by 1 order by 2 desc limit 10) x),
    'fusos', (select coalesce(jsonb_agg(x order by x.n desc), '[]') from (select coalesce(fuso, '?') as nome, count(distinct visitante) as n from a group by 1 order by 2 desc limit 12) x),
    'telas', (select coalesce(jsonb_agg(x order by x.ordem), '[]') from (
        select case when largura < 400 then 'até 399 px' when largura < 768 then '400–767 px' when largura < 1200 then '768–1199 px' when largura is null then '?' else '1200 px ou mais' end as nome,
          min(coalesce(largura, 99999)) as ordem, count(distinct visitante) as n from a group by 1) x),
    'horas', (select jsonb_agg(jsonb_build_object('hora', h, 'n', coalesce(x.n, 0)) order by h) from generate_series(0, 23) h
        left join (select extract(hour from criado_em at time zone public.fuso())::int as k, count(*) as n from a group by 1) x on x.k = h),
    'semana', (select jsonb_agg(jsonb_build_object('dia', d, 'n', coalesce(x.n, 0)) order by d) from generate_series(0, 6) d
        left join (select extract(dow from criado_em at time zone public.fuso())::int as k, count(*) as n from a group by 1) x on x.k = d),
    'eventos', (select coalesce(jsonb_object_agg(nome, n), '{}') from (select nome, count(*) as n from public.eventos where criado_em >= ini group by 1) x),
    'buscas', (select coalesce(jsonb_agg(x order by x.n desc), '[]') from (select lower(valor) as nome, count(*) as n from public.eventos where criado_em >= ini and nome = 'buscar' and valor is not null group by 1 order by 2 desc limit 20) x),
    'links_externos', (select coalesce(jsonb_agg(x order by x.n desc), '[]') from (select valor as nome, count(*) as n from public.eventos where criado_em >= ini and nome = 'link_externo' group by 1 order by 2 desc limit 15) x),
    'compartilhados', (select coalesce(jsonb_agg(x order by x.n desc), '[]') from (select coalesce(valor, caminho) as nome, count(*) as n from public.eventos where criado_em >= ini and nome = 'compartilhar' group by 1 order by 2 desc limit 15) x),
    'agora', (select coalesce(jsonb_agg(x order by x.visto_em desc), '[]') from (
        select caminho, public.origem_grupo(origem) as origem, dispositivo, conta, visto_em from public.acessos
        where visto_em > now() - interval '5 minutes' order by visto_em desc limit 30) x),
    'ultimos', (select coalesce(jsonb_agg(x order by x.criado_em desc), '[]') from (
        select caminho, public.origem_grupo(origem) as origem, dispositivo, navegador, sistema, fuso, conta, segundos, criado_em from public.acessos order by criado_em desc limit 40) x)
  ) into r;
  return r;
end $$;

-- 4.3 comunidade: categorias, tópicos em alta, sem resposta, autores, votantes, tierlists, horários de postagem
create function public.painel_comunidade(p_dias int default 30) returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare ini timestamptz := now() - make_interval(days => greatest(1, least(coalesce(p_dias, 30), 365))); r jsonb;
begin
  perform public.exigir_equipe();
  select jsonb_build_object(
    'categorias', (select coalesce(jsonb_agg(x order by x.ordem), '[]') from (
        select c.slug, c.nome, c.cor, c.ordem,
          (select count(*) from public.topicos t where t.categoria = c.slug and t.estado = 'publicado') as topicos,
          (select count(*) from public.topicos t where t.categoria = c.slug and t.criado_em >= ini) as topicos_periodo,
          (select count(*) from public.comentarios k join public.topicos t on t.id = k.topico where t.categoria = c.slug and k.criado_em >= ini) as respostas_periodo,
          (select count(*) from public.acessos a where a.criado_em >= ini and (a.caminho = '/comunidade/c/' || c.slug
             or a.caminho in (select '/comunidade/t/' || t.id from public.topicos t where t.categoria = c.slug))) as visitas
        from public.categorias c) x),
    'topicos_top', (select coalesce(jsonb_agg(x order by x.nota desc), '[]') from (
        select t.id, t.titulo, t.categoria, t.canal, t.votos, t.comentarios, t.estado, t.criado_em, p.usuario as autor,
          (select count(*) from public.acessos a where a.caminho = '/comunidade/t/' || t.id and a.criado_em >= ini) as visitas,
          t.votos + 2 * t.comentarios + (select count(*) from public.acessos a where a.caminho = '/comunidade/t/' || t.id and a.criado_em >= ini) / 10.0 as nota
        from public.topicos t left join public.perfis p on p.id = t.autor
        where t.estado = 'publicado' and (t.criado_em >= ini or exists (select 1 from public.comentarios k where k.topico = t.id and k.criado_em >= ini))
        order by nota desc limit 20) x),
    'sem_resposta', (select coalesce(jsonb_agg(x order by x.criado_em), '[]') from (
        select t.id, t.titulo, t.categoria, t.criado_em, p.usuario as autor from public.topicos t left join public.perfis p on p.id = t.autor
        where t.estado = 'publicado' and not t.canal and t.comentarios = 0 and t.criado_em < now() - interval '2 hours'
        order by t.criado_em desc limit 20) x),
    'primeira_resposta_min', (select round(percentile_cont(0.5) within group (order by m)) from (
        select extract(epoch from min(k.criado_em) - t.criado_em) / 60 as m from public.topicos t join public.comentarios k on k.topico = t.id and k.autor is distinct from t.autor
        where not t.canal and t.criado_em >= ini group by t.id, t.criado_em) x),
    'autores', (select coalesce(jsonb_agg(x order by x.escritos desc, x.brabos desc), '[]') from (
        select p.usuario, p.papel,
          (select count(*) from public.topicos t where t.autor = p.id and not t.canal and t.criado_em >= ini) as topicos,
          (select count(*) from public.comentarios k where k.autor = p.id and k.criado_em >= ini) as respostas,
          (select count(*) from public.topicos t where t.autor = p.id and not t.canal and t.criado_em >= ini)
            + (select count(*) from public.comentarios k where k.autor = p.id and k.criado_em >= ini)
            + (select count(*) from public.tierlist_comentarios k where k.autor = p.id and k.criado_em >= ini) as escritos,
          (select coalesce(sum(votos), 0) from public.topicos t where t.autor = p.id) + (select coalesce(sum(votos), 0) from public.comentarios k where k.autor = p.id) as brabos,
          (select count(*) from public.comentarios k where k.autor = p.id and k.melhor) as melhores
        from public.perfis p where p.usuario is not null) x where x.escritos > 0 or x.brabos > 0 limit 20),
    'votantes', (select coalesce(jsonb_agg(x order by x.total desc), '[]') from (
        select p.usuario, (select count(*) from public.votos v where v.usuario = p.id and v.criado_em >= ini) as brabos,
          (select count(*) from public.tierlist_votos v where v.usuario = p.id and v.criado_em >= ini) as tier,
          (select count(*) from public.votos v where v.usuario = p.id and v.criado_em >= ini) + (select count(*) from public.tierlist_votos v where v.usuario = p.id and v.criado_em >= ini) as total
        from public.perfis p where p.usuario is not null) x where x.total > 0 limit 15),
    'tierlists', (select coalesce(jsonb_agg(x order by x.tipo, x.votos desc), '[]') from (
        select l.slug, l.titulo, l.tipo, l.estado, l.votos, l.comentarios, l.apoios, l.criado_em,
          (select count(distinct usuario) from public.tierlist_votos v where v.tierlist = l.slug) as votantes,
          (select count(*) from public.tierlist_votos v where v.tierlist = l.slug and v.criado_em >= ini) as votos_periodo,
          (select count(*) filter (where anonimo) from public.tierlist_votos v where v.tierlist = l.slug) as anonimos,
          (select count(*) from public.acessos a where a.caminho = '/comunidade/tierlists/' || l.slug and a.criado_em >= ini) as visitas,
          (select coalesce(jsonb_agg(y order by y.votos desc), '[]') from (
             select i.nome, pl.tier, pl.votos from public.tierlist_placar pl join public.tierlist_itens i on i.tierlist = pl.tierlist and i.id = pl.item
             where pl.tierlist = l.slug and pl.votos > 0 order by pl.votos desc limit 3) y) as lideres
        from public.tierlists l) x),
    'horas_post', (select jsonb_agg(jsonb_build_object('hora', h, 'n', coalesce(x.n, 0)) order by h) from generate_series(0, 23) h
        left join (select extract(hour from em at time zone public.fuso())::int as k, count(*) as n from (
          select criado_em as em from public.topicos where not canal and criado_em >= ini union all select criado_em from public.comentarios where criado_em >= ini) z group by 1) x on x.k = h),
    'com_imagem', (select count(*) from public.topicos where not canal and jsonb_array_length(coalesce(imagens, '[]')) > 0 and criado_em >= ini)
                  + (select count(*) from public.comentarios where jsonb_array_length(coalesce(imagens, '[]')) > 0 and criado_em >= ini),
    'resolvidos', (select count(*) from public.topicos where resolvido and criado_em >= ini),
    'fixados', (select coalesce(jsonb_agg(jsonb_build_object('id', id, 'titulo', titulo)), '[]') from public.topicos where fixado and estado = 'publicado'),
    'travados', (select coalesce(jsonb_agg(jsonb_build_object('id', id, 'titulo', titulo)), '[]') from public.topicos where travado and estado = 'publicado')
  ) into r;
  return r;
end $$;

-- 4.4 moderação: denúncias, tempo de resolução, ações por moderador, contas mais denunciadas, denunciantes, suspensos, palavras, contas novas suspeitas
create function public.painel_moderacao(p_dias int default 30) returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare ini timestamptz := now() - make_interval(days => greatest(1, least(coalesce(p_dias, 30), 365))); r jsonb;
begin
  perform public.exigir_equipe();
  with den as (
    select d.*, coalesce(t.autor, k.autor) as alvo_autor from public.denuncias d
    left join public.topicos t on t.id = d.topico left join public.comentarios k on k.id = d.comentario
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
        'comentarios_tierlist', (select count(*) from public.tierlist_comentarios where estado = 'revisao'), 'sugestoes', (select count(*) from public.tierlists where estado = 'revisao')),
    'ocultos', (select count(*) from public.topicos where estado = 'oculto') + (select count(*) from public.comentarios where estado = 'oculto') + (select count(*) from public.tierlist_comentarios where estado = 'oculto'),
    'suspeitas', (select coalesce(jsonb_agg(x order by x.acoes desc), '[]') from (
        select p.usuario, p.criado_em,
          (select count(*) from public.topicos t where t.autor = p.id) + (select count(*) from public.comentarios k where k.autor = p.id)
            + (select count(*) from public.votos v where v.usuario = p.id) + (select count(*) from public.tierlist_votos v where v.usuario = p.id) as acoes,
          (select count(*) from public.topicos t where t.autor = p.id and public.tem_link(coalesce(t.corpo, ''))) + (select count(*) from public.comentarios k where k.autor = p.id and public.tem_link(k.corpo)) as com_link,
          (select count(*) from den d where d.alvo_autor = p.id) as denuncias
        from public.perfis p where p.criado_em > now() - interval '3 days' and p.papel = 'usuario') x where x.acoes >= 15 or x.com_link > 0 or x.denuncias > 0)
  ) into r;
  return r;
end $$;

-- 4.5 sistema: banco, arquivos, jobs, logins, ajustes, erros do site
create function public.painel_sistema() returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare r jsonb;
begin
  perform public.exigir_equipe();
  select jsonb_build_object(
    'banco_bytes', pg_database_size(current_database()),
    'tabelas', (select coalesce(jsonb_agg(jsonb_build_object('nome', relname, 'linhas', n_live_tup, 'bytes', pg_total_relation_size(relid)) order by pg_total_relation_size(relid) desc), '[]')
                from pg_catalog.pg_stat_user_tables where schemaname = 'public'),
    'arquivos', (select jsonb_build_object('n', count(*), 'bytes', coalesce(sum((metadata ->> 'size')::bigint), 0)) from storage.objects),
    'jobs', (select coalesce(jsonb_agg(x order by x.nome), '[]') from (
        select j.jobname as nome, j.schedule as quando, j.active as ativo,
          (select jsonb_build_object('status', d.status, 'inicio', d.start_time, 'segundos', round(extract(epoch from d.end_time - d.start_time)::numeric, 2), 'msg', left(d.return_message, 160))
             from cron.job_run_details d where d.jobid = j.jobid order by d.start_time desc limit 1) as ultima,
          (select count(*) filter (where d.status = 'failed') from cron.job_run_details d where d.jobid = j.jobid and d.start_time > now() - interval '7 days') as falhas_7d
        from cron.job j) x),
    'logins', jsonb_build_object(
        'senha', (select count(*) from auth.users where email like '%@usuarios.manualzomboid.site'),
        'outros', (select count(*) from auth.users where email not like '%@usuarios.manualzomboid.site'),
        'entraram_24h', (select count(*) from auth.users where last_sign_in_at > now() - interval '24 hours'),
        'entraram_7d', (select count(*) from auth.users where last_sign_in_at > now() - interval '7 days')),
    'ajustes', public.ajustes_publicos() || jsonb_build_object('webhook_discord', coalesce((select valor from public.ajustes where chave = 'discord_webhook'), '') <> ''),
    'ultimo_video', (select max(criado_em) from public.topicos where canal),
    'erros', (select coalesce(jsonb_agg(x order by x.ultimo desc), '[]') from (
        select valor as msg, caminho, count(*) as n, max(criado_em) as ultimo from public.eventos where nome = 'erro' and criado_em > now() - interval '7 days'
        group by 1, 2 order by max(criado_em) desc limit 20) x)
  ) into r;
  return r;
end $$;

-- 4.6 usuários: lista com busca e ordem
create function public.usuarios_admin(p_busca text default null, p_ordem text default 'recentes', p_limite int default 50, p_offset int default 0) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare r jsonb;
begin
  perform public.exigir_equipe();
  with u as (
    select p.id, p.usuario, p.nome, p.papel, p.criado_em, p.suspenso_ate, p.avatar_url,
      (select count(*) from public.topicos t where t.autor = p.id and not t.canal) as topicos,
      (select count(*) from public.comentarios k where k.autor = p.id) as respostas,
      (select count(*) from public.votos v where v.usuario = p.id) + (select count(*) from public.tierlist_votos v where v.usuario = p.id) as votos,
      (select coalesce(sum(votos), 0) from public.topicos t where t.autor = p.id) + (select coalesce(sum(votos), 0) from public.comentarios k where k.autor = p.id) as brabos,
      (select count(*) from public.denuncias d left join public.topicos t on t.id = d.topico left join public.comentarios k on k.id = d.comentario
         where coalesce(t.autor, k.autor) = p.id) as denunciado,
      (select count(*) from public.notas_moderacao n where n.usuario = p.id) as notas,
      (select max(em) from (select max(criado_em) as em from public.topicos where autor = p.id union all select max(criado_em) from public.comentarios where autor = p.id
         union all select max(criado_em) from public.votos where usuario = p.id union all select max(criado_em) from public.tierlist_votos where usuario = p.id) z) as ultima,
      (select last_sign_in_at from auth.users a where a.id = p.id) as ultimo_login
    from public.perfis p
    where p_busca is null or p_busca = '' or p.usuario ilike '%' || p_busca || '%' or p.nome ilike '%' || p_busca || '%'
  )
  select jsonb_build_object('total', (select count(*) from u), 'itens', coalesce((select jsonb_agg(to_jsonb(x) - 'id') from (
    select * from u order by
      case when p_ordem = 'ativos' then coalesce(topicos + respostas + votos, 0) end desc nulls last,
      case when p_ordem = 'denunciados' then denunciado end desc nulls last,
      case when p_ordem = 'brabos' then brabos end desc nulls last,
      case when p_ordem = 'ultima' then coalesce(ultima, ultimo_login) end desc nulls last,
      criado_em desc
    limit least(greatest(coalesce(p_limite, 50), 1), 200) offset greatest(coalesce(p_offset, 0), 0)) x), '[]')) into r;
  return r;
end $$;

-- 4.7 ficha de um usuário: números, o que escreveu (todos os estados), denúncias, histórico, notas
create function public.usuario_detalhe(p_usuario text) returns jsonb language plpgsql stable security definer set search_path = '' as $$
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
      'denuncias_feitas', (select count(*) from public.denuncias where autor = p.id)),
    'conteudo', (select coalesce(jsonb_agg(x order by x.criado_em desc), '[]') from (
        select 't:' || id as alvo, 'tópico' as tipo, titulo || coalesce(E'\n' || left(corpo, 300), '') as texto, estado, votos, criado_em, '/comunidade/t/' || id as link from public.topicos where autor = p.id
        union all select 'c:' || k.id, 'resposta', left(k.corpo, 400), k.estado, k.votos, k.criado_em, '/comunidade/t/' || k.topico || '#c-' || k.id from public.comentarios k where k.autor = p.id
        union all select 'tc:' || k.id, 'comentário em tierlist', left(k.corpo, 400), k.estado, k.apoios, k.criado_em, '/comunidade/tierlists/' || k.tierlist from public.tierlist_comentarios k where k.autor = p.id
        order by 6 desc limit 60) x),
    'denuncias', (select coalesce(jsonb_agg(x order by x.criado_em desc), '[]') from (
        select d.motivo, d.estado, d.criado_em, coalesce('t:' || d.topico, 'c:' || d.comentario) as alvo, q.usuario as por
        from public.denuncias d left join public.topicos t on t.id = d.topico left join public.comentarios k on k.id = d.comentario left join public.perfis q on q.id = d.autor
        where coalesce(t.autor, k.autor) = p.id order by d.criado_em desc limit 40) x),
    'historico', (select coalesce(jsonb_agg(x order by x.quando desc), '[]') from (
        select q.usuario as quem, l.acao, l.alvo, l.motivo, l.quando from public.moderacao_log l left join public.perfis q on q.id = l.quem
        where l.alvo = 'u:' || p.usuario or l.alvo in (select 't:' || id from public.topicos where autor = p.id) or l.alvo in (select 'c:' || id from public.comentarios where autor = p.id)
        order by l.quando desc limit 40) x),
    'notas', (select coalesce(jsonb_agg(x order by x.criado_em desc), '[]') from (
        select n.texto, n.criado_em, q.usuario as autor from public.notas_moderacao n left join public.perfis q on q.id = n.autor where n.usuario = p.id) x)
  ) into r;
  return r;
end $$;

-- 4.8 todo o conteúdo, qualquer estado, com busca
create function public.conteudo_admin(p_tipo text default 'todos', p_estado text default 'todos', p_busca text default null, p_limite int default 50) returns jsonb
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
  )
  select coalesce(jsonb_agg(x order by x.criado_em desc), '[]') into r from (
    select * from c
    where (p_estado = 'todos' or estado = p_estado)
      and (p_busca is null or p_busca = '' or extensions.unaccent(lower(coalesce(titulo, '') || ' ' || texto || ' ' || coalesce(autor, ''))) like '%' || extensions.unaccent(lower(p_busca)) || '%')
    order by criado_em desc limit least(greatest(coalesce(p_limite, 50), 1), 200)) x;
  return r;
end $$;

-- ================================================================ 5. permissões
revoke execute on function public.exigir_equipe(), public.secao(text), public.origem_grupo(text) from public, anon, authenticated;
-- de qualquer visitante (medição e ajustes públicos)
grant execute on function public.registrar_acesso(jsonb), public.ping_acesso(uuid, int, int), public.registrar_evento(text, text, text, text), public.ajustes_publicos() to anon, authenticated;
-- de quem está logado (o banco confere o papel em cada uma)
revoke execute on function public.definir_ajuste(text, text), public.anotar(text, text), public.advertir(text, text), public.minhas_notificacoes(int),
  public.limpar_usuario(text, text, text), public.painel_resumo(int), public.painel_acessos(int), public.painel_comunidade(int), public.painel_moderacao(int),
  public.painel_sistema(), public.usuarios_admin(text, text, int, int), public.usuario_detalhe(text), public.conteudo_admin(text, text, text, int)
  from public, anon;
grant execute on function public.definir_ajuste(text, text), public.anotar(text, text), public.advertir(text, text), public.minhas_notificacoes(int),
  public.limpar_usuario(text, text, text), public.painel_resumo(int), public.painel_acessos(int), public.painel_comunidade(int), public.painel_moderacao(int),
  public.painel_sistema(), public.usuarios_admin(text, text, int, int), public.usuario_detalhe(text), public.conteudo_admin(text, text, text, int)
  to authenticated;
-- internas
revoke execute on function public.conferir_autor(), public.novo_perfil() from public, anon, authenticated;

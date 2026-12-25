-- Sala "Jogar junto" do chat (Klistro, 17/12):
--  1. Chamado "Bora jogar agora": a pessoa chama no chat para jogar na hora. Vira uma mensagem na sala (passa pelas regras do
--     chat: limites, filtro, chat fechado) e um cartão no topo da sala até a hora escolhida (30 min a 4 h). Quem topa clica
--     "Tô dentro" (até encher as vagas) e o autor recebe aviso no sino. 1 chamado aberto por pessoa (o novo fecha o anterior), 6 por dia.
--  2. Cadastro "Procurando parceiro": 1 por conta, feito por etapas no site. Obrigatório: quando (dias da semana ou uma data) e o
--     horário (de Brasília). Opcional: versão, modo, mods, estilo (até 6), contato (só quem tem conta vê) e um texto livre.
--     Vale 30 dias (semanal) ou até o dia marcado (data). Na lista, "Chamar" avisa o dono no sino (1 vez por dia por anúncio, 15 por dia).
--     Palavra bloqueada = revisão da equipe; conta nova sem link; denúncia j:<id> (3 escondem), fila e painel da moderação.
-- Tabelas fechadas (só pelas funções). Rodar ANTES de publicar o site desta versão.

create function pg_temp.trocar(f regprocedure, de text, para text) returns void language plpgsql as $$
declare d text := pg_get_functiondef(f);
begin
  if position(de in d) = 0 then raise exception 'trecho não encontrado em %: %', f, de; end if;
  execute replace(d, de, para);
end $$;

-- ================================================================ 1. chamados "jogar agora"
create table public.jogar_chamados (
  id bigint generated always as identity primary key,
  autor uuid not null references public.perfis (id) on delete cascade,
  versao text not null check (versao in ('b42', 'b41', 'qualquer')),
  modo text not null check (modo in ('coop', 'servidor', 'qualquer')),
  mods text not null check (mods in ('vanilla', 'com_mods', 'tanto_faz')),
  vagas smallint not null check (vagas between 1 and 15),
  ate timestamptz not null,
  mensagem bigint references public.chat_mensagens (id) on delete set null,
  fechado boolean not null default false,
  criado_em timestamptz not null default now()
);
create index jogar_chamados_abertos on public.jogar_chamados (ate) where not fechado;
create index jogar_chamados_autor on public.jogar_chamados (autor, criado_em desc);
create table public.jogar_chamado_entradas (
  chamado bigint not null references public.jogar_chamados (id) on delete cascade,
  usuario uuid not null references public.perfis (id) on delete cascade,
  criado_em timestamptz not null default now(),
  primary key (chamado, usuario)
);
alter table public.jogar_chamados enable row level security;
alter table public.jogar_chamado_entradas enable row level security;
revoke all on table public.jogar_chamados, public.jogar_chamado_entradas from anon, authenticated;

create function public.chamar_para_jogar(p_versao text, p_modo text, p_mods text, p_vagas int, p_minutos int, p_texto text default null)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare p public.perfis := public.conferir_autor(); t text := trim(coalesce(p_texto, '')); msg jsonb; novo bigint;
begin
  if p.usuario is null then raise exception 'sem_usuario'; end if;
  if coalesce(p_versao, '') not in ('b42', 'b41', 'qualquer') or coalesce(p_modo, '') not in ('coop', 'servidor', 'qualquer')
     or coalesce(p_mods, '') not in ('vanilla', 'com_mods', 'tanto_faz') or coalesce(p_vagas, 0) not between 1 and 15
     or coalesce(p_minutos, 0) not between 30 and 240 or char_length(t) > 200 then raise exception 'chamado_invalido'; end if;
  if p.papel = 'usuario' and (select count(*) from public.jogar_chamados where autor = p.id and criado_em > now() - interval '1 day') >= 6 then
    raise exception 'limite_chamados'; end if;
  -- a mensagem na sala passa pelas regras do chat (limites, filtro, chat fechado, link de conta nova)
  msg := public.enviar_chat('jogar-junto', '🎮 Bora jogar agora! ' || concat_ws(' · ',
    case p_versao when 'b42' then 'Build 42' when 'b41' then 'Build 41' else 'qualquer versão' end,
    case p_modo when 'coop' then 'co-op' when 'servidor' then 'servidor' else 'co-op ou servidor' end,
    case p_mods when 'vanilla' then 'sem mods' when 'com_mods' then 'com mods' else 'mods tanto faz' end,
    p_vagas || case when p_vagas = 1 then ' vaga' else ' vagas' end) || case when t <> '' then E'\n' || t else '' end);
  update public.jogar_chamados set fechado = true where autor = p.id and not fechado;
  insert into public.jogar_chamados (autor, versao, modo, mods, vagas, ate, mensagem)
  values (p.id, p_versao, p_modo, p_mods, p_vagas, now() + make_interval(mins => p_minutos), (msg ->> 'id')::bigint) returning id into novo;
  return jsonb_build_object('id', novo, 'estado', msg ->> 'estado');
end $$;

create function public.entrar_chamado(p_id bigint, p_entrar boolean) returns void language plpgsql security definer set search_path = '' as $$
declare p public.perfis := public.conferir_autor(); c public.jogar_chamados; n int;
begin
  if p.usuario is null then raise exception 'sem_usuario'; end if;
  if not coalesce(p_entrar, false) then delete from public.jogar_chamado_entradas where chamado = p_id and usuario = p.id; return; end if;
  select * into c from public.jogar_chamados where id = p_id for update;
  if not found or c.fechado or c.ate < now() then raise exception 'chamado_encerrado'; end if;
  if c.autor = p.id then raise exception 'chamado_seu'; end if;
  if exists (select 1 from public.jogar_chamado_entradas where chamado = p_id and usuario = p.id) then return; end if;
  select count(*) into n from public.jogar_chamado_entradas where chamado = p_id;
  if n >= c.vagas then raise exception 'chamado_cheio'; end if;
  insert into public.jogar_chamado_entradas (chamado, usuario) values (p_id, p.id);
  insert into public.notificacoes (para, de, tipo, texto) values (c.autor, p.id, 'jogar', 'topou jogar agora com você');
end $$;

-- fecha: o autor ou a equipe
create function public.fechar_chamado(p_id bigint) returns void language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'sem_conta'; end if;
  update public.jogar_chamados set fechado = true where id = p_id and (autor = auth.uid() or public.eh_moderador());
end $$;

-- abertos agora (mais novos primeiro), com quem topou; a mensagem do chat precisa estar publicada (moderada = some)
create function public.chamados_abertos() returns jsonb language sql stable security definer set search_path = '' as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', c.id, 'versao', c.versao, 'modo', c.modo, 'mods', c.mods, 'vagas', c.vagas, 'ate', c.ate,
      'criado_em', c.criado_em, 'mensagem', c.mensagem,
      'autor', jsonb_build_object('usuario', a.usuario, 'avatar', a.avatar_url, 'papel', a.papel, 'pioneiro', a.pioneiro_n),
      'dentro', (select coalesce(jsonb_agg(u.usuario order by e.criado_em), '[]') from public.jogar_chamado_entradas e join public.perfis u on u.id = e.usuario where e.chamado = c.id),
      'eu_dentro', exists (select 1 from public.jogar_chamado_entradas e where e.chamado = c.id and e.usuario = auth.uid()),
      'meu', c.autor = auth.uid()) order by c.criado_em desc), '[]')
  from public.jogar_chamados c join public.perfis a on a.id = c.autor
    left join public.chat_mensagens m on m.id = c.mensagem
  where not c.fechado and c.ate > now() and (a.suspenso_ate is null or a.suspenso_ate < now())
    and (c.mensagem is null or m.estado = 'publicado' or (m.estado = 'revisao' and c.autor = auth.uid()))
$$;

-- ================================================================ 2. cadastro "procurando parceiro"
create table public.jogar_anuncios (
  id bigint generated always as identity primary key,
  autor uuid not null unique references public.perfis (id) on delete cascade,
  quando text not null check (quando in ('semana', 'data')),
  dias smallint[] not null default '{}' check (dias <@ array[0, 1, 2, 3, 4, 5, 6]::smallint[]),
  data date,
  hora_ini time not null,
  hora_fim time not null,
  versao text not null default 'qualquer' check (versao in ('b42', 'b41', 'qualquer')),
  modo text not null default 'qualquer' check (modo in ('coop', 'servidor', 'qualquer')),
  mods text not null default 'tanto_faz' check (mods in ('vanilla', 'com_mods', 'tanto_faz')),
  mods_texto text not null default '' check (char_length(mods_texto) <= 300),
  estilo text[] not null default '{}' check (cardinality(estilo) <= 6 and estilo <@ array['tranquilo', 'hardcore', 'base', 'explorar', 'roleplay', 'fazenda', 'iniciante', 'veterano', 'ensinar', 'voz', 'sem_voz', 'longo']),
  contato text not null default '' check (char_length(contato) <= 60),
  sobre text not null default '' check (char_length(sobre) <= 300),
  estado text not null default 'publicado' check (estado in ('publicado', 'revisao', 'oculto', 'apagado')),
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now(),
  expira_em timestamptz not null,
  check ((quando = 'semana' and cardinality(dias) >= 1 and data is null) or (quando = 'data' and data is not null)),
  check (hora_ini <> hora_fim)
);
create index jogar_anuncios_lista on public.jogar_anuncios (atualizado_em desc) where estado = 'publicado';
alter table public.jogar_anuncios enable row level security;
revoke all on table public.jogar_anuncios from anon, authenticated;

create table public.jogar_chamadas (
  anuncio bigint not null references public.jogar_anuncios (id) on delete cascade,
  de uuid not null references public.perfis (id) on delete cascade,
  criado_em timestamptz not null default now()
);
create index jogar_chamadas_de on public.jogar_chamadas (de, criado_em desc);
alter table public.jogar_chamadas enable row level security;
revoke all on table public.jogar_chamadas from anon, authenticated;

-- cria ou troca o meu (1 por conta). d = {quando, dias[], data, hora_ini, hora_fim, versao, modo, mods, mods_texto, estilo[], contato, sobre}
create function public.salvar_anuncio(d jsonb) returns jsonb language plpgsql security definer set search_path = '' as $$
declare p public.perfis := public.conferir_autor(); hoje date := (now() at time zone 'America/Sao_Paulo')::date;
  v_quando text := d ->> 'quando'; v_data date; v_dias smallint[]; v_estilo text[]; v_ini time; v_fim time;
  v_mods_t text := trim(coalesce(d ->> 'mods_texto', '')); v_contato text := trim(coalesce(d ->> 'contato', '')); v_sobre text := trim(coalesce(d ->> 'sobre', ''));
  livre text; est text; v_id bigint;
begin
  if p.usuario is null then raise exception 'sem_usuario'; end if;
  begin
    v_ini := (d ->> 'hora_ini')::time; v_fim := (d ->> 'hora_fim')::time;
    v_data := nullif(d ->> 'data', '')::date;
    v_dias := array(select distinct x::smallint from jsonb_array_elements_text(coalesce(d -> 'dias', '[]')) x order by 1);
    v_estilo := array(select distinct x from jsonb_array_elements_text(coalesce(d -> 'estilo', '[]')) x);
  exception when others then raise exception 'anuncio_invalido';
  end;
  if v_quando not in ('semana', 'data') or v_ini is null or v_fim is null or v_ini = v_fim then raise exception 'anuncio_invalido'; end if;
  if v_quando = 'semana' then
    if cardinality(v_dias) = 0 then raise exception 'anuncio_sem_dia'; end if;
    v_data := null;
  else
    if v_data is null or v_data < hoje or v_data > hoje + 90 then raise exception 'anuncio_data'; end if;
    v_dias := '{}';
  end if;
  livre := concat_ws(' ', v_mods_t, v_contato, v_sobre);
  if p.papel = 'usuario' then
    if exists (select 1 from public.jogar_anuncios where autor = p.id and atualizado_em > now() - interval '10 seconds') then raise exception 'anuncio_devagar'; end if;
    if p.criado_em > now() - interval '24 hours' and public.tem_link(livre) then raise exception 'links_conta_nova'; end if;
  end if;
  est := case when public.tem_palavra_bloqueada(livre) then 'revisao' else 'publicado' end;
  begin
    insert into public.jogar_anuncios as a (autor, quando, dias, data, hora_ini, hora_fim, versao, modo, mods, mods_texto, estilo, contato, sobre, estado, expira_em)
    values (p.id, v_quando, v_dias, v_data, v_ini, v_fim, coalesce(d ->> 'versao', 'qualquer'), coalesce(d ->> 'modo', 'qualquer'), coalesce(d ->> 'mods', 'tanto_faz'),
            v_mods_t, v_estilo, v_contato, v_sobre, est,
            case when v_quando = 'semana' then now() + interval '30 days' else (v_data + 1)::timestamp at time zone 'America/Sao_Paulo' end)
    on conflict (autor) do update set quando = excluded.quando, dias = excluded.dias, data = excluded.data, hora_ini = excluded.hora_ini, hora_fim = excluded.hora_fim,
      versao = excluded.versao, modo = excluded.modo, mods = excluded.mods, mods_texto = excluded.mods_texto, estilo = excluded.estilo, contato = excluded.contato,
      sobre = excluded.sobre, expira_em = excluded.expira_em, atualizado_em = now(),
      -- escondido pela equipe continua escondido
      estado = case when a.estado in ('oculto', 'apagado') then a.estado else excluded.estado end
    returning id, estado into v_id, est;
  exception when check_violation then raise exception 'anuncio_invalido';
  end;
  return jsonb_build_object('id', v_id, 'estado', est);
end $$;

create function public.apagar_anuncio() returns void language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'sem_conta'; end if;
  delete from public.jogar_anuncios where autor = auth.uid();
end $$;

-- formato único do anúncio (lista e o meu). Contato só para quem tem conta.
create function public.anuncio_json(a public.jogar_anuncios, u public.perfis) returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('id', a.id, 'quando', a.quando, 'dias', to_jsonb(a.dias), 'data', a.data, 'hora_ini', to_char(a.hora_ini, 'HH24:MI'), 'hora_fim', to_char(a.hora_fim, 'HH24:MI'),
    'versao', a.versao, 'modo', a.modo, 'mods', a.mods, 'mods_texto', a.mods_texto, 'estilo', to_jsonb(a.estilo), 'sobre', a.sobre,
    'contato', case when auth.uid() is not null then nullif(a.contato, '') end, 'estado', a.estado, 'atualizado_em', a.atualizado_em, 'expira_em', a.expira_em,
    'autor', jsonb_build_object('usuario', u.usuario, 'avatar', u.avatar_url, 'papel', u.papel, 'pioneiro', u.pioneiro_n), 'meu', a.autor = auth.uid())
$$;

-- lista pública: publicados e válidos, mais recentes primeiro (até 200); o meu entra mesmo em revisão
create function public.anuncios_jogar() returns jsonb language sql stable security definer set search_path = '' as $$
  select coalesce(jsonb_agg(public.anuncio_json(a, u) order by a.atualizado_em desc), '[]')
  from (select * from public.jogar_anuncios a
        where a.expira_em > now() and (a.estado = 'publicado' or (a.estado = 'revisao' and a.autor = auth.uid()))
        order by a.atualizado_em desc limit 200) a
  join public.perfis u on u.id = a.autor where u.suspenso_ate is null or u.suspenso_ate < now()
$$;

create function public.meu_anuncio() returns jsonb language sql stable security definer set search_path = '' as $$
  select public.anuncio_json(a, u) from public.jogar_anuncios a join public.perfis u on u.id = a.autor where a.autor = auth.uid()
$$;

-- "Chamar": avisa o dono no sino
create function public.chamar_anuncio(p_id bigint) returns void language plpgsql security definer set search_path = '' as $$
declare p public.perfis := public.conferir_autor(); a public.jogar_anuncios;
begin
  if p.usuario is null then raise exception 'sem_usuario'; end if;
  select * into a from public.jogar_anuncios where id = p_id and estado = 'publicado' and expira_em > now();
  if not found then raise exception 'anuncio_encerrado'; end if;
  if a.autor = p.id then raise exception 'anuncio_seu'; end if;
  if exists (select 1 from public.jogar_chamadas where anuncio = p_id and de = p.id and criado_em > now() - interval '1 day') then raise exception 'ja_chamou'; end if;
  if (select count(*) from public.jogar_chamadas where de = p.id and criado_em > now() - interval '1 day') >= 15 then raise exception 'limite_chamadas'; end if;
  insert into public.jogar_chamadas (anuncio, de) values (p_id, p.id);
  insert into public.notificacoes (para, de, tipo, texto) values (a.autor, p.id, 'jogar', 'viu seu cadastro e quer jogar com você');
end $$;

-- ================================================================ 3. sino
alter table public.notificacoes drop constraint notificacoes_tipo_check;
alter table public.notificacoes add constraint notificacoes_tipo_check check (tipo in ('resposta', 'melhor', 'mencao', 'moderacao', 'reacao', 'recado', 'jogar'));

-- ================================================================ 4. moderação dos anúncios (j:<id>)
alter table public.denuncias
  add column jogar_anuncio bigint references public.jogar_anuncios (id) on delete cascade,
  drop constraint denuncias_check,
  add constraint denuncias_check check (num_nonnulls(topico, comentario, mensagem, tierlist, tierlist_comentario, recado, jogar_anuncio) = 1);
drop index public.denuncias_uma_por_pessoa;
create unique index denuncias_uma_por_pessoa on public.denuncias
  (autor, coalesce(topico, ''), coalesce(comentario, ''), coalesce(mensagem, 0), coalesce(tierlist, ''), coalesce(tierlist_comentario, ''), coalesce(recado, 0), coalesce(jogar_anuncio, 0));

select pg_temp.trocar('public.denunciar(text, text)', $$if v_tipo not in ('t', 'c', 'm', 'tl', 'tc', 'r') then$$, $$if v_tipo not in ('t', 'c', 'm', 'tl', 'tc', 'r', 'j') then$$);
select pg_temp.trocar('public.denunciar(text, text)', $$  if v_tipo = 'r' and (v_id$$,
  $$  if v_tipo = 'j' and (v_id !~ '^\d+$' or not exists (select 1 from public.jogar_anuncios where id = v_id::bigint and estado = 'publicado')) then raise exception 'alvo_invalido'; end if;
  if v_tipo = 'r' and (v_id$$);
select pg_temp.trocar('public.denunciar(text, text)', 'tierlist_comentario, recado, motivo, autor)', 'tierlist_comentario, recado, jogar_anuncio, motivo, autor)');
select pg_temp.trocar('public.denunciar(text, text)', $$case when v_tipo = 'r' then v_id::bigint end, left(coalesce(p_motivo, ''), 300), p.id);$$,
  $$case when v_tipo = 'r' then v_id::bigint end, case when v_tipo = 'j' then v_id::bigint end, left(coalesce(p_motivo, ''), 300), p.id);$$);

select pg_temp.trocar('public.denuncia_esconde()', $$  elsif new.recado is not null$$,
  $$  elsif new.jogar_anuncio is not null and (select count(*) from public.denuncias where jogar_anuncio = new.jogar_anuncio and estado = 'aberta') >= 3 then
    update public.jogar_anuncios set estado = 'oculto' where id = new.jogar_anuncio and estado = 'publicado';
  elsif new.recado is not null$$);

select pg_temp.trocar('public.moderar(text, text, text)', $$    elsif v_tipo = 'r' then update public.recados set estado = novo where id = v_id::bigint;$$,
  $$    elsif v_tipo = 'r' then update public.recados set estado = novo where id = v_id::bigint;
    elsif v_tipo = 'j' then update public.jogar_anuncios set estado = novo where id = v_id::bigint;$$);
select pg_temp.trocar('public.moderar(text, text, text)', $$(v_tipo = 'r' and recado::text = v_id)$$,
  $$(v_tipo = 'r' and recado::text = v_id) or (v_tipo = 'j' and jogar_anuncio::text = v_id)$$);

select pg_temp.trocar('public.fila_moderacao()', $$    select jsonb_build_object('alvo', 'r:' || r.id$$,
  $$    select jsonb_build_object('alvo', 'j:' || j.id, 'tipo', 'cadastro para jogar junto', 'texto', concat_ws(' · ', nullif(j.sobre, ''), nullif(j.mods_texto, ''), nullif('contato: ' || nullif(j.contato, ''), '')),
      'estado', j.estado, 'autor', a.usuario, 'suspenso', a.suspenso_ate > now(), 'link', '/comunidade/chat?sala=jogar-junto#parceiros', 'criado_em', j.atualizado_em,
      'denuncias', (select coalesce(jsonb_agg(d.motivo), '[]') from public.denuncias d where d.jogar_anuncio = j.id and d.estado = 'aberta'))
    from public.jogar_anuncios j join public.perfis a on a.id = j.autor
    where j.estado in ('revisao', 'oculto') or exists (select 1 from public.denuncias d where d.jogar_anuncio = j.id and d.estado = 'aberta')
    union all
    select jsonb_build_object('alvo', 'r:' || r.id$$);

select pg_temp.trocar('public.painel_moderacao(int)', 'coalesce(t.autor, k.autor, m.autor, tl.autor, tc.autor, rc.autor) as alvo_autor', 'coalesce(t.autor, k.autor, m.autor, tl.autor, tc.autor, rc.autor, ja.autor) as alvo_autor');
select pg_temp.trocar('public.painel_moderacao(int)', 'left join public.recados rc on rc.id = d.recado',
  'left join public.recados rc on rc.id = d.recado left join public.jogar_anuncios ja on ja.id = d.jogar_anuncio');
select pg_temp.trocar('public.usuarios_admin(text, text, int, int)', 'left join public.recados rc on rc.id = d.recado where coalesce(t.autor, k.autor, m.autor, tl.autor, tc.autor, rc.autor) = p.id',
  'left join public.recados rc on rc.id = d.recado left join public.jogar_anuncios ja on ja.id = d.jogar_anuncio where coalesce(t.autor, k.autor, m.autor, tl.autor, tc.autor, rc.autor, ja.autor) = p.id');
select pg_temp.trocar('public.usuario_detalhe(text)', $$'r:' || d.recado)$$, $$'r:' || d.recado, 'j:' || d.jogar_anuncio)$$);
select pg_temp.trocar('public.usuario_detalhe(text)', 'left join public.recados rc on rc.id = d.recado',
  'left join public.recados rc on rc.id = d.recado left join public.jogar_anuncios ja on ja.id = d.jogar_anuncio');
select pg_temp.trocar('public.usuario_detalhe(text)', 'coalesce(t.autor, k.autor, m.autor, tl.autor, tc.autor, rc.autor) = p.id', 'coalesce(t.autor, k.autor, m.autor, tl.autor, tc.autor, rc.autor, ja.autor) = p.id');

select pg_temp.trocar('public.limpar_usuario(text, text, text)',
  $$update public.recados set estado = novo where autor = alvo and estado in ('publicado', 'revisao'); get diagnostics k = row_count; n := n + k;$$,
  $$update public.recados set estado = novo where autor = alvo and estado in ('publicado', 'revisao'); get diagnostics k = row_count; n := n + k;
  update public.jogar_anuncios set estado = novo where autor = alvo and estado in ('publicado', 'revisao'); get diagnostics k = row_count; n := n + k;
  update public.jogar_chamados set fechado = true where autor = alvo and not fechado;$$);

-- ================================================================ 5. permissões
revoke execute on function public.chamar_para_jogar(text, text, text, int, int, text), public.entrar_chamado(bigint, boolean), public.fechar_chamado(bigint),
  public.chamados_abertos(), public.salvar_anuncio(jsonb), public.apagar_anuncio(), public.anuncio_json(public.jogar_anuncios, public.perfis),
  public.anuncios_jogar(), public.meu_anuncio(), public.chamar_anuncio(bigint) from public, anon;
grant execute on function public.chamar_para_jogar(text, text, text, int, int, text), public.entrar_chamado(bigint, boolean), public.fechar_chamado(bigint),
  public.salvar_anuncio(jsonb), public.apagar_anuncio(), public.meu_anuncio(), public.chamar_anuncio(bigint) to authenticated;
grant execute on function public.chamados_abertos(), public.anuncios_jogar() to anon, authenticated;
revoke execute on function public.anuncio_json(public.jogar_anuncios, public.perfis) from authenticated;

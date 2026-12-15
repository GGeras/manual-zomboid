-- Comunidade: v1 completa + v2 (plataforma/site.md §4–5). Projeto manual-zomboid-comunidade.
-- Depende de 20261124000000_comunidade_base.sql e 20261125000000_tierlists.sql.
--  1. Segurança: nada de UPDATE/DELETE direto nas tabelas (antes o autor podia mexer em votos, estado, fixado...). Tudo por função.
--  2. Editar e apagar (autor), apagar a conta (LGPD), editar perfil.
--  3. Moderação: fila, ações (publicar/ocultar/apagar/fixar/travar), suspensão, papéis, log com motivo.
--  4. Sino: notificações com quem fez e o título; marcar como lidas; menções @usuario; selos.
--  5. Imagens no Supabase Storage (bucket público "imagens", cada pessoa só sobe na própria pasta). R2 continua opcional.
--  6. Tópico automático por Short novo (RSS do canal via pg_net + pg_cron) e aviso no Discord (só quando houver webhook em ajustes).

-- ================================================================ 0. ajustes privados (sem política: só funções leem)
create table public.ajustes (chave text primary key, valor text);
alter table public.ajustes enable row level security;
insert into public.ajustes (chave, valor) values
  ('site_url', 'https://manualzomboid.site'),
  ('youtube_canal', 'UClX3FcUESD8WJe9sxF-T8VA'),
  -- de onde uma imagem de post pode vir (regex): Storage deste projeto ou o domínio de imagens (R2)
  ('imagens_origem', '^https://(uzwfsaclfisywijoqppq\.supabase\.co/storage/v1/object/public/imagens/|img\.manualzomboid\.site/)'),
  ('discord_webhook', null);

create function public.ajuste(p text) returns text language sql stable security definer set search_path = '' as $$
  select valor from public.ajustes where chave = p
$$;

-- ================================================================ 1. segurança: escrita direta fechada
drop policy "perfis: dono edita nome e bio" on public.perfis;
drop policy "perfis: moderador suspende" on public.perfis;
drop policy "perfis: dono apaga a conta" on public.perfis;
drop policy "topicos: autor edita" on public.topicos;
drop policy "topicos: moderador muda estado" on public.topicos;
drop policy "comentarios: autor edita" on public.comentarios;
drop policy "comentarios: moderador muda estado" on public.comentarios;
drop policy "notificacoes: marco como lida" on public.notificacoes;
drop policy "denuncias: crio as minhas" on public.denuncias;
drop policy "denuncias: moderador vê e resolve" on public.denuncias;
drop policy "tierlists: moderador gerencia" on public.tierlists;
drop policy "tierlist_comentarios: autor apaga" on public.tierlist_comentarios;
drop policy "tierlist_comentarios: moderador muda estado" on public.tierlist_comentarios;
create policy "denuncias: moderador lê" on public.denuncias for select using (public.eh_moderador());

revoke insert, update, delete on public.perfis, public.topicos, public.comentarios, public.votos, public.notificacoes, public.denuncias,
  public.tierlist_comentarios, public.moderacao_log, public.categorias, public.ajustes from anon, authenticated;
revoke select on public.ajustes from anon, authenticated;

-- o log agora é escrito pela própria função de moderação (com o motivo); os gatilhos antigos saem
drop trigger topicos_log on public.topicos;
drop trigger comentarios_log on public.comentarios;
drop function public.log_moderacao();

-- imagem só do nosso armazenamento (nada de pixel de rastreio de fora)
create function public.imagens_ok(imgs jsonb) returns boolean language sql stable security definer set search_path = '' as $$
  select coalesce(bool_and(i ->> 'url' ~ public.ajuste('imagens_origem')), true) from jsonb_array_elements(coalesce(imgs, '[]')) i
$$;

-- ================================================================ 2. tópicos do canal (Short novo) e colunas novas
alter table public.topicos add column video text unique, add column canal boolean not null default false, add column avisado_discord boolean not null default false;
alter table public.notificacoes add column de uuid references public.perfis (id) on delete set null;
insert into public.categorias (slug, nome, cor, ordem, descricao) values ('videos', 'Shorts do canal', '#FF6F91', 0, 'Cada Short novo abre a discussão aqui, sozinho.');

-- menções: @usuario no texto avisa a pessoa (máx. 10 por post)
create function public.notificar_mencoes(p_texto text, p_de uuid, p_topico text, p_comentario text, p_ja uuid[]) returns void language sql security definer set search_path = '' as $$
  insert into public.notificacoes (para, de, tipo, topico, comentario)
  select pf.id, p_de, 'mencao', p_topico, p_comentario
  from (select distinct lower(m[1]) u from regexp_matches(coalesce(p_texto, ''), '(?:^|[^a-zA-Z0-9_@])@([a-zA-Z0-9_]{3,20})', 'g') m limit 10) x
  join public.perfis pf on pf.usuario = x.u
  where pf.id <> p_de and not (pf.id = any (coalesce(p_ja, '{}')))
$$;

create or replace function public.criar_topico(dados jsonb) returns text language plpgsql security definer set search_path = '' as $$
declare p public.perfis := public.conferir_autor(); novo text; hoje int; limite int; conta_nova boolean; v_corpo text := coalesce(dados ->> 'corpo', ''); est text;
begin
  if p.usuario is null then raise exception 'sem_usuario'; end if;
  if dados ->> 'categoria' = 'videos' and p.papel <> 'admin' then raise exception 'sem_permissao'; end if;
  if not public.imagens_ok(dados -> 'imagens') then raise exception 'imagem_de_fora'; end if;
  conta_nova := p.criado_em > now() - interval '24 hours';
  select count(*) into hoje from public.topicos where autor = p.id and criado_em > now() - interval '24 hours';
  limite := 10;
  if conta_nova then limite := 3; end if; -- (CASE dentro do IF quebra o plpgsql: o THEN do CASE fecha a condição)
  if hoje >= limite then raise exception 'limite_topicos'; end if;
  if conta_nova and public.tem_link(v_corpo) then raise exception 'links_conta_nova'; end if;
  est := case when public.tem_palavra_bloqueada((dados ->> 'titulo') || ' ' || v_corpo) then 'revisao' else 'publicado' end;
  insert into public.topicos (autor, categoria, titulo, corpo, imagens, build, modo, dia, episodio, estado, quente)
  values (p.id, dados ->> 'categoria', trim(dados ->> 'titulo'), v_corpo, coalesce(dados -> 'imagens', '[]'), dados ->> 'build', dados ->> 'modo',
          (dados ->> 'dia')::int, dados ->> 'episodio', est, public.nota_quente(1, now()))
  returning id into novo;
  insert into public.votos (usuario, topico) values (p.id, novo); -- o autor já dá Brabo no próprio tópico (como no Reddit)
  if est = 'publicado' then perform public.notificar_mencoes(v_corpo, p.id, novo, null, '{}'); end if;
  return novo;
end $$;

create or replace function public.comentar(p_topico text, p_corpo text, p_pai text, p_imagens jsonb default '[]') returns text language plpgsql security definer set search_path = '' as $$
declare p public.perfis := public.conferir_autor(); t public.topicos; novo text; hora int; est text; avisados uuid[];
begin
  if p.usuario is null then raise exception 'sem_usuario'; end if;
  select * into t from public.topicos where id = p_topico and estado = 'publicado';
  if t.id is null then raise exception 'topico_inexistente'; end if;
  if t.travado then raise exception 'travado'; end if;
  if not public.imagens_ok(p_imagens) then raise exception 'imagem_de_fora'; end if;
  if p_pai is not null and not exists (select 1 from public.comentarios where id = p_pai and topico = p_topico and pai is null) then raise exception 'nivel_maximo'; end if;
  select count(*) into hora from public.comentarios where autor = p.id and criado_em > now() - interval '1 hour';
  if hora >= 30 then raise exception 'limite_comentarios'; end if;
  if p.criado_em > now() - interval '24 hours' and public.tem_link(p_corpo) then raise exception 'links_conta_nova'; end if;
  est := case when public.tem_palavra_bloqueada(p_corpo) then 'revisao' else 'publicado' end;
  insert into public.comentarios (topico, pai, autor, corpo, imagens, estado)
  values (p_topico, p_pai, p.id, coalesce(p_corpo, ''), coalesce(p_imagens, '[]'), est)
  returning id into novo;
  if est = 'publicado' then
    select array_agg(distinct x) into avisados from (values (t.autor), ((select autor from public.comentarios where id = p_pai))) v(x) where x is not null and x <> p.id;
    insert into public.notificacoes (para, de, tipo, topico, comentario) select x, p.id, 'resposta', p_topico, novo from unnest(coalesce(avisados, '{}')) x;
    perform public.notificar_mencoes(p_corpo, p.id, p_topico, novo, avisados);
  end if;
  return novo;
end $$;

create or replace function public.marcar_melhor(p_comentario text) returns void language plpgsql security definer set search_path = '' as $$
declare c public.comentarios; t public.topicos;
begin
  select * into c from public.comentarios where id = p_comentario and estado = 'publicado';
  select * into t from public.topicos where id = c.topico;
  if t.id is null or t.autor is distinct from auth.uid() or t.categoria <> 'duvida' or c.pai is not null then raise exception 'sem_permissao'; end if;
  update public.comentarios set melhor = (id = p_comentario) where topico = t.id and pai is null;
  update public.topicos set resolvido = true where id = t.id;
  if c.autor is not null and c.autor <> t.autor then insert into public.notificacoes (para, de, tipo, topico, comentario) values (c.autor, t.autor, 'melhor', t.id, c.id); end if;
end $$;

-- ================================================================ 3. editar e apagar (autor)
create function public.editar_topico(p_id text, dados jsonb) returns void language plpgsql security definer set search_path = '' as $$
declare p public.perfis := public.conferir_autor(); t public.topicos; v_corpo text; v_titulo text;
begin
  select * into t from public.topicos where id = p_id;
  if t.id is null or t.autor is distinct from p.id or t.estado not in ('publicado', 'revisao') then raise exception 'sem_permissao'; end if;
  if t.travado then raise exception 'travado'; end if;
  v_corpo := coalesce(dados ->> 'corpo', t.corpo);
  v_titulo := trim(coalesce(dados ->> 'titulo', t.titulo));
  if dados ? 'imagens' and not public.imagens_ok(dados -> 'imagens') then raise exception 'imagem_de_fora'; end if;
  if p.criado_em > now() - interval '24 hours' and public.tem_link(v_corpo) then raise exception 'links_conta_nova'; end if;
  if dados ->> 'categoria' = 'videos' and p.papel <> 'admin' then raise exception 'sem_permissao'; end if;
  update public.topicos set
    titulo = v_titulo, corpo = v_corpo,
    categoria = coalesce(dados ->> 'categoria', t.categoria),
    imagens = coalesce(dados -> 'imagens', t.imagens),
    build = case when dados ? 'build' then dados ->> 'build' else t.build end,
    dia = case when dados ? 'dia' then (dados ->> 'dia')::int else t.dia end,
    episodio = case when dados ? 'episodio' then dados ->> 'episodio' else t.episodio end,
    estado = case when public.tem_palavra_bloqueada(v_titulo || ' ' || v_corpo) then 'revisao' else t.estado end
  where id = p_id;
end $$;

create function public.editar_comentario(p_id text, p_corpo text) returns void language plpgsql security definer set search_path = '' as $$
declare p public.perfis := public.conferir_autor(); c public.comentarios;
begin
  select * into c from public.comentarios where id = p_id;
  if c.id is null or c.autor is distinct from p.id or c.estado not in ('publicado', 'revisao') then raise exception 'sem_permissao'; end if;
  if exists (select 1 from public.topicos where id = c.topico and travado) then raise exception 'travado'; end if;
  if p.criado_em > now() - interval '24 hours' and public.tem_link(p_corpo) then raise exception 'links_conta_nova'; end if;
  update public.comentarios set corpo = coalesce(p_corpo, ''), estado = case when public.tem_palavra_bloqueada(p_corpo) then 'revisao' else c.estado end where id = p_id;
end $$;

-- apagar: o autor (ou um moderador) apaga; fica "apagado" (some da lista; respostas dos outros continuam)
create function public.apagar(p_alvo text) returns void language plpgsql security definer set search_path = '' as $$
declare v_tipo text := split_part(p_alvo, ':', 1); v_id text := substr(p_alvo, position(':' in p_alvo) + 1); dono uuid;
begin
  perform public.conferir_autor();
  if v_tipo = 't' then select autor into dono from public.topicos where id = v_id;
  elsif v_tipo = 'c' then select autor into dono from public.comentarios where id = v_id;
  elsif v_tipo = 'tc' then select autor into dono from public.tierlist_comentarios where id = v_id;
  else raise exception 'alvo_invalido'; end if;
  if dono is distinct from auth.uid() then
    if not public.eh_moderador() then raise exception 'sem_permissao'; end if;
    insert into public.moderacao_log (quem, acao, alvo) values (auth.uid(), 'apagar', p_alvo);
  end if;
  if v_tipo = 't' then update public.topicos set estado = 'apagado' where id = v_id;
  elsif v_tipo = 'c' then update public.comentarios set estado = 'apagado', melhor = false where id = v_id;
  else
    update public.tierlist_comentarios set estado = 'apagado' where id = v_id;
    perform public.tl_contar((select tierlist from public.tierlist_comentarios where id = v_id));
  end if;
end $$;

-- denúncia: uma por pessoa por alvo
create function public.denunciar(p_alvo text, p_motivo text) returns void language plpgsql security definer set search_path = '' as $$
declare p public.perfis := public.conferir_autor(); v_tipo text := split_part(p_alvo, ':', 1); v_id text := substr(p_alvo, position(':' in p_alvo) + 1);
begin
  if v_tipo not in ('t', 'c') then raise exception 'alvo_invalido'; end if;
  insert into public.denuncias (topico, comentario, motivo, autor)
  values (case when v_tipo = 't' then v_id end, case when v_tipo = 'c' then v_id end, left(coalesce(p_motivo, ''), 300), p.id);
exception when unique_violation then null;
end $$;

-- ================================================================ 4. conta e perfil
create function public.editar_perfil(p_nome text, p_bio text) returns void language plpgsql security definer set search_path = '' as $$
begin
  perform public.conferir_autor();
  if char_length(coalesce(p_nome, '')) > 40 then raise exception 'nome_grande'; end if;
  if public.tem_link(coalesce(p_bio, '')) and (select criado_em from public.perfis where id = auth.uid()) > now() - interval '24 hours' then raise exception 'links_conta_nova'; end if;
  update public.perfis set nome = trim(coalesce(p_nome, '')), bio = left(trim(coalesce(p_bio, '')), 280) where id = auth.uid();
end $$;

-- LGPD: apaga login, perfil, votos e notificações; tópicos e respostas ficam como "[conta apagada]"
create function public.apagar_conta() returns void language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); listas text[];
begin
  if uid is null then raise exception 'sem_conta'; end if;
  select array_agg(distinct tierlist) into listas from public.tierlist_votos where usuario = uid;
  delete from auth.users where id = uid;
  perform public.tl_contar(l) from unnest(coalesce(listas, '{}')) l;
end $$;

-- selos (site.md §4 v2): Sobrevivente = 1º post; Veterano = 30 dias de conta; Resolveu = 10 melhores respostas
create function public.selos(p_usuario text) returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'topicos', (select count(*) from public.topicos where autor = p.id and estado = 'publicado'),
    'comentarios', (select count(*) from public.comentarios where autor = p.id and estado = 'publicado'),
    'melhores', (select count(*) from public.comentarios where autor = p.id and estado = 'publicado' and melhor),
    'dias', extract(day from now() - p.criado_em)::int)
  from public.perfis p where p.usuario = p_usuario
$$;

-- ================================================================ 5. sino
create function public.minhas_notificacoes(p_limite int default 30) returns table (id bigint, tipo text, lida boolean, criado_em timestamptz, topico text, titulo text, comentario text, de text)
language sql stable security definer set search_path = '' as $$
  select n.id, n.tipo, n.lida, n.criado_em, n.topico, t.titulo, n.comentario, d.usuario
  from public.notificacoes n left join public.topicos t on t.id = n.topico left join public.perfis d on d.id = n.de
  where n.para = auth.uid() and (t.id is null or t.estado = 'publicado')
  order by n.criado_em desc limit least(greatest(p_limite, 1), 100)
$$;
create function public.marcar_lidas(p_ids bigint[] default null) returns void language sql security definer set search_path = '' as $$
  update public.notificacoes set lida = true where para = auth.uid() and not lida and (p_ids is null or id = any (p_ids))
$$;

-- ================================================================ 6. moderação
create function public.moderar(p_alvo text, p_acao text, p_motivo text default null) returns void language plpgsql security definer set search_path = '' as $$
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
  update public.denuncias set estado = case when procede then 'procedente' else 'improcedente' end, resolvido_por = auth.uid()
  where estado = 'aberta' and ((v_tipo = 't' and topico = v_id) or (v_tipo = 'c' and comentario = v_id));
  insert into public.moderacao_log (quem, acao, alvo, motivo) values (auth.uid(), p_acao, p_alvo, p_motivo);
end $$;

create function public.suspender(p_usuario text, p_dias int, p_motivo text default null) returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.eh_moderador() then raise exception 'sem_permissao'; end if;
  if exists (select 1 from public.perfis where usuario = p_usuario and papel = 'admin') then raise exception 'sem_permissao'; end if;
  update public.perfis set suspenso_ate = case when p_dias > 0 then now() + make_interval(days => least(p_dias, 3650)) end where usuario = p_usuario;
  insert into public.moderacao_log (quem, acao, alvo, motivo) values (auth.uid(), case when p_dias > 0 then 'suspender ' || p_dias || 'd' else 'liberar' end, 'u:' || p_usuario, p_motivo);
end $$;

create function public.definir_papel(p_usuario text, p_papel text) returns void language plpgsql security definer set search_path = '' as $$
begin
  if public.papel_atual() is distinct from 'admin' then raise exception 'sem_permissao'; end if;
  if p_papel not in ('usuario', 'moderador', 'admin') then raise exception 'acao_invalida'; end if;
  update public.perfis set papel = p_papel where usuario = p_usuario;
  insert into public.moderacao_log (quem, acao, alvo) values (auth.uid(), 'papel ' || p_papel, 'u:' || p_usuario);
end $$;

-- fila: o que está em revisão, oculto ou com denúncia aberta
create function public.fila_moderacao() returns jsonb language plpgsql stable security definer set search_path = '' as $$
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
  ) s(x)), '[]');
end $$;

create function public.log_recente(p_limite int default 50) returns table (quem text, acao text, alvo text, motivo text, quando timestamptz)
language sql stable security definer set search_path = '' as $$
  select p.usuario, l.acao, l.alvo, l.motivo, l.quando from public.moderacao_log l left join public.perfis p on p.id = l.quem
  where public.eh_moderador() order by l.quando desc limit least(greatest(p_limite, 1), 200)
$$;

-- ================================================================ 7. imagens no Storage
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('imagens', 'imagens', true, 4194304, array['image/webp']) on conflict (id) do nothing;
create policy "imagens: cada um sobe na própria pasta" on storage.objects for insert to authenticated
  with check (bucket_id = 'imagens' and (storage.foldername(name))[1] = (select auth.uid())::text
              and not exists (select 1 from public.perfis where id = (select auth.uid()) and suspenso_ate > now()));

-- ================================================================ 8. Short novo vira tópico (RSS do YouTube, sem chave)
create extension if not exists pg_net with schema extensions;
create extension if not exists pg_cron;

create function public.desescapar(t text) returns text language sql immutable set search_path = '' as $$
  select replace(replace(replace(replace(replace(t, '&lt;', '<'), '&gt;', '>'), '&quot;', '"'), '&#39;', ''''), '&amp;', '&')
$$;

-- lê a resposta do pedido anterior (pg_net é assíncrono) e pede o RSS de novo
create function public.sincronizar_videos() returns int language plpgsql security definer set search_path = '' as $$
declare req bigint := nullif(public.ajuste('videos_pedido'), '')::bigint; corpo text; x xml; e xml; ns text[] := array[array['a', 'http://www.w3.org/2005/Atom'], array['yt', 'http://www.youtube.com/xml/schemas/2015']];
        vid text; tit text; pub timestamptz; n int := 0;
begin
  if req is not null then
    select r.content into corpo from net._http_response r where r.id = req and r.status_code = 200;
    if corpo is not null then
      x := corpo::xml;
      for e in select unnest(xpath('/a:feed/a:entry', x, ns)) loop
        vid := (xpath('/a:entry/yt:videoId/text()', e, ns))[1]::text;
        tit := public.desescapar((xpath('/a:entry/a:title/text()', e, ns))[1]::text);
        pub := (xpath('/a:entry/a:published/text()', e, ns))[1]::text::timestamptz;
        if vid is null or exists (select 1 from public.topicos where video = vid) then continue; end if;
        insert into public.topicos (autor, canal, video, categoria, titulo, corpo, criado_em, quente, votos)
        values (null, true, vid, 'videos', left('Discussão: ' || coalesce(tit, 'Short novo'), 120),
                'https://www.youtube.com/shorts/' || vid || E'\n\n' || 'Short novo no canal. Ficou dúvida, tem dica ou já morreu desse jeito? Conta aqui embaixo, sobrevivente.',
                coalesce(pub, now()), public.nota_quente(1, coalesce(pub, now())), 0);
        n := n + 1;
      end loop;
    end if;
  end if;
  insert into public.ajustes (chave, valor)
  values ('videos_pedido', (select net.http_get('https://www.youtube.com/feeds/videos.xml?channel_id=' || public.ajuste('youtube_canal'), timeout_milliseconds := 10000))::text)
  on conflict (chave) do update set valor = excluded.valor;
  return n;
end $$;

-- aviso no Discord: tópicos em alta do dia (só funciona depois que alguém gravar a URL do webhook em ajustes.discord_webhook)
create function public.avisar_discord() returns int language plpgsql security definer set search_path = '' as $$
declare url text := public.ajuste('discord_webhook'); site text := public.ajuste('site_url'); linhas text; ids text[];
begin
  if url is null or url = '' then return 0; end if;
  select string_agg('• **' || replace(titulo, '*', '') || '** (' || votos || ' Brabo, ' || comentarios || ' respostas)' || E'\n<' || site || '/comunidade/t/' || id || '>', E'\n' order by quente desc), array_agg(id)
  into linhas, ids
  from (select * from public.topicos where estado = 'publicado' and not avisado_discord and not canal and criado_em > now() - interval '3 days' and (votos >= 3 or comentarios >= 3)
        order by quente desc limit 3) t;
  if ids is null then return 0; end if;
  perform net.http_post(url, jsonb_build_object('content', 'Em alta na Comunidade' || E'\n' || linhas, 'allowed_mentions', jsonb_build_object('parse', '[]'::jsonb)), headers := '{"Content-Type": "application/json"}'::jsonb);
  update public.topicos set avisado_discord = true where id = any (ids);
  return array_length(ids, 1);
end $$;

select cron.schedule('videos-do-canal', '*/30 * * * *', 'select public.sincronizar_videos()');
select cron.schedule('discord-em-alta', '0 22 * * *', 'select public.avisar_discord()'); -- 19h de Brasília

-- ================================================================ 9. permissões das funções
-- internas: ninguém chama de fora
revoke execute on function public.ajuste(text), public.imagens_ok(jsonb), public.notificar_mencoes(text, uuid, text, text, uuid[]),
  public.sincronizar_videos(), public.avisar_discord(), public.tl_contar(text), public.conferir_autor(), public.novo_perfil()
  from public, anon, authenticated;
-- de quem está logado
revoke execute on function public.editar_topico(text, jsonb), public.editar_comentario(text, text), public.apagar(text), public.denunciar(text, text),
  public.editar_perfil(text, text), public.apagar_conta(), public.minhas_notificacoes(int), public.marcar_lidas(bigint[]),
  public.moderar(text, text, text), public.suspender(text, int, text), public.definir_papel(text, text), public.fila_moderacao(), public.log_recente(int),
  public.criar_topico(jsonb), public.comentar(text, text, text, jsonb), public.votar(text, text, boolean), public.marcar_melhor(text), public.definir_usuario(text),
  public.votar_tier(text, text, text, boolean), public.definir_visibilidade_voto(text, boolean), public.sugerir_tierlist(jsonb),
  public.comentar_tierlist(text, text, text), public.apoiar_tierlist(text, boolean)
  from public, anon;
grant execute on function public.editar_topico(text, jsonb), public.editar_comentario(text, text), public.apagar(text), public.denunciar(text, text),
  public.editar_perfil(text, text), public.apagar_conta(), public.minhas_notificacoes(int), public.marcar_lidas(bigint[]),
  public.moderar(text, text, text), public.suspender(text, int, text), public.definir_papel(text, text), public.fila_moderacao(), public.log_recente(int),
  public.criar_topico(jsonb), public.comentar(text, text, text, jsonb), public.votar(text, text, boolean), public.marcar_melhor(text), public.definir_usuario(text),
  public.votar_tier(text, text, text, boolean), public.definir_visibilidade_voto(text, boolean), public.sugerir_tierlist(jsonb),
  public.comentar_tierlist(text, text, text), public.apoiar_tierlist(text, boolean)
  to authenticated;
-- públicas
grant execute on function public.selos(text) to anon, authenticated;

-- Revisão de segurança da Comunidade + denúncia em tierlists (pedido do Jose, 15/12).
-- Rodar DEPOIS de publicar o site desta mesma versão (o site antigo lê perfis.voto_visibilidade direto).
--  1. definir_usuario segue as mesmas regras de nome do cadastro.
--  2. Regra de link de conta nova: todos os formatos de link, no texto e no título.
--  3. Imagens: até 60 por pessoa em 24 h, nada com a Comunidade pausada; a pessoa lista e apaga as próprias.
--  4. Apagar a conta tira as imagens dos posts (os arquivos o site apaga antes, pelo Storage).
--  5. Perfil público sem suspenso_ate e sem voto_visibilidade.
--  6. Só admin suspende moderador.
--  7. Denúncia em sugestão de tierlist (tl:) e em comentário de tierlist (tc:): 3 denúncias escondem, entra na fila e no painel.
--  8. Resposta em comentário de tierlist avisa no sino; resposta só na mesma tierlist; Brabo só em alvo que existe.

-- troca um trecho de uma função já existente; trecho não encontrado = erro (nada fica pela metade)
create function pg_temp.trocar(f regprocedure, de text, para text) returns void language plpgsql as $$
declare d text := pg_get_functiondef(f);
begin
  if position(de in d) = 0 then raise exception 'trecho não encontrado em %: %', f, de; end if;
  execute replace(d, de, para);
end $$;

-- ================================================================ 1. nome reservado
create or replace function public.definir_usuario(novo text) returns void language plpgsql security definer set search_path = '' as $$
begin
  perform public.conferir_autor();
  if exists (select 1 from public.perfis where id = auth.uid() and usuario is not null) then raise exception 'usuario_ja_definido'; end if;
  if not public.usuario_livre(novo) then raise exception 'usuario_em_uso'; end if;
  update public.perfis set usuario = novo where id = auth.uid() and usuario is null;
end $$;

-- ================================================================ 2. links
create or replace function public.tem_link(t text) returns boolean language sql immutable set search_path = '' as $$
  select coalesce(t ~* '(//[a-z0-9]|\mwww\.[a-z0-9])', false)
$$;
select pg_temp.trocar('public.criar_topico(jsonb)', 'public.tem_link(v_corpo)', $$public.tem_link((dados ->> 'titulo') || ' ' || v_corpo)$$);
select pg_temp.trocar('public.editar_topico(text, jsonb)', 'public.tem_link(v_corpo)', $$public.tem_link(v_titulo || ' ' || v_corpo)$$);

-- ================================================================ 3. imagens
create function public.pode_subir_imagem() returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.perfis p where p.id = auth.uid() and (p.suspenso_ate is null or p.suspenso_ate <= now())
      and (p.papel <> 'usuario' or coalesce((select valor from public.ajustes where chave = 'comunidade_pausada'), '') <> 'sim'))
    and (select count(*) from storage.objects o where o.bucket_id = 'imagens' and o.name like auth.uid()::text || '/%' and o.created_at > now() - interval '24 hours') < 60
$$;
revoke all on function public.pode_subir_imagem() from public, anon;
grant execute on function public.pode_subir_imagem() to authenticated;
drop policy "imagens: cada um sobe na própria pasta" on storage.objects;
create policy "imagens: cada um sobe na própria pasta" on storage.objects for insert to authenticated
  with check (bucket_id = 'imagens' and (storage.foldername(name))[1] = (select auth.uid())::text and public.pode_subir_imagem());
create policy "imagens: cada um lista as suas" on storage.objects for select to authenticated
  using (bucket_id = 'imagens' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "imagens: cada um apaga as suas" on storage.objects for delete to authenticated
  using (bucket_id = 'imagens' and (storage.foldername(name))[1] = (select auth.uid())::text);

-- ================================================================ 4. apagar a conta
create or replace function public.apagar_conta() returns void language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); listas text[];
begin
  if uid is null then raise exception 'sem_conta'; end if;
  select array_agg(distinct tierlist) into listas from public.tierlist_votos where usuario = uid;
  update public.topicos set imagens = '[]' where autor = uid and imagens <> '[]';
  update public.comentarios set imagens = '[]' where autor = uid and imagens <> '[]';
  delete from auth.users where id = uid;
  perform public.tl_contar(l) from unnest(coalesce(listas, '{}')) l;
end $$;

-- ================================================================ 5. perfil público: só as colunas que a tela mostra
revoke select on public.perfis from anon, authenticated;
grant select (id, usuario, nome, avatar_url, bio, papel, criado_em) on public.perfis to anon, authenticated;
create function public.minha_visibilidade() returns text language sql stable security definer set search_path = '' as $$
  select voto_visibilidade from public.perfis where id = auth.uid()
$$;
revoke all on function public.minha_visibilidade() from public, anon;
grant execute on function public.minha_visibilidade() to authenticated;

-- ================================================================ 6. suspender
create or replace function public.suspender(p_usuario text, p_dias int, p_motivo text default null) returns void language plpgsql security definer set search_path = '' as $$
declare v_papel text;
begin
  if not public.eh_moderador() then raise exception 'sem_permissao'; end if;
  select papel into v_papel from public.perfis where lower(usuario) = lower(p_usuario);
  if v_papel is null then raise exception 'usuario_inexistente'; end if;
  if v_papel = 'admin' or (v_papel = 'moderador' and public.papel_atual() <> 'admin') then raise exception 'sem_permissao'; end if;
  update public.perfis set suspenso_ate = case when p_dias > 0 then now() + make_interval(days => least(p_dias, 3650)) end where lower(usuario) = lower(p_usuario);
  insert into public.moderacao_log (quem, acao, alvo, motivo) values (auth.uid(), case when p_dias > 0 then 'suspender ' || p_dias || 'd' else 'liberar' end, 'u:' || p_usuario, p_motivo);
end $$;

-- ================================================================ 7. denúncia em tierlist
alter table public.denuncias
  add column tierlist text references public.tierlists (slug) on delete cascade,
  add column tierlist_comentario text references public.tierlist_comentarios (id) on delete cascade,
  drop constraint denuncias_check,
  add constraint denuncias_check check (num_nonnulls(topico, comentario, mensagem, tierlist, tierlist_comentario) = 1);
drop index public.denuncias_uma_por_pessoa;
create unique index denuncias_uma_por_pessoa on public.denuncias
  (autor, coalesce(topico, ''), coalesce(comentario, ''), coalesce(mensagem, 0), coalesce(tierlist, ''), coalesce(tierlist_comentario, ''));

create or replace function public.denunciar(p_alvo text, p_motivo text) returns void language plpgsql security definer set search_path = '' as $$
declare p public.perfis := public.conferir_autor(); v_tipo text := split_part(p_alvo, ':', 1); v_id text := substr(p_alvo, position(':' in p_alvo) + 1);
begin
  if v_tipo not in ('t', 'c', 'm', 'tl', 'tc') then raise exception 'alvo_invalido'; end if;
  if v_tipo = 'm' and v_id !~ '^\d+$' then raise exception 'alvo_invalido'; end if;
  -- lista oficial é do canal: não se denuncia
  if v_tipo = 'tl' and not exists (select 1 from public.tierlists where slug = v_id and tipo = 'sugestao' and estado = 'publicado') then raise exception 'alvo_invalido'; end if;
  if v_tipo = 'tc' and not exists (select 1 from public.tierlist_comentarios where id = v_id and estado = 'publicado') then raise exception 'alvo_invalido'; end if;
  insert into public.denuncias (topico, comentario, mensagem, tierlist, tierlist_comentario, motivo, autor)
  values (case when v_tipo = 't' then v_id end, case when v_tipo = 'c' then v_id end, case when v_tipo = 'm' then v_id::bigint end,
          case when v_tipo = 'tl' then v_id end, case when v_tipo = 'tc' then v_id end, left(coalesce(p_motivo, ''), 300), p.id);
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
  elsif new.tierlist is not null and (select count(*) from public.denuncias where tierlist = new.tierlist and estado = 'aberta') >= 3 then
    update public.tierlists set estado = 'oculto' where slug = new.tierlist and tipo = 'sugestao' and estado = 'publicado';
  elsif new.tierlist_comentario is not null and (select count(*) from public.denuncias where tierlist_comentario = new.tierlist_comentario and estado = 'aberta') >= 3 then
    update public.tierlist_comentarios set estado = 'oculto' where id = new.tierlist_comentario and estado = 'publicado';
    perform public.tl_contar((select tierlist from public.tierlist_comentarios where id = new.tierlist_comentario));
  end if;
  return null;
end $$;

-- moderar fecha as denúncias de tierlist
select pg_temp.trocar('public.moderar(text, text, text)', $$(v_tipo = 'm' and mensagem::text = v_id)$$,
  $$(v_tipo = 'm' and mensagem::text = v_id) or (v_tipo = 'tl' and tierlist = v_id) or (v_tipo = 'tc' and tierlist_comentario = v_id)$$);
-- fila: motivos da denúncia e itens publicados com denúncia aberta
select pg_temp.trocar('public.fila_moderacao()', $$'link', '/comunidade/tierlists/' || l.slug, 'criado_em', l.criado_em, 'denuncias', '[]'::jsonb)$$,
  $$'link', '/comunidade/tierlists/' || l.slug, 'criado_em', l.criado_em, 'denuncias', (select coalesce(jsonb_agg(d.motivo), '[]') from public.denuncias d where d.tierlist = l.slug and d.estado = 'aberta'))$$);
select pg_temp.trocar('public.fila_moderacao()', $$where l.estado in ('revisao', 'oculto')$$,
  $$where l.estado in ('revisao', 'oculto') or exists (select 1 from public.denuncias d where d.tierlist = l.slug and d.estado = 'aberta')$$);
select pg_temp.trocar('public.fila_moderacao()', $$'link', '/comunidade/tierlists/' || c.tierlist, 'criado_em', c.criado_em, 'denuncias', '[]'::jsonb)$$,
  $$'link', '/comunidade/tierlists/' || c.tierlist, 'criado_em', c.criado_em, 'denuncias', (select coalesce(jsonb_agg(d.motivo), '[]') from public.denuncias d where d.tierlist_comentario = c.id and d.estado = 'aberta'))$$);
select pg_temp.trocar('public.fila_moderacao()', $$from public.tierlist_comentarios c left join public.perfis a on a.id = c.autor where c.estado in ('revisao', 'oculto')$$,
  $$from public.tierlist_comentarios c left join public.perfis a on a.id = c.autor where c.estado in ('revisao', 'oculto') or exists (select 1 from public.denuncias d where d.tierlist_comentario = c.id and d.estado = 'aberta')$$);
-- painel: de quem é o post denunciado
select pg_temp.trocar('public.painel_moderacao(int)', 'coalesce(t.autor, k.autor, m.autor) as alvo_autor', 'coalesce(t.autor, k.autor, m.autor, tl.autor, tc.autor) as alvo_autor');
select pg_temp.trocar('public.painel_moderacao(int)', 'left join public.chat_mensagens m on m.id = d.mensagem',
  'left join public.chat_mensagens m on m.id = d.mensagem left join public.tierlists tl on tl.slug = d.tierlist left join public.tierlist_comentarios tc on tc.id = d.tierlist_comentario');
select pg_temp.trocar('public.usuarios_admin(text, text, int, int)', 'left join public.chat_mensagens m on m.id = d.mensagem where coalesce(t.autor, k.autor, m.autor) = p.id',
  'left join public.chat_mensagens m on m.id = d.mensagem left join public.tierlists tl on tl.slug = d.tierlist left join public.tierlist_comentarios tc on tc.id = d.tierlist_comentario where coalesce(t.autor, k.autor, m.autor, tl.autor, tc.autor) = p.id');
select pg_temp.trocar('public.usuario_detalhe(text)', $$'m:' || d.mensagem)$$, $$'m:' || d.mensagem, 'tl:' || d.tierlist, 'tc:' || d.tierlist_comentario)$$);
select pg_temp.trocar('public.usuario_detalhe(text)', 'left join public.chat_mensagens m on m.id = d.mensagem',
  'left join public.chat_mensagens m on m.id = d.mensagem left join public.tierlists tl on tl.slug = d.tierlist left join public.tierlist_comentarios tc on tc.id = d.tierlist_comentario');
select pg_temp.trocar('public.usuario_detalhe(text)', 'coalesce(t.autor, k.autor, m.autor) = p.id', 'coalesce(t.autor, k.autor, m.autor, tl.autor, tc.autor) = p.id');
select pg_temp.trocar('public.conteudo_admin(text, text, text, int)', $$'/comunidade/tierlists/' || k.tierlist, 0$$,
  $$'/comunidade/tierlists/' || k.tierlist, (select count(*) from public.denuncias d where d.tierlist_comentario = k.id)$$);

-- ================================================================ 8. conversa da tierlist
alter table public.notificacoes
  add column tierlist text references public.tierlists (slug) on delete cascade,
  add column tierlist_comentario text references public.tierlist_comentarios (id) on delete cascade;

create or replace function public.comentar_tierlist(p_tierlist text, p_corpo text, p_pai text default null) returns text language plpgsql security definer set search_path = '' as $$
declare p public.perfis := public.conferir_autor(); novo text; hora int; est text;
begin
  if p.usuario is null then raise exception 'sem_usuario'; end if;
  if not exists (select 1 from public.tierlists where slug = p_tierlist and estado = 'publicado') then raise exception 'tierlist_inexistente'; end if;
  if p_pai is not null and not exists (select 1 from public.tierlist_comentarios where id = p_pai and tierlist = p_tierlist and pai is null and estado = 'publicado') then raise exception 'nivel_maximo'; end if;
  select count(*) into hora from public.tierlist_comentarios where autor = p.id and criado_em > now() - interval '1 hour';
  if hora >= 30 then raise exception 'limite_comentarios'; end if;
  if p.criado_em > now() - interval '24 hours' and public.tem_link(p_corpo) then raise exception 'links_conta_nova'; end if;
  est := case when public.tem_palavra_bloqueada(p_corpo) then 'revisao' else 'publicado' end;
  insert into public.tierlist_comentarios (tierlist, pai, autor, corpo, estado) values (p_tierlist, p_pai, p.id, p_corpo, est) returning id into novo;
  if est = 'publicado' then -- avisa quem sugeriu a lista e quem recebeu a resposta
    insert into public.notificacoes (para, de, tipo, tierlist, tierlist_comentario)
    select distinct x, p.id, 'resposta', p_tierlist, novo
    from (values ((select autor from public.tierlists where slug = p_tierlist)), ((select autor from public.tierlist_comentarios where id = p_pai))) v(x)
    where x is not null and x <> p.id;
  end if;
  perform public.tl_contar(p_tierlist);
  return novo;
end $$;

drop function public.minhas_notificacoes(int);
create function public.minhas_notificacoes(p_limite int default 30)
returns table (id bigint, tipo text, lida boolean, criado_em timestamptz, topico text, titulo text, comentario text, de text, texto text, tierlist text)
language sql stable security definer set search_path = '' as $$
  select n.id, n.tipo, n.lida, n.criado_em, n.topico, coalesce(t.titulo, l.titulo), coalesce(n.comentario, n.tierlist_comentario), d.usuario, n.texto, n.tierlist
  from public.notificacoes n left join public.topicos t on t.id = n.topico left join public.tierlists l on l.slug = n.tierlist left join public.perfis d on d.id = n.de
  where n.para = auth.uid() and (t.id is null or t.estado = 'publicado') and (l.slug is null or l.estado = 'publicado')
  order by n.criado_em desc limit least(greatest(p_limite, 1), 100)
$$;
revoke execute on function public.minhas_notificacoes(int) from public, anon;
grant execute on function public.minhas_notificacoes(int) to authenticated;

create or replace function public.apoiar_tierlist(p_alvo text, ligar boolean) returns void language plpgsql security definer set search_path = '' as $$
declare p public.perfis := public.conferir_autor(); v_id text := substr(p_alvo, 4);
begin
  if ligar then
    if not ((p_alvo like 'tl:%' and exists (select 1 from public.tierlists where slug = v_id and estado = 'publicado'))
         or (p_alvo like 'tc:%' and exists (select 1 from public.tierlist_comentarios where id = v_id and estado = 'publicado'))) then raise exception 'alvo_invalido'; end if;
    insert into public.tierlist_apoios (usuario, alvo) values (p.id, p_alvo) on conflict do nothing;
  else delete from public.tierlist_apoios where usuario = p.id and alvo = p_alvo; end if;
  if p_alvo like 'tl:%' then perform public.tl_contar(v_id);
  else update public.tierlist_comentarios set apoios = (select count(*) from public.tierlist_apoios where alvo = p_alvo) where id = v_id; end if;
end $$;

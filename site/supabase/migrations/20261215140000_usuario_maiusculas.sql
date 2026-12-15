-- Nome de usuário com maiúsculas (pedido do Bruno, 15/12).
-- O @ guarda como a pessoa escreveu ("Geras"), mas é único sem olhar maiúscula/minúscula:
-- "geras" e "GERAS" são a mesma conta (login, menção, perfil e painel acham pelos dois).

alter table public.perfis drop constraint perfis_usuario_check,
  add constraint perfis_usuario_check check (usuario ~ '^[A-Za-z0-9_]{3,20}$');
alter table public.perfis drop constraint perfis_usuario_key;
create unique index perfis_usuario_unico on public.perfis (lower(usuario));

create or replace function public.usuario_livre(p_usuario text)
returns boolean language sql stable security definer set search_path = '' as $$
  select coalesce(p_usuario ~ '^[A-Za-z0-9_]{3,20}$', false)
     and lower(p_usuario) not in ('manualzomboid', 'admin', 'administrador', 'moderador', 'moderacao', 'suporte', 'canal', 'sistema', 'root', 'comunidade')
     and not exists (select 1 from public.perfis where lower(usuario) = lower(p_usuario))
$$;

create or replace function public.novo_perfil()
returns trigger language plpgsql security definer set search_path = '' as $$
declare u text := trim(new.raw_user_meta_data ->> 'usuario'); e text := lower(trim(new.raw_user_meta_data ->> 'email_contato'));
begin
  if coalesce((select valor from public.ajustes where chave = 'cadastro_fechado'), '') = 'sim' then raise exception 'cadastro_fechado'; end if;
  if u is not null and not public.usuario_livre(u) then raise exception 'usuario_em_uso'; end if;
  insert into public.perfis (id, usuario, nome, avatar_url)
  values (new.id, u, coalesce(u, new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name', ''), new.raw_user_meta_data ->> 'avatar_url');
  if e is not null and e ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then insert into public.contatos (id, email) values (new.id, e); end if;
  return new;
end $$;

create or replace function public.notificar_mencoes(p_texto text, p_de uuid, p_topico text, p_comentario text, p_ja uuid[])
returns void language sql security definer set search_path = '' as $$
  insert into public.notificacoes (para, de, tipo, topico, comentario)
  select pf.id, p_de, 'mencao', p_topico, p_comentario
  from (select distinct lower(m[1]) u from regexp_matches(coalesce(p_texto, ''), '(?:^|[^a-zA-Z0-9_@])@([a-zA-Z0-9_]{3,20})', 'g') m limit 10) x
  join public.perfis pf on lower(pf.usuario) = x.u
  where pf.id <> p_de and not (pf.id = any (coalesce(p_ja, '{}')))
$$;

-- Funções que acham o perfil pelo nome: "usuario = p_usuario" vira "lower(usuario) = lower(p_usuario)".
-- pg_get_functiondef traz o SET search_path, então ele continua.
do $$
declare f record; d text; novo text;
begin
  for f in select p.oid, p.proname from pg_proc p join pg_namespace n on n.oid = p.pronamespace
           where n.nspname = 'public' and p.proname in ('advertir', 'anotar', 'apagar_avaliacao', 'avaliacao_perfil', 'avaliacoes_admin',
             'avaliar', 'definir_papel', 'limpar_usuario', 'selos', 'suspender', 'tirar_avaliacao', 'usuario_detalhe')
  loop
    d := pg_get_functiondef(f.oid);
    novo := regexp_replace(d, '(^|[^a-z_.])((p\.)?usuario) = (p_usuario|p_de|p_para)\M', '\1lower(\2) = lower(\4)', 'g');
    if novo = d then raise exception 'nada trocado em %', f.proname; end if;
    execute novo;
  end loop;
end $$;

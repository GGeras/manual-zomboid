-- Login por e-mail + senha (23/12). O auth continua com o e-mail interno (<usuario>@usuarios.manualzomboid.site): esta
-- função troca o e-mail de contato pelo interno SÓ quando a senha confere. Sem a senha certa nada volta (não dá para
-- descobrir o @ de um e-mail nem saber se ele tem conta). O login em si segue no Supabase Auth.
-- Ela confere senha por fora do Auth, então tem o próprio limite: 8 erros por e-mail e 30 por IP a cada 15 minutos.

create table public.tentativas_email (
  id bigint generated always as identity primary key,
  email_md5 text not null,
  ip_md5 text not null,
  quando timestamptz not null default now()
);
create index on public.tentativas_email (email_md5, quando);
create index on public.tentativas_email (ip_md5, quando);
alter table public.tentativas_email enable row level security; -- sem política: só a função escreve e lê
revoke all on public.tentativas_email from anon, authenticated;

create index on public.contatos (lower(email));

-- devolve null no erro (e não exceção) para a tentativa ficar gravada
create function public.email_de_login(p_email text, p_senha text) returns text language plpgsql security definer set search_path = '' as $$
declare
  e text := md5(lower(trim(coalesce(p_email, ''))));
  cab json := nullif(current_setting('request.headers', true), '')::json;
  ip text := md5(coalesce(cab ->> 'cf-connecting-ip', split_part(cab ->> 'x-forwarded-for', ',', 1), ''));
  achado text;
begin
  if p_email is null or char_length(p_email) > 254 or p_senha is null or char_length(p_senha) > 200 then return null; end if;
  -- pedidos em paralelo não furam o limite (sempre IP antes do e-mail, para não travar um no outro)
  perform pg_advisory_xact_lock(hashtextextended('login-ip:' || ip, 0));
  perform pg_advisory_xact_lock(hashtextextended('login-email:' || e, 0));
  if (select count(*) from public.tentativas_email t where t.email_md5 = e and t.quando > now() - interval '15 minutes') >= 8
     or (select count(*) from public.tentativas_email t where t.ip_md5 = ip and t.quando > now() - interval '15 minutes') >= 30 then
    raise exception 'muitas_tentativas';
  end if;

  -- o mesmo e-mail pode estar em mais de uma conta: vale a que tiver esta senha (a mais antiga, se as duas tiverem)
  select c.interno into achado from (
    select u.email::text as interno, u.encrypted_password::text as hash, u.created_at
    from public.contatos k join auth.users u on u.id = k.id
    where lower(k.email) = lower(trim(p_email)) and u.email like '%@usuarios.manualzomboid.site'
    order by u.created_at limit 5
  ) c
  where c.hash = extensions.crypt(p_senha, c.hash)
  order by c.created_at limit 1;

  if achado is null then
    perform extensions.crypt(p_senha, extensions.gen_salt('bf', 10)); -- e-mail sem conta demora o mesmo que senha errada
    delete from public.tentativas_email where quando < now() - interval '1 day';
    insert into public.tentativas_email (email_md5, ip_md5) values (e, ip);
  end if;
  return achado;
end $$;
revoke all on function public.email_de_login(text, text) from public;
grant execute on function public.email_de_login(text, text) to anon, authenticated;

-- ================================================================ contas que já existiam
-- Elas conferem o e-mail uma vez (aviso no perfil e no sino). Conta nova já nasce com revisado_em preenchido.
alter table public.contatos add column revisado_em timestamptz;
alter table public.contatos alter column revisado_em set default now(); -- depois do add: as linhas antigas ficam null

-- salva o e-mail da própria conta; pede a senha (sessão esquecida aberta não troca o e-mail de recuperação)
create function public.salvar_email(p_email text, p_senha text) returns boolean language plpgsql security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
  e text := lower(trim(coalesce(p_email, '')));
  k text;
begin
  if uid is null then raise exception 'sem_login'; end if;
  if char_length(e) > 254 or e !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then raise exception 'email_invalido'; end if;
  k := md5('conta:' || uid::text);
  perform pg_advisory_xact_lock(hashtextextended('salvar-email:' || k, 0));
  if (select count(*) from public.tentativas_email t where t.email_md5 = k and t.quando > now() - interval '15 minutes') >= 8 then
    raise exception 'muitas_tentativas';
  end if;
  if not exists (select 1 from auth.users u where u.id = uid and u.encrypted_password like '$2%'
                   and u.encrypted_password = extensions.crypt(left(coalesce(p_senha, ''), 200), u.encrypted_password)) then
    insert into public.tentativas_email (email_md5, ip_md5) values (k, k);
    return false;
  end if;
  insert into public.contatos (id, email, revisado_em) values (uid, e, now())
    on conflict (id) do update set email = excluded.email, revisado_em = now();
  delete from public.notificacoes where para = uid and tipo = 'email';
  return true;
end $$;
revoke all on function public.salvar_email(text, text) from public, anon;
grant execute on function public.salvar_email(text, text) to authenticated;

alter table public.notificacoes drop constraint notificacoes_tipo_check;
alter table public.notificacoes add constraint notificacoes_tipo_check check (tipo in ('resposta', 'melhor', 'mencao', 'moderacao', 'reacao', 'recado', 'jogar', 'email'));
insert into public.notificacoes (para, tipo)
  select p.id, 'email' from public.perfis p join auth.users u on u.id = p.id where u.email like '%@usuarios.manualzomboid.site';

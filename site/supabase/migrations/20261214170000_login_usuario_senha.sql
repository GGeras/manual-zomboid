-- Login por nome de usuário e senha (14/12, pedido do Bruno). O Supabase só entra por e-mail: cada conta usa um e-mail
-- INTERNO derivado do nome (<usuario>@usuarios.manualzomboid.site; nunca recebe nada). Quem pegar o nome primeiro, fica:
-- o auth recusa o 2º cadastro com o mesmo e-mail interno e perfis.usuario é único.
-- O e-mail de verdade fica em public.contatos (só o dono lê): servirá para recuperar a senha quando houver SMTP próprio.

create table public.contatos (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null check (char_length(email) <= 254 and email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  criado_em timestamptz not null default now()
);
alter table public.contatos enable row level security;
create policy "contatos: só o dono lê" on public.contatos for select to authenticated using (id = (select auth.uid()));
revoke all on public.contatos from anon, authenticated;
grant select on public.contatos to authenticated;

-- nome livre? (formato, reservados e já em uso). Nomes de usuário já são públicos nos perfis.
create function public.usuario_livre(p_usuario text) returns boolean language sql stable security definer set search_path = '' as $$
  select coalesce(p_usuario ~ '^[a-z0-9_]{3,20}$', false)
     and p_usuario not in ('manualzomboid', 'admin', 'administrador', 'moderador', 'moderacao', 'suporte', 'canal', 'sistema', 'root', 'comunidade')
     and not exists (select 1 from public.perfis where usuario = p_usuario)
$$;
revoke all on function public.usuario_livre(text) from public;
grant execute on function public.usuario_livre(text) to anon, authenticated;

-- conta nova: por usuário e senha já nasce com o nome (e o e-mail de contato); por Discord/Google, nome e avatar do provedor
create or replace function public.novo_perfil() returns trigger language plpgsql security definer set search_path = '' as $$
declare u text := lower(trim(new.raw_user_meta_data ->> 'usuario')); e text := lower(trim(new.raw_user_meta_data ->> 'email_contato'));
begin
  if u is not null and not public.usuario_livre(u) then raise exception 'usuario_em_uso'; end if;
  insert into public.perfis (id, usuario, nome, avatar_url)
  values (new.id, u, coalesce(u, new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name', ''), new.raw_user_meta_data ->> 'avatar_url');
  if e is not null and e ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then insert into public.contatos (id, email) values (new.id, e); end if;
  return new;
end $$;
revoke all on function public.novo_perfil() from public, anon, authenticated;

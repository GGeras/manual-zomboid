-- Selo "Dia 1": as primeiras contas da Comunidade (pedido do Jose, 17/12).
--  - perfis.pioneiro_n = número de chegada, fixo para sempre. Só recebe quem tem usuario definido, até o limite
--    `ajustes.pioneiros_max` (padrão 100). Conta apagada NÃO renumera as outras (o número sai de uma sequência que nunca volta).
--  - As contas que já existem entram pela ordem de criado_em.
--  - pioneiros_vagas(): só os números (limite e vagas restantes), para o convite "restam X". Não expõe ninguém.
--  - selos(p_usuario) ganha 'dia1' (o número ou null): o sistema de selos é o mesmo do perfil.
-- Compatível com o site antigo (só acrescenta): pode ser aplicada ANTES de publicar o site que lê a coluna.

-- troca um trecho de uma função já existente; trecho não encontrado = erro (nada fica pela metade)
create function pg_temp.trocar(f regprocedure, de text, para text) returns void language plpgsql as $$
declare d text := pg_get_functiondef(f);
begin
  if position(de in d) = 0 then raise exception 'trecho não encontrado em %: %', f, de; end if;
  execute replace(d, de, para);
end $$;

alter table public.perfis add column pioneiro_n int unique check (pioneiro_n > 0);
create sequence public.perfis_pioneiro_seq as int;
revoke all on sequence public.perfis_pioneiro_seq from public, anon, authenticated;
insert into public.ajustes (chave, valor) values ('pioneiros_max', '100') on conflict (chave) do nothing;

create function public.pioneiros_max() returns int language sql stable security definer set search_path = '' as $$
  select coalesce((select case when valor ~ '^[0-9]{1,5}$' then valor::int end from public.ajustes where chave = 'pioneiros_max'), 100)
$$;

-- quantos números já saíram (inclui os de contas apagadas: eles não voltam)
create function public.pioneiros_usados() returns int language sql stable security definer set search_path = '' as $$
  select case when is_called then last_value::int else 0 end from public.perfis_pioneiro_seq
$$;

-- contas que já existem: pela ordem de chegada
with o as (select id, row_number() over (order by criado_em, id) as n from public.perfis where usuario is not null)
update public.perfis p set pioneiro_n = o.n from o where p.id = o.id and o.n <= public.pioneiros_max();
select setval('public.perfis_pioneiro_seq', coalesce((select max(pioneiro_n) from public.perfis), 1), (select max(pioneiro_n) from public.perfis) is not null);

-- dá o número quando a conta ganha usuario (no cadastro, pelo novo_perfil(), ou depois, pelo definir_usuario()); nunca muda depois
create function public.dar_pioneiro() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if tg_op = 'UPDATE' then
    new.pioneiro_n := old.pioneiro_n;
    if old.usuario is not null then return new; end if; -- só na hora em que a conta ganha o usuario
  end if;
  if new.pioneiro_n is null and new.usuario is not null then
    perform pg_advisory_xact_lock(hashtext('pioneiros'));
    if public.pioneiros_usados() < public.pioneiros_max() then new.pioneiro_n := nextval('public.perfis_pioneiro_seq'); end if;
  end if;
  return new;
end $$;
revoke all on function public.dar_pioneiro() from public, anon, authenticated;
create trigger dar_pioneiro before insert or update on public.perfis for each row execute function public.dar_pioneiro();

-- convite "restam X": só números
create function public.pioneiros_vagas() returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('max', public.pioneiros_max(), 'restam', greatest(public.pioneiros_max() - public.pioneiros_usados(), 0))
$$;
revoke all on function public.pioneiros_max(), public.pioneiros_usados() from public, anon, authenticated;
revoke all on function public.pioneiros_vagas() from public;
grant execute on function public.pioneiros_vagas() to anon, authenticated;

-- perfil público: a coluna nova entra no grant por coluna (20261215160000)
grant select (pioneiro_n) on public.perfis to anon, authenticated;

-- selos do perfil: o mesmo sistema, com o Dia 1
select pg_temp.trocar('public.selos(text)', $$'dias', extract(day from now() - p.criado_em)::int)$$,
  $$'dias', extract(day from now() - p.criado_em)::int, 'dia1', p.pioneiro_n)$$);

-- o limite muda no painel (só admin), como os outros ajustes
select pg_temp.trocar('public.definir_ajuste(text, text)', $$'chat_fechado', 'chat_intervalo') then raise exception 'ajuste_invalido'; end if;$$,
  $$'chat_fechado', 'chat_intervalo', 'pioneiros_max') then raise exception 'ajuste_invalido'; end if;
  if p_chave = 'pioneiros_max' and coalesce(p_valor, '') !~ '^[0-9]{1,5}$' then raise exception 'ajuste_invalido'; end if;$$);

-- Dono fecha o mural de recados (Klistro, 17/12). Fechado: ninguém deixa recado novo; os que já existem continuam
-- (o dono segue podendo apagar). Abre e fecha quando quiser. A coluna nova não entra no grant de leitura de perfis:
-- o site lê o estado pelo recados_de ('fechado'). Rodar ANTES de publicar o site desta versão.

create function pg_temp.trocar(f regprocedure, de text, para text) returns void language plpgsql as $$
declare d text := pg_get_functiondef(f);
begin
  if position(de in d) = 0 then raise exception 'trecho não encontrado em %: %', f, de; end if;
  execute replace(d, de, para);
end $$;

alter table public.perfis add column recados_fechados boolean not null default false;

create function public.fechar_mural(p_fechar boolean) returns void language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'sem_conta'; end if;
  update public.perfis set recados_fechados = coalesce(p_fechar, false) where id = auth.uid();
end $$;

select pg_temp.trocar('public.deixar_recado(text, text)', $$if alvo = p.id then raise exception 'recado_si'; end if;$$,
  $$if alvo = p.id then raise exception 'recado_si'; end if;
  if (select recados_fechados from public.perfis where id = alvo) then raise exception 'mural_fechado'; end if;$$);

select pg_temp.trocar('public.recados_de(text, bigint)', $$with dono as (select id from public.perfis$$, $$with dono as (select id, recados_fechados from public.perfis$$);
select pg_temp.trocar('public.recados_de(text, bigint)', $$'mais', (select count(*) from l) > 20,$$,
  $$'mais', (select count(*) from l) > 20,
    'fechado', coalesce((select recados_fechados from dono), false),$$);

revoke execute on function public.fechar_mural(boolean) from public, anon;
grant execute on function public.fechar_mural(boolean) to authenticated;

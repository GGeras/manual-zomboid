-- Apagar item do catálogo na Central (Bruno, 10/12): item que já saiu do catalogo.json da main sumia só depois da carência
-- de 7 dias (sync_repo.py). Agora um membro pode apagar antes. Só vale para item FORA do catálogo: o sync da main regrava
-- todos os itens do repo com o mesmo sincronizado_em, então quem ficou para trás (mais de 10 min antes do último) saiu do repo.
-- Item ainda no catálogo não pode ser apagado (voltaria no próximo sync). Anotações, revisões e nichos vão junto (on delete cascade).
-- Os arquivos da prévia ficam no storage (o catalogo_central.py limpa ao subir prévia nova do mesmo id).
create or replace function public.catalogo_apagar_item(p_id text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare ultimo timestamptz;
begin
  if not (select privado.eh_membro()) then
    raise exception 'só membro apaga item do catálogo';
  end if;
  select max(sincronizado_em) into ultimo from public.catalogo_itens;
  delete from public.catalogo_itens
   where id = p_id and sincronizado_em < ultimo - interval '10 minutes';
  if not found then
    raise exception 'item % ainda está no catálogo (ou não existe): só apaga o que já saiu do repo', p_id;
  end if;
end;
$$;

revoke all on function public.catalogo_apagar_item(text) from public, anon;
grant execute on function public.catalogo_apagar_item(text) to authenticated;
